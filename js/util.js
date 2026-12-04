/* util.js — aides communs à tous les modules. */
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* mouvement réduit : vérifié à chaque usage (le visiteur
   peut changer le réglage en cours de session) */
export const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
