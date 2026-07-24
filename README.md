# Koperasi Desa Merah Putih Desa Cipageran - Microsite Resmi

Website resmi **Koperasi Desa Merah Putih Desa Cipageran**, Cimahi Utara, Kabupaten Bandung, Provinsi Jawa Barat. Dikembangkan dengan arsitektur modern, cepat, responsif, SEO-friendly, dan berstandar perusahaan digital.

---

## 🌟 Fitur Utama

- **Profil Koperasi & Pengurus**: Sejarah pendirian, Visi, Misi, Legalitas resmi (AHU, NIB, SIUP), Timeline perkembangan (2018–2026), dan foto jajaran pengurus.
- **Potensi Ekonomi Desa**: Pemetaan sektor Pertanian, Perkebunan Kopi, Peternakan Sapi Perah, Perikanan Bioflok, UMKM, Agrowisata, dan Kerajinan Bambu beserta informasi peluang investasi.
- **E-Katalog Produk UMKM**: Katalog beras organik, kopi Arabika, susu murni, sayuran segar, dan sembako dengan pencarian, filter kategori, pengurutan harga, serta **pemesanan langsung via WhatsApp**.
- **Promo & Diskon Belanja**: Banner promo, kode voucher belanja, syarat & ketentuan, serta tombol salin kode otomatis.
- **Publikasi Artikel & Edukasi**: Berita desa, tips pengembangan UMKM, teknik agribisnis modern, serta waktu baca dan pembaca.
- **Galeri Dokumentasi**: Foto kegiatan RAT, pelatihan kewirausahaan, panen raya, dan bakti sosial dengan modal preview.
- **Kontak & Peta Interaktif**: Peta lokasi Google Maps, formulir pesan langsung, jam operasional kantor, dan sosial media.
- **Pendaftaran Anggota & UMKM**: Formulir pendaftaran anggota baru dan mitra UMKM yang terintegrasi langsung dengan WhatsApp Sekretariat.
- **Dark Mode & Light Mode**: Dukungan tema gelap/terang otomatis dan manual.
- **SEO & OpenGraph**: Metadata SEO lengkap, Google Structured Data (`JSON-LD Organization`), dan kartu preview sosial media.

---

## 🛠️ Teknologi yang Digunakan

- **Frontend Framework**: React 19 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS v4
- **Routing**: React Router v7
- **Icons**: Lucide React
- **Animations**: Motion (Framer Motion)
- **Data Management**: Structured JSON Modules (Mudah disesuaikan ke REST API / GraphQL)

---

## 🚀 Cara Menginstall & Menjalankan secara Lokal

### 1. Prasyarat
Pastikan komputer Anda telah terinstal:
- [Node.js](https://nodejs.org/) (Versi 18 ke atas)
- Package manager `npm`

### 2. Kloning & Install Dependensi
```bash
# Clone repositori
git clone https://github.com/username/koperasi-cipageran.git

# Masuk ke direktori
cd koperasi-cipageran

# Install seluruh paket dependensi
npm install
```

### 3. Jalankan Dev Server
```bash
npm run dev
```
Buka browser dan akses alamat `http://localhost:3000`.

### 4. Build untuk Produksi
```bash
npm run build
```
Hasil build siap rilis akan berada di folder `dist/`.

---

## 📦 Panduan Deployment

### A. Deployment ke Vercel

1. Buat akun di [Vercel](https://vercel.com/).
2. Hubungkan akun GitHub Anda.
3. Import repositori proyek `koperasi-cipageran`.
4. Pilih **Framework Preset: Vite**.
5. Klik **Deploy**. Vercel akan otomatis mendeteksi dan melakukan build.

### B. Deployment ke Firebase Hosting

1. Install Firebase CLI (jika belum):
   ```bash
   npm install -g firebase-tools
   ```
2. Login ke Firebase:
   ```bash
   firebase login
   ```
3. Inisialisasi Firebase pada direktori proyek:
   ```bash
   firebase init hosting
   ```
   - Pilih proyek Firebase Anda.
   - Set **Public directory** ke `dist`.
   - Pilih `Yes` untuk **Configure as a single-page app (rewrite all urls to /index.html)**.
4. Jalankan build dan deploy:
   ```bash
   npm run build
   firebase deploy --only hosting
   ```

---

## 📄 Struktur Folder Project

```
/
├── public/                  # Asset publik
├── src/
│   ├── components/          # Komponen UI reusable (Navbar, Footer, Cards, Modal, Badge, Button, SearchBar)
│   ├── context/             # Context Provider (ThemeContext for Dark Mode)
│   ├── data/                # Data JSON/TypeScript realistis Koperasi & Desa Cipageran
│   ├── pages/               # Halaman utama (Beranda, Profil, Potensi, Produk, Artikel, Promo, Galeri, Kontak)
│   ├── utils/               # Helper format IDR, tanggal, dan generator tautan WhatsApp
│   ├── types.ts             # Definisi TypeScript interfaces & types
│   ├── App.tsx              # Root component & Routing
│   ├── main.tsx             # Entry point React DOM
│   └── index.css            # Tailwind CSS Global import
├── index.html               # Entry point HTML & SEO base
├── package.json             # Manifes proyek & dependensi
└── vite.config.ts           # Konfigurasi Vite
```

---

## 🏛️ Lisensi & Hak Cipta
© 2026 Koperasi Desa Merah Putih Desa Cipageran, Cimahi Utara, Kabupaten Bandung, Jawa Barat. Hak Cipta Dilindungi Undang-Undang.
