import { benefits, serviceUrl } from './content.js';
export const escape = value => String(value).replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
export const lines = items => items.map(text => `<span>${escape(text)}</span>`).join(' ');
// A phone of three device pixels per CSS pixel gets its photographs at about two: the slot is declared at two
// thirds of its width there (the heroes came at 1536 px, about 200 KB each, on every phone)
export const PHONE = '(max-width:767px) and (min-resolution:2.5dppx) ';
export const image = (item, eager = false) => `<img class="card-art" src="${item.asset}" srcset="${item.asset.replace('.webp','-640.webp')} 640w, ${item.asset} ${item.domain ? 1280 : 1536}w" sizes="${item.domain ? `${PHONE}60vw, (max-width:767px) 90vw, 60vw` : `(max-width:767px) 40vw, (min-width:1600px) and (min-aspect-ratio:21/10) 16vw, 25vw`}" alt="${escape(item.alt || '')}" width="${item.domain ? 1280 : 1536}" height="${item.domain ? 1280 : 1024}" loading="${eager ? 'eager' : 'lazy'}" decoding="async" ${eager ? 'fetchpriority="high"' : ''} draggable="false">`;

export const benefitMarkup = () => benefits.map((item,i) => `
  <article class="showcase-card cut-frame mm-tab" data-slide="${i}" role="group" aria-roledescription="slide" aria-label="${i+1} di ${benefits.length}: ${escape(item.title.join(' '))}">
    <div class="mm-slide-face">${image(item,i===0)}<span class="card-shade" aria-hidden="true"></span><span class="benefit-domain mm-type">${escape(item.domain)}</span><div class="benefit-copy"><h2 class="gradient-text mm-type">${lines(item.title)}</h2><p>${escape(item.copy)}</p></div>
    <a class="domain-link" data-domain-link data-slide-control href="${serviceUrl(item)}" target="_top" aria-label="Esplora i servizi ${item.domain}"><svg viewBox="0 0 15 26" aria-hidden="true"><path d="m1.5 1.5 11.5 11.5L1.5 24.5"/></svg></a></div>
  </article>`).join('');
