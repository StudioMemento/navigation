import { chevronMark } from '../../js/interface-icons.mjs';
import { visions } from './content.js';
import { escape } from './benefit-markup.js';
import { campaignPicture } from '../../js/campaign-images.mjs';

function image(id, state, alt='') {
  return campaignPicture(`case-${id}-${state}`, `class="vision-render" width="1260" height="540" alt="${escape(alt)}" loading="lazy" decoding="async" draggable="false"`);
}

export function visionMarkup() {
  return visions.map(({id,project,title,copy,alt,before,after}) => `
    <article class="vision-card mm-tab cut-frame" aria-labelledby="vision-${id}-title">
      <div class="comparison" data-before="${escape(before)}" data-after="${escape(after)}">
        <div class="comparison-after">${image(id,'after',alt)}</div>
        <div class="comparison-before" aria-hidden="true">
          ${image(id,'before')}
        </div>
        <div class="comparison-divider" aria-hidden="true"><span class="comparison-grip">${chevronMark('left','grip-chevron')}${chevronMark('right','grip-chevron')}</span></div>
        <label class="sr-only" for="range-${id}">${escape(project)}. Confronta ${escape(before)} e ${escape(after)}.</label>
        <input id="range-${id}" type="range" min="0" max="100" value="50">
      </div>
      <div class="vision-copy">
        <h3 class="gradient-text mm-type" id="vision-${id}-title">${escape(title)}</h3>
        <p>${escape(copy)}</p>
      </div>
    </article>`).join('');
}
