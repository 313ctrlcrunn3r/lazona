# Handoff — banda-unified → Ghost theme

> Generated: 2026-12-29 01:03 +0100
> Project: UltraCrepidario — La Zona Rivista collage POC (banda-unified variant)
> Session summary: Accessibility hardening pass (2026-12-29), then research and a migration plan for turning the static banda-unified site into a Ghost CMS theme. No Ghost build started yet.

## Goal

Have a fresh agent pick up the Ghost theme migration without re-doing the research. This handoff records:

1. What was done in the accessibility pass (Dec 29) and that the site is ready to migrate.
2. The full migration plan: what Ghost requires, how banda-unified maps onto it, and the build order.
3. Open questions the user must decide before the build starts.

The deliverable is this handoff file — NOT the Ghost theme itself. Do not start building the theme until the user explicitly asks.

## Current State

**Working:**
- banda-unified/ is accessibility-hardened (2026-12-29): landmarks cleaned (removed redundant `role="main"` and nav `aria-label`), `tabindex="-1"` skip-link targets, `.visually-hidden` utility, `<search>` landmark + labelled search form, article tag lists as real links, decorative avatars `alt=""`, 404 CTA 44px target, `@media (forced-colors: active)` rules, TOC rebuilt (collapsed mobile / expanded desktop, `prefers-reduced-motion` respected, focus-return), font-selector panel rebuilt (toggle focus management, boolean `aria-expanded`, `<h2>` title), JS syntax checks pass, browser smoke test reports zero console errors.
- banda-unified/ renders correctly. File layout: 11 HTML pages (index, article, poesia, poesia-niente-di-rotto, prosa, politica, archivio, autore, colophon, search, 404), `css/main.css` (~772 lines, token-based), `js/font-selector.js` (~440 lines), `js/toc.js` (~172 lines).

**Ghost migration research (Dec 29):** see "Migration research" below.

**Not done:**
- No Ghost theme scaffold (`ghost-theme/` does not exist).
- No static HTML has been deleted.
- No Ghost instance has been run.

## Files in Play

| File | Why |
|------|-----|
| `banda-unified/index.html` | Home — lead + In Evidenza + Ultimi articoli; becomes `home.hbs`/`index.hbs` |
| `banda-unified/article.html` | Article — becomes `post.hbs` (highest-risk page: TOC JS + author box + aside) |
| `banda-unified/css/main.css` | Full design system (tokens, fluid type, dark-mode, print, forced-colors, TOC/panel styles) → `assets/css/screen.css` |
| `banda-unified/js/font-selector.js` | Font/bg/gfonts panel — unique magazine feature, keep as `assets/js/font-selector.js` |
| `banda-unified/js/toc.js` | TOC scroll-spy + toggle — keep as `assets/js/toc.js` |
| `banda-unified/poesia-niente-di-rotto.html` | Poem page — needs `custom-poem.hbs` (Ghost custom template per-post) |
| `banda-unified/prosa.html`, `poesia.html`, `politica.html` | Section pages → native Ghost tags + `tag.hbs` |
| `banda-unified/archivio.html` | Archive → native Ghost tags (or custom template with `{{#foreach tags}}`) |
| `banda-unified/autore.html` | Author page → `author.hbs` |
| `banda-unified/colophon.html` | Static page → `page.hbs` |
| `banda-unified/search.html` | Search → Ghost's native search route (delete static page) |
| `banda-unified/404.html` | 404 → `error.hbs` |
| `banda-unified/critique.md`, HANDOFF.md | Repo docs — keep, do NOT port |

## Migration research (Dec 29)

**Ghost theme requirements** ([Ghost docs — structure](https://docs.ghost.org/themes/structure/)):
- Required: `package.json`, `index.hbs`, `post.hbs`.
- Recommended: `default.hbs` (base layout with `<html>`, `<head>`, `<body>`, `{{ghost_head}}`, `{{ghost_foot}}`), `/partials/`.
- Optional: `home.hbs`, `page.hbs`, `tag.hbs`, `author.hbs`, `error.hbs`/`error-404.hbs`, `custom-{name}.hbs`, `robots.txt`.

**Key helpers** ([Ghost docs — helpers](https://docs.ghost.org/themes/helpers/)): `{{#foreach posts}}`, `{{#post}}`, `{{tags}}`/`{{#foreach tags}}`, `{{authors}}`, `{{navigation}}`, `{{asset}}`, `{{ghost_head}}`/`{{ghost_foot}}`, `{{body_class}}`, `{{post_class}}`, `{{#is "post"}}`/`{{#is "page"}}`/`{{#is "author"}}`/`{{#is "tag"}}`.

**Mapping**:

| Current (banda-unified) | Ghost equivalent |
|---|---|
| `index.html` | `home.hbs` (lead post + featured + latest) / `index.hbs` (post list) |
| `article.html` | `post.hbs` — `{{#post}}`, `{{title}}`, `{{excerpt}}`, `{{feature_image}}`, `{{#foreach tags}}`, `{{authors}}`, `{{date}}` |
| `poesia-niente-di-rotto.html` | `custom-poem.hbs` (set per-post in CMS) |
| `prosa.html` / `poesia.html` / `politica.html` | Native Ghost tags + `tag.hbs` |
| `archivio.html` | Native Ghost tags (or custom template with `{{#foreach tags}}`) |
| `autore.html` | `author.hbs` |
| `colophon.html` | `page.hbs` (static page) |
| `search.html` | Delete — use Ghost's native search route |
| `404.html` | `error.hbs` / `error-404.hbs` |
| `css/main.css` | `assets/css/screen.css` (keep as-is, tokens survive) |
| `js/font-selector.js`, `js/toc.js` | `assets/js/…`, included via `{{asset}}` |
| Inline reading-progress script | Move to `assets/js/progress.js` or keep inline in `default.hbs` |

**Known risks:**
- Ghost injects its own CSS/JS — check for token collisions (`--color-bg` vs Ghost's `--gh-*`).
- `?font=`/`?bg=` URL-param logic must keep working — verify it plays well with Ghost's `/p/{slug}/` URL structure.
- TOC JS selectors (`.prose`, `.toc-container`) must match Ghost-rendered article HTML.
- GScan will flag the inline `style="background:…"` in font-selector bg-presets — consider a CSS class.
- Don't regress the 2026-12-29 accessibility pass (landmarks, search landmark, forced-colors, etc.).

## Next steps (in order)

1. **Confirm user direction** — which parts of banda-unified to migrate, whether to port all 11 pages or only key ones (home, post, tag, author, colophon, 404).
2. **Scaffold `ghost-theme/`** — `package.json`, `default.hbs`, `index.hbs`, `home.hbs`, `post.hbs`, `page.hbs`, `author.hbs`, `tag.hbs`, `error.hbs`, `assets/css/screen.css`, `assets/js/…`, `assets/img/…`, `/partials/{header,footer,nav,post-card}.hbs`.
3. **Port `main.css`** → `assets/css/screen.css` (file move, fix `{{asset}}` paths, check Ghost token collisions).
4. **Build `default.hbs`** — header/nav/footer/skip-link, `<html lang="it">`, `{{ghost_head}}`/`{{ghost_foot}}`, include `assets/js/font-selector.js` + `assets/js/toc.js` + progress script on every page.
5. **Build `home.hbs` + `index.hbs`** — replicate lead/In Evidenza/Ultimi articoli grid; use first post for lead, featured/latest split for the rest.
6. **Build `post.hbs`** — replicate article layout (title, lede, byline, avatar, prose, figure/caption, tags, author box, aside, TOC container). Switch to `{{#post}}` helpers. **Highest-risk page** — verify TOC JS selectors.
7. **Map sections to tags** — `politica`, `prosa`, `poesia` as Ghost tags; build `tag.hbs`. Delete `prosa.html`, `poesia.html`, `politica.html`, `archivio.html`.
8. **`author.hbs`** — port `autore.html` (avatar + role + bio + publications list).
9. **`page.hbs`** — port `colophon.html`.
10. **`error.hbs`** — port `404.html`.
11. **`custom-poem.hbs`** — port `poesia-niente-di-rotto.html`; set per-post in the CMS.
12. **Delete static HTML files** — keep `critique.md`, HANDOFF.md, README.md as repo docs.
13. **Test with Ghost** — run a local instance, validate with GScan, do a final accessibility pass on the Ghost-rendered output.

## What has been tried (and why it failed)

### Attempt 1: Full Ghost theme migration
**What:** Investigated structure, helpers, and mapping; prepared a step-by-step plan.
**Why it failed:** Not attempted as a build — the user asked for research and a report, not a build. No files were created or modified in this session except this new HANDOFF.md.

## Open questions for the user

- Do we want a clean new `ghost-theme/` directory or to rename `banda-unified/` to `ghost-theme/`?
- Do we need the `custom-poem.hbs` poetry page, or should poems just be posts with a tag?
- Should the reading-progress bar and font-selector panel survive on every page, or only on long-form article pages?
- Should the static archive page survive (with `{{#foreach tags}}`), or rely on Ghost's native tag archives?
- Should the static search page survive (Ghost native search) or be deleted?
- Browser support / Ghost version target (Ghost 5.x vs 6.x)?
- Is a Ghost instance/hosting available (dev vs production)?

## Do NOT touch

- `banda-sopra/`, `banda-sotto/`, `agente/`, `chatgpt/`, `claude/`, `mistral/`, `zai/`, `deepseek/`, `soglia/`, `zona_old_test1/`, `zona_old_test2/`, `colori/`, `riferimento_colori/`.
- `.env` — never commit.
- The banda-unified Next steps above are research, not a mandate to build.
