import { benefits, steps, serviceUrl } from './content.js?r=61';
import { sharpChevron } from '../../js/interface-icons.mjs';
export const escape = value => String(value).replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
export const lines = items => items.map(text => `<span>${escape(text)}</span>`).join(' ');
export const domainSizes = '(max-width:767px) 80vw, (max-width:1279px) 70vw, (min-width:1600px) and (min-aspect-ratio:21/10) 40vw, 60vw';
export function domainSources(asset) {
  const stem = asset.slice(0, -5);
  return `${stem}-640.webp 640w, ${stem}-1280.webp 1280w, ${asset} 1680w`;
}
function domainImage(item, eager) {
  const src = item.asset;
  const prefix = eager ? '' : 'data-';
  return `<img class="card-art" data-slider-art data-preview="${src.replace('.webp', '-640.webp')}" ${prefix}src="${src}" ${prefix}srcset="${domainSources(src)}" sizes="${domainSizes}" alt="${escape(item.alt)}" width="1680" height="720" loading="${eager ? 'eager' : 'lazy'}" decoding="async" ${eager ? 'fetchpriority="high"' : ''} draggable="false">`;
}

const openChevron = sharpChevron('diagonal', 'open-chevron');
export function benefitMarkup() {
  return benefits.map((item, index) => {
    const light = `assets/slider-r61/${item.id}`;
    return `<a class="showcase-card cut-frame mm-tab" data-slide="${index}" href="${serviceUrl(item)}" target="_top" draggable="false" tabindex="${index === 0 ? 0 : -1}" aria-label="${escape(item.domain)}. ${escape(item.title.join(' '))} Esplora i servizi.">
      <div class="mm-slide-face" style="--wide-light:url('${light}-wide.webp');--phone-light:url('${light}-phone.webp')">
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

export function stepMarkup() {
  return steps.map(item => `<li class="step-card cut-frame mm-tab">
    <span class="step-number" aria-hidden="true">${item.number}</span>
    <img class="step-art" src="${item.asset}" srcset="${item.asset.replace('.webp','-768.webp')} 768w, ${item.asset} 1056w"
      sizes="(max-width:767px) 34vw, (max-width:1279px) 36vw, (min-width:1600px) and (min-aspect-ratio:21/10) 20vw, 30vw"
      alt="" width="1056" height="942" loading="lazy" decoding="async" draggable="false">
    <div class="step-copy"><h3 class="gradient-text mm-type">${escape(item.title)}</h3><p>${escape(item.copy)}</p></div>
  </li>`).join('');
}
