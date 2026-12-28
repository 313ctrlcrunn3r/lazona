# lazona

**La Zona Rivista** — independent Italian magazine of politics, prose, and poetry.

Static site: an editorial POC with font-selector panel, auto-TOC, reading-progress bar, dark-mode media query, and print stylesheet. All content is in Italian.

## Stack

- Plain HTML5 + CSS3 + vanilla JS (no build step, no framework)
- Newsreader (and 8 optional Google Serif presets) via Google Fonts
- GitHub Pages (serve repo root as static content)

## Structure

| Path | What |
|------|------|
| `index.html` … `404.html` | 11 pages (Italian editorial copy) |
| `css/main.css` | All styles — fluid type, dark mode, print, reading progress, TOC, font-selector |
| `js/font-selector.js` | Floating font/background/Google-Fonts panel (localStorage + URL params) |
| `js/toc.js` | Auto-TOC from `.prose` h2/h3, scroll-spy, mobile collapsible |
| `assets/img/` | 8 images referenced by the site (5 logos + 3 photos) |
| `docs/` | DIRECTION / HANDOFF / PROMPTS / PROMPTS_DESIGN (kept for reference) |
| `docs/memory/` | Native Claude memory files, kept for local reference |
| `critique.md` | Mobile critique report (snapshot) — internal reference |

## Local development

Serve the repo root with any static server:

```bash
python3 -m http.server 8080
# or
npx serve
```

Then open `http://localhost:8080/`.

## Documentation

- `docs/DIRECTION.md` — design direction & invariants (read before changing chrome)
- `docs/HANDOFF.md` — latest critique state and next steps
- `docs/memory/` — Claude memory files for this project

## License

PolyForm Strict License 1.0.0 — see `LICENSE`.
