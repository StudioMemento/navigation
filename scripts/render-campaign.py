"""Import Memento campaign packages, retaining the supplied art-directed crops."""

import argparse
import csv
import io
from pathlib import Path, PurePosixPath
from zipfile import ZipFile


ROOT = Path(__file__).resolve().parents[1]
EXPORTS = ROOT / 'public' / 'assets' / 'campaign-r63'
MASTERS = ROOT / 'sources' / 'campaign-r63'
CROPS = {'Desktop': 'desktop', 'Tablet': 'tablet', 'Mobile': 'mobile'}


def import_package(archive):
    with ZipFile(archive) as package:
        index = package.read('Indice.csv').decode('utf-8-sig')
        for row in csv.DictReader(io.StringIO(index)):
            path = PurePosixPath(row['Percorso'])
            if path.parts[0] == 'PNG' and path.suffix.lower() == '.png':
                section = 'start' if path.stem.startswith('start-') else 'levelup'
                if path.stem.startswith('home-') or path.stem == 'ready':
                    section = 'home-ready'
                directory = MASTERS / section
            elif path.parts[0] == 'WebP' and path.suffix.lower() == '.webp':
                directory = EXPORTS / CROPS[row['Uso']]
            else:
                raise ValueError(f'Formato non previsto in {archive.name}: {path}')
            directory.mkdir(parents=True, exist_ok=True)
            (directory / path.name).write_bytes(package.read(str(path)))


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('archives', type=Path, nargs='+', help='Pacchetti Home e Ready, LevelUp o Start con Indice.csv')
    for archive in parser.parse_args().archives:
        import_package(archive)
