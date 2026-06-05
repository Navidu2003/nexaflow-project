// ===========================
//   NEXAFLOW — script.js
//   Full Stack Project 1
//   DecodeLabs · Batch 2026
// ===========================


// ===== 1. THEME TOGGLE (Dark / Light Mode) =====
const themeBtn = document.getElementById('themeBtn');
const html     = document.documentElement; // the <html> tag
let isDark     = false;

themeBtn.addEventListener('click', () => {
  isDark = !isDark;
  html.setAttribute('data-theme', isDark ? 'dark' : 'light');
  themeBtn.textContent = isDark ? '☀️' : '🌙';
});


// ===== 2. NAVBAR — scroll shadow + scroll-to-top button =====
const navbar    = document.getElementById('navbar');
const scrollTop = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
  // Add shadow to navbar when scrolled
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Show scroll-to-top button after 400px
  if (window.scrollY > 400) {
    scrollTop.classList.add('visible');
  } else {
    scrollTop.classList.remove('visible');
  }
});

// Scroll to top when button clicked
scrollTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


// ===== 3. HAMBURGER MOBILE MENU =====
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
  if (!navbar.contains(e.target)) {
    closeMenu();
  }
});

function closeMenu() {
  hamburger.classList.remove('open');
  mobileMenu.classList.remove('open');
}


// ===== 4. SCROLL REVEAL ANIMATION =====
// Watches elements enter the screen and adds 'visible' class
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px'
});

revealElements.forEach(el => revealObserver.observe(el));


// ===== 5. COUNTER ANIMATION =====
// Numbers count up when they scroll into view
function animateCounter(element, target, duration = 1600) {
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed  = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);

    // Ease-out curve — starts fast, slows at end
    const eased  = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(eased * target);

    element.textContent = current.toLocaleString();

    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }

  requestAnimationFrame(update);
}

// Observe all elements with data-count attribute
const counterElements = document.querySelectorAll('[data-count]');

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const target = parseInt(entry.target.getAttribute('data-count'));
      animateCounter(entry.target, target);
      counterObserver.unobserve(entry.target); // only animate once
    }
  });
}, { threshold: 0.5 });

counterElements.forEach(el => counterObserver.observe(el));


// ===== 6. TYPED TEXT EFFECT =====
// Cycles through words in the hero heading
const words     = ['Adapt.', 'Impress.', 'Scale.', 'Perform.', 'Connect.'];
let wordIndex   = 0;
let charIndex   = 0;
let isDeleting  = false;
const typedEl   = document.getElementById('typedText');

function typeEffect() {
  const currentWord = words[wordIndex];

  if (!isDeleting) {
    // Typing forward
    charIndex++;
    typedEl.textContent = currentWord.slice(0, charIndex);

    if (charIndex === currentWord.length) {
      // Pause at end of word, then start deleting
      setTimeout(() => {
        isDeleting = true;
        typeEffect();
      }, 1800);
      return;
    }
  } else {
    // Deleting
    charIndex--;
    typedEl.textContent = currentWord.slice(0, charIndex);

    if (charIndex === 0) {
      isDeleting = false;
      wordIndex  = (wordIndex + 1) % words.length;
    }
  }

  // Speed: slower when typing, faster when deleting
  const speed = isDeleting ? 60 : 90;
  setTimeout(typeEffect, speed);
}

// Start the typing effect
typeEffect();


// ===== 7. MARQUEE STRIP =====
// Fills the scrolling tech strip with items
const marqueeItems = [
  'HTML5 Semantics',
  'CSS Grid Layout',
  'Flexbox',
  'Mobile-First Design',
  'WCAG Accessibility',
  'Container Queries',
  'Fluid Typography',
  'JavaScript ES6+',
  'Responsive Breakpoints',
  'Performance Audit',
  'DecodeLabs Batch 2026',
  'Pure Vanilla Stack'
];

const marqueeTrack = document.getElementById('marqueeTrack');

// Duplicate items for seamless infinite loop
const allItems = [...marqueeItems, ...marqueeItems];

marqueeTrack.innerHTML = allItems.map(item => `
  <div class="marquee-item">
    <div class="marquee-dot"></div>
    ${item}
  </div>
`).join('');


// ===== 8. ACTIVE NAV LINK HIGHLIGHT =====
// Highlights the nav link of the section currently on screen
const sections    = document.querySelectorAll('section[id]');
const navAnchors  = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let currentSection = '';

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 130;
    if (window.scrollY >= sectionTop) {
      currentSection = section.id;
    }
  });

  navAnchors.forEach(link => {
    const href = link.getAttribute('href');
    if (href === `#${currentSection}`) {
      link.style.color = 'var(--mocha)';
    } else {
      link.style.color = '';
    }
  });
});
