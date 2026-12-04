# 09 — Checklist de validation (à faire dans un navigateur)

> **Passation du 4 décembre 2026** : les points 1 à 8 ont été validés en
> Chromium headless (Playwright) aux largeurs 390 / 768 / 1440 px, dans les
> deux modes, avec et sans « mouvement réduit », en simulant la coupure du
> réseau. Résultat : 0 anomalie (console, débordements, thème + animation,
> glissement, clavier, serpent, replis du graphe et de la photo, mailto,
> contenu sans JS). Un contrôle **humain** reste souhaitable sur les
> appareils réels (tactile, préférences système) avant mise en ligne.

Rien de cette page n'est validé par la lecture du code. Ouvrir le site avec
`python3 -m http.server` puis cocher chaque ligne **en navigateur**, dans les
deux modes et aux trois largeurs demandées (390, 768, 1440 px).

## 1. Structure et chargement

- [ ] `http://localhost:8000` s'affiche, **console sans erreur** (F12).
- [ ] Les 11 CSS et les modules `js/` se chargent (onglet Réseau, pas de 404).
- [ ] Les icônes `icons/*.svg` s'affichent (pas d'image cassée).
- [ ] `gosse-amur.png` s'affiche dans le médaillon ; le déplacer → l'« G »
      apparaît (`.tab-fallback`), aucune erreur visuelle.
- [ ] Ouvrir `index.html` en `file://` → message documenté dans
      `01-structure.md` (modules bloqués), comportement attendu.

## 2. Mode clair / sombre

- [ ] Sans clic, le mode suit le système (outils navigateur → émuler
      `prefers-color-scheme`) **sans rechargement**.
- [ ] Clic sur la bascule : voile circulaire depuis le bouton, icône
      soleil ↔ lune, `data-theme` posé sur `<html>`, `theme-color` alignée.
- [ ] Nouvelle variable sombre ajoutée **aux deux blocs** de `tokens.css`
      si on en crée une (`02-palette.md`).
- [ ] Blocs `.dark` et `.cta` inchangés dans les deux modes (encres fixes).
- [ ] Graphe lisible dans les deux modes, cases de niveau 0 visibles.
- [ ] Icône Rust inversée en mode sombre ; les autres gardent leur couleur.

## 3. Carrousel à glisser

- [ ] Souris : glisser > 25 % ou vite → projet suivant ; < 25 % → retour.
- [ ] Doigt : même comportement ; le défilement vertical reste possible.
- [ ] Droite = suivant, gauche = précédent ; boutons et flèches identiques.
- [ ] Trackpad : deux doigts horizontaux au survol → bascule ; un geste =
      un projet ; le vertical fait défiler la page.
- [ ] Indicateur « Glisser » disparaît au premier geste ou après 4 s.
- [ ] Aucun clic parasite sur les liens/boutons après un glissement.
- [ ] Flèches ←/→ au clavier ; une seule carte focalisable (`inert`).
- [ ] Compteur « 01 / NN » cohérent avec le nombre de cartes, `aria-live` annoncé.

## 4. Graphe et serpent

- [ ] Trois compteurs animés remplis (total, jours actifs, record).
- [ ] Serpent visible, mange les cases (elles réapparaissent), va-et-vient.
- [ ] Serpent **absent** si « mouvement réduit » activé dans le système.
- [ ] Couper le réseau (ou bloquer l'API) → message vouvoyé + image de
      secours + lien GitHub, **aucune erreur en console** non interceptée.
- [ ] Survolez une case : info-bulle date + nombre (`pointer-events` OK).

## 5. Accessibilité et contrastes

- [ ] Parcours au Tab : focus toujours visible (3:1 minimum).
- [ ] Contrastes recalculés si une couleur a bougé (`02-palette.md`).
- [ ] Mouvement réduit activé → plus aucune animation longue (reveal,
      marquee, snake, voile de thème, sortie des cartes).
- [ ] Sans JavaScript (Désactiver JS) : contenu lisible, liens fonctionnels.
- [ ] Aucun défilement horizontal à 390, 768 et 1440 px (vérifier aussi
      les sections internes : graphe = défilement **interne** accepté).

## 6. Contenu et textes

- [ ] Tout le texte visible est en français, vouvoiement respecté.
- [ ] Aucun contenu inventé (chiffres, témoignages, projets) — `08-textes.md`.
- [ ] Pastilles du hero conservées telles quelles.
- [ ] Contact : clic sur une carte → mailto avec le bon sujet ; le
      récapitulatif `#svc-summary` s'affiche ; sans carte → sujet neutre.

## 7. Hors-ligne / robustesse

- [ ] Couper le réseau après le premier chargement (cache) : le site reste
      présent (polices Google en secours, icônes locales, pas d'appel
      obligatoire sauf le graphe → son repli se déclenche).
- [ ] Photo : fichier léger (435 Ko), pas de flash blanc au chargement.
- [ ] Redimensionner la fenêtre en direct : le serpent se remesure, pas de
      case décalée après 200 ms.

## 8. Déploiement (Render)

- [ ] Site servi depuis la racine, aucun chemin absolu cassé.
- [ ] `CV.pdf` joignable depuis le bouton et le lien « CV ».
- [ ] HTTPS : aucun avertissement de contenu mixte (tous les tiers en
      HTTPS : fonts.googleapis.com, github-contributions-api,
      ghchart.rshah.org).
