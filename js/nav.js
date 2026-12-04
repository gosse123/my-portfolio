/* nav.js — point vert sur le lien du bloc visible. */
import { $$ } from './util.js';

const links = $$('.pill-nav a');
if ('IntersectionObserver' in window) {
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      /* le pied de page prolonge le bloc contact : le point reste dessus */
      const id = e.target.id === 'site-footer' ? 'contact' : e.target.id;
      links.forEach((l) => l.classList.toggle('is-active', l.getAttribute('href') === '#' + id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  links.forEach((l) => { const s = document.querySelector(l.getAttribute('href')); if (s) spy.observe(s); });
  const foot = document.querySelector('.footer');
  if (foot) { foot.id = 'site-footer'; spy.observe(foot); }
}
