/** Fixed scroll-to-top control. Hidden until the visitor has begun scrolling. */
export function initBackToTop() {
  const button = document.getElementById('floating-back-to-top');
  if (!button) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const updateVisibility = () => {
    const threshold = Math.max(300, window.innerHeight * 0.4);
    button.hidden = window.scrollY < threshold;
  };

  button.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: reducedMotion.matches ? 'auto' : 'smooth'
    });
  });
  window.addEventListener('scroll', updateVisibility, { passive: true });
  window.addEventListener('resize', updateVisibility, { passive: true });
  window.addEventListener('pageshow', updateVisibility);
  updateVisibility();
}
