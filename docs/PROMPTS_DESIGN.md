# Design prompts for the lazona versions

One prompt per version folder. Every prompt is self-contained: copy the whole block for the folder into the AI that will run it. Each prompt asks the same things:

- **Identity** — the magazine is now **La Zona** (full masthead: **La Zona Rivista**). Replace every "Soglia" occurrence.
- **Sections** — the magazine's arguments are **Prosa, Poesia, Politica**, in that order, on every page that lists sections.
- **Keep the stack and the design language** — no framework change, no palette swap, no layout redesign. Fix only what the audit found, plus the shared scope.
- **Human-readable code** — the owner is a human who must be able to tell at a glance what the code does. Semantic class names, section comments, tokens in one place, no magic numbers.
- **Shared scope** — complete the magazine (sections, archive, author, about/colophon, search, 404, RSS, newsletter/search UI) where missing, in that version's own design language.
- **Audit fixes** — the REAL and DEBATABLE findings from `PROMPTS_DESIGN`'s source audit, cited by file and line.
- **Craft rules** — the frontend-design pass below applies to any new or edited code.

The root `index.html` launcher is **out of scope**. The two `zona_old_test*` archives and the `colori/` / `riferimento_colori/` tools are **out of scope**.

---

## Shared brief (applies inside every prompt)

**Brand.** The magazine is called **La Zona**; write **La Zona Rivista** where a full name is needed (masthead, legal line, RSS title). Replace "Soglia", "soglia", "SOGLIA" everywhere: wordmark, `<title>`, meta description, footer, colophon, mailto addresses, RSS channel, docs. Keep the existing tagline/mission unless it names Soglia; if it does, use *"Uno spazio di speranza e ricerca"* from La Zona's world. Do not invent new claims.

**Sections.** The three main arguments are **Prosa**, **Poesia**, **Politica**. Where a page lists sections (header nav, footer, drawer, archive groups), show them in that order. Article kickers stay `Prosa · Racconto`, `Poesia · Inedito`, `Politica · Saggio` etc., using the existing typographic treatment.

**Design language.** Keep the folder's current stack, CSS system, palette, typefaces, spacing scale and layout exactly. Do not introduce a new framework, a new accent, a new font family, or a new visual motif. When you must add a page, compose it from the folder's existing classes and components.

**Shared scope.** Each version should end up with: home, one page per section (Prosa, Poesia, Politica), an article template, archive, author page, about/colophon, search, 404, and an RSS feed — plus a search entry point in the chrome and a newsletter block where the version already has one. If a page is missing, build it in that version's own design language. If it exists, fix it. Do not invent features the version does not already promise.

**Copy rules.** No exclamation marks. No trailing periods on headlines, labels, buttons and captions. No hype words. Real staff names and credits, or clearly labeled demo content — never "Autore di prova". Plausible data, never `[X]` or `123,456`. Italian for site content, English for code comments and docs.

**Craft rules (frontend-design pass, for new or edited code).**
- Restraint: one accent, used rarely; keep the existing palette, add no new decoration. Do not replace a removed decoration with a new one.
- Type: weights 400–600; no 700+ headings; no italic for emphasis; keep the folder's existing label treatment rather than inventing a new one; body line length under ~80 characters.
- Spacing: sit on a 4px grid; equal things get equal sizes; same padding inside sibling cards.
- Motion: no new `hover:scale`, no entrance animations on every card, no looping motion. Only motion that answers a user action.
- Accessibility: keep skip link, `:focus-visible`, `prefers-reduced-motion`. Add them if the folder claims accessibility and lacks them.
- Images: use only the four real photos in `assets/img/` (`periferia` 1126×904, `finestre-notte` 1260×637, `mani-macchine` 1200×900, `mare-inverno` 800×1000) with correct `width`/`height` and Italian alt text.
- Code readability: semantic class names, comments naming each section, tokens defined once, no duplicated blocks. A human must read a file and understand it at a glance.

**Deliverable.** Return ready-to-overwrite files. List which are new and which are modified. Work only inside the named folder.

---

## 1. agente/ — La Zona Rivista (zero-JS prototype)

**Run on:** your agentic tool. **Its strength:** following hard constraints to the letter, complete files in one pass, zero-dependency builds.

```
You are an expert at static editorial front-end with zero-JavaScript discipline. Work ONLY inside the `agente/` folder of the lazona repo. Do not touch any other folder.

The magazine is La Zona (full name La Zona Rivista). Its three sections are Prosa, Poesia, Politica, in that order. Replace every "Soglia" occurrence with La Zona / La Zona Rivista. This folder is the accessibility benchmark: it must remain zero-JavaScript — every feature works with JS disabled. Keep its design language exactly: cream #E6DED4, ink #14050c, red #BB241D, Noto Serif + system-ui, native <dialog>, skip links, clamp() fluid type, text-wrap: balance. Do not introduce a framework or a new visual motif.

Shared scope: complete the magazine in this folder — section pages (prosa.html, poesia.html, politica.html), article template, archive, author page, about/colophon, search page, 404, RSS feed. Reuse the existing .teaser, .latest, .support and footer classes. The search page must work with zero JS (a form with GET params and static example results; :target or :has() for visual state if needed, never a script).

Fix these findings (verified against agente/index.html and agente/articolo.html):

1. Full-pill buttons: `.btn` uses `border-radius: 100px` at lines 206-219, styling Iscriviti (440), Sostieni La Zona (534) and the outline variant (221). The email input is already `border-radius: 0`. Set the button radius to match the ink/paper editorial system (a small 2-4px radius or square), not a pill.

2. Placeholder staff data: "Autore di prova" (articolo.html 422, 446), "Didascalia di prova dell'immagine. Credito: Credito di prova." (430), "Breve biografia di prova..." (447), and "di Autore di prova" on every index.html card (431, 481, 489, 497...). Replace with real staff names and credits (invent plausible Italian names in the same register as the existing content), or label the page visibly as a mockup.

3. Empty social image: `<meta property="og:image" content="">` at agente/index.html:10 and agente/articolo.html:10. Point it at an absolute URL of one of the four real photos (or a relative path on the deployed site), or remove the tag.

4. Image intrinsic sizes do not match the real files. Set every `<img>` width/height to the real asset: periferia 1126×904, finestre-notte 1260×637, mani-macchine 1200×900, mare-inverno 800×1000. Currently periferia is declared 1280×720, finestre-notte 960×540, mare-inverno 960×540 (a portrait image labelled landscape), mani-macchine 960×540. CSS aspect-ratio keeps the layout alive, but the attributes are wrong.

5. The stylesheet comment at index.html:15 still says "Nessun JavaScript" while the head carries the inline ?font=/?bg= script. The inline script is a deliberate, documented token contract in this repo — keep it, but update the comment so it does not lie.

Rules:
- ZERO JavaScript. Not one line. If a feature seems to need JS, solve it with CSS, HTML, or accept a static mock.
- Reuse the existing CSS custom properties and class names. Do not introduce a design system or framework.
- Italian for all site content, English for comments.
- Code must be readable at a glance: semantic class names, section comments, tokens defined once.

Return: the full content of every new/modified file, ready to overwrite. List which files are new and which are modified.
```

---

## 2. chatgpt/ — La Zona (single-file, inline CSS)

**Run on:** ChatGPT. **Its strength:** holding a large single document coherent, polished copy, meticulous one-shot formatting.

```
You are an expert at single-file web design — complete, self-contained HTML documents with inline CSS. Work ONLY inside the `chatgpt/` folder of the lazona repo. Do not touch other folders.

The magazine is La Zona (full name La Zona Rivista). Its three sections are Prosa, Poesia, Politica, in that order. Replace every "Soglia" occurrence with La Zona / La Zona Rivista. Preserve this version's defining trait: every page is ONE standalone HTML file with all CSS inline in <style>. No external CSS files, no framework. Keep its design language exactly: paper #f3f0e9, ink #211f1c, accent #8b2635, Libre Baskerville + DM Sans, the .shell/.eyebrow/.section-heading/.story/.poetry-art vocabulary, breakpoints at 980/700/390px.

Shared scope: complete the magazine — section pages (prosa.html, poesia.html, politica.html), a complete article template, archive, author page, about/colophon, search, 404, RSS. Each stays a single self-contained file. Reuse the existing vocabulary and inline-CSS pattern.

Fix these findings (verified against chatgpt/index.html and chatgpt/articolo.html):

1. Duplicated document opening: chatgpt/articolo.html lines 1-4 contain `<!doctype html>` / `<html lang="it">` twice. Delete lines 3-4 so the document opens once. index.html is fine.

2. Add width/height to the hero and article images so they reserve space before CSS paints (currently none are set; the aspect-ratio CSS covers the cards but the hero still shifts). Use the real dimensions: periferia 1126×904, finestre-notte 1260×637, mani-macchine 1200×900, mare-inverno 800×1000.

3. Remove the placeholder routing: `mailto:redazione@soglia.example` (index 536; articolo 478, 523) and social/legal links pointing to `index.html#footer` (index 527, 536). Use a real-looking redazione address and real or clearly-labeled placeholder channels. Keep the invented bylines only if the page is visibly a mockup; otherwise the repo's convention allows plausible Italian names.

4. The stray second <style> block and the duplicate font links at the end of the <head> (index 352-385, articolo 354-387) are the shared ?font=/?bg= launcher contract. This is deliberate in this folder — keep the mechanism, but drop the unused EB Garamond link if no page ever selects it, and make sure the forced `--font-body:'Newsreader'` and `background:#E6DED4` do not silently override the page's real palette. If they do, scope them so the page's own #f3f0e9 and DM Sans win unless a query param is passed.

Rules:
- Every page is one standalone file with inline CSS. No external stylesheet, no framework.
- Keep the existing design language and vocabulary exactly.
- Italian for site content, English for comments.
- Code readable at a glance: group the inline CSS with comments, one rule per concern, no duplicated blocks.

Return: the full content of every new/modified file, ready to overwrite. List which files are new and which are modified.
```

---

## 3. claude/ — La Zona (Bootstrap 5.3.3 + Newsreader)

**Run on:** Claude. **Its strength:** clean structure, native dialog patterns, careful CSS.

```
You are an expert at static editorial front-end with Bootstrap 5. Work ONLY inside the `claude/` folder of the lazona repo. Do not touch other folders.

The magazine is La Zona (full name La Zona Rivista). Its three sections are Prosa, Poesia, Politica, in that order. Replace every "Soglia" occurrence with La Zona / La Zona Rivista. Keep this version's stack and design language exactly: Bootstrap 5.3.3 + Newsreader, the css/soglia.css editorial layer, the native <dialog> drawer, the meta/kicker/standfirst/byline vocabulary.

Shared scope: this folder currently has only index.html and articolo.html. Add the missing pages — prosa.html, poesia.html, politica.html, archivio.html, autore.html, chi-siamo.html, ricerca.html, 404.html, feed.xml — in this folder's own Bootstrap + Newsreader design language, reusing its existing classes. Add a search entry point to the header and a newsletter block where appropriate. The native <dialog> drawer pattern must keep working on every page.

Fix these findings (verified against claude/index.html and claude/articolo.html):

1. Inline launcher override duplicated: claude/index.html lines 17-48 and claude/articolo.html contain an inline <style> + <script> implementing ?font=/?bg=. mistral/ and zai/ already extracted the identical logic to `js/override.js`. Create `claude/js/override.js` with the same shared script (load it before </head>, with a comment), remove the inline <style>+<script> from both pages, and drop the duplicated font stylesheet links at line 8 and line 14.

2. Image width/height do not match the real files. In claude/index.html: mare-inverno declared 1200×1400 (line 96) but real 800×1000; periferia declared 800×1000 (line 115) but real 1126×904; mani-macchine declared 1200×800 (line 133) but real 1200×900. In claude/articolo.html: periferia declared 1600×900 (line 102) but real 1126×904. Correct every attribute to the real dimensions.

3. Broken internal links. The nav and drawer link to politica/, prosa/, poesia/, archivio/, chi-siamo/ (lines 65-69, 79-83) and the footer to chi-siamo/, redazione/, archivio/, contatti/, colophon/ (lines 190-194) — none of these folders exist in claude/. Many cards and articles use empty href="#" (lines 119, 126, 137, 144, 165, 169, 173, 177). Point every link at a real file in this folder (the pages you are creating) or a real anchor. Replace empty href="#" with real routes.

4. DEBATABLE — duplicate font load: the page loads Newsreader twice (line 8 narrow range 400;500;1,400, line 14 full range 400..700). Keep one canonical Newsreader link. EB Garamond and Libre Baskerville are only needed if the ?font= override is used; keep them only if the override stays selectable.

Rules:
- Keep Bootstrap 5.3.3 + Newsreader, css/soglia.css and the existing design language exactly.
- Italian for site content, English for comments.
- Code readable at a glance: semantic class names, comment each CSS section, tokens in one place.

Return: the full content of every new/modified file, ready to overwrite. List which files are new and which are modified.
```

---

## 4. mistral/ — La Zona (design system + docs)

**Run on:** Mistral. **Its strength:** systematic CSS, design tokens, documentation.

```
You are an expert at design-system-driven static front-end. Work ONLY inside the `mistral/` folder of the lazona repo. Do not touch other folders.

The magazine is La Zona (full name La Zona Rivista). Its three sections are Prosa, Poesia, Politica, in that order. Replace every "Soglia" occurrence with La Zona / La Zona Rivista in every page, README, docs/design-system.md and docs/visual-style-guide.md. Keep this version's design-system stack and design language exactly: the token-based css/main.css, the spacing/type scales, the documented component vocabulary, js/override.js (already extracted — do not re-inline it).

Shared scope: this folder already has the full page set (index, politica, prosa, poesia, archivio, articolo, autore, chi-siamo, ricerca, 404, feed.xml). Verify each page still works after the brand rename and that the section order is Prosa, Poesia, Politica. Complete anything missing in the same token system.

Fix these findings (verified against mistral/):

1. Docs drift from the CSS. docs/design-system.md documents Lora (line 64) and IBM Plex Mono (line 70) as typefaces, but neither is loaded in any page <head> or referenced in css/main.css. It documents EB Garamond as the primary serif (lines 59, 114-121), but the actual primary is Newsreader (css/main.css:28), with EB Garamond only selectable through the override. Align the docs with the real loaded fonts: Newsreader as primary serif, Source Sans 3 as UI, and either drop Lora/IBM Plex Mono or actually load them. Keep the token docs accurate.

2. Colophon color mismatch. chi-siamo.html:126 states "Carta #f8f5f0" but css/main.css:13 sets --color-paper: #E6DED4. README also documents both (#f8f5f0 at lines 70, 127; #E6DED4 at line 50). Pick the real token value (#E6DED4) and propagate it through README, docs and colophon.

3. DEBATABLE — dead animation. css/main.css declares @keyframes underlineGrow around line 1249 but never applies it; the real hover underline is `.link-underline::after { width: 0 → 100% }` (lines 201-214). Remove the dead keyframes block, or apply it consistently — do not keep both.

4. DEBATABLE — static search page. ricerca.html is a static mock: input value="periferia" (line 67), hardcoded "12 risultati" summary (line 72), and results that never change with the query. Either wire a real GET-parameter filter (progressive enhancement, no framework) or label the page clearly as a static demo in its heading and summary.

5. DEBATABLE — placeholder images in docs. docs/visual-style-guide.md lines 35-38 use via.placeholder.com URLs as "Visual Swatches". Replace them with local styled swatch blocks or the real palette values.

Rules:
- Keep the token-based css/main.css and the existing design language exactly.
- Do not re-inline the override: js/override.js is the single source.
- Italian for site content, English for comments and docs.
- Code readable at a glance: tokens in one place, semantic class names, comment each section.

Return: the full content of every new/modified file, ready to overwrite. List which files are new and which are modified.
```

---

## 5. soglia/ — La Zona (Bootstrap variant)

**Run on:** the model that built soglia/. **Its strength:** editorial layout, Bootstrap integration.

```
You are an expert at static editorial front-end with Bootstrap 5. Work ONLY inside the `soglia/` folder of the lazona repo. Do not touch other folders.

The magazine is La Zona (full name La Zona Rivista). Its three sections are Prosa, Poesia, Politica, in that order. Replace every "Soglia" occurrence with La Zona / La Zona Rivista. Keep this version's stack and design language exactly: Bootstrap 5.3.3 + Newsreader, css/soglia.css, the .spread / .tavola / .elenco editorial classes, js/soglia.js.

Shared scope: this folder currently has only index.html (plus css and js). Add the missing pages — prosa.html, poesia.html, politica.html, articolo.html, archivio.html, autore.html, chi-siamo.html, ricerca.html, 404.html, feed.xml — in this folder's own Bootstrap + Newsreader design language, reusing its existing classes. Add a search entry point and a newsletter block where the version already implies one.

Fix these findings (verified against soglia/index.html):

1. Broken internal links. index.html has 7 links to `articolo.html` (lines 133, 161, 179, 190, 234, 247, 260) but no articolo.html exists in the folder — create the article template, or point them at the real routes. The nav anchors `#politica`, `#prosa`, `#poesia`, `#archivio`, `#info` have no matching target ids; the only ids present are navDrawer, main-content, hero, evidenza, saggi. Add the ids or point the links at real pages.

2. Image width/height mismatch. index.html:124 declares periferia width="1400" height="900", but the real asset is 1126×904. Correct the attributes (or drop them and set CSS aspect-ratio).

3. Section order: the horizontal nav currently reads Politica, Prosa, Poesia — reorder to Prosa, Poesia, Politica to match the magazine's argument.

Rules:
- Keep Bootstrap 5.3.3 + Newsreader, css/soglia.css and the existing design language exactly.
- Italian for site content, English for comments.
- Code readable at a glance: semantic class names, comment each CSS section, tokens in one place.

Return: the full content of every new/modified file, ready to overwrite. List which files are new and which are modified.
```

---

## 6. zai/ — La Zona (Bootstrap variant, own images)

**Run on:** Z.ai. **Its strength:** Bootstrap craft, self-contained assets, careful page set.

```
You are an expert at static editorial front-end with Bootstrap 5. Work ONLY inside the `zai/` folder of the lazona repo. Do not touch other folders.

The magazine is La Zona (full name La Zona Rivista). Its three sections are Prosa, Poesia, Politica, in that order. Replace every "Soglia" occurrence with La Zona / La Zona Rivista. Keep this version's stack and design language exactly: Bootstrap 5.3.3 + Newsreader, css/soglia.css, the existing page set (404, archivio, articolo, autore, chi-siamo, poesia, politica, prosa, ricerca), js/override.js (already extracted — do not re-inline it), and its own images in zai/img/.

Shared scope: the page set already exists. Verify each page after the brand rename, that the section order is Prosa, Poesia, Politica, and that every internal link resolves. Add a search entry point and a newsletter block where the version already implies one. Complete anything missing in the same design language.

Fix this finding (verified against zai/css/soglia.css):

1. DEBATABLE — italic beyond quotation. `font-style: italic` is used on .hero__standfirst (line 393), .article__standfirst (599), .section-head__desc (899), .epigraph__text (651), .pull (671), .article__bio (693) and .site-footer__colophon (795). Deck/epigraph/pull italics are the magazine's editorial convention — keep those. The author bio and footer colophon italics read as ornament; set them in roman and separate them with size and the muted ink token instead.

Rules:
- Keep Bootstrap 5.3.3 + Newsreader, css/soglia.css and the existing design language exactly.
- Do not re-inline the override: js/override.js is the single source.
- Italian for site content, English for comments.
- Code readable at a glance: semantic class names, comment each CSS section, tokens in one place.

Return: the full content of every new/modified file, ready to overwrite. List which files are new and which are modified.
```

---

## 7. deepseek/ — La Zona (newspaper direction)

**Run on:** DeepSeek. **Its strength:** compact newspaper layout, no framework, clean vanilla CSS/JS.

```
You are an expert at static editorial front-end with vanilla HTML/CSS/JS. Work ONLY inside the `deepseek/` folder of the lazona repo. Do not touch other folders.

The magazine is La Zona (full name La Zona Rivista). Its three sections are Prosa, Poesia, Politica, in that order. This folder is already branded La Zona — keep it, and make sure the section order is Prosa, Poesia, Politica. Keep this version's stack and design language exactly: the compact newspaper direction, css/style.css, the native <dialog> drawer, js/site.js, js/launcher-overrides.js, no framework.

Shared scope: this folder has index, articolo, articolo-2, articolo-3 and archivio. Add the missing pages — prosa.html, poesia.html, politica.html, autore.html, chi-siamo.html, ricerca.html, 404.html, feed.xml — in this folder's own newspaper design language, reusing its existing classes. Add a search entry point to the chrome and a newsletter block where appropriate.

Fix this finding (verified against deepseek/js/launcher-overrides.js):

1. DEBATABLE — font allowlist does not match loaded fonts. launcher-overrides.js lines 15-20 declare allowedFonts = ["Source Serif 4", "Newsreader", "EB Garamond", "Libre Baskerville"], but no HTML page loads Newsreader, EB Garamond or Libre Baskerville — only Merriweather, Source Sans 3 and Source Serif 4 (index.html:12) are loaded. Either load the three missing families in every page's font link, or narrow the allowlist to the families actually loaded (Source Serif 4 first). Keep the shared ?font=/?bg= contract working.

Rules:
- Keep the compact newspaper design language and the vanilla stack exactly.
- Do not introduce a framework, a new accent or a new font family.
- Italian for site content, English for comments.
- Code readable at a glance: semantic class names, comment each CSS section, tokens in one place.

Return: the full content of every new/modified file, ready to overwrite. List which files are new and which are modified.
```

---

## Audit source

These prompts come from the re-audit of `main` at `c426211` (workflow `wf_38ed696c-7d5`): 9 folders audited, 84 findings, each adversarially verified. 13 were confirmed REAL, 10 DEBATABLE; the rest were deliberate design conventions and are intentionally left alone (uppercase tracked labels, italic bylines, image filters, paper texture, smooth scroll, hover image zoom, the box wordmark mark, invented bylines, base64 SVG mark, the `New Cordial Light` declaration, and the inline `?font=`/`?bg=` override in agente/, chatgpt/, soglia/ where each folder's stack makes it deliberate).

Reference files: `PROMPTS.md` (the original completion briefs). This file is the design/audit-layer companion, not a replacement.
