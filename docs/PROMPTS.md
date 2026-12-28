# Prompts for the lazona versions

One tailored prompt per version. Every prompt asks the same deliverables — complete the magazine (all missing pages, full article template, missing UI chrome, shared infra cleanup) — but each is tailored to the AI model it will run on, so each can lean on what that model does best. Every version keeps its own stack and its own design language: new pages must match *that* version, not a common style.

---

## How to use

1. Open the version folder (`agente/`, `chatgpt/`, `claude/`, `mistral/`, `soglia/`, `zai/`).
2. Copy the matching prompt.
3. Paste it into the AI that will run it (ChatGPT for `chatgpt/`, Claude for `claude/`, Mistral for `mistral/`, Z.ai for `zai/`, your agentic tool for `agente/`, and the model that built `soglia/`), attaching the full folder contents.
4. Ask for ready-to-overwrite files.

**Shared scope (identical in every prompt):**
- **Pages to add:** section pages (one per rubric), archive, author page, about/colophon, search page, 404.
- **UI chrome to add:** search button/bar in the header, newsletter section where missing, sitemap page, RSS feed.
- **Article pages:** complete the stubs (chatgpt/, zai/) or create them from scratch (claude/, mistral/, soglia/) — kicker, h1, standfirst, byline, hero figure with caption, drop cap, ≥2 h2, blockquote, related articles, author box, colophon footer.
- **Infra cleanup:** launcher offline fallback (hardcoded folder list), extract the duplicated `?font=`/`?bg=` override into one shared file, fix image `width`/`height` to the real dimensions in `assets/img/` (periferia 1126×904, finestre-notte 1260×637, mani-macchine 1200×900, mare-inverno 800×1000).
- **Hard rules:** work only inside that version's folder; use the real photos in `assets/img/`; Italian for site content, English for comments/docs; keep the version's existing design language and stack exactly as they are.

---

## 1. agente — La Zona Rivista (zero JS)

**Run on:** your agentic tool. **Its strength:** following hard constraints to the letter, producing complete files in one pass, and disciplined zero-dependency builds.

**Tailored angle:** everything must remain pure HTML/CSS — no JavaScript at all. The search page and drawer must work with zero JS (CSS-only interactions, form GET params, `<details>` where needed). This version is the accessibility benchmark of the repo: native `<dialog>` patterns, skip links, focus-visible. Push it to prove a magazine can be fully functional with JS disabled.

```
You are an expert at static editorial front-end with zero-JavaScript discipline. Work ONLY inside the `agente/` folder of the lazona repo. Do not touch any other folder.

Objective: complete the "La Zona Rivista" magazine. It must remain a zero-JavaScript site — the defining constraint of this version, and your specialty. Every feature must work with JS disabled.

What to build (matching the existing design language exactly — cream #E6DED4, ink #14050c, red #BB241D, Noto Serif + system-ui, native <dialog>, skip links, clamp() fluid type, text-wrap: balance):

1. Article page: `articolo.html` already exists with real content and real images. Audit it and fix only what is broken: image width/height attributes must match the real files in ../assets/img/ (periferia 1126x904, finestre-notte 1260x637, mani-macchine 1200x900, mare-inverno 800x1000). Keep the base64 SVG marks as they are — do not refactor them.

2. Section pages: create one listing page per rubric (attualita.html, cultura.html, ricerca.html, interviste.html, autori.html). Each: header, section label, grid of teasers using the existing .teaser pattern, footer. Teasers link to articolo.html.

3. Archive: archivio.html — chronological list of all articles (reuse .latest styles), grouped by month, with <time> elements.

4. Author page: autore.html — one template for all authors: avatar placeholder, bio, list of their articles.

5. About/colophon: chi-siamo.html — mission, redazione, colophon, legal lines. Reuse .support and footer styles.

6. Search: ricerca.html — a search page with ZERO JavaScript. A <form method="get"> with a text input; the results list is static example markup showing how filtered results would appear. Use :target or :has() if you need any visual state. No JS.

7. 404: 404.html — simple, in-brand, with a link home.

8. UI chrome: add a search link (an anchor to ricerca.html with an inline SVG magnifier) to the header nav on all pages. Add the newsletter promo block to the article page if missing.

9. RSS: feed.xml — a minimal RSS 2.0 feed listing the articles, hand-written, static.

10. Infra: nothing to extract here — this version has no duplicated override script. Confirm it stays that way.

Rules:
- ZERO JavaScript. Not one line. If a feature seems to need JS, solve it with CSS, HTML, or accept a static mock.
- Reuse the existing CSS custom properties and class names. Do not introduce a design system or framework.
- Images: use only the four real photos in ../assets/img/, with correct width/height and Italian alt text.
- Italian for all site content.

Return: the full content of every new/modified file, ready to overwrite. List which files are new and which are modified.
```

---

## 2. chatgpt — Soglia (single-file, inline CSS)

**Run on:** ChatGPT. **Its strength:** holding a large, complex single document coherent, generating polished copy, and meticulous one-shot formatting.

**Tailored angle:** this version's identity is the single self-contained file — every page is one HTML file with inline CSS, copy-pasteable anywhere. Lean on ChatGPT's ability to keep long single-file output consistent: each new page is a complete standalone file. It's also the only version with a header search icon already — let it extend that pattern.

```
You are an expert at single-file web design — complete, self-contained HTML documents with inline CSS. Work ONLY inside the `chatgpt/` folder of the lazona repo. Do not touch other folders.

Objective: complete the Soglia magazine while preserving its defining trait: every page is ONE standalone HTML file with all CSS inline in <style>. No external CSS files, no framework. Each page can be opened or moved anywhere by itself.

What to build (matching the existing design language exactly — paper #f3f0e9, ink #211f1c, accent #8b2635, Libre Baskerville + DM Sans, the .shell/.eyebrow/.section-heading/.story/.poetry-art vocabulary, breakpoints at 980/700/390px):

1. Fix first: articolo.html starts with a duplicated `<!doctype html><html lang="it">` — remove the duplication.

2. Complete articolo.html as the definitive article template: kicker, h1, standfirst, byline (author, date, read time), hero image with caption, .article-body with drop-cap on the first letter, at least 2 h2, one blockquote, .article-aside with related stories, author-box, .support strip, footer. Use the real photos from ../assets/img/ (periferia 1126x904, finestre-notte 1260x637, mani-macchine 1200x900, mare-inverno 800x1000) with correct width/height.

3. Section pages as separate standalone files: politica.html, prosa.html, poesia.html. Each reuses the section-heading + featured-grid vocabulary for a category listing.

4. Archive: archivio.html — chronological list, serif, filetti.

5. Author page: autore.html — template with monogram block (reuse .author-monogram), bio, article list.

6. About/colophon: chi-siamo.html — mission, redazione, legal, reusing the footer style.

7. Search: ricerca.html — this version already has the header search icon: make it a real link to this page. The page itself is a static search mock: styled form + example results (no JS required, GET form).

8. 404: 404.html.

9. Every new page: copy the full <style> block from index.html so each file stays self-contained. That duplication is intentional — it is what makes this version portable.

10. Update index.html: link the new pages in the nav and footer; add the newsletter only if missing.

Rules:
- Inline CSS in every file. Never link an external stylesheet.
- Reuse the existing palette and class vocabulary; do not invent a new design system.
- Real photos from ../assets/img/ only, Italian alt text.
- Italian for site content.

Return: the full content of every new/modified file, ready to overwrite. Note which are new vs modified.
```

---

## 3. claude — Soglia (Bootstrap 5.3.3, extracted CSS/JS, native dialog)

**Run on:** Claude. **Its strength:** architectural discipline, refactoring with restraint, strong accessibility reasoning, and clean documentation of component patterns.

**Tailored angle:** this is the most architecturally tidy version — extracted css/soglia.css and js/soglia.js, native <dialog> drawer, Hugo-ready comments in the markup. Lean on Claude's strength in consistent component systems: build the new pages as clear extensions of the existing CSS sections, and document the component inventory as you go. It's also the version with Hugo annotations — keep them.

```
You are an expert at front-end architecture and accessible component systems. Work ONLY inside the `claude/` folder of the lazona repo. Do not touch other folders.

Objective: complete the Soglia magazine. This version is the repo's architectural benchmark: Bootstrap 5.3.3 from CDN for reboot/container/utilities, everything else in css/soglia.css and js/soglia.js, native <dialog> drawer, and Hugo annotations (<!-- Hugo: ... -->) marking what becomes dynamic later. Preserve all of that.

What to build (matching the existing design language exactly — paper #f3f0e9, ink #211f1c, accent #8b2635, Newsreader serif, .testata/.spread/.tavola/.elenco/.articolo vocabulary):

1. Create articolo.html using the .articolo layout already defined in css/soglia.css (grid with corpo + sticky .laterale, drop cap, blockquote, .nota). Content: kicker, h1, standfirst, byline, hero .foto with figcaption, ≥2 h2, blockquote, related list, footer. Use real photos from ../assets/img/ (periferia 1126x904, finestre-notte 1260x637, mani-macchine 1200x900, mare-inverno 800x1000) with correct width/height and Italian alt.

2. Section pages: politica.html, prosa.html, poesia.html — each reuses .tavola or .elenco patterns for category listings, with the same testata/drawer footer as index.html.

3. Archive: archivio.html — .elenco chronological list, grouped by month.

4. Author page: autore.html — .laterale-style bio card + .elenco of their articles.

5. About/colophon: chi-siamo.html — mission, redazione, colophon, legal. Reuse .piede footer.

6. Search: ricerca.html — static results mock; add a search link to the testata on all pages (inline SVG icon, same style as .menu-toggle).

7. 404: 404.html.

8. Every page includes: the same <head> (fonts, Bootstrap CDN link, css/soglia.css, the ?font=/?bg= override script), testata, drawer <dialog>, footer, and js/soglia.js. Keep the Hugo comments in the markup, updated for the new pages.

9. At the end of css/soglia.css, add a short comment-block section inventory (one line per component: name, purpose, pages using it) — this version's strength is documentation.

10. Infra note: the ?font=/?bg= override script is duplicated inline in each page. In THIS version, keep it inline (it is part of the head contract), but add a one-line comment above it: "duplicated by design; see PROMPTS.md section 7 for the shared-file plan".

Rules:
- Keep Bootstrap for container/utilities only; all custom styles go in css/soglia.css.
- Reuse existing class vocabulary; extend the CSS in clearly-commented new sections.
- Real photos from ../assets/img/ only.
- Italian site content; keep existing Hugo annotations.

Return: the full content of every new/modified file, ready to overwrite. Note which are new vs modified, and list the final component inventory.
```

---

## 4. mistral — Soglia (full design system: README, docs/, tokens)

**Run on:** Mistral. **Its strength:** structured documentation, design-token thinking, and economical, spec-driven output.

**Tailored angle:** this is the only version with a documented design system (README, docs/design-system.md, docs/visual-style-guide.md, full token set). Lean on Mistral's strength in structured, spec-first work: every new page gets specced against the design system first (tokens, components, states), then implemented. The docs must be updated to cover the new components — this version's deliverable is as much documentation as code.

```
You are an expert at design-token-driven front-end and design system documentation. Work ONLY inside the `mistral/` folder of the lazona repo. Do not touch other folders.

Objective: complete the Soglia magazine AND its design system. This version's identity is being the documented one: README.md, docs/design-system.md, docs/visual-style-guide.md, a full token set in css/main.css (modular 1.25 type scale, spacing scale, breakpoints 640/768/1024/1280, Soglia Red #8b2635, paper #f8f5f0, ink #1a1a1a). Every new component must be added to the tokens and docs, not just the code.

What to build:

1. First, the spec: list the new components you will need (section-list, archive-row, author-card, search-result, error-state, feed-link). For each: which tokens it uses, its states (default/hover/focus), and which doc section it will be added to. Show this spec before the code.

2. Then implement:
   - articolo.html: article template using the tokens — hero image (warm-gray border per the photography spec), ~65ch measure body, drop cap, .pull-quote, .poetry-block if the article contains verse, .article-card related list, footer.
   - politica.html, prosa.html, poesia.html: section pages reusing .section-header and .article-grid.
   - archivio.html: .section-header + compact list rows.
   - autore.html: author card + their articles.
   - chi-siamo.html: mission, redazione, colophon — use the documented neutrals.
   - ricerca.html: static search mock with .article-card results; add the search link to the masthead on all pages.
   - 404.html: .error-state component (add it to the spec and docs).
   - feed.xml: RSS 2.0, static.

3. Update the docs:
   - docs/design-system.md: add sections for the new components (anatomy, tokens used, states).
   - docs/visual-style-guide.md: add the new patterns to the quick reference.
   - README.md: update "Last Updated" and version; add the new pages to the project structure tree; fix the stale claim that CSS/JS "must be extracted" (css/main.css and js/main.js already exist).

4. Use the real photos from ../assets/img/ (periferia 1126x904, finestre-notte 1260x637, mani-macchine 1200x900, mare-inverno 800x1000) with correct width/height and Italian alt.

5. Animations: keep the existing IntersectionObserver pattern only on list containers (not individual cards), and confirm prefers-reduced-motion disables it. Do not add new animation types.

Rules:
- Every new visual value must go through a CSS custom property from :root. No raw hex in component rules.
- Reuse the documented palette, type scale, and spacing scale; extend the scale only if a needed size does not exist (and document the extension).
- Real photos only, Italian site content, English docs.

Return: (1) the component spec, (2) the full content of every new/modified file including the updated docs, ready to overwrite. Note which are new vs modified.
```

---

## 5. soglia — Soglia (Bootstrap variant, asymmetric editorial layout)

**Run on:** the model that originally built this version. **Its strength:** visual composition — this version has the boldest asymmetric layout of the Bootstrap variants (5/3/4 columns, staggered poetry column, offset "nota" strip).

**Tailored angle:** the new pages should exercise that compositional boldness — the archive and section pages must not be flat lists; they should reuse the asymmetric vocabulary (offset columns, staggered blocks, out-of-grid notes). Bootstrap stays, but the composition is custom.

```
You are an expert at editorial layout composition. Work ONLY inside the `soglia/` folder of the lazona repo. Do not touch other folders.

Objective: complete the Soglia magazine. This version's identity is its asymmetric, print-inspired composition: hero spread with overlapping text block, 5/3/4 in-evidenza columns with staggered offsets, an out-of-grid "nota" strip, a poetry-only column. The new pages must reuse that compositional language — no flat uniform card grids.

What to build (matching the existing design language exactly — paper #f3f0e9, ink #211f1c, crimson #8b2635, Newsreader, Bootstrap 5.3.3 from CDN, css/soglia.css vocabulary: .masthead, .hero, .evidenza, .teaser, .registro, .poesia-block, .article, .epigraph, .pull):

1. Create articolo.html using the .article layout already defined (article__header, article-body with .article-body > p:first-of-type::first-letter drop cap, .epigraph, .pull quote, sticky .article__aside, .article__bio). Full content, real photos from ../assets/img/ (periferia 1126x904, finestre-notte 1260x637, mani-macchine 1200x900, mare-inverno 800x1000), correct width/height, Italian alt.

2. Section pages: politica.html, prosa.html, poesia.html — each must compose, not just list: one featured piece at asymmetric offset, remaining pieces in the registro pattern, a poetry-only column on the poesia page.

3. Archive: archivio.html — the .registro grid (date / sezione / titolo / autore) for all articles, grouped by month.

4. Author page: autore.html — bio block + .registro of their pieces.

5. About/colophon: chi-siamo.html — mission, redazione, colophon, legal; reuse the .site-footer vocabulary.

6. Search: ricerca.html — static results mock; add a search link to the .site-nav on all pages (styled like .site-nav__link with an inline SVG icon).

7. 404: 404.html — in-brand, with the offset-composition treatment.

8. Every page: same <head> contract (fonts, Bootstrap CDN, css/soglia.css, ?font=/?bg= override script), same header and drawer markup from index.html, js/soglia.js at the end.

Rules:
- Bootstrap 5.3.3 stays (container, grid, offcanvas). Custom composition lives in css/soglia.css, extending it in commented sections.
- The archive and section pages must NOT be uniform card grids — use the staggered/offset vocabulary.
- Real photos only, Italian site content.

Return: the full content of every new/modified file, ready to overwrite. Note which are new vs modified.
```

---

## 6. zai — Soglia (Bootstrap, complete drawer, local images)

**Run on:** Z.ai (GLM). **Its strength:** methodical feature completion and interaction engineering — this version has the most robust mobile drawer of the repo (focus trap, scroll lock, Esc, resize-to-close, aria state sync).

**Tailored angle:** this is the interaction benchmark. Lean on Z.ai's methodical strength: complete the article body (the stub), then make every new page's interactive layer as rigorous as the drawer — consistent data-menu-* attributes, aria state management, and the shared override script extracted cleanly. Also the only version with local img/ — wire those images everywhere.

```
You are an expert at front-end interaction engineering. Work ONLY inside the `zai/` folder of the lazona repo. Do not touch other folders.

Objective: complete the Soglia magazine. This version's identity is interaction rigor: js/soglia.js implements the best mobile drawer in the repo (focus trap, body.has-locked-scroll, Esc, resize-to-close, aria-expanded/aria-hidden sync, data-menu-toggle/close/link attributes). Every new page must meet that same interaction standard, and articolo.html must finally get its body.

What to build (matching the existing design language exactly — paper #f3f0e9, ink #211f1c, accent #8b2635, Newsreader, Bootstrap 5.3.3 from CDN, css/soglia.css vocabulary: .kicker with the red dash, .hero, .teaser, .registro, .poem, .article, .epigraph, .pull, .aside-list):

1. Complete articolo.html — it has the <head> but no <body>. Build the full page: skip link, testata (wordmark, tagline "politica · prosa · poesia", issue line), desktop nav + burger, drawer (copy the exact drawer markup from index.html), hero using img/periferia.jpg (1126x904) with figcaption, .article__header, article body with drop cap, ≥2 h2, .epigraph, one .pull quote, sticky .article__aside with .aside-list of related pieces, .article__bio, colophon footer, and both scripts. Use only the local images in img/ (finestre-notte.jpg 1260x637, mani-macchine.jpg 1200x900, mare-inverno.jpg 800x1000, periferia.jpg 1126x904) — never ../assets/img/.

2. Extract the drawer JS contract: verify every new page's interactive elements use the same data-menu-* attributes and aria patterns as index.html. The drawer code in js/soglia.js must work on every page unchanged.

3. Extract the shared override: move the inline ?font=/?bg= script into js/override.js (new file) and reference it from both pages. js/soglia.js stays as is.

4. Section pages: politica.html, prosa.html, poesia.html — teasers reusing .teaser and the local images, same testata/drawer/footer.

5. Archive: archivio.html — .registro pattern, grouped by month.

6. Author page: autore.html — bio + .aside-list-style article list.

7. About/colophon: chi-siamo.html — mission, redazione, colophon, legal.

8. Search: ricerca.html — static results mock; add a search link to the testata on all pages (inline SVG, styled like .site-nav__link). The drawer must contain it too.

9. 404: 404.html.

10. A11y checklist at the end of your output: for each new page confirm — skip link present, drawer aria syncs, focus trap works, scroll lock applied, images have width/height and Italian alt, heading hierarchy correct.

Rules:
- Images come from img/ (this version's local copy), never from ../assets/img/.
- Keep the drawer implementation untouched; extend aria/keyboard rigor to the new search UI if it has any focusable states.
- Bootstrap stays for container/grid; custom styles extend css/soglia.css in commented sections.
- Italian site content.

Return: the full content of every new/modified file (including js/override.js), ready to overwrite, plus the final a11y checklist. Note which are new vs modified.
```

---

## 7. Cross-cutting prompt (applies to every version)

**Goal:** the shared infrastructure — the parts that should be identical everywhere regardless of each version's design language.

```
You are an expert at front-end maintenance. Work on the lazona repo. This prompt covers ONLY shared infrastructure — it does not change any version's design.

1. Launcher offline fallback: the root index.html fetches the folder list from the GitHub API and fails on file:// and offline. Replace with a hardcoded folder list (agente, chatgpt, claude, mistral, soglia, zai as versions; colori, riferimento_colori as strumenti), keeping the GitHub API as an optional enhancement only when navigator.onLine is true. Keep the existing selettore (font/bg/preview iframe) untouched.

2. Shared override script: every version duplicates the same inline script reading ?font= (Newsreader, EB Garamond, Libre Baskerville) and ?bg= (hex) and setting CSS variables. Propose ONE shared file (assets/override.js) that each page includes with a single <script> tag. It must handle every CSS variable alias in use (--font-body, --font-serif, --serif, --font-display, --color-bg, --paper, --color-paper, --cream) while remaining harmless on versions that define only some of them.

3. Archived copies: zona_old_test1/ (copy of mistral/) and zona_old_test2/ (copy of zai/) are excluded from the launcher. Recommend: keep as-is, move to an archive/ folder, or delete. Justify.

4. README.md: update the version table to state what each version now contains (pages, article template, search, 404, RSS) so the hub is self-documenting.

Rules: do not change any page's visual design; only infra. Return the full content of the modified files, ready to overwrite.
```

---

## 8. Fresh AI prompt — new version from scratch (common style, new execution)

**Goal:** hand an AI with no prior context a fresh, from-scratch vision for the site, following the same process path every other version takes (analyze → branch → implement → verify) and keeping the common visual language of the existing versions (warm paper, crimson accent, serif typography, restrained editorial layout) — but with a completely rebuilt execution: new layout, new grid, new typography choices, new component patterns, new motion. Both magazines (Soglia and La Zona Rivista) are in scope.

```
You are a senior front-end designer and architect. You are working on the lazona repo, which contains six independent versions of Italian magazine sites, each in its own folder, built with a different tool:

- agente/ — La Zona Rivista, zero JS, static, inline CSS, native <dialog>.
- chatgpt/ — Soglia, single-file, inline CSS.
- claude/ — Soglia, Bootstrap 5.3.3, extracted CSS/JS, native <dialog>.
- mistral/ — Soglia, full design system (README, docs/, design tokens, animations).
- soglia/ — Soglia, Bootstrap 5.3.3, asymmetric layout.
- zai/ — Soglia, Bootstrap 5.3.3, complete mobile drawer, own local images.

Both publications exist in this repo:
- Soglia — independent Italian magazine of politics, prose, and poetry ("politica · prosa · poesia").
- La Zona Rivista — independent magazine with the same spirit: "uno spazio di speranza e ricerca" ("a space of hope and research").

Your mission: produce a NEW version from scratch. Do not copy, edit, or adapt any existing version. Keep the common visual language — warm paper background, crimson/deep red accent, serious serif typography, restrained editorial layout, magazine-grade restraint — but rebuild every execution detail: layout, grid, typography, spacing, component patterns, motion, image treatment.

Same process path every version takes in this repo:
1. Analyze what is there: read index.html, articolo.html, CSS, JS, and the prose/copy in each folder before writing anything. Understand both magazines, their tone, and the four shared images in assets/img/ (finestre-notte.jpg, mani-macchine.jpg, mare-inverno.jpg, periferia.jpg).
2. Create a new git branch (feat/<new-name>) — pick a sensible name, no fixed folder name needed.
3. Implement the design inside a NEW folder (choose a name and justify it in the design brief — do not reuse any existing folder name).
4. Verify: image/asset references work, no broken links, the article page is real, the mobile menu is accessible, the site renders on file:// and on GitHub Pages.

Scope — produce BOTH magazines, in one new folder:
- A homepage for EACH publication (Soglia and La Zona Rivista): hero, in-evidenza/featured grid, chronology/register list, pull-quote block, footer. Italian content throughout.
- An article page for EACH publication: kicker, h1, standfirst, byline (author, date, read time), hero image with caption, body with drop cap, at least 2 h2 subheads, at least one blockquote, related-articles list, author box, colophon footer. Italian content throughout.
- A mobile menu for EACH publication (accessible, native <dialog> or equivalent, focus trap, scroll lock, Esc).
- A README and design documentation (per the mistral/ pattern): a short README.md, a design-system.md, and a visual-style-guide.md explaining the visual system (colors, typography, grid, spacing, motion). English for the docs; Italian for anything a human reads on the site.

New execution requirements — do NOT copy the existing aesthetic:
- Commit to a distinct visual direction within the common warm-paper/crimson/serif language (e.g. Swiss-inspired asymmetry with literary warmth, art-book editorial, or quiet letterpress). Do NOT clone any of the six existing layouts.
- Propose and implement a complete visual system: paper, ink, accent, muted text, hairline rules; a real serif + a real sans, both free (e.g. Newsreader/EB Garamond/Libre Baskerville + Inter/Source Sans); fluid type via clamp(); a deliberate grid (asymmetric, editorial); image treatment (duotone, desaturated, framed); motion that serves reading (fade-in on entry, subtle hover, reduced-motion respected).
- Use the EXISTING images in assets/img/ (finestre-notte.jpg, mani-macchine.jpg, mare-inverno.jpg, periferia.jpg) as real photography in BOTH magazines. Do not generate placeholder SVGs or fake images.
- Keep zero external framework dependency (no Bootstrap, no Tailwind, no jQuery). Use HTML5, CSS3 custom properties, vanilla JavaScript for the drawer. Google Fonts is acceptable.
- Keep the site static and self-contained so it works on file:// and on GitHub Pages.

Deliverables:
1. A design brief, in English prose, at least 30 lines: the chosen direction, the rationale, the color system, the typography system, the layout grid, the motion philosophy, and a short note on why both magazines share one visual language but can be executed separately in the new folder.
2. The full content of every file in the new folder: homepage and article page for each magazine, css/, js/, README.md, docs/design-system.md, docs/visual-style-guide.md.
3. A "what changed vs the existing versions" section: why the new version is different, where it improves on agente/chatgpt/claude/mistral/soglia/zai (e.g. covers both magazines, real article pages, working images, no framework, shared docs), and where it is weaker.
4. A short roadmap for turning the new folder into the production version, including the shared font/background override script (for the launcher) and the asset strategy (shared assets/img/ vs per-version images).

Hard rules:
- Do NOT edit any existing folder (agente/, chatgpt/, claude/, mistral/, soglia/, zai/, zona_old_test1/, zona_old_test2/, colori/, riferimento_colori/, assets/). Only create files inside the new folder.
- Use Italian for all human-readable site content (titles, body text, buttons, articles).
- Use English for the design brief, README, and docs.
- Do NOT generate placeholder SVG images; use the real photos in assets/img/.
- Do NOT use Bootstrap, Tailwind, jQuery, or any other external framework.
```

---

**Notes:**
- Prompts 1–6 are tailored to the model that will run them (strength-based: zero-JS discipline for agente, single-file coherence for ChatGPT, architectural/a11y rigor for Claude, token-and-docs discipline for Mistral, compositional boldness for soglia, interaction engineering for Z.ai), while the deliverable scope is identical everywhere.
- The "same path" in prompt 8 refers to process (analyze → branch → implement → verify), not to aesthetics. The two-magazine split is the one deliberate scope expansion over the single-magazine prompts.
