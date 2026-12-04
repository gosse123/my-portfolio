/* about.js — onglets médaillon + dépliage « Tout lire ». */
import { $$ } from './util.js';

const tabs = $$('[role="tab"]');
const panels = $$('.about-panel');
tabs.forEach((t) => t.addEventListener('click', () => {
  tabs.forEach((x) => { x.setAttribute('aria-selected', String(x === t)); x.tabIndex = x === t ? 0 : -1; });
  panels.forEach((p) => { p.hidden = p.id !== t.getAttribute('aria-controls'); });
}));

$$('.read-more').forEach((b) => b.addEventListener('click', () => {
  const panel = b.closest('.about-panel');
  const open = panel.classList.toggle('open');
  b.setAttribute('aria-expanded', String(open));
  b.querySelector('span').textContent = open ? 'Réduire ' : 'Tout lire ';
}));
