import {depthField} from './depth-geometry.mjs';

// The base ink and the travelling light stamp the exact same projected glyph.
export function stamp(ctx,atlas,g,slot,tone,ink,dpr,erase=false) {
  ctx.setTransform(g.gw*dpr,g.skew*dpr,0,g.gh*dpr,g.x*dpr,g.y*dpr);
  if(erase) ctx.clearRect(-.51,-.51,1.02,1.02);
  ctx.globalAlpha=ink;
  ctx.drawImage(atlas,slot*18,(g.row+tone)*18,18,18,-.5,-.5,1,1);
}
export function homeWall(canvas,atlas) {
  const ctx=canvas.getContext('2d',{alpha:true});
  if(!ctx)return null;
  const turning=new Map();
  let layout,ratio=1,timer=0,idle=false,moving=false;
  function resize({w,h,dpr,gutter}) {
    ratio=dpr;canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
    layout=depthField(w,h,gutter);turning.clear();
    const time=performance.now()/1000;
    for(const c of layout.cells) {
      c.next=time+c.grit*6;
      stamp(ctx,atlas,c,c.slot,0,c.ink,ratio);
    }
    return layout;
  }
  function drift() {
    timer=0;
    if(!idle || !layout?.cells.length)return;
    const time=performance.now()/1000;
    const picks=moving?2:Math.min(14,Math.ceil(layout.cells.length/105));
    for(let i=0;i<picks;i++) {
      const c=layout.cells[Math.floor(Math.random()*layout.cells.length)];
      if(c.next>time || c.ink<.014)continue;
      c.next=time+4+Math.random()*6;
      turning.set(c,{at:time,from:c.slot,to:(c.slot+1+Math.floor(Math.random()*4))%5});
    }
    for(const [c,turn] of turning) {
      const t=Math.min(1,(time-turn.at)/.86);
      c.slot=t<.5?turn.from:turn.to;
      stamp(ctx,atlas,c,c.slot,0,c.ink*(.26+.74*Math.abs(2*t-1)),ratio,true);
      if(t===1)turning.delete(c);
    }
    timer=setTimeout(drift,moving?260:155);
  }
  function setIdle(active,sliding) {
    idle=active;moving=sliding;clearTimeout(timer);timer=0;
    if(idle)timer=setTimeout(drift,155);
  }
  return {resize,setIdle};
}
