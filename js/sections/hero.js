/**
 * SMKN 1 BOYOLANGU - HERO SECTION COMPONENT
 */

document.getElementById('section-hero').innerHTML = `
  <section class="hero-section" id="home">
    <div class="hero-bg"></div>
    <div class="hero-overlay"></div>
    <div class="container">
      <div class="hero-content" data-reveal="fade-right">
        <div class="hero-subtitle">
          WELCOME TO
        </div>
        <h1 class="hero-title">
          SMK NEGERI 1 <br><span class="highlight-green">BOYOLANGU</span>
        </h1>
        <p class="hero-description">
          Kami menciptakan lingkungan belajar yang interaktif dan inspiratif, sehingga setiap siswa dapat belajar dengan nyaman, aktif, dan percaya diri.
        </p>

        <div class="hero-cta">
          <a href="#tentang" class="btn btn-primary-green" id="btnJelajahi">
            Jelajahi Sekolah
          </a>
          <a href="#kontak" class="btn btn-white-outline" id="btnHubungi">
            Hubungi Kami
          </a>
        </div>
      </div>
    </div>
  </section>
`;
