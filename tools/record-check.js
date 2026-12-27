/* The family's record, damaged on purpose. Proves that a damaged copy never replaces a good one, that whatever is opened can be shown on every page,
   that "saved" is said only for a copy that survives a restart, and that the parent PIN's wait outlives one. node tools/record-check.js [part/parts] */
const [PART, OF] = (process.argv[2] || '1/1').split('/').map(Number); let turn = 0; const mine = () => turn++ % OF === PART - 1;
const { boot, tally } = require('./tutor-kit'), fs = require('fs'), path = require('path');
const T = tally('record'), ok = T.ok, NOW = '2026-12-23T10:00:00', clone = x => JSON.parse(JSON.stringify(x)), tick = ms => new Promise(r => setTimeout(r, ms || 0));
const seed = fs.readFileSync(path.join(__dirname, 'school-seed.js'), 'utf8').replace(/if \(A\.N\.has\(\)[^;]*;/, '');
(async () => {
  /* one family with everything in it, made by the app's own functions */
  const t = boot(null, NOW), { w, A } = t;
  w.eval(seed + ';seedSchool();');
  for (const [i, pid] of ['kid1', 'kid3'].entries()) {
    A.S.cur = pid; const d = A.D(pid);
    w.Hifz.seal ? 0 : 0; w.Hifz.state(pid); d.hifz.u['1:1'] = { t: 1, h: 3, last: 1, lapse: 0, n: 1 }; d.hifz.log.push({ t: 1, k: '1:1', g: 2 });
    d.cards = [{ f: 'q', b: 'a', next: 0 }]; d.books = [{ title: 'A real book', of: 90, at: 12 }]; d.work = [{ id: 'w' + i, title: 'Essay', text: 'Some words', t: 5, versions: [{ t: 4, text: 'Some' }] }];
    d.papers = [{ r: 'math', p: 70, t: 3 }]; d.certs = [{ r: 'math', y: 3, p: 90 }]; d.weekly = { goal: 'Read', review: '', t: 9 }; d.lab = { pendulum: 5 }; d.labNotes = { pendulum: { t: 1, hy: { x: 'a', t: 1 }, say: { x: '', t: 0 }, tr: [], rm: {}, q: {}, s: [], x: [] } };
    d.wb = { 'm.count5~free': { t: 5, s: [], x: [{ x: 10, y: 10, s: 30, c: 'k', t: 'three' }] } }; d.obs.push({ t: 1, kind: 'mission', id: 'm1', title: 'Helped', by: 'parent' }); d.pending.push({ id: 'p1', t: 1, skill: null, title: ['Did it', 'فعل'] });
    d.recs = { '1:1': 5 }; d.recTakes = { '1:1': { t: 5, key: 'rec_' + pid } }; d.time[A.day()] = 60000; w.A.Sync.track(d, 'time', 5000); d.rounds = { [A.day()]: 1 }; d.watched = { x: 1 }; d.investigations = [{ id: 'i1', t: 1, skill: 's.push', v: 1, kind: 'check', result: 'ok' }];
    A.P().exams = [{ title: 'Maths', date: '2027-01-20' }]; A.P().promises = [{ id: 'pz', w: 'A trip', n: 5 }]; w.Tutor && w.Tutor.box(pid); w.Print.kinds;
  }
  A.S.books = [{ id: 'bk1', title: 'Course', room: 'arabic', lessons: [{ n: 1, title: 'One', words: [], sents: [], grammar: [], qs: [] }] }]; A.S.media = [{ id: 'm', kind: 'youtube', ref: 'x', title: 'A video' }]; A.S.grown = { name: 'Parent', role: 'parent' };
  A.S.cur = 'kid1'; A.saveNow();
  const good = JSON.parse(w.localStorage.getItem('miftah.v1')); ok(good.profiles.length === 5, 'the family was made');
  /* the pages are drawn thousands of times: a shorter history shows the same things */
  const small = clone(good); Object.values(small.data).forEach(d => { d.led = d.led.slice(-60); });
  const first = A.Record.check(clone(good)); ok(A.Record.sound(first), 'a healthy record is sound: ' + first.faults);
  const bare = x => JSON.stringify(x, (k, y) => y === null ? undefined : y); ok(bare(first.state) === bare(good), 'and is not changed by being checked');
  ok(good.recordFormat === A.Record.FORMAT, 'the record says which form it has');

  /* ---------- every part, damaged in every way: opened, then every page drawn ---------- */
  const WRONG = [null, 'x', 7, true, [], {}, [null], ['x'], [[]], { a: null }, { a: 'x' }, { a: [] }, { a: {} }];
  const PAGES = ['home', 'rooms', 'room/math', 'keys', 'quran', 'book', 'lab', 'study', 'record', 'flash', 'write', 'sheets', 'sky'], PARENT = ['parent', 'parent/kid1/today', 'parent/kid1/log', 'parent/kid1/record', 'parent/kid1/hear', 'parent/kid1/set', 'parent/kid1/make', 'parent/media', 'parent/books', 'parent/week'];
  const v = boot(small, NOW), V = v.w.A; V.grownOpen(); let drawn = 0, rest = 0;
  const open = V.V.parent; const unlock = () => { V.S.pin = ''; v.go('parent'); const q = [...v.w.document.querySelectorAll('.numopt')], s = v.w.document.querySelector('#app').textContent.match(/(\d+)\s*\+\s*(\d+)/); if (s) { const b = q.filter(x => +x.dataset.v === +s[1] + +s[2])[0]; if (b) b.click(); } };
  async function draw(name, state, pages) {
    if (drawn - rest > 40) { rest = drawn; await tick(); }   /* the page's own timers get their turn, and its old pages are let go */
    V.S = V.shape(state); if (V.Books) V.Books.register();
    if (!V.S.profiles.length) { ok(false, name + ': no learner left'); return; }
    if (!V.S.profiles.some(p => p.id === 'kid1')) return;
    V.S.cur = 'kid1'; for (const p of pages) { v.errors.length = 0; v.go(p); drawn++; const e = v.w.document.querySelector('.errbox'); if (!ok(!e && !v.errors.length, name + ' · ' + p + ': ' + (e ? e.textContent.slice(0, 110) : String(v.errors[0]).slice(0, 160)))) break; }
  }
  unlock(); await draw('healthy', clone(small), PAGES.concat(PARENT));
  ok(!!v.w.document.querySelector('#app .wrap, #app .dwrap'), 'the parent pages were really open');
  const fields = Object.keys(small.data.kid1).concat(['exams', 'recSources', 'deletedWork', 'extra', 'sheets', 'units', 'mexam', 'read', 'resume', 'set']).filter((x, i, a) => a.indexOf(x) === i);
  for (const f of fields) for (const [i, x] of WRONG.entries()) {
    if (!mine()) continue;
    const s = clone(small); s.data.kid1[f] = clone(x); const got = V.Record.check(s); if (!ok(!got.fatal, f + ' damaged does not lose the family')) continue;
    ok(got.state.data.kid3.led.length === small.data.kid3.led.length, f + ': the other children are untouched');
    /* every page for a part of what can go wrong, three pages for all of it */
    await draw('data.' + f + ' = ' + JSON.stringify(x), got.state, (i + fields.indexOf(f)) % 9 === 0 ? PAGES.concat(PARENT) : ['home', 'keys', 'parent/kid1/log']);
  }
  /* one level down: a wrong value inside each entry */
  for (const f of ['led', 'keys', 'cards', 'books', 'work', 'obs', 'pending', 'hist', 'papers', 'certs', 'wb', 'notyet', 'labNotes', 'recTakes', 'activity', 'investigations'].filter(f => small.data.kid1[f])) for (const x of [null, 'x', {}]) {
    const s = clone(small), c = s.data.kid1[f], k = Object.keys(c)[0]; if (k === undefined || !mine()) continue; c[k] = clone(x); await draw('data.' + f + '[0] = ' + JSON.stringify(x), V.Record.check(s).state, ['home', 'keys', 'book', 'parent/kid1/log', 'parent/kid1/today']);
    if (small.data.kid1[f][k] && typeof small.data.kid1[f][k] === 'object') for (const kk of Object.keys(small.data.kid1[f][k])) { const s2 = clone(small); s2.data.kid1[f][k][kk] = clone(x); await draw('data.' + f + '[0].' + kk + ' = ' + JSON.stringify(x), V.Record.check(s2).state, ['home', f === 'wb' ? 'book' : 'keys', 'parent/kid1/log']); }
  }
  for (const f of ['exams', 'promises', 'off', 'offDays', 'focus', 'courses', 'stage', 'limit', 'by', 'bm', 'name', 'hue']) for (const x of WRONG) { if (!mine()) continue; const s = clone(small); s.profiles[1][f] = clone(x); await draw('profile.' + f + ' = ' + JSON.stringify(x), V.Record.check(s).state, ['home', 'study', 'parent', 'parent/kid1/set']); }
  for (const f of ['media', 'books', 'boards', 'grown', 'remind', 'seen', 'schoolBreak', 'challenges', 'gate', 'deletedProfiles', 'profileLinks', 'cur']) for (const x of WRONG) { if (!mine()) continue; const s = clone(small); s[f] = clone(x); draw(f + ' = ' + JSON.stringify(x), V.Record.check(s).state, ['home', 'parent', 'parent/media', 'parent/books', 'parent/settings']); }
  ok(drawn > 1500 / OF, 'pages drawn: ' + drawn);

  /* ---------- which copy is opened ---------- */
  const R = V.Record, at = (n, change) => { const s = clone(good); s.savedAt = n; if (change) change(s); return JSON.stringify(s); }, never = () => { throw Error('the daily copies were read without need'); }, join = (a, b) => V.Sync.merge(V.shape(a), V.shape(b), true).S;
  const kids = c => c.state ? c.state.profiles.length : 0;
  let c = R.choose([null, null], never, join); ok(!c.state && !c.hold && !c.aside, 'no copy at all is a new family');
  c = R.choose([at(5), at(9)], never, join); ok(c.state.savedAt === 9 && !c.note, 'the newer of two sound copies');
  c = R.choose([at(9), at(9)], never, join); ok(c.state.savedAt === 9 && !c.note && !c.aside, 'the same copy twice');
  c = R.choose([at(9, s => { s.profiles = 'oops'; delete s.data; }), at(5)], never, join); ok(kids(c) === 5 && c.state.savedAt === 5 && c.note.k === 'older' && /oops/.test(c.aside), 'a newer damaged copy never replaces a good one');
  c = R.choose(['{"profiles":[', at(5)], never, join); ok(kids(c) === 5 && c.note.k === 'older' && c.aside === '{"profiles":[', 'nor one cut short');
  c = R.choose([at(5), at(9, s => { s.data.kid1.led = {}; })], never, join); ok(c.state.savedAt === 5 && c.aside, 'nor one damaged inside a child');
  c = R.choose([at(9), at(5, s => { s.profiles = 3; })], never, join); ok(c.state.savedAt === 9 && !c.note && !c.aside, 'an older damaged copy is of no interest');
  c = R.choose([at(9, s => { s.data.kid1.led = 'gone'; }), null], () => [() => '{bad', () => at(4)], join); ok(kids(c) === 5 && c.note.k === 'joined' && c.state.data.kid1.led.length === good.data.kid1.led.length && c.note.at === 4, 'damage is filled from the newest daily copy that is sound');
  c = R.choose([at(9, s => { s.data.kid1.led = 'gone'; }), null], () => [], join); ok(kids(c) === 5 && c.note.k === 'mended' && !c.state.data.kid1.led && c.state.data.kid3.led.length, 'with no daily copy, what can be read is kept');
  c = R.choose(['!unreadable'], () => [() => at(4)], join); ok(kids(c) === 5 && c.note.k === 'spare', 'an unreadable file falls back to the daily copy');
  c = R.choose(['!unreadable'], () => [], join); ok(!c.state && c.hold === 'lost' && c.aside, 'and with none, nothing is started over it');
  c = R.choose([at(9, s => { s.recordFormat = 99; }), at(5)], never, join); ok(!c.state && c.hold === 'newer', 'a record from a newer app is not opened, nor passed over');
  c = R.choose([at(9, s => { s.profiles = 'x'; })], () => [], join); ok(kids(c) >= 4 && c.state.data.kid1.led.length, 'a lost list of learners does not lose their work');
  c = R.check({ profiles: [{ id: 'a', name: 'A' }], data: { a: {}, ghost: { led: [{ t: 1, s: 'x', k: 'recall' }] } } }); ok(c.state.profiles.length === 1 && !c.faults.length, 'work left by a removed learner does not come back as a child');

  /* ---------- the start, for real: a page's own copy damaged, then the app's file ---------- */
  function shell(state, o) {
    const files = { state, damaged: [], saved: [], asked: 0 };
    const b = { loadState: () => files.state, saveState: (s, q) => { files.saved.push(s); files.seq = q; if (o && o.auto) setTimeout(() => files.w.__native.onStateSaved(q, o.auto === 'ok'), 0); }, spares: () => { files.asked++; return JSON.stringify((o && o.spares || []).map((x, i) => String(i))); }, spare: n => o.spares[+n], keepDamaged: x => { if (o && o.full) return false; files.damaged.push(x); return true; }, saveRestorePoint: () => true };
    files.bridge = b; return files;
  }
  function start(files, local, desktop) {
    const real = V, k = boot(local ? JSON.parse(local) : null, NOW); files.w = k.w; k.w.AndroidBridge = files.bridge; if (desktop) { k.w.MIFTAH_DESKTOP = true; k.w.localStorage.clear(); } k.A.recordHold = null; k.A.load(); k.A.rerender(); void real; return k;
  }
  let f = shell(at(9, s => { s.data = 'no'; s.profiles = 'no'; })), k = start(f, at(5)); ok(k.A.S.profiles.length === 5 && f.damaged.length === 1 && k.A.S.recordNote.k === 'older' && f.saved.length === 1, 'start: the good copy is opened, the damaged one kept, then saved');
  const card = k.A.recordCard(); ok(/damaged/.test(card), 'and the parent is told'); ok(!/recordNote/.test(JSON.stringify(k.A.Sync.recordOut())), 'the note stays on this device');
  f = shell('!unreadable'); k = start(f, null); ok(k.A.recordHold === 'lost' && !!k.w.document.querySelector('.rcv #rc-open'), 'start: the recovery page');
  k.A.saveNow(); k.A.save(); ok(f.saved.length === 0, 'nothing is written over a record that could not be read'); let said = null; k.A.saveNow(x => { said = x; }); ok(said === false, 'and it is not called saved');
  k.w.document.querySelector('#rc-new').click(); ok(f.saved.length === 0, 'starting again needs a second tap'); k.w.document.querySelector('#rc-new').click(); ok(k.A.recordHold === null && f.saved.length === 1, 'then it starts');
  f = shell(at(9, s => { s.profiles = 1; s.data = 1; }), { full: true }); k = start(f, at(5)); ok(k.A.recordHold === 'aside' && f.saved.length === 0 && k.w.document.querySelector('#rc-go'), 'with no room to keep the damaged copy, a person decides');
  f = shell('!unreadable'); k = start(f, null); k.A.askGrown = g => g(); k.A.grownOpen = () => true; k.w.eval('A.grownOpen=function(){return true}');

  /* ---------- "saved" ---------- */
  f = shell(at(5)); k = start(f, null, true); const log = []; k.A.toast = x => log.push(x);
  said = null; k.A.saveNow(x => { said = x; }); ok(said === null, 'on a computer, not said until the file is written'); ok(!k.w.localStorage.getItem('miftah.v1'), 'and no copy is made that the next start would clear');
  let two = null; k.A.saveNow(x => { two = x; }); k.w.__native.onStateSaved(f.seq - 1, true); ok(said === null && two === null, 'an answer about an earlier save says nothing about this one');
  k.w.__native.onStateSaved(f.seq, true); ok(said === true && two === true && !k.A.unsaved, 'the last answer settles everything waiting');
  said = null; k.A.saveNow(x => { said = x; }); k.w.__native.onStateSaved(f.seq, false); ok(said === false && k.A.unsaved && !!k.w.document.querySelector('#unsaved'), 'a file that could not be written is shown');
  k.A.saveNow(); k.w.__native.onStateSaved(f.seq, true); ok(!k.A.unsaved && !k.w.document.querySelector('#unsaved'), 'until it is');
  f = shell(at(5)); k = start(f, at(5)); said = null; k.A.saveNow(x => { said = x; }); k.w.__native.onStateSaved(f.seq, false); ok(said === true, 'on a phone the page’s own copy counts too');
  /* joining, with nowhere to save */
  f = shell(at(5)); k = start(f, null, true); log.length = 0; k.A.toast = x => log.push(x); k.w.location.hash = '#/home'; k.w.__native.onLanSynced(true, k.A.Sync.stateOut(), 'PC', 1, 1, false); ok(!log.length, 'joined, not yet said'); k.w.__native.onStateSaved(f.seq, false);
  ok(log.length === 1 && /Not saved/.test(log[0]) && !/Synced/.test(log[0]), 'never "synced" when it was not kept: ' + log); log.length = 0; k.w.__native.onLanSynced(true, k.A.Sync.stateOut(), 'PC', 1, 1, false); k.w.__native.onStateSaved(f.seq, true); ok(log.length === 1 && /Synced with PC/.test(log[0]), 'and said when it was: ' + log);

  /* ---------- records from outside ---------- */
  const no = (txt, why) => { const i = {}; try { V.Sync.readFamily(txt, i); return false; } catch (e) { return !why || i.why === why; } };
  ok(no(at(5, s => { s.recordFormat = 99; }), 'newer') && no('{') && no('[]') && no('null') && no('{"profiles":"x"}') && no('{"profiles":[{"id":"a/../b","name":"x"}]}'), 'files that are not a record are refused');
  const inf = {}; const st = V.Sync.readFamily(at(5, s => { s.data.kid1.led = { a: 1 }; }), inf); ok(inf.faults.length === 1 && !st.data.kid1.led, 'a file with damage says so'); ok(V.Sync.readFamily(at(5, s => { delete s.recordFormat; })).profiles.length === 5, 'files from earlier versions still open');

  /* ---------- the parent PIN's wait ---------- */
  const g = x => V.shape({ profiles: [], gate: x }).gate, now = V.now().getTime();
  ok(g({ a: 5, until: now + 60000 }).until === now + 60000, 'the wait outlives a restart'); ok(g({ a: 5, until: now + 9e9 }).until === now + V.PIN_WAIT_MAX, 'and is never longer than the longest'); ok(g({ a: 'x', until: 'y' }).until === 0 && g(null).a === 0 && g({ a: 1e9 }).a === 99, 'and a damaged one is no wait');
  T.done(); process.exit(process.exitCode);
})().catch(e => { console.error(e); process.exit(1); });
