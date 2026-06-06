/**
 * Personal Portfolio — Refined Luxury Editorial
 * Animations, Interactions & Polish
 */
(function () {
  'use strict';

  // ── Page Loader ────────────────────────────────────────────
  const loader = document.getElementById('page-loader');
  if (loader) {
    window.addEventListener('load', () => {
      setTimeout(() => loader.classList.add('hidden'), 400);
    });
    // Fallback
    setTimeout(() => loader.classList.add('hidden'), 2000);
  }

  // ── Reveal on Scroll ──────────────────────────────────────
  const revealEls = document.querySelectorAll('.reveal');

  function revealOnScroll() {
    const wh = window.innerHeight;
    const threshold = 110;

    revealEls.forEach(el => {
      const top = el.getBoundingClientRect().top;
      if (top < wh - threshold) {
        el.classList.add('visible');
      }
    });
  }

  revealOnScroll();
  window.addEventListener('scroll', revealOnScroll, { passive: true });

  // ── Scroll Progress Bar ────────────────────────────────────
  const scrollBar = document.getElementById('scroll-bar');

  function updateScrollBar() {
    const st = window.scrollY;
    const dh = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollBar) {
      scrollBar.style.width = dh > 0 ? `${(st / dh) * 100}%` : '0%';
    }
  }

  updateScrollBar();
  window.addEventListener('scroll', updateScrollBar, { passive: true });

  // ── Proficiency Bars Animation ─────────────────────────────
  const profFills = document.querySelectorAll('.prof-fill');
  let profDone = false;

  function animateProfBars() {
    if (profDone || profFills.length === 0) return;
    const section = document.querySelector('.proficiency');
    if (!section) return;
    if (section.getBoundingClientRect().top < window.innerHeight - 80) {
      profFills.forEach(f => f.classList.add('animated'));
      profDone = true;
    }
  }

  window.addEventListener('scroll', animateProfBars, { passive: true });
  animateProfBars();

  // ── Stat Counter Animation ─────────────────────────────────
  const statNums = document.querySelectorAll('.metric-num[data-count]');
  let statsDone = false;

  function animateStats() {
    if (statsDone || statNums.length === 0) return;
    const first = statNums[0];
    if (first.getBoundingClientRect().top < window.innerHeight - 80) {
      statNums.forEach(el => {
        const target = parseInt(el.getAttribute('data-count'), 10);
        const duration = 1800;
        const t0 = performance.now();

        function tick(now) {
          const p = Math.min((now - t0) / duration, 1);
          const eased = 1 - (1 - p) * (1 - p); // ease-out quad
          el.textContent = Math.round(eased * target);
          if (p < 1) requestAnimationFrame(tick);
        }

        requestAnimationFrame(tick);
      });
      statsDone = true;
    }
  }

  window.addEventListener('scroll', animateStats, { passive: true });
  animateStats();

  // ── Contact Form ───────────────────────────────────────────
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      const origHTML = btn.innerHTML;

      btn.innerHTML = '<span>发送中...</span>';
      btn.disabled = true;

      setTimeout(() => {
        form.reset();
        btn.innerHTML = `
          <span>已发送 ✓</span>
        `;
        btn.style.background = '#3ebd93';
        btn.style.boxShadow = '0 0 40px rgba(62,189,147,0.3)';

        setTimeout(() => {
          btn.innerHTML = origHTML;
          btn.disabled = false;
          btn.style.background = '';
          btn.style.boxShadow = '';
        }, 2600);
      }, 900);
    });
  }

  // ── Project Cards — Dim Others on Hover ────────────────────
  const projCards = document.querySelectorAll('.proj-card');
  projCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      projCards.forEach(c => { if (c !== card) c.style.opacity = '0.4'; });
    });
    card.addEventListener('mouseleave', () => {
      projCards.forEach(c => { c.style.opacity = '1'; });
    });
  });

  // ── Hero Geometry — Mouse Parallax ─────────────────────────
  const geo = document.querySelector('.hero-geometry');
  if (geo) {
    window.addEventListener('mousemove', function (e) {
      const mx = (e.clientX / window.innerWidth - 0.5) * 24;
      const my = (e.clientY / window.innerHeight - 0.5) * 24;
      geo.style.transform = `translate(${mx}px, ${my}px)`;
      geo.style.transition = 'transform 1s cubic-bezier(0.22, 0.61, 0.36, 1)';
    });
  }

  // ── Side Navigation — Active Section Tracking ──────────────
  const navDots = document.querySelectorAll('.nav-dot');
  const sections = [];

  navDots.forEach(dot => {
    const id = dot.getAttribute('data-section');
    const el = document.getElementById(id);
    if (el) sections.push({ id, el, dot });
  });

  function updateActiveNav() {
    const scrollMid = window.scrollY + window.innerHeight * 0.4;

    let active = null;
    sections.forEach(s => {
      if (s.el.offsetTop <= scrollMid) active = s;
    });

    navDots.forEach(d => d.classList.remove('active'));
    if (active) active.dot.classList.add('active');
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();

  // ── Smooth Scroll for Nav Dots ─────────────────────────────
  navDots.forEach(dot => {
    dot.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.getElementById(dot.getAttribute('data-section'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

})();
