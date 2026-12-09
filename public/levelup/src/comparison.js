export function mountComparisons(grid) {
  // At 0% the study is fully clipped. Native lazy loading may otherwise wait
  // for the first drag before it starts downloading that layer.
  function prepareStudy(scene) {
    const study = scene.querySelector('.comparison-before img');
    study.loading = 'eager';
    study.decode?.().catch(() => {});
  }
  const nearby = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      nearby.unobserve(entry.target);
      prepareStudy(entry.target);
    }
  }, {rootMargin:'700px 0px'}) : null;

  for (const range of grid.querySelectorAll('input[type="range"]')) {
    const scene = range.closest('.comparison');
    if (nearby) nearby.observe(scene);
    else prepareStudy(scene);
    let pointer = null;

    function paint(value) {
      range.value = value;
      scene.style.setProperty('--split', `${range.value}%`);
      range.setAttribute('aria-valuetext', `${range.value}% ${scene.dataset.before}, ${100 - range.valueAsNumber}% ${scene.dataset.after}`);
    }
    function paintPosition(event) {
      paint(Math.round(100 * (event.clientX - pointer.left) / pointer.width));
    }
    function move(event) {
      if (event.pointerId !== pointer.id) return;
      if (pointer.axis === 'pending') {
        const dx = Math.abs(event.clientX - pointer.x), dy = Math.abs(event.clientY - pointer.y);
        if (Math.max(dx,dy) < 5) return;
        pointer.axis = dx > dy ? 'horizontal' : 'vertical';
      }
      if (pointer.axis === 'horizontal') paintPosition(event);
    }
    function finish(event) {
      if (event.pointerId !== pointer.id) return;
      if (event.type !== 'pointerup') paint(pointer.initial);
      else if (pointer.axis !== 'vertical') paintPosition(event);
      scene.removeEventListener('pointermove', move);
      scene.removeEventListener('pointerup', finish);
      scene.removeEventListener('pointercancel', finish);
      scene.removeEventListener('lostpointercapture', finish);
      pointer = null;
      if (scene.hasPointerCapture(event.pointerId)) scene.releasePointerCapture(event.pointerId);
    }
    scene.addEventListener('pointerdown', event => {
      if (pointer || !event.isPrimary || event.button !== 0) return;
      const {left,width} = scene.getBoundingClientRect();
      const touch = event.pointerType === 'touch';
      pointer = {id:event.pointerId, x:event.clientX, y:event.clientY, left, width, initial:range.valueAsNumber, axis:touch ? 'pending' : 'horizontal'};
      scene.setPointerCapture(event.pointerId);
      if (!touch) {
        event.preventDefault();
        range.focus({preventScroll:true});
        paintPosition(event);
      }
      // A resting card has no move handler. Vertical touch gestures belong to the page.
      scene.addEventListener('pointermove', move);
      scene.addEventListener('pointerup', finish);
      scene.addEventListener('pointercancel', finish);
      scene.addEventListener('lostpointercapture', finish);
    });
    range.addEventListener('input', () => paint(range.valueAsNumber));
    paint(range.valueAsNumber);
  }
}
