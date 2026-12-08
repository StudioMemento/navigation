import { campaignPicture } from './campaign-images.mjs';
import { readyChevron } from './interface-icons.mjs';
const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const readyArt = `<span class="mm-ready-media" aria-hidden="true">${campaignPicture('ready','class="mm-ready-art" width="1920" height="640" alt="" loading="lazy" decoding="async"')}</span>`;
const bannerArt = `<span class="mm-ready-media" aria-hidden="true"><img class="mm-ready-art" src="/assets/ready/graphite-amber.webp" srcset="/assets/ready/graphite-amber-800.webp 800w, /assets/ready/graphite-amber-1280.webp 1280w, /assets/ready/graphite-amber.webp 1942w" sizes="(max-width:767px) 80vw, (max-width:1279px) 70vw, (min-width:1600px) and (min-aspect-ratio:21/10) 40vw, 60vw" width="1942" height="809" alt="" loading="lazy" decoding="async"></span>`;
const electricEdge = '<canvas class="mm-ready-electric" aria-hidden="true"></canvas>';

const bannerChevron = '<span class="mm-ready-corner mm-ink-mark" aria-hidden="true"></span>';

export function contactEnding({section, id, href, footer, art=bannerArt}) {
  return `<div class="mm-ending">
    <section class="mm-ready-section" id="${escape(section)}" aria-label="Contatti">
      <a class="mm-ready mm-tab" id="${escape(id)}" href="${escape(href)}">
        <div class="mm-ready-face">${art}${bannerChevron}<span class="mm-ready-label mm-type">READY TO START?</span></div>${electricEdge}
      </a>
    </section>
    ${footer}
  </div>`;
}

export function readyCard({href='/start/', id='', copy=[], inDialog=false, art=inDialog ? readyArt : bannerArt} = {}) {
  const label = '<span class="mm-type"><span>READY TO</span> <span>START?</span></span>';
  const url = 'href="'+escape(href)+'"';
  const action = inDialog ? '<a class="mm-ready-action" '+url+'>'+label+'</a>' : '<span class="mm-ready-action">'+label+'</span>';
  const description = copy.length ? '<p class="mm-ready-copy">'+copy.map(line=>'<span>'+escape(line)+'</span>').join(' ')+'</p>' : '';
  const content = art + (inDialog ? readyChevron(id || 'start') : bannerChevron) + description + action;
  const face = '<div class="mm-ready-face">'+content+'</div>';
  return inDialog ? '<section class="mm-ready mm-tab" aria-label="READY TO START?">'+face+'</section>' :
    '<a class="mm-ready mm-tab"'+(id?' id="'+escape(id)+'"':'')+' '+url+'>'+face+electricEdge+'</a>';
}
