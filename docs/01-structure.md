# 01 — Structure modulaire (sans build)

## Principe

Le site reste **une page unique** (`index.html`), mais le code est découpé en
fichiers modulaires chargés nativement par le navigateur :

- **CSS** : une balise `<link>` par fichier, dans l'ordre de cascade.
- **JS** : un seul `<script type="module" src="js/main.js">` qui importe les
  autres modules. Les modules ES se chargent en différé, comme l'ancien script.

Aucun bundler, aucun `package.json` dans le dépôt, aucune étape de build :
Render sert les fichiers tels quels.

## Découpage CSS (`css/`)

| Fichier | Contenu |
|---|---|
| `tokens.css` | Variables `:root`, mode clair/sombre, mesures, courbe `--ease` |
| `base.css` | Reset, corps, grain, curseur, reveal, focus, `.dark` |
| `nav.css` | En-tête, navigation en pilule, bouton flottant, **bascule de thème** |
| `buttons.css` | Tous les boutons (`.btn-dark`, `.circle-btn`, `.btn-outline`…) |
| `deck.css` | Hero + pile de projets + visuels `.shot` + indicateur « Glisser » |
| `marquee.css` | Bandeau de technologies |
| `about.css` | Section « À propos / Parcours » |
| `activity.css` | Bloc sombre activité + graphe GitHub + serpent |
| `contact.css` | Bloc vert contact (encres fixes) |
| `footer.css` | Pied de page + grand cercle |
| `responsive.css` | Points de rupture 960/620 px + `prefers-reduced-motion` |

Ordre de chargement dans `index.html` : tokens → base → nav → buttons →
deck → marquee → about → activity → contact → footer → responsive.

## Découpage JS (`js/`)

| Fichier | Rôle |
|---|---|
| `main.js` | Point d'entrée : importe les modules dans l'ordre, année du footer |
| `util.js` | `$`, `$$`, `reduced()` (mouvement réduit vérifié à chaque usage) |
| `config.js` | `GITHUB_USER`, `EMAIL` — **les réglages du site sont ici** |
| `reveal.js` | Apparition au scroll (IntersectionObserver, seuil 12 %) |
| `cursor.js` | Point de curseur suiveur (désactivé si mouvement réduit) |
| `nav.js` | Point vert sur le lien du bloc visible (marge -45 % / -50 %) |
| `deck.js` | Pile de projets : boutons, clavier, glissement, indicateur |
| `marquee.js` | Duplique les puces pour la boucle infinie |
| `about.js` | Onglets médaillon + dépliage « Tout lire » |
| `contact.js` | Cartes cochables → mailto pré-rempli + récapitulatif |
| `graph.js` | Graphe GitHub, statistiques animées, serpent, image de repli |
| `theme.js` | Bascule clair/sombre + voile d'animation |

Chaque module s'initialise à l'import ; `main.js` ne fait qu'importer.

## Servir le site en local

Les modules ES sont bloqués par le CORS en `file://` :

```bash
python3 -m http.server        # puis ouvrir http://localhost:8000
```

**Ouvrir `index.html` en double-cliquant ne charge plus le JavaScript.**
C'est le seul inconvénient du découpage en modules ; le déploiement Render
n'est pas concerné.

## Ajouter un projet

1. Copier un bloc `<article class="proj-card">` dans `index.html`.
2. Les `data-pos` du HTML ne sont que cosmétiques : `deck.js` les recalcule
   à chaque rendu (`pos = (index - courant) % nombre`).
3. Le compteur « 01 / NN » se met à jour tout seul (basé sur le nombre de
   cartes). Ajuster les pastilles du hero (« N projets ») à la main.
4. Visuel : SVG en ligne dans `.shot`, ou vraie capture dans `projects/`
   (voir `07-visuels.md`).

## Ajouter une technologie au bandeau

Voir `03-stack.md`.
