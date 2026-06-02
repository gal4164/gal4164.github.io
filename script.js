/**
 * Portfolio JavaScript
 * Features: Theme toggle, Navbar scroll, Mobile menu,
 *           Typing animation, Scroll reveal, Skill bars,
 *           Counter animation, Contact form validation,
 *           Back-to-top button
 */

'use strict';

/* ─── DOM REFERENCES ─────────────────────────────────────────── */
const html        = document.documentElement;
const navbar      = document.getElementById('navbar');
const themeToggle = document.getElementById('themeToggle');
const hamburger   = document.getElementById('hamburger');
const navLinks    = document.getElementById('navLinks');
const navLinkEls  = document.querySelectorAll('.nav-link');
const typingEl    = document.getElementById('typingText');
const backToTop   = document.getElementById('backToTop');
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

/* ─── THEME TOGGLE ───────────────────────────────────────────── */
const THEME_KEY = 'portfolio-theme';

function applyTheme(theme) {
  html.setAttribute('data-theme', theme);
  localStorage.setItem(THEME_KEY, theme);
}

// Load saved theme (default dark)
applyTheme(localStorage.getItem(THEME_KEY) || 'dark');

themeToggle.addEventListener('click', () => {
  const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  applyTheme(next);
});

/* ─── NAVBAR SCROLL ──────────────────────────────────────────── */
let lastScroll = 0;

function handleScroll() {
  const y = window.scrollY;

  // Sticky styling
  navbar.classList.toggle('scrolled', y > 20);

  // Back to top
  backToTop.classList.toggle('visible', y > 400);

  // Active section highlight
  const sections = document.querySelectorAll('section[id]');
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 100) current = sec.id;
  });
  navLinkEls.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + current);
  });

  lastScroll = y;
}

window.addEventListener('scroll', handleScroll, { passive: true });
handleScroll(); // run once on load

/* ─── MOBILE MENU ────────────────────────────────────────────── */
hamburger.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen);
});

// Close menu on link click
navLinkEls.forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  });
});

// Close on outside click
document.addEventListener('click', e => {
  if (!navbar.contains(e.target)) {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  }
});

/* ─── TYPING ANIMATION ───────────────────────────────────────── */
const phrases = [
  'C Developer',
  'C++ Programmer',
  'Python Enthusiast',
  'Web Developer',
  'Cryptography Learner',
];

let phraseIdx = 0;
let charIdx   = 0;
let deleting  = false;
let typingTimer;

function type() {
  const phrase = phrases[phraseIdx];

  if (!deleting) {
    typingEl.textContent = phrase.slice(0, charIdx + 1);
    charIdx++;
    if (charIdx === phrase.length) {
      deleting = true;
      typingTimer = setTimeout(type, 1800);
      return;
    }
  } else {
    typingEl.textContent = phrase.slice(0, charIdx - 1);
    charIdx--;
    if (charIdx === 0) {
      deleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
      typingTimer = setTimeout(type, 300);
      return;
    }
  }

  typingTimer = setTimeout(type, deleting ? 45 : 80);
}

setTimeout(type, 800);

/* ─── SCROLL REVEAL ──────────────────────────────────────────── */
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Don't unobserve skill cards — they need to stay visible
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

revealEls.forEach(el => revealObserver.observe(el));

/* ─── SKILL BAR ANIMATION ────────────────────────────────────── */
const skillBars = document.querySelectorAll('.skill-bar');

const barObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const fill = bar.querySelector('.skill-bar-fill');
        const level = bar.getAttribute('data-level');
        fill.style.width = level + '%';
        barObserver.unobserve(bar);
      }
    });
  },
  { threshold: 0.3 }
);

skillBars.forEach(bar => barObserver.observe(bar));

/* ─── COUNTER ANIMATION ──────────────────────────────────────── */
const counters = document.querySelectorAll('.stat-number[data-target]');

function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-target'), 10);
  const duration = 1500;
  const step = target / (duration / 16);
  let current = 0;

  const tick = () => {
    current += step;
    if (current < target) {
      el.textContent = Math.floor(current);
      requestAnimationFrame(tick);
    } else {
      el.textContent = target;
    }
  };
  requestAnimationFrame(tick);
}

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 }
);

counters.forEach(el => counterObserver.observe(el));

/* ─── BACK TO TOP ────────────────────────────────────────────── */
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ─── CONTACT FORM VALIDATION ────────────────────────────────── */
function getField(id)  { return document.getElementById(id); }
function getError(id)  { return document.getElementById(id + 'Error'); }

function setFieldState(id, valid, msg) {
  const group = getField(id).closest('.form-group');
  const error = getError(id);
  group.classList.toggle('error',   !valid);
  group.classList.toggle('success',  valid);
  error.textContent = valid ? '' : msg;
}

function validateName() {
  const val = getField('name').value.trim();
  if (!val)           { setFieldState('name', false, 'Name is required.'); return false; }
  if (val.length < 2) { setFieldState('name', false, 'Name must be at least 2 characters.'); return false; }
  setFieldState('name', true, '');
  return true;
}

function validateEmail() {
  const val = getField('email').value.trim();
  const re  = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!val)       { setFieldState('email', false, 'Email is required.'); return false; }
  if (!re.test(val)) { setFieldState('email', false, 'Enter a valid email address.'); return false; }
  setFieldState('email', true, '');
  return true;
}

function validateMessage() {
  const val = getField('message').value.trim();
  if (!val)            { setFieldState('message', false, 'Message is required.'); return false; }
  if (val.length < 10) { setFieldState('message', false, 'Message must be at least 10 characters.'); return false; }
  setFieldState('message', true, '');
  return true;
}

// Live validation on blur
getField('name').addEventListener('blur',    validateName);
getField('email').addEventListener('blur',   validateEmail);
getField('message').addEventListener('blur', validateMessage);

contactForm.addEventListener('submit', e => {
  e.preventDefault();

  const ok = validateName() & validateEmail() & validateMessage();

  if (ok) {
    const btn = contactForm.querySelector('button[type="submit"]');
    btn.disabled = true;
    btn.innerHTML = '<iconify-icon icon="ph:circle-notch-bold" style="animation:spin 1s linear infinite"></iconify-icon> Sending...';

    // Simulate async send
    setTimeout(() => {
      contactForm.reset();
      ['name','email','message'].forEach(id => {
        const group = getField(id).closest('.form-group');
        group.classList.remove('success','error');
      });
      formSuccess.textContent = 'Message sent! I will get back to you soon.';
      formSuccess.classList.add('visible');
      btn.disabled = false;
      btn.innerHTML = '<iconify-icon icon="ph:paper-plane-tilt-bold"></iconify-icon> Send Message';

      setTimeout(() => {
        formSuccess.classList.remove('visible');
        formSuccess.textContent = '';
      }, 5000);
    }, 1200);
  }
});

/* ─── SPINNER KEYFRAME (injected) ──────────────────────────────── */
const spinStyle = document.createElement('style');
spinStyle.textContent = '@keyframes spin { to { transform: rotate(360deg); } }';
document.head.appendChild(spinStyle);
