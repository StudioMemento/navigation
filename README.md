# Memento Design Studio · R84

Il progetto contiene il sito statico per Vercel. La cartella `public/` è già pronta per la distribuzione.

## Avvio locale

Con Node.js 22.12 o successivo nella serie 22, oppure Node.js 24, esegui questi comandi dalla cartella che contiene `vercel.json`.

```sh
npm ci
npm run dev
```

Apri `http://localhost:5173/portfolio`. Con `npm run build` il generatore aggiorna le pagine e controlla i riferimenti alle risorse. `npm run preview` serve la build. Su Vercel la directory di output è `public/`.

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
