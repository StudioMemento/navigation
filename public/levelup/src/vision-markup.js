import { chevronMark } from '../../js/interface-icons.mjs';
import { visions } from './content.js';
import { escape } from './benefit-markup.js';
import { campaignPicture } from '../../js/campaign-images.mjs';

function image(id, state, alt='') {
  const height = id === 'auren' ? 810 : 550;
  return campaignPicture(`case-${id}-${state}`, `class="vision-render" width="1890" height="${height}" alt="${escape(alt)}" loading="lazy" decoding="async" draggable="false"`);
}

export function visionMarkup() {
  return visions.map(({id,project,title,copy,alt,before,after,focus}) => `
    <article class="vision-card mm-tab cut-frame" aria-labelledby="vision-${id}-title">
      <div class="comparison" style="--wide:${focus[0]}%;--mobile:${focus[1]}%" data-wide="${focus[0]}" data-mobile="${focus[1]}" data-before="${escape(before)}" data-after="${escape(after)}">
        ${image(id,'after',alt)}
        <div class="comparison-before" aria-hidden="true">
          ${image(id,'before')}
        </div>
        <div class="comparison-divider" aria-hidden="true"><span class="comparison-grip">${chevronMark('left','grip-chevron')}${chevronMark('right','grip-chevron')}</span></div>
        <label class="sr-only" for="range-${id}">${escape(project)}. Confronta ${escape(before)} e ${escape(after)}.</label>
        <input id="range-${id}" type="range" min="0" max="100" value="${focus[0]}">
      </div>
      <div class="vision-copy">
        <h3 class="gradient-text mm-type" id="vision-${id}-title">${escape(title)}</h3>
        <p>${escape(copy)}</p>
      </div>
    </article>`).join('');
}
