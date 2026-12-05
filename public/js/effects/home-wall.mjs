import {glyphGrid, hash, noise} from './glyph-layout.mjs';
import {TILE_PITCH as pitch} from './glyph-tile.mjs';

const smooth = value => {
  const t = Math.max(0, Math.min(1, value));
  return t*t*(3-2*t);
};

// Rasterize the R54 field once. Between waves only cells changing shape are painted.
export function homeWall(canvas, atlas) {
  const ctx=canvas.getContext('2d',{alpha:true});
  if (!ctx) return null;
  const turning=new Map();
  let cells=[], rows=[], clock=0, idle=false, sliding=false;

  function stamp(cell, opacity, clear=false) {
    const left=cell.x-pitch/2, top=cell.y-pitch/2;
    if (clear) ctx.clearRect(left,top,pitch,pitch);
    ctx.globalAlpha=opacity;
    ctx.drawImage(atlas,cell.slot*18,cell.row*18,18,18,left,top,pitch,pitch);
  }
  function resize({w,h,dpr,cardWidth,cardHeight}) {
    canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
    const cols=Math.floor(w/pitch), lines=Math.floor(h/pitch);
    const {base,density}=glyphGrid(cols,lines);
    const margin=w*(w<768 ? .10 : w>=1600 && w/h>=2.1 ? .30 : w<1280 ? .15 : .20);
    cells=[];rows=Array.from({length:lines},()=>[]);turning.clear();
    const now=performance.now()/1000;
    for (let id=0;id<base.length;id++) {
      if (base[id]<0) continue;
      const col=id%cols, line=Math.floor(id/cols), x=(col+.5)*pitch, y=(line+.5)*pitch;
      const gutter=1-smooth((Math.min(x,w-x)-margin*.4)/(Math.max(margin+20,margin*1.3)-margin*.4));
      const grain=hash(col,line+77), weight=(.13+.87*gutter)*(.64+.36*grain);
      const ink=(.035+.13*density[id])*weight;
      const across=smooth((Math.abs(x-w/2)-cardWidth/2+14)/32);
      const above=smooth((Math.abs(y-h/2)-cardHeight/2-5)/Math.max(32,(h-cardHeight)*.28));
      const gain=.14+.86*Math.max(across,.27*above);
      const distanceToBand=Math.min(y,h-y);
      const blurMix=1-smooth(distanceToBand/Math.min(110,h*.12));
      const cell={x,y,col,line,slot:base[id],row:grain<blurMix?2:0,ink,weight,
        alpha:(.61+.39*grain)*gain, next:now+8*grain};
      cells.push(cell);rows[line].push(cell);stamp(cell,ink);
    }
    ctx.globalAlpha=1;
    return {cells,rows};
  }
  function drift() {
    clock=0;
    if (!idle || !cells.length) return;
    const now=performance.now()/1000;
    // A few staggered glyphs resolve into other original logotype letters.
    const count=sliding ? 3 : Math.min(24,Math.ceil(cells.length/120));
    for (let i=0;i<count;i++) {
      const cell=cells[Math.floor(Math.random()*cells.length)];
      if (cell.next>now || cell.weight<.2) continue;
      const tide=smooth((noise(cell.col/24+now*.038,cell.line/18-now*.027,13)-.24)/.54);
      const ink=(.025+.17*tide)*cell.weight;
      turning.set(cell,{start:now,from:cell.slot,to:(cell.slot+1+Math.floor(Math.random()*4))%5,ink});
      cell.next=now+3+Math.random()*5;
    }
    for (const [cell,change] of turning) {
      const t=Math.min(1,(now-change.start)/.70);
      cell.slot=t<.5?change.from:change.to;
      stamp(cell,(cell.ink+(change.ink-cell.ink)*t)*(.25+.75*Math.abs(2*t-1)),true);
      if (t===1) {cell.ink=change.ink;turning.delete(cell);}
    }
    ctx.globalAlpha=1;
    clock=setTimeout(drift,sliding ? 245 : 140);
  }
  function setIdle(active,deckMoving) {
    idle=active;sliding=deckMoving;clearTimeout(clock);clock=0;
    if (active) clock=setTimeout(drift,160);
  }
  return {resize,setIdle};
}
