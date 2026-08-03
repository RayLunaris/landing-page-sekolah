# Product Requirement Document (PRD)
## Landing Page SMKN 1 Boyolangu

---

## 1. Executive Summary & Objective

- **Nama Proyek:** Landing Page Website SMKN 1 Boyolangu
- **Tujuan Utama:** Membangun landing page modern, intuitif, dan responsif untuk mempublikasikan profil sekolah, program keahlian (jurusan), fasilitas, galeri kegiatan, serta kanal kontak secara resmi.
- **Teknologi Utama:** HTML5, CSS3 (Vanilla / Flexbox & Grid), JavaScript Native (ES6).
- **Target Penyelesaian:** Q3 2026

---

## 2. Target Audience & Stakeholders

1. **Calon Siswa & Orang Tua / Wali:** Mencari informasi jurusan, fasilitas, keunggulan sekolah, dan kontak/lokasi pendaftaran.
2. **Siswa Aktif & Alumni:** Melihat momen galeri dan berita/kegiatan sekolah.
3. **Mitra Industri & Perguruan Tinggi:** Melihat profil reputasi, program penguatan Tefa, serta potensi kerja sama.

---

## 3. Visual & Design Guidelines

### 3.1 Color Palette
- **Primary Green:** `#1b5e20` / `#2e7d32` (Identitas utama sekolah)
- **Accent Green:** `#4caf50` / `#81c784`
- **Background Light:** `#f7f9f6` / `#ffffff`
- **Text Dark:** `#111111` / `#333333`
- **Text Muted:** `#666666` / `#aaaaaa`
- **Dark Footer Bg:** `#192419`

### 3.2 Typography & Style
- **Font Family:** `Poppins`, `Inter`, sans-serif.
- **Hierarchy:**
  - Hero Heading (H1): 42px (Desktop) / 30px (Mobile)
  - Section Heading (H2): 28px - 36px
  - Sub-heading / Card Title (H3/H4): 15px - 18px
  - Body Text: 13px - 14px

---

## 4. Page Architecture & Section Breakdowns

### 4.1 Navigation Bar (Sticky Header)
- **Komponen:**
  - Logo SMKN 1 Boyolangu & Teks Nama Sekolah.
  - Menu Navigasi: `Home`, `Tentang Kami`, `Program Keahlian`, `Galeri`, `Contact`.
- **Perilaku:** Sticky top dengan latar belakang semi-transparan (`rgba(255, 255, 255, 0.95)`) dan bayangan lembut.

### 4.2 Hero Section
- **Komponen:**
  - Background image sekolah/fasilitas dengan overlay gelap (`rgba(0,0,0,0.55)`).
  - Sub-header: *"WELCOME TO"*.
  - Main Title: *"SMK NEGERI 1 BOYOLANGU"*.
  - Deskripsi singkat visi lingkungan belajar.
  - Call-to-Action (CTA): Tombol *"Jelajahi Sekolah"* & *"Hubungi Kami"*.

### 4.3 About Section ("Tentang Kami")
- **Komponen:**
  - Header Tag: `TENTANG KAMI`.
  - Headline: *"Sekolah dengan Komitmen Mencetak Generasi Unggul"*.
  - Card Grid (3 Kolom):
    1. **Visi:** Unggul, berkarakter, siap kerja, wirausaha, & studi lanjut.
    2. **Misi:** Membangun hardskill, softskill, & karakter lewat proyek nyata.
    3. **Sejarah:** Latar belakang berdirinya sekolah dari SMEA Mardi Putero (1960/1961).

### 4.4 Why Choose Us Section ("Keunggulan Kami")
- **Komponen:**
  - Header Tag: `KEUNGGULAN KAMI`.
  - Card Grid (3 Kolom Flex Card):
    1. **Penguatan Tefa:** KB-pusat pengembangan bahasa asing.
    2. **Bekerja di Jepang:** Siap studi lanjut & bekerja di Jerman & Jepang.
    3. **Kampus D3 PENS:** Kelas D3 PENS langsung di sekolah.

### 4.5 Program Keahlian Section ("Jurusan")
- **Komponen:**
  - Grid Card (4 Kolom):
    1. **RPL (Rekayasa Perangkat Lunak)** - Mendidik talenta digital masa depan.
    2. **AKL (Akuntansi & Keuangan Lembaga)** - Pengelolaan keuangan & laporan standar industri.
    3. **TKJ (Teknik Komputer & Jaringan)** - Instalasi jaringan, server, & keamanan siber.
    4. **AN (Animasi)** - Animasi 2D/3D, desain karakter, & storytelling visual.
  - Badge singkat di atas gambar jurusan.
  - Tombol CTA: *"Lihat Selengkapnya"*.

### 4.6 Fasilitas Sekolah Section
- **Komponen:**
  - Grid Card (3 Kolom) dengan efek visual offset/staggered layout:
    1. **Laboratorium:** Komputer & perangkat lunak modern.
    2. **Perpustakaan:** Koleksi buku & sumber belajar digital.
    3. **Ruang Kelas:** Ruang belajar nyaman & kondusif.
  - Floating badge icon di tengah/bawah gambar fasilitas.

### 4.7 Galeri Sekolah Section
- **Komponen:**
  - Split Layout (2 Kolom):
    - **Sisi Kiri:** Composition stacked/overlapping images.
    - **Sisi Kanan:** Teks *"Momen Berharga di SMKN 1 Boyolangu"* + Deskripsi + CTA *"Lihat Seluruh Galeri"*.

### 4.8 Contact Us Section
- **Komponen:**
  - Form Input: `Name`, `Number`, `Email`, `Message`, dan tombol submit `Send message`.
  - Embed Interactive Google Maps lokasi sekolah (Boyolangu, Tulungagung).

### 4.9 Footer Section
- **Komponen:**
  - Brand Logo + Ringkasan Visi.
  - Quick Links (Navigasi cepat).
  - Contact Info (Alamat: Jl. Ki Mangunsarkoro No. 01 Tulungagung, Telp, Email).
  - Mini Map Preview.
  - Social Media Links (Instagram, TikTok, YouTube).
  - Copyright Notice (`© 2026 SMKN 1 Boyolangu`).

---

## 5. Non-Functional Requirements

1. **Responsiveness:** Tampilan harus adatif sempurna pada resolusi Mobile (<768px), Tablet (768px - 1024px), dan Desktop (>1024px).
2. **Performance:** Memuat gambar yang teroptimasi, waktu pemuatan halaman < 2 detik.
3. **Accessibility:** Kontras warna teks memenuhi standar WCAG (minimal 4.5:1), tombol & form input memiliki ukuran sentuh yang memadai.
4. **Code Quality:** Struktur HTML5 yang semantik, stylesheet CSS modular/bersih, dan script JS yang efisien tanpa library eksternal berlebih.

---

## 6. Technical Deliverables

- `index.html` — Struktur halaman lengkap.
- `style.css` — Seluruh tata letak, warna, responsivitas, dan styling UI.
- `script.js` — Logika smooth scrolling dan penanganan submit form.
