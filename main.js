/* ===== Stars Animation ===== */
const canvas = document.getElementById('starsCanvas');
const ctx = canvas.getContext('2d');

let stars = [];
let animationId;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function createStars() {
  stars = [];
  const count = Math.floor((canvas.width * canvas.height) / 6000);
  const colors = ['#6C6087', '#6B618A', '#614955', '#a78bca', '#c4a7e7', '#ffffff'];

  for (let i = 0; i < count; i++) {
    stars.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 1.8 + 0.3,
      color: colors[Math.floor(Math.random() * colors.length)],
      speed: Math.random() * 0.3 + 0.05,
      opacity: Math.random() * 0.8 + 0.2,
      twinkleSpeed: Math.random() * 0.02 + 0.005,
      twinkleOffset: Math.random() * Math.PI * 2,
      drift: (Math.random() - 0.5) * 0.15,
    });
  }
}

function drawStars(time) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const theme = document.documentElement.getAttribute('data-theme');
  if (theme === 'light') return;

  stars.forEach(star => {
    const twinkle = Math.sin(time * star.twinkleSpeed + star.twinkleOffset) * 0.4 + 0.6;
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    ctx.fillStyle = star.color;
    ctx.globalAlpha = star.opacity * twinkle;
    ctx.fill();
    ctx.globalAlpha = 1;

    // Move star
    star.y -= star.speed;
    star.x += star.drift;

    // Reset if out of bounds
    if (star.y < -5) {
      star.y = canvas.height + 5;
      star.x = Math.random() * canvas.width;
    }
    if (star.x < -5) star.x = canvas.width + 5;
    if (star.x > canvas.width + 5) star.x = -5;
  });
}

function animateStars(time = 0) {
  drawStars(time);
  animationId = requestAnimationFrame(animateStars);
}

// Init stars immediately
resizeCanvas();
createStars();
animateStars();

window.addEventListener('resize', () => {
  resizeCanvas();
  createStars();
});

/* ===== Theme Toggle ===== */
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const html = document.documentElement;

let isDark = true;

themeToggle.addEventListener('click', () => {
  isDark = !isDark;
  html.setAttribute('data-theme', isDark ? 'dark' : 'light');
  themeIcon.className = isDark ? 'fas fa-moon' : 'fas fa-sun';
});

/* ===== Mobile Nav Toggle ===== */
const navToggle = document.getElementById('navToggle');
const navList = document.getElementById('navList');
const navbarEl = document.getElementById('navbar');

if (navToggle && navbarEl) {
  navToggle.addEventListener('click', () => {
    const isOpen = navbarEl.classList.toggle('nav-open');
    navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    navToggle.querySelector('i').className = isOpen ? 'fas fa-xmark' : 'fas fa-bars';
  });

  // Close menu after tapping a link (mobile)
  navList.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navbarEl.classList.remove('nav-open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.querySelector('i').className = 'fas fa-bars';
    });
  });

  // Close menu when tapping outside of it
  document.addEventListener('click', (e) => {
    if (!navbarEl.contains(e.target) && navbarEl.classList.contains('nav-open')) {
      navbarEl.classList.remove('nav-open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.querySelector('i').className = 'fas fa-bars';
    }
  });
}

/* ===== Active Nav on Scroll ===== */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function updateActiveNav() {
  const scrollY = window.scrollY + 120;
  sections.forEach(section => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');
    if (scrollY >= top && scrollY < top + height) {
      navLinks.forEach(link => link.classList.remove('active'));
      const active = document.querySelector(`.nav-link[href="#${id}"]`);
      if (active) active.classList.add('active');
    }
  });
}

window.addEventListener('scroll', updateActiveNav, { passive: true });

/* ===== Smooth Scroll for Nav Links ===== */
navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ===== Scroll Animation (IntersectionObserver) ===== */
const scrollElements = document.querySelectorAll('.scroll-animate');

// Group elements by their section for stagger timing
const observerOptions = {
  root: null,
  rootMargin: '0px 0px -80px 0px',
  threshold: 0.08,
};

// Track which elements have been animated
const animated = new Set();

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !animated.has(entry.target)) {
      animated.add(entry.target);

      // Find siblings in same parent for stagger
      const parent = entry.target.parentElement;
      const siblings = Array.from(parent.querySelectorAll('.scroll-animate'));
      const index = siblings.indexOf(entry.target);

      const delay = index * 0.13;
      entry.target.style.transitionDelay = `${delay}s`;
      
      // Small timeout to ensure delay is applied
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, 10);
    }
  });
}, observerOptions);

scrollElements.forEach(el => observer.observe(el));

/* ===== Contact Form ===== */
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('button');
    btn.textContent = '✓ Message Sent!';
    btn.style.background = 'linear-gradient(135deg, #2d6a4f, #52b788)';
    setTimeout(() => {
      btn.textContent = 'Submit';
      btn.style.background = '';
      contactForm.reset();
    }, 3000);
  });
}

/* ===== Navbar shrink on scroll ===== */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.style.boxShadow = '0 8px 32px rgba(0,0,0,0.5)';
  } else {
    navbar.style.boxShadow = '';
  }
}, { passive: true });
