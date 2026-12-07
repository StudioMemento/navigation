// The overlay is already in the HTML. Bind its input independently of page effects.
(() => {
  const root = document.documentElement;
  for (const rail of document.querySelectorAll('.mm-scrollbar')) bindScrollCue(rail);
  function bindScrollCue(rail) {
    const dialog=rail.closest('dialog');
    const viewport=dialog || window, top=()=>dialog ? dialog.scrollTop : window.scrollY;
    const thumb=rail.firstElementChild,forced=matchMedia('(forced-colors:active)');
    let frame=0,geometryChanged=true,range=0,grip=null,viewHeight=0,previousProgress=-1,previousPercent=-1;
    function paint() {
      frame=0;
      if(geometryChanged) {
        geometryChanged=false;
        const page=dialog || document.scrollingElement || root;
        viewHeight=dialog ? dialog.clientHeight : root.clientHeight;
        range=Math.max(0,page.scrollHeight-viewHeight);
        const visible=!forced.matches && range>=2 && (dialog ? dialog.open : !root.hasAttribute('data-mm-modal'));
        rail.hidden=!visible;
        if(!dialog) {
          const main=[...document.querySelectorAll('main[id]')].find(el=>!el.closest('[hidden]'));
          if(main) rail.setAttribute('aria-controls',main.id);
        }
      }
      if(rail.hidden)return;
      const position=Math.max(0,Math.min(range,top())), percent=Math.round(position/range*100);
      // The portion already visible counts towards the detail's reading indicator.
      const progress=dialog ? (position+viewHeight)/(range+viewHeight) : position/range;
      if(progress!==previousProgress){thumb.style.transform='scaleY('+progress.toFixed(5)+')';previousProgress=progress;}
      if(percent!==previousPercent){rail.setAttribute('aria-valuenow',String(percent));previousPercent=percent;}
    }
    function schedule(geometry=false) {
      geometryChanged=geometryChanged||geometry;
      if(!frame)frame=requestAnimationFrame(paint);
    }
    // The modal owns its scroll position and may change height when a different detail opens.
    function measure() {
      if (dialog) {geometryChanged=true;paint();}
      else schedule(true);
    }
    const scroll=dialog ? measure : ()=>schedule();
    function jump(y){viewport.scrollTo({top:Math.max(0,Math.min(range,y)),behavior:'instant'});}
    function atPointer(event){
      if(!grip)return;
      jump((event.clientY-grip.top)*range/grip.height);
    }
    rail.addEventListener('pointerdown',event=>{
      if(event.button!==0||event.pointerType==='touch'||rail.hidden)return;
      const box=rail.getBoundingClientRect();
      grip={id:event.pointerId,top:box.top,height:Math.max(1,box.height)};
      rail.setPointerCapture(event.pointerId);rail.classList.add('is-dragging');atPointer(event);event.preventDefault();
    });
    rail.addEventListener('pointermove',event=>{if(grip?.id===event.pointerId){atPointer(event);event.preventDefault();}});
    function stop(){
      if(!grip)return;const id=grip.id;grip=null;
      if(rail.hasPointerCapture?.(id))rail.releasePointerCapture(id);
      rail.classList.remove('is-dragging');
    }
    for(const type of ['pointerup','pointercancel','lostpointercapture'])rail.addEventListener(type,stop);
    rail.addEventListener('keydown',event=>{
      const jumpTo={ArrowUp:top()-48,ArrowDown:top()+48,PageUp:top()-viewHeight*.85,PageDown:top()+viewHeight*.85,Home:0,End:range}[event.key];
      if(jumpTo!==undefined){event.preventDefault();jump(jumpTo);}
    });
    window.addEventListener('blur',stop);
    viewport.addEventListener('scroll',scroll,{passive:true});
    window.addEventListener('resize',measure,{passive:true});
    window.addEventListener('pageshow',measure);
    window.visualViewport?.addEventListener('resize',measure,{passive:true});
    document.addEventListener('memento:overlay-change',measure);
    document.addEventListener('memento:view-change',measure);
    document.addEventListener('fullscreenchange',measure);
    document.addEventListener('memento:modal-visibility',measure);
    forced.addEventListener?.('change',measure);
    if('ResizeObserver' in window) {
      const observer=new ResizeObserver(measure);
      if(dialog) {
        observer.observe(dialog);
        observer.observe(dialog.querySelector('.detail-stack'));
      } else {
        observer.observe(document.body);
        for(const main of document.querySelectorAll('main')) observer.observe(main);
      }
    }
    paint();
  }
})();
