/**
 * SMKN 1 BOYOLANGU - FRONTEND JAVASCRIPT
 * Features: Sticky Nav, Mobile Menu Toggle, Smooth Scroll, Jurusan Modal, Lightbox, Contact Form Feedback
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. STICKY HEADER & ACTIVE NAV LINK ON SCROLL
  const header = document.getElementById('header');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  function handleScroll() {
    // Header shadow on scroll
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Active nav link highlight
    let scrollY = window.pageYOffset;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', handleScroll);

  // 2. MOBILE MENU TOGGLE
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      const icon = mobileToggle.querySelector('i');
      if (icon) {
        if (navMenu.classList.contains('open')) {
          icon.className = 'ri-close-line';
        } else {
          icon.className = 'ri-menu-line';
        }
      }
    });

    // Close menu when link clicked
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        const icon = mobileToggle.querySelector('i');
        if (icon) icon.className = 'ri-menu-line';
      });
    });
  }

  // 3. JURUSAN MODAL DATA & HANDLER
  const jurusanDetails = {
    rpl: {
      title: "Rekayasa Perangkat Lunak (RPL)",
      badge: "Teknologi Informasi",
      img: "images/jurusan_rpl.png",
      description: "Program Keahlian RPL membekali siswa dengan keahlian pemrograman web, pengembangan aplikasi mobile, basis data, dan rekayasa perangkat lunak berstandar industri digital masa depan.",
      competencies: [
        "Pengembangan Web Fullstack (HTML, CSS, JS, PHP/Node.js)",
        "Mobile App Development (Android & iOS)",
        "Database Management & SQL Architecture",
        "UI/UX Design & Frontend Prototyping"
      ],
      careers: "Software Engineer, Web Developer, Mobile App Developer, Database Administrator, UI/UX Designer."
    },
    akl: {
      title: "Akuntansi & Keuangan Lembaga (AKL)",
      badge: "Bisnis & Manajemen",
      img: "images/jurusan_akl.png",
      description: "Mendidik tenaga ahli keuangan dan akuntansi yang terampil mengelola transaksi keuangan, penyusunan laporan keuangan akurat, serta penguasaan software akuntansi modern.",
      competencies: [
        "Akuntansi Keuangan Perusahaan Jasa & Dagang",
        "Pengelolaan Software Akuntansi (MYOB & Accurate)",
        "Perpajakan & Laporan SPT Badan/Orang Pribadi",
        "Perbankan Dasar & Lembaga Keuangan"
      ],
      careers: "Staf Akuntansi, Junior Auditor, Kasir Perbankan, Staf Perpajakan, Wirausahawan Keuangan."
    },
    tkj: {
      title: "Teknik Komputer & Jaringan (TKJ)",
      badge: "Teknologi Informasi",
      img: "images/jurusan_tkj.png",
      description: "Fokus pada penguasaan infrastruktur jaringan komputer, instalasi server, administrasi sistem operasi, jaringan nirkabel, hingga dasar-dasar Keamanan Siber (Cybersecurity).",
      competencies: [
        "Instalasi & Konfigurasi Router MikroTik / Cisco",
        "Administrasi Server Linux & Windows",
        "Troubleshooting Hardware & Jaringan LAN/WAN",
        "Dasar Keamanan Siber & Cloud Computing"
      ],
      careers: "Network Engineer, System Administrator, IT Support Technician, Cloud Specialist, Network Security Junior."
    },
    an: {
      title: "Animasi (AN)",
      badge: "Seni & Ekonomi Kreatif",
      img: "images/jurusan_an.png",
      description: "Mengembangkan bakat kreatif siswa dalam pembuatan animasi 2D dan 3D, pemodelan karakter, efek visual (VFX), serta storytelling visual untuk industri kreatif dan hiburan.",
      competencies: [
        "Desain Karakter & Visual Storyboarding",
        "Animasi 2D Frame-by-Frame & Digital Rigging",
        "3D Modeling, Texturing, & Lighting (Blender/Maya)",
        "Video Editing, Compositing, & Audio Design"
      ],
      careers: "2D/3D Animator, Character Designer, 3D Modeler, Storyboard Artist, Motion Graphic Designer."
    }
  };

  const modal = document.getElementById('jurusanModal');
  const modalClose = document.getElementById('modalClose');
  const jurusanButtons = document.querySelectorAll('.btn-detail-jurusan');

  if (modal && jurusanButtons.length > 0) {
    jurusanButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const key = e.currentTarget.getAttribute('data-jurusan');
        const data = jurusanDetails[key];

        if (data) {
          document.getElementById('modalImg').src = data.img;
          document.getElementById('modalTitle').textContent = data.title;
          document.getElementById('modalBadge').textContent = data.badge;
          document.getElementById('modalDesc').textContent = data.description;

          // Render competencies
          const compList = document.getElementById('modalCompetencies');
          compList.innerHTML = data.competencies.map(c => `<li><i class="ri-checkbox-circle-fill" style="color: var(--accent-light); margin-right: 8px;"></i>${c}</li>`).join('');

          document.getElementById('modalCareers').textContent = data.careers;

          modal.classList.add('active');
        }
      });
    });

    modalClose.addEventListener('click', () => {
      modal.classList.remove('active');
    });

    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('active');
      }
    });
  }

  // 4. GALERI LIGHTBOX VIEWER
  const galleryItems = document.querySelectorAll('.galeri-item');
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');

  if (lightboxModal && galleryItems.length > 0) {
    galleryItems.forEach(item => {
      item.addEventListener('click', () => {
        const img = item.querySelector('img');
        if (img) {
          lightboxImg.src = img.src;
          lightboxModal.classList.add('active');
        }
      });
    });

    if (lightboxClose) {
      lightboxClose.addEventListener('click', () => {
        lightboxModal.classList.remove('active');
      });
    }

    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) {
        lightboxModal.classList.remove('active');
      }
    });
  }

  // 5. CONTACT FORM HANDLER & TOAST NOTIFICATION
  const contactForm = document.getElementById('contactForm');
  const toast = document.getElementById('toastNotification');

  if (contactForm && toast) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Show toast
      toast.classList.add('show');

      // Reset form
      contactForm.reset();

      // Hide toast after 4 seconds
      setTimeout(() => {
        toast.classList.remove('show');
      }, 4000);
    });
  }
});
