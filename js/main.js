document.documentElement.classList.add('js');

// Mobile nav toggle
const toggle = document.querySelector('.nav-toggle');
const links = document.querySelector('.nav-links');

toggle.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});

// Close the menu after choosing a link
links.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    links.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  });
});

// Solid header once the page scrolls past the top
const header = document.querySelector('.site-header');
const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 40);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// Fade sections in as they scroll into view
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
  revealEls.forEach((el) => observer.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('visible'));
}

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Underline the nav tab for the page or section you're on
const pageLink = links.querySelector('[aria-current="page"]');
const here = location.pathname.split('/').pop() || 'index.html';
const spy = [...links.querySelectorAll('a')].map((a) => {
  const [path, id] = a.getAttribute('href').split('#');
  if (!id || (path && path !== here)) return null;
  const el = document.getElementById(id);
  return el ? { a, el } : null;
}).filter(Boolean);
const setActive = () => {
  let cur = null;
  spy.forEach((s) => { if (s.el.getBoundingClientRect().top <= window.innerHeight * 0.4) cur = s; });
  if (spy.length && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
    cur = spy.reduce((a, b) => (b.el.offsetTop > a.el.offsetTop ? b : a));
  }
  links.querySelectorAll('a').forEach((a) => a.removeAttribute('aria-current'));
  if (cur) cur.a.setAttribute('aria-current', 'location');
  else if (pageLink) pageLink.setAttribute('aria-current', 'page');
};
setActive();
window.addEventListener('scroll', setActive, { passive: true });
