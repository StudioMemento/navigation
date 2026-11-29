# Memento Navigation R39

Sito statico di mementostudio.it con una home a scorrimento verticale e cinque sezioni. La navbar apre Studio, Services, Projects, Level Up e Start. Il logotipo riporta alla home sulla sezione di provenienza.

## Avvio e pubblicazione

Estrai lo ZIP e usa come radice la cartella che contiene `vercel.json` e `package.json`. Vercel esegue `node scripts/build.mjs` e pubblica `public/`. Il pacchetto include le pagine generate, lo Studio compilato e le risorse locali.

Per lavorare in locale usa Node 22 o 24. `npm run dev` avvia il sito su `http://localhost:5173/`. `npm run build` rigenera le pagine dai template.

## Contenuti

| Area | Sorgenti |
| --- | --- |
| Home e navigazione | `templates/home-config.mjs`, `templates/navigation.mjs`, `templates/nav-icons.mjs` |
| Favicon e icone del dock | `public/favicon.svg`, `public/navigation/*-facet.webp` |
| Titoli e metadati | `templates/site.json` |
| Studio 3D | `public/studio/app/`, `templates/studio.html` |
| Servizi e bundle | `public/services/src/content.js` |
| Progetti e immagini | `public/projects/projects.json`, `public/projects/images.json` |
| Esperienze e confronti | `public/levelup/src/content.js` |
| Start, contatti e FAQ | `templates/start.json` |

## Navbar e layout

`public/site.css` definisce i margini responsive, `public/visuals.css` il dock e gli effetti condivisi. Il dock usa cinque icone sfaccettate con fondo trasparente. La sezione corrente mostra i riflessi ambra del disegno originale. La piastra misura 40 px su desktop e 38 px su telefono, con un’area interattiva rispettivamente di 46 e 44 px. Le estremità delle piastre satinate si allineano alle estremità del logotipo anche su telefono. Il blur usa cinque fasce progressive da 0,6 a 12 px. Il filo sul bordo destro indica la porzione di pagina percorsa.

## Slider e luce

Services, Projects e Level Up usano `public/js/slider.mjs` per trascinamento, touch, rotella orizzontale, tastiera e selezione. Il trascinamento segue il puntatore al ritmo del rendering. Al rilascio una molla raccorda posizione e velocità. La posa delle card in prospettiva è definita in `public/js/effects/deck-pose.mjs`. La home usa lo stesso stato di movimento per il suo slider verticale.

La faccia ritagliata e il bordo luminoso di una slide condividono la trasformazione e l’ordine di sovrapposizione della card. La faccia opaca copre i bordi posteriori e il bagliore si estende all’esterno del contorno. Durante il gesto la luce si attenua e riprende sulla posizione finale. In Level Up il selettore mostra sette delle undici esperienze alla volta. Il selettore e il player occupano insieme l’80% dell’altezza visibile. Il player carica la demo selezionata quando lo slider si ferma. Il comando di apertura esplicito la carica subito.

| File in `public/js/effects/` | Funzione |
| --- | --- |
| `edge-light.mjs` | Disegna il filo e l’alone sul contorno locale della card |
| `type-light.mjs` | Misura le parole e dosa l’ambra in funzione della distanza del cursore |
| `surface-targets.mjs` | Tiene traccia di superfici e titoli visibili e del ritaglio della faccia |
| `surfaces.mjs` | Coordina puntatore, focus da tastiera, area centrale su touch e finestre di dialogo |
| `glyph-tile.mjs`, `glyph-cells.mjs` | Definiscono la griglia di lettere condivisa |
| `glyph-field.mjs`, `glyph-surfaces.mjs` | Animano i margini e le scie sulle superfici |
| `surface-intro.mjs` | Rivela le superfici all’apertura della pagina |

`templates/facet-texture.mjs` genera la trama dei titoli. `INTRO` in `scripts/build.mjs` controlla il reveal iniziale. Con la preferenza di movimento ridotto la parete resta statica e gli slider passano direttamente alla selezione.

Con un mouse, il puntatore geometrico ruota di 12° attorno alla punta sui controlli attivi. Movimento, clic e tocco accendono onde tra i glifi del fondo. Gli eventi di movimento vengono raggruppati nel ciclo di rendering esistente. Il numero di glifi per fronte è limitato e le scie da movimento si sospendono quando il rendering rallenta.

Il fondo è nero puro. Il campo fisso alterna zone dense e vuote su una griglia di 8 px. Ogni glifo cambia con il proprio ritmo. Onde ampie e scie attraversano il campo, con brevi accenti ambra.

Su touch la fascia centrale illumina i contorni delle card da entrambi i lati con un unico tratto sottile e accompagna anche i titoli. Un tap genera una piccola onda tra i glifi e un riflesso sul bordo della tab toccata. I tap ravvicinati mantengono il feedback immediato, con un massimo di tre fronti manuali ancora in propagazione.

## Dettagli dei servizi

Gli slider dei bundle e delle categorie usano card 16:9 su tablet e desktop, quadrate fino a 767 px. Titolo e descrizione poggiano sulla sfumatura inferiore, con il chevron a destra.

Il catalogo dispone quattro servizi per riga su desktop, tre su tablet e due su telefono. Ogni servizio e bundle apre un dialogo sopra il catalogo. «Cosa facciamo?» presenta il servizio, «Cosa ottieni?» descrive le consegne e il risultato del bundle e «READY TO START ?» porta a Start. La X, Esc o un clic sullo sfondo e sui contenuti di lettura chiudono il dettaglio. I percorsi `#servizio/` e `#bundle/` mantengono link diretti e cronologia.

La card finale e i richiami su Servizi, Projects e Level Up usano lo stesso componente in `public/js/ready-card.mjs` e la GIF originale dello sparkle, 1200 × 600 px con un loop di quattro secondi. La preferenza di movimento ridotto seleziona il primo fotogramma statico.

## Progetti

I link `#progetto/` aprono la scheda sopra il catalogo. Il logotipo, il dock e il blur seguono la scheda nella finestra di dialogo. I filtri dei domini condividono il selettore di Digitale e Fisico. I nomi rispettano le maiuscole dei progetti e delle varianti. Il titolo della scheda usa spaziatura uniforme e va a capo tra le parole.

Sopra al player sono disponibili le icone per espandere e aprire la risorsa. Gli otto filmati di HyperKnife Epic, Sleek, Arctic e Chaos, Coricama Dark e Light, Graphite e HyperCity sono collegati al canale YouTube Memento in `public/projects/projects.json`. Il player carica il video alla prima attivazione.

La galleria mostra l’intera foto selezionata in un riquadro 16:9 allineato al player. Durante lo swipe le fotografie sfumano nello stesso riquadro, mentre quattro anteprime si muovono ai lati. Le sequenze brevi ripetono le foto del progetto in ciclo. I punti e i tasti freccia selezionano le fotografie originali. La scheda si conclude con VISION e due righe di testo. Gli URL precedenti con `#slideshow/` restano validi.

## Contatti e dati dello studio

La mappa di Piazza Trento alterna due fotografie stilizzate su hover, focus da tastiera o tap sul pannello touch. «Apri in Maps» apre le indicazioni nella mappa esterna.

In `templates/start.json` si aggiornano i sei canali di contatto, le FAQ e i tre pannelli Cookie, Privacy e Note legali. Per compilare le due partite IVA, inserisci l’intestatario in `holder` e il numero in `number` nelle due voci di `vatRegistrations`, poi esegui `npm run build`.

## Studio 3D

La pagina Studio monta la V6 Clean sul campo di glifi condiviso, con le viste Esterno e Interno. Rotella, pinch e tastiera controllano lo zoom. L’HTML di ingresso è in `templates/studio.html`. Moduli, worker, WebAssembly, modelli e licenze originali sono in `public/studio/app/`. Il build principale integra questa distribuzione precompilata nella navigazione del sito.
