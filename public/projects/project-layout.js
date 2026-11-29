import { projectName, modulesFor } from './catalogue.js';
import { escapeHTML, photo, imageData } from './media.js';

export { escapeHTML };
const icons = {
  left:'m14 5-7 7 7 7', right:'m10 5 7 7-7 7', open:'M7 17 17 7M8 7h9v9', expand:'M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5',
  link:'m10 14 4-4m-5 2-2 2a3.5 3.5 0 0 0 5 5l3-3a3.5 3.5 0 0 0 0-5m0 1 2-2a3.5 3.5 0 0 0-5-5l-3 3a3.5 3.5 0 0 0 0 5',
  close:'M6 6l12 12M18 6 6 18', play:'m9 6 10 6-10 6Z', cube:'m12 2.5 8.5 4.9v9.2L12 21.5l-8.5-4.9V7.4Zm0 9.6 8.5-4.7M12 12.1 3.5 7.4M12 12.1v9.4',
};
export const icon = name => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[name]}"/></svg>`;

const unique = items => {
  const seen = new Set();
  return items.filter(item => item?.type === 'image' && item.src && !seen.has(item.src) && seen.add(item.src));
};

/**
 * Gallery of a case study: `gallery` when the project declares it; otherwise the images of its modules (renders,
 * sketches, prints…), and the overview when the modules hold fewer than five. The cover already opens the page in
 * the selector, so it is not repeated first.
 */
export function galleryFor(project) {
  if (Array.isArray(project.gallery) && project.gallery.length) return unique(project.gallery);
  const modules = unique(modulesFor(project).flatMap(module => module.items));
  return modules.length >= 5 ? modules : unique([...modules, ...(project.overview || []), { type: 'image', src: project.cover, alt: project.title }]);
}

const KIND = { web: 'Sito web', video: 'Video', model: 'Modello 3D' };
const START = { web: 'Avvia l’esperienza', video: 'Guarda il video', model: 'Esplora il modello' };

/** Prefer the authored player and use the project artwork when no live media is supplied. */
export function experienceFor(project) {
  const x = project.experience;
  if (x === false) return false;
  if (!x) {
    const poster = project.hero || project.cover;
    const link = imageData(poster)?.variants?.at(-1)?.src || poster;
    const kind = modulesFor(project).some(m => m.id === 'render') ? 'Render 3D' : modulesFor(project).some(m => m.id === 'foto') ? 'Fotografia' : 'Tavola';
    return {type:'image', poster, link, kind, ratio:16/9, start:'Ingrandisci la tavola', name:projectName(project)};
  }
  const poster = x.poster || project.cover;
  const link = x.url || x.embed || x.src;
  const ratio = x.ratio ? Number(String(x.ratio).split('/').reduce((a, b) => a / b)) : null;
  return { ...x, poster, link, ratio: Number.isFinite(ratio) && ratio > 0 ? ratio : null, kind: KIND[x.type], start: START[x.type], name: x.title || projectName(project) };
}

function galleryMarkup(project, items) {
  if (!items.length) return '';
  const name = escapeHTML(projectName(project));
  const copies = items.length === 1 ? 1 : Math.ceil(5 / items.length);
  const slides = Array.from({length:items.length * copies}, (_, slot) => {
    const index = slot % items.length, item = items[index];
    const preview = imageData(item.src)?.variants?.[0]?.src || item.thumb || item.src;
    return `<button class="gallery-slide mm-tab" data-photo="${index}" data-preview="${escapeHTML(preview)}" type="button" aria-label="Immagine ${index + 1} di ${items.length}">
      <span class="mm-slide-face cut-frame">${photo(item.src, {alt:item.alt || projectName(project), role:'stage', lazy:true})}</span></button>`;
  }).join('');
  const prints = items.map(item =>
    photo(item.src, {alt:'', role:'stage', className:'gallery-print', lazy:true})
  ).join('');
  const dots = items.length > 1 ? '<div class="gallery-dots" role="group" aria-label="Scegli un’immagine">' +
    items.map((_, i) => `<button type="button" data-dot="${i}" aria-pressed="${i === 0}" aria-label="Immagine ${i + 1}"></button>`).join('') + '</div>' : '';
  return `<section id="project-gallery" class="project-gallery" aria-label="Immagini di ${name}">
    <div class="gallery-carousel" aria-roledescription="carosello" role="region" aria-label="Immagini del progetto">
      <div class="carousel-stage"><div class="gallery-wings" aria-hidden="true">${slides}</div>
        <button type="button" class="gallery-front cut-frame mm-tab" data-slider-focus aria-label="Immagini di ${name}"${items.length === 1 ? ' disabled' : ''}>${prints}</button></div></div>${dots}</section>`;
}

function experienceMarkup(project) {
  const x = experienceFor(project);
  if (x === false) return '';
  const ratio = x.ratio ? ` style="--exp-ratio:${x.ratio.toFixed(4)}"` : '';
  return `<section class="experience-section content-width" id="project-experience" aria-label="Player di ${escapeHTML(x.name)}">
    <div class="experience-tools">
      <button class="experience-tool" type="button" data-action="experience-expand" aria-label="Espandi ${escapeHTML(x.name)}" title="Espandi">${icon('expand')}</button>
      <a class="experience-tool" href="${escapeHTML(x.link)}" target="_blank" rel="noopener noreferrer" aria-label="Apri ${escapeHTML(x.name)} in una nuova scheda" title="Apri in una nuova scheda">${icon('link')}</a>
    </div>
    <dialog class="experience-dialog" role="group" aria-label="${escapeHTML(x.name)}"><div class="board experience-board cut-frame mm-tab" data-type="${x.type}"${ratio} aria-label="${escapeHTML(x.name)} — ${escapeHTML(x.kind)}" role="group">
      <div class="experience-poster">${photo(x.poster, { role:'poster', eager:true })}</div>
      <div class="experience-stage"></div>
      <button class="experience-start" type="button" data-action="${x.type === 'image' ? 'experience-expand' : 'experience-start'}"><span class="experience-play">${icon(x.type === 'image' ? 'expand' : 'play')}</span><span class="experience-start-label">${escapeHTML(x.start)}</span></button>
      <p class="experience-status" role="status" hidden></p>
      <button class="experience-exit" type="button" data-action="experience-collapse" hidden aria-label="Riduci">${icon('close')}</button>
    </div></dialog>
  </section>`;
}

function visionMarkup(project, items) {
  if (!project.vision?.copy) return '';
  const image = project.vision.image || items.at(-1)?.src || project.cover;
  return `<section class="vision-section content-width cut-frame mm-tab" id="project-vision" aria-labelledby="vision-heading">
    ${photo(image, {role:'poster', className:'vision-image', lazy:true})}
    <div class="vision-body"><h3 id="vision-heading" class="gradient-text mm-type">VISION</h3>
    <p>${escapeHTML(project.vision.copy)}</p></div></section>`;
}

export function detailMarkup(project) {
  const items = galleryFor(project), name = escapeHTML(projectName(project));
  const heading = `<header class="project-heading content-width"><button type="button" class="project-close" data-action="close-project" aria-label="Chiudi il progetto" autofocus>${icon('close')}</button>
    <h2 id="selected-title" class="gradient-text mm-type" aria-label="${name}">${name}</h2></header>`;
  return heading + experienceMarkup(project) + galleryMarkup(project, items) + visionMarkup(project, items);
}
