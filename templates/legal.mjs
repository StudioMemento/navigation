import { readFile } from 'node:fs/promises';

const { professionisti } = JSON.parse(await readFile(new URL('./dati-legali.json', import.meta.url), 'utf8'));
const escape = text => String(text).replace(/[&<>"']/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[char]);
const paragraph = text => `<p>${text}</p>`;
const block = (title, ...content) => `<section class="legal-block"><h3>${title}</h3>${content.join('')}</section>`;
const identity = person => `<span class="professional-name">${escape(person.nome)}</span> <span class="vat">P. IVA ${escape(person.partitaIVA)}</span>`;

export function sharedLegal(contact) {
  const names = professionisti.map(person => escape(person.nome)).join(' e ');
  const email = `<a href="mailto:${escape(contact.email)}">${escape(contact.email)}</a>`;
  const phone = `<a href="tel:${escape(contact.phone)}">${escape(contact.phoneLabel)}</a>`;
  const address = `<address>${escape(contact.addressLine)}<br>${escape(contact.addressCity)}</address>`;
  const panels = [
    { id: 'cookies', title: 'Cookie', blocks: [
      block('Navigazione sul sito',
        paragraph('Puoi navigare su mementostudio.it senza cookie di Memento, analisi del traffico o pixel pubblicitari.'),
        paragraph('Le immagini, i caratteri e le anteprime delle esperienze sono ospitati sul sito.')),
      block('Esperienze e link esterni',
        paragraph('Quando avvii una demo, il browser si collega al sito che la ospita. Lo stesso accade quando apri una mappa, un social o una piattaforma di contatto.'),
        paragraph('Il servizio che apri riceve i dati di connessione e può usare cookie propri secondo la sua informativa.')),
    ] },
    { id: 'privacy', title: 'Privacy', blocks: [
      block('Chi tratta i dati',
        paragraph(`${names} gestiscono insieme le richieste della casella condivisa. Sono contitolari per queste richieste e puoi rivolgerti a ciascuno dei due.`),
        address, paragraph(email)),
      block('Contatti e preventivi',
        paragraph('Usiamo il nome, il recapito e il messaggio che scegli di inviarci. Se prepari una bozza sul sito, la riceviamo quando la invii dalla tua app di posta.'),
        paragraph('Per un preventivo la base giuridica è la tua richiesta di misure precontrattuali (art. 6.1.b GDPR). Per le altre domande è il legittimo interesse a rispondere (art. 6.1.f). Per ricevere una risposta serve un recapito.')),
      block('Navigazione e fornitori',
        paragraph('Vercel ospita il sito. Tratta i dati di connessione, incluso l’indirizzo IP, per mostrare le pagine e proteggerle da abusi, sulla base del legittimo interesse (art. 6.1.f GDPR). Aruba gestisce la casella email.'),
        paragraph('Se apri una demo, una mappa o un canale esterno, il relativo gestore riceve i dati di connessione e applica la propria informativa.')),
      block('Tempi di conservazione',
        paragraph('Conserviamo i messaggi per il tempo necessario a rispondere e a concludere l’eventuale trattativa. I dati di connessione sono trattati per il tempo necessario a fornire il sito e verificarne la sicurezza.'),
        paragraph('In caso di incarico, il professionista che lo riceve tratta i dati per eseguire il contratto e conserva i documenti fiscali e contabili per i termini di legge.')),
      block('Trasferimenti di dati',
        paragraph('Vercel può trattare dati anche fuori dallo Spazio economico europeo, inclusi gli Stati Uniti.'),
        paragraph('Le garanzie applicabili, comprese le clausole contrattuali standard dell’UE quando richieste, sono descritte nell’<a href="https://vercel.com/legal/dpa">accordo sul trattamento dei dati di Vercel</a>.')),
      block('I tuoi diritti',
        paragraph('Puoi chiedere accesso, rettifica, cancellazione, limitazione e, quando applicabile, portabilità. Puoi opporti ai trattamenti basati sul legittimo interesse per motivi legati alla tua situazione.'),
        paragraph(`Per esercitare i tuoi diritti scrivi a ${email}. Puoi anche presentare reclamo al <a href="https://www.garanteprivacy.it/">Garante per la protezione dei dati personali</a>.`)),
    ] },
    { id: 'studio', title: 'Note legali', blocks: [
      block('Il progetto',
        '<p class="legal-intro">MEMENTO è un concetto.<br>È il progetto creativo condiviso da due liberi professionisti indipendenti.</p>',
        `<ul class="legal-people">${professionisti.map(person => `<li>${identity(person)}</li>`).join('')}</ul>`),
      block('Domicilio e contatti',
        paragraph('Domicilio professionale di entrambi'), address,
        `<ul class="legal-contacts"><li>${email}</li><li>${phone}</li></ul>`),
    ] },
  ];
  const links = panels.map(({id,title}) => `<button class="legal-link" type="button" data-legal="${id}" aria-haspopup="dialog" aria-controls="legal-dialog">${title}</button>`).join('');
  const credits = professionisti.map(person => `<div class="legal-box professional-box">${identity(person)}</div>`).join('');
  const footer = `<footer class="legal-foot" aria-label="Informazioni legali"><div class="legal-row legal-box" role="group" aria-label="Informative">${links}</div><div class="professional-boxes">${credits}</div></footer>`;
  const close = `<button type="button" data-legal-close aria-label="Chiudi informativa"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="m4 4 12 12m0-12L4 16" fill="none" stroke="currentColor" stroke-width="1.4"/></svg></button>`;
  const content = panel => `<div class="legal-content">${panel.blocks.join('')}</div>`;
  const panelsHTML = panels.map(panel => `<section data-policy-panel="${panel.id}" hidden><header class="legal-heading"><h2 id="legal-title-${panel.id}" tabindex="-1">${panel.title}</h2>${close}</header><div class="legal-scroll" role="region" aria-labelledby="legal-title-${panel.id}" tabindex="0">${content(panel)}</div></section>`).join('');
  const fallback = panels.map(panel => `<details><summary>${panel.title}</summary>${content(panel)}</details>`).join('');
  const dialog = `<dialog id="legal-dialog" aria-label="Informazioni legali">${panelsHTML}</dialog><script type="module" src="/js/legal.mjs"></script><noscript><div class="legal-fallback">${fallback}</div></noscript>`;
  return { footer, dialog };
}
