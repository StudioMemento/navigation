# Memento Design Studio · R64

Il fondo comune riprende la griglia di glifi della R54, il suo movimento e la sfumatura sui margini. La Home usa il proprio atlante di glifi. Con movimento ridotto il sito mostra la trama SVG statica.

I dettagli dei servizi mostrano la fotografia a colori a tutta tab. `python3 scripts/render-detail-diffusion.py` rigenera con Pillow le inquadrature panoramiche e le versioni leggere per la sfocatura progressiva sotto il testo. I file già esportati sono inclusi nella build.

La R63 integra lo Studio 3D V12.1 e 53 fotografie di Home, LevelUp, Start e Ready to Start. Le pagine caricano i WebP in `public/assets/campaign-r63/`. I 74 master PNG, incluse le composizioni dedicate al tablet e al telefono, sono in `sources/campaign-r63/`. Per aggiornare le immagini dai pacchetti originali con `Indice.csv`, esegui `python3 scripts/render-campaign.py Memento-Home-e-Ready.zip Memento-LevelUp.zip Memento-Start.zip` dalla cartella del progetto con i tre pacchetti a disposizione.

## Avvio e deploy

1. Estrai lo ZIP. Apri la directory che contiene questo file e `vercel.json`.
2. Con Node.js 22 o 24 esegui `npm run dev`. Il sito risponde su `http://localhost:5173/`.
3. Esegui `npm run build` dopo aver modificato testi, immagini o dati fiscali. `npm run preview` serve il risultato. La configurazione Vercel esegue la stessa build e distribuisce `public/`.

## Prima della pubblicazione

- I dati fiscali dei footer sono in `templates/legal.mjs`. La configurazione della Home resta in `templates/dati-legali.json`. Le informative specifiche di Servizi sono in `templates/services-legal.mjs`. Gli adempimenti per il sito pubblico sono in [DATI_LEGALI.md](DATI_LEGALI.md).
- Le composizioni dei sei bundle provengono dagli ID dei servizi collegati nel catalogo. Aggiorna questi riferimenti quando cambia l’offerta commerciale.

## Contenuti e componenti

| Area | Dove intervenire |
| --- | --- |
| Navigazione e caroselli | `templates/home-config.mjs`, `public/js/slider.mjs`, `public/js/effects/deck-pose.mjs` e `public/visuals.css`. La rotella e il trackpad della Home sono in `public/js/home-wheel.mjs`, hover e movimento dei glifi sono in `public/js/effects/glyph-field.mjs`, le onde della Home in `public/js/effects/home-glyph-motion.mjs` e la distorsione al tocco delle pagine interne in `public/js/effects/glyph-distortion.mjs`. |
| Immagini Home | I cinque soggetti in `sources/campaign-r63/home-ready/` hanno ciascuno tre composizioni per desktop, tablet e telefono. `templates/home-config.mjs` associa le descrizioni alle cinque destinazioni. |
| Servizi | `public/services/src/content.js` raccoglie le 46 voci, le consegne, gli inviti al contatto e le inclusioni dei 6 bundle. `python3 scripts/render-service-slides.py` rigenera con Pillow e NumPy le sfumature laterali e la diffusione delle foto a partire dalle copertine del catalogo. |
| Portfolio | La pagina temporanea è in `templates/projects.html` e lo stile in `public/portfolio.css`. Le schede e i media verranno reintegrati nella fase dedicata. |
| LevelUp | Le fotografie sono in `sources/campaign-r63/levelup/`. I sei domini, le undici esperienze, i confronti Auren, Pizzeria Via Roma e MementoSL e i contenuti dei tre popup si aggiornano in `public/levelup/src/content.js`. |
| Start e contatti | I master di Start sono in `sources/start-r64/`, con la foto originale dell’ingresso e il panorama. La pagina usa i tagli WebP in `public/start/assets/r64/`. I recapiti e i testi delle FAQ provengono da `templates/start.json`. |
| Studio3D | La scena V12.1 e le licenze sono in `public/studio/app/`. In Esterno trascina per orbitare di 200° complessivi, usa la rotella o il pinch per lo zoom. In Interno cammina con la levetta o con W, A, S e D e trascina per guardarti attorno. Seleziona di nuovo la vista attiva per tornare alla posizione iniziale. La levetta è in `public/studio/joystick.mjs`. |

Il Portfolio è accessibile da `/portfolio`. I vecchi percorsi di dettaglio `/projects/progetto/…` e `/portfolio/progetto/…` riportano alla pagina temporanea. Le demo accessibili da LevelUp appartengono alla rispettiva sezione.
