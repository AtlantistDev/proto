import { translations } from './translations.js';

const LANG_KEY = 'q-dev-lang';

export function initI18n() {
  const toggle = document.getElementById('lang-toggle');
  if (!toggle) return;

  const saved = localStorage.getItem(LANG_KEY);
  const lang = saved || 'en';

  setLanguage(lang, toggle);

  toggle.addEventListener('click', () => {
    const current = localStorage.getItem(LANG_KEY) || 'en';
    const next = current === 'en' ? 'id' : 'en';
    setLanguage(next, toggle);
  });
}

function setLanguage(lang, toggle) {
  localStorage.setItem(LANG_KEY, lang);
  toggle.textContent = lang.toUpperCase();
  
  // Update all elements with data-i18n
  const elements = document.querySelectorAll('[data-i18n]');
  elements.forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang][key]) {
      // Check if it's a button or link with an arrow that we want to preserve?
      // For now, simple replacement
      el.textContent = translations[lang][key];
    }
  });
  
  // Custom handling for links or elements with inner structure if needed
  
  // Dispatch event so other modules can re-init their effects
  window.dispatchEvent(new CustomEvent('languageChanged', { detail: { lang } }));
}
