import { PITCH, clamp, hash, noise } from './glyph-cells.mjs';
import { MEDIA } from '../media.mjs';

// One background: a single combination of glyphs on one lattice, spread over three
// strata. Stratum 0 is the wall of letters (the shared cell field). The empty places
// of the same lattice belong to two deeper strata, drawn behind the wall: smaller,
// softer, with a wider halo. No glyph overlaps another and nothing moves with parallax.
// Every reaction (hover, click/tap, impulses, folds, ambient runs, the decoded word,
// the easter egg) runs through all strata in the same way, on every page, and fades
// towards the content with the wall's own margin mask.
const DEPTH = [null, {size:.8, gain:.82, halo:.55, fade:1.5, reach:1.18}, {size:.56, gain:.55, halo:.9, fade:2.1, reach:1.38}];
const HOVER = {radius:[120, 175], ripple:46};
const CHAIN = {seeds:5, decay:.8, generations:9, branch:[1, 3], step:[.05, .14]};
const ECHO = {swell:.32, wave:.28, ambient:.22, word:.5, trail:0};
const TONE = {warm:0, hot:1};
const EGG = 'memento';

export function mountNeonDepth(handle, layer) {
  const field = handle.cells;
  const coarse = matchMedia(MEDIA.coarse), motion = matchMedia(MEDIA.reducedMotion);
  if (navigator.connection?.saveData) return null;
  const canvas = document.createElement('canvas');
  canvas.className = 'mm-neon-depth';
  layer.prepend(canvas);
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  let width = 0, height = 0, dpr = 1, slot = 0, glow = null, timer = 0, last = 0, time = 0, count = 0;
  let depth = null, level = null, letter = null, next = null;
  const live = new Set();
  const pointer = {x:0, y:0, on:false, energy:0, seed:Math.random() * 100, moved:0};
  const queue = [];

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
    count = field.count;
    // Each empty place of the wall belongs to a deeper stratum; a few stay void so the structure breathes.
    depth = new Uint8Array(count); level = new Float32Array(count); letter = new Int8Array(count); next = new Float32Array(count);
    for (let id = 0; id < count; id++) {
      if (field.base[id] >= 0 || hash(id, 29) > .82) continue;
      depth[id] = coarse.matches || hash(id, 23) < .58 ? 1 : 2;
      letter[id] = Math.floor(hash(id, 31) * 5);
    }
    live.clear(); queue.length = 0;
    ctx.clearRect(0, 0, width, height);
  }
  const mask = id => field.mask ? field.mask[id % field.cols] : 1;
  const stratum = id => field.base[id] >= 0 ? 0 : depth[id] ? depth[id] : -1;

  function light(id, value) {
    if (id < 0 || id >= count || value < .03) return;
    const s = stratum(id);
    if (s < 0) return;
    if (s === 0) {
      if (field.active.has(id)) return;
      // floor 0: the wall's margin mask fades the light towards the content, as for the deep strata.
      field.schedule(id, 0, Math.min(1, value), {life:'trail', warm:true, hot:value > .55, surface:false, feed:false, floor:0, echo:false});
      handle.wake();
      return;
    }
    value *= DEPTH[s].gain;
    if (value <= level[id]) return;
    if (level[id] < .05) next[id] = time;
    level[id] = Math.min(1, value);
    live.add(id);
  }

  // Hover: an irregular, breathing patch. Its outline follows slow noise (never a disc),
  // the falloff is curved, each glyph has its own random threshold and deeper strata reach further.
  function hover(dt) {
    const e = pointer.energy;
    if (e <= 0) return;
    const base = HOVER.radius[coarse.matches ? 0 : 1], reach = base * 1.35 * DEPTH[2].reach;
    const c0 = Math.max(0, Math.floor((pointer.x - reach) / PITCH)), c1 = Math.min(field.cols - 1, Math.ceil((pointer.x + reach) / PITCH));
    const r0 = Math.max(0, Math.floor((pointer.y - reach) / PITCH)), r1 = Math.min(field.rows - 1, Math.ceil((pointer.y + reach) / PITCH));
    const beat = Math.floor(time * 3.3);
    for (let r = r0; r <= r1; r++) for (let c = c0; c <= c1; c++) {
      const id = r * field.cols + c, s = stratum(id);
      if (s < 0) continue;
      const dx = (c + .5) * PITCH - pointer.x, dy = (r + .5) * PITCH - pointer.y, d = Math.hypot(dx, dy);
      const angle = Math.atan2(dy, dx);
      const shape = noise(Math.cos(angle) * 1.6 + time * .35 + pointer.seed, Math.sin(angle) * 1.6 + s * 2.1, 11);
      const t = d / (base * (s ? DEPTH[s].reach : 1) * (.36 + .95 * shape));
      if (t >= 1) continue;
      const fall = Math.pow(1 - t * t, 1.8);
      if (hash(id, beat + 97 * s) > .22 + .7 * fall) continue;
      const ripple = .6 + .4 * Math.cos(d / HOVER.ripple * 6.283 - time * 2.4 - s * .9);
      const value = fall * ripple * e;
      if (s === 0) { if (Math.random() < dt * 7 * fall) light(id, value * .9); }
      else light(id, value);
    }
  }

  // A chain reaction: each glyph lights a few random neighbours a moment later, on any stratum, fainter each time.
  function spark(id, power, spread = 3) {
    const visited = new Set(), c = id % field.cols, r = (id - c) / field.cols;
    for (let i = 0; i < CHAIN.seeds; i++) {
      const cc = c + Math.round((Math.random() * 2 - 1) * spread), rr = r + Math.round((Math.random() * 2 - 1) * spread);
      if (cc < 0 || rr < 0 || cc >= field.cols || rr >= field.rows) continue;
      queue.push({t:time + Math.random() * .08, id:rr * field.cols + cc, level:power * (.8 + .2 * Math.random()), gen:0, visited});
    }
    wake();
  }
  function ignite(x, y, power) { const id = field.cellAt(x, y); if (id >= 0) spark(id, power); }
  function react() {
    for (let i = queue.length - 1; i >= 0; i--) {
      const link = queue[i];
      if (link.t > time) continue;
      queue.splice(i, 1);
      if (link.visited.has(link.id)) continue;
      link.visited.add(link.id);
      light(link.id, link.level);
      if (link.gen >= CHAIN.generations || link.level < .06) continue;
      const c = link.id % field.cols, r = (link.id - c) / field.cols;
      const n = CHAIN.branch[0] + Math.floor(Math.random() * (CHAIN.branch[1] - CHAIN.branch[0] + 1));
      for (let k = 0; k < n; k++) {
        const a = Math.random() * 6.283, step = 1 + Math.random() * 1.6;
        const cc = c + Math.round(Math.cos(a) * step), rr = r + Math.round(Math.sin(a) * step);
        if (cc < 0 || rr < 0 || cc >= field.cols || rr >= field.rows) continue;
        queue.push({t:time + CHAIN.step[0] + Math.random() * (CHAIN.step[1] - CHAIN.step[0]), id:rr * field.cols + cc,
          level:link.level * CHAIN.decay * (.75 + .3 * Math.random()), gen:link.gen + 1, visited:link.visited});
      }
    }
    if (queue.length > 900) queue.splice(0, queue.length - 900);
  }
  // Whatever lights the wall (folds, waves, ambient runs, the word) resonates in the strata behind it.
  field.echoes.add((id, strength, cell, options) => {
    if (!depth || options.echo === false) return;
    const share = ECHO[cell.life] ?? .2;
    if (!share || Math.random() > share) return;
    const c = id % field.cols, r = (id - c) / field.cols;
    for (let k = 0; k < 2; k++) {
      const cc = c + Math.round((Math.random() * 2 - 1) * 2), rr = r + Math.round((Math.random() * 2 - 1) * 2);
      if (cc < 0 || rr < 0 || cc >= field.cols || rr >= field.rows) continue;
      queue.push({t:time + .04 + Math.random() * .25, id:rr * field.cols + cc, level:strength * (.45 + .4 * Math.random()), gen:CHAIN.generations, visited:new Set()});
    }
    wake();
  });

  function frame() {
    timer = 0;
    if (motion.matches || handle.blocked || !glow) { last = 0; return; }
    const now = performance.now(), dt = last ? Math.min(.1, (now - last) / 1000) : 0;
    last = now; time += dt;
    const present = pointer.on && now - pointer.moved < 3000;
    pointer.energy = present ? Math.min(1, pointer.energy + dt * 2.5) : Math.max(0, pointer.energy - dt * 1.4);
    hover(dt);
    react();
    ctx.clearRect(0, 0, width, height);
    ctx.globalCompositeOperation = 'lighter';
    let busy = present || pointer.energy > 0 || queue.length > 0;
    const hs = slot + 2 * glow.pad;
    for (const id of live) {
      const s = depth[id], spec = DEPTH[s];
      const value = level[id] * Math.exp(-dt / spec.fade);
      if (value < .012) { level[id] = 0; live.delete(id); continue; }
      level[id] = value;
      busy = true;
      if (time >= next[id] && value > .16) {
        letter[id] = (letter[id] + 1 + Math.floor(Math.random() * 4)) % 5;
        next[id] = time + .1 + Math.random() * .4 + (1 - value) * .7;
      }
      const a = clamp(value * mask(id) * (1 - .1 * Math.random()));
      if (a < .01) continue;
      const col = id % field.cols, row = (id - col) / field.cols;
      const x = (col + .5) * PITCH, y = (row + .5) * PITCH, size = PITCH * spec.size, halo = size * (1 + 2 * glow.pad / slot);
      ctx.globalAlpha = clamp(a * spec.halo * .7);
      ctx.drawImage(glow, letter[id] * hs, 0, hs, hs, x - halo / 2, y - halo / 2, halo, halo);
      ctx.globalAlpha = a;
      ctx.drawImage(field.sprites, letter[id] * slot, (value > .62 ? TONE.hot : TONE.warm) * slot, slot, slot, x - size / 2, y - size / 2, size, size);
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
    if (busy) schedule(); else last = 0;
  }
  function schedule() { if (!timer) timer = setTimeout(() => requestAnimationFrame(frame), 1000 / (coarse.matches ? 24 : 40) - 4); }
  function wake() { if (!motion.matches && glow) schedule(); }

  // Easter egg: type "memento", or tap five times quickly. The word decodes and the whole margin reacts.
  function egg() {
    if (!depth) return;
    handle.word?.();
    for (let i = 0; i < 6; i++) {
      const side = i % 2 ? field.width - Math.random() * field.width * .16 : Math.random() * field.width * .16;
      ignite(side, (i + .5) / 6 * height + (Math.random() - .5) * 60, .8);
    }
  }
  let typed = '', taps = [];
  document.addEventListener('keydown', event => {
    if (event.target?.closest?.('input,textarea,select,[contenteditable]') || event.key.length !== 1) return;
    typed = (typed + event.key.toLowerCase()).slice(-EGG.length);
    if (typed === EGG) { typed = ''; egg(); }
  });

  handle.on('ready', () => { resize(); wake(); });
  if (handle.ready) resize();
  handle.on('press', (x, y, {touch, power} = {}) => {
    if (power === undefined) {
      const now = performance.now();
      taps = taps.filter(t => now - t < 2200); taps.push(now);
      if (taps.length >= 5) { taps = []; egg(); return; }
    }
    ignite(x, y, power ?? (touch ? .45 : .5));
  });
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
