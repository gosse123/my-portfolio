/* deck.js — pile de projets : boutons, clavier et glissement.
   Le glissement suit le doigt en direct (variables --dx/--drot/
   --dop du .deck), la sortie est gérée par une seule fonction
   move() partagée avec les boutons et les flèches.
   Voir docs/06-glissement.md. */
import { $, $$, reduced } from './util.js';

const deck = $('#deck');
if (deck) {
  const cards = $$('.proj-card', deck);
  const n = cards.length;
  const count = $('#deck-count');
  const hint = $('#drag-hint');
  let cur = 0;
  let busy = false; /* animation de sortie en cours */

  /* ---------- état du rendu (data-pos, inert, aria) ---------- */
  const render = () => {
    cards.forEach((c, i) => {
      const pos = (i - cur + n) % n;
      c.dataset.pos = pos;
      c.inert = pos !== 0;
      c.setAttribute('aria-hidden', pos !== 0 ? 'true' : 'false');
    });
    count.textContent = `${String(cur + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}`;
  };

  /* ---------- indicateur « Glisser » ---------- */
  let hintDead = false;
  const killHint = () => {
    if (hintDead || !hint) return;
    hintDead = true;
    hint.classList.add('is-gone');
  };
  setTimeout(killHint, 4000);

  /* ---------- formes des positions de la pile ---------- */
  const KEY = [
    { ty: 0, sc: 1, rot: 0, op: 1 },        /* 0 : devant */
    { ty: -20, sc: .955, rot: 1.4, op: 1 },  /* 1 : vert */
    { ty: -40, sc: .91, rot: -1.4, op: 1 },  /* 2 : encre */
    { ty: -46, sc: .86, rot: 0, op: 0 },     /* 3, 4… : fondu */
    { ty: -46, sc: .86, rot: 0, op: 0 },
  ];
  const K = (i) => KEY[Math.max(0, Math.min(i, KEY.length - 1))];
  const lerp = (a, b, t) => a + (b - a) * t;

  const resetVars = () => {
    deck.style.setProperty('--dx', '0px');
    deck.style.setProperty('--drot', '0deg');
    deck.style.setProperty('--dop', '1');
  };

  /* ---------- animation partagée ---------- */
  let moveId = 0;
  const move = (dir) => {
    if (busy || !n) return;
    busy = true;
    killHint();
    const myId = ++moveId;
    cards.forEach((c) => c.classList.remove('is-exiting'));

    const front = cards[cur];
    const entering = cards[(cur + dir + n) % n];

    const cleanup = () => {
      if (myId !== moveId) return; /* un nouveau geste a pris le relais */
      /* la carte sortante rejoint la pile, invisible :
         on la replace sans transition, puis on réaffiche
         éventuellement le panneau vert (pos 1) en fondu */
      front.style.transition = 'none';
      front.style.transform = '';
      void front.offsetWidth;
      front.style.transition = 'opacity .3s var(--ease)';
      front.style.opacity = '';
      setTimeout(() => { if (myId === moveId && !busy) front.style.transition = ''; }, 380);
      front.classList.remove('is-exiting');

      if (dir === -1) { entering.style.zIndex = ''; entering.style.transition = ''; }
      busy = false;
    };

    if (reduced()) {
      /* mouvement réduit : simple fondu de 0,2 s */
      deck.classList.remove('is-dragging');
      resetVars();
      const from = getComputedStyle(front).opacity;
      const anim = front.animate([{ opacity: from }, { opacity: 0 }],
        { duration: 200, easing: 'linear', fill: 'forwards' });
      const done = () => {
        if (myId !== moveId) return;
        anim.cancel();
        cur = (cur + dir + n) % n;
        render();
        busy = false;
      };
      anim.finished.then(done).catch(done);
      return;
    }

    /* 1. transitions rétablies, carte de devant lancée sur le côté */
    deck.classList.remove('is-dragging');
    front.classList.add('is-exiting');
    front.style.transition = 'transform .5s var(--ease), opacity .5s var(--ease)';
    front.style.transform = `translateX(${dir * 120}%) rotate(${dir * 8}deg)`;
    front.style.opacity = '0';
    resetVars();

    /* 2. le précédent revient depuis le bord droit */
    if (dir === -1) {
      entering.style.transition = 'none';
      entering.style.transform = 'translateX(110%) rotate(6deg)';
      entering.style.opacity = '0';
      entering.style.zIndex = '6';
      void entering.offsetWidth;
    }

    /* 3. styles en ligne des autres cartes vidés, la pile avance */
    cards.forEach((c) => {
      if (c === front || (dir === -1 && c === entering)) return;
      c.style.transform = '';
      c.style.opacity = '';
      c.style.transition = '';
    });
    cur = (cur + dir + n) % n;
    render();

    /* 4. l'entrée du précédent s'anime jusqu'au centre */
    if (dir === -1) {
      entering.style.transition = 'transform .5s var(--ease), opacity .5s var(--ease)';
      entering.style.transform = '';
      entering.style.opacity = '';
    }

    setTimeout(cleanup, 560);
  };

  $('#deck-prev').addEventListener('click', () => move(-1));
  $('#deck-next').addEventListener('click', () => move(1));
  deck.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); move(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); move(-1); }
  });

  /* ---------- glissement (Pointer Events + capture) ---------- */
  let dragging = false, armed = false, pid = null;
  let sx = 0, sy = 0, dx = 0, vel = 0, lastX = 0, lastT = 0;
  let raf = 0, pending = null, suppressClick = false;

  /* habillage partagé : variables --dx/--drot/--dop + cartes du fond */
  const paint = (d) => {
    const w = deck.clientWidth || 1;
    deck.style.setProperty('--dx', d + 'px');
    deck.style.setProperty('--drot', (reduced() ? 0 : Math.max(-8, Math.min(8, d / 20))) + 'deg');
    deck.style.setProperty('--dop', String(1 - Math.min(Math.abs(d) / w, 1) * 0.25));

    /* les cartes du fond montent proportionnellement à l'écart */
    const p = d / w;
    const u = Math.min(Math.abs(p), 1);
    cards.forEach((c) => {
      const k = Number(c.dataset.pos);
      if (!k) return;
      const from = K(k);
      const to = p > 0 ? K(k - 1) : K(k + 1);
      c.style.transform =
        `translateY(${lerp(from.ty, to.ty, u)}px) scale(${lerp(from.sc, to.sc, u)}) rotate(${lerp(from.rot, to.rot, u)}deg)`;
      c.style.opacity = String(lerp(from.op, to.op, u));
    });
  };
  const applyDrag = () => {
    raf = 0;
    if (pending === null) return;
    paint(pending);
  };
  const schedule = (d) => { pending = d; if (!raf) raf = requestAnimationFrame(applyDrag); };

  const stopRaf = () => {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    pending = null;
  };

  const springBack = () => {
    deck.classList.remove('is-dragging');
    resetVars();
    cards.forEach((c) => {
      if (c.dataset.pos === '0') return;
      c.style.transform = '';
      c.style.opacity = '';
    });
  };

  deck.addEventListener('pointerdown', (e) => {
    if (busy || dragging) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (e.target.closest('a, button')) return; /* liens et boutons restent cliquables */
    killHint();
    suppressClick = false;
    dragging = true;
    armed = false;
    sx = e.clientX; sy = e.clientY;
    dx = 0; vel = 0;
    lastX = e.clientX; lastT = e.timeStamp;
    try { deck.setPointerCapture(e.pointerId); } catch { /* pas bloquant */ }
    pid = e.pointerId;
  });

  deck.addEventListener('pointermove', (e) => {
    if (!dragging || e.pointerId !== pid) return;
    dx = e.clientX - sx;
    if (!armed) {
      /* le geste devient horizontal seulement après 4 px,
         sinon on laisse le doigt faire défiler la page */
      if (Math.abs(dx) < 4 || Math.abs(e.clientY - sy) > Math.abs(dx) * 1.5) return;
      armed = true;
      deck.classList.add('is-dragging');
    }
    const dt = e.timeStamp - lastT;
    if (dt > 0) vel = (e.clientX - lastX) / dt;
    lastX = e.clientX; lastT = e.timeStamp;
    schedule(dx);
  });

  const release = (cancelled) => {
    if (!dragging) return;
    dragging = false;
    stopRaf();
    const wasArmed = armed;
    armed = false;
    if (!wasArmed) return;

    if (cancelled) { springBack(); return; }

    suppressClick = Math.abs(dx) > 5;
    const w = deck.clientWidth || 1;
    const pass = Math.abs(dx) > w * 0.25 || Math.abs(vel) > 0.5;
    if (pass) move(dx > 0 ? 1 : -1); /* droite : suivant, gauche : précédent */
    else springBack();               /* retour en place */
  };

  deck.addEventListener('pointerup', (e) => { if (e.pointerId === pid) release(false); });
  deck.addEventListener('pointercancel', (e) => { if (e.pointerId === pid) release(true); });

  /* un glissement ne doit pas déclencher le clic d'un lien */
  deck.addEventListener('click', (e) => {
    if (!suppressClick) return;
    suppressClick = false;
    e.preventDefault();
    e.stopPropagation();
  }, true);

  /* ---------- molette / trackpad à deux doigts ---------- */
  /* Au survol de la pile, un défilement horizontal change de projet
     comme un glissement du doigt : la carte suit l'écart (mêmes
     variables --dx etc.), puis bascule au-delà de 50 px. Un seul
     geste = un projet : les événements suivants (doigts + élan)
     sont ignorés jusqu'au repos de 180 ms. Le geste vertical reste
     libre pour faire défiler la page. deltaX > 0 = doigts vers la
     droite = projet suivant (sens classique ; à inverser si le
     défilement naturel est activé). Voir docs/06-glissement.md. */
  let wAcc = 0, wTimer = 0, wLocked = false, wPainted = false;
  const wheelIdle = () => {
    const painted = wPainted;
    wAcc = 0; wPainted = false; wLocked = false;
    stopRaf();
    if (painted && !busy && !dragging) springBack();
  };
  deck.addEventListener('wheel', (e) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; /* vertical : page */
    e.preventDefault(); /* sinon le tactile peut faire retour/arrière */
    clearTimeout(wTimer);
    wTimer = setTimeout(wheelIdle, 180); /* repos du geste : doigts + élan */
    if (busy || dragging) return;
    if (wLocked) return; /* un geste = un projet */
    killHint();
    const scale = e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? innerWidth : 1;
    wAcc += e.deltaX * scale;
    wPainted = true;
    schedule(Math.max(-130, Math.min(130, wAcc)));
    if (Math.abs(wAcc) >= 50) {
      const dir = wAcc > 0 ? 1 : -1;
      wAcc = 0; wPainted = false; wLocked = true;
      stopRaf(); /* pas de peinture résiduelle pendant la sortie */
      move(dir);
    }
  }, { passive: false });

  render();
}
