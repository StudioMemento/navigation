import { PITCH, range, clamp } from './glyph-cells.mjs';
import { MEDIA } from '../media.mjs';

// Behind the wall: Memento glyphs floating through depth, in the amber of the site.
// Three bands (far, middle, near) drift slowly toward the viewer with short neon trails,
// flicker and scramble. The pointer lights the deeper bands under it, a press sends a
// ring through every band, a slow wave crosses the field, and typing "memento"
// (or five quick taps) pulls the whole field forward for a moment.
const BANDS = [{z:[0,.34], share:.42}, {z:[.34,.68], share:.34}, {z:[.68,1], share:.24}];
const LOOK = {speed:.018, scramble:.25, flicker:.1, trail:.82, glow:.45, density:.05};
const SECRET = 'memento';
const TONE = {warm:0, hot:1, light:3};

export function mountNeonDepth(handle, layer) {
  const field = handle.cells, home = document.documentElement.dataset.mementoNative === 'home';
  const coarse = matchMedia(MEDIA.coarse), motion = matchMedia(MEDIA.reducedMotion);
  if (navigator.connection?.saveData) return null;
  const canvas = document.createElement('canvas');
  canvas.className = 'mm-neon-depth';
  layer.prepend(canvas);
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  let width = 0, height = 0, dpr = 1, glyphs = [], glow = null, slot = 0;
  let timer = 0, last = 0, time = 0, warpUntil = 0, typed = '', taps = [];
  const pointer = {x:-1e4, y:-1e4, sx:0, sy:0, seen:false};
  const rings = [];

  function spawn(glyph, band, fresh) {
    const {z} = BANDS[band];
    glyph.band = band;
    glyph.z = fresh ? range(z[0], z[1]) : z[0];
    glyph.wx = range(-.25, 1.25) * width;
    glyph.wy = range(-.25, 1.25) * height;
    glyph.letter = Math.floor(Math.random() * 5);
    glyph.next = time + range(.5, 1) / LOOK.scramble;
    glyph.phase = range(0, 6.283);
    glyph.hot = Math.random() < .12;
    glyph.push = 0;
    glyph.px = glyph.py = 0;
  }
  function resize() {
    if (!field.sprites || !field.cols) return;
    width = field.width; height = field.view; dpr = Math.min(field.dpr, 1.5);
    canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr);
    canvas.style.height = height + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    // Neon: each letter blurred once in amber, then reused as the halo of every glyph.
    slot = field.slot;
    const pad = Math.ceil(slot * .6);
    glow = document.createElement('canvas');
    glow.width = (slot + 2 * pad) * 5; glow.height = slot + 2 * pad;
    const g = glow.getContext('2d');
    g.shadowColor = getComputedStyle(document.documentElement).getPropertyValue('--amber-500').trim() || '#ff8210';
    g.shadowBlur = slot * .45;
    for (let l = 0; l < 5; l++) g.drawImage(field.sprites, l * slot, TONE.warm * slot, slot, slot, l * (slot + 2 * pad) + pad, pad, slot, slot);
    glow.pad = pad;
    const cells = (width * height) / (PITCH * PITCH);
    const count = Math.round(Math.min(coarse.matches ? 110 : 260, cells * LOOK.density * (home ? .55 : 1)));
    glyphs = [];
    BANDS.forEach((band, index) => {
      for (let i = 0; i < Math.round(count * band.share); i++) { const glyph = {}; spawn(glyph, index, true); glyphs.push(glyph); }
    });
    ctx.clearRect(0, 0, width, height);
  }
  // Lettering stays mostly in the margins, as on the wall; the centre keeps a faint echo.
  function margin(x) {
    const m = width * (width < 768 ? .10 : width < 1280 ? .15 : .20);
    const d = Math.min(x, width - x);
    return .28 + .72 * (1 - clamp((d - m * .4) / (m * .9)));
  }
  function frame() {
    timer = 0;
    if (motion.matches || handle.blocked || !glow) { last = 0; return; }
    const now = performance.now(), dt = last ? Math.min(.1, (now - last) / 1000) : 0;
    last = now; time += dt;
    const warp = time < warpUntil ? (warpUntil - time) / 1.8 : 0;
    const speed = LOOK.speed * (1 + 26 * Math.sin(Math.PI * warp));
    // Trails: the previous frame fades instead of being erased (none on touch screens).
    ctx.globalCompositeOperation = 'destination-out';
    ctx.globalAlpha = coarse.matches ? 1 : 1 - LOOK.trail * (warp ? .98 : 1) + .06;
    ctx.fillRect(0, 0, width, height);
    ctx.globalCompositeOperation = 'lighter';
    pointer.sx += ((pointer.seen ? pointer.x : width / 2) - pointer.sx) * Math.min(1, dt * 4);
    pointer.sy += ((pointer.seen ? pointer.y : height / 2) - pointer.sy) * Math.min(1, dt * 4);
    const cx = width / 2, cy = height / 2;
    const heading = time * .05, wcos = Math.cos(heading), wsin = Math.sin(heading);
    for (let r = rings.length - 1; r >= 0; r--) if (time - rings[r].t > 2.2) rings.splice(r, 1);
    for (const g of glyphs) {
      g.z += speed * dt;
      if (g.z > 1) { spawn(g, Math.floor(Math.random() * 3), false); continue; }
      if (time > g.next) { g.letter = (g.letter + 1 + Math.floor(Math.random() * 4)) % 5; g.next = time + range(.6, 1.4) / LOOK.scramble; }
      const scale = .42 + 1.05 * g.z;
      const sway = Math.sin(time * .4 + g.phase) * 6 * (1 - g.z);
      // Parallax: the far bands lag behind the pointer, the near ones lead.
      const par = (g.z - .45) * .035;
      let x = cx + (g.wx - cx) * scale + (pointer.sx - cx) * par + sway + g.px;
      let y = cy + (g.wy - cy) * scale + (pointer.sy - cy) * par + g.py;
      if (x < -40 || x > width + 40 || y < -40 || y > height + 40) continue;
      // Hover: within the radius the deeper bands wake up more than the near one.
      const dx = x - pointer.x, dy = y - pointer.y, d2 = dx * dx + dy * dy;
      const radius = 150 + 120 * (1 - g.z);
      const hover = pointer.seen ? Math.exp(-d2 / (radius * radius)) : 0;
      // Slow wave across the field.
      const along = ((x * wcos + y * wsin) / Math.max(width, height) - time * .07) % 1;
      const wave = Math.pow(Math.max(0, Math.cos(along * 6.283)), 10) * .5;
      let ring = 0;
      for (const p of rings) {
        const age = time - p.t, rr = age * 620, dist = Math.sqrt((x - p.x) ** 2 + (y - p.y) ** 2);
        const hit = Math.exp(-((dist - rr) ** 2) / 3600) * Math.exp(-age * 1.4);
        ring = Math.max(ring, hit);
        if (hit > .2 && dist > 1) { g.px += (x - p.x) / dist * hit * 9 * (1.2 - g.z); g.py += (y - p.y) / dist * hit * 9 * (1.2 - g.z); }
      }
      g.px *= .94; g.py *= .94;
      const flicker = 1 - LOOK.flicker * Math.random() - (Math.random() < .004 ? .7 : 0);
      const fadeIn = clamp(g.z * 6) * clamp((1 - g.z) * 8);
      const base = (.05 + .2 * g.z) * margin(x);
      const lit = hover * (.55 + .9 * (1 - g.z)) + wave + ring * 1.2 + warp * .6;
      const alpha = clamp((base + lit * .7) * flicker * fadeIn);
      if (alpha < .01) continue;
      const size = PITCH * (.5 + 1.15 * g.z);
      const hot = g.hot || lit > .55;
      // Far bands are mostly halo (soft); near ones carry a sharp core.
      const halo = size * (1 + 2 * glow.pad / slot);
      ctx.globalAlpha = clamp(alpha * (LOOK.glow + (1 - g.z) * .5 + lit * .4));
      ctx.drawImage(glow, g.letter * (slot + 2 * glow.pad), 0, slot + 2 * glow.pad, slot + 2 * glow.pad, x - halo / 2, y - halo / 2, halo, halo);
      ctx.globalAlpha = clamp(alpha * (.35 + .65 * g.z + lit * .3));
      ctx.drawImage(field.sprites, g.letter * slot, (hot ? TONE.hot : TONE.warm) * slot, slot, slot, x - size / 2, y - size / 2, size, size);
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
    schedule();
  }
  function schedule() { if (!timer) timer = setTimeout(() => requestAnimationFrame(frame), 1000 / (coarse.matches ? 20 : 30) - 6); }
  function wake() { if (!motion.matches && glow) schedule(); }
  function warpNow() { warpUntil = time + 1.8; wake(); }

  handle.on('ready', () => { resize(); wake(); });
  if (handle.ready) { resize(); wake(); }
  document.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch') return;
    pointer.x = event.clientX; pointer.y = event.clientY; pointer.seen = true; wake();
  }, {passive:true});
  document.addEventListener('pointerout', event => { if (!event.relatedTarget) pointer.seen = false; }, {passive:true});
  document.addEventListener('pointerdown', event => {
    if (!event.isPrimary) return;
    rings.push({x:event.clientX, y:event.clientY, t:time});
    if (rings.length > 4) rings.shift();
    const now = performance.now();
    taps = taps.filter(t => now - t < 2000); taps.push(now);
    if (taps.length >= 5) { taps = []; warpNow(); }
    wake();
  }, {passive:true, capture:true});
  document.addEventListener('keydown', event => {
    if (event.target?.closest?.('input,textarea,[contenteditable]') || event.key.length !== 1) return;
    typed = (typed + event.key.toLowerCase()).slice(-SECRET.length);
    if (typed === SECRET) { typed = ''; warpNow(); }
  });
  document.addEventListener('visibilitychange', wake);
  document.addEventListener('memento:modal-visibility', wake);
  document.addEventListener('memento:deck-motion', wake);
  window.addEventListener('resize', () => { last = 0; }, {passive:true});
  return {warp:warpNow};
}
