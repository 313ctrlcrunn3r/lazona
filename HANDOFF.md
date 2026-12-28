# Handoff

> Generated: 2026-12-28
> Project: lazona — La Zona Rivista collage POC (standalone repo, formerly banda-unified)
> Repo: github.com/313ctrlcrunn3r/lazona (private)
> Local: /home/leonardo/Documenti/UltraCrepidario/repo/lazona

This is a fresh repo extracted from the UltraCrepidario monorepo. It contains **only** the banda-unified variant, its assets (rewired from `../assets/` to `assets/`), the impeccable skill, and reference docs.

## Goal

**Keep the lazona site working and moving forward.** Current state: the site is in place and rendered correctly; no fixes have been applied yet.

## Current State

**Working:**
- All 11 pages render correctly (index, article, archivio, poem, search, 404, etc.). Lazy-loading images, font-selector panel, TOC, reading-progress bar, dark-mode media query, print stylesheet, fluid-type scale — all functional.
- Repository is clean and self-contained. Path rewrites (`../assets/` → `assets/`) verified — every referenced file exists, no broken relative paths.
- Initial commit `a922c1c` — one commit on `main`, pushed to `origin/main`.
- localStorage persistence (`localStorage` + URL params) in `js/font-selector.js` — the font/background/Google-Fonts panel works.

**Known gaps / open (critique report, see `critique.md`):**
- One P1 finding: **search submit button ~14px tall** in `css/main.css:304-308` / `search.html:46-49` — fails the 44px minimum tap target. Fix is CSS-only: `min-height: 44px; display: inline-flex; align-items: center`.
- P2 cluster (not applied): logo-band too tall at ≤480px (`css/main.css:78`), floating font-selector toggle overlaps content (`js/font-selector.js:225-230`), no click-anywhere on evidence-grid cards, search has no empty-state/validation, avatar uses brand silhouette instead of a face image, decision surface too dense on home.
- 21 P3 findings (favicon meta, theme-color, RSS/feed links to non-existent files, unactioned WebP/AVIF TODOs).
- **No fixes have been applied.** The critique was the deliverable of the original session; user has not authorized fixes yet. Do NOT start without an explicit go-ahead.

**Design question left open** (needs user decision, not an agent decision): should the font-selector panel be (a) a persistent floating orb (current), (b) a header chip that opens on demand, or (c) a Menu entry? The answer rewrites the IA.

## Files in Play

| File | Why It Matters |
|------|----------------|
| `critique.md` | Durable mobile critique snapshot — read before any fix. |
| `css/main.css` | All styles: tokens, mobile scale, font-selector panel, TOC, reading-progress, dark mode, print. The P1 fix location (line 304-308) and P2 logo-band (line 78). |
| `js/font-selector.js` | Floating panel. `readablePair()` computes contrast-safe colors; `toggleAvatarSrc()` swaps dark/light logo. Read before touching theme/contrast behavior. |
| `js/toc.js` | TOC generator + scroll-spy + mobile collapsible toggle. Runs on `article.html` only. |
| `index.html` | Home — evidence grid + latest articles + view-all links. Logo not wrapped in home link (F3 P2). Cards not clickable-anywhere (F8 P2). |
| `article.html` | TOC container, avatar (`Mark_black.png`, unused brand silhouette), no `<time>` on byline meta. |
| `search.html` | P1 fix location. Empty submit, no validation, no disabled state. |
| `404.html` | CTA ~22px tall, no `noindex` meta. |
| `docs/DIRECTION.md` | Design direction and invariants — read before any chrome change. |
| `docs/HANDOFF.md` | (Old handoff — kept for history; this file is the current one.) |
| `docs/memory/` | Claude memory files for this project (reference only, not auto-loaded). |

## Key Constraints

- **Do not touch** sibling legacy folders from the parent repo (`banda-sopra/`, `banda-sotto/`, `agente/`, etc.) — they don't exist here.
- **English handoff, Italian content** — the site's copy stays Italian.
- **Do not commit** without explicit authorization.
- **No live-server injection** — screenshots via `impeccable shot` are the evidence.
- **No `.env`** — it's gitignored; never committed. Never copy from the parent repo.

## Next Steps (when the user authorizes fixes)

1. **Verify the working tree is clean:** `git status --short`.
2. **P1 first**: search submit button height in `css/main.css:304-308`. Re-screenshot `search.html` at 390×844.
3. **P2 cluster** (in the order the user picks): logo-band shrink, click-anywhere cards, floating gear position, search empty-state, avatar real image, decision-surface collapse.
4. **Re-verify** via `impeccable shot index.html --viewport 390x844 --full` (and article/search). Re-run `impeccable detect --json .` after each fix.
5. **Ask the user the font-selector placement question** before touching the panel. Don't pick for them.
6. **Do NOT create or deploy a GitHub Pages workflow** without explicit authorization — auto mode blocks it (public-surface deploy with config/memory files).

## Memory Pointers

- Local: `~/.claude/projects/-home-leonardo-Documenti-UltraCrepidario-lazona/memory/` (native memory of the lazona project; NOT in repo — keep out of git)
- `docs/memory/` — repo-committed copy of the memory files, for reference only
- `docs/PROMPTS.md`, `docs/PROMPTS_DESIGN.md` — original prompts used to build each variant
- `docs/DIRECTION.md` — design direction and invariants
