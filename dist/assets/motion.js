if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const reveal = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('rise-in');
      observer.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px 36px 0px' });

  for (const section of document.querySelectorAll('.band-grid')) {
    reveal.observe(section);
  }
}
