import { steps, START_URL } from './content.js';
import { mountScrollStack } from './scroll-stack.js';
import { campaignPicture } from '../../js/campaign-images.mjs';
import { detailPanels, bindDetailDismiss } from '../../js/detail-panels.mjs';
import { escape } from './benefit-markup.js';
import { chevronMark } from '../../js/interface-icons.mjs';

const dialogId = 'mmp-process-dialog';
const padded = number => String(number).padStart(2, '0');

export function stepMarkup() {
  return steps.map((step,index) => `<li class="step-slot" style="--step:${index}"><article class="step-card cut-frame mm-tab">
    ${campaignPicture('step-'+step.id,`class="step-photo" width="1890" height="810" loading="lazy" decoding="async" alt="${escape(step.alt)}"`)}
    <span class="step-number" aria-hidden="true">${padded(index + 1)}</span>
    <div class="step-copy"><h3 class="gradient-text mm-type" id="fase-${step.id}">${escape(step.title)}</h3><p>${escape(step.lead)}</p></div>
    <button class="step-link" type="button" data-open="${index}" aria-label="Apri il dettaglio: ${escape(step.title)}" aria-controls="${dialogId}" aria-haspopup="dialog" hidden>${chevronMark('diagonal','step-chevron')}</button>
  </article></li>`).join('');
}

function processPanels(step) {
  return detailPanels(step.slides.map((slide, index) => {
    const photo = step.id+'-'+padded(index+1);
    const media = campaignPicture(photo, 'class="answer-photo" decoding="async" alt="'+escape(slide.alt)+'"', false, 'answer-media')
      + '<div class="answer-media" aria-hidden="true">'+campaignPicture(photo, 'class="answer-diffusion" decoding="async" alt=""')+'</div>';
    return {
      question:escape(index === step.slides.length - 1 ? slide.label.toUpperCase() : slide.label),
      media,
      content:'<p class="process-answer"><strong>'+escape(slide.title)+'</strong> '+escape(slide.copy)+'</p>',
    };
  }), START_URL);
}

export function mountPercorso(root) {
  if (!root || root.dataset.mounted) return;
  root.dataset.mounted = 'true';
  const dialog = document.getElementById(dialogId);
  const stack = dialog.querySelector('.detail-stack');
  let opener;
  function report() {
    document.dispatchEvent(new Event('memento:overlay-change'));
    document.dispatchEvent(new Event('memento:view-change'));
  }
  for (const button of root.querySelectorAll('[data-open]')) {
    button.hidden = false;
    button.addEventListener('click', () => {
      const step = steps[Number(button.dataset.open)];
      opener = button;
      stack.innerHTML = processPanels(step);
      dialog.setAttribute('aria-label', step.title);
      document.documentElement.setAttribute('data-process-detail','');
      dialog.showModal();
      dialog.scrollTop = 0;
      dialog.querySelector('.detail-close').focus({preventScroll:true});
      report();
    });
  }
  bindDetailDismiss(dialog, () => dialog.close());
  dialog.addEventListener('close', () => {
    if (dialog.open) return;
    document.documentElement.removeAttribute('data-process-detail');
    opener?.focus({preventScroll:true});
    report();
  });
  mountScrollStack(root);
}
