import {hash, noise} from './glyph-layout.mjs';

export const clamp01 = n => Math.max(0, Math.min(1, n));
export const smooth = n => {const t=clamp01(n);return t*t*(3-2*t);};

// A column is a step away from the screen along a fixed, receding plane.
// Parallel rows from both walls converge at the same, immovable vanishing point.
export function depthField(w,h,gutter) {
  const half=w/2, horizon=h*.5;
  const pitchX=w<600 ? Math.max(7.7,Math.min(10,w*.021)) : Math.max(11,Math.min(17,w*.0107));
  const pitchY=Math.max(12,pitchX*1.14);
  const range=Math.max(1,half-pitchX*.62), depth=range/pitchX;
  const cells=[], bands=[[],[]];
  if(w<2 || h<2 || gutter<5) return {cells,bands,range,half,horizon};
  for(let side=0;side<2;side++) {
    const sign=side===0?1:-1,seed=side*307+17;
    for(let col=0;;col++) {
      const s=1/(1+col/depth);
      if(half-range*s>gutter+pitchX) break;
      const rowLimit=Math.ceil(h/(2*s*pitchY))+2;
      for(let row=-rowLimit;row<=rowLimit;row++) {
        const patch=noise(col/8,row/11,seed)*.72+noise(col/3.5,row/4.7,seed+7)*.28;
        if(hash(col+seed,row+97)>.055+.59*smooth((patch-.09)/.80)) continue;
        const grit=hash(col+11,row+seed);
        const u=(col+(hash(col+seed,row)-.5)*.24)*pitchX;
        const v=(row+(hash(col-11,row+seed)-.5)*.26)*pitchY;
        const scale=1/(1+u/range), inward=half-range*scale;
        const t=inward/gutter;
        if(t<=0 || t>=1) continue;
        const x=side?w-inward:inward, y=horizon+v*scale;
        const fog=(1-smooth((t-.18)/.82))**1.18;
        const optical=(.94+.15*grit)*(1-.24*smooth(t));
        // The row direction and the foreshortening stay fixed during all inputs.
        const gw=pitchX*.87*scale*scale*optical, gh=pitchY*.85*scale*optical;
        const slope=Math.max(-.53,Math.min(.53,-sign*v/range*.52));
        const skew=gw*slope, vertical=(gh+Math.abs(skew))*.5;
        if(inward+gw*.5>gutter || x-gw*.5<.6 || x+gw*.5>w-.6 || y-vertical<.6 || y+vertical>h-.6) continue;
        const topFade=.68+.32*smooth(Math.min(y,h-y)/Math.max(35,h*.12));
        const gain=fog*topFade*(.74+.26*grit);
        const ink=(.055+.112*patch+.033*grit)*gain;
        if(ink<.0026) continue;
        const cell={x,y,side,u,v,t,gw,gh,skew,ink,gain,grit,
          slot:Math.floor(hash(col+seed+27,row-31)*5),row:grit>topFade || (t>.65 && grit>.7)?2:0};
        cells.push(cell);bands[side].push(cell);
      }
    }
  }
  return {cells,bands,range,half,horizon};
}

// Inverse projection, used to place the tap on each wall in plane coordinates.
export function planePoint(layout,inward,y) {
  const scale=(layout.half-inward)/layout.range;
  return {u:layout.range*(1/scale-1),v:(y-layout.horizon)/scale};
}
