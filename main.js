// Kiprend — petits comportements du site : en-tête qui se fige au défilement, apparitions douces.
(() => {
  const nav = document.getElementById('nav');
  const SCROLL_THRESHOLD = 24;
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > SCROLL_THRESHOLD);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('in'));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('in');
      observer.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.12 });
  items.forEach((el) => observer.observe(el));
})();
