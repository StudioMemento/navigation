import { TILE_PITCH as PITCH } from './glyph-tile.mjs';

// All renderers share a fixed, viewport-aligned grid.
export { PITCH };
export const WORD = [0, 1, 0, 1, 2, 3, 4];
export const range = (low, high) => low + Math.random() * (high - low);
export const clamp = value => Math.max(0, Math.min(1, value));
const pick = value => Array.isArray(value) ? range(value[0], value[1]) : value;

// Tones of the atlas: two warm rows, for what the pointer touches, and two greys, for the wall on its own.
export const TONE = {warm:0, hot:1, grey:2, light:3};

// How a lit glyph lives: it rises, scrambles through a few letters, resolves on its own letter of the wall with a
// short flash, and fades. The wall on its own is slow; the pointer is quicker, never a flicker.
const LIFE = {
  ambient:{rise:.3, steps:[3, 5], tempo:[.16, .24], fall:1},
  trail:{rise:.06, steps:[4, 6], tempo:[.11, .15], fall:.55},
  wave:{rise:.14, steps:[1, 2], tempo:[.13, .17], fall:[.6, .9]},
  swell:{rise:.38, steps:0, tempo:.55, fall:.72},
  word:{rise:.05, steps:[8, 10], tempo:[.07, .09], fall:.35}
};
// A front torn by slow noise: sparse cells reached at their own moment. Calm: slower, sparser, one at a time.
const WAVE = {speed:600, reach:1600, share:[.34, .08], strength:[.18, .5], far:.55, tear:.22, grain:260, floor:.22, hot:.02};

// Stable station-to-station hash.
export function hash(col, row) {
  let value = Math.imul(col ^ 0x9e3779b9, 0x85ebca6b) ^ Math.imul(row + 0x632be5ab, 0xc2b2ae35);
  value ^= value >>> 15;
  value = Math.imul(value, 0x2c1b3c6d);
  value ^= value >>> 12;
  value = Math.imul(value, 0x297a2d39);
  return ((value ^ (value >>> 15)) >>> 0) / 4294967296;
}
export function noise(x, y, seed) {
  const col = Math.floor(x), row = Math.floor(y);
  const u = x - col, v = y - row;
  const a = u*u*(3-2*u), b = v*v*(3-2*v);
  const top = hash(col+seed,row)*(1-a) + hash(col+seed+1,row)*a;
  const bottom = hash(col+seed,row+1)*(1-a) + hash(col+seed+1,row+1)*a;
  return top*(1-b) + bottom*b;
}

export class CellField {
  constructor(atlas) {
    this.atlas = atlas;
    this.time = 0;
    this.cols = 0;
    this.rows = 0;
    this.renderers = [];
    this.active = new Map();
    this.scheduled = new Map();
    this.nextBucket = 0;
    this.inputWave = 0;
    this.waveUntil = 0;
    this.onIgnite = null;
  }
  get count() { return this.cols * this.rows; }
  // A front is still on its way, or its last cells are still falling.
  get waving() { return this.time < this.waveUntil; }
  resize(width, view, dpr) {
    this.width = width;
    this.view = view;
    this.dpr = dpr;
    this.cols = Math.ceil(width / PITCH);
    this.rows = Math.ceil(view / PITCH);
    this.height = this.rows * PITCH;
    this.base = new Int8Array(this.count).fill(-1);
    this.density = new Float32Array(this.count);
    for (let id = 0; id < this.count; id++) {
      const col = id % this.cols, row = Math.floor(id / this.cols);
      const field = .68 * noise(col / 33, row / 20, 13) + .32 * noise(col / 12, row / 15, 43);
      const density = clamp((field - .18) / .65);
      this.density[id] = density;
      if (hash(col + 89, row) < .022 + .73 * density ** 1.7)
        this.base[id] = Math.floor(hash(col, row + 101) * 5);
    }
    this.active.clear();
    this.scheduled.clear();
    this.inputWave = 0;
    this.waveUntil = 0;
    this.nextBucket = Math.floor(this.time * 30);
    // A device-sized sprite sheet: four tones of the five letters. Partial repaints never rasterize an SVG again.
    this.slot = Math.max(1, Math.round(PITCH * dpr));
    this.sprites = document.createElement('canvas');
    this.sprites.width = this.slot * 5;
    this.sprites.height = this.slot * 4;
    this.sprites.getContext('2d').drawImage(this.atlas, 0, 0, this.sprites.width, this.sprites.height);
    for (const renderer of this.renderers) renderer.resize(this);
  }
  x(id) { return (id % this.cols + .5) * PITCH; }
  y(id) { return (Math.floor(id / this.cols) + .5) * PITCH; }
  cellAt(x, y) {
    const col = Math.floor(x / PITCH), row = Math.floor(y / PITCH);
    return col < 0 || col >= this.cols || row < 0 || row >= this.rows ? -1 : row * this.cols + col;
  }
  stamp(ctx, id, letter, alpha, tone = TONE.warm, ground = 0) {
    const x = (id % this.cols) * PITCH, y = Math.floor(id / this.cols) * PITCH;
    ctx.clearRect(x, y, PITCH, PITCH);
    if (letter < 0 || alpha < .003) return;
    if (ground) {
      // The lit glyph covers the letter of the wall beneath it.
      ctx.globalAlpha = Math.min(1, ground);
      ctx.fillStyle = '#000';
      ctx.fillRect(x, y, PITCH, PITCH);
    }
    ctx.globalAlpha = clamp(alpha);
    ctx.drawImage(this.sprites, letter * this.slot, tone * this.slot, this.slot, this.slot, x, y, PITCH, PITCH);
    ctx.globalAlpha = 1;
  }
  schedule(id, delay, strength, options) {
    if (id < 0 || id >= this.count) return;
    const bucket = Math.max(this.nextBucket, Math.ceil((this.time + delay) * 30));
    if (!this.scheduled.has(bucket)) this.scheduled.set(bucket, []);
    this.scheduled.get(bucket).push({id, strength, options});
  }
  // options: life (ambient, trail, wave, word), warm (the pointer's light), surface (shows on surfaces), feed (lights
  // the edge it touches), quiet (margins only), letter + hold (a pinned letter of the decrypted word), floor, hot.
  ignite(id, strength, options = {}) {
    if (id < 0 || id >= this.count) return;
    const existing = this.active.get(id);
    const swell = options.life === 'swell';
    if (swell && existing && existing.life !== 'swell') return;
    if (existing?.pinned && this.time < existing.until && options.letter === undefined) return;
    const pinned = options.letter !== undefined, life = LIFE[options.life] || LIFE.ambient;
    const warm = !!options.warm, hot = pinned || !!options.hot, quiet = !!options.quiet;
    const cell = {
      start:this.time, strength:Math.max(strength, existing?.level || 0), level:0,
      letter:pinned ? options.letter : swell && this.base[id] >= 0 ? this.base[id] : Math.floor(Math.random() * 5), target:this.base[id], pinned,
      steps:pinned ? 0 : Math.round(pick(life.steps)), tempo:life.tempo, next:this.time + pick(life.tempo),
      rise:life.rise, fall:pick(life.fall), until:pinned ? this.time + (options.hold ?? 1) : Infinity, resolved:pinned,
      flash:0, floor:options.floor || 0, life:options.life || 'ambient', tone:warm ? (hot ? TONE.hot : TONE.warm) : (hot ? TONE.light : TONE.grey),
      // By default only the pointer's glyphs reach the surfaces; the opening of a page asks for grey ones there.
      warm, surface:!quiet && (options.surface ?? warm), feed:!quiet && !!options.feed, quiet
    };
    this.active.set(id, cell);
    this.onIgnite?.(id, strength, cell);
  }
  impulse(x, y, {power=1, quiet=false, cells=null, reach=Infinity, input=false, warm=true, surface=true, feed=true, speed=WAVE.speed} = {}) {
    if (!this.cols) return false;
    const far = Math.max(1,Math.min(reach,WAVE.reach,Math.hypot(Math.max(x,this.width-x),Math.max(y,this.view-y))));
    const strength = clamp(power), wave = input ? ++this.inputWave : 0;
    if (input) {
      // Only the last three user fronts need future cells. Existing light finishes its natural fade.
      if (wave>3) for (const [bucket,events] of this.scheduled) {
        const kept=events.filter(e=>!e.options.wave || e.options.wave>wave-3);
        if(kept.length) this.scheduled.set(bucket,kept); else this.scheduled.delete(bucket);
      }
      const spark={life:'trail',warm,surface,feed,floor:.56};
      this.ignite(this.cellAt(x,y),strength*.87,spark);
      for(const [dx,dy] of [[-PITCH,PITCH],[PITCH,-PITCH]]) this.ignite(this.cellAt(x+dx,y+dy),strength*.52,spark);
    }
    const seed = Math.floor(Math.random() * 65535), heading = range(0, 2 * Math.PI);
    const cos = Math.cos(heading), sin = Math.sin(heading), curvature = range(-.55, .55);
    this.waveUntil = Math.max(this.waveUntil, this.time + far * 1.85 / speed + 1.4);
    const options = {life:'wave', quiet, warm, surface, feed, wave, floor:input ? .44 : WAVE.floor};
    const visit = id => {
      const density = this.density[id];
      const share = (this.base[id] < 0 ? WAVE.share[1] : WAVE.share[0]) * (.42 + density);
      if (Math.random() > share * strength) return;
      const dx = this.x(id) - x, dy = this.y(id) - y, distance = Math.hypot(dx, dy);
      if (distance > far) return;
      const along = dx * cos + dy * sin, side = dy * cos - dx * sin;
      const bend = Math.sin(along / 185) * curvature * Math.min(distance, 220);
      const grain = noise(dx / 180, dy / 180, seed);
      const direction = Math.atan2(side, along);
      const path = Math.hypot(along * .82, (side - bend) * 1.22);
      const lobes = 1 + .22 * Math.sin(direction * 3 + grain * 2) + .11 * Math.sin(direction * 5);
      const delay = (far / speed) * (path / far) ** 1.13 * lobes * (.79 + .37 * grain);
      const light = range(...WAVE.strength) * (1 - WAVE.far * distance / far) * strength;
      this.schedule(id, delay, light, {...options, hot:Math.random() < WAVE.hot});
      if (input && grain > .56 && hash(id, seed) < .24)
        this.schedule(id, delay + .32 + grain * .46, light * .55, {...options, feed:false});
    };
    if(cells) {for(const id of cells) visit(id);}
    else {
      const firstRow=Math.max(0,Math.floor((y-far)/PITCH));
      const endRow=Math.min(this.rows,Math.ceil((y+far)/PITCH)+1);
      const firstCol=Math.max(0,Math.floor((x-far)/PITCH)), endCol=Math.min(this.cols,Math.ceil((x+far)/PITCH)+1);
      for(let row=firstRow;row<endRow;row++) for(let col=firstCol;col<endCol;col++) visit(row*this.cols+col);
    }
    return true;
  }
  step(dt, before) {
    this.time += dt;
    before?.();
    for (; this.nextBucket <= Math.floor(this.time * 30); this.nextBucket++) {
      const events = this.scheduled.get(this.nextBucket);
      if (!events) continue;
      for (const event of events) this.ignite(event.id, event.strength, event.options);
      this.scheduled.delete(this.nextBucket);
    }
    for (const [id, cell] of this.active) {
      if (!cell.resolved && this.time >= cell.next) {
        if (cell.steps > 0) {
          let letter = Math.floor(Math.random() * 5);
          if (letter === cell.letter) letter = (letter + 1 + Math.floor(Math.random() * 4)) % 5;
          cell.letter = letter;
          cell.steps--;
          cell.next = this.time + pick(cell.tempo);
        } else {
          // Decoded: the glyph settles on the letter of the wall beneath it, with a short flash.
          cell.resolved = true;
          cell.until = this.time;
          if (cell.target >= 0) {cell.letter = cell.target; cell.flash = cell.life === 'swell' ? 0 : 1;}
        }
      }
      const age = this.time - cell.start, after = Math.max(0, this.time - cell.until);
      const flash = cell.flash ? 1 + .35 * Math.exp(-after / .14) : 1;
      const level = cell.strength * clamp(age / cell.rise) * Math.exp(-after / cell.fall) * flash;
      if (cell.resolved && this.time > cell.until && level < .012) {
        this.active.delete(id);
        for (const renderer of this.renderers) renderer.release(id);
        continue;
      }
      cell.level = level;
      for (const renderer of this.renderers) renderer.paint(id, cell);
    }
  }
}
