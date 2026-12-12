// Only the photographic layers and the fallback for flat compositors are
// Home-specific. The outline, text and input all belong to mountSurfaces.
export function homeLighting(cards) {
  const entries = new Map(cards.map(card=>[card,{
    face:card.querySelector('.mm-slide-face'),front:card.querySelector('.home-front'),
    mono:card.querySelector('.home-mono'),shade:card.querySelector('.home-side-art')
  }]));
  // Sample the browser-selected crop, including after a change of orientation.
  for (const card of cards) {
    const art=card.querySelector('[data-slider-art]');
    function syncPhoto(){
      if(art.currentSrc)card.style.setProperty('--home-photo-image','url('+JSON.stringify(art.currentSrc)+')');
    }
    art.addEventListener('load',syncPhoto);
    if(art.complete)syncPhoto();
  }
  let frame,flatProjection;
  function resize(next) {
    if(frame && frame.width===next.width && frame.height===next.height && frame.cut===next.cut)return;
    frame=next;
    const {width:w,height:h,cut:c}=frame;
    const vertices=[[c,0],[w,0],[w,h-c],[w-c,h],[0,h],[0,c]];
    for (const e of entries.values()) e.points=vertices.map(([x,y])=>({x,y,baseX:x}));
  }
  function pose(card, p, geometry) {
    const e=entries.get(card);
    if (!e || !frame) return;
    if (e.alpha!==p.shadow) {
      e.alpha=p.shadow;
      e.mono.style.opacity=e.shade.style.opacity=p.shadow.toFixed(3);
    }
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
        const centre=p.hinge-p.sign*height*scale/2, pivot=(1+p.sign)*height/2;
        card.style.transform='translate(-50%,-50%) translateY('+centre.toFixed(3)+'px) scaleY('+scale.toFixed(6)+')';
        for(const v of e.points) v.x=width/2+(v.baseX-width/2)/(1-(v.y-pivot)*slope);
        const shape='polygon('+e.points.map(v=>v.x.toFixed(2)+'px '+v.y.toFixed(2)+'px').join(',')+')';
        e.face.style.clipPath=shape;
        e.front.style.clipPath=p.focus===1 ? '' : shape;
      }
    }
  }
  return {resize,pose};
}
