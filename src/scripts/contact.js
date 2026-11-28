/** Preparação local de mensagens: não envia, guarda nem transmite dados. */
export function initContact() {
  const en = document.documentElement.lang.startsWith('en');
  const type = document.getElementById('tipo-contacto');
  const intents = document.querySelectorAll('[data-contact-type]');
  const choices = document.querySelectorAll('.contact-intents [data-contact-type]');
  const markIntent = (value) => {
    choices.forEach((item) => item.classList.toggle('is-selected', item.dataset.contactType === value));
  };

  intents.forEach((link) => link.addEventListener('click', () => {
    if (!type) return;
    type.value = link.dataset.contactType;
    markIntent(type.value);
  }));
  if (type) type.addEventListener('change', () => markIntent(type.value));

  const form = document.getElementById('contact-form');
  const result = document.getElementById('message-result');
  const preview = document.getElementById('message-preview');
  const copyBtn = document.getElementById('copy-message');
  const copyFeedback = document.getElementById('copy-feedback');
  if (!form || !result || !preview || !copyBtn || !type || !copyFeedback) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const reason = type.value;
    const input = document.getElementById('mensagem').value.trim();
    preview.textContent = en
      ? `Hello, Isabel Carvalho.\n\nI would like to get in touch about: ${reason}.` + (input ? `\n\n${input}` : '') + '\n\nKind regards,'
      : `Olá, Isabel Carvalho.\n\nGostaria de entrar em contacto sobre: ${reason}.` + (input ? `\n\n${input}` : '') + '\n\nCom os melhores cumprimentos,';
    result.hidden = false;
    copyFeedback.textContent = '';
    result.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'nearest'
    });
  });

  copyBtn.addEventListener('click', async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(preview.textContent);
      } else {
        const input = document.createElement('textarea');
        input.value = preview.textContent;
        input.style.position = 'fixed';
        input.style.opacity = '0';
        document.body.appendChild(input);
        input.select();
        const ok = document.execCommand('copy');
        input.remove();
        if (!ok) throw new Error('Cópia não permitida');
      }
      copyFeedback.textContent = en ? 'Message copied. No data has been sent.' : 'Mensagem copiada. Nenhum dado foi enviado.';
    } catch {
      copyFeedback.textContent = en ? 'Automatic copying is unavailable. Select and copy the message above.' : 'A cópia automática não está disponível. Selecione e copie o texto acima.';
    }
  });
}
