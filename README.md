# Memento Design Studio · R57

Revisione della Home integrata direttamente sul progetto R54. Le cinque scene fotografiche incorporano l’icona e i glifi Memento nella materia. La tab centrale riprende colore durante il movimento e ha un riflesso lento a riposo. Il fondo alterna onde grigie, cambi di glifo e il decoding di MEMENTO. Hover e tap accendono i glifi in ambra.

## Avvio e deploy

1. Estrai lo ZIP. Apri la directory che contiene questo file e `vercel.json`.
2. Con Node.js 22 o 24 esegui `npm run dev`. Il sito risponde su `http://localhost:5173/`.
3. Esegui `npm run build` dopo aver modificato testi, immagini o dati fiscali. `npm run preview` serve il risultato. La configurazione Vercel esegue la stessa build e distribuisce `public/`.

## Prima della pubblicazione

- I dati fiscali e le informative di Servizi sono in `templates/services-legal.mjs`. La Home e le altre pagine usano ancora la configurazione R48 in `templates/dati-legali.json`. Gli adempimenti per il sito pubblico sono in [DATI_LEGALI.md](DATI_LEGALI.md).
- Le composizioni dei sei bundle provengono dagli ID dei servizi collegati nel catalogo. Aggiorna questi riferimenti quando cambia l’offerta commerciale.

## Contenuti e componenti

| Area | Dove intervenire |
| --- | --- |
| Navigazione e caroselli | `templates/home-config.mjs`, `public/js/slider.mjs`, `public/js/effects/deck-pose.mjs` e `public/visuals.css`. La rotella e il trackpad della Home sono in `public/js/home-wheel.mjs`, onde e hover in `public/js/effects/home-field.mjs` e `home-wave-engine.mjs`. La geometria della griglia è condivisa in `glyph-layout.mjs`. |
| Immagini Home | I dieci master orizzontali e verticali sono in `sources/home-r57/`. Le WebP pronte sono in `public/assets/home-r57/`. Per riesportarle usa `python scripts/render-home.py` con Pillow e NumPy. Le immagini delle tab laterali includono la doppia penombra, il dither e il fade carbone. Le luci sono registrate sulla rispettiva foto. |
| Servizi | `public/services/src/content.js` raccoglie le 46 voci, le consegne, gli inviti al contatto e le inclusioni dei 6 bundle. |
| Portfolio | La pagina temporanea è in `templates/projects.html` e lo stile in `public/portfolio.css`. Le schede e i media verranno reintegrati nella fase dedicata. |
| LevelUp e Start | Le immagini responsive sono nelle rispettive directory `assets/r48/`. I confronti di LevelUp usano due immagini registrate, in rapporto 21:9. I recapiti di Start sono in `templates/start.json`. |
| Studio3D | La build V7 e le licenze sono in `public/studio/app/`. I controlli di locomozione sono in `public/studio/joystick.mjs`. In vista interna usa la levetta per spostarti e trascina la stanza per guardarti intorno. |

Il Portfolio è accessibile da `/portfolio`. I vecchi percorsi di dettaglio `/projects/progetto/…` e `/portfolio/progetto/…` riportano alla pagina temporanea. Le demo accessibili da LevelUp appartengono alla rispettiva sezione.
