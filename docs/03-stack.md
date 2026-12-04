# 03 — Bandeau de technologies (icônes locales)

## État

Les icônes ne viennent plus de `cdn.simpleicons.org` : les 13 SVG officiels
sont **téléchargés dans `icons/`**, avec leur **couleur de marque** écrite
dans le fichier (`fill="#61DADB"` pour React, `#3776AB` pour Python…).

Conséquences :

- le bandeau fonctionne **hors ligne** (plus aucune dépendance réseau) ;
- chaque technologie affiche sa vraie couleur ;
- `Axum` et `Tokio` n'ont pas d'icône Simple Icons : ils gardent la puce
  verte `.chip-dot`.

## Comment ça marche

```html
<span class="chip"><img src="icons/react.svg" alt="" loading="lazy">React</span>
```

- `loading="lazy"` conservé.
- Duplication des puces pour la boucle infinie : `js/marquee.js`.
- Défilement : `css/marquee.css` (`translateX(0 → -50 %)`, 46 s, pause au
  survol).

## Mode sombre

Les couleurs de marque restent telles quelles (visibles sur fond sombre).
Seule exception : `rust.svg` est **noir** (`#000000`) → il est inversé en
mode sombre par une règle ciblée dans `css/marquee.css` :

```css
:root[data-theme="dark"] .chip img[src$="rust.svg"] { filter: invert(1); }
```

(Plus la variante `prefers-color-scheme` équivalente.)

## Ajouter une technologie

1. Récupérer le SVG : `curl https://cdn.simpleicons.org/<slug> -o icons/<slug>.svg`
   (sans code couleur → couleur de marque automatique).
2. Ajouter la puce dans `index.html` :
   `<span class="chip"><img src="icons/<slug>.svg" alt="" loading="lazy">Nom</span>`
3. Si la marque est très sombre (proche de `#000000`), prévoir l'inversion
   en mode sombre comme pour Rust.

## Pourquoi ne pas réintégrer le CDN ?

Le service tiers peut tomber ou être coupé hors ligne : les icônes
disparaissaient. Les fichiers locaux règlent le point soulevé par Gosse.
