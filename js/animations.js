/* ==========================================
   SOLE//SHIFT - ANIMATIONS & INTERACTIONS ENGINE
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {
  initIntroSequence();
  initNavbarScrollState();
  initMouseParallax();
  initScrollObserver();
  initMobileNav();
});

/* --------------------------------------------------
   1. LANDING PAGE-LOAD ANIMATION SEQUENCE (1 - 1.5s)
   -------------------------------------------------- */
function initIntroSequence() {
  const introOverlay = document.getElementById('intro-overlay');
  const introLogoText = document.querySelector('.intro-logo-text');
  const navbar = document.querySelector('.navbar');
  const titleWords = document.querySelectorAll('.hero-title-line .word-wrapper');
  const heroDesc = document.querySelector('.hero-description');
  const heroActions = document.querySelector('.hero-actions');
  const heroSneaker = document.querySelector('.hero-sneaker-img');

  // Check if reduced motion is preferred
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) {
    if (introOverlay) introOverlay.classList.add('hide');
    if (navbar) navbar.classList.add('visible');
    titleWords.forEach(w => w.classList.add('animated'));
    if (heroDesc) heroDesc.classList.add('animated');
    if (heroActions) heroActions.classList.add('animated');
    if (heroSneaker) heroSneaker.classList.add('animated');
    return;
  }

  // Step 1 & 2: Show overlay & animate logo text fade in
  if (introLogoText) {
    introLogoText.classList.add('intro-logo-animating');
  }

  // Timing Breakdown (~1.2 seconds total intro duration):
  // 350ms: Intro logo moves up & intro overlay fades out
  setTimeout(() => {
    if (introOverlay) {
      introOverlay.classList.add('hide');
    }
    if (navbar) {
      navbar.classList.add('visible');
    }
  }, 400);

  // 550ms: "MOVE" reveals
  setTimeout(() => {
    if (titleWords[0]) {
      titleWords[0].classList.add('animated');
    }
  }, 550);

  // 700ms: "DIFFERENT." reveals with staggered text transition
  setTimeout(() => {
    if (titleWords[1]) {
      titleWords[1].classList.add('animated');
    }
  }, 700);

  // 850ms: Sneaker scales from 85% to 100% and rotates into final position
  setTimeout(() => {
    if (heroSneaker) {
      heroSneaker.classList.add('animated');
    }
  }, 850);

  // 1000ms: Supporting text fades in
  setTimeout(() => {
    if (heroDesc) {
      heroDesc.classList.add('animated');
    }
  }, 1000);

  // 1150ms: CTA fades and slides upward
  setTimeout(() => {
    if (heroActions) {
      heroActions.classList.add('animated');
    }
  }, 1150);
}

/* --------------------------------------------------
   2. NAVBAR FIXED & TRANSLUCENT ON SCROLL
   -------------------------------------------------- */
function initNavbarScrollState() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  const handleScroll = () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // Initial check
}

/* --------------------------------------------------
   3. HERO MICRO-INTERACTION (RESTRAINED MOUSE PARALLAX)
   -------------------------------------------------- */
function initMouseParallax() {
  const heroSection = document.querySelector('.hero-section');
  const sneaker = document.querySelector('.hero-sneaker-img');
  const bgText = document.querySelector('.hero-bg-text');
  const heroContent = document.querySelector('.hero-content');

  if (!heroSection || !sneaker || window.innerWidth < 992) return;

  let targetX = 0, targetY = 0;
  let currentX = 0, currentY = 0;
  let isHovering = false;

  heroSection.addEventListener('mousemove', (e) => {
    const rect = heroSection.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    // Calculate mouse position relative to center (-1 to 1)
    targetX = (e.clientX - centerX) / (rect.width / 2);
    targetY = (e.clientY - centerY) / (rect.height / 2);
    isHovering = true;
  });

  heroSection.addEventListener('mouseleave', () => {
    targetX = 0;
    targetY = 0;
    isHovering = false;
  });

  // Smooth RequestAnimationFrame Lerp Loop
  function updateParallax() {
    currentX += (targetX - currentX) * 0.08;
    currentY += (targetY - currentY) * 0.08;

    if (sneaker && sneaker.classList.contains('animated') && window.innerWidth >= 992) {
      // Sneaker moves slightly (max 18px translation, subtle extra tilt)
      const sneakX = currentX * 18;
      const sneakY = currentY * 18;
      sneaker.style.transform = `scale(1) rotate(-6deg) translate3d(${sneakX}px, ${sneakY}px, 0)`;
    }

    if (bgText) {
      // Background text moves at a different speed (max 35px translation)
      const bgX = currentX * -35;
      const bgY = currentY * -20;
      bgText.style.transform = `translate(calc(-50% + ${bgX}px), calc(-50% + ${bgY}px))`;
    }

    if (heroContent) {
      // Hero text moves extremely subtly (max 6px)
      const textX = currentX * 6;
      const textY = currentY * 6;
      heroContent.style.transform = `translate3d(${textX}px, ${textY}px, 0)`;
    }

    requestAnimationFrame(updateParallax);
  }

  requestAnimationFrame(updateParallax);
}

/* --------------------------------------------------
   4. SCROLL REVEAL OBSERVER (INTERSECTION OBSERVER)
   -------------------------------------------------- */
function initScrollObserver() {
  const revealElements = document.querySelectorAll('.reveal-on-scroll');
  if (!revealElements.length) return;

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -80px 0px',
    threshold: 0.15
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-revealed');
        obs.unobserve(entry.target); // Unobserve once revealed for performance
      }
    });
  }, observerOptions);

  revealElements.forEach(el => observer.observe(el));
}

/* --------------------------------------------------
   5. MOBILE NAVIGATION DRAWER & BACKDROP
   -------------------------------------------------- */
function initMobileNav() {
  const toggleBtn = document.querySelector('.mobile-nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  
  if (!toggleBtn || !navLinks) return;

  // Create backdrop element dynamically if not present
  let backdrop = document.querySelector('.nav-backdrop');
  if (!backdrop) {
    backdrop = document.createElement('div');
    backdrop.className = 'nav-backdrop';
    document.body.appendChild(backdrop);
  }

  const toggleMenu = () => {
    const isOpen = navLinks.classList.contains('active');
    if (isOpen) {
      navLinks.classList.remove('active');
      toggleBtn.classList.remove('active');
      backdrop.classList.remove('active');
      document.body.style.overflow = '';
    } else {
      navLinks.classList.add('active');
      toggleBtn.classList.add('active');
      backdrop.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  };

  toggleBtn.addEventListener('click', toggleMenu);
  backdrop.addEventListener('click', toggleMenu);

  // Close nav on link click
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      if (navLinks.classList.contains('active')) {
        toggleMenu();
      }
    });
  });
}
