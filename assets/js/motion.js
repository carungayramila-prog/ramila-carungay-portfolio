// Animate visible content once. Content stays readable without animation support.
export function setupMotion(main) {
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (preference.matches || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      target.classList.add('is-revealed');
      observer.unobserve(target);
    }
  }, { threshold: 0.08 });

  const observed = new WeakSet();
  const watch = (root) => {
    for (const element of root.querySelectorAll('.editorial-section, .featured-card, .collection-card, .report-section')) {
      if (observed.has(element)) continue;
      observed.add(element);
      observer.observe(element);
    }
  };
  watch(main);

  // Collection filters and view controls replace cards after initialization.
  const changes = new MutationObserver(() => watch(main));
  changes.observe(main, { childList: true, subtree: true });
  preference.addEventListener('change', ({ matches }) => {
    if (matches) {
      observer.disconnect();
      changes.disconnect();
    }
  });
  window.addEventListener('pagehide', () => {
    observer.disconnect();
    changes.disconnect();
  }, { once: true });
}
