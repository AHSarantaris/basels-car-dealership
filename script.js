/**
 * script.js — Shared Utilities & Navigation
 */

(function () {
  'use strict';

  const scriptUrl = document.currentScript && document.currentScript.src;
  const siteRootPath = scriptUrl
    ? new URL('./', scriptUrl).pathname.replace(/\/+$/, '')
    : '';

  // ── Format price as currency ─────────────────────────────────────────────────
  function formatPrice(amount, currency = '€') {
    return `${currency}${Number(amount).toLocaleString('de-DE')}`;
  }

  // ── Format mileage ───────────────────────────────────────────────────────────
  function formatMileage(km) {
    return `${Number(km).toLocaleString('de-DE')} km`;
  }

  // ── Format date ──────────────────────────────────────────────────────────────
  function formatDate(dateStr) {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-GB', { year: 'numeric', month: 'long', day: 'numeric' });
  }

  // ── Is vehicle "new" (within 90 days) ──────────────────────────────────────
  function isNewVehicle(dateAddedStr) {
    if (!dateAddedStr) return false;
    const added = new Date(dateAddedStr);
    const now = new Date();
    const diffMs = now - added;
    const diffDays = diffMs / (1000 * 60 * 60 * 24);
    return diffDays <= 90;
  }

  // ── Build vehicle slug ───────────────────────────────────────────────────────
  function buildSlug(vehicle) {
    if (vehicle.slug) return vehicle.slug;
    const make  = vehicle.make.toLowerCase().replace(/\s+/g, '-');
    const model = vehicle.model.toLowerCase().replace(/\s+/g, '-');
    return `${make}-${model}-${vehicle.year}-${vehicle.id}`;
  }

  // ── Simple image carousel ────────────────────────────────────────────────────
  function initCarousel(container) {
    const imgs = container.querySelectorAll('.vehicle-card__img');
    const dots = container.querySelectorAll('.carousel-dot');
    const prevBtn = container.querySelector('.carousel-btn--prev');
    const nextBtn = container.querySelector('.carousel-btn--next');

    if (imgs.length <= 1) {
      if (prevBtn) prevBtn.style.display = 'none';
      if (nextBtn) nextBtn.style.display = 'none';
      const dotsEl = container.querySelector('.carousel-dots');
      if (dotsEl) dotsEl.style.display = 'none';
      return;
    }

    let current = 0;

    function show(index) {
      imgs.forEach((img, i) => img.classList.toggle('active', i === index));
      dots.forEach((dot, i) => dot.classList.toggle('active', i === index));
      current = index;
    }

    function next() { show((current + 1) % imgs.length); }
    function prev() { show((current - 1 + imgs.length) % imgs.length); }

    if (prevBtn) prevBtn.addEventListener('click', e => { e.stopPropagation(); prev(); });
    if (nextBtn) nextBtn.addEventListener('click', e => { e.stopPropagation(); next(); });
    dots.forEach((dot, i) => dot.addEventListener('click', e => { e.stopPropagation(); show(i); }));

    // Touch/swipe
    let touchX = 0;
    container.addEventListener('touchstart', e => { touchX = e.touches[0].clientX; }, { passive: true });
    container.addEventListener('touchend', e => {
      const dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 40) dx < 0 ? next() : prev();
    }, { passive: true });

    show(0);
  }

  // ── Page-level carousel arrows (scroll prev/next) ─────────────────────────────
  function initCarouselArrows() {
    document.querySelectorAll('.carousel > .carousel-container').forEach(container => {
      const wrapper = container.parentElement;
      const prevBtn = wrapper.querySelector('.carousel-btn--prev');
      const nextBtn = wrapper.querySelector('.carousel-btn--next');
      if (!prevBtn && !nextBtn) return;

      const updateButtons = () => {
        const atStart = container.scrollLeft <= 1;
        const atEnd = container.scrollLeft + container.clientWidth >= container.scrollWidth - 1;
        if (prevBtn) prevBtn.disabled = atStart;
        if (nextBtn) nextBtn.disabled = atEnd;
      };

      const scroll = dir => {
        const cards = [...container.querySelectorAll('.carousel-track > .vehicle-card')];
        if (!cards.length) return;
        const rectC = container.getBoundingClientRect();
        // True alignment boundaries (includes the track's left margin automatically).
        const targets = cards
          .map(c => c.getBoundingClientRect().left - rectC.left + container.scrollLeft)
          .sort((a, b) => a - b);
        const current = container.scrollLeft;
        const step = targets.length > 1 ? targets[1] - targets[0] : cards[0].offsetWidth;
        const maxScroll = container.scrollWidth - container.clientWidth;
        const clamp = v => Math.max(0, Math.min(v, maxScroll));

        // Left inset so a snapped card isn't flush against the edge: matches the
        // track's 90%-width flex layout (5% gutter per side + inter-card gap).
        const track = container.querySelector('.carousel-track');
        const gap = track ? (parseFloat(getComputedStyle(track).columnGap) || 0) : 0;
        const inset = 2/3*gap + container.clientWidth * 0.075;

        // k = index of the last boundary at or before the current scroll position.
        let k = -1;
        for (let i = 0; i < targets.length; i++) {
          if (targets[i] <= current + 1) k = i;
        }
        if (k < 0) k = 0;
        const progress = step > 0 ? (current - targets[k]) / step : 0;

        let boundary;
        if (dir > 0) {
          boundary = progress > 0.5
            ? (targets[k + 2] ?? targets[targets.length - 1])   // skip the half-visible card
            : (targets[k + 1] ?? targets[targets.length - 1]);  // next card
        } else {
          boundary = progress > 0.5
            ? targets[k]                                         // back to the leaving card
            : (targets[k - 1] ?? targets[0]);                    // previous card
        }
        container.scrollTo({ left: clamp(boundary - inset), behavior: 'smooth' });
      };

      if (prevBtn) prevBtn.addEventListener('click', () => scroll(-1));
      if (nextBtn) nextBtn.addEventListener('click', () => scroll(1));
      let hovering = false;
      wrapper.addEventListener('mouseenter', () => { hovering = true; });
      wrapper.addEventListener('mouseleave', () => { hovering = false; });

      // Arrow keys navigate while hovering this carousel.
      document.addEventListener('keydown', e => {
        if (!hovering) return;
        if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
        const t = e.target;
        if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' ||
                  t.tagName === 'SELECT' || t.tagName === 'BUTTON' || t.isContentEditable)) return;
        e.preventDefault();
        scroll(e.key === 'ArrowRight' ? 1 : -1);
      });
      container.addEventListener('scroll', updateButtons, { passive: true });
      window.addEventListener('resize', updateButtons);
      updateButtons();

      // Recompute when the track is populated/replaced (e.g. skeletons -> cards),
      // so `--next` isn't stuck disabled from the initial, non-overflowing state.
      if ('MutationObserver' in window) {
        const observer = new MutationObserver(() => updateButtons());
        observer.observe(container, { childList: true, subtree: true });
      }
    });
  }

  // ── Lazy-load images ─────────────────────────────────────────────────────────
  function lazyLoadImages() {
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target;
            if (img.dataset.src) {
              img.src = img.dataset.src;
              img.removeAttribute('data-src');
            }
            observer.unobserve(img);
          }
        });
      }, { rootMargin: '200px' });

      document.querySelectorAll('img[data-src]').forEach(img => observer.observe(img));
    } else {
      // Fallback: load all
      document.querySelectorAll('img[data-src]').forEach(img => {
        img.src = img.dataset.src;
      });
    }
  }

// ── Vehicle helpers (name + images from id folder) ─────────────────────────
  function getSiteBasePath() {
    if (window.i18n && window.i18n.getBasePath) return window.i18n.getBasePath();
    const path = window.location.pathname;
    return path.includes('/vehicles/') ? '../' : '';
  }

  // Display name shown first on the website
  function vehicleName(v) {
    return v.name ? v.name : `${v.make} ${v.model}`;
  }

  // All image URLs for a vehicle: {basePath}data/images/{id}/01.png ... NN.png
  function vehicleImages(v) {
    const base = getSiteBasePath();
    const count = Number(v.imageCount) || 0;
    const imgs = [];
    for (let i = 1; i <= count; i++) {
      imgs.push(`${base}data/images/${v.id}/${String(i).padStart(2, '0')}.png`);
    }
    return imgs;
  }

  // Primary (first) image for listing cards
  function vehiclePrimaryImage(v) {
    const imgs = vehicleImages(v);
    return imgs.length ? imgs[0] : '';
  }
  // ── Sticky navbar ────────────────────────────────────────────────────────────
  function initNavbar() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    window.addEventListener('scroll', () => {
      navbar.classList.toggle('navbar--scrolled', window.scrollY > 20);
    }, { passive: true });

    // Mobile toggle
    const toggle = document.querySelector('.navbar__toggle');
    const mobileNav = document.querySelector('.navbar__mobile');

    if (toggle && mobileNav) {
      toggle.addEventListener('click', () => {
        const isOpen = mobileNav.classList.toggle('open');
        toggle.classList.toggle('navbar__toggle--open', isOpen);
        toggle.setAttribute('aria-expanded', isOpen);
        // document.body.style.overflow = isOpen ? 'hidden' : '';
      });

      // Close on outside click
      document.addEventListener('click', e => {
        if (!navbar.contains(e.target) && mobileNav.classList.contains('open')) {
          mobileNav.classList.remove('open');
          toggle.classList.remove('navbar__toggle--open');
          document.body.style.overflow = '';
        }
      });

      // Close on link click
      mobileNav.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => {
          mobileNav.classList.remove('open');
          toggle.classList.remove('navbar__toggle--open');
          document.body.style.overflow = '';
        });
      });
    }
  }

  // ── Modal system ─────────────────────────────────────────────────────────────
  function openModal(overlayEl) {
    overlayEl.classList.add('open');
    document.body.style.overflow = 'hidden';
    // Focus trap
    const focusable = overlayEl.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
    if (focusable.length) focusable[0].focus();
  }

  function closeModal(overlayEl) {
    overlayEl.classList.remove('open');
    document.body.style.overflow = '';
  }

  function initModals() {
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
      // Close on backdrop click
      overlay.addEventListener('click', e => {
        if (e.target === overlay) closeModal(overlay);
      });

      // Close button
      overlay.querySelectorAll('.modal__close, [data-modal-close]').forEach(btn => {
        btn.addEventListener('click', () => closeModal(overlay));
      });
    });

    // Escape key
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-overlay.open').forEach(closeModal);
      }
    });
  }

  // ── Map a URL path to a page section ───────────────────────────────────────
  // '/', '/index.html'                              -> 'home'
  // '/about/', '/about/index.html'                  -> 'about'
  // '/contact/', '/contact/index.html'              -> 'contact'
  // '/vehicles/', '/vehicles/', '/vehicle-detail.html' -> 'vehicles'
  // anything else                                   -> '' (no nav highlight)
  function pageSectionOf(path) {
    let norm = String(path).replace(/\/index\.html$/i, '').replace(/\/+$/, '');
    if (siteRootPath && (norm === siteRootPath || norm.startsWith(`${siteRootPath}/`))) {
      norm = norm.slice(siteRootPath.length);
    }
    if (norm === '' || norm === '/') return 'home';
    if (/(^|\/)vehicles?\b|\/inventory\b/i.test(norm)) return 'vehicles';
    if (/(^|\/)about\b/i.test(norm)) return 'about';
    if (/(^|\/)contact\b/i.test(norm)) return 'contact';
    return '';
  }

  // ── Active nav link ──────────────────────────────────────────────────────────
  function markActiveNav() {
    const current = pageSectionOf(window.location.pathname);
    document.querySelectorAll('.navbar__link').forEach(link => {
      const href = link.getAttribute('href');
      if (!href) return;
      let targetPath = href;
      try {
        // Resolve the relative href against the current page, so e.g. the
        // "index.html" self-link inside /about/ correctly resolves to /about/.
        targetPath = new URL(href, window.location.href).pathname;
      } catch (e) {
        // Keep the raw href if URL parsing fails.
      }
      const isActive = current !== '' && pageSectionOf(targetPath) === current;
      link.classList.toggle('navbar__link--active', isActive);
    });
  }

  // ── Contact form validation ──────────────────────────────────────────────────
  function initContactForm() {
    document.querySelectorAll('.contact-form, .request-form').forEach(form => {
      form.addEventListener('submit', e => {
        e.preventDefault();
        const successEl = form.querySelector('.form-alert--success');
        const errorEl = form.querySelector('.form-alert--error');

        // Simple validation
        const required = form.querySelectorAll('[required]');
        let valid = true;
        required.forEach(field => {
          if (!field.value.trim()) {
            field.style.borderColor = 'var(--color-error)';
            valid = false;
          } else {
            field.style.borderColor = '';
          }
        });

        if (!valid) {
          if (errorEl) { errorEl.classList.add('show'); setTimeout(() => errorEl.classList.remove('show'), 4000); }
          return;
        }

        // Simulate success (static site — no actual submission)
        if (successEl) { successEl.classList.add('show'); }
        form.reset();
        setTimeout(() => { if (successEl) successEl.classList.remove('show'); }, 5000);
      });
    });
  }

  // ── Smooth reveal on scroll ──────────────────────────────────────────────────
  function initReveal() {
    if (!('IntersectionObserver' in window)) return;

    const style = document.createElement('style');
    style.textContent = `
      .reveal { opacity: 0; transform: translateY(24px); transition: opacity 0.55s ease, transform 0.55s ease; }
      .reveal.visible { opacity: 1; transform: none; }
    `;
    document.head.appendChild(style);

    document.querySelectorAll('.section').forEach((el, i) => {
      el.classList.add('reveal');
      el.style.transitionDelay = `${(i % 4) * 0.08}s`;
    });

    // document.querySelectorAll('.section__header, .vehicle-card, .inventory-card, .service-card, .value-card').forEach((el, i) => {
    //   el.classList.add('reveal');
    //   el.style.transitionDelay = `${(i % 4) * 0.08}s`;
    // });

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  }

  // ── Init ──────────────────────────────────────────────────────────────────────
  document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    initModals();
    initContactForm();
    markActiveNav();
    initReveal();
    lazyLoadImages();
    initCarouselArrows();
  });

  // ── Expose utilities globally ─────────────────────────────────────────────────
  window.utils = {
    formatPrice,
    formatMileage,
    formatDate,
    isNewVehicle,
    buildSlug,
    initCarousel,
    lazyLoadImages,
    vehicleName,
    vehicleImages,
    vehiclePrimaryImage,
    openModal,
    closeModal,
  };
})();
