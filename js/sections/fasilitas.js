/**
 * SMKN 1 BOYOLANGU - FASILITAS PENDUKUNG SECTION COMPONENT
 */

document.getElementById('section-fasilitas').innerHTML = `
  <section class="section section-fasilitas" id="fasilitas">
    <div class="bg-wavy-accent wavy-left"></div>
    <div class="container">
      <div class="section-header center" data-reveal="fade-up">
        <span class="section-tag-green">FASILITAS SEKOLAH</span>
        <h2 class="section-title">FASILITAS PENDUKUNG</h2>
        <p class="section-subtitle">
          Fasilitas yang mendukung proses belajar dan pengembangan potensi siswa.
        </p>
      </div>

      <div class="fasilitas-staggered-grid">
        <!-- Card 1: Laboratorium -->
        <div class="fasilitas-card" data-reveal="fade-up" data-tilt>
          <div class="fasilitas-img-box">
            <div class="fasilitas-img-wrap">
              <img src="assets/images/lab.jpg" alt="Laboratorium SMKN 1 Boyolangu">
            </div>
            <div class="floating-circle-icon">
              <i class="ri-macbook-line"></i>
            </div>
          </div>
          <div class="fasilitas-body">
            <h3>Laboratorium</h3>
            <p>Dilengkapi komputer dan software modern untuk praktik dan pembelajaran digital.</p>
            <a href="#kontak" class="link-more">Selengkapnya →</a>
          </div>
        </div>

        <!-- Card 2: Perpustakaan (Staggered down) -->
        <div class="fasilitas-card card-staggered" data-reveal="fade-up" data-tilt>
          <div class="fasilitas-img-box">
            <div class="fasilitas-img-wrap">
              <img src="assets/images/perpustakaan.jpg" alt="Perpustakaan SMKN 1 Boyolangu">
            </div>
            <div class="floating-circle-icon">
              <i class="ri-book-3-line"></i>
            </div>
          </div>
          <div class="fasilitas-body">
            <h3>Perpustakaan</h3>
            <p>Ruang belajar nyaman dengan koleksi buku dan sumber belajar digital yang lengkap.</p>
            <a href="#kontak" class="link-more">Selengkapnya →</a>
          </div>
        </div>

        <!-- Card 3: Ruang Kelas -->
        <div class="fasilitas-card" data-reveal="fade-up" data-tilt>
          <div class="fasilitas-img-box">
            <div class="fasilitas-img-wrap">
              <img src="assets/images/kelas.jpg" alt="Ruang Kelas SMKN 1 Boyolangu">
            </div>
            <div class="floating-circle-icon">
              <i class="ri-building-4-line"></i>
            </div>
          </div>
          <div class="fasilitas-body">
            <h3>Ruang Kelas</h3>
            <p>Ruang kelas luas dan nyaman untuk suasana belajar yang produktif.</p>
            <a href="#kontak" class="link-more">Selengkapnya →</a>
          </div>
        </div>
      </div>
    </div>
  </section>
`;
