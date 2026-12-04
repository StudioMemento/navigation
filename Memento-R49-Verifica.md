# Memento Studio · Verifica R49

**4 dicembre 2026**  
Confronto fra gli otto riscontri della R48 e la R49 inclusa nello ZIP. Le prove si riferiscono alla build locale pronta per Vercel. Il dominio pubblico resta il riferimento della revisione precedente.

[Apri la tavola prima e dopo](Memento-R49-Confronto.jpg)

## Gli otto interventi

| Punto | Riscontro in R48 | Intervento R49 | Come verificarlo |
| --- | --- | --- | --- |
| 1 · Ombre e chevron | Grana nel punto di contatto, freccia addossata alla card e ultime facce staccate dallo sfondo. | L’ombra segue la giunzione e sfuma anche oltre le facce esterne. I due chevron Home sono più piccoli e distanziati. | In Home passa da Studio a Services e torna indietro. Osserva la giunzione immediatamente sopra e sotto la card e il margine più lontano. |
| 2 · Titolo e bordo | Le lettere prendono la texture della foto. Il bagliore esterno è quasi impercettibile. | Inter ha un riempimento pieno. La desaturazione e il blur salgono sulla fotografia sopra l’altezza delle lettere. Il bordo sagomato proietta un alone ambra verso l’esterno. | Avvicina il puntatore a un angolo di Studio, poi portalo sul titolo. I tratti delle lettere mantengono lo stesso riempimento. |
| 3 · Bundle | I servizi inclusi appaiono su una riga e il testo di apertura ripete la proposta. | Una voce per riga. Ogni bundle apre con una frase e chiude con una richiesta precisa. Nel dettaglio ciascuna inclusione collega il servizio e ne specifica il contributo. | «Brand online» elenca Branding & restyling e Sito web. «Lancio prodotto» contiene quattro righe. Apri uno dei servizi dal bundle. |
| 4 · Dettaglio Servizi | Una fascia verticale segna il bordo della foto. La X ha una cornice rettangolare. La CTA ripete la disposizione degli altri due pannelli. | La maschera segue il bordo effettivo della fotografia. La X segnala il focus sul glifo. «Ready to start?» è in basso a sinistra, il copy in alto a destra e il chevron condiviso in basso a destra. | Apri `/services/#servizio/sito` da desktop e telefono. Attiva il terzo pannello e controlla che Start riprenda il nome del servizio. |
| 5 · Su misura | La richiesta personalizzata occupa una casella come un servizio a catalogo. | La griglia digitale contiene 30 servizi, quella fisica 14. Ciascuna è seguita da una tab dedicata larga quanto la colonna. I precedenti link diretti aprono la proposta corretta. | Dopo l’ultima riga digitale trovi «Soluzione digitale su misura». Il pannello porta a una richiesta contestuale. |
| 6 · Portfolio | Il titolo non segue esattamente i margini. I filtri raggruppano i lavori per formato e le cover accostano frammenti di immagini. | Titolo, filtri e griglia condividono la colonna. WEB, 3D, VIDEO, VISUAL, DESIGN e BRANDING hanno ciascuno un’icona e un contenitore. Le discipline appaiono su hover o focus da tastiera. Il primo tocco apre il progetto. Le 15 vecchie copertine composte sono state sostituite da immagini singole. | Confronta Food, Knives e Via Roma. Seleziona WEB per vedere i dieci progetti associati. Premi di nuovo WEB per tornare ai 72 lavori. |
| 7 · Galleria progetti | Un rettangolo di selezione circonda la foto e i dot danno un’indicazione ambigua della posizione. | La galleria usa due frecce e un indice corrente sul totale. Il riflesso prende la stessa risorsa caricata per la foto centrale. Per i progetti articolati compare il nome del gruppo di immagini. | Apri Arctic, passa da 1 a 2 e torna a 1. Con la galleria a fuoco, il tasto Fine raggiunge 63 e Inizio torna alla prima foto. Su telefono funziona lo swipe. |
| 8 · Footer | Le cinque voci si perdono nel blur sul fondo. | Cookie, Privacy, Note legali e i due riferimenti fiscali hanno box sottili individuali sopra il blur. Sui telefoni stretti scorre la sola riga. | In fondo a Start apri le tre informative. A 320 px porta a fuoco la riga e premi Fine per raggiungere la voce di Nuru. |

## Altre correzioni dell’audit

- **Home e Ready to start.** Le cinque scene usano il movimento delle sequenze originali sul rispettivo poster a 1254 × 1254. La CTA finale anima luce e riflesso sul fotogramma a 1680 × 720. I sei loop durano quattro secondi. La preferenza di movimento ridotto conserva il poster.
- **Vision.** Epic, Sleek, Arctic e Chaos mostrano quattro fotogrammi distinti. Arctic mostra il prodotto sulla neve. Per Via Roma la cover deriva dal carosello reale aperto sulla Marinara Classica e la Vision usa la corrispondente vista telefonica con gli ingredienti. La foto della sala resta in galleria.
- **LevelUp.** Su telefono il confronto mantiene il 21:9 e il testo si legge sotto la foto. Il divisore ha una presa visibile e ogni coppia nomina i due stati, come «Supporti neutri» e «Identità applicata».
- **Start.** Email e WhatsApp preparano una bozza riferita al servizio o al bundle di provenienza. L’accesso diretto conserva il saluto generico. Un secondo tocco richiude la FAQ e «Costi e tempi?» indica quali informazioni inviare per ricevere una stima.

## Collaudo

| Prova | Risultato |
| --- | --- |
| Inventario Portfolio | 72 ID conservati. I sei filtri restituiscono rispettivamente 10, 59, 11, 5, 60 e 4 lavori. Un progetto può appartenere a più discipline. |
| Percorsi | Il vecchio indirizzo `/projects` con query e frammento riapre Arctic. Chiudendo la scheda si ritrovano filtro e focus sulla card. |
| Media | Verificati la seconda pagina del PDF Antica Coltelleria, l’apertura del modello o vista a 360° di Coppia conica e la destinazione della demo Via Roma su richiesta. |
| Formati | Verifica visiva a 1440 × 900 e 390 × 844. Controlli di larghezza a 320, 844, 1024 e 3440 px. La griglia misura 312 px a 390 e 1376 px a 3440. |
| Studio 3D | I file della scena coincidono con la R48. Nell’emulazione mobile funzionano il cambio Esterno/Interno, la levetta di 72 px e il ritorno alla vista esterna. La prova simultanea delle due dita su telefono fisico resta aperta. |

## Consegna

Lo ZIP contiene sorgenti, asset, configurazione Vercel e sito generato in `public/`. Per l’anteprima locale, dalla cartella che contiene `package.json` esegui `npm run dev`.

Come concordato, Gianluigi e Nuru inseriranno intestazioni e partite IVA in `templates/dati-legali.json`. Nello stesso file si possono completare le informative con i testi approvati. Per le cinematiche restano gli otto collegamenti disponibili. Gli URL definitivi di Aurora, Cloudy, Studio e Memento Motion Logo e il confronto con i master video sono in carico allo studio.

