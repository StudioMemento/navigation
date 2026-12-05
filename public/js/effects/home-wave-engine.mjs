import {rippleFloor,smooth} from './depth-geometry.mjs?r=61';
import {homeWall} from './home-wall.mjs?r=61';

const clock=()=>performance.now()/1000;
const bucket=64, tail=2.15, steps=256;
const bend=new Float32Array(steps), glint=new Float32Array(steps);
function band(time,start,peak,end) {
  return smooth((time-start)/(peak-start))*(1-smooth((time-peak)/(end-peak)));
}
for(let i=0;i<steps;i++) {
  const t=tail*i/(steps-1);
  const crest=band(t,0,.13,.43),trough=band(t,.30,.49,.73),echo=band(t,.64,.78,1.10);
  bend[i]=crest-.43*trough+.23*echo;
  glint[i]=.87*crest+.26*echo+.15*smooth(t/.12)*(1-smooth(t/tail));
}

export function waveEngine(canvas,atlas,wallCanvas) {
  const ctx=canvas.getContext('2d',{alpha:true}),wall=homeWall(wallCanvas,atlas);
  if(!ctx || !wall)return null;
  let width=0,height=0,gutter=0,dpr=1,displayRatio=0,layout,cells=[],bins=[],columns=0;
  let pulses=[],pointer=null,trail=[],frame=0,timer=0,hidden=false,moving=false,lastDraw=0;
  let inkOnGlass=false;
  const touched=[];

  function size(dim) {
    if(!dim.w || !dim.h || (width===dim.w && height===dim.h && gutter===dim.gutter && displayRatio===dim.dpr))return;
    width=dim.w;height=dim.h;gutter=dim.gutter;displayRatio=dim.dpr;
    dpr=Math.min(1.35,displayRatio);
    canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
    layout=wall.resize(dim);
    cells=[...rippleFloor(width,height,gutter),...layout.cells];
    columns=Math.ceil(width/bucket);bins=new Array(columns*Math.ceil(height/bucket));
    for(const c of layout.cells) {
      const index=Math.floor(c.y/bucket)*columns+Math.floor(c.x/bucket);
      (bins[index]??=[]).push(c);
    }
    pulses=[];pointer=null;trail=[];inkOnGlass=false;
    wall.setIdle(!hidden,moving);
  }

  // Distances share the touch's viewport origin on both sides. Directional
  // folds and three speeds break the circle while preserving its travel time.
  function wave({x,y,input=false,global=input,p=0,q=0,elapsed=0}) {
    if(hidden || !layout)return;
    const source=global?cells:layout.bands[Number(x>layout.half)];
    const speed=Math.max(300,Math.min(870,Math.hypot(width,height)/2.75));
    const localX=Math.max(30,Math.min(145,gutter*.6)),localY=Math.max(75,Math.min(165,height*.17));
    const visits=[];
    for(const c of source) {
      const dx=c.x-x,dy=c.y-y;
      if(!global && (Math.abs(dx)>localX || Math.abs(dy)>localY))continue;
      const radius=Math.max(1,Math.hypot(dx,dy));
      const angle=Math.atan2(dy,dx);
      const distortion=(.089*Math.sin(3*angle+p)+.047*Math.sin(5*angle-q))*smooth(radius/130);
      const sideSlope=.16*Math.cos(3*angle+p);
      let delay,gain;
      if(global) {
        delay=radius*(1+distortion)*(1.08-c.layer*.055)/speed+.034*(2-c.layer)*smooth(radius/60);
        gain=(input?1:.40)*(.81+.19*c.grit);
      }else {
        const distance=Math.hypot(dx/localX,dy/localY)*(1+distortion);
        if(distance>=1)continue;
        delay=distance*1.65+.06*(2-c.layer);
        gain=.20*(1-smooth((distance-.18)/.82))*(.8+.2*c.grit);
      }
      if(gain*c.gain<.005)continue;
      visits.push({c,delay,gain,nx:(dx-sideSlope*dy)/radius,ny:(dy+sideSlope*dx)/radius});
    }
    if(!visits.length)return;
    visits.sort((a,b)=>a.delay-b.delay);
    const duration=visits[visits.length-1].delay+tail;
    if(elapsed>=duration)return;
    if(!input && pulses.filter(pulse=>!pulse.input).length>=2)return;
    if(pulses.length>=3) {
      if(!input)return;
      const quiet=pulses.findIndex(pulse=>!pulse.input);
      pulses.splice(quiet<0?0:quiet,1);
    }
    pulses.push({at:clock()-Math.max(0,elapsed),input,global,visits,duration,start:0,end:0});
    wake();
  }

  function hover(point) {
    if(hidden || (!pointer && !point))return;
    const time=clock();
    if(point) {
      const distance=pointer?Math.hypot(pointer.x-point.x,pointer.y-point.y):0;
      if(pointer && distance<.8 && pointer.exit===undefined)return;
      const radius=Math.max(38,Math.min(70,width*.05));
      if(pointer && distance>=12 && distance<radius*2.2 && time-pointer.at<.15) {
        if(trail.length===3)trail.shift();
        trail.push({...pointer,exit:time,trail:true});
      }
      pointer={...point,at:time,radius};
    }else if(pointer && pointer.exit===undefined)pointer.exit=time;
    wake();
  }

  function illuminate(c,alpha,warm) {
    if(c.frame!==frame) {
      c.frame=frame;c.amber=0;c.grey=0;c.displacement=0;touched.push(c);
    }
    if(warm)c.amber=Math.max(c.amber,alpha);
    else c.grey=Math.max(c.grey,alpha);
  }
  function lightHover(p,time) {
    const rx=p.radius,ry=rx*.80;
    const fade=p.exit===undefined?1:(1-smooth((time-p.exit)/(p.trail ? .29 : .33)))*(p.trail ? .36 : 1);
    const x0=Math.max(0,Math.floor((p.x-rx)/bucket)),x1=Math.min(columns-1,Math.floor((p.x+rx)/bucket));
    const y0=Math.max(0,Math.floor((p.y-ry)/bucket)),y1=Math.min(Math.ceil(height/bucket)-1,Math.floor((p.y+ry)/bucket));
    for(let row=y0;row<=y1;row++)for(let col=x0;col<=x1;col++) {
      for(const c of bins[row*columns+col] || []) {
        const footprint=Math.max(0,1-((c.x-p.x)/rx)**2-((c.y-p.y)/ry)**2);
        const alpha=footprint*footprint*c.gain*fade;
        if(alpha>.004)illuminate(c,alpha,true);
      }
    }
  }

  function lightWave(pulse,time) {
    const {visits}=pulse, age=time-pulse.at;
    while(pulse.end<visits.length && visits[pulse.end].delay<age)pulse.end++;
    while(pulse.start<pulse.end && age-visits[pulse.start].delay>=tail)pulse.start++;
    for(let i=pulse.start;i<pulse.end;i++) {
      const visit=visits[i], c=visit.c, local=age-visit.delay;
      const step=Math.min(steps-1,Math.floor(local*(steps-1)/tail));
      const alpha=glint[step]*visit.gain*c.gain;
      if(alpha<.004)continue;
      illuminate(c,alpha,pulse.input);
      const deformation=bend[step]*visit.gain;
      if(Math.abs(deformation)>.035 && Math.abs(deformation)>Math.abs(c.displacement)) {
        const depth=.52+.43*c.layer, travel=depth*Math.max(10,Math.min(23,width*.017));
        c.displacement=deformation;
        c.dx=visit.nx*travel*deformation;
        c.dy=(visit.ny-.55)*travel*deformation;
        c.scale=1+depth*.39*deformation;
        c.tilt=visit.nx*.15*deformation;
        c.showSlot=pulse.global && local<.48
          ? (c.slot+1+Math.floor(local/.10+c.grit*3))%5 : c.slot;
      }
    }
  }

  function paint(c,raised) {
    const scale=raised?c.scale:1, x=c.x+(raised?c.dx:0), y=c.y+(raised?c.dy:0);
    const skew=c.skew+(raised?c.tilt*c.gw:0);
    ctx.setTransform(scale*c.gw*dpr,scale*skew*dpr,0,scale*c.gh*dpr,x*dpr,y*dpr);
    const slot=raised?c.showSlot:c.slot;
    const base=raised?(c.opacity||0):0;
    const amber=c.amber>=c.grey*.68 && c.amber>0;
    ctx.globalAlpha=Math.min(1,base+(1-base)*Math.max(c.grey,c.amber));
    ctx.drawImage(atlas,slot*18,(c.row+Number(amber))*18,18,18,-.5,-.5,1,1);
  }
  function clearGlass() {
    if(!inkOnGlass)return;
    ctx.setTransform(1,0,0,1,0,0);
    ctx.clearRect(0,0,canvas.width,canvas.height);inkOnGlass=false;
  }
  function tick() {
    timer=0;if(hidden || !layout)return;
    const time=clock();lastDraw=time;frame++;touched.length=0;clearGlass();
    pulses=pulses.filter(pulse=>time-pulse.at<=pulse.duration);
    for(const pulse of pulses)lightWave(pulse,time);
    trail=trail.filter(p=>time-p.exit<.29);
    for(const p of trail)lightHover(p,time);
    if(pointer?.exit!==undefined && time-pointer.exit>.33)pointer=null;
    if(pointer)lightHover(pointer,time);
    const lifted=new Set();
    // Paint the soft rear plane first, even where two wave fronts meet.
    for(let depth=0;depth<3;depth++)for(const c of touched) {
      if(c.layer!==depth)continue;
      const raised=!!c.displacement;
      if(raised && c.ink)lifted.add(c);
      paint(c,raised);
    }
    wall.lift(lifted);
    inkOnGlass=touched.length>0;
    if(pulses.length || trail.length || pointer?.exit!==undefined)wake();
  }
  function wake() {
    if(!timer && !hidden)timer=setTimeout(tick,Math.max(0,1000/(moving?23:32)-(clock()-lastDraw)*1000));
  }
  function reset() {
    clearTimeout(timer);timer=0;pulses=[];pointer=null;trail=[];clearGlass();wall.lift(new Set());
  }
  function visibility(value) {hidden=value;reset();wall.setIdle(!hidden,moving);}
  function deck(value) {moving=value;wall.setIdle(!hidden,moving);}
  return {size,wave,hover,reset,deck,visibility};
}
