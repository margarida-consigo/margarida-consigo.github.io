import { initNavigation } from './navigation.js';
import { initContact } from './contact.js';
import { initBackToTop } from './back-to-top.js';

function initSite() {
  initNavigation();
  initContact();
  initBackToTop();
  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initSite, { once: true });
} else {
  initSite();
}
