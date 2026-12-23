// Year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Header shadow once the page has scrolled
const siteHeader = document.querySelector('.site-header');
const onScroll = () => siteHeader.classList.toggle('is-scrolled', window.scrollY > 8);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');
const navCta = document.querySelector('.nav-cta');

navToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('is-open');
  navCta.classList.toggle('is-open', isOpen);
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('#mainNav a, .nav-cta').forEach(link => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('is-open');
    navCta.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// Ledger rows: click / keyboard to expand
document.querySelectorAll('.ledger-row').forEach(row => {
  const toggle = () => row.classList.toggle('is-open');
  row.addEventListener('click', toggle);
  row.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggle();
    }
  });
});

// Scroll reveal
const revealTargets = document.querySelectorAll(
  '.ledger-row, .timeline-item, .about-row, .contact-row, .trust-item, .testimonial-card, .gallery-item'
);
revealTargets.forEach(el => el.classList.add('reveal'));

const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealTargets.forEach(el => io.observe(el));

// Contact form — Google Sheets lead capture + email notification
// Paste your deployed Google Apps Script Web App URL below.
const LEAD_ENDPOINT = 'PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE';

const form = document.getElementById('quoteForm');
const formNote = document.getElementById('formNote');
const submitButton = form.querySelector('button[type="submit"]');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!form.reportValidity()) return;

  // Spam honeypot: genuine visitors leave this hidden field blank.
  if (form.elements.website && form.elements.website.value.trim() !== '') return;

  if (!LEAD_ENDPOINT.startsWith('https://script.google.com/macros/s/')) {
    formNote.textContent = 'The inquiry form is not connected yet. Please email pbpacctgandtaxservices@gmail.com directly.';
    formNote.style.color = '#B45309';
    return;
  }

  const formData = new FormData(form);
  const payload = new URLSearchParams();
  ['name', 'email', 'phone', 'service', 'message', 'website'].forEach((key) => {
    payload.set(key, String(formData.get(key) || '').trim());
  });
  payload.set('source', window.location.href);

  submitButton.disabled = true;
  submitButton.textContent = 'Sending...';
  formNote.textContent = 'Sending your inquiry...';
  formNote.style.color = '#5B665F';

  try {
    // Apps Script is cross-origin. no-cors permits a simple form-encoded POST,
    // but the browser cannot inspect the returned server response.
    await fetch(LEAD_ENDPOINT, {
      method: 'POST',
      mode: 'no-cors',
      body: payload
    });

    form.reset();
    formNote.textContent = 'Thank you! Your inquiry has been submitted. PBP CPA will get back to you as soon as possible.';
    formNote.style.color = '#15803D';
  } catch (error) {
    formNote.textContent = 'We could not submit your inquiry. Please email pbpacctgandtaxservices@gmail.com directly.';
    formNote.style.color = '#B45309';
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = 'Request a Proposal';
  }
});
