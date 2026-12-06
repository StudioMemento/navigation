import { visions } from './content.js?r=63';
import { escape } from './benefit-markup.js?r=63';
import { campaignPicture } from '../../js/campaign-images.mjs?r=63';

function image(id, state, alt='') {
  return campaignPicture(`case-${id}-${state}`, `class="vision-render" width="1890" height="810" alt="${escape(alt)}" loading="lazy" decoding="async" draggable="false"`);
}

export function visionMarkup() {
  return visions.map(({id,project,title,copy,alt,before,after}) => `
    <article class="vision-card mm-tab cut-frame" aria-labelledby="vision-${id}-title">
      <div class="comparison" data-before="${escape(before)}" data-after="${escape(after)}">
        ${image(id,'after',alt)}
        <span class="vision-label vision-label-after" aria-hidden="true">${escape(after)}</span>
        <div class="comparison-before" aria-hidden="true">
          ${image(id,'before')}
          <span class="vision-label vision-label-before">${escape(before)}</span>
        </div>
        <div class="comparison-divider" aria-hidden="true"><span>‹ ›</span></div>
        <label class="sr-only" for="range-${id}">${escape(project)}. Confronta ${escape(before)} e ${escape(after)}.</label>
        <input id="range-${id}" type="range" min="0" max="100" value="50">
      </div>
      <div class="vision-copy">
        <h3 class="gradient-text mm-type" id="vision-${id}-title">${escape(project)} · ${escape(title)}</h3>
        <p>${escape(copy)}</p>
      </div>
    </article>`).join('');
}
