import { PITCH, clamp, hash, noise } from './glyph-cells.mjs';
import { MEDIA } from '../media.mjs';

// One background, several strata. Stratum 0 is the wall of letters itself (the shared
// cell field: its glyphs decode and settle on their own letter); strata 1 and 2 are
// deeper grids of the same glyphs drawn behind it, larger and softer. Nothing drifts
// and nothing follows the pointer with parallax.
// - Hover: an irregular patch around the cursor. Its outline is shaped by slow noise
//   (never a disc), the falloff is curved and each cell has its own threshold, so the
//   strata wake up unevenly, with a slow local ripple running through them.
// - Click / tap: a chain reaction. A few cells ignite, each one ignites some random
//   neighbours a moment later, sometimes on another stratum, getting fainter at every step.
const DEEP = [
  {pitch:PITCH * 1.5, size:.6, halo:.6, offset:.31, gain:.7},
  {pitch:PITCH * 2.25, size:.58, halo:.9, offset:.67, gain:.45}
];
const HOVER = {radius:[110, 160, 220], ripple:44};
const CHAIN = {seeds:5, power:.5, decay:.8, generations:9, branch:[1, 3], step:[.05, .13], hop:.22};
const FADE = 1.5;
const TONE = {warm:0, hot:1};

export function mountNeonDepth(handle, layer) {
  const field = handle.cells;
  const coarse = matchMedia(MEDIA.coarse), motion = matchMedia(MEDIA.reducedMotion);
  if (navigator.connection?.saveData) return null;
  const canvas = document.createElement('canvas');
  canvas.className = 'mm-neon-depth';
  layer.prepend(canvas);
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  let width = 0, height = 0, dpr = 1, slot = 0, glow = null, timer = 0, last = 0, time = 0;
  const pointer = {x:0, y:0, on:false, energy:0, seed:Math.random() * 100, moved:0};
  const queue = [];           // pending links of chain reactions
  let grids = [];

  function resize() {
    if (!field.sprites || !field.cols) return;
    width = field.width; height = field.view; dpr = Math.min(field.dpr, coarse.matches ? 1.25 : 1.75);
    canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr);
    canvas.style.height = height + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    slot = field.slot;
    const pad = Math.ceil(slot * .7);
    glow = document.createElement('canvas');
    glow.width = (slot + 2 * pad) * 5; glow.height = slot + 2 * pad;
    const g = glow.getContext('2d');
    g.shadowColor = getComputedStyle(document.documentElement).getPropertyValue('--amber-500').trim() || '#ff8210';
    g.shadowBlur = slot * .5;
    for (let l = 0; l < 5; l++) g.drawImage(field.sprites, l * slot, TONE.warm * slot, slot, slot, l * (slot + 2 * pad) + pad, pad, slot, slot);
    glow.pad = pad;
    grids = (coarse.matches ? DEEP.slice(0, 1) : DEEP).map((spec, index) => {
      const cols = Math.ceil(width / spec.pitch) + 1, rows = Math.ceil(height / spec.pitch) + 1, count = cols * rows;
      const letter = new Int8Array(count);
      for (let id = 0; id < count; id++) letter[id] = Math.floor(hash(id, 31 + index) * 5);
      return {...spec, index:index + 1, cols, rows, level:new Float32Array(count), letter, next:new Float32Array(count), live:new Set()};
    });
    queue.length = 0;
    ctx.clearRect(0, 0, width, height);
  }

  // Strata share one addressing: stratum 0 is the wall (the field's own cells).
  const strata = () => grids.length + 1;
  const geometry = s => s === 0 ? {pitch:PITCH, ox:0, oy:0, cols:field.cols, rows:field.rows}
    : {pitch:grids[s - 1].pitch, ox:grids[s - 1].offset * grids[s - 1].pitch, oy:grids[s - 1].offset * .6 * grids[s - 1].pitch, cols:grids[s - 1].cols, rows:grids[s - 1].rows};
  function cellAt(s, x, y) {
    const {pitch, ox, oy, cols, rows} = geometry(s);
    const c = Math.floor((x - ox) / pitch), r = Math.floor((y - oy) / pitch);
    return c < 0 || r < 0 || c >= cols || r >= rows ? -1 : r * cols + c;
  }
  function centre(s, id) {
    const {pitch, ox, oy, cols} = geometry(s), c = id % cols;
    return {x:ox + (c + .5) * pitch, y:oy + ((id - c) / cols + .5) * pitch};
  }
  function light(s, id, value) {
    if (id < 0 || value < .03) return;
    if (s === 0) {
      if (field.base[id] < 0 || field.active.has(id)) return;
      field.schedule(id, 0, Math.min(1, value), {life:'trail', warm:true, hot:value > .55, surface:false, feed:false, floor:.7});
      handle.wake();
      return;
    }
    const grid = grids[s - 1];
    if (!grid || value <= grid.level[id]) return;
    if (grid.level[id] < .05) grid.next[id] = time;
    grid.level[id] = Math.min(1, value);
    grid.live.add(id);
  }

  // Hover: an irregular, breathing patch, different on every stratum.
  function hover(dt) {
    const e = pointer.energy;
    if (e <= 0) return;
    for (let s = 0; s < strata(); s++) {
      const base = HOVER.radius[s], {pitch, ox, oy} = geometry(s), reach = base * 1.35;
      const c0 = Math.floor((pointer.x - reach - ox) / pitch), c1 = Math.ceil((pointer.x + reach - ox) / pitch);
      const r0 = Math.floor((pointer.y - reach - oy) / pitch), r1 = Math.ceil((pointer.y + reach - oy) / pitch);
      for (let r = r0; r <= r1; r++) for (let c = c0; c <= c1; c++) {
        const id = cellAt(s, ox + (c + .5) * pitch, oy + (r + .5) * pitch);
        if (id < 0) continue;
        const p = centre(s, id), dx = p.x - pointer.x, dy = p.y - pointer.y, d = Math.hypot(dx, dy);
        const angle = Math.atan2(dy, dx);
        // Outline: low-frequency noise around the angle, moving slowly with time.
        const shape = noise(Math.cos(angle) * 1.6 + time * .35 + pointer.seed, Math.sin(angle) * 1.6 + s * 7.3, 11 + s);
        const radius = base * (.38 + .95 * shape);
        const t = d / radius;
        if (t >= 1) continue;
        // Curved falloff, a per-cell threshold that changes every few tenths of a second, and a slow ripple.
        const fall = Math.pow(1 - t * t, 1.8);
        const chance = hash(id, Math.floor(time * 3.3) + 97 * s);
        if (chance > .25 + .7 * fall) continue;
        const ripple = .6 + .4 * Math.cos(d / HOVER.ripple * 6.283 - time * 2.4 - s);
        const value = fall * ripple * e * (s === 0 ? .62 : grids[s - 1].gain);
        if (s === 0) { if (Math.random() < dt * 5 * fall) light(0, id, value); }
        else light(s, id, value);
      }
    }
  }
  // Click / tap: the first sparks of a chain reaction.
  function ignite(x, y, power) {
    const visited = new Set();
    for (let i = 0; i < CHAIN.seeds; i++) {
      const s = Math.floor(Math.random() * strata()), a = Math.random() * 6.283, d = Math.random() * 26;
      const id = cellAt(s, x + Math.cos(a) * d, y + Math.sin(a) * d);
      if (id >= 0) queue.push({t:time + Math.random() * .06, s, id, level:power * (.8 + .2 * Math.random()), gen:0, visited});
    }
  }
  function react() {
    for (let i = queue.length - 1; i >= 0; i--) {
      const link = queue[i];
      if (link.t > time) continue;
      queue.splice(i, 1);
      const key = link.s + ':' + link.id;
      if (link.visited.has(key)) continue;
      link.visited.add(key);
      light(link.s, link.id, link.level);
      if (link.gen >= CHAIN.generations || link.level < .06) continue;
      const n = CHAIN.branch[0] + Math.floor(Math.random() * (CHAIN.branch[1] - CHAIN.branch[0] + 1));
      const {pitch} = geometry(link.s), from = centre(link.s, link.id);
      for (let k = 0; k < n; k++) {
        // Mostly a neighbour on the same stratum; sometimes a jump to a cell of another one.
        const s = Math.random() < CHAIN.hop ? Math.floor(Math.random() * strata()) : link.s;
        const a = Math.random() * 6.283, step = pitch * (1 + Math.random() * 1.2);
        const id = cellAt(s, from.x + Math.cos(a) * step, from.y + Math.sin(a) * step);
        if (id < 0) continue;
        queue.push({t:time + CHAIN.step[0] + Math.random() * (CHAIN.step[1] - CHAIN.step[0]), s, id,
          level:link.level * CHAIN.decay * (.75 + .3 * Math.random()), gen:link.gen + 1, visited:link.visited});
      }
    }
    if (queue.length > 900) queue.splice(0, queue.length - 900);
  }
  function frame() {
    timer = 0;
    if (motion.matches || handle.blocked || !glow) { last = 0; return; }
    const now = performance.now(), dt = last ? Math.min(.1, (now - last) / 1000) : 0;
    last = now; time += dt;
    // The patch lives while the pointer is in the window, and rests once it has been still for a few seconds.
    const present = pointer.on && now - pointer.moved < 3000;
    pointer.energy = present ? Math.min(1, pointer.energy + dt * 2.5) : Math.max(0, pointer.energy - dt * 1.4);
    hover(dt);
    react();
    ctx.clearRect(0, 0, width, height);
    ctx.globalCompositeOperation = 'lighter';
    let busy = present || pointer.energy > 0 || queue.length > 0;
    for (let g = grids.length - 1; g >= 0; g--) {
      const grid = grids[g], p = grid.pitch, ox = grid.offset * p, oy = grid.offset * .6 * p, size = p * grid.size;
      const halo = size * (1 + 2 * glow.pad / slot), hs = slot + 2 * glow.pad;
      for (const id of grid.live) {
        const level = grid.level[id] * Math.exp(-dt / (FADE * (.8 + .3 * g)));
        if (level < .015) { grid.level[id] = 0; grid.live.delete(id); continue; }
        grid.level[id] = level;
        busy = true;
        if (time >= grid.next[id] && level > .18) {
          grid.letter[id] = (grid.letter[id] + 1 + Math.floor(Math.random() * 4)) % 5;
          grid.next[id] = time + .1 + Math.random() * .4 + (1 - level) * .7;
        }
        const col = id % grid.cols, row = (id - col) / grid.cols;
        const x = ox + (col + .5) * p, y = oy + (row + .5) * p;
        const a = clamp(level * (1 - .1 * Math.random()));
        ctx.globalAlpha = clamp(a * grid.halo * .65);
        ctx.drawImage(glow, grid.letter[id] * hs, 0, hs, hs, x - halo / 2, y - halo / 2, halo, halo);
        ctx.globalAlpha = clamp(a * (.95 - g * .25));
        ctx.drawImage(field.sprites, grid.letter[id] * slot, (level > .7 ? TONE.hot : TONE.warm) * slot, slot, slot, x - size / 2, y - size / 2, size, size);
      }
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
    if (busy) schedule(); else last = 0;
  }
  function schedule() { if (!timer) timer = setTimeout(() => requestAnimationFrame(frame), 1000 / (coarse.matches ? 24 : 40) - 4); }
  function wake() { if (!motion.matches && glow) schedule(); }

  handle.on('ready', () => { resize(); wake(); });
  if (handle.ready) resize();
  // The wall forwards presses here instead of drawing its own ring.
  handle.on('press', (x, y, {touch}) => { ignite(x, y, CHAIN.power * (touch ? .9 : 1)); wake(); });
  const move = event => {
    if (event.isPrimary === false) return;
    if (event.pointerType === 'touch' && !event.buttons) return;
    pointer.x = event.clientX; pointer.y = event.clientY; pointer.moved = performance.now(); pointer.on = !event.target?.closest?.('dialog[open],.mm-dock'); wake();
  };
  document.addEventListener('pointermove', move, {passive:true});
  document.addEventListener('pointerdown', move, {passive:true, capture:true});
  document.addEventListener('pointerout', event => { if (!event.relatedTarget) { pointer.on = false; wake(); } }, {passive:true});
  document.addEventListener('pointerup', event => { if (event.pointerType === 'touch') { pointer.on = false; wake(); } }, {passive:true});
  document.addEventListener('visibilitychange', wake);
  document.addEventListener('memento:modal-visibility', wake);
  document.addEventListener('memento:deck-motion', wake);
  window.addEventListener('resize', () => { last = 0; }, {passive:true});
  return {};
}
