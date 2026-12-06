import { benefits, serviceUrl } from './content.js?r=62';
import { sharpChevron } from '../../js/interface-icons.mjs';
import { campaignSources, campaignSizes } from '../../js/campaign-images.mjs';
export const escape = value => String(value).replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
export const lines = items => items.map(text => `<span>${escape(text)}</span>`).join(' ');
function domainImage(item, eager) {
  const src = item.asset;
  const prefix = eager ? '' : 'data-';
  return `<img class="card-art" data-slider-art data-preview="${src.replace('.png','-480.webp')}" ${prefix}src="${src}" ${prefix}srcset="${campaignSources(src,1911)}" sizes="${campaignSizes}" alt="${escape(item.alt)}" width="1911" height="819" loading="${eager ? 'eager' : 'lazy'}" decoding="async" ${eager ? 'fetchpriority="high"' : ''} draggable="false">`;
}

const openChevron = sharpChevron('diagonal', 'open-chevron');
export function benefitMarkup() {
  return benefits.map((item, index) => {
    return `<a class="showcase-card cut-frame mm-tab" data-slide="${index}" href="${serviceUrl(item)}" target="_top" draggable="false" tabindex="${index === 0 ? 0 : -1}" aria-label="${escape(item.domain)}. ${escape(item.title.join(' '))} Esplora i servizi.">
      <div class="mm-slide-face">
        ${domainImage(item, index === 0)}
        <span class="caption-diffusion" aria-hidden="true"></span><span class="recessed-photo" aria-hidden="true"></span>
        <span class="benefit-domain mm-type">${escape(item.domain)}</span>${openChevron}
        <div class="benefit-copy"><h2 class="gradient-text mm-type">${lines(item.title)}</h2><p>${escape(item.copy)}</p></div>
      </div></a>`;
  }).join('');
}

export function benefitArrows() {
  return [[-1, 'left', 'precedente'], [1, 'right', 'successivo']].map(([step, side, label]) =>
    `<button class="rail-arrow" type="button" data-step="${step}" data-no-swipe aria-controls="benefits" aria-label="Dominio ${label}">${sharpChevron(side, 'rail-chevron')}</button>`
  ).join('');
}

