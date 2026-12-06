"""Export responsive, lossless WebP renditions of the campaign PNG masters."""

from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from PIL import Image


ROOT = Path(__file__).resolve().parents[1] / "public" / "master"
WIDTHS = (480, 960)


def export(master):
    with Image.open(master) as image:
        for width in WIDTHS:
            if width >= image.width:
                raise ValueError(f"{master.name} is too small for the {width}px rendition")
            height = round(image.height * width / image.width)
            resized = image.resize((width, height), Image.Resampling.LANCZOS)
            target = master.with_name(f"{master.stem}-{width}.webp")
            resized.save(target, "WEBP", lossless=True, method=4)


if __name__ == "__main__":
    masters = sorted(ROOT.rglob("*.png"))
    if not masters:
        raise SystemExit(f"No PNG masters in {ROOT}")
    with ThreadPoolExecutor(max_workers=4) as pool:
        list(pool.map(export, masters))
    print(f"{len(masters)} PNG masters, {len(masters) * len(WIDTHS)} WebP renditions")
