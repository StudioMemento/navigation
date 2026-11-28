import { readFile } from 'node:fs/promises';

const favicon = await readFile(new URL('../public/favicon.svg', import.meta.url), 'utf8');
const monogram = favicon.match(/<(?:path|polygon)\b[^>]*\/>/g).join('').replaceAll(' class="cls-1"', '');

// The symbols share the chamfered terminals and optical weight of the monogram.
const symbols = {
  services:'<path d="m13.6 10.4-1.9-1.9H9.2l-5 5v2.8l3.4 3.4h2.8l3.2-3.2"/><path d="m10.4 13.6 1.9 1.9h2.5l5-5V7.7l-3.4-3.4h-2.8l-3.2 3.2"/>',
  projects:'<path d="M2.5 7.3 4.1 5.7h5.5l2 2.1h8.1l1.8 1.8v7.3l-1.9 1.8h-15l-2.1-2.1z"/><path d="M3 10.5h17.9"/>',
  levelup:'<path d="M10 3.1h3.5l.5.5V10h6.4l.5.5V14H14v6.4l-.5.5H10V14H3.6l-.5-.5V10H10z"/>',
  start:'<path d="m9.7 4.4 2.45 5.3 5.2 2.65-5.2 2.5-2.45 5.5-2.45-5.5-5.2-2.5 5.2-2.65z"/><path d="m18.8 2.6 1.04 2.4 2.35 1.05-2.35 1.08-1.04 2.36-1.08-2.36-2.31-1.08L17.72 5z"/>'
};

export function iconTile(id) {
  const brand = id==='memento';
  if (!brand && !symbols[id]) throw new TypeError('Unknown navigation icon '+id);
  const view = brand ? '34.85 45.48 150 150' : '0 0 24 24';
  const drawing = brand ? monogram : '<g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" stroke-miterlimit="3">'+symbols[id]+'</g>';
  return '<span class="mm-tile" aria-hidden="true"><svg class="mm-nav-icon" viewBox="'+view+'" focusable="false">'+drawing+'</svg></span>';
}
