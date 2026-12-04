/* main.js — point d'entrée : importe les modules dans
   l'ordre d'exécution. Chaque module s'initialise lui-même. */
import { $ } from './util.js';

import './reveal.js';
import './cursor.js';
import './nav.js';
import './deck.js';
import './marquee.js';
import './about.js';
import './contact.js';
import './graph.js';
import './theme.js';

/* année du pied de page */
const y = $('#year');
if (y) y.textContent = new Date().getFullYear();
