import { steps, START_URL } from './content.js?r=62';
import { campaignSources, campaignSizes } from '../../js/campaign-images.mjs';
import { escape } from './benefit-markup.js?r=62';

const dialogId = 'mmp-process-dialog';
const detailSizes = '(max-width:660px) 94vw, (max-width:1075px) 93vw, 1000px';
const wrap = (index, length) => (index % length + length) % length;
const padded = number => String(number).padStart(2, '0');

function arrow(previous) {
  const path = previous ? 'M15 4 7 12l8 8' : 'm9 4 8 8-8 8';
  return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="${path}" stroke="currentColor" stroke-width="1.5"/></svg>`;
}

function applyImage(image, name, width, height, alt) {
  const master = `/master/levelup/percorso/${name}.png`;
  image.width = width;
  image.height = height;
  image.alt = alt;
  image.srcset = campaignSources(master, width);
  image.src = master;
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

export function mountPercorso(root) {
  if (!root || root.dataset.mounted) return;
  root.dataset.mounted = 'true';
  root.classList.add('mm-process');
  const tab = (step, index) => `<button type="button" class="mmp-tab" data-open="${index}" aria-haspopup="dialog" aria-controls="${dialogId}">${escape(step.label)}</button>`;
  const dot = (step, index) => `<button type="button" data-pick="${index}" aria-label="Mostra ${escape(step.label.toLowerCase())}"></button>`;
  root.innerHTML = `
    <div class="mmp-tabs" role="group" aria-label="Apri il dettaglio di una fase">${steps.map(tab).join('')}</div>
    <div class="mmp-stage"><button class="mmp-card" type="button" aria-haspopup="dialog" aria-controls="${dialogId}">
      <img class="mmp-cover" draggable="false" decoding="async" loading="lazy" sizes="${campaignSizes}" alt="">
      <span class="mmp-index" aria-hidden="true"></span><span class="mmp-cardcopy"><strong></strong><span></span></span><span class="mmp-open" aria-hidden="true">↗</span>
    </button></div>
    <div class="mmp-rail"><button class="mmp-arrow" type="button" data-shift="-1" aria-label="Fase precedente">${arrow(true)}</button>
      <div class="mmp-dots" role="group" aria-label="Scegli la fase">${steps.map(dot).join('')}</div>
      <button class="mmp-arrow" type="button" data-shift="1" aria-label="Fase successiva">${arrow(false)}</button>
    </div><span class="mmp-sr only-status" aria-live="polite"></span>`;

  const dialog = document.createElement('dialog');
  dialog.className = 'mmp-detail';
  dialog.id = dialogId;
  dialog.setAttribute('aria-labelledby', dialogId + '-title');
  dialog.innerHTML = `<div class="mmp-panel">
    <button class="mmp-close" type="button" aria-label="Chiudi dettaglio">×</button>
    <div class="mmp-frame"><img class="mmp-photo" draggable="false" decoding="async" sizes="${detailSizes}" alt="">
      <div class="mmp-text"><span class="mmp-which"></span><h3 id="${dialogId}-title"></h3><p></p><a class="mmp-start" href="${START_URL}">Parliamone <span aria-hidden="true">↗</span></a></div>
    </div>
    <footer class="mmp-detailnav"><button type="button" class="mmp-arrow" data-detail="-1" aria-label="Slide precedente">${arrow(true)}</button>
      <div class="mmp-dots" role="group" aria-label="Slide di dettaglio"></div><span class="mmp-counter" aria-live="polite" aria-atomic="true"></span>
      <button type="button" class="mmp-arrow" data-detail="1" aria-label="Slide successiva">${arrow(false)}</button>
    </footer></div>`;
  document.body.append(dialog);

  const card = root.querySelector('.mmp-card');
  const close = dialog.querySelector('.mmp-close');
  const link = dialog.querySelector('.mmp-start');
  let active = 0, slide = 0, opener;

  function select(index, announce=true) {
    active = wrap(index, steps.length);
    const step = steps[active];
    applyImage(root.querySelector('.mmp-cover'), 'step-'+step.id, 1911, 819, step.alt);
    card.setAttribute('aria-label', `${step.title} Apri i tre dettagli`);
    root.querySelector('.mmp-index').textContent = padded(active+1);
    root.querySelector('.mmp-cardcopy strong').textContent = step.title;
    root.querySelector('.mmp-cardcopy span').textContent = step.lead;
    for (const button of root.querySelectorAll('[data-open],[data-pick]')) {
      const index = Number(button.dataset.open ?? button.dataset.pick);
      button.setAttribute('aria-current', index === active ? 'step' : 'false');
    }
    if (announce) root.querySelector('.only-status').textContent = step.title;
  }
  function detail(index) {
    const step = steps[active];
    slide = wrap(index, step.slides.length);
    const item = step.slides[slide];
    applyImage(dialog.querySelector('.mmp-photo'), step.id+'-'+padded(slide+1), 1664, 936, item.alt);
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
    select(index);
    opener = trigger;
    dialog.querySelector('.mmp-dots').innerHTML = steps[active].slides.map((item, i) =>
      `<button type="button" data-slide-detail="${i}" aria-label="${escape(item.label)}"></button>`
    ).join('');
    detail(0);
    dialog.showModal();
    document.documentElement.classList.add('mmp-modal-open');
    close.focus({preventScroll:true});
  }
  const shift = delta => select(active+delta);
  const advance = delta => detail(slide+delta);
  for (const button of root.querySelectorAll('[data-open]')) button.addEventListener('click', () => open(Number(button.dataset.open), button));
  for (const button of root.querySelectorAll('[data-pick]')) button.addEventListener('click', () => select(Number(button.dataset.pick)));
  for (const button of root.querySelectorAll('[data-shift]')) button.addEventListener('click', () => shift(Number(button.dataset.shift)));
  for (const button of dialog.querySelectorAll('[data-detail]')) button.addEventListener('click', () => advance(Number(button.dataset.detail)));
  dialog.querySelector('.mmp-dots').addEventListener('click', event => {
    const button = event.target.closest('[data-slide-detail]');
    if (button) detail(Number(button.dataset.slideDetail));
  });
  card.addEventListener('click', () => open(active, card));
  close.addEventListener('click', () => dialog.close());
  link.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => {
    if (dialog.open) return;
    document.documentElement.classList.remove('mmp-modal-open');
    if (opener?.isConnected) opener.focus({preventScroll:true});
  });
  bindArrowKeys(root, shift);
  bindArrowKeys(dialog, advance);
  bindSwipe(card, shift);
  bindSwipe(dialog.querySelector('.mmp-frame'), advance);
  select(0,false);
}
