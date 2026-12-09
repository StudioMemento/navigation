import { photoURL } from '../../js/campaign-images.mjs';

export const START_URL = '/start/';
export const SERVICES_URL = '/services/';

export const benefits = [
  { id: 'web', domain: 'WEB DESIGN', title: ['Un sito che', 'parla di te.'], copy: 'Racconta ciò che fai.\nSemplifica il prossimo passo.', asset: 'domain-web', alt: 'Portatile, tablet e smartphone mostrano Hyper nelle viste responsive del configuratore Knives.' },
  { id: '3d', domain: '3D DESIGN', title: ['Ogni dettaglio,', 'da esplorare.'], copy: 'Dai forma ai tuoi prodotti.\nEsplorali da ogni angolo.', asset: 'domain-3d', alt: 'I componenti di Hyper sul pavimento dello studio, tra la trama del wireframe e le superfici opache del matcap.' },
  { id: 'video', domain: 'VIDEO', title: ['La tua storia,', 'in movimento.'], copy: 'Dai ritmo al tuo messaggio.\nDal primo all’ultimo frame.', asset: 'domain-video', alt: 'Lo spot Memento Food nel player di un monitor di montaggio. Sotto il fotogramma del panino si vedono i tagli delle clip, la testina di riproduzione e le tracce audio.' },
  { id: 'visual', domain: 'VISUAL', title: ['Immagini che', 'parlano per te.'], copy: 'Mostra ciò che ti distingue.\nCon luce e dettagli.', asset: 'domain-visual', alt: 'Lo scatto finale del set Auren. La luce attraversa il flacone ambrato accanto al petalo e al marchio Memento.' },
  { id: 'design', domain: 'DESIGN', title: ['Il tuo messaggio', 'prende forma.'], copy: 'Dai ordine alle tue idee.\nDal digitale alla stampa.', asset: 'domain-design', alt: 'Il menù a spirale di Via Roma aperto sulla doppia pagina Le Audaci, con i nomi delle pizze, gli ingredienti, i prezzi e la fotografia originali.' },
  { id: 'branding', domain: 'BRANDING', title: ['Un’identità', 'che si riconosce.'], copy: 'Il carattere del tuo brand.\nSu carta e schermo.', asset: 'domain-branding', alt: 'Carta intestata, cartellina, biglietti, dispositivi e campioni del coordinato Memento sul piano scuro.' },
];

export const serviceUrl = item => `${SERVICES_URL}#${item.id}`;

export const visions = [
  {
    "id": "auren",
    "project": "Auren",
    "before": "Sketch",
    "after": "Render",
    "title": "Il tuo prodotto, protagonista.",
    "copy": "Il suo valore, nei materiali e nei dettagli.",
    "alt": "Il flacone Auren in vetro ambrato rifrange la luce accanto al cofanetto, al petalo di iris e alle mouillette. Il confronto rivela il disegno a pennarello."
  },
  {
    "id": "viaroma",
    "project": "Pizzeria Via Roma",
    "before": "Layout",
    "after": "Menù brandizzato",
    "title": "La tua identità, ovunque.",
    "copy": "Un solo stile, dalla carta allo schermo.",
    "alt": "Il coordinato di Pizzeria Via Roma su un piano di studio. Il menù a spirale, il sito sul telefono e il biglietto di prenotazione condividono il marchio."
  },
  {
    "id": "mmt",
    "project": "MementoSL · HYQOS, KIMBO e XTREME",
    "before": "Wireframe",
    "after": "Showroom digitale",
    "title": "La tua collezione, da scoprire.",
    "copy": "Esplora i prodotti prima di averli davanti.",
    "alt": "Tre calzature platform MementoSL, in pelle bordeaux, cognac e petrolio, con scatola, cartellino e campioni di pelle. Il confronto rivela la griglia dei modelli 3D."
  }
];

export const steps = [
  {
    "id": "idea",
    "title": "Capiamo il tuo obiettivo.",
    "lead": "Da dove parti, dove vuoi arrivare.\nCominciamo da qui.",
    "alt": "Sottili lastre traslucide sovrappongono le loro incisioni attorno a un punto di vetro ambrato."
  },
  {
    "id": "progetto",
    "title": "Definiamo il progetto.",
    "lead": "Scegliamo insieme cosa realizzare.\nE come farlo funzionare per te.",
    "alt": "Fogli di progetto traslucidi sovrappongono griglia, impaginazione e campione colore."
  },
  {
    "id": "preventivo",
    "title": "Prepariamo l’offerta.",
    "lead": "Attività, tempi e costi.\nTutto chiaro, prima di iniziare.",
    "alt": "Una cartellina su misura raccoglie le prove di campagna Auren, il prospetto dell’offerta e i campioni dei materiali."
  }
];

// Public production aliases. No preview deployment URLs or legacy Memento routes.
export const experiences = [
  { id: 'viaroma', title: 'ViaRoma', categories: ['Menù interattivo', 'Vetrina digitale'], url: 'https://pizzeriaviaroma.vercel.app/' },
  { id: 'knives', title: 'Knives', categories: ['Showroom digitale', 'Configuratore 3D'], url: 'https://knives.vercel.app/' },
  { id: 'auren', title: 'Auren', categories: ['Esperienza digitale', 'Landing page'], url: 'https://mementoauren.vercel.app/' },
  { id: 'food', title: 'Food', categories: ['Vetrina digitale', 'Menù interattivo'], url: 'https://mementofood.vercel.app/' },
  { id: 'gamma', title: 'Metaverse', categories: ['Vetrina digitale', 'Showroom digitale'], url: 'https://mementosl.vercel.app/' },
  { id: 'elite', title: 'Elite', categories: ['Vetrina digitale', 'Landing page'], url: 'https://mementoelite.vercel.app/' },
  { id: 'fashion', title: 'Fashion', categories: ['Ecommerce', 'Vetrina digitale'], url: 'https://mementofashion.vercel.app/' },
  { id: 'productvis', title: 'ProductVis', categories: ['Player 3D', 'Configuratore 3D'], url: 'https://productvis.vercel.app/' },
];

// The dock crops to the glass edge. The player shows the complete icon photograph.
export function experienceArt(id) {
  const icon = photoURL(id, 'icons');
  const small = photoURL(id + '-640', 'icons');
  const source = photoURL(id + '-1254', 'icons');
  return {icon, source, srcset: `${small} 640w, ${source} 1254w`};
}

export function contactUrl(experience) {
  const url = new URL(START_URL,location.origin);
  url.searchParams.set('from', 'levelup');
  if (experience) {
    url.searchParams.set('experience', experience.id);
    url.searchParams.set('idea', `Mi interessa un’esperienza come ${experience.title}.`);
  }
  return url.href;
}
