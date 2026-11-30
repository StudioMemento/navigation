import { clamp } from './effects/deck-pose.mjs';

export function titleSize(frame, titleEm) {
 return Math.min(frame.height * .27, (frame.width - frame.padding * 2) / titleEm);
}
export function layout(w,h,insets={}){
 const portrait=h>w*1.08;
 const ratio=portrait?(w<600?.8:1.08):2;
 const small=w<600,short=h<520;
 const arrowHeight=short?48:small?54:58,controlGap=12;
 const logoBottom=insets.logoBottom??60;
 // On a phone the wordmark, the card and the dock share one column, 80% of the screen (site.css)
 const phone=w<768,rail=phone?w*.8:Math.min(320,w-40);
 const dockTop=insets.dockTop??h-(44+(rail-200)/8);
 // Reserve the actual overlay hit areas before sizing the hero, including safe areas.
 const clearance=Math.max(logoBottom,h-dockTop)+arrowHeight+controlGap*2;
 // The card stands between the site's margins (10 / 15 / 20 / 30% a side, as --content-width in site.css)
 const pad=phone?.1:(w>=1600&&w/Math.max(1,h)>=2.1)?.3:w<1280?.15:.2;
 const width=Math.min(w*(1-2*pad),h*.6*ratio,Math.max(40,h-2*clearance)*ratio),height=width/ratio;
 const preferredOffset=Math.max(34,Math.min(62,(h-height)*.18));
 const previousY=clamp(h/2-height/2-preferredOffset,logoBottom+controlGap+arrowHeight/2,h/2-height/2-controlGap-arrowHeight/2);
 const nextY=clamp(h/2+height/2+preferredOffset,h/2+height/2+controlGap+arrowHeight/2,dockTop-controlGap-arrowHeight/2);
 return {width,height,padding:width*(small?.045:.06),cut:Math.max(10,Math.min(18,width*.017)),previousY,nextY,arrowHeight};
}
