/* ==========================================================================
   DATA SITUS COMED  —  file ini yang Anda edit, tidak perlu menyentuh index.html
   --------------------------------------------------------------------------
   1. COMED_CONFIG      : kontak, link pendaftaran, alamat
   2. COMED_CATEGORIES  : bidang kajian (muncul di Beranda dan filter peta)
   3. COMED_PROJECTS    : proyek yang tampil di menu Proyek (peta Indonesia)

   CATATAN PENTING
   - Semua proyek di bawah ini adalah DATA CONTOH (contoh:true) agar tampilan
     bisa dilihat. Ganti dengan proyek COMED yang sebenarnya.
     Jika contoh:true dihapus / diubah menjadi false, label "data contoh"
     di situs otomatis hilang.
   - Koordinat: lat (lintang, selatan = negatif), lng (bujur).
   - bounds: kotak domain model [[lat selatan, lng barat], [lat utara, lng timur]].
     Di peta, kotak ini digambar bersama jaring-jaring mesh ilustrasi.
   - category harus sama persis dengan salah satu name di COMED_CATEGORIES.
   - outputs: tiap output boleh diberi href (link file Google Drive, PDF, dsb.).
   ========================================================================== */

window.COMED_CONFIG = {
  joinLink: "#/kontak",                       // ganti dengan link formulir pendaftaran
  whatsapp: "https://wa.me/",                 // contoh: https://wa.me/6281234567890
  address:  "Fakultas Perikanan dan Ilmu Kelautan, Universitas Diponegoro, Tembalang, Semarang",
  contacts: [
    { icon: "mail",  label: "Email",     value: "[isi email COMED]",      href: "mailto:" },
    { icon: "insta", label: "Instagram", value: "[isi akun Instagram]",   href: "https://instagram.com/" },
    { icon: "chat",  label: "WhatsApp",  value: "[isi nomor WhatsApp]",   href: "https://wa.me/" }
  ]
};

window.COMED_CATEGORIES = [
  { name: "Hidrodinamika", icon: "waves",
    desc: "Pasang surut, arus, dan sirkulasi massa air di perairan pesisir, teluk, dan selat." },
  { name: "Gelombang & Struktur Pantai", icon: "breakwater",
    desc: "Pembangkitan dan transformasi gelombang serta efektivitas bangunan pantai." },
  { name: "Sedimen & Morfologi", icon: "layers",
    desc: "Transpor sedimen, sedimentasi, dan perubahan garis pantai dari waktu ke waktu." },
  { name: "Energi Laut", icon: "bolt",
    desc: "Kajian potensi energi arus dan pasang surut sebagai sumber pembangkit listrik." },
  { name: "Banjir Rob", icon: "drop",
    desc: "Pemodelan genangan pesisir akibat pasang, penurunan tanah, dan kenaikan muka laut." }
];

window.COMED_PROJECTS = [
  {
    id: "semarang-demak",
    contoh: true,
    title: "Morfologi Pesisir Semarang–Demak",
    region: "Pesisir Semarang–Demak",
    province: "Jawa Tengah",
    lat: -6.93, lng: 110.52,
    bounds: [[-7.02, 110.30], [-6.82, 110.72]],
    year: 2026,
    status: "Berjalan",
    category: "Sedimen & Morfologi",
    grid: "Curvilinear, 50–400 m",
    summary: "Kajian perubahan garis pantai dan pola sedimentasi di pesisir Semarang–Demak menggunakan model hidrodinamika dan morfologi yang digerakkan oleh pasang surut dan gelombang.",
    tasks: [
      "Mengumpulkan data batimetri, garis pantai, dan data pasang surut",
      "Menyusun grid curvilinear dengan resolusi lebih rapat di dekat pantai",
      "Menjalankan simulasi pasang surut dan gelombang musiman",
      "Kalibrasi dan validasi terhadap data pengamatan",
      "Menganalisis perubahan garis pantai dan sebaran sedimen"
    ],
    outputs: [
      { type: "Laporan", name: "Laporan teknis kajian morfologi pesisir", href: "" },
      { type: "Peta",    name: "Peta perubahan garis pantai", href: "" },
      { type: "Animasi", name: "Animasi sebaran sedimen tersuspensi", href: "" }
    ],
    tools: ["Delft3D", "QGIS", "Python"]
  },
  {
    id: "benoa",
    contoh: true,
    title: "Hidrodinamika Pasang Surut Perairan Benoa",
    region: "Perairan Benoa",
    province: "Bali",
    lat: -8.76, lng: 115.22,
    bounds: [[-8.86, 115.08], [-8.66, 115.36]],
    year: 2026,
    status: "Selesai",
    category: "Hidrodinamika",
    grid: "Rectilinear, 100–300 m",
    summary: "Simulasi pasang surut dan arus di perairan Benoa, divalidasi dengan data pengamatan muka air dari stasiun pasut terdekat.",
    tasks: [
      "Menyiapkan batimetri dan syarat batas terbuka dari data sekunder",
      "Menjalankan simulasi pasang surut selama satu bulan",
      "Membandingkan muka air model dengan data pengamatan",
      "Menghitung metrik kesalahan (NRMSE, MAE) dan menganalisis selisih fase"
    ],
    outputs: [
      { type: "Laporan", name: "Laporan validasi model pasang surut", href: "" },
      { type: "Grafik",  name: "Perbandingan muka air model dan pengamatan", href: "" },
      { type: "Peta",    name: "Peta kecepatan arus saat pasang dan surut", href: "" }
    ],
    tools: ["Delft3D", "MATLAB", "Excel"]
  },
  {
    id: "glagah",
    contoh: true,
    title: "Evaluasi Pemecah Gelombang Muara Glagah",
    region: "Muara Sungai Glagah, Kulon Progo",
    province: "DI Yogyakarta",
    lat: -7.92, lng: 110.06,
    bounds: [[-7.98, 109.98], [-7.86, 110.14]],
    year: 2026,
    status: "Selesai",
    category: "Gelombang & Struktur Pantai",
    grid: "Flexible mesh, 20–200 m",
    summary: "Evaluasi efektivitas pemecah gelombang di muara dalam meredam energi gelombang dan menjaga alur muara dari sedimentasi.",
    tasks: [
      "Menyusun data gelombang dan angin hasil analisis arah dominan",
      "Memodelkan transformasi gelombang sebelum dan sesudah struktur",
      "Membandingkan tinggi gelombang di dalam dan luar kolam muara",
      "Menyusun rekomendasi perbaikan tata letak struktur"
    ],
    outputs: [
      { type: "Laporan", name: "Laporan evaluasi efektivitas pemecah gelombang", href: "" },
      { type: "Peta",    name: "Peta sebaran tinggi gelombang", href: "" }
    ],
    tools: ["MIKE 21", "SWAN", "QGIS"]
  },
  {
    id: "selat-lombok",
    contoh: true,
    title: "Potensi Energi Arus Selat Lombok",
    region: "Selat Lombok",
    province: "Bali – Nusa Tenggara Barat",
    lat: -8.62, lng: 115.78,
    bounds: [[-9.05, 115.40], [-8.20, 116.20]],
    year: 2026,
    status: "Berjalan",
    category: "Energi Laut",
    grid: "Flexible mesh, 200–2000 m",
    summary: "Pemodelan 3D arus di selat untuk memetakan lokasi berkecepatan tinggi dan menghitung potensi daya listrik dari arus laut.",
    tasks: [
      "Menyusun domain model dan syarat batas utara–selatan",
      "Menjalankan simulasi arus 3D selama beberapa siklus pasang surut",
      "Validasi kecepatan arus terhadap data pengukuran",
      "Menghitung kerapatan daya dan estimasi energi tahunan"
    ],
    outputs: [
      { type: "Model",   name: "Model arus 3D Selat Lombok", href: "" },
      { type: "Peta",    name: "Peta kerapatan daya arus", href: "" },
      { type: "Laporan", name: "Ringkasan potensi energi arus", href: "" }
    ],
    tools: ["MIKE 3", "MATLAB", "Python"]
  },
  {
    id: "pekalongan",
    contoh: true,
    title: "Skenario Banjir Rob Kota Pekalongan",
    region: "Kota Pekalongan",
    province: "Jawa Tengah",
    lat: -6.87, lng: 109.68,
    bounds: [[-6.98, 109.52], [-6.78, 109.86]],
    year: 2026,
    status: "Berjalan",
    category: "Banjir Rob",
    grid: "Flexible mesh, 30–300 m",
    summary: "Simulasi genangan pesisir pada beberapa skenario pasang dan kenaikan muka laut untuk mendukung perencanaan pengelolaan wilayah pesisir.",
    tasks: [
      "Mengolah data topografi dan penurunan tanah",
      "Menetapkan skenario pasang tertinggi dan kenaikan muka laut",
      "Menjalankan simulasi genangan",
      "Memetakan kedalaman dan luas genangan per skenario"
    ],
    outputs: [
      { type: "Peta",    name: "Peta genangan per skenario", href: "" },
      { type: "Laporan", name: "Laporan skenario banjir rob", href: "" }
    ],
    tools: ["Delft3D FM", "QGIS"]
  },
  {
    id: "teluk-jakarta",
    contoh: true,
    title: "Sirkulasi Arus Teluk Jakarta",
    region: "Teluk Jakarta",
    province: "DKI Jakarta",
    lat: -6.04, lng: 106.86,
    bounds: [[-6.16, 106.66], [-5.88, 107.06]],
    year: 2025,
    status: "Selesai",
    category: "Hidrodinamika",
    grid: "Curvilinear, 100–500 m",
    summary: "Pemodelan pola sirkulasi arus di Teluk Jakarta untuk memahami penyebaran massa air dan material tersuspensi dari muara sungai.",
    tasks: [
      "Menyusun grid dan batimetri teluk",
      "Memasukkan debit sungai dan gaya pasang surut",
      "Simulasi sirkulasi musim barat dan musim timur",
      "Analisis pola arus residu"
    ],
    outputs: [
      { type: "Laporan", name: "Laporan pola sirkulasi arus teluk", href: "" },
      { type: "Animasi", name: "Animasi arus pasang surut", href: "" }
    ],
    tools: ["Delft3D", "Python"]
  }
];
