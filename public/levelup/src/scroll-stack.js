// One document scroll pins the entire composition. Only the revealed card
// receives input. Before enhancement the content is an ordinary ordered list.
export function mountScrollStack(list) {
  const section = list.closest('.steps-section');
  const pin = section.querySelector('.steps-sticky');
  const heading = pin.querySelector('.section-heading');
  const slots = [...list.children];
  if (slots.length < 2 || !CSS.supports('position','sticky')) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce), (forced-colors: active)');
  const clamp = value => Math.max(0, Math.min(1, value));
  const last = slots.length - 1;
  let travel = 1, frame = 0, visible = false, active = 0;
  section.style.setProperty('--transitions', last);
  section.toggleAttribute('data-stack', true);

  function paint() {
    frame = 0;
    const progress = -section.getBoundingClientRect().top / travel;
    const arrivals = slots.map((_, index) => {
      if (!index) return 1;
      const t = clamp((progress - index + .79) / .77);
      return reduced.matches ? Number(t >= .5) : t * t * (3 - 2 * t);
    });
    let depth = 0;
    const previous = active;
    const hadFocus = slots[previous].contains(document.activeElement);
    active = arrivals.findLastIndex(value => value >= .54);
    for (let index = last; index >= 0; index--) {
      const slot = slots[index];
      const arrival = arrivals[index];
      slot.style.setProperty('--arrival', arrival.toFixed(4));
      slot.style.setProperty('--depth', depth.toFixed(4));
      slot.toggleAttribute('data-waiting', arrival === 0);
      if (slot.inert !== (index !== active)) slot.inert = index !== active;
      depth += arrival;
    }
    list.style.setProperty('--layers', (depth - 1).toFixed(4));
    if (previous !== active && hadFocus) {
      slots[active].querySelector('button').focus({preventScroll:true});
    }
  }
  function measure() {
    // Both dimensions come from layout so browser chrome, font loading and
    // orientation changes keep the same pin and release points.
    section.style.setProperty('--heading-height', heading.offsetHeight + 'px');
    travel = Math.max(1, (section.offsetHeight - pin.offsetHeight) / (last + .5));
    paint();
  }
  function schedule() {
    if (visible && !frame) frame = requestAnimationFrame(paint);
  }
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) paint();
  }, {rootMargin:'15% 0px'}).observe(section);
  const sizes = new ResizeObserver(measure);
  for (const element of [section, heading, pin]) sizes.observe(element);
  window.addEventListener('scroll', schedule, {passive:true});
  window.addEventListener('pageshow', measure);
  reduced.addEventListener('change', paint);
  list.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const direction = {ArrowDown:1,ArrowUp:-1,Tab:event.shiftKey ? -1 : 1}[event.key];
    const next = active + direction;
    if (!direction || next < 0 || next > last) return;
    event.preventDefault();
    window.scrollTo({top:window.scrollY + section.getBoundingClientRect().top + travel * next, behavior:'instant'});
    paint();
    slots[next].querySelector('button').focus({preventScroll:true});
  });
  measure();
}
