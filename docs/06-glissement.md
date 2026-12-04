# 06 — Carrousel de projets à glisser

## Ce que veut Gosse

« Si le curseur est sur les projets, je veux pouvoir glisser pour voir les
projets suivants, et quand je passe un projet il faut que ça fasse des
cartes. » Le brief technique détaille le comportement attendu.

## Comportement (implémenté dans `js/deck.js` + `css/deck.css`)

### Pendant le geste

- **Pointer Events + `setPointerCapture`** : souris, tactile, stylet.
- La carte de devant suit le doigt en X via la variable CSS `--dx`
  (mise à jour dans `requestAnimationFrame`), avec rotation `--drot`
  (écart / 20, plafonnée à 8°) et opacité `--dop` qui baisse un peu.
- Classe `.is-dragging` : transitions coupées pendant le geste.
- Les cartes du fond **montent proportionnellement** vers leur position
  suivante (interpolation des transformations pos 0-4, `u = |écart| / largeur`).
- Le geste ne devient horizontal qu'après **4 px** et si `|dy| < 1,5 × |dx>` :
  sinon on laisse le doigt faire défiler la page (défilement vertical
  préservé, `touch-action: pan-y`).

### Au relâchement

- **Validation** si `|écart| > 25 %` de la largeur **ou** vitesse
  `> 0,5 px/ms` → fonction `move(dir)` :
  - la carte sort **dans le sens du geste** (`translateX ±120 %`, rotation,
    fondu, 0,5 s `--ease`) puis rejoint le fond de la pile ;
  - pour « précédent » : l'ancienne carte **revient depuis le bord droit**
    en entrant au centre ;
  - la pile avance (transition 0,7 s transform / 0,5 s opacité) ;
  - nettoyage des styles en ligne après la transition (`no-anim`, reflow).
- Sinon : retour en place (mêmes transitions).
- **Droite = projet suivant, gauche = précédent** (demande explicite de
  Gosse : le sens du doigt commande, la carte poursuit vers le bord qu'on
  a tiré).

### Partage avec les boutons et le clavier

Boutons précédent/suivant et flèches ←/→ appellent **la même fonction
`move(dir)`** : une seule animation de sortie sur le site.

### Indicateur « Glisser »

- Pastille ronde, police mono, fond vert, texte encre, centrée sur la
  première carte (`.drag-hint`).
- Disparaît au **premier geste** ou après **4 secondes**.

### Liens et boutons des cartes

- Aucun glissement ne démarre sur `a` / `button` (le clic naturel fonctionne).
- Si le geste dépasse 5 px, le clic suivant est annulé (capture en phase de
  capture sur `.deck`).
- La sélection de texte est désactivée dans la pile (`.deck { user-select: none }`).

### Accessibilité (inchangée)

- `data-pos`, `inert`, `aria-hidden` recalculés à chaque rendu ;
- seule la carte de devant est focalisable ;
- compteur `aria-live="polite"` ;
- la pile prend le focus et répond aux flèches.

### Mouvement réduit

- pas de rotation, pas de sortie latérale : **fondu de 0,2 s** (WAAPI, non
  affecté par le `transition-duration: .01ms` global) ;
- le glissement suit quand même le doigt (manipulation directe), sans
  rotation ni translation de sortie.

## Critères d'acceptation

- [ ] Relâcher à 10 % de la largeur → la carte revient.
- [ ] Glisser vers la **droite** à 40 % → projet suivant ; vers la **gauche**
      → projet précédent.
- [ ] La carte de devant poursuit toujours dans le sens du doigt au
      relâchement (aucun contre-sens visuel).
- [ ] Gestes fluides sur téléphone d'entrée de gamme.
- [ ] Défilement vertical possible en touchant la pile.
- [ ] Les deux boutons de chaque carte restent utilisables souris, doigt,
      clavier.
- [ ] Console sans erreur pendant les gestes rapides.
