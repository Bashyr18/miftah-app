"""The pictures the stores ask for, in dist/store/ (not kept in git):

    python -I tools/store_art.py [play-shots-folder]

  play/icon-512.png             Google Play app icon, 512 × 512, full square (Play rounds the corners itself)
  play/feature-graphic.png      Google Play feature graphic, 1024 × 500
  play/phone-en/, phone-ar/     Google Play phone screenshots, 1080 × 2160, from a folder made by
                                SHOT_W=400 SHOT_H=800 SHOT_S=2.7 VARIANT=light|ar node tools/cdp.js tools/guide-shots.js <folder>
  msstore/logo-300.png          Microsoft Store logo, 300 × 300
  msstore/desktop-en/, -ar/     Microsoft Store screenshots, 1600 × 1000, from the guide's computer screens

Drawn by Microsoft Edge from the app's own icon, fonts and art, so they match the app."""
import io, os, shutil, subprocess, sys, tempfile
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(os.environ.get('MIFTAH_DIST') or os.path.join(ROOT, 'dist'), 'store')
WEB = os.path.join(ROOT, 'web').replace('\\', '/')
PHONE = ['p-home', 'p-lesson', 'p-room', 'p-keys', 'p-family', 'p-ink-mark', 'p-lab', 'p-teen']
DESK = ['d-home', 'd-lesson', 'd-room', 'd-family', 'd-ink-mark', 'd-lab', 'd-teen', 'd-print']


def edge():
    for p in (r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe', r'C:\Program Files\Microsoft\Edge\Application\msedge.exe'):
        if os.path.exists(p):
            return p
    raise SystemExit('Microsoft Edge not found')


def draw(html, w, h, out, tmp):
    page = os.path.join(tmp, 'page.html')
    io.open(page, 'w', encoding='utf8').write(html)
    shot = os.path.join(tmp, 'shot.png')
    subprocess.run([edge(), '--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
                    '--allow-file-access-from-files', '--user-data-dir=' + os.path.join(tmp, 'edge'),
                    '--window-size=%d,%d' % (w, h), '--virtual-time-budget=3000', '--screenshot=' + shot,
                    'file:///' + page.replace('\\', '/')], check=True, capture_output=True, timeout=120)
    Image.open(shot).convert('RGB').crop((0, 0, w, h)).save(out, optimize=True)


def font(name):
    import base64
    return 'url(data:font/woff2;base64,%s)' % base64.b64encode(open(os.path.join(ROOT, 'web', 'fonts', name + '.woff2'), 'rb').read()).decode('ascii')


# embedded, so Edge has them before it takes the picture
FONTS = ('@font-face{font-family:Q;font-weight:400 700;src:%s}'
         '@font-face{font-family:Q;font-weight:400 700;src:%s;unicode-range:U+0100-024F,U+1E00-1EFF}'
         '@font-face{font-family:Amiri;font-weight:700;src:%s}') % (font('Quicksand-400-700-latin'), font('Quicksand-400-700-latin-ext'), font('Amiri-700-arabic'))

os.makedirs(os.path.join(OUT, 'play'), exist_ok=True)
os.makedirs(os.path.join(OUT, 'msstore'), exist_ok=True)
tmp = tempfile.mkdtemp(prefix='miftah-store-art-')
try:
    svg = io.open(os.path.join(ROOT, 'web', 'icon.svg'), encoding='utf8').read()
    square = svg.replace('rx="22"', 'rx="0"', 1)
    draw('<!doctype html><style>html,body{margin:0}svg{display:block;width:512px;height:512px}</style>' + square, 512, 512,
         os.path.join(OUT, 'play', 'icon-512.png'), tmp)
    draw('<!doctype html><style>html,body{margin:0;background:#0b0d14}svg{display:block;width:300px;height:300px}</style>' + svg, 300, 300,
         os.path.join(OUT, 'msstore', 'logo-300.png'), tmp)

    feature = '''<!doctype html><meta charset="utf-8"><style>%s
html,body{margin:0;width:1024px;height:500px;overflow:hidden}
body{position:relative;background:linear-gradient(160deg,#141b3a 0%%,#0b0d14 70%%);font-family:Q,sans-serif;color:#f6ecd5}
.court{position:absolute;right:-40px;bottom:-30px;width:700px}
.shade{position:absolute;inset:0;background:linear-gradient(90deg,#0d1124 0%%,#0d1124 38%%,rgba(13,17,36,.55) 58%%,rgba(13,17,36,0) 80%%)}
.text{position:absolute;left:64px;top:92px;width:470px}
.icon{width:96px;height:96px;display:block;margin-bottom:22px}
.icon svg{width:96px;height:96px;display:block}
h1{margin:0;font-weight:700;font-size:64px;line-height:1;letter-spacing:.5px}
.ar{font-family:Amiri,serif;font-weight:700;font-size:50px;line-height:1.2;color:#e9c97f;margin:6px 0 16px;text-align:left}
p{margin:0;font-size:25px;line-height:1.35;color:#dccfb2}
</style><body><img class="court" src="file:///%s/img/art/court-fg-night.webp"><div class="shade"></div>
<div class="text"><div class="icon">%s</div><h1>Miftāḥ</h1><div class="ar" lang="ar"><bdi dir="rtl">مِفْتَاح</bdi></div>
<p>An Islamic homeschool for ages 2 to 18</p></div></body>''' % (FONTS, WEB, svg)
    draw(feature, 1024, 500, os.path.join(OUT, 'play', 'feature-graphic.png'), tmp)
finally:
    shutil.rmtree(tmp, ignore_errors=True)

shots = sys.argv[1] if len(sys.argv) > 1 else None
if shots:
    for v, lang in (('light', 'en'), ('ar', 'ar')):
        d = os.path.join(OUT, 'play', 'phone-' + lang); os.makedirs(d, exist_ok=True)
        for i, n in enumerate(PHONE, 1):
            im = Image.open(os.path.join(shots, v, n + '.png')).convert('RGB')
            assert im.size == (1080, 2160), (n, im.size)
            im.save(os.path.join(d, '%d-%s.png' % (i, n[2:])), optimize=True)
for v, lang in (('light', 'en'), ('ar', 'ar')):
    d = os.path.join(OUT, 'msstore', 'desktop-' + lang); os.makedirs(d, exist_ok=True)
    for i, n in enumerate(DESK, 1):
        src = os.path.join(ROOT, 'docs', 'guide', 'shots', v, n + '.webp')
        if os.path.exists(src):
            Image.open(src).convert('RGB').save(os.path.join(d, '%d-%s.png' % (i, n[2:])), optimize=True)
for base, _, files in os.walk(OUT):
    for f in sorted(files):
        print(os.path.relpath(os.path.join(base, f), ROOT), Image.open(os.path.join(base, f)).size)
