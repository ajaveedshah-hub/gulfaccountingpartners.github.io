// Shared behavior across all pages: footer year + mobile nav toggle.
document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const menuBtn = document.querySelector('.menu-btn');
  const navLinks = document.querySelector('.nav-links');
  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(isOpen));
      menuBtn.textContent = isOpen ? '✕' : '☰';
    });
    // close the menu once a link is tapped
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuBtn.textContent = '☰';
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Contact form: submits to Formspree (works on any host — Netlify,
  // GitHub Pages, anywhere). Won't actually deliver anything until
  // YOUR_FORM_ID in contact.html is replaced with a real Formspree
  // endpoint (see the comment above the form in contact.html).
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      const status = document.getElementById('form-status');
      const original = btn.textContent;
      btn.disabled = true;
      btn.textContent = 'Sending…';

      fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      })
        .then((response) => {
          if (response.ok) {
            btn.textContent = 'Message sent ✓';
            if (status) {
              status.textContent = "Thanks — we'll reply within one business day.";
            }
            form.reset();
          } else {
            throw new Error('Form submission failed');
          }
        })
        .catch(() => {
          btn.textContent = original;
          if (status) {
            status.textContent = 'Something went wrong. Please email us directly instead.';
          }
        })
        .finally(() => {
          btn.disabled = false;
          setTimeout(() => { btn.textContent = original; }, 3000);
        });
    });
  }
});
