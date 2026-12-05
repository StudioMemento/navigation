import {clamp01,smooth,planePoint} from './depth-geometry.mjs';
import {homeWall,stamp} from './home-wall.mjs';

const clock=()=>performance.now()/1000;
const envelope=new Float32Array(400);
for(let i=0;i<envelope.length;i++) {
  const t=i/(envelope.length-1);
  envelope[i]=t<.14?smooth(t/.14):(1-smooth((t-.14)/.86))**1.25;
}
const bucket=64;

export function waveEngine(canvas,atlas,wallCanvas) {
  const ctx=canvas.getContext('2d',{alpha:true}),wall=homeWall(wallCanvas,atlas);
  if(!ctx || !wall)return null;
  let width=0,height=0,gutter=0,dpr=1,layout,binCols=0,bins=[];
  let grey,warm,touched=[],pulses=[],pointer=null,trail=[],dirty=[null,null];
  let timer=0,hidden=false,moving=false,lastDraw=0;
  function size(dim) {
    if(!dim.w || !dim.h || (width===dim.w && height===dim.h && gutter===dim.gutter && dpr===dim.dpr))return;
    width=dim.w;height=dim.h;gutter=dim.gutter;dpr=dim.dpr;
    canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
    layout=wall.resize(dim);
    binCols=Math.ceil(width/bucket);bins=new Array(binCols*Math.ceil(height/bucket));
    layout.cells.forEach((g,i)=>{
      g.index=i;
      const at=Math.floor(g.y/bucket)*binCols+Math.floor(g.x/bucket);
      (bins[at]??=[]).push(g);
    });
    grey=new Float32Array(layout.cells.length);warm=new Float32Array(layout.cells.length);
    pulses=[];trail=[];touched=[];dirty=[null,null];wall.setIdle(!hidden,moving);wake();
  }
  function localWave(x,y,p,q) {
    const side=Number(x>layout.half),cells=layout.bands[side];
    if(!cells.length)return null;
    const inward=Math.min(gutter*.72,Math.max(gutter*.14,side?width-x:x));
    const aim=side?width-inward:inward;
    let source=null,nearest=Infinity;
    for(const c of cells) {
      if(c.gain<.12)continue;
      const distance=((c.x-aim)*1.25)**2+(c.y-y)**2;
      if(distance<nearest){source=c;nearest=distance;}
    }
    if(!source)return null;
    const rx=Math.max(22,Math.min(155,gutter*.45))*(.94+.08*Math.cos(q));
    const ry=Math.max(64,Math.min(150,height*.145))*(.95+.10*Math.sin(p));
    const scale=layout.range/(layout.range+source.u),visits=[];
    for(const c of cells) {
      if(Math.abs(c.x-source.x)>rx*1.12 || Math.abs(c.y-source.y)>ry*1.12)continue;
      const dx=(c.u-source.u)*scale*scale/rx,dy=(c.v-source.v)*scale/ry;
      const a=Math.atan2(dy,dx);
      const d=Math.hypot(dx,dy)*(1+.105*Math.sin(3*a+p)+.055*Math.cos(5*a-q));
      if(d>=1)continue;
      const gain=.108*(1-smooth((d-.18)/.82))*(.82+.18*c.grit);
      if(gain*c.gain<.004)continue;
      visits.push({i:c.index,delay:2.55*d**.90,gain});
    }
    return {visits,tail:2.75,duration:5.30,input:false};
  }
  function tapWave(x,y,p,q) {
    const near=Number(x>layout.half),fromEdge=near?width-x:x;
    const contact=fromEdge<=gutter ? Math.min(gutter*.78,Math.max(3,fromEdge)) : gutter*.40;
    const origins=[0,1].map(side=>planePoint(layout,side===near?contact:gutter*.52,y));
    const visits=[],travel=Math.max(2.15,Math.min(3.6,Math.hypot(width,height)/470));
    const echo=.37+.34*clamp01((layout.half-fromEdge)/layout.half);
    let far=1;
    for(const c of layout.cells) {
      const source=origins[c.side],dx=(c.u-source.u)*.83,dy=(c.v-source.v)*.91;
      const angle=Math.atan2(dy,dx),r=Math.hypot(dx,dy);
      const fold=1+smooth(r/180)*(.13*Math.sin(3*angle+p)+.062*Math.sin(5*angle-q));
      const path=r*fold;
      far=Math.max(far,path);
      visits.push({i:c.index,delay:path,gain:(c.side===near ? .72 : .46)*(.80+.20*c.grit)});
    }
    for(const v of visits) {
      const other=layout.cells[v.i].side!==near;
      v.delay=(other?echo:.025)+travel*(v.delay/far)**1.11;
    }
    return {visits,tail:2.95,duration:travel+echo+2.95,input:true};
  }
  function wave({x,y,input=false,p=0,q=0,elapsed=0}) {
    if(hidden || !layout?.cells.length)return;
    const pulse=input?tapWave(x,y,p,q):localWave(x,y,p,q);
    if(!pulse || !pulse.visits.length || elapsed>=pulse.duration)return;
    pulse.at=clock()-Math.max(0,elapsed);
    if(!input)pulses=pulses.filter(active=>active.input);
    if(pulses.length>=3) {
      const ambient=pulses.findIndex(active=>!active.input);
      if(!input && ambient<0)return;
      pulses.splice(Math.max(ambient,0),1);
    }
    pulses.push(pulse);wake();
  }
  function hover(point) {
    if(hidden || (!pointer && !point))return;
    const time=clock();
    if(point){
      const d=pointer?Math.hypot(pointer.x-point.x,pointer.y-point.y):0;
      if(pointer && d<.8 && pointer.exit===undefined)return;
      const radius=Math.max(72,Math.min(110,width*.072));
      if(pointer && d>=12 && d<radius*2.2 && time-pointer.at<.15){
        if(trail.length===3)trail.shift();
        trail.push({...pointer,exit:time,trail:true});
      }
      pointer={...point,at:time,radius};
    }else if(pointer && pointer.exit===undefined)pointer.exit=time;
    wake();
  }
  function light(c,ink,user) {
    const alpha=ink*c.gain;
    if(alpha<.0035)return;
    if(!grey[c.index] && !warm[c.index])touched.push(c.index);
    const dest=user?warm:grey;
    if(alpha>dest[c.index])dest[c.index]=alpha;
  }
  function lightHover(p,time) {
    const rx=p.radius,ry=rx*.77,fade=p.exit===undefined?1:(1-smooth((time-p.exit)/(p.trail ? .29 : .33)))*(p.trail ? .36 : 1);
    const x0=Math.max(0,Math.floor((p.x-rx*1.20)/bucket)),x1=Math.min(binCols-1,Math.floor((p.x+rx*1.20)/bucket));
    const y0=Math.max(0,Math.floor((p.y-ry*1.15)/bucket)),y1=Math.min(Math.ceil(height/bucket)-1,Math.floor((p.y+ry*1.15)/bucket));
    for(let row=y0;row<=y1;row++)for(let col=x0;col<=x1;col++) {
      const group=bins[row*binCols+col];if(!group)continue;
      for(const c of group){
        const dx=(c.x-p.x)/rx,dy=(c.y-p.y)/ry;
        const a=clamp01(1-((dx+.16)**2+.90*(dy-.08)**2));
        const b=clamp01(1-(1.4*(dx-.28)**2+1.6*(dy+.16)**2));
        light(c,(.60*a*a+.25*b*b)*fade,true);
      }
    }
  }
  function clearPrevious() {
    ctx.setTransform(dpr,0,0,dpr,0,0);
    for(const box of dirty)if(box)ctx.clearRect(box[0],box[1],box[2]-box[0],box[3]-box[1]);
    dirty=[null,null];
  }
  function tick() {
    timer=0;if(hidden || !layout)return;
    const time=clock();lastDraw=time;clearPrevious();
    pulses=pulses.filter(p=>time-p.at<=p.duration);
    for(const p of pulses) {
      const age=time-p.at;
      for(const v of p.visits){
        const phase=(age-v.delay)/p.tail;
        if(phase<=0 || phase>=1)continue;
        light(layout.cells[v.i],envelope[Math.floor(phase*399)]*v.gain,p.input);
      }
    }
    trail=trail.filter(p=>time-p.exit<.29);
    for(const p of trail)lightHover(p,time);
    if(pointer?.exit!==undefined && time-pointer.exit>.33)pointer=null;
    if(pointer)lightHover(pointer,time);
    for(const i of touched){
      const c=layout.cells[i],neutral=grey[i],amber=warm[i];
      if(!neutral || !amber || amber>=neutral*.72) {
        stamp(ctx,atlas,c,c.slot,amber?1:0,Math.max(neutral,amber),dpr);
      }else{
        const peak=Math.max(amber,neutral),mix=peak*smooth(amber/(neutral*.72));
        stamp(ctx,atlas,c,c.slot,0,(peak-mix)/(1-mix),dpr);
        stamp(ctx,atlas,c,c.slot,1,mix,dpr);
      }
      grey[i]=warm[i]=0;
      const dx=c.gw*.5+2,dy=(c.gh+Math.abs(c.skew))*.5+2;
      const b=dirty[c.side];
      if(!b)dirty[c.side]=[c.x-dx,c.y-dy,c.x+dx,c.y+dy];
      else {b[0]=Math.min(b[0],c.x-dx);b[1]=Math.min(b[1],c.y-dy);b[2]=Math.max(b[2],c.x+dx);b[3]=Math.max(b[3],c.y+dy);}
    }
    touched.length=0;ctx.globalAlpha=1;
    if(pulses.length || trail.length || pointer?.exit!==undefined)wake();
  }
  function wake() {
    if(!timer && !hidden)timer=setTimeout(tick,Math.max(0,1000/(moving?18:28)-(clock()-lastDraw)*1000));
  }
  function reset() {clearTimeout(timer);timer=0;pulses=[];pointer=null;trail=[];clearPrevious();}
  function visibility(value) {hidden=value;reset();wall.setIdle(!hidden,moving);}
  function deck(value) {moving=value;wall.setIdle(!hidden,moving);}
  return {size,wave,hover,reset,deck,visibility};
}
