const icons = new Set(['memento','services','projects','levelup','start']);

export function iconTile(id) {
  if (!icons.has(id)) throw new TypeError('Unknown navigation icon '+id);
  return `<span class="mm-tile" aria-hidden="true"><img class="mm-nav-icon" src="/navigation/${id}-intaglio.webp" width="192" height="192" alt="" draggable="false"></span>`;
}
