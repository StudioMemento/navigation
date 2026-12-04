// The resting photograph remains in place until the first moving frame is decoded.
export function mountCardMotion() {
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const touch=matchMedia('(hover: none)');
  const cards=[...document.querySelectorAll('.home-card,.mm-ready')].filter(card=>card.querySelector('video[data-loop]'));
  if (!cards.length) return;
  const visible=new Set();
  const running=new Set();
  const videoOf=card=>card.querySelector('video[data-loop]');
  function update() {
    for (const card of cards) {
      const film=videoOf(card), home=card.classList.contains('home-card');
      const active=!home || card.dataset.active==='true';
      const interested=touch.matches || card.matches(':hover,:focus-visible') || (home && card.closest('.is-moving'));
      const play=active && interested && visible.has(card) && !document.hidden && !reduced.matches && !navigator.connection?.saveData;
      if (play && !running.has(film)) {
        running.add(film);
        if (!film.getAttribute('src')) film.src=film.dataset.loop;
        film.play().then(()=>{if(running.has(film))film.classList.add('is-playing');}).catch(()=>running.delete(film));
      } else if (!play && running.delete(film)) {
        film.classList.remove('is-playing');
        film.pause();
      }
    }
  }
  const observer=new IntersectionObserver(entries=>{
    for(const entry of entries) entry.isIntersecting?visible.add(entry.target):visible.delete(entry.target);
    update();
  });
  for (const card of cards) {
    observer.observe(card);
    for(const event of ['pointerenter','pointerleave','focusin','focusout']) card.addEventListener(event,()=>requestAnimationFrame(update));
    videoOf(card).addEventListener('error',()=>{running.delete(videoOf(card));videoOf(card).classList.remove('is-playing');});
  }
  for(const event of ['memento:slide-active','visibilitychange']) document.addEventListener(event,update);
  for(const query of [reduced,touch]) query.addEventListener('change',update);
  window.addEventListener('pageshow',update);
}
