import {domains} from './catalogue.js';
import {escapeHTML, coverPicture} from './media.js';
import {chevronMark} from '../js/interface-icons.mjs';

export function filtersMarkup() {
  const filters = [['all','Tutti'], ...Object.entries(domains)];
  return filters.map(([id,label]) => `<button type="button" class="mm-tab" data-domain="${id}" aria-controls="project-grid"
    ${id === 'all' ? 'aria-label="Tutte le categorie"' : ''} aria-pressed="${id === 'all'}">${label}</button>`).join('');
}

export function domainLabel(project) {
  return project.domains.map(id => domains[id]).join(' · ');
}

export function tileMarkup(project, eager) {
  const {id, title, layout, format} = project;
  return `<a class="project-tile ${layout} mm-tab" id="tile-${id}" href="#progetto/${id}" data-action="open-project"
    data-id="${id}" data-domains="${project.domains.join(' ')}" aria-label="Apri progetto ${escapeHTML(title)}" aria-describedby="domain-${id}" aria-haspopup="dialog" aria-controls="project-view">
    <span class="tile-frame"><span class="tile-visual">${coverPicture(project,eager)}</span></span>
    <span class="tile-domains" id="domain-${id}"><span>${domainLabel(project)}</span><small>${escapeHTML(format)}</small></span>
    <span class="tile-name mm-type">${escapeHTML(title)}</span>${chevronMark('right','tile-arrow')}</a>`;
}
