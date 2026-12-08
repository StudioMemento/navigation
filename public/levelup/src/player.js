import { selectPhoto } from '../../js/campaign-images.mjs';
import { icon, sharpChevron } from '../../js/interface-icons.mjs';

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

function appButtons(items) {
  return items.map(({id,title}) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'experience-app';
    button.dataset.experience = id;
    button.setAttribute('aria-controls','demo-panel');
    button.setAttribute('aria-pressed','false');
    button.innerHTML = '<span class="app-symbol mm-tile"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="' + (symbols[id] || symbols.productvis) + '"/></svg></span>';
    const label = document.createElement('span');
    label.className = 'app-name';
    label.textContent = title;
    button.append(label);
    return button;
  });
}

export function mountExperiencePlayer(root, items, onChoose) {
  const find = id => root.querySelector('#' + id);
  const slot = find('demo-slot'), panel = find('demo-panel'), dialog = find('demo-dialog');
  const mount = find('frame-mount'), poster = find('demo-poster'), title = find('demo-title');
  const play = find('play-demo'), stop = find('stop-demo'), expand = find('expand-demo');
  const open = find('open-demo'), loading = find('demo-loading'), fallback = find('demo-fallback');
  const retry = find('retry-demo'), reveal = find('show-demo'), rail = find('portfolio');
  let selected = items[0], frame = null, loadTimer = 0, releaseTimer = 0;
  let expanding = false, expanded = false;

  function setMode(mode) {
    panel.dataset.mode = mode;
    slot.toggleAttribute('data-running',mode !== 'preview');
    play.hidden = mode !== 'preview';
    loading.hidden = mode !== 'loading';
    fallback.hidden = mode !== 'slow';
    stop.hidden = mode === 'preview';
    mount.inert = mode !== 'live';
    mount.setAttribute('aria-busy',String(mode === 'loading'));
  }

  function showPoster() {
    clearTimeout(loadTimer);
    frame?.remove();
    frame = null;
    setMode('preview');
  }

  function start(focusWhenReady = false) {
    if (frame) {
      if (focusWhenReady && !mount.inert) frame.focus({preventScroll:true});
      return;
    }
    const next = document.createElement('iframe');
    frame = next;
    next.title = selected.title + ' — esperienza interattiva';
    next.dataset.experience = selected.id;
    next.referrerPolicy = 'strict-origin-when-cross-origin';
    next.allow = 'fullscreen; autoplay; xr-spatial-tracking';
    next.setAttribute('sandbox','allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox allow-pointer-lock allow-downloads');
    loading.textContent = 'Caricamento ' + selected.title + '…';
    setMode('loading');

    const delayed = () => {
      if (frame !== next) return;
      clearTimeout(loadTimer);
      setMode('slow');
    };
    next.addEventListener('error',delayed,{once:true});
    next.addEventListener('load',() => {
      if (frame !== next) return;
      clearTimeout(loadTimer);
      requestAnimationFrame(() => requestAnimationFrame(() => {
        if (frame !== next) return;
        setMode('live');
        if (focusWhenReady && document.activeElement === stop) next.focus({preventScroll:true});
      }));
    },{once:true});
    loadTimer = setTimeout(delayed,12000);
    // Initial navigation on a new context avoids adding a parent Back step for each selection.
    next.src = selected.url;
    mount.append(next);
    if (focusWhenReady) stop.focus({preventScroll:true});
  }

  function select(index) {
    const item = items[index];
    if (item === selected) return;
    const wasPlaying = !!frame;
    showPoster();
    selected = item;
    title.textContent = item.title;
    selectPhoto(poster, item.asset);
    open.href = item.url;
    open.setAttribute('aria-label','Apri ' + item.title + ' in una nuova scheda');
    onChoose(item);
    if (wasPlaying) start();
  }

  const buttons = appButtons(items);
  rail.replaceChildren(...buttons);
  let current = 0;
  const reduced = matchMedia('(prefers-reduced-motion:reduce)');
  const countVisible = () => Number(getComputedStyle(rail).getPropertyValue('--app-count'));
  function align(animate) {
    const count = countVisible();
    const first = Math.max(0, Math.min(items.length - count, current - Math.floor(count / 2)));
    rail.scrollTo({left: first * buttons[0].getBoundingClientRect().width, behavior: animate && !reduced.matches ? 'smooth' : 'instant'});
  }
  function choose(index, {focus=false, scroll=true}={}) {
    current = (index + items.length) % items.length;
    for (const [i,button] of buttons.entries()) {
      button.setAttribute('aria-pressed',String(i === current));
      button.tabIndex = i === current ? 0 : -1;
    }
    select(current);
    if (scroll) align(true);
    if (focus) buttons[current].focus({preventScroll:true});
  }
  for (const [index,button] of buttons.entries()) {
    button.addEventListener('click', event => {
      if (current !== index) { choose(index); return; }
      onChoose(selected);
      start(event.detail === 0);
    });
  }
  rail.addEventListener('keydown', event => {
    const to = {ArrowLeft:current-1, ArrowRight:current+1, Home:0, End:items.length-1}[event.key];
    if (to === undefined || event.altKey || event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    choose(to,{focus:true});
  });
  // Native swiping keeps vertical page scroll available. Bring the selection back
  // onto the strip when a swipe carries its current button completely out of view.
  let scrollTimer;
  rail.addEventListener('scroll', () => {
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(() => {
      const first = Math.round(rail.scrollLeft / buttons[0].getBoundingClientRect().width);
      const last = Math.min(items.length-1, first + countVisible() - 1);
      if (current < first || current > last) choose(Math.min(last,Math.max(first,current)),{scroll:false});
    },150);
  },{passive:true});
  new ResizeObserver(() => align(false)).observe(rail);
  choose(0,{scroll:false});
  for (const button of root.querySelectorAll('[data-demo-step]')) {
    const direction = Number(button.dataset.demoStep);
    button.innerHTML = sharpChevron(direction < 0 ? 'left' : 'right','picker-chevron');
    button.addEventListener('click',() => choose(current + direction));
  }
  play.firstElementChild.innerHTML = icon('play');
  stop.innerHTML = icon('close');
  open.innerHTML = icon('open');
  open.addEventListener('click',() => onChoose(selected));
  play.addEventListener('click',event => { onChoose(selected); start(event.detail === 0); });
  stop.addEventListener('click',() => { showPoster(); play.focus({preventScroll:true}); });
  reveal.addEventListener('click',() => {
    // A cross-origin app can already be interactive while its remaining media load.
    setMode('live');
    frame?.focus({preventScroll:true});
  });
  retry.addEventListener('click',event => { showPoster(); start(event.detail === 0); });

  function syncExpansion() {
    const next = dialog.open || document.fullscreenElement === panel;
    expand.innerHTML = icon(next ? 'close' : 'expand');
    expand.title = next ? 'Riduci esperienza' : 'Espandi esperienza';
    expand.setAttribute('aria-label',expand.title);
    expand.setAttribute('aria-expanded',String(next));
    if (next === expanded) return;
    expanded = next;
    dialog.setAttribute('role',dialog.open ? 'dialog' : 'group');
    document.documentElement.dataset.demoExpanded = String(next);
    document.dispatchEvent(new Event('memento:overlay-change'));
    expand.focus({preventScroll:true});
  }
  expand.addEventListener('click',async () => {
    if (expanding) return;
    expanding = true;
    try {
      if (dialog.open) { dialog.close(); return; }
      if (document.fullscreenElement === panel) { await document.exitFullscreen(); return; }
      onChoose(selected);
      start();
      if (document.fullscreenEnabled && panel.requestFullscreen) {
        try { await panel.requestFullscreen(); return; }
        catch { /* Continue in the browser's modal top layer. */ }
      }
      dialog.setAttribute('role','dialog');
      dialog.showModal();
    } finally {
      expanding = false;
      syncExpansion();
    }
  });
  document.addEventListener('fullscreenchange',syncExpansion);
  dialog.addEventListener('close',syncExpansion);
  syncExpansion();

  // Release a WebGL app well outside the viewport. A small scroll keeps its session alive.
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      clearTimeout(releaseTimer);
      if (!entry.isIntersecting && frame && !expanded) {
        releaseTimer = setTimeout(() => { if (!expanded) showPoster(); },750);
      }
    },{rootMargin:'100% 0px'}).observe(slot);
  }
  window.addEventListener('pagehide',() => {
    clearTimeout(releaseTimer);
    showPoster();
  });
}
