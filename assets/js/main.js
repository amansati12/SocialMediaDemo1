/* ============================================================
   main.js — Core JavaScript
   Paneri Sarees Porbandar Portfolio
   Agency: @socialwithamin
   ============================================================ */

'use strict';

/* ---- Page Loader ---- */
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) loader.classList.add('hide');
  }, 1800);
});

/* ---- Custom Cursor ---- */
(function initCursor() {
  const dot = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');
  if (!dot || !ring) return;

  let mx = 0, my = 0, rx = 0, ry = 0;
  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

  const interactables = 'a, button, .portfolio-item, .reel-card, .metric-card, .content-card, .ig-grid-item';
  document.querySelectorAll(interactables).forEach(el => {
    el.addEventListener('mouseenter', () => ring.classList.add('hover'));
    el.addEventListener('mouseleave', () => ring.classList.remove('hover'));
  });

  (function animCursor() {
    dot.style.left = mx + 'px'; dot.style.top = my + 'px';
    rx += (mx - rx) * 0.14; ry += (my - ry) * 0.14;
    ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
    requestAnimationFrame(animCursor);
  })();
})();

/* ---- Scroll Progress Bar ---- */
(function initProgressBar() {
  const bar = document.getElementById('scroll-progress');
  if (!bar) return;
  document.addEventListener('scroll', () => {
    const pct = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
    bar.style.width = pct + '%';
  });
})();

/* ---- Navbar Scroll Behaviour ---- */
(function initNavbar() {
  const nav = document.querySelector('.navbar');
  if (!nav) return;
  const toggle = () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  };
  window.addEventListener('scroll', toggle, { passive: true });
  toggle();
})();

/* ---- Active Nav Link on Scroll ---- */
(function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav-link[href^="#"]');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        links.forEach(l => l.classList.remove('active'));
        const active = document.querySelector(`.nav-link[href="#${e.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { threshold: 0.35 });
  sections.forEach(s => observer.observe(s));
})();

/* ---- Portfolio Filters ---- */
(function initFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const items = document.querySelectorAll('.portfolio-item');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      items.forEach(item => {
        if (filter === 'all' || item.dataset.category === filter) {
          item.style.opacity = '1'; item.style.transform = '';
          item.style.display = '';
        } else {
          item.style.opacity = '0';
          setTimeout(() => { item.style.display = 'none'; }, 300);
        }
      });
    });
  });
})();

/* ---- Lightbox ---- */
(function initLightbox() {
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbClose = document.getElementById('lightbox-close');
  if (!lb) return;

  document.querySelectorAll('.portfolio-item').forEach(item => {
    item.addEventListener('click', () => {
      const emoji = item.querySelector('.portfolio-img')?.textContent?.trim();
      // Use a placeholder gradient image for demo
      lbImg.style.display = 'none';
      lb.classList.add('open');
      const ph = lb.querySelector('.lightbox-placeholder') || document.createElement('div');
      ph.className = 'lightbox-placeholder';
      ph.style.cssText = 'width:min(500px,90vw);height:min(500px,90vh);border-radius:16px;display:flex;align-items:center;justify-content:center;font-size:6rem;background:linear-gradient(135deg,#2a2014,#1a180e);';
      ph.textContent = emoji || '🧣';
      if (!lb.contains(ph)) lb.appendChild(ph);
    });
  });

  [lbClose, lb].forEach(el => {
    if (el) el.addEventListener('click', e => {
      if (e.target === el) lb.classList.remove('open');
    });
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') lb.classList.remove('open');
  });
})();

/* ---- Video Modal ---- */
(function initVideoModal() {
  const overlay = document.getElementById('video-modal-overlay');
  const closeBtn = overlay?.querySelector('.video-modal-close');
  if (!overlay) return;

  document.querySelectorAll('.reel-card').forEach(card => {
    card.addEventListener('click', () => overlay.classList.add('open'));
  });

  closeBtn?.addEventListener('click', () => overlay.classList.remove('open'));
  overlay.addEventListener('click', e => { if (e.target === overlay) overlay.classList.remove('open'); });
})();

/* ---- Counter Animation ---- */
(function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  const opts = { threshold: 0.5 };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseFloat(el.dataset.count);
      const suffix = el.dataset.suffix || '';
      const duration = 1600;
      const start = performance.now();
      const isFloat = target % 1 !== 0;

      (function tick(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = target * eased;
        el.textContent = (isFloat ? current.toFixed(1) : Math.floor(current)) + suffix;
        if (progress < 1) requestAnimationFrame(tick);
      })(start);

      observer.unobserve(el);
    });
  }, opts);

  counters.forEach(c => observer.observe(c));
})();

/* ---- Progress Bars Animate on Scroll ---- */
(function initProgressBars() {
  const bars = document.querySelectorAll('.progress-bar-fill[data-width]');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        setTimeout(() => {
          e.target.style.width = e.target.dataset.width;
        }, 200);
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.3 });
  bars.forEach(b => observer.observe(b));
})();

/* ---- Smooth Scroll for all anchor links ---- */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
      // Close mobile nav
      const bsCollapse = document.querySelector('.navbar-collapse');
      if (bsCollapse?.classList.contains('show')) {
        bsCollapse.classList.remove('show');
      }
    }
  });
});

/* ---- Contact Form ---- */
(function initForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('.btn-submit');
    const original = btn.textContent;
    btn.textContent = '✓ Message Sent!';
    btn.style.background = 'linear-gradient(135deg,#25D366,#1ebe5a)';
    setTimeout(() => {
      btn.textContent = original;
      btn.style.background = '';
      form.reset();
    }, 3000);
  });
})();

/* ---- Stagger observer ---- */
(function initStagger() {
  const items = document.querySelectorAll('.stagger-child');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in-view'); });
  }, { threshold: 0.15 });
  items.forEach(i => obs.observe(i));
})();

/* ---- Parallax on hero ---- */
(function initParallax() {
  const hero = document.getElementById('hero');
  if (!hero) return;
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    if (scrolled < window.innerHeight) {
      const heroContent = hero.querySelector('.hero-content');
      if (heroContent) heroContent.style.transform = `translateY(${scrolled * 0.2}px)`;
    }
  }, { passive: true });
})();
