import { icon as uiIcon } from '../../js/interface-icons.mjs';
import { catalogue } from './content.js';
import { media, serviceThumbnail } from './media.js';

const items = new Map([...catalogue.services, ...catalogue.bundles].map((item) => [item.id, item]));
export const getItem = (id) => items.get(id);
export const escape = (value) =>
  String(value ?? '').replace(
    /[&<>"']/g,
    (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char],
  );
export const icon = (name = 'caret-right') =>
  `<img class="chevron" src="assets/icons/${name}.svg" alt="" aria-hidden="true">`;
const sizes = {
  grid: '(max-width: 767px) 39vw, (max-width: 1023px) 23vw, (max-width: 1279px) 17vw, (min-width:1600px) and (min-aspect-ratio:21/10) 10vw, 15vw',
  slide:
    '(max-width:767px) 80vw, (max-width:1279px) 70vw, (min-width:1600px) and (min-aspect-ratio:21/10) 40vw, 60vw',
  detail:
    '(max-width:767px) 80vw, (max-width:1279px) 70vw, (min-width:1600px) and (min-aspect-ratio:21/10) 40vw, 60vw',
  thumbnail: '(max-width: 500px) 40px, 80px',
};
function image(photo, profile, { deferred = true, eager = false, className = '' } = {}) {
  const prefix = deferred ? 'data-' : '';
  return `<img class="${className}" ${profile === 'slide' ? `data-slider-art data-preview="${photo.preview}" ` : ''}${prefix}src="${photo.src}" ${prefix}srcset="${photo.srcset}" sizes="${sizes[profile]}" width="${photo.width}" height="${photo.height}" alt="" draggable="false" decoding="async" ${eager ? 'fetchpriority="high" loading="eager"' : 'loading="lazy"'}>`;
}
const copyLines = (lines, className) =>
  `<p class="${className}">${lines.map(line => `<span>${escape(line)}</span>`).join(' ')}</p>`;
export function dots(labels, attribute = 'data-dot') {
  return `<div class="carousel-dots">${labels.map((label, i) => `<button class="carousel-dot" ${attribute}="${i}" aria-label="${escape(label)}" aria-pressed="${i === 0}"><span></span></button>`).join('')}</div>`;
}
export function cover(item, index) {
  const bundle = item.kind === 'bundle';
  const photo = image(media(item.cover), 'slide', {
    deferred: !bundle || index !== 0,
    eager: bundle && index === 0,
    className: bundle ? 'bundle-visual' : 'slide-visual',
  });
  const titleTag = bundle ? 'h2' : 'span';
  const arrow = '<svg class="category-chevron" viewBox="0 0 14 24" fill="none" aria-hidden="true"><path d="m1 1 11 11L1 23" stroke="currentColor" stroke-width="1.4"/></svg>';
  const included = bundle ? `<ul class="bundle-includes" aria-label="Servizi inclusi">${item.slides[1].components.map(({id}) => `<li>${escape(getItem(id).title)}</li>`).join('')}</ul>` : '';
  const content = `${included}<div class="slide-caption"><${titleTag} class="slide-title mm-type">${escape(item.title)}</${titleTag}>
    ${copyLines(item.slides[0].copy,'slide-description')}</div>${arrow}`;
  return `<a ${bundle ? `id="percorso-${item.id}"` : ''} href="#${bundle ? 'bundle' : 'servizio'}/${item.id}" draggable="false" class="carousel-card showcase-card mm-tab${bundle ? ' bundle-board' : ''}" data-slide="${index}" data-item="${item.id}" aria-label="Scopri ${bundle ? 'il bundle ' : ''}${escape(item.title)}" tabindex="${index === 0 ? 0 : -1}"><div class="mm-slide-face">${photo}<span class="mm-slide-blur" aria-hidden="true"></span>${content}</div></a>`;
}
export function categories() {
  return catalogue.categories
    .map(
      (section) =>
        `<section id="${section.id}" class="category-section" style="--title-units:${section.titleUnits}" aria-labelledby="heading-${section.id}"><div class="category-heading"><h2 id="heading-${section.id}" class="spread-title mm-type" aria-label="${section.label}">${[...section.label].map((letter) => `<span aria-hidden="true">${letter === ' ' ? '&nbsp;' : escape(letter)}</span>`).join('')}</h2></div><div class="carousel service-carousel" id="carousel-${section.id}" role="region" aria-roledescription="carosello" aria-label="Servizi ${section.label}"><div class="carousel-stage">${section.featured.map((id, i) => cover(getItem(id), i)).join('')}</div></div><div class="carousel-controls" id="controls-${section.id}" role="group" aria-label="Servizi ${section.label}">${dots(section.featured.map((id) => getItem(id).title))}</div></section>`,
    )
    .join('');
}
export function grid(medium) {
  const matching = catalogue.categories
    .flatMap((s) => s.services)
    .map(getItem)
    .filter((item) => item.medium === medium);
  const label = medium === 'digital' ? 'Servizi digitali' : 'Servizi fisici';
  const custom=getItem('custom-'+medium);
  const prompt = medium === 'digital' ? 'Un progetto digitale fuori catalogo?' : 'Hai in mente un supporto fisico fuori catalogo?';
  const customTab=`<a class="custom-service mm-tab" href="#servizio/${custom.id}" data-service="${custom.id}"><span class="custom-face"><span class="custom-text"><strong class="mm-type">${escape(custom.title)}</strong><span>${prompt} Raccontacelo.</span></span><span class="custom-arrow">${uiIcon('right')}</span></span></a>`;
  const html = `<section class="catalogue-group" aria-labelledby="group-${medium}"><h3 id="group-${medium}" class="catalogue-divider mm-type">${label}</h3><div class="catalogue-page"><div class="service-grid">${matching.map((item) => `<a href="#servizio/${item.id}" class="service-card mm-tab" data-service="${item.id}" aria-label="Scopri ${escape(item.title)}">${image(serviceThumbnail(item.thumbnail || item.id), 'grid', { deferred: false, className: 'service-visual' })}<span class="service-copy"><span class="service-title mm-type">${escape(item.title)}</span></span><span class="service-action" aria-hidden="true"></span></a>`).join('')}</div>${customTab}</div></section>`;
  return { html, announcement: `${label}: ${matching.length} servizi` };
}
function answerCard(question, art, content, first=false, href='') {
  const tag=href?'a':'section';
  const link=href?' href="'+escape(href)+'"':'';
  return `<${tag} class="answer-frame mm-tab${href?' service-start':''}"${link}><div class="answer-face">
    ${image(media(art), 'detail', {deferred:false,eager:first,className:'answer-photo'})}
    <header class="detail-heading">${first ? '<button class="detail-close" type="button" data-close-detail aria-label="Chiudi dettaglio" autofocus><svg viewBox="0 0 20 20" aria-hidden="true"><path d="m1 1 18 18m0-18L1 19"/></svg></button>' : ''}
      <h2 class="detail-question mm-type">${question}</h2></header>
    <div class="answer-copy">${content}</div>
    ${href?`<span class="service-lead-arrow" aria-hidden="true">${uiIcon('right')}</span>`:''}
  </div></${tag}>`;
}

export function detail(item) {
  const [result,outputs,start]=item.slides;
  const first=copyLines(result.copy,'answer-lines');
  const second=outputs.components ? `<ul class="answer-list bundle-deliverables">${outputs.components.map(({id,role})=>`<li><a href="#servizio/${id}" data-component="${id}"><span>${escape(getItem(id).title)}</span><small>${escape(role)}</small></a></li>`).join('')}</ul>` :
    `<ul class="answer-list">${outputs.list.map(line=>`<li>${escape(line)}</li>`).join('')}</ul>`;
  const href = catalogue.config.startUrl + '?servizio=' + encodeURIComponent(item.title);
  const cta = answerCard('Ready to start?', start.image || item.cover, copyLines(start.copy,'answer-lines'), false, href);
  return answerCard('Cosa facciamo?', result.image || item.cover, first, true)
    + answerCard('Cosa ottieni?', outputs.image || item.cover, second)
    + cta;
}
