import { initNavigation } from './navigation.js';
import { initContact } from './contact.js';

function initSite() {
  initNavigation();
  initContact();
  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initSite, { once: true });
} else {
  initSite();
}
