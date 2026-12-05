#!/usr/bin/env python3
"""Phone-friendly photos: for every large photo on the site, make 800px and 1200px wide copies
and add srcset to the <img> tags, so phones download a smaller file instead of the full 1800px one.
Runs at publish time after the watermark step, so the copies carry the watermark too."""
import sys, os, re, glob
from PIL import Image

SITE = sys.argv[1] if len(sys.argv) > 1 else 'dist'
WIDTHS = (800, 1200)
made = {}

def variants(src):
    if src in made: return made[src]
    path = os.path.join(SITE, src.lstrip('/'))
    if not os.path.isfile(path) or not path.lower().endswith('.webp'):
        made[src] = None; return None
    im = Image.open(path); w = im.width
    if w < 1000:
        made[src] = None; return None
    base, ext = os.path.splitext(src); out = []
    for tw in WIDTHS:
        if tw >= w: continue
        th = round(im.height * tw / w)
        im.convert('RGB').resize((tw, th), Image.LANCZOS).save(os.path.join(SITE, (base + f'-{tw}w' + ext).lstrip('/')), 'WEBP', quality=80, method=6)
        out.append(f'{base}-{tw}w{ext} {tw}w')
    out.append(f'{src} {w}w')
    made[src] = ', '.join(out); return made[src]

def fix(tag):
    if 'srcset=' in tag: return tag
    m = re.search(r'src="(/assets/[^"]+)"', tag)
    if not m: return tag
    s = variants(m.group(1))
    if not s: return tag
    return tag.replace(m.group(0), m.group(0) + f' srcset="{s}" sizes="(max-width: 760px) 100vw, 1200px"', 1)

pages = 0
for html in glob.glob(os.path.join(SITE, '**', '*.html'), recursive=True):
    text = open(html, encoding='utf-8').read()
    new = re.sub(r'<img\b[^>]*>', lambda m: fix(m.group(0)), text)
    if new != text:
        open(html, 'w', encoding='utf-8').write(new); pages += 1
print(f'responsive: {sum(1 for v in made.values() if v)} photos resized, {pages} pages updated')
