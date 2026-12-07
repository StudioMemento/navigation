import { fitInk, fitOnResize } from '../js/fit-ink.mjs';

// Keep the enquiry associated with the experience or service that led here.
const params = new URLSearchParams(location.search);
const contact = document.getElementById('mm-email-studio');
const idea = (params.get('idea') || '').trim().slice(0, 2000);
const service = params.get('servizio');
if (service) contact.href += '?subject=' + encodeURIComponent('Informazioni · ' + service.slice(0,100));
else if (params.get('from') === 'levelup' && idea) contact.href += '?body=' + encodeURIComponent(idea);

const questions = document.querySelectorAll('.faq-item');
const photos = document.querySelectorAll('.faq-photo');
for (const question of questions) {
  question.querySelector('summary').addEventListener('click', event => {
    if (question.open) event.preventDefault();
  });
  question.addEventListener('toggle', () => {
    if (!question.open) return;
    for (const other of questions) if (other !== question && other.open) other.open = false;
    for (const image of photos) image.classList.toggle('is-active', question.id === 'faq-' + image.dataset.question);
  });
}

// Optical side bearings (em) from the site's Inter outlines at weight 350, optical size 14.
const heroBearings = new Map([
  ['LET’S WORK', {left:.092123, right:.028892}],
  ['TOGETHER', {left:.050293, right:.032716}]
]);
fitOnResize(document.querySelectorAll('.hero-title, .location-section, .explore-words'), (parent, width) => {
  for (const line of parent.querySelectorAll('.hero-line, .fit-heading, .explore-line')) {
    fitInk(line, width, heroBearings.get(line.textContent));
  }
});
