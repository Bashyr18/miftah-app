/* What the last outside review found, each as it would happen to a family (docs/school-roadmap/FIXES.md, R10).
   node tools/review-check.js [another web folder, to see the same checks on it] */
const { boot, tally } = require('./tutor-kit'), T = tally('review'), ok = T.ok, J = JSON.stringify, clone = x => JSON.parse(J(x));
const NOW = '2026-12-23T10:00:00', T0 = new Date(NOW).getTime(), FROM = process.argv[2];
const kid = (id, name, by, o) => Object.assign({ id, name, by, bm: 1, bk: 1, g: 'f', hue: 'teal', since: '2026-01-05' }, o);
const family = o => Object.assign({ v: 2, lang: 'en', cur: 'a', motion: 'off', profiles: [kid('a', 'Amina', 2011), kid('b', 'Bilal', 2010)], data: {} }, o);
const wait = ms => new Promise(r => setTimeout(r, ms));
function open(more) {
  const x = boot(family(more), NOW, FROM); x.d = x.w.document; x.$ = s => x.d.querySelector(s); x.$$ = s => [...x.d.querySelectorAll(s)];
  x.said = []; x.A.toast(' '); const t = x.A.toast; x.A.toast = (m, k, a) => { x.said.push(String(m)); t(m, k, a); }; return x;
}
function gate(x) { const p = x.$('.gate p'); if (!p) return; const n = p.textContent.split('+').map(v => parseInt(v.replace(/^\D+/, ''))); x.$$('.numopt').find(b => +b.dataset.v === n[0] + n[1]).click(); }
const grown = (x, h) => { x.go(h); gate(x); x.go(h); };
async function part(name, f) { try { await f(); } catch (e) { ok(false, name + ' stopped: ' + String(e.stack).split('\n').slice(0, 3).join(' ')); } }

(async () => {
  /* 1 ---- two children with an essay of the same title, and the keyboard changes whose turn it is */
  await part('essays', async () => {
    const x = open({ data: { a: { work: [{ id: 'w1', title: 'My town', text: 'Amina wrote this', plan: '', t: 5 }] }, b: { work: [{ id: 'w2', title: 'My town', text: 'Bilal wrote this', plan: '', t: 5 }] } } }), A = x.A;
    x.go('write/0'); x.$('#t-w-b').value = 'Amina wrote this and more'; x.$('#t-w-b').oninput();
    A.S.cur = 'b'; A.saveNow(); x.go('home');
    ok(A.D('b').work[0].text === 'Bilal wrote this', 'a brother’s essay is not touched: ' + A.D('b').work[0].text); ok(A.D('a').work[0].text === 'Amina wrote this and more', 'and her last words are kept');
    /* an earlier version is brought back just after typing */
    A.S.cur = 'a'; A.D('a').work[0].versions = [{ t: 3, text: 'The first try', plan: 'First plan' }]; x.go('write/0'); x.$('#t-w-b').value = 'Typed a moment ago'; x.$('#t-w-b').oninput(); x.$('#t-w-v').onclick(); x.$('.pk-row').click(); await wait(950);
    const w = A.D('a').work[0]; ok(w.text === 'The first try' && w.plan === 'First plan', 'the earlier version stays, with its plan: ' + w.text); ok(w.versions.some(v => v.text === 'Typed a moment ago'), 'and what was typed is a version too');
    /* the page is closed before the pause that saves */
    x.go('write/0'); x.$('#t-w-b').value = 'Closed at once'; x.$('#t-w-b').oninput(); x.w.dispatchEvent(new x.w.Event('pagehide')); ok(/Closed at once/.test(x.w.localStorage.getItem('miftah.v1')), 'closing the app keeps the last words');
    ok(!x.errors.length, 'essays: ' + x.errors[0]);
  });

  /* 2, 3 ---- what is a record, and what is a lost one */
  await part('records', async () => {
    const R = open().A.Record, good = J(family({ savedAt: 50, data: { a: { led: [] } } })), spares = () => [() => good];
    for (const [n, t] of [['an empty file', ''], ['a file of spaces', '  \n'], ['the word null', 'null'], ['a file of zeros', '\u0000\u0000\u0000']]) {
      let g = R.choose([t, null], spares); ok(g.state && g.state.profiles.length === 2 && g.note, n + ': the daily copy is opened'); g = R.choose([t, null], () => []); ok(!g.state && g.hold === 'lost', n + ' with no copy: nothing is started over it');
      g = R.choose([t, good], () => []); ok(g.state && g.state.profiles.length === 2, n + ': the page’s own copy is opened');
    }
    let g = R.choose([null, null], spares); ok(!g.state && !g.hold, 'no file at all is a new family');
    ok(R.choose(['', '{broken'], () => []).aside === '{broken', 'the copy with something in it is the one put aside');
    const bare = clone(family()); delete bare.data; g = R.choose([J(Object.assign(bare, { savedAt: 60 })), null], spares, (p, s) => ({ joined: 1, profiles: s.profiles, data: s.data })); ok(g.aside && g.note, 'learners with all their work missing is a damaged record');
    ok(R.check(clone(family())).faults.length === 0 && R.check({ profiles: [], savedAt: 1 }).faults.length === 0, 'a family that has just begun is not');
  });

  /* 4 ---- a parent writes back while the child changes their mind */
  await part('sharing', async () => {
    const M = open().A.Sync.merge, one = w => family({ data: { a: { work: [Object.assign({ id: 'w1', title: 'T', text: 'x', plan: '', t: 100 }, w)] }, b: {} } });
    const both = (p, q, f, n) => [[p, q], [q, p]].forEach(([m, o], i) => { const w = M(clone(one(m)), clone(one(o))).S.data.a.work[0]; ok(f(w), n + (i ? ' (the other way)' : '') + ': ' + J(w)); });
    both({ shared: false, sharedAt: 300 }, { shared: true, sharedAt: 200, mark: 'Good', markAt: 400 }, w => !w.shared && w.mark === 'Good', 'a reply never opens what was made private');
    both({ text: 'new words', t: 500, shared: true, sharedAt: 200 }, { shared: true, sharedAt: 200, mark: 'Good', markAt: 600 }, w => w.text === 'new words' && w.mark === 'Good', 'nor puts old writing back');
    both({ text: 'one', plan: 'plan one', t: 500 }, { text: 'two', plan: 'plan two', t: 600 }, w => w.text === 'two' && w.versions.some(v => v.text === 'one' && v.plan === 'plan one'), 'the other draft is kept with its plan');
    /* and the page writes those times */
    const x = open({ data: { a: { work: [{ id: 'w1', title: 'T', text: 'x', plan: '', t: 100, shared: true }] }, b: {} } }), w = () => x.A.D('a').work[0]; grown(x, 'marking/a'); const ta = x.$('[data-mark]'); ta.value = 'Well done'; x.$('[data-mark-save]').click(); ok(w().mark === 'Well done' && w().t === 100 && w().markAt >= T0, 'a reply does not date the writing');
    x.go('write/0'); x.$('[data-a="t-w-share"]').click(); ok(w().shared === false && w().sharedAt >= T0 && w().t === 100, 'nor does sharing');
  });

  /* 5 ---- rubbed out on one device */
  await part('ink', async () => {
    const x = open(), { A, w } = x, M = A.Sync.merge, sh = o => Object.assign({ id: 's1', kind: 'practice-math', t: 5, scr: 5, seed: 1 }, o), st = (i, n) => ({ i, c: 'k', w: 2, p: [n, n, n + 40, n] });
    const at = (p, q) => [[p, q], [q, p]].map(([m, o]) => M(family({ data: { a: { sheets: [sh(m)] } } }), family({ data: { a: { sheets: [sh(o)] } } })).S.data.a.sheets[0]);
    const A1 = st('a1', 10), B1 = st('b1', 20), C1 = st('c1', 30), names = s => (s.ink[0] || []).map(q => q.i).join();
    ok(at({ ink: { 0: [A1] }, rub: { b1: 1 } }, { ink: { 0: [A1, B1] } }).every(s => names(s) === 'a1'), 'what was rubbed out stays rubbed out');
    ok(at({ ink: { 0: [A1, C1] } }, { ink: { 0: [A1, B1] } }).every(s => names(s) === 'a1,b1,c1'), 'and what each device wrote is kept');
    const old = { c: 'k', w: 2, p: [1, 2, 3, 4] }; ok(at({ ink: { 0: [] }, rub: { [A.Sync.strokeId ? A.Sync.strokeId(old) : '']: 1 } }, { ink: { 0: [old] } }).every(s => !s.ink[0].length), 'writing from before strokes had names can be rubbed out too');
    /* on the page itself: write, rub out, undo */
    const res = w.Print.make('practice-math', 'a', 7) || w.Print.make(w.Print.available('a').find(k => w.Print.canScreen(k.id)).id, 'a', 7), sheet = w.Print.toScreen(res, 'a'); x.go('sheet/' + sheet.id);
    const cv = x.$('.ink-cv'); cv.getBoundingClientRect = () => ({ left: 0, top: 0, width: 1000, height: 1400 }); cv.setPointerCapture = () => { };
    const ev = (n, X, Y) => { const e = new x.w.MouseEvent(n, { clientX: X, clientY: Y, bubbles: true }); cv.dispatchEvent(e); }, draw = Y => { ev('pointerdown', 100, Y); ev('pointermove', 160, Y); ev('pointerup', 160, Y); };
    draw(100); draw(300); const l = () => sheet.ink[0]; ok(l().length === 2 && l()[0].i && l()[0].i < l()[1].i, 'each stroke has a name, in order'); const gone = l()[0].i;
    x.$('[data-t=erase]').click(); draw(100); ok(l().length === 1 && sheet.rub[gone], 'a rubbed-out stroke is remembered');
    const before = clone(A.S); x.$('[data-t=undo]').click(); ok(l().length === 2 && l().every(s => !sheet.rub[s.i]), 'undo brings it back under a new name');
    const back = M(clone(A.S), before).S.data.a.sheets[0]; ok(back.ink[0].length === 2, 'and it is still there after joining: ' + back.ink[0].length); ok(!x.errors.length, 'ink: ' + x.errors[0]);
  });

  /* 6 ---- a course with a lesson that is not one */
  await part('courses', async () => {
    const good = { n: 1, title: 'One', words: [['book', 'كتاب'], ['pen', 'قلم']], sents: [], grammar: [], qs: [] };
    for (const [n, bad] of Object.entries({ 'sentences that are a word': { n: 2, words: [['a', 'b']], sents: 'x' }, 'no parts': { n: 2, qs: [['q', 'a']] }, 'lines that are not lines': { n: 2, words: [7, null, {}, ['ok', 'fine']], sents: [null], qs: [['only a question']] }, 'an empty lesson': {} })) {
      const x = open({ books: [{ id: 'c1', name: 'Course', room: 'arabic', y: 3, kind: 'other', lessons: [good, bad] }], savedAt: 5 }); x.go('home');
      ok(x.w.C.skill('bk.c1.1') && x.A.S.profiles.length === 2 && !x.$('.errbox') && !x.errors.length, n + ': the family opens, with the good lesson ' + String(x.errors[0]).slice(0, 120));
      const sk = x.w.C.skill('bk.c1.2'); if (sk) for (let i = 0; i < 6; i++) sk.solo(x.A.rng(i));
      /* adopted from another device unchecked, it still cannot stop the app */
      let threw = ''; try { x.A.adopt(Object.assign(clone(x.A.S), { books: [{ id: 'c2', name: 'C', room: 'arabic', lessons: [bad, Object.assign({}, good, { n: 3 })] }] })); } catch (e) { threw = String(e); } ok(!threw && x.w.C.skill('bk.c2.3'), n + ', joined: ' + threw);
    }
  });

  /* 8 ---- put back, then removed again, on a clock that is behind */
  await part('removal', async () => {
    const x = open({ deletedProfiles: { b: T0 + 9e5 }, keptProfiles: { b: T0 + 9e5 + 1 } }), A = x.A, other = clone(A.S); grown(x, 'parent/b/set'); const b = x.$('#del-c'); b.click(); b.click();
    ok(!A.S.profiles.some(p => p.id === 'b'), 'removed'); ok(!A.Sync.merge(clone(A.S), other).S.profiles.some(p => p.id === 'b') && !A.Sync.merge(other, clone(A.S)).S.profiles.some(p => p.id === 'b'), 'and does not come back from the other device');
  });

  /* 9 ---- a subject switched off on the other device */
  await part('plan', async () => {
    const x = open({ profiles: [kid('a', 'Amina', 2017), kid('b', 'Bilal', 2010)] }), { A, w } = x, room = s => s.t === 'lesson' && w.C.skill(s.s).room, pl = w.Plan.today('a'), rooms = [...new Set(pl.stops.map(room).filter(Boolean))]; ok(rooms.length > 1, 'a day with lessons in it: ' + rooms);
    pl.stops.find(s => room(s) === rooms[0]).done = true; A.saveNow(); const other = clone(A.S); other.profiles[0].off = { [rooms[1]]: true }; other.profiles[0].ed = { ['off.' + rooms[1]]: T0 + 5e3 };
    A.adopt(A.Sync.merge(A.S, other).S); const now = w.Plan.today('a').stops; ok(!now.some(s => room(s) === rooms[1]), 'the subject leaves today’s plan'); ok(now.some(s => s.done && room(s) === rooms[0]), 'and what was done is still done');
    const again = J(w.Plan.today('a')); ok(J(w.Plan.today('a')) === again, 'then the day stands');
  });

  /* 10, 11, 12 ---- what is said about saving, a print that never happened, and marking by ear */
  await part('marking', async () => {
    const x = open(), { A, w } = x; const res = w.Print.make('practice-math', 'a', 9), code = res.code; w.Print.keep(res, 'a'); ok(res.q && res.q.length > 1, 'a sheet to mark');
    grown(x, 'parent/a/mark/' + code); const m = x.$$('.mk'); ok(m.every(b => b.getAttribute('role') === 'checkbox' && b.getAttribute('aria-checked') === 'true'), 'each answer says it is marked right'); m[0].click(); ok(m[0].getAttribute('aria-checked') === 'false' && m[1].getAttribute('aria-checked') === 'true', 'and the one marked wrong says so');
    grown(x, 'parent/a/today'); const skip = x.$('[data-sskip="' + code + '"]'); ok(skip, 'a sheet that was not printed can be put away'); skip && skip.click(); const s = A.D('a').sheets[0]; ok(!w.Print.waiting(s) && !x.$('[data-sskip="' + code + '"]'), 'and stops waiting'); x.w.__t += 1000; w.Print.keep(res, 'a'); ok(w.Print.waiting(s), 'printed after all, it waits again');
    /* the disk is full */
    x.said.length = 0; let last = null; w.MIFTAH_DESKTOP = true; w.AndroidBridge = { saveState: (j, n) => { last = n; return true; } }; x.go('parent/a/mark/' + code); x.$('#mk-go').click(); ok(!x.said.includes('Saved'), 'nothing is said before the save is done'); w.__native.onStateSaved(last, false); ok(!x.said.includes('Saved') && x.said.some(t => /not saved/i.test(t)), 'and a save that failed is not called saved: ' + x.said);
  });

  /* 13 ---- twenty minutes, with the tablet asleep for most of them */
  await part('paper', async () => {
    const x = open(), { A, w } = x, d = A.D('a'), sk = w.C.rooms.math.units.flatMap(u => u.skills).filter(s => s.review && s.band <= 3).slice(0, 8); sk.forEach(s => { d.keys[s.id] = Object.assign(w.M.blank(), { forged: T0 - 9e8, first: T0 - 9e8, lastOk: T0 - 9e8, h: 5 }); });
    x.go('paper/math'); x.$('#t-paper-go').click(); ok(/^20:00/.test(x.$('.pclock').textContent), 'it starts at twenty'); w.__t += 15 * 60000; x.d.dispatchEvent(new w.Event('visibilitychange')); ok(/^5:00/.test(x.$('.pclock').textContent), 'fifteen minutes asleep are fifteen minutes: ' + x.$('.pclock').textContent);
    w.__t += 6 * 60000; x.d.dispatchEvent(new w.Event('visibilitychange')); ok(x.$('.t-res') && (d.papers || []).length === 1 && d.papers[0].s === 1200, 'and it ends at twenty'); ok(!x.errors.length, 'paper: ' + x.errors[0]);
  });

  /* ---- a build that could not check for updates, and blamed GitHub (27 December) */
  await part('updates', async () => {
    const fs = require('fs'), path = require('path'), crypto = require('crypto'), at = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8'), key = at('tools/update-public-key.txt').trim();
    ok(crypto.createPublicKey({ key: Buffer.from(key, 'base64'), format: 'der', type: 'spki' }).asymmetricKeyDetails.namedCurve === 'prime256v1', 'the public key every build carries is a real one');
    ok(/update-public-key/.test(at('build.sh')) && /update-public-key/.test(at('windows/app/build.rs')), 'and both builds take it from there');
    for (const lang of ['en', 'ar']) {
      const x = open({ lang }), U = x.w.Upd, say = (j, why) => { U.onCheck(j, why); const d = x.d.createElement('div'); d.innerHTML = U.card('x'); return d; };
      const t = ['net', 'sig', 'key'].map(why => say(null, why).querySelector('small').textContent); ok(new Set(t).size === 3 && /GitHub/.test(t[0]) && !/GitHub/.test(t[1] + t[2]), lang + ': each reason is said as it is: ' + t);
      ok(!say(null, 'key').querySelector('[data-upd-act="chk"]') && say(null, 'net').querySelector('[data-upd-act="chk"]'), lang + ': Try again is offered only where it can help');
      ok(U.onCheck(J({ latest: { name: '2.10.0', code: 17 }, current: { name: '2.10.0', code: 17 } })) === undefined && U.state === 'latest', lang + ': the same version is up to date');
    }
  });
  /* ---- a press that said nothing (R11). tools/feedback-check.js presses every button in a real browser; this keeps the rules behind it */
  await part('feedback', async () => {
    for (const lang of ['en', 'ar']) {
      const x = open({ lang, data: { a: {}, b: {} } }), A = x.A, w = x.w, say = () => { const n = x.$('.notice'); return n && !n.hidden ? n.dataset.kind + ':' + x.$('#toast').textContent : ''; };
      const chip = () => { const c = x.$('.fb-say.on'); return c ? c.textContent : ''; }, btn = f => { const b = x.d.createElement('button'); b.onclick = f; x.$('#app').appendChild(b); return b; };
      A.dismissNotice(); x.go('keys');
      btn(() => { A.S.sound = !A.S.sound; A.saveNow(); }).click(); await wait(30); ok(chip() === A.T('Saved') && !say(), lang + ': a small choice is answered beside the finger: ' + chip());
      x.$('.fb-say').classList.remove('on');
      btn(() => { A.saveSay('Kept'); }).click(); await wait(30); ok(say() === 'ok:Kept' && !chip(), lang + ': and never answered twice: ' + say());
      btn(() => { A.toast('Gone home', 'ok'); x.go('home'); }).click(); await wait(30); ok(say() === 'ok:Gone home', lang + ': a message outlives the page its own press opened: ' + say());
      btn(() => x.go('keys')).click(); await wait(30); ok(!say(), lang + ': and the next press that leaves takes it away');
      const set = w.Storage.prototype.setItem; w.Storage.prototype.setItem = () => { throw Error('full'); };
      btn(() => { A.S.sound = !A.S.sound; A.saveNow(); }).click(); await wait(30); ok(say() === 'bad:' + A.T('Not saved') && !chip(), lang + ': what could not be saved is not ticked: ' + say()); w.Storage.prototype.setItem = set;
      let n = 0; const slow = btn(() => { n++; end = A.busy(slow); }); let end; slow.click(); slow.click(); ok(n === 1 && slow.getAttribute('aria-busy') === 'true', lang + ': a busy button is not pressed twice'); end(); await wait(520); ok(!slow.classList.contains('is-busy'), lang + ': and is ready again');
      const k = 'look:test'; x.go('home'); const h = x.d.createElement('button'); h.dataset.a = 'tu-hide'; h.dataset.k = k; x.$('#app').appendChild(h); h.click(); await wait(30);
      ok(w.Tutor.box().hide[k] && !x.$('.notice-act').hidden, lang + ': a suggestion put away can be brought back'); x.$('.notice-act').click(); ok(!w.Tutor.box().hide[k], lang + ': with Undo');
      ok(!x.errors.length, lang + ' feedback: ' + x.errors[0]);
    }
  });
  T.done(); process.exit(process.exitCode);
})();
