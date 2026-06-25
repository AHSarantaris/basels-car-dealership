const state = {
  cars: [],
  currentLang: 'en',
  translations: {}
};

async function init() {
  state.currentLang = detectLanguage();
  await loadTranslations();
  applyTranslations();
  await loadInventory();
  renderFeaturedVehicles();
  renderInventory();
  bindInventoryControls();
  bindLanguageSwitcher();
  bindModal();
}

function detectLanguage() {
  if (location.hostname.includes('.de')) return 'de';
  if (location.hostname.includes('.co.kr')) return 'ko';
  return 'en';
}

async function loadTranslations() {
  try {
    const response = await fetch(`assets/i18n/${state.currentLang}.json`);
    state.translations = await response.json();
  } catch (error) {
    state.translations = {};
  }
}

function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const key = element.getAttribute('data-i18n');
    const text = state.translations[key];
    if (text) {
      element.textContent = text;
    }
  });
}

async function loadInventory() {
  const response = await fetch('data/cars.json');
  state.cars = await response.json();
}

function renderFeaturedVehicles() {
  const container = document.getElementById('featured-vehicles');
  if (!container) return;

  const featuredCars = state.cars.filter((car) => car.featured).slice(0, 6);
  container.innerHTML = featuredCars.map((car) => `
    <article class="card vehicle-card">
      <img src="${car.images[0]}" alt="${car.make} ${car.model}" loading="lazy" />
      <div class="vehicle-body">
        <h3>${car.make} ${car.model}</h3>
        <div class="vehicle-meta">
          <span>${car.year}</span>
          <span>${car.mileage.toLocaleString()} km</span>
        </div>
        <div class="price">€${car.price.toLocaleString()}</div>
        <p>${car.description}</p>
        <button class="btn btn-primary" data-open-modal="${car.id}">View details</button>
      </div>
    </article>
  `).join('');
}

function renderInventory() {
  const container = document.getElementById('inventory-results');
  const count = document.getElementById('results-count');
  if (!container) return;

  const filteredCars = getFilteredCars();
  if (count) {
    count.textContent = `${filteredCars.length} vehicle${filteredCars.length === 1 ? '' : 's'} available`;
  }

  if (!filteredCars.length) {
    container.innerHTML = '<div class="card"><p>No vehicles match your current filters.</p></div>';
    return;
  }

  container.innerHTML = filteredCars.map((car) => `
    <article class="card vehicle-card">
      <img src="${car.images[0]}" alt="${car.make} ${car.model}" loading="lazy" />
      <div class="vehicle-body">
        <h3>${car.make} ${car.model}</h3>
        <div class="vehicle-meta">
          <span>${car.year}</span>
          <span>${car.mileage.toLocaleString()} km</span>
          <span>${car.fuel}</span>
          <span>${car.transmission}</span>
        </div>
        <div class="price">€${car.price.toLocaleString()}</div>
        <p>${car.description}</p>
        <button class="btn btn-primary" data-open-modal="${car.id}">View details</button>
      </div>
    </article>
  `).join('');
}

function getFilteredCars() {
  const make = document.getElementById('make-filter')?.value || '';
  const vehicleType = document.getElementById('type-filter')?.value || '';
  const fuel = document.getElementById('fuel-filter')?.value || '';
  const transmission = document.getElementById('transmission-filter')?.value || '';
  const minPrice = Number(document.getElementById('min-price')?.value || 0);
  const maxPrice = Number(document.getElementById('max-price')?.value || Number.POSITIVE_INFINITY);
  const minYear = Number(document.getElementById('min-year')?.value || 0);
  const maxYear = Number(document.getElementById('max-year')?.value || Number.POSITIVE_INFINITY);
  const sortSelect = document.getElementById('sort-select')?.value || 'price-asc';

  const filtered = state.cars.filter((car) => {
    const matchesMake = !make || car.make === make;
    const matchesType = !vehicleType || car.vehicleType === vehicleType;
    const matchesFuel = !fuel || car.fuel === fuel;
    const matchesTransmission = !transmission || car.transmission === transmission;
    const matchesPrice = car.price >= minPrice && car.price <= maxPrice;
    const matchesYear = car.year >= minYear && car.year <= maxYear;
    return matchesMake && matchesType && matchesFuel && matchesTransmission && matchesPrice && matchesYear;
  });

  return filtered.sort((a, b) => {
    switch (sortSelect) {
      case 'price-desc':
        return b.price - a.price;
      case 'year-desc':
        return b.year - a.year;
      case 'year-asc':
        return a.year - b.year;
      case 'date-desc':
        return new Date(b.dateAdded) - new Date(a.dateAdded);
      case 'date-asc':
        return new Date(a.dateAdded) - new Date(b.dateAdded);
      case 'mileage-desc':
        return b.mileage - a.mileage;
      case 'mileage-asc':
      default:
        return a.mileage - b.mileage;
    }
  });
}

function bindInventoryControls() {
  const filters = ['make-filter', 'type-filter', 'fuel-filter', 'transmission-filter', 'min-price', 'max-price', 'min-year', 'max-year', 'sort-select'];
  filters.forEach((id) => {
    const element = document.getElementById(id);
    if (element) {
      element.addEventListener('input', renderInventory);
      element.addEventListener('change', renderInventory);
    }
  });

  if (document.getElementById('inventory-results')) {
    populateFilterOptions();
  }
}

function populateFilterOptions() {
  const makes = [...new Set(state.cars.map((car) => car.make))].sort();
  const types = [...new Set(state.cars.map((car) => car.vehicleType))].sort();
  const fuels = [...new Set(state.cars.map((car) => car.fuel))].sort();
  const transmissions = [...new Set(state.cars.map((car) => car.transmission))].sort();

  const makeFilter = document.getElementById('make-filter');
  const typeFilter = document.getElementById('type-filter');
  const fuelFilter = document.getElementById('fuel-filter');
  const transmissionFilter = document.getElementById('transmission-filter');

  if (makeFilter) {
    makeFilter.innerHTML = '<option value="">All makes</option>' + makes.map((make) => `<option value="${make}">${make}</option>`).join('');
  }
  if (typeFilter) {
    typeFilter.innerHTML = '<option value="">All types</option>' + types.map((type) => `<option value="${type}">${type}</option>`).join('');
  }
  if (fuelFilter) {
    fuelFilter.innerHTML = '<option value="">All fuels</option>' + fuels.map((fuel) => `<option value="${fuel}">${fuel}</option>`).join('');
  }
  if (transmissionFilter) {
    transmissionFilter.innerHTML = '<option value="">All transmissions</option>' + transmissions.map((transmission) => `<option value="${transmission}">${transmission}</option>`).join('');
  }
}

function bindLanguageSwitcher() {
  document.querySelectorAll('[data-lang-switch]').forEach((button) => {
    button.addEventListener('click', () => {
      const lang = button.getAttribute('data-lang-switch');
      state.currentLang = lang;
      localStorage.setItem('preferred-language', lang);
      document.querySelectorAll('[data-lang-switch]').forEach((el) => el.classList.toggle('active', el.getAttribute('data-lang-switch') === lang));
      loadTranslations().then(applyTranslations);
    });
  });
}

function bindModal() {
  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-open-modal]');
    if (trigger) {
      const carId = Number(trigger.getAttribute('data-open-modal'));
      openModal(carId);
    }
  });

  const modal = document.getElementById('vehicle-modal');
  const closeButton = document.getElementById('close-modal');
  if (modal && closeButton) {
    closeButton.addEventListener('click', closeModal);
    modal.addEventListener('click', (event) => {
      if (event.target === modal) closeModal();
    });
  }
}

function openModal(carId) {
  const car = state.cars.find((item) => item.id === carId);
  const modal = document.getElementById('vehicle-modal');
  const content = document.getElementById('modal-content');
  if (!car || !modal || !content) return;

  content.innerHTML = `
    <div class="modal-content-grid">
      <div>
        <img src="${car.images[0]}" alt="${car.make} ${car.model}" />
      </div>
      <div>
        <p class="eyebrow">Vehicle details</p>
        <h2>${car.make} ${car.model}</h2>
        <div class="price">€${car.price.toLocaleString()}</div>
        <p>${car.description}</p>
        <ul>
          <li><strong>Year:</strong> ${car.year}</li>
          <li><strong>Mileage:</strong> ${car.mileage.toLocaleString()} km</li>
          <li><strong>Fuel:</strong> ${car.fuel}</li>
          <li><strong>Transmission:</strong> ${car.transmission}</li>
          <li><strong>Colour:</strong> ${car.color}</li>
          <li><strong>Previous owners:</strong> ${car.owners}</li>
        </ul>
        <a class="btn btn-primary" href="contact.html">Contact dealer</a>
      </div>
    </div>
  `;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
}

function closeModal() {
  const modal = document.getElementById('vehicle-modal');
  if (modal) {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }
}

function initLanguagePreference() {
  const preferred = localStorage.getItem('preferred-language');
  if (preferred) {
    state.currentLang = preferred;
  }
}

window.addEventListener('DOMContentLoaded', () => {
  initLanguagePreference();
  init();
});
