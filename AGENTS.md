# AGENTS.md

Static portfolio site: plain HTML + CSS + JS, **no build, no dependencies, no test/lint toolchain**. Serve with `python3 -m http.server` — ES modules are blocked on `file://`, so double-clicking `index.html` no longer runs the JS.

**Full docs live in `docs/` (start at `docs/CLAUDE.md`).** Read the relevant section before touching colors, the theme, the deck, or the graph.

## Structure

- `index.html` — all content: texts, projects, links, inline SVG visuals. Project cards are `<article class="proj-card">` (positions are recalculated by JS).
- `css/` — 11 files loaded in order: `tokens` (palette + light/dark), `base`, `nav`, `buttons`, `deck`, `marquee`, `about`, `activity`, `contact`, `footer`, `responsive`.
- `js/` — native ES modules; entry point `js/main.js`. `config.js` holds `GITHUB_USER` and `EMAIL`.
- `icons/` — local brand-colored SVGs for the tech marquee (no CDN).
- `docs/` — the real documentation (`CLAUDE.md`, `01-`…`09-`).
- `README.md` (French) — user-facing doc; `AGENTS.md` — this file.

## Gotchas

- **Site copy is in French, visitor is vouvoyé.** Keep all user-visible text in French; never invent content (numbers, testimonials, projects).
- **Every color must be a variable defined in `css/tokens.css`.** Dark values are duplicated in two blocks there (system `prefers-color-scheme` + manual `data-theme`) — update both. Hardcoded exceptions are listed in `docs/02-palette.md`; dark/CTA blocks use fixed inks that must never become `--ink`.
- **Changing the accent color (`--accent`) requires extra edits**: the 5 graph levels `--gh-1`–`--gh-4` in `tokens.css` and the fallback chart color `17c07a` in `js/graph.js`.
- **Adding a project**: copy a `.proj-card` block (JS assigns `data-pos`); the "01 / NN" counter derives from the card count; update the hero pill ("N projets") manually. Real screenshots go in `projects/` (see `docs/07-visuels.md`).
- **Every new animation must respect `prefers-reduced-motion`** (check `reduced()` from `js/util.js` and the rules in `css/responsive.css`).
- `CV.pdf` and `gosse-amur.png` must sit next to `index.html`. Without the photo, an initial "G" is shown instead.
- **Contact is `mailto:` links only** (no form/backend). The service picker builds the mailto via `EMAIL` in `js/config.js`.
- **GitHub graph is a third-party service**: data fetched client-side from `github-contributions-api.jogruber.de` (8 s timeout), falling back to an `ghchart.rshah.org` image with a vouvoyé message. Don't assume it works offline or in tests.
- **Theme**: system-driven by default; `js/theme.js` adds a manual toggle with a circular wipe animation (`data-theme` on `<html>`). Details in `docs/05-theming.md`.

## Deploy

Render **Static Site**, Publish Directory `.` (repo root), no build command. There is no CI. Validate changes against `docs/09-checklist.md` in a browser before shipping.
