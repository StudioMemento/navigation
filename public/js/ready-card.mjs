const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const chevron = '<svg class="mm-ready-arrow" viewBox="0 0 14 26" fill="none" aria-hidden="true"><path d="m1 1 12 12L1 25" stroke="currentColor" stroke-width="1.35" stroke-linejoin="miter"/></svg>';
const sparkle = '<picture class="mm-ready-media"><source media="(prefers-reduced-motion: reduce)" srcset="/ready-to-start/matrix-r39-idle.webp"><img class="mm-ready-art" src="/ready-to-start/ready-to-start-matrix-1200.gif" width="1200" height="600" alt="" loading="lazy" decoding="async"></picture>';

export function readyCard({href='/start/', id='', copy=[], inDialog=false, art=sparkle} = {}) {
  const label = '<span class="mm-type">READY TO START ?</span>'+chevron;
  const url = 'href="'+escape(href)+'"';
  const action = inDialog ? '<a class="mm-ready-action" '+url+'>'+label+'</a>' : '<span class="mm-ready-action">'+label+'</span>';
  const description = copy.length ? '<p class="mm-ready-copy">'+copy.map(line=>'<span>'+escape(line)+'</span>').join(' ')+'</p>' : '';
  const content = art + description + action;
  const face = '<div class="mm-ready-face">'+content+'</div>';
  return inDialog ? '<section class="mm-ready mm-tab" aria-label="READY TO START ?">'+face+'</section>' :
    '<a class="mm-ready mm-tab"'+(id?' id="'+escape(id)+'"':'')+' '+url+'>'+face+'</a>';
}
