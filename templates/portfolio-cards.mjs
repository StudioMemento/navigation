import {domains} from '../public/projects/catalogue.js';
import {escapeHTML, coverPicture} from '../public/projects/media.js';
import {chevronMark,icon} from '../public/js/interface-icons.mjs';

const filterIcons = {all:'grid', web:'web', '3d':'cube', video:'film', visual:'aperture', design:'pen', branding:'brand'};

export function filtersMarkup() {
  return [['all','Tutti'], ...Object.entries(domains)].map(([id,label]) => `<button type="button" class="filter-chip" data-domain="${id}" aria-controls="project-grid" aria-pressed="${id === 'all'}">${icon(filterIcons[id])}<span>${label}</span></button>`).join('');
}

export function tileMarkup(project, eager) {
  const {id,title,layout,domains:tags} = project;
  return `<a class="project-tile ${layout} mm-tab" id="tile-${id}" href="/portfolio/${id}/" data-action="open-project" data-id="${id}" data-domains="${tags.join(' ')}" aria-label="Apri progetto ${escapeHTML(title)}" aria-describedby="domain-${id}" aria-haspopup="dialog" aria-controls="project-view">
    <span class="tile-frame"><span class="tile-visual">${coverPicture(project,eager)}</span></span>
    ${chevronMark('diagonal','tile-arrow')}
    <span class="tile-caption"><span class="tile-domains" id="domain-${id}">${tags.map(key=>domains[key]).join(' · ')}</span><span class="tile-name mm-type">${escapeHTML(title)}</span></span></a>`;
}
