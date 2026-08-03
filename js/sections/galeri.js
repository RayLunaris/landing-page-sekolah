/**
 * SMKN 1 BOYOLANGU - GALERI SEKOLAH SECTION COMPONENT
 */

document.getElementById('section-galeri').innerHTML = `
  <section class="section section-galeri" id="galeri">
    <div class="bg-wavy-accent wavy-right-bottom"></div>
    <div class="container">
      <div class="galeri-split-layout">
        <!-- Left Side: Tilted Stacked Photo Composition -->
        <div class="galeri-composition-wrapper" data-reveal="fade-right">
          <div class="photo-card card-main-tilted" data-tilt>
            <img src="assets/images/galeri-piala.png" alt="Piala Prestasi SMKN 1 Boyolangu">
          </div>
          <div class="photo-card card-sub-tilted" data-tilt>
            <img src="assets/images/galeri-trophies.jpg" alt="Piala dan Penghargaan SMKN 1 Boyolangu">
          </div>
          <div class="photo-card card-mini-tilted" data-tilt>
            <img src="assets/images/galeri-confetti.jpg" alt="Perayaan Siswa SMKN 1 Boyolangu">
          </div>
        </div>

        <!-- Right Side: Content Text -->
        <div class="galeri-text-content" data-reveal="fade-left">
          <span class="section-tag-green">GALERI SEKOLAH</span>
          <h2 class="section-title">
            Momen Berharga di <br><span class="highlight-green">SMKN 1 Boyolangu</span>
          </h2>
          <p class="galeri-desc">
            Lihatlah keseharian kami, dari aktivitas belajar di kelas, praktikum di laboratorium, hingga prestasi yang kami raih di tingkat nasional.
          </p>
          <a href="#galeri" class="btn btn-pill-outline" id="btnLihatGaleri">
            Lihat Seluruh Galeri
          </a>
        </div>
      </div>
    </div>
  </section>
`;
