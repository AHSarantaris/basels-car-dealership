/**
 * inventory.js — Inventory listing, filtering, sorting, and modal detail view
 */

(function () {
  'use strict';

  let allVehicles = [];
  let filtered = [];
  let currentLang = 'en';

  // DOM refs
  const listEl      = document.getElementById('inventory-list');
  const countEl     = document.getElementById('inventory-count');
  const sortEl      = document.getElementById('sort-select');
  const filterPanel = document.getElementById('filter-panel');
  const filterToggle = document.getElementById('filter-toggle');
  const resetBtn    = document.getElementById('filter-reset');
  const modal       = document.getElementById('vehicle-modal');
  const modalOverlay = document.getElementById('vehicle-modal-overlay');

  // Filter inputs & containers
  const fMakeContainer  = document.getElementById('f-make-container');
  const fTypeContainer  = document.getElementById('f-type-container');
  const fFuelContainer  = document.getElementById('f-fuel-container');
  const fTransContainer = document.getElementById('f-transmission-container');
  const fPriceMin       = document.getElementById('f-price-min');
  const fPriceMax       = document.getElementById('f-price-max');
  const fYearMin        = document.getElementById('f-year-min');
  const fYearMax        = document.getElementById('f-year-max');
  const fMileageMax     = document.getElementById('f-mileage-max');

  // ── Load data ─────────────────────────────────────────────────────────────────
  async function loadInventory() {
    try {
      const basePath = window.i18n ? window.i18n.getBasePath() : '../';
      const response = await fetch(`${basePath}data/cars.json`);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      allVehicles = await response.json();
      filtered = [...allVehicles];
      populateFilterOptions();
      renderList();
    } catch (err) {
      console.error('[inventory] Failed to load cars.json:', err);
      if (listEl) {
        listEl.innerHTML = `<div class="inventory-empty">
          <div class="inventory-empty__icon">⚠️</div>
          <p class="inventory-empty__text">Failed to load inventory. Please try again later.</p>
        </div>`;
      }
    }
  }

  // Helper to get checked values
  function getSelectedCheckboxes(container) {
    if (!container) return [];
    return Array.from(container.querySelectorAll('input[type="checkbox"]:checked')).map(cb => cb.value);
  }

  // Helper to populate checkbox list
  function fillCheckboxList(container, options, namePrefix, selectedValues = []) {
    container.innerHTML = options.map((opt, index) => {
      const isChecked = selectedValues.includes(opt) ? 'checked' : '';
      const id = `cb-${namePrefix}-${index}`;
      return `
        <label class="filter-checkbox-label" for="${id}">
          <input type="checkbox" id="${id}" name="${namePrefix}" value="${opt}" ${isChecked} />
          <span>${opt}</span>
        </label>
      `;
    }).join('');

    // Bind change listener to new checkboxes
    container.querySelectorAll('input[type="checkbox"]').forEach(cb => {
      cb.addEventListener('change', applyFiltersAndSort);
    });
  }

  // ── Populate checkboxes dynamically ──────────────────────────────────────────
  function populateFilterOptions() {
    if (!fMakeContainer || !fTypeContainer || !fFuelContainer || !fTransContainer) return;

    const makes = [...new Set(allVehicles.map(v => v.make))].sort();
    const types = [...new Set(allVehicles.map(v => v.vehicleType).filter(Boolean))].sort();
    const fuels = [...new Set(allVehicles.map(v => v.fuel))].sort();
    const transmissions = [...new Set(allVehicles.map(v => v.transmission))].sort();

    const selectedMakes = getSelectedCheckboxes(fMakeContainer);
    const selectedTypes = getSelectedCheckboxes(fTypeContainer);
    const selectedFuels = getSelectedCheckboxes(fFuelContainer);
    const selectedTrans = getSelectedCheckboxes(fTransContainer);

    fillCheckboxList(fMakeContainer, makes, 'make', selectedMakes);
    fillCheckboxList(fTypeContainer, types, 'type', selectedTypes);
    fillCheckboxList(fFuelContainer, fuels, 'fuel', selectedFuels);
    fillCheckboxList(fTransContainer, transmissions, 'trans', selectedTrans);
  }

  function i18n_t(key) {
    return (window.i18n && window.i18n.t) ? window.i18n.t(key) : key.split('.').pop();
  }

  function updateSliderLabels() {
    const pMinLabel = document.getElementById('price-min-val');
    const pMaxLabel = document.getElementById('price-max-val');
    const yMinLabel = document.getElementById('year-min-val');
    const yMaxLabel = document.getElementById('year-max-val');
    const mMaxLabel = document.getElementById('mileage-max-val');

    if (pMinLabel && fPriceMin) pMinLabel.textContent = Number(fPriceMin.value).toLocaleString();
    if (pMaxLabel && fPriceMax) pMaxLabel.textContent = Number(fPriceMax.value).toLocaleString();
    if (yMinLabel && fYearMin) yMinLabel.textContent = fYearMin.value;
    if (yMaxLabel && fYearMax) yMaxLabel.textContent = fYearMax.value;
    if (mMaxLabel && fMileageMax) mMaxLabel.textContent = Number(fMileageMax.value).toLocaleString();
  }

  // ── Filter & Sort ─────────────────────────────────────────────────────────────
  function applyFiltersAndSort() {
    const selectedMakes = getSelectedCheckboxes(fMakeContainer);
    const selectedTypes = getSelectedCheckboxes(fTypeContainer);
    const selectedFuels = getSelectedCheckboxes(fFuelContainer);
    const selectedTrans = getSelectedCheckboxes(fTransContainer);

    const priceMin = fPriceMin && fPriceMin.value ? Number(fPriceMin.value) : 0;
    const priceMax = fPriceMax && fPriceMax.value ? Number(fPriceMax.value) : Infinity;
    const yearMin  = fYearMin  && fYearMin.value  ? Number(fYearMin.value)  : 0;
    const yearMax  = fYearMax  && fYearMax.value  ? Number(fYearMax.value)  : 9999;
    const mileageMax = fMileageMax && fMileageMax.value ? Number(fMileageMax.value) : Infinity;

    updateSliderLabels();

    filtered = allVehicles.filter(v =>
      (selectedMakes.length === 0 || selectedMakes.includes(v.make)) &&
      (selectedTypes.length === 0 || selectedTypes.includes(v.vehicleType)) &&
      (selectedFuels.length === 0 || selectedFuels.includes(v.fuel)) &&
      (selectedTrans.length === 0 || selectedTrans.includes(v.transmission)) &&
      v.price >= priceMin && v.price <= priceMax &&
      v.year  >= yearMin  && v.year  <= yearMax &&
      v.mileage <= mileageMax
    );

    // Sort
    const sortVal = sortEl ? sortEl.value : 'date_desc';
    filtered.sort((a, b) => {
      switch (sortVal) {
        case 'price_asc':    return a.price - b.price;
        case 'price_desc':   return b.price - a.price;
        case 'year_desc':    return b.year - a.year;
        case 'year_asc':     return a.year - b.year;
        case 'mileage_asc':  return a.mileage - b.mileage;
        case 'mileage_desc': return b.mileage - a.mileage;
        case 'date_asc':     return new Date(a.dateAdded) - new Date(b.dateAdded);
        case 'date_desc':
        default:             return new Date(b.dateAdded) - new Date(a.dateAdded);
      }
    });

    renderList();
  }

  // ── Render the inventory list ─────────────────────────────────────────────────
  function renderList() {
    if (!listEl) return;

    // Update count
    if (countEl) {
      const n = filtered.length;
      const label = n === 1
        ? i18n_t('inventory.count_singular')
        : i18n_t('inventory.count_plural');
      countEl.innerHTML = `<span>${n}</span> ${label}`;
    }

    if (filtered.length === 0) {
      listEl.innerHTML = `<div class="inventory-empty">
        <div class="inventory-empty__icon">🔍</div>
        <p class="inventory-empty__text">${i18n_t('inventory.no_results')}</p>
      </div>`;
      return;
    }

    listEl.innerHTML = filtered.map(v => buildInventoryCard(v)).join('');

    // Init carousels
    listEl.querySelectorAll('.inventory-card__carousel').forEach(el => {
      if (window.utils) window.utils.initCarousel(el);
    });

    // Lazy load images
    if (window.utils) window.utils.lazyLoadImages();

    // Bind card clicks
    listEl.querySelectorAll('[data-open-modal]').forEach(el => {
      el.addEventListener('click', () => {
        const id = parseInt(el.getAttribute('data-open-modal'), 10);
        openVehicleModal(id);
      });
    });

    // Bind image clicks to open modal
    listEl.querySelectorAll('.inventory-card__carousel').forEach(el => {
      el.addEventListener('click', () => {
        const card = el.closest('[data-vehicle-id]');
        if (card) openVehicleModal(parseInt(card.getAttribute('data-vehicle-id'), 10));
      });
    });
  }

  // ── Build an inventory card HTML ──────────────────────────────────────────────
  function buildInventoryCard(v) {
    const lang = window.i18n ? window.i18n.getCurrentLang() : 'en';
    const desc = window.utils ? window.utils.getDescription(v, lang) : (typeof v.description === 'string' ? v.description : '');
    const price = window.utils ? window.utils.formatPrice(v.price) : `€${v.price}`;
    const mileage = window.utils ? window.utils.formatMileage(v.mileage) : `${v.mileage} km`;
    const isNew = window.utils ? window.utils.isNewVehicle(v.dateAdded) : false;

    const images = v.images && v.images.length ? v.images : [''];
    const imgSlides = images.map((src, i) => `
      <img
        data-src="${src}"
        src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 10'%3E%3C/svg%3E"
        alt="${v.make} ${v.model} - Image ${i + 1}"
        class="vehicle-card__img${i === 0 ? ' active' : ''}"
        loading="lazy"
      >`).join('');

    const dots = images.length > 1
      ? `<div class="carousel-dots">${images.map((_, i) => `<span class="carousel-dot${i === 0 ? ' active' : ''}"></span>`).join('')}</div>`
      : '';

    const carouselBtns = images.length > 1 ? `
      <button class="carousel-btn carousel-btn--prev" aria-label="Previous image">&#8249;</button>
      <button class="carousel-btn carousel-btn--next" aria-label="Next image">&#8250;</button>
    ` : '';

    const featuredBadge = v.featured
      ? `<div class="vehicle-card__badge"><span class="badge badge--accent">★ Featured</span></div>`
      : '';

    const newBadge = isNew
      ? `<span class="badge badge--success">New</span>`
      : '';

    const chips = [v.vehicleType, v.fuel, v.transmission].filter(Boolean).map(c =>
      `<span class="badge badge--primary">${c}</span>`
    ).join('');

    return `
      <article class="inventory-card" data-vehicle-id="${v.id}">
        <div class="inventory-card__carousel vehicle-card__carousel">
          ${imgSlides}
          ${featuredBadge}
          ${carouselBtns}
          ${dots}
        </div>
        <div class="inventory-card__body">
          <div>
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;">
              ${newBadge}
            </div>
            <h2 class="vehicle-card__make-model">${v.make} ${v.model}</h2>
          </div>
          <div class="vehicle-card__meta">
            <span class="vehicle-card__meta-item">📅 ${v.year}</span>
            <span class="vehicle-card__meta-item">🛣️ ${mileage}</span>
          </div>
          <div class="vehicle-card__price">${price}</div>
          <div class="vehicle-card__chips">${chips}</div>
          <p class="vehicle-card__desc">${desc}</p>
          <div style="margin-top:auto;padding-top:var(--space-md);">
            <button
              class="btn btn--primary w-full"
              data-open-modal="${v.id}"
              aria-label="View details for ${v.make} ${v.model}"
            >
              ${i18n_t('inventory.view_details')}
            </button>
          </div>
        </div>
      </article>`;
  }

  // ── Modal ─────────────────────────────────────────────────────────────────────
  function openVehicleModal(id) {
    const vehicle = allVehicles.find(v => v.id === id);
    if (!vehicle || !modal || !modalOverlay) return;

    const lang = window.i18n ? window.i18n.getCurrentLang() : 'en';
    const desc = window.utils ? window.utils.getDescription(vehicle, lang) : '';
    const price = window.utils ? window.utils.formatPrice(vehicle.price) : `€${vehicle.price}`;
    const mileage = window.utils ? window.utils.formatMileage(vehicle.mileage) : `${vehicle.mileage} km`;

    const images = vehicle.images && vehicle.images.length ? vehicle.images : [];

    // Gallery main
    const mainImgs = images.map((src, i) => `
      <img src="${src}" alt="${vehicle.make} ${vehicle.model} - View ${i + 1}" class="modal__gallery-img${i === 0 ? ' active' : ''}" />
    `).join('');

    // Thumbnails
    const thumbs = images.length > 1 ? `
      <div class="modal__gallery-thumbs">
        ${images.map((src, i) => `<img src="${src}" alt="Thumbnail ${i+1}" class="modal__thumb${i === 0 ? ' active' : ''}" data-thumb-idx="${i}" />`).join('')}
      </div>
    ` : '';

    // Specs grid
    const t = key => i18n_t(`vehicle.${key}`);
    const specs = [
      { label: t('year'),         value: vehicle.year },
      { label: t('mileage'),      value: mileage },
      { label: t('fuel'),         value: vehicle.fuel },
      { label: t('transmission'), value: vehicle.transmission },
      { label: t('type'),         value: vehicle.vehicleType || '—' },
      { label: t('color'),        value: vehicle.color || '—' },
      { label: t('registration'), value: vehicle.registrationDate || '—' },
      { label: t('owners'),       value: vehicle.owners != null ? vehicle.owners : '—' },
      { label: t('service_history'), value: vehicle.serviceHistory || '—' },
      { label: t('warranty'),     value: vehicle.warranty || '—' },
    ];

    const specsHtml = specs.map(s => `
      <div class="modal__spec">
        <span class="modal__spec-label">${s.label}</span>
        <span class="modal__spec-value">${s.value}</span>
      </div>
    `).join('');

    // Features
    const featuresHtml = (vehicle.features || []).map(f =>
      `<span class="feature-tag">${f}</span>`
    ).join('');

    // WhatsApp link
    const waMsg = encodeURIComponent(`Hi, I'm interested in the ${vehicle.year} ${vehicle.make} ${vehicle.model} (€${vehicle.price}). Is it still available?`);
    const waLink = `https://wa.me/4917689146689?text=${waMsg}`;

    modal.innerHTML = `
      <button class="modal__close" data-modal-close aria-label="Close">&times;</button>

      <div class="modal__gallery">
        ${mainImgs}
        <button class="carousel-btn carousel-btn--prev" aria-label="Previous">&#8249;</button>
        <button class="carousel-btn carousel-btn--next" aria-label="Next">&#8250;</button>
      </div>
      ${thumbs}

      <div class="modal__body">
        <div class="modal__header">
          <h2 class="modal__title">${vehicle.year} ${vehicle.make} ${vehicle.model}</h2>
          <div class="modal__price">${price}</div>
        </div>

        <div class="modal__specs">${specsHtml}</div>

        ${desc ? `
        <h3 class="modal__section-title">${t('description')}</h3>
        <p style="color:var(--color-text-secondary);line-height:1.75;margin-bottom:var(--space-xl);">${desc}</p>
        ` : ''}

        ${vehicle.features && vehicle.features.length ? `
        <h3 class="modal__section-title">${t('features')}</h3>
        <div class="modal__features">${featuresHtml}</div>
        ` : ''}

        <div style="display:flex;gap:var(--space-md);flex-wrap:wrap;padding-top:var(--space-md);border-top:1px solid var(--color-border-light);">
          <a href="${waLink}" target="_blank" rel="noopener" class="btn btn--primary" style="flex:1;min-width:200px;">
            💬 ${i18n_t('inventory.view_details')}
          </a>
          <a href="mailto:germany101werlte@gmail.com?subject=${encodeURIComponent(`Inquiry: ${vehicle.year} ${vehicle.make} ${vehicle.model}`)}"
             class="btn btn--outline" style="flex:1;min-width:200px;">
            ✉️ Email Us
          </a>
        </div>
      </div>
    `;

    // Gallery navigation
    const modalImgs  = modal.querySelectorAll('.modal__gallery-img');
    const modalThumbs = modal.querySelectorAll('.modal__thumb');
    const prevBtn = modal.querySelector('.carousel-btn--prev');
    const nextBtn = modal.querySelector('.carousel-btn--next');
    let current = 0;

    function showImg(idx) {
      modalImgs.forEach((img, i) => img.classList.toggle('active', i === idx));
      modalThumbs.forEach((th, i) => th.classList.toggle('active', i === idx));
      current = idx;
    }

    if (prevBtn) prevBtn.addEventListener('click', () => showImg((current - 1 + modalImgs.length) % modalImgs.length));
    if (nextBtn) nextBtn.addEventListener('click', () => showImg((current + 1) % modalImgs.length));
    modalThumbs.forEach(th => th.addEventListener('click', () => showImg(parseInt(th.getAttribute('data-thumb-idx'), 10))));

    // Re-init modal close
    modal.querySelector('[data-modal-close]').addEventListener('click', () => {
      if (window.utils) window.utils.closeModal(modalOverlay);
    });

    if (window.utils) window.utils.openModal(modalOverlay);
    showImg(0);
  }

  // ── Filter toggle (mobile) ────────────────────────────────────────────────────
  function initFilterToggle() {
    if (!filterToggle || !filterPanel) return;
    filterToggle.addEventListener('click', () => {
      const isOpen = filterPanel.classList.toggle('open');
      filterToggle.textContent = isOpen ? '✕ Close Filters' : '⚡ Filters';
    });
  }

  // ── Reset filters ─────────────────────────────────────────────────────────────
  function resetFilters() {
    [fMakeContainer, fTypeContainer, fFuelContainer, fTransContainer].forEach(container => {
      if (container) {
        container.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.checked = false);
      }
    });
    if (fPriceMin) fPriceMin.value = fPriceMin.min || 0;
    if (fPriceMax) fPriceMax.value = fPriceMax.max || 30000;
    if (fYearMin) fYearMin.value = fYearMin.min || 2010;
    if (fYearMax) fYearMax.value = fYearMax.max || 2026;
    if (fMileageMax) fMileageMax.value = fMileageMax.max || 200000;
    applyFiltersAndSort();
  }

  // ── Bind events ───────────────────────────────────────────────────────────────
  function bindEvents() {
    if (sortEl) sortEl.addEventListener('change', applyFiltersAndSort);
    [fPriceMin, fPriceMax, fYearMin, fYearMax, fMileageMax].forEach(el => {
      if (el) el.addEventListener('input', applyFiltersAndSort);
    });
    if (resetBtn) resetBtn.addEventListener('click', resetFilters);
    if (modalOverlay) {
      modalOverlay.addEventListener('click', e => {
        if (e.target === modalOverlay && window.utils) window.utils.closeModal(modalOverlay);
      });
    }
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && modalOverlay && modalOverlay.classList.contains('open')) {
        if (window.utils) window.utils.closeModal(modalOverlay);
      }
    });
  }

  // ── Update on language change ─────────────────────────────────────────────────
  document.addEventListener('langChanged', (e) => {
    currentLang = e.detail.lang;
    populateFilterOptions();
    renderList();
  });

  // ── Init ──────────────────────────────────────────────────────────────────────
  document.addEventListener('DOMContentLoaded', () => {
    bindEvents();
    initFilterToggle();
    loadInventory();
  });

  // Expose for homepage use
  window.inventory = { loadInventory: () => allVehicles, openVehicleModal };
})();
