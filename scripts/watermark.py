#!/usr/bin/env python3
"""Stamp the BFGR logo on every photo at publish time (bottom-left, 50% opacity).
Runs in Cloudflare Pages' build on a copy of the site; the photos in the repo stay clean."""
import sys, os, glob
from PIL import Image

SITE = sys.argv[1] if len(sys.argv) > 1 else 'dist'
LOGO = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'watermark-logo.png')
SKIP = ('bfgr-logo', 'icon-', 'apple-touch-icon', 'share-', 'favicon', 'nowm-')  # nowm- = not a BFGR photo, leave unmarked
WIDTH, MARGIN, OPACITY = 0.18, 0.03, 0.5

logo = Image.open(LOGO).convert('RGBA')
alpha = logo.getchannel('A').point(lambda a: int(a * OPACITY))
logo.putalpha(alpha)

done = 0
for path in glob.glob(os.path.join(SITE, '**', '*'), recursive=True):
    name = os.path.basename(path).lower()
    if not name.endswith(('.webp', '.jpg', '.jpeg', '.png')) or name.startswith(SKIP):
        continue
    im = Image.open(path); fmt = im.format; im = im.convert('RGBA')
    w, h = im.size
    lw = max(90, int(w * WIDTH)); lh = int(logo.height * lw / logo.width)
    mark = logo.resize((lw, lh), Image.LANCZOS)
    m = int(min(w, h) * MARGIN)
    im.alpha_composite(mark, (m, h - lh - m))
    if fmt == 'WEBP':
        im.convert('RGB').save(path, 'WEBP', quality=82, method=6)
    elif fmt == 'PNG':
        im.save(path, 'PNG', optimize=True)
    else:
        im.convert('RGB').save(path, 'JPEG', quality=85, optimize=True, progressive=True)
    done += 1
print(f'watermarked {done} photos')

# Next build step: phone-sized copies of the (now watermarked) photos.
import subprocess
subprocess.run([sys.executable, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'responsive.py'), SITE], check=True)
