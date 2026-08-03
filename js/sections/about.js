/**
 * SMKN 1 BOYOLANGU - TENTANG KAMI SECTION COMPONENT
 */

document.getElementById('section-about').innerHTML = `
  <section class="section section-about" id="tentang">
    <div class="container">
      <div class="about-header-wrapper" data-reveal="fade-up">
        <div class="about-header-content">
          <span class="section-tag-green">TENTANG KAMI</span>
          <h2 class="section-title">
            Sekolah dengan Komitmen <br>Mencetak <span class="highlight-green">Generasi Unggul</span>
          </h2>
          <p class="about-desc">
            SMK Negeri 1 Boyolangu mencetak lulusan yang unggul, berkarakter, dan siap kerja melalui pembelajaran berbasis proyek serta kerja sama dengan dunia industri.
          </p>
          <a href="#jurusan" class="btn btn-pill-outline" id="btnAboutMore">
            Lihat Selengkapnya
          </a>
        </div>
      </div>

      <div class="about-cards-grid">
        <!-- Visi -->
        <div class="about-card" data-reveal="fade-up" data-tilt>
          <div class="card-icon-circle">
            <img src="assets/icons/flag.png" alt="Visi Icon" class="icon-img">
          </div>
          <h3>Visi</h3>
          <p>Unggul, berkarakter, siap kerja, wirausaha, dan studi lanjut.</p>
        </div>

        <!-- Misi -->
        <div class="about-card" data-reveal="fade-up" data-tilt>
          <div class="card-icon-circle">
            <img src="assets/icons/graduation.png" alt="Misi Icon" class="icon-img">
          </div>
          <h3>Misi</h3>
          <p>Membangun hardskill, softskill, dan karakter siswa melalui pembelajaran berbasis proyek dan Teaching Factory.</p>
        </div>

        <!-- Sejarah -->
        <div class="about-card" data-reveal="fade-up" data-tilt>
          <div class="card-icon-circle">
            <img src="assets/icons/history.png" alt="Sejarah Icon" class="icon-img">
          </div>
          <h3>Sejarah</h3>
          <p>SMK Negeri 1 Boyolangu berawal dari SMEA Mardi Putero yang didirikan oleh Yayasan Mardi Putero pada tahun 1960/1961.</p>
        </div>
      </div>
    </div>
  </section>
`;
