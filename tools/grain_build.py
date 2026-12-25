"""Grain for the moving pictures: small tiles that repeat without a seam, made here from noise, nothing downloaded.
Writes web/js/lesson/scene-grain.js. Each tile is black or white with a soft alpha, laid over a lit colour by scene.js.
Run: python tools/grain_build.py"""
import base64, io, os
import numpy as np
from PIL import Image
N = 128
rng = np.random.default_rng(7)
fx, fy = np.meshgrid(np.fft.fftfreq(N) * N, np.fft.fftfreq(N) * N)
def noise(sx, sy, falloff=1.0):
    """noise that wraps: sx, sy are how many waves cross the tile"""
    f = np.fft.fft2(rng.standard_normal((N, N))) * np.exp(-((fx / sx) ** 2 + (fy / sy) ** 2) ** falloff)
    v = np.real(np.fft.ifft2(f)); return (v - v.mean()) / v.std()
def wood():
    y = np.arange(N)[:, None] / N
    bend = noise(2, 2) * .035
    rings = np.sin(2 * np.pi * (y + bend) * 9) * .5 + np.sin(2 * np.pi * (y + bend * 1.6) * 23) * .35
    return rings * .75 + noise(3, 60) * .6
def soil(): return noise(34, 34) * .7 + noise(9, 9) * .6 - np.clip(noise(20, 20) - 1.5, 0, 2) * 2.2
def grass(): return noise(46, 7) * .95 + noise(5, 5) * .45
def stone(): return noise(50, 50) * .4 + noise(6, 6) * .7 + noise(16, 16) * .35
out = {}
for name, fn, a in (('wood', wood, .16), ('soil', soil, .2), ('grass', grass, .14), ('stone', stone, .13)):
    v = np.clip(fn(), -2, 2) / 2
    im = np.zeros((N, N, 2), np.uint8); im[..., 0] = np.where(v > 0, 255, 0); im[..., 1] = np.round(np.abs(v) * a * 255 / 6) * 6
    b = io.BytesIO(); Image.fromarray(im, 'LA').save(b, 'WEBP', lossless=False, quality=55, alpha_quality=60, method=6)
    out[name] = base64.b64encode(b.getvalue()).decode(); print(name, len(out[name]))
p = os.path.join(os.path.dirname(__file__), '..', 'web', 'js', 'lesson', 'scene-grain.js')
open(p, 'w', newline='\n').write("/* Made by tools/grain_build.py. Do not edit by hand. */\nwindow.GRAIN = {\n" + ',\n'.join("  %s: '%s'" % kv for kv in out.items()) + "\n};\n")
