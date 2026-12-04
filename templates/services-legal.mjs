import { escape } from '../public/services/src/render.js';

const professionals = [
  { name: 'Gianluigi Rizzo', vat: '01955100936' },
  { name: 'Bahar Nuruddin', vat: '01966770933' },
];

export function servicesLegal(contact) {
  const email = `<a href="mailto:${escape(contact.email)}">${escape(contact.email)}</a>`;
  const phone = `<a href="tel:${escape(contact.phone)}">${escape(contact.phoneLabel)}</a>`;
  const address = escape(contact.addressLine + ', ' + contact.addressCity);
  const names = professionals.map(person => escape(person.name)).join(' e ');
  const people = professionals.map(({name,vat}) =>
    `<div class="professional-box"><strong>${escape(name)}</strong><span>P. IVA ${escape(vat)}</span></div>`).join('');
  const panels = [
    { id: 'cookies', title: 'Cookie', body: `
      <p>Puoi consultare la pagina Servizi senza registrarti.</p>
      <p>Il catalogo non imposta cookie e non usa Google Analytics, pixel pubblicitari o altri strumenti per seguire le tue visite.</p>
      <p>Le immagini, i caratteri e gli script del catalogo sono serviti dal sito.</p>
      <p>Quando apri una scheda, il browser registra la posizione nella propria cronologia per permetterti di tornare al punto precedente.</p>
      <p>Il pulsante «Apri email» passa la bozza alla tua applicazione di posta.</p>
      <p>Puoi chiedere informazioni sulle tecnologie della pagina scrivendo a ${email}.</p>` },
    { id: 'privacy', title: 'Privacy', body: `
      <h3>Chi riceve la tua richiesta</h3>
      <p>${names} sono contitolari per la gestione delle richieste inviate alla casella condivisa ${email}.</p>
      <p>Decidiamo insieme come esaminare le richieste e dare seguito ai preventivi.</p>
      <p>Puoi scrivere a entrambi o rivolgerti a ciascuno presso ${address}.</p>
      <h3>Contatti e preventivi</h3>
      <p>Usiamo il tuo nome, il recapito e ciò che ci comunichi per rispondere alla tua domanda.</p>
      <p>Il modulo prepara una bozza sul tuo dispositivo e riceviamo il messaggio quando lo invii dalla tua app email.</p>
      <p>Per un preventivo richiesto in prima persona la base giuridica è l’esecuzione di misure precontrattuali su tua richiesta, ai sensi dell’articolo 6, paragrafo 1, lettera b del GDPR.</p>
      <p>Per le domande generali e i contatti per conto di un’organizzazione ci basiamo sul legittimo interesse a rispondere alla corrispondenza professionale, ai sensi della lettera f dello stesso articolo.</p>
      <p>La scelta di contattarci è libera.</p>
      <p>Per poterti rispondere ci serve un recapito.</p>
      <h3>Conservazione</h3>
      <p>Conserviamo lo scambio per il tempo necessario a rispondere alla richiesta e a seguire l’eventuale trattativa fino alla sua chiusura.</p>
      <p>Se ci affidi un incarico, il professionista incaricato tratta i dati necessari all’esecuzione del contratto e conserva i documenti soggetti a obblighi fiscali e contabili per i termini di legge.</p>
      <h3>Navigazione e fornitori</h3>
      <p>Vercel ospita il sito e riceve dati tecnici di connessione, fra cui l’indirizzo IP, per consegnare le pagine e garantire la sicurezza del servizio.</p>
      <p>La base giuridica è il legittimo interesse a rendere disponibile e proteggere il sito.</p>
      <p>La durata del trattamento tecnico dipende dal tempo di consegna delle pagine e, in caso di anomalie o abusi, dalle verifiche necessarie per gestirli.</p>
      <p>Aruba gestisce la nostra casella di posta e tratta i messaggi per conservarli e recapitarli.</p>
      <p>Aruba indica che il servizio email è gestito nei propri centri dati italiani.</p>
      <p>Per l’hosting, Vercel può trattare dati anche negli Stati Uniti.</p>
      <p>Per i trasferimenti dal SEE che lo richiedono, Vercel prevede le clausole contrattuali standard della Commissione europea, consultabili nell’<a href="https://vercel.com/legal/dpa">accordo sul trattamento dei dati di Vercel</a>.</p>
      <h3>I tuoi diritti</h3>
      <p>Puoi chiedere a ciascuno dei contitolari l’accesso, la rettifica, la cancellazione o la limitazione del trattamento e, quando applicabile, la portabilità dei tuoi dati.</p>
      <p>Puoi opporti ai trattamenti basati sul legittimo interesse per motivi connessi alla tua situazione particolare.</p>
      <p>Per esercitare i tuoi diritti puoi scrivere a ${email}.</p>
      <p>Puoi presentare reclamo al <a href="https://www.garanteprivacy.it/">Garante per la protezione dei dati personali</a>.</p>` },
    { id: 'studio', title: 'Note legali', body: `
      <p>Memento Design Studio è il nome del progetto creativo condiviso da ${names}.</p>
      <p>I servizi sono offerti dai due liberi professionisti indipendenti, ciascuno con la propria partita IVA.</p>
      ${professionals.map(({name,vat}) => `<p><strong>${escape(name)}</strong> · P. IVA ${escape(vat)}</p>`).join('')}
      <p>Il domicilio professionale di entrambi è in ${address}.</p>
      <p>Puoi contattarci a ${email} o al ${phone}.</p>` },
  ];
  const links = panels.map(({id,title}) =>
    `<button type="button" data-legal="${id}" aria-haspopup="dialog" aria-controls="legal-dialog">${title}</button>`).join('');
  const footer = `<footer class="legal-foot" aria-label="Informazioni legali">
    <div class="legal-row">${links}</div>
    <div class="professional-boxes">${people}</div>
  </footer>`;
  const sections = panels.map(({id,title,body}) =>
    `<section data-policy-panel="${id}" hidden><h2 id="legal-title-${id}" tabindex="-1">${title}</h2>${body}</section>`).join('');
  const fallback = panels.map(({title,body}) => `<details><summary>${title}</summary>${body}</details>`).join('');
  const dialog = `<dialog id="legal-dialog" aria-label="Informazioni legali">
    <button type="button" aria-label="Chiudi" data-legal-close>×</button>${sections}
  </dialog><noscript><div class="services-legal-fallback">${fallback}</div></noscript>`;
  return { footer, dialog };
}
