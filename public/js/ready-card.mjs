import { readyChevron } from './interface-icons.mjs';
const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sparkle = '<span class="mm-ready-media" aria-hidden="true"><img class="mm-ready-art" src="/ready-to-start/sparkle.webp" srcset="/ready-to-start/sparkle-672.webp 672w, /ready-to-start/sparkle-1344.webp 1344w, /ready-to-start/sparkle.webp 1680w" sizes="(max-width:767px) 80vw, (max-width:1279px) 70vw, (min-width:1600px) and (min-aspect-ratio:21/10) 40vw, 60vw" width="1680" height="720" alt="" loading="lazy" decoding="async"></span>';

export function contactEnding({section, id, href, footer, art=sparkle}) {
  return `<div class="mm-ending">
    <section class="mm-ready-section" id="${escape(section)}" aria-label="Contatti">
      <a class="mm-ready mm-tab" id="${escape(id)}" href="${escape(href)}">
        <div class="mm-ready-face">${art}${readyChevron(id)}<span class="mm-ready-label mm-type">READY TO START?</span></div>
      </a>
    </section>
    ${footer}
  </div>`;
}

export function readyCard({href='/start/', id='', copy=[], inDialog=false, art=sparkle} = {}) {
  const label = '<span class="mm-type"><span>READY TO</span> <span>START?</span></span>';
  const url = 'href="'+escape(href)+'"';
  const action = inDialog ? '<a class="mm-ready-action" '+url+'>'+label+'</a>' : '<span class="mm-ready-action">'+label+'</span>';
  const description = copy.length ? '<p class="mm-ready-copy">'+copy.map(line=>'<span>'+escape(line)+'</span>').join(' ')+'</p>' : '';
  const content = art + readyChevron(id || 'start') + description + action;
  const face = '<div class="mm-ready-face">'+content+'</div>';
  return inDialog ? '<section class="mm-ready mm-tab" aria-label="READY TO START?">'+face+'</section>' :
    '<a class="mm-ready mm-tab"'+(id?' id="'+escape(id)+'"':'')+' '+url+'>'+face+'</a>';
}
