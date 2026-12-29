/* Miftāḥ core: utilities, language, state, the native bridge, the router. No views here. */
(function () {
  'use strict';
  var A = window.A = {};
  A.$ = function (s, r) { return (r || document).querySelector(s); };
  A.$$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  /* the vowel marks (ḥarakāt, sukūn, shaddah, tanwīn, dagger alif) in their own colour, so a child learning to read sees the mark
     apart from the letter. Only for learning Arabic: never applied to the Qurʾān's text. */
  var HK = /[ً-ْٰ]/;
  /* vowel marks are drawn by the font with their letters, never recoloured: a word drawn twice (with and without its marks) to
     colour them shifted the marks, because the font spaces letters a little differently when they carry marks */
  A.hk = function (text) { return A.esc(text); };
  A.hkPaint = function () { };
  /* Arabic inside a line set in the Latin font is put in the Arabic font, so its marks sit where the Arabic font places them
     (a fallback font drew some vowels off their letters) and it reads at the same size as the words around it */
  var ARUN = /[؀-ۿݐ-ݿﭐ-﷿ﹰ-﻿][؀-ۿݐ-ݿﭐ-﷿ﹰ-﻿\sً-ْٰـ،؛؟]*/g;
  A.arWrap = function (root) {
    if (!root || (A.S && A.ar()) || (root.closest && root.closest('[lang=ar]'))) return;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), list = [], n;
    while ((n = w.nextNode())) {
      if (!/[؀-ۿ]/.test(n.nodeValue)) continue;
      var el = n.parentElement; if (!el || el.closest('.ar,[lang=ar],.quran,.ayah,.ar-run,svg,textarea,input,script,style')) continue;
      if (/Amiri|Plex Arabic|Naskh|Uthman|Hafs/i.test(getComputedStyle(el).fontFamily.split(',')[0])) continue;
      list.push(n);
    }
    list.forEach(function (t) {
      var v = t.nodeValue, f = document.createDocumentFragment(), last = 0; ARUN.lastIndex = 0; var m;
      while ((m = ARUN.exec(v))) { var run = m[0].replace(/\s+$/, ''); if (!run) continue; if (m.index > last) f.appendChild(document.createTextNode(v.slice(last, m.index))); var sp = document.createElement('span'); sp.className = 'ar-run' + (run.length <= 28 ? ' ar-short' : ''); sp.lang = 'ar'; sp.dir = 'rtl'; sp.textContent = run; f.appendChild(sp); last = m.index + run.length; }
      if (last < v.length) f.appendChild(document.createTextNode(v.slice(last)));
      t.parentNode.replaceChild(f, t);
    });
  };

  A.esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  /* ---------- time (overridable in tests) ---------- */
  A.clock = null;
  A.now = function () { return A.clock ? new Date(A.clock) : new Date(); };
  A.day = function (d) { d = d || A.now(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); };
  A.dayNum = function (d) { d = d || A.now(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000); };

  /* ---------- seeded randomness: fresh items every time, reproducible in tests ---------- */
  A.rng = function (seed) {
    var a = (seed >>> 0) || 1;
    var r = function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    r.int = function (lo, hi) { return lo + Math.floor(r() * (hi - lo + 1)); };
    r.pick = function (x) { return x[Math.floor(r() * x.length)]; };
    r.shuffle = function (x) { var y = x.slice(); for (var i = y.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = y[i]; y[i] = y[j]; y[j] = t; } return y; };
    r.bool = function () { return r() < .5; };
    return r;
  };
  var seedN = 0;
  A.seed = function () { return ((A.now().getTime() % 2147483647) + (++seedN * 7919)) >>> 0; };

  /* ---------- language: English is source, Arabic is real. Content carries both: [en, ar] ---------- */
  A.ar = function () { return A.S && A.S.lang === 'ar'; };
  A.L = function (x) { if (x == null) return ''; if (Array.isArray(x)) return A.ar() ? (x[1] != null ? x[1] : x[0]) : x[0]; return x; };
  A.T = function (s) { if (!A.ar()) return s; var d = window.I18N || {}; return d[s] != null ? d[s] : s; };
  /* Arabic digits inside a left-to-right line of maths: the browser treats them as right-to-left numbers and pulls the signs between them
     into a reversed run, so 16 ÷ 16 = 1 showed as 1 = 16 ÷ 16. A left-to-right mark on each side of every number keeps the line in order. */
  A.bidi = function (html) { return A.ar() ? String(html).replace(/[٠-٩][٠-٩.٫]*/g, '\u200E$&\u200E') : html; };
  /* powers in escaped HTML: x^5, (x − 3)^2, 10^−3 and 9^(1/2) become raised; a lone ' ^ ' between words stays as written */
  A.pow = function (html) { return String(html).replace(/\^(\(([^()]*)\)|[−\-]?[0-9٠-٩.٫]+|[A-Za-z])/g, function (m, all, inner) { return '<sup>' + (inner != null ? inner : all).replace(/\//g, '⁄') + '</sup>'; }); };
  /* the same powers as plain text (a list line, a notification): x⁵, 10⁻³; anything a superscript font lacks keeps its caret */
  A.powText = function (s) { var SU = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '−': '⁻', '-': '⁻', 'n': 'ⁿ' };
    var up = function (x) { return /^[0-9−\-n]+$/.test(x) ? x.split('').map(function (c) { return SU[c]; }).join('') : '^(' + x + ')'; };
    return String(s).replace(/<sup>([^<]*)<\/sup>/g, function (m, x) { return up(x); }).replace(/\^([−\-]?[0-9]+|n)(?![0-9])/g, function (m, x) { return up(x); }); };
  /* A formula inside an Arabic sentence reads left to right, like the same formula anywhere else in the app. Without this the
     browser turns it back to front: f(x) = 2x + 1 showed as 1 + 2x = f(x). It is wrapped in invisible marks, so the words stay
     the same. A formula with Arabic words as its terms (the area = the length × 4) is left to read with the words. */
  var EQ = (function () {
    var D = '0-9٠-٩', ch = "A-Za-z" + D + "α-ωΑ-Ω∆½⅓⅔¼¾√∛|∞∫∑", up = "²³¹⁰⁴-⁹⁺⁻⁼⁽⁾ⁿᵉᵗˣₐ-ₜ₀-₎'′°%_\u200E";
    return new RegExp("(?:P\\((?:[^()،؛]|\\([^()]*\\))*\\)|\\[\"[^\"]*\"\\]|[(\\[−" + ch + "]|\\.(?=" + "[" + D + ch + "]))(?:P\\((?:[^()،؛]|\\([^()]*\\))*\\)|\\[\"[^\"]*\"\\]|[" + ch + up + " =+\\-−×÷·*\\/^()\\[\\]²³≈<>≤≥≠±∝→⇌↔٫٬]|[.,:](?=\\S)|,(?= [^\u0600-\u06ff\\s]))*", 'g');
  })();
  A.eq = function (t, alone) {
    var s = String(t); if (!alone && !/[\u0621-\u064a]/.test(s) || /[\u2066-\u2069]/.test(s) || !/[=×÷+−<>≤≥≈→^([]/.test(s)) return s;
    return s.replace(EQ, function (q, at) {
      var lead = (/^[0-9٠-٩]+[.:] (?=\S)/.exec(q) || [''])[0], x = q.slice(lead.length), end = '', n = 0;
      function trim() { var m = /[\s.,:=+×÷·−\-→<>]+$/.exec(x); if (m) { end = m[0] + end; x = x.slice(0, m.index); } }
      function open() { return x.split('(').length - x.split(')').length; }
      for (trim(); n < 6 && open(); n++) { var c = x.slice(-1); if (open() > 0 && c === '(' || open() < 0 && c === ')') { end = c + end; x = x.slice(0, -1); trim(); } else if (open() > 0 && x[0] === '(') { lead += '('; x = x.slice(1); } else break; }
      var before = s.slice(0, at) + lead, word = /[\u0621-\u064a][^=،.؛:]*[×÷+−]\s*$/.test(before), latin = /[A-Za-zα-ωΑ-Ω∆]/.test(x) && /[=×÷+*^\[<>≤≥≈≠±∝→⇌−]|[A-Za-z]\(/.test(x),
        sum = /[0-9٠-٩½⅓⅔¼¾)²³] [=×÷+−<>≤≥≈≠±] [(0-9٠-٩½⅓⅔¼¾−√]/.test(x), minus = /^−[0-9٠-٩]/.test(x) && /(^|[\s(،])$/.test(before) && !/[0-9٠-٩]\s*$/.test(before);
      if (word || !(latin || sum || minus)) return q;
      if (x.length < 23) x = x.replace(/ /g, '\u00a0'); /* a short formula stays on one line */
      return lead + '\u2066' + x.replace(/[0-9٠-٩]+(?:[.,٫٬][0-9٠-٩]+)*/g, '\u200E$&\u200E') + '\u2069' + end;
    });
  };
  /* the same for every Arabic page as it is drawn, before anyone sees it: lessons, answers, hints, notes and print */
  A.eqWatch = function () {
    if (!window.MutationObserver || !document.body) return;
    var skip = 'svg,textarea,input,script,style,pre,code,.quran,.ayah,[contenteditable]';
    function one(n) { var v = n.nodeValue, e = n.parentElement, w = v.length > 2 && e && A.eq(v, true); if (!w || w === v || e.closest(skip)) return; if (!/[\u0621-\u064a]/.test(v) && getComputedStyle(e).direction !== 'rtl') return; n.nodeValue = w; }
    function all(n) { if (n.nodeType === 3) return one(n); if (n.nodeType !== 1 || n.ownerSVGElement || n.closest(skip)) return; var w = document.createTreeWalker(n, NodeFilter.SHOW_TEXT, null), l = [], x; while ((x = w.nextNode())) l.push(x); l.forEach(one); }
    new MutationObserver(function (rs) { if (!A.ar()) return; rs.forEach(function (r) { if (r.type === 'characterData') one(r.target); else Array.prototype.forEach.call(r.addedNodes, all); }); }).observe(document.body, { childList: true, subtree: true, characterData: true });
  };
  A.num = function (n) { var s = String(n); return A.ar() ? s.replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }) : s; };

  /* ---------- state ---------- */
  var KEY = 'miftah.v1';
  A.PIN_WAIT_MAX = 240000;
  function defaults() {
    return {
      v: 1, lang: 'en', theme: 'auto', sound: false, motion: 'calm', speakRate: 1, reciter: 'h',
      pin: '', doorDay: '', lastBackup: 0, lastSync: 0, sndV: 0, savedAt: 0,
      gate: { a: 0, until: 0 }, media: [], profiles: [], cur: null, created: A.day(), remind: { on: false, h: 9, m: 0 }, seen: {},
      data: {}, schoolBreak: null
    };
  }
  function merge(base, st) {
    if (st == null) return base;
    if (Array.isArray(base)) return Array.isArray(st) ? st : base;
    if (typeof base === 'object' && base) {
      if (typeof st !== 'object' || Array.isArray(st)) return base;
      var o = {}; Object.keys(base).forEach(function (k) { o[k] = merge(base[k], st[k]); });
      if (base === D_DATA) return st;
      return o;
    }
    if (typeof base === 'number') return typeof st === 'number' && isFinite(st) ? st : base;
    if (typeof base === 'boolean') return typeof st === 'boolean' ? st : base;
    if (typeof base === 'string') return typeof st === 'string' ? st : base;
    return st;
  }
  var D_DATA = null;
  function shape(st) {
    var d = defaults(); D_DATA = d.data; d.seen = st && typeof st.seen === 'object' && st.seen && !Array.isArray(st.seen) ? st.seen : {};
    var out = merge(d, st);
    /* anything else the record holds is kept as it is: settings added after the defaults were written (the weekly update check,
       group challenges, card names, Arabic books) were silently dropped at every start */
    if (st && typeof st === 'object') Object.keys(st).forEach(function (k) { if (!(k in out) && st[k] !== undefined) out[k] = st[k]; });
    out.data = st && st.data && typeof st.data === 'object' && !Array.isArray(st.data) ? st.data : {};
    out.profiles = (out.profiles || []).filter(function (p) { return p && p.id && p.name; });
    if (!out.profiles.some(function (p) { return p.id === out.cur; })) out.cur = out.profiles[0] ? out.profiles[0].id : null;
    if (['en', 'ar'].indexOf(out.lang) < 0) out.lang = 'en';
    if (['auto', 'light', 'dark'].indexOf(out.theme) < 0) out.theme = 'auto';
    if (['h', 'a'].indexOf(out.reciter) < 0) out.reciter = 'h';
    /* one-time move: touch sounds became opt-in */
    if (!out.sndV) { out.sound = false; out.sndV = 1; }
    if (['calm', 'full', 'off'].indexOf(out.motion) < 0) out.motion = 'calm';
    /* the wait after wrong PINs outlives a restart, and a wrong clock can never make it longer than the longest wait there is */
    out.gate = { a: Math.max(0, Math.min(99, Math.floor(out.gate.a) || 0)), until: Math.min(out.gate.until || 0, Date.now() + A.PIN_WAIT_MAX) };
    return out;
  }
  A.shape = shape;
  /* another whole record takes this one's place: opened, joined or put back. Nothing in it counts as a change made here (core/track.js) */
  A.adopt = function (st) { A.S = shape(st); if (A.Books) A.Books.register(); A.Track.begin(); return A.S; };
  /* The copies of the record: the app's own file and the page's. The newest one that is sound is opened (core/record.js), so neither a full
     browser store nor a damaged file can put old or empty data in place of the family's work. What was damaged is set aside whole first. */
  A.recordHold = null;   /* 'lost' | 'newer' | 'aside': nothing may be saved until a grown-up has chosen what to do (views/v-record.js) */
  A.load = function () {
    var local = null; try { local = localStorage.getItem(KEY); } catch (e) { }
    var join = function (part, spare) { return A.Sync.merge(shape(part), shape(spare), true).S; };
    var got = A.Record.choose([A.N.call('loadState'), local], A.spares, join);
    A.recordHold = got.hold || null; A.damaged = got.aside || null;
    if (got.aside && !A.keepDamaged(got.aside) && !A.recordHold) A.recordHold = 'aside';
    A.adopt(got.state || {});
    if (got.note) A.S.recordNote = { k: got.note.k, at: got.note.at || 0, t: Date.now() };
    if (got.note && !A.recordHold) A.saveNow();
  };
  /* earlier daily copies, newest first, each read only if it is asked for */
  A.spares = function () {
    var names = []; try { names = JSON.parse(A.N.call('spares') || '[]'); } catch (e) { }
    return names.slice(0, 30).map(function (n) { return function () { return A.N.call('spare', n); }; });
  };
  A.keepDamaged = function (text) {
    if (window.AndroidBridge && window.AndroidBridge.keepDamaged) return A.N.call('keepDamaged', text) === true;
    try { localStorage.setItem(KEY + '.damaged', text); return true; } catch (e) { return false; }
  };

  /* Saving. "Saved" is said only for a copy that will still be there after a restart: the app's file, or on a phone or in a browser the page's own
     copy too. On a computer the page's copy is cleared at every start (windows/shim.js), so there only the file counts. */
  var saveT = null, saveSeq = 0, waiting = null;
  A.unsaved = false;
  function settle(ok, dones) {
    var was = A.unsaved; A.unsaved = !ok;
    if (A.onSaved && was !== A.unsaved) A.onSaved(ok);
    if (ok && A.onKept) A.onKept();
    dones.forEach(function (f) { try { f(ok); } catch (e) { console.error(e); } });
  }
  A.saveNow = function (done) {
    var dones = (waiting ? waiting.dones : []).concat(typeof done === 'function' ? [done] : []);
    if (saveT) { clearTimeout(saveT); saveT = null; }
    if (A.recordHold) { waiting = null; dones.forEach(function (f) { f(false); }); return; }
    A.Track.stamp();
    A.S.savedAt = Math.max(Date.now(), (A.S.savedAt || 0) + 1);
    A.S.recordFormat = A.Record.FORMAT;
    var s = JSON.stringify(A.S), local = false, seq = ++saveSeq, bridge = window.AndroidBridge, file = !!(bridge && bridge.saveState);
    if (!(file && window.MIFTAH_DESKTOP)) { try { localStorage.setItem(KEY, s); local = true; } catch (e) { } }
    if (file) {
      waiting = { seq: seq, dones: dones, local: local };
      A.N.call('saveState', s, seq);
      setTimeout(function () { window.__native.onStateSaved(seq, false); }, 15000);
    } else { waiting = null; settle(local, dones); }
    A.N.sync && A.N.sync();
  };
  A.save = function () { if (saveT) clearTimeout(saveT); saveT = setTimeout(A.saveNow, 250); };
  /* the app is going away: what is still being typed goes into the record first */
  function leaving() { if (A.flushDraft) A.flushDraft(); if (saveT) A.saveNow(); }
  document.addEventListener('visibilitychange', function () { if (document.hidden) leaving(); });
  window.addEventListener('pagehide', leaving);
  /* save, then say so: the words appear only when the copy that lasts has been written */
  A.saveSay = function (msg, act) { A.saveNow(function (ok) { if (ok) A.toast(msg, 'ok', act); else A.toast(A.T('Not saved'), 'bad'); }); };

  /* profiles */
  A.P = function () { var S = A.S; for (var i = 0; i < S.profiles.length; i++) if (S.profiles[i].id === S.cur) return S.profiles[i]; return null; };
  A.D = function (pid) {
    pid = pid || A.S.cur;
    var d = A.S.data[pid];
    if (!d) d = A.S.data[pid] = { led: [], keys: {}, hifz: {}, path: null, time: {}, obs: [], placed: {}, recs: {} };
    /* initialise each field independently so a partial backup or sync never wipes sibling maps */
    if (!d.led) d.led = [];
    if (!d.keys) d.keys = {};
    if (!d.hifz) d.hifz = {};
    if (!d.time) d.time = {};
    if (!d.obs) d.obs = [];
    if (!d.placed) d.placed = {};
    if (!d.recs) d.recs = {};
    if (!d.pending) d.pending = [];
    if (!d.notyet) d.notyet = {};
    if (!d.screen) d.screen = {};
    if (!d.extra) d.extra = {};
    if (d.seenWeek == null) d.seenWeek = 0;
    return d;
  };
  /* age goes up in the month of birth where a parent gave it (bk 1). Where they did not, it goes up a year after they told us the age:
     in that month (bk 2), or for a learner added before the app asked, in the month they were added. Never all together at New Year. */
  function birthMonth(p) { return p.bk || p.bm > 1 ? p.bm || 1 : parseInt(String(p.since || '').slice(5, 7), 10) || 1; }
  A.age = function (p, when) { if (!p || !Number.isFinite(+p.by)) return 7; var n = when || A.now(); return Math.max(0, n.getFullYear() - (+p.by) - ((n.getMonth() + 1) < birthMonth(p) ? 1 : 0)); };
  /* what to keep for a child who is `age` today, born in month `m` (0: not known) */
  A.born = function (age, m) { var n = A.now(), now = n.getMonth() + 1, mm = m || now; return { by: n.getFullYear() - age - (now < mm ? 1 : 0), bm: mm, bk: m ? 1 : 2 }; };
  /* the stage governs presentation; levels are per room and per skill */
  /* results and certificates for subjects this copy of the app has; one from a newer version stays in the record and is not shown */
  A.ofRooms = function (list) { return (list || []).filter(function (x) { return x && window.C.rooms[x.r]; }); };
  A.stage = function (p) { p = p || A.P(); if (!p) return 1; if (p.stage != null && p.stage >= 0) return p.stage; return A.stageAt(A.age(p)); };
  A.stageAt = function (a) { return a < 5 ? 0 : a < 8 ? 1 : a < 12 ? 2 : a < 15 ? 3 : 4; };
  /* a learner whose age has just moved them to the next stage, for the parent to hear about: { was, now }. Not one whose stage a parent chose, or who has been told of already */
  A.movedUp = function (p) {
    if (!p || (p.stage != null && p.stage >= 0)) return null;
    var t = A.now(), then = new Date(t.getTime() - 45 * 864e5); if (!p.since || p.since > A.day(then)) return null;
    var was = A.stageAt(A.age(p, then)), now = A.stageAt(A.age(p)); return now > was && p.stSeen !== now ? { was: was, now: now } : null;
  };
  A.STAGES = [
    { id: 0, name: ['Little Steps', 'الخطوات الأولى'], ages: ['2 to 4', '٢ إلى ٤'], minutes: 10, stops: 2 },
    { id: 1, name: ['Explorers', 'المستكشفون'], ages: ['5 to 7', '٥ إلى ٧'], minutes: 20, stops: 5 },
    { id: 2, name: ['Seekers', 'الطلاب'], ages: ['8 to 11', '٨ إلى ١١'], minutes: 40, stops: 6 },
    { id: 3, name: ['Builders', 'البناة'], ages: ['12 to 14', '١٢ إلى ١٤'], minutes: 75, stops: 7 },
    { id: 4, name: ['Scholars', 'الدارسون'], ages: ['15 to 18', '١٥ إلى ١٨'], minutes: 120, stops: 8 }
  ];

  /* ---------- native bridge ---------- */
  A.N = {
    has: function () { return !!window.AndroidBridge; },
    call: function (fn) {
      var b = window.AndroidBridge; if (!b || !b[fn]) return undefined;
      try { return b[fn].apply(b, Array.prototype.slice.call(arguments, 1)); } catch (e) { return undefined; }
    },
    haptic: function (k) { if (!A.N.call('haptic', k || 'tick') && navigator.vibrate && !A.N.has()) { try { navigator.vibrate(k === 'success' ? [12, 40, 20] : 8); } catch (e) { } } }
  };
  window.__native = window.__native || {};
  /* the app has written the file, or could not. Only the latest save matters: it holds everything the earlier ones did */
  window.__native.onStateSaved = function (seq, ok) {
    if (!waiting || seq !== waiting.seq) return;
    var w = waiting; waiting = null;
    settle(ok || w.local, w.dones);
  };

  /* ---------- the router ---------- */
  A.V = {}; A.acts = {};
  var cur = null, stack = [];
  A.go = function (h, opts) { opts = opts || {}; if (opts.replace) { history.replaceState(null, '', '#/' + h); render(); } else { location.hash = '#/' + h; } };
  A.route = function () { return (location.hash || '#/').replace(/^#\//, ''); };
  function dec(x) { try { return decodeURIComponent(x); } catch (e) { return x; } }
  function parse(h) { var p = h.split('/').filter(Boolean); return { name: p[0] || 'home', args: p.slice(1).map(dec), hash: h }; }

  /* a redraw of the same screen (after a tap, on resume, after printing) keeps its place and does not fade: only a new screen enters */
  var lastHash = null, inVT = false;
  /* the release keeps the written lessons, their moving pictures and the workbook pages in a second file, read as soon as the first page is on the screen.
     The first page never waits for it; a page that needs it does, with the page before it left in place. (tools/bundle.py makes the file) */
  var LIGHT = { home: 1, who: 1, welcome: 1, rooms: 1, recover: 1 }, textWait = false, textThen = null;
  /* what still opens when the lessons cannot be read: nothing here teaches or scores one */
  var OPEN = { mushaf: 1, hifz: 1, quran: 1, surah: 1, look: 1, cabinet: 1, watch: 1, rest: 1, keys: 1, nursery: 1, cards: 1, room: 1, lab: 1, write: 1 };
  var packAsked = false, packRan = false, packThen = null, packTimer = 0, packTries = 0, packSeen = 0, waitTimer = 0;
  A.packed = !window.MIFTAH_PACK;
  A.packFailed = null;   /* load: not there; other: from another version; broken: stopped half way; short: something is missing; slow: not here yet */
  A.packCount = function () { return { lessons: Full.ids().length + Full.shown().length, pictures: Scene.ids().length, pages: Book.own().length, practice: Casework.ids().length }; };
  function packEnd(why) {
    clearTimeout(packTimer); clearTimeout(waitTimer);
    if (why) console.error('lessons: ' + why);
    var f = packThen || (A.packFailed && lastHash === null ? render : null); A.packFailed = why || null; A.packed = !why; packThen = null; if (f) f();
  }
  /* the second file hands itself in here: it must be from this build, run to its end, and hold all that this build was made with */
  A.packIn = function (id, run) {
    var b = window.MIFTAH_BUILD || {}, n, k;
    if (A.packed || packRan) return;
    if (!b.id || id !== b.id) { packEnd('other'); return; }
    packRan = true;
    try { run(); n = A.packCount(); } catch (e) { console.error(e); packEnd('broken'); return; }
    if (!b.n) { packEnd('short'); return; }
    for (k in b.n) if (n[k] !== b.n[k]) { packEnd('short'); return; }
    packEnd();
  };
  A.pack = function (then) {
    if (then) packThen = then; if (A.packed || packAsked) return; packAsked = true;
    packTimer = setTimeout(function () { if (!A.packed && !A.packFailed) packEnd('slow'); }, window.MIFTAH_PACK_WAIT || 20000);
    if (window.MIFTAH_PACK === 'inline') return;
    var s = document.createElement('script'); s.src = window.MIFTAH_PACK; s.async = true;
    function gone() {
      if (A.packed || packRan || A.packFailed) return;
      /* once more by itself: a phone waking up can drop a read */
      if (!packTries++) { clearTimeout(packTimer); packAsked = false; setTimeout(function () { if (!packAsked) A.pack(); }, 400); return; }
      packEnd('load');
    }
    s.onerror = gone; s.onload = gone;   /* read, but never handed in: it is cut short */
    document.head.appendChild(s);
  };
  A.packAgain = function () {
    if (packRan) { if (saveT) A.saveNow(); location.reload(); return; }   /* part of it is already here: only a clean start is safe */
    A.packFailed = null; packAsked = false; waitPage(); A.pack(render);
  };
  function needsPack(r) { return !(LIGHT[r.name] || OPEN[r.name] || (r.name === 'parent' && !/^(books|sheet|mark)$/.test(r.args[1] || ''))); }
  function plainPage(html) {
    if (cur && cur.unmount) { try { cur.unmount(); } catch (e) { console.error(e); } } cur = null; lastHash = null;
    document.body.classList.remove('is-bare'); delete document.body.dataset.hue; document.body.dataset.view = 'wait';
    A.$('#app').innerHTML = '<div class="view"><div class="errbox">' + (A.art ? '<div class="errkey">' + A.art('key', 64) + '</div>' : '') + html + '</div></div>'; A.applyTheme();
  }
  function waitPage() { plainPage('<h2 role="status">' + A.esc(A.L(['Getting the lessons ready…', 'نجهّز الدروس…'])) + '</h2>'); }
  function failPage() {
    plainPage('<h2 tabindex="-1">' + A.esc(A.L(['The lessons did not open', 'لم تُفتح الدروس'])) + '</h2><p>' + A.esc(A.L(['Nothing is lost. Your work is saved, and this lesson will open where you left it.', 'لم يضع شيء. عملك محفوظ، وسيُفتح الدرس حيث توقّفت.'])) + '</p><button class="btn pri" id="pack-again">' + A.esc(A.L(['Try again', 'أعد المحاولة'])) + '</button><a class="btn sec" href="#/home">' + A.esc(A.L(['Back to the courtyard', 'العودة إلى الفناء'])) + '</a>' +
      (packRan || packSeen++ || A.packFailed === 'other' ? '<p>' + A.esc(A.L(['If this keeps happening, install Miftāḥ again over this copy. Do not remove it first: that would erase the family’s record.', 'إن تكرّر هذا فثبّت «مفتاح» من جديد فوق هذه النسخة. ولا تحذفها أولًا، فحذفها يمحو سجلّ العائلة.'])) + '</p>' : ''));
    A.$('#pack-again').onclick = A.packAgain; A.$('.errbox h2').focus();
  }
  /* ---------- where the keyboard and a screen reader are ----------
     A page is drawn afresh, so whatever had the focus is gone each time. A new page starts at its heading. Going back returns to what was
     opened from there. The same page drawn again keeps its place. Nothing else ever moves the focus. */
  var cameBack = false, places = {}, KEEP = /^(data-(?!arm$|ui$|n$)|href$|name$|id$|value$)/;
  A.place = function (el) {   /* how to find this control again on a page that has been redrawn */
    if (!el || el === document.body || !el.closest || !el.closest('#app,#rail')) return null;
    var q = el.id ? '[id="' + el.id + '"]' : el.tagName.toLowerCase() + Array.prototype.filter.call(el.attributes, function (a) { return KEEP.test(a.name) && a.value.length < 200; }).map(function (a) { return '[' + a.name + '="' + a.value.replace(/["\\]/g, '\\$&') + '"]'; }).join('');
    try { return { q: q, i: Array.prototype.indexOf.call(document.querySelectorAll(q), el), t: (el.textContent || '').trim().slice(0, 60) }; } catch (e) { return null; }
  };
  A.tabSeen = function (t) {
    var bar = t && t.parentNode; if (!bar || !bar.getBoundingClientRect || bar.scrollWidth <= bar.clientWidth) return;
    var a = bar.getBoundingClientRect(), b = t.getBoundingClientRect(); bar.scrollLeft += (b.left + b.width / 2) - (a.left + a.width / 2);
  };
  document.addEventListener('keydown', function (e) {
    var t = e.target, bar = t && t.getAttribute && t.getAttribute('role') === 'tab' && t.closest('[role=tablist]'); if (!bar || e.ctrlKey || e.metaKey || e.altKey) return;
    var l = Array.prototype.slice.call(bar.querySelectorAll('[role=tab]')), i = l.indexOf(t), rtl = document.documentElement.dir === 'rtl', to = { ArrowRight: i + (rtl ? -1 : 1), ArrowLeft: i + (rtl ? 1 : -1), Home: 0, End: l.length - 1 }[e.key]; if (to == null) return;
    e.preventDefault(); to = (to + l.length) % l.length; l[to].click();
    /* choosing a tab can draw the whole bar again: the focus goes to the one now chosen */
    var now = l[to].isConnected ? l[to] : document.querySelector('[role=tablist] [role=tab][aria-selected=true]'); if (now) { now.focus({ preventScroll: true }); A.tabSeen(now); }
  });
  function seen(e) { return !e.getClientRects || !!e.getClientRects().length; }
  A.placed = function (m) {
    if (!m) return null; var l, bare = m.q.indexOf('[') < 0;
    try { l = Array.prototype.filter.call(document.querySelectorAll(m.q), function (e) { return !e.disabled && seen(e); }); } catch (e) { return null; }
    /* a plain button with nothing to tell it apart is only the same one if it says the same */
    if (bare) l = l.filter(function (e) { return (e.textContent || '').trim().slice(0, 60) === m.t; });
    return (bare ? l[0] : l[m.i] || (l.length === 1 ? l[0] : null)) || null;
  };
  A.toHeading = function (view) {
    var h = A.$$('h1,h2,[data-h]', view).filter(function (e) { return !e.closest('[hidden],[aria-hidden=true],.vh') && (e.textContent || '').trim() && seen(e); });
    var el = h.filter(function (e) { return e.tagName === 'H1'; })[0] || h[0] || view;
    if (!el.hasAttribute('tabindex')) el.tabIndex = -1;
    el.classList.add('no-ring'); el.focus({ preventScroll: true });
  };
  function settleFocus(view, same, was, back) {
    if (view.contains(document.activeElement) || document.querySelector('.sheet[aria-modal]')) return;   /* the page has already chosen */
    if (same && !was) return;
    var to = same || was && was.tab ? A.placed(was) : back ? A.placed(back) : null;
    if (to) { to.focus({ preventScroll: !back }); if (document.activeElement === to) return; }
    if (!same || !document.activeElement || document.activeElement === document.body) A.toHeading(view);
  }
  function render() {
    var r = parse(A.recordHold ? 'recover' : A.route());
    if (textWait && r.name !== 'who') { textThen = render; return; }
    if (!A.packed && !A.packFailed && !(LIGHT[r.name] || (r.name === 'parent' && !r.args.length))) {
      clearTimeout(waitTimer); waitTimer = setTimeout(function () { if (!A.packed && !A.packFailed && packThen) waitPage(); }, 700);
      A.pack(render); return;
    }
    if (!A.packed) { packThen = null; clearTimeout(waitTimer); }
    if (A.packFailed && needsPack(r)) { failPage(); return; }
    if (!A.packed && !packAsked && !A.packFailed) requestAnimationFrame(function () { setTimeout(A.pack, 30); });
    if (A.grownOpen) A.grownOpen();
    var el = A.$('#app'), same = r.hash === lastHash, y = same ? window.scrollY : 0, vy = same && A.$('.view', el) ? A.$('.view', el).scrollTop : 0, ey = same ? el.scrollTop : 0,
      moved = !same && !!(window.scrollY || window.scrollX), inner = !same && !!el.scrollTop;   /* asked before anything changes: asked later, the whole old page would be laid out again just to be thrown away */
    var act = document.activeElement, was = A.place(act), from = lastHash, back = !same && cameBack ? places[r.hash] : null; r.again = same || cameBack; cameBack = false;   /* again: the page is being drawn over, or returned to, and may open where it was left */
    if (was && act.closest('.tabs')) was.tab = true;
    if (!same && from != null && was && !was.tab && act.closest('#app')) places[from] = was;
    lastHash = r.hash;
    try {
      // Hash navigation (including browser Back) must not leave a prior profile's dialog open.
      if (!same && A.closeSheet && document.body.classList.contains('sheet-open')) {
        while (A.closeSheet()) { /* unwind from the top */ }
      }
      if (cur && cur.unmount) { try { cur.unmount(); } catch (e) { console.error(e); } }
      if (A.Sync) A.Sync.applyPending(!same);
      if (window.Voice) Voice.stop();
      if (!A.V[r.name]) r.name = 'home';
      var fn = A.V[r.name];
      var v = fn(r.args, r) || {};
      if (v.redirect) { A.go(v.redirect, { replace: true }); return; }
      cur = v;
      document.body.dataset.view = r.name;
      document.body.dataset.age = A.P() ? A.stage() : 2;
      document.body.dataset.motion = A.motion();
      document.body.classList.toggle('is-bare', !!v.bare);
      if (v.hue) document.body.dataset.hue = v.hue; else delete document.body.dataset.hue;
      if (!same) document.body.classList.remove('scrolled');
      el.innerHTML = '<div class="view' + (same ? ' still' : inVT ? '' : ' enter') + (v.cls ? ' ' + v.cls : '') + '">' + (v.html || '') + '</div>';
      if (moved) window.scrollTo(0, 0);
      if (inner) el.scrollTop = 0;
      var view = el.firstElementChild;
      if (v.mount) v.mount(view);
      A.$$('.nav a.on,.tabs a.on', el).forEach(function (link) { link.setAttribute('aria-current', 'page'); });
      if (A.dismissNotice) A.dismissNotice(true);
      /* Arabic inside English lines, on every screen: its own font, and a short run (a word, a few letters) never split across lines */
      if (A.arWrap) { try { A.arWrap(view); } catch (e) { } }
      if (same) { view.scrollTop = vy; el.scrollTop = ey; window.scrollTo(0, y); }
      if (from != null) settleFocus(view, same, was, back);
    } catch (e) {
      console.error(e);
      el.innerHTML = '<div class="view"><div class="errbox"><div class="errkey">' + (A.art ? A.art('key', 64) : '') + '</div><h2>' + A.T('That door is stuck') + '</h2><p>' + A.esc(String(e.message || e).split('\n')[0]) + '</p><a class="btn pri" href="#/home">' + A.T('Back to the courtyard') + '</a></div></div>';
    }
    A.applyTheme();
    if (cur && cur.darkBars) A.N.call('setSystemBars', false);
  }
  A.rerender = render;
  /* change the screen as one cross-fade: the old picture stays until the new one is drawn and its images are decoded (a short wait at most),
     so there is never a blank or half-drawn frame. Without the browser's view transitions, the change is simply instant. */
  A.morph = function (change) {
    /* on a computer a page is simply there: a cross-fade of a whole window holds every click until it has finished */
    var still = A.reduced() || document.hidden || !document.startViewTransition || (window.MIFTAH_DESKTOP && innerWidth > 860);
    if (still || inVT) { change(); return; }
    inVT = true;
    var vt;
    try {
      vt = document.startViewTransition(function () {
        change();
        var imgs = Array.prototype.slice.call(document.querySelectorAll('#app img')).filter(function (im) { return !im.complete; }).slice(0, 12);
        return Promise.race([Promise.all(imgs.map(function (im) { return im.decode ? im.decode().catch(function () { }) : null; })), new Promise(function (ok) { setTimeout(ok, 60); })]);
      });
    } catch (e) { inVT = false; change(); return; }
    vt.finished.then(function () { inVT = false; }, function () { inVT = false; });
  };
  window.addEventListener('hashchange', function () {
    var h = A.route();
    if (stack[stack.length - 2] === h) { stack.pop(); cameBack = true; } else if (stack[stack.length - 1] !== h) stack.push(h);
    if (stack.length > 40) stack.shift();
    if (A.isTransitioning && A.isTransitioning()) return;
    A.morph(render);
  });
  A.previousRoute = function () { return stack[stack.length-2] || ''; };
  A.backTo = function (fb) { if (stack.length > 1) history.back(); else A.go(fb || 'home', { replace: true }); };
  window.__native.onBack = function () {
    if (window.Print && Print.leave && Print.leave()) return 'handled';
    if (A.closeSheet && A.closeSheet()) return 'handled';
    if (A.dismissNotice && A.dismissNotice()) return 'handled';
    if (cur && cur.onBack && cur.onBack() === 'handled') return 'handled';
    var r = parse(A.route());
    if (r.name === 'home' || r.name === 'who' || r.name === 'welcome') return 'exit';
    A.backTo('home');
    return 'handled';
  };
  window.__native.onRoute = function (h) { location.hash = h; };
  window.__native.onResume = function () { if (cur && cur.resume) cur.resume(); else if (parse(A.route()).name === 'home') render(); };
  window.__native.onInsets = function (t, b, l, r) { var s = document.documentElement.style; s.setProperty('--sat', (t || 0) + 'px'); s.setProperty('--sab', (b || 0) + 'px'); if (l != null) s.setProperty('--sal', l + 'px'); if (r != null) s.setProperty('--sar', r + 'px'); };

  /* delegated actions */
  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-a]'); if (!t) return;
    var fn = A.acts[t.dataset.a]; if (fn) { fn(t, e); }
  });
  document.addEventListener('error', function (e) {
    var t = e.target;
    if (t && t.tagName === 'IMG' && t.matches && t.matches('.shelf-t img, .mth img')) t.remove();
  }, true);

  /* ---------- theme: by default the world follows the sun ---------- */
  A.isDay = function () { var h = A.now().getHours(); return h >= 6 && h < 18; };
  var lastT = null;
  A.applyTheme = function () {
    var S = A.S, r = document.documentElement;
    var t = S.theme === 'auto' ? (A.isDay() ? 'light' : 'dark') : S.theme;
    r.dataset.theme = t; r.lang = S.lang; r.dir = S.lang === 'ar' ? 'rtl' : 'ltr';
    var m = A.$('meta[name=theme-color]'); if (m) m.content = t === 'light' ? '#f6f5ef' : '#09151d';
    A.N.call('setSystemBars', t === 'light');
    if (t !== lastT) { lastT = t; A.N.call('rememberTheme', t); }
    var on = t === 'dark';
    Array.prototype.forEach.call(document.querySelectorAll('.dn'), function (b) { b.setAttribute('aria-checked', on ? 'true' : 'false'); b.classList.toggle('auto', S.theme === 'auto'); });
  };

  /* the day and night switch, in the top corner of the homes: a tap flips it, a long press hands it back to the sun */
  var SUN = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6"/></svg>';
  var MOON = '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M20.2 14.6A8.4 8.4 0 0 1 9.4 3.8a8.4 8.4 0 1 0 10.8 10.8z"/></svg>';
  A.dn = function (glass) {
    var night = document.documentElement.dataset.theme === 'dark';
    return '<button class="dn' + (glass ? ' glass' : '') + (A.S.theme === 'auto' ? ' auto' : '') + '" role="switch" aria-checked="' + night + '" aria-label="' + A.esc(A.L(['Night mode', 'الوضع الليلي'])) + '"><span class="dn-s">' + SUN + '</span><span class="dn-m">' + MOON + '</span><i><span class="dn-s">' + SUN + '</span><span class="dn-m">' + MOON + '</span></i></button>';
  };
  (function () {
    var timer = null, longDone = false;
    /* the knob slides first; then the whole screen cross-fades to the other theme, the home picture included, in one step */
    function setTheme(t) {
      A.S.theme = t; A.saveNow();
      var night = (t === 'auto' ? (A.isDay() ? 'light' : 'dark') : t) === 'dark';
      Array.prototype.forEach.call(document.querySelectorAll('.dn'), function (b) { b.setAttribute('aria-checked', night ? 'true' : 'false'); b.classList.toggle('auto', t === 'auto'); });
      if (night === (document.documentElement.dataset.theme === 'dark')) return;
      setTimeout(function () { A.morph(function () { A.applyTheme(); if (document.body.dataset.view === 'home') A.rerender(); }); }, 240);
    }
    document.addEventListener('pointerdown', function (e) {
      var b = e.target.closest && e.target.closest('.dn'); if (!b) return; longDone = false;
      timer = setTimeout(function () { longDone = true; setTheme('auto'); A.N.haptic('success'); A.toast(A.L(['Following the sun again', 'يتبع الشمس من جديد'])); }, 650);
    });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (ev) { document.addEventListener(ev, function () { clearTimeout(timer); }, true); });
    document.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('.dn'); if (!b) return; e.preventDefault();
      if (longDone) { longDone = false; return; }
      setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
    });
  })();

  /* assets: the standalone build embeds images */
  A.asset = function (p) { return window.ASSETS && window.ASSETS[p] ? window.ASSETS[p] : p; };
  /* The live message and its controls are siblings so action labels aren't announced as updates.
     Store only the user's anchoring preference. Never record messages across profiles.
     kind: 'ok' it worked · 'bad' it did not · 'hint' something is needed first · 'busy' still going, stays until the next message · none, plain news.
     act: [label, what it does], for Undo and the like. */
  var MARK = {
    ok: '<path pathLength="1" d="M5 12.8l4.6 4.6L19.2 7.4"/>', bad: '<path d="M12 6.5v7M12 17.4v.2"/>', busy: '<path d="M20 12a8 8 0 1 1-5.5-7.6"/>', hint: '<path d="M12 10.8v6.4M12 6.9v.2"/>'
  };
  A.toast = function (msg, kind0, act0) {
    var live = A.$('#toast');
    if (!live) return;
    var panel = document.createElement('aside'), timer, expanded = false, pinned = false, origin, route, profile, press = 0, kind = '', act = null;
    try { pinned = localStorage.getItem('miftah.notice.top') === '1'; } catch (ignore) { }
    panel.className = 'notice'; panel.hidden = true;
    live.parentNode.insertBefore(panel, live);
    live.removeAttribute('role'); live.removeAttribute('aria-live');
    var status = document.createElement('div'); status.className = 'notice-status';
    status.setAttribute('role', 'status'); status.setAttribute('aria-live', 'polite');
    panel.parentNode.appendChild(status);
    var detail = document.createElement('button'), lock = document.createElement('button'), close = document.createElement('button'), mark = document.createElement('span'), go = document.createElement('button');
    mark.className = 'notice-mark'; mark.setAttribute('aria-hidden', 'true'); go.type = 'button'; go.className = 'notice-act'; go.hidden = true;
    detail.type = lock.type = close.type = 'button';
    detail.className = 'notice-text'; lock.className = 'notice-pin'; close.className = 'notice-close';
    detail.appendChild(live); panel.appendChild(mark); panel.appendChild(detail); panel.appendChild(go); panel.appendChild(lock); panel.appendChild(close);
    lock.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 4h12M8 4v6l-3 4v1h14v-1l-3-4V4M12 15v6"/></svg>';
    close.innerHTML = A.icon('close', 18);
    function paint() {
      panel.classList.toggle('expanded', expanded);
      panel.classList.toggle('pinned', pinned);
      detail.setAttribute('aria-expanded', String(expanded));
      lock.setAttribute('aria-pressed', String(pinned));
      lock.title = A.L(['Pin to the top', 'تثبيت في الأعلى']);
      lock.setAttribute('aria-label', lock.title);
      close.setAttribute('aria-label', A.L(['Dismiss', 'إغلاق']));
      detail.title = A.L(expanded ? ['Collapse message', 'طيّ الرسالة'] : ['Expand message', 'توسيع الرسالة']);
    }
    function pause() { clearTimeout(timer); }
    function schedule() {
      pause();
      if (panel.hidden) return;
      if (!expanded && !pinned && !panel.contains(document.activeElement) && !(window.matchMedia && matchMedia('(hover:hover)').matches && panel.matches(':hover')))
        timer = setTimeout(hide, kind === 'busy' ? 30000 : Math.min(10000, Math.max(act ? 7000 : kind === 'bad' ? 6000 : 3600, live.textContent.length * 70)));
    }
    function hide() {
      pause();
      var restore = panel.contains(document.activeElement);
      panel.hidden = true; expanded = false; live.textContent = ''; status.textContent = '';
      if (restore && origin && origin.isConnected) origin.focus({preventScroll:true});
    }
    A.dismissNotice = function (navigating) {
      if (panel.hidden) return false;
      /* a page that opened because of the same press keeps its message; the next press that leaves takes it away */
      if (navigating && (press === A.presses || kind === 'busy')) { route = A.route(); profile = A.S.cur; return false; }
      if (navigating && profile === A.S.cur && route === A.route()) return false;
      hide(); return true;
    };
    A.doneWaiting = function () { if (!panel.hidden && kind === 'busy') hide(); };
    detail.onclick = function () { expanded = !expanded; paint(); schedule(); };
    lock.onclick = function () {
      pinned = !pinned; paint();
      try { localStorage.setItem('miftah.notice.top', pinned ? '1' : '0'); } catch (ignore) { }
      schedule();
    };
    close.onclick = hide;
    go.onclick = function () { var f = act && act[1]; hide(); if (f) f(); };
    A.announce = function (text) { status.textContent = ''; status.textContent = String(text); };
    panel.onpointerenter = pause; panel.onpointerleave = schedule;
    panel.onfocusin = pause; panel.onfocusout = function () { setTimeout(schedule, 0); };
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !panel.hidden && !document.querySelector('.sheet[aria-modal],.dk-pal')) {
        e.preventDefault(); e.stopPropagation(); hide();
      }
    }, true);
    A.toast = function (message, k, a) {
      if (!panel.contains(document.activeElement)) origin = document.activeElement;
      route = A.route(); profile = A.S.cur; press = A.presses; kind = k || ''; act = a || null;
      panel.dataset.kind = kind || 'news'; mark.innerHTML = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">' + (MARK[kind] || MARK.hint) + '</svg>';
      go.hidden = !act; go.textContent = act ? act[0] : '';
      panel.classList.remove('in'); void panel.offsetWidth; panel.classList.add('in');
      status.textContent = String(message);
      panel.hidden = false; live.textContent = String(message); detail.scrollTop = 0;
      paint(); schedule();
    };
    if (msg != null) A.toast(msg, kind0, act0);
  };
  /* what was still going has ended without news of its own */
  A.doneWaiting = function () { };
  A.motion = function () { return (A.S && A.S.motion) || 'calm'; };
  A.reduced = function () { return A.motion() === 'off' || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); };
  /* the complete text loads on opening the Qurʾān room or on demand */
  var quranWaiters = null;
  A.quranAll = function (done) {
    var Q = window.QURAN;
    if (Q.all) { if (done) done(true); return; }
    if (quranWaiters) { if (done) quranWaiters.push(done); return; }
    quranWaiters = done ? [done] : [];
    var s = document.createElement('script'), timer = setTimeout(late, 2500);
    /* a slow phone: go on without it, take it when it comes, and draw the page again then */
    function late() {
      var w = quranWaiters; quranWaiters = []; w.forEach(function (fn) { fn(false); });
      quranWaiters.push(function (all) { if (all && /^(hifz|quran|surah|home|)$/.test(parse(A.route()).name)) render(); });
    }
    function finish() {
      clearTimeout(timer);
      s.onload = s.onerror = null;
      s.remove();
      var R = window.QURAN_REST;
      if (R && !Q.all) {
        Q.order = Q.order.concat(R.order);
        Object.keys(R.q).forEach(function (n) { Q.q[n] = R.q[n]; });
        Q.all = true; window.QURAN_REST = null;
      }
      var waiters = quranWaiters;
      quranWaiters = null;
      waiters.forEach(function (fn) { fn(!!Q.all); });
    }
    if (window.QURAN_REST) { finish(); return; }
    s.src = 'quran-rest.js'; s.onload = finish; s.onerror = finish; document.head.appendChild(s);
  };
  A.needsQuranAll = function () {
    var Q = window.QURAN;
    return (A.S.profiles || []).some(function (p) {
      var d = (A.S.data || {})[p.id], h = d && d.hifz;
      var hasExtra = !!(h && h.u && Object.keys(h.u).some(function (k) { var s = +k.split(':')[0]; return s && !Q.q[s]; }));
      return A.stage(p) >= 3 || (h && h.i >= Q.order.length) || hasExtra || p.quranAll;
    });
  };
  A.boot = function () {
    A.load(); A.applyTheme(); if (A.preloadArt) A.preloadArt();
    if (A.needsQuranAll()) {
      /* "who is learning?" asks nothing of the Qurʾān, so it is shown at once while the whole text is read; the next page waits for that if it must */
      if (A.S.profiles.length > 1 && (A.route() === '' || A.route() === 'home' || A.route() === 'who')) { textWait = true; A.boot2(); A.quranAll(function () { textWait = false; var f = textThen; textThen = null; if (f) f(); }); }
      else A.quranAll(A.boot2);
      return;
    }
    A.boot2();
  };
  A.boot2 = function () {
    A.eqWatch();
    requestAnimationFrame(function () { requestAnimationFrame(function () { console.info('first frame ' + Math.round(performance.now()) + 'ms'); }); });
    /* with more than one child, ask who is learning each time the app opens */
    if (A.S.profiles.length > 1 && (A.route() === '' || A.route() === 'home')) history.replaceState(null, '', '#/who');
    stack = [A.route()];
    render();
    A.N.call('ready', performance.now());
  };
})();
