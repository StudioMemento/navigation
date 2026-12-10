import { mountGlyphField } from './effects/glyph-field.mjs';
import { fitInk } from './fit-ink.mjs';
import { playIntro } from './effects/surface-intro.mjs';

const root=document.documentElement;
const readyWidths=new Map();
function fitReady(action) {
  if (matchMedia('(max-width:767px)').matches) {
    const mobileLabel=action.querySelector('.mm-type');
    for (const prop of ['font-size','letter-spacing','margin-inline-start','transform','width']) mobileLabel.style.removeProperty(prop);
    readyWidths.delete(action);
    return;
  }
  const label=action.querySelector('.mm-type'), width=label.clientWidth;
  if(width<2 || readyWidths.get(action)===width)return;
  readyWidths.set(action,width);
  fitInk(label,width);
  action.style.setProperty('--ready-size',label.style.fontSize);
}
const readyObserver=new ResizeObserver(entries=>entries.forEach(({target})=>fitReady(target)));
function watchReady() {
  for(const action of readyWidths.keys()) if(!action.isConnected){readyObserver.unobserve(action);readyWidths.delete(action);}
  for(const action of document.querySelectorAll('.mm-ready-action')) {
    readyObserver.observe(action);
    fitReady(action);
  }
}
watchReady();
document.addEventListener('memento:view-change',watchReady);
document.fonts?.ready.then(()=>{for(const action of readyWidths.keys())readyWidths.set(action,0);watchReady();});
const layer = document.querySelector('.mm-glyph-field');
export const field = layer ? mountGlyphField(layer) : null;

if (root.dataset.mementoNative !== 'home') {
  const {mountSurfaces} = await import('./effects/surfaces.mjs');
  mountSurfaces(field);
} else if (field) {
  // The home deck has its own highlights, so only forward a completed tap to the wall.
  let press = null;
  const capture = {capture:true, passive:true};
  const moved = event => Math.hypot(event.clientX - press.x, event.clientY - press.y) > 7;
  const cancel = () => { press = null; };
  document.addEventListener('pointerdown', event => {
    press = event.isPrimary && event.button === 0 && !event.target.closest?.('.mm-scrollbar')
      ? {id:event.pointerId, x:event.clientX, y:event.clientY} : null;
  }, capture);
  document.addEventListener('pointermove', event => {
    if (press && press.id === event.pointerId && moved(event)) cancel();
  }, capture);
  document.addEventListener('pointerup', event => {
    if (!press || press.id !== event.pointerId) return;
    if (!moved(event)) field.impulse(press.x, press.y, {input:true});
    cancel();
  }, capture);
  document.addEventListener('pointercancel', cancel, capture);
  window.addEventListener('blur', cancel);
  window.addEventListener('pagehide', cancel);
}
if (root.getAttribute('data-mm-intro')==='') playIntro(field);
const nativeBackdrop=CSS.supports('backdrop-filter','blur(1px)') || CSS.supports('-webkit-backdrop-filter','blur(1px)');
let foreground=null,lastDialog=null;
function frostBehind(dialog) {
  if (nativeBackdrop || foreground===dialog) return;
  for (const el of document.querySelectorAll('[data-mm-modal-behind]')) el.removeAttribute('data-mm-modal-behind');
  foreground=dialog;
  // Blur sibling subtrees only. A modal may be nested inside the page content.
  for (let node=dialog; node && node!==document.body; node=node.parentElement) {
    for (const sibling of node.parentElement.children) {
      if (sibling!==node && !sibling.matches('script,style,link,template,dialog,.mm-blur'))
        sibling.setAttribute('data-mm-modal-behind','');
    }
  }
}
function syncModal() {
  const dialogs=document.querySelectorAll('dialog[open]');
  const dialog=dialogs[dialogs.length-1] || null;
  frostBehind(dialog);
  const open=!!dialog || !!document.fullscreenElement || !!document.webkitFullscreenElement || root.dataset.demoExpanded==='true' || root.dataset.overlayOpen==='true';
  if (root.hasAttribute('data-mm-modal')===open && lastDialog===dialog) return;
  lastDialog=dialog;
  root.toggleAttribute('data-mm-modal',open);
  document.dispatchEvent(new Event('memento:modal-visibility'));
}
const modalObserver=new MutationObserver(syncModal);
modalObserver.observe(document.body,{subtree:true,attributes:true,attributeFilter:['open']});
modalObserver.observe(root,{attributes:true,attributeFilter:['data-demo-expanded','data-overlay-open']});
for (const name of ['fullscreenchange','webkitfullscreenchange','memento:overlay-change']) document.addEventListener(name,syncModal);
syncModal();
const dock=document.querySelector('.mm-dock');
// The transmission plane stays fixed. Only the specular highlight follows the pointer.
if (dock && matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches) {
  dock.addEventListener('pointermove', event => {
    const lens = event.target.closest('.mm-link')?.querySelector('.lg-symbol');
    if (!lens || event.pointerType === 'touch') return;
    const box = lens.getBoundingClientRect();
    const u = (event.clientX - box.left) / box.width, v = (event.clientY - box.top) / box.height;
    lens.style.setProperty('--glint-x', `${100 * u}%`);
    lens.style.setProperty('--glint-y', `${100 * v}%`);
    const light = document.getElementById(lens.dataset.optics)?.querySelector('feDistantLight');
    light?.setAttribute('azimuth', Math.round(180 + u * 90));
    light?.setAttribute('elevation', Math.round(58 - v * 30));
  });
  dock.addEventListener('pointerout', event => {
    const lens = event.target.closest('.mm-link')?.querySelector('.lg-symbol');
    if (!lens) return;
    lens.style.removeProperty('--glint-x');
    lens.style.removeProperty('--glint-y');
    const light = document.getElementById(lens.dataset.optics)?.querySelector('feDistantLight');
    light?.setAttribute('azimuth', '225');
    light?.setAttribute('elevation', '43');
  });
}
dock?.addEventListener('keydown',event=>{
  if(event.ctrlKey||event.metaKey||event.altKey)return;
  const links=[...dock.querySelectorAll('a')],index=links.indexOf(event.target.closest('a'));
  if(index<0)return;
  const next={ArrowLeft:(index+links.length-1)%links.length,ArrowRight:(index+1)%links.length,Home:0,End:links.length-1}[event.key];
  if(next!==undefined){event.preventDefault();links[next].focus();}
});
