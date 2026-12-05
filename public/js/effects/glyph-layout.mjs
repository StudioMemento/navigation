// Stable station-to-station hash.
export function hash(col, row) {
  let value = Math.imul(col ^ 0x9e3779b9, 0x85ebca6b) ^ Math.imul(row + 0x632be5ab, 0xc2b2ae35);
  value ^= value >>> 15;
  value = Math.imul(value, 0x2c1b3c6d);
  value ^= value >>> 12;
  value = Math.imul(value, 0x297a2d39);
  return ((value ^ (value >>> 15)) >>> 0) / 4294967296;
}
export function noise(x, y, seed) {
  const col = Math.floor(x), row = Math.floor(y);
  const u = x - col, v = y - row;
  const a = u*u*(3-2*u), b = v*v*(3-2*v);
  const top = hash(col+seed,row)*(1-a) + hash(col+seed+1,row)*a;
  const bottom = hash(col+seed,row+1)*(1-a) + hash(col+seed+1,row+1)*a;
  return top*(1-b) + bottom*b;
}

// The quiet wall and its interactive lights use the same occupied cells.
export function glyphGrid(cols, rows) {
  const count = cols * rows;
  const base = new Int8Array(count).fill(-1);
  const density = new Float32Array(count);
  for (let id = 0; id < count; id++) {
    const col = id % cols, row = Math.floor(id / cols);
    const field = .68 * noise(col / 33, row / 20, 13) + .32 * noise(col / 12, row / 15, 43);
    const amount = Math.max(0, Math.min(1, (field - .18) / .65));
    density[id] = amount;
    if (hash(col + 89, row) < .022 + .73 * amount ** 1.7) {
      base[id] = Math.floor(hash(col, row + 101) * 5);
    }
  }
  return {base, density};
}
