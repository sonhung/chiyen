const toggle = document.getElementById('menuToggle');
const nav = document.getElementById('siteNav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}));
const topButton = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  topButton.classList.toggle('visible', window.scrollY > 500);
}, { passive: true });
topButton.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
