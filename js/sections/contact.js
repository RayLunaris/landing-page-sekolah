/**
 * SMKN 1 BOYOLANGU - CONTACT US SECTION COMPONENT
 */

document.getElementById('section-contact').innerHTML = `
  <section class="section section-contact" id="kontak">
    <div class="container">
      <div class="contact-split-layout">
        <!-- Left Column: Form -->
        <div class="contact-left-col" data-reveal="fade-up">
          <h2 class="contact-title">Contact <span class="highlight-green">Us</span></h2>

          <form id="contactForm" class="contact-form">
            <div class="form-group">
              <label for="inputName">Name</label>
              <input type="text" id="inputName" placeholder="Enter your name" required>
            </div>

            <div class="form-group">
              <label for="inputNumber">Number</label>
              <input type="tel" id="inputNumber" placeholder="Enter your number" required>
            </div>

            <div class="form-group">
              <label for="inputEmail">Email</label>
              <input type="email" id="inputEmail" placeholder="Enter your email" required>
            </div>

            <div class="form-group">
              <label for="inputMessage">Message</label>
              <textarea id="inputMessage" rows="4" placeholder="Enter your message" required></textarea>
            </div>

            <div class="form-submit-row">
              <button type="submit" class="btn btn-primary-green btn-submit" id="btnSubmitContact">
                Send message
              </button>
            </div>
          </form>
        </div>

        <!-- Right Column: Subtitle + Map Preview Card -->
        <div class="contact-right-col" data-reveal="fade-left">
          <p class="contact-subtitle">
            Hubungi kami untuk informasi seputar pendaftaran, program, atau layanan sekolah.
          </p>

          <div class="map-card-preview">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3950.419266395982!2d111.905646!3d-8.089025!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e78e2e2ca1d2d31%3A0xb355152efd33ff4b!2sSMK%20Negeri%201%20Boyolangu!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid" 
              allowfullscreen="" 
              loading="lazy" 
              referrerpolicy="no-referrer-when-downgrade"
              title="Lokasi Google Maps SMKN 1 Boyolangu">
            </iframe>
          </div>
        </div>
      </div>
    </div>
  </section>
`;
