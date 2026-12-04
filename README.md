# Memento Design Studio · R49

Sito statico completo per mementostudio.it. La Home, Servizi, Portfolio, LevelUp, Start e lo Studio3D condividono la navigazione. Il pacchetto contiene i sorgenti del sito, le pagine già generate e gli originali tecnici conservati dalla R47.

## Avvio e deploy

1. Estrai lo ZIP. Apri la directory che contiene questo file e `vercel.json`.
2. Con Node.js 22 o 24 esegui `npm run dev`. Il sito risponde su `http://localhost:5173/`.
3. Esegui `npm run build` dopo aver modificato testi, immagini o dati fiscali. `npm run preview` serve il risultato. La configurazione Vercel esegue la stessa build e distribuisce `public/`.

## Prima della pubblicazione

- Completa i due record in `templates/dati-legali.json` con intestazione e partita IVA. Lo stesso file raccoglie i testi approvati per Cookie, Privacy e Note legali. I dati da verificare per ciascun titolare e fornitore sono in [DATI_LEGALI.md](DATI_LEGALI.md).
- Otto cinematiche hanno il collegamento esterno già presente nella R47. Per HyperKnife Aurora, HyperKnife Cloudy, HyperKnife Studio e Motion Logo aggiungi il campo `filmLink` con l’URL definitivo nella rispettiva scheda di `public/projects/projects.json`. Le quattro schede presentano già i materiali disponibili.
- Le composizioni dei sei bundle provengono dagli ID dei servizi collegati nel catalogo. Aggiorna questi riferimenti quando cambia l’offerta commerciale.

## Contenuti e componenti

| Area | Dove intervenire |
| --- | --- |
| Navigazione e caroselli | `templates/home-config.mjs`, `public/js/slider.mjs`, `public/js/effects/deck-pose.mjs` e `public/visuals.css`. Le cinque scene e Ready to Start usano loop di quattro secondi. Il poster resta disponibile quando il movimento è ridotto. |
| Servizi | `public/services/src/content.js` raccoglie i 44 servizi e le due richieste su misura fuori griglia, le consegne, gli inviti al contatto e le inclusioni dei 6 bundle. |
| Portfolio | `public/projects/projects.json` raccoglie i 72 lavori. `public/projects/images.json` contiene dimensioni e varianti. La build genera un indice leggero e un file per ciascun progetto in `public/projects/dati/`. |
| LevelUp e Start | Le immagini responsive sono nelle rispettive directory `assets/r48/`. I confronti di LevelUp usano due immagini registrate, in rapporto 21:9. I recapiti di Start sono in `templates/start.json`. |
| Studio3D | La build V7 e le licenze sono in `public/studio/app/`. I controlli di locomozione sono in `public/studio/joystick.mjs`. In vista interna usa la levetta per spostarti e trascina la stanza per guardarti intorno. |

Il Portfolio si apre su `/portfolio`. I vecchi indirizzi `/projects/`, i link con `#progetto/` e i preferiti della Home continuano a portare al contenuto corretto. I film si aprono sulla piattaforma esterna. PDF, modelli e demo interattive si avviano su richiesta.
