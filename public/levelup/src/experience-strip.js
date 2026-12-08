import { sharpChevron } from '../../js/interface-icons.mjs';

const symbols = {
  food:'M4 13c.5-5 5.2-8 12-8s11.5 3 12 8ZM4 17c3-2.7 5.3 2.7 8.3 0s5.3 2.7 8.3 0 4.7 2.2 7.4 0M5 21h22l-1.6 4a2 2 0 0 1-1.9 1.3h-15a2 2 0 0 1-1.9-1.3ZM11 10l.9-.5m5.4-1.6 1 .4m3.3 1.2.9.4',
  viaroma:'M5 7.7a24 24 0 0 1 22 5.1L11 27ZM6.1 11.2a21 21 0 0 1 18 4.1M13 14.6a1.4 1.4 0 1 0 .1 0m3.9 3.2a1.2 1.2 0 1 0 .1 0m-4.4 3.4.5.4',
  elite:'M4 22h24M6 20c.4-5.8 4.2-10.3 10-10.3s9.6 4.5 10 10.3ZM14 7.5h4M16 7.5v2.2M7 25h18',
  auren:'M13 4h6v4h-6zM12 9.5h8l.8 2.7 3.9 2c.9.5 1.3 1.3 1.3 2.2V25a2.2 2.2 0 0 1-2.2 2.2H8.2A2.2 2.2 0 0 1 6 25v-8.6c0-.9.4-1.7 1.3-2.2l3.9-2ZM12 17.6h8v4.8h-8z',
  fashion:'M12.9 7.8a3.1 3.1 0 1 1 5 2.5c-1.5 1-2 1.7-2 3.5v.8L4.6 22a1.4 1.4 0 0 0 .8 2.6h21.2a1.4 1.4 0 0 0 .8-2.6l-7.9-5.2',
  gamma:'M4 19.3c5.8-.3 8.2-2.7 10.5-6l1.5-3.9 4.1 3.4 4.2-.8 2.2 5.8 1.2 1.6v3.7c-5.4 1.2-16.2 1.4-23.7.4ZM5 20.8c7.5.9 16.8.8 22-.5m-10.7-7.1 3.2 1.6m-5.3.8 3.2 1.5',
  knives:'M3.3 21.3 20.5 8.9l2.2 2.7C16 17.8 9.1 21.3 3.3 21.3ZM20.5 8.9l2.2-1.6a2.5 2.5 0 0 1 3.4.4l1.1 1.4a1.8 1.8 0 0 1-.5 2.4l-2.4 1.6',
  productvis:'M16 3.5 27 9.8v12.4L16 28.5 5 22.2V9.8ZM5.2 9.9 16 16l10.8-6.1M16 16v12M10.7 6.7l10.8 6.2',
};

function appTile(item,index,copy) {
  const tile = document.createElement(copy ? 'span' : 'button');
  tile.className = 'experience-app';
  tile.dataset.appIndex = index;
  tile.dataset.experience = item.id;
  if (copy) {
    tile.setAttribute('aria-hidden','true');
  } else {
    tile.type = 'button';
    tile.setAttribute('aria-controls','demo-viewport');
  }
  tile.innerHTML = '<span class="app-symbol"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="' + symbols[item.id] + '"/></svg></span>';
  const name = document.createElement('span');
  name.className = 'app-name';
  name.textContent = item.title;
  tile.append(name);
  return tile;
}

export function mountExperienceStrip(bar, items, onSelect, onPlay) {
  const rail = bar.querySelector('.demo-app-slider');
  const buttons = items.map((item, index) => appTile(item, index, false));
  const count = buttons.length;
  if (!count) return;
  const copies = () => items.map((item, index) => appTile(item, index, true));
  rail.replaceChildren(...copies(), ...buttons, ...copies());

  const tiles = Array.from(rail.children);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const wrap = slot => (slot % count + count) % count;
  const stride = () => buttons[0].getBoundingClientRect().width;
  const center = () => (rail.scrollLeft + rail.clientWidth / 2) / stride() - .5;
  let selected = 0, pending = null, settleTimer = 0, drag = null, suppressClick = false;
  let measuredWidth = 0, measuredStride = 0;
  function paint() {
    for (const tile of tiles) {
      const index = Number(tile.dataset.appIndex);
      const active = selected === index;
      tile.toggleAttribute('data-selected', active);
      tile.toggleAttribute('data-neighbor', wrap(index - selected) === 1 || wrap(selected - index) === 1);
      if (tile.tagName === 'BUTTON') {
        tile.tabIndex = active ? 0 : -1;
        tile.setAttribute('aria-pressed', String(active));
      }
    }
  }
  function select(index) {
    if (selected === index) return;
    selected = index;
    paint();
    onSelect(index);
  }
  function scrollToSlot(slot, animate) {
    const left = (slot + .5) * stride() - rail.clientWidth / 2;
    rail.scrollTo({left, behavior:animate && !reduced.matches ? 'smooth' : 'instant'});
  }
  function settle() {
    clearTimeout(settleTimer);
    // Resizing or entering fullscreen can emit a native scrollend before
    // ResizeObserver runs. Keep the same app while the slots change width.
    if (drag || fit() || !measuredStride) return;
    const position = center();
    const slot = Math.round(position);
    if (Math.abs(position - slot) * measuredStride > 1.25) return;
    if (pending !== null && slot !== pending) return;
    pending = null;
    select(wrap(slot));
    // Both ends have an identical bank. Reset only after the tick is centred.
    if (slot < count || slot >= 2 * count) {
      pending = count + selected;
      scrollToSlot(pending, false);
    }
  }
  function go(index, focus = false) {
    const next = wrap(index);
    const slot = next + Math.round((center() - next) / count) * count;
    pending = slot;
    select(next);
    if (focus) buttons[next].focus({preventScroll:true});
    scrollToSlot(slot, true);
  }
  function fit() {
    const width = rail.clientWidth, step = stride();
    if (!step || (width === measuredWidth && step === measuredStride)) return false;
    measuredWidth = width;
    measuredStride = step;
    pending = count + selected;
    scrollToSlot(pending, false);
    return true;
  }
  paint();
  fit();
  new ResizeObserver(fit).observe(rail);
  rail.addEventListener('scroll', () => {
    clearTimeout(settleTimer);
    settleTimer = setTimeout(settle, 160);
  }, {passive:true});
  rail.addEventListener('scrollend', settle);
  rail.addEventListener('wheel', () => { pending = null; }, {passive:true});
  rail.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    pending = null;
    suppressClick = false;
    if (event.pointerType === 'mouse') drag = {id:event.pointerId, x:event.clientX, left:rail.scrollLeft};
  });
  rail.addEventListener('pointermove', event => {
    if (!drag || drag.id !== event.pointerId) return;
    const dx = event.clientX - drag.x;
    if (!suppressClick && Math.abs(dx) < 5) return;
    suppressClick = true;
    rail.classList.add('is-dragging');
    rail.setPointerCapture(event.pointerId);
    rail.scrollLeft = drag.left - dx;
  });
  function release(event) {
    if (!drag || drag.id !== event.pointerId) return;
    const slot = Math.round(center());
    drag = null;
    if (suppressClick) {
      rail.classList.remove('is-dragging');
      go(slot);
    }
  }
  window.addEventListener('pointerup', release);
  window.addEventListener('pointercancel', release);
  rail.addEventListener('click', event => {
    const tile = event.target.closest('[data-app-index]');
    if (!tile || (suppressClick && event.detail)) return;
    const index = Number(tile.dataset.appIndex);
    if (index === selected) onPlay(event.detail === 0);
    else go(index, true);
  });
  rail.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const next = {ArrowLeft:selected - 1, ArrowRight:selected + 1, Home:0, End:count - 1}[event.key];
    if (next === undefined) return;
    event.preventDefault();
    go(next, true);
  });
  for (const arrow of bar.querySelectorAll('[data-demo-step]')) {
    const step = Number(arrow.dataset.demoStep);
    arrow.innerHTML = sharpChevron(step < 0 ? 'left' : 'right', 'picker-chevron');
    arrow.addEventListener('click', () => go(selected + step));
  }
}
