import { projectName, modulesFor } from './catalogue.js';
import { escapeHTML, photo, imageData } from './media.js';

import { icon } from '../js/interface-icons.mjs';

export { escapeHTML, icon };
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

const KIND = { web: 'Sito web', video: 'Video', model: 'Modello 3D', pdf: 'PDF' };
const START = { web: 'Avvia l’esperienza', video: 'Guarda il video', model: 'Esplora il modello', pdf: 'Sfoglia il PDF' };

/** Prefer the authored player and use the project artwork when no live media is supplied. */
export function experienceFor(project, index = 0) {
  const x = index > 0 ? project.alternateExperiences?.[index - 1] || project.experience : project.experience;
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
  const slides = items.map((item, index) => {
    const data = imageData(item.src);
    const preview = data?.variants?.[0]?.src || item.src;
    const full = photo(item.src, {alt:item.alt || projectName(project), role:'gallery', className:'gallery-photo', lazy:true, preview});
    const matchesFrame = data && Math.abs(data.width / data.height - 16 / 9) < .005;
    const mat = matchesFrame ? '' : `<span class="gallery-mat" aria-hidden="true"><img data-src="${escapeHTML(preview)}" alt="" fetchpriority="low" decoding="async" draggable="false"></span>`;
    return `<button type="button" class="gallery-slide mm-tab" aria-label="Immagine ${index + 1} di ${items.length}: ${escapeHTML(item.alt || projectName(project))}" data-photo="${index}">
      <span class="mm-slide-face cut-frame">${mat}${full}<span class="mm-slide-blur" aria-hidden="true"></span></span></button>`;
  }).join('');
  const dots = items.length > 1 ? '<div class="gallery-dots" role="group" aria-label="Scegli un’immagine">' +
    items.map((_, i) => `<button type="button" data-dot="${i}" aria-pressed="${i === 0}" aria-label="Immagine ${i + 1}"></button>`).join('') + '</div>' : '';
  return `<section id="project-gallery" class="project-gallery" aria-label="Immagini di ${name}">
    <div class="gallery-carousel" role="region" aria-roledescription="carosello" aria-label="Immagini del progetto">
      <div class="carousel-stage">${slides}</div></div>${dots}</section>`;
}

export function experienceMarkup(project, index = 0) {
  const x = experienceFor(project, index);
  if (x === false) return '';
  const ratio = x.ratio ? ` style="--exp-ratio:${x.ratio.toFixed(4)}"` : '';
  const picker = project.alternateExperiences?.length ? `<label class="experience-picker"><span class="sr-only">Scegli il contenuto del player</span>
      <select data-experience-choice>${[project.experience, ...project.alternateExperiences].map((item, i) =>
        `<option value="${i}"${i === index ? ' selected' : ''}>${escapeHTML(item.title || projectName(project))}</option>`).join('')}</select>
      ${icon('right')}</label>` : '';
  return `<section class="experience-section content-width" id="project-experience" aria-label="Player di ${escapeHTML(x.name)}">
    <div class="experience-tools">${picker}
      <button class="experience-tool" type="button" data-action="experience-expand" aria-label="Espandi ${escapeHTML(x.name)}" title="Espandi">${icon('expand')}</button>
      <a class="experience-tool" href="${escapeHTML(x.link)}" target="_blank" rel="noopener noreferrer" aria-label="Apri ${escapeHTML(x.name)} in una nuova scheda" title="Apri in una nuova scheda">${icon('link')}</a>
    </div>
    <dialog class="experience-dialog" role="group" aria-label="${escapeHTML(x.name)}"><div class="board experience-board cut-frame mm-tab" data-type="${x.type}"${ratio} aria-label="${escapeHTML(x.name)} — ${escapeHTML(x.kind)}" role="group">
      <div class="experience-poster">${photo(x.poster, { role:'poster', eager:true })}</div>
      <div class="experience-stage"></div>
      <button class="experience-start" type="button" data-action="${x.type === 'image' ? 'experience-expand' : 'experience-start'}"><span class="experience-play">${icon(({image:'expand', pdf:'book', model:'cube'})[x.type] || 'play')}</span><span class="experience-start-label">${escapeHTML(x.start)}</span></button>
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
