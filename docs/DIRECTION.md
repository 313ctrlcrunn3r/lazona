# La Zona Rivista — Direzione frontend (lazona-sopra / lazona-sotto)

> Stato: poc completata e verificata in browser (desktop 1440px e mobile 390px), non ancora committata nella working tree ultimo fix; i tre commit banda sono sulla branch `feature/new-chapter`.
> Questo documento è il riferimento per la direzione nuova. Non è una policy di release: è una fotografia consapevole del perché la rivista è così fatta, e di cosa resta aperto.

## Obiettivo

Una **quarta direzione** per il frontend della rivista La Zona Rivista, costruita a partire dai pezzi specifici che gli amici/lettori hanno apprezzato nelle versioni precedenti:

- la **home degli agente**: griglia articoli ("In Evidenza", "Ultimi articoli") e **author-box** con kicker `L'autore`, nome, bio e link "Tutti gli articoli di …";
- la **pagina articolo di chatgpt**: layout a due colonne con **aside sticky a destra** ("Articoli correlati" + "Dallo stesso autore") e sfondo pagina delle sezioni;
- il **footer chatgpt**: banda scura `#14050c` con logo bianco epigrafe e colonne di link.

Nessun altro componente è importato: si mantiene la palette e la tipografia agente/chatgpt unificati, e le due varianti di header.

## Le due varianti

| | `lazona-sopra/` | `lazona-sotto/` |
|---|---|---|
| Logo band (3508×2480, orange) | **sopra** la nav | **sotto** la nav |
| Nav (sticky, top 0) | dopo il band | **first**, prima del band |

Entrambe contengono le stesse 11 pagine, byte-identical **tranne il blocco header**, e lo stesso `css/main.css`. Le due directory sono generate da uno scratch generator (`a generator script (not portable — reference only)`, non in repo, non portable tra sessioni): non ricostruire dallo script dopo fix manuali. Le pagine reali in repo sono la fonte di verità.

## Branding e ordine

- Logo = `Mark+Type_Orange_Header.png` (3508×2480, trasparente), band centrale.
- Footer = `Type_White_Epigrafe.png` (2542×914, trasparente) su fondo `#14050c`.
- Avatar = `Mark_black.png` (909×925), 48/72/120px, tutt'i `<img>` con `alt=""` decorativo. `Mark_white.png` esiste ma non è attualmente usato (serve per layout scuri/footer futuro).
- Sezioni **Prosa · Poesia · Politica**, in questo ordine. Archivio, autore, colofon, search, 404, e pagina-poesia inedita `poesia-niente-di-rotto.html` (first card della Poesia).
- La ricerca è un **icona SVG** (non una barra) collegata a `search.html`, etichettata come demo statica.
- **No RSS**, nessuna `feed.xml`.
- Root launcher `index.html` e le altre versioni (`agente/`, `chatgpt/`, `claude/`, `mistral/`, `zai/`, `deepseek/`, `soglia/`, `zona_old_test1/2`, `colori/`) sono **fuori scope** e non da toccare.

## Principi di design

- **Token:** cream `#E6DED4` (`--paper` / `--color-bg`), ink `#14050c` (`--ink`), text muted `#5A4E52`, red accent `#BB241D`, blue `#154492` per link/outlines, red-on-dark `#E5524B` (5.3:1 sul fondo scuro) per testo su banda scura.
- **Tipografia:** Newsreader per body e display (kept intentionally — "find other cool serif fonts" è lavoro futuro), system-ui per etichette/kicker uppercase. `--font-body` / `--font-display` / `--color-bg` come token CSS.
- **Header:** banda logo centrale + nav sticky `position: sticky; top: 0`. Nav verde fuori `<header>` per restare sticky; `nav-band` + `.nav-links` (desktop) + `.nav-menu` (dettagli mobile) con aria-current, 44px target.
- **Footer:** banda scura, logo bianco, colonne Sezioni / La rivista, `© 2026 …` + `redazione@lazonarivista.example`. Email è un placeholder di esempio.
- **Accessibilità:** skip-link come primo elemento, `lang="it"`, `:focus-visible` blu (o cream sul dark), `prefers-reduced-motion` guard, tutti gli `<img>` con `width`/`height` reali.
- **Una sola stylesheet per directory** (`css/main.css`), byte-identical nelle due varianti. Nessun CSS inline, nessun framework.
- **Copia:** plain copy in italiano, semantic class names, commenti che spiegano il **perché** e non il **cosa**. Nessun `?font=`/`?bg=` override (fuori scope).
- `scroll-padding-top: 120px` per non far passare il titolo sotto la nav sticky.

## Contenuto

11 pagine per variante:

| Pagina | Note |
|---|---|
| `index.html` | Home: lead (immagine + headline), "In Evidenza" (3 card), "Ultimi articoli" (4 card). |
| `article.html` | Layout a due colonne, sticky aside a destra ("Articoli correlati" + "Dallo stesso autore"), meta + avatar, prose + pullquote, tags + invito, **author-box agente** (`L'autore`, nome, bio, "Tutti gli articoli di …"). |
| `prosa.html` | Section grid (4 card), sortato per data. |
| `poesia.html` | Section grid; prima card = `poesia-niente-di-rotto.html`. |
| `poesia-niente-di-rotto.html` | Pagina del componimento: kicker, titolo, byline, `.poema` con `<br>` e stanze, nota finale. |
| `politica.html` | Section grid (4 card). |
| `archivio.html` | Gruppi per sezione, date decrescenti. |
| `autore.html` | Head con avatar 120px, bio, pubblicazioni. |
| `colophon.html` | Testo colofoniale (Direzione, Redazione, registrazione). |
| `search.html` | Demo statica, non wireata a risultati reali. |
| `404.html` | Etica "404" + link home. |

## Asset

| Path | Dimensione | Uso |
|---|---|---|
| `assets/img/logo/Mark+Type_Orange_Header.png` | 3508×2480 | Band logo grande (sopra o sotto la nav). |
| `assets/img/logo/Type_White_Epigrafe.png` | 2542×914 | Footer, logo bianco. |
| `assets/img/logo/Mark_black.png` | 909×925 | Avatar meta (48px), author-box (72px), avatar-lg (120px). |
| `assets/img/logo/Mark_white.png` | 909×925 | Avatar per layout scuri (non usato ancora). |
| `assets/img/periferia.jpg` | 1126×904 | Immagine lead + aside correlati. |
| `assets/img/finestre-notte.jpg` | 1260×637 | Card "In Evidenza" (Poesia). |
| `assets/img/mani-macchine.jpg` | 1200×900 | Card "In Evidenza" (Prosa). |
| `assets/img/mare-inverno.jpg` | 800×1000 | Card "In Evidenza" (Politica). |

## Issues aperte / da decidere

- **Author-box duplicata**: ogni `article.html` mostra Lorenzo Giusti come autore, anche dove il byline parla di un altro. Da sistemare o specificare come vogliamo gestirlo.
- **Adele Morabito** è un nome placeholder per la Poesia (preso da `zai/poesia.html`); da confermare con font originale / autore reale.
- **Search è demo statica**: non restituisce risultati reali, stessa convenzione di `mistral/`.
- **Sticky offset aside** (`top: 96px`) è stato verificato (non sovrappone la nav sticky) ma non è stato rivelato su tutti i browser.
- **Editorial**: frequenza (trimestrale vs semestrale?), meccanismo di supporto (la rivista non ha pubblicità), editore/indirizzo registrazione, anno di copyright.
- **Font**: il nome "New Cordial" non è incluso (no font file o licence); Newsreader tenuto per ora.
- **`HANDOFF.md`** non riflette più lo stato reale (è gitignored e git-ignored `/.env`, `/.playwright-mcp`, `/HANDOFF.md`). Da rigenerare o accettare.
- **Root launcher**: fuori scope, non toccare.

## Log commit (banda)

- `1eab705` — "Nuovo inizio" (banda folders + root launcher)
- `624ec94` — "again new version" (fix urgenti)
- `0c7441e` — UI review must/should (single column mobile, sticky nav, skip link, aria-current, real names, contrast)
- `e8c2db4` — add poem page to Poesia section (`poesia-niente-di-rotto.html`)

Fix manual non committato (in working tree): `.aside-story .k` → `display: block; margin-bottom: 6px` in `css/main.css` di entrambi i rami (kicker "PROSA" non più inline con il link).

## Cosa NON è (e non è un bug da riparare)

- Nessuna generazione di `feed.xml` / RSS.
- Nessun build script in-repo — il generator `a generator script (not portable — reference only)` è scratch.
- Nessun refactor dei folders `agente/`, `chatgpt/`, etc.
- Nessun deployment o CI: è una poc statica.
