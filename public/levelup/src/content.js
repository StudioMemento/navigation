export const START_URL = '/start/';
export const SERVICES_URL = '/services/';

export const benefits = [
  { id: 'web', domain: 'WEB DESIGN', title: ['Un sito che parla di te.'], copy: 'Racconta ciò che fai.\nRendi semplice il prossimo passo.', asset: '/master/levelup/discipline/domain-web.png', alt: "Il menù originale di Via Roma sul telefono, sullo stesso tavolo della pizza." },
  { id: '3d', domain: '3D DESIGN', title: ['Ogni dettaglio, da esplorare.'], copy: 'Dai forma ai tuoi prodotti.\nLasciali scoprire, ruotare, personalizzare.', asset: '/master/levelup/discipline/domain-3d.png', alt: "La sneaker MMT di MementoSL vista da vicino, tra trama di costruzione e finitura." },
  { id: 'video', domain: 'VIDEO', title: ['La tua storia, in movimento.'], copy: 'Dai ritmo al tuo messaggio.\nDal primo sguardo all’ultimo frame.', asset: '/master/levelup/discipline/domain-video.png', alt: "La Sony α6000 inquadra la Margherita di Via Roma. Il piatto compare anche sul display." },
  { id: 'visual', domain: 'VISUAL', title: ['Immagini che parlano per te.'], copy: 'Mostra ciò che ti distingue.\nCon luce, atmosfera e dettagli.', asset: '/master/levelup/discipline/domain-visual.png', alt: "Il petalo di iris e il riflesso lasciato dal flacone Auren sul set." },
  { id: 'design', domain: 'DESIGN', title: ['Il tuo messaggio prende forma.'], copy: 'Dai ordine alle tue idee.\nGrafiche chiare, dal digitale alla stampa.', asset: '/master/levelup/discipline/domain-design.png', alt: "Pieghe, impaginazione e fotografie della brochure Memento." },
  { id: 'branding', domain: 'BRANDING', title: ['Un’identità che si riconosce.'], copy: 'Esprimi il carattere del tuo brand.\nCon coerenza, in ogni incontro.', asset: '/master/levelup/discipline/domain-branding.png', alt: "La firma Memento Elite sul tovagliolo accanto al primo piatto del progetto." },
];

export const serviceUrl = item => `${SERVICES_URL}#${item.id}`;

export const visions = [
  {
    "id": "auren",
    "project": "Auren",
    "before": "Studio della forma",
    "after": "Luce e materiali",
    "title": "Il valore di un prodotto si vede.",
    "copy": "Sposta il cursore. La sagoma del flacone resta al suo posto mentre compaiono il vetro ambrato, l’oro e il petalo di iris.",
    "alt": "Studio neutro della sagoma Auren e interpretazione fotografica del flacone."
  },
  {
    "id": "viaroma",
    "project": "Pizzeria Via Roma",
    "before": "Il piatto",
    "after": "Il menù in uso",
    "title": "Dal piatto al menù.",
    "copy": "La stessa Margherita passa dalla foto del piatto alla tavola, accanto al menù che il cliente può sfogliare sul telefono.",
    "alt": "Lo stesso piatto di Pizzeria Via Roma fotografato da solo e insieme al suo menù digitale."
  },
  {
    "id": "mmt",
    "project": "MementoSL · MMT",
    "before": "Vista tecnica",
    "after": "Vista showroom",
    "title": "Una scarpa, dal modello alla vetrina.",
    "copy": "La stessa vista a tre quarti rivela prima la costruzione della MMT, poi la tomaia, le cuciture e la finitura della suola.",
    "alt": "Due render originali della sneaker MMT registrati sulla stessa linea di appoggio."
  }
];

export const steps = [
  {
    "id": "idea",
    "label": "L’idea",
    "title": "Raccontaci l’idea.",
    "lead": "Da dove parti e cosa vuoi ottenere?",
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
    "lead": "Scegliamo insieme formato e contenuti.",
    "alt": "Una pizza di Via Roma accanto alla sua vetrina digitale.",
    "slides": [
      {
        "label": "Cosa facciamo?",
        "title": "Scegliamo i contenuti.",
        "copy": "Per il menù di Via Roma partiamo dai piatti: ogni pizza deve essere riconoscibile e facile da trovare.",
        "alt": "Due pizze del repertorio Via Roma, burrata e crudo e friarielli e salsiccia."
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
    "title": "Ricevi il preventivo.",
    "lead": "Trovi attività, tempi e costi nella nostra proposta.",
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
  { id: 'food', title: 'Memento Food', categories: ['Vetrina digitale', 'Menù interattivo'], asset: '/master/levelup/esperienze/demo-food.png', url: 'https://mementofood.vercel.app/' },
  { id: 'viaroma', title: 'Pizzeria Via Roma', categories: ['Menù interattivo', 'Vetrina digitale'], asset: '/master/levelup/esperienze/demo-viaroma.png', url: 'https://pizzeriaviaroma.vercel.app/' },
  { id: 'elite', title: 'Memento Elite', categories: ['Vetrina digitale', 'Landing page'], asset: '/master/levelup/esperienze/demo-elite.png', url: 'https://mementoelite.vercel.app/' },
  { id: 'icecream', title: 'IceCream', categories: ['Vetrina digitale', 'Showroom digitale'], asset: '/master/levelup/esperienze/demo-icecream.png', url: 'https://mementoicecream.vercel.app/' },
  { id: 'auren', title: 'Auren', categories: ['Esperienza digitale', 'Landing page'], asset: '/master/levelup/esperienze/demo-auren.png', url: 'https://mementoauren.vercel.app/' },
  { id: 'fashion', title: 'Fashion', categories: ['Ecommerce', 'Vetrina digitale'], asset: '/master/levelup/esperienze/demo-fashion.png', url: 'https://mementofashion.vercel.app/' },
  { id: 'gamma', title: 'MementoSL', categories: ['Vetrina digitale', 'Showroom digitale'], asset: '/master/levelup/esperienze/demo-gamma.png', url: 'https://mementosl.vercel.app/' },
  { id: 'knives', title: 'Knives', categories: ['Showroom digitale', 'Configuratore 3D'], asset: '/master/levelup/esperienze/demo-knives.png', url: 'https://knives.vercel.app/' },
  { id: 'productvis', title: 'ProductVis', categories: ['Player 3D', 'Configuratore 3D'], asset: '/master/levelup/esperienze/demo-productvis.png', url: 'https://productvis.vercel.app/' },
  { id: 'visualref', title: 'VisualRef', categories: ['Editor 3D', 'DCC'], asset: '/master/levelup/esperienze/demo-visualref.png', url: 'https://visualref.vercel.app/' },
  { id: 'techref', title: 'TechRef', categories: ['Comparatore', 'Vetrina digitale'], asset: '/master/levelup/esperienze/demo-techref.png', url: 'https://techref.vercel.app/' },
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
