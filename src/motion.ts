// Reveal is optional. Content stays visible if observation is unavailable.
export function installPortfolioMotion() {
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  let observer: IntersectionObserver | undefined;
  const targets = [...document.querySelectorAll<HTMLElement>('.portfolio-section h2, .project-card, .bio-layout, .skills-index')];
  function update() {
    observer?.disconnect();
    targets.forEach(target => target.classList.remove('motion-reveal'));
    if (preference.matches || !('IntersectionObserver' in window)) return;
    try {
      observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('motion-reveal');
          observer?.unobserve(entry.target);
        }
      });
      targets.forEach(target => observer?.observe(target));
    } catch {
      observer?.disconnect();
    }
  }
  update();
  preference.addEventListener('change', update);
  return () => {
    observer?.disconnect();
    preference.removeEventListener('change', update);
    targets.forEach(target => target.classList.remove('motion-reveal'));
  };
}
