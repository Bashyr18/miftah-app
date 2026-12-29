"""Release web bundle: one minified script and one minified stylesheet, fonts preloaded.
Usage: python tools/bundle.py <web dir> <out dir>
The dev page (web/index.html) keeps its separate files; only the APK ships the bundle."""
import hashlib, json, os, re, sys, shutil, subprocess
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from concurrent.futures import ThreadPoolExecutor
import css_fast

WEB, OUT = sys.argv[1], sys.argv[2]
ROOT = os.path.dirname(os.path.abspath(__file__))
ESB = os.path.join(os.path.dirname(ROOT), 'node_modules', '.bin', 'esbuild' + ('.cmd' if os.name == 'nt' else ''))   # npm ci at the repo root
PRELOAD = ['fonts/Quicksand-400-700-latin.woff2', 'fonts/Amiri-400-arabic.woff2', 'fonts/AmiriQuran-400-arabic.woff2']

html = open(os.path.join(WEB, 'index.html'), encoding='utf-8').read()
scripts = re.findall(r'<script src="([^"]+)"></script>', html)
styles = re.findall(r'<link rel="stylesheet" href="([^"]+)">', html)


def esbuild(src, loader):
    r = subprocess.run([ESB, '--loader=' + loader, '--minify', '--target=es2017', '--charset=utf8', '--legal-comments=none'],
                       input=src.encode('utf-8'), capture_output=True)
    if r.returncode:
        sys.exit(r.stderr.decode('utf-8', 'replace'))
    return r.stdout.decode('utf-8')


def read(p):
    return open(os.path.join(WEB, p), encoding='utf-8').read()


# each file is its own IIFE or global assignment, so plain concatenation keeps document order and behaviour
# The written lessons, their pictures and the workbook pages only add to lists, so they can arrive after the first page is on the screen (A.pack in core.js).
PACK = re.compile(r'^js/(lesson/(scenes-|book-own)|curriculum/(cur-full-|cur-cases))')
main, later = [p for p in scripts if not PACK.match(p)], [p for p in scripts if PACK.match(p)]
with ThreadPoolExecutor(3) as pool:
    a = pool.submit(esbuild, ';\n'.join(read(p) for p in main), 'js')
    b = pool.submit(esbuild, ';\n'.join(read(p) for p in later), 'js')
    c = pool.submit(esbuild, '\n'.join(read(p) for p in styles), 'css')
    js, pack, css = a.result(), b.result(), css_fast.fast(c.result())
# The two files must belong together: each carries the build's own number, and the first knows how much the second holds. A.packIn in core.js
# refuses anything else, so a lost or damaged file is an error on the screen and never a quieter lesson.
build = hashlib.sha256((js + pack).encode('utf-8')).hexdigest()[:16]
EMPTY = "window.MIFTAH_PACK='lessons.js';window.MIFTAH_BUILD={id:'%s',n:null};" % build
js, pack = EMPTY + js, "window.A.packIn('%s',function(){%s\n});\n" % (build, pack)
os.makedirs(OUT, exist_ok=True)
open(os.path.join(OUT, 'app.js'), 'w', encoding='utf-8').write(js)
open(os.path.join(OUT, 'lessons.js'), 'w', encoding='utf-8').write(pack)
open(os.path.join(OUT, 'app.css'), 'w', encoding='utf-8').write(css)
shutil.copytree(os.path.join(WEB, 'fonts'), os.path.join(OUT, 'fonts'), dirs_exist_ok=True)
shutil.copy(os.path.join(WEB, 'icon.svg'), OUT)
shutil.copy(os.path.join(WEB, 'theme0.js'), OUT)   # runs in <head> before the styles, so the first frame is already the right theme
shutil.copy(os.path.join(WEB, 'quran-rest.js'), OUT)
shutil.copytree(os.path.join(WEB, 'quran'), os.path.join(OUT, 'quran'), dirs_exist_ok=True)
shutil.copytree(os.path.join(WEB, 'sims'), os.path.join(OUT, 'sims'), dirs_exist_ok=True, ignore=shutil.ignore_patterns('.*', '*.tmp'))
# the first drawn doors and doorways stay in the project; the app now shows the photographs in img/door and img/rooms
RETIRED = re.compile(r'^(portal-.*|door-(frame|left|right)|lock-hero)\.webp$')
shutil.copytree(os.path.join(WEB, 'img'), os.path.join(OUT, 'img'), dirs_exist_ok=True, ignore=lambda folder, names: [n for n in names if os.path.basename(folder) == 'art' and RETIRED.match(n)])
if os.path.isdir(os.path.join(WEB, 'audio')):   # your own recordings for adhkār without a verified one
    if os.path.samefile(WEB, OUT):
        raise ValueError('Bundle output must differ from source')
    def omit_unmatched(folder, names):
        return ['10.ogg', '18.ogg'] if os.path.basename(folder) == 'd' else []
    shutil.copytree(os.path.join(WEB, 'audio'), os.path.join(OUT, 'audio'), dirs_exist_ok=True, ignore=omit_unmatched)
    # Incremental builds must not retain clips from a previous bundle.
    for clip in ('10.ogg', '18.ogg'):
        old = os.path.join(OUT, 'audio', 'd', clip)
        if os.path.isfile(old): os.remove(old)

head = ''.join('<link rel="preload" href="%s" as="font" type="font/woff2" crossorigin>\n' % f for f in PRELOAD)
html = re.sub(r'(<link rel="stylesheet" href="[^"]+">\n)+', head + '<link rel="stylesheet" href="app.css">\n', html)
html = re.sub(r'(<script src="[^"]+"></script>\n)+', '<script src="app.js"></script>\n', html)
open(os.path.join(OUT, 'index.html'), 'w', encoding='utf-8').write(html)
# what the finished pair really holds, counted by running it, goes into the first file
r = subprocess.run(['node', os.path.join(ROOT, 'pack-count.js'), OUT], capture_output=True, encoding='utf-8')
if r.returncode:
    sys.exit('the lessons do not run: ' + r.stdout + r.stderr)
count = json.loads(r.stdout)
if min(count.values()) < 1:
    sys.exit('the lessons are empty: ' + r.stdout)
js = js.replace(EMPTY, EMPTY.replace('n:null', 'n:' + json.dumps(count, separators=(',', ':'))), 1)
open(os.path.join(OUT, 'app.js'), 'w', encoding='utf-8').write(js)
before = sum(os.path.getsize(os.path.join(WEB, p)) for p in scripts + styles)
print('bundle: %d files, %d KB -> %d KB' % (len(scripts) + len(styles), before // 1024, (len(js.encode()) + len(pack.encode()) + len(css.encode())) // 1024) + ', build %s, %s' % (build, ', '.join('%d %s' % (v, k) for k, v in count.items())))
