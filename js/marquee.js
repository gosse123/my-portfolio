/* marquee.js — duplique les puces pour la boucle infinie. */
import { $$ } from './util.js';

$$('.track').forEach((t) => {
  [...t.children].forEach((c) => {
    const k = c.cloneNode(true);
    k.setAttribute('aria-hidden', 'true');
    t.appendChild(k);
  });
});
