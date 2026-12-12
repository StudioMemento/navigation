import { typeLight, phoneLightBand } from './type-light.mjs';
import { available } from './surface-targets.mjs';
import { MEDIA } from '../media.mjs';
import { GLOW, rimLevel } from './glow-response.mjs';

// The outline and the slider use the same local coordinates. Project the six
// bevel vertices with the rail's camera; pointer input never measures a moving DOM node.
const limit = (value, low, high) => Math.min(high, Math.max(low, value));
const matrix = (tx, ty, length, breadth, x, y) =>
  'matrix('+[tx*length, ty*length, -ty*breadth, tx*breadth, x, y].map(v=>v.toFixed(2)).join(' ')+')';

function closestEdge(points, x, y) {
  let nearest = null, best = Infinity;
  for (let i=0; i<points.length; i++) {
    const a=points[i], b=points[(i+1)%points.length];
    const dx=b.sx-a.sx, dy=b.sy-a.sy;
    const t=limit(((x-a.sx)*dx+(y-a.sy)*dy)/(dx*dx+dy*dy || 1),0,1);
    const ex=x-a.sx-t*dx, ey=y-a.sy-t*dy, squared=ex*ex+ey*ey;
    if (squared>=best) continue;
    best=squared;
    const u=(t/b.w)/((1-t)/a.w+t/b.w);
    const lx=b.x-a.x, ly=b.y-a.y, length=Math.hypot(lx,ly);
    nearest={x:a.x+lx*u, y:a.y+ly*u, tx:lx/length, ty:ly/length, gap:Math.sqrt(best)};
  }
  return nearest;
}

export function homeLighting(hub,cards) {
  const entries = new Map(cards.map(card=>[card,{
    card, face:card.querySelector('.mm-slide-face'), front:card.querySelector('.home-front'), side:card.querySelector('.home-side-art'),
    wing:card.querySelector('.home-wing-rim'), glint:card.querySelector('.home-glint'), path:card.querySelector('[data-edge-path]'),
    main:card.querySelector('[data-light=rim]'), echo:card.querySelector('[data-light=echo]'),
    points:[], level:0, flatScale:1, lastAim:null
  }]));
  const forced=matchMedia(MEDIA.forcedColors);
  const coarse=matchMedia(MEDIA.touch);
  const ink=typeLight(cards.map(card=>card.querySelector('.home-type')));
  const arrowInk=typeLight(hub.querySelectorAll('.home-arrow-mark'),available);
  // Sample the browser-selected crop, including after a change of orientation.
  for (const card of cards) {
    const art=card.querySelector('[data-slider-art]');
    function syncPhoto(){
      if(art.currentSrc)card.style.setProperty('--home-photo-image','url('+JSON.stringify(art.currentSrc)+')');
    }
    art.addEventListener('load',syncPhoto);
    if(art.complete)syncPhoto();
  }
  let touchInput=coarse.matches;
  let flatProjection;
  let frame, cx, cy, pointer=null, keyboard=null, pending=0, touchTimer=0, lastMovingPaint=0;
  let cardPoseVersion=0, paintedPose=-1, finger=null;
  function resize(next, width, height) {
    const sameFace=frame && frame.width===next.width && frame.height===next.height && frame.cut===next.cut;
    if(sameFace && cx===width/2 && cy===height/2)return;
    frame=next;cx=width/2;cy=height/2;
    ink.invalidate();
    arrowInk.invalidate();
    paintedPose=-1;
    if(sameFace){request();return;}
    const {width:w,height:h,cut:c}=frame;
    const vertices=[[c,0],[w,0],[w,h-c],[w-c,h],[0,h],[0,c]];
    const path='M'+vertices.map(([x,y])=>x+' '+y).join('L')+'Z';
    for (const e of entries.values()) {
      e.points=vertices.map(([x,y])=>({x,y,baseX:x}));
      for(const svg of [e.wing,e.glint])svg.setAttribute('viewBox','0 0 '+w+' '+h);
      e.path.setAttribute('d',path);
      e.lastAim=null;
    }
    request();
  }
  function pose(card, p, geometry) {
    const e=entries.get(card);
    if (!e || !frame) return;
    e.pose=p;e.camera=geometry.camera;
    // Some compositors flatten perspective even though CSS.supports returns
    // true. Check one folded face and keep its two hinges touching in 2D too.
    if(flatProjection !== false) {
      const {width,height}=frame;
      const angle=p.tilt*Math.PI/180, slope=Math.sin(angle)/geometry.camera;
      const scale=Math.cos(angle)/(1+height*Math.abs(slope));
      if(flatProjection === undefined && Math.abs(p.tilt)>2) {
        flatProjection=Math.abs(card.getBoundingClientRect().height-height*scale)>1.5;
      }
      if(flatProjection) {
        e.flatScale=scale;
        const centre=p.hinge-p.sign*height*scale/2, pivot=(1+p.sign)*height/2;
        card.style.transform='translate(-50%,-50%) translateY('+centre.toFixed(3)+'px) scaleY('+scale.toFixed(6)+')';
        for(const v of e.points) v.x=width/2+(v.baseX-width/2)/(1-(v.y-pivot)*slope);
        const shape='polygon('+e.points.map(v=>v.x.toFixed(2)+'px '+v.y.toFixed(2)+'px').join(',')+')';
        e.face.style.clipPath=shape;
        e.front.style.clipPath=p.focus===1 ? '' : shape;
        e.path.setAttribute('d','M'+e.points.map(v=>v.x.toFixed(2)+' '+v.y.toFixed(2)).join('L')+'Z');
      }
    }
    e.front.style.opacity=p.focus.toFixed(3);
    e.side.style.opacity=p.shadow.toFixed(3);
    cardPoseVersion++;
    if (pointer || keyboard) request();
  }
  function project(e) {
    const {width,height}=frame, p=e.pose;
    const angle=p.tilt*Math.PI/180, cos=Math.cos(angle), sin=Math.sin(angle);
    for(const a of e.points) {
      const along=a.y-(1+p.sign)*height/2;
      a.w=flatProjection ? 1 : 1-along*sin/e.camera;
      a.sx=cx+(a.x-width/2)/a.w;
      a.sy=cy+p.hinge+(flatProjection ? e.flatScale : cos/a.w)*along;
    }
  }
  function paint(now) {
    pending=0;
    const moving=hub.classList.contains('is-moving');
    // Keep input live while the deck moves. The glint can follow at 20 Hz;
    // the deck's transform keeps its own display-rate animation.
    if(moving && now-lastMovingPaint<48 && paintedPose!==cardPoseVersion){request();return;}
    if(moving)lastMovingPaint=now;
    const arrow=keyboard?.querySelector('.home-arrow-mark');
    if(forced.matches || document.hidden) arrowInk.clear();
    else if(arrow) arrowInk.target(null,{focus:arrow});
    else arrowInk.target(pointer);
    if(moving || arrow || forced.matches || document.hidden) ink.clear();
    else if(keyboard) ink.target(null,{focus:keyboard.querySelector('.home-type')});
    else if(touchInput) {
      const {point,half}=phoneLightBand();
      ink.target(point,{band:half,contact:pointer});
    } else ink.target(pointer);
    for (const e of entries.values()) {
      const {card}=e;
      let aim, level=0, engaged=false;
      if(e.pose && card.hasAttribute('data-slide-visible') && !forced.matches && (pointer || keyboard===card)) {
        if(paintedPose!==cardPoseVersion || !e.lastAim)project(e);
        const point=keyboard===card ? {x:cx,y:cy+frame.height*.5-2} : pointer;
        if(point) {
          aim=closestEdge(e.points,point.x,point.y);
          const ymin0=Math.min(...e.points.map(v=>v.sy)), ymax0=Math.max(...e.points.map(v=>v.sy));
          const xmin0=Math.min(...e.points.map(v=>v.sx)), xmax0=Math.max(...e.points.map(v=>v.sx));
          const inside=point.x>=xmin0 && point.x<=xmax0 && point.y>=ymin0 && point.y<=ymax0;
          // The shared reaction engine: same proximity range and curves as the inner pages.
          level=rimLevel({inside,gap:aim.gap});
          const isFront=card.dataset.active==='true';
          if(!isFront){
            const ay=aim.y/frame.height;
            const fromHinge=card.dataset.depthSide==='before'?1-ay:ay;
            const local=limit(fromHinge/.28,0,1)*limit((1-fromHinge)/.30,0,1);
            level*=1-e.pose.shadow*(1-local);
          }
          const ymin=Math.min(...e.points.map(v=>v.sy)), ymax=Math.max(...e.points.map(v=>v.sy));
          const xmin=Math.min(...e.points.map(v=>v.sx)), xmax=Math.max(...e.points.map(v=>v.sx));
          engaged=isFront && (keyboard===card || (point.x>=xmin && point.x<=xmax && point.y>=ymin && point.y<=ymax));
        }
      }
      card.toggleAttribute('data-home-engaged',engaged);
      if(level<.016)level=0;
      if(Math.abs(level-e.level)>.006 || (level===0 && e.level)) {
        e.glint.style.opacity=level.toFixed(3);
        e.level=level;
      }
      if(!level || !aim)continue;
      if(e.lastAim && Math.hypot(aim.x-e.lastAim.x,aim.y-e.lastAim.y)<.8 && aim.tx===e.lastAim.tx && aim.ty===e.lastAim.ty)continue;
      e.lastAim=aim;
      const {x,y,tx,ty}=aim;
      const spread=GLOW.radius*.62;
      const offset=spread*(.38+.10*Math.sin(x*.025+y*.013));
      e.main.setAttribute('gradientTransform',matrix(tx,ty,spread,spread*.62,x,y));
      e.echo.setAttribute('gradientTransform',matrix(tx,ty,spread*.36,spread*.25,x+tx*offset,y+ty*offset));
    }
    paintedPose=cardPoseVersion;
  }
  function request(){if(!pending)pending=requestAnimationFrame(paint);}
  function aimAt(event) {
    if(event.isPrimary===false)return;
    touchInput=event.pointerType==='touch' || (event.pointerType==='pen' && coarse.matches);
    if(event.pointerType==='touch'){
      if(finger && Math.hypot(event.clientX-finger.x,event.clientY-finger.y)>8){finger=pointer=null;request();}
      return;
    }
    keyboard=null;
    pointer=event.target.closest?.('.mm-dock,.mm-header') ? null : {x:event.clientX,y:event.clientY};
    request();
  }
  function clear(){finger=pointer=keyboard=null;clearTimeout(touchTimer);request();}
  // With reduced motion the light stays put instead of following the pointer.
  const still=matchMedia(MEDIA.reducedMotion);
  document.addEventListener('pointermove',event=>{ if(!still.matches) aimAt(event); },{passive:true});
  document.addEventListener('pointerdown',e=>{
    if(e.isPrimary===false)return;
    touchInput=e.pointerType==='touch' || (e.pointerType==='pen' && coarse.matches);
    clearTimeout(touchTimer);
    if(e.pointerType==='touch'){keyboard=null;finger=pointer={x:e.clientX,y:e.clientY};request();}
    else aimAt(e);
  },{passive:true});
  document.addEventListener('pointerup',e=>{if(e.pointerType==='touch'){finger=null;touchTimer=setTimeout(clear,320);}},{passive:true});
  document.addEventListener('pointerout',e=>{if(!e.relatedTarget)clear();});
  document.addEventListener('pointercancel',clear);
  document.addEventListener('keydown',e=>{if(e.key==='Tab' || e.key.startsWith('Arrow')){pointer=null;request();}},true);
  document.addEventListener('focusin',e=>{keyboard=e.target.matches(':is(.home-card,.home-arrow):focus-visible')?e.target:null;request();});
  document.addEventListener('focusout',()=>{keyboard=null;request();});
  document.addEventListener('memento:deck-motion',request);
  window.addEventListener('blur',clear);
  window.addEventListener('pagehide',clear);
  forced.addEventListener('change',clear);
  coarse.addEventListener('change',()=>{touchInput=coarse.matches;clear();});
  return {resize,pose};
}
