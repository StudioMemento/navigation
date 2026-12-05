import {CellField} from './glyph-cells.mjs';

// Inner-page cards keep their screen-aligned material sparks and edge feed.
// This clock runs only while a foreground surface actually has work to paint.
export function surfaceField() {
  const atlas=new Image(),cells=new CellField(atlas);
  const reduced=matchMedia('(prefers-reduced-motion:reduce)'),forced=matchMedia('(forced-colors:active)');
  const listeners={ready:new Set(),impulse:new Set()};
  let moving=false,timer=0,previous=0,key='';
  const blocked=()=>reduced.matches || forced.matches || document.hidden || moving || document.documentElement.hasAttribute('data-mm-modal');
  function stop(){clearTimeout(timer);timer=0;previous=0;}
  function tick(){
    timer=0;if(blocked())return;
    const time=performance.now();
    cells.step(previous?Math.min(.15,(time-previous)/1000):0);previous=time;
    if(cells.active.size || cells.scheduled.size)timer=setTimeout(tick,42);else previous=0;
  }
  function wake(){if(cells.cols && !timer && !blocked())timer=setTimeout(tick,0);}
  function size(){
    if(blocked() || !atlas.naturalWidth)return;
    const w=document.documentElement.clientWidth,h=innerHeight;
    const dpr=Math.max(1,Math.min(devicePixelRatio||1,1.5,Math.sqrt(2300000/Math.max(1,w*h))));
    const next=[w,h,dpr].join('/');if(next===key)return;
    key=next;cells.resize(w,h,dpr);
    for(const fn of listeners.ready)fn();
  }
  function sync(){if(blocked())stop();else{size();wake();}}
  atlas.onload=size;atlas.src='/navigation/glyph-atlas.svg';
  window.addEventListener('resize',size,{passive:true});window.addEventListener('pageshow',sync);window.addEventListener('pagehide',stop);
  document.addEventListener('visibilitychange',sync);document.addEventListener('memento:modal-visibility',sync);
  document.addEventListener('memento:deck-motion',e=>{moving=e.detail.moving || !!document.querySelector('[data-mm-slider].is-moving');sync();});
  reduced.addEventListener('change',sync);forced.addEventListener('change',sync);
  return {cells,wake,get ready(){return cells.cols>0 && !blocked();},get blocked(){return blocked();},
    addRenderer(renderer){cells.renderers.push(renderer);if(cells.cols)renderer.resize(cells);},
    on(kind,fn){listeners[kind].add(fn);},impulse(x,y,options){
      if(blocked() || !cells.cols)return false;
      for(const fn of listeners.impulse)fn(x,y,options);
      const sent=cells.impulse(x,y,options);wake();return sent;
    }};
}
