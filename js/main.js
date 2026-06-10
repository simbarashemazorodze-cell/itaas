/* ═══════════════════════════════════════════
   CLOUDSYNC — MAIN JS
   Modern Workplace Consulting Website
═══════════════════════════════════════════ */

'use strict';

/* ─── 1. Sticky Nav with Glassmorphism ─── */
(function initNav() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  const onScroll = () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();


/* ─── 2. Active Nav Link Highlighting ─── */
(function initActiveLinks() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!sections.length || !navLinks.length) return;

  const onScroll = () => {
    let current = '';
    sections.forEach(section => {
      const top = section.offsetTop - 120;
      if (window.scrollY >= top) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
})();


/* ─── 3. Mobile Menu Toggle ─── */
(function initMobileMenu() {
  const toggle = document.getElementById('menu-toggle');
  const menu   = document.getElementById('mobile-menu');
  const icon   = document.getElementById('menu-icon');

  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    const isOpen = !menu.classList.contains('hidden');
    menu.classList.toggle('hidden');
    if (icon) {
      icon.className = isOpen
        ? 'fa-solid fa-bars text-xl'
        : 'fa-solid fa-xmark text-xl';
    }
  });

  // Close on link click
  menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.add('hidden');
      if (icon) icon.className = 'fa-solid fa-bars text-xl';
    });
  });
})();


/* ─── 4. Smooth Scroll for Anchor Links ─── */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
})();


/* ─── 5. Scroll-based Fade Animations (IntersectionObserver) ─── */
(function initScrollAnimations() {
  const elements = document.querySelectorAll('.fade-in-up, .fade-in-right');

  // Skip hero elements — they use CSS animations directly
  const targets = Array.from(elements).filter(el => !el.closest('#hero'));

  if (!targets.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const delay = entry.target.style.animationDelay || '0s';
          const delayMs = parseFloat(delay) * 1000;

          setTimeout(() => {
            entry.target.classList.add('visible');
          }, delayMs);

          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  targets.forEach(el => observer.observe(el));
})();


/* ─── 6. Counter Animation ─── */
(function initCounters() {
  const counters = document.querySelectorAll('.counter');
  const decimals = document.querySelectorAll('.counter-decimal');

  const animateCounter = (el, target, isDecimal = false) => {
    const duration = 2000;
    const startTime = performance.now();

    const update = (currentTime) => {
      const elapsed  = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased    = 1 - Math.pow(1 - progress, 3);
      const current  = isDecimal
        ? (eased * target).toFixed(1)
        : Math.round(eased * target);

      el.textContent = current + (isDecimal ? '%' : '%');

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    };

    // Remove trailing % added initially — we add it in update
    el.textContent = isDecimal ? '0%' : '0%';
    requestAnimationFrame(update);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el     = entry.target;
          const target = parseFloat(el.dataset.target);
          animateCounter(el, target, el.classList.contains('counter-decimal'));
          observer.unobserve(el);
        }
      });
    },
    { threshold: 0.4 }
  );

  counters.forEach(el => observer.observe(el));
  decimals.forEach(el => observer.observe(el));
})();


/* ─── 7. Hero Particle Canvas ─── */
(function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let particles = [];
  let animFrame;

  const resize = () => {
    canvas.width  = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  };

  const random = (min, max) => Math.random() * (max - min) + min;

  const createParticle = () => ({
    x:    random(0, canvas.width),
    y:    random(0, canvas.height),
    r:    random(0.5, 2.5),
    vx:   random(-0.3, 0.3),
    vy:   random(-0.4, -0.1),
    alpha: random(0.2, 0.7),
  });

  const initParticles = () => {
    const count = Math.min(Math.floor((canvas.width * canvas.height) / 12000), 100);
    particles = Array.from({ length: count }, createParticle);
  };

  const drawLine = (a, b) => {
    const dist = Math.hypot(a.x - b.x, a.y - b.y);
    if (dist > 120) return;
    const alpha = (1 - dist / 120) * 0.15;
    ctx.strokeStyle = `rgba(96,165,250,${alpha})`;
    ctx.lineWidth   = 0.6;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  };

  const tick = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p, i) => {
      // Move
      p.x += p.vx;
      p.y += p.vy;

      // Wrap
      if (p.y < -5)             p.y = canvas.height + 5;
      if (p.x < -5)             p.x = canvas.width  + 5;
      if (p.x > canvas.width+5) p.x = -5;

      // Draw dot
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(147,197,253,${p.alpha})`;
      ctx.fill();

      // Connect to neighbours
      for (let j = i + 1; j < particles.length; j++) {
        drawLine(p, particles[j]);
      }
    });

    animFrame = requestAnimationFrame(tick);
  };

  const handleResize = () => {
    resize();
    initParticles();
  };

  resize();
  initParticles();
  tick();

  window.addEventListener('resize', handleResize, { passive: true });

  // Stop animation when hero scrolled out of view (performance)
  const hero = document.getElementById('hero');
  if (hero) {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!animFrame) tick();
        } else {
          cancelAnimationFrame(animFrame);
          animFrame = null;
        }
      },
      { threshold: 0 }
    );
    observer.observe(hero);
  }
})();


/* ─── 8. Architecture Layer Hover Glow ─── */
(function initArchHover() {
  document.querySelectorAll('.arch-layer').forEach(layer => {
    layer.addEventListener('mouseenter', () => {
      layer.style.boxShadow = '0 8px 32px rgba(0,120,212,0.15)';
    });
    layer.addEventListener('mouseleave', () => {
      layer.style.boxShadow = '';
    });
  });
})();


/* ─── 9. Service card micro-interaction ─── */
(function initServiceCards() {
  document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      const link = card.querySelector('.service-link');
      if (link) link.style.gap = '10px';
    });
    card.addEventListener('mouseleave', () => {
      const link = card.querySelector('.service-link');
      if (link) link.style.gap = '';
    });
  });
})();
