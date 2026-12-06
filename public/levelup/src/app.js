import { mountPercorso } from './percorso.js?r=63';
import { fitInk, fitOnResize } from '../../js/fit-ink.mjs';
import { escape, benefitMarkup, benefitArrows } from './benefit-markup.js?r=63';
import { benefits, experiences, contactUrl } from './content.js?r=63';
import { visionMarkup } from './vision-markup.js?r=63';
import { Slider, bindDots } from '/js/slider.mjs';
import { mountExperiencePlayer } from './player.js?r=63';

const $ = selector => document.querySelector(selector);
const initialBenefits = $('#benefits .carousel-stage');
if (!initialBenefits.firstElementChild) initialBenefits.innerHTML = benefitMarkup();
const visionGrid = $('#vision-grid');
if (!visionGrid.firstElementChild) visionGrid.innerHTML = visionMarkup();
mountPercorso($('#memento-percorso'));

const benefitsRail = $('#benefits');
const benefitDots = $('#benefit-dots');
const benefitLabel = item => `${item.domain}. ${item.title.join(' ')}`;
benefitDots.innerHTML = benefits.map((item, index) =>
  `<button type="button" data-index="${index}" aria-current="${index === 0}" aria-label="${escape(benefitLabel(item))}"><span></span></button>`
).join('');
const benefitsCarousel = new Slider(benefitsRail,{
  threeVisible: true,
  onSettle:index => {
    markBenefit(index);
    $('#announcement').textContent=benefitLabel(benefits[index]);
  }
});
const markBenefit = bindDots(benefitDots, benefitsCarousel, {attribute:'index',state:'aria-current'});
benefitsRail.insertAdjacentHTML('beforeend', benefitArrows());
for (const arrow of benefitsRail.querySelectorAll('[data-step]')) {
  arrow.addEventListener('click', () => benefitsCarousel.step(Number(arrow.dataset.step)));
}
mountExperiencePlayer($('.experience-player'), experiences, item => {
  $('#contact-link').href = contactUrl(item);
  $('#announcement').textContent = item.title + '. Esperienza selezionata.';
});

for (const range of visionGrid.querySelectorAll('input[type="range"]')) {
  const comparison = range.closest('.comparison');
  const update = () => {
    const value = Number(range.value);
    comparison.style.setProperty('--split', value + '%');
    range.setAttribute('aria-valuetext', `${value}% ${comparison.dataset.before}, ${100 - value}% ${comparison.dataset.after}`);
  };
  range.addEventListener('input', update);
  update();
}

const headings = [...document.querySelectorAll('[data-fit]')];
const phone = matchMedia('(max-width:767px)');
function fitHeading(heading, width) {
  for (const line of heading.querySelectorAll(phone.matches ? '.line-phone' : '.line-wide')) {
    fitInk(line, width);
  }
}
// The first paint already has its final line breaks and approximate ink widths.
// Refine the lettering after Inter is ready, including subsequent layout changes.
document.fonts.ready.then(() => {
  fitOnResize(headings, fitHeading);
  phone.addEventListener('change', () => {
    for (const heading of headings) fitHeading(heading, heading.clientWidth);
  });
});
