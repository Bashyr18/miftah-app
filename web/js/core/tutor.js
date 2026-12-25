/* The connected tutor. It reads the learner's own record and the concept map (cur-graph.js), and answers four questions:
   what is secure, what is missing underneath, what is worth doing next, and why. Every answer is worked out here on the
   device by fixed rules, so the same record always gives the same answer, and each one can say what it rests on.

   What it never does: forge, dim or remove a key, score the Qurʾān, or lock a door. Its ideas are offers. */
(function () {
  'use strict';
  var A = window.A, C = window.C, M = window.M, Plan = window.Plan, Flow = window.Flow, DAY = 86400000;
  var Tutor = window.Tutor = {};
  var now = function () { return A.now().getTime(); };
  Tutor.MODES = ['plan', 'suggest', 'week'];

  /* ---------- the tutor's own small notes, kept beside the record and never inside it ---------- */
  Tutor.box = function (pid) {
    var d = A.D(pid), t = d.tut; if (!t || typeof t !== 'object' || Array.isArray(t)) t = d.tut = {};
    if (Tutor.MODES.indexOf(t.mode) < 0) t.mode = 'suggest';
    if (!t.hide || typeof t.hide !== 'object') t.hide = {};
    if (!t.rest || typeof t.rest !== 'object') t.rest = {};
    if (!t.ways || typeof t.ways !== 'object') t.ways = {};
    if (!Array.isArray(t.flags)) t.flags = [];
    return t;
  };
  Tutor.mode = function (pid) { return Tutor.box(pid).mode; };
  Tutor.setMode = function (mode, pid) {
    if (Tutor.MODES.indexOf(mode) < 0) return;
    var t = Tutor.box(pid); t.mode = mode; t.at = now(); if (mode !== 'week') delete t.week;
    A.saveNow();
  };

  /* ---------- reading the ledger ---------- */
  var cache = { key: '', idx: null };
  function blank() { return { ok: 0, help: 0, miss: 0, rMiss: 0, rOk: 0, days: {}, prod: 0, late: 0, late14: 0, first: 0, last: 0, lastOk: 0, errs: {} }; }
  /* one pass over the record: what was done alone, with help, or missed, and on which days */
  Tutor.index = function (pid) {
    var d = A.D(pid), led = d.led, end = led.length ? led[led.length - 1] : null;
    var key = [pid || A.S.cur, led.length, led.length ? led[0].i : '', end ? end.i + end.s + end.k + end.ok : '', A.day()].join('|');
    if (cache.key === key && cache.led === led) return cache.idx;
    var idx = {}, recent = now() - 21 * DAY;
    led.forEach(function (e) {
      if (e.k === 'forge') return;
      var x = idx[e.s] || (idx[e.s] = blank());
      if (!x.first) x.first = e.t;
      x.last = Math.max(x.last, e.t);
      if (!e.ok && e.e) { var er = x.errs[e.e] || (x.errs[e.e] = { n: 0, t: 0, days: {} }); er.n++; er.t = e.t; er.days[A.day(new Date(e.t))] = 1; }
      if (e.k === 'exposure') return;
      if (!e.ok) { x.miss++; if (e.t >= recent) x.rMiss++; return; }
      if (e.a) { x.help++; return; }
      x.ok++; if (e.t >= recent) x.rOk++;
      x.days[A.day(new Date(e.t))] = 1;
      if (e.k === 'production' || e.k === 'observed') x.prod++;
      if (x.lastOk && e.t - x.lastOk >= .8 * DAY) { x.late++; if (e.t - x.lastOk >= 14 * DAY) x.late14++; }
      x.lastOk = e.t;
    });
    cache = { key: key, led: led, idx: idx };
    return idx;
  };

  /* what stands under this idea. The concept map first. In rooms that build step by step, a lesson not yet on the map leans on
     the one before it in its own unit; elsewhere the order is only a reading order, and nothing is claimed. */
  var STEPS = { math: 1, english: 1, arabic: 1, science: 1, computing: 1, engineering: 1 };
  Tutor.under = function (id) {
    var sk = C.skill(id); if (!sk) return [];
    if (C.GRAPH[id]) return C.GRAPH[id].filter(function (x) { return C.skill(x); });
    return STEPS[sk.room] ? (sk.needs || []).map(function (x) { return x.replace(/\.p2$/, ''); }).filter(function (x) { return C.skill(x) && C.skill(x).unit === sk.unit; }) : [];
  };
  /* a door this learner can walk through now */
  Tutor.ready = function (id, pid) { var sk = C.skill(id); return !!sk && (M.met(id, pid) || C.open(sk, pid) || !!sk.older); };
  Tutor.over = function (id) { return (C.GRAPHUP[id] || []).filter(function (x) { return C.skill(x); }); };

  /* one idea, read plainly. tier: new · seen · try (one success) · shown (three, on two days, made and remembered) · kept (after two weeks).
     hold: 0..1, how safely new work can rest on it. sure: how much evidence that number has behind it. */
  Tutor.read = function (id, pid) {
    var x = Tutor.index(pid)[id] || blank(), d = A.D(pid), n = x.ok + x.help + x.miss, days = Object.keys(x.days).length;
    var met = M.met(id, pid), key = M.key(id, pid), placed = !!d.placed[id] && !n, light = M.light(id, pid), ny = d.notyet[id];
    var r = { id: id, ok: x.ok, help: x.help, miss: x.miss, days: days, n: n, met: met, placed: placed, light: light, last: x.last, errs: x.errs, via: null };
    r.tier = x.ok >= 3 && days >= 2 && x.prod && x.late ? (x.late14 ? 'kept' : 'shown') : x.ok ? 'try' : n || (key && key.first) ? 'seen' : 'new';
    /* right answers over all answers, starting from an even guess, so one answer never decides */
    var acc = (x.ok + .5 * x.help + 1) / (n + 2);
    if (n) r.hold = acc * (key && key.forged ? .55 + .45 * light : .85);
    else if (met) r.hold = .55;
    else r.hold = .3;
    /* using an idea unaided in later work is evidence for the idea itself */
    if (n < 2) Tutor.over(id).some(function (up) { var u = Tutor.index(pid)[up]; if (u && u.ok >= 3 && u.ok > u.miss) { r.via = up; r.hold = Math.max(r.hold, .68); return true; } return false; });
    r.sure = n >= 5 ? 'good' : n >= 2 || r.via ? 'some' : 'none';
    r.gap = !!(ny && ny.n >= 2) || (x.rMiss >= 2 && x.rMiss > x.rOk);
    if (r.gap) r.hold = Math.min(r.hold, .4);
    return r;
  };

  /* ---------- what is missing underneath ----------
     From a lesson that will not go in, walk down the concept map towards whatever is weakest, and stop where the ground is
     firm. The answer says how sure it is: a gap that was seen, or only a place nobody has checked yet. */
  Tutor.trace = function (id, pid) {
    var seen = {}, path = [id], at = id, best = null; seen[id] = 1;
    for (var depth = 0; depth < 4; depth++) {
      var weak = Tutor.under(at).filter(function (x) { return !seen[x] && askable(C.skill(x)); }).map(function (x) { return Tutor.read(x, pid); })
        .filter(function (r) { return r.hold < .6; })
        .sort(function (a, b) { return (b.gap - a.gap) || (a.hold - b.hold) || (b.n - a.n) || (a.id < b.id ? -1 : 1); });
      if (!weak.length) break;
      /* below the first step, keep going down only on evidence: an unchecked idea is a question to ask, not a gap to announce */
      var next = weak[0]; if (depth && next.n < 2 && best && best.n >= 2) break;
      best = next; at = next.id; seen[at] = 1; path.push(at);
      if (next.n < 2) break;
    }
    if (!best) return { id: id, root: null, path: path, sure: 'firm', read: null };
    return { id: id, root: best.id, path: path, sure: best.gap || (best.miss >= 2 && best.miss >= best.ok) ? 'seen' : best.n >= 2 ? 'fading' : 'unchecked', read: best };
  };
  function askable(sk) { return !!(sk && sk.review && !sk.hifz && sk.room !== 'quran'); }
  Tutor.askable = askable;

  /* the same kind of slip in more than one lesson, or on more than one day */
  Tutor.patterns = function (pid) {
    var idx = Tutor.index(pid), since = now() - 30 * DAY, by = {};
    Object.keys(idx).forEach(function (s) {
      if (!C.skill(s)) return;
      Object.keys(idx[s].errs).forEach(function (e) { var x = idx[s].errs[e]; if (x.t < since || !M.ERR[e]) return; var g = by[e] || (by[e] = { e: e, n: 0, skills: [], days: {} }); g.n += x.n; g.skills.push(s); Object.keys(x.days).forEach(function (k) { g.days[k] = 1; }); });
    });
    /* 'needs another look' is not a pattern: it says nothing a parent could act on */
    return Object.keys(by).map(function (e) { var g = by[e]; g.days = Object.keys(g.days).length; return g; })
      .filter(function (g) { return g.e !== 'understanding' && g.e !== 'memory' && g.e !== 'prediction' && g.n >= 3 && (g.skills.length >= 2 || g.days >= 2); })
      .sort(function (a, b) { return b.n - a.n || (a.e < b.e ? -1 : 1); });
  };

  /* ---------- the bridge: a few short questions that find where to start ----------
     It asks about what the lesson stands on. A miss goes one level deeper on that branch; a right answer closes it. */
  Tutor.bridge = function (id, pid) {
    var first = Tutor.under(id).filter(function (x) { return askable(C.skill(x)); }).map(function (x) { return Tutor.read(x, pid); }).sort(function (a, b) { return a.hold - b.hold || (a.id < b.id ? -1 : 1); }).slice(0, 4).map(function (r) { return { id: r.id, d: 1, up: id }; });
    return { id: id, queue: first, asked: {}, known: [], gaps: [], n: 0, max: 8 };
  };
  Tutor.bridgeNext = function (b) {
    while (b.queue.length && b.n < b.max) { var q = b.queue[0]; if (!b.asked[q.id]) return q; b.queue.shift(); }
    return null;
  };
  Tutor.bridgeAnswer = function (b, ok, pid) {
    var q = b.queue.shift(); if (!q) return b;
    b.asked[q.id] = 1; b.n++;
    if (ok) { b.known.push(q.id); return b; }
    b.gaps.push(q);
    if (q.d < 3) Tutor.under(q.id).filter(function (x) { return !b.asked[x] && askable(C.skill(x)); }).map(function (x) { return Tutor.read(x, pid); }).sort(function (x, y) { return x.hold - y.hold || (x.id < y.id ? -1 : 1); }).slice(0, 2).reverse().forEach(function (r) { b.queue.unshift({ id: r.id, d: q.d + 1, up: q.id }); });
    return b;
  };
  /* start with the deepest idea that was missed: everything above it leans on it */
  Tutor.bridgeStart = function (b) { return b.gaps.slice().sort(function (x, y) { return y.d - x.d; })[0] || null; };

  /* ---------- other ways to meet the same idea, the ones this learner reaches for first ---------- */
  Tutor.ways = function (id, pid) {
    var sk = C.skill(id), base = id.replace(/\.p2$/, ''), out = []; if (!sk) return out;
    var add = function (k, ref) { out.push({ k: k, ref: ref }); };
    var pic = window.Look && Look.forSkill(id)[0]; if (pic) add('look', pic.id);
    if (window.Workshop && Workshop.find(id)) add('model', id);
    var sim = (C.SIMS || []).filter(function (s) { return s.skills.indexOf(base) >= 0; })[0]; if (sim) add('sim', sim.id);
    if (window.Flow && !sk.quiet && Flow.bodyFor && Flow.bodyFor(sk)) add('body', id);
    var used = Tutor.box(pid).ways;
    return out.map(function (w, i) { w.i = i; return w; }).sort(function (a, b) { return (used[b.k] || 0) - (used[a.k] || 0) || a.i - b.i; });
  };
  Tutor.used = function (k, pid) { var w = Tutor.box(pid).ways; w[k] = Math.min(999, (w[k] || 0) + 1); A.save(); };

  /* ---------- the learner's own say ---------- */
  Tutor.rest = function (id, pid, days) { Tutor.box(pid).rest[id] = A.dayNum() + (days || 3); A.saveNow(); };
  Tutor.resting = function (id, pid) { return (Tutor.box(pid).rest[id] || 0) > A.dayNum(); };
  Tutor.FLAGS = { wrong: ['The answer looks wrong', 'الجواب يبدو خطأً'], unclear: ['I do not understand the question', 'لا أفهم السؤال'], media: ['A picture or sound does not match', 'صورة أو صوت غير مناسب'], level: ['Far too easy or too hard', 'سهل جدًا أو صعب جدًا'] };
  Tutor.flag = function (why, at, pid) {
    var t = Tutor.box(pid); if (!Tutor.FLAGS[why]) return;
    t.flags.push({ id: now().toString(36) + '-' + t.flags.length.toString(36), t: now(), s: at.s || '', w: why, q: String(at.q || '').slice(0, 240) });
    if (t.flags.length > 40) t.flags.splice(0, t.flags.length - 40);
    A.saveNow();
  };
  Tutor.flags = function (pid) { return Tutor.box(pid).flags.filter(function (f) { return !f.done && C.skill(f.s); }); };
  Tutor.unflag = function (id, pid) { Tutor.box(pid).flags.forEach(function (f) { if (f.id === id) f.done = now(); }); A.saveNow(); };

  /* ---------- what is worth doing next ----------
     Points: 25 how pressing, 20 how much is missing, 15 a room left alone, 15 what the family chose, 10 a room they enjoy,
     10 reaches another subject, 5 not yet checked. Nothing here is hidden: the parts travel with the idea. */
  function roomDays(pid) { var o = {}, idx = Tutor.index(pid); Object.keys(idx).forEach(function (s) { var sk = C.skill(s); if (sk) o[sk.room] = Math.max(o[sk.room] || 0, idx[s].last); }); return o; }
  Tutor.liked = function (pid) { var w = {}; (A.D(pid).hist || []).slice(-80).forEach(function (h) { if (h.by === 'own') w[h.r] = (w[h.r] || 0) + 1; }); return w; };
  function title(id) { return C.skill(id).title; }
  function two(en, ar) { return [en, ar]; }
  Tutor.suggest = function (pid, all) {
    var p = A.profile(pid), st = A.stage(p), d = A.D(pid), t = Tutor.box(pid), out = [], off = p.off || {}; if (st === 0) return [];
    var plan = Plan.today(pid).stops, inPlan = {}; plan.forEach(function (s) { if (s.s) inPlan[s.s] = 1; (s.items || []).forEach(function (x) { inPlan[x] = 1; }); });
    var last = roomDays(pid), pins = d.pin || [], liked = Tutor.liked(pid), today = A.dayNum();
    var allowed = function (id) { var sk = C.skill(id); return askable(sk) && !off[sk.room] && !Tutor.resting(id, pid) && sk.band <= st; };
    var away = function (room) { return last[room] ? Math.min(1, (now() - last[room]) / DAY / 14) : 1; };
    var put = function (kind, id, why, part, extra) {
      var sk = C.skill(id), pts = { due: 25 * (part.due || 0), need: 20 * (part.need || 0), away: 15 * away(sk.room), chosen: 15 * (pins.indexOf(id) >= 0 || ((p.focus || {})[sk.room] || 1) > 1 ? 1 : 0), liked: 10 * Math.min(1, (liked[sk.room] || 0) / 4), reach: 10 * (part.reach || 0), check: 5 * (part.check || 0) };
      out.push(Object.assign({ key: kind + ':' + id, kind: kind, s: id, room: sk.room, why: why, pts: pts, score: Object.keys(pts).reduce(function (a, k) { return a + pts[k]; }, 0) }, extra || {}));
    };
    /* mend: something would not go in, and there is a likelier place to start */
    var hard = M.stuck(pid).concat(Object.keys(Tutor.index(pid)).filter(function (s) { return C.skill(s) && Tutor.read(s, pid).gap; })).filter(function (s, i, a) { return a.indexOf(s) === i; });
    var traces = {}, named = {}; hard.forEach(function (s) { var x = traces[s] = Tutor.trace(s, pid); if (x.root && x.sure === 'seen') named[x.root] = 1; });
    hard.forEach(function (s) {
      if (named[s]) return;   /* already offered as the place to start for something above it */
      var tr = traces[s], root = tr.root && allowed(tr.root) ? tr.root : null;
      if (root) put('mend', root, tr.sure === 'unchecked' ? two('“' + title(s)[0] + '” was hard. It needs this, and we have not checked it yet.', 'كان «' + title(s)[1] + '» صعبًا. وهو يقوم على هذا، ولم نتحقق منه بعد.')
        : two('“' + title(s)[0] + '” needs this. Go over it again and the hard part gets easier.', '«' + title(s)[1] + '» يقوم على هذا. مراجعته تجعل الصعب أسهل.'), { due: .8, need: 1 - tr.read.hold, reach: C.skill(root).room !== C.skill(s).room ? 1 : 0, check: tr.sure === 'unchecked' ? 1 : 0 }, { from: s, trace: tr });
      else if (allowed(s) && Tutor.ready(s, pid)) put('again', s, two('You know what comes before this. You may only need to see it another way.', 'ما يقوم عليه يبدو ثابتًا. ربما تكفيك طريقة أخرى للنظر إليه.'), { due: .5, need: .5 }, { from: s });
    });
    /* use it: something known that opens a door in another room */
    Object.keys(d.keys).forEach(function (k) {
      if (!C.skill(k) || !M.met(k, pid) || M.light(k, pid) < .5) return;
      Tutor.over(k).forEach(function (up) {
        var sk = C.skill(up); if (sk.room === C.skill(k).room || M.met(up, pid) || !allowed(up) || !Tutor.ready(up, pid) || inPlan[up] || (sk.y || 0) > Flow.yearOf(p) + 1) return;
        put('use', up, two('From ' + C.rooms[C.skill(k).room].name[0] + ', you know “' + title(k)[0] + '”. Here it does something new.', 'من ' + C.rooms[C.skill(k).room].name[1] + ' تعرف «' + title(k)[1] + '». هنا يصنع شيئًا جديدًا.'), { due: .2, need: .35, reach: 1 }, { from: k });
      });
    });
    /* deeper: a lesson that has held for a while has a second, harder part */
    Object.keys(d.keys).forEach(function (k) { var up = k + '.p2'; if (C.skill(up) && !M.met(up, pid) && allowed(up) && Tutor.ready(up, pid) && !inPlan[up] && (M.state(k, pid) === 'proven' || M.state(k, pid) === 'deep')) put('deep', up, two('You have kept “' + title(k)[0] + '”. This goes further.', 'ثبت لديك «' + title(k)[1] + '». وهذا أبعد منه.'), { need: .3, reach: .3 }, { from: k }); });
    /* a room nobody has visited lately */
    C.order.forEach(function (r) {
      if (off[r] || r === 'quran' || away(r) < .7) return; var sk = C.next(r, pid, Object.keys(inPlan)); if (!sk || !allowed(sk.id)) return;
      put('visit', sk.id, last[r] ? two('It has been a while since you were in ' + C.rooms[r].name[0] + '.', 'مضت مدة منذ زرت ' + C.rooms[r].name[1] + '.') : two('You have not been in ' + C.rooms[r].name[0] + ' yet.', 'لم تزر ' + C.rooms[r].name[1] + ' بعد.'), { need: .2 });
    });
    /* look closely: a real thing that belongs to what they have just learned */
    if (window.Look) Look.fresh(pid, 4).forEach(function (x) { put('look', x.s, two('A real one, up close: ' + x.pic.t[0] + '.', 'صورة حقيقية عن قرب: ' + x.pic.t[1] + '.'), { need: .3, reach: .4 }, { key: 'look:' + x.pic.id, pic: x.pic.id }); });
    out = out.filter(function (x) { return (t.hide[x.key] || 0) < today; });
    out.sort(function (a, b) { return b.score - a.score || (a.key < b.key ? -1 : 1); });
    if (all) return out;
    /* three at most, of different kinds and from different rooms: a choice, not a queue */
    var pick = [];
    out.forEach(function (x) { if (pick.length < 3 && !pick.some(function (y) { return y.kind === x.kind || y.s === x.s || y.room === x.room; })) pick.push(x); });
    out.forEach(function (x) { if (pick.length < 3 && !pick.some(function (y) { return y.s === x.s || (y.kind === x.kind && y.room === x.room); })) pick.push(x); });
    return pick;
  };
  Tutor.dismiss = function (key, pid) { var t = Tutor.box(pid), n = A.dayNum(); t.hide[key] = n; Object.keys(t.hide).forEach(function (k) { if (t.hide[k] < n - 30) delete t.hide[k]; }); A.saveNow(); };

  /* ---------- a managed week: five lessons with a reason each, which a parent can change ---------- */
  Tutor.weekKey = function () { return Math.floor((A.dayNum() + 3) / 7); };
  Tutor.week = function (pid) {
    var t = Tutor.box(pid), k = Tutor.weekKey(), w = t.week;
    if (w && w.k === k && Array.isArray(w.items)) return w;
    Plan.today(pid); w = t.week; if (w && w.k === k && Array.isArray(w.items)) return w;   /* making today may have made the week */
    var seen = {}, rooms = {}, items = [];
    Tutor.suggest(pid, true).forEach(function (x) { if (x.kind === 'look' || seen[x.s] || (rooms[x.room] || 0) >= 2 || items.length >= 5) return; seen[x.s] = 1; rooms[x.room] = (rooms[x.room] || 0) + 1; items.push({ s: x.s, kind: x.kind, why: x.why }); });
    t.week = { k: k, items: items, t: now() };
    return t.week;
  };
  Tutor.weekOff = function (s, pid) { Tutor.week(pid).items.forEach(function (x) { if (x.s === s) x.off = x.off ? 0 : 1; }); var d = A.D(pid); t0(d); A.saveNow(); };
  /* change today only if nothing has been started */
  function t0(d) { if (d.path && d.path.day === A.day() && !d.path.stops.some(function (s) { return s.done; })) d.path = null; }
  Tutor.weekDone = function (x, pid) { var r = Tutor.index(pid)[x.s], w = Tutor.week(pid); return !!(r && r.lastOk >= w.t); };
  /* at most one a day, so the week adds direction without crowding out the ordinary path; nothing unfinished piles up */
  function forToday(pid) { if (Tutor.mode(pid) !== 'week') return null; return Tutor.week(pid).items.filter(function (x) { return !x.off && Tutor.ready(x.s, pid) && !Tutor.weekDone(x, pid) && !Tutor.resting(x.s, pid); })[0] || null; }

  var build = Plan.build, busy = false;
  Plan.build = function (pid) {
    var p = A.profile(pid); if (!p || busy || A.stage(p) === 0) return build(pid);
    var d = A.D(pid), pin = d.pin, extra = null;
    /* suggestions look at today's path, so the week is chosen from a plain one first */
    if (Tutor.mode(pid) === 'week' && Flow.dayKind(p) === 'school') { busy = true; try { if (!d.path || d.path.day !== A.day()) d.path = build(pid); extra = forToday(pid); } finally { busy = false; d.path = null; } }
    if (!extra) return build(pid);
    var known = M.met(extra.s, pid), day;
    if (known) {
      day = build(pid); var rv = day.stops.filter(function (s) { return s.t === 'review'; })[0];
      if (!rv) day.stops.unshift({ t: 'review', items: [extra.s], done: false }); else if (rv.items.indexOf(extra.s) < 0) rv.items.unshift(extra.s);
    } else {
      d.pin = [extra.s].concat(pin || []); try { day = build(pid); } finally { if (pin === undefined) delete d.pin; else d.pin = pin; }
      /* a short day may have dropped it: then it takes the place of the last new door, and the day stays the same length */
      var doors = day.stops.filter(function (s) { return s.t === 'lesson'; });
      if (!doors.length) return day;
      if (!doors.some(function (s) { return s.s === extra.s; })) doors[doors.length - 1].s = extra.s;
    }
    day.why = (day.why || []).concat([two('This week: ' + title(extra.s)[0] + '. ' + extra.why[0], 'هذا الأسبوع: ' + title(extra.s)[1] + '. ' + extra.why[1])]);
    return day;
  };

  /* ---------- what a parent should know: at most three things, each with what it rests on ---------- */
  Tutor.findings = function (pid) {
    var out = [], used = {};
    M.stuck(pid).forEach(function (s) {
      var tr = Tutor.trace(s, pid), r = Tutor.read(s, pid);
      out.push({ kind: tr.root ? tr.sure : 'firm', s: s, root: tr.root, n: r, r: tr.read, rank: 3 + (tr.sure === 'seen' ? 1 : 0) }); used[s] = 1; if (tr.root) used[tr.root] = 1;
    });
    Tutor.patterns(pid).slice(0, 2).forEach(function (g) { out.push({ kind: 'pattern', e: g.e, count: g.n, skills: g.skills, s: g.skills[0], rank: 2.5 }); });
    Object.keys(Tutor.index(pid)).forEach(function (s) { if (used[s] || !C.skill(s)) return; var r = Tutor.read(s, pid); if (r.gap) { var tr = Tutor.trace(s, pid); out.push({ kind: tr.root ? tr.sure : 'firm', s: s, root: tr.root, n: r, r: tr.read, rank: 2 }); } });
    return out.sort(function (a, b) { return b.rank - a.rank || (a.s < b.s ? -1 : 1); }).slice(0, 3);
  };
  /* ideas that are strong now, for the same report: help is easier to hear beside what is going well */
  Tutor.strong = function (pid, n) {
    var idx = Tutor.index(pid), since = now() - 30 * DAY;
    return Object.keys(idx).filter(function (s) { return C.skill(s) && idx[s].last >= since; }).map(function (s) { return Tutor.read(s, pid); }).filter(function (r) { return (r.tier === 'shown' || r.tier === 'kept') && r.light > .5; }).sort(function (a, b) { return b.ok - a.ok || (a.id < b.id ? -1 : 1); }).slice(0, n || 3);
  };
})();
