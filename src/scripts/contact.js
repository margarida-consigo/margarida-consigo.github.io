/** Contact is direct mailto. This enhancement only copies the public email address locally. */
export function initContact() {
  const button = document.querySelector('[data-copy-email]');
  const feedback = document.getElementById('copy-email-feedback');
  if (!button || !feedback) return;

  const en = document.documentElement.lang.startsWith('en');
  button.addEventListener('click', async () => {
    const email = button.getAttribute('data-copy-email');
    if (!email) return;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
      } else {
        const temporary = document.createElement('textarea');
        temporary.value = email;
        temporary.setAttribute('readonly', '');
        temporary.style.position = 'fixed';
        temporary.style.left = '-9999px';
        document.body.appendChild(temporary);
        temporary.select();
        const copied = document.execCommand('copy');
        temporary.remove();
        if (!copied) throw new Error('Clipboard unavailable');
      }
      feedback.textContent = en ? 'Email address copied.' : 'Endereço de e-mail copiado.';
    } catch {
      feedback.textContent = en
        ? 'Unable to copy automatically. Select and copy the address above.'
        : 'Não foi possível copiar automaticamente. Selecione e copie o endereço acima.';
    }
  });
}
