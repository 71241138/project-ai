// ================================================================
//  app.js — Logika utama TaniCuaca
//  BMKG API + Groq AI untuk analisis pertanian
// ================================================================

let currentWeatherData = null;
let currentAreaCode    = null;
let currentAreaName    = null;
let isLoading          = false;
let messageHistory     = [];

// ── Flatten semua area untuk pencarian ─────────────────────────
const ALL_AREAS = [];
PROVINCES.forEach(function(p) {
  p.areas.forEach(function(a) {
    ALL_AREAS.push({ code: a.code, name: a.name, province: p.name });
  });
});

// ── Init search box + dropdown provinsi ────────────────────────
(function init() {
  const sel = document.getElementById("province-sel");
  PROVINCES.forEach(function(p) {
    const opt = document.createElement("option");
    opt.value = p.code;
    opt.textContent = p.name;
    sel.appendChild(opt);
  });
})();

// ── Filter pencarian kota/kecamatan ────────────────────────────
function onSearch(val) {
  const q = val.trim().toLowerCase();
  const resultsDiv = document.getElementById("search-results");
  resultsDiv.innerHTML = "";
  if (q.length < 2) { resultsDiv.style.display = "none"; return; }

  const matches = ALL_AREAS.filter(function(a) {
    return a.name.toLowerCase().includes(q) || a.province.toLowerCase().includes(q);
  }).slice(0, 8);

  if (!matches.length) {
    resultsDiv.innerHTML = '<div class="sr-empty">Tidak ditemukan</div>';
    resultsDiv.style.display = "block";
    return;
  }

  matches.forEach(function(a) {
    const d = document.createElement("div");
    d.className = "sr-item";
    d.innerHTML = '<i class="ti ti-map-pin"></i> <span class="sr-name">' +
      esc(a.name) + '</span><span class="sr-prov">' + esc(a.province) + '</span>';
    d.onclick = function() {
      selectArea(a.code, a.name + ", " + a.province);
      document.getElementById("search-input").value = a.name + ", " + a.province;
      resultsDiv.style.display = "none";
    };
    resultsDiv.appendChild(d);
  });
  resultsDiv.style.display = "block";
}

// ── Tutup hasil pencarian saat klik luar ───────────────────────
document.addEventListener("click", function(e) {
  if (!e.target.closest(".search-wrap")) {
    document.getElementById("search-results").style.display = "none";
  }
});

// ── Ganti provinsi → isi dropdown kecamatan ────────────────────
function onProvinceChange(val) {
  const areaSel = document.getElementById("area-sel");
  const loadBtn = document.getElementById("load-btn");
  areaSel.innerHTML = '<option value="">-- Pilih Kecamatan --</option>';
  areaSel.style.display = "none";
  loadBtn.style.display  = "none";
  currentAreaCode = null;
  if (!val) return;

  const prov = PROVINCES.find(function(p) { return p.code === val; });
  if (!prov) return;
  prov.areas.forEach(function(a) {
    const opt = document.createElement("option");
    opt.value = a.code;
    opt.textContent = a.name;
    areaSel.appendChild(opt);
  });
  areaSel.style.display = "";
}

// ── Pilih kecamatan dari dropdown ──────────────────────────────
function onAreaChange(val) {
  const loadBtn = document.getElementById("load-btn");
  if (val) {
    const areaSel = document.getElementById("area-sel");
    const name = areaSel.options[areaSel.selectedIndex].textContent;
    selectArea(val, name);
  } else {
    loadBtn.style.display = "none";
    currentAreaCode = null;
  }
}

// ── Set area terpilih ───────────────────────────────────────────
function selectArea(code, name) {
  currentAreaCode = code;
  currentAreaName = name;
  document.getElementById("load-btn").style.display = "";
  setStatus("Wilayah: " + name, "#FAC775");
}

// ── Ambil data cuaca dari BMKG ───────────────────────────────────
async function loadWeather() {
  if (!currentAreaCode) return;
  const loadBtn = document.getElementById("load-btn");
  loadBtn.innerHTML = '<i class="ti ti-loader-2"></i> Memuat...';
  loadBtn.disabled = true;
  setStatus("Mengambil data BMKG...", "#FAC775");

  try {
    const url = "https://api.bmkg.go.id/publik/prakiraan-cuaca?adm4=" + currentAreaCode;
    const res  = await fetch(url);
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();

    // Validasi: pastikan data cuaca ada
    const cuacaArr = data.data && data.data[0] && data.data[0].cuaca && data.data[0].cuaca[0];
    if (!cuacaArr || cuacaArr.length === 0) {
      throw new Error("Data cuaca kosong untuk kode wilayah " + currentAreaCode + ". Coba pilih kecamatan lain.");
    }

    currentWeatherData = data;
    renderWeatherStrip(data);
    setStatus("Data BMKG aktif ✓", "#97C459");
    addBotMessage(buildWeatherSummaryMsg(data));
  } catch (e) {
    setStatus("Gagal ambil data", "#F09595");
    addBotMessage(
      "⚠️ Gagal mengambil data cuaca dari BMKG untuk <strong>" + esc(currentAreaName) + "</strong>.<br>" +
      "Error: <em>" + esc(e.message) + "</em><br><br>" +
      "<strong>Solusi yang bisa dicoba:</strong><br>" +
      "• Pilih kecamatan lain yang lebih dekat dengan pusat kota<br>" +
      "• Contoh: coba pilih <em>'Semarang Tengah'</em> atau <em>'Tembalang'</em> untuk wilayah Semarang<br>" +
      "• Tidak semua kode kecamatan tersedia di BMKG<br><br>" +
      "Anda tetap bisa bertanya tentang pertanian secara umum!"
    );
  } finally {
    loadBtn.innerHTML = '<i class="ti ti-refresh"></i> Perbarui';
    loadBtn.disabled  = false;
  }
}

// ── Render strip cuaca ──────────────────────────────────────────
function renderWeatherStrip(data) {
  const strip    = document.getElementById("weather-strip");
  const lokasi   = data.lokasi || {};
  const cuacaList = (data.data && data.data[0] && data.data[0].cuaca && data.data[0].cuaca[0]) ? data.data[0].cuaca[0] : [];
  const latest   = cuacaList[0] || {};

  strip.innerHTML = "";
  strip.classList.add("show");

  const locSpan = document.createElement("span");
  locSpan.className = "location-name";
  locSpan.innerHTML = '<i class="ti ti-map-pin"></i> ' + esc(lokasi.desa || "") + ", " + esc(lokasi.kotkab || "");
  strip.appendChild(locSpan);

  var items = [
    { icon: "ti-temperature", label: latest.t  ? latest.t  + "°C"   : "--" },
    { icon: "ti-droplet",     label: latest.hu ? latest.hu + "% RH" : "--" },
    { icon: "ti-wind",        label: latest.ws ? latest.ws + " km/j": "--" },
    { icon: "ti-cloud",       label: latest.weather_desc || "--" },
  ];
  items.forEach(function(it) {
    const b = document.createElement("span");
    b.className = "w-badge";
    b.innerHTML = '<i class="ti ' + it.icon + '"></i> ' + esc(String(it.label));
    strip.appendChild(b);
  });
}

// ── Buat pesan ringkasan cuaca ──────────────────────────────────
function buildWeatherSummaryMsg(data) {
  const lokasi   = data.lokasi || {};
  const hari1    = (data.data && data.data[0] && data.data[0].cuaca && data.data[0].cuaca[0]) ? data.data[0].cuaca[0] : [];
  const latest   = hari1[0] || {};

  var html = "✅ Data cuaca BMKG berhasil dimuat untuk <strong>" +
    esc(lokasi.desa || "") + ", " + esc(lokasi.kecamatan || "") + ", " +
    esc(lokasi.kotkab || "") + "</strong>.<br><br>";

  html += "<strong>🌡️ Kondisi saat ini:</strong><br>";
  html += '<span class="tag">🌡️ ' + (latest.t  || "--") + "°C</span>";
  html += '<span class="tag">💧 ' + (latest.hu || "--") + "% kelembapan</span>";
  html += '<span class="tag">💨 ' + (latest.ws || "--") + " km/j</span>";
  html += '<span class="tag">'    + esc(latest.weather_desc || "--") + "</span><br><br>";

  if (hari1.length) {
    var sumTemp = 0, sumHu = 0;
    hari1.forEach(function(w) { sumTemp += (w.t || 0); sumHu += (w.hu || 0); });
    var avgTemp = Math.round(sumTemp / hari1.length);
    var avgHu   = Math.round(sumHu   / hari1.length);
    var hasRain = hari1.some(function(w) { return (w.weather || 0) >= 60; });
    html += "<strong>📊 Ringkasan hari ini:</strong> Suhu rata-rata " + avgTemp + "°C, kelembapan " + avgHu + "%, ";
    html += hasRain
      ? '<span class="tag warn">⚠️ ada potensi hujan</span>.'
      : '<span class="tag">☀️ cerah / berawan</span>.';
    html += "<br><br>";
  }

  html += "Mau saya analisis <strong>rekomendasi tanaman</strong> yang cocok untuk kondisi ini? Atau tanyakan sesuatu yang lebih spesifik!";
  return html;
}

// ── Status indicator ────────────────────────────────────────────
function setStatus(txt, color) {
  document.getElementById("status-dot").style.background = color;
  document.getElementById("status-txt").textContent       = txt;
}

// ── Tambah pesan user ───────────────────────────────────────────
function addUserMessage(text) {
  const messages = document.getElementById("messages");
  const div = document.createElement("div");
  div.className = "msg user";
  div.innerHTML = '<div class="avatar user">Saya</div>' +
                  '<div class="bubble user">' + esc(text) + "</div>";
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
}

// ── Tambah pesan bot ────────────────────────────────────────────
function addBotMessage(html) {
  const messages = document.getElementById("messages");
  const div = document.createElement("div");
  div.className = "msg";
  div.innerHTML = '<div class="avatar bot"><i class="ti ti-plant-2"></i></div>' +
                  '<div class="bubble bot">' + html + "</div>";
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
  return div;
}

// ── Animasi loading ─────────────────────────────────────────────
function addLoadingMsg() {
  const messages = document.getElementById("messages");
  const div = document.createElement("div");
  div.className = "msg";
  div.innerHTML =
    '<div class="avatar bot"><i class="ti ti-plant-2"></i></div>' +
    '<div class="bubble bot loading">' +
      '<div class="dot"></div><div class="dot"></div><div class="dot"></div>' +
      '<span style="font-size:11px;margin-left:4px">Menganalisis...</span>' +
    "</div>";
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
  return div;
}

// ── Quick ask ───────────────────────────────────────────────────
function quickAsk(text) {
  document.getElementById("user-input").value = text;
  sendMessage();
}

// ── Handle Enter ─────────────────────────────────────────────────
function handleKey(e) {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
}

// ── Bangun konteks cuaca untuk prompt ───────────────────────────
function buildWeatherContext() {
  if (!currentWeatherData) {
    return "Belum ada data cuaca yang dimuat. User belum memilih lokasi dari API BMKG.";
  }
  const lokasi   = currentWeatherData.lokasi || {};
  const hari1    = (currentWeatherData.data && currentWeatherData.data[0] && currentWeatherData.data[0].cuaca && currentWeatherData.data[0].cuaca[0])
                    ? currentWeatherData.data[0].cuaca[0] : [];
  const latest   = hari1[0] || {};

  var avgTemp = 0, avgHu = 0, maxRain = 0, maxWind = 0;
  if (hari1.length) {
    hari1.forEach(function(w) {
      avgTemp  += (w.t  || 0);
      avgHu    += (w.hu || 0);
      if ((w.tp || 0) > maxRain)  maxRain  = w.tp  || 0;
      if ((w.ws || 0) > maxWind)  maxWind  = w.ws  || 0;
    });
    avgTemp = Math.round(avgTemp / hari1.length);
    avgHu   = Math.round(avgHu   / hari1.length);
  }
  var hasRain = hari1.some(function(w) { return (w.weather || 0) >= 60; });

  return [
    "Lokasi: "    + (lokasi.desa || "") + ", " + (lokasi.kecamatan || "") + ", " + (lokasi.kotkab || "") + ", " + (lokasi.provinsi || ""),
    "Koordinat: lat " + (lokasi.lat || "-") + ", lon " + (lokasi.lon || "-"),
    "Suhu saat ini: " + (latest.t  || "--") + "°C (rata-rata hari ini: " + avgTemp + "°C)",
    "Kelembapan: "    + (latest.hu || "--") + "% (rata-rata: " + avgHu + "%)",
    "Kondisi cuaca: " + (latest.weather_desc || latest.weather_desc_en || "--"),
    "Kecepatan angin: " + (latest.ws || "--") + " km/jam dari arah " + (latest.wd || "--"),
    "Curah hujan maks hari ini: " + maxRain + " mm",
    "Potensi hujan hari ini: " + (hasRain ? "Ya" : "Tidak"),
    "Kecepatan angin maks: " + maxWind + " km/jam",
    "Jarak pandang: " + (latest.vs_text || "> 10 km"),
    "Timezone: " + (lokasi.timezone || "Asia/Jakarta"),
  ].join("\n");
}

// ── Kirim pesan ke Groq ─────────────────────────────────────────
// ── Database jawaban manual TaniCuaca ───────────────────────────
var MANUAL_RESPONSES = [
  {
    keys: ["padi", "sawah", "beras"],
    jawab: function(cuaca) {
      var t = cuaca ? cuaca.suhu : null;
      var h = cuaca ? cuaca.hujan : false;
      return "<strong>🌾 Rekomendasi Tanaman Padi</strong><br><br>" +
        "Padi sangat cocok ditanam di wilayah tropis lembap Indonesia.<br><br>" +
        "<strong>Syarat tumbuh optimal:</strong><br>" +
        "• Suhu ideal: 22–30°C<br>" +
        "• Curah hujan: 150–300 mm/bulan<br>" +
        "• Kelembapan: 70–80%<br>" +
        "• Lahan: sawah tergenang atau tadah hujan<br><br>" +
        (t ? ("<strong>Kondisi lokasi Anda (" + t + "°C):</strong> " + (t >= 22 && t <= 32 ? "✅ Suhu cocok untuk padi!" : "⚠️ Suhu di luar kisaran ideal, pantau pertumbuhan.") + "<br><br>") : "") +
        "<strong>Tips:</strong><br>" +
        "• Tanam saat awal musim hujan untuk hasil maksimal<br>" +
        "• " + (h ? "Cuaca hujan saat ini mendukung pengairan alami ✅" : "Pastikan irigasi tercukupi jika tidak hujan") + "<br>" +
        "• Varietas unggul: Ciherang, Inpari, IR64";
    }
  },
  {
    keys: ["jagung"],
    jawab: function(cuaca) {
      return "<strong>🌽 Rekomendasi Tanaman Jagung</strong><br><br>" +
        "Jagung merupakan tanaman palawija yang adaptif dan menguntungkan.<br><br>" +
        "<strong>Syarat tumbuh optimal:</strong><br>" +
        "• Suhu ideal: 21–34°C<br>" +
        "• Curah hujan: 100–200 mm/bulan<br>" +
        "• Tanah: gembur, drainase baik<br>" +
        "• Ketinggian: 0–1.300 mdpl<br><br>" +
        "<strong>Tips budidaya:</strong><br>" +
        "• Jarak tanam 70×20 cm atau 75×25 cm<br>" +
        "• Pupuk NPK saat tanam, urea saat 30 HST<br>" +
        "• Panen saat 90–100 hari setelah tanam<br>" +
        "• Cocok untuk lahan kering atau tegalan";
    }
  },
  {
    keys: ["cabai", "cabe", "lombok"],
    jawab: function(cuaca) {
      var h = cuaca ? cuaca.hujan : false;
      return "<strong>🌶️ Rekomendasi Tanaman Cabai</strong><br><br>" +
        "Cabai adalah komoditas unggulan dengan nilai jual tinggi.<br><br>" +
        "<strong>Syarat tumbuh optimal:</strong><br>" +
        "• Suhu ideal: 24–28°C<br>" +
        "• Kelembapan: 70–80%<br>" +
        "• Curah hujan: 600–1.250 mm/tahun<br>" +
        "• pH tanah: 5,5–6,8<br><br>" +
        (h ? "<strong>⚠️ Peringatan cuaca hujan:</strong> Risiko antraknosa dan busuk buah meningkat. Semprot fungisida preventif!<br><br>" : "") +
        "<strong>Tips:</strong><br>" +
        "• Gunakan mulsa plastik hitam-perak<br>" +
        "• Pasang ajir/tiang penyangga sejak awal<br>" +
        "• Panen pertama umur 60–75 HST<br>" +
        "• Varietas: Lado F1, Kencana, Oriflame";
    }
  },
  {
    keys: ["tomat"],
    jawab: function(cuaca) {
      return "<strong>🍅 Rekomendasi Tanaman Tomat</strong><br><br>" +
        "Tomat cocok ditanam di dataran rendah hingga tinggi.<br><br>" +
        "<strong>Syarat tumbuh optimal:</strong><br>" +
        "• Suhu ideal: 20–27°C (malam 15–20°C)<br>" +
        "• Kelembapan: 60–80%<br>" +
        "• Tanah: lempung berpasir, kaya humus<br>" +
        "• pH tanah: 5,5–6,5<br><br>" +
        "<strong>Tips budidaya:</strong><br>" +
        "• Semai bibit 25–30 hari sebelum tanam<br>" +
        "• Pasang tali atau ajir untuk merambat<br>" +
        "• Pangkas tunas air secara rutin<br>" +
        "• Panen saat 60–100 hari setelah tanam";
    }
  },
  {
    keys: ["singkong", "ketela", "ubi kayu"],
    jawab: function(cuaca) {
      return "<strong>🥔 Rekomendasi Tanaman Singkong</strong><br><br>" +
        "Singkong sangat tahan kekeringan dan mudah dibudidayakan.<br><br>" +
        "<strong>Keunggulan:</strong><br>" +
        "• Tahan kering, cocok musim kemarau<br>" +
        "• Bisa tumbuh di tanah kurang subur<br>" +
        "• Panen fleksibel: 7–12 bulan<br><br>" +
        "<strong>Syarat tumbuh:</strong><br>" +
        "• Suhu: 25–29°C<br>" +
        "• Curah hujan: 760–1.000 mm/tahun<br>" +
        "• Tanah: gembur, drainase baik<br><br>" +
        "<strong>Tips:</strong><br>" +
        "• Tanam stek batang sepanjang 25 cm<br>" +
        "• Jarak tanam 100×100 cm<br>" +
        "• Varietas: Gajah, UJ-5, Adira";
    }
  },
  {
    keys: ["kemarau", "kering", "musim kering"],
    jawab: function(cuaca) {
      return "<strong>☀️ Tips Pertanian Musim Kemarau</strong><br><br>" +
        "Musim kemarau bukan halangan untuk bercocok tanam jika dikelola dengan baik.<br><br>" +
        "<strong>Tanaman yang direkomendasikan:</strong><br>" +
        "• 🥔 Singkong — sangat tahan kering<br>" +
        "• 🌽 Jagung — tahan dengan irigasi minimal<br>" +
        "• 🌱 Kacang tanah — cocok lahan kering<br>" +
        "• 🌿 Kacang hijau — siklus pendek 60–70 hari<br>" +
        "• 🧅 Bawang merah — butuh sinar matahari penuh<br><br>" +
        "<strong>Strategi pengairan:</strong><br>" +
        "• Siram pagi/sore, hindari tengah hari<br>" +
        "• Gunakan mulsa untuk menjaga kelembapan tanah<br>" +
        "• Tampung air hujan jika sempat turun<br>" +
        "• Pertimbangkan drip irrigation untuk efisiensi";
    }
  },
  {
    keys: ["hujan", "hujan lebat", "banjir"],
    jawab: function(cuaca) {
      return "<strong>🌧️ Dampak Hujan Lebat pada Tanaman</strong><br><br>" +
        "Hujan lebat dapat membahayakan tanaman jika tidak diantisipasi.<br><br>" +
        "<strong>Risiko utama:</strong><br>" +
        "• Genangan air → akar membusuk<br>" +
        "• Kelembapan tinggi → jamur dan penyakit<br>" +
        "• Tanah longsor/erosi di lahan miring<br>" +
        "• Buah mudah pecah (tomat, cabai)<br><br>" +
        "<strong>Tindakan pencegahan:</strong><br>" +
        "• Buat parit drainase di pinggir lahan<br>" +
        "• Tinggikan bedengan minimal 20–30 cm<br>" +
        "• Semprot fungisida preventif setelah hujan<br>" +
        "• Pasang naungan plastik untuk tanaman sensitif<br>" +
        "• Tunda pemupukan hingga cuaca cerah";
    }
  },
  {
    keys: ["angin", "angin kencang", "tahan angin"],
    jawab: function(cuaca) {
      return "<strong>💨 Tanaman Tahan Angin Kencang</strong><br><br>" +
        "Beberapa tanaman memiliki ketahanan lebih baik terhadap angin.<br><br>" +
        "<strong>Tanaman yang direkomendasikan:</strong><br>" +
        "• 🌾 Padi pendek (varietas semi-dwarf)<br>" +
        "• 🥔 Singkong — batang fleksibel<br>" +
        "• 🌿 Kangkung dan bayam — rendah<br>" +
        "• 🧅 Bawang merah/putih — tanaman pendek<br><br>" +
        "<strong>Perlindungan dari angin:</strong><br>" +
        "• Buat windbreak/pagar hidup dari bambu atau pohon pisang<br>" +
        "• Pasang ajir kuat untuk tanaman merambat<br>" +
        "• Hindari tanam jagung tinggi di area berangin kencang<br>" +
        "• Arahkan barisan tanaman tegak lurus arah angin";
    }
  },
  {
    keys: ["panas", "cuaca panas", "suhu tinggi", "lembap"],
    jawab: function(cuaca) {
      var t = cuaca ? cuaca.suhu : null;
      return "<strong>🌡️ Tanaman Cocok Cuaca Panas & Lembap</strong><br><br>" +
        (t ? "Suhu saat ini <strong>" + t + "°C</strong> — kondisi ini cocok untuk beberapa komoditas unggulan.<br><br>" : "") +
        "<strong>Tanaman yang direkomendasikan:</strong><br>" +
        "• 🌾 Padi — ideal di suhu 25–30°C<br>" +
        "• 🌽 Jagung — tumbuh baik di iklim panas<br>" +
        "• 🥜 Kedelai — suka panas dan lembap<br>" +
        "• 🍌 Pisang — tropis sejati<br>" +
        "• 🥬 Kangkung — tumbuh cepat di panas<br>" +
        "• 🫚 Kelapa sawit — cocok iklim tropis lembap<br><br>" +
        "<strong>Tips di cuaca panas:</strong><br>" +
        "• Siram lebih sering, pagi dan sore hari<br>" +
        "• Tambahkan mulsa organik untuk jaga kelembapan<br>" +
        "• Naungi bibit muda dari terik langsung";
    }
  },
  {
    keys: ["dingin", "musim dingin", "sejuk", "dataran tinggi"],
    jawab: function(cuaca) {
      return "<strong>❄️ Tanaman Cocok Cuaca Dingin / Dataran Tinggi</strong><br><br>" +
        "Suhu sejuk membuka peluang menanam sayuran premium bernilai tinggi.<br><br>" +
        "<strong>Tanaman yang direkomendasikan:</strong><br>" +
        "• 🥦 Brokoli & kembang kol — suhu 15–20°C<br>" +
        "• 🥬 Sawi & kubis — tumbuh subur di dingin<br>" +
        "• 🥕 Wortel — ideal suhu 16–21°C<br>" +
        "• 🍓 Stroberi — butuh suhu malam dingin<br>" +
        "• 🧅 Kentang — dataran tinggi 800+ mdpl<br>" +
        "• 🫛 Buncis — adaptif di suhu sejuk<br><br>" +
        "<strong>Tips dataran tinggi:</strong><br>" +
        "• Manfaatkan embun pagi sebagai sumber air<br>" +
        "• Gunakan greenhouse/tunnel plastik untuk hangatkan suhu<br>" +
        "• Pupuk organik lebih baik di tanah dingin";
    }
  },
  {
    keys: ["pupuk", "pemupukan"],
    jawab: function(cuaca) {
      return "<strong>🌱 Panduan Pemupukan Tanaman</strong><br><br>" +
        "Pemupukan yang tepat adalah kunci produktivitas pertanian.<br><br>" +
        "<strong>Jenis pupuk utama:</strong><br>" +
        "• <strong>Urea (N)</strong> — pertumbuhan daun & batang<br>" +
        "• <strong>TSP/SP-36 (P)</strong> — perkembangan akar & bunga<br>" +
        "• <strong>KCl (K)</strong> — kualitas buah & ketahanan penyakit<br>" +
        "• <strong>NPK Mutiara</strong> — pupuk lengkap praktis<br><br>" +
        "<strong>Waktu pemupukan yang tepat:</strong><br>" +
        "• Pupuk dasar saat tanam (kompos + TSP)<br>" +
        "• Susulan 1 pada umur 2–3 minggu (urea + KCl)<br>" +
        "• Susulan 2 pada fase generatif/berbuah<br>" +
        "• Hindari pupuk saat akan/sedang hujan lebat";
    }
  },
  {
    keys: ["hama", "pest", "ulat", "wereng", "serangga"],
    jawab: function(cuaca) {
      var h = cuaca ? cuaca.hujan : false;
      return "<strong>🐛 Pengendalian Hama Tanaman</strong><br><br>" +
        (h ? "⚠️ Cuaca lembap/hujan saat ini meningkatkan risiko serangan jamur dan hama!<br><br>" : "") +
        "<strong>Hama umum & pengendaliannya:</strong><br>" +
        "• <strong>Wereng coklat</strong> (padi) → insektisida berbahan buprofezin<br>" +
        "• <strong>Ulat grayak</strong> (jagung, kedelai) → Bacillus thuringiensis (Bt)<br>" +
        "• <strong>Kutu daun</strong> (cabai, tomat) → sabun insektisida atau nimba<br>" +
        "• <strong>Lalat buah</strong> → perangkap feromon & sanitasi kebun<br><br>" +
        "<strong>Tips pengendalian terpadu (PHT):</strong><br>" +
        "• Rotasi tanaman setiap musim<br>" +
        "• Tanam refugia (bunga) sebagai habitat musuh alami<br>" +
        "• Semprot pestisida sore hari, hindari siang panas<br>" +
        "• Pilih varietas tahan hama";
    }
  },
  {
    keys: ["rekomendasi", "cocok", "apa yang cocok", "tanaman apa"],
    jawab: function(cuaca) {
      var t = cuaca ? cuaca.suhu : 28;
      var h = cuaca ? cuaca.hujan : false;
      var lembap = cuaca ? cuaca.kelembapan > 80 : false;
      var rekomen = [];
      if (t >= 24 && t <= 32) rekomen.push("🌾 Padi", "🌽 Jagung", "🥜 Kedelai");
      if (t >= 20 && t <= 28) rekomen.push("🌶️ Cabai", "🍅 Tomat", "🫛 Buncis");
      if (t < 22) rekomen.push("🥦 Brokoli", "🥕 Wortel", "🥬 Kubis");
      if (!rekomen.length) rekomen.push("🥔 Singkong", "🌿 Kangkung", "🧅 Bawang merah");
      return "<strong>📋 Rekomendasi Tanaman untuk Kondisi Saat Ini</strong><br><br>" +
        (cuaca ? "Berdasarkan data BMKG — suhu <strong>" + t + "°C</strong>, " + (h ? "potensi hujan" : "cerah/berawan") + ":<br><br>" : "Rekomendasi umum iklim tropis:<br><br>") +
        "<strong>Tanaman yang cocok:</strong><br>" +
        rekomen.map(function(r){ return "• " + r; }).join("<br>") + "<br><br>" +
        "<strong>Tips umum:</strong><br>" +
        "• Pilih varietas unggul bersertifikat<br>" +
        "• Pastikan lahan memiliki drainase baik<br>" +
        "• Tanya lebih spesifik untuk satu tanaman tertentu!";
    }
  },
  {
    keys: ["halo", "hai", "hi", "selamat", "apa kabar", "help", "bantuan"],
    jawab: function() {
      return "👋 <strong>Halo! Saya TaniCuaca</strong>, asisten pertanian berbasis data BMKG.<br><br>" +
        "Saya bisa membantu Anda dengan:<br>" +
        "• 🌾 Rekomendasi tanaman sesuai cuaca<br>" +
        "• 🌧️ Dampak hujan/kemarau terhadap tanaman<br>" +
        "• 🐛 Pengendalian hama & penyakit<br>" +
        "• 🌱 Tips pemupukan dan perawatan<br>" +
        "• ☀️ Strategi pertanian musim kemarau<br><br>" +
        "Coba tanyakan: <em>\"Tanaman apa yang cocok sekarang?\"</em> atau <em>\"Cara merawat cabai saat hujan\"</em>";
    }
  }
];

// ── Cari jawaban manual berdasarkan keyword ──────────────────────
function getManualReply(text) {
  var q = text.toLowerCase();

  // Ambil data cuaca jika tersedia
  var cuacaCtx = null;
  if (currentWeatherData) {
    var hari1  = currentWeatherData.data?.[0]?.cuaca?.[0] || [];
    var latest = hari1[0] || {};
    var sumT = 0;
    hari1.forEach(function(w){ sumT += (w.t||0); });
    cuacaCtx = {
      suhu: latest.t || Math.round(sumT/Math.max(hari1.length,1)),
      kelembapan: latest.hu || 0,
      hujan: hari1.some(function(w){ return (w.weather||0) >= 60; }),
      desc: latest.weather_desc || ""
    };
  }

  // Cari match keyword
  for (var i = 0; i < MANUAL_RESPONSES.length; i++) {
    var resp = MANUAL_RESPONSES[i];
    for (var j = 0; j < resp.keys.length; j++) {
      if (q.includes(resp.keys[j])) {
        return resp.jawab(cuacaCtx);
      }
    }
  }

  // Default fallback
  return "🤔 Maaf, saya belum memiliki jawaban spesifik untuk pertanyaan itu.<br><br>" +
    "Coba tanyakan tentang:<br>" +
    "• Tanaman tertentu: <em>padi, jagung, cabai, tomat, singkong</em><br>" +
    "• Kondisi cuaca: <em>hujan lebat, kemarau, angin kencang, panas</em><br>" +
    "• Perawatan: <em>pupuk, hama, rekomendasi tanaman</em>";
}

function sendMessage() {
  if (isLoading) return;
  const input = document.getElementById("user-input");
  const text  = input.value.trim();
  if (!text) return;

  input.value = "";
  isLoading = true;
  document.getElementById("send-btn").disabled = true;
  setStatus("Menganalisis...", "#FAC775");

  addUserMessage(text);
  const loadDiv = addLoadingMsg();

  // Simulasi delay sebentar agar terasa natural
  setTimeout(function() {
    loadDiv.remove();
    var reply = getManualReply(text);
    addBotMessage(reply);
    setStatus(currentWeatherData ? "Data BMKG aktif ✓" : "Siap", "#97C459");
    isLoading = false;
    document.getElementById("send-btn").disabled = false;
  }, 600);
}

// ── Format markdown sederhana ke HTML ───────────────────────────
function formatReply(text) {
  return text
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/^• (.+)$/gm, "• $1")
    .replace(/^- (.+)$/gm,  "• $1")
    .replace(/\n\n/g, "<br><br>")
    .replace(/\n/g, "<br>");
}

// ── Escape HTML ──────────────────────────────────────────────────
function esc(s) {
  var d = document.createElement("div");
  d.appendChild(document.createTextNode(String(s)));
  return d.innerHTML;
}
