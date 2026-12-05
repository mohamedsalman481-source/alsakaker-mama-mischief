#!/usr/bin/env python3
"""Crop/scale/pack the existing true-alpha ImageGen sources without repainting."""
from pathlib import Path
from PIL import Image
import argparse
import json

parser = argparse.ArgumentParser()
parser.add_argument('--sources', required=True)
args = parser.parse_args()
sources = json.loads(Path(args.sources).read_text())
root = Path(__file__).resolve().parents[1]
out = root / 'assets/characters'
out.mkdir(parents=True, exist_ok=True)
poses = ['idle', 'walkA', 'walkB', 'sneak', 'setup', 'reaction']
metadata = {}
for name in ('layla', 'layali', 'mama'):
    image = Image.open(sources[name]).convert('RGBA')
    if image.size != (1536, 1024):
        raise ValueError(f'{name}: expected 1536 x 1024 source')
    pieces = [image.crop((c*512, r*512, (c+1)*512, (r+1)*512))
              for r in range(2) for c in range(3)]
    boxes = [p.getchannel('A').point(lambda a: 255 if a > 60 else 0).getbbox()
             for p in pieces]
    if any(b is None for b in boxes):
        raise ValueError(f'{name}: empty frame')
    scale = min(480/max(b[2]-b[0] for b in boxes),
                480/max(b[3]-b[1] for b in boxes))
    atlas = Image.new('RGBA', (1536, 1024))
    frames = []
    for index, (piece, box) in enumerate(zip(pieces, boxes)):
        cut = piece.crop(box)
        cut = cut.resize((round(cut.width*scale), round(cut.height*scale)),
                         Image.Resampling.LANCZOS)
        dx, dy = (512-cut.width)//2, 490-cut.height
        atlas.alpha_composite(cut, (index % 3*512+dx, index//3*512+dy))
        frames.append({'index': index, 'name': poses[index],
                       'rect': [index % 3*512, index//3*512, 512, 512],
                       'anchor': [256, 490]})
    target = out / f'{name}.webp'
    temporary = target.with_suffix('.webp.next')
    atlas.save(temporary, format='WEBP', quality=91, method=6, alpha_quality=100)
    temporary.replace(target)
    metadata[name] = {'src': f'assets/characters/{name}.webp', 'cols': 3,
                      'rows': 2, 'cell': 512, 'anchor': [256, 490],
                      'faces': 'right', 'frames': frames,
                      'generated_source': Path(sources[name]).name}
(out / 'sprites.json').write_text(json.dumps(metadata, ensure_ascii=False, indent=2)+'\n')
