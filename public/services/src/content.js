// Canonical catalogue: edit content here, never through runtime overrides.
const freeze = (value) => {
  if (value && typeof value === 'object') {
    Object.values(value).forEach(freeze);
    Object.freeze(value);
  }
  return value;
};
export const catalogue = freeze({
  "config": {
    "startUrl": "/start/",
    "email": "info@mementostudio.it"
  },
  "categories": [
    {
      "id": "web",
      "label": "WEB DESIGN",
      "titleUnits": 6.65,
      "featured": [
        "sito",
        "landing",
        "ecommerce",
        "menu-digitale",
        "app-dedicata",
        "catalogo",
        "vetrina"
      ],
      "services": [
        "sito",
        "landing",
        "ecommerce",
        "menu-digitale",
        "app-dedicata",
        "catalogo",
        "vetrina"
      ]
    },
    {
      "id": "3d",
      "label": "3D DESIGN",
      "titleUnits": 5.7,
      "featured": [
        "esperienza-digitale",
        "configuratore",
        "render-animazione",
        "showroom",
        "realta-aumentata",
        "modello-3d"
      ],
      "services": [
        "esperienza-digitale",
        "configuratore",
        "render-animazione",
        "showroom",
        "realta-aumentata",
        "modello-3d"
      ]
    },
    {
      "id": "video",
      "label": "VIDEO",
      "titleUnits": 3.1,
      "featured": [
        "video-lancio",
        "video-aziendali",
        "video-esplicativi",
        "motion",
        "logo-animato",
        "video-social",
        "teaser",
        "trailer"
      ],
      "services": [
        "video-lancio",
        "video-aziendali",
        "video-esplicativi",
        "motion",
        "logo-animato",
        "video-social",
        "teaser",
        "trailer"
      ]
    },
    {
      "id": "visual",
      "label": "VISUAL",
      "titleUnits": 3.57,
      "featured": [
        "foto-prodotti",
        "foto-spazi",
        "foto-food",
        "foto-emozionali"
      ],
      "services": [
        "foto-prodotti",
        "foto-spazi",
        "foto-food",
        "foto-emozionali"
      ]
    },
    {
      "id": "design",
      "label": "DESIGN",
      "titleUnits": 4.1,
      "featured": [
        "grafiche-pubblicitarie",
        "template-social",
        "presentazione",
        "brochure",
        "menu-listini",
        "espositori"
      ],
      "services": [
        "grafiche-pubblicitarie",
        "template-social",
        "presentazione",
        "brochure",
        "menu-listini",
        "espositori",
        "moduli"
      ]
    },
    {
      "id": "branding",
      "label": "BRANDING",
      "titleUnits": 5.3,
      "featured": [
        "branding",
        "guida-brand",
        "scatole",
        "merchandising",
        "insegne",
        "grafica-spazi"
      ],
      "services": [
        "branding",
        "guida-brand",
        "scatole",
        "merchandising",
        "insegne",
        "grafica-spazi",
        "biglietti",
        "carta",
        "tessere",
        "gadget",
        "shopper",
        "etichette"
      ]
    }
  ],
  "services": [
    {
      "id": "modello-3d",
      "kind": "service",
      "title": "Modello 3D",
      "medium": "digital",
      "cover": "modello-3d-v28",
      "slides": [
        {
          "key": "result",
          "label": "Il servizio",
          "image": "details/modello-3d/cosa-facciamo",
          "title": [
            "Modello 3D"
          ],
          "copy": [
            "Ricostruiamo il tuo prodotto in 3D per render, animazioni e viste interattive."
          ],
          "titleUnits": 5.4
        },
        {
          "key": "outputs",
          "label": "Cosa ottieni",
          "image": "details/modello-3d/cosa-ottieni",
          "title": [
            "Il prodotto in 3D."
          ],
          "list": [
            "Il modello con geometria e dettagli del prodotto.",
            "Materiali e finiture digitali concordati.",
            "I file per immagini, video o interattività."
          ],
          "titleUnits": 7.2299
        },
        {
          "key": "start",
          "image": "details/modello-3d/ready-to-start",
          "copy": [
            "Inviaci una foto del prodotto e le sue misure."
          ]
        }
      ]
    },
    {
      "id": "render-animazione",
      "kind": "service",
      "title": "Render & animazione 3D",
      "medium": "digital",
      "cover": "render-animazione-v28",
      "slides": [
        {
          "key": "result",
          "label": "Il servizio",
          "image": "details/render-animazione/cosa-facciamo",
          "title": [
            "Render &",
            "animazione 3D."
          ],
          "copy": [
            "Mostriamo forma, materiali e funzionamento del prodotto, anche prima del prototipo."
          ],
          "titleUnits": 6.9214
        },
        {
          "key": "outputs",
          "label": "Cosa ottieni",
          "image": "details/render-animazione/cosa-ottieni",
          "title": [
            "Render e animazioni."
          ],
          "list": [
            "Le immagini o sequenze animate concordate.",
            "Luce, inquadrature e finitura dei visual.",
            "File nei formati adatti ai canali previsti."
          ],
          "titleUnits": 9.1971
        },
        {
          "key": "start",
          "image": "details/render-animazione/ready-to-start",
          "copy": [
            "Mostraci il prodotto e il dettaglio che fa la differenza."
          ]
        }
      ]
    },
    {
      "id": "realta-aumentata",
      "kind": "service",
      "title": "Realtà aumentata",
      "medium": "digital",
      "cover": "realta-aumentata-v28",
      "slides": [
        {
          "key": "result",
          "label": "Il servizio",
          "image": "details/realta-aumentata/cosa-facciamo",
          "title": [
            "Realtà",
            "aumentata."
          ],
          "copy": [
            "Facciamo vedere il prodotto in scala nello spazio del cliente, dal telefono."
          ],
          "titleUnits": 5.0707
        },
        {
          "key": "outputs",
          "label": "Cosa ottieni",
          "image": "details/realta-aumentata/cosa-ottieni",
          "title": [
            "Il prodotto in AR."
          ],
          "list": [
            "Il modello ottimizzato per la visione in AR.",
            "Una pagina o un accesso dedicato al prodotto.",
            "Verifica sui dispositivi scelti per il progetto."
          ],
          "titleUnits": 7.2269
        },
        {
          "key": "start",
          "image": "details/realta-aumentata/ready-to-start",
          "copy": [
            "Mandaci le misure e una foto dell’oggetto."
          ]
        }
      ]
    },
    {
      "id": "configuratore",
      "kind": "service",
      "title": "Configuratore di prodotto",
      "medium": "digital",
      "cover": "configuratore-v28",
      "slides": [
        {
          "key": "result",
          "label": "Il servizio",
          "image": "details/configuratore/cosa-facciamo",
          "title": [
            "Configuratore",
            "di prodotto."
          ],
          "copy": [
            "Facciamo combinare colori, materiali e accessori direttamente sul prodotto."
          ],
          "titleUnits": 6.2146
        },
        {
          "key": "outputs",
          "label": "Cosa ottieni",
          "image": "details/configuratore/cosa-ottieni",
          "title": [
            "Le varianti da scegliere."
          ],
          "list": [
            "Un’interfaccia per esplorare il prodotto.",
            "Le opzioni e combinazioni concordate.",
            "Un percorso per richiedere informazioni."
          ],
          "titleUnits": 10.2749
        },
        {
          "key": "start",
          "image": "details/configuratore/ready-to-start",
          "copy": [
            "Elenca le varianti che i clienti possono combinare."
          ]
        }
      ]
    },
    {
      "id": "showroom",
      "kind": "service",
      "title": "Showroom interattivo",
      "medium": "digital",
      "cover": "showroom-v28",
      "slides": [
        {
          "key": "result",
          "label": "Il servizio",
          "image": "details/showroom/cosa-facciamo",
          "title": [
            "Showroom",
            "interattivo."
          ],
          "copy": [
            "Costruiamo uno spazio online dove esplorare e confrontare la tua collezione."
          ],
          "titleUnits": 5.0261
        },
        {
          "key": "outputs",
          "label": "Cosa ottieni",
          "image": "details/showroom/cosa-ottieni",
          "title": [
            "Il tuo showroom online."
          ],
          "list": [
            "Uno spazio digitale in cui muoversi.",
            "Schede prodotto e interazioni concordate.",
            "Un’esperienza adatta ai dispositivi previsti."
          ],
          "titleUnits": 10.1572
        },
        {
          "key": "start",
          "image": "details/showroom/ready-to-start",
          "copy": [
            "Scegli i primi prodotti da esporre."
          ]
        }
      ]
    },
    {
      "id": "esperienza-digitale",
      "kind": "service",
      "title": "Esperienza digitale",
      "medium": "digital",
      "cover": "esperienza-digitale-v28",
      "slides": [
        {
          "key": "result",
          "label": "Il servizio",
          "image": "details/esperienza-digitale/cosa-facciamo",
          "title": [
            "Esperienza",
            "digitale."
          ],
          "copy": [
            "Trasformiamo un dettaglio del prodotto in un’esperienza da esplorare."
          ],
          "titleUnits": 5.026
        },
        {
          "key": "outputs",
          "label": "Cosa ottieni",
          "image": "details/esperienza-digitale/cosa-ottieni",
          "title": [
            "Un percorso interattivo."
          ],
          "list": [
            "Il concept e il racconto dell’esperienza.",
            "Le animazioni e le interazioni concordate.",
            "La realizzazione per i dispositivi previsti."
          ],
          "titleUnits": 10.2744
        },
        {
          "key": "start",
          "image": "details/esperienza-digitale/ready-to-start",
          "copy": [
            "Mostraci il dettaglio che vuoi far esplorare."
          ]
        }
      ]
    },
    {
      "id": "landing",
      "kind": "service",
      "title": "Landing page",
      "medium": "digital",
      "cover": "landing-v28",
      "slides": [
        {
          "key": "result",
          "label": "Il servizio",
          "image": "details/landing/cosa-facciamo",
          "title": [
            "Landing",
            "page."
          ],
          "copy": [
            "Portiamo chi arriva dalla campagna a una sola azione, dalla richiesta alla prenotazione."
          ],
          "titleUnits": 3.712
        },
        {
          "key": "outputs",
          "label": "Cosa ottieni",
          "image": "details/landing/cosa-ottieni",
          "title": [
            "La tua offerta online."
          ],
          "list": [
            "Una pagina dedicata alla tua offerta.",
            "Layout per computer e smartphone.",
            "Un invito al contatto chiaro e accessibile."
          ],
          "titleUnits": 8.9507
        },
        {
          "key": "start",
          "image": "details/landing/ready-to-start",
          "copy": [
            "Che cosa deve fare chi arriva dalla tua campagna?"
          ]
        }
      ]
    },
    {
      "id": "sito",
      "kind": "service",
      "title": "Sito web",
      "medium": "digital",
      "cover": "sito-v27",
      "slides": [
        {
          "key": "result",
          "label": "Il servizio",
          "image": "details/sito/cosa-facciamo",
          "title": [
            "Sito",
            "web."
          ],
          "copy": [
            "Organizziamo servizi, lavori e contatti perché chi visita il sito sappia cosa chiederti."
          ],
          "titleUnits": 2.3781
        },
        {
          "key": "outputs",
          "label": "Cosa ottieni",
          "image": "details/sito/cosa-ottieni",
          "title": [
            "Il tuo sito, online."
          ],
          "list": [
            "Pagine per presentare attività e servizi.",
            "Design per computer, tablet e smartphone.",
            "Percorsi chiari verso i tuoi contatti."
          ],
          "titleUnits": 7.2329
        },
        {
          "key": "start",
          "image": "details/sito/ready-to-start",
          "copy": [
            "Inviaci il sito attuale o le domande dei tuoi clienti."
          ]
        }
      ]
    },
    {
      "id": "catalogo",
      "kind": "service",
      "title": "Catalogo online",
      "medium": "digital",
      "cover": "catalogo-v28",
      "slides": [
        {
          "key": "result",
          "label": "Il servizio",
          "image": "details/catalogo/cosa-facciamo",
          "title": [
            "Catalogo",
            "online."
          ],
          "copy": [
            "Riuniamo prodotti, varianti e schede in un catalogo facile da consultare."
          ],
          "titleUnits": 4.1232
        },
        {
          "key": "outputs",
          "label": "Cosa ottieni",
          "image": "details/catalogo/cosa-ottieni",
          "title": [
            "Prodotti da esplorare."
          ],
          "list": [
            "Il catalogo navigabile dei tuoi prodotti.",
            "Categorie, filtri e schede concordati.",
            "Un percorso per chiedere informazioni."
          ],
          "titleUnits": 9.4047
        },
        {
          "key": "start",
          "image": "details/catalogo/ready-to-start",
          "copy": [
            "Mandaci una famiglia di prodotti e una scheda campione."
          ]
        }
      ]
    },
    {
      "id": "ecommerce",
      "kind": "service",
      "title": "E-commerce & gestionale",
      "medium": "digital",
      "cover": "ecommerce-v28",
      "slides": [
        {
          "key": "result",
          "label": "Il servizio",
          "image": "details/ecommerce/cosa-facciamo",
          "title": [
            "E-commerce",
            "& gestionale."
          ],
          "copy": [
            "Colleghiamo prodotti, ordini e gestione interna in un unico percorso di acquisto."
          ],
          "titleUnits": 5.9264
        },
        {
          "key": "outputs",
          "label": "Cosa ottieni",
          "image": "details/ecommerce/cosa-ottieni",
          "title": [
            "Il tuo negozio online."
          ],
          "list": [
            "Catalogo e schede dei tuoi prodotti.",
            "Carrello e percorso di acquisto configurati.",
            "I collegamenti gestionali concordati."
          ],
          "titleUnits": 8.9649
        },
        {
          "key": "start",
          "image": "details/ecommerce/ready-to-start",
          "copy": [
            "Seguici nel percorso di un ordine, dal carrello alla consegna."
          ]
        }
      ]
    },
    {
      "id": "vetrina",
      "kind": "service",
      "title": "Vetrina digitale",
      "medium": "digital",
      "cover": "vetrina-v28",
      "slides": [
        {
          "key": "result",
          "label": "Il servizio",
          "image": "details/vetrina/cosa-facciamo",
          "title": [
            "Vetrina",
            "digitale."
          ],
          "copy": [
            "Mettiamo in primo piano offerta, orari e indicazioni per raggiungerti."
          ],
          "titleUnits": 3.5163
        },
        {
          "key": "outputs",
          "label": "Cosa ottieni",
          "image": "details/vetrina/cosa-ottieni",
          "title": [
            "La tua pagina vetrina."
          ],
          "list": [
            "Una pagina che presenta la tua attività.",
            "Orari e indicazioni organizzati.",
            "Collegamenti diretti ai tuoi contatti."
          ],
          "titleUnits": 9.3554
        },
        {
          "key": "start",
          "image": "details/vetrina/ready-to-start",
          "copy": [
            "Inviaci indirizzo, orari e il tuo contatto preferito."
          ]
        }
      ]
    },
    {
      "id": "menu-digitale",
      "kind": "service",
      "title": "Menù digitale",
      "medium": "digital",
      "cover": "menu-digitale-v28",
      "slides": [
        {
          "key": "result",
          "label": "Il servizio",
          "image": "details/menu-digitale/cosa-facciamo",
          "title": [
            "Menù",
            "digitale."
          ],
          "copy": [
            "Portiamo piatti, prezzi e variazioni in un menù leggibile dal telefono."
          ],
          "titleUnits": 3.5163
        },
        {
          "key": "outputs",
          "label": "Cosa ottieni",
          "image": "details/menu-digitale/cosa-ottieni",
          "title": [
            "Il menù a portata di QR."
          ],
          "list": [
            "Il menù consultabile da smartphone.",
            "Il link e il QR per accedere al menù.",
            "La struttura di aggiornamento concordata."
          ],
          "titleUnits": 10.12
        },
        {
          "key": "start",
          "image": "details/menu-digitale/ready-to-start",
          "copy": [
            "Inviaci il menù di oggi e indicaci cosa cambia più spesso."
          ]
        }
      ]
    },
    {
      "id": "video-aziendali",
      "kind": "service",
      "title": "Video aziendali",
      "medium": "digital",
      "cover": "video-aziendali-v28",
      "slides": [
        {
          "key": "result",
          "label": "Il servizio",
          "image": "details/video-aziendali/cosa-facciamo",
          "title": [
            "Video",
            "aziendali."
          ],
          "copy": [
            "Raccontiamo chi lavora in azienda e come nasce il tuo prodotto."
          ],
          "titleUnits": 4.2445
        },
        {
          "key": "outputs",
          "label": "Cosa ottieni",
          "image": "details/video-aziendali/cosa-ottieni",
          "title": [
            "La tua attività in video."
          ],
          "list": [
            "Il video completo, selezionato e montato.",
            "La lavorazione visiva e sonora concordata.",
            "I file pronti per i canali che utilizzi."
          ],
          "titleUnits": 9.6122
        },
        {
          "key": "start",
          "image": "details/video-aziendali/ready-to-start",
          "copy": [
            "Quale parte dell’azienda vorresti mostrare a un nuovo cliente?"
          ]
        }
      ]
    },
    {
      "id": "video-esplicativi",
      "kind": "service",
      "title": "Video esplicativi",
      "medium": "digital",
      "cover": "video-esplicativi-v28",
      "slides": [
        {
          "key": "result",
          "label": "Il servizio",
          "image": "details/video-esplicativi/cosa-facciamo",
          "title": [
            "Video",
            "esplicativi."
          ],
          "copy": [
            "Mostriamo un passaggio alla volta come usare il tuo prodotto."
          ],
          "titleUnits": 4.6613
        },
        {
          "key": "outputs",
          "label": "Cosa ottieni",
          "image": "details/video-esplicativi/cosa-ottieni",
          "title": [
            "La spiegazione in video."
          ],
          "list": [
            "Un video con i passaggi in ordine chiaro.",
            "Grafica e titoli che aiutano a capire.",
            "Le esportazioni previste dal progetto."
          ],
          "titleUnits": 10.5039
        },
        {
          "key": "start",
          "image": "details/video-esplicativi/ready-to-start",
          "copy": [
            "Mostraci il passaggio su cui i clienti chiedono aiuto."
          ]
        }
      ]
    },
    {
      "id": "video-social",
      "kind": "service",
      "title": "Video social & reel",
      "medium": "digital",
      "cover": "video-social-v28",
      "slides": [
        {
          "key": "result",
          "label": "Il servizio",
          "image": "details/video-social/cosa-facciamo",
          "title": [
            "Video social",
            "& reel."
          ],
          "copy": [
            "Montiamo reel brevi attorno al prodotto e al canale in cui li pubblicherai."
          ],
          "titleUnits": 5.4352
        },
        {
          "key": "outputs",
          "label": "Cosa ottieni",
          "image": "details/video-social/cosa-ottieni",
          "title": [
            "Video pronti per i social."
          ],
          "list": [
            "I video montati nei formati concordati.",
            "Titoli e adattamenti previsti dal progetto.",
            "I file finali pronti per la pubblicazione."
          ],
          "titleUnits": 10.4216
        },
        {
          "key": "start",
          "image": "details/video-social/ready-to-start",
          "copy": [
            "Quale prodotto vuoi far conoscere nel prossimo reel?"
          ]
        }
      ]
    },
    {
      "id": "video-lancio",
      "kind": "service",
      "title": "Video di lancio",
      "medium": "digital",
      "cover": "video-lancio-v28",
      "slides": [
        {
          "key": "result",
          "label": "Il servizio",
          "image": "details/video-lancio/cosa-facciamo",
          "title": [
            "Video",
            "di lancio."
          ],
          "copy": [
            "Presentiamo il prodotto e la novità che vuoi far ricordare al lancio."
          ],
          "titleUnits": 3.985
        },
        {
          "key": "outputs",
          "label": "Cosa ottieni",
          "image": "details/video-lancio/cosa-ottieni",
          "title": [
            "Il tuo lancio in video."
          ],
          "list": [
            "Il video di lancio completo e montato.",
            "Titoli ed elementi grafici concordati.",
            "I file nei formati scelti per la campagna."
          ],
          "titleUnits": 8.7825
        },
        {
          "key": "start",
          "image": "details/video-lancio/ready-to-start",
          "copy": [
            "Dicci quando esce il prodotto e che cosa introduce."
          ]
        }
      ]
    },
    {
      "id": "teaser",
      "kind": "service",
      "title": "Teaser",
      "medium": "digital",
      "cover": "teaser-v28",
      "slides": [
        {
          "key": "result",
          "label": "Il servizio",
          "image": "details/teaser/cosa-facciamo",
          "title": [
            "Teaser."
          ],
          "copy": [
            "Sveliamo un dettaglio per anticipare l’uscita del progetto."
          ],
          "titleUnits": 3.4946
        },
        {
          "key": "outputs",
          "label": "Cosa ottieni",
          "image": "details/teaser/cosa-ottieni",
          "title": [
            "La tua prima anteprima."
          ],
          "list": [
            "Un teaser breve, selezionato e montato.",
            "I titoli e la chiusura concordati.",
            "I file per i canali di diffusione scelti."
          ],
          "titleUnits": 10.3034
        },
        {
          "key": "start",
          "image": "details/teaser/ready-to-start",
          "copy": [
            "Che cosa vuoi svelare adesso e cosa deve aspettare?"
          ]
        }
      ]
    },
    {
      "id": "motion",
      "kind": "service",
      "title": "Motion Graphics",
      "medium": "digital",
      "cover": "motion-v28",
      "slides": [
        {
          "key": "result",
          "label": "Il servizio",
          "image": "details/motion/cosa-facciamo",
          "title": [
            "Motion",
            "Graphics."
          ],
          "copy": [
            "Animiamo testo e grafica per rendere leggibile il tuo messaggio."
          ],
          "titleUnits": 4.3522
        },
        {
          "key": "outputs",
          "label": "Cosa ottieni",
          "image": "details/motion/cosa-ottieni",
          "title": [
            "Le tue grafiche animate."
          ],
          "list": [
            "Le sequenze animate previste dal progetto.",
            "Le versioni in loop, quando concordate.",
            "I file nei formati adatti ai tuoi canali."
          ],
          "titleUnits": 10.5425
        },
        {
          "key": "start",
          "image": "details/motion/ready-to-start",
          "copy": [
            "Mandaci la grafica e il messaggio da mettere in movimento."
          ]
        }
      ]
    },
    {
      "id": "foto-prodotti",
      "kind": "service",
      "title": "Foto prodotti e servizi",
      "medium": "digital",
      "cover": "foto-prodotti-v28",
      "slides": [
        {
          "key": "result",
          "label": "Il servizio",
          "image": "details/foto-prodotti/cosa-facciamo",
          "title": [
            "Foto prodotti",
            "e servizi."
          ],
          "copy": [
            "Fotografiamo forma, finiture e dettagli che guidano la scelta."
          ],
          "titleUnits": 5.722
        },
        {
          "key": "outputs",
          "label": "Cosa ottieni",
          "image": "details/foto-prodotti/cosa-ottieni",
          "title": [
            "Le tue foto di prodotto."
          ],
          "list": [
            "Scatti selezionati e lavorati con cura.",
            "Una serie coerente per luce e composizione.",
            "File nei formati concordati per web e stampa."
          ],
          "titleUnits": 9.9474
        },
        {
          "key": "start",
          "image": "details/foto-prodotti/ready-to-start",
          "copy": [
            "Scegli un prodotto e il dettaglio che i clienti chiedono di vedere."
          ]
        }
      ]
    },
    {
      "id": "foto-spazi",
      "kind": "service",
      "title": "Foto di spazi e ambienti",
      "medium": "digital",
      "cover": "foto-spazi-v28",
      "slides": [
        {
          "key": "result",
          "label": "Il servizio",
          "image": "details/foto-spazi/cosa-facciamo",
          "title": [
            "Foto di spazi",
            "e ambienti."
          ],
          "copy": [
            "Fotografiamo gli ambienti seguendo il percorso di chi entra."
          ],
          "titleUnits": 5.6494
        },
        {
          "key": "outputs",
          "label": "Cosa ottieni",
          "image": "details/foto-spazi/cosa-ottieni",
          "title": [
            "I tuoi spazi, in foto."
          ],
          "list": [
            "Fotografie selezionate e post-prodotte.",
            "Viste d’insieme e dettagli degli ambienti.",
            "File pronti per i canali di utilizzo scelti."
          ],
          "titleUnits": 8.0955
        },
        {
          "key": "start",
          "image": "details/foto-spazi/ready-to-start",
          "copy": [
            "Inviaci due foto degli ambienti e gli orari di accesso."
          ]
        }
      ]
    },
    {
      "id": "foto-emozionali",
      "kind": "service",
      "title": "Foto emozionali",
      "medium": "digital",
      "cover": "foto-emozionali-v28",
      "slides": [
        {
          "key": "result",
          "label": "Il servizio",
          "image": "details/foto-emozionali/cosa-facciamo",
          "title": [
            "Foto",
            "emozionali."
          ],
          "copy": [
            "Costruiamo una scena che lega il prodotto a un gesto o a un’atmosfera."
          ],
          "titleUnits": 5.1163
        },
        {
          "key": "outputs",
          "label": "Cosa ottieni",
          "image": "details/foto-emozionali/cosa-ottieni",
          "title": [
            "Immagini di campagna."
          ],
          "list": [
            "Un concept visivo condiviso con il brand.",
            "Le immagini della campagna lavorate.",
            "Gli adattamenti nei formati concordati."
          ],
          "titleUnits": 10.2167
        },
        {
          "key": "start",
          "image": "details/foto-emozionali/ready-to-start",
          "copy": [
            "Quale sensazione vuoi associare al prodotto?"
          ]
        }
      ]
    },
    {
      "id": "template-social",
      "kind": "service",
      "title": "Template social",
      "medium": "digital",
      "cover": "template-social-v28",
      "slides": [
        {
          "key": "result",
          "label": "Il servizio",
          "image": "details/template-social/cosa-facciamo",
          "title": [
            "Template",
            "social."
          ],
          "copy": [
            "Prepariamo formati riutilizzabili per chi pubblica i tuoi contenuti."
          ],
          "titleUnits": 4.3279
        },
        {
          "key": "outputs",
          "label": "Cosa ottieni",
          "image": "details/template-social/cosa-ottieni",
          "title": [
            "Modelli da riutilizzare."
          ],
          "list": [
            "Una serie di layout coordinati al brand.",
            "Modelli modificabili nello strumento scelto.",
            "Indicazioni essenziali per utilizzarli."
          ],
          "titleUnits": 9.4101
        },
        {
          "key": "start",
          "image": "details/template-social/ready-to-start",
          "copy": [
            "Mandaci tre post che il team pubblica spesso."
          ]
        }
      ]
    },
    {
      "id": "grafiche-pubblicitarie",
      "kind": "service",
      "title": "Grafiche pubblicitarie",
      "medium": "digital",
      "cover": "grafiche-pubblicitarie-v28",
      "slides": [
        {
          "key": "result",
          "label": "Il servizio",
          "image": "details/grafiche-pubblicitarie/cosa-facciamo",
          "title": [
            "Grafiche",
            "pubblicitarie."
          ],
          "copy": [
            "Adattiamo offerta e invito all’azione ai formati della campagna."
          ],
          "titleUnits": 5.6742
        },
        {
          "key": "outputs",
          "label": "Cosa ottieni",
          "image": "details/grafiche-pubblicitarie/cosa-ottieni",
          "title": [
            "Il visual della campagna."
          ],
          "list": [
            "Il visual che presenta la tua offerta.",
            "Gli adattamenti per i canali concordati.",
            "I file pronti per pubblicazione o stampa."
          ],
          "titleUnits": 10.6085
        },
        {
          "key": "start",
          "image": "details/grafiche-pubblicitarie/ready-to-start",
          "copy": [
            "Inviaci l’offerta, la scadenza e i formati disponibili."
          ]
        }
      ]
    },
    {
      "id": "insegne",
      "kind": "service",
      "title": "Insegne e vetrofanie",
      "medium": "physical",
      "cover": "insegne-v28",
      "slides": [
        {
          "key": "result",
          "label": "Il servizio",
          "image": "details/insegne/cosa-facciamo",
          "title": [
            "Insegne e",
            "vetrofanie."
          ],
          "copy": [
            "Progettiamo insegne e vetrofanie leggibili dal punto di arrivo dei clienti."
          ],
          "titleUnits": 4.8122
        },
        {
          "key": "outputs",
          "label": "Cosa ottieni",
          "image": "details/insegne/cosa-ottieni",
          "title": [
            "Il progetto d’insegna."
          ],
          "list": [
            "La proposta grafica sulle tue superfici.",
            "Gli adattamenti alle misure concordate.",
            "I file esecutivi da consegnare al fornitore."
          ],
          "titleUnits": 9.1716
        },
        {
          "key": "start",
          "image": "details/insegne/ready-to-start",
          "copy": [
            "Fotografa la facciata dal punto in cui arriva il cliente."
          ]
        }
      ]
    },
    {
      "id": "espositori",
      "kind": "service",
      "title": "Espositori e fiere",
      "medium": "physical",
      "cover": "espositori-v28",
      "slides": [
        {
          "key": "result",
          "label": "Il servizio",
          "image": "details/espositori/cosa-facciamo",
          "title": [
            "Espositori",
            "e fiere."
          ],
          "copy": [
            "Organizziamo prodotti e messaggi nello spazio del tuo stand."
          ],
          "titleUnits": 4.4303
        },
        {
          "key": "outputs",
          "label": "Cosa ottieni",
          "image": "details/espositori/cosa-ottieni",
          "title": [
            "Le grafiche del tuo stand."
          ],
          "list": [
            "Una grafica coerente per l’allestimento.",
            "Gli adattamenti ai supporti scelti.",
            "I file esecutivi pronti per la produzione."
          ],
          "titleUnits": 11.0416
        },
        {
          "key": "start",
          "image": "details/espositori/ready-to-start",
          "copy": [
            "Inviaci la pianta dello stand e le misure degli espositori."
          ]
        }
      ]
    },
    {
      "id": "grafica-spazi",
      "kind": "service",
      "title": "Grafica per gli spazi",
      "medium": "physical",
      "cover": "grafica-spazi-v28",
      "slides": [
        {
          "key": "result",
          "label": "Il servizio",
          "image": "details/grafica-spazi/cosa-facciamo",
          "title": [
            "Grafica",
            "per gli spazi."
          ],
          "copy": [
            "Disegniamo segnaletica e grafiche per orientare chi visita i tuoi spazi."
          ],
          "titleUnits": 5.5727
        },
        {
          "key": "outputs",
          "label": "Cosa ottieni",
          "image": "details/grafica-spazi/cosa-ottieni",
          "title": [
            "Identità negli spazi."
          ],
          "list": [
            "Un concept grafico per i tuoi ambienti.",
            "Le grafiche e la segnaletica concordate.",
            "File sulle misure richieste dal fornitore."
          ],
          "titleUnits": 8.3515
        },
        {
          "key": "start",
          "image": "details/grafica-spazi/ready-to-start",
          "copy": [
            "Da dove entra il visitatore e dove deve arrivare?"
          ]
        }
      ]
    },
    {
      "id": "branding",
      "kind": "service",
      "title": "Branding & restyling",
      "medium": "digital",
      "cover": "branding-v28",
      "slides": [
        {
          "key": "result",
          "label": "Il servizio",
          "image": "details/branding/cosa-facciamo",
          "title": [
            "Branding &",
            "restyling."
          ],
          "copy": [
            "Creiamo o aggiorniamo marchio, colori e caratteri della tua attività."
          ],
          "titleUnits": 4.9569
        },
        {
          "key": "outputs",
          "label": "Cosa ottieni",
          "image": "details/branding/cosa-ottieni",
          "title": [
            "La tua identità."
          ],
          "list": [
            "Il marchio e le sue versioni concordate.",
            "Palette e caratteri scelti per il tuo brand.",
            "I file per le applicazioni previste."
          ],
          "titleUnits": 6.4069
        },
        {
          "key": "start",
          "image": "details/branding/ready-to-start",
          "copy": [
            "Mandaci il marchio attuale e due esempi di come lo usi."
          ]
        }
      ]
    },
    {
      "id": "guida-brand",
      "kind": "service",
      "title": "Guida del brand",
      "medium": "digital",
      "cover": "guida-brand-v28",
      "slides": [
        {
          "key": "result",
          "label": "Il servizio",
          "image": "details/guida-brand/cosa-facciamo",
          "title": [
            "Guida",
            "del brand."
          ],
          "copy": [
            "Raccogliamo le regole per applicare il marchio su stampa e schermo."
          ],
          "titleUnits": 4.5339
        },
        {
          "key": "outputs",
          "label": "Cosa ottieni",
          "image": "details/guida-brand/cosa-ottieni",
          "title": [
            "Le regole del brand."
          ],
          "list": [
            "Una guida digitale da consultare e condividere.",
            "Le indicazioni per logo, colori e caratteri.",
            "Esempi sui supporti concordati."
          ],
          "titleUnits": 8.7583
        },
        {
          "key": "start",
          "image": "details/guida-brand/ready-to-start",
          "copy": [
            "Inviaci il logo e due materiali preparati da persone diverse."
          ]
        }
      ]
    },
    {
      "id": "presentazione",
      "kind": "service",
      "title": "Presentazione aziendale",
      "medium": "digital",
      "cover": "presentazione-v28",
      "slides": [
        {
          "key": "result",
          "label": "Il servizio",
          "image": "details/presentazione/cosa-facciamo",
          "title": [
            "Presentazione",
            "aziendale."
          ],
          "copy": [
            "Diamo ordine a dati e argomenti per la tua prossima presentazione."
          ],
          "titleUnits": 6.4157
        },
        {
          "key": "outputs",
          "label": "Cosa ottieni",
          "image": "details/presentazione/cosa-ottieni",
          "title": [
            "Le tue slide coordinate."
          ],
          "list": [
            "Una presentazione coerente con il brand.",
            "Contenuti ordinati in una sequenza chiara.",
            "I file nel formato digitale concordato."
          ],
          "titleUnits": 10.1444
        },
        {
          "key": "start",
          "image": "details/presentazione/ready-to-start",
          "copy": [
            "A chi presenterai l’azienda e che decisione vuoi facilitare?"
          ]
        }
      ]
    },
    {
      "id": "menu-listini",
      "kind": "service",
      "title": "Menù & listini",
      "medium": "physical",
      "cover": "menu-listini-v28",
      "slides": [
        {
          "key": "result",
          "label": "Il servizio",
          "image": "details/menu-listini/cosa-facciamo",
          "title": [
            "Menù",
            "& listini."
          ],
          "copy": [
            "Impaginiamo proposte e prezzi per facilitare la scelta al banco o al tavolo."
          ],
          "titleUnits": 3.3614
        },
        {
          "key": "outputs",
          "label": "Cosa ottieni",
          "image": "details/menu-listini/cosa-ottieni",
          "title": [
            "La tua offerta in ordine."
          ],
          "list": [
            "Il progetto grafico del menù o listino.",
            "Le pagine con i contenuti forniti e verificati.",
            "I file per stampa o consultazione digitale."
          ],
          "titleUnits": 10.0687
        },
        {
          "key": "start",
          "image": "details/menu-listini/ready-to-start",
          "copy": [
            "Inviaci il listino aggiornato e il formato che usi in sala."
          ]
        }
      ]
    },
    {
      "id": "brochure",
      "kind": "service",
      "title": "Cataloghi & brochure",
      "medium": "physical",
      "cover": "brochure-v28",
      "slides": [
        {
          "key": "result",
          "label": "Il servizio",
          "image": "details/brochure/cosa-facciamo",
          "title": [
            "Cataloghi",
            "& brochure."
          ],
          "copy": [
            "Diamo a prodotti e servizi un ordine chiaro da sfogliare."
          ],
          "titleUnits": 5.254
        },
        {
          "key": "outputs",
          "label": "Cosa ottieni",
          "image": "details/brochure/cosa-ottieni",
          "title": [
            "La tua offerta da sfogliare."
          ],
          "list": [
            "Un impaginato completo di testi e immagini.",
            "Un PDF per la consultazione digitale.",
            "Gli esecutivi per la stampa concordata."
          ],
          "titleUnits": 11.3812
        },
        {
          "key": "start",
          "image": "details/brochure/ready-to-start",
          "copy": [
            "Mandaci indice, testi disponibili e numero di referenze."
          ]
        }
      ]
    },
    {
      "id": "biglietti",
      "kind": "service",
      "title": "Biglietti da visita",
      "medium": "physical",
      "cover": "biglietti-v28",
      "slides": [
        {
          "key": "result",
          "label": "Il servizio",
          "image": "details/biglietti/cosa-facciamo",
          "title": [
            "Biglietti",
            "da visita."
          ],
          "copy": [
            "Progettiamo un biglietto che renda immediato ritrovare il tuo contatto."
          ],
          "titleUnits": 3.9611
        },
        {
          "key": "outputs",
          "label": "Cosa ottieni",
          "image": "details/biglietti/cosa-ottieni",
          "title": [
            "I tuoi contatti, pronti."
          ],
          "list": [
            "Il layout del fronte e del retro.",
            "Le personalizzazioni concordate.",
            "Gli esecutivi pronti per la stampa."
          ],
          "titleUnits": 8.7906
        },
        {
          "key": "start",
          "image": "details/biglietti/ready-to-start",
          "copy": [
            "Quale recapito deve trovare subito chi riceve il biglietto?"
          ]
        }
      ]
    },
    {
      "id": "carta",
      "kind": "service",
      "title": "Carta intestata",
      "medium": "physical",
      "cover": "carta-v28",
      "slides": [
        {
          "key": "result",
          "label": "Il servizio",
          "image": "details/carta/cosa-facciamo",
          "title": [
            "Carta",
            "intestata."
          ],
          "copy": [
            "Adattiamo intestazione e recapiti ai documenti che invii ogni giorno."
          ],
          "titleUnits": 4.1023
        },
        {
          "key": "outputs",
          "label": "Cosa ottieni",
          "image": "details/carta/cosa-ottieni",
          "title": [
            "Documenti coordinati."
          ],
          "list": [
            "Il layout della carta intestata.",
            "La versione digitale concordata.",
            "I file per la stampa, se prevista."
          ],
          "titleUnits": 9.6698
        },
        {
          "key": "start",
          "image": "details/carta/ready-to-start",
          "copy": [
            "Mandaci un esempio del documento che invii più spesso."
          ]
        }
      ]
    },
    {
      "id": "moduli",
      "kind": "service",
      "title": "Moduli & strumenti",
      "medium": "physical",
      "cover": "moduli-v28",
      "slides": [
        {
          "key": "result",
          "label": "Il servizio",
          "image": "details/moduli/cosa-facciamo",
          "title": [
            "Moduli",
            "& strumenti."
          ],
          "copy": [
            "Organizziamo i campi seguendo l’ordine in cui il modulo viene compilato."
          ],
          "titleUnits": 5.3387
        },
        {
          "key": "outputs",
          "label": "Cosa ottieni",
          "image": "details/moduli/cosa-ottieni",
          "title": [
            "Moduli pronti all’uso."
          ],
          "list": [
            "I moduli operativi impaginati.",
            "Una struttura di compilazione chiara.",
            "I file per gli utilizzi concordati."
          ],
          "titleUnits": 9.0004
        },
        {
          "key": "start",
          "image": "details/moduli/ready-to-start",
          "copy": [
            "Inviaci una copia vuota del modulo in uso."
          ]
        }
      ]
    },
    {
      "id": "merchandising",
      "kind": "service",
      "title": "Merchandising & kit brand",
      "medium": "physical",
      "cover": "merchandising-v28",
      "slides": [
        {
          "key": "result",
          "label": "Il servizio",
          "image": "details/merchandising/cosa-facciamo",
          "title": [
            "Merchandising &",
            "kit brand."
          ],
          "copy": [
            "Coordiniamo oggetti, confezione e marchio per il tuo kit."
          ],
          "titleUnits": 7.5038
        },
        {
          "key": "outputs",
          "label": "Cosa ottieni",
          "image": "details/merchandising/cosa-ottieni",
          "title": [
            "Il tuo kit coordinato."
          ],
          "list": [
            "Le proposte grafiche sui supporti scelti.",
            "Le applicazioni del marchio concordate.",
            "I file pronti per il tuo fornitore."
          ],
          "titleUnits": 8.5185
        },
        {
          "key": "start",
          "image": "details/merchandising/ready-to-start",
          "copy": [
            "Chi riceverà il kit e in quale occasione?"
          ]
        }
      ]
    },
    {
      "id": "tessere",
      "kind": "service",
      "title": "Gift card & tessere NFC",
      "medium": "physical",
      "cover": "tessere-v28",
      "slides": [
        {
          "key": "result",
          "label": "Il servizio",
          "image": "details/tessere/cosa-facciamo",
          "title": [
            "Gift card &",
            "tessere NFC."
          ],
          "copy": [
            "Progettiamo carte regalo e tessere NFC attorno al loro utilizzo."
          ],
          "titleUnits": 5.847
        },
        {
          "key": "outputs",
          "label": "Cosa ottieni",
          "image": "details/tessere/cosa-ottieni",
          "title": [
            "Le tue card coordinate."
          ],
          "list": [
            "La grafica di card e tessere su misura.",
            "I file esecutivi per la produzione.",
            "Il link NFC verificato, se previsto."
          ],
          "titleUnits": 10.1201
        },
        {
          "key": "start",
          "image": "details/tessere/ready-to-start",
          "copy": [
            "Dicci che cosa deve aprirsi al tocco della tessera."
          ]
        }
      ]
    },
    {
      "id": "gadget",
      "kind": "service",
      "title": "Gadget & regali aziendali",
      "medium": "physical",
      "cover": "gadget-v28",
      "slides": [
        {
          "key": "result",
          "label": "Il servizio",
          "image": "details/gadget/cosa-facciamo",
          "title": [
            "Gadget &",
            "regali aziendali."
          ],
          "copy": [
            "Scegliamo oggetto e personalizzazione per l’occasione che hai in mente."
          ],
          "titleUnits": 6.7943
        },
        {
          "key": "outputs",
          "label": "Cosa ottieni",
          "image": "details/gadget/cosa-ottieni",
          "title": [
            "Regali con il tuo brand."
          ],
          "list": [
            "Una proposta di oggetti da personalizzare.",
            "Le grafiche coordinate della serie.",
            "I file per i fornitori concordati."
          ],
          "titleUnits": 9.8956
        },
        {
          "key": "start",
          "image": "details/gadget/ready-to-start",
          "copy": [
            "Per quale occasione e per quante persone ti serve il regalo?"
          ]
        }
      ]
    },
    {
      "id": "scatole",
      "kind": "service",
      "title": "Scatole & confezioni",
      "medium": "physical",
      "cover": "scatole-v28",
      "slides": [
        {
          "key": "result",
          "label": "Il servizio",
          "image": "details/scatole/cosa-facciamo",
          "title": [
            "Scatole &",
            "confezioni."
          ],
          "copy": [
            "Disegniamo la confezione sulle misure del prodotto e sulla fustella."
          ],
          "titleUnits": 4.962
        },
        {
          "key": "outputs",
          "label": "Cosa ottieni",
          "image": "details/scatole/cosa-ottieni",
          "title": [
            "Il tuo packaging."
          ],
          "list": [
            "La grafica esterna e interna concordata.",
            "L’impaginazione sulla fustella fornita.",
            "I file esecutivi per la produzione."
          ],
          "titleUnits": 7.2244
        },
        {
          "key": "start",
          "image": "details/scatole/ready-to-start",
          "copy": [
            "Hai la fustella del produttore o un campione da misurare?"
          ]
        }
      ]
    },
    {
      "id": "shopper",
      "kind": "service",
      "title": "Shopper & sacchetti",
      "medium": "physical",
      "cover": "shopper-v28",
      "slides": [
        {
          "key": "result",
          "label": "Il servizio",
          "image": "details/shopper/cosa-facciamo",
          "title": [
            "Shopper &",
            "sacchetti."
          ],
          "copy": [
            "Progettiamo borse e sacchetti per formato, peso e identità del prodotto."
          ],
          "titleUnits": 4.7869
        },
        {
          "key": "outputs",
          "label": "Cosa ottieni",
          "image": "details/shopper/cosa-ottieni",
          "title": [
            "La tua shopper."
          ],
          "list": [
            "La proposta grafica coordinata al brand.",
            "Gli adattamenti ai formati concordati.",
            "I file esecutivi per la produzione."
          ],
          "titleUnits": 6.9031
        },
        {
          "key": "start",
          "image": "details/shopper/ready-to-start",
          "copy": [
            "Che cosa deve contenere la shopper?"
          ]
        }
      ]
    },
    {
      "id": "etichette",
      "kind": "service",
      "title": "Etichette & cartellini",
      "medium": "physical",
      "cover": "etichette-v28",
      "slides": [
        {
          "key": "result",
          "label": "Il servizio",
          "image": "details/etichette/cosa-facciamo",
          "title": [
            "Etichette &",
            "cartellini."
          ],
          "copy": [
            "Rendiamo riconoscibili le varianti e leggibili le informazioni in poco spazio."
          ],
          "titleUnits": 4.8
        },
        {
          "key": "outputs",
          "label": "Cosa ottieni",
          "image": "details/etichette/cosa-ottieni",
          "title": [
            "Etichette coordinate."
          ],
          "list": [
            "La grafica di etichette o cartellini.",
            "Le varianti per le referenze concordate.",
            "I file nel formato richiesto dal fornitore."
          ],
          "titleUnits": 9.0366
        },
        {
          "key": "start",
          "image": "details/etichette/ready-to-start",
          "copy": [
            "Mandaci la referenza più complessa e la misura utile."
          ]
        }
      ]
    },
    {
      "id": "trailer",
      "kind": "service",
      "title": "Trailer",
      "medium": "digital",
      "cover": "trailer-v28",
      "slides": [
        {
          "key": "result",
          "label": "Il servizio",
          "image": "details/trailer/cosa-facciamo",
          "title": [
            "Trailer."
          ],
          "copy": [
            "Selezioniamo le scene che introducono la storia e la sua uscita."
          ],
          "titleUnits": 3.1701
        },
        {
          "key": "outputs",
          "label": "Cosa ottieni",
          "image": "details/trailer/cosa-ottieni",
          "title": [
            "Il trailer del progetto."
          ],
          "list": [
            "Il trailer completo, selezionato e montato.",
            "I titoli e la struttura narrativa concordati.",
            "Le versioni per i canali di diffusione scelti."
          ],
          "titleUnits": 8.8729
        },
        {
          "key": "start",
          "image": "details/trailer/ready-to-start",
          "copy": [
            "Condividi i materiali disponibili e la data di uscita."
          ]
        }
      ]
    },
    {
      "id": "logo-animato",
      "kind": "service",
      "title": "Logo animato",
      "medium": "digital",
      "cover": "logo-animato-v28",
      "slides": [
        {
          "key": "result",
          "label": "Il servizio",
          "image": "details/logo-animato/cosa-facciamo",
          "title": [
            "Logo",
            "animato."
          ],
          "copy": [
            "Diamo movimento al tuo marchio per aperture, sigle e chiusure."
          ],
          "titleUnits": 3.9318
        },
        {
          "key": "outputs",
          "label": "Cosa ottieni",
          "image": "details/logo-animato/cosa-ottieni",
          "title": [
            "Il tuo logo in movimento."
          ],
          "list": [
            "L’animazione realizzata sul tuo marchio.",
            "Le versioni per sfondi e formati concordati.",
            "I file pronti da inserire nei tuoi contenuti."
          ],
          "titleUnits": 10.6334
        },
        {
          "key": "start",
          "image": "details/logo-animato/ready-to-start",
          "copy": [
            "Mandaci il marchio vettoriale e il punto in cui deve apparire."
          ]
        }
      ]
    },
    {
      "id": "foto-food",
      "kind": "service",
      "title": "Fotografia food",
      "medium": "digital",
      "cover": "foto-food-v28",
      "slides": [
        {
          "key": "result",
          "label": "Il servizio",
          "image": "details/foto-food/cosa-facciamo",
          "title": [
            "Fotografia",
            "food."
          ],
          "copy": [
            "Fotografiamo i piatti per menù, sito e comunicazione del locale."
          ],
          "titleUnits": 4.6223
        },
        {
          "key": "outputs",
          "label": "Cosa ottieni",
          "image": "details/foto-food/cosa-ottieni",
          "title": [
            "Il tuo menù, in foto."
          ],
          "list": [
            "Fotografie selezionate e post-prodotte.",
            "Uno stile coerente con il tuo locale.",
            "File nei formati concordati per i tuoi canali."
          ],
          "titleUnits": 8.3134
        },
        {
          "key": "start",
          "image": "details/foto-food/ready-to-start",
          "copy": [
            "Quale piatto deve convincere il cliente ad aprire il menù?"
          ]
        }
      ]
    },
    {
      "id": "app-dedicata",
      "kind": "service",
      "title": "App dedicata",
      "medium": "digital",
      "cover": "app-dedicata-v28",
      "slides": [
        {
          "key": "result",
          "label": "Il servizio",
          "image": "details/app-dedicata/cosa-facciamo",
          "title": [
            "App",
            "dedicata."
          ],
          "copy": [
            "Trasformiamo un passaggio ripetitivo del team in un flusso su misura."
          ],
          "titleUnits": 4.1877
        },
        {
          "key": "outputs",
          "label": "Cosa ottieni",
          "image": "details/app-dedicata/cosa-ottieni",
          "title": [
            "La tua app su misura."
          ],
          "list": [
            "Il progetto dell’esperienza utente.",
            "Le interfacce e le funzioni concordate.",
            "L’app sviluppata per il contesto previsto."
          ],
          "titleUnits": 9.3509
        },
        {
          "key": "start",
          "image": "details/app-dedicata/ready-to-start",
          "copy": [
            "Descrivi il passaggio che vuoi semplificare."
          ]
        }
      ]
    },
    {
      "id": "custom-digital",
      "kind": "service",
      "title": "Soluzione digitale su misura",
      "medium": "digital",
      "cover": "details/custom-digital/cosa-facciamo",
      "slides": [
        {
          "key": "result",
          "label": "Il servizio",
          "image": "details/custom-digital/cosa-facciamo",
          "title": [
            "Soluzione digitale su misura"
          ],
          "copy": [
            "Definiamo con te uno strumento digitale per un’esigenza fuori catalogo."
          ],
          "titleUnits": 5.026
        },
        {
          "key": "outputs",
          "label": "Cosa ottieni",
          "image": "details/custom-digital/cosa-ottieni",
          "title": [
            "Un percorso interattivo."
          ],
          "list": [
            "Una mappa del flusso e dei vincoli.",
            "Una proposta con funzioni, dispositivi e priorità.",
            "Un perimetro di lavoro su cui decidere."
          ],
          "titleUnits": 10.2744
        },
        {
          "key": "start",
          "image": "details/custom-digital/ready-to-start",
          "copy": [
            "Raccontaci il passaggio che oggi svolgi a mano."
          ]
        }
      ]
    },
    {
      "id": "custom-physical",
      "kind": "service",
      "title": "Supporto fisico su misura",
      "medium": "physical",
      "cover": "details/custom-physical/cosa-facciamo",
      "slides": [
        {
          "key": "result",
          "label": "Il servizio",
          "image": "details/custom-physical/cosa-facciamo",
          "title": [
            "Supporto fisico su misura"
          ],
          "copy": [
            "Progettiamo un supporto fisico attorno a spazio, materiali e utilizzo."
          ],
          "titleUnits": 4.8122
        },
        {
          "key": "outputs",
          "label": "Cosa ottieni",
          "image": "details/custom-physical/cosa-ottieni",
          "title": [
            "Il progetto d’insegna."
          ],
          "list": [
            "Una proposta di formato e materiali.",
            "Un impianto grafico in scala.",
            "Le specifiche da condividere con il produttore."
          ],
          "titleUnits": 9.1716
        },
        {
          "key": "start",
          "image": "details/custom-physical/ready-to-start",
          "copy": [
            "Hai una superficie, un materiale o un formato particolare?"
          ]
        }
      ]
    }
  ],
  "bundles": [
    {
      "id": "b-online",
      "kind": "bundle",
      "title": "Brand online",
      "includes": "Branding + sito web",
      "cover": "bundles-v29/b-online/hero",
      "covers": [
        "branding",
        "sito"
      ],
      "slides": [
        {
          "key": "result",
          "label": "Il bundle",
          "title": [
            "Brand",
            "online"
          ],
          "titleUnits": 2.8239,
          "image": "bundles-v29/b-online/hero",
          "copy": [
            "Un’identità riconoscibile, dal marchio al sito."
          ],
          "includes": [
            "branding",
            "sito"
          ]
        },
        {
          "key": "components",
          "label": "I servizi inclusi",
          "title": [
            "2 servizi. Un progetto."
          ],
          "titleUnits": 9.627,
          "intro": "Apri un servizio e scopri cosa realizziamo.",
          "components": [
            {
              "id": "branding",
              "role": "Marchio, colori e caratteri."
            },
            {
              "id": "sito",
              "role": "Pagine, contenuti e contatti."
            }
          ],
          "copy": [
            "Un’identità riconoscibile, dal marchio alle pagine del sito."
          ],
          "scope": "Testi e contenuti del sito seguono la stessa identità."
        },
        {
          "key": "start",
          "copy": [
            "Inviaci il marchio e il link del sito attuale."
          ]
        }
      ]
    },
    {
      "id": "b-lancio",
      "kind": "bundle",
      "title": "Lancio prodotto",
      "includes": "Fotografia + video + landing + grafiche",
      "cover": "bundles-v29/b-lancio/hero",
      "covers": [
        "foto-emozionali",
        "video-lancio",
        "landing",
        "grafiche-pubblicitarie"
      ],
      "slides": [
        {
          "key": "result",
          "label": "Il bundle",
          "title": [
            "Lancio",
            "prodotto"
          ],
          "titleUnits": 3.9354,
          "image": "bundles-v29/b-lancio/hero",
          "copy": [
            "Foto, video e landing per presentare il nuovo prodotto."
          ],
          "includes": [
            "foto-emozionali",
            "video-lancio",
            "landing",
            "grafiche-pubblicitarie"
          ]
        },
        {
          "key": "components",
          "label": "I servizi inclusi",
          "title": [
            "4 servizi. Un progetto."
          ],
          "titleUnits": 9.6651,
          "intro": "Apri un servizio e scopri cosa realizziamo.",
          "components": [
            {
              "id": "foto-emozionali",
              "role": "L’immagine che identifica il lancio."
            },
            {
              "id": "video-lancio",
              "role": "Il prodotto e ciò che lo distingue."
            },
            {
              "id": "landing",
              "role": "Una pagina dedicata alla novità."
            },
            {
              "id": "grafiche-pubblicitarie",
              "role": "I formati per annunci e social."
            }
          ],
          "copy": [
            "Una presentazione del prodotto pronta per il lancio."
          ],
          "scope": "Concept e formati coordinati per i canali concordati."
        },
        {
          "key": "start",
          "copy": [
            "Indicaci prodotto, pubblico e data di lancio."
          ]
        }
      ]
    },
    {
      "id": "b-identita",
      "kind": "bundle",
      "title": "Identità coordinata",
      "includes": "Branding + guida del brand",
      "cover": "bundles-v29/b-identita/hero",
      "covers": [
        "branding",
        "guida-brand"
      ],
      "slides": [
        {
          "key": "result",
          "label": "Il bundle",
          "title": [
            "Identità",
            "coordinata"
          ],
          "titleUnits": 4.8315,
          "image": "bundles-v29/b-identita/hero",
          "copy": [
            "Un marchio e le regole per usarlo su ogni supporto."
          ],
          "includes": [
            "branding",
            "guida-brand"
          ]
        },
        {
          "key": "components",
          "label": "I servizi inclusi",
          "title": [
            "2 servizi. Un progetto."
          ],
          "titleUnits": 9.627,
          "intro": "Apri un servizio e scopri cosa realizziamo.",
          "components": [
            {
              "id": "branding",
              "role": "Marchio e linguaggio visivo."
            },
            {
              "id": "guida-brand",
              "role": "Regole e applicazioni dell’identità."
            }
          ],
          "copy": [
            "Un’identità visiva con una guida per applicarla."
          ],
          "scope": "Le applicazioni iniziali si definiscono sul tuo progetto."
        },
        {
          "key": "start",
          "copy": [
            "Mandaci il marchio e due esempi di utilizzo."
          ]
        }
      ]
    },
    {
      "id": "b-apertura",
      "kind": "bundle",
      "title": "Apertura o rinnovo",
      "includes": "Branding + insegne + sito web",
      "cover": "bundles-v29/b-apertura/hero",
      "covers": [
        "branding",
        "insegne",
        "sito"
      ],
      "slides": [
        {
          "key": "result",
          "label": "Il bundle",
          "title": [
            "Apertura",
            "o rinnovo"
          ],
          "titleUnits": 4.2699,
          "image": "bundles-v29/b-apertura/hero",
          "copy": [
            "Un’unica identità tra insegna, ingresso e sito."
          ],
          "includes": [
            "branding",
            "insegne",
            "sito"
          ]
        },
        {
          "key": "components",
          "label": "I servizi inclusi",
          "title": [
            "3 servizi. Un progetto."
          ],
          "titleUnits": 9.6357,
          "intro": "Apri un servizio e scopri cosa realizziamo.",
          "components": [
            {
              "id": "branding",
              "role": "L’identità della tua attività."
            },
            {
              "id": "insegne",
              "role": "Grafica per insegne e vetrofanie."
            },
            {
              "id": "sito",
              "role": "Informazioni, servizi e contatti online."
            }
          ],
          "copy": [
            "La tua attività si riconosce dalla vetrina al sito."
          ],
          "scope": "Produzione fisica e posa si concordano separatamente."
        },
        {
          "key": "start",
          "copy": [
            "Condividi le foto del locale e la data di apertura."
          ]
        }
      ]
    },
    {
      "id": "b-campagna",
      "kind": "bundle",
      "title": "Campagna promozionale",
      "includes": "Fotografia + grafiche + landing",
      "cover": "bundles-v29/b-campagna/hero",
      "covers": [
        "foto-emozionali",
        "grafiche-pubblicitarie",
        "landing"
      ],
      "slides": [
        {
          "key": "result",
          "label": "Il bundle",
          "title": [
            "Campagna",
            "promozionale"
          ],
          "titleUnits": 6.1482,
          "image": "bundles-v29/b-campagna/hero",
          "copy": [
            "Dall’annuncio alla landing, una sola offerta in primo piano."
          ],
          "includes": [
            "foto-emozionali",
            "grafiche-pubblicitarie",
            "landing"
          ]
        },
        {
          "key": "components",
          "label": "I servizi inclusi",
          "title": [
            "3 servizi. Un progetto."
          ],
          "titleUnits": 9.6357,
          "intro": "Apri un servizio e scopri cosa realizziamo.",
          "components": [
            {
              "id": "foto-emozionali",
              "role": "L’immagine guida della campagna."
            },
            {
              "id": "grafiche-pubblicitarie",
              "role": "Adattamenti per digitale e stampa."
            },
            {
              "id": "landing",
              "role": "Una pagina per approfondire l’offerta."
            }
          ],
          "copy": [
            "Una campagna coordinata, dagli annunci alla pagina di arrivo."
          ],
          "scope": "Spazi pubblicitari e gestione annunci si concordano a parte."
        },
        {
          "key": "start",
          "copy": [
            "Indicaci offerta, scadenza e azione desiderata."
          ]
        }
      ]
    },
    {
      "id": "b-social",
      "kind": "bundle",
      "title": "Presenza continuativa",
      "includes": "Template social + video social",
      "cover": "bundles-v29/b-social/hero",
      "covers": [
        "template-social",
        "video-social"
      ],
      "slides": [
        {
          "key": "result",
          "label": "Il bundle",
          "title": [
            "Presenza",
            "continuativa"
          ],
          "titleUnits": 5.4575,
          "image": "bundles-v29/b-social/hero",
          "copy": [
            "Template e reel per dare continuità ai tuoi canali."
          ],
          "includes": [
            "template-social",
            "video-social"
          ]
        },
        {
          "key": "components",
          "label": "I servizi inclusi",
          "title": [
            "2 servizi. Un progetto."
          ],
          "titleUnits": 9.627,
          "intro": "Apri un servizio e scopri cosa realizziamo.",
          "components": [
            {
              "id": "template-social",
              "role": "Una base per post e storie coerenti."
            },
            {
              "id": "video-social",
              "role": "Video brevi per prodotti e novità."
            }
          ],
          "copy": [
            "Un linguaggio visivo coerente per i tuoi contenuti social."
          ],
          "scope": "Quantità, frequenza e aggiornamenti si definiscono insieme."
        },
        {
          "key": "start",
          "copy": [
            "Inviaci il profilo e il tuo calendario editoriale."
          ]
        }
      ]
    }
  ]
});
