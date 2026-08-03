/**
 * SMKN 1 BOYOLANGU - KEUNGGULAN KAMI SECTION COMPONENT
 */

document.getElementById('section-keunggulan').innerHTML = `
  <section class="section section-advantages" id="keunggulan">
    <!-- Decorative background curves -->
    <div class="bg-wavy-accent wavy-right"></div>
    <div class="container">
      <div class="section-header center" data-reveal="fade-up">
        <span class="section-tag-green">KEUNGGULAN KAMI</span>
        <h2 class="section-title">Why Choose Our School</h2>
      </div>

      <div class="advantages-grid">
        <!-- Card 1 -->
        <div class="advantage-card" data-reveal="fade-up" data-tilt>
          <div class="advantage-icon-circle">
            <img src="assets/icons/chart-line.png" alt="Penguatan Tefa Icon" class="icon-img">
          </div>
          <h3>Penguatan Tefa</h3>
          <p>KB-pusat pengembangan bahasa asing untuk mendukung kesiapan siswa menghadapi dunia kerja global.</p>
        </div>

        <!-- Card 2 -->
        <div class="advantage-card" data-reveal="fade-up" data-tilt>
          <div class="advantage-icon-circle">
            <img src="assets/icons/eyes-on.png" alt="Bekerja di Jepang Icon" class="icon-img">
          </div>
          <h3>Bekerja di Jepang</h3>
          <p>Siap studi lanjut dan bekerja di Jepang melalui program kerja sama dan pembekalan bahasa serta budaya kerja.</p>
        </div>

        <!-- Card 3 -->
        <div class="advantage-card" data-reveal="fade-up" data-tilt>
          <div class="advantage-icon-circle">
            <img src="assets/icons/shrine.png" alt="Kampus D3 PENS Icon" class="icon-img">
          </div>
          <h3>Kampus D3 PENS</h3>
          <p>SMK Negeri 1 Boyolangu menjadi kelas D3 PENS, membuka jalur studi lanjut langsung bagi lulusan.</p>
        </div>
      </div>
    </div>
  </section>
`;
