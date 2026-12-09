# Memento Design Studio · R75

Il progetto contiene il sito statico per Vercel. La cartella `public/` è già pronta per la distribuzione.

## Avvio locale

Dalla directory che contiene `vercel.json`, con Node.js 22 o 24, esegui `npm run dev`. Il sito si apre su `http://localhost:5173/`. Dopo una modifica, `npm run build` rigenera le pagine e verifica le risorse di distribuzione. Segnala sia i riferimenti mancanti sia i file inutilizzati. Con `npm run preview` puoi aprire la build.

## Contenuti

| Area | File e cartelle |
| --- | --- |
| Cookie, Privacy e Note legali | Testi e struttura in `templates/legal.mjs`, anagrafiche in `templates/dati-legali.json`, recapiti in `templates/start.json`, stile in `public/legal.css`. |
| Home e navigazione | Destinazioni in `templates/home-config.mjs`, fotografie in `public/assets/home/`, glifi e icone in `public/navigation/`. |
| Ready to Start | Fotografia e varianti responsive in `public/assets/ready/`, componente in `templates/ready-card.mjs`, bordo elettrico in `public/js/effects/ready-electric-shaders.mjs`. |
| Servizi | Catalogo in `public/services/src/content.js`. Ogni servizio o bundle ha una propria cartella in `public/services/assets/`, con le immagini delle schede, le miniature e le varianti per il carosello. |
| Portfolio | Pagina in `templates/projects.html`. |
| LevelUp | Esperienze, confronti e percorsi in `public/levelup/src/content.js`. Le composizioni desktop e mobile sono in `public/levelup/assets/`. |
| Start | Recapiti e FAQ in `templates/start.json`. Le immagini sono in `public/start/assets/contatti/`, `faq/` e `ingresso/`. |
| Studio 3D | Visore, modelli compressi e texture in `public/studio/app/`. |

La pagina `/legal` raccoglie le informative e i dati fiscali. I footer di Servizi, Portfolio, LevelUp, Start e 404 collegano le singole sezioni. La build genera anche i reindirizzamenti delle schede Servizi, così i collegamenti diretti continuano ad aprire il dettaglio corretto.
