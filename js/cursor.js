/* cursor.js — point de curseur suiveur (décoratif). */
import { $ } from './util.js';

const cursor = $('#cursor');
if (cursor && matchMedia('(hover: hover) and (pointer: fine)').matches) {
  const mq = matchMedia('(prefers-reduced-motion: reduce)');
  let x = 0, y = 0, cx = 0, cy = 0;
  addEventListener('pointermove', (e) => { x = e.clientX; y = e.clientY; cursor.classList.add('on'); }, { passive: true });
  const tick = () => {
    if (mq.matches) {
      cursor.classList.remove('on');
    } else {
      cx += (x - cx) * 0.22; cy += (y - cy) * 0.22;
      cursor.style.transform = `translate(${cx - 7}px, ${cy - 7}px)`;
    }
    requestAnimationFrame(tick);
  };
  tick();
  document.addEventListener('pointerover', (e) => {
    cursor.classList.toggle('hot', !!e.target.closest('a, button, [role="checkbox"], [role="tab"]'));
  });
}
