# Portfolio — Gosse Nahounou

Site statique : HTML + CSS + JavaScript, sans build ni dépendance à installer.

## Contenu du dossier

- `index.html` : structure et contenu (textes, projets, liens, visuels SVG)
- `css/` : le design, découpé en 11 fichiers (`tokens.css` = palette et modes clair/sombre)
- `js/` : les interactions, en modules ES (`main.js` est le point d'entrée)
- `icons/` : les icônes du bandeau de technologies (SVG aux couleurs de marque, hors-ligne)
- `docs/` : la documentation complète pour un agent de code (`docs/CLAUDE.md` est l'entrée)
- `README.md` (ce fichier) et `AGENTS.md` : règles courtes

## Ouvrir le site en local

Les modules JS ne fonctionnent pas en double-cliquant sur `index.html` :

```bash
python3 -m http.server        # puis ouvrir http://localhost:8000
```

## À ajouter à côté de `index.html`

- `CV.pdf` : ton CV (boutons « CV » et « Télécharger mon CV »)
- `gosse-amur.png` : ta photo (médaillon de la section « À propos »). Sans ce fichier, une initiale « G » s'affiche à la place.

## Mode clair / sombre

Le site suit automatiquement le réglage du système, et un **bouton soleil/lune** dans l'en-tête permet de basculer manuellement avec une animation (voile circulaire). Les valeurs des deux modes sont dans `css/tokens.css` — voir `docs/05-theming.md`.

## Changer les couleurs

Toutes les couleurs sont des variables dans `css/tokens.css` (bloc `:root`) : `--bg` (fond), `--ink` (texte), `--muted` (texte secondaire), `--accent` (vert vif), `--accent-deep` (verts des mots en italique et du focus), `--sun` (jaune, icône de la bascule).
Si tu changes `--accent`, modifie aussi les 5 niveaux du graphe (`--gh-1` à `--gh-4` dans `tokens.css`) et l'adresse du graphe de secours (`17c07a` dans `js/graph.js`). La liste des couleurs en dur autorisées est dans `docs/02-palette.md` — pense à recalculer les contrastes.

## Graphe des contributions GitHub

- Utilisateur : constante `GITHUB_USER` en haut de `js/config.js` (`gosse123`).
- Les données viennent de l'API publique `github-contributions-api.jogruber.de` (12 derniers mois), chargée dans le navigateur du visiteur.
- Si elle ne répond pas (8 s), le site affiche une image de secours (`ghchart.rshah.org`) et un lien vers ton profil.
- Le petit serpent vert parcourt le graphe en boucle : les cases mangées réapparaissent derrière lui. Désactivé si le visiteur a activé « mouvement réduit ».
- Le graphe est un service tiers : GitHub ne propose pas d'API publique sans clé pour les contributions.

## Modifier les projets

Dans `index.html`, chaque projet est un bloc `<article class="proj-card">` (titre, description, technologies, visuel `.shot`, liens). Pour en ajouter un, copie un bloc : le compteur « 01 / NN » se met à jour tout seul (pense à la pastille « N projets » du hero). Les vraies captures d'écran vont dans `projects/` ; pour le cas général (avec repli si l'image manque), voir `docs/07-visuels.md`.

## Déploiement sur Render

Nouveau « Static Site », dépôt GitHub contenant ces fichiers, « Publish Directory » = `.` (racine), pas de commande de build.
