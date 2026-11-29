const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const chevron = '<svg class="mm-ready-arrow" viewBox="0 0 14 26" fill="none" aria-hidden="true"><path d="m1 1 12 12L1 25" stroke="currentColor" stroke-width="1.35" stroke-linejoin="miter"/></svg>';

export function readyCard({href='/start/', id='', copy=[], inDialog=false} = {}) {
  const label = '<span class="mm-type">READY TO START ?</span>'+chevron;
  const url = 'href="'+escape(href)+'"';
  const action = inDialog ? '<a class="mm-ready-action" '+url+'>'+label+'</a>' : '<span class="mm-ready-action">'+label+'</span>';
  const description = copy.length ? '<p class="mm-ready-copy">'+copy.map(line=>'<span>'+escape(line)+'</span>').join(' ')+'</p>' : '';
  const content = '<img class="mm-ready-art" src="/ready-to-start/matrix-r35-1200.webp" srcset="/ready-to-start/matrix-r35-720.webp 720w, /ready-to-start/matrix-r35-1200.webp 1200w, /ready-to-start/matrix-r35-1774.webp 1774w" sizes="(max-width:767px) 80vw,(max-width:1279px) 70vw,(min-width:1600px) and (min-aspect-ratio:21/10) 40vw,60vw" width="1774" height="887" alt="" loading="lazy" decoding="async">'+description+action;
  const face = '<div class="mm-ready-face">'+content+'</div>';
  return inDialog ? '<section class="mm-ready mm-tab" aria-label="READY TO START ?">'+face+'</section>' :
    '<a class="mm-ready mm-tab"'+(id?' id="'+escape(id)+'"':'')+' '+url+'>'+face+'</a>';
}
