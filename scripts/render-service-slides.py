"""Export the two responsive lighting textures for each Services slide.

Run manually with Node, NumPy and Pillow. The normal site build uses the
exported lossless WebPs. Each texture holds the caption diffusion and both
recessed views of exactly the same crop, so reversing a swipe needs no fetch.
"""
import json
from pathlib import Path
import subprocess
import zlib

import numpy as np
from PIL import Image, ImageFilter, ImageOps

from slider_shading import smooth, wing

ROOT = Path(__file__).resolve().parents[1]
SERVICES = ROOT / 'public/services'
OUTPUT = SERVICES / 'assets/slider-r59'
CATALOGUE = """
import { catalogue } from './public/services/src/content.js';
import { media } from './public/services/src/media.js';
const featured = new Set(catalogue.categories.flatMap(group => group.featured));
const items = catalogue.bundles.concat(catalogue.services.filter(item => featured.has(item.id)));
console.log(JSON.stringify(items.map(item => ({
  id: item.id, bundle: item.kind === 'bundle', file: media(item.cover).src
}))));
"""


def caption(photo, seed):
    width, height = photo.size
    y = np.linspace(0, 1, height, dtype=np.float32)[:, None]
    near = smooth((y - .46) / .36)
    far = smooth((y - .66) / .34)
    alpha = near * (1 - far) + far
    grey = np.asarray(photo, dtype=np.float32)
    fine = np.asarray(photo.filter(ImageFilter.GaussianBlur(width * .004)), dtype=np.float32)
    soft = np.asarray(photo.filter(ImageFilter.GaussianBlur(width * .009)), dtype=np.float32)
    light = near * (1 - far) * .69 * fine + far * .62 * soft

    rng = np.random.default_rng(seed)
    def quantize(value):
        jitter = rng.random((height, width), dtype=np.float32)
        return np.clip(np.floor(value + jitter), 0, 255).astype('uint8')

    overlay = Image.fromarray(quantize(light / np.maximum(alpha, 1e-6))).convert('RGBA')
    overlay.putalpha(Image.fromarray(quantize(255 * alpha)))
    graded = Image.fromarray(quantize((1 - alpha) * grey + light))
    return overlay, graded


def export(source, size, centering, path, seed):
    photo = ImageOps.fit(source, size, method=Image.Resampling.LANCZOS, centering=centering)
    lower, graded = caption(photo, seed)
    width, height = size
    atlas = Image.new('RGBA', (width, 3 * height))
    atlas.paste(lower, (0, 0))
    for row, side in enumerate(('before', 'after'), 1):
        atlas.paste(wing(graded, side, seed, horizontal=True), (0, row * height))
    atlas.save(path, lossless=True, method=4)


def main():
    items = json.loads(subprocess.check_output(
        ['node', '--input-type=module', '--eval', CATALOGUE], cwd=ROOT, text=True))
    OUTPUT.mkdir(parents=True, exist_ok=True)
    for item in items:
        with Image.open(SERVICES / item['file']) as image:
            photo = ImageOps.grayscale(image)
        # Match the existing object-position of the original photo at each breakpoint.
        phone_x = .68 if item['bundle'] else .94
        for profile, size, position in [('wide', (768, 432), (.67, .54)),
                                        ('square', (512, 512), (phone_x, .5))]:
            name = f"{item['id']}-{profile}"
            export(photo, size, position, OUTPUT / (name + '.webp'), zlib.crc32(name.encode()))
    print(f'{len(items)} slides, {len(items) * 2} lossless WebPs')


if __name__ == '__main__':
    main()
