import { sharpChevron } from '../../js/interface-icons.mjs';
import { visions } from './content.js';
import { escape, lines } from './benefit-markup.js';
import { campaignPicture } from '../../js/campaign-images.mjs';

function image(id, state, alt = '') {
  return campaignPicture(`case-${id}-${state}`, `class="vision-render" alt="${escape(alt)}" loading="lazy" decoding="async" draggable="false"`);
}

export function visionMarkup() {
  return visions.map(({id, project, title, copy, alt, before, after}) => `
    <article class="vision-card cut-frame" aria-labelledby="vision-${id}-title">
      <div class="comparison" data-before="${escape(before)}" data-after="${escape(after)}">
        <div class="comparison-after">${image(id, 'after', alt)}</div>
        <div class="comparison-before" aria-hidden="true">${image(id, 'before')}</div>
        <div class="comparison-control">
          <div class="comparison-divider" aria-hidden="true"><span class="comparison-grip">${sharpChevron('left', 'grip-chevron')}${sharpChevron('right', 'grip-chevron')}</span></div>
          <label class="sr-only" for="range-${id}">${escape(project)}. Confronta ${escape(before)} e ${escape(after)}.</label>
          <input id="range-${id}" type="range" min="0" max="100" value="50" aria-valuetext="50% ${escape(before)}, 50% ${escape(after)}">
        </div>
      </div>
      <div class="vision-copy">
        <h3 class="gradient-text" id="vision-${id}-title">${lines(title)}</h3>
        <p>${escape(copy)}</p>
      </div>
    </article>`).join('');
}
