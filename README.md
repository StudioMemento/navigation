# Memento Design Studio · R80

Il progetto contiene il sito statico per Vercel. La cartella `public/` è già pronta per la distribuzione.

## Avvio locale

Con Node.js 22.12 o successivo nella serie 22, oppure Node.js 24, esegui questi comandi dalla cartella che contiene `vercel.json`.

```sh
npm ci
npm run dev
```

Apri `http://localhost:5173/levelup/`. Con `npm run build` TypeScript controlla i componenti, Vite compila il CSS e il generatore aggiorna le pagine e controlla i riferimenti alle risorse. `npm run preview` serve la build. Su Vercel il file di configurazione specifica i comandi di installazione e build e la directory di output `public/`.

## Componente liquid glass

| Elemento | Percorso |
| --- | --- |
| Componente React e tipi | `components/ui/liquid-glass.tsx` |
| Mappa di rifrazione e riflessi del bordo | `components/ui/liquid-lens.ts`, `components/ui/liquid-rim.webp` |
| Stili condivisi Tailwind CSS 4 e vetro | `styles/globals.css` |
| Variante Memento e destinazioni | `templates/navigation.mjs`, `templates/home-config.mjs` |
| Sagome nere della navbar | `public/navigation/*-ink.svg` |
| Demo React | `examples/liquid-glass/demo.tsx` |

La cartella `components/ui/` si trova nella radice di questo progetto. L’alias `@/components/ui` punta lì in TypeScript, Vite e `components.json`, così gli import e i componenti aggiunti dalla CLI shadcn condividono la stessa destinazione. Gli stili preesistenti delle pagine sono in `public/`.

Il template passa a `GlassDock` cinque elementi con `src`, `alt`, `href` e, per la pagina aperta, `current`. La variante `appearance="navigation"` usa una lente per ciascun simbolo e un filtro SVG condiviso. La navbar viene generata in HTML durante la build. Il browser gestisce i link, il focus e la rifrazione sul contenuto della pagina. I browser con supporto limitato al filtro SVG usano la traslucenza, la sfocatura disponibile e i bordi in CSS.

Per la demo, esegui `npm run demo` e apri `/examples/liquid-glass/` all’indirizzo indicato da Vite. La demo monta `Component` con React, usa `useId` per il filtro e accetta le proprietà opzionali `icons` e `backgroundImage`. Ogni icona può specificare un link o una funzione `onClick`. La pagina usa lo stato nativo dei link e può essere montata direttamente, senza un provider. Gli asset sono inclusi. La fotografia del lago proviene da Unsplash, le icone delle app dal componente di esempio e la freccia da Lucide React. [Fotografia del lago](https://images.unsplash.com/photo-1470770841072-f978cf4d019e)

Per avviare un nuovo progetto equivalente con la CLI, usa `npx shadcn@latest init -t vite`. In un progetto Vite esistente, installa `tailwindcss @tailwindcss/vite`, registra il plugin in `vite.config.ts` e importa Tailwind nel CSS. Per abilitare TypeScript in un progetto React JavaScript, installa `typescript @types/node @types/react @types/react-dom` come dipendenze di sviluppo e configura JSX `react-jsx` e l’alias `@/*`, come nel `tsconfig.json` incluso. Per inizializzare shadcn in quel progetto, esegui `npx shadcn@latest init`. [Guida shadcn per Vite](https://ui.shadcn.com/docs/installation/vite) · [Alias di shadcn](https://ui.shadcn.com/docs/components-json) · [Guida Tailwind per Vite](https://tailwindcss.com/docs/installation/using-vite)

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
