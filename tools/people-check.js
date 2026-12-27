/* Three things a family meets often: the next verse after the last was cut short, a child's age as the years turn, and a page shown to a parent a second time.
   node tools/people-check.js */
const { boot, tally } = require('./tutor-kit'), T = tally('people'), ok = T.ok, J = JSON.stringify;
const kid = o => Object.assign({ id: 'c1', name: 'Amina', by: 2020, bm: 1, g: 'f', hue: 'teal', since: '2026-10-03' }, o);
const open = (o, iso, more) => boot(Object.assign({ v: 2, lang: 'en', cur: 'c1', profiles: [kid(o)], data: {} }, more), iso || '2026-12-26T09:00:00');
/* a parent's page asks for a sum first, and asks again after a child's page */
function grown(x, h) { x.go(h); const p = x.w.document.querySelector('.gate p'); if (!p) return; const n = p.textContent.split('+').map(v => parseInt(v.replace(/[٠-٩]/g, c => '٠١٢٣٤٥٦٧٨٩'.indexOf(c)).replace(/^\D+/, ''))); const b = [...x.w.document.querySelectorAll('.numopt')].find(q => +q.dataset.v === n[0] + n[1]); b.click(); if (!x.A.grownOpen()) throw new Error('gate'); x.go(h); }
const settle = () => new Promise(r => setImmediate(() => setImmediate(r)));
(async () => {
  /* ---- one recording after another ---- */
  let b = open(); const V = b.w.Voice, made = [], said = {}; b.w.Voice.available = () => true; b.w.MIFTAH_NO_AUDIO = false;
  b.w.Audio = function (url) { const a = this; a.url = url; a.play = () => new Promise((y, n) => { a.fail = n; }); a.pause = () => { a.paused = 1; }; a.removeAttribute = () => { }; made.push(a); };
  const play = n => { V.play(n).then(v => { said[n] = v; }); return made[made.length - 1]; };
  let one = play('a'), two = play('b'); await settle(); ok(said.a === false && one.paused, 'a recording that is replaced stops, and says so');
  one.fail(new Error('AbortError')); await settle(); ok(!('b' in said), 'its late failure is not the next one’s');
  two.onended(); await settle(); ok(said.b === true, 'and the next one finishes well');
  const list = []; for (let i = 0; i < 12; i++) list.push(play('r' + i)); list.slice(0, 11).reverse().forEach(a => { if (a.onerror) a.onerror(); a.fail(new Error('x')); }); await settle();
  ok(!('r11' in said) && list.slice(0, 11).every((a, i) => said['r' + i] === false), 'twelve quick taps: only the last is playing'); V.stop(); await settle(); ok(said.r11 === false, 'stop ends it');
  one = play('again'); one.onended(); one.fail(new Error('late')); await settle(); ok(said.again === true, 'an end, then a failure, is an end'); const nul = play('n'); nul.onerror(); await settle(); ok(said.n === false, 'a real failure is still reported'); V.stop();
  /* a verse run: tap verse 1, then verse 2 at once, and both verses after it are still heard */
  const run = []; let live = 0; const go = async from => { const my = ++live; for (let a = from; a < from + 3; a++) { run.push(a); if (!await V.play('v' + a) || my !== live) return; } run.push('end'); };
  go(1); const first = made[made.length - 1]; go(2); first.fail(new Error('late')); for (let i = 0; i < 3; i++) { await settle(); made[made.length - 1].onended(); } await settle(); ok(J(run) === J([1, 2, 3, 4, 'end']), 'a run of verses goes to its end: ' + run);
  /* the phone's own voice, for a letter */
  const calls = []; b.w.AndroidBridge = { speakLangs: () => 'ar', speak: (...x) => { calls.push(x); }, speakStop: () => { }, voiceList: () => '[]', saveState: () => true }; V.refreshLangs();
  V.device('باء', 'ar').then(v => { said.x = v; }); V.device('تاء', 'ar').then(v => { said.y = v; }); await settle(); ok(said.x === false && calls.length === 2 && calls[0][3] !== calls[1][3], 'each word spoken has its own number', J(calls));
  b.w.__native.onSpeakEnd(calls[0][3]); await settle(); ok(!('y' in said), 'the end of the first word is not the end of the second'); b.w.__native.onSpeakEnd(calls[1][3]); await settle(); ok(said.y === true, 'its own end is'); ok(!b.errors.length, b.errors[0]);

  /* ---- age ---- */
  const at = (o, iso) => { const x = open(o, iso); return [x.A.age(x.A.P()), x.A.stage()]; };
  ok(J(at({ by: 2015, since: '2026-12-26' })) === '[11,2]' && J(at({ by: 2015, since: '2026-12-26' }, '2027-01-01T09:00:00')) === '[11,2]', 'added in December at eleven: still eleven on New Year’s Day');
  ok(J(at({ by: 2015, since: '2026-12-26' }, '2027-11-30T09:00:00')) === '[11,2]' && J(at({ by: 2015, since: '2026-12-26' }, '2027-12-01T09:00:00')) === '[12,3]', 'and twelve a year later');
  ok(at({ by: 2015, bm: 6, bk: 1 }, '2027-05-31T09:00:00')[0] === 11 && at({ by: 2015, bm: 6, bk: 1 }, '2027-06-01T09:00:00')[0] === 12, 'a month a parent gave is kept to');
  ok(at({ by: 2015, bm: 1, bk: 1 }, '2027-01-01T09:00:00')[0] === 12, 'a January child does grow in January'); ok(at({ by: 2015, bm: 3, since: undefined }, '2027-02-01T09:00:00')[0] === 11 && at({ by: 2015, bm: undefined, since: undefined })[0] === 11, 'and records without either date still have an age');
  for (let m = 1; m <= 12; m++) for (const now of ['2026-01-10', '2026-06-30', '2026-12-26']) for (const a of [2, 6, 11, 18]) { const x = b; x.w.__t = new Date(now + 'T09:00:00').getTime(); const p = Object.assign(kid(), x.A.born(a, m)); if (x.A.age(p) !== a || p.bm !== m) ok(0, 'born ' + a + ' ' + m + ' ' + now); const q = Object.assign(kid(), x.A.born(a, 0)); if (x.A.age(q) !== a || q.bk !== 2) ok(0, 'born ' + a + ' unknown ' + now); }
  /* the form */
  const form = (o, iso, f) => { const x = open(o, iso); grown(x, 'parent/c1/set'); const $ = s => x.w.document.querySelector(s); f($); $('#f-go').onclick(); return { p: x.A.profile('c1'), x, $ }; };
  let r = form({ by: 2015, stage: 4 }, 0, $ => { $('#f-n').value = 'Aminah'; }); ok(r.p.name === 'Aminah' && r.p.stage === 4 && r.p.by === 2015 && !r.p.bk, 'a new name changes the name alone', J(r.p));
  r = form({ by: 2015, since: '2026-02-01' }, '2027-01-05T09:00:00', $ => { ok($('[data-age="11"]').classList.contains('on'), 'the form shows the age they are'); }); ok(r.p.by === 2015 && r.x.A.age(r.p) === 11, 'and saving it untouched leaves it so');
  r = form({ by: 2015, stage: 4 }, 0, $ => { $('[data-age="9"]').onclick(); }); ok(r.x.A.age(r.p) === 9 && r.p.stage == null && r.x.A.stage(r.p) === 2, 'a new age sets the stage again');
  r = form({ by: 2015, stage: 1 }, 0, $ => { $('#f-m').value = '4'; }); ok(r.p.bm === 4 && r.p.bk === 1 && r.p.stage === 1 && r.x.A.age(r.p) === 11, 'a month alone keeps the age and the stage', J(r.p));
  grown(r.x, 'parent/c1/set'); ok(r.$('#f-m').value === '4' && r.$('[data-st="1"]').getAttribute('aria-pressed') === 'true', 'and is there next time'); r.$('[data-st=""]').onclick(); ok(r.x.A.profile('c1').stage === undefined && r.x.A.stage() === 2 && r.$('[data-st=""]').classList.contains('on'), 'the stage can follow the age again');
  r = form({ by: 2005 }, 0, $ => { $('#f-n').value = 'B'; }); ok(r.p.by === 2005, 'a name saved for someone past eighteen does not make them younger');
  /* told, once, when a stage changes by itself */
  const up = (o, iso) => { const x = open(o, iso); return { x, n: x.A.needs(x.A.P()).filter(n => n.k === 'stage')[0] }; };
  let u = up({ by: 2015, since: '2026-01-05' }, '2027-01-06T09:00:00'); ok(u.n && u.n.up.was === 2 && u.n.up.now === 3 && /Builders/.test(u.n.t) && /12/.test(u.n.sub), 'a parent hears that the stage has changed');
  grown(u.x, 'parent/c1/today'); const btn = a => u.x.w.document.querySelector('[data-a="' + a + '"]'); ok(btn('stage-ok') && btn('stage-keep') && /Seekers/.test(btn('stage-keep').textContent), 'with both answers beside it'); u.x.A.acts['stage-keep'](btn('stage-keep')); ok(u.x.A.stage() === 2 && !btn('stage-ok'), 'staying is one tap');
  u = up({ by: 2015, since: '2026-01-05' }, '2027-01-06T09:00:00'); grown(u.x, 'parent/c1/today'); u.x.A.acts['stage-ok'](btn('stage-ok')); ok(u.x.A.stage() === 3 && !btn('stage-ok'), 'and so is moving on'); u.x.w.eval('window.__t+=864e5'); ok(!u.x.A.movedUp(u.x.A.P()), 'asked once');
  ok(!up({ by: 2015, since: '2026-12-26' }, '2027-01-02T09:00:00').n && !up({ by: 2015, since: '2026-01-05', stage: 3 }, '2027-01-06T09:00:00').n && !up({ by: 2015, since: '2026-01-05' }, '2027-03-20T09:00:00').n, 'not for someone new, a stage a parent chose, or long after');
  u = open({ by: 2015, since: '2026-01-05' }, '2027-01-06T09:00:00', { lang: 'ar' }); grown(u, 'parent/c1/today'); const arr = u.w.document.querySelector('.gu-needs').textContent; ok(/البناة/.test(arr) && !/Builders|undefined/.test(arr), 'in Arabic too');
  /* the year and the month cross to the other device together */
  const X = open({ since: '2026-01-05' }), Y = open({ since: '2026-01-05' }), send = (f, t) => { f.A.saveNow(); t.A.saveNow(); t.A.adopt(t.A.Sync.merge(t.A.S, JSON.parse(J(f.A.Sync.recordOut()))).S); };
  Object.assign(X.A.profile('c1'), X.A.born(9, 0)); X.A.saveNow(); Y.w.__t += 5e4; const by9 = X.A.profile('c1').by; Object.assign(Y.A.profile('c1'), Y.A.born(6, 1)); Y.A.saveNow(); send(X, Y); send(Y, X);
  const bx = X.A.profile('c1'), byy = Y.A.profile('c1'); ok([bx, byy].every(p => p.by === 2020 && p.bm === 1 && p.bk === 1) && by9 === 2017, 'one device’s answer about birth stands whole', J([bx.by, bx.bm, bx.bk, byy.by, byy.bm, byy.bk]));
  /* two profiles of one child, a year apart in how each was worked out */
  const M = boot({ v: 2, lang: 'en', cur: 'c1', profiles: [kid({ by: 2017, bm: 12, bk: 2 }), kid({ id: 'c2', by: 2018, bm: 1, since: '2026-01-05' }), kid({ id: 'c3', by: 2012 })], data: {} }, '2026-12-26T09:00:00'); grown(M, 'parent/c1/today'); M.A.acts['fam-match']({ dataset: { id: 'c1' } }); const sh = (M.w.document.querySelector('.sheet') || {}).textContent || ''; ok(/age 9/.test(sh) && /added 5 January 2026/.test(sh) && !/age 14/.test(sh), 'two profiles of one child are found, and told apart: ' + sh.slice(0, 160));

  /* ---- a page shown again ---- */
  const pg = open({ by: 2016 }), Book = pg.w.Book, A = pg.A, id = Book.own().find(s => A.w !== 0 && pg.w.C.skill(s) && Book.first(s)), page = Book.first(id).id, key = id + '~' + page, tick = n => { pg.w.__t += n || 6e4; }, $ = s => pg.w.document.querySelector(s);
  const d = A.D('c1').wb = {}; d[key] = { s: ['b8:1,1,2,2'], x: [], t: pg.w.__t - 1e6, vv: {} }; const P = () => A.D('c1').wb[key], ask = () => $('[data-k="ask"]');
  const child = () => { pg.go('book/' + id + '/' + page); return ask(); }, parent = () => grown(pg, 'parent/c1/book/' + id + '/' + page), write = () => { tick(); P().s.push('b8:' + pg.w.__t % 900 + ',5,6,6'); const v = P(), t = A.now().getTime(); Book._two.wrote(v); void t; }, wait = () => Book.waiting('c1').length;
  ok(/Show parent/.test(child().textContent) && !ask().disabled && wait() === 0, 'nothing is shown until the child shows it'); const t0 = P().t; ask().click(); ok(wait() === 1 && /Shared/.test(ask().textContent) && ask().disabled && P().t === t0, 'shown, and showing is not writing');
  write(); child(); ok(wait() === 1 && /Shared/.test(ask().textContent) && ask().disabled, 'writing more before the parent looks asks nothing new');
  tick(); parent(); ok(wait() === 0 && P().pv === P().t && !$('.bk-again'), 'the parent looks'); child(); ok(/Seen/.test(ask().textContent) && ask().disabled, 'and the child can see that they did');
  write(); child(); ok(/Show again/.test(ask().textContent) && !ask().disabled && wait() === 0, 'a change can be shown again, and tells nobody by itself');
  tick(); ask().click(); ok(wait() === 1 && /Shared/.test(ask().textContent), 'shown again'); grown(pg, 'parent/c1/today'); ok(/Corrected page to look at again/.test(($('.gu-needs') || {}).textContent || ''), 'the parent is told it is a corrected page');
  tick(); parent(); ok($('.bk-again') && wait() === 0, 'and so does the page'); $('.bk-note input').value = 'Better'; tick(); $('.bk-note').onsubmit({ preventDefault() { } }); child(); ok(/Seen/.test(ask().textContent) && /Better/.test($('.bk-back').textContent), 'a note back closes it'); write(); child(); ok(!ask().disabled, 'until it changes once more');
  P().ask = 5; P().pseen = 6; P().mt = 8; P().t = 10; P().vv = {}; delete P().pv; child(); ok(!ask().disabled && /Show again/.test(ask().textContent), 'the audit’s own case, in a record from before this'); P().mt = P().pseen = 9e15; P().t = 9e15 + 1; ask().click(); ok(wait() === 1, 'even when the parent’s clock is far ahead');
  /* over two devices */
  const at2 = d0 => Object.assign({ s: ['b8:1,1,2,2'], x: [], t: 100, vv: { a: 100 } }, d0); let m = Book.merge({ k: at2({ ask: 200 }) }, { k: at2({ ask: 200, pseen: 300, pv: 100 }) }).k; ok(!Book.waits(m) && Book.shown(m) === 'seen' && m.pv === 100, 'what the parent saw on the other device is known here');
  m = Book.merge({ k: at2({ ask: 200, t: 400, vv: { a: 400 }, s: ['b8:1,1,2,2', 'b8:3,3,4,4'] }) }, { k: m }).k; ok(Book.shown(m) === 'again' && m.s.length === 2, 'and so is a change made after it'); Book.show(m); ok(Book.waits(Book.merge({ k: at2({ ask: 200, pseen: 300, pv: 100 }) }, { k: m }).k), 'the second showing arrives');
  ok(A.Record.check(JSON.parse(J(A.S))).faults.length === 0 && A.Record.check(JSON.parse(J(A.S))).state.data.c1.wb[key].pv === P().pv, 'and the record is sound with it'); A.S.lang = 'ar'; write(); P().pseen = P().pv = 1; P().mt = 1; P().ask = 1; child(); ok(/أرِها مجددًا/.test(ask().textContent), 'in Arabic too'); ok(!pg.errors.length, pg.errors[0]);
  T.done(); process.exit(process.exitCode);
})().catch(e => { console.log('FAIL ' + e.stack); process.exit(1); });
