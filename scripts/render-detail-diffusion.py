"""Export registered full-bleed colour art and inexpensive diffusion for service dialogs."""
from pathlib import Path
from PIL import Image, ImageFilter, ImageOps

assets = Path(__file__).resolve().parents[1] / 'public' / 'services' / 'assets'
plates = assets / 'detail-diffusion-r60'
wide = assets / 'detail-wide-r60'
photos = sorted((assets / 'details').glob('*/*-1536.webp'))
photos += sorted((assets / 'bundles-v29').glob('*/hero-1536.webp'))


def ramp(width, height, start, end):
    weights = []
    for x in range(width):
        t = min(1, max(0, (x / (width - 1) - start) / (end - start)))
        weights.append(round(255 * t * t * (3 - 2 * t)))
    return Image.frombytes('L', (width, 1), bytes(weights)).resize((width, height))


def diffusion(photo):
    plate = photo.copy()
    plate.thumbnail((432, 432), Image.Resampling.LANCZOS)
    width, height = plate.size
    broad = plate.filter(ImageFilter.GaussianBlur(width * .039))
    middle = plate.filter(ImageFilter.GaussianBlur(width * .016))
    fine = plate.filter(ImageFilter.GaussianBlur(width * .005))
    blurred = Image.composite(middle, broad, ramp(width, height, .10, .50))
    return Image.composite(fine, blurred, ramp(width, height, .38, .77))


def wide_frame(photo):
    width, height = 1536, 512
    # Compose the subject at its original proportions. The defocused colour field
    # on the left comes from the same exposure and meets the photograph gradually.
    ground = ImageOps.fit(photo, (384, 128), method=Image.Resampling.LANCZOS)
    ground = ground.filter(ImageFilter.GaussianBlur(12)).resize((width, height), Image.Resampling.BICUBIC)
    scale = height * 1.24 / photo.height
    scaled = photo.resize((round(photo.width * scale), round(photo.height * scale)), Image.Resampling.LANCZOS)
    y = (scaled.height - height) // 2
    subject = scaled.crop((0, y, scaled.width, y + height))
    ground.paste(subject, (width - subject.width, 0), ramp(subject.width, height, 0, .30))
    return ground


for path in photos:
    with Image.open(path) as source:
        photo = source.convert('RGB')
    key = path.relative_to(assets).with_name(path.stem.rsplit('-', 1)[0])
    base, frame = plates / key, wide / key
    base.parent.mkdir(parents=True, exist_ok=True)
    frame.parent.mkdir(parents=True, exist_ok=True)
    diffusion(photo).save(base.with_suffix('.webp'), quality=80, method=5)
    panorama = wide_frame(photo)
    diffusion(panorama).save(frame.with_name(frame.name + '-diffuse.webp'), quality=80, method=5)
    for width in (768, 1536):
        image = panorama if width == panorama.width else panorama.resize((width, width // 3), Image.Resampling.LANCZOS)
        image.save(frame.with_name(f'{frame.name}-{width}.webp'), quality=85, method=5)

print(f'{len(photos)} registered landscape frames and diffusion pairs')
