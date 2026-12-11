import './ready-electric.mjs';
import { MEDIA } from '../media.mjs';

const cards = document.querySelectorAll('.mm-ready-section .mm-ready');
const still = matchMedia(MEDIA.reducedMotion);
const observer = new IntersectionObserver(entries => {
  for (const entry of entries) entry.target.toggleAttribute('data-glowing', entry.isIntersecting);
}, {threshold:.28});

for (const card of cards) {
  observer.observe(card);
  function lightAt(event) {
    if (still.matches) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--heat-x', (100 * (event.clientX - rect.left) / rect.width).toFixed(1) + '%');
    card.style.setProperty('--heat-y', (100 * (event.clientY - rect.top) / rect.height).toFixed(1) + '%');
  }
  function rest() {
    card.style.removeProperty('--heat-x');
    card.style.removeProperty('--heat-y');
  }
  card.addEventListener('pointermove', lightAt, {passive:true});
  card.addEventListener('pointerdown', lightAt, {passive:true});
  card.addEventListener('pointerleave', rest);
  card.addEventListener('pointercancel', rest);
}
