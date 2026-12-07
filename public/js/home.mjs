import { layout } from './home-model.mjs';
import { Slider } from './slider.mjs';
import { bindHomeWheel } from './home-wheel.mjs';
import { homeLighting } from './effects/home-lighting.mjs';

const hub = document.querySelector('#hub');
const cards = [...hub.querySelectorAll('.home-card')];
const dock = [...document.querySelectorAll('.mm-dock a')];
const previous = document.querySelector('#previous');
const next = document.querySelector('#next');
const status = document.querySelector('#home-status');
const lighting = homeLighting(hub,cards);
function hashIndex() {
  const slug = location.hash.slice(1).toLowerCase();
  return cards.findIndex(card => card.dataset.page === (slug === 'memento' ? 'studio' : slug === 'projects' ? 'portfolio' : slug));
}
function sizeHome() {
  const viewport = window.visualViewport;
  const height = viewport?.scale === 1 ? Math.min(innerHeight, viewport.height) : innerHeight;
  const frame = layout(document.documentElement.clientWidth, height, {
    logoBottom:document.querySelector('.mm-brand').getBoundingClientRect().bottom,
    dockTop:document.querySelector('.mm-dock').getBoundingClientRect().top
  });
  const sizes = {'--view-height':height, '--card-w':frame.width, '--card-h':frame.height,
    '--card-pad':frame.padding, '--cut':frame.cut, '--previous-y':frame.previousY,
    '--next-y':frame.nextY, '--arrow-h':frame.arrowHeight,
    '--contact-before':frame.contactBefore, '--contact-after':frame.contactAfter};
  for (const [name, value] of Object.entries(sizes)) hub.style.setProperty(name, value + 'px');
  lighting.resize(frame,document.documentElement.clientWidth,height);
  for (const card of cards) {
    card.querySelector('img').sizes = Math.ceil(frame.width) + 'px';
  }
}
function markSection(index) {
  dock.forEach((link, i) => {
    if (i === index) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
const initial = Math.max(0, hashIndex());
const slider = new Slider(hub, {
  cards:'.home-card', axis:'y', threeVisible:true, wheel:false, active:initial, fit:sizeHome,
  paintCard:lighting.pose,
  onSettle:markSection,
  onCommit(index) {
    const card = cards[index];
    status.textContent = card.getAttribute('aria-label');
    history.replaceState(history.state, '', '#' + card.dataset.page);
  }
});
bindHomeWheel(slider);
markSection(initial);
previous.hidden = next.hidden = false;
previous.addEventListener('click', () => slider.step(-1));
next.addEventListener('click', () => slider.step(1));
for (const arrow of [previous,next]) {
  let timer=0;
  arrow.addEventListener('pointerdown',()=>{
    clearTimeout(timer);
    arrow.setAttribute('data-flash','');
    timer=setTimeout(()=>arrow.removeAttribute('data-flash'),380);
  },{passive:true});
}
document.addEventListener('keydown', event => {
  if (event.defaultPrevented || event.ctrlKey || event.altKey || event.metaKey) return;
  if (document.activeElement !== document.body && document.activeElement !== hub) return;
  if (event.key === 'Enter') {
    event.preventDefault();
    hub.querySelector('.home-card[data-active=true]')?.click();
  } else slider.key(event);
});
window.addEventListener('hashchange', () => {
  const index = hashIndex();
  if (index >= 0) slider.select(index);
});
window.visualViewport?.addEventListener('resize', () => slider.scheduleMeasure(), {passive:true});
window.addEventListener('pageshow', () => slider.measure());
