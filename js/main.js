// ---- WhatsApp number used across CTAs (E.164, no + or spaces) ----
const WHATSAPP_NUMBER = '27769457822';
const CONTACT_EMAIL = 'Tash4surf@gmail.com';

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

// ---- Gallery carousels: each category auto-rotates through its own photos ----
document.querySelectorAll('.gallery-carousel').forEach(carousel => {
  const slides = carousel.querySelectorAll('.carousel-slide');
  if (slides.length <= 1) return;

  let active = 0;
  const advance = () => {
    slides[active].classList.remove('is-active');
    active = (active + 1) % slides.length;
    slides[active].classList.add('is-active');
  };

  // stagger each carousel's timing so they don't all cut at once
  const intervalMs = 3200 + Math.random() * 1800;
  let timer = setInterval(advance, intervalMs);

  // click/tap to advance manually, resetting the auto-advance timer
  const slidesWrap = carousel.querySelector('.carousel-slides');
  slidesWrap.addEventListener('click', () => {
    advance();
    clearInterval(timer);
    timer = setInterval(advance, intervalMs);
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
