const escape = text => String(text).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const icon = name => `<span class="icon ${name}" aria-hidden="true"></span>`;
const chevron = '<svg class="inline-chevron" viewBox="0 0 14 24" fill="none" aria-hidden="true"><path d="m1 1 11 11L1 23" stroke="currentColor" stroke-width="1.4"/></svg>';
const shade = '<span class="card-legibility" aria-hidden="true"></span>';
const external = ' target="_blank" rel="noopener noreferrer"';
function art(name, cls='', question='') {
  const landscape = name.startsWith('email-') || !!question;
  const width = landscape ? 1536 : name==='channel-facebook' ? 1024 : 1254;
  const sizes = question ? '(max-width:767px) 58vw, 36vw' : '(max-width:767px) 39vw, (max-width:1279px) 35vw, 30vw';
  const path = 'assets/matrix/'+name;
  return `<img class="${cls}" ${question ? 'data-question="'+escape(question)+'"' : ''} src="${path}.webp" srcset="${path}-640.webp 640w, ${path}.webp ${width}w" sizes="${sizes}" width="${width}" height="${landscape ? 1024 : width}" alt="" loading="lazy" decoding="async">`;
}

export function startPage(data) {
  const primary = [
    {id:'mm-email-studio', name:'mail', image:'email-project', url:'mailto:'+data.email, label:data.email, access:'Scrivi a '+data.email},
    {id:'mm-phone-link', name:'phone', image:'channel-phone', url:'tel:'+data.phone, label:data.phoneLabel, access:'Chiama '+data.phoneLabel}
  ];
  const channels = [
    ['facebook',data.facebookUrl,'Facebook','Apri la pagina Facebook di Memento Studio'],
    ['whatsapp','https://wa.me/'+data.whatsapp+'?text='+encodeURIComponent(data.whatsappMessage),'WhatsApp','Scrivici su WhatsApp'],
    ['instagram',data.instagramUrl,'Instagram','Apri il profilo Instagram di Memento Studio'],
    ['fiverr',data.fiverrUrl,'Fiverr','Apri il profilo Fiverr di Memento Studio']
  ];
  function vatSlots() {
    return `<dl class="vat-slots cut-frame mm-tab">${data.vatRegistrations.map(v=>`<div><dt>Partita IVA${v.holder ? ' · '+escape(v.holder) : ''}</dt><dd>${v.number ? escape(v.number) : '<span aria-hidden="true">00000000000</span><span class="sr-only">Numero da inserire</span>'}</dd></div>`).join('')}</dl>`;
  }
  function policyLink(key) {
    return `<button class="policy-link cut-frame mm-tab" type="button" aria-haspopup="dialog" aria-controls="mm-dialog" data-policy="${key}"><span class="mm-type">${escape(data.policies[key].title)}</span>${chevron}</button>`;
  }
  const studioDetails = `<p class="studio-name">Memento Design Studio</p>
    <address>${escape(data.addressLine)}<br>${escape(data.addressCity)}</address>
    <p><a href="tel:${escape(data.phone)}">${escape(data.phoneLabel)}</a><br><a href="mailto:${escape(data.email)}">${escape(data.email)}</a></p>
    <p>Lunedì — Venerdì<br>14:00 — 18:00</p>${vatSlots()}`;
  return `<a class="skip-link" href="#contatti">Vai ai contatti</a>
    <main id="start"><header class="hero content-width" aria-labelledby="start-title"><h1 class="hero-title mm-type" id="start-title"><span class="hero-line">LET’S WORK</span> <span class="hero-line">TOGETHER</span></h1></header>
    <section class="contact-section content-width" id="contatti" tabindex="-1" aria-labelledby="contact-title">
      <h2 class="sr-only" id="contact-title">Contatti</h2>
      <div class="email-grid">${primary.map(item=>`<a id="${item.id}" class="email-card cut-frame mm-tab" href="${escape(item.url)}" aria-label="${escape(item.access)}">
        ${art(item.image,'email-photo')}${shade}<span class="contact-copy">${icon(item.name)}<span class="email-address contact-title mm-type"${item.name==='mail'?' id="mm-email-project"':''}>${escape(item.label).replace('@','@<wbr>')}</span></span>${chevron}</a>`).join('')}</div>
      <nav class="channels" aria-label="Altri modi per contattarci">${channels.map(([id,url,label,access])=>`<a class="channel cut-frame mm-tab" id="mm-${id}-link" href="${escape(url)}" aria-label="${escape(access)}"${external}>
        ${art('channel-'+id)}${shade}<span class="contact-copy">${icon(id)}<span class="channel-title contact-title mm-type">${escape(label)}</span></span>${chevron}</a>`).join('')}</nav>
    </section>
    <section class="location-section content-width" aria-labelledby="location-title">
      <h2 class="section-heading fit-heading mm-type" id="location-title">SIAMO QUI</h2><div class="location-board">
      <div class="map-area location-map cut-frame mm-tab"><div id="mm-map-area" class="map-frame"></div><div class="map-intro" id="map-intro"><p>Maniago.</p><button class="quiet-link" id="mm-load-map" type="button">Mostra Google Maps ${icon('arrow-up-right')}</button></div></div>
      <template id="map-template"><iframe title="Studio Memento su Google Maps" src="${escape(data.mapsEmbedUrl)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe></template>
      <a class="location-card location-address-card cut-frame mm-tab" id="mm-map-link" href="${escape(data.mapsUrl)}"${external}>${art('location-address','location-photo')}${shade}${icon('map-pin')}<address class="location-address">${escape(data.addressLine)}<span>${escape(data.addressCity)}</span></address></a>
      <div class="location-card location-hours-card cut-frame mm-tab">${art('location-hours','location-photo')}${shade}${icon('clock')}<dl class="hours"><div><dt>Lunedì — Venerdì</dt><dd><time datetime="14:00">14:00</time><span>—</span><time datetime="18:00">18:00</time></dd></div></dl></div></div>
    </section>
    <section class="faq-section content-width" id="faq" aria-labelledby="faq-title"><div class="faq-panel cut-frame mm-tab">
      <div class="faq-visual" aria-hidden="true">${data.questions.map((q,i)=>art(q.image,'faq-photo'+(i===0?' is-active':''),q.id)).join('')}</div>
      <h2 class="faq-title mm-type" id="faq-title" lang="en">Frequently Asked Questions</h2>
      <div class="faq-list">${data.questions.map((q,i)=>`<details class="faq-item" name="faq" id="faq-${q.id}"${i===0?' open':''}><summary>${escape(q.q)}</summary><div class="faq-answer"><p>${escape(q.a)}</p></div></details>`).join('')}</div></div></section>
    <section class="legal-section content-width" aria-label="Informazioni legali">
      <nav class="legal-layout" aria-label="Documenti e preferenze">${Object.keys(data.policies).map(policyLink).join('')}</nav>
      ${vatSlots()}
    </section>
    <footer class="explore-section content-width"><a class="explore-link" id="mm-explore" href="/#start" aria-label="Continua il viaggio!"><span class="explore-words mm-type"><span class="explore-line">CONTINUA</span> <span class="explore-line">IL VIAGGIO!</span></span>${icon('chevron-down explore-chevron')}</a></footer>
    </main>
    <dialog id="mm-dialog" aria-label="Informazioni sullo studio"><div class="dialog-card cut-frame mm-tab">
      <button class="dialog-close" id="mm-dialog-close" type="button" aria-label="Chiudi">${icon('close')}</button>
      <div class="dialog-scroll">${Object.entries(data.policies).map(([id,policy])=>`<section id="policy-${id}" hidden>
        <h2 class="board-title mm-type" tabindex="-1">${escape(policy.title)}</h2><div class="policy-body">
        ${policy.paragraphs.map(p=>`<p>${escape(p)}</p>`).join('')}
        ${id==='studio'?studioDetails:''}
        ${id==='cookies'?'<label class="preference-row"><span>Mostra Google Maps</span><input id="map-enabled" type="checkbox"></label>':''}
        ${policy.subject?`<a class="policy-contact" href="mailto:${escape(data.email)}?subject=${encodeURIComponent(policy.subject)}">${escape(policy.contact)} ${chevron}</a>`:''}</div></section>`).join('')}</div>
    </div></dialog>`;
}
