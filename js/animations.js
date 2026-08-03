/**
 * SMKN 1 BOYOLANGU - INTERACTIVE ANIMATIONS & SCROLL REVEAL SCRIPT
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. INTERACTIVE SCROLL REVEAL (INTERSECTION OBSERVER)
  const revealElements = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && revealElements.length > 0) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    // Staggered delay for child cards inside grids
    const gridContainers = document.querySelectorAll('.about-cards-grid, .advantages-grid, .jurusan-grid, .fasilitas-staggered-grid, .galeri-composition-wrapper');
    gridContainers.forEach(grid => {
      const children = grid.querySelectorAll('[data-reveal]');
      children.forEach((child, index) => {
        child.style.transitionDelay = `${(index * 0.12).toFixed(2)}s`;
      });
    });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    revealElements.forEach(el => el.classList.add('revealed'));
  }

  // 2. INTERACTIVE 3D TILT EFFECT ON CARDS
  const tiltCards = document.querySelectorAll('[data-tilt]');
  tiltCards.forEach(card => {
    // Add glare element if not present
    let glare = card.querySelector('.card-glare');
    if (!glare) {
      glare = document.createElement('div');
      glare.className = 'card-glare';
      card.appendChild(glare);
    }

    // Save default CSS transform (useful for tilted gallery cards)
    const defaultTransform = card.style.transform || '';

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      // Max rotation angle in degrees
      const maxAngle = 10;
      const rotateX = ((y - centerY) / centerY) * -maxAngle;
      const rotateY = ((x - centerX) / centerX) * maxAngle;

      card.classList.add('is-tilting');
      card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.03, 1.03, 1.03)`;

      // Update glare position
      const percentX = (x / rect.width) * 100;
      const percentY = (y / rect.height) * 100;
      glare.style.background = `radial-gradient(circle at ${percentX}% ${percentY}%, rgba(255, 255, 255, 0.35) 0%, rgba(255, 255, 255, 0) 70%)`;
      glare.style.opacity = '1';
    });

    card.addEventListener('mouseleave', () => {
      card.classList.remove('is-tilting');
      card.style.transform = defaultTransform;
      glare.style.opacity = '0';
    });
  });

  // 3. INTERACTIVE RIPPLE EFFECT ON BUTTONS
  const buttons = document.querySelectorAll('.btn');
  buttons.forEach(btn => {
    btn.addEventListener('click', function (e) {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const wave = document.createElement('span');
      wave.className = 'btn-ripple-wave';
      wave.style.left = `${x}px`;
      wave.style.top = `${y}px`;

      const size = Math.max(rect.width, rect.height);
      wave.style.width = wave.style.height = `${size}px`;
      wave.style.marginLeft = `-${size / 2}px`;
      wave.style.marginTop = `-${size / 2}px`;

      this.appendChild(wave);

      setTimeout(() => {
        wave.remove();
      }, 650);
    });
  });

  // 4. INTERACTIVE MOUSE PARALLAX ON HERO & ACCENT SHAPES
  const wavyAccents = document.querySelectorAll('.bg-wavy-accent');
  const heroBadge = document.querySelector('.hero-circle-badge');
  window.addEventListener('mousemove', (e) => {
    const moveX = (e.clientX - window.innerWidth / 2) * 0.015;
    const moveY = (e.clientY - window.innerHeight / 2) * 0.015;

    wavyAccents.forEach((accent, index) => {
      const factor = index % 2 === 0 ? 1 : -1;
      accent.style.transform = `translate(${moveX * factor}px, ${moveY * factor}px)`;
    });

    if (heroBadge) {
      heroBadge.style.transform = `translate(${moveX * -1.5}px, ${moveY * -1.5}px)`;
    }
  });
});
