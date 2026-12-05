import { visions } from './content.js?r=61';
import { domainSizes, escape } from './benefit-markup.js?r=61';

function renderImage(stem, alt) {
  const source = `assets/vision-r61/${stem}`;
  return `<img class="vision-render" src="${source}.webp" srcset="${source}-672.webp 672w, ${source}-1344.webp 1344w, ${source}.webp 1680w"
    sizes="${domainSizes}" width="1680" height="720" alt="${escape(alt)}" loading="lazy" decoding="async" draggable="false">`;
}

export function visionMarkup() {
  return visions.map(({id, title, copy, alt}) => `<article class="vision-card mm-tab cut-frame" aria-labelledby="vision-${id}-title">
    <div class="comparison" id="comparison-${id}">
      ${renderImage(id + '-after', alt)}
      <span class="vision-label vision-label-after" aria-hidden="true">Dopo <b>Brandizzato</b></span>
      <div class="comparison-before" aria-hidden="true">
        ${renderImage(id + '-before', '')}
        <span class="vision-label vision-label-before">Prima <b>Matcap</b></span>
      </div>
      <div class="comparison-divider" aria-hidden="true"><span>
        <svg viewBox="0 0 30 16" fill="none" stroke="currentColor" stroke-width="1.55"><path d="M10 3 5 8l5 5m10-10 5 5-5 5"/></svg>
      </span></div>
      <label class="sr-only" for="range-${id}">Confronta matcap e prodotto brandizzato. ${escape(title)} Trascina o usa le frecce.</label>
      <input id="range-${id}" type="range" min="0" max="100" value="50" aria-valuetext="50% matcap, 50% prodotto brandizzato">
    </div>
    <div class="vision-copy"><h3 class="gradient-text mm-type" id="vision-${id}-title">${escape(title)}</h3><p>${escape(copy)}</p></div>
  </article>`).join('');
}
