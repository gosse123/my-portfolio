# 04 — Graphe de contributions GitHub + serpent

## Fonctionnement

- Compte : constante `GITHUB_USER` dans `js/config.js` (`gosse123`).
- Données : `https://github-contributions-api.jogruber.de/v4/gosse123?y=last`
  (API publique tierce, **non officielle**), abandon après 8 s.
- `js/graph.js` :
  - `draw()` ajoute des cases vides en tête pour démarrer sur un dimanche,
    remplit une grille 7 × ~53, pose `data-l` (0-4) et une info-bulle
    `title` (nombre + date), dessine les mois (≥ 3 semaines d'écart) ;
  - trois statistiques : total, jours actifs (compteurs animés 1 s, ralentissement
    cubique), record du jour ;
  - `startSnake()` lance le serpent (ci-dessous) ;
  - `fallback()` : message **vouvoyé**, lien vers le profil, image
    `ghchart.rshah.org/17c07a/gosse123` sur fond crème ; statistiques à « — ».
- Petit écran : largeur minimale 640 px, défilement horizontal dans le panneau.

## Le serpent

Demande de Gosse : « un serpent comme dans les jeux qui mange les
contributions, mais les contributions réapparaissent et l'animation continue ».

Implémentation (`startSnake` dans `js/graph.js`) :

- chemin en **serpentine** (colonnes alternées haut/bas) calculé sur les
  cases réelles du graphe ;
- 5 segments positionnés en `transform: translate()` ;
- ~9 cases/seconde via `requestAnimationFrame` avec accumulateur ;
- la tête ajoute `.is-eaten` (fondu d'opacité, `css/activity.css`) ; la case
  **réapparaît** quand la queue l'a quitté (+2 temps de marge) ;
- **va-et-vient** : en fin de graphe le serpent fait demi-tour (aucun
  clignement, aucune boucle infinie à repositionner) ;
- positions remesurées au redimensionnement (debounce 200 ms) ;
- **en pause** hors écran (IntersectionObserver) et onglet caché :
  important pour les téléphones d'entrée de gamme ;
- **absent si `prefers-reduced-motion`** : règle imposée à toute nouvelle
  animation ;
- `pointer-events: none` : les info-bulles des cases restent utilisables.

## Limites et évolutions à proposer (pas à faire sans accord)

- Service tiers non officiel : peut changer ou s'arrêter.
- Le graphe a été développé sur données simulées ; **à vérifier en ligne
  après déploiement** (les données réelles arrivent du compte `gosse123`).
- Si l'API devient instable : alternative durable = GitHub Action quotidienne
  qui écrit un JSON via l'API GraphQL de GitHub. **À proposer à Gosse,
  jamais à implémenter d'office.**

## Ne pas toucher

- Les 5 niveaux du graphe (`--gh-1` … `--gh-4`, valeurs d'origine) : le
  bloc est déjà sombre dans les deux modes.
- Les cases de niveau 0 (`--dark-cell`, α .09) doivent rester visibles sur
  le fond du panneau : vérifier visuellement si le panneau change.
