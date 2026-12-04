# 02 — Palette, variables et mode sombre

## Règle majeure

**Toute couleur passe par une variable CSS définie dans `css/tokens.css`.**
Le seul fichier autorisé à contenir une valeur de couleur est `tokens.css`.

## Variables (mode clair / mode sombre)

| Variable | Clair | Sombre | Usage |
|---|---|---|---|
| `--bg` | `#F3EFE6` | `#0B0F0D` | Fond de page |
| `--ink` | `#0F1512` | `#F1EDE4` | Texte courant (s'inverse) |
| `--muted` | `#5B635D` | `#9AA39C` | Texte secondaire |
| `--accent` | `#17C07A` | `#17C07A` | Vert vif (inchangé) |
| `--accent-deep` | `#0C8A57` | `#3DDC97` | Mots en italique, accents |
| `--accent-hi` | `#1FD488` | idem | Survol du bouton vert |
| `--accent-ink` | `#06150D` | idem | Texte posé sur le vert |
| `--sun` | `#F6C21B` | idem | Icône soleil de la bascule |
| `--line` | `rgba(15,21,18,.14)` | `rgba(241,237,228,.16)` | Filets |
| `--surface` | `#F8F5EE` | `#151C18` | Carte « À propos » |
| `--surface-2` | `#FFFFFF` | `#1B2420` | Puces, médaillons |
| `--glass` | `rgba(243,239,230,.8)` | `rgba(11,15,13,.78)` | Logo, nav, fab |
| `--shadow`, `--shadow-deep`, `--shadow-tag` | `rgba(15,21,18,…)` | `rgba(0,0,0,…)` | Ombres |
| `--hair`, `--hair-soft`, `--hair-faint` | `rgba(15,21,18,…)` | `rgba(241,237,228,…)` | Bordures de cartes |
| `--hover-soft` | `rgba(15,21,18,.06)` | `rgba(241,237,228,.08)` | Survoles discrets |
| `--veil` | `rgba(255,255,255,.35)` | `rgba(255,255,255,.04)` | Fond du bandeau |
| `--grain` | bruit noir α .07 | bruit blanc α .05 | Grain de page |
| `--cursor` | `#fff` | `#fff` | Point de curseur (blend) |
| `--gh-1` … `--gh-4` | idem | idem | Niveaux du graphe (inchangés) |

Variables **fixes** (ne changent jamais de mode) :

| Variable | Valeur | Usage |
|---|---|---|
| `--fixed-ink` | `#0F1512` | Texte/fond sur le vert, `.name-tag`, carte pos 2 |
| `--fixed-cream` | `#F3EFE6` | Texte des blocs sombres, `.btn-cream` |
| `--on-accent*` | `rgba(6,21,13,…)` | Nuances du bloc vert |
| `--dark-bg` | `#0F1512` → `#131A16` | Fond des blocs `.dark` (seule valeur qui bouge) |
| `--dark-fg`, `--dark-mono*`, `--dark-line`, `--dark-veil`, `--dark-cell`, `--dark-soft`, `--dark-text`, `--dark-shadow` | fixés | Contenu des blocs `.dark` |

## Mécanisme du mode sombre

1. `:root { color-scheme: light dark; }` + `<meta name="color-scheme">`.
2. Deux balises `<meta name="theme-color">` avec `media="(prefers-color-scheme: …)"`.
3. Les valeurs sombres sont déclarées **une fois** dans la media query
   `@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { … } }`,
   et copiées pour `:root[data-theme="dark"]` (bascule manuelle).
4. Tant que `<html>` n'a **pas** d'attribut `data-theme`, le mode automatique
   prime et suit le système **sans rechargement**.
5. `js/theme.js` pose `data-theme` quand le visiteur clique sur le bouton.

## Pièges (les variables seules ne suffisent pas)

- **Blocs `.dark`** (activité, pied de page) : fond `--dark-bg`, texte
  `--dark-fg` — fixes, jamais `--bg`/`--ink`. En mode sombre, un filet
  `--line` les sépare du fond (règle dans `base.css`).
- **Bloc `.cta` vert** : texte `--fixed-ink`, nuances `--on-accent*`.
  Jamais `--ink` (qui deviendrait crème sur du vert).
- **`.name-tag` et `.proj-card[data-pos="2"]`** : encres fixes, sombres dans
  les deux modes.
- **`.btn-cream` / `.btn-ico.dark` / `.gh-dot`** : fixes, ils vivent sur les
  blocs sombres.
- **Icônes du bandeau** : couleur de marque dans le SVG ; seul `rust.svg`
  (marque noire) reçoit `filter: invert(1)` en mode sombre — voir `03-stack.md`.
- **Graphe** : déjà dessiné pour un fond sombre. Niveaux inchangés ; les cases
  de niveau 0 utilisent `--dark-cell` (α .09 pour rester visibles).
- **Focus** : `--accent-deep` par défaut, `--accent` dans `.dark`,
  `--fixed-ink` dans `.cta`.

## Contrastes vérifiés (WCAG, outil de calcul)

| Paire | Ratio | Exigence |
|---|---|---|
| texte courant clair (`--ink`/`--bg`) | 16,1 | 4,5 ✔ |
| muted clair sur `--bg` | 5,4 | 4,5 ✔ |
| texte courant sombre | 16,5 | 4,5 ✔ |
| muted sombre sur `--bg` | 7,4 | 4,5 ✔ |
| mono sur bloc `.dark` (α .6) | 6,2 | 4,5 ✔ |
| encre sur vert (`.cta`) | 7,8 | 4,5 ✔ |
| vert sur encre (carte cochée) | 7,8 | 4,5 ✔ |
| `--accent-deep` sur crème (grands titres) | 3,8 | 3 ✔ |
| focus `--accent-deep`/`--bg` | 3,8 | 3 ✔ |

Si une couleur change, **recalculer** ces ratios avant de valider.

## Règles d'usage du vert

- Jamais de vert vif comme texte sur fond crème → utiliser `--accent-deep`.
- Texte posé sur le vert : toujours `--fixed-ink`.
- Un seul mot en serif italique par titre, deux maximum.
