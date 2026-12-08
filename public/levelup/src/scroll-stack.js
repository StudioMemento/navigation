// The document supplies the scroll position. Only card transforms and opacity
// are interpolated, so the pinned heading never moves as the stack grows.
export function mountScrollStack(list) {
  const section = list.closest('.steps-section');
  const pin = section.querySelector('.steps-sticky');
  const heading = pin.querySelector('.section-heading');
  const slots = [...list.children];
  if (slots.length < 2 || !CSS.supports('position','sticky')) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce), (forced-colors: active)');
  const last = slots.length - 1;
  let travel = 1, frame = 0, visible = false, active = 0;
  let progress = 0, target = 0, previousTime = 0;
  section.style.setProperty('--transitions', last);
  section.toggleAttribute('data-stack', true);

  function readProgress() {
    return Math.max(0, Math.min(last, -section.getBoundingClientRect().top / travel));
  }
  function paint() {
    const previous = active;
    const hadFocus = slots[previous].contains(document.activeElement);
    let next = 0, depth = 0;
    for (let index = last; index >= 0; index--) {
      const t = index === 0 ? 1 : Math.max(0, Math.min(1, (progress - index + .88) / .86));
      const arrival = reduced.matches ? Number(t >= .5) : t*t*(3 - 2*t);
      if (arrival >= .5) next = Math.max(next, index);
      slots[index].style.setProperty('--arrival', arrival.toFixed(4));
      slots[index].style.setProperty('--depth', depth.toFixed(4));
      slots[index].toggleAttribute('data-waiting', arrival === 0);
      depth += arrival;
    }
    active = next;
    slots.forEach((slot,index) => { if (slot.inert !== (index !== active)) slot.inert = index !== active; });
    if (previous !== active && hadFocus) slots[active].querySelector('button').focus({preventScroll:true});
  }
  function tick(now) {
    frame = 0;
    const dt = previousTime ? Math.min(64, now - previousTime) : 16;
    previousTime = now;
    progress += (target - progress) * (1 - Math.exp(-dt / 108));
    if (Math.abs(target - progress) < .001 || reduced.matches) progress = target;
    paint();
    if (progress !== target && visible) frame = requestAnimationFrame(tick);
    else previousTime = 0;
  }
  function settle() {
    cancelAnimationFrame(frame);
    frame = previousTime = 0;
    target = progress = readProgress();
    paint();
  }
  function measure() {
    section.style.setProperty('--heading-height', heading.offsetHeight + 'px');
    travel = Math.max(1, (section.offsetHeight - pin.offsetHeight) / (last + .5));
    settle();
  }
  function schedule() {
    if (!visible) return;
    target = readProgress();
    if (!frame && progress !== target) frame = requestAnimationFrame(tick);
  }
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    settle();
  }, {rootMargin:'15% 0px'}).observe(section);
  const sizes = new ResizeObserver(measure);
  for (const element of [section, heading, pin]) sizes.observe(element);
  window.addEventListener('scroll', schedule, {passive:true});
  window.addEventListener('pageshow', measure);
  reduced.addEventListener('change', settle);
  list.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const direction = {ArrowDown:1,ArrowUp:-1,Tab:event.shiftKey ? -1 : 1}[event.key];
    const next = active + direction;
    if (!direction || next < 0 || next > last) return;
    event.preventDefault();
    window.scrollTo({top:window.scrollY + section.getBoundingClientRect().top + travel*next, behavior:'instant'});
    schedule();
  });
  measure();
}
