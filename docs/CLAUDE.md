# CLAUDE.md — point d'entrée pour l'agent de code

Ce dossier (`docs/`) fait foi. Il décrit l'état du site **au 3 décembre 2026**
après les évolutions demandées par Gosse. Le brief externe du même jour reste
valable pour le design d'origine, mais ces fichiers prévalent en cas de
divergence.

## La mission en une phrase

Site portfolio statique de Gosse Nahounou (étudiant, stage recherché) :
HTML + CSS + JavaScript **sans framework, sans build, sans étape de
compilation**, hébergé sur Render.

## Ordre de travail conseillé

1. `01-structure.md` — comprendre l'architecture modulaire.
2. `02-palette.md` — variables de couleur, mode clair/sombre, contrastes.
3. `05-theming.md` — bascule clair/sombre animée.
4. `06-glissement.md` — carrousel de projets à glisser.
5. Puis : `03-stack.md`, `04-graphe.md`, `07-visuels.md`, `08-textes.md`.
6. Terminer par `09-checklist.md` — valider chaque ligne **dans un
   navigateur**, pas seulement dans le code.

## Carte du dépôt

| Fichier / dossier | Rôle |
|---|---|
| `index.html` | Contenu, structure, SVG en ligne, liens CSS/JS |
| `css/*.css` | 11 fichiers découpés par sujet (tokens, base, nav…) |
| `js/*.js` | Modules ES natifs (aucun bundler) |
| `icons/*.svg` | Icônes du bandeau, couleur de marque, hors-ligne |
| `docs/` | Cette documentation |
| `README.md` | Doc destinée à Gosse (personnalisation, déploiement) |
| `AGENTS.md` | Règles courtes pour l'agent (raccourci de lecture) |
| `CV.pdf`, `gosse-amur.png` | À fournir à côté de `index.html` |

## Règles intangibles

- **Aucune couleur en dur dans le CSS** hors exceptions de `02-palette.md`.
- **Toute animation respecte `prefers-reduced-motion`** (voir `09-checklist.md`).
- **Textes en français**, vouvoiement du visiteur, **jamais de contenu
  inventé** (pas de faux chiffres, témoignages ou projets) — voir `08-textes.md`.
- **Pas de framework, pas de dépendance npm dans le dépôt**, pas de build.
- Le site doit rester utilisable au clavier et sans réseau annexe
  (polices Google en secours, icônes locales, graphe avec image de repli).

## Pièges connus

- `script.js` et `styles.css` **n'existent plus** : tout est découpé
  (`js/`, `css/`). Ne pas recréer de fichier unique.
- Les modules ES **ne fonctionnent pas en `file://`** : servir le site avec
  `python3 -m http.server` (voir `01-structure.md`).
- Les blocs `.dark` et `.cta` utilisent des **encres fixes** : ne jamais y
  mettre `--ink`/`bg` qui s'inversent (`02-palette.md`, section « pièges »).
- Le graphe GitHub est un **service tiers non officiel** (`04-graphe.md`) :
  ne pas le coder en dur, prévoir le repli.
