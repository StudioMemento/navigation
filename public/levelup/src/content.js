import { photoURL } from '../../js/campaign-images.mjs';

export const START_URL = '/start/';
export const SERVICES_URL = '/services/';

export const benefits = [
  { id: 'web', domain: 'WEB DESIGN', title: ['Un sito che', 'parla di te.'], copy: 'Racconta ciò che fai.\nSemplifica il prossimo passo.', asset: 'domain-web', alt: 'Portatile, tablet e smartphone mostrano Hyper nelle viste responsive del configuratore Knives.' },
  { id: '3d', domain: '3D DESIGN', title: ['Ogni dettaglio,', 'da esplorare.'], copy: 'Dai forma ai tuoi prodotti.\nEsplorali da ogni angolo.', asset: 'domain-3d', alt: 'I componenti di Hyper sul pavimento dello studio, tra la trama del wireframe e le superfici opache del matcap.' },
  { id: 'video', domain: 'VIDEO', title: ['La tua storia,', 'in movimento.'], copy: 'Dai ritmo al tuo messaggio.\nDal primo all’ultimo frame.', asset: 'domain-video', alt: 'Una Sony su treppiede in fibra di carbonio inquadra il flacone Auren, il petalo viola e il cartoncino Memento.' },
  { id: 'visual', domain: 'VISUAL', title: ['Immagini che', 'parlano per te.'], copy: 'Mostra ciò che ti distingue.\nCon luce e dettagli.', asset: 'domain-visual', alt: 'Lo scatto finale del set Auren. La luce attraversa il flacone ambrato accanto al petalo e al marchio Memento.' },
  { id: 'design', domain: 'DESIGN', title: ['Il tuo messaggio', 'prende forma.'], copy: 'Dai ordine alle tue idee.\nDal digitale alla stampa.', asset: 'domain-design', alt: 'Il menù Via Roma aperto affianca la griglia con i box tipografici alla pagina impaginata di Le Audaci.' },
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
    "alt": "Lo studio a tratto del flacone Auren e il render in vetro ambrato, nella stessa posizione."
  },
  {
    "id": "viaroma",
    "project": "Pizzeria Via Roma",
    "before": "Layout",
    "after": "Menù brandizzato",
    "title": "La tua identità, ovunque.",
    "copy": "Un solo stile, dal packaging allo schermo.",
    "alt": "La griglia di impaginazione del menù di Via Roma e la copertina finita con il marchio della pizzeria."
  },
  {
    "id": "mmt",
    "project": "MementoSL · MMT",
    "before": "Wireframe",
    "after": "Showroom digitale",
    "title": "La tua collezione, da scoprire.",
    "copy": "Esplora i prodotti prima di averli davanti.",
    "alt": "La mesh e la vista showroom della stessa sneaker MMT, allineate sulla suola."
  }
];

export const steps = [
  {
    "id": "idea",
    "title": "Capiamo il tuo obiettivo.",
    "lead": "Da dove parti, dove vuoi arrivare.\nCominciamo da qui.",
    "alt": "Nel salotto Memento, carta e penna sul tavolino fra le poltrone."
  },
  {
    "id": "progetto",
    "title": "Definiamo il progetto.",
    "lead": "Scegliamo insieme cosa realizzare.\nE come farlo funzionare per te.",
    "alt": "Sullo schermo della postazione Memento, una mappa collega l’idea a contenuti, formato e tempi."
  },
  {
    "id": "preventivo",
    "title": "Prepariamo l’offerta.",
    "lead": "Attività, tempi e costi.\nTutto chiaro, prima di iniziare.",
    "alt": "Nel salotto dello studio, due caffè e una cartellina chiusa sul tavolo rotondo."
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
