export const START_URL = '/start/';
export const SERVICES_URL = '/services/';

export const benefits = [
  { id: 'web', domain: 'WEB DESIGN', title: ['Un sito che parla di te.'], copy: 'Racconta ciò che fai.\nRendi semplice il prossimo passo.', asset: 'domain-web', alt: "Il menù originale di Via Roma sul telefono, sullo stesso tavolo della pizza." },
  { id: '3d', domain: '3D DESIGN', title: ['Ogni dettaglio, da esplorare.'], copy: 'Dai forma ai tuoi prodotti.\nLasciali scoprire, ruotare, personalizzare.', asset: 'domain-3d', alt: "La sneaker MMT di MementoSL accanto al disegno del suo profilo." },
  { id: 'video', domain: 'VIDEO', title: ['La tua storia, in movimento.'], copy: 'Dai ritmo al tuo messaggio.\nDal primo sguardo all’ultimo frame.', asset: 'domain-video', alt: "La Sony α6000 inquadra la Margherita di Via Roma. Il piatto compare anche sul display." },
  { id: 'visual', domain: 'VISUAL', title: ['Immagini che parlano per te.'], copy: 'Mostra ciò che ti distingue.\nCon luce, atmosfera e dettagli.', asset: 'domain-visual', alt: "Il flacone ambrato Auren e un petalo viola illuminati di lato." },
  { id: 'design', domain: 'DESIGN', title: ['Il tuo messaggio prende forma.'], copy: 'Dai ordine alle tue idee.\nGrafiche chiare, dal digitale alla stampa.', asset: 'domain-design', alt: "Pieghe, impaginazione e fotografie della brochure Memento." },
  { id: 'branding', domain: 'BRANDING', title: ['Un’identità che si riconosce.'], copy: 'Esprimi il carattere del tuo brand.\nCon coerenza, in ogni incontro.', asset: 'domain-branding', alt: "Una tavola apparecchiata per Memento Elite, con il primo piatto e la carta coordinata." },
];

export const serviceUrl = item => `${SERVICES_URL}#${item.id}`;

export const visions = [
  {
    "id": "auren",
    "project": "Auren",
    "before": "Studio della forma",
    "after": "Luce e materiali",
    "title": "Il tuo prodotto, protagonista.",
    "copy": "Il suo valore, nei materiali e nei dettagli.",
    "alt": "Studio neutro della sagoma Auren e interpretazione fotografica del flacone."
  },
  {
    "id": "viaroma",
    "project": "Pizzeria Via Roma",
    "before": "Il piatto",
    "after": "Il menù in uso",
    "title": "La tua identità, ovunque.",
    "copy": "Un solo stile, dal packaging allo schermo.",
    "alt": "Lo stesso piatto di Pizzeria Via Roma fotografato da solo e insieme al suo menù digitale."
  },
  {
    "id": "mmt",
    "project": "MementoSL · MMT",
    "before": "Vista tecnica",
    "after": "Vista showroom",
    "title": "La tua collezione, da scoprire.",
    "copy": "Esplora i prodotti prima di averli davanti.",
    "alt": "Due render originali della sneaker MMT registrati sulla stessa linea di appoggio."
  }
];

export const steps = [
  {
    "id": "idea",
    "title": "Capiamo il tuo obiettivo.",
    "lead": "Da dove parti, dove vuoi arrivare.\nCominciamo da qui.",
    "alt": "Lo studio del profilo del flacone Auren."
  },
  {
    "id": "progetto",
    "title": "Definiamo il progetto.",
    "lead": "Scegliamo insieme cosa realizzare.\nE come farlo funzionare per te.",
    "alt": "Una pizza di Via Roma accanto alla sua vetrina digitale."
  },
  {
    "id": "preventivo",
    "title": "Prepariamo l’offerta.",
    "lead": "Attività, tempi e costi.\nTutto chiaro, prima di iniziare.",
    "alt": "La proposta Memento con le voci attività, tempi e costi."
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

// The player and dock use renditions of the same original photograph.
export function experienceArt(id) {
  const base = '/levelup/assets/icons/' + id;
  return {icon:base+'.webp', source:base+'-1254.webp', srcset:base+'-640.webp 640w, '+base+'-1254.webp 1254w'};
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
