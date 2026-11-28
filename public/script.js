/* Progressive enhancements. No network, storage, tracking or submissions. */
'use strict';
(() => {
  const toggle = document.getElementById('nav-toggle');
  const menu = document.getElementById('menu-principal');
  const mobile = matchMedia('(max-width: 920px)');
  const setOpen = open => {
    if (!toggle || !menu) return;
    menu.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  };
  if (toggle && menu) {
    toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
    menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });
    document.addEventListener('click', e => {
      if (!menu.contains(e.target) && !toggle.contains(e.target)) setOpen(false);
    });
    mobile.addEventListener('change', () => setOpen(false));
  }
  // Discreet current-section indicator for desktop, without modifying the URL.
  const items = Array.from(document.querySelectorAll('.primary-nav a[href^="#"]:not(.nav-cta)'));
  if ('IntersectionObserver' in window) {
    const tracked = items.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      const visible = entries.filter(entry => entry.isIntersecting).sort((a,b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      items.forEach(link => {
        if (link.getAttribute('href') === '#' + visible.target.id) link.setAttribute('aria-current','location');
        else link.removeAttribute('aria-current');
      });
    },{rootMargin:'-15% 0px -54% 0px',threshold:[0,.1,.3,.6]});
    tracked.forEach(section => observer.observe(section));
  }
  const type = document.getElementById('tipo-contacto');
  const intents = document.querySelectorAll('[data-contact-type]');
  const markIntent = value => {
    document.querySelectorAll('.contact-intents [data-contact-type]').forEach(el => el.classList.toggle('is-selected',el.dataset.contactType === value));
  };
  intents.forEach(link => link.addEventListener('click', () => {
    if (type) { type.value = link.dataset.contactType; markIntent(type.value); }
  }));
  if (type) type.addEventListener('change', () => markIntent(type.value));
  const form = document.getElementById('contact-form');
  const result = document.getElementById('message-result');
  const preview = document.getElementById('message-preview');
  const copyBtn = document.getElementById('copy-message');
  const copyFeedback = document.getElementById('copy-feedback');
  if (form && result && preview && copyBtn && type) {
    form.addEventListener('submit', event => {
      event.preventDefault();
      const reason = type.value;
      const input = document.getElementById('mensagem').value.trim();
      preview.textContent = `Olá, Isabel Carvalho.\n\nGostaria de entrar em contacto sobre: ${reason}.` + (input ? `\n\n${input}` : '') + '\n\nCom os melhores cumprimentos,';
      result.hidden = false;
      copyFeedback.textContent = '';
      result.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block:'nearest' });
    });
    copyBtn.addEventListener('click', async () => {
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(preview.textContent);
        } else {
          const input = document.createElement('textarea');
          input.value = preview.textContent;
          input.style.position='fixed'; input.style.opacity='0';
          document.body.appendChild(input); input.select();
          const ok = document.execCommand('copy'); input.remove();
          if (!ok) throw new Error('Cópia não permitida');
        }
        copyFeedback.textContent='Mensagem copiada. Nenhum dado foi enviado.';
      } catch {
        copyFeedback.textContent='A cópia automática não está disponível. Selecione e copie o texto acima.';
      }
    });
  }
  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
