import { readFile } from 'node:fs/promises';
const data = JSON.parse(await readFile(new URL('./dati-legali.json', import.meta.url), 'utf8'));
const escape = text => String(text ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const holder = person => [person.intestazione || person.nome, person.partitaIVA].filter(Boolean).map(escape).join(' · ');
export const homeFiscal = data.professionisti.filter(p => p.partitaIVA).map(p => 'P. IVA ' + holder(p)).join('　·　');

export const professionals = [
  {name:'Rizzo Gianluigi', vat:'01955100936'},
  {name:'Bahar Nuruddin', vat:'01966770933'},
];
export const identity = person => `<span class="professional-name">${escape(person.name)}</span> <span class="vat">P. IVA ${escape(person.vat)}</span>`;

export function footerBoxes(panels) {
  const links = panels.map(({id,title}) => `<button class="legal-link" type="button" data-legal="${escape(id)}" aria-haspopup="dialog" aria-controls="legal-dialog">${escape(title)}</button>`).join('');
  const people = professionals.map(person => `<div class="legal-box professional-box">${identity(person)}</div>`).join('');
  return `<footer class="legal-foot" aria-label="Informazioni legali"><div class="legal-row legal-box" role="group" aria-label="Informative">${links}</div><div class="professional-boxes">${people}</div></footer>`;
}
export function sharedLegal() {
  const policies = Object.entries(data.informative);
  const footer = footerBoxes(policies.map(([id,p])=>({id,title:p.title})));
  const sections = policies.map(([id,p]) => `<section data-policy-panel="${escape(id)}" hidden><h2 tabindex="-1">${escape(p.title)}</h2>${p.paragraphs.map(line => `<p>${escape(line)}</p>`).join('')}${id==='studio'?professionals.filter(v=>v.vat).map(v=>`<p>${identity(v)}</p>`).join(''):''}${p.subject?`<a href="mailto:${escape(data.email)}?subject=${encodeURIComponent(p.subject)}">${escape(p.contact)}</a>`:''}</section>`).join('');
  const dialog = `<dialog id="legal-dialog" aria-label="Informazioni legali"><button type="button" aria-label="Chiudi" data-legal-close>×</button>${sections}</dialog><script type="module" src="/js/legal.mjs"></script>`;
  return {footer, dialog};
}
