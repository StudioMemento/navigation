// One unit is the active card's width (its height on the vertical rail).
export const clamp = (value, low, high) => Math.max(low, Math.min(high, value));
function smooth(value) {
  const t = clamp(value, 0, 1);
  return t * t * (3 - 2 * t);
}
const RAD = Math.PI / 180;
const CAMERA = 2.8;
export const EDGE = 2.5;
const knots = [0, .5, 1, 2, 3];

function shape(d, angle) {
  const near = smooth(d), far = smooth(d - 1);
  const tilt = angle * near + (Math.min(84, angle + 14) - angle) * far;
  return {tilt, z:-.43 * near - .29 * far, scale:1 - .04 * near - .09 * far, near, far};
}
export function deckGeometry(size, room) {
  const gutter = clamp((room / size - 1) / 2, 0, 1.3);
  const angle = clamp(88 - 76 * gutter, 27, 82);
  const centers = knots.map(d => {
    const {tilt, z, scale} = shape(d, angle);
    const face = .5 * scale * Math.cos(tilt * RAD);
    if (d === 0) return 0;
    if (d === .5) return face; // The two inner edges meet exactly when depth order changes.
    const tip = .5 * scale * Math.sin(tilt * RAD);
    const outer = .5 + gutter * (.62 + .42 * (d - 1));
    return outer * (CAMERA - z - tip) / CAMERA - face;
  });
  const secants = centers.slice(1).map((x, i) => (x - centers[i]) / (knots[i+1] - knots[i]));
  const slopes = [1];
  for (let i = 1; i < secants.length; i++) {
    const a = secants[i-1], b = secants[i];
    slopes.push(a * b > 0 ? 2 * a * b / (a + b) : 0);
  }
  slopes.push(secants.at(-1));
  return {size, angle, centers, slopes, camera:CAMERA * size};
}

// Monotone cubic interpolation keeps the centres travelling in one direction,
// including while a card moves from the narrow phone gutter into the foreground.
function centerAt(d, {centers, slopes}) {
  const i = d < .5 ? 0 : d < 1 ? 1 : d < 2 ? 2 : 3;
  const length = knots[i+1] - knots[i], t = (d - knots[i]) / length, t2 = t*t, t3 = t2*t;
  return (2*t3 - 3*t2 + 1) * centers[i] + (t3 - 2*t2 + t) * length * slopes[i]
       + (3*t2 - 2*t3) * centers[i+1] + (t3 - t2) * length * slopes[i+1];
}
export function deckPose(distance, geometry) {
  const d = Math.abs(distance), sign = Math.sign(distance);
  const {tilt, z, scale, near, far} = shape(d, geometry.angle);
  return {along:sign * centerAt(d, geometry) * geometry.size, depth:z * geometry.size, tilt:sign * tilt,
    scale, focus:1 - near, opacity:(1 - .12 * near - .35 * far) * (1 - smooth((d - 2.03) / (EDGE - 2.03)))};
}
export function deckTransform(pose, geometry, vertical) {
  const along = pose.along.toFixed(2) + 'px', depth = pose.depth.toFixed(2) + 'px';
  const move = vertical ? '0,' + along : along + ',0';
  const turn = vertical ? 'rotateX(' + pose.tilt.toFixed(2) : 'rotateY(' + (-pose.tilt).toFixed(2);
  return 'translate(-50%,-50%) perspective(' + geometry.camera.toFixed(1) + 'px) translate3d(' +
    move + ',' + depth + ') ' + turn + 'deg) scale(' + pose.scale.toFixed(4) + ')';
}
export function crossBleed(geometry, crossSize) {
  let envelope = 1;
  for (let i = 1; i <= 32; i++) {
    const {tilt, z, scale} = shape(i * EDGE / 32, geometry.angle);
    const tip = .5 * scale * Math.sin(tilt * RAD);
    envelope = Math.max(envelope, scale * CAMERA / (CAMERA - z - tip));
  }
  return Math.ceil((envelope - 1) * crossSize / 2) + 5;
}
