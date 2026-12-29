/* Runs first in the design-review file (tools/design/build.py). It gives the page what the phone and the computer give it, so the design seen here is the
   design people see: the Windows app's frame on a wide window, the Android app's layout elsewhere, and a sample family. Nothing here is part of the app.
   Nothing is written to the browser's storage except this file's own choices, and nothing leaves the page. */
(function () {
  'use strict';
  var D = window.__design = { note: function () { } }, html = document.documentElement;

  /* ---------- the choices: from the address, else from the last ones made in this tab ---------- */
  var q = {}; try { new URLSearchParams(location.search).forEach(function (v, k) { q[k] = v; }); } catch (e) { }
  var kept = {}, SK = 'miftah.design'; D.framed = q.frame === '1';
  if (!D.framed) try { kept = JSON.parse(sessionStorage.getItem(SK) || '{}') || {}; } catch (e) { }
  var O = D.o = {
    who: q.who || kept.who || 'maryam', lang: q.lang || kept.lang || 'en', theme: q.theme || kept.theme || 'light', text: +(q.text || kept.text || 1) || 1,
    edition: q.edition || kept.edition || 'auto', motion: q.motion || kept.motion || 'calm', bar: q.bar === '0' ? 0 : 1, dp: q.dp || '', fold: q.fold || ''
  };
  D.keep = function (route) { if (D.framed) return; try { sessionStorage.setItem(SK, JSON.stringify(Object.assign({}, O, { route: route || (location.hash || '').replace(/^#\/?/, ''), state: D.mem && D.mem['miftah.v1'] }))); } catch (e) { try { sessionStorage.setItem(SK, JSON.stringify(O)); } catch (x) { } } };
  D.forget = function () { try { sessionStorage.removeItem(SK); } catch (e) { } };
  /* a wide window with a mouse is a computer; a tablet on its side is not */
  var coarse = false; try { coarse = matchMedia('(pointer:coarse)').matches; } catch (e) { }
  D.wants = function () { return O.edition !== 'auto' ? O.edition : innerWidth >= 1000 && !coarse ? 'windows' : 'android'; };
  D.edition = D.wants(); html.setAttribute('data-design-edition', D.edition);

  /* ---------- the files inside this file: pictures and the Lab's modules become short local addresses the first time they are asked for ---------- */
  var url = Object.create(null), back = Object.create(null), TYPE = { woff2: 'font/woff2', webp: 'image/webp', png: 'image/png', svg: 'image/svg+xml', js: 'text/javascript', html: 'text/html' };
  function local(p) {
    if (url[p]) return url[p];
    var n = document.getElementById('f:' + p); if (!n) return null;
    var b = atob(n.textContent), a = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) a[i] = b.charCodeAt(i);
    var u = URL.createObjectURL(new Blob([a], { type: TYPE[p.split('.').pop()] })); n.remove(); back[u] = p; return url[p] = u;
  }
  var PATH = /(?:\.\.\/)?((?:img|sims)\/[\w\/.-]+\.(?:webp|png|svg|js|html))/g;
  function fix(s) { return typeof s === 'string' && (s.indexOf('img/') >= 0 || s.indexOf('sims/') >= 0) ? s.replace(PATH, function (m, p) { var u = local(p); if (!u) (D.missing = D.missing || []).push(p); return u || m; }) : s; }
  D.file = function (p) { return local(p); };
  window.ASSETS = new Proxy({}, { get: function (o, p) { return typeof p === 'string' ? local(p) || undefined : undefined; } });   /* A.asset in core.js looks here first */
  function setter(proto, name) {
    var d = proto && Object.getOwnPropertyDescriptor(proto, name); if (!d || !d.set) return;
    Object.defineProperty(proto, name, { configurable: true, enumerable: d.enumerable, get: d.get, set: function (v) { d.set.call(this, fix(v)); } });
  }
  setter(Element.prototype, 'innerHTML'); setter(Element.prototype, 'outerHTML'); setter(HTMLImageElement.prototype, 'src'); setter(HTMLImageElement.prototype, 'srcset');
  setter(HTMLScriptElement.prototype, 'src'); setter(HTMLIFrameElement.prototype, 'src'); setter(CSSStyleDeclaration.prototype, 'cssText'); setter(CSSStyleDeclaration.prototype, 'background'); setter(CSSStyleDeclaration.prototype, 'backgroundImage');
  var ins = Element.prototype.insertAdjacentHTML; Element.prototype.insertAdjacentHTML = function (w, h) { return ins.call(this, w, fix(h)); };
  var seta = Element.prototype.setAttribute; Element.prototype.setAttribute = function (k, v) { return seta.call(this, k, /^(src|srcset|href|xlink:href|style)$/.test(k) ? fix(v) : v); };
  var geta = Element.prototype.getAttribute; Element.prototype.getAttribute = function (k) {   /* the app compares the address it asked for */
    var v = geta.call(this, k); if (k !== 'src' || !v || v.slice(0, 5) !== 'blob:') return v; var h = v.indexOf('#'), u = h < 0 ? v : v.slice(0, h); return back[u] ? back[u] + (h < 0 ? '' : v.slice(h)) : v;
  };
  var setp = CSSStyleDeclaration.prototype.setProperty; CSSStyleDeclaration.prototype.setProperty = function (k, v, i) { return setp.call(this, k, fix(v), i || ''); };

  /* ---------- a store that lives only as long as the page ---------- */
  var mem = D.mem = {}, shop = {
    getItem: function (k) { k = String(k); return Object.prototype.hasOwnProperty.call(mem, k) ? mem[k] : null; }, setItem: function (k, v) { mem[String(k)] = String(v); }, removeItem: function (k) { delete mem[k]; },
    clear: function () { Object.keys(mem).forEach(function (k) { delete mem[k]; }); }, key: function (i) { return Object.keys(mem)[i] || null; }, get length() { return Object.keys(mem).length; }
  };
  try { Object.defineProperty(window, 'localStorage', { configurable: true, value: shop }); } catch (e) { }

  /* ---------- the family ---------- */
  D.KIDS = { safa: 'kid0', yusuf: 'kid1', maryam: 'kid2', bilal: 'kid3', huda: 'kid4' };
  D.sample = function () { return JSON.parse(document.getElementById('sample-family').textContent); };
  D.CLOCK = +document.getElementById('sample-family').getAttribute('data-clock'); window.__designClock = D.CLOCK;
  D.make = function () {
    if (O.who === 'new') return JSON.stringify({ profiles: [], data: {}, lang: O.lang, theme: O.theme, motion: O.motion, sndV: 1, savedAt: 1 });
    var s = D.sample(); s.lang = O.lang; s.theme = O.theme; s.motion = O.motion; if (D.KIDS[O.who]) s.cur = D.KIDS[O.who]; return JSON.stringify(s);
  };
  var again = kept.state && kept.who === O.who && !q.fresh; if (again) mem['miftah.v1'] = kept.state; else if (O.who !== 'new') mem['miftah.v1'] = D.make();   /* the first opening has no record at all */
  if (again && mem['miftah.v1']) try { var s0 = JSON.parse(mem['miftah.v1']); s0.lang = O.lang; s0.theme = O.theme; mem['miftah.v1'] = JSON.stringify(s0); } catch (e) { mem['miftah.v1'] = D.make(); }
  if (!location.hash) { var to = q.go || (q.who && q.who !== 'new' ? 'home' : '') || kept.route || ''; D.first = to; if (to) try { history.replaceState(null, '', '#/' + to.replace(/^#?\/?/, '')); } catch (e) { location.hash = '#/' + to; } }

  /* ---------- what Android and Windows do for the app ---------- */
  var nat = function () { return window.__native || {}; }, later = function (f, t) { setTimeout(f, t || 30); }, takes = {}, say = function (en) { D.note(en); };
  var voices = function () { try { return speechSynthesis.getVoices(); } catch (e) { return []; } };
  var stats = JSON.stringify({ bytes: 48211968, files: 612, counts: { h: { 2: 40, 18: 110, 36: 83, 67: 30 }, w: { 1: 29, 112: 15, 113: 23, 114: 20 } } });
  var B = {
    ready: function () { }, version: function () { return D.VERSION || ''; }, haptic: function () { return true; }, setSystemBars: function () { }, lastTheme: function () { return O.theme; }, rememberTheme: function () { },
    loadState: function () { return mem['miftah.v1'] || ''; }, saveState: function (s, n) { mem['miftah.v1'] = s; later(function () { if (nat().onStateSaved) nat().onStateSaved(n, true); }); },
    saveRestorePoint: function (t) { mem.restore = t; return true; }, loadRestorePoint: function () { return mem.restore || null; }, spares: function () { return '[]'; }, spare: function () { return ''; }, keepDamaged: function () { return true; }, loadDamaged: function () { return ''; },
    speak: function (t, l, r, n) { var end = function () { if (nat().onSpeakEnd) nat().onSpeakEnd(n); }; try { var u = new SpeechSynthesisUtterance(t); u.lang = l === 'ar' ? 'ar-SA' : 'en-GB'; u.rate = r || 1; u.onend = u.onerror = end; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) { later(end, 400); } },
    speakStop: function () { try { speechSynthesis.cancel(); } catch (e) { } }, speakLangs: function () { return 'en,ar'; }, openVoiceSettings: function () { say('In the app this opens the device’s own voice settings.'); }, openAppSettings: function () { say('In the app this opens the device’s own settings for Miftāḥ.'); },
    recStart: function () { return true; }, recStop: function (k) { if (!k) return true; takes[k] = 1; later(function () { if (nat().onRecordingSaved) nat().onRecordingSaved(k, true); }, 120); say('In the app the voice is recorded and kept on the device. This file records nothing.'); return true; }, micAllowed: function () { return true; },
    audioKeep: function (l) { var n = 0; try { n = JSON.parse(l).length; } catch (e) { } var at = 0, t = setInterval(function () { at = Math.min(n, at + Math.ceil(n / 12)); if (nat().onAudioKeep) nat().onAudioKeep(at, n, 0); if (at >= n) clearInterval(t); }, 160); }, audioStats: function () { return stats; }, audioClear: function () { stats = '{}'; },
    voiceList: function () { return JSON.stringify(Object.keys(takes)); }, fileList: function () { var v = {}; Object.keys(takes).forEach(function (k) { v[k + '.m4a'] = 60000; }); return JSON.stringify({ media: {}, voice: v, aside: { files: 0, bytes: 0 } }); }, keepFiles: function () { return true; }, eraseAside: function () { return true; },
    sync: function () { }, requestNotifications: function () { return true; }, pinWidget: function () { say('In the Android app this puts the widget on the phone’s home screen.'); return true; },
    exportFile: function () { say('In the app this saves the file on the device.'); later(function () { if (nat().onExported) nat().onExported(true); }, 200); }, exportFamily: function () { say('In the app this writes one family file, with photos and recordings.'); }, shareFamily: function () { say('In the app this opens the share sheet with the family file.'); }, shareImage: function () { say('In the app this opens the share sheet with the picture.'); }, shareChallenge: function () { say('In the app this opens the share sheet.'); },
    mediaPickType: function () { say('In the app this opens the device’s own photo or video picker.'); }, mediaPick: function () { say('In the app this opens the device’s own photo or video picker.'); }, mediaDelete: function () { }, importFile: function () { say('In the app this opens the device’s own file picker.'); }, finishImport: function () { },
    openUrl: function (u) { say('In the app this opens in the browser: ' + u); }, printPage: function () { later(function () { window.print(); if (nat().onResume) nat().onResume(); }, 60); return true; },
    updateCheck: function () { later(function () { var v = { code: 1, name: D.VERSION || '' }; if (window.Upd) Upd.onCheck({ latest: v, current: v }); }, 900); return true; }, updateInstall: function () { return false; }
  };
  if (D.edition === 'android') {
    B.lanInfo = function () { return JSON.stringify({ paired: true, last: Date.now() - 74e5, phone: 'Family tablet', name: 'Study computer' }); };
    B.lanFind = function () { later(function () { if (nat().onLanFound) nat().onLanFound([{ name: 'Study computer', ip: '192.168.1.20', port: 47600, id: 'sample', pairing: true }]); }, 900); }; B.lanPair = function () { later(function () { if (nat().onLanPaired) nat().onLanPaired(true, 'Study computer', ''); }, 700); }; B.lanSync = B.lanFiles = B.lanForget = B.lanProbe = function () { };
  } else {
    window.MIFTAH_DESKTOP = true; html.classList.add('is-desk');
    var set = { tray: true, startup: false, link: true }, zoom = 1, phones = [{ id: 'a', name: 'Family tablet', since: Date.now() - 20 * 864e5, last: Date.now() - 74e5 }], days = [];
    for (var i = 0; i < 14; i++) days.push({ name: new Date(D.CLOCK - i * 864e5).toISOString().slice(0, 10), bytes: 471000 - i * 5200 });
    var K = window.DeskBridge = {
      deskInfo: function () { return JSON.stringify({ version: D.VERSION || '', machine: 'Study computer', data: 'C:\\Users\\Family\\Miftah', installed: true, portable: false, tray: set.tray, startup: set.startup, link: set.link, addresses: ['192.168.1.20'], phones: phones, zoom: zoom, full: false, focus: false, backups: days, audio: stats }); },
      deskSet: function (k, v) { set[k] = v; if (k === 'link') later(function () { if (window.A && A.route() === 'desk/link') A.rerender(); }); if (k === 'full' && v && html.requestFullscreen) html.requestFullscreen().catch(function () { }); }, deskZoom: function (z) { zoom = z; say('In the Windows app this makes the whole window larger or smaller. Here, use the browser’s own zoom.'); },
      pairCode: function () { return '4KTM9XQ2H7RWB6ND'; }, pairEnd: function () { }, forgetPhone: function (id) { phones = phones.filter(function (p) { return p.id !== id; }); }, rename: function () { }, titleBar: function () { }, openFolder: function () { say('In the Windows app this opens the folder.'); },
      backup: function () { return JSON.stringify(D.sample()); }, backupNow: function () { return true; }, install: function () { }, quit: function () { say('In the Windows app this closes Miftāḥ.'); }, unlocked: function () { }, savePdf: function () { window.print(); }, reveal: function () { }, openPdf: function () { }, voiceSave: function () { return true; }, speakWav: function () { }, audioClear: B.audioClear, mediaDelete: function () { }
    };
    Object.keys(K).forEach(function (k) { if (!B[k]) B[k] = K[k]; });
  }
  window.AndroidBridge = B; window.MIFTAH_WEB_AUDIO = true;
  if (O.text > 1) window.__textScale = O.text;
})();
