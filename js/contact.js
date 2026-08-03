/**
 * SMKN 1 BOYOLANGU - CONTACT FORM HANDLER SCRIPT
 */

document.addEventListener('DOMContentLoaded', () => {
  const contactForm = document.getElementById('contactForm');
  const toast = document.getElementById('toastNotification');

  if (contactForm && toast) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Show toast notification
      toast.classList.add('show');

      // Reset form fields
      contactForm.reset();

      // Hide toast after 4 seconds
      setTimeout(() => {
        toast.classList.remove('show');
      }, 4000);
    });
  }
});
