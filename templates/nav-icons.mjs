const icons = new Set(['memento','services','projects','levelup','start']);

// Map the photographed facets from dark copper through amber to warm white.
export const iconLight = `<svg width="0" height="0" style="position:absolute;pointer-events:none" aria-hidden="true" focusable="false"><defs>
  <filter id="nav-lit-metal" color-interpolation-filters="sRGB">
    <feColorMatrix type="saturate" values="0"/>
    <feComponentTransfer>
      <feFuncR type="table" tableValues=".09 .35 .59 .82 .96 1 1"/>
      <feFuncG type="table" tableValues=".045 .15 .28 .43 .61 .78 .97"/>
      <feFuncB type="table" tableValues=".025 .075 .14 .24 .37 .55 .86"/>
    </feComponentTransfer>
  </filter>
</defs></svg>`;

export function iconTile(id) {
  if (!icons.has(id)) throw new TypeError('Unknown navigation icon '+id);
  return `<span class="mm-tile" aria-hidden="true"></span><img class="mm-nav-icon" src="/navigation/${id}-facet.webp" width="128" height="128" alt="" draggable="false">`;
}
