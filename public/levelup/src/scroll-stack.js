// The Focus preset follows document scroll. Sticky slots supply the pins and release together at the end of the list.
export function mountScrollStack(list) {
  const slots = [...list.children];
  const cards = slots.map(slot => slot.firstElementChild);
  const reduce = matchMedia('(prefers-reduced-motion: reduce), (forced-colors: active)');
  const clamp = value => Math.max(0,Math.min(1,value));
  let inView = false, frame = 0;

  function paint() {
    frame = 0;
    if (reduce.matches || !inView) return;
    const rects = slots.map(slot => slot.getBoundingClientRect());
    const pins = slots.map(slot => parseFloat(getComputedStyle(slot).top));
    const depths = slots.map(() => 0);
    for (let next = 1; next < slots.length; next++) {
      const start = pins[next-1] + rects[next-1].height;
      const cover = clamp((start - rects[next].top) / Math.max(1,start - pins[next]));
      for (let previous = 0; previous < next; previous++) depths[previous] += cover;
    }
    for (const [index,card] of cards.entries()) {
      const depth = depths[index];
      const scale = Math.max(.5,1 - depth * .1);
      card.style.transform = depth ? 'scale(' + scale.toFixed(4) + ')' : '';
      card.style.filter = depth ? 'blur(' + (depth*4).toFixed(2) + 'px) brightness(' + (.4 ** depth).toFixed(3) + ')' : '';
    }
  }
  function schedule() {
    if (!frame && inView && !reduce.matches) frame = requestAnimationFrame(paint);
  }
  function configure() {
    list.toggleAttribute('data-stack',!reduce.matches);
    if (reduce.matches) {
      cancelAnimationFrame(frame); frame = 0;
      for (const card of cards) {card.style.removeProperty('filter');card.style.removeProperty('transform');}
    } else schedule();
  }
  list.addEventListener('focusin',event => {
    if (reduce.matches || !event.target.matches(':focus-visible')) return;
    const index = slots.indexOf(event.target.closest('.step-slot'));
    if (index < 0 || !cards[index].style.filter) return;
    const flowTop = list.getBoundingClientRect().top + scrollY + slots.slice(0,index).reduce((sum,slot) => sum + slot.offsetHeight,0);
    window.scrollTo({top:flowTop - parseFloat(getComputedStyle(slots[index]).top) - 8,behavior:'instant'});
  });
  new IntersectionObserver(([entry]) => {inView=entry.isIntersecting;schedule();},{rootMargin:'15% 0px'}).observe(list);
  new ResizeObserver(schedule).observe(list);
  window.addEventListener('scroll',schedule,{passive:true});
  window.addEventListener('resize',schedule,{passive:true});
  window.addEventListener('pageshow',schedule);
  reduce.addEventListener('change',configure);
  configure();
}
