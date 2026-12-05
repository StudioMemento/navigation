import {TILE_PITCH as pitch} from './glyph-tile.mjs';
import {homeWall} from './home-wall.mjs';

const clamp=t=>Math.max(0,Math.min(1,t));
const ease=t=>{t=clamp(t);return t*t*(3-2*t);};
const tail=new Float32Array(512);
for (let i=0;i<tail.length;i++) {
  const t=i/(tail.length-1);
  tail[i]=t<.14 ? ease(t/.14) : (1-ease((t-.14)/.86))**1.25;
}
const now=()=>performance.now()*.001;

// On arrival each occupied cell lights once, then decays on its own envelope.
export function waveEngine(canvas, atlas, wallCanvas) {
  const ctx=canvas.getContext('2d',{alpha:true});
  const wall=homeWall(wallCanvas,atlas);
  if (!ctx || !wall) return null;
  let width=0,height=0,grid=[],rows=[],pulses=[],pointer=null,trail=[];
  let timer=0,fullClear=false,lastRegions=[],moving=false,hidden=false,lastDraw=0;
  let lastCardWidth=0,lastCardHeight=0,lastDpr=0;
  function size(dim) {
    const {w,h,dpr,cardWidth,cardHeight}=dim;
    if (!w || !h || (w===width && h===height && cardWidth===lastCardWidth && cardHeight===lastCardHeight && dpr===lastDpr)) return;
    width=w;height=h;lastCardWidth=cardWidth;lastCardHeight=cardHeight;lastDpr=dpr;
    canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);
    ({cells:grid,rows}=wall.resize(dim));
    pulses=[];trail=[];lastRegions=[];fullClear=false;wall.setIdle(!hidden,moving);wake();
  }
  function wave({x,y,input=false,ambient=false,p=0,q=0,direction=1}) {
    if (!grid.length || hidden) return;
    const far=Math.hypot(Math.max(x,width-x),Math.max(y,height-y));
    const travel=ambient?5.9:Math.max(2.2,Math.min(4,far/430));
    const wakeTime=ambient?3.5:2.9;
    const small=Math.min(width,height),scale=Math.max(110,small*.48);
    const delays=new Float32Array(grid.length);
    let first=Infinity,last=-Infinity;
    for (let i=0;i<grid.length;i++) {
      const g=grid[i],dx=g.x-x,dy=g.y-y;
      let d;
      if (ambient) {
        const lateral=dy/scale;
        d=direction*dx+dy*.18*Math.cos(q)+scale*(.48*Math.sin(lateral*2.7+p)+.15*Math.sin(5.1*lateral-q));
      } else {
        const distance=Math.hypot(dx,dy),angle=Math.atan2(dy,dx);
        const fold=.13*Math.sin(3*angle+p)+.085*Math.sin(5*angle-q)+.05*Math.cos(2*angle+q);
        d=distance*(1+ease(distance/(small*.34))*fold)+.035*distance*Math.sin(dx/scale+dy/scale-q);
      }
      delays[i]=d;first=Math.min(first,d);last=Math.max(last,d);
    }
    const start=ambient?first:0,span=Math.max(1,last-start);
    for (let i=0;i<delays.length;i++) {
      const t=clamp((delays[i]-start)/span);delays[i]=travel*(ambient?t:t**1.13);
    }
    if (pulses.length>=4) {
      const oldAmbient=pulses.findIndex(pulse=>!pulse.input);
      if (!input && oldAmbient<0) return;
      pulses.splice(Math.max(0,oldAmbient),1);
    }
    pulses.push({at:now(),delays,wakeTime,travel,input,amplitude:input ? .95 : ambient ? .43 : .35});wake();
  }
  function hover(point) {
    if (hidden || (!pointer && !point)) return;
    const time=now();
    if (point) {
      const distance=pointer?Math.hypot(pointer.x-point.x,pointer.y-point.y):0;
      if (pointer && distance<.8 && pointer.exit===undefined) return;
      const radius=Math.max(72,Math.min(110,width*.072));
      if (pointer && distance>=12 && distance<radius*2.2 && time-pointer.at<.15) {
        if (trail.length===3) trail.shift();
        trail.push({...pointer,exit:time,trail:true});
      }
      pointer={...point,at:time,radius};
    } else if (pointer && pointer.exit===undefined) pointer.exit=time;
    wake();
  }
  function halo(c,h) {
    const dx=(c.x-h.x)/h.radius,dy=(c.y-h.y)/(h.radius*.77);
    if (Math.abs(dx)>1.18 || Math.abs(dy)>1.13) return 0;
    const a=clamp(1-((dx+.17)**2+.90*(dy-.08)**2));
    const b=clamp(1-(1.4*(dx-.28)**2+1.6*(dy+.16)**2));
    return (.70*a*a+.28*b*b)*h.opacity;
  }
  function tick() {
    timer=0;if (hidden) return;
    const time=now();lastDraw=time;
    pulses=pulses.filter(p=>time-p.at<=p.travel+p.wakeTime);
    trail=trail.filter(p=>time-p.exit<.29);
    if (pointer?.exit!==undefined && time-pointer.exit>.33) pointer=null;
    const spots=pointer?[...trail,pointer]:trail;
    for (const p of spots) p.opacity=p.exit===undefined?1:(1-ease((time-p.exit)/(p.trail ? .29 : .33)))*(p.trail ? .36 : 1);
    if (fullClear || pulses.length) ctx.clearRect(0,0,width,height);
    else for (const rect of lastRegions) ctx.clearRect(...rect);
    lastRegions=[];fullClear=pulses.length>0;
    const region=p=>[p.x-p.radius*1.2-6,p.y-p.radius*.89-6,p.radius*2.4+12,p.radius*1.78+12];
    function draw(c,i) {
      let grey=0,warm=0;
      for (const p of pulses) {
        const age=(time-p.at-p.delays[i])/p.wakeTime;
        if (age<=0 || age>=1) continue;
        const level=tail[Math.floor(age*511)]*p.amplitude;
        if (p.input) warm=Math.max(warm,level); else grey=Math.max(grey,level);
      }
      for (const h of spots) warm=Math.max(warm,halo(c,h));
      const ink=Math.max(warm,grey)*c.alpha;
      if (ink<.009) return;
      const left=c.x-pitch/2,top=c.y-pitch/2,sx=c.slot*18;
      if (warm===0 || warm>=grey*.62) {
        ctx.globalAlpha=ink;
        ctx.drawImage(atlas,sx,(c.row+(warm>0?1:0))*18,18,18,left,top,pitch,pitch);
      } else {
        // At intersecting fronts the neutral tail dissolves into amber continuously.
        const amber=ink*ease(warm/(grey*.62));
        ctx.globalAlpha=(ink-amber)/(1-amber);
        ctx.drawImage(atlas,sx,c.row*18,18,18,left,top,pitch,pitch);
        ctx.globalAlpha=amber;
        ctx.drawImage(atlas,sx,(c.row+1)*18,18,18,left,top,pitch,pitch);
      }
    }
    if (pulses.length) {
      for (let i=0;i<grid.length;i++) draw(grid[i],i);
    } else if (spots.length) {
      lastRegions=spots.map(region);
      const left=Math.min(...lastRegions.map(r=>r[0])),right=Math.max(...lastRegions.map(r=>r[0]+r[2]));
      const top=Math.max(0,Math.floor(Math.min(...lastRegions.map(r=>r[1]))/pitch));
      const end=Math.min(rows.length,Math.ceil(Math.max(...lastRegions.map(r=>r[1]+r[3]))/pitch));
      for (let j=top;j<end;j++) for (const c of rows[j]) if(c.x>=left && c.x<=right) draw(c,0);
    }
    ctx.globalAlpha=1;
    if (pulses.length || trail.length || pointer?.exit!==undefined) wake();
  }
  function wake() {
    if (!timer && !hidden) timer=setTimeout(tick,Math.max(0,1000/(moving?18:28)-(now()-lastDraw)*1000));
  }
  function reset() {
    clearTimeout(timer);timer=0;pulses=[];pointer=null;trail=[];fullClear=false;lastRegions=[];
    ctx.clearRect(0,0,width,height);
  }
  function visibility(value) {hidden=value;reset();wall.setIdle(!hidden,moving);}
  function deck(value) {moving=value;wall.setIdle(!hidden,moving);}
  return {size,wave,hover,reset,deck,visibility};
}
