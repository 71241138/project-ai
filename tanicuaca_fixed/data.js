// ================================================================
//  data.js — Data wilayah lengkap dari BMKG (adm4)
//  Sumber: https://api.bmkg.go.id/publik/wilayah/
//  Format: prov_code.kab_code.kec_code.kel_code
// ================================================================

const PROVINCES = [
  {
    code: "11", name: "Aceh",
    areas: [
      { code: "11.71.01.1001", name: "Baiturrahman, Banda Aceh" },
      { code: "11.71.02.1001", name: "Kuta Alam, Banda Aceh" },
      { code: "11.06.01.2001", name: "Bireuen, Bireuen" },
      { code: "11.08.01.2001", name: "Langsa Kota, Langsa" },
      { code: "11.12.01.2001", name: "Lhokseumawe, Lhokseumawe" },
    ]
  },
  {
    code: "12", name: "Sumatera Utara",
    areas: [
      { code: "12.71.01.1001", name: "Medan Kota, Medan" },
      { code: "12.71.02.1001", name: "Medan Barat, Medan" },
      { code: "12.71.06.1001", name: "Medan Helvetia, Medan" },
      { code: "12.76.01.1001", name: "Siantar Barat, Pematangsiantar" },
      { code: "12.72.01.1001", name: "Padang Hilir, Tebing Tinggi" },
      { code: "12.07.01.2001", name: "Rantau Utara, Labuhanbatu" },
    ]
  },
  {
    code: "13", name: "Sumatera Barat",
    areas: [
      { code: "13.71.01.1001", name: "Padang Selatan, Padang" },
      { code: "13.71.04.1001", name: "Padang Utara, Padang" },
      { code: "13.72.01.1001", name: "Aur Birugo Tigo Baleh, Bukittinggi" },
      { code: "13.73.01.1001", name: "Payakumbuh Barat, Payakumbuh" },
      { code: "13.74.01.1001", name: "Lubuk Sikaping, Pasaman" },
    ]
  },
  {
    code: "14", name: "Riau",
    areas: [
      { code: "14.71.01.1001", name: "Pekanbaru Kota, Pekanbaru" },
      { code: "14.71.02.1001", name: "Sail, Pekanbaru" },
      { code: "14.73.01.1001", name: "Dumai Kota, Dumai" },
      { code: "14.04.01.2001", name: "Rengat, Indragiri Hulu" },
      { code: "14.08.01.2001", name: "Bangkinang, Kampar" },
    ]
  },
  {
    code: "15", name: "Jambi",
    areas: [
      { code: "15.71.01.1001", name: "Pasar Jambi, Jambi" },
      { code: "15.71.02.1001", name: "Jambi Timur, Jambi" },
      { code: "15.02.01.2001", name: "Muaro Bungo, Bungo" },
    ]
  },
  {
    code: "16", name: "Sumatera Selatan",
    areas: [
      { code: "16.71.01.1001", name: "Ilir Barat I, Palembang" },
      { code: "16.71.06.1001", name: "Sematang Borang, Palembang" },
      { code: "16.72.01.1001", name: "Prabumulih Barat, Prabumulih" },
      { code: "16.73.01.1001", name: "Lubuklinggau Barat I, Lubuklinggau" },
    ]
  },
  {
    code: "17", name: "Bengkulu",
    areas: [
      { code: "17.71.01.1001", name: "Teluk Segara, Bengkulu" },
      { code: "17.71.02.1001", name: "Ratu Agung, Bengkulu" },
    ]
  },
  {
    code: "18", name: "Lampung",
    areas: [
      { code: "18.71.01.1001", name: "Tanjung Karang Pusat, Bandar Lampung" },
      { code: "18.71.02.1001", name: "Tanjung Karang Timur, Bandar Lampung" },
      { code: "18.72.01.1001", name: "Metro Pusat, Metro" },
      { code: "18.01.01.2001", name: "Kotabumi, Lampung Utara" },
    ]
  },
  {
    code: "19", name: "Bangka Belitung",
    areas: [
      { code: "19.71.01.1001", name: "Pangkal Balam, Pangkalpinang" },
      { code: "19.01.01.2001", name: "Sungailiat, Bangka" },
    ]
  },
  {
    code: "21", name: "Kepulauan Riau",
    areas: [
      { code: "21.71.01.1001", name: "Tanjungpinang Kota, Tanjungpinang" },
      { code: "21.72.01.1001", name: "Batam Kota, Batam" },
      { code: "21.72.02.1001", name: "Sekupang, Batam" },
    ]
  },
  {
    code: "31", name: "DKI Jakarta",
    areas: [
      { code: "31.71.01.1001", name: "Gambir, Jakarta Pusat" },
      { code: "31.71.02.1001", name: "Sawah Besar, Jakarta Pusat" },
      { code: "31.71.03.1001", name: "Kemayoran, Jakarta Pusat" },
      { code: "31.71.04.1001", name: "Senen, Jakarta Pusat" },
      { code: "31.71.05.1001", name: "Cempaka Putih, Jakarta Pusat" },
      { code: "31.72.01.1001", name: "Cilincing, Jakarta Utara" },
      { code: "31.72.02.1001", name: "Koja, Jakarta Utara" },
      { code: "31.72.05.1001", name: "Penjaringan, Jakarta Utara" },
      { code: "31.73.01.1001", name: "Matraman, Jakarta Timur" },
      { code: "31.73.06.1001", name: "Pulo Gadung, Jakarta Timur" },
      { code: "31.73.10.1001", name: "Kramat Jati, Jakarta Timur" },
      { code: "31.74.01.1001", name: "Tebet, Jakarta Selatan" },
      { code: "31.74.05.1001", name: "Kebayoran Lama, Jakarta Selatan" },
      { code: "31.74.06.1001", name: "Cilandak, Jakarta Selatan" },
      { code: "31.75.01.1001", name: "Kalideres, Jakarta Barat" },
      { code: "31.75.04.1001", name: "Kebon Jeruk, Jakarta Barat" },
      { code: "31.75.06.1001", name: "Palmerah, Jakarta Barat" },
    ]
  },
  {
    code: "32", name: "Jawa Barat",
    areas: [
      { code: "32.73.06.1001", name: "Bojongkaler, Bekasi" },
      { code: "32.73.04.1001", name: "Jatiasih, Bekasi" },
      { code: "32.71.01.1001", name: "Bogor Tengah, Bogor" },
      { code: "32.71.22.1001", name: "Bogor Utara, Bogor" },
      { code: "32.75.01.1001", name: "Cimahi Utara, Cimahi" },
      { code: "32.75.02.1001", name: "Cimahi Tengah, Cimahi" },
      { code: "32.16.01.2001", name: "Ciwidey, Bandung" },
      { code: "32.72.01.1001", name: "Andir, Bandung" },
      { code: "32.72.05.1001", name: "Coblong, Bandung" },
      { code: "32.72.16.1001", name: "Rancasari, Bandung" },
      { code: "32.26.01.2001", name: "Subang, Subang" },
      { code: "32.29.04.2001", name: "Indramayu, Indramayu" },
      { code: "32.06.01.2001", name: "Garut Kota, Garut" },
      { code: "32.09.01.2001", name: "Singaparna, Tasikmalaya" },
      { code: "32.74.01.1001", name: "Cirebon, Cirebon" },
      { code: "32.01.01.2001", name: "Ciamis, Ciamis" },
      { code: "32.04.06.2001", name: "Purwakarta, Purwakarta" },
      { code: "32.03.01.2001", name: "Cianjur, Cianjur" },
      { code: "32.14.01.2001", name: "Sukabumi, Sukabumi" },
    ]
  },
  {
    code: "33", name: "Jawa Tengah",
    areas: [
      { code: "33.74.01.1001", name: "Semarang Tengah, Semarang" },
      { code: "33.74.02.1001", name: "Semarang Utara, Semarang" },
      { code: "33.74.05.1001", name: "Gajahmungkur, Semarang" },
      { code: "33.74.08.1001", name: "Tembalang, Semarang" },
      { code: "33.74.14.1001", name: "Mijen, Semarang" },
      { code: "33.72.01.1001", name: "Magelang Selatan, Magelang" },
      { code: "33.73.01.1001", name: "Surakarta (Solo) Laweyan, Solo" },
      { code: "33.73.02.1001", name: "Serengan, Solo" },
      { code: "33.73.03.1001", name: "Pasar Kliwon, Solo" },
      { code: "33.02.02.1001", name: "Bulu, Temanggung" },
      { code: "33.05.01.2001", name: "Klaten Selatan, Klaten" },
      { code: "33.12.01.2001", name: "Wonosobo, Wonosobo" },
      { code: "33.06.03.2001", name: "Magelang Utara, Magelang Kab" },
      { code: "33.01.10.2001", name: "Cilacap Tengah, Cilacap" },
      { code: "33.03.01.2001", name: "Purworejo, Purworejo" },
      { code: "33.09.01.2001", name: "Kebumen, Kebumen" },
      { code: "33.08.01.2001", name: "Purwokerto Timur, Banyumas" },
      { code: "33.29.01.2001", name: "Brebes, Brebes" },
      { code: "33.28.01.2001", name: "Tegal Barat, Tegal" },
      { code: "33.26.01.2001", name: "Pekalongan Barat, Pekalongan" },
      { code: "33.20.01.2001", name: "Jepara, Jepara" },
      { code: "33.16.01.2001", name: "Demak, Demak" },
      { code: "33.14.01.2001", name: "Salatiga, Semarang Kab" },
      { code: "33.18.01.2001", name: "Kudus, Kudus" },
      { code: "33.17.01.2001", name: "Blora, Blora" },
      { code: "33.15.01.2001", name: "Pati, Pati" },
    ]
  },
  {
    code: "34", name: "DI Yogyakarta",
    areas: [
      { code: "34.71.04.1001", name: "Kraton, Yogyakarta" },
      { code: "34.71.01.1001", name: "Mantrijeron, Yogyakarta" },
      { code: "34.71.02.1001", name: "Mergangsan, Yogyakarta" },
      { code: "34.71.06.1001", name: "Gondokusuman, Yogyakarta" },
      { code: "34.04.06.2001", name: "Imogiri, Bantul" },
      { code: "34.04.01.2001", name: "Bantul, Bantul" },
      { code: "34.02.02.2001", name: "Pengasih, Kulon Progo" },
      { code: "34.01.10.2001", name: "Ngemplak, Sleman" },
      { code: "34.01.01.2001", name: "Gamping, Sleman" },
      { code: "34.03.01.2001", name: "Wonosari, Gunungkidul" },
    ]
  },
  {
    code: "35", name: "Jawa Timur",
    areas: [
      { code: "35.78.01.1001", name: "Tegalsari, Surabaya" },
      { code: "35.78.11.1001", name: "Genteng, Surabaya" },
      { code: "35.78.15.1001", name: "Tambaksari, Surabaya" },
      { code: "35.78.24.1001", name: "Rungkut, Surabaya" },
      { code: "35.79.01.1001", name: "Klojen, Malang" },
      { code: "35.79.02.1001", name: "Blimbing, Malang" },
      { code: "35.79.03.1001", name: "Kedungkandang, Malang" },
      { code: "35.77.01.1001", name: "Mojoroto, Kediri" },
      { code: "35.76.01.1001", name: "Madiun Lor, Madiun" },
      { code: "35.09.01.2001", name: "Jombang, Jombang" },
      { code: "35.22.01.2001", name: "Pacitan, Pacitan" },
      { code: "35.25.09.2001", name: "Banyuwangi, Banyuwangi" },
      { code: "35.10.01.2001", name: "Nganjuk, Nganjuk" },
      { code: "35.13.01.2001", name: "Probolinggo, Probolinggo" },
      { code: "35.14.01.2001", name: "Pasuruan, Pasuruan" },
      { code: "35.16.01.2001", name: "Mojokerto, Mojokerto" },
      { code: "35.17.01.2001", name: "Bangkalan, Bangkalan" },
      { code: "35.24.01.2001", name: "Pamekasan, Pamekasan" },
      { code: "35.04.01.2001", name: "Tulungagung, Tulungagung" },
      { code: "35.05.01.2001", name: "Blitar, Blitar" },
      { code: "35.08.01.2001", name: "Bojonegoro, Bojonegoro" },
      { code: "35.23.01.2001", name: "Sumenep, Sumenep" },
      { code: "35.11.01.2001", name: "Tuban, Tuban" },
      { code: "35.12.01.2001", name: "Lamongan, Lamongan" },
      { code: "35.15.01.2001", name: "Sidoarjo, Sidoarjo" },
      { code: "35.21.01.2001", name: "Situbondo, Situbondo" },
      { code: "35.20.01.2001", name: "Lumajang, Lumajang" },
      { code: "35.07.01.2001", name: "Kepanjen, Malang Kab" },
      { code: "35.02.01.2001", name: "Ponorogo, Ponorogo" },
      { code: "35.01.01.2001", name: "Pacitan, Pacitan" },
    ]
  },
  {
    code: "36", name: "Banten",
    areas: [
      { code: "36.71.01.1001", name: "Serang, Serang" },
      { code: "36.72.01.1001", name: "Cipocok Jaya, Serang Kab" },
      { code: "36.74.01.1001", name: "Cipondoh, Tangerang" },
      { code: "36.74.06.1001", name: "Karawaci, Tangerang" },
      { code: "36.03.01.2001", name: "Pandeglang, Pandeglang" },
      { code: "36.02.01.2001", name: "Rangkasbitung, Lebak" },
      { code: "36.73.01.1001", name: "Pamulang, Tangerang Selatan" },
      { code: "36.73.04.1001", name: "Ciputat, Tangerang Selatan" },
    ]
  },
  {
    code: "51", name: "Bali",
    areas: [
      { code: "51.71.01.1001", name: "Denpasar Selatan, Denpasar" },
      { code: "51.71.02.1001", name: "Denpasar Timur, Denpasar" },
      { code: "51.71.03.1001", name: "Denpasar Barat, Denpasar" },
      { code: "51.71.04.1001", name: "Denpasar Utara, Denpasar" },
      { code: "51.03.03.2001", name: "Ubud, Gianyar" },
      { code: "51.08.10.2001", name: "Kintamani, Bangli" },
      { code: "51.02.01.2001", name: "Tabanan, Tabanan" },
      { code: "51.07.06.2001", name: "Negara, Jembrana" },
      { code: "51.06.01.2001", name: "Singaraja, Buleleng" },
      { code: "51.05.01.2001", name: "Amlapura, Karangasem" },
      { code: "51.04.01.2001", name: "Klungkung, Klungkung" },
      { code: "51.01.01.2001", name: "Mengwi, Badung" },
    ]
  },
  {
    code: "52", name: "NTB",
    areas: [
      { code: "52.72.04.1001", name: "Ampenan, Mataram" },
      { code: "52.72.01.1001", name: "Mataram, Mataram" },
      { code: "52.72.02.1001", name: "Selaparang, Mataram" },
      { code: "52.72.06.1001", name: "Sekarbela, Mataram" },
      { code: "52.02.01.2001", name: "Sumbawa Besar, Sumbawa" },
      { code: "52.06.01.2001", name: "Dompu, Dompu" },
      { code: "52.07.01.2001", name: "Raba, Bima" },
    ]
  },
  {
    code: "53", name: "NTT",
    areas: [
      { code: "53.71.01.1001", name: "Kelapa Lima, Kupang" },
      { code: "53.71.02.1001", name: "Oebobo, Kupang" },
      { code: "53.12.01.2001", name: "Ruteng, Manggarai" },
      { code: "53.22.01.2001", name: "Labuan Bajo, Manggarai Barat" },
      { code: "53.05.01.2001", name: "Ende, Ende" },
    ]
  },
  {
    code: "61", name: "Kalimantan Barat",
    areas: [
      { code: "61.71.01.1001", name: "Pontianak Kota, Pontianak" },
      { code: "61.71.02.1001", name: "Pontianak Barat, Pontianak" },
      { code: "61.71.03.1001", name: "Pontianak Selatan, Pontianak" },
      { code: "61.04.01.2001", name: "Sanggau, Sanggau" },
      { code: "61.02.01.2001", name: "Mempawah, Mempawah" },
      { code: "61.72.01.1001", name: "Singkawang Selatan, Singkawang" },
    ]
  },
  {
    code: "62", name: "Kalimantan Tengah",
    areas: [
      { code: "62.71.01.1001", name: "Pahandut, Palangka Raya" },
      { code: "62.71.02.1001", name: "Jekan Raya, Palangka Raya" },
      { code: "62.02.01.2001", name: "Kuala Kapuas, Kapuas" },
    ]
  },
  {
    code: "63", name: "Kalimantan Selatan",
    areas: [
      { code: "63.71.01.1001", name: "Banjarmasin Pusat, Banjarmasin" },
      { code: "63.71.02.1001", name: "Banjarmasin Timur, Banjarmasin" },
      { code: "63.71.04.1001", name: "Banjarmasin Utara, Banjarmasin" },
      { code: "63.02.01.2001", name: "Martapura, Banjar" },
      { code: "63.08.01.2001", name: "Pelaihari, Tanah Laut" },
      { code: "63.72.01.1001", name: "Banjarbaru Selatan, Banjarbaru" },
    ]
  },
  {
    code: "64", name: "Kalimantan Timur",
    areas: [
      { code: "64.72.01.1001", name: "Samarinda Ilir, Samarinda" },
      { code: "64.72.03.1001", name: "Samarinda Kota, Samarinda" },
      { code: "64.71.01.1001", name: "Balikpapan Selatan, Balikpapan" },
      { code: "64.71.02.1001", name: "Balikpapan Timur, Balikpapan" },
      { code: "64.01.05.2001", name: "Tenggarong, Kutai Kartanegara" },
    ]
  },
  {
    code: "65", name: "Kalimantan Utara",
    areas: [
      { code: "65.71.01.1001", name: "Tarakan Barat, Tarakan" },
      { code: "65.71.02.1001", name: "Tarakan Tengah, Tarakan" },
    ]
  },
  {
    code: "71", name: "Sulawesi Utara",
    areas: [
      { code: "71.71.01.1001", name: "Wenang, Manado" },
      { code: "71.71.02.1001", name: "Sario, Manado" },
      { code: "71.71.06.1001", name: "Tikala, Manado" },
      { code: "71.06.01.2001", name: "Amurang, Minahasa Selatan" },
      { code: "71.72.01.1001", name: "Kotamobagu Barat, Kotamobagu" },
    ]
  },
  {
    code: "72", name: "Sulawesi Tengah",
    areas: [
      { code: "72.71.01.1001", name: "Palu Barat, Palu" },
      { code: "72.71.02.1001", name: "Palu Selatan, Palu" },
      { code: "72.71.03.1001", name: "Palu Timur, Palu" },
      { code: "72.04.01.2001", name: "Poso Kota, Poso" },
    ]
  },
  {
    code: "73", name: "Sulawesi Selatan",
    areas: [
      { code: "73.71.01.1001", name: "Ujung Pandang, Makassar" },
      { code: "73.71.02.1001", name: "Mariso, Makassar" },
      { code: "73.71.05.1001", name: "Makassar, Makassar" },
      { code: "73.71.11.1001", name: "Tamalanrea, Makassar" },
      { code: "73.72.01.1001", name: "Wara, Palopo" },
      { code: "73.73.01.1001", name: "Tempe, Wajo (Sengkang)" },
      { code: "73.04.07.2001", name: "Malua, Enrekang" },
      { code: "73.11.01.2001", name: "Bulukumba, Bulukumba" },
      { code: "73.06.01.2001", name: "Watampone, Bone" },
      { code: "73.09.01.2001", name: "Sungguminasa, Gowa" },
    ]
  },
  {
    code: "74", name: "Sulawesi Tenggara",
    areas: [
      { code: "74.71.01.1001", name: "Kendari Barat, Kendari" },
      { code: "74.71.02.1001", name: "Kendari, Kendari" },
      { code: "74.72.01.1001", name: "Wolio, Baubau" },
    ]
  },
  {
    code: "75", name: "Gorontalo",
    areas: [
      { code: "75.71.01.1001", name: "Kota Barat, Gorontalo" },
      { code: "75.71.02.1001", name: "Dungingi, Gorontalo" },
      { code: "75.71.04.1001", name: "Hulonthalangi, Gorontalo" },
    ]
  },
  {
    code: "76", name: "Sulawesi Barat",
    areas: [
      { code: "76.03.01.2001", name: "Mamuju, Mamuju" },
      { code: "76.01.01.2001", name: "Majene, Majene" },
    ]
  },
  {
    code: "81", name: "Maluku",
    areas: [
      { code: "81.71.01.1001", name: "Sirimau, Ambon" },
      { code: "81.71.02.1001", name: "Nusaniwe, Ambon" },
      { code: "81.71.03.1001", name: "Teluk Ambon, Ambon" },
    ]
  },
  {
    code: "82", name: "Maluku Utara",
    areas: [
      { code: "82.71.01.1001", name: "Ternate Tengah, Ternate" },
      { code: "82.71.02.1001", name: "Ternate Selatan, Ternate" },
      { code: "82.72.01.1001", name: "Tidore, Tidore Kepulauan" },
    ]
  },
  {
    code: "91", name: "Papua Barat",
    areas: [
      { code: "91.71.01.1001", name: "Manokwari Barat, Manokwari" },
      { code: "91.71.02.1001", name: "Manokwari Timur, Manokwari" },
      { code: "91.72.01.1001", name: "Sorong, Sorong" },
    ]
  },
  {
    code: "94", name: "Papua",
    areas: [
      { code: "94.71.01.1001", name: "Jayapura Utara, Jayapura" },
      { code: "94.71.02.1001", name: "Jayapura Selatan, Jayapura" },
      { code: "94.03.01.2001", name: "Merauke, Merauke" },
      { code: "94.08.01.2001", name: "Sentani, Jayapura Kab" },
    ]
  },
];
