import { readFile } from 'node:fs/promises';
import { PAGES } from './home-config.mjs';
import { iconTile } from './nav-icons.mjs';
import { tile, TILE_COLS, TILE_ROWS, TILE_PITCH } from '../public/js/effects/glyph-tile.mjs';

// The same traced alpha-vector shapes supply the masthead and the decorative margin pattern.
const source = await readFile(new URL('./glyphs.svg',import.meta.url),'utf8');
const symbols = [...source.matchAll(/<symbol id="letter-(\w)" viewBox="([^"]+)">([\s\S]*?)<\/symbol>/g)];
const glyphs = new Map(symbols.map(([,letter,box,shape]) => [letter,{box,shape}]));
const letters = [...'MEMENTO'];
const mark = letters.map(letter => {
  const {box,shape}=glyphs.get(letter);
  const [, ,w,h]=box.split(' ').map(Number);
  return `<svg class="mm-glyph" viewBox="${box}" style="--glyph-aspect:${(w/h).toFixed(7)}" aria-hidden="true" focusable="false">${shape}</svg>`;
}).join('');

export const pageScrollTargets = {services:'memento-catalogo', portfolio:'main', levelup:'levelup', start:'start', legal:'informazioni-legali', '404':'main'};

export function scrollCue(label, target, hidden=false) {
  return `<div class="mm-scrollbar" role="scrollbar" tabindex="0" aria-label="${label}" aria-controls="${target}" aria-orientation="vertical" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"${hidden?' hidden':''}><span class="mm-scrollbar-thumb" aria-hidden="true"></span></div>`;
}

// Recolour the original faceted icon through its luminance and preserve its alpha.
const navFilter = `<svg width="0" height="0" style="position:absolute;pointer-events:none" aria-hidden="true" focusable="false"><defs>
  <filter id="mm-nav-ember" color-interpolation-filters="sRGB">
    <feColorMatrix type="matrix" values=".213 .715 .072 0 0  .213 .715 .072 0 0  .213 .715 .072 0 0  0 0 0 1 0"/>
    <feComponentTransfer>
      <feFuncR type="table" tableValues=".29 .65 .91 1 1 1 1"/>
      <feFuncG type="table" tableValues=".058 .12 .23 .36 .50 .67 .91"/>
      <feFuncB type="table" tableValues=".012 .02 .026 .04 .09 .21 .62"/>
    </feComponentTransfer>
  </filter></defs></svg>`;

export function navigation(slug) {
  const home=slug==='home', missing=slug==='404';
  const items=PAGES.map(page=>{
    const current=(page.slug===slug||home&&page.slug==='studio')?' aria-current="'+(home?'location':'page')+'"':'';
    return `<a class="mm-link" href="/${page.slug}${page.slug==='portfolio'?'':'/'}" aria-label="${page.label}" title="${page.label}"${current}>${iconTile(page.id)}</a>`;
  }).join('');
  const cue = pageScrollTargets[slug] ? scrollCue('Scorri la pagina', pageScrollTargets[slug]) : '';
  // The gradual blur under the logotype and over the dock: five layers a side, each twice the blur of the one before.
  const blur = '<i></i>'.repeat(5);
  const bands = slug==='studio' ? '' : `<div class="mm-blur mm-blur-top" aria-hidden="true">${blur}</div><div class="mm-blur mm-blur-bottom" aria-hidden="true">${blur}</div>
  <div class="mm-focus mm-focus-top" aria-hidden="true"></div><div class="mm-focus mm-focus-bottom" aria-hidden="true"></div>`;
  const field = slug === 'studio' ? '' : '<div class="mm-glyph-field" aria-hidden="true"><canvas></canvas></div>';
  return `${field}<div class="mm-site-chrome">${navFilter}${bands}<header class="mm-header"><a class="mm-brand" href="${home||missing||slug==='legal'?'/':'/#'+slug}" aria-label="Memento — torna alla home"><span class="mm-letter-row">${mark}</span></a></header>
  <nav class="mm-dock" aria-label="Navigazione principale">${items}</nav></div>${cue}`;
}

// The wall at rest: the tile of glyph-tile.mjs, in grey. The live field lights the same letters.
export function glyphField(fill=2/3) {
  const inset=(1-fill)*TILE_PITCH/2, size=TILE_PITCH*fill;
  const uses=tile.chars.map(({col,row,char,opacity})=>`<use href="#letter-${char}" x="${col*TILE_PITCH+inset}" y="${row*TILE_PITCH+inset}" width="${size}" height="${size}" opacity="${opacity.toFixed(3)}"/>`);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${TILE_COLS*TILE_PITCH}" height="${TILE_ROWS*TILE_PITCH}" viewBox="0 0 ${TILE_COLS*TILE_PITCH} ${TILE_ROWS*TILE_PITCH}"><defs>${symbols.map(m=>m[0]).join('')}</defs><g fill="#b9b2a8">${uses.join('')}</g></svg>`;
}

// Five reusable vectors in four inks, rasterized once by the field at device resolution:
// two warm rows for what the pointer touches, two greys for the wall on its own.
export function glyphAtlas(coverage=2/3) {
  const size=12*coverage, inset=(12-size)/2;
  const rows = ['#ff7950', '#ffa074', '#9c958c', '#ebe6de'].map((fill, row) => {
    const shapes = [...glyphs.keys()].map((key, index) => `<use href="#letter-${key}" x="${index*12+inset}" y="${row*12+inset}" width="${size}" height="${size}"/>`);
    return `<g fill="${fill}">${shapes.join('')}</g>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="384" viewBox="0 0 60 48"><defs>${symbols.map(match=>match[0]).join('')}</defs>${rows.join('')}</svg>`;
}
