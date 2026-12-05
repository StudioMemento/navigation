// The wall and its lights share the same grid of original logotype outlines.
// A worker illuminates occupied cells without reading a moving card or letter.
const random = (lo,hi) => lo+Math.random()*(hi-lo);
const picture = (name,parent) => {
  const node=document.createElement('span');
  node.className=name;parent.append(node);
  return node;
};

export function mountGlyphField(layer) {
  const hub=document.querySelector('#hub');
  let wall=layer.querySelector('canvas'),canvas=document.createElement('canvas');
  canvas.className='home-wave-canvas';canvas.setAttribute('aria-hidden','true');hub.append(canvas);
  const word=picture('home-field-word',layer);
  const reduced=matchMedia('(prefers-reduced-motion:reduce)');
  const contrast=matchMedia('(forced-colors:active)');
  const motion=()=>!reduced.matches && !contrast.matches && !document.hidden && !document.documentElement.hasAttribute('data-mm-modal');
  const letters=[];
  let timer=0, wordTimer=0, resolveTimer=0, finishTimer=0;
  let pointer=null, pointerFrame=0, press=null, lastTap=null;
  let worker=null, engine=null, ready=false, loading=false, queue=[];
  const cueKey='memento-home-wave';
  const send=(kind,value)=>{
    if(!ready){
      if(kind==='reset' || (kind==='visibility' && value)) queue=[];
      if(kind==='hover') queue=queue.filter(entry=>entry.kind!=='hover');
      if(kind==='wave' || (kind==='hover' && value)) {
        if(queue.length>=5)queue.shift();
        queue.push({kind,value});
      }
      return;
    }
    if(worker)worker.postMessage({kind,value});else engine?.[kind]?.(value);
  };
  function size(){
    const w=hub.clientWidth,h=hub.clientHeight;
    document.documentElement.style.setProperty('--home-grid-right',(w%9)+'px');
    document.documentElement.style.setProperty('--home-grid-bottom',(h%9)+'px');
    return {w,h,dpr:Math.max(1,Math.min(devicePixelRatio,1.5,Math.sqrt(2450000/(w*h)))),
      cardWidth:parseFloat(hub.style.getPropertyValue('--card-w'))||.6*w,
      cardHeight:parseFloat(hub.style.getPropertyValue('--card-h'))||.48*h};
  }
  function installed(){
    ready=true;
    send('size',size());send('visibility',!motion());
    send('deck',hub.classList.contains('is-moving'));
    const waiting=queue;queue=[];
    if(motion())for(const entry of waiting)send(entry.kind,entry.value);
    layer.toggleAttribute('data-live',motion());
  }
  async function load(){
    const atlas=new Image();atlas.src='/navigation/r57-sprites.png';await atlas.decode();
    let recovering=false;
    async function fallback(){
      if(engine || recovering)return;
      recovering=true;ready=false;layer.removeAttribute('data-live');
      if(worker){worker.terminate();worker=null;}
      // A canvas transferred to a failed worker must be replaced before getContext().
      const nextGlow=canvas.cloneNode(false),nextWall=wall.cloneNode(false);
      canvas.replaceWith(nextGlow);canvas=nextGlow;wall.replaceWith(nextWall);wall=nextWall;
      const {waveEngine}=await import('./home-wave-engine.mjs');
      engine=waveEngine(canvas,atlas,wall);
      if(engine)installed();else layer.removeAttribute('data-live');
    }
    if(typeof Worker==='function' && canvas.transferControlToOffscreen && typeof createImageBitmap==='function'){
      try{
        const bitmap=await createImageBitmap(atlas);
        worker=new Worker(new URL('./home-wave-worker.mjs',import.meta.url),{type:'module'});
        worker.onerror=()=>{fallback().catch(()=>layer.removeAttribute('data-live'));};
        worker.onmessage=({data})=>{if(data==='ready')installed();else if(data==='fallback')worker.onerror();};
        const screen=canvas.transferControlToOffscreen(),base=wall.transferControlToOffscreen();
        worker.postMessage({kind:'init',canvas:screen,wall:base,atlas:bitmap,size:size()},[screen,base,bitmap]);
        return;
      }catch{await fallback();}
    }else await fallback();
  }
  function ensureLoaded(){
    if(loading || ready || !motion())return;
    loading=true;
    load().catch(()=>{canvas.hidden=true;layer.removeAttribute('data-live');});
  }
  for(let i=0;i<7;i++){
    const letter=picture('home-field-letter',word);
    letter.style.setProperty('--decode-delay',(i*.09)+'s');letters.push(letter);
  }
  function wave(x,y,input,ambient=false){
    if(motion())send('wave',{x,y,input,ambient,p:random(0,6.283),q:random(0,6.283),direction:ambient ? (x>hub.clientWidth/2?-1:1) : 1});
  }
  function swell(){wave(hub.clientWidth*(Math.random()<.5?1.04:-.04),hub.clientHeight*random(.19,.81),false,true);}
  function scheduleSwell(ms){
    clearTimeout(timer);
    timer=setTimeout(()=>{if(!motion())return;swell();scheduleSwell(random(9700,14200));},ms);
  }
  function ripple(x,y,input){wave(x,y,input);}
  function showWord() {
    if(!motion())return;
    const w=hub.clientWidth,h=hub.clientHeight;
    const side=Math.random()<.5, margin=(w-(parseFloat(hub.style.getPropertyValue('--card-w'))||w*.7))/2;
    const vertical=margin<100;
    const x=side ? w-margin*.54 : margin*.54;
    const y=Math.round(h*random(.22,.74)/9)*9+4.5;
    word.style.left=x+'px';word.style.top=y+'px';word.toggleAttribute('data-vertical',vertical);
    letters.forEach((l,i)=>l.style.backgroundPositionX=([0,25,0,25,50,75,100][i])+'%');
    word.classList.add('is-decoding');
    resolveTimer=setTimeout(()=>{word.classList.add('is-resolved');ripple(x,y,false);},1050);
    finishTimer=setTimeout(()=>{word.classList.remove('is-decoding','is-resolved');},2920);
    scheduleWord(random(17900,29500));
  }
  function scheduleWord(ms){clearTimeout(wordTimer);wordTimer=setTimeout(showWord,ms);}
  function placeHover(){
    pointerFrame=0;
    if(!pointer || !motion())return;
    send('hover',pointer);
  }
  function leave() {
    if(!pointer && !pointerFrame)return;
    pointer=null;cancelAnimationFrame(pointerFrame);pointerFrame=0;send('hover',null);
  }
  document.addEventListener('pointermove',e=>{
    if(e.isPrimary===false)return;
    if(press && Math.hypot(e.clientX-press.x,e.clientY-press.y)>8)press.drag=true;
    if(e.pointerType==='touch' || e.buttons || e.target.closest?.('.mm-header,.mm-dock') || !motion()){leave();return;}
    pointer={x:e.clientX,y:e.clientY};
    if(!pointerFrame)pointerFrame=requestAnimationFrame(placeHover);
  },{passive:true});
  document.addEventListener('pointerdown',e=>{
    if(e.isPrimary===false){if(press)press.drag=true;return;}
    if(e.button===0)press={id:e.pointerId,x:e.clientX,y:e.clientY,drag:false};
  },{capture:true,passive:true});
  document.addEventListener('pointerup',e=>{
    if(press?.id!==e.pointerId)return;
    if(!press.drag && Math.hypot(e.clientX-press.x,e.clientY-press.y)<=8){
      ripple(e.clientX,e.clientY,true);
      lastTap={x:e.clientX/hub.clientWidth,y:e.clientY/hub.clientHeight,at:Date.now()};
    }
    press=null;
    if(e.pointerType!=='mouse')leave();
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
    clearTimeout(timer);clearTimeout(wordTimer);clearTimeout(resolveTimer);clearTimeout(finishTimer);press=null;leave();
    send('reset');
    word.classList.remove('is-decoding','is-resolved');
  }
  function sync(){
    stop();send('visibility',!motion());layer.toggleAttribute('data-live',ready && motion());
    if(motion()){ensureLoaded();scheduleSwell(random(1300,2600));scheduleWord(random(8500,13500));}
  }
  reduced.addEventListener('change',sync);contrast.addEventListener('change',sync);
  document.addEventListener('visibilitychange',sync);
  document.addEventListener('memento:modal-visibility',sync);
  window.addEventListener('pagehide',()=>{stop();send('visibility',true);});window.addEventListener('pageshow',sync);
  window.addEventListener('blur',()=>{press=null;leave();});
  const observer=new ResizeObserver(()=>{send('size',size());});
  observer.observe(hub);
  const card=hub.querySelector('.home-card');if(card)observer.observe(card);
  document.addEventListener('memento:deck-motion',e=>send('deck',e.detail.moving));
  layer.setAttribute('data-home-field','');
  sync();
  return {get ready(){return ready&&motion();},impulse(x,y,{intro=false,input=false}={}){
    if(!motion())return false;
    if(intro){swell();scheduleSwell(random(9200,13700));}else ripple(x,y,input);
    return true;
  }};
}
