// The reveal, the line and the handle all read the same subpixel position.
export function mountComparisons(grid) {
  const hover = matchMedia('(any-hover:hover) and (any-pointer:fine)');
  const reduced = matchMedia('(prefers-reduced-motion:reduce)');
  for (const type of ['dragstart', 'selectstart']) {
    grid.addEventListener(type, event => event.preventDefault());
  }
  for (const range of grid.querySelectorAll('input[type="range"]')) {
    const scene = range.closest('.comparison');
    let resting = Number(range.defaultValue);
    let displayed = resting, target = resting, frame = 0, lastTime = 0;
    let press = null;

    function paint(value) {
      displayed = value;
      scene.style.setProperty('--split', value.toFixed(3) + '%');
    }
    function describe(value) {
      const percent = Math.round(value);
      range.value = String(percent);
      range.setAttribute('aria-valuetext', `${percent}% ${scene.dataset.before}, ${100-percent}% ${scene.dataset.after}`);
    }
    function tick(now) {
      frame = 0;
      const dt = Math.min(42, Math.max(0, now - lastTime));
      lastTime = now;
      const delay = press ? 36 : 105;
      const next = target + (displayed - target) * Math.exp(-dt / delay);
      if (Math.abs(next-target) < .025) { paint(target); return; }
      paint(next);
      frame = requestAnimationFrame(tick);
    }
    function moveTo(value, instant = false) {
      target = value;
      describe(value);
      if (instant || reduced.matches) {
        cancelAnimationFrame(frame);
        frame = 0;
        paint(value);
      } else if (!frame && displayed !== value) {
        lastTime = performance.now();
        frame = requestAnimationFrame(tick);
      }
    }
    function position(event) {
      const box = scene.getBoundingClientRect();
      return Math.max(0, Math.min(100, (event.clientX - box.left) * 100 / box.width));
    }
    function finish(event, commit) {
      if (press?.id !== event.pointerId) return;
      if (commit && !press.vertical) resting = position(event);
      press = null;
      if (scene.hasPointerCapture(event.pointerId)) scene.releasePointerCapture(event.pointerId);
      moveTo(resting);
    }
    scene.addEventListener('pointerdown', event => {
      if (!event.isPrimary || event.button !== 0) return;
      event.preventDefault();
      const touch = event.pointerType === 'touch';
      if (!touch) range.focus({preventScroll:true});
      press = {id:event.pointerId, x:event.clientX, y:event.clientY, touch, vertical:false};
      scene.setPointerCapture(event.pointerId);
      if (!touch) moveTo(position(event));
    });
    scene.addEventListener('pointermove', event => {
      if (!press) {
        if (event.pointerType === 'mouse' && !event.buttons && hover.matches && !reduced.matches) moveTo(position(event));
        return;
      }
      if (event.pointerId !== press.id || press.vertical) return;
      if (press.touch) {
        const dx = Math.abs(event.clientX - press.x), dy = Math.abs(event.clientY - press.y);
        if (Math.max(dx,dy) < 6) return;
        if (dy > dx) { press.vertical = true; moveTo(resting); return; }
        press.touch = false;
      }
      moveTo(position(event));
    });
    scene.addEventListener('pointerup', event => finish(event,true));
    scene.addEventListener('pointercancel', event => finish(event,false));
    scene.addEventListener('lostpointercapture', event => finish(event,false));
    scene.addEventListener('pointerleave', () => { if (!press) moveTo(resting); });
    range.addEventListener('input', () => { resting = range.valueAsNumber; moveTo(resting,true); });
    reduced.addEventListener('change', () => { if (!press) moveTo(resting,true); });
    moveTo(resting,true);
  }
}
