// A preview follows the mouse. Dragging or using the keyboard commits a position.
export function mountComparisons(grid) {
  const hover = matchMedia('(any-hover:hover) and (any-pointer:fine)');
  for (const type of ['dragstart', 'selectstart']) {
    grid.addEventListener(type, event => event.preventDefault());
  }
  for (const range of grid.querySelectorAll('input[type="range"]')) {
    const scene = range.closest('.comparison');
    const pictureMedia = matchMedia(scene.querySelector('source').media);
    let committed = null;
    let press = null;

    function render(value) {
      range.value = String(value);
      scene.style.setProperty('--split', range.value + '%');
      range.setAttribute('aria-valuetext', `${range.value}% ${scene.dataset.before}, ${100 - range.valueAsNumber}% ${scene.dataset.after}`);
    }
    function rest() {
      const subject = pictureMedia.matches ? scene.dataset.mobile : scene.dataset.wide;
      render(committed ?? Number(subject));
    }
    function position(event) {
      const box = range.getBoundingClientRect();
      return Math.round(100 * Math.max(0, Math.min(1, (event.clientX - box.left) / box.width)));
    }
    function finish(event, commit) {
      if (press?.id !== event.pointerId) return;
      if (commit && !press.vertical) committed = position(event);
      press = null;
      if (scene.hasPointerCapture(event.pointerId)) scene.releasePointerCapture(event.pointerId);
      rest();
    }
    scene.addEventListener('pointerdown', event => {
      if (!event.isPrimary || event.button !== 0) return;
      event.preventDefault();
      if (event.pointerType !== 'touch') range.focus({preventScroll:true});
      press = {id:event.pointerId, x:event.clientX, y:event.clientY, touch:event.pointerType === 'touch', vertical:false};
      scene.setPointerCapture(event.pointerId);
      if (!press.touch) render(position(event));
    });
    scene.addEventListener('pointermove', event => {
      if (!press) {
        if (event.pointerType === 'mouse' && hover.matches && event.buttons === 0) render(position(event));
        return;
      }
      if (event.pointerId !== press.id || press.vertical) return;
      if (press.touch) {
        const dx = Math.abs(event.clientX - press.x), dy = Math.abs(event.clientY - press.y);
        if (Math.max(dx,dy) < 6) return;
        if (dy > dx) { press.vertical = true; rest(); return; }
        press.touch = false;
      }
      render(position(event));
    });
    scene.addEventListener('pointerup', event => finish(event,true));
    scene.addEventListener('pointercancel', event => finish(event,false));
    scene.addEventListener('lostpointercapture', event => finish(event,false));
    scene.addEventListener('pointerleave', () => { if (!press) rest(); });
    range.addEventListener('input', () => { committed = range.valueAsNumber; render(committed); });
    pictureMedia.addEventListener('change', rest);
    rest();
  }
}
