/* Every picture of progress in the app is drawn here, from the learner's own record. Loaded before the pages that use it.
   One mark runs through all of it: a small doorway that fills with lamplight from below.
     gold, plain      learned, and still remembered
     gold, hatched    learned, and due for another look
     grey, plain      known before, or done together: taken as known, never measured
     empty            not yet
     teal edge        where the learner is now
   Height carries the amount and hatching the fading, so colour is never the only sign. Nothing is compared with another child. */
(function () {
  'use strict';
  var A = window.A, C = window.C, M = window.M, L = A.L, esc = A.esc, DAY = 864e5, WEEK = 7 * DAY;
  var N = function (n) { return A.num(n); };
  var Chart = window.Chart = {};
  function flow() { return window.Flow; }
  function pct(n, of) { n = +n || 0; of = +of || 0; return of > 0 ? Math.max(0, Math.min(100, Math.round(n / of * 100))) : 0; }
  function loc() { return A.ar() ? 'ar-u-nu-arab' : 'en-GB'; }
  function date(t, o) { return new Date(t).toLocaleDateString(loc(), o || { day: 'numeric', month: 'short' }); }
  function of(n, all) { return L([N(n) + ' of ' + N(all), N(n) + ' من ' + N(all)]); }
  function lessons(n) { n = Math.max(0, Math.floor(+n || 0)); return L([n === 1 ? '1 lesson' : N(n) + ' lessons', n === 0 ? N(0) + ' من الدروس' : A.arCount(n, ['درس واحد', 'درسان', 'دروس', 'درسًا'])]); }
  Chart.of = of; Chart.pct = pct;
  /* a chart moves in the first time it is seen in a sitting, then stays still */
  var seen = {};
  function fresh(id) { if (seen[id] || A.reduced()) return ''; seen[id] = 1; return ' ch-in'; }

  /* what a grown-up last chose to look at, kept on this device, for each child */
  var KEEP = 'miftah.chart', kept = null;
  function choice(pid) { if (!kept) { try { kept = JSON.parse(localStorage.getItem(KEEP)) || {}; } catch (e) { kept = {}; } } return kept[pid] && typeof kept[pid] === 'object' ? kept[pid] : (kept[pid] = {}); }
  function choose(pid, k, v) { choice(pid)[k] = v; try { localStorage.setItem(KEEP, JSON.stringify(kept)); } catch (e) { } }

  /* ================= reading the record ================= */
  function context(pid) {
    var p = A.profile(pid), due = {}; M.due(pid).forEach(function (x) { due[x.s] = 1; });
    return { pid: pid, p: p, st: A.stage(p), d: A.D(pid), due: due, now: A.now().getTime() };
  }
  /* one lesson: hold, fade, known, begun or none, with how well it is remembered and when it was learned */
  function lesson(id, c) {
    var keys = c.d.keys || {}, placed = c.d.placed || {}, k = keys[id];
    if (k && k.forged) { var l = +M.light(id, c.pid); return { k: c.due[id] ? 'fade' : 'hold', l: isFinite(l) ? Math.max(0, Math.min(1, l)) : 0, t: k.forged }; }
    if (placed[id] || (k && k.guided)) return { k: 'known', l: 1, t: (k && k.guided) || 0 };
    return { k: k && k.first ? 'begun' : 'none', l: 0, t: 0 };
  }
  function blank() { return { all: 0, met: 0, hold: 0, fade: 0, known: 0, begun: 0, times: [] }; }
  function put(o, x) { o.all++; if (x.k === 'hold' || x.k === 'fade' || x.k === 'known') { o.met++; o[x.k]++; if (x.t) o.times.push(x.t); } else if (x.k === 'begun') o.begun++; return o; }
  function add(o, b) { ['all', 'met', 'hold', 'fade', 'known', 'begun'].forEach(function (k) { o[k] += b[k]; }); o.times = o.times.concat(b.times); return o; }
  function tally(skills, c) { var o = blank(); skills.forEach(function (s) { put(o, lesson(s.id, c)); }); return o; }
  function mine(u, c) { return u.skills.filter(function (s) { return s.band <= c.st; }); }
  function since(o, from, to) { return o.times.filter(function (t) { return t > from && t <= to; }).length; }
  /* a subject, unit by unit and year by year, as far as this stage goes */
  function subject(rid, c) {
    var rm = C.rooms[rid], fl = flow();
    if (!rm) return Object.assign(blank(), { id: rid, next: null, units: [], years: [], floor: 0, by: {}, y: null });
    var nx = C.next(rid, c.pid), o = Object.assign(blank(), { id: rid, next: nx, units: [], years: [], floor: (fl && fl.floorOf ? fl.floorOf(c.p, rid) : 0) || 0 }), by = {};
    rm.units.forEach(function (u) {
      if (u.band > c.st) return; var list = mine(u, c); if (!list.length) return;
      var t = tally(list, c), y = u.y || 1; t.u = u; t.y = y; t.skills = list; t.now = !!nx && nx.unit === u.id;
      o.units.push(t); add(o, t);
      if (!by[y]) { by[y] = Object.assign(blank(), { y: y, units: [] }); o.years.push(by[y]); }
      add(by[y], t); by[y].units.push(t); if (t.now) by[y].now = true;
    });
    o.years.sort(function (a, b) { return a.y - b.y; }); o.by = by;
    o.y = nx && C.units[nx.unit] ? C.units[nx.unit].y || 1 : null;
    return o;
  }
  function roomsOf(c) { return C.order.filter(function (r) { return r !== 'quran' && !(c.p.off || {})[r] && C.rooms[r].units.some(function (u) { return u.band <= c.st && u.skills.length; }); }); }
  Chart.read = function (pid, rid) { return subject(rid, context(pid)); };

  /* ---------- how long, said the way a person would say it ---------- */
  var SPANS = [[1.5, ['about a week', 'نحو أسبوع'], ['a week', 'أسبوع']], [3.5, ['two or three weeks', 'أسبوعان أو ثلاثة'], ['three weeks', 'ثلاثة أسابيع']], [6, ['about a month', 'نحو شهر'], ['a month', 'شهر']], [10, ['about two months', 'نحو شهرين'], ['two months', 'شهرين']],
    [15, ['about three months', 'نحو ثلاثة أشهر'], ['three months', 'ثلاثة أشهر']], [22, ['four or five months', 'أربعة أشهر أو خمسة'], ['five months', 'خمسة أشهر']], [32, ['about half a year', 'نحو نصف سنة'], ['half a year', 'نصف سنة']], [44, ['about nine months', 'نحو تسعة أشهر'], ['nine months', 'تسعة أشهر']],
    [64, ['about a year', 'نحو سنة'], ['a year', 'سنة']], [92, ['about a year and a half', 'نحو سنة ونصف'], ['a year and a half', 'سنة ونصف']], [125, ['about two years', 'نحو سنتين'], ['two years', 'سنتين']], [1e9, ['more than two years', 'أكثر من سنتين'], ['two years', 'سنتين']]];
  function bucket(w) { for (var i = 0; i < SPANS.length; i++) if (w <= SPANS[i][0]) return i; return SPANS.length - 1; }
  Chart.span = function (lo, hi) {
    lo = isFinite(+lo) && +lo > 0 ? +lo : 0; hi = isFinite(+hi) && +hi > 0 ? +hi : lo;
    var a = bucket(Math.min(lo, hi)), b = bucket(Math.max(lo, hi)), last = SPANS.length - 1;
    if (a === b) return L(SPANS[a][1]);
    if (b === last) return a >= last - 1 ? L(SPANS[last][1]) : L([SPANS[a][2][0] + ' or more', SPANS[a][2][1] + ' أو أكثر']);
    /* the plan and the last weeks roughly agree: one figure is fair. If not, both ends are said. */
    if (Math.max(lo, hi) / Math.max(.1, Math.min(lo, hi)) <= 1.8) return L(SPANS[bucket((lo + hi) / 2)][1]);
    return L(['between ' + SPANS[a][2][0] + ' and ' + SPANS[b][2][0], 'بين ' + SPANS[a][2][1] + ' و' + SPANS[b][2][1]]);
  };
  /* Two honest sources: what was really learned in the last eight weeks, and the plan's own forecast. Too little of the first, and nothing is claimed. */
  Chart.outlook = function (pid, rid, s0, c0) {
    var c = c0 || context(pid), s = s0 || subject(rid, c), fl = flow(), f = fl && fl.forecast ? fl.forecast(rid, pid) : { total: s.all, left: s.all - s.met, weeks: 0 }, first = c.now, keys = c.d.keys || {}, k;
    for (k in keys) if (keys[k] && keys[k].first && keys[k].first < first) first = keys[k].first;
    var weeks = Math.min(8, Math.max(0, (c.now - first) / WEEK)), n8 = since(s, c.now - 8 * WEEK, c.now), n4 = since(s, c.now - 4 * WEEK, c.now), left = 0, leftY = 0, top = 0;
    s.years.forEach(function (y) { if (y.y < s.floor) return; left += y.all - y.met; if (y.y === s.y) leftY = y.all - y.met; if (y.all > y.met) top = y.y; });
    var o = { all: f.total, met: f.total - f.left, left: left, leftY: leftY, y: s.y, top: top, n8: n8, n4: n4, weeks: weeks, state: (s.all > 0 && s.met >= s.all) ? 'done' : !s.met && !s.begun ? 'new' : !f.left || !left ? 'done' : weeks < 3 || n8 < 4 ? 'early' : !n4 ? 'still' : 'ok' };
    if (o.state === 'ok') {
      var real = n8 / weeks, plan = (f.weeks > 0 && f.left > 0) ? f.left / f.weeks : real;
      o.year = leftY ? [leftY / real, leftY / plan] : null; o.whole = [left / real, left / plan];
    }
    return o;
  };

  /* ================= the marks ================= */
  /* what a doorway shows: cumulative heights for remembered, fading and simply known */
  function fill(o, lens, now) {
    if (!o.all) return [0, 0, 0];
    var a = o.hold, b = o.fade, k = o.known;
    if (lens === 'w' || lens === 'm') { a = since(o, now - (lens === 'w' ? WEEK : 4 * WEEK), now); b = 0; k = o.met - a; }
    else if (lens === 'fade') { a = 0; k = o.met - b; }
    var top = o.met / o.all, h = top >= 1 ? 100 : top > 0 ? Math.max(14, Math.min(90, top * 100)) : 0, m = Math.max(1, a + b + k);
    return [Math.round(h * a / m), Math.round(h * (a + b) / m), Math.round(h)];
  }
  function door(v, cls, tag) { return '<i class="ch-d' + (cls ? ' ' + cls : '') + '" style="--a:' + v[0] + '%;--b:' + v[1] + '%;--c:' + v[2] + '%"' + (tag || '') + '></i>'; }
  function row(html, n, cls, label) { return '<span class="ch-ds' + (cls ? ' ' + cls : '') + '" style="--n:' + Math.max(1, n) + '"' + (label ? ' role="img" aria-label="' + esc(label) + '"' : ' aria-hidden="true"') + '>' + html + '</span>'; }

  /* so many out of so many, when that is all there is to say. The number is always written beside it. */
  Chart.steps = function (n, all, o) {
    o = o || {}; n = Math.max(0, Math.min(+n || 0, +all || 0)); all = Math.max(0, +all || 0); if (!all) return '';
    var h = '', c = all <= 12 ? all : 10, i, v;
    for (i = 0; i < c; i++) { v = all <= 12 ? (i < n ? 100 : 0) : Math.round(Math.max(0, Math.min(1, n / all * 10 - i)) * 100); if (n < all && i === c - 1 && all > 12) v = Math.min(v, 90); h += door([v, v, v], o.now === i ? 'now' : ''); }
    return row(h, c, 'ch-steps ' + (o.cls || ''), o.label);
  };
  /* a day: one doorway for each stop on the path */
  Chart.path = function (stops, now, o) {
    o = o || {}; if (!stops || !stops.length) return '';
    var many = stops.length > 24, done = stops.filter(Boolean).length; if (many) return Chart.steps(done, stops.length, o);
    return row(stops.map(function (d, i) { return door(d ? [100, 100, 100] : [0, 0, 0], !d && i === now ? 'now' : ''); }).join(''), stops.length, 'ch-path ' + (o.cls || ''), o.label);
  };
  Chart.segs = function (done, total, o) { total = Math.max(0, Math.floor(+total || 0)); done = Math.max(0, Math.min(total, Math.floor(+done || 0))); var a = []; for (var i = 0; i < total; i++) a.push(i < done); return Chart.path(a, done, o); };
  /* one year of a subject: a doorway for each unit. Without a year, the year the learner is in. */
  Chart.year = function (rid, pid, y, o) {
    o = o || {}; var c = o.c || context(pid), s = subject(rid, c), yr = s.by[y] || s.by[s.y] || (o.whole ? null : s.years[s.years.length - 1]); if (!yr) return '';
    return row(yr.units.map(function (u) { return door(fill(u), u.now ? 'now' : ''); }).join(''), yr.units.length, 'ch-year ' + (o.cls || ''), o.label ? L(C.yearName(yr.y)) + ', ' + of(yr.met, yr.all) : '');
  };
  /* a whole subject: a doorway for each year */
  Chart.room = function (rid, pid, o) {
    o = o || {}; var c = context(pid), s = subject(rid, c); if (!s.years.length) return '';
    return row(s.years.map(function (y) { return door(fill(y), y.now ? 'now' : y.y < s.floor && !y.met ? 'early' : ''); }).join(''), s.years.length, 'ch-room ' + (o.cls || ''), o.label ? s.years.map(function (y) { return L(C.yearName(y.y)) + ' ' + of(y.met, y.all); }).join(L(['; ', '؛ '])) : '');
  };
  /* many units at once, lit when every lesson in them is learned */
  Chart.lamps = function (list) {
    if (!list || !list.length) return '';
    return row(list.map(function (x) { var u = x.unit && C.units[x.unit], v = x.lit ? 100 : u && u.skills.length ? Math.min(80, pct(u.skills.filter(function (s) { return M.met(s.id, x.pid); }).length, u.skills.length)) : 0; return door(x.lit ? [100, 100, 100] : [0, 0, v]); }).join(''), list.length, 'ch-lamps');
  };
  function wordOf(x) {
    var p = N(Math.round(x.l * 100)) + L(['%', '٪']);
    return x.k === 'hold' ? L(['remembered, ' + p, 'محفوظ، ' + p]) : x.k === 'fade' ? L(['due for review, ' + p, 'حان وقت مراجعته، ' + p]) : x.k === 'known' ? L(['already known or done together', 'معروف من قبل أو أُنجز معًا']) : x.k === 'begun' ? L(['started', 'بدأه']) : L(['not started yet', 'لم يبدأ بعد']);
  }
  /* each lesson is a door that can be touched. act: what a touch opens */
  Chart.lessons = function (pid, skills, o) {
    o = o || {}; if (!skills || !skills.length) return '';
    var c = o.c || context(pid), act = o.act || 'sk-sheet';
    return '<div class="ch-ls">' + skills.map(function (s) {
      var x = lesson(s.id, c), h = Math.round(Math.max(x.k === 'fade' || x.k === 'hold' ? .2 : 0, x.l) * 100), now = o.next === s.id, t = L(s.title) + (A.ar() ? '، ' : ', ') + wordOf(x) + (now ? L([', up next', '، التالي']) : '');
      return '<button type="button" class="ch-l" data-a="' + act + '" data-p="' + esc(pid) + '" data-s="' + esc(s.id) + '" data-id="' + esc(s.id) + '" aria-label="' + esc(t) + '" title="' + esc(t) + '">' + door(x.k === 'hold' ? [h, h, h] : x.k === 'fade' ? [0, h, h] : x.k === 'known' ? [0, 0, 100] : [0, 0, 0], (now ? 'now' : '') + (x.k === 'begun' ? ' begun' : '')) + '</button>';
    }).join('') + '</div>';
  };
  Chart.key = function (o) {
    var it = [[[80, 80, 80], ['Still fresh', 'محفوظ جيدًا']], [[0, 80, 80], ['Due for review', 'حان وقت مراجعته']], [[0, 0, 80], ['Already known', 'معروف من قبل']], [[0, 0, 0], ['Not started', 'لم يبدأ بعد']]];
    if (o && o.lens && o.lens !== 'all') it = o.lens === 'fade' ? [it[1], [[0, 0, 80], ['Other finished lessons', 'بقية الدروس المكتملة']], it[3]] : [[[80, 80, 80], ['Finished in this period', 'أُنجز في هذه المدة']], [[0, 0, 80], ['Finished earlier', 'أُنجز من قبل']], it[3]];
    if (!o || o.now !== false) it.push([[0, 0, 0], ['Current', 'الحالي'], 'now']);
    return '<p class="ch-key">' + it.map(function (x) { return '<span>' + door(x[0], x[2]) + esc(L(x[1])) + '</span>'; }).join('') + '</p>';
  };

  /* columns through time. Every column carries its own words; one that can be touched is a button. */
  function columns(list, o) {
    o = o || {}; if (!list || !list.length) return '';
    var vals = list.map(function (x) { return isFinite(+x.v) && +x.v > 0 ? +x.v : 0; });
    var top = Math.max(o.top || 1, Math.max.apply(null, vals));
    return '<div class="' + (o.cls || 'ch-cs') + '" style="--n:' + list.length + '"' + (o.label ? ' role="' + (o.a ? 'group' : 'img') + '" aria-label="' + esc(o.label) + '"' : '') + '>' + list.map(function (x, i) {
      var v = vals[i], h = v > 0 ? Math.max(9, Math.min(100, Math.round(100 * v / top))) : 0, tag = o.a ? 'button' : 'span', on = o.on === i;
      return '<' + tag + ' class="ch-c' + (x.now ? ' is-now' : '') + (v ? '' : ' is-0') + '"' + (o.a ? ' type="button" data-a="' + o.a + '" data-i="' + i + '" aria-pressed="' + on + '" aria-label="' + esc(x.desc) + '"' : '') + '>' +
        (o.values === false ? '' : '<b>' + (v ? esc(x.val || N(v)) : '·') + '</b>') + '<i class="ch-ct"><span class="ch-cf" style="height:' + h + '%;--k:' + i + '">' + (x.parts && v ? x.parts.map(function (q) { return q[0] ? '<u class="' + q[1] + '" style="flex:' + q[0] + '"></u>' : ''; }).join('') : '') + '</span></i><small>' + esc(x.lab) + '</small></' + tag + '>';
    }).join('') + '</div>';
  }
  Chart.columns = columns;
  /* seven days of minutes: [{date, ms, today}]. A shared top lets a family page use one scale for everyone's bars. */
  Chart.minutes = function (days, top) {
    if (!days || !days.length) return '';
    var mins = function (ms) { var m = Math.round((+ms || 0) / 60000); return L([N(m) + ' min', N(m) + ' د']); };
    return columns(days.map(function (x) { return { v: +x.ms || 0, now: x.today, lab: x.date.toLocaleDateString(loc(), { weekday: A.ar() ? 'short' : 'narrow' }).replace(/^ال/, '') }; }), { cls: 'ch-cs ch-min', values: false, top: top || 600000,
      label: days.map(function (x) { return x.date.toLocaleDateString(loc(), { weekday: 'long' }) + ' ' + mins(x.ms); }).join(L(['; ', '؛ '])) });
  };

  /* ================= how far along: every subject on one line of years ================= */
  var LENS = [['all', ['Overall', 'حتى الآن']], ['m', ['Last 4 weeks', 'آخر ٤ أسابيع']], ['w', ['Last 7 days', 'آخر ٧ أيام']], ['fade', ['Due for review', 'للمراجعة']]];
  function lensOf(pid) { var v = choice(pid).lens; return LENS.some(function (x) { return x[0] === v; }) ? v : 'all'; }
  function learned(s, lens, c) { var w = lens === 'w' ? WEEK : 4 * WEEK; return [since(s, c.now - w, c.now), since(s, c.now - 2 * w, c.now - w)]; }
  function rowText(s, lens, c, o) {
    if (lens === 'fade') return !(s.hold + s.fade) ? L(['No lessons finished here yet', 'لم تُنجز دروس هنا بعد']) : s.fade ? L([lessons(s.fade) + ' due for review', A.arCount(s.fade, ['درس واحد حان وقت مراجعته', 'درسان حان وقت مراجعتهما', 'دروس حان وقت مراجعتها', 'درسًا حان وقت مراجعتها'])]) : L(['Everything learned is still fresh', 'كل ما تعلّمه ما زال ثابتًا']);
    if (lens !== 'all') { var q = learned(s, lens, c), was = q[1] ? L([', vs ' + N(q[1]) + (lens === 'w' ? ' the week before' : ' the 4 weeks before'), '، مقارنة بـ ' + N(q[1]) + (lens === 'w' ? ' في الأسبوع السابق' : ' في الأسابيع الأربعة السابقة')]) : ''; return q[0] ? L([lessons(q[0]) + ' finished', 'أُنجز ' + lessons(q[0])]) + was : L(['No new lessons', 'لا دروس جديدة']) + was; }
    if (o.state === 'done') return L(['All lessons finished for this stage', 'اكتملت دروس هذه المرحلة']);
    var y = o.y ? L(C.yearName(o.y)) : '';
    if (o.state === 'new') return L(['Not started yet', 'لم يبدأ بعد']);
    if (o.state === 'early') return (y ? y + ' · ' : '') + L(['Too early to tell', 'من المبكر تقدير المدة بعد']);
    if (o.state === 'still') return (y ? y + ' · ' : '') + L(['No new lessons in the last four weeks', 'لا دروس جديدة في آخر أربعة أسابيع']);
    return o.year ? L([y + ': ' + Chart.span(o.year[0], o.year[1]) + ' left', y + ': بقي ' + Chart.span(o.year[0], o.year[1])]) : L(['Whole stage: ' + Chart.span(o.whole[0], o.whole[1]) + ' left', 'المرحلة كاملة: بقي ' + Chart.span(o.whole[0], o.whole[1])]);
  }
  function sayAll(list, lens, c) {
    var t = blank(); list.forEach(function (s) { add(t, s); });
    if (!t.met) return L(['No lessons finished yet. Each doorway is one unit. It fills with light as lessons are finished.', 'لم تُنجز دروس بعد. كل باب يمثّل وحدة ويمتلئ بالضوء كلما اكتملت دروسها.']);
    if (lens === 'fade') return t.fade ? L([(t.fade === 1 ? '1 lesson is' : N(t.fade) + ' lessons are') + ' due for review. The daily plan will bring them back.', A.arCount(t.fade, ['درس واحد حان وقت مراجعته', 'درسان حان وقت مراجعتهما', 'دروس حان وقت مراجعتها', 'درسًا حان وقت مراجعتها']) + '. وستعيدها الخطة اليومية تلقائيًا.']) : L(['Everything learned is still fresh today.', 'كل ما تعلّمه ما زال ثابتًا اليوم.']);
    if (lens === 'all') { var k = t.hold + t.fade; return k ? L([lessons(k) + ' finished so far: ' + N(t.hold) + ' still fresh and ' + N(t.fade) + ' due for review.', 'أُنجز حتى الآن ' + lessons(k) + ': ' + N(t.hold) + ' ما زالت ثابتة، و' + N(t.fade) + ' حان وقت مراجعتها.']) : L([lessons(t.known) + ' marked as already known.', lessons(t.known) + ' مسجّلة كمعروفة من قبل.']); }
    var q = learned(t, lens, c), w = lens === 'w';
    return L([lessons(q[0]) + ' finished in the last ' + (w ? 'seven days' : 'four weeks') + ', compared with ' + N(q[1]) + ' in the ' + (w ? 'week' : 'four weeks') + ' before.', 'أُنجز ' + (q[0] ? lessons(q[0]) : N(0) + ' من الدروس') + ' في آخر ' + (w ? 'سبعة أيام' : 'أربعة أسابيع') + '، مقارنة بـ ' + N(q[1]) + ' في ' + (w ? 'الأسبوع السابق' : 'الأسابيع الأربعة السابقة') + '.']);
  }
  function journeyBody(pid) {
    var c = context(pid), lens = lensOf(pid), ch = choice(pid), list = roomsOf(c).map(function (r) { return subject(r, c); }).filter(function (s) { return s.all; });
    if (!list.length) return '<p class="ch-say">' + esc(L(['No subjects are turned on yet.', 'لا توجد مواد مفعّلة بعد.'])) + '</p>';
    var years = []; list.forEach(function (s) { s.years.forEach(function (y) { if (years.indexOf(y.y) < 0) years.push(y.y); }); }); years.sort(function (a, b) { return a - b; });
    var coarse = years.length > 8, here = flow().yearOf(c.p);
    return '<div class="ch-lens" role="group" aria-label="' + esc(L(['View filter', 'ما الذي يُعرض'])) + '">' + LENS.map(function (x) { return '<button type="button" data-a="ch-lens" data-v="' + x[0] + '" aria-pressed="' + (x[0] === lens) + '">' + esc(L(x[1])) + '</button>'; }).join('') + '</div>' +
      '<p class="ch-say" role="status">' + esc(sayAll(list, lens, c)) + '</p>' +
      '<div class="ch-grid" style="--y:' + years.length + '"><div class="ch-axis" aria-hidden="true"><span class="ch-axis-l">' + esc(L(['Year', 'السنة'])) + '</span><span class="ch-ys">' + years.map(function (y) { return '<small' + (y === here ? ' class="here"' : '') + '>' + N(y) + '</small>'; }).join('') + '</span></div>' +
      list.map(function (s) {
        var R = C.rooms[s.id], o = Chart.outlook(pid, s.id, s, c), open = ch.room === s.id, q = lens === 'w' || lens === 'm' ? learned(s, lens, c)[0] : 0;
        var val = lens === 'all' ? of(o.met, o.all) : lens === 'fade' ? of(s.fade, s.hold + s.fade) : N(q);
        return '<div class="ch-r h-' + R.hue + (open ? ' open' : '') + '" data-r="' + s.id + '"><button type="button" class="ch-rb" data-a="ch-room" data-r="' + s.id + '" aria-expanded="' + open + '"><span class="ch-rn"><i></i><b>' + esc(L(R.name)) + '</b></span><span class="ch-rv">' + esc(val) + '</span><span class="ch-ys" aria-hidden="true">' + years.map(function (n) {
          var y = s.by[n]; if (!y) return '<span class="ch-yc none"></span>';
          var early = n < s.floor;
          return '<span class="ch-yc">' + (coarse ? door(fill(y, lens, c.now), (y.now ? 'now' : '') + (early && !y.met ? ' early' : '')) : y.units.map(function (u) { return door(fill(u, lens, c.now), (u.now ? 'now' : '') + (early && !u.met ? ' early' : '')); }).join('')) + '</span>';
        }).join('') + '</span><span class="ch-rs">' + esc(rowText(s, lens, c, o)) + '</span>' + A.icon('next', 16) + '</button><div class="ch-panel"' + (open ? '' : ' hidden') + '>' + (open ? panel(s, c, o, ch) : '') + '</div></div>';
      }).join('') + '</div>' + Chart.key({ lens: lens });
  }
  /* one subject opened: where they are, how long, the last weeks, then every lesson */
  function panel(s, c, o, ch) {
    var pid = c.pid, h = '', y = s.by[ch.year] ? ch.year : s.y && s.by[s.y] ? s.y : (s.years.filter(function (x) { return x.met < x.all; })[0] || s.years[s.years.length - 1]).y, yr = s.by[y];
    if (s.next) h += '<p class="ch-now"><span>' + esc(L(['Up next', 'التالي'])) + '</span><button type="button" class="ch-go" data-a="sk-sheet" data-p="' + esc(pid) + '" data-s="' + esc(s.next.id) + '"><bdi>' + esc(L(s.next.title)) + '</bdi>' + A.icon('next', 16) + '</button></p>';
    var say = [];
    if (o.state === 'early') say.push(L(['It is too early to guess a finish date. A few more weeks of lessons will make it clear.', 'من المبكر تقدير موعد الانتهاء بعد. بضعة أسابيع أخرى من الدروس ستوضح الوتيرة.']));
    else if (o.state === 'still') say.push(L(['There were no new lessons in the last four weeks, so we cannot work out a finish date yet.', 'لم تُنجز دروس جديدة في آخر أربعة أسابيع، لذا لا توجد وتيرة حديثة للتقدير.']));
    else if (o.state === 'ok') {
      if (o.year) say.push(L([L(C.yearName(o.y)) + ' has ' + lessons(o.leftY) + ' remaining: ' + Chart.span(o.year[0], o.year[1]) + ' at this pace.', 'بقي في ' + L(C.yearName(o.y)) + ' ' + lessons(o.leftY) + ': ' + Chart.span(o.year[0], o.year[1]) + ' بهذه الوتيرة.']));
      if (o.top > o.y) say.push(L(['Through ' + L(C.yearName(o.top)) + ': ' + Chart.span(o.whole[0], o.whole[1]) + '.', 'وحتى ' + L(C.yearName(o.top)) + ': ' + Chart.span(o.whole[0], o.whole[1]) + '.']));
    }
    if (s.years[0].y < s.floor && s.years.some(function (x) { return x.y < s.floor && x.met < x.all; })) say.push(L(['Years before Year ' + N(s.floor) + ' are not counted here, but they are still open.', 'لا تُحسب السنوات قبل السنة ' + N(s.floor) + ' في هذا التقدير، لكنها تبقى مفتوحة للمراجعة.']));
    if (say.length) h += '<p class="ch-fc">' + esc(say.join(' ')) + '</p>';
    if (s.times.length) {
      var wk = weeksOf(s, c, 6), a = since(s, c.now - 4 * WEEK, c.now), b = since(s, c.now - 8 * WEEK, c.now - 4 * WEEK);
      h += '<div class="ch-pace"><h4>' + esc(L(['Lessons finished each week', 'الدروس المنجزة كل أسبوع'])) + '</h4>' + columns(wk, { a: 'ch-week', label: L(['Lessons finished in each of the last six weeks', 'الدروس المنجزة في كل أسبوع من آخر ستة أسابيع']), top: 3 }) +
        '<p class="ch-det" role="status">' + esc(o.weeks >= 7.5 ? L([lessons(a) + ' in the last four weeks, compared with ' + N(b) + ' in the four before. Select a week to see its lessons.', lessons(a) + ' في آخر أربعة أسابيع، مقارنة بـ ' + N(b) + ' في الأربعة قبلها. اختر أسبوعًا لرؤية دروسه.']) : L([lessons(a) + ' in the last four weeks. Select a week to see its lessons.', lessons(a) + ' في آخر أربعة أسابيع. اختر أسبوعًا لرؤية دروسه.'])) + '</p></div>';
    }
    h += (s.years.length > 1 ? '<div class="ch-yt" role="group" aria-label="' + esc(L(['Year', 'السنة'])) + '">' + s.years.map(function (x) { return '<button type="button" data-a="ch-year" data-y="' + x.y + '" aria-pressed="' + (x.y === y) + '" aria-label="' + esc(L(C.yearName(x.y)) + ', ' + of(x.met, x.all)) + '">' + door(fill(x), x.now ? 'now' : '') + '<span>' + N(x.y) + '</span></button>'; }).join('') + '</div>' : '') +
      '<h4 class="ch-yh">' + esc(L(C.yearName(y))) + '<small>' + esc(of(yr.met, yr.all)) + '</small></h4>' +
      yr.units.map(function (u) { return '<div class="ch-u"><h5><span>' + esc(L(u.u.title)) + '</span><small>' + esc(of(u.met, u.all)) + '</small></h5>' + Chart.lessons(pid, u.skills, { c: c, next: s.next && s.next.id }) + '</div>'; }).join('') +
      '<a class="ch-all" href="#/parent/' + esc(pid) + '/log">' + esc(L(['See every lesson', 'عرض سجل الدروس كاملًا'])) + A.icon('next', 16) + '</a>';
    return h;
  }
  function weeksOf(s, c, n) {
    var out = []; for (var i = n - 1; i >= 0; i--) { var to = c.now - i * WEEK, from = to - WEEK, v = since(s, from, to); out.push({ v: v, now: !i, from: from, to: to, lab: i ? date(to, { day: 'numeric', month: 'numeric' }) : L(['Now', 'الآن']), desc: L(['Week ending ', 'الأسبوع المنتهي في ']) + date(to) + (A.ar() ? '، ' : ', ') + (v ? lessons(v) : L(['no new lessons', 'لا دروس جديدة'])) }); }
    return out;
  }
  Chart.journey = function (p) { return '<div class="ch ch-j' + fresh('j' + p.id) + '" data-p="' + esc(p.id) + '">' + journeyBody(p.id) + '</div>'; };
  /* only the chart is drawn again, and the finger or the keyboard stays where it was */
  function redraw(t, sel) { var host = t.closest('.ch-j'); if (!host) return; host.classList.remove('ch-in'); host.innerHTML = journeyBody(host.dataset.p); var b = host.querySelector(sel); if (b) b.focus({ preventScroll: true }); }
  function mayRead(t) { var h = t.closest('[data-p]'), pid = h && h.dataset.p; return A.profile(pid) && (pid === A.S.cur || A.grownOpen()) ? pid : null; }
  A.acts['ch-lens'] = function (t) { var pid = mayRead(t); if (!pid) return; choose(pid, 'lens', t.dataset.v); redraw(t, '[data-a="ch-lens"][data-v="' + t.dataset.v + '"]'); };
  A.acts['ch-room'] = function (t) { var pid = mayRead(t); if (!pid) return; var r = t.dataset.r, on = choice(pid).room === r; choice(pid).year = null; choose(pid, 'room', on ? null : r); redraw(t, '[data-a="ch-room"][data-r="' + r + '"]'); };
  A.acts['ch-year'] = function (t) { var pid = mayRead(t); if (!pid) return; choose(pid, 'year', +t.dataset.y); redraw(t, '[data-a="ch-year"][data-y="' + t.dataset.y + '"]'); };
  /* a week touched: exactly which lessons are behind it, each one a way in */
  A.acts['ch-week'] = function (t) {
    var pid = mayRead(t), box = t.closest('.ch-pace'), rw = t.closest('.ch-r'); if (!pid || !box || !rw) return;
    var c = context(pid), s = subject(rw.dataset.r, c), w = weeksOf(s, c, 6)[+t.dataset.i], ids = []; if (!w) return;
    s.units.forEach(function (u) { u.skills.forEach(function (k) { var x = lesson(k.id, c); if (x.t > w.from && x.t <= w.to) ids.push(k); }); });
    A.$$('.ch-c', box).forEach(function (b) { b.setAttribute('aria-pressed', String(b === t)); });
    A.$('.ch-det', box).innerHTML = '<b>' + esc(w.desc) + '</b>' + ids.map(function (k) { return '<button type="button" class="ch-go" data-a="sk-sheet" data-p="' + esc(pid) + '" data-s="' + esc(k.id) + '"><bdi>' + esc(L(k.title)) + '</bdi>' + A.icon('next', 16) + '</button>'; }).join('');
  };

  /* ================= attendance: the days, and the months behind them ================= */
  function minutesText(ms) { var m = Math.round(ms / 60000), h = Math.floor(m / 60), r = m % 60; return h ? (r ? L([h + ' h ' + r + ' min', N(h) + ' س ' + N(r) + ' د']) : L([h + ' h', N(h) + ' س'])) : L([m + ' min', N(m) + ' د']); }
  function dayWords(pid, key) {
    var ms = A.dayMs(pid, key), when = date(key + 'T12:00:00', { weekday: 'long', day: 'numeric', month: 'long' }), n = 0, won = [];
    A.D(pid).led.forEach(function (e) { if (A.day(new Date(e.t)) !== key || !C.skill(e.s)) return; if (e.k === 'forge') won.push(e.s); else if (e.by !== 'system' && e.k !== 'exposure') n++; });
    return { t: when + (A.ar() ? '، ' : ', ') + (ms ? minutesText(ms) : L(['no time recorded', 'لا وقت مسجّل'])) + (n ? (A.ar() ? '، ' : ', ') + L([n === 1 ? '1 answer' : n + ' answers', A.arCount(n, ['إجابة واحدة', 'إجابتان', 'إجابات', 'إجابة'])]) : ''), won: won };
  }
  function months(pid) {
    var d = A.D(pid), by = {}, days = {}, now = A.now(), out = [];
    Object.keys(Object.assign({}, d.time, d.screen || {})).forEach(function (k) { var ms = A.dayMs(pid, k), m = k.slice(0, 7); if (ms > 0) { by[m] = (by[m] || 0) + ms; days[m] = (days[m] || 0) + 1; } });
    var keys = Object.keys(by).sort(), first = keys[0], n = 0;
    for (var i = 11; i >= 0; i--) { var x = new Date(now.getFullYear(), now.getMonth() - i, 1), k = A.day(x).slice(0, 7); if ((first && k >= first) || i < 3) { n = by[k] || 0; out.push({ v: n, val: N(Math.round(n / 36e5 * 10) / 10), now: !i, lab: x.toLocaleDateString(loc(), { month: 'short' }), desc: x.toLocaleDateString(loc(), { month: 'long', year: 'numeric' }) + (A.ar() ? '، ' : ', ') + (n ? minutesText(n) + (A.ar() ? '، ' : ', ') + L([days[k] === 1 ? '1 day' : days[k] + ' days', A.arCount(days[k], ['يوم واحد', 'يومان', 'أيام', 'يومًا'])]) : L(['no time recorded', 'لا وقت مسجّل'])) }); } }
    return out;
  }
  function daysBody(pid) {
    var span = choice(pid).days === 'y' ? 'y' : 'm', now = A.now(), h = '<div class="ch-lens two" role="group" aria-label="' + esc(L(['Time range', 'المدة'])) + '">' + [['m', ['Last 6 weeks', 'آخر ٦ أسابيع']], ['y', ['By month', 'حسب الشهر']]].map(function (x) { return '<button type="button" data-a="ch-days" data-v="' + x[0] + '" aria-pressed="' + (x[0] === span) + '">' + esc(L(x[1])) + '</button>'; }).join('') + '</div>';
    if (span === 'y') { var ms = months(pid); return h + columns(ms, { a: 'ch-month', label: L(['Study hours each month', 'ساعات الدراسة في كل شهر']), cls: 'ch-cs ch-months' + (ms.length > 7 ? ' many' : ''), top: 36e5 }) + '<p class="ch-det" role="status">' + esc(L(['Study hours each month. Choose a month to see its hours and days.', 'ساعات الدراسة حسب الشهر. اختر شهرًا لرؤية مجموع ساعاته وأيامه النشطة.'])) + '</p>'; }
    var start = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 35 - now.getDay()), cells = '', head = '';
    for (var i = 0; i < 42; i++) {
      var x = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i), k = A.day(x), t = A.dayMs(pid, k), fut = x > now, m = t / 60000, lv = m > 12 ? 3 : m > 4 ? 2 : t > 0 ? 1 : 0;
      if (i < 7) head += '<small>' + esc(x.toLocaleDateString(loc(), { weekday: A.ar() ? 'short' : 'narrow' }).replace(/^ال/, '')) + '</small>';
      cells += fut ? '<span class="ch-day fut"></span>' : '<button type="button" class="ch-day l' + lv + (k === A.day() ? ' today' : '') + '" data-a="ch-day" data-k="' + k + '" aria-pressed="false" aria-label="' + esc(date(x, { weekday: 'long', day: 'numeric', month: 'long' }) + (A.ar() ? '، ' : ', ') + (t ? minutesText(t) : L(['no time recorded', 'لا وقت مسجّل']))) + '"><span>' + N(x.getDate()) + '</span></button>';
    }
    return h + '<div class="ch-cal"><div class="ch-cal-h" aria-hidden="true">' + head + '</div><div class="ch-cal-g">' + cells + '</div></div><p class="ch-det" role="status">' + esc(L([date(start) + ' to ' + date(now) + '. Fuller squares show longer study days. Select any day for details.', 'من ' + date(start) + ' إلى ' + date(now) + '. كلما امتلأ المربع كان يوم الدراسة أطول. اختر أي يوم لرؤية التفاصيل.'])) + '</p>';
  }
  Chart.days = function (pid) { return '<div class="ch ch-att' + fresh('d' + pid) + '" data-p="' + esc(pid) + '">' + daysBody(pid) + '</div>'; };
  A.acts['ch-days'] = function (t) { var pid = mayRead(t), h = t.closest('.ch-att'); if (!pid || !h) return; choose(pid, 'days', t.dataset.v); h.classList.remove('ch-in'); h.innerHTML = daysBody(pid); var b = A.$('[data-a="ch-days"][data-v="' + t.dataset.v + '"]', h); if (b) b.focus({ preventScroll: true }); };
  A.acts['ch-day'] = function (t) {
    var pid = mayRead(t), h = t.closest('.ch-att'); if (!pid || !h) return; var w = dayWords(pid, t.dataset.k), grown = A.grownOpen();
    A.$$('.ch-day[aria-pressed]', h).forEach(function (b) { b.setAttribute('aria-pressed', String(b === t)); });
    A.$('.ch-det', h).innerHTML = '<b>' + esc(w.t) + '</b>' + w.won.slice(0, 8).map(function (id) { return '<button type="button" class="ch-go" data-a="' + (grown ? 'sk-sheet' : 'room-open') + '" data-p="' + esc(pid) + '" data-s="' + esc(id) + '" data-id="' + esc(id) + '"><bdi>' + esc(L(C.skill(id).title)) + '</bdi>' + A.icon('next', 16) + '</button>'; }).join('');
  };
  A.acts['ch-month'] = function (t) { var pid = mayRead(t), h = t.closest('.ch-att'); if (!pid || !h) return; A.$$('.ch-c', h).forEach(function (b) { b.setAttribute('aria-pressed', String(b === t)); }); A.$('.ch-det', h).innerHTML = '<b>' + esc(t.getAttribute('aria-label')) + '</b>'; };

  /* ================= marks through time: [{t, p, name}], p out of a hundred ================= */
  Chart.trend = function (list) {
    if (!Array.isArray(list)) return '';
    list = list.filter(function (x) { return x && isFinite(x.p); }).slice(-10); if (list.length < 2) return '';
    var n = list.length, rtl = A.ar(), X = function (i) { var v = 100 * i / (n - 1); return rtl ? 100 - v : v; }, Y = function (p) { return 100 - Math.max(0, Math.min(100, p)); };
    var last = list[n - 1], first = list[0], P = function (v) { return N(Math.round(v)) + L(['%', '٪']); };
    var pts = list.map(function (x, i) { return X(i).toFixed(2) + ',' + Y(x.p).toFixed(2); }).join(' ');
    var area = pts + ' ' + X(n - 1).toFixed(2) + ',100 ' + X(0).toFixed(2) + ',100';
    return '<div class="ch ch-t" role="img" aria-label="' + esc(L(['Last ' + N(n) + ' results, oldest first: ', 'آخر ' + N(n) + ' نتائج من الأقدم: ']) + list.map(function (x) { return P(x.p); }).join(L([', ', '، ']))) + '"><div class="ch-tp"><span class="ch-tl" style="top:0"><span>' + P(100) + '</span></span><span class="ch-tl" style="top:50%"><span>' + P(50) + '</span></span><span class="ch-tl" style="top:100%"><span>' + P(0) + '</span></span><div class="ch-ta"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polygon class="ch-tf" points="' + area + '"/><polyline points="' + pts + '"/></svg>' +
      list.map(function (x, i) { var when = x.t ? date(x.t) : ''; return '<i class="' + (i === n - 1 ? 'last' : '') + '" style="left:' + X(i).toFixed(2) + '%;top:' + Y(x.p).toFixed(2) + '%" title="' + esc((x.name ? x.name + ' · ' : '') + (when ? when + ' · ' : '') + P(x.p)) + '"></i>'; }).join('') + '</div></div><div class="ch-tx"><small>' + esc(first.t ? date(first.t) : '') + '</small><small>' + esc(last.t ? date(last.t) : '') + '</small></div></div>';
  };

  /* ================= the Qurʾān: which āyāt are kept, said plainly. No score, no lamplight, nothing to win. ================= */
  Chart.ayat = function (sn, pid, o) {
    if (!window.QURAN || !window.QURAN.q || !window.QURAN.q[sn]) return '';
    var su = window.QURAN.q[sn], h = window.Hifz.state(pid), all = su.v.length; if (!all) return '';
    var per = all > 60 ? 10 : 1, marks = '', kept = 0, i, j, n, hd;
    for (i = 0; i < all; i += per) {
      n = 0; hd = 0; for (j = i; j < Math.min(all, i + per); j++) { var u = h.u && h.u[sn + ':' + su.v[j][0]]; if (u) { n++; if (u.heard) hd++; } }
      kept += n; var size = Math.min(per, all - i); marks += '<i class="' + (n === size ? 'kept' : n ? 'part' : '') + (hd && hd === size ? ' heard' : '') + '"></i>';
    }
    var cls = 'ch-ay' + (o && o.compact ? ' compact' : '') + (o && o.cls ? ' ' + o.cls : '');
    return '<span class="' + cls + '" role="img" aria-label="' + esc(L([N(kept) + ' of ' + N(all) + ' āyāt memorised', 'حُفظ ' + N(kept) + ' من ' + N(all) + ' آية'])) + '">' + marks + '</span>';
  };
  Chart.ayatKey = function () { return '<p class="ch-key ch-ayk"><span><i class="kept"></i>' + esc(L(['Memorised', 'محفوظة'])) + '</span><span><i class="kept heard"></i>' + esc(L(['Memorised and heard by a parent', 'محفوظة وسمعها أحد الوالدين'])) + '</span><span><i></i>' + esc(L(['Not yet started', 'لم تبدأ بعد'])) + '</span></p>'; };

  /* ================= answers through time, for the week panel in insights.js ================= */
  var ANS = ['recall', 'recognition', 'production', 'observed'];
  function bucketOf() { return { solo: 0, help: 0, retry: 0, total: 0, skills: new Set(), revisit: new Set() }; }
  function count(b, e) { b.total++; b.skills.add(e.s); if (!e.ok) b.retry++; else if (e.a) b.help++; else b.solo++; if (!e.ok || e.a) b.revisit.add(e.s); }
  /* span: d seven days, w four weeks, a every month so far. One pass over the record, however long it is. */
  Chart.answers = function (pid, span, room) {
    var now = A.now(), today = A.dayNum(now), all = bucketOf(), before = bucketOf(), cols = [], rooms = {}, led = (A.D(pid) && A.D(pid).led) || [], first = null, i;
    var ok = function (e) { return e && e.by !== 'system' && ANS.indexOf(e.k) >= 0 && C.skill(e.s); };
    var day = function (n) { return new Date(now.getFullYear(), now.getMonth(), now.getDate() - (today - n)); };
    if (span === 'a') {
      var minT = 0;
      for (i = 0; i < led.length; i++) if (ok(led[i]) && (!minT || led[i].t < minT)) minT = led[i].t;
      if (minT) first = new Date(minT);
      var back = first ? Math.max(2, Math.min(11, (now.getFullYear() - first.getFullYear()) * 12 + now.getMonth() - first.getMonth())) : 2;
      for (i = back; i >= 0; i--) { var m = new Date(now.getFullYear(), now.getMonth() - i, 1); cols.push(Object.assign(bucketOf(), { lab: m.toLocaleDateString(loc(), { month: 'short' }), long: m.toLocaleDateString(loc(), { month: 'long', year: 'numeric' }), now: !i })); }
    } else if (span === 'w') for (i = 3; i >= 0; i--) cols.push(Object.assign(bucketOf(), { lab: date(day(today - i * 7 - 6)), long: date(day(today - i * 7 - 6)) + L([' to ', ' إلى ']) + date(day(today - i * 7)), now: !i }));
    else for (i = 6; i >= 0; i--) cols.push(Object.assign(bucketOf(), { lab: day(today - i).toLocaleDateString(loc(), { weekday: 'short' }).replace(/^ال/, ''), long: date(day(today - i), { weekday: 'long', day: 'numeric', month: 'short' }), now: !i }));
    var len = span === 'w' ? 28 : 7;
    led.forEach(function (e) {
      if (!ok(e)) return; var rid = C.skill(e.s).room; rooms[rid] = 1; if (room && rid !== room) return;
      var t = new Date(e.t), at;
      if (span === 'a') at = cols.length - 1 - ((now.getFullYear() - t.getFullYear()) * 12 + now.getMonth() - t.getMonth());
      else { var ago = today - A.dayNum(t); if (ago >= len && ago < 2 * len) count(before, e); at = ago < 0 || ago >= len ? -1 : span === 'w' ? 3 - Math.floor(ago / 7) : 6 - ago; }
      if (cols[at]) { count(cols[at], e); count(all, e); }
    });
    return { all: all, cols: cols, before: before, rooms: C.order.filter(function (r) { return rooms[r]; }) };
  };
  Chart.answerColumns = function (data, a, on) {
    return columns(data.cols.map(function (b) { return { v: b.total, now: b.now, lab: b.lab, desc: b.long + ' · ' + Chart.answerText(b), parts: [[b.retry, 'wk-c'], [b.help, 'wk-b'], [b.solo, 'wk-a']] }; }), { a: a, on: on, cls: 'ch-cs week-plot' + (data.cols.length > 7 ? ' many' : ''), top: 4 });
  };
  Chart.answerText = function (b) { return L([N(b.total) + (b.total === 1 ? ' answer' : ' answers') + ' across ' + N(b.skills.size) + (b.skills.size === 1 ? ' topic' : ' topics'), (b.total ? A.arCount(b.total, ['إجابة واحدة', 'إجابتان', 'إجابات', 'إجابة']) : N(0) + ' من الإجابات') + ' في ' + (b.skills.size ? A.arCount(b.skills.size, ['موضوع واحد', 'موضوعين', 'مواضيع', 'موضوعًا']) : N(0) + ' من المواضيع')]); };
  Chart.choice = choice; Chart.choose = choose; Chart.fresh = fresh;
})();
