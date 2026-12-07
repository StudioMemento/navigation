// Fixed world-space cross-sections through the distant haze, two lit banks and
// the absorbing foreground. Axes are metric and stay put when the camera orbits.
export const sideAxis = [0.786984, -0.616973];
export const frontAxis = [0.616973, 0.786984];
export const depths = [-7.15, -1.35, 3.78, 5.94];
export const sideLimit = 19;
export const floorY = -19;
export const topY = -0.10;
const size = 256;
let packedNoise;

export function noiseTile() {
    if (packedNoise) return packedNoise;
    let state = 0x612d6a75;
    function random() {
        state ^= state << 13;
        state ^= state >>> 17;
        state ^= state << 5;
        return (state >>> 0) / 4294967296;
    }
    const field = new Float32Array(size * size);
    for (const [period, gain] of [[4,.425],[8,.257],[16,.155],[32,.085],[64,.048],[128,.030]]) {
        const grid = Float32Array.from({ length: period * period }, random);
        const indices = new Uint16Array(size), fractions = new Float32Array(size);
        for (let i=0; i<size; i++) {
            const v=i*period/size, k=Math.floor(v), t=v-k;
            indices[i]=k;
            fractions[i]=t*t*(3-2*t);
        }
        for (let y=0; y<size; y++) {
            const a=indices[y]*period, b=((indices[y]+1)%period)*period, fy=fractions[y];
            for (let x=0; x<size; x++) {
                const u=indices[x], v=(u+1)%period, fx=fractions[x];
                const upper=grid[a+u]+fx*(grid[a+v]-grid[a+u]);
                const lower=grid[b+u]+fx*(grid[b+v]-grid[b+u]);
                field[y*size+x]+=gain*(upper+fy*(lower-upper));
            }
        }
    }
    packedNoise=Uint8Array.from(field, v=>Math.round(v*255));
    return packedNoise;
}

export function windAt(seconds) {
    // Translation and crosswind are periodic together. There is no jump at wrap.
    const phase=2*Math.PI*((seconds%88)/88);
    return [.022*Math.sin(phase), .014*(Math.cos(phase)-1),
        .017*Math.sin(phase*2+.6), .011*Math.cos(phase*2-.25)];
}

function lookup(field,x,y) {
    const u=x*size-.5, v=y*size-.5, ix=Math.floor(u), iy=Math.floor(v);
    const fx=u-ix, fy=v-iy, x0=ix&255, x1=(ix+1)&255, y0=(iy&255)<<8, y1=((iy+1)&255)<<8;
    const a=field[y0+x0]+fx*(field[y0+x1]-field[y0+x0]);
    const b=field[y1+x0]+fx*(field[y1+x1]-field[y1+x0]);
    return (a+fy*(b-a))/255-.5;
}
const sq = x => x*x;
const smooth = (lo,hi,x) => {
    const v=Math.max(0,Math.min(1,(x-lo)/(hi-lo)));
    return v*v*(3-2*v);
};

// Pre-multiplied scatter comes from a warm emitter below and to the right of
// the stand and a broader secondary bounce to the left. The near bank absorbs it.
export function sampleBank(layer, side, y, wind, field, out) {
    out[0]=0;
    if (y>topY || y<floorY || Math.abs(side)>sideLimit) return;
    const edge=(1-smooth(13,19,Math.abs(side)))*(1-smooth(-.84,-.10,y));
    if (edge<.001) return;
    const seed=layer*.239, u=side*.040+seed+.32, v=y*.083-seed+.14;
    const broad=lookup(field,u+wind[0],v+wind[1]);
    const fold=lookup(field,u*2.7+.23*broad+.19+wind[2],v*2.35+.32*broad+.73+wind[3]);
    const detail=lookup(field,u*6.4+.22*fold+.43,v*5.2+.22*broad+.19*fold+wind[1]);
    const eddy=1.38*broad+.78*fold+.30*detail;
    const lace=Math.max(0,Math.min(1,.50+1.15*fold+.85*detail));
    const key=Math.exp(-.145*sq(side-3.13));
    const bounce=Math.exp(-.099*sq(side+5.25));
    let h, alpha, light;
    if (layer===0) {
        h=y-(-2.78+.38*Math.sin(side*.54+.78)+eddy);
        alpha=.87*(1-smooth(-1.25,1.98,h));
        light=.105+.155*(1-smooth(-2.0,.90,h))+.046*lace+.045*(key+bounce);
    } else if (layer===1) {
        h=y-(-2.78+.27*Math.sin(.63*side+2.6*fold)+.24*Math.sin(.96*side+.54)+.48*Math.exp(-.20*sq(side-5.80))-.18*bounce+eddy);
        const lip=Math.exp(-1.22*sq(h+.43));
        alpha=.91*(1-smooth(-.68,1.10,h));
        light=.127+.105*(1-smooth(-1.2,.9,h))+lip*(.155+.125*bounce+.22*key+.14*lace);
    } else if (layer===2) {
        h=y-(-3.00+.16*Math.sin(.74*side-1.6)+.28*smooth(2.6,6.7,side)+.44*bounce-.30*Math.exp(-.31*sq(side-1.8))+eddy);
        const lip=Math.exp(-1.64*sq(h+.29));
        alpha=.94*(1-smooth(-.47,1.24,h));
        light=.145+.14*(1-smooth(-.98,.93,h)) +lip*(.15+.81*key+.30*bounce+.09*lace);
    } else {
        h=y-(-2.58+.18*Math.sin(.80*side+1.12)+.60*bounce-.35*key-.48*Math.exp(-.15*sq(side-.6))+.28*smooth(3,6.4,side)+eddy);
        alpha=.985*(1-smooth(-.30,.26,h));
        const rim=Math.exp(-1.50*sq(h+.24));
        light=.071+.055*lace+rim*(.10+.18*key+.043*bounce)+.035*key;
    }
    out[0]=alpha*edge;
    out[1]=Math.min(1.18,light);
}

// Colour is kept in the viewer's display space, like the baked diffuse atlases.
export const tint=[1,.432,.177];
export const tintLift=[0,.006,.008];

export const sheetGLSL=`
const vec2 across = vec2(0.786984, -0.616973), towards = vec2(0.616973, 0.786984);
const float bankDepth[4] = float[4](-7.15, -1.35, 3.78, 5.94);
`;
export const fieldGLSL=`
float sq(float x) { return x*x; }
float lookup(vec2 uv) { return texture(cloud,uv).r-.5; }
vec2 sampleBank(int layer,float side,float y) {
  float edge=(1.-smoothstep(13.,19.,abs(side)))*(1.-smoothstep(-.84,-.10,y));
  if(edge<.001) discard;
  float seed=float(layer)*.239;
  vec2 uv=vec2(side*.040+seed+.32,y*.083-seed+.14);
  float broad=lookup(uv+wind.xy);
  float fold=lookup(uv*vec2(2.7,2.35)+broad*vec2(.23,.32)+vec2(.19,.73)+wind.zw);
  float detail=lookup(uv*vec2(6.4,5.2)+vec2(.22*fold+.43,.22*broad+.19*fold+wind.y));
  float eddy=1.38*broad+.78*fold+.30*detail;
  float lace=clamp(.50+1.15*fold+.85*detail,0.,1.);
  float key=exp(-.145*sq(side-3.13)), bounce=exp(-.099*sq(side+5.25));
  float h,alpha,light;
  if (layer==0) {
    h=y-(-2.78+.38*sin(side*.54+.78)+eddy);
    alpha=.87*(1.-smoothstep(-1.25,1.98,h));
    light=.105+.155*(1.-smoothstep(-2.,.90,h))+.046*lace+.045*(key+bounce);
  } else if(layer==1) {
    h=y-(-2.78+.27*sin(.63*side+2.6*fold)+.24*sin(.96*side+.54)+.48*exp(-.20*sq(side-5.80))-.18*bounce+eddy);
    float lip=exp(-1.22*sq(h+.43));
    alpha=.91*(1.-smoothstep(-.68,1.10,h));
    light=.127+.105*(1.-smoothstep(-1.2,.9,h))+lip*(.155+.125*bounce+.22*key+.14*lace);
  } else if(layer==2) {
    h=y-(-3.00+.16*sin(.74*side-1.6)+.28*smoothstep(2.6,6.7,side)+.44*bounce-.30*exp(-.31*sq(side-1.8))+eddy);
    float lip=exp(-1.64*sq(h+.29));
    alpha=.94*(1.-smoothstep(-.47,1.24,h));
    light=.145+.14*(1.-smoothstep(-.98,.93,h))+lip*(.15+.81*key+.30*bounce+.09*lace);
  } else {
    h=y-(-2.58+.18*sin(.80*side+1.12)+.60*bounce-.35*key-.48*exp(-.15*sq(side-.6))+.28*smoothstep(3.,6.4,side)+eddy);
    alpha=.985*(1.-smoothstep(-.30,.26,h));
    float rim=exp(-1.50*sq(h+.24));
    light=.071+.055*lace+rim*(.10+.18*key+.043*bounce)+.035*key;
  }
  return vec2(alpha*edge,min(1.18,light));
}
`;
