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
    if (!root || (root.closest && root.closest('[lang=ar]'))) return;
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
  function defaults() {
    return {
      v: 1, lang: 'en', theme: 'auto', sound: false, motion: 'calm', speakRate: 1, reciter: 'h',
      pin: '', doorDay: '', lastBackup: 0, lastSync: 0, sndV: 0, savedAt: 0,
      gate: { a: 0 }, media: [], profiles: [], cur: null, created: A.day(), remind: { on: false, h: 9, m: 0 }, seen: {},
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
    return out;
  }
  A.shape = shape;
  A.load = function () {
    /* two copies exist: the browser's and the app's own file. The newer one wins, so a full browser store can never bring back old data. */
    var local = null, file = null;
    try { local = JSON.parse(localStorage.getItem(KEY)); } catch (e) { }
    var m = A.N.call('loadState'); if (m) { try { file = JSON.parse(m); } catch (e) { } }
    var raw = local && file ? ((file.savedAt || 0) >= (local.savedAt || 0) ? file : local) : (local || file);
    A.S = shape(raw || {});
    if (A.Books) A.Books.register();
  };
  var saveT = null, saveSeq = 0, waitingSave = null;
  function notifySave(ok, done) {
    if (done) done(ok);
    else if (!ok) A.toast(A.L(['Changes could not be saved. Keep Miftāḥ open and free up storage.', 'تعذّر حفظ التغييرات. أبقِ مفتاح مفتوحًا وحرّر مساحة تخزين.']));
  }
  A.saveNow = function (done) {
    if (typeof done !== 'function') done = waitingSave && waitingSave.done;
    if (saveT) { clearTimeout(saveT); saveT = null; }
    A.S.savedAt = Math.max(Date.now(), (A.S.savedAt || 0) + 1);
    var s = JSON.stringify(A.S), local = false, seq = ++saveSeq;
    try { localStorage.setItem(KEY, s); local = true; } catch (e) { }
    var bridge = window.AndroidBridge;
    if (bridge && bridge.saveState) {
      waitingSave = local ? null : { seq: seq, done: done || (waitingSave && waitingSave.done) };
      A.N.call('saveState', s, seq);
      if (!local) setTimeout(function () { window.__native.onStateSaved(seq, false); }, 15000);
      else if (done) done(true);
    } else {
      waitingSave = null;
      notifySave(local, done);
    }
    A.N.sync && A.N.sync();
  };
  A.save = function () { if (saveT) clearTimeout(saveT); saveT = setTimeout(A.saveNow, 250); };
  document.addEventListener('visibilitychange', function () { if (document.hidden && saveT) A.saveNow(); });
  window.addEventListener('pagehide', function () { if (saveT) A.saveNow(); });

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
  A.age = function (p) { if (!p || !Number.isFinite(+p.by)) return 7; var n = A.now(); return Math.max(0, n.getFullYear() - (+p.by) - ((n.getMonth() + 1) < (p.bm || 1) ? 1 : 0)); };
  /* the stage governs presentation; levels are per room and per skill */
  A.stage = function (p) { p = p || A.P(); if (!p) return 1; if (p.stage != null && p.stage >= 0) return p.stage; var a = A.age(p); return a < 5 ? 0 : a < 8 ? 1 : a < 12 ? 2 : a < 15 ? 3 : 4; };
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
  window.__native.onStateSaved = function (seq, ok) {
    if (!waitingSave || seq !== waitingSave.seq) return;
    var done = waitingSave.done;
    waitingSave = null;
    notifySave(ok, done);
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
  function render() {
    var r = parse(A.route());
    if (A.grownOpen) A.grownOpen();
    var el = A.$('#app'), same = r.hash === lastHash, y = same ? window.scrollY : 0, vy = same && A.$('.view', el) ? A.$('.view', el).scrollTop : 0, ey = same ? el.scrollTop : 0;
    lastHash = r.hash;
    try {
      // Hash navigation (including browser Back) must not leave a prior profile's dialog open.
      if (!same && A.closeSheet && document.body.classList.contains('sheet-open')) {
        while (A.closeSheet()) { /* unwind from the top */ }
      }
      if (cur && cur.unmount) { try { cur.unmount(); } catch (e) { console.error(e); } }
      if (A.Sync) A.Sync.applyPending(!same);
      if (window.Voice) Voice.stop();
      var fn = A.V[r.name] || A.V.home;
      var v = fn(r.args, r) || {};
      if (v.redirect) { A.go(v.redirect, { replace: true }); return; }
      cur = v;
      document.body.dataset.view = r.name;
      document.body.dataset.age = A.P() ? A.stage() : 2;
      document.body.dataset.motion = A.motion();
      document.body.classList.toggle('is-bare', !!v.bare);
      if (v.hue) document.body.dataset.hue = v.hue; else delete document.body.dataset.hue;
      // Clear the previous scroll position before mounting. Avoid forcing layout on a fresh view.
      if (!same) {
        if (window.scrollY || window.scrollX) window.scrollTo(0, 0);
        if (el.scrollTop) el.scrollTop = 0;
        document.body.classList.remove('scrolled');
      }
      el.innerHTML = '<div class="view' + (same ? ' still' : inVT ? '' : ' enter') + (v.cls ? ' ' + v.cls : '') + '">' + (v.html || '') + '</div>';
      var view = el.firstElementChild;
      if (v.mount) v.mount(view);
      A.$$('.nav a.on,.tabs a.on', el).forEach(function (link) { link.setAttribute('aria-current', 'page'); });
      if (A.dismissNotice) A.dismissNotice(true);
      /* Arabic inside English lines, on every screen: its own font, and a short run (a word, a few letters) never split across lines */
      if (A.arWrap) { try { A.arWrap(view); } catch (e) { } }
      if (same) { view.scrollTop = vy; el.scrollTop = ey; window.scrollTo(0, y); }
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
    var still = A.reduced() || document.hidden || !document.startViewTransition;
    if (still || inVT) { change(); return; }
    inVT = true;
    var vt;
    try {
      vt = document.startViewTransition(function () {
        change();
        var imgs = Array.prototype.slice.call(document.querySelectorAll('#app img')).filter(function (im) { return !im.complete; }).slice(0, 12);
        return Promise.race([Promise.all(imgs.map(function (im) { return im.decode ? im.decode().catch(function () { }) : null; })), new Promise(function (ok) { setTimeout(ok, 160); })]);
      });
    } catch (e) { inVT = false; change(); return; }
    vt.finished.then(function () { inVT = false; }, function () { inVT = false; });
  };
  window.addEventListener('hashchange', function () {
    var h = A.route();
    if (stack[stack.length - 2] === h) stack.pop(); else if (stack[stack.length - 1] !== h) stack.push(h);
    if (stack.length > 40) stack.shift();
    if (A.isTransitioning && A.isTransitioning()) return;
    A.morph(render);
  });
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
     Store only the user's anchoring preference. Never record messages across profiles. */
  A.toast = function (msg) {
    var live = A.$('#toast');
    if (!live) return;
    var panel = document.createElement('aside'), timer, expanded = false, pinned = false, origin, route, profile;
    try { pinned = localStorage.getItem('miftah.notice.top') === '1'; } catch (ignore) { }
    panel.className = 'notice'; panel.hidden = true;
    live.parentNode.insertBefore(panel, live);
    live.removeAttribute('role'); live.removeAttribute('aria-live');
    var status = document.createElement('div'); status.className = 'notice-status';
    status.setAttribute('role', 'status'); status.setAttribute('aria-live', 'polite');
    panel.parentNode.appendChild(status);
    var detail = document.createElement('button'), lock = document.createElement('button'), close = document.createElement('button');
    detail.type = lock.type = close.type = 'button';
    detail.className = 'notice-text'; lock.className = 'notice-pin'; close.className = 'notice-close';
    detail.appendChild(live); panel.appendChild(detail); panel.appendChild(lock); panel.appendChild(close);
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
        timer = setTimeout(hide, Math.min(10000, Math.max(3600, live.textContent.length * 70)));
    }
    function hide() {
      pause();
      var restore = panel.contains(document.activeElement);
      panel.hidden = true; expanded = false; live.textContent = ''; status.textContent = '';
      if (restore && origin && origin.isConnected) origin.focus({preventScroll:true});
    }
    A.dismissNotice = function (navigating) {
      if (panel.hidden) return false;
      if (navigating && profile === A.S.cur && route === A.route()) return false;
      hide(); return true;
    };
    detail.onclick = function () { expanded = !expanded; paint(); schedule(); };
    lock.onclick = function () {
      pinned = !pinned; paint();
      try { localStorage.setItem('miftah.notice.top', pinned ? '1' : '0'); } catch (ignore) { }
      schedule();
    };
    close.onclick = hide;
    panel.onpointerenter = pause; panel.onpointerleave = schedule;
    panel.onfocusin = pause; panel.onfocusout = function () { setTimeout(schedule, 0); };
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !panel.hidden && !document.querySelector('.sheet[aria-modal],.dk-pal')) {
        e.preventDefault(); e.stopPropagation(); hide();
      }
    }, true);
    A.toast = function (message) {
      if (!panel.contains(document.activeElement)) origin = document.activeElement;
      route = A.route(); profile = A.S.cur;
      status.textContent = String(message);
      panel.hidden = false; live.textContent = String(message); detail.scrollTop = 0;
      paint(); schedule();
    };
    A.toast(msg);
  };
  A.motion = function () { return (A.S && A.S.motion) || 'calm'; };
  A.reduced = function () { return A.motion() === 'off' || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); };
  /* the rest of the Muṣḥaf loads only for those who have reached it */
  var quranWaiters = null;
  A.quranAll = function (done) {
    var Q = window.QURAN;
    if (Q.all) { if (done) done(true); return; }
    if (quranWaiters) { if (done) quranWaiters.push(done); return; }
    quranWaiters = done ? [done] : [];
    var s = document.createElement('script'), timer = setTimeout(finish, 2500);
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
    if (A.needsQuranAll()) { A.quranAll(A.boot2); return; }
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
