# Memento Design Studio · R60

Il fondo dispone i glifi Memento su tre piani fissi per lato. Le pareti entrano nel margine interno e sfumano nel carbone. Piccole onde grigie attraversano un gruppo di glifi per volta. Il puntatore e il tap accendono la luce ambra e possono far decodificare la firma. I fondi statici per il movimento ridotto si rigenerano con `node scripts/render-depth-stills.mjs` (Inkscape e ImageMagick 7).

I dettagli dei servizi mostrano la fotografia a colori a tutta tab. `python3 scripts/render-detail-diffusion.py` rigenera con Pillow le inquadrature panoramiche e le versioni leggere per la sfocatura progressiva sotto il testo. I file già esportati sono inclusi nella build.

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
| Navigazione e caroselli | `templates/home-config.mjs`, `public/js/slider.mjs`, `public/js/effects/deck-pose.mjs` e `public/visuals.css`. La rotella e il trackpad della Home sono in `public/js/home-wheel.mjs`, onde e hover in `public/js/effects/home-field.mjs` e `home-wave-engine.mjs`. La proiezione comune è in `public/js/effects/depth-geometry.mjs`. Le texture della Home sono quelle della R57. |
| Immagini Home | I dieci master orizzontali e verticali sono in `sources/home-r57/`. Le WebP pronte sono in `public/assets/home-r57/`. Per riesportarle usa `python scripts/render-home.py` con Pillow e NumPy. Le immagini delle tab laterali includono la doppia penombra, il dither e il fade carbone. Le luci sono registrate sulla rispettiva foto. |
| Servizi | `public/services/src/content.js` raccoglie le 46 voci, le consegne, gli inviti al contatto e le inclusioni dei 6 bundle. `python3 scripts/render-service-slides.py` rigenera con Pillow e NumPy le sfumature laterali e la diffusione delle foto a partire dalle copertine del catalogo. |
| Portfolio | La pagina temporanea è in `templates/projects.html` e lo stile in `public/portfolio.css`. Le schede e i media verranno reintegrati nella fase dedicata. |
| LevelUp e Start | Le immagini responsive sono nelle rispettive directory `assets/r48/`. I confronti di LevelUp usano due immagini registrate, in rapporto 21:9. I recapiti di Start sono in `templates/start.json`. |
| Studio3D | La build V7 e le licenze sono in `public/studio/app/`. I controlli di locomozione sono in `public/studio/joystick.mjs`. In vista interna usa la levetta per spostarti e trascina la stanza per guardarti intorno. |

Il Portfolio è accessibile da `/portfolio`. I vecchi percorsi di dettaglio `/projects/progetto/…` e `/portfolio/progetto/…` riportano alla pagina temporanea. Le demo accessibili da LevelUp appartengono alla rispettiva sezione.
