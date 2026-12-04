import {domains, projectName} from './catalogue.js';
import {escapeHTML, photo, imageData} from './media.js';
const paths = {
  arrow:'m8 2 10 10L8 22',
  all:'M3 3h7v7H3Zm11 0h7v7h-7ZM3 14h7v7H3Zm11 0h7v7h-7Z',
  web:'M3 4h18v13H3ZM8 21h8m-4-4v4', '3d':'m12 2 9 5v10l-9 5-9-5V7Zm0 10 9-5M12 12 3 7m9 5v10',
  video:'M3 5h13v14H3Zm13 5 6-3v10l-6-3', visual:'M3 6h5l2-3h4l2 3h5v14H3Zm9 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8',
  design:'m4 17 13-13 4 4L8 21H4Zm10-10 4 4', branding:'M4 4h16v16H4ZM8 16V8l4 5 4-5v8',
};
export const icon = name => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[name]}"/></svg>`;

export function filtersMarkup() {
  return Object.entries(domains).map(([id,label]) => `<button class="discipline-filter" type="button" data-action="filter" data-domain="${id}" aria-controls="project-grid" aria-pressed="false" aria-label="Filtra per ${label}">${icon(id)}<span>${label}</span></button>`).join('');
}

export function tileMarkup(project, eager) {
  const role = project.layout === 'wide' ? 'wide' : 'tile';
  const image = photo(project.cover,{role,eager});
  const variants = project.squareCover && imageData(project.squareCover)?.variants;
  const art = variants ? `<picture><source media="(max-width:767px)" sizes="40vw" srcset="${variants.map(v=>v.src+' '+v.width+'w').join(', ')}">${image}</picture>` : image;
  return `<a class="project-tile ${project.layout || 'square'} mm-tab" aria-haspopup="dialog" aria-controls="project-view" href="#progetto/${project.id}" data-action="open-project" data-id="${project.id}" id="tile-${project.id}" aria-label="Apri ${escapeHTML(projectName(project))}, ${project.domains.map(id=>domains[id]).join(', ')}">
    <span class="tile-frame"><span class="tile-visual">${art}</span></span>
    <span class="tile-meta">
      <span class="tile-domains">${project.domains.map(id=>`<span>${domains[id]}</span>`).join('')}</span>
      <span class="tile-caption"><span class="tile-name mm-type">${escapeHTML(projectName(project))}</span>${['esperienze','cinematiche'].includes(project.category)?`<small>${escapeHTML(project.format)}</small>`:''}</span>
      <span class="tile-arrow">${icon('arrow')}</span>
    </span></a>`;
}

