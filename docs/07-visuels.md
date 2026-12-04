# 07 — Visuels des projets (captures et repli)

## Le problème soulevé par Gosse

« Les cartes ont un grand vide entre la description et les boutons.
Aquilas montre une capture ou un visuel du projet, et moi je n'ai que du
texte. » et « si je n'ai pas de captures d'écran, tu gères ce cas aussi. »

## Ce qui est en place

Chaque carte `.proj-card` contient un bloc `.shot` **entre les tags et les
boutons** :

```html
<div class="shot" data-n="01" aria-hidden="true">
  <!-- visuel -->
</div>
```

- `.shot` occupe l'espace restant (`flex: 1`, hauteur 76-240 px) : **le vide
  est comblé**, les boutons restent collés en bas.
- Les visuels des cartes 01 à 05 sont des **SVG dessinés à la main**
  (abstraits, dans la palette du site, adaptatifs aux deux modes car ils
  utilisent `currentColor` et les variables CSS). Ils sont décoratifs :
  `aria-hidden="true"`.
- La carte 06 (**Evoluno**) utilise une **vraie capture** :
  `projects/evoluno.jpg` (964×733, 100 Ko) — sans `aria-hidden`, avec un
  `alt` réel, puisque l'image apporte une information.
- Les générations d'images par IA ont échoué dans la session de travail
  (service indisponible) : les SVG sont le repli demandé.

## Remplacer par une vraie capture d'écran

1. Déposer le fichier dans le dépôt, par ex. `projects/toole.png`.
   (Conseil : largeur ~1200 px, format PNG ou WebP, < 500 Ko.)
2. Dans `index.html`, remplacer tout le `<svg>` de la carte par :

```html
<img src="projects/toole.png" alt="Capture de l'application Toolé" loading="lazy"
     onerror="this.closest('.shot').classList.add('is-empty'); this.remove()">
```

3. Renseigner un `alt` réel (c'est une vraie capture, elle doit être
   décrite) ; pour un visuel purement décoratif, `alt=""` et
   `aria-hidden="true"` sur `.shot`.
4. Le slot est large et bas : `.shot img` utilise `object-fit: cover` avec
   `object-position: center top` pour garder l'en-tête de la capture visible.
   Un recadrage différent se règle ici, pas dans le HTML.

## Cas « aucune image »

Si le fichier manque (mauvais chemin, fichier supprimé), `onerror` ajoute
`.is-empty` au bloc : un motif rayé discret + le numéro du projet en serif
vert (`::after` avec `data-n`) s'affiche. **Il n'y a jamais de trou ni
d'image cassée.**

Pour un projet sans visuel du tout : supprimer le contenu de `.shot` et
ajouter la classe `is-empty` directement dans le HTML.

## Mouvement réduit

Aucune animation propre aux visuels : rien à faire.

## Autour de la photo de Gosse

- `gosse-amur.png` sert uniquement au médaillon « À propos » (onglet actif).
- Sans fichier (ou si l'image casse) : l'initiale « G » s'affiche
  (`.tab-fallback`), déjà en place.
- Le fichier a été allégé : 2,4 Mo → 435 Ko (redimensionné à 480 px de
  large, largement suffisant pour un médaillon de 78 px). L'original est
  récupérable dans l'historique git.
