/* theme.js — mode clair / sombre.
   - Sans data-theme sur <html>, le mode suit le système
     en direct via prefers-color-scheme (cf. css/tokens.css).
   - Le bouton pose data-theme et lance un voile circulaire
     animé depuis le bouton lors du changement de mode.
   Mouvement réduit : changement instantané, sans voile. */
import { $, reduced } from './util.js';

const root = document.documentElement;
const btn = $('#theme-toggle');
const sys = matchMedia('(prefers-color-scheme: dark)');

/* couleurs de fond de css/tokens.css (--bg), par mode */
const BG = { light: '#F3EFE6', dark: '#0B0F0D' };
const metas = () => [...document.querySelectorAll('meta[name="theme-color"]')];

const current = () => root.dataset.theme || (sys.matches ? 'dark' : 'light');

const sync = () => {
  const mode = current();
  if (btn) {
    btn.dataset.mode = mode;
    btn.setAttribute('aria-label', mode === 'dark' ? 'Passer en mode clair' : 'Passer en mode sombre');
  }
  /* les deux balises theme-color suivent le mode effectif
     (l'attribut data-theme prime sur la media query) */
  if (root.dataset.theme) metas().forEach((m) => { m.content = BG[mode]; });
};

const wipe = (x, y, color, done) => {
  const el = document.createElement('div');
  el.className = 'theme-wipe';
  el.style.background = color;
  el.style.left = x + 'px';
  el.style.top = y + 'px';
  document.body.appendChild(el);
  const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 8;
  const grow = el.animate(
    [{ clipPath: 'circle(0px at 50% 50%)' }, { clipPath: `circle(${r}px at 50% 50%)` }],
    { duration: 520, easing: 'cubic-bezier(.2, .8, .2, 1)', fill: 'forwards' }
  );
  grow.finished.then(() => {
    done();
    return el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 320, easing: 'ease', fill: 'forwards' }).finished;
  }).then(() => el.remove()).catch(() => { done(); el.remove(); });
};

if (btn) {
  sys.addEventListener('change', sync);
  btn.addEventListener('click', () => {
    const target = current() === 'dark' ? 'light' : 'dark';
    const apply = () => { root.dataset.theme = target; sync(); };
    if (reduced()) { apply(); return; }
    const r = btn.getBoundingClientRect();
    wipe(r.left + r.width / 2, r.top + r.height / 2, BG[target], apply);
  });
}
sync();
