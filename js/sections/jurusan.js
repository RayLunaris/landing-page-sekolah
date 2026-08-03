/**
 * SMKN 1 BOYOLANGU - PROGRAM KEAHLIAN SECTION COMPONENT
 */

document.getElementById('section-jurusan').innerHTML = `
  <section class="section section-jurusan" id="jurusan">
    <div class="container">
      <div class="section-header center" data-reveal="fade-up">
        <span class="section-tag-green">PROGRAM KEAHLIAN</span>
        <h2 class="section-title">Program Keahlian Kami</h2>
        <p class="section-subtitle">
          Temukan jurusan yang sesuai dengan minat dan bakatmu untuk mempersiapkan masa depan.
        </p>
      </div>

      <div class="jurusan-grid">
        <!-- RPL -->
        <div class="jurusan-card" data-reveal="fade-up" data-tilt>
          <div class="jurusan-img-box">
            <img src="assets/images/rpl.jpg" alt="Rekayasa Perangkat Lunak">
            <span class="jurusan-badge-dark">RPL</span>
          </div>
          <div class="jurusan-content">
            <h3>Rekayasa Perangkat Lunak</h3>
            <p>Membekali siswa dengan keterampilan pemrograman dan pengembangan aplikasi web serta mobile.</p>
          </div>
        </div>

        <!-- AKL -->
        <div class="jurusan-card" data-reveal="fade-up" data-tilt>
          <div class="jurusan-img-box">
            <img src="assets/images/akl.jpg" alt="Akuntansi">
            <span class="jurusan-badge-dark">AKL</span>
          </div>
          <div class="jurusan-content">
            <h3>Akuntansi</h3>
            <p>Melatih siswa dalam pengelolaan keuangan dan penyusunan laporan sesuai standar dunia kerja.</p>
          </div>
        </div>

        <!-- TKJ -->
        <div class="jurusan-card" data-reveal="fade-up" data-tilt>
          <div class="jurusan-img-box">
            <img src="assets/images/tkj.jpg" alt="Teknik Komputer dan Jaringan">
            <span class="jurusan-badge-dark">TKJ</span>
          </div>
          <div class="jurusan-content">
            <h3>Teknik Komputer dan Jaringan</h3>
            <p>Mendidik siswa menguasai instalasi jaringan dan administrasi sistem komputer.</p>
          </div>
        </div>

        <!-- AN -->
        <div class="jurusan-card" data-reveal="fade-up" data-tilt>
          <div class="jurusan-img-box">
            <img src="assets/images/animasi.jpg" alt="Animasi">
            <span class="jurusan-badge-dark">AN</span>
          </div>
          <div class="jurusan-content">
            <h3>Animasi</h3>
            <p>Mengasah kreativitas siswa dalam produksi animasi 2D dan 3D serta desain karakter.</p>
          </div>
        </div>
      </div>

      <div class="jurusan-cta-center" data-reveal="fade-up">
        <a href="#kontak" class="btn btn-pill-outline">Lihat Selengkapnya</a>
      </div>
    </div>
  </section>
`;
