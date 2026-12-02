"""Builds dist/Miftah-<version>.msix, the Microsoft Store package, from dist/Miftah.exe.

    python -I tools/build_windows.py          first: the app itself
    python -I tools/build_msix.py             the Store package, with the identity in store/msstore.json
    python -I tools/build_msix.py --local     a package with a stand-in identity, to check that it builds

The Store signs the package it distributes, so the upload needs no certificate of ours and installs without a
SmartScreen warning. Inside the package the app knows it came from the Store (windows/app/src/bridge.rs, packaged):
the Store updates it, so its own updater is off, and its data lives in the package's own folder
(windows/common/src/installer.rs, data_dir). Needs the Windows SDK (makeappx, makepri), Microsoft Edge and Pillow."""
import glob, io, json, os, shutil, subprocess, sys, tempfile
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DIST = os.environ.get('MIFTAH_DIST') or os.path.join(ROOT, 'dist')
LOCAL = '--local' in sys.argv


def sdk_tool(name):
    found = sorted(glob.glob(r'C:\Program Files (x86)\Windows Kits\10\bin\10.*\x64\%s' % name))
    if not found:
        raise SystemExit(name + ' not found: install the Windows SDK')
    return found[-1]


def edge():
    for p in (r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe', r'C:\Program Files\Microsoft\Edge\Application\msedge.exe'):
        if os.path.exists(p):
            return p
    raise SystemExit('Microsoft Edge not found')


def render_icon(tmp, px=1024):
    """web/icon.svg drawn by Edge at full size, with its rounded corners kept transparent."""
    page = os.path.join(tmp, 'icon.html')
    svg = io.open(os.path.join(ROOT, 'web', 'icon.svg'), encoding='utf8').read()
    io.open(page, 'w', encoding='utf8').write('<!doctype html><style>html,body{margin:0;background:transparent}svg{display:block;width:%dpx;height:%dpx}</style>%s' % (px, px, svg))
    out = os.path.join(tmp, 'icon.png')
    subprocess.run([edge(), '--headless=new', '--disable-gpu', '--hide-scrollbars', '--default-background-color=00000000',
                    '--user-data-dir=' + os.path.join(tmp, 'edge'), '--window-size=%d,%d' % (px, px), '--screenshot=' + out,
                    'file:///' + page.replace('\\', '/')], check=True, capture_output=True, timeout=120)
    im = Image.open(out).convert('RGBA')
    if im.size != (px, px):
        im = im.crop((0, 0, px, px))
    return im


def square(icon, size, inset=0.0):
    im = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    inner = max(1, round(size * (1 - 2 * inset)))
    off = (size - inner) // 2
    im.alpha_composite(icon.resize((inner, inner), Image.LANCZOS), (off, off))
    return im


def wide(icon, w, h):
    im = Image.new('RGBA', (w, h), (11, 13, 20, 255))
    side = round(h * 0.72)
    im.alpha_composite(icon.resize((side, side), Image.LANCZOS), ((w - side) // 2, (h - side) // 2))
    return im


def identity():
    if LOCAL:
        return {'displayName': 'Miftāḥ', 'identityName': 'Miftah.LocalTest', 'publisher': 'CN=Miftah Local Test', 'publisherDisplayName': 'Miftah'}
    cfg = json.load(io.open(os.path.join(ROOT, 'store', 'msstore.json'), encoding='utf8'))
    missing = [k for k in ('identityName', 'publisher', 'publisherDisplayName') if str(cfg.get(k, '')).startswith('FILL')]
    if missing:
        raise SystemExit('Fill %s in store/msstore.json from Partner Center (Product identity), or pass --local' % ', '.join(missing))
    return cfg


def xml(s):
    return s.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;').replace('"', '&quot;')


v = dict(l.strip().split('=', 1) for l in open(os.path.join(ROOT, 'version.txt'), encoding='utf8') if '=' in l)
version = '.'.join((v['name'].split('.') + ['0', '0', '0'])[:3]) + '.0'   # the Store requires the fourth part to be 0
exe = os.path.join(DIST, 'Miftah.exe')
if not os.path.exists(exe):
    raise SystemExit('missing ' + exe + ': run python -I tools/build_windows.py first')
ident = identity()

tmp = tempfile.mkdtemp(prefix='miftah-msix-')
try:
    stage = os.path.join(tmp, 'stage'); assets = os.path.join(stage, 'Assets'); os.makedirs(assets)
    shutil.copyfile(exe, os.path.join(stage, 'Miftah.exe'))
    icon = render_icon(tmp)
    for scale in (100, 125, 150, 200, 400):
        f = scale / 100
        square(icon, round(44 * f)).save(os.path.join(assets, 'Square44x44Logo.scale-%d.png' % scale))
        square(icon, round(150 * f), 0.16).save(os.path.join(assets, 'Square150x150Logo.scale-%d.png' % scale))
        wide(icon, round(310 * f), round(150 * f)).save(os.path.join(assets, 'Wide310x150Logo.scale-%d.png' % scale))
        square(icon, round(50 * f)).save(os.path.join(assets, 'StoreLogo.scale-%d.png' % scale))
    for t in (16, 20, 24, 30, 32, 36, 40, 48, 60, 64, 72, 80, 96, 256):
        for alt in ('', '_altform-unplated', '_altform-lightunplated'):
            square(icon, t).save(os.path.join(assets, 'Square44x44Logo.targetsize-%d%s.png' % (t, alt)))

    manifest = '''<?xml version="1.0" encoding="utf-8"?>
<Package xmlns="http://schemas.microsoft.com/appx/manifest/foundation/windows10"
         xmlns:uap="http://schemas.microsoft.com/appx/manifest/uap/windows10"
         xmlns:rescap="http://schemas.microsoft.com/appx/manifest/foundation/windows10/restrictedcapabilities"
         IgnorableNamespaces="uap rescap">
  <Identity Name="{name}" Publisher="{publisher}" Version="{version}" ProcessorArchitecture="x64" />
  <Properties>
    <DisplayName>{display}</DisplayName>
    <PublisherDisplayName>{pubname}</PublisherDisplayName>
    <Logo>Assets\\StoreLogo.png</Logo>
  </Properties>
  <Dependencies>
    <TargetDeviceFamily Name="Windows.Desktop" MinVersion="10.0.17763.0" MaxVersionTested="10.0.26100.0" />
  </Dependencies>
  <Resources>
    <Resource Language="en-us" />
    <Resource Language="ar" />
  </Resources>
  <Applications>
    <Application Id="Miftah" Executable="Miftah.exe" EntryPoint="Windows.FullTrustApplication">
      <uap:VisualElements DisplayName="{display}" Description="An Islamic homeschool for children aged 2 to 18. Free, private, works offline."
                          BackgroundColor="transparent" Square150x150Logo="Assets\\Square150x150Logo.png" Square44x44Logo="Assets\\Square44x44Logo.png">
        <uap:DefaultTile Wide310x150Logo="Assets\\Wide310x150Logo.png" ShortName="{display}" />
      </uap:VisualElements>
      <Extensions>
        <uap:Extension Category="windows.fileTypeAssociation">
          <uap:FileTypeAssociation Name="miftahfamily">
            <uap:DisplayName>Miftāḥ family file</uap:DisplayName>
            <uap:Logo>Assets\\StoreLogo.png</uap:Logo>
            <uap:SupportedFileTypes><uap:FileType>.miftah</uap:FileType></uap:SupportedFileTypes>
          </uap:FileTypeAssociation>
        </uap:Extension>
      </Extensions>
    </Application>
  </Applications>
  <Capabilities>
    <Capability Name="internetClient" />
    <Capability Name="privateNetworkClientServer" />
    <rescap:Capability Name="runFullTrust" />
  </Capabilities>
</Package>
'''.format(name=xml(ident['identityName']), publisher=xml(ident['publisher']), version=version,
           display=xml(ident.get('displayName') or 'Miftāḥ'), pubname=xml(ident['publisherDisplayName']))
    io.open(os.path.join(stage, 'AppxManifest.xml'), 'w', encoding='utf8').write(manifest)

    makepri = sdk_tool('makepri.exe')
    cfg = os.path.join(tmp, 'priconfig.xml')
    subprocess.run([makepri, 'createconfig', '/cf', cfg, '/dq', 'en-US', '/pv', '10.0.0', '/o'], check=True, capture_output=True)
    subprocess.run([makepri, 'new', '/pr', stage, '/cf', cfg, '/mn', os.path.join(stage, 'AppxManifest.xml'),
                    '/of', os.path.join(stage, 'resources.pri'), '/o'], check=True, capture_output=True)

    out = os.path.join(DIST, 'Miftah-%s%s.msix' % (v['name'], '-local' if LOCAL else ''))
    r = subprocess.run([sdk_tool('makeappx.exe'), 'pack', '/d', stage, '/p', out, '/o'], capture_output=True, text=True)
    if r.returncode != 0:
        raise SystemExit(r.stdout + r.stderr)
    print('%s %s (%s) %.1f MB' % (os.path.relpath(out, ROOT), version, ident['identityName'], os.path.getsize(out) / 1048576))
finally:
    shutil.rmtree(tmp, ignore_errors=True)
