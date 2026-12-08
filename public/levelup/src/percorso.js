import { steps, START_URL } from './content.js';
import { mountScrollStack } from './scroll-stack.js';
import { campaignPicture, selectPhoto } from '../../js/campaign-images.mjs';
import { escape } from './benefit-markup.js';
import { sharpChevron } from '../../js/interface-icons.mjs';

const dialogId = 'mmp-process-dialog';
const wrap = (index, length) => (index % length + length) % length;
const padded = number => String(number).padStart(2, '0');

function arrow(previous) {
  const path = previous ? 'M15 4 7 12l8 8' : 'm9 4 8 8-8 8';
  return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="${path}" stroke="currentColor" stroke-width="1.5"/></svg>`;
}

function applyImage(image, name, alt) {
  image.alt = alt;
  selectPhoto(image, name);
}

function bindSwipe(element, move) {
  let start, suppressClick = false;
  element.addEventListener('touchstart', event => {
    start = event.touches[0];
    suppressClick = false;
  }, {passive:true});
  element.addEventListener('touchcancel', () => { start = null; }, {passive:true});
  element.addEventListener('touchend', event => {
    if (!start) return;
    const dx = event.changedTouches[0].clientX - start.clientX;
    const dy = event.changedTouches[0].clientY - start.clientY;
    start = null;
    if (Math.abs(dx) > 48 && Math.abs(dx) > 1.5 * Math.abs(dy)) {
      suppressClick = true;
      move(dx < 0 ? 1 : -1);
    }
  }, {passive:true});
  element.addEventListener('click', event => {
    if (suppressClick && event.detail !== 0) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
    suppressClick = false;
  }, true);
}

function bindArrowKeys(element, move) {
  element.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      move(event.key === 'ArrowRight' ? 1 : -1);
    }
  });
}

export function stepMarkup() {
  return steps.map((step,index) => `<li class="step-slot" style="--step:${index}"><article class="step-card cut-frame mm-tab">
    ${campaignPicture('step-'+step.id,`class="step-photo" width="1890" height="810" loading="lazy" decoding="async" alt="${escape(step.alt)}"`)}
    <span class="step-number" aria-hidden="true">${padded(index + 1)}</span>
    <div class="step-copy"><h3 class="gradient-text mm-type" id="fase-${step.id}">${escape(step.title)}</h3><p>${escape(step.lead)}</p></div>
    <button class="step-link" type="button" data-open="${index}" aria-label="Apri il dettaglio: ${escape(step.title)}" aria-controls="${dialogId}" aria-haspopup="dialog" hidden>${sharpChevron('diagonal','step-chevron')}</button>
  </article></li>`).join('');
}

export function mountPercorso(root) {
  if (!root || root.dataset.mounted) return;
  root.dataset.mounted = 'true';
  mountScrollStack(root);
  const dialog = document.createElement('dialog');
  dialog.className = 'mmp-detail';
  dialog.id = dialogId;
  dialog.setAttribute('aria-labelledby', dialogId + '-title');
  dialog.innerHTML = `<div class="mmp-panel">
    <button class="mmp-close" type="button" aria-label="Chiudi dettaglio">×</button>
    <div class="mmp-frame">${campaignPicture(null,'class="mmp-photo" width="1456" height="819" draggable="false" decoding="async" alt=""')}
      <div class="mmp-text"><span class="mmp-which"></span><h3 id="${dialogId}-title"></h3><p></p><a class="mmp-start" href="${START_URL}">Parliamone <span aria-hidden="true">↗</span></a></div>
    </div>
    <footer class="mmp-detailnav"><button type="button" class="mmp-arrow" data-detail="-1" aria-label="Slide precedente">${arrow(true)}</button>
      <div class="mmp-dots" role="group" aria-label="Slide di dettaglio"></div><span class="mmp-counter" aria-live="polite" aria-atomic="true"></span>
      <button type="button" class="mmp-arrow" data-detail="1" aria-label="Slide successiva">${arrow(false)}</button>
    </footer></div>`;
  document.body.append(dialog);

  const close = dialog.querySelector('.mmp-close');
  const link = dialog.querySelector('.mmp-start');
  let active = 0, slide = 0, opener;

  function detail(index) {
    const step = steps[active];
    slide = wrap(index, step.slides.length);
    const item = step.slides[slide];
    applyImage(dialog.querySelector('.mmp-photo'), step.id+'-'+padded(slide+1), item.alt);
    dialog.querySelector('.mmp-which').textContent = step.label+' / '+item.label;
    dialog.querySelector('h3').textContent = item.title;
    dialog.querySelector('p').textContent = item.copy;
    dialog.querySelector('.mmp-counter').textContent = `${slide+1} / ${step.slides.length}`;
    link.hidden = slide !== step.slides.length-1;
    for (const button of dialog.querySelectorAll('[data-slide-detail]')) {
      button.setAttribute('aria-current', Number(button.dataset.slideDetail) === slide ? 'true' : 'false');
    }
  }
  function open(index, trigger) {
    active = index;
    opener = trigger;
    dialog.querySelector('.mmp-dots').innerHTML = steps[active].slides.map((item, i) =>
      `<button type="button" data-slide-detail="${i}" aria-label="${escape(item.label)}"></button>`
    ).join('');
    detail(0);
    dialog.showModal();
    document.documentElement.classList.add('mmp-modal-open');
    close.focus({preventScroll:true});
  }
  const advance = delta => detail(slide+delta);
  for (const button of root.querySelectorAll('[data-open]')) {
    button.hidden = false;
    button.addEventListener('click', () => open(Number(button.dataset.open), button));
  }
  for (const button of dialog.querySelectorAll('[data-detail]')) button.addEventListener('click', () => advance(Number(button.dataset.detail)));
  dialog.querySelector('.mmp-dots').addEventListener('click', event => {
    const button = event.target.closest('[data-slide-detail]');
    if (button) detail(Number(button.dataset.slideDetail));
  });
  close.addEventListener('click', () => dialog.close());
  link.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => {
    if (dialog.open) return;
    document.documentElement.classList.remove('mmp-modal-open');
    if (opener?.isConnected) opener.focus({preventScroll:true});
  });
  bindArrowKeys(dialog, advance);
  bindSwipe(dialog.querySelector('.mmp-frame'), advance);
}
