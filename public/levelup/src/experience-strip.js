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

export function mountExperienceStrip(bar,items,onSelect,onPlay) {
  const rail = bar.querySelector('.demo-app-slider');
  const arrows = [...bar.querySelectorAll('[data-demo-step]')];
  const buttons = items.map((item,index) => appTile(item,index,false));
  const n = items.length, wrap = index => (index % n + n) % n;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let count = 0, selected = 0, settleTimer = 0, manual = false, previousWidth = 0;
  const stride = () => buttons[0].getBoundingClientRect().width;
  const go = (position,smooth=false) => rail.scrollTo({left:position * stride(),behavior:smooth && !reduced.matches ? 'smooth' : 'instant'});

  function highlight() {
    for (const tile of rail.children) {
      const active = Number(tile.dataset.appIndex) === selected;
      tile.toggleAttribute('data-selected',active);
      if (tile.tagName === 'BUTTON') {
        tile.setAttribute('aria-pressed',String(active));
        tile.tabIndex = active ? 0 : -1;
      }
    }
  }
  function choose(index,{align=false,focus=false}={}) {
    selected = wrap(index);
    highlight();
    onSelect(selected);
    if (align && count < n) {
      const first = rail.scrollLeft / stride();
      const nearest = selected + Math.round((first - selected) / n) * n;
      go(nearest,true);
    }
    if (focus) buttons[selected].focus({preventScroll:true});
  }
  function fit() {
    const css = getComputedStyle(bar);
    const width = bar.clientWidth - parseFloat(css.paddingLeft) - parseFloat(css.paddingRight);
    if (!width || Math.abs(width - previousWidth) < .2) return;
    previousWidth = width;
    const target = Number(css.getPropertyValue('--app-target'));
    const arrow = parseFloat(css.getPropertyValue('--arrow-width'));
    const next = width >= n * target ? n : Math.max(1,Math.floor((width - 2 * arrow) / target));
    const overflow = next < n;
    manual = false;
    clearTimeout(settleTimer);
    if (count !== next) {
      const keepFocus = buttons.includes(document.activeElement);
      count = next;
      bar.toggleAttribute('data-overflow',overflow);
      bar.style.setProperty('--apps-visible',count);
      for (const button of arrows) button.hidden = !overflow;
      const copies = () => items.map((item,index) => appTile(item,index,true));
      rail.replaceChildren(...(overflow ? copies() : []),...buttons,...(overflow ? copies() : []));
      highlight();
      if (keepFocus) buttons[selected].focus({preventScroll:true});
    }
    go(overflow ? n + selected : 0);
  }
  // Neighboring banks let a native swipe cross either end. Rebase by one whole turn
  // after it settles, when both arrangements display exactly the same artwork.
  function settle() {
    clearTimeout(settleTimer);
    if (!count || count === n) return;
    const first = Math.round(rail.scrollLeft / stride());
    const index = wrap(first);
    if (manual && wrap(selected - index) >= count) choose(index);
    manual = false;
    if (first < n || first >= 2*n) go(n + index);
  }
  const touched = () => { manual = true; };
  rail.addEventListener('pointerdown',touched,{passive:true});
  rail.addEventListener('wheel',touched,{passive:true});
  rail.addEventListener('scroll',() => {
    clearTimeout(settleTimer);
    settleTimer = setTimeout(settle,180);
  },{passive:true});
  rail.addEventListener('scrollend',settle);
  rail.addEventListener('click',event => {
    const tile = event.target.closest('[data-app-index]');
    if (!tile) return;
    manual = false;
    const index = Number(tile.dataset.appIndex);
    if (index === selected) onPlay(event.detail === 0);
    else choose(index);
  });
  rail.addEventListener('keydown',event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const index = {ArrowLeft:selected-1,ArrowRight:selected+1,Home:0,End:n-1}[event.key];
    if (index === undefined) return;
    event.preventDefault();
    manual = false;
    choose(index,{align:true,focus:true});
  });
  for (const arrow of arrows) {
    const dir = Number(arrow.dataset.demoStep);
    arrow.innerHTML = sharpChevron(dir < 0 ? 'left' : 'right','picker-chevron');
    arrow.addEventListener('click',() => {manual = false;choose(selected + dir,{align:true});});
  }
  fit();
  new ResizeObserver(fit).observe(bar);
}
