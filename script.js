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

// Get a Quote form -> existing PBP CRM PROSPECTS workflow
const form = document.getElementById('quoteForm');
const formNote = document.getElementById('formNote');
const quoteSubmit = document.getElementById('quoteSubmit');

if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const endpoint = window.PBP_APPS_SCRIPT_URL || '';
    if (!endpoint || endpoint.includes('PASTE_YOUR_DEPLOYED')) {
      formNote.textContent = 'The quote form is not connected yet. Please contact PBP directly while setup is completed.';
      formNote.style.color = '#b45309';
      return;
    }

    const data = new FormData(form);
    const params = new URLSearchParams();
    for (const [key, value] of data.entries()) params.append(key, value);
    params.set('leadSource', 'Website - Get a Quote');
    params.set('marketingConsent', 'no');

    quoteSubmit.disabled = true;
    quoteSubmit.textContent = 'Submitting...';
    formNote.textContent = 'Submitting your inquiry...';
    formNote.style.color = '';

    try {
      // Apps Script ContentService is cross-origin; no-cors sends the form
      // without requiring public access to the spreadsheet.
      await fetch(endpoint, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
        body: params.toString()
      });

      form.reset();
      formNote.textContent = 'Thank you! Your inquiry has been submitted. PBP will review your request and get in touch.';
      formNote.style.color = '#166534';
    } catch (err) {
      formNote.textContent = 'We could not submit your inquiry. Please email pbpacctgandtaxservices@gmail.com directly.';
      formNote.style.color = '#b45309';
    } finally {
      quoteSubmit.disabled = false;
      quoteSubmit.textContent = 'Request a Proposal';
    }
  });
}
