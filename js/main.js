// ---- WhatsApp number used across CTAs (E.164, no + or spaces) ----
// TODO: replace with the studio's real WhatsApp number.
const WHATSAPP_NUMBER = '27000000000';
const CONTACT_EMAIL = 'hello@nauticalaerialfitness.co.za';

document.getElementById('year').textContent = new Date().getFullYear();

// ---- Mobile nav toggle ----
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('is-open');
  navToggle.setAttribute('aria-expanded', String(open));
});
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// ---- Hero slideshow ----
const slides = document.querySelectorAll('.hero-slide');
const dotsWrap = document.getElementById('heroDots');
let activeSlide = 0;

if (slides.length) {
  slides.forEach((_, i) => {
    const dot = document.createElement('span');
    if (i === 0) dot.classList.add('is-active');
    dotsWrap.appendChild(dot);
  });

  setInterval(() => {
    slides[activeSlide].classList.remove('is-active');
    dotsWrap.children[activeSlide].classList.remove('is-active');
    activeSlide = (activeSlide + 1) % slides.length;
    slides[activeSlide].classList.add('is-active');
    dotsWrap.children[activeSlide].classList.add('is-active');
  }, 5000);
}

// ---- Gallery filters ----
const filterButtons = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    const filter = btn.dataset.filter;

    galleryItems.forEach(item => {
      const match = filter === 'all' || item.dataset.cat === filter;
      item.classList.toggle('is-hidden', !match);
    });
  });
});

// ---- Booking form: builds a prefilled WhatsApp (or email) message ----
function buildMessage(form) {
  const data = new FormData(form);
  const lines = [
    'New booking request from the website:',
    `Name: ${data.get('name')}`,
    `Contact: ${data.get('contact')}`,
    `Interested in: ${data.get('service')}`,
    `Preferred day/time: ${data.get('datetime') || '-'}`,
    `Message: ${data.get('message') || '-'}`
  ];
  return lines.join('\n');
}

const bookingForm = document.getElementById('bookingForm');
bookingForm.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!bookingForm.reportValidity()) return;
  const message = buildMessage(bookingForm);
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank', 'noopener');
});

document.getElementById('emailFallback').addEventListener('click', () => {
  if (!bookingForm.reportValidity()) return;
  const message = buildMessage(bookingForm);
  const subject = encodeURIComponent('Booking request — Nautical Aerial & Fitness Studio');
  const body = encodeURIComponent(message);
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
});
