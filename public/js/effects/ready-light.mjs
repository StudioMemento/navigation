import './ready-electric.mjs';

// The same mask is shared by all banners. Make the sweep dormant off-screen.
const observer = new IntersectionObserver(entries => {
  for (const entry of entries) entry.target.toggleAttribute('data-glowing',entry.intersectionRatio >= .28);
}, {threshold:.28});
for (const card of document.querySelectorAll('.mm-ready-section .mm-ready')) observer.observe(card);
