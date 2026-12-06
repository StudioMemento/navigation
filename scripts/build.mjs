import { sharedLegal, homeFiscal } from '../templates/legal.mjs';
import { servicesLegal } from '../templates/services-legal.mjs';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { navigation, scrollCue, glyphField, glyphAtlas } from '../templates/navigation.mjs';
import { homeTitle, homeTypeDefs } from '../templates/home-type.mjs';
import { PAGES } from '../templates/home-config.mjs';
import { readyCard, contactEnding } from '../public/js/ready-card.mjs';
import { startPage } from '../templates/start.mjs';
import { catalogue } from '../public/services/src/content.js';
import { boards, dots, categories, grid } from '../public/services/src/render.js';
import { sharpChevronPath } from '../public/js/interface-icons.mjs';
import { benefitMarkup } from '../public/levelup/src/benefit-markup.js';
import { visionMarkup } from '../public/levelup/src/vision-markup.js';
import { benefits, experiences, steps } from '../public/levelup/src/content.js';
import { campaignSources, campaignSizes } from '../public/js/campaign-images.mjs';

import { facetTexture } from '../templates/facet-texture.mjs';

const root=new URL('../',import.meta.url);
const read=file=>readFile(new URL(file,root),'utf8');
const readJSON=async file=>JSON.parse(await read(file));
const generalLegal = sharedLegal();
async function output(file,html) {
  const target=new URL('public/'+file,root);
  await mkdir(new URL('./',target),{recursive:true});
  if (['services/index.html','start/index.html','levelup/index.html'].includes(file)) html=html.replace('<head>','<head><base href="/'+file.split('/')[0]+'/">');
  if (['start/index.html','portfolio.html','404.html'].includes(file)) html=html.replace('</body>',generalLegal.footer+generalLegal.dialog+'</body>');
  if (file==='index.html' && homeFiscal) html=html.replace('</main>','</main><small class="home-fiscal">'+homeFiscal+'</small>');
  await writeFile(target,html.trim()+'\n');
}
const site=await readJSON('templates/site.json');
const escape=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const meta=(slug)=>site.sections.find(page=>page.slug===slug)||site.home;
const canonical=slug=>site.origin+(slug==='home'?'/':slug==='portfolio'?'/portfolio':'/'+slug+'/');
const favicon='<link rel="icon" href="/favicon.svg?v=32" type="image/svg+xml">';
const documentInput='<script src="/js/document-input.js"></script>';
// Opening a page, the surfaces appear as one front of glyphs reaches them. Set to false to open them at once.
const INTRO=true;
const introOf=slug=>INTRO && ['home','services','projects','levelup','start'].includes(slug) ? ' data-mm-intro' : '';
function sharedHead(slug) {
  const key=slug==='projects'?'portfolio':slug;
  const url=canonical(key),page=meta(key);
  const campaignImage = {
    home: '/master/home/home-studio.png',
    levelup: '/master/levelup/discipline/domain-visual.png',
    start: '/master/start/start-ingresso.png'
  }[slug];
  const sharingImage = campaignImage ? site.origin + campaignImage : site.sharingImage;
  return `<link rel="canonical" href="${url}"><meta property="og:type" content="website"><meta property="og:site_name" content="Memento Design Studio">
  <meta property="og:title" content="${escape(page.title)}"><meta property="og:description" content="${escape(page.description)}"><meta property="og:url" content="${url}">
  <meta property="og:image" content="${escape(sharingImage)}"><meta name="twitter:card" content="summary_large_image">
  ${favicon}<link rel="preload" as="font" type="font/woff2" crossorigin href="/assets/fonts/InterVariable.woff2">
  ${documentInput}<link rel="stylesheet" href="/site.css?r=61"><link rel="stylesheet" href="/visuals.css?r=61-bg54"><script type="module" src="/js/site.mjs?r=61-bg54"></script>`;
}
function frame(slug,body,css,js,head='') {
  const page=meta(slug);
  return `<!doctype html><html lang="it" data-memento-native="${slug}"${introOf(slug)}><head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><meta name="theme-color" content="#090909">
  <title>${escape(page.title)}</title><meta name="description" content="${escape(page.description)}">
  ${head}<link rel="stylesheet" href="${css}">${sharedHead(slug)}<script type="module" src="${js}"></script></head><body>${navigation(slug)}${body}</body></html>`;
}
function homeCard(page,i) {
  const base = '/master/home/home-'+page.slug;
  const srcset = campaignSources(base+'.png',1774);
  const portraitSource = (crop, width, height, media) => {
    const sources = campaignSources(base+'-'+crop+'.png',width);
    return `<source media="${media}" width="${width}" height="${height}" sizes="${campaignSizes}" data-srcset="${sources}"${i ? '' : ` srcset="${sources}"`}>`;
  };
  const gradients = ['rim','echo'].map(id => `<radialGradient id="${id}-${page.slug}" data-light="${id}" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="1" href="#home-edge-light"/>`).join('');
  return `<a class="home-card mm-tab" href="/${page.slug}${page.slug==='portfolio'?'':'/'}" draggable="false" aria-label="Apri ${page.label}" data-page="${page.slug}"${i?' hidden':''}>
    <span class="mm-slide-face">
      <picture>${portraitSource('tablet',1242,1150,'(min-width:600px) and (max-aspect-ratio:25/27)')}
      ${portraitSource('mobile',1120,1400,'(max-aspect-ratio:25/27)')}
      <img data-slider-art data-preview="${base}-480.webp" data-src="${base}.png" data-srcset="${srcset}" sizes="${campaignSizes}" ${i?'':`src="${base}.png" srcset="${srcset}" fetchpriority="high"`} alt="${escape(page.alt)}" width="1774" height="887" decoding="async" draggable="false"></picture>
      <span class="home-side-art" aria-hidden="true"></span>
    </span>
    <svg class="home-wing-rim" aria-hidden="true" focusable="false" preserveAspectRatio="none"><use href="#edge-${page.slug}" fill="none" stroke-width="1"/></svg>
    <div class="home-front"><span class="home-rim" aria-hidden="true"></span>${homeTitle(page)}</div>
    <span class="home-edging" aria-hidden="true"><svg class="home-glint" aria-hidden="true" focusable="false" preserveAspectRatio="none">
      <defs>${gradients}<path id="edge-${page.slug}" data-edge-path/></defs>
      <g fill="none" stroke="url(#rim-${page.slug})" stroke-linejoin="round">
        <use href="#edge-${page.slug}" stroke-width="8" opacity=".08"/><use href="#edge-${page.slug}" stroke-width="4" opacity=".19"/><use href="#edge-${page.slug}" stroke-width="1.7" opacity=".94"/>
      </g><use href="#edge-${page.slug}" fill="none" stroke="url(#echo-${page.slug})" stroke-width="1.3" opacity=".60"/>
    </svg></span>
  </a>`;
}
function arrow(id,label,path) {
  return `<button type="button" class="home-arrow" data-no-swipe id="${id}" aria-label="${label}" hidden><svg viewBox="0 0 64 32" aria-hidden="true" focusable="false"><defs>
    <linearGradient id="metal-${id}" gradientUnits="userSpaceOnUse" x1="2" y1="25" x2="58" y2="4"><stop stop-color="#b95335"/><stop offset=".22" stop-color="#ff8b57"/><stop offset=".42" stop-color="#fff0d3"/><stop offset=".51" stop-color="#ffbe87"/><stop offset=".76" stop-color="#e56d46"/><stop offset="1" stop-color="#ffc294"/></linearGradient></defs>
    <path d="${path}" fill="currentColor"/><path class="home-arrow-light" d="${path}" fill="url(#metal-${id})"/></svg></button>`;
}
await output('navigation/glyph-field.svg',glyphField());
await output('navigation/glyph-atlas.svg',glyphAtlas());
await output('navigation/home-glyph-field.svg',glyphField(.80));
await output('navigation/home-glyph-atlas.svg',glyphAtlas(.80));
await output('navigation/type-facets.svg',facetTexture());
await output('index.html',frame('home',`<main id="hub" aria-label="Esplora Memento" aria-roledescription="carosello" tabindex="-1"><h1 class="mm-sr">${escape(site.home.heading)}</h1>
${homeTypeDefs()}<div id="home-viewport"><div id="scene">${PAGES.map(homeCard).join('\n')}</div></div>${arrow('previous','Sezione precedente',sharpChevronPath)}${arrow('next','Sezione successiva','M0 0 32 32 64 0 54 5.5 32 25.5 10 5.5Z')}
<p id="home-status" class="mm-sr" aria-live="polite" aria-atomic="true"></p></main>`,'/home.css?r=62','/js/home.mjs?r=61'));
// The supplied V7 build resolves its models, workers and WASM relative to its hashed JS modules.
const studioEntry = (await read('templates/studio.html')).replaceAll('./assets/', '/studio/app/assets/');
const studioBody = studioEntry.match(/<main\b[\s\S]*?<\/main>/)[0];
const studioStyle = studioEntry.match(/rel="stylesheet"[^>]*href="([^"]+)"/)[1];
const studioScript = studioEntry.match(/type="module"[^>]*src="([^"]+)"/)[1];
await output('studio/index.html',frame('studio',studioBody,studioStyle,studioScript));
const contact = await readJSON('templates/start.json');
await output('start/index.html',frame('start',startPage(contact),'./styles.css','./start.js'));
const cta = (section,id,href) => `<section class="mm-ready-section" id="${section}">${readyCard({id,href})}</section>`;
function populate(html,id,content) {
  const slot = new RegExp('(<(?:div|nav)\\b[^>]*\\bid="'+id+'"[^>]*>)(\\s*</(?:div|nav)>)');
  if(!slot.test(html))throw Error('Missing slot '+id);
  return html.replace(slot,(_,open,close)=>open+content+close);
}
for(const slug of ['services','projects','levelup']) {
  let html=(await read('templates/'+slug+'.html')).replace('<!--global-head-->',sharedHead(slug)).replace('<!--navigation-->',navigation(slug==='projects'?'portfolio':slug))
    .replace(`data-memento-native="${slug}">`,`data-memento-native="${slug}"${introOf(slug)}>`);
  if(slug==='services'){
    const legal = servicesLegal(contact);
    html=html.replace('<!--detail-scroll-cue-->',scrollCue('Scorri il dettaglio','service-detail'))
      .replace('<!--services-ending-->',contactEnding({section:'finale',id:'start-link',href:catalogue.config.startUrl,footer:legal.footer}))
      .replace('<!--services-legal-dialog-->',legal.dialog);
    for(const [id,body] of Object.entries({
      'bundle-boards':boards(catalogue.bundles,'bundle-boards'),
      'bundle-controls':dots(catalogue.bundles.map(item=>item.title)),
      'category-sections':categories(), 'catalogue-groups':grid('digital').html+grid('physical').html
    }))html=populate(html,id,body);
  }
  if(slug==='projects'){
    html=html.replace('<!--projects-cta-->',cta('projects-contact','projects-start','/start/'));
  }
  if(slug==='levelup'){
    const ready = '/master/levelup/cta/ready.png';
    const art = `<span class="mm-ready-media" aria-hidden="true"><img class="mm-ready-art" src="${ready}" srcset="${campaignSources(ready,1911)}" sizes="${campaignSizes}" width="1911" height="819" alt="" loading="lazy" decoding="async"></span>`;
    html=html.replace('<!--domain-master-->',benefits[0].asset)
      .replace('<!--domain-sources-->',campaignSources(benefits[0].asset,1911)).replaceAll('<!--campaign-sizes-->',campaignSizes)
      .replace('<!--demo-poster-->',experiences[0].asset).replace('<!--demo-sources-->',campaignSources(experiences[0].asset,1536))
      .replace('<div class="carousel-stage"></div>','<div class="carousel-stage">'+benefitMarkup()+'</div>')
      .replace('<!--levelup-visions-->',visionMarkup())
      .replace('<!--levelup-steps-->',steps.map(step=>`<li><strong>${escape(step.title)}</strong> ${escape(step.lead)}</li>`).join(''))
      .replace('<!--levelup-cta-->',contactEnding({section:'contatto',id:'contact-link',href:'/start/?from=levelup',footer:generalLegal.footer,art}))
      .replace('</body>',generalLegal.dialog+'</body>');
  }
  await output(slug==='projects'?'portfolio.html':slug+'/index.html',html);
}
function historicDestination(path) {
  const [,type,id]=path.split('/');
  if(type==='richiesta')return '/services/#levelup';
  return '/services/#'+type+'/'+id;
}
const oldPaths=[
  ...catalogue.services.map(item=>'services/servizio/'+item.id),
  ...catalogue.bundles.map(item=>'services/bundle/'+item.id),
  'services/richiesta'
];
for(const path of oldPaths) {
  const dest=historicDestination(path);
  await output(path+'/index.html',`<!doctype html><html lang="it" data-memento-native="redirect"><head><meta charset="utf-8"><meta name="theme-color" content="#090909"><link rel="stylesheet" href="/site.css?r=61"><title>Memento</title>${favicon}<link rel="canonical" href="${site.origin+dest}"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url=${dest}">${documentInput}<script src="/js/redirect.js" data-destination="${dest}"></script></head><body><a href="${dest}">Apri la pagina</a></body></html>`);
}
await output('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+['home',...PAGES.map(p=>p.slug)].map(s=>'<url><loc>'+canonical(s)+'</loc></url>').join('')+'</urlset>');
await output('robots.txt','User-agent: *\nAllow: /\nSitemap: '+site.origin+'/sitemap.xml');
// The 404: the number written by the wall of glyphs, and a card with the way back to every section.
const exits=[{slug:'',label:'Home'},...PAGES].map(page=>`<a href="/${page.slug?page.slug+(page.slug==='portfolio'?'':'/'):''}">${escape(page.label)}</a>`).join('');
await output('404.html',`<!doctype html><html lang="it" data-memento-native="404"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><meta name="theme-color" content="#090909"><meta name="robots" content="noindex"><title>Pagina non trovata — Memento</title>
  ${favicon}<link rel="preload" as="font" type="font/woff2" crossorigin href="/assets/fonts/InterVariable.woff2">${documentInput}<link rel="stylesheet" href="/site.css?r=61"><link rel="stylesheet" href="/visuals.css?r=61-bg54"><script type="module" src="/js/site.mjs?r=61-bg54"></script><script type="module" src="/js/missing.mjs"></script></head><body>${navigation('404')}
  <main class="mm-missing" id="main"><h1 class="mm-sr">Pagina non trovata (errore 404)</h1><canvas class="mm-missing-code" aria-hidden="true"></canvas>
  <section class="mm-missing-card mm-tab" aria-labelledby="missing-title"><h2 class="mm-type" id="missing-title">Questa pagina non esiste.</h2>
  <p>Forse si è spostata, o il link non è più valido. Riparti da qui:</p><nav class="mm-missing-links" aria-label="Sezioni del sito">${exits}</nav></section></main></body></html>`);
const revision = (await readJSON('package.json')).version.split('.')[0];
console.log(`Memento R${revision} · Home + ${PAGES.length} sezioni · ${catalogue.services.length} servizi, ${catalogue.bundles.length} bundle · Portfolio vuoto.`);
