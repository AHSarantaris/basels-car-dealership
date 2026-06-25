/**
 * languages.js — Internationalization System
 * Detects language from domain, loads JSON, applies to DOM via [data-i18n]
 */

(function () {
  'use strict';

  const SUPPORTED_LANGS = ['en', 'de', 'ko'];
  const DEFAULT_LANG = 'en';
  const STORAGE_KEY = 'dnrw_lang';

  let currentLang = DEFAULT_LANG;
  let translations = {};

  // ── Language Detection ──────────────────────────────────────────────────────
  function detectLanguage() {
    // 1. Check localStorage override
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored && SUPPORTED_LANGS.includes(stored)) return stored;

    // 2. Detect from domain
    const host = window.location.hostname;
    if (host.includes('.de'))    return 'de';
    if (host.includes('.co.kr')) return 'ko';

    // 3. Try browser language
    const browserLang = (navigator.language || '').slice(0, 2).toLowerCase();
    if (SUPPORTED_LANGS.includes(browserLang)) return browserLang;

    return DEFAULT_LANG;
  }

  // ── Load Translation File ───────────────────────────────────────────────────
  async function loadLanguage(lang) {
    if (!SUPPORTED_LANGS.includes(lang)) lang = DEFAULT_LANG;

    try {
      const basePath = getBasePath();
      const response = await fetch(`${basePath}languages/${lang}.json`);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      translations = await response.json();
      currentLang = lang;
      localStorage.setItem(STORAGE_KEY, lang);
      applyTranslations();
      updateSwitcherUI();
      document.documentElement.lang = lang;
      document.dispatchEvent(new CustomEvent('langChanged', { detail: { lang } }));
    } catch (err) {
      console.warn(`[i18n] Failed to load "${lang}", falling back to "${DEFAULT_LANG}"`, err);
      if (lang !== DEFAULT_LANG) loadLanguage(DEFAULT_LANG);
    }
  }

  // ── Apply Translations to DOM ───────────────────────────────────────────────
  function applyTranslations() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const value = getNestedValue(translations, key);
      if (value != null) el.textContent = value;
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      const value = getNestedValue(translations, key);
      if (value != null) el.setAttribute('placeholder', value);
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
      const key = el.getAttribute('data-i18n-aria');
      const value = getNestedValue(translations, key);
      if (value != null) el.setAttribute('aria-label', value);
    });

    document.querySelectorAll('[data-i18n-title]').forEach(el => {
      const key = el.getAttribute('data-i18n-title');
      const value = getNestedValue(translations, key);
      if (value != null) el.setAttribute('title', value);
    });
  }

  // ── Get nested key like "nav.home" from object ──────────────────────────────
  function getNestedValue(obj, keyPath) {
    return keyPath.split('.').reduce((acc, key) => {
      return (acc && acc[key] !== undefined) ? acc[key] : null;
    }, obj);
  }

  // ── Public API: Translate a key directly ────────────────────────────────────
  function t(key, fallback = '') {
    return getNestedValue(translations, key) || fallback;
  }

  // ── Update language switcher active state ───────────────────────────────────
  function updateSwitcherUI() {
    document.querySelectorAll('.lang-switcher__btn').forEach(btn => {
      const lang = btn.getAttribute('data-lang');
      btn.classList.toggle('lang-switcher__btn--active', lang === currentLang);
      btn.setAttribute('aria-pressed', lang === currentLang);
    });
  }

  // ── Get base path (supports inventory/ subdirectory) ────────────────────────
  function getBasePath() {
    const path = window.location.pathname;
    // If we're in a subdirectory (like /inventory/), go up one level
    if (path.includes('/inventory/')) return '../';
    if (path.includes('/vehicles/'))  return '../';
    if (path.includes('/about/'))     return '../';
    if (path.includes('/contact/'))   return '../';
    return '';
  }

  // ── Init switcher buttons ───────────────────────────────────────────────────
  function initSwitcher() {
    document.querySelectorAll('.lang-switcher__btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const lang = btn.getAttribute('data-lang');
        if (lang && lang !== currentLang) loadLanguage(lang);
      });
    });
  }

  // ── Init ────────────────────────────────────────────────────────────────────
  async function init() {
    const lang = detectLanguage();
    initSwitcher();
    await loadLanguage(lang);
  }

  // ── Expose globally ─────────────────────────────────────────────────────────
  window.i18n = { t, loadLanguage, getCurrentLang: () => currentLang, getBasePath };

  // Auto-init when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
