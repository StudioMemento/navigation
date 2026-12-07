const escape = text => String(text).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const external = ' target="_blank" rel="noopener noreferrer"';
const corner = '<span class="open-chevron mm-ink-mark" aria-hidden="true"></span>';
const disclosure = '<span class="faq-chevron mm-ink-mark" aria-hidden="true"></span>';
const photos = '/start/assets';
const sizes = {
  primary: '(max-width:767px) 40vw, (max-width:1279px) 35vw, (min-width:1600px) and (min-aspect-ratio:21/10) 20vw, 30vw',
  social: '(max-width:767px) 40vw, (max-width:1023px) 35vw, (max-width:1279px) 17.5vw, (min-width:1600px) and (min-aspect-ratio:21/10) 10vw, 15vw',
  faq: '(max-width:599px) 80vw, (max-width:1279px) 40vw, (min-width:1600px) and (min-aspect-ratio:21/10) 23vw, 35vw',
  location: '(max-width:767px) 80vw, (max-width:1279px) 70vw, (min-width:1600px) and (min-aspect-ratio:21/10) 40vw, 60vw',
};
const photo = (name, width) => `${photos}/${name}-${width}.webp`;
const srcset = (name, widths) => widths.map(w => `${photo(name, w)} ${w}w`).join(', ');

function contactCard({id, image, url, label, access, primary = false}) {
  const file = 'contatti/vetro-' + image;
  const widths = primary ? [736, 1472] : [448, 896];
  const display = primary ? sizes.primary : sizes.social;
  const square = primary ? `<source media="(max-width:767px)" width="864" height="864" srcset="${srcset(file+'-square', [448,864])}" sizes="${display}">` : '';
  const text = image === 'email' ? escape(label).replace('@', '@<wbr>') : escape(label);
  return `<a class="contact-card ${primary?'email-card':'channel'} cut-frame mm-tab" data-mm-focus-photo id="${id}" href="${escape(url)}" aria-label="${escape(access)}"${primary?'':external}>
    <picture>${square}<img class="contact-photo" src="${photo(file,widths[0])}" srcset="${srcset(file,widths)}" sizes="${display}" width="${widths[1]}" height="${primary?widths[1]/2:widths[1]}" alt="" decoding="async"${primary?'':' loading="lazy"'}></picture>
    <span class="card-legibility" aria-hidden="true"></span><span class="contact-title mm-type"${image==='email'?' id="mm-email-project"':''}>${text}</span>${corner}</a>`;
}

function entrance(data) {
  return `<article class="location-card cut-frame mm-tab" aria-labelledby="location-title">
    <picture class="location-photo">
      <source media="(max-width:599px)" srcset="${srcset('ingresso/maniago-mobile',[600,1200])}" sizes="${sizes.location}" width="1200" height="801">
      <source media="(max-width:1099px)" srcset="${srcset('ingresso/maniago-tablet',[896,1792])}" sizes="${sizes.location}" width="1792" height="1024">
      <img src="${photo('ingresso/maniago-wide',1280)}" srcset="${srcset('ingresso/maniago-wide',[1280,2048])}" sizes="${sizes.location}" width="2048" height="812" alt="La vetrata con il marchio Memento all’ingresso dello studio in Piazza Trento a Maniago" loading="lazy" decoding="async">
    </picture>
    <div class="location-details">
      <address class="location-fact"><span class="fact-icon map-pin" aria-hidden="true"></span><strong>${escape(data.addressLine)}</strong><span>${escape(data.addressCity)}</span></address>
      <div class="location-fact"><span class="fact-icon clock" aria-hidden="true"></span><strong><time datetime="14:00">14:00</time> – <time datetime="18:00">18:00</time></strong><span>Lunedì – Venerdì</span></div>
    </div>
    <a class="location-link" id="mm-map-link" href="${escape(data.mapsUrl)}" aria-label="Apri ${escape(data.addressLine)}, Maniago in Google Maps"${external}><span class="map-label">Apri in Maps ${corner}</span></a>
  </article>`;
}

export function startPage(data) {
  const primary = [
    {id:'mm-email-studio',image:'email',url:'mailto:'+data.email,label:data.email,access:'Scrivi a '+data.email,primary:true},
    {id:'mm-phone-link',image:'telefono',url:'tel:'+data.phone,label:data.phoneLabel,access:'Chiama '+data.phoneLabel,primary:true}
  ];
  const channels = [
    {id:'mm-facebook-link',image:'facebook',url:data.facebookUrl,label:'Facebook',access:'Apri la pagina Facebook di Memento Studio'},
    {id:'mm-whatsapp-link',image:'whatsapp',url:'https://wa.me/'+data.whatsapp+'?text='+encodeURIComponent(data.whatsappMessage),label:'WhatsApp',access:'Scrivici su WhatsApp'},
    {id:'mm-instagram-link',image:'instagram',url:data.instagramUrl,label:'Instagram',access:'Apri il profilo Instagram di Memento Studio'},
    {id:'mm-fiverr-link',image:'fiverr',url:data.fiverrUrl,label:'Fiverr',access:'Apri il profilo Fiverr di Memento Studio'}
  ];
  const faqPhotos = data.questions.map((q,i) => `<img class="faq-photo${i===0?' is-active':''}" data-question="${escape(q.id)}" src="${photo('faq/sketch-'+q.image,512)}" srcset="${srcset('faq/sketch-'+q.image,[512,1080])}" sizes="${sizes.faq}" width="1080" height="1080" alt="" loading="lazy" decoding="async">`).join('');
  const questions = data.questions.map((q,i) => `<details class="faq-item" name="faq" id="faq-${escape(q.id)}"${i===0?' open':''}>
    <summary>${disclosure}<span>${escape(q.q)}</span></summary><p class="faq-answer">${escape(q.a)}</p></details>`).join('');
  return `<a class="skip-link" href="#contatti">Vai ai contatti</a>
    <main id="start"><header class="hero content-width" aria-labelledby="start-title"><h1 class="hero-title mm-type" id="start-title" lang="en"><span class="hero-line">LET’S WORK</span> <span class="hero-line">TOGETHER</span></h1></header>
      <section class="contact-section content-width" id="contatti" tabindex="-1" aria-labelledby="contact-title"><h2 class="mm-sr" id="contact-title">Contatti</h2>
        <div class="email-grid">${primary.map(contactCard).join('')}</div><nav class="channels" aria-label="Altri modi per contattarci">${channels.map(contactCard).join('')}</nav>
      </section>
      <section class="location-section content-width" aria-labelledby="location-title"><h2 class="fit-heading mm-type" id="location-title">SIAMO QUI</h2>${entrance(data)}</section>
      <section class="faq-section content-width" id="faq" aria-labelledby="faq-title"><div class="faq-panel cut-frame mm-tab">
        <div class="faq-visual" aria-hidden="true">${faqPhotos}</div><h2 class="faq-title mm-type" id="faq-title" lang="en">Frequently Asked Questions</h2><div class="faq-list">${questions}</div>
      </div></section>
      <footer class="explore-section content-width"><a class="explore-link mm-type" id="mm-explore" data-mm-ink-block href="${escape(data.hubUrl)}" aria-label="Continua il viaggio"><span class="explore-words"><span class="explore-line">CONTINUA</span> <span class="explore-line">IL VIAGGIO</span></span><span class="explore-chevron" aria-hidden="true"></span></a></footer>
    </main>`;
}
