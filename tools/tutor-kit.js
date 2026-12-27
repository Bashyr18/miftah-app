/* A small page for tests: the real scripts, in the real order, with a fixed clock. */
const fs = require('fs'), path = require('path');
const { JSDOM, VirtualConsole } = require('jsdom');
exports.boot = function (stored, iso, from) {
  const root = from || path.join(__dirname, '..', 'web');   /* a finished bundle can be opened the same way */
  const page = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const scripts = [...page.matchAll(/<script src="([^"]+)"/g)].map(m => m[1]);
  const html = page.replace(/<meta http-equiv[^>]*>/, '').replace(/<link[^>]*>/g, '').replace(/<script src="[^"]*"[^>]*><\/script>/g, '');
  const errors = [], vc = new VirtualConsole();
  vc.on('error', e => errors.push(String(e && e.stack || e)));
  vc.on('jsdomError', e => { if (!/Not implemented|canvas/i.test(String(e))) errors.push(String(e.stack || e)); });
  const w = new JSDOM(html, { url: 'https://appassets.androidplatform.net/index.html', runScripts: 'outside-only', pretendToBeVisual: true, virtualConsole: vc }).window;
  Object.defineProperty(w.crypto, 'subtle', { value: require('node:crypto').webcrypto.subtle });
  w.TextEncoder = TextEncoder; w.matchMedia = () => ({ matches: true, addEventListener() { }, addListener() { } });
  w.Element.prototype.animate = () => ({ finish() { }, cancel() { }, onfinish: null });
  w.Element.prototype.scrollIntoView = () => { };
  w.HTMLCanvasElement.prototype.getContext = () => new Proxy({}, { get: (t, k) => /Gradient/.test(k) ? () => ({ addColorStop() { } }) : k === 'getImageData' ? () => ({ data: new Uint8ClampedArray(4 * 240 * 240) }) : k === 'measureText' ? () => ({ width: 10 }) : () => { }, set: () => true });
  w.Path2D = function () { }; w.Audio = function () { return { play() { return Promise.resolve(); }, pause() { }, removeAttribute() { } }; }; w.scrollTo = () => { };
  if (stored) w.localStorage.setItem('miftah.v1', JSON.stringify(stored));
  if (iso) w.eval('(function(){var R=Date;window.__t=' + new Date(iso).getTime() + ';window.Date=function(a,b,c,d,e,f){if(arguments.length===0)return new R(window.__t);if(arguments.length===1)return new R(a);return new R(a,b,c||1,d||0,e||0,f||0)};window.Date.prototype=R.prototype;window.Date.now=function(){return window.__t};window.Date.UTC=R.UTC;window.Date.parse=R.parse;})()');
  for (const s of scripts) { w.eval(fs.readFileSync(path.join(root, s), 'utf8')); if (s === 'js/core/core.js' || s === 'app.js') w.A.quranAll = done => { if (done) done(); }; }
  return { w, A: w.A, errors, go: h => { w.location.hash = '#/' + h; w.A.rerender(); } };
};
exports.tally = function (name) {
  let pass = 0, fail = 0;
  return { ok(c, m) { if (c) pass++; else { fail++; if (fail < 80) console.log('FAIL ' + m); } return !!c; }, done() { console.log(`${name}: ${pass} passed, ${fail} failed`); process.exitCode = fail ? 1 : 0; } };
};
