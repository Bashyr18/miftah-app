/* Two devices of one family. Each is the real app in its own window with its own clock. They are changed apart, joined in either direction, more than once,
   and through a device that still has the last version, and must agree: nothing taken away comes back, the later choice stands, and no writing is lost.
   node tools/join-check.js [seed] */
const { boot, tally } = require('./tutor-kit'), T = tally('join'), ok = T.ok, clone = x => JSON.parse(JSON.stringify(x));
const NOW = '2026-12-23T10:00:00', T0 = new Date(NOW).getTime();
const one = boot(null, NOW), two = boot(null, NOW), DEV = [one, two].map((k, i) => { const d = { k, A: k.A, w: k.w, n: i ? 'pc' : 'phone' }; k.w.__native = k.w.__native || {}; return d; }), [P, C] = DEV;
let clock = T0; const tick = n => { clock += n || 1000; DEV.forEach(d => { d.w.__t = clock; }); };
const kid = (o, i) => Object.assign({ id: 'k' + i, name: 'Kid' + i, by: 2013, bm: 3, g: 'm', hue: 'emerald', since: '2026-01-01' }, o);
function fresh(state) { const s = clone(state || { profiles: [kid({}, 1), kid({ by: 2018 }, 2)], cur: 'k1', data: {} }); DEV.forEach((d, i) => { d.A.adopt(clone(s)); d.A.S.activityDevice = i ? 'pcpcpc' : 'phphph'; d.A.S.profiles.forEach(p => d.A.D(p.id)); d.A.Track.begin(); d.A.saveNow(); }); }
const out = d => { d.A.saveNow(); return JSON.stringify(d.A.Sync.recordOut()); };
const take = (d, txt) => { d.A.Track.stamp(); const o = d.A.Sync.readFamily(txt); d.A.adopt(d.A.Sync.merge(d.A.S, o, true).S); d.A.saveNow(); };
/* the way the phone and the computer really do it: the phone sends, the computer joins and answers, the phone joins the answer */
const sync = (a, b) => { tick(); take(b, out(a)); take(a, out(b)); };
/* what the two must agree on, with the order of lists and names left out */
const sorted = x => Array.isArray(x) ? x.map(sorted) : x && typeof x === 'object' ? Object.fromEntries(Object.keys(x).sort().filter(k => x[k] !== undefined).map(k => [k, sorted(x[k])])) : x;
const bag = l => (l || []).map(x => JSON.stringify(sorted(x))).sort();
function shared(d) {
  const S = clone(d.A.S), o = { grown: S.grown || null, brk: S.schoolBreak || null, media: bag(S.media), books: bag(S.books), ch: bag(S.challenges), kids: {} };
  S.profiles.forEach(p => { const x = S.data[p.id] || {}, q = Object.assign({}, p); delete q.exams; delete q.promises; delete q.set; delete q.ed; Object.keys(q).forEach(k => { if (q[k] && typeof q[k] === 'object' && !Array.isArray(q[k]) && !Object.keys(q[k]).length) delete q[k]; });
    o.kids[p.id] = { p: sorted(q), ex: bag(p.exams), pr: bag(p.promises), cards: bag(x.cards), books: bag(x.books), work: bag(x.work), pin: bag(x.pin), pend: bag(x.pending), placed: Object.keys(x.placed || {}).sort(), notyet: sorted(x.notyet || {}), week: x.weekly || null, wb: sorted(x.wb || {}) }; });
  return o;
}
const same = what => { const a = shared(P), b = shared(C); for (const k of Object.keys(a)) if (k !== 'kids') if (!ok(JSON.stringify(a[k]) === JSON.stringify(b[k]), what + ': ' + k + '\n   ' + JSON.stringify(a[k]).slice(0, 300) + '\n   ' + JSON.stringify(b[k]).slice(0, 300))) return false;
  if (!ok(Object.keys(a.kids).sort().join() === Object.keys(b.kids).sort().join(), what + ': the same children')) return false;
  for (const id of Object.keys(a.kids)) for (const k of Object.keys(a.kids[id])) if (!ok(JSON.stringify(a.kids[id][k]) === JSON.stringify(b.kids[id][k]), what + ': ' + id + ' ' + k + '\n   ' + JSON.stringify(a.kids[id][k]).slice(0, 400) + '\n   ' + JSON.stringify(b.kids[id][k]).slice(0, 400))) return false; return true; };

/* ---------- each promise by itself, both ways round ---------- */
const S1 = 'm.count5', S2 = 'm.count10', AR = o => o[Object.keys(o)[0]];
for (const [X, Y] of [[P, C], [C, P]]) {
  const w = X.n + ' first: ';
  /* things taken away */
  const things = {
    cards: [d => { const x = d.A.D('k1'); x.cards = (x.cards || []).concat([{ f: 'Capital of Egypt?', b: 'Cairo, which stands on the river Nile and is the largest city in the Arab world', deck: '', next: 0, gap: 0 }]); }, d => { d.A.D('k1').cards.splice(0, 1); }, d => (d.A.D('k1').cards || []).length],
    books: [d => { const x = d.A.D('k1'); x.books = (x.books || []).concat([{ title: 'A long story', of: 90, at: 4 }]); }, d => { d.A.D('k1').books.splice(0, 1); }, d => (d.A.D('k1').books || []).length],
    placed: [d => { d.A.D('k1').placed[S1] = 1; }, d => { delete d.A.D('k1').placed[S1]; }, d => Object.keys(d.A.D('k1').placed).length],
    'next lesson': [d => { const x = d.A.D('k1'); x.pin = (x.pin || []).concat([S1]); }, d => { const x = d.A.D('k1'); x.pin = x.pin.filter(s => s !== S1); }, d => (d.A.D('k1').pin || []).length],
    'not yet': [d => d.A.D && d.w.M.noteNotYet(S1, 'k1'), d => d.w.M.clearNotYet(S1, 'k1'), d => Object.keys(d.A.D('k1').notyet).length],
    promise: [d => { const p = d.A.profile('k1'); p.promises = (p.promises || []).concat([{ id: 'p1', what: 'The park', n: 3, kind: 'unit' }]); }, d => { const p = d.A.profile('k1'); p.promises = []; }, d => (d.A.profile('k1').promises || []).length],
    exam: [d => { const p = d.A.profile('k1'); p.exams = (p.exams || []).concat([{ title: 'Maths', date: '2027-05-01' }]); }, d => { d.A.profile('k1').exams = []; }, d => (d.A.profile('k1').exams || []).length],
    waiting: [d => d.w.M.claim('m1', { t: ['Helped', 'ساعد'] }, 'k1'), d => d.w.M.confirm('m1', false, 'k1'), d => d.A.D('k1').pending.length],
    video: [d => { d.A.S.media = (d.A.S.media || []).concat([{ id: 'v1', kind: 'youtube', ref: 'abcdefghijk', title: 'A', ages: [1], attach: { type: 'room', id: 'math' } }]); }, d => { d.A.S.media = []; }, d => d.A.S.media.length],
    course: [d => { d.A.S.books = (d.A.S.books || []).concat([{ id: 'b1', kind: 'course', room: 'math', name: 'Book', lessons: [{ n: 1, title: 'One', words: [['a', 'b']], grammar: [], sents: [], qs: [] }] }]); }, d => { d.A.S.books = []; }, d => (d.A.S.books || []).length],
    essay: [d => { const x = d.A.D('k1'); x.work = (x.work || []).concat([{ id: 'w1', title: 'Essay', text: 'words', t: clock }]); }, d => { const x = d.A.D('k1'); x.deletedWork = { w1: clock }; x.work = []; }, d => (d.A.D('k1').work || []).length],
  };
  for (const [n, [add, cut, count]] of Object.entries(things)) {
    fresh(); add(X); sync(X, Y); ok(count(X) === 1 && count(Y) === 1, w + n + ' reaches the other device'); const old = out(Y);
    tick(); cut(X); ok(count(X) === 0, w + n + ' was removed'); sync(X, Y); ok(count(X) === 0 && count(Y) === 0, w + n + ' stays removed on both'); take(X, old); take(Y, old); ok(count(X) === 0 && count(Y) === 0, w + n + ' does not come back from an older file');
    if (n !== 'essay') { tick(); add(Y); sync(X, Y); ok(count(X) === 1 && count(Y) === 1, w + n + ' put back on purpose is there again'); take(X, old); sync(Y, X); ok(count(X) === 1 && count(Y) === 1, w + n + ' and stays, once'); }
    same(w + n);
  }
  /* choices */
  const set = { name: p => { p.name = 'Yusuf'; }, by: p => { p.by = 2014; }, stage: p => { p.stage = 3; }, limit: p => { p.limit = 45; }, days: p => { p.days = [1, 2, 3]; }, light: p => { p.light = 2; }, pace: p => { p.pace = 'gentle'; }, 'off.math': p => { p.off = { math: true }; }, 'focus.math': p => { p.focus = { math: 1.5 }; }, 'start.math': p => { p.start = { math: 4 }; }, 'courses.arabic': p => { p.courses = Object.assign(p.courses || {}, { arabic: 'b7' }); }, arabic: p => { p.arabic = 'reads'; }, hifzSize: p => { p.hifzSize = 5; }, 'offDays.x': p => { p.offDays = { '2026-12-30': 1 }; } };
  const val = (d, k) => { const [a, b] = k === 'offDays.x' ? ['offDays', '2026-12-30'] : k.split('.'), v = d.A.profile('k1')[a]; return JSON.stringify(b ? (v || {})[b] : v); };
  for (const [k, f] of Object.entries(set)) {
    fresh(); f(X.A.profile('k1')); const want = val(X, k); sync(Y, X); ok(val(X, k) === want && val(Y, k) === want, w + k + ' set on one device is set on both: ' + val(X, k) + ' ' + val(Y, k)); same(w + k);
    const [a, b] = k === 'offDays.x' ? ['offDays', '2026-12-30'] : k.split('.'); if (a === 'name' || a === 'by') continue;
    tick(); if (b) delete Y.A.profile('k1')[a][b]; else delete Y.A.profile('k1')[a]; sync(X, Y); ok(val(X, k) === undefined && val(Y, k) === undefined, w + k + ' cleared on the other is cleared on both');
  }
  fresh(); X.A.profile('k1').limit = 20; X.A.saveNow(); tick(); Y.A.profile('k1').limit = 60; Y.A.saveNow(); sync(X, Y); ok(X.A.profile('k1').limit === 60 && Y.A.profile('k1').limit === 60, w + 'the later of two choices stands');
  fresh(); X.A.profile('k1').off = { math: true }; X.A.saveNow(); tick(); Y.A.profile('k1').off = { science: true }; sync(X, Y); ok(Y.A.profile('k1').off.math && X.A.profile('k1').off.science, w + 'choices about two subjects are both kept');
  /* a slow clock */
  fresh(); X.A.profile('k1').limit = 20; sync(X, Y); Y.w.__t = clock - 9e6; Y.A.profile('k1').limit = 90; Y.A.saveNow(); ok(Math.abs(Y.A.profile('k1').ed.limit) > Math.abs(X.A.profile('k1').ed.limit), w + 'a clock that is behind still makes a later choice'); take(X, out(Y)); ok(X.A.profile('k1').limit === 90, w + 'and it reaches the other device');
  /* the week, the family */
  fresh(); X.A.D('k1').weekly = { goal: 'Old goal', review: '', t: clock }; X.A.saveNow(); tick(); Y.A.D('k1').weekly = { goal: 'New goal', review: 'Good', t: clock }; sync(X, Y); ok([X, Y].every(d => d.A.D('k1').weekly.goal === 'New goal'), w + 'the newest goal for the week');
  fresh(); X.w.Flow.setSchoolBreak('2026-12-28', '2026-12-31'); sync(Y, X); ok([X, Y].every(d => (d.A.S.schoolBreak || {}).end === '2026-12-31'), w + 'the school break'); tick(); Y.w.Flow.setSchoolBreak(null); sync(X, Y); ok([X, Y].every(d => !d.A.S.schoolBreak), w + 'and the end of it');
  fresh(); X.A.S.grown = { name: 'Umm A', role: 'parent', at: clock }; sync(X, Y); tick(); Y.A.S.grown = { name: 'Umm B', role: 'parent', at: clock }; sync(X, Y); ok([X, Y].every(d => d.A.S.grown.name === 'Umm B'), w + 'the parent’s own name');
  fresh(); things.course[0](X); sync(X, Y); tick(); Y.A.S.books[0].name = 'Renamed'; sync(X, Y); ok(X.A.S.books[0].name === 'Renamed', w + 'a renamed course');
  fresh(); things.books[0](X); sync(X, Y); tick(); Y.A.D('k1').books[0].at = 2; sync(X, Y); ok([X, Y].every(d => d.A.D('k1').books[0].at === 2), w + 'a page number put right, even to a lower one');
  fresh(); X.A.S.challenges = [{ seed: 5, room: 'math', y: 3, n: 10, res: { k1: { ok: 7, n: 10, t: 5 } } }]; Y.A.S.challenges = [{ seed: 5, room: 'math', y: 3, n: 10, res: { k1: { incomplete: true, t: 3 }, k2: { ok: 9, n: 10, t: 6 } } }]; sync(X, Y); ok([X, Y].every(d => d.A.S.challenges.length === 1 && d.A.S.challenges[0].res.k1.ok === 7 && d.A.S.challenges[0].res.k2.ok === 9), w + 'the results of a challenge');
  /* a child removed, and put back from a backup on purpose */
  fresh(); sync(X, Y); const before = X.A.S, keep = out(X); tick(); X.A.S.deletedProfiles = { k2: clock }; X.A.S.profiles = X.A.S.profiles.filter(p => p.id !== 'k2'); delete X.A.S.data.k2; X.A.saveNow(); sync(X, Y); ok([X, Y].every(d => !d.A.profile('k2')), w + 'a child removed is removed on both'); void before;
  tick(); X.A.adopt(X.A.Track.restored(X.A.S, X.A.shape(X.A.Sync.readFamily(keep)))); X.A.saveNow(); ok(!!X.A.profile('k2'), w + 'put back from a backup'); sync(X, Y); ok([X, Y].every(d => !!d.A.profile('k2')), w + 'and stays, on both'); sync(Y, X); ok([X, Y].every(d => !!d.A.profile('k2')), w + 'however often they join');
  fresh(); things.cards[0](X); X.A.profile('k1').limit = 30; sync(X, Y); const bk = out(X); tick(); things.cards[1](X); X.A.profile('k1').limit = 90; sync(X, Y); tick(); X.A.adopt(X.A.Track.restored(X.A.S, X.A.shape(X.A.Sync.readFamily(bk)))); X.A.saveNow(); sync(X, Y); ok([X, Y].every(d => d.A.D('k1').cards.length === 1 && d.A.profile('k1').limit === 30), w + 'a restore is not undone by the other device');
  /* but a new, empty device that opens an old backup must not turn the other one back */
  fresh(); X.A.profile('k1').limit = 30; sync(X, Y); const old = out(X); tick(); Y.A.profile('k1').limit = 75; Y.A.saveNow(); tick(); X.A.adopt(X.A.shape({})); X.A.adopt(X.A.Track.restored(X.A.S, X.A.shape(X.A.Sync.readFamily(old)))); X.A.saveNow(); sync(X, Y); ok([X, Y].every(d => d.A.profile('k1').limit === 75), w + 'an old backup on a new phone does not undo today');
}

/* ---------- the workbook ---------- */
const PG = 'm.count5~free', B = d => d.w.Book, page = d => (d.A.D('k1').wb || {})[PG], text = t => ({ x: 100, y: 100, s: 38, c: 'k', t });
/* written the way the page itself does it */
const write = (d, f) => { const x = d.A.D('k1'); x.wb = x.wb || {}; const p = x.wb[PG] = x.wb[PG] || {}; p.s = p.s || []; p.x = p.x || []; f(p); B(d)._two.wrote(p); d.A.saveNow(); };
const mark = (d, f) => { const p = page(d); f(p); p.mt = clock; p.mon = p.t; d.A.saveNow(); };
const all = d => { const v = B(d).versions(page(d)); return { n: v.length, words: v.flatMap(p => (p.x || []).map(x => x.t)).sort(), ink: [...new Set(v.flatMap(p => p.s || []))].sort(), v }; };
for (const [X, Y] of [[P, C], [C, P]]) {
  const w = 'workbook, ' + X.n + ' first: ';
  fresh(); write(X, p => p.x.push(text('one'))); sync(X, Y); tick(); write(Y, p => p.x.push(text('two'))); sync(X, Y); ok(all(X).n === 1 && all(X).words.join() === 'one,two', w + 'one after the other is one page'); same(w + 'in turn');
  tick(); write(X, p => { p.x = p.x.filter(x => x.t !== 'one'); }); sync(X, Y); ok(all(Y).n === 1 && all(Y).words.join() === 'two', w + 'rubbing out is kept too, and makes no second version');
  tick(); write(X, p => { p.x = []; p.s = []; }); sync(X, Y); ok(!B(Y).any(page(Y)) && all(Y).n === 1, w + 'a page wiped clean is clean on both');
  /* apart */
  for (const gap of [0, 1000]) {
    fresh(); write(X, p => p.x.push(text('start'))); sync(X, Y); write(X, p => { p.x[0] = text('mine'); p.s.push('Sx'); }); clock += gap; DEV.forEach(d => { d.w.__t = clock; }); write(Y, p => { p.x[0] = text('yours'); });
    sync(X, Y); ok(all(X).n === 2 && all(X).words.join() === 'mine,yours', w + 'two answers are both there' + (gap ? '' : ', written in the same moment') + ': ' + all(X).words); same(w + 'apart ' + gap); sync(Y, X); sync(X, Y); ok(all(X).n === 2 && all(Y).n === 2, w + 'and joining again makes no more');
    /* one of them goes on writing before choosing */
    tick(); write(Y, p => p.x.push(Object.assign(text('more'), { y: 300 }))); sync(X, Y); ok(all(X).words.join() === 'mine,more,yours', w + 'writing on keeps the other version: ' + all(X).words); same(w + 'wrote on');
    tick(); write(X, p => p.s.push('S9')); sync(X, Y); ok(all(Y).n === 2 && all(Y).ink.includes('S9') && all(Y).words.join() === 'mine,more,yours', w + 'on either device'); same(w + 'wrote on, other');
    const st = clone(X.A.S.data), pt = clone(Y.A.S.data);
    /* choose one */
    tick(); let v = B(X).versions(page(X)); X.A.D('k1').wb[PG] = B(X)._two.settle(v[1], v); B(X)._two.wrote(page(X)); X.A.saveNow(); const kept = JSON.stringify(page(X).x); sync(X, Y); ok(all(X).n === 1 && all(Y).n === 1 && JSON.stringify(page(Y).x) === kept, w + 'choosing one settles it on both'); sync(Y, X); ok(all(Y).n === 1, w + 'for good'); same(w + 'chosen');
    /* or both */
    X.A.S.data = st; Y.A.S.data = pt; X.A.Track.begin(); Y.A.Track.begin(); tick(); v = B(Y).versions(page(Y)); Y.A.D('k1').wb[PG] = B(Y)._two.settle(B(Y)._two.together(v), v); B(Y)._two.wrote(page(Y)); Y.A.saveNow(); sync(X, Y); ok(all(X).n === 1 && all(X).words.join() === 'mine,more,yours' && all(X).ink.join() === 'S9,Sx', w + 'or both on one page');
    const ys = page(X).x.map(x => x.y); ok(new Set(ys).size === ys.length, w + 'and no words on top of others');
  }
  /* marks */
  fresh(); write(X, p => p.x.push(text('answer'))); sync(X, Y); tick(); mark(Y, p => { p.back = 'Well done'; p.mk = ['R1']; }); tick(); write(X, p => p.x.push(text('later'))); sync(X, Y); ok([X, Y].every(d => all(d).n === 1 && page(d).back === 'Well done' && all(d).words.join() === 'answer,later'), w + 'a note on an earlier form of the same page stays with it');
  fresh(); write(X, p => p.x.push(text('base'))); sync(X, Y); write(X, p => { p.x[0] = text('A'); }); tick(); write(Y, p => { p.x[0] = text('B'); }); tick(); mark(X, p => { p.back = 'About A'; p.mk = ['RA']; }); sync(X, Y); const va = all(Y).v.find(p => p.x[0].t === 'A'), vb = all(Y).v.find(p => p.x[0].t === 'B'); ok(va.back === 'About A' && !vb.back, w + 'a note stays with the version it was written on'); ok(B(Y).reply(page(Y)), w + 'and the child is told'); same(w + 'marks');
  /* pages from before they kept a history */
  const L = (t, x, s) => ({ t, x: x.map(text), s: s || [] });
  for (const [ta, tb] of [[10, 11], [10, 10], [11, 10]]) { const m = B(X).merge({ q: L(ta, ['a'], ['1']) }, { q: L(tb, ['b'], ['1']) }).q, r = B(X).merge({ q: L(tb, ['b'], ['1']) }, { q: L(ta, ['a'], ['1']) }).q; ok(B(X).versions(m).flatMap(v => v.x.map(x => x.t)).sort().join() === 'a,b' && JSON.stringify(sorted(m)) === JSON.stringify(sorted(r)), 'older pages at ' + ta + ' and ' + tb + ' keep both, either way round'); }
  const grown = B(X).merge({ q: L(5, ['a'], ['1']) }, { q: L(9, ['a', 'b'], ['1', '2']) }).q; ok(B(X).versions(grown).length === 1, 'an older page that simply grew is one page');
}

/* ---------- through a device that still has the last version ----------
   It knows nothing of the new dates: it keeps its own copy, takes what it lacks and sends everything back. */
const LISTS = ['cards', 'books', 'pin', 'pending'];
function older(mine, theirs) { const o = clone(theirs); mine = clone(mine); mine.profiles.forEach(p => { const at = o.profiles.findIndex(x => x.id === p.id); if (at >= 0) o.profiles[at] = p; else o.profiles.push(p); const a = mine.data[p.id] || {}, b = o.data[p.id] || {}; const j = Object.assign({}, b, a); LISTS.forEach(n => { j[n] = (a[n] || []).concat(b[n] || []).filter((x, i, l) => l.findIndex(y => JSON.stringify(y) === JSON.stringify(x)) === i); }); j.placed = Object.assign({}, b.placed, a.placed); o.data[p.id] = j; }); return o; }
fresh(); P.A.D('k1').cards = [{ f: 'q', b: 'a', deck: '', next: 0 }]; P.A.D('k1').placed[S1] = 1; sync(P, C); const tablet = JSON.parse(out(C)); ['set', 'ed'].forEach(f => { delete tablet[f]; tablet.profiles.forEach(p => delete p[f]); Object.values(tablet.data).forEach(d => delete d[f]); });
tick(); P.A.D('k1').cards = []; delete P.A.D('k1').placed[S1]; P.A.profile('k1').limit = 25; P.A.saveNow(); const back = older(tablet, JSON.parse(out(P))); take(P, JSON.stringify(back)); ok(!P.A.D('k1').cards.length && !P.A.D('k1').placed[S1] && P.A.profile('k1').limit === 25, 'an older app on the tablet cannot bring back what was removed, or undo a choice'); take(C, JSON.stringify(back)); sync(P, C); same('through an older app');

/* ---------- a long time apart, anything at all, in any order ---------- */
let seed = +(process.argv[2] || 7); const rnd = n => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return (seed >>> 8) % n; }, pick = l => l[rnd(l.length)];
const SK = one.w.C.list.slice(0, 40).map(s => s.id); let words = 0;
for (let run = 0; run < 60; run++) {
  fresh(); const typed = new Set(), wiped = new Set();
  for (let step = 0; step < 40; step++) {
    const d = pick(DEV), id = pick(['k1', 'k2']), x = d.A.D(id), p = d.A.profile(id); if (rnd(5)) tick(rnd(3) ? 1 : 5000);
    [() => { x.cards = (x.cards || []).concat([{ f: 'q' + rnd(5), b: 'a', deck: '', next: rnd(100) }]).filter((c, i, l) => l.findIndex(z => z.f === c.f) === i); }, () => { if ((x.cards || []).length) x.cards.splice(rnd(x.cards.length), 1); }, () => { if ((x.cards || []).length) pick(x.cards).next = rnd(1000); },
      () => { x.placed[pick(SK)] = 1; }, () => { const k = Object.keys(x.placed); if (k.length) delete x.placed[pick(k)]; }, () => { x.pin = [...new Set((x.pin || []).concat([pick(SK)]))]; }, () => { x.pin = (x.pin || []).slice(1); },
      () => { p.limit = rnd(90); }, () => { delete p.stage; }, () => { p.stage = rnd(5); }, () => { p.off = p.off || {}; p.off[pick(['math', 'science'])] = !!rnd(2); }, () => { p.courses = p.courses || {}; if (rnd(2)) p.courses.math = 'b' + rnd(3); else delete p.courses.math; }, () => { x.weekly = { goal: 'g' + rnd(99), review: '', t: clock }; },
      () => { x.books = (x.books || []).filter(b => b.title !== 'T').concat([{ title: 'T', of: 50, at: rnd(50) }]); }, () => { x.books = []; }, () => { p.promises = (p.promises || []).concat([{ id: 'p' + rnd(4), what: 'x', n: 1, kind: 'unit' }]).filter((c, i, l) => l.findIndex(z => z.id === c.id) === i); }, () => { p.promises = (p.promises || []).slice(1); },
      () => write(d, q => { const t = 'w' + ++words; typed.add(t); q.x.push(Object.assign(text(t), { y: 40 + 50 * q.x.length })); }), () => write(d, q => { const t = 'w' + ++words; typed.add(t); q.x.push(Object.assign(text(t), { y: 40 + 50 * q.x.length })); }), () => { if (page(d) && page(d).x.length) write(d, q => wiped.add(q.x.splice(rnd(q.x.length), 1)[0].t)); },
      () => { const q = page(d); if (!q || !q.alt) return; const v = B(d).versions(q); d.A.D('k1').wb[PG] = B(d)._two.settle(B(d)._two.together(v), v); B(d)._two.wrote(page(d)); }, () => sync(d, d === P ? C : P)][rnd(22)]();
    d.A.saveNow();
  }
  sync(pick(DEV), P); sync(P, C); if (!same('run ' + run)) break;
  const have = new Set(page(P) ? all(P).words : []); const lost = [...typed].filter(t => !wiped.has(t) && !have.has(t)); if (!ok(!lost.length, 'run ' + run + ': nothing typed is lost: ' + lost)) break;
  const before = JSON.stringify(shared(P)); sync(C, P); sync(P, C); if (!ok(JSON.stringify(shared(P)) === before, 'run ' + run + ': joining again changes nothing')) break;
}
DEV.forEach(d => ok(!d.k.errors.length, d.n + ' ran without an error: ' + String(d.k.errors[0]).slice(0, 200)));
T.done(); process.exit(process.exitCode);
