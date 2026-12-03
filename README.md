# Memento Navigation R47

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

Home, bundle e categorie di Servizi, gallerie Progetti, domini Level Up e miniature delle Esperienze usano la classe `Slider` in `public/js/slider.mjs`. Il dito controlla la posizione durante il gesto. Al rilascio la velocità determina quante card attraversare prima dell’aggancio. Un nuovo gesto può interrompere quello precedente. Mouse, touch, penna, trackpad, frecce e dots condividono la stessa selezione. Sui caroselli orizzontali un gesto verticale scorre la pagina o il dialogo.

La geometria di `public/js/effects/deck-pose.mjs` dispone cinque card a riposo su tablet e desktop. Sui telefoni gli slider orizzontali mostrano la centrale a piena colonna e le due adiacenti in dissolvenza. La proprietà CSS `--mm-visible-cards:3` applica questa composizione a un singolo slider a ogni larghezza. Il bordo esterno di ciascuna vicina resta sul piano della card attiva e il bordo interno arretra. Una sfumatura nera oscura le giunzioni dei piani arretrati e il contorno si attenua con l’inclinazione. La maschera esterna è fissa sullo slider e si ridimensiona con la sua area visibile. Su telefono la sfumatura occupa una porzione più corta dei due margini e lascia leggibili le anteprime laterali. La Home dispone cinque posizioni in verticale e centra le frecce fra la card e il limite visibile del ventaglio. Le sequenze da due a cinque elementi ripetono le posizioni visive necessarie al loop. Punti, collegamenti e annunci si riferiscono sempre ai contenuti originali. Il motore disegna le card visibili, raggruppa i campioni di movimento in un aggiornamento per fotogramma e si ferma a riposo. Durante il gesto il fondo conserva l’ultimo fotogramma dei glifi.

Per aggiungere un carosello, inserisci le card come figlie di `.carousel-stage`. Nel CSS definisci dimensione dello stage, larghezza e altezza delle card, stile dei contenuti. Per il blur inferiore, marca l’immagine con `data-slider-art` e la sua anteprima con `data-preview`. Inserisci uno span decorativo `.mm-slide-blur` dopo la foto. Le variabili `--slide-fit` e `--slide-position` riprendono il ritaglio dell’originale. Due sfocature statiche sull’anteprima accompagnano il movimento. Posiziona le card in assoluto al centro dello stage con `top:50%;left:50%`. Il motore gestisce trasformazione, profondità, maschera del contenitore e la variabile `--slide-focus` utilizzabile per la dissolvenza del testo.

```js
import { Slider, bindDots } from '/js/slider.mjs';

const slider = new Slider(rail, {
  axis: 'x',
  onOpen: index => openDetail(items[index]),
  onSettle: index => markDot(index)
});
const markDot = bindDots(dots, slider);
```

Usa `axis: 'y'` per l’orientamento verticale. `onSettle` segnala il cambio della card che attraversa il centro. `onCommit` viene chiamato all’arrivo ed è il punto in cui caricare media pesanti. `select(index)` seleziona un contenuto, `step(1)` e `step(-1)` avanzano di una posizione. `destroy()` rilascia listener, osservatori, copie e animazioni quando viene smontata una vista.

In Level Up i domini conservano il formato panoramico su tutti i breakpoint. Le Esperienze mostrano cinque miniature in prospettiva su tablet e desktop e tre su telefono. Le due esterne sfumano entro i margini del player. Il nome appare sulla miniatura centrale, la cui base passa dietro al player. Il gruppo occupa `80dvh` con fallback a `80vh`. La prima demo si carica quando il player entra in vista, oppure su richiesta con il risparmio dati attivo. Al cambio di selezione viene montato un solo iframe a scorrimento concluso. Un tocco seleziona la demo nel player. Il pulsante in basso a destra della miniatura la espande a schermo intero. La chiusura dello schermo intero riporta il focus al comando originale.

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

Con un mouse, il puntatore geometrico ruota di 12° attorno alla punta sui controlli attivi. Il movimento del puntatore mantiene la scia. Un clic o un tap completato sposta alcune righe di glifi in orizzontale per 144 ms, poi un’onda di deformazione monocromatica si allarga dal punto di contatto. Gli eventi di movimento vengono raggruppati nel ciclo di rendering esistente. Il numero di glifi per fronte è limitato e le scie da movimento si sospendono quando il rendering rallenta.

Il fondo è nero puro. Il campo fisso alterna zone dense e vuote su una griglia di 8 px. Ogni glifo cambia con il proprio ritmo. Onde ampie e scie attraversano il campo, con brevi accenti ambra.

Su touch la fascia centrale illumina i contorni delle card da entrambi i lati con un unico tratto sottile e accompagna anche i titoli. Il tap aggiunge un riflesso sul bordo della tab toccata. Il fondo gestisce fino a tre onde sovrapposte e distingue il tap da uno swipe.

La Home usa cinque WebP quadrati e le rispettive GIF di quattro secondi. Il passaggio del mouse o il focus da tastiera carica la GIF della card. Su touch e con movimento ridotto il sito presenta il WebP a riposo.

## Dettagli dei servizi

Gli slider dei bundle e delle categorie usano card 16:9 su tablet e desktop, quadrate fino a 767 px. Titolo e descrizione poggiano sulla sfumatura inferiore, con il chevron a destra.

Il catalogo dispone quattro servizi per riga su desktop, tre su tablet e due su telefono. Le 44 miniature quadrate provengono da `public/services/assets/thumbnails/`. Il browser sceglie fra i file da 320, 640 e 1254 px in base alle dimensioni della griglia e dello schermo. Ogni servizio e bundle apre un dialogo sopra il catalogo. «Cosa facciamo?» presenta il servizio, «Cosa ottieni?» descrive le consegne e il risultato del bundle e «READY TO START ?» porta a Start. La X, Esc o un clic sullo sfondo e sui contenuti di lettura chiudono il dettaglio. I percorsi `#servizio/` e `#bundle/` mantengono link diretti e cronologia.

Ogni servizio ha tre fotografie 16:9 dedicate in `public/services/assets/details/`, una per ogni pannello del dettaglio. Le varianti da 768 e 1536 px coprono tutti i pannelli. «Cosa facciamo?» include anche la versione da 1920 px.

La card finale e i richiami su Servizi, Projects e Level Up usano lo stesso componente in `public/js/ready-card.mjs` e la GIF originale dello sparkle, 1200 × 600 px con un loop di quattro secondi. La preferenza di movimento ridotto seleziona il primo fotogramma statico.

## Progetti

I link `#progetto/` aprono la scheda sopra il catalogo. Il logotipo, il dock e il blur seguono la scheda nella finestra di dialogo. I filtri dei domini condividono il selettore di Digitale e Fisico. I nomi rispettano le maiuscole dei progetti e delle varianti. Il titolo della scheda usa spaziatura uniforme e va a capo tra le parole.

Il player compare nelle schede con un sito, un filmato, un modello 3D o un PDF. Le icone sopra al player espandono il contenuto o aprono la risorsa in una nuova scheda. Gli otto film di HyperKnife Epic, Sleek, Arctic e Chaos, Coricama Dark e Light, Graphite e HyperCity sono incorporati da YouTube e si caricano alla prima attivazione. Le 45 clip fornite sono raccolte in sette sequenze MP4 in Full HD. Su Epic, Sleek e Arctic si può aprire il film YouTube oppure guardare la sequenza di render con i controlli video.

Antica Coltelleria apre l’edizione web del menù con PDF.js locale. Il lettore permette di cambiare pagina, saltare a una pagina precisa, ingrandire e passare a schermo intero. Desk, Albero dentato, Coppia conica e Corona epicicloidale hanno ciascuno una scheda con il proprio modello 3D. Il player supporta la rotazione e lo zoom con WebGL 2. Sui dispositivi privi di WebGL presenta trenta viste ruotabili dello stesso modello.

I 22 capi Clothing e le 17 calzature Footwear hanno schede individuali con le sei viste e la Vision del rispettivo item. HyperWatch, HyperKnife Concept, Packaging Concept e Studi di forma raccolgono le quattro cartelle di concept.

Il campo `source` registra ZIP e percorso delle immagini e dei testi Vision. Per le sequenze video `sourceClips` registra ogni clip e il suo intervallo in fotogrammi a 24 fps. Le risorse importate si trovano in `public/projects/assets/import-r46/` e `public/projects/assets/import-r47/`. In `sources/projects/mech.zip` sono conservate le tre scene Maya e i corrispondenti FBX.

La galleria del dettaglio usa card 16:9. Ogni fotografia si sposta con la propria card e la foto in primo piano si vede per intero. Per i formati differenti, una versione a bassa risoluzione dello stesso scatto riempie il fondo con una sfocatura fissa. Posizioni responsive, dots e frecce usano il motore condiviso. Le schede con un testo Vision lo mostrano dopo la galleria. Gli URL precedenti con `#slideshow/` restano validi.

## Contatti e dati dello studio

La mappa di Piazza Trento alterna due fotografie stilizzate su hover, focus da tastiera o tap sul pannello touch. «Apri in Maps» apre le indicazioni nella mappa esterna.

In `templates/start.json` si aggiornano i sei canali di contatto, le FAQ e i tre pannelli Cookie, Privacy e Note legali. Per compilare le due partite IVA, inserisci l’intestatario in `holder` e il numero in `number` nelle due voci di `vatRegistrations`, poi esegui `npm run build`.

## Studio 3D

La pagina Studio monta la V6 Clean sul campo di glifi condiviso, con le viste Esterno e Interno. Rotella, pinch e tastiera controllano lo zoom. L’HTML di ingresso è in `templates/studio.html`. Moduli, worker, WebAssembly, modelli e licenze originali sono in `public/studio/app/`. Il build principale integra questa distribuzione precompilata nella navigazione del sito.
