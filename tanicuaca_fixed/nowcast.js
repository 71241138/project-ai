// ================================================================
//  nowcast.js — Peringatan Dini Cuaca BMKG (CAP Nowcast)
//  Sumber: https://www.bmkg.go.id/alerts/nowcast/id/rss.xml
//  File ini TAMBAHAN — tidak mengubah app.js sama sekali
// ================================================================

const NOWCAST_RSS_URL = "https://www.bmkg.go.id/alerts/nowcast/id/rss.xml";

let nowcastAlerts = [];
let nowcastLoaded = false;

// ── Ambil daftar peringatan aktif dari RSS BMKG ─────────────────
async function loadNowcast() {
  const btn = document.getElementById("nowcast-refresh-btn");
  const panel = document.getElementById("nowcast-panel");

  if (btn) { btn.disabled = true; btn.innerHTML = '<i class="ti ti-loader-2"></i>'; }
  document.getElementById("nowcast-list").innerHTML =
    '<div class="nc-loading"><div class="dot"></div><div class="dot"></div><div class="dot"></div><span>Memuat peringatan...</span></div>';
  panel.style.display = "block";

  try {
    // Pakai proxy CORS publik agar bisa diakses dari browser
    const proxyUrl = "https://api.allorigins.win/get?url=" + encodeURIComponent(NOWCAST_RSS_URL);
    const res = await fetch(proxyUrl);
    if (!res.ok) throw new Error("HTTP " + res.status);
    const json = await res.json();

    const parser = new DOMParser();
    const xml = parser.parseFromString(json.contents, "text/xml");
    const items = xml.querySelectorAll("channel > item");

    nowcastAlerts = [];
    items.forEach(function(item) {
      const title    = item.querySelector("title")?.textContent || "";
      const link     = item.querySelector("link")?.textContent || "";
      const desc     = item.querySelector("description")?.textContent || "";
      const pubDate  = item.querySelector("pubDate")?.textContent || "";
      // Ekstrak kode dari link, contoh: CJT20251012004_alert.xml
      const match = link.match(/\/([A-Z0-9]+)_alert\.xml/);
      const code  = match ? match[1] : null;
      nowcastAlerts.push({ title, link, desc, pubDate, code });
    });

    renderNowcastList();
    nowcastLoaded = true;

    // Inject konteks peringatan ke AI jika ada
    if (nowcastAlerts.length > 0) {
      injectNowcastToAI();
    }
  } catch (e) {
    document.getElementById("nowcast-list").innerHTML =
      '<div class="nc-error"><i class="ti ti-alert-triangle"></i> Gagal memuat peringatan: ' + esc(e.message) + '</div>';
  } finally {
    if (btn) { btn.disabled = false; btn.innerHTML = '<i class="ti ti-refresh"></i>'; }
  }
}

// ── Render daftar peringatan ────────────────────────────────────
function renderNowcastList() {
  const list = document.getElementById("nowcast-list");
  if (!nowcastAlerts.length) {
    list.innerHTML = '<div class="nc-empty"><i class="ti ti-circle-check"></i> Tidak ada peringatan aktif saat ini</div>';
    return;
  }

  list.innerHTML = "";
  nowcastAlerts.forEach(function(alert, i) {
    const div = document.createElement("div");
    div.className = "nc-item";

    // Tentukan warna severity dari judul
    let severityClass = "nc-warn";
    if (/ekstrem|sangat lebat/i.test(alert.title)) severityClass = "nc-danger";
    else if (/lebat|petir|badai/i.test(alert.title)) severityClass = "nc-warn";
    else severityClass = "nc-info";

    // Potong deskripsi panjang
    const shortDesc = alert.desc.length > 160
      ? alert.desc.substring(0, 160) + "..."
      : alert.desc;

    div.innerHTML =
      '<div class="nc-header ' + severityClass + '">' +
        '<i class="ti ti-alert-triangle"></i>' +
        '<span class="nc-title">' + esc(alert.title) + '</span>' +
        (alert.code ? '<button class="nc-detail-btn" onclick="loadNowcastDetail(\'' + esc(alert.code) + '\', this)"><i class="ti ti-eye"></i> Detail</button>' : '') +
      '</div>' +
      '<div class="nc-desc">' + esc(shortDesc) + '</div>' +
      '<div class="nc-meta"><i class="ti ti-clock"></i> ' + esc(alert.pubDate) + '</div>' +
      '<div class="nc-detail-content" id="nc-detail-' + i + '" style="display:none"></div>';

    div.dataset.index = i;
    list.appendChild(div);
  });
}

// ── Ambil detail CAP satu peringatan ───────────────────────────
async function loadNowcastDetail(code, btn) {
  const detailEl = btn.closest(".nc-item").querySelector(".nc-detail-content");
  if (detailEl.style.display === "block") {
    detailEl.style.display = "none";
    btn.innerHTML = '<i class="ti ti-eye"></i> Detail';
    return;
  }

  btn.innerHTML = '<i class="ti ti-loader-2"></i>';
  btn.disabled = true;
  detailEl.style.display = "block";
  detailEl.innerHTML = '<div class="nc-loading"><div class="dot"></div><div class="dot"></div><div class="dot"></div><span>Memuat detail...</span></div>';

  // URL CAP detail yang valid (dari README resmi BMKG)
  const capUrl = "https://www.bmkg.go.id/alerts/nowcast/id/" + code + "_alert.xml";
  const proxyUrl = "https://api.allorigins.win/get?url=" + encodeURIComponent(capUrl);

  try {
    const res = await fetch(proxyUrl);
    if (!res.ok) throw new Error("HTTP " + res.status);
    const json = await res.json();

    const parser = new DOMParser();
    const xml = parser.parseFromString(json.contents, "text/xml");

    // Parse elemen CAP
    const info       = xml.querySelector("info");
    const headline   = info?.querySelector("headline")?.textContent || "-";
    const event      = info?.querySelector("event")?.textContent || "-";
    const urgency    = info?.querySelector("urgency")?.textContent || "-";
    const severity   = info?.querySelector("severity")?.textContent || "-";
    const certainty  = info?.querySelector("certainty")?.textContent || "-";
    const effective  = info?.querySelector("effective")?.textContent || "-";
    const expires    = info?.querySelector("expires")?.textContent || "-";
    const description= info?.querySelector("description")?.textContent || "-";
    const areaDesc   = info?.querySelector("areaDesc")?.textContent || "-";
    const webImg     = info?.querySelector("web")?.textContent || "";

    detailEl.innerHTML =
      '<div class="nc-detail-body">' +
        '<p><strong>Jenis:</strong> ' + esc(event) + '</p>' +
        '<p><strong>Urgency:</strong> ' + esc(urgency) +
          ' | <strong>Severity:</strong> ' + esc(severity) +
          ' | <strong>Certainty:</strong> ' + esc(certainty) + '</p>' +
        '<p><strong>Berlaku:</strong> ' + esc(effective) + ' s.d. ' + esc(expires) + '</p>' +
        '<p><strong>Wilayah:</strong> ' + esc(areaDesc) + '</p>' +
        '<p><strong>Deskripsi:</strong><br>' + esc(description).replace(/\n/g, "<br>") + '</p>' +
        (webImg ? '<img src="' + esc(webImg) + '" class="nc-infografik" alt="Infografik peringatan" onerror="this.style.display=\'none\'">' : '') +
      '</div>';

    btn.innerHTML = '<i class="ti ti-eye-off"></i> Tutup';
  } catch (e) {
    detailEl.innerHTML = '<div class="nc-error">Gagal memuat detail: ' + esc(e.message) + '</div>';
    btn.innerHTML = '<i class="ti ti-eye"></i> Detail';
  } finally {
    btn.disabled = false;
  }
}

// ── Inject konteks peringatan ke sistem prompt AI ───────────────
// Fungsi ini override buildWeatherContext dari app.js
// dengan menambahkan info peringatan CAP
const _origBuildWeatherContext = buildWeatherContext;
function buildWeatherContext() {
  let base = _origBuildWeatherContext();
  if (!nowcastAlerts.length) return base;

  const alertLines = nowcastAlerts.slice(0, 5).map(function(a) {
    return "⚠️ " + a.title;
  });

  return base + "\n\nPeringatan Dini BMKG aktif:\n" + alertLines.join("\n");
}

function injectNowcastToAI() {
  // Sudah otomatis lewat override buildWeatherContext
}

// ── Toggle panel nowcast ────────────────────────────────────────
function toggleNowcast() {
  const panel = document.getElementById("nowcast-panel");
  if (panel.style.display === "none" || panel.style.display === "") {
    loadNowcast();
  } else {
    panel.style.display = "none";
  }
}
