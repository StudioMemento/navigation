// Both walls and their recessed centre share one viewport projection on every route.
const between=(lo,hi)=>lo+Math.random()*(hi-lo);
const cueKey='memento-home-wave';

export function mountGlyphField(layer) {
  const root=document.documentElement;
  const reduced=matchMedia('(prefers-reduced-motion:reduce)'),contrast=matchMedia('(forced-colors:active)');
  const motion=()=>!reduced.matches && !contrast.matches && !document.hidden && !root.hasAttribute('data-mm-modal');
  let wall=layer.querySelector('canvas'),canvas=document.createElement('canvas');
  canvas.className='home-wave-canvas';layer.append(canvas);
  const word=document.createElement('span');word.className='home-field-word';layer.append(word);
  [0,1,0,1,2,3,4].forEach((letter,i)=>{
    const el=document.createElement('span');el.className='home-field-letter';
    el.style.setProperty('--letter-stop',letter*25+'%');el.style.setProperty('--decode-delay',i*.085+'s');word.append(el);
  });
  let worker=null,engine=null,ready=false,loading=false,queue=[];
  let swellTimer=0,wordTimer=0,resolveTimer=0,finishTimer=0,lastSide=Math.random()<.5?0:1;
  let pointer=null,pointerFrame=0,sample=null,press=null,lastTap=null,carry=null;
  let dim,drawnSize=null,dwell=null,dwellTimer=0,nextDecode=0;
  function measure(){
    const w=layer.clientWidth,h=layer.clientHeight;
    const gutter=parseFloat(getComputedStyle(layer).paddingLeft)||w*.1;
    return {w,h,gutter:Math.max(1,Math.min(w*.45,gutter)),
      dpr:Math.max(.5,Math.min(devicePixelRatio||1,1.5,Math.sqrt(3000000/Math.max(1,w*h))))};
  }
  function send(kind,value){
    if(!ready){
      if(kind==='reset' || (kind==='visibility' && value))queue=[];
      if(kind==='hover')queue=queue.filter(entry=>entry.kind!=='hover');
      if(kind==='wave' || (kind==='hover' && value)){
        if(queue.length>=5)queue.shift();queue.push({kind,value});
      }
      return;
    }
    if(worker)worker.postMessage({kind,value});else engine?.[kind]?.(value);
  }
  function updateSize(){
    dim=measure();
    if(!ready || (drawnSize && ['w','h','gutter','dpr'].every(key=>dim[key]===drawnSize[key])))return;
    send('size',dim);drawnSize=dim;
  }
  function installed(){
    ready=true;updateSize();send('visibility',!motion());
    send('deck',!!document.querySelector('[data-mm-slider].is-moving'));
    const held=queue;queue=[];if(motion())for(const item of held)send(item.kind,item.value);
    layer.removeAttribute('data-still');layer.setAttribute('data-live','');
    if(motion())scheduleWord(980);
    resumeTap();
  }
  function useStill(){
    layer.removeAttribute('data-live');layer.setAttribute('data-still','');
  }
  async function load(){
    const atlas=new Image();atlas.src='/navigation/r57-sprites.png';await atlas.decode();
    let recovering=false;
    async function fallback(){
      if(engine || recovering)return;
      recovering=true;ready=false;drawnSize=null;layer.removeAttribute('data-live');
      if(worker){worker.terminate();worker=null;}
      const nextGlow=canvas.cloneNode(false),nextWall=wall.cloneNode(false);
      canvas.replaceWith(nextGlow);canvas=nextGlow;wall.replaceWith(nextWall);wall=nextWall;
      const {waveEngine}=await import('./home-wave-engine.mjs?r=61');
      engine=waveEngine(canvas,atlas,wall);if(engine)installed();else useStill();
    }
    if(typeof Worker==='function' && canvas.transferControlToOffscreen && typeof createImageBitmap==='function'){
      try{
        const bitmap=await createImageBitmap(atlas);
        worker=new Worker(new URL('./home-wave-worker.mjs?r=61',import.meta.url),{type:'module'});
        worker.onerror=()=>{fallback().catch(useStill);};
        worker.onmessage=({data})=>{if(data==='ready')installed();else if(data==='fallback')worker.onerror();};
        const light=canvas.transferControlToOffscreen(),base=wall.transferControlToOffscreen();
        drawnSize=measure();
        worker.postMessage({kind:'init',canvas:light,wall:base,atlas:bitmap,size:drawnSize},[light,base,bitmap]);return;
      }catch{await fallback();}
    }else await fallback();
  }
  function wave(x,y,input=false,extra={}){
    if(!motion())return null;
    const pulse={x,y,input,p:between(0,6.283),q:between(0,6.283),...extra};
    send('wave',pulse);return pulse;
  }
  function scheduleSwell(ms){
    clearTimeout(swellTimer);
    swellTimer=setTimeout(()=>{
      if(!motion())return;
      if(Math.random()<.72)lastSide=1-lastSide;
      const inward=dim.gutter*between(.16,.54);
      wave(lastSide?dim.w-inward:inward,dim.h*between(.15,.85));
      scheduleSwell(between(6500,10200));
    },ms);
  }
  function decode(x,y,input=false,launch=true){
    const now=performance.now();
    if(!motion() || now<nextDecode)return;
    nextDecode=now+(input?4200:3400);
    const side=Number(x>dim.w/2),vertical=dim.gutter<125;
    const inward=side?dim.w-x:x;
    const edge=vertical?12:64;
    const depth=Math.max(edge,Math.min(dim.gutter*.80,Math.min(inward,dim.gutter*.64)));
    x=side?dim.w-depth:depth;y=Math.max(63,Math.min(dim.h-63,y));
    const slope=(side?1:-1)*(y-dim.h*.5)/Math.max(1,dim.w*.5-depth);
    word.style.setProperty('--word-angle',vertical?'0rad':Math.atan(slope)*.63+'rad');
    word.style.left=x+'px';word.style.top=y+'px';
    word.toggleAttribute('data-vertical',vertical);word.toggleAttribute('data-warm',input);
    word.classList.add('is-decoding');
    if(launch)resolveTimer=setTimeout(()=>wave(x,y,input,{global:true}),1450);
    finishTimer=setTimeout(()=>word.classList.remove('is-decoding'),3030);
  }
  function scheduleWord(ms){clearTimeout(wordTimer);wordTimer=setTimeout(showWord,ms);}
  function showWord(){
    if(!motion())return;
    const inward=dim.gutter*between(.34,.7);
    decode(Math.random()<.5?inward:dim.w-inward,dim.h*between(.22,.76));
    scheduleWord(between(12000,16800));
  }
  function clearDwell(){clearTimeout(dwellTimer);dwellTimer=0;dwell=null;}
  function followDwell(x,y){
    if(dwell && Math.hypot(x-dwell.x,y-dwell.y)<22)return;
    clearDwell();dwell={x,y};
    dwellTimer=setTimeout(()=>decode(x,y,true),540);
  }
  function resumeTap(){
    if(!ready || !carry || !motion())return;
    const tap=carry;carry=null;
    const elapsed=(Date.now()-tap.at)/1000;
    if(elapsed>=0 && elapsed<10)wave(tap.x*dim.w,tap.y*dim.h,true,{p:tap.p,q:tap.q,elapsed});
  }
  try{
    const raw=sessionStorage.getItem(cueKey);
    if(raw){
      sessionStorage.removeItem(cueKey);const tap=JSON.parse(raw);
      if(tap?.path===location.pathname.replace(/\/$/,'') && [tap.x,tap.y,tap.at,tap.p,tap.q].every(Number.isFinite) &&
        tap.x>=0 && tap.x<=1 && tap.y>=0 && tap.y<=1 && performance.getEntriesByType('navigation')[0]?.type==='navigate')carry=tap;
    }
  }catch{ /* Native links also work when storage is disabled. */ }
  function leave(){
    clearDwell();
    if(!pointer && !pointerFrame)return;
    pointer=null;cancelAnimationFrame(pointerFrame);pointerFrame=0;send('hover',null);
  }
  document.addEventListener('pointermove',e=>{
    if(e.isPrimary===false)return;
    if(press && Math.hypot(e.clientX-press.x,e.clientY-press.y)>8)press.drag=true;
    if(e.pointerType==='touch' || e.buttons || !motion() || e.target.closest?.('.mm-dock,.mm-header,.mm-scrollbar,dialog[open]')){leave();return;}
    // Layout and page activation can dispatch a stationary pointermove before
    // the visitor has moved the mouse. Only real movement should wake amber.
    const moved=e.movementX || e.movementY || (sample && (e.clientX!==sample.x || e.clientY!==sample.y));
    sample={x:e.clientX,y:e.clientY};
    if(!moved)return;
    // Hover far inside the protected reading column has no visible work to do.
    if(Math.min(e.clientX,dim.w-e.clientX)>dim.gutter+Math.min(224,Math.max(64,dim.w*.12))+70){leave();return;}
    if(Math.min(e.clientX,dim.w-e.clientX)<dim.gutter+18)followDwell(e.clientX,e.clientY);else clearDwell();
    pointer={x:e.clientX,y:e.clientY};
    if(!pointerFrame)pointerFrame=requestAnimationFrame(()=>{pointerFrame=0;if(pointer && motion())send('hover',pointer);});
  },{passive:true});
  document.addEventListener('pointerdown',e=>{
    if(e.isPrimary===false){if(press)press.drag=true;return;}
    if(e.button===0 && !e.target.closest?.('.mm-scrollbar,dialog[open],input,textarea,select,[contenteditable=true]'))press={id:e.pointerId,x:e.clientX,y:e.clientY,drag:false};
  },{capture:true,passive:true});
  document.addEventListener('pointerup',e=>{
    if(press?.id!==e.pointerId)return;
    if(!press.drag && Math.hypot(e.clientX-press.x,e.clientY-press.y)<=8){
      const pulse=wave(e.clientX,e.clientY,true);
      if(pulse)decode(e.clientX,e.clientY,true,false);
      if(pulse)lastTap={x:e.clientX/dim.w,y:e.clientY/dim.h,at:Date.now(),p:pulse.p,q:pulse.q};
    }
    press=null;if(e.pointerType!=='mouse')leave();
  },{capture:true,passive:true});
  document.addEventListener('click',e=>{
    const a=e.target.closest?.('a[href]');
    if(!motion() || !a || a.origin!==location.origin || a.pathname===location.pathname || !lastTap || Date.now()-lastTap.at>700 ||
      !e.detail || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target || a.hasAttribute('download'))return;
    try{sessionStorage.setItem(cueKey,JSON.stringify({...lastTap,path:a.pathname.replace(/\/$/,'')}));}catch{}
  });
  document.addEventListener('pointercancel',()=>{press=null;leave();});
  document.addEventListener('pointerout',e=>{if(!e.relatedTarget)leave();});
  function stop(){
    for(const timer of [swellTimer,wordTimer,resolveTimer,finishTimer])clearTimeout(timer);
    press=sample=null;nextDecode=0;leave();send('reset');word.classList.remove('is-decoding');
  }
  function sync(){
    stop();send('visibility',!motion());
    if(!motion())return;
    updateSize();
    if(!ready && !loading){loading=true;load().catch(useStill);}
    scheduleSwell(between(4200,6100));if(ready)scheduleWord(1100);resumeTap();
  }
  dim=measure();
  reduced.addEventListener('change',sync);contrast.addEventListener('change',sync);
  document.addEventListener('visibilitychange',sync);document.addEventListener('memento:modal-visibility',sync);
  window.addEventListener('pagehide',()=>{stop();send('visibility',true);});
  window.addEventListener('pageshow',e=>{if(e.persisted)sync();});
  window.addEventListener('blur',()=>{press=null;leave();});
  new ResizeObserver(updateSize).observe(layer);
  document.addEventListener('memento:deck-motion',e=>send('deck',e.detail.moving || !!document.querySelector('[data-mm-slider].is-moving')));
  sync();
  return {get ready(){return ready&&motion();},impulse(x,y,{intro=false,input=false}={}){
    if(!motion())return false;
    if(intro)return true;
    return !!wave(x,y,input);
  }};
}
