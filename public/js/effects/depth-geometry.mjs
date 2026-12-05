import {hash, noise} from './glyph-layout.mjs';

export const clamp01 = value => Math.max(0, Math.min(1, value));
export const smooth = value => {
  const t = clamp01(value);
  return t * t * (3 - 2 * t);
};

// Matching CSS span for the first paint. The inner end is already transparent.
export function wallExtent(width, gutter) {
  return Math.min(width * .47, gutter + Math.max(64, Math.min(224, width * .12)));
}

// Painted back to front. All three strata on either side share a fixed horizon.
const planes = [
  {pitch:.74, weight:.60, occupancy:.34, reach:1, softness:2, offset:.67},
  {pitch:1.04, weight:.94, occupancy:.52, reach:.84, softness:0, offset:.38},
  {pitch:1.62, weight:1.33, occupancy:.42, reach:.59, softness:0, offset:.58},
];

export function depthField(w, h, gutter) {
  const half=w/2, horizon=h*.5, range=Math.max(1,half);
  const extent=wallExtent(w,gutter), cells=[], bands=[[],[]];
  const layout={cells,bands,range,half,horizon,extent};
  if(w<2 || h<2 || gutter<5) return layout;
  const pitch=w<600 ? Math.max(7.7,Math.min(10,w*.021)) : Math.max(11,Math.min(17,w*.0107),Math.sqrt(w*h/9800));
  for(const [layer,plane] of planes.entries()) {
    const px=pitch*plane.pitch, py=Math.max(8,px*1.17);
    const reach=gutter+(extent-gutter)*plane.reach;
    for(let side=0;side<2;side++) {
      const sign=side===0?1:-1, seed=17+side*307+layer*431;
      for(let col=0;;col++) {
        const column=(col+plane.offset)*px, s=1/(1+column/range);
        if(half-range*s>reach+px) break;
        const rowLimit=Math.ceil(h/(2*s*py))+2;
        // Foreshortening already packs more cells into each pixel in the distance.
        const occupancy=s*s;
        for(let row=-rowLimit;row<=rowLimit;row++) {
          const grit=hash(col+11,row+seed);
          const cloud=.71*noise(col/7.8,row/11,seed)+.29*noise(col/3.3,row/4.5,seed+7);
          if(hash(col+seed,row+97)>(.035+plane.occupancy*smooth((cloud-.08)/.81))*occupancy) continue;
          const u=column+(hash(col+seed,row)-.5)*px*.34;
          const v=(row+(layer-.8)*.21+(hash(col-11,row+seed)-.5)*.37)*py;
          const scale=1/(1+u/range), inward=half-range*scale;
          if(inward<=0 || inward>=reach) continue;
          const x=side?w-inward:inward, y=horizon+v*scale;
          const t=inward/reach;
          // Keep the entire gutter legible. Each depth plane vanishes a different
          // distance past the same content guide.
          const fog=1-smooth((inward-gutter)/Math.max(1,reach-gutter));
          const texture=(.90+.19*grit)*(1-.18*smooth(t));
          const gw=px*.90*scale*scale*texture, gh=py*.86*scale*texture;
          const skew=gw*Math.max(-.57,Math.min(.57,-sign*v/range*(.45+.08*layer)));
          const vertical=(gh+Math.abs(skew))*.5;
          if(inward+gw*.5>reach || x-gw*.5<.6 || x+gw*.5>w-.6 || y-vertical<.6 || y+vertical>h-.6) continue;
          const top=.69+.31*smooth(Math.min(y,h-y)/Math.max(34,h*.12));
          const gain=fog*top*(.74+.26*grit)*(.74+.13*layer);
          const ink=(.061+.128*cloud+.030*grit)*fog*top*plane.weight;
          if(ink<.0026) continue;
          const c={x,y,side,layer,u,v,t,gw,gh,skew,ink,gain,grit,
            slot:Math.floor(hash(col+seed+27,row-31)*5),row:plane.softness};
          cells.push(c);bands[side].push(c);
        }
      }
    }
  }
  return layout;
}

// A ripple can cross the reading column. These recessed letters have zero
// resting ink and only reflect the passing crest behind the page content.
export function rippleFloor(w,h,gutter) {
  const pitch=Math.max(15,Math.sqrt(w*h/2400)), rowPitch=pitch*1.25, cells=[];
  const railStart=gutter*.80, fadeWidth=Math.max(18,wallExtent(w,gutter)-railStart);
  for(let row=0; row*rowPitch<h; row++) {
    for(let col=0; col*pitch<w; col++) {
      const grit=hash(col+1801,row+42);
      if(grit<.36)continue;
      const x=(col+.15+.7*hash(col+27,row+8))*pitch;
      const y=(row+.12+.72*hash(col+33,row+92))*rowPitch;
      const rail=smooth((Math.min(x,w-x)-railStart)/fadeWidth);
      if(x>=w || y>=h || rail<.035)continue;
      const width=(.37+.20*hash(col+81,row+17))*pitch;
      cells.push({x,y,side:Number(x>w/2),layer:0,ink:0,gain:rail*(.28+.18*grit),
        gw:width,gh:width*1.05,skew:width*(.5-x/w)*(.5-y/h)*.65,
        grit,slot:Math.floor(hash(col+217,row+15)*5),row:2});
    }
  }
  return cells;
}

// Earlier, unversioned workers can still request this projection while their
// cached module graph revalidates after a deployment.
export function planePoint(layout,inward,y) {
  const scale=(layout.half-inward)/layout.range;
  return {u:layout.range*(1/scale-1),v:(y-layout.horizon)/scale};
}
