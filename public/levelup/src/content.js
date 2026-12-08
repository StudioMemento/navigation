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
    "label": "L’idea",
    "title": "Capiamo il tuo obiettivo.",
    "lead": "Da dove parti, dove vuoi arrivare.\nCominciamo da qui.",
    "alt": "Lo studio del profilo del flacone Auren.",
    "slides": [
      {
        "label": "Cosa facciamo?",
        "title": "Partiamo da te.",
        "copy": "Partiamo dal prodotto e da chi lo sceglie. Per Auren, il primo dettaglio è l’incontro tra il tappo satinato e il vetro.",
        "alt": "Il bordo del vetro e il tappo del flacone Auren."
      },
      {
        "label": "Cosa ottieni?",
        "title": "Una direzione visiva.",
        "copy": "Il viola dell’iris e l’ambra che attraversa il vetro definiscono la luce e i colori della campagna.",
        "alt": "La luce rifratta dal vetro Auren raggiunge il petalo di iris."
      },
      {
        "label": "Ready to start?",
        "title": "Mandaci il primo spunto.",
        "copy": "Una foto, un riferimento o poche righe bastano per cominciare.",
        "alt": "La fotografia Auren è aperta sul telefono, pronta da condividere."
      }
    ]
  },
  {
    "id": "progetto",
    "label": "Il progetto",
    "title": "Definiamo il progetto.",
    "lead": "Scegliamo insieme cosa realizzare.\nE come farlo funzionare per te.",
    "alt": "Una pizza di Via Roma accanto alla sua vetrina digitale.",
    "slides": [
      {
        "label": "Cosa facciamo?",
        "title": "Scegliamo i contenuti.",
        "copy": "Per il menù di Via Roma partiamo dai piatti: ogni pizza deve essere riconoscibile e facile da trovare.",
        "alt": "Due stampe dei piatti di Via Roma sul tavolo del progetto."
      },
      {
        "label": "Cosa ottieni?",
        "title": "Vedi il formato in uso.",
        "copy": "Nel menù di Via Roma il cliente vede i cornicioni e sfoglia le proposte direttamente dal telefono.",
        "alt": "Il menù mobile originale di Via Roma su un tavolo del ristorante."
      },
      {
        "label": "Ready to start?",
        "title": "Dove incontrerai i tuoi clienti?",
        "copy": "Al tavolo, in negozio o sul telefono. Raccontaci dove useranno ciò che progettiamo insieme.",
        "alt": "Un tavolo nella sala originale della Pizzeria Via Roma."
      }
    ]
  },
  {
    "id": "preventivo",
    "label": "Il preventivo",
    "title": "Prepariamo l’offerta.",
    "lead": "Attività, tempi e costi.\nTutto chiaro, prima di iniziare.",
    "alt": "La proposta Memento con le voci attività, tempi e costi.",
    "slides": [
      {
        "label": "Cosa facciamo?",
        "title": "Mettiamo per iscritto il lavoro.",
        "copy": "Nella proposta trovi le attività concordate, i tempi previsti e il costo del progetto.",
        "alt": "Dettaglio dei tre campi della proposta Memento."
      },
      {
        "label": "Cosa ottieni?",
        "title": "Sai cosa succede e quando.",
        "copy": "Come per la sneaker MMT, puoi vedere in quale ordine arrivano lo studio della forma, lo sviluppo e la consegna.",
        "alt": "La sneaker MMT passa dalla vista tecnica al modello rifinito in tre fasi."
      },
      {
        "label": "Ready to start?",
        "title": "Richiedi la tua proposta.",
        "copy": "Descrivici il progetto e indicaci un recapito. Possiamo parlarne anche nello studio di Maniago.",
        "alt": "L’area colloqui dello studio Memento, pronta per un incontro."
      }
    ]
  }
];

// Public production aliases. No preview deployment URLs or legacy Memento routes.
export const experiences = [
  { id: 'viaroma', title: 'ViaRoma', categories: ['Menù interattivo', 'Vetrina digitale'], asset: 'demo-viaroma', url: 'https://pizzeriaviaroma.vercel.app/' },
  { id: 'knives', title: 'Knives', categories: ['Showroom digitale', 'Configuratore 3D'], asset: 'demo-knives', url: 'https://knives.vercel.app/' },
  { id: 'auren', title: 'Auren', categories: ['Esperienza digitale', 'Landing page'], asset: 'demo-auren', url: 'https://mementoauren.vercel.app/' },
  { id: 'food', title: 'Food', categories: ['Vetrina digitale', 'Menù interattivo'], asset: 'demo-food', url: 'https://mementofood.vercel.app/' },
  { id: 'gamma', title: 'Metaverse', categories: ['Vetrina digitale', 'Showroom digitale'], asset: 'demo-gamma', url: 'https://mementosl.vercel.app/' },
  { id: 'elite', title: 'Elite', categories: ['Vetrina digitale', 'Landing page'], asset: 'demo-elite', url: 'https://mementoelite.vercel.app/' },
  { id: 'fashion', title: 'Fashion', categories: ['Ecommerce', 'Vetrina digitale'], asset: 'demo-fashion', url: 'https://mementofashion.vercel.app/' },
  { id: 'productvis', title: 'ProductVis', categories: ['Player 3D', 'Configuratore 3D'], asset: 'demo-productvis', url: 'https://productvis.vercel.app/' },
];

export function contactUrl(experience) {
  const url = new URL(START_URL,location.origin);
  url.searchParams.set('from', 'levelup');
  if (experience) {
    url.searchParams.set('experience', experience.id);
    url.searchParams.set('idea', `Mi interessa un’esperienza come ${experience.title}.`);
  }
  return url.href;
}
