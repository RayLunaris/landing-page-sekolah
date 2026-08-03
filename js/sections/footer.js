/**
 * SMKN 1 BOYOLANGU - FOOTER SECTION COMPONENT
 */

document.getElementById('section-footer').innerHTML = `
  <footer class="footer-dark">
    <div class="container">
      <div class="footer-grid">
        <!-- Col 1: Brand & Vision -->
        <div class="footer-col brand-col">
          <div class="footer-logo">
            <div class="logo-badge">
              <i class="ri-government-line"></i>
            </div>
            <h2>SMKN 1 Boyolangu</h2>
          </div>
          <p class="footer-brand-desc">
            Mewujudkan generasi unggul, berkarakter, dan siap menghadapi tantangan masa depan melalui pendidikan berkualitas.
          </p>
        </div>

        <!-- Col 2: Quick Links -->
        <div class="footer-col">
          <h4>Tautan Cepat</h4>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#tentang">Tentang Kami</a></li>
            <li><a href="#keunggulan">Keunggulan</a></li>
            <li><a href="#jurusan">Program Keahlian</a></li>
            <li><a href="#fasilitas">Fasilitas</a></li>
            <li><a href="#galeri">Galeri</a></li>
          </ul>
        </div>

        <!-- Col 3: Contact Info -->
        <div class="footer-col">
          <h4>Informasi Kontak</h4>
          <ul>
            <li>
              <i class="ri-map-pin-line"></i>
              <span>Jl. Ki Mangunsarkoro No. VI/1, Beji, Boyolangu, Tulungagung</span>
            </li>
            <li>
              <i class="ri-phone-line"></i>
              <span>(0355) 321712</span>
            </li>
            <li>
              <i class="ri-mail-line"></i>
              <span>info@smkn1boyolangu.sch.id</span>
            </li>
          </ul>
        </div>

        <!-- Col 4: Maps Embed -->
        <div class="footer-col">
          <h4>Lokasi Kami</h4>
          <div class="footer-map-box">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3950.419266395982!2d111.905646!3d-8.089025!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e78e2e2ca1d2d31%3A0xb355152efd33ff4b!2sSMK%20Negeri%201%20Boyolangu!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid" 
              allowfullscreen="" 
              loading="lazy" 
              referrerpolicy="no-referrer-when-downgrade"
              title="Peta Lokasi SMKN 1 Boyolangu di Footer">
            </iframe>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <p>&copy; 2024 SMKN 1 Boyolangu. All rights reserved.</p>
        <div class="social-icons">
          <a href="https://facebook.com" target="_blank" rel="noopener" aria-label="Facebook"><i class="ri-facebook-fill"></i></a>
          <a href="https://instagram.com" target="_blank" rel="noopener" aria-label="Instagram"><i class="ri-instagram-line"></i></a>
          <a href="https://tiktok.com" target="_blank" rel="noopener" aria-label="TikTok"><i class="ri-tiktok-line"></i></a>
          <a href="https://youtube.com" target="_blank" rel="noopener" aria-label="YouTube"><i class="ri-youtube-line"></i></a>
        </div>
      </div>
    </div>
  </footer>
`;
