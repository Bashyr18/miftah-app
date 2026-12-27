/* The one gate every record passes before the app uses it: at start, from a backup, from a daily copy, from a family file, over the home Wi-Fi.
   It knows the shape of what the pages rely on and answers one of three things:
     sound        nothing wrong
     mended       some parts were damaged; they are left out and named in `faults`, and the rest is safe to use
     unreadable   `fatal` says why: 'text' (not a record at all), 'shape' (no learners to be found), 'newer' (made by a later Miftāḥ)
   A field this file does not know is kept as it is. An empty value (null) is simply left out: old versions wrote some, and it is not damage. */
(function () {
  'use strict';
  var A = window.A, R = A.Record = {};
  R.FORMAT = 3;
  var OUT = {}, faults = [];   /* OUT: this value is not to be kept */
  var plain = function (v) { return !!v && typeof v === 'object' && !Array.isArray(v); };
  function bad(at) { if (faults.length < 40 && faults.indexOf(at) < 0) faults.push(at); return OUT; }

  /* ---------- kinds of value ---------- */
  function num(v, at) {
    if (typeof v === 'number') return isFinite(v) ? v : OUT;
    if (typeof v === 'boolean') return +v;
    if (typeof v === 'string' && v.trim() && isFinite(+v)) return +v;
    return bad(at);
  }
  function text(v, at) { return typeof v === 'string' ? v : typeof v === 'number' || typeof v === 'boolean' ? String(v) : bad(at); }
  function flat(v, at) { return typeof v === 'object' ? bad(at) : v; }
  function any(v) { return v; }
  function list(kind) {
    return function (v, at) {
      if (!Array.isArray(v)) return bad(at);
      var out = v, n = 0;
      for (var i = 0; i < v.length; i++) {
        var x = v[i] == null ? OUT : kind(v[i], at);
        if (x === OUT) { if (out === v) { out = v.slice(0, i); n = i; } } else if (out === v) { if (x !== v[i]) v[i] = x; } else out[n++] = x;
      }
      return out;
    };
  }
  function map(kind) {
    return function (v, at) {
      if (!plain(v)) return bad(at);
      Object.keys(v).forEach(function (k) { var x = v[k] == null ? OUT : kind(v[k], at); if (x === OUT) delete v[k]; else if (x !== v[k]) v[k] = x; });
      return v;
    };
  }
  /* named fields; `need` are the ones without which the whole thing means nothing; `fill` puts back a part the code counts on */
  function rec(fields, need, fill) {
    return function (v, at) {
      if (!plain(v)) return bad(at);
      Object.keys(fields).forEach(function (k) {
        if (!(k in v)) return;
        var x = v[k] == null ? OUT : fields[k](v[k], at + '.' + k);
        if (x === OUT) delete v[k]; else if (x !== v[k]) v[k] = x;
      });
      if (need) for (var i = 0; i < need.length; i++) if (v[need[i]] === undefined) return bad(at);
      if (fill) fill(v);
      return v;
    };
  }
  /* made again whenever it is needed, so a bad one is dropped without a word */
  function again(kind) { return function (v, at) { var n = faults.length, x = kind(v, at); faults.length = Math.min(faults.length, n); return x; }; }
  var thing = rec({}), nums = map(num);
  /* a line of a course lesson: a word with its meaning, or a question with its answers */
  function line(least) {
    return function (v, at) {
      if (!Array.isArray(v)) return bad(at);
      var s = v.map(function (x) { return typeof x === 'string' ? x : typeof x === 'number' && isFinite(x) ? String(x) : ''; });
      if (!s.length || !s[0].trim() || s.length < least) return OUT;   /* half a line teaches nothing */
      while (s.length < 2) s.push('');
      return s.length === v.length && s.every(function (x, i) { return x === v[i]; }) ? v : s;
    };
  }
  var course = rec({ n: num, title: text, words: list(line(1)), sents: list(line(1)), grammar: list(text), qs: list(line(2)) }, null, function (x) {
    ['words', 'sents', 'grammar', 'qs'].forEach(function (k) { if (!x[k]) x[k] = []; });
  });

  /* ---------- a child's record (what each part is for: core/engine.js, flow.js, voice.js, lesson/book.js) ---------- */
  var KINDS = ['exposure', 'recognition', 'recall', 'production', 'observed'];
  var stamp = { t: num };
  var key = rec({ seen: num, okInd: num, fail: num, first: num, lastOk: num, h: num, forged: num, proven: num, deep: num, delayed: num, guided: num, retrieved: num, n: nums, e: nums }, null, function (k) {
    if (!k.n) k.n = {}; KINDS.forEach(function (x) { if (k.n[x] == null) k.n[x] = 0; }); if (!k.e) k.e = {};
    ['seen', 'okInd', 'fail', 'first', 'lastOk', 'h', 'forged', 'proven', 'deep', 'delayed'].forEach(function (x) { if (k[x] == null) k[x] = 0; });
  });
  var ink = list(any), words = list(thing);
  var written = rec({ t: num, s: ink, x: words, mk: ink, mx: words, mt: num, sd: num, b: text, back: text, ask: num, seen: num, pseen: num, pv: num, self: num, done: num, vv: nums });
  function page(v, at, deep) {
    var alt = plain(v) ? v.alt : null; v = written(v, at);
    if (v === OUT || alt == null) return v;
    if (Array.isArray(alt)) alt = { t: 1, s: alt, x: [], vv: { old: 1 } };     /* the earlier form: the other device's pen strokes alone */
    alt = (deep || 0) > 6 ? OUT : page(alt, at + '.alt', (deep || 0) + 1); if (alt === OUT) delete v.alt; else v.alt = alt;
    return v;
  }
  var CHILD = {
    led: list(rec({ t: num, s: text, k: text, i: text, by: text }, ['t', 's', 'k'], function (e) { if (e.i == null) e.i = e.t.toString(36) + '-r'; })),
    keys: map(key),
    hifz: rec({ i: num, a: num, u: map(rec({ t: num, h: num, last: num, lapse: num, n: num, heard: num }, null, function (u) { ['t', 'last'].forEach(function (x) { if (u[x] == null) u[x] = u.last || u.t || 0; }); if (u.h == null) u.h = 1; if (u.n == null) u.n = 0; if (u.lapse == null) u.lapse = 0; })), log: list(thing), finished: list(flat) }, null, function (h) {
      /* half a place in the Qurʾān is worse than none: the pages expect all four together */
      if (h.u || h.log || h.i != null) { if (!h.u) h.u = {}; if (!h.log) h.log = []; if (h.i == null) h.i = 0; if (h.a == null) h.a = 1; }
    }),
    time: nums, screen: nums, extra: nums, recs: nums, rounds: map(flat), watched: map(flat), read: map(flat), placed: map(flat), deletedWork: nums,
    activity: map(map(rec({ base: num, devices: nums }))),
    recTakes: map(rec({ t: num, key: text }, ['key'])), recSources: map(rec({ t: num, ids: list(text) }, ['ids'])),
    notyet: map(rec({ n: num, t: num }, ['n', 't'])), units: map(any),
    obs: list(rec(stamp)), pending: list(rec({ id: text, t: num }, ['id'])), pin: list(text), hist: list(rec({ n: num, r: text, s: text })),
    cards: list(rec({ f: text, b: text, deck: text, next: num })), books: list(rec({ title: text, of: num, at: num }, ['title'])),
    work: list(rec({ id: text, title: text, text: text, t: num, versions: list(rec({ t: num, text: text, plan: text })), plan: text, mark: text, sharedAt: num, markAt: num })),
    sheets: list(rec({ id: text, kind: text, t: num }, ['id', 'kind'])), exams: list(thing), papers: list(thing), certs: list(rec({ r: text, y: num }, ['r', 'y'])), investigations: list(thing),
    lab: map(any), labNotes: map(thing), mexam: thing, tut: thing, wb: map(page), weekly: rec({ goal: text, review: text, t: num }),
    path: again(rec({ day: text, stops: list(rec({ t: text }, ['t'])) }, ['day', 'stops'])), resume: again(rec({ skill: text, t: num, i: num }, ['skill', 't'])),
    seenWeek: num, set: map(nums)
  };
  var child = rec(CHILD);

  /* ---------- a learner, and the family's own things ---------- */
  var ID = /^[a-z0-9_-]{1,96}$/i;
  function stage(v, at) { v = num(v, at); return v === OUT || (v >= -1 && v <= 4 && v % 1 === 0) ? v : bad(at); }
  var learner = rec({ id: text, name: text, by: num, bm: num, bk: num, hue: text, g: text, stage: stage, stSeen: num, typed: num, limit: num, since: text, off: map(any), offDays: map(any), focus: map(any), courses: map(any),
    promises: list(rec({ id: text }, ['id'])), exams: list(rec({ title: text, date: text }, ['title', 'date'])), ed: nums, set: map(nums) });
  var FAMILY = {
    seen: map(any), media: list(thing), books: list(rec({ id: text, name: text, lessons: list(course) }, ['id'], function (b) { if (!b.lessons) b.lessons = []; })), boards: map(page), challenges: any, grown: rec({ name: text }),
    remind: rec({ h: num, m: num }), deletedProfiles: nums, keptProfiles: nums, profileLinks: map(text), savedAt: num, lastBackup: num, lastSync: num, ed: nums, set: map(nums)
  };

  /* data: a parsed record, changed in place. Gives {state, faults, fatal}. */
  R.check = function (data) {
    faults = [];
    if (!plain(data)) return { state: null, faults: [], fatal: 'text' };
    if (typeof data.recordFormat === 'number' && data.recordFormat > R.FORMAT) return { state: null, faults: [], fatal: 'newer', savedAt: +data.savedAt || 0 };
    var hadLearners = Array.isArray(data.profiles), hadData = plain(data.data);
    if (!hadLearners && !hadData) return { state: null, faults: [], fatal: 'shape' };
    Object.keys(FAMILY).forEach(function (k) { if (!(k in data)) return; var x = data[k] == null ? OUT : FAMILY[k](data[k], k); if (x === OUT) delete data[k]; else data[k] = x; });
    /* every record the app has written holds its learners and their work together, so learners with no work at all means the work was lost */
    if (!hadData && (data.data != null || hadLearners && data.profiles.length)) bad('data');
    var kids = hadData ? data.data : {}, gone = data.deletedProfiles || {}, used = Object.create(null), out = [];
    if (!hadLearners) bad('profiles');
    (hadLearners ? data.profiles : []).forEach(function (p) {
      if (p == null) return;
      p = learner(p, 'profiles'); if (p === OUT) return;
      if (!p.id || !ID.test(p.id) || used[p.id]) { bad('profiles'); return; }
      if (!p.name || !p.name.trim()) { bad('profiles.name'); p.name = '?'; }
      used[p.id] = 1; out.push(p);
    });
    Object.keys(kids).forEach(function (id) {
      if (kids[id] == null) { delete kids[id]; return; }
      var d = child(kids[id], 'data'); if (d === OUT) { delete kids[id]; return; } kids[id] = d;
      /* a child's work whose name was lost: kept, under a mark the parent can rename. Only when the list of learners is itself damaged:
         work left behind by a learner who was removed is not a person coming back. */
      if (!used[id] && ID.test(id) && faults.indexOf('profiles') >= 0 && !gone[id] && d.led && d.led.length) { used[id] = 1; out.push({ id: id, name: '?', by: new Date().getFullYear() - 8, bm: 1, hue: 'emerald' }); }
    });
    data.profiles = out; data.data = kids;
    var found = faults; faults = [];
    if (!hadLearners && !out.length) return { state: null, faults: found, fatal: 'shape' };
    return { state: data, faults: found, fatal: null, savedAt: +data.savedAt || 0 };
  };
  /* text: what a file or the app's own store holds. No text at all (null) is no file. An empty file is not that: something was there. */
  R.read = function (txt) {
    if (txt == null) return null;
    var data; try { data = R.parse(txt); } catch (e) { return { state: null, faults: [], fatal: 'text' }; }
    return R.check(data);
  };
  R.parse = function (txt) {
    return JSON.parse(typeof txt === 'string' ? txt.replace(/^\uFEFF/, '') : txt, function (k, v) { return k === '__proto__' || k === 'constructor' || k === 'prototype' ? undefined : v; });
  };
  var sound = function (c) { return !!c && !c.fatal && !c.faults.length; };
  R.sound = sound;

  /* Which copy to open. `copies`: the app's file and the page's own, as text. `spares`: a function giving earlier daily copies, newest first.
     Gives {state, note, aside, hold}: note tells the parent what happened, aside is the damaged text to keep, hold means nothing may be saved yet. */
  R.choose = function (copies, spares, join) {
    var all = copies.map(function (t) { var c = R.read(t); if (c) c.text = t; return c; }).filter(Boolean);
    if (!all.length) return { state: null };
    var by = function (a, b) { return (b.savedAt || 0) - (a.savedAt || 0); };
    var good = all.filter(sound).sort(by)[0], newer = all.filter(function (c) { return c.fatal === 'newer'; })[0];
    if (newer && (!good || newer.savedAt >= good.savedAt)) return { state: null, hold: 'newer', aside: newer.text };
    /* a copy that cannot be dated may be the latest, so it is never thrown away */
    var hurt = all.filter(function (c) { return !sound(c) && c !== newer && (!good || c.savedAt === undefined || c.savedAt > good.savedAt); }).sort(by);
    var worth = hurt.filter(function (c) { return String(c.text).trim(); })[0], aside = worth ? worth.text : null;   /* an empty file has nothing in it to keep */
    if (good) return hurt.length ? { state: good.state, aside: aside, note: { k: 'older', at: good.savedAt } } : { state: good.state };
    var part = hurt.filter(function (c) { return !c.fatal; })[0], spare = null;
    (spares ? spares() : []).some(function (get) { var c = null; try { c = R.read(get()); } catch (e) { } if (sound(c) && c.state.profiles.length) { spare = c; return true; } return false; });
    if (part && spare) { var both = null; try { both = join(part.state, spare.state); } catch (e) { } if (both) return { state: both, aside: aside, note: { k: 'joined', at: spare.savedAt } }; }
    if (part && part.state.profiles.length) return { state: part.state, aside: aside, note: { k: 'mended', at: part.savedAt } };
    if (spare) return { state: spare.state, aside: aside, note: { k: 'spare', at: spare.savedAt } };
    return { state: null, aside: aside, hold: 'lost' };
  };
})();
