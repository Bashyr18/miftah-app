"""Miftāḥ as one HTML file for a design review: the whole app, a sample family with six weeks of work, the Windows and Android layouts, the Lab, and the
design system itself, with a review panel kept outside the app's own design.
  python tools/bundle.py web build/www                                             the release bundle
  node tools/cdp.js tools/design/state.js build/design <port>                      the sample family (dev server on localhost, CDP_ORIGIN)
  python tools/design/build.py build/www build/design/state.json <out.html>
tools/design-check.js opens every page of the finished file. Nothing in tools/design is part of the app."""
import base64, json, os, re, sys
from datetime import datetime
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import dna
SRC, STATE, OUT = sys.argv[1:4]
ROOT = os.path.dirname(os.path.dirname(HERE))
def read(p): return open(p, encoding='utf-8').read()
def src(p): return read(os.path.join(SRC, p))
def b64(b): return base64.b64encode(b).decode('ascii')
def raw(p): return open(os.path.join(SRC, p), 'rb').read()
def one(s, a, b, n=1):
    if s.count(a) != n: raise SystemExit('expected %d of %r, found %d' % (n, a[:60], s.count(a)))
    return s.replace(a, b)
def js_safe(s): return re.sub(r'</(script)', r'<\\/\1', s, flags=re.I).replace('<!--', '<\\!--')

# ---------- the app ----------
html, js, css = src('index.html'), src('app.js'), src('app.css')
js = one(js, "window.MIFTAH_PACK='lessons.js';", "window.MIFTAH_PACK='inline';") + ';\n' + src('lessons.js')
js, n = re.subn(r'(\w+)\.clock=null', r'\1.clock=window.__designClock||null', js); assert n == 1, n   # the held clock: the sample weeks stay recent
css = re.sub(r'url\((fonts/[^)]+\.woff2)\)', lambda m: 'url(data:font/woff2;base64,%s)' % b64(raw(m.group(1))), css)
css, n = re.subn(r'url\("?\.\./img/door/leaves-s\.webp"?\)', 'var(--design-door)', css); assert n > 0
assert not re.search(r'url\((?!"?(?:data:|#))', css), 'a picture the style sheet asks for is not inside the file'
css = ':root{--design-door:url(data:image/webp;base64,%s)}\n' % b64(raw('img/door/leaves-s.webp')) + css

# ---------- pictures, the Lab's modules, and the Lab's own page with its scripts inside it ----------
files = {}
for top in ('img', 'sims/studio', 'quran'):
    for root, _, names in os.walk(os.path.join(SRC, top)):
        for f in names:
            if f.rsplit('.', 1)[-1] in ('webp', 'png', 'svg', 'js', 'woff2'):
                p = os.path.relpath(os.path.join(root, f), SRC).replace(os.sep, '/'); files[p] = raw(p)
for face in ('art', 'head', 'num'):
    file = 'fonts/mushaf-' + face + '.woff2'
    files[file] = raw(file)
files['img/icon.svg'] = raw('icon.svg'); js = one(js, 'src="icon.svg"', 'src="img/icon.svg"')
lab = src('sims/index.html')
lab = re.sub(r'(<meta http-equiv="Content-Security-Policy" content=")[^"]*', r"\1default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'", lab)
lab = re.sub(r'<script src="([^"]+)"></script>', lambda m: '<script>' + js_safe(src('sims/' + m.group(1))) + '</script>', lab); assert '<script src' not in lab
files['sims/index.html'] = lab.encode('utf-8')

# ---------- the design system as data ----------
found = read(os.path.join(ROOT, 'web/css/01-foundation.css')); house = read(os.path.join(ROOT, 'web/css/18-house.css'))
val = lambda name, s=found: re.search(r'%s:([^;}]+)' % re.escape(name), s).group(1).strip()
hues = lambda pre: {m.group(1): m.group(2) for m in re.finditer(r'(?m)^%s\.h-(\w+)\{--h:(#\w+)' % re.escape(pre), found)}
dark, light = hues(''), hues(':root[data-theme=light] ')
sizes = re.findall(r'font-size:(?:calc\()?([\d.]+)px', css); use = {}
for s in sizes: use[float(s)] = use.get(float(s), 0) + 1
common = sorted(sorted(use, key=lambda k: -use[k])[:14])
tokens = {
 'colour': [['--bg', 'Page'], ['--s1', 'Card'], ['--s2', 'Quiet field'], ['--s3', 'Pressed'], ['--t1', 'Text'], ['--t2', 'Second text'], ['--t3', 'Third text'], ['--accent', 'What can be done'], ['--on-accent', 'Text on it'], ['--tint', 'Chosen'], ['--gold', 'Earned'], ['--gold2', 'Earned, as text'], ['--ok', 'Right'], ['--bad', 'Not yet'], ['--ivory', 'Ivory'], ['--wood-d', 'Rosewood']],
 'hues': [[h.capitalize(), light[h], dark[h]] for h in dark],
 'space': [['--sp%d' % i, val('--sp%d' % i)] for i in range(1, 7)], 'radii': [['--' + r, val('--' + r)] for r in ('r1', 'r2', 'r3', 'r-md', 'r-lg', 'r-xl')],
 'arabic': 'اطرح الآحاد أولًا، وحين يصغر الرقم الأعلى استلف عشرة.',
 'sizes': 'The style sheets use %d different sizes. The most used are %s pixels.' % (len(use), ', '.join(('%g' % s) for s in common)),
}
cannot = [[a, {'both': 'both', 'Android': 'Android', 'Windows': 'Windows'}.get(b, 'file')] for a, b in dna.CANNOT]
data = {'about': dna.ABOUT, 'ages': dna.AGES, 'keep': dna.KEEP, 'ask': dna.ASK, 'cannot': cannot, 'layout': dna.LAYOUT, 'motion': dna.MOTION, 'files': dna.FILES, 'screens': dna.SCREENS, 'devices': dna.DEVICES, 'tokens': tokens}

# ---------- the note at the top, for whoever or whatever opens the source ----------
note = """<!--
MIFTĀḤ: THE WHOLE APP IN ONE FILE, FOR A DESIGN REVIEW.
Everything here is the real app: its own scripts, styles, pictures and lessons. The family in it is invented. Nothing is saved or sent.

1. Read the design system first: the script tag with id "miftah-design" (plain data), or open #/design in the page.
2. Rules in "keep" cannot be broken by a suggestion. "cannot" lists what only the installed apps do.
3. Move with the "Design review" tab on the right edge, which is not part of the app, or from a script:
     MiftahReview.go('room/math')      any route in MiftahReview.screens
     MiftahReview.who('huda')          safa 3, yusuf 6, maryam 9, bilal 13, huda 16, or new (the first opening)
     MiftahReview.lang('ar')  .theme('dark')  .text(1.6)  .motion('off')
     MiftahReview.device('fold')       small, phone, cover, fold, foldbook, foldtable, tablet, tabletside, laptop, desktop, three
   Or in the address: ?who=huda&lang=ar&theme=dark&text=1.3&go=room/math   Add &bar=0 to hide the tab for screenshots.
4. The layout follows the window. From 1000 pixels wide with a mouse it is the Windows app; below that it is the Android app.
   &edition=android or &edition=windows fixes it. For the exact tablet and foldable layouts use the devices above.
-->
"""
state = read(STATE); json.loads(state)
clock = int(datetime(2026, 12, 23, 10, 0).timestamp() * 1000)
version = re.search(r'(?m)^name=(.+)$', read(os.path.join(ROOT, 'version.txt'))).group(1).strip()
csp = ("default-src 'none'; script-src 'unsafe-inline' blob:; style-src 'unsafe-inline'; img-src data: blob:; font-src data: blob:; connect-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'; "
       "media-src https://www.hisnmuslim.com https://everyayah.com https://audio.qurancdn.com; frame-src 'self' blob: file:")
html = re.sub(r'<meta http-equiv="Content-Security-Policy" content="[^"]*">', '<meta http-equiv="Content-Security-Policy" content="%s">' % csp, html)
html = re.sub(r'<link rel="preload"[^>]*>\n?', '', html)
html = one(html, '<link rel="icon" href="icon.svg" type="image/svg+xml">', '<link rel="icon" href="data:image/svg+xml;base64,%s" type="image/svg+xml">' % b64(raw('icon.svg')))
html = one(html, '<link rel="stylesheet" href="app.css">', '<style>\n' + css + '\n</style>')
first = ('<script type="application/json" id="miftah-design">' + json.dumps(data, ensure_ascii=False).replace('</', '<\\/') + '</script>\n' +
         '<script type="application/json" id="sample-family" data-clock="%d">' % clock + state.replace('</', '<\\/') + '</script>\n' +
         ''.join('<script type="text/plain" id="f:%s">%s</script>\n' % (p, b64(files[p])) for p in sorted(files)) +
         '<script>window.__designVersion=%s;' % json.dumps(version) + js_safe(read(os.path.join(HERE, 'before.js'))).replace("D.VERSION || ''", 'window.__designVersion') + '</script>\n<script>' + src('theme0.js') + '</script>')
html = one(html, '<script src="theme0.js" data-early></script>', first)
html = one(html, '<script src="app.js"></script>', '<script>\n' + js_safe(src('quran-rest.js')) + '</script>\n<script>\n' + js_safe(js) + '\n</script>\n<script>\n' + js_safe(read(os.path.join(HERE, 'after.js'))) + '\n</script>')
html = re.sub(r'(<!doctype html>\s*)', lambda m: m.group(1) + note, html, count=1, flags=re.I)
html = re.sub(r'<title>[^<]*</title>', '<title>Miftāḥ, for design review</title>', html)
os.makedirs(os.path.dirname(os.path.abspath(OUT)), exist_ok=True)
open(OUT, 'w', encoding='utf-8', newline='\n').write(html)
print('design file: %s, %.1f MB, %d files inside, app %s' % (OUT, len(html.encode('utf-8')) / 1048576, len(files), version))
