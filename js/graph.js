/* graph.js — graphe de contributions GitHub + serpent.
   Données : api publique github-contributions-api.jogruber.de
   (voir docs/04-graphe.md), image de secours si elle répond.
   Le serpent parcourt les cases, les « mange » (elles
   réapparaissent derrière lui) et repart en va-et-vient. */
import { $, $$, reduced } from './util.js';
import { GITHUB_USER } from './config.js';

const levelFromCount = (n) => (n === 0 ? 0 : n < 3 ? 1 : n < 6 ? 2 : n < 10 ? 3 : 4);

const countUp = (el, to) => {
  if (reduced() || to < 2) { el.textContent = to; return; }
  const t0 = performance.now(), dur = 1000;
  const step = (t) => {
    const p = Math.min(1, (t - t0) / dur);
    el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
};

/* ---------- serpent ---------- */
const startSnake = (root) => {
  if (reduced()) return;
  const wrap = root.querySelector('.cells');
  if (!wrap) return;

  const all = [...wrap.children];
  const weeks = Math.ceil(all.length / 7);
  if (weeks < 8) return;

  /* chemin en serpentine : colonnes alternées de haut en bas */
  const path = [];
  for (let w = 0; w < weeks; w++) {
    const col = [];
    for (let r = 0; r < 7; r++) {
      const el = all[w * 7 + r];
      if (el) col.push(el);
    }
    path.push(...(w % 2 === 0 ? col : col.reverse()));
  }
  const L = path.length;
  if (L < 20) return;

  const snake = document.createElement('div');
  snake.className = 'snake';
  snake.setAttribute('aria-hidden', 'true');
  root.appendChild(snake);

  const SIZE = path[0].offsetWidth || 10;
  const LEN = 5;
  const segs = Array.from({ length: LEN }, () => {
    const s = document.createElement('i');
    s.style.width = SIZE + 'px';
    s.style.height = SIZE + 'px';
    snake.appendChild(s);
    return s;
  });

  /* positions mesurées une fois, remesurées au redimensionnement */
  let pts = [];
  const measure = () => { pts = path.map((el) => ({ x: el.offsetLeft, y: el.offsetTop, el })); };
  measure();
  let rt;
  addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(measure, 200); }, { passive: true });

  let step = 0, dir = 1, tick = 0, raf = 0, last = 0, visible = true;
  const pending = new Map(); /* case -> tick de restitution */

  const place = () => {
    for (let i = 0; i < LEN; i++) {
      const idx = step - dir * i;
      const p = pts[idx];
      const s = segs[i];
      if (!p) { s.style.opacity = '0'; continue; }
      s.style.opacity = String(1 - i * 0.15);
      s.style.transform = `translate(${p.x}px, ${p.y}px)`;
    }
  };

  const eat = () => {
    const head = pts[step];
    if (head && !head.el.classList.contains('pad') && !pending.has(head.el)) {
      head.el.classList.add('is-eaten');
      pending.set(head.el, tick + LEN + 2);
    }
    pending.forEach((until, el) => {
      if (until <= tick) { el.classList.remove('is-eaten'); pending.delete(el); }
    });
  };

  const loop = (t) => {
    raf = requestAnimationFrame(loop);
    if (!visible || document.hidden) { last = t; return; }
    if (t - last < 110) return; /* ~9 cases / seconde */
    last = t;
    step += dir;
    if (step >= L - 1) { step = L - 1; dir = -1; }
    else if (step <= 0) { step = 0; dir = 1; }
    tick++;
    place();
    eat();
  };
  place();
  raf = requestAnimationFrame(loop);

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.05 }).observe(root);
  }
};

/* ---------- dessin ---------- */
const draw = (root, raw) => {
  const days = raw.slice().sort((a, b) => (a.date < b.date ? -1 : 1));
  const toDate = (s) => new Date(s + 'T00:00:00Z');
  const lead = toDate(days[0].date).getUTCDay();
  const cells = [...Array(lead).fill(null), ...days];
  const weeks = Math.ceil(cells.length / 7);

  const total = days.reduce((s, d) => s + d.count, 0);
  const active = days.filter((d) => d.count > 0).length;
  const best = Math.max(...days.map((d) => d.count));

  const fmtMonth = new Intl.DateTimeFormat('fr-FR', { month: 'short', timeZone: 'UTC' });
  const fmtDay = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

  let months = '', prev = -1, lastW = -9;
  for (let w = 0; w < weeks; w++) {
    const first = cells.slice(w * 7, w * 7 + 7).find(Boolean);
    if (!first) continue;
    const d = toDate(first.date);
    const m = d.getUTCMonth();
    if (m !== prev && w - lastW >= 3) {
      months += `<span style="grid-column:${w + 1} / span 3">${fmtMonth.format(d).replace('.', '')}</span>`;
      lastW = w;
    }
    prev = m;
  }

  const cellsHtml = cells.map((d) => {
    if (!d) return '<i class="c pad"></i>';
    const lvl = typeof d.level === 'number' ? d.level : levelFromCount(d.count);
    const label = `${d.count} contribution${d.count > 1 ? 's' : ''} · ${fmtDay.format(toDate(d.date))}`;
    return `<i class="c" data-l="${lvl}" title="${label}"></i>`;
  }).join('');

  root.innerHTML =
    `<div class="months" style="--weeks:${weeks}" aria-hidden="true">${months}</div>` +
    `<div class="cells" style="--weeks:${weeks}" role="img" aria-label="${total} contributions GitHub sur les 12 derniers mois">${cellsHtml}</div>`;
  root.setAttribute('aria-busy', 'false');

  countUp($('#stat-total'), total);
  countUp($('#stat-active'), active);
  $('#stat-best').textContent = best;

  startSnake(root);
};

/* ---------- secours (vouvoiement, comme le reste du site) ---------- */
const fallback = (root) => {
  root.setAttribute('aria-busy', 'false');
  root.innerHTML = '';
  const box = document.createElement('div');
  box.className = 'gh-fallback';
  box.innerHTML =
    `<p>Le graphe en direct n'a pas pu être chargé pour le moment. Vous pouvez voir toute mon activité directement sur GitHub.</p>` +
    `<a href="https://github.com/${GITHUB_USER}" target="_blank" rel="noopener">github.com/${GITHUB_USER} ↗</a>`;
  const img = new Image();
  img.alt = `Graphe de contributions GitHub de ${GITHUB_USER}`;
  img.loading = 'lazy';
  img.src = `https://ghchart.rshah.org/17c07a/${GITHUB_USER}`;
  img.onerror = () => img.remove();
  box.appendChild(img);
  root.appendChild(box);
};

const loadContributions = async () => {
  const root = $('#gh-graph');
  if (!root) return;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 8000);
  try {
    const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${GITHUB_USER}?y=last`, { signal: ctrl.signal });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const data = await res.json();
    if (!Array.isArray(data.contributions) || !data.contributions.length) throw new Error('vide');
    draw(root, data.contributions);
  } catch {
    fallback(root);
  } finally {
    clearTimeout(timer);
  }
};
loadContributions();
