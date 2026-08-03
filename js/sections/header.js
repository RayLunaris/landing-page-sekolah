/**
 * SMKN 1 BOYOLANGU - HEADER NAVIGATION COMPONENT
 */

document.getElementById('section-header').innerHTML = `
  <header class="header" id="header">
    <div class="container nav-container">
      <!-- Logo Brand -->
      <a href="#home" class="logo-brand">
        <div class="logo-badge">
          <i class="ri-graduation-cap-line"></i>
        </div>
        <div class="logo-text">
          <h1>SMKN 1 BOYOLANGU</h1>
        </div>
      </a>

      <!-- Desktop & Tablet Nav Menu -->
      <nav class="nav-menu" id="navMenu">
        <a href="#home" class="nav-link active">Home</a>
        <a href="#tentang" class="nav-link">Tentang Kami</a>
        <a href="#keunggulan" class="nav-link">Keunggulan</a>
        <a href="#jurusan" class="nav-link">Program Keahlian</a>
        <a href="#fasilitas" class="nav-link">Fasilitas</a>
        <a href="#galeri" class="nav-link">Galeri</a>
        <a href="#kontak" class="nav-link">Kontak</a>
      </nav>

      <!-- Mobile Menu Toggle Button -->
      <button class="mobile-toggle" id="mobileToggle" aria-label="Toggle Navigation">
        <i class="ri-menu-line"></i>
      </button>
    </div>
  </header>
`;
