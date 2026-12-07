// Advances and side bearings of the bundled Inter at weight 360 and optical size 14, in em.
const glyphMetrics = {
  A:[0.68311, 0.02630, 0.02617],
  C:[0.72949, 0.06126, 0.05684],
  D:[0.72070, 0.09128, 0.06133],
  E:[0.59863, 0.09128, 0.06618],
  F:[0.58936, 0.09128, 0.06484],
  I:[0.26611, 0.09128, 0.09144],
  L:[0.56494, 0.09128, 0.04971],
  O:[0.76221, 0.06126, 0.06117],
  P:[0.63428, 0.09128, 0.05596],
  R:[0.63965, 0.09128, 0.03223],
  S:[0.63770, 0.05938, 0.05938],
  T:[0.64160, 0.04981, 0.04981],
  U:[0.74072, 0.08919, 0.08916],
  V:[0.68311, 0.02630, 0.02617]
};

export function homeWordMetrics(title) {
  const glyphs = Array.from(title, letter => glyphMetrics[letter] || [.70,0,0]);
  const left = glyphs[0][1], right = glyphs.at(-1)[2];
  const advance = glyphs.reduce((sum,glyph) => sum + glyph[0],0);
  return {left,right,width:advance - left - right + (glyphs.length - 1) * .025};
}

export function homeEdgeDefs() {
  return `<svg class="home-defs" width="0" height="0" aria-hidden="true" focusable="false"><defs>
    <linearGradient id="home-wing-after" x1="0" x2="0" y1="0" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#6c6c6c" stop-opacity="0"/><stop offset=".14" stop-color="#4f4f4f" stop-opacity=".24"/><stop offset=".38" stop-color="#777" stop-opacity=".92"/><stop offset=".56" stop-color="#585858"/><stop offset=".76" stop-color="#666" stop-opacity=".62"/><stop offset="1" stop-color="#464646" stop-opacity="0"/></linearGradient>
    <linearGradient id="home-wing-before" href="#home-wing-after" x1="0" x2="0" y1="1" y2="0"/>
    <radialGradient id="home-edge-light"><stop stop-color="#fff0db"/><stop offset=".18" stop-color="#ffc195" stop-opacity=".93"/><stop offset=".38" stop-color="#ff976b" stop-opacity=".6"/><stop offset=".58" stop-color="#ff7950" stop-opacity=".32"/><stop offset=".83" stop-color="#ff7950" stop-opacity=".09"/><stop offset="1" stop-color="#ff7950" stop-opacity="0"/></radialGradient>
  </defs></svg>`;
}
