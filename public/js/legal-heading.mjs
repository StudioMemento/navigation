import { fitInk, fitOnResize } from './fit-ink.mjs';

const head = document.querySelector('.legal-page-head');
const phone = matchMedia('(max-width:599px)');
function fitTitle() {
  const width = head.getBoundingClientRect().width;
  for (const line of head.querySelectorAll(phone.matches ? '.legal-phone' : '.legal-wide')) fitInk(line,width);
}
fitOnResize([head],fitTitle);
phone.addEventListener('change',fitTitle);
