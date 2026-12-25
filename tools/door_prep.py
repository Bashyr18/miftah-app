"""The door every journey goes through, prepared from one photograph.

Pair of Minbar Doors, Egypt (Cairo), about 1325-30. Rosewood and mulberry with carved ivory, ebony and other woods.
The Metropolitan Museum of Art, New York, 91.1.2064 (Edward C. Moore Collection, Bequest of Edward C. Moore, 1891).
Photograph DT493, CC0 (public domain), from Wikimedia Commons: File:Pair of Minbar Doors MET DT493.jpg

  python tools/door_prep.py path/to/DT493.jpg      -> web/img/door/leaves.webp, leaves-s.webp
"""
import sys, os
import numpy as np
from PIL import Image, ImageFilter
src = Image.open(sys.argv[1]).convert('RGB')
W, H = 1440, 3178
q = (114, 130, 110, 3634, 1688, 3634, 1689, 135)          # the pair's own corners in the photograph: tl, bl, br, tr
im = src.transform((W, H), Image.QUAD, q, Image.BICUBIC)
a = np.asarray(im).astype(np.float32) / 255
lum = a.mean(2)
# the photograph is a little darker at the head than the foot: even it out so our own light can fall on it
low = np.asarray(Image.fromarray((lum * 255).astype('uint8')).resize((24, 53), Image.BOX).filter(ImageFilter.GaussianBlur(9)).resize((W, H), Image.BICUBIC)).astype(np.float32) / 255
a = np.clip(a * (0.62 + 0.38 * low.mean() / np.maximum(low, .08))[..., None], 0, 1)
im = Image.fromarray((a * 255).astype('uint8')).filter(ImageFilter.UnsharpMask(1.2, 45, 2))
# where the two leaves meet: the darkest upright line near the middle
mid = np.asarray(im.convert('L')).astype(np.float32)[600:2600, W // 2 - 60:W // 2 + 60].mean(0)
print('seam at', (W // 2 - 60 + int(mid.argmin())) / W)
d = os.path.join(os.path.dirname(__file__), '..', 'web', 'img', 'door'); os.makedirs(d, exist_ok=True)
im.save(os.path.join(d, 'leaves.webp'), quality=80, method=6)
im.resize((520, 1148), Image.LANCZOS).save(os.path.join(d, 'leaves-s.webp'), quality=74, method=6)
for f in ('leaves.webp', 'leaves-s.webp'): print(f, os.path.getsize(os.path.join(d, f)) // 1024, 'KB')
im.resize((520, 1148)).save(sys.argv[1] + '.preview.png')
