"""Compile an isolated store variant. Never modify the GitHub sources or reuse APK dex."""
from pathlib import Path
import re
import subprocess
import sys
import tempfile
import zipfile

FORBIDDEN = (b'REQUEST_INSTALL_PACKAGES', b'MANAGE_UNKNOWN_APP_SOURCES',
             b'canRequestPackageInstalls', b'application/vnd.android.package-archive',
             b'Miftah-update.apk', b'Miftah.apk', b'UpdateSignature', b'updHandOver',
             b'updateCheck', b'updateInstall', b'latest/download/version.json')


def check_dex(data):
    if not data.startswith(b'dex\n') or b'window.MIFTAH_PLAY=true' not in data:
        raise ValueError('Missing Play bridge')
    for marker in FORBIDDEN:
        if marker in data:
            raise ValueError('Updater in Play dex: ' + marker.decode())


def check_bundle(path):
    with zipfile.ZipFile(path) as bundle:
        dex = [f for f in bundle.namelist() if f.endswith('.dex')]
        if dex != ['base/dex/classes.dex']:
            raise ValueError('Unexpected Play dex layout')
        check_dex(bundle.read(dex[0]))
        manifest = bundle.read('base/manifest/AndroidManifest.xml')
        if FORBIDDEN[0] in manifest or 'base/assets/update-public-key.txt' in bundle.namelist():
            raise ValueError('Updater in Play manifest or assets')
    print('Play bundle verified: store bridge, no installer code, permission or update key')


def compile_play(out, android, d8):
    out = Path(out)
    with tempfile.TemporaryDirectory(dir=out) as stage:
        stage = Path(stage)
        classes = stage / 'classes'
        classes.mkdir()
        sources = list((out / 'gen').rglob('*.java'))
        for source in Path('android/src').rglob('*.java'):
            if source.name == 'UpdateSignature.java':
                continue
            content = source.read_text(encoding='utf-8')
            if source.name in ('MainActivity.java', 'ShareProvider.java'):
                # Delimit complete, optional regions in the source. A missed marker fails the build.
                content, count = re.subn(r'/\* APK_ONLY \*/.*?/\* END_APK \*/', '', content, flags=re.S)
                if count != (8 if source.name == 'MainActivity.java' else 1):
                    raise ValueError('Review APK-only regions in ' + str(source))
                source = stage / source.name
                source.write_text(content, encoding='utf-8')
            sources.append(source)
        subprocess.run(['javac','-nowarn','-encoding','UTF-8','--release','8','-classpath',
                        android,'-d',str(classes),*map(str,sources)], check=True)
        subprocess.run(['java','-cp',d8,'com.android.tools.r8.D8','--release','--min-api',
                        '26','--lib',android,'--output',str(stage),
                        *map(str,classes.rglob('*.class'))], check=True)
        if len(list(stage.glob('*.dex'))) != 1:
            raise ValueError('Unexpected number of dex files')
        data = (stage / 'classes.dex').read_bytes()
        check_dex(data)
        (out / 'play.dex').write_bytes(data)
        print('Play dex verified')


if __name__ == '__main__':
    if len(sys.argv) == 2:
        check_bundle(sys.argv[1])
    else:
        compile_play(*sys.argv[1:])
