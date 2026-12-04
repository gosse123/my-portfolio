# 05 — Mode clair / sombre avec bascule animée

## Ce que veut Gosse

« Un mode sombre comme le clair, avec une animation quand on passe d'un mode
à l'autre (et inversement). » Le mode **automatique reste actif** tant que le
visiteur n'a pas cliqué : le site suit le système en direct, sans rechargement.

## Mécanisme (fichiers concernés)

| Étape | Où |
|---|---|
| `color-scheme: light dark` + `<meta name="color-scheme">` | `css/tokens.css`, `index.html` |
| Deux balises `theme-color` avec `media="(prefers-color-scheme: …)"` | `index.html` |
| Valeurs sombres dans `@media (prefers-color-scheme: dark)` **et** dans `:root[data-theme="dark"]` | `css/tokens.css` |
| Bouton soleil/lune dans l'en-tête | `index.html` + `css/nav.css` |
| Bascule + animation | `js/theme.js` |

## La bascule (`js/theme.js`)

1. Au clic : cible = mode opposé du mode **effectif**.
2. **Mouvement réduit** → changement instantané, sans animation.
3. Sinon : un disque `.theme-wipe` (fond de la couleur cible) grandit depuis
   le centre du bouton en `clip-path: circle()` — 520 ms, courbe `--ease` —
   recouvre l'écran, **pose `data-theme` à la fin du grandissement**, puis
   s'efface en fondu (320 ms).
4. L'icône du bouton fait un petit pop (`icon-pop`, 450 ms).
5. Les deux balises `theme-color` sont réalignées sur le mode choisi
   (sinon la `media` query du système continuerait de primer).

## Pourquoi deux blocs de valeurs sombres ?

Le CSS ne peut pas inclure une media query dans un sélecteur. Les valeurs
sont donc écrites une fois pour le mode automatique
(`:root:not([data-theme="light"])`) et une fois pour la bascule manuelle
(`:root[data-theme="dark"]`). **Toute nouvelle variable sombre doit être
ajoutée aux deux endroits** — c'est le seul endroit dupliqué du projet.

## Sans JavaScript

Si `js/theme.js` ne charge pas, le mode automatique (`prefers-color-scheme`)
fonctionne quand même : c'est le CSS qui fait tout. Seule la bascule manuelle
et son animation sont perdues.

## Vérification

1. Outils du navigateur → onglet Rendu → émuler `prefers-color-scheme`.
2. Changer clair ↔ sombre **sans recharger** : tout doit basculer en direct.
3. Cliquer le bouton : animation visible, icône cohérente, `data-theme`
   posé sur `<html>`.
4. Parcourir les six blocs dans les deux modes à 390, 768 et 1440 px.
