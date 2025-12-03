// main.js - small progressive enhancements
document.addEventListener('DOMContentLoaded', function () {

  // Add simple reveal animation for elements with .fade-up
  const reveals = document.querySelectorAll('.fade-up');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('show'); obs.unobserve(e.target); }
    });
  }, { threshold: 0.15 });

  reveals.forEach(el => obs.observe(el));

  // Gallery: show Bootstrap modal with clicked image (works on pages with .thumb[data-src])
  const galleryThumbs = document.querySelectorAll('.thumb[data-src]');
  const galleryModalEl = document.getElementById('galleryModal');
  if (galleryModalEl) {
    const modalImg = document.getElementById('modalImage');
    galleryThumbs.forEach(t => {
      t.addEventListener('click', function () {
        const src = this.dataset.src;
        modalImg.src = src;
        const bs = new bootstrap.Modal(galleryModalEl);
        bs.show();
      });
    });
  }

  // Contact form validation (client-side)
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = this.elements['name'];
      const email = this.elements['email'];
      const message = this.elements['message'];
      let valid = true;

      // Basic checks
      if (!name.value.trim()) { name.classList.add('is-invalid'); valid = false; } else { name.classList.remove('is-invalid'); }
      if (!/^\S+@\S+\.\S+$/.test(email.value)) { email.classList.add('is-invalid'); valid = false; } else { email.classList.remove('is-invalid'); }
      if (message.value.trim().length < 10) { message.classList.add('is-invalid'); valid = false; } else { message.classList.remove('is-invalid'); }

      const status = document.getElementById('formStatus');
      if (valid) {
        // Show success UI
        status.className = 'alert alert-success';
        status.textContent = 'Thanks — your message is ready (demo).';
        this.reset();
      } else {
        status.className = 'alert alert-danger';
        status.textContent = 'Please fix the highlighted fields and try again.';
      }
    });
  }

});
