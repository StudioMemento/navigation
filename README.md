# Memento Design Studio · R84

Il progetto contiene il sito statico per Vercel. I sorgenti pubblici sono in `public/`; la build li copia in `dist/`, che è la cartella pubblicata da Vercel.

## Avvio locale

Con Node.js 22.12 o successivo nella serie 22, oppure Node.js 24, esegui questi comandi dalla cartella che contiene `vercel.json`.

```sh
npm ci
npm run dev
```

Apri `http://localhost:5173/portfolio`. Con `npm run build` il generatore aggiorna le pagine e controlla i riferimenti alle risorse. `npm run preview` serve la build. Su Vercel la directory di output è `dist/` (generata dalla build, non va modificata a mano).

Le destinazioni della navbar sono in `templates/home-config.mjs`, le cinque icone in `public/navigation/` e lo stile dei box in `public/visuals.css`.

## Contenuti

| Area | File e cartelle |
| --- | --- |
| Cookie, Privacy e Note legali | Testi e struttura in `templates/legal.mjs`, anagrafiche in `templates/dati-legali.json`, recapiti in `templates/start.json`, stile in `public/legal.css`. |
| Home e navigazione | Destinazioni in `templates/home-config.mjs`, fotografie in `public/assets/home/`, glifi e icone in `public/navigation/`. |
| Ready to Start | Fotografia e varianti responsive in `public/assets/ready/`, componente in `templates/ready-card.mjs`, bordo elettrico in `public/js/effects/ready-electric-shaders.mjs`. |
| Servizi | Catalogo in `public/services/src/content.js`. Ogni servizio o bundle ha una propria cartella in `public/services/assets/`, con le immagini delle schede, le miniature e le varianti per il carosello. |
| Portfolio | Griglia e popup in `public/projects/`. Ogni scheda ha un file in `dati/` e una cartella in `assets/` per copertine responsive, galleria e documenti. |
| LevelUp | Esperienze, confronti e percorsi in `public/levelup/src/content.js`. Le tre coppie di fotografie dei confronti sono in `public/levelup/assets/vision/`. Ogni coppia serve tutti i formati. |
| Start | Recapiti e FAQ in `templates/start.json`. Le immagini sono in `public/start/assets/contatti/`, `faq/` e `ingresso/`. |
| Studio 3D | Visore, modelli compressi e texture in `public/studio/app/`. |

Ogni servizio e ogni bundle ha una pagina indicizzabile in `/services/servizio/<id>/` e `/services/bundle/<id>/`, generata da `templates/service-page.mjs` con lo stesso contenuto del popup. Dal catalogo il clic normale apre ancora il popup, mentre il link diretto, la condivisione e i crawler ricevono la pagina completa. I dati strutturati schema.org sono in `templates/structured-data.mjs` e leggono recapiti e orari da `templates/start.json`.

La pagina `/legal` raccoglie le informative e i dati fiscali. I footer di Servizi, Portfolio, LevelUp, Start e 404 collegano le singole sezioni. La build genera anche i reindirizzamenti delle schede Servizi, così i collegamenti diretti continuano ad aprire il dettaglio corretto.

## Versione inglese (DEF2)

Il sito è bilingue: l'italiano resta la fonte, l'inglese vive sotto `/en/` con gli stessi file condivisi (immagini, script, stili).

- `node scripts/build.mjs` genera i dizionari, costruisce prima l'italiano e poi l'inglese (`public/en/`), quindi scrive la sitemap bilingue (con `hreflang` it/en/x-default), `robots.txt` e controlla le risorse.
- Le traduzioni stanno in `i18n/en/`:
  - `services.json`, `levelup.json`, `projects.json`: contenuti di catalogo, Level Up e schede Portfolio (chiave = testo italiano, valore = testo inglese; i titoli su più righe usano `\n`).
  - `ui.json`: testi dell'interfaccia usati dagli script (`t('…')`).
  - `pages.json`: testi fissi delle pagine (template, note legali, contatti).
  - `names.json`: nomi propri che restano uguali; `patterns.json`: etichette composte (es. "Apri progetto X").
- Non modificare a mano i file `strings-en.js`: sono generati da `scripts/i18n.mjs`.
- Se un testo italiano nuovo non ha traduzione, la build lo elenca alla fine ("Testi senza traduzione"): basta aggiungerlo al JSON giusto e rilanciare la build. La pagina inglese intanto mostra il testo italiano.
- Il toggle IT/EN è in alto a destra su ogni pagina; mantiene il progetto o il servizio aperto quando si cambia lingua.

## Performance e mobile (DEF3, Sprint 2)

- Intro: le superfici partono da opacità 0,01 (non 0), così l'LCP non aspetta l'animazione.
- `scripts/module-preload.mjs`: la build aggiunge a ogni pagina i `<link rel="modulepreload">` di tutto il grafo degli import (in inglese anche i dizionari). `document-input.js` è in `defer`; il flag dell'intro è un piccolo script inline nell'`<head>`.
- Studio: foto-poster durante il caricamento. Su telefoni, dispositivi con poca memoria e risparmio dati il modello (circa 5 MB) parte solo con il pulsante "Esplora lo studio in 3D", e le texture arrivano nelle copie `surface-…-2048.webp` (circa 1 MB in tutto invece di 22 MB). Il preload del modello vale solo per desktop.
- Cache (`vercel.json`): un anno `immutable` per i file con hash nel nome (texture dello Studio, chunk, font); un giorno + stale-while-revalidate per `.glb`, `.gz`, `.bin`, `.wasm`, video, PDF e immagini.
- Font: `InterVariable-<hash>.woff2` è un subset (stessi caratteri e assi, solo le funzioni tipografiche usate): da 98 a 62 KB. Se cambiate font, rigenerate il nome con l'hash.
- Carosello Home e slider: subito solo la slide in primo piano; le vicine dopo il caricamento della pagina.
- Dock con il nome delle sezioni (sempre visibile su touch, al passaggio del mouse su desktop); testi informativi ad almeno 11–12 px e frecce e pallini dei caroselli a 44 px su mobile.

## Sprint 3 (DEF4)

- **Indirizzi**: tutte le pagine finiscono con lo slash (`/portfolio/`, `/legal/`); `vercel.json` ha `trailingSlash: true` e i redirect permanenti dai vecchi indirizzi (`/projects`, `/memento`, `/portfolio/progetto/<id>`), anche per `/en/`.
- **Casi studio**: ogni progetto ha una pagina `/portfolio/<id>/` (e `/en/portfolio/<id>/`) generata da `templates/project-page.mjs`, con JSON-LD CreativeWork e breadcrumb. Testo e immagini vengono da `public/projects/dati/<id>.json`; per un racconto più lungo si possono aggiungere i campi facoltativi `need`, `work` e `delivered` (testo in italiano; la traduzione va in `i18n/en/projects.json`).
- **Immagini di condivisione**: JPEG 1200×630 in `public/assets/og/` per ogni pagina, servizio, bundle e progetto, con meta og/twitter da `templates/sharing.mjs`. Dopo aver cambiato copertine o titoli: `node scripts/og-sources.mjs > .build/og-sources.json && python3 scripts/og-images.py` (serve Python con Pillow).
- **Design token**: colori, font, angolo tagliato, curve, durate e scala z-index sono in `:root` di `public/site.css` (`--color-*`, `--font-sans`, `--radius-cut`, `--ease-out`, `--dur-*`, `--z-*`). I fogli delle singole sezioni usano alias di questi valori.
- **Un solo H1**: Legal, LevelUp e Start hanno un H1 con il testo una sola volta; le versioni a due righe per telefono sono copie decorative `aria-hidden`.
- **Nomi con hash**: `scripts/fingerprint.mjs` copia `public/` in `dist/` e rinomina ogni `.js/.mjs/.css` in `nome.<hash>.ext` aggiornando import, worker, `<script>` e `<link>`. Questi file hanno cache di un anno (`immutable`); le pagine HTML restano sempre fresche.
- **Sicurezza**: `vercel.json` imposta una Content-Security-Policy con `script-src` (solo file del sito, lo script inline dell'intro tramite hash e WebAssembly), `frame-ancestors 'self'`, `frame-src` limitato agli host usati (sito, *.vercel.app, Sketchfab, YouTube nocookie) e `Permissions-Policy`. Se cambi lo script inline nei template, la build si ferma e indica l'hash da aggiungere a `script-src`. Il visore 3D (`/projects/viewer/`) non ha `script-src` perché carica model-viewer da mementodev.vercel.app.
- **Movimento ridotto**: con "riduci movimento" attivo la luce della home non segue il puntatore e animazioni e transizioni vengono azzerate.
- `npm run preview` serve `dist/` con gli stessi header di `vercel.json`, così CSP e cache si provano in locale.

## Sistema unico (DEF5)

- **Token** in `:root` di `public/site.css`: palette (`--color-*`, ogni colore piatto del sito è uno di questi), pesi e tracking (`--weight-*`, `--tracking-*`), dimensioni del testo di interfaccia (`--text-xs` … `--text-lg`), durate (`--dur-fast/base/slow`), curva `--ease-out` e livelli (`--z-*`). I colori dentro i gradienti dei materiali (vetro, metallo) restano scritti a mano.
- **Breakpoint**: definiti una volta come `@custom-media` in cima a `site.css` (`--phone`, `--small-phone`, `--desktop`, `--reduced-motion`, `--forced-colors`, `--fine-hover`, `--touch`, …) e usati come `@media (--phone)`. La build li espande in `dist/`. Gli script usano gli stessi valori da `public/js/media.mjs` (`matchMedia(MEDIA.phone)`).
- **Titoli di sezione**: classe `.mm-section-title` dentro `.mm-section-heading`, testo normale nel template (si traduce come gli altri testi). `public/js/section-title.mjs` lo dispone in maiuscolo sottile spaziato su tutta la larghezza e lo spezza su due righe sul telefono quando le lettere diventerebbero troppo piccole. Usato da Servizi, LevelUp e Contatti.
- **Componenti**: `.mm-button` (e `.mm-button.is-quiet`) per le call to action, `.mm-eyebrow` per le etichette sopra i titoli, `.skip-link` unico in `site.css`.
- **Effetti**: tutte le superfici `.mm-tab` sono in bianco e nero a riposo e prendono colore sotto il puntatore, Contatti compresi. Per lasciare un'immagine a colori aggiungi la classe `mm-true-colour`.
- **Niente `<base href>`**: Servizi, Start e LevelUp sono scritti con indirizzi relativi alla loro cartella; la build li riscrive per intero (`scripts/absolute-urls.mjs`). Gli script di Servizi usano indirizzi completi (`/services/assets/…`).
- **Slot dei template**: `<!--nome-->` riempiti con `fill()` e inserimenti con `insert()` in `scripts/build-site.mjs`; se un template perde uno slot la build si ferma con il nome mancante.

## Palette ambra (DEF7)

- **Una sola rampa** in `public/site.css`: `--amber-50` … `--amber-950` (OKLCH, tinta 48–58°, croma massima; base `--amber-500 #ff8210`). Niente salmone (sotto 45°), niente giallo (sopra 62°), niente arancio spento.
- **Ruoli**: `--accent` (500, glow e VFX), `--accent-strong` (600), `--accent-text` (400, eyebrow e link), `--accent-hover` (300, unico hover), `--accent-active` (200, voce attiva), `--accent-quiet-bg`/`--accent-quiet-ink` (800/50, chip attivi), `--accent-focus` (400). Usa i ruoli, non i gradini.
- Gli effetti (edge glow, glyph, filamento Ready, shader) usano gli stessi valori della rampa; lo shader del Ready legge `--memento-orange`.
- Restano fuori: carta e inchiostro della FAQ di Start e i materiali delle scene dello Studio 3D.

## DEF8

- **Sfondo unico a più strati** (DEF12): una sola combinazione di glifi su un'unica griglia, un solo canvas e un solo orologio. Il muro (`glyph-field.mjs`) è lo strato 0; i posti vuoti della stessa griglia appartengono a due strati più profondi (`STRATA` in `glyph-cells.mjs`: disegnati più piccoli e più tenui nella propria cella, nessuna sovrapposizione). Ogni glifo acceso, su qualsiasi strato, è una cella dello stesso campo: decodifica, colore, luce e dissolvenza hanno le stesse proprietà ovunque. `neon-depth.mjs` contiene solo le reazioni (hover irregolare, reazione a catena a click/tocco e impulsi, eco negli strati profondi, easter egg "memento"/5 tocchi) ed è eseguito nel tick del muro (`handle.tick`). Uguale su tutte le pagine, Home compresa; sfuma verso il contenuto con la maschera del margine; niente parallasse. Corretto in DEF12: in DEF10–11 il muro finiva per disegnare sul canvas degli strati, che lo cancellava a ogni frame (artefatti e scatti).
- **Motore unico del glow** (DEF11): `js/effects/glow-response.mjs` dà portata, raggio di prossimità e curve non lineari in pixel di schermo sia ai bordi delle card (`edge-light.mjs`) sia ai bordi del deck della Home (`home-lighting.mjs`). LevelUp: `.steps-sticky` ha 36px di margine laterale (`--carousel-bleed-inline`) perché il glow non venga tagliato.
- **Token comuni** (DEF13): in `visuals.css` `--chevron-nav-size`/`--chevron-nav-gap` (frecce di caroselli e gallerie: stessa dimensione e stessa distanza dal contenuto), `--chevron-corner-size` (freccia diagonale nell'angolo delle card), `--carousel-bleed-*` a 48px, `--dither-ground` (fondo con rumore ±4 livelli usato da tutte le dissolvenze verso il fondo, niente banding). Le slide laterali visibili ricevono anche loro il glow all'hover (`acceptsLight`). Galleria progetto: lo stage è sempre largo quanto il contenuto, l'altezza è limitata a 88svh.
- **Edge glow** (DEF9): alone più ampio e curva non lineare, ogni card con portata e luccichio suoi; i caroselli hanno 36px di margine sopra e sotto (`--carousel-bleed-*`) perché la luce non venga tagliata.
- **Ready to start**: `.mm-ready-sweep`, fascia di quadratini ambra che attraversa la card in loop a riposo; sparisce sotto il puntatore.
- **Chevron**: `chevronMark('diagonal', …)` aggiunge un alone ambra (`.mm-chevron-glow`) accanto alla chevron mascherata; i pulsanti freccia hanno un drop-shadow.
- **Lingua**: piastra con tagli sotto il logotipo; `site.mjs` la fa salire e sparire al primo scroll della pagina.
