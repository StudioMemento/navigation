const dialog = document.getElementById('legal-dialog');
const panels = Array.from(dialog.querySelectorAll('[data-policy-panel]'));
let opener;

document.addEventListener('click', event => {
  const button = event.target.closest('button[data-legal]');
  if (!button || dialog.open) return;
  const active = panels.find(panel => panel.dataset.policyPanel === button.dataset.legal);
  if (!active) return;
  opener = button;
  for (const panel of panels) panel.hidden = panel !== active;
  const heading = active.querySelector('h2');
  dialog.setAttribute('aria-labelledby', heading.id);
  dialog.showModal();
  active.querySelector('.legal-scroll').scrollTop = 0;
  heading.focus({preventScroll:true});
});

dialog.addEventListener('click', event => {
  if (event.target.closest('[data-legal-close]')) {
    dialog.close();
    return;
  }
  if (event.target !== dialog) return;
  const box = dialog.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
});
dialog.addEventListener('close', () => opener?.focus({preventScroll:true}));
