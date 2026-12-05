import {depthField} from './depth-geometry.mjs?r=61';

export function stamp(ctx,atlas,g,slot,tone,ink,dpr) {
  ctx.setTransform(g.gw*dpr,g.skew*dpr,0,g.gh*dpr,g.x*dpr,g.y*dpr);
  ctx.globalAlpha=ink;
  ctx.drawImage(atlas,slot*18,(g.row+tone)*18,18,18,-.5,-.5,1,1);
}

export function homeWall(canvas,atlas) {
  const ctx=canvas.getContext('2d',{alpha:true});
  if(!ctx)return null;
  const turning=new Map(), dirty=new Set();
  let lifted=new Set();
  let layout,ratio=1,timer=0,idle=false,moving=false,columns=0,tile=0,tiles=[];
  function resize({w,h,dpr,gutter}) {
    ratio=dpr;canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
    layout=depthField(w,h,gutter);turning.clear();dirty.clear();lifted.clear();
    // Integer device-pixel tile boundaries keep the fine rear layer intact when
    // a nearer glyph changes. Only the affected tiles are ever repainted.
    tile=Math.round(48*dpr);columns=Math.ceil(canvas.width/tile);
    tiles=new Array(columns*Math.ceil(canvas.height/tile));
    const time=performance.now()/1000;
    for(const c of layout.cells) {
      const dx=c.gw*.5+1,dy=(c.gh+Math.abs(c.skew))*.5+1;
      const x0=Math.max(0,Math.floor((c.x-dx)*dpr/tile)),x1=Math.min(columns-1,Math.floor((c.x+dx)*dpr/tile));
      const y0=Math.max(0,Math.floor((c.y-dy)*dpr/tile)),y1=Math.min(Math.ceil(canvas.height/tile)-1,Math.floor((c.y+dy)*dpr/tile));
      c.tiles=[];
      for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
        const i=y*columns+x;(tiles[i]??=[]).push(c);c.tiles.push(i);
      }
      c.next=time+c.grit*6;c.opacity=c.ink;
      stamp(ctx,atlas,c,c.slot,0,c.ink,ratio);
    }
    return layout;
  }
  function repaint(i){
    const x=(i%columns)*tile,y=Math.floor(i/columns)*tile;
    ctx.save();ctx.setTransform(1,0,0,1,0,0);
    ctx.beginPath();ctx.rect(x,y,tile,tile);ctx.clip();ctx.clearRect(x,y,tile,tile);
    for(const c of tiles[i])if(!lifted.has(c))stamp(ctx,atlas,c,c.slot,0,c.opacity,ratio);
    ctx.restore();
  }
  function flush() {
    for(const i of dirty)repaint(i);
    dirty.clear();
  }
  // Transfer ownership of raised letters to the moving canvas. Repaint the
  // source only when a glyph actually leaves or returns to the wall.
  function lift(next) {
    for(const c of lifted)if(!next.has(c))for(const i of c.tiles)dirty.add(i);
    for(const c of next)if(!lifted.has(c))for(const i of c.tiles)dirty.add(i);
    lifted=next;flush();
  }
  function drift() {
    timer=0;
    if(!idle || moving || !layout?.cells.length)return;
    const time=performance.now()/1000;
    const picks=Math.min(7,Math.ceil(layout.cells.length/245));
    for(let i=0;i<picks;i++) {
      const c=layout.cells[Math.floor(Math.random()*layout.cells.length)];
      if(c.next>time || c.ink<.035 || lifted.has(c))continue;
      c.next=time+5+Math.random()*7;
      turning.set(c,{at:time,from:c.slot,to:(c.slot+1+Math.floor(Math.random()*4))%5});
    }
    for(const [c,turn] of turning) {
      const t=Math.min(1,(time-turn.at)/.88);
      const flip=Math.floor(t*5);
      c.slot=t===1?turn.to:(turn.from+flip)%5;
      c.opacity=c.ink*(1+.66*Math.sin(Math.PI*t));
      for(const i of c.tiles)dirty.add(i);
      if(t===1)turning.delete(c);
    }
    flush();timer=setTimeout(drift,175);
  }
  function setIdle(active,sliding) {
    idle=active;moving=sliding;clearTimeout(timer);timer=0;
    if(idle && !moving)timer=setTimeout(drift,190);
  }
  return {resize,setIdle,lift};
}
