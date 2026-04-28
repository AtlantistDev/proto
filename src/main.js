/* ═════════════════════════════════════
   Q-DEVELOPMENTS — Main Entry Point
   ═════════════════════════════════════ */

import './styles/variables.css';
import './styles/global.css';
import './styles/animations.css';
import './styles/sections.css';

import { initTheme } from './js/theme.js';
import { initNavbar } from './js/navbar.js';
import { initScrollAnimations } from './js/scroll-animations.js';
import { initTextPressure } from './js/text-pressure.js';
import { initMarquee } from './js/marquee.js';
import { initI18n } from './js/i18n.js';
import { initCarousels } from './js/carousel.js';
import { initProgressBars } from './js/progress-bars.js';
import { initFAQ } from './js/faq.js';
import { initContactModal } from './js/contact-modal.js';
import { initCursor } from './js/cursor.js';

document.addEventListener('DOMContentLoaded', () => {
  // 1. Setup listeners for dynamic changes
  window.addEventListener('languageChanged', () => {
    initTextPressure();
    initMarquee();
    initProgressBars();
    initFAQ();
  });

  // 2. Initialize Core (I18n must be first to set the correct text)
  initI18n();
  initTheme();
  initNavbar();

  // 3. Initialize Visuals (These operate on the text set by I18n)
  initScrollAnimations();
  initTextPressure();
  initMarquee();
  initCarousels();
  initProgressBars();
  initFAQ();
  initContactModal();
  initCursor();
});
