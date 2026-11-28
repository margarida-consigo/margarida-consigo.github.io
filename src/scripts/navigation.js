/** Navegação e realce discreto da secção ativa, sem alterar a URL. */
export function initNavigation() {
  const toggle = document.getElementById('nav-toggle');
  const menu = document.getElementById('menu-principal');
  const mobile = window.matchMedia('(max-width: 920px)');
  const en = document.documentElement.lang.startsWith('en');

  const setOpen = (open) => {
    if (!toggle || !menu) return;
    menu.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', en ? (open ? 'Close menu' : 'Open menu') : (open ? 'Fechar menu' : 'Abrir menu'));
  };

  if (toggle && menu) {
    toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
    menu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setOpen(false));
    });
    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape' || toggle.getAttribute('aria-expanded') !== 'true') return;
      setOpen(false);
      // Avoid leaving keyboard focus inside a menu that has just been hidden.
      toggle.focus();
    });
    document.addEventListener('click', (event) => {
      if (!menu.contains(event.target) && !toggle.contains(event.target)) setOpen(false);
    });
    mobile.addEventListener('change', () => setOpen(false));
  }

  const links = Array.from(document.querySelectorAll('.primary-nav a[href^="#"]:not(.nav-cta)'));
  if (!('IntersectionObserver' in window) || !links.length) return;

  const sections = links
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  const observer = new IntersectionObserver((entries) => {
    const visible = entries.filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;
    links.forEach((link) => {
      if (link.getAttribute('href') === '#' + visible.target.id) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }, { rootMargin: '-15% 0px -54% 0px', threshold: [0, .1, .3, .6] });
  sections.forEach((section) => observer.observe(section));
}
