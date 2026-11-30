// In the rail's coordinate system one unit is the active card's width (height on Home).
export const clamp = (value, low, high) => Math.max(low, Math.min(high, value));
const CAMERA = 2.45;
export const EDGE = 3;

function smooth(value) {
  const t = clamp(value, 0, 1);
  return t * t * (3 - 2 * t);
}
export function deckGeometry(size, room) {
  const gutter = clamp((room / size - 1) / 2, 0, 1.3);
  return {size, gutter, camera:CAMERA * size, stride:size * clamp(.68 + .21 * gutter, .70, .90)};
}

// Projected position of the outward-facing hinge. The last card reaches the rail's
// mask at rest. Halfway through a turn, three separate faces fit on each side.
export function outerEdge(distance, {gutter}) {
  return .5 + gutter * distance * (.645 - .07 * distance);
}
export function deckPose(distance, geometry) {
  const d = Math.abs(distance), sign = distance < 0 ? -1 : 1;
  const outer = outerEdge(d, geometry);
  const slope = .645 * geometry.gutter;
  // The two centre faces meet along one moving seam. Farther out, each inner
  // edge follows the preceding hinge. Both curves have the same tangent at d=1.
  const inner = d <= 1 ? -.5 + slope * d + (1 - slope) * smooth(d) : outerEdge(d - 1, geometry);
  const width = clamp(outer - inner, 0, 1);
  // For a unit-width face pivoting into the screen: width = cos(a) / (1 + sin(a)/CAMERA).
  const k = width / CAMERA;
  const angle = Math.acos(clamp(width / Math.hypot(1, k), -1, 1)) - Math.atan(k);
  return {
    sign, hinge:sign * outer * geometry.size, tilt:sign * angle * 180 / Math.PI,
    focus:1 - smooth(d), opacity:(1 - .28 * smooth((d - 1.10) / .90)) * (1 - smooth(d - 2))
  };
}
export function deckTransform(pose, geometry, vertical) {
  const axis = vertical ? 'Y' : 'X';
  const tilt = vertical ? pose.tilt : -pose.tilt;
  return 'translate(-50%,-50%) translate' + axis + '(' + pose.hinge.toFixed(3) + 'px) perspective(' +
    geometry.camera.toFixed(2) + 'px) rotate' + (vertical ? 'X' : 'Y') + '(' + tilt.toFixed(4) +
    'deg) translate' + axis + '(' + (-50 * pose.sign) + '%)';
}
