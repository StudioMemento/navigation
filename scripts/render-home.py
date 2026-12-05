"""Export the responsive Home images from the ten art-directed master stills.

Run manually with Python, Pillow and NumPy. The normal site build uses the
already exported WebPs and needs only Node.
"""
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter, ImageOps

from slider_shading import smooth, wing

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'public/assets/home-r57'
MASTERS = ROOT / 'sources/home-r57'
SLUGS = ('studio', 'services', 'portfolio', 'levelup', 'start')
LANCZOS = Image.Resampling.LANCZOS

def material_luster(color, width):
    # Registered micro-highlights follow the actual cut metal, stone and glyphs.
    size = (width, round(width * color.height / color.width))
    photo = color.resize(size, LANCZOS)
    rgb = np.asarray(photo, dtype=np.float32)
    luminance = np.asarray(ImageOps.grayscale(photo), dtype=np.float32)
    soft = np.asarray(ImageOps.grayscale(photo).filter(ImageFilter.GaussianBlur(2.4)), dtype=np.float32)
    relief = smooth((luminance - soft - 2) / 22)
    warm = smooth((rgb[:,:,0] - rgb[:,:,2] - 6) / 48)
    alpha = smooth((luminance - 38) / 105) * (.44 * relief + .17 * warm)
    accent = np.clip(rgb * 1.16 + 28, 0, 255).astype('uint8')
    out = Image.fromarray(accent).convert('RGBA')
    out.putalpha(Image.fromarray(np.round(alpha * 255).astype('uint8')))
    return out

def picture(source, size, name, make_wings, seed):
    color = ImageOps.fit(source,size,method=LANCZOS,centering=(.5,.465))
    grey = ImageOps.grayscale(color)
    color.save(OUT/(name+'.webp'),quality=87,method=6)
    if make_wings:
        material_luster(color, min(size[0]//2, 704)).save(OUT/(name+'-light.webp'),quality=85,method=6)
        side = grey.resize((size[0]//2,size[1]//2),LANCZOS)
        for side_name in ('before','after'):
            wing(side,side_name,seed).save(OUT/(name+'-'+side_name+'.webp'),lossless=True,method=4)

def main():
    OUT.mkdir(parents=True,exist_ok=True)
    for i,slug in enumerate(SLUGS):
        wide = Image.open(MASTERS/(slug+'.webp')).convert('RGB')
        portrait = Image.open(MASTERS/(slug+'-portrait.webp')).convert('RGB')
        picture(wide,(1760,880),slug,True,137+i)
        picture(wide,(768,384),slug+'-768',False,137+i)
        picture(portrait,(768,960),slug+'-portrait',True,371+i)
        picture(portrait,(864,800),slug+'-tablet',True,491+i)

if __name__ == '__main__':
    main()
