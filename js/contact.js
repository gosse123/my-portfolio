/* contact.js — cartes cochables -> email pré-rempli
   + récapitulatif du sujet affiché sous les cartes. */
import { $$, $ } from './util.js';
import { EMAIL } from './config.js';

const svcs = $$('.svc');
const send = $('#svc-send');
const summary = $('#svc-summary');

const updateMail = () => {
  const sel = svcs.filter((c) => c.getAttribute('aria-checked') === 'true').map((c) => c.dataset.label);
  const subject = sel.length ? `Projet : ${sel.join(', ')}` : 'Prise de contact via votre portfolio';
  const body = sel.length
    ? `Bonjour Gosse,\n\nJe vous contacte au sujet de : ${sel.join(', ')}.\n\n`
    : 'Bonjour Gosse,\n\n';
  send.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  if (summary) {
    if (sel.length) {
      summary.innerHTML = `Sujet : <b>${sel.join(' · ')}</b>`;
      summary.classList.add('is-on');
    } else {
      summary.classList.remove('is-on');
      summary.textContent = '';
    }
  }
};

svcs.forEach((c) => c.addEventListener('click', () => {
  c.setAttribute('aria-checked', String(c.getAttribute('aria-checked') !== 'true'));
  updateMail();
}));
