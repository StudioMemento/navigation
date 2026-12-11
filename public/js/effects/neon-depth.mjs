import { PITCH, clamp, hash } from './glyph-cells.mjs';
import { MEDIA } from '../media.mjs';

// Layers of Memento glyphs behind the wall, revealed only where the pointer is.
// Each layer is a fixed grid at its own pitch and depth: nothing drifts. Around the
// cursor the cells light in concentric local waves (each layer with its own wavelength,
// so the planes read as separate depths), scramble through a few letters and fade
// out slowly after the pointer leaves. A click or tap sends an impulse ring through
// the layers one after the other.
const LAYERS = [
  {pitch:PITCH * 1.5, size:.6, radius:150, wavelength:34, speed:2.1, gain:1, halo:.55, offset:.31, parallax:.010},
  {pitch:PITCH * 2.25, size:.58, radius:230, wavelength:52, speed:1.6, gain:.62, halo:.8, offset:.67, parallax:.022},
  {pitch:PITCH * 3.25, size:.56, radius:320, wavelength:78, speed:1.2, gain:.38, halo:1.1, offset:.13, parallax:.04}
];
const RING = {speed:520, width:46, life:1.9, delay:.11};
const FADE = 1.6;               // seconds for a revealed cell to go dark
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
  const pointer = {x:0, y:0, on:false, energy:0};
  const rings = [];
  let grids = [];

  function resize() {
    if (!field.sprites || !field.cols) return;
    width = field.width; height = field.view; dpr = Math.min(field.dpr, coarse.matches ? 1.25 : 1.75);
    canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr);
    canvas.style.height = height + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    slot = field.slot;
    // The neon halo of each letter, blurred once in the base amber of the ramp.
    const pad = Math.ceil(slot * .7);
    glow = document.createElement('canvas');
    glow.width = (slot + 2 * pad) * 5; glow.height = slot + 2 * pad;
    const g = glow.getContext('2d');
    g.shadowColor = getComputedStyle(document.documentElement).getPropertyValue('--amber-500').trim() || '#ff8210';
    g.shadowBlur = slot * .5;
    for (let l = 0; l < 5; l++) g.drawImage(field.sprites, l * slot, TONE.warm * slot, slot, slot, l * (slot + 2 * pad) + pad, pad, slot, slot);
    glow.pad = pad;
    grids = (coarse.matches ? LAYERS.slice(0, 2) : LAYERS).map((spec, index) => {
      const cols = Math.ceil(width / spec.pitch) + 2, rows = Math.ceil(height / spec.pitch) + 2;
      const count = cols * rows, letter = new Int8Array(count), next = new Float32Array(count);
      for (let id = 0; id < count; id++) letter[id] = Math.floor(hash(id, 31 + index) * 5);
      return {...spec, index, cols, rows, level:new Float32Array(count), letter, next, live:new Set()};
    });
    ctx.clearRect(0, 0, width, height);
  }
  function light(grid, id, value) {
    if (value <= grid.level[id]) return;
    if (grid.level[id] < .05 && value > .3) grid.next[id] = time;   // a cell that wakes up scrambles first
    grid.level[id] = Math.min(1, value);
    grid.live.add(id);
  }
  // Visit the cells of a grid inside a disc and light them by a profile of the distance.
  function visit(grid, cx, cy, reach, profile) {
    const p = grid.pitch, ox = grid.offset * p, oy = grid.offset * .6 * p;
    const c0 = Math.max(0, Math.floor((cx - reach - ox) / p)), c1 = Math.min(grid.cols - 1, Math.ceil((cx + reach - ox) / p));
    const r0 = Math.max(0, Math.floor((cy - reach - oy) / p)), r1 = Math.min(grid.rows - 1, Math.ceil((cy + reach - oy) / p));
    for (let r = r0; r <= r1; r++) for (let c = c0; c <= c1; c++) {
      const x = ox + (c + .5) * p, y = oy + (r + .5) * p, d = Math.hypot(x - cx, y - cy);
      if (d > reach) continue;
      const id = r * grid.cols + c, value = profile(d, id);
      if (value > .02) light(grid, id, value);
    }
  }
  function frame() {
    timer = 0;
    if (motion.matches || handle.blocked || !glow) { last = 0; return; }
    const now = performance.now(), dt = last ? Math.min(.1, (now - last) / 1000) : 0;
    last = now; time += dt;
    pointer.energy = pointer.on ? Math.min(1, pointer.energy + dt * 3) : Math.max(0, pointer.energy - dt * 1.5);
    for (let i = rings.length - 1; i >= 0; i--) if (time - rings[i].t > RING.life + RING.delay * 3) rings.splice(i, 1);
    ctx.clearRect(0, 0, width, height);
    ctx.globalCompositeOperation = 'lighter';
    let busy = pointer.energy > 0 || rings.length > 0;
    // Deepest layer first, so the near grid sits on top.
    for (let g = grids.length - 1; g >= 0; g--) {
      const grid = grids[g];
      // Parallax: the deep planes shift a little against the pointer.
      const px = (pointer.x - width / 2) * grid.parallax, py = (pointer.y - height / 2) * grid.parallax;
      if (pointer.energy > 0) {
        // Local wave: rings travelling outward from the cursor inside a soft disc.
        visit(grid, pointer.x + px, pointer.y + py, grid.radius, (d, id) => {
          const envelope = Math.exp(-((d / grid.radius) ** 2) * 2.2);
          const wave = Math.pow(.5 + .5 * Math.cos(d / grid.wavelength * 6.283 - time * grid.speed * 6.283 / 2), 3);
          const grain = .55 + .45 * hash(id, Math.floor(time * 2) + g);
          return envelope * (.18 + .82 * wave) * grain * grid.gain * pointer.energy;
        });
      }
      for (const ring of rings) {
        const age = time - ring.t - g * RING.delay;
        if (age <= 0) continue;
        const front = age * RING.speed, fade = Math.exp(-age * 1.6);
        if (fade < .03) continue;
        visit(grid, ring.x + px, ring.y + py, front + RING.width, d => {
          const band = Math.exp(-(((d - front) / RING.width) ** 2));
          return band * fade * (.5 + .35 * grid.gain) * ring.power;
        });
      }
      const p = grid.pitch, ox = grid.offset * p - px, oy = grid.offset * .6 * p - py, size = p * grid.size;
      const halo = size * (1 + 2 * glow.pad / slot), hs = slot + 2 * glow.pad;
      for (const id of grid.live) {
        let level = grid.level[id] * Math.exp(-dt / (FADE * (.6 + .4 * g)));
        if (level < .015) { grid.level[id] = 0; grid.live.delete(id); continue; }
        grid.level[id] = level;
        busy = true;
        if (time >= grid.next[id] && level > .2) {
          grid.letter[id] = (grid.letter[id] + 1 + Math.floor(Math.random() * 4)) % 5;
          grid.next[id] = time + .09 + Math.random() * .35 + (1 - level) * .6;
        }
        const col = id % grid.cols, row = (id - col) / grid.cols;
        const x = ox + (col + .5) * p, y = oy + (row + .5) * p;
        const flicker = 1 - .12 * Math.random();
        const a = clamp(level * flicker);
        ctx.globalAlpha = clamp(a * grid.halo * .7);
        ctx.drawImage(glow, grid.letter[id] * hs, 0, hs, hs, x - halo / 2, y - halo / 2, halo, halo);
        ctx.globalAlpha = clamp(a * (1.15 - g * .25));
        ctx.drawImage(field.sprites, grid.letter[id] * slot, (level > .72 ? TONE.hot : TONE.warm) * slot, slot, slot, x - size / 2, y - size / 2, size, size);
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
  const move = event => {
    if (event.isPrimary === false) return;
    if (event.pointerType === 'touch' && !event.buttons && event.type === 'pointermove') return;
    pointer.x = event.clientX; pointer.y = event.clientY; pointer.on = !event.target?.closest?.('dialog[open],.mm-dock'); wake();
  };
  document.addEventListener('pointermove', move, {passive:true});
  document.addEventListener('pointerout', event => { if (!event.relatedTarget) { pointer.on = false; wake(); } }, {passive:true});
  document.addEventListener('pointerup', event => { if (event.pointerType === 'touch') { pointer.on = false; wake(); } }, {passive:true});
  document.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.target?.closest?.('.mm-scrollbar')) return;
    move(event);
    rings.push({x:event.clientX, y:event.clientY, t:time, power:event.pointerType === 'touch' ? .85 : 1});
    if (rings.length > 3) rings.shift();
    wake();
  }, {passive:true, capture:true});
  document.addEventListener('visibilitychange', wake);
  document.addEventListener('memento:modal-visibility', wake);
  document.addEventListener('memento:deck-motion', wake);
  window.addEventListener('resize', () => { last = 0; }, {passive:true});
  return {};
}
