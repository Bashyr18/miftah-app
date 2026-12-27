/* The connected tutor: the concept graph is sound, and the tutor reads the record without ever changing it. */
const { boot, tally } = require('./tutor-kit');
const { ok, done } = tally('tutor');
const t = boot({ profiles: [] }, '2026-11-05T09:00:00'), { C } = t.w;

/* every id in the hand-written map is a real lesson */
C.GRAPH_LINES.forEach(line => {
  const at = line.indexOf(':'), id = line.slice(0, at), to = line.slice(at + 1).trim().split(/\s+/);
  ok(C.skill(id), 'graph: no lesson ' + id);
  to.forEach(x => { ok(C.skill(x), `graph: ${id} rests on missing ${x}`); ok(x !== id, 'graph: itself ' + id); });
});
/* no idea rests, however far down, on itself */
const mark = {}, bad = [];
const walk = (id, path) => { if (mark[id] === 2) return; if (mark[id] === 1) { bad.push(path.slice(path.indexOf(id)).concat(id).join(' > ')); return; } mark[id] = 1; (C.GRAPH[id] || []).forEach(n => walk(n, path.concat(id))); mark[id] = 2; };
Object.keys(C.GRAPH).forEach(id => walk(id, []));
ok(!bad.length, 'graph cycles:\n  ' + bad.join('\n  '));
/* an idea never rests on something taught to children two stages older */
Object.keys(C.GRAPH).forEach(id => C.GRAPH[id].forEach(n => ok(C.skill(n).band <= C.skill(id).band, `graph: ${id} (stage ${C.skill(id).band}) rests on later ${n} (stage ${C.skill(n).band})`)));
console.log(Object.keys(C.GRAPH).length + ' lessons connected, ' + Object.values(C.GRAPH).reduce((a, x) => a + x.length, 0) + ' links');
t.w.close();

/* ---------- the engine, on made-up learners ---------- */
const DAY = 86400000, START = '2026-11-05T09:00:00';
const kid = (age, id) => ({ id: id || 'c1', name: 'Amina', by: 2026 - age, bm: 1, bk: 1, g: 'f', hue: 'emerald', since: '2026-09-01' });
function learner(age, iso) {
  const b = boot({ profiles: [kid(age)], cur: 'c1' }, iso || START), w = b.w;
  b.on = days => { w.__t = new Date(START).getTime() + days * DAY; };
  b.did = (s, list) => list.forEach(([day, ok, x]) => { b.on(day); w.M.log(s, Object.assign({ k: 'recall', ok: !!ok }, x || {}), 'c1'); });
  b.learn = (s, day) => { b.on(day); w.M.forge(s, 'c1'); };
  return b;
}
const learnerNeeds = () => { const x = learner(9), T = x.w.Tutor, C2 = x.w.C, bad = C2.list.filter(s => /deen|world|life|think/.test(s.room) && !C2.GRAPH[s.id] && T.under(s.id).length); x.w.close(); return !bad.length; };
{
  const b = learner(10), { w } = b, { Tutor, M, A, Plan } = w, d = A.D('c1');
  /* evidence tiers */
  ok(Tutor.read('m5.sim', 'c1').tier === 'new' && Tutor.read('m5.sim', 'c1').sure === 'none', 'nothing known at the start');
  b.did('m5.sim', [[-20, 1]]); ok(Tutor.read('m5.sim', 'c1').tier === 'try', 'one success is only a try');
  b.did('m5.sim', [[-20, 1], [-20, 1], [-20, 1, { k: 'production' }]]); ok(Tutor.read('m5.sim', 'c1').tier === 'try', 'many successes on one day are still one day');
  b.did('m5.sim', [[-18, 1]]); ok(Tutor.read('m5.sim', 'c1').tier === 'shown', 'another day, made and remembered: shown');
  b.did('m5.sim', [[-1, 1]]); ok(Tutor.read('m5.sim', 'c1').tier === 'kept', 'after two weeks: kept');
  b.did('m5.pct', [[-2, 1, { a: true }], [-2, 1, { a: true }], [-1, 1, { a: true }]]); ok(Tutor.read('m5.pct', 'c1').ok === 0 && Tutor.read('m5.pct', 'c1').tier === 'seen', 'help is never counted as alone');
  b.did('m5.pct', [[-1, 1, { k: 'exposure' }]]); ok(Tutor.read('m5.pct', 'c1').n === 3, 'seeing is not evidence');
  b.on(0);
  /* a hard lesson, with a gap that was seen underneath */
  const under = Tutor.under('m6.fadd'); ok(under.includes('m5.sim'), 'adding fractions rests on equal fractions');
  const c = learner(10), T2 = c.w.Tutor;
  c.learn('m5.sim', -30); c.did('m5.sim', [[-6, 0, { e: 'fraction-size' }], [-5, 0, { e: 'fraction-size' }], [-4, 1]]);
  c.did('m6.fadd', [[-3, 0, { e: 'fraction-size' }], [-2, 0, { e: 'fraction-size' }]]); c.w.M.noteNotYet('m6.fadd', 'c1'); c.w.M.noteNotYet('m6.fadd', 'c1'); c.on(0);
  const tr = T2.trace('m6.fadd', 'c1');
  ok(tr.root === 'm5.sim' && tr.sure === 'seen', 'the gap underneath is named: ' + JSON.stringify([tr.root, tr.sure]));
  ok(T2.patterns('c1')[0] && T2.patterns('c1')[0].e === 'fraction-size' && T2.patterns('c1')[0].skills.length === 2, 'the same slip in two lessons is a pattern');
  const f = T2.findings('c1'); ok(f.length >= 1 && f.length <= 3 && f[0].s === 'm6.fadd' && f[0].root === 'm5.sim', 'a parent hears the same thing');
  const sg = T2.suggest('c1'); ok(sg.some(x => x.kind === 'mend' && x.s === 'm5.sim' && x.from === 'm6.fadd'), 'and the learner is offered it: ' + sg.map(x => x.key));
  ok(JSON.stringify(sg) === JSON.stringify(T2.suggest('c1')), 'the same record gives the same ideas');
  /* no evidence: say so */
  const e = learner(12); e.w.M.noteNotYet('m8.pyth', 'c1'); e.w.M.noteNotYet('m8.pyth', 'c1');
  ok(e.w.Tutor.trace('m8.pyth', 'c1').sure === 'unchecked', 'an unchecked idea is not announced as a gap');
  /* used in later work: known through what rests on it */
  const g = learner(12); g.did(g.w.C.GRAPHUP['m5.sim'][0], [[-9, 1], [-8, 1], [-3, 1], [-2, 1]]); ok(g.w.Tutor.read('m5.sim', 'c1').via && g.w.Tutor.read('m5.sim', 'c1').hold > .6, 'later success speaks for what is underneath');
  /* the bridge goes deeper on a miss, closes on a right answer, and always ends */
  for (const id of ['m6.fadd', 'm9.solveq', 'p9.ohm', 'e.para', 'sci12.protein', 'k9.sort']) for (const mode of ['all', 'none', 'mix']) {
    const br = e.w.Tutor.bridge(id, 'c1'); let q, i = 0; while ((q = e.w.Tutor.bridgeNext(br)) && i < 30) { e.w.Tutor.bridgeAnswer(br, mode === 'all' || (mode === 'mix' && i % 2), 'c1'); i++; }
    ok(i >= 1 && i <= 8, `bridge ${id} ${mode} asked ${i}`);
    const s = e.w.Tutor.bridgeStart(br); ok(mode === 'all' ? !s : !!s, `bridge ${id} ${mode} start`);
    if (mode === 'none' && s) ok(br.gaps.every(x => x.d <= s.d), 'the deepest miss is the place to start');
  }
  ok(learnerNeeds(), 'reading order is not a foundation');
  [b, c, e, g].forEach(x => { ok(!x.errors.length, 'no errors ' + x.errors[0]); x.w.close(); });
}
/* reading never writes to the record or the keys, at any age */
for (const age of [3, 6, 9, 13, 16]) {
  const b = learner(age), { Tutor, C, M, A, Plan } = b.w, st = A.stage(A.P());
  C.list.filter(s => s.band <= st && s.review && !s.hifz && s.room !== 'quran').slice(0, 60).forEach((s, i) => { b.learn(s.id, -40 + i / 2); b.did(s.id, [[-30 + i / 3, i % 3], [-12 + i / 6, 1, { k: 'production' }]]); });
  b.on(0); Plan.today('c1');
  const d = A.D('c1'), was = JSON.stringify([d.led, d.keys, d.notyet, d.pin, d.hifz]), path = JSON.stringify(d.path);
  Tutor.suggest('c1', true).forEach(x => { ok(x.why[0] && x.why[1] && isFinite(x.score) && x.score <= 100, 'idea with its reason ' + x.key); ok(C.skill(x.s).band <= st, 'at their stage ' + x.key); ok(x.room !== 'quran', 'never the Qurʾān'); });
  const three = Tutor.suggest('c1'); ok(three.length <= 3 && new Set(three.map(x => x.s)).size === three.length, 'three different ideas at most');
  if (st > 0) ok(three.length > 0, 'something to offer at ' + age); else ok(!three.length, 'the youngest are led by a person, not by ideas');
  Tutor.findings('c1'); Tutor.strong('c1'); C.list.slice(0, 200).forEach(s => { Tutor.trace(s.id, 'c1'); Tutor.ways(s.id, 'c1'); });
  ok(was === JSON.stringify([d.led, d.keys, d.notyet, d.pin, d.hifz]), 'the record is untouched at ' + age);
  ok(path === JSON.stringify(d.path), 'today is untouched at ' + age);
  if (three[0]) { Tutor.dismiss(three[0].key, 'c1'); ok(!Tutor.suggest('c1', true).some(x => x.key === three[0].key), 'not today means not today'); b.on(1); Plan.today('c1'); ok(true, ''); b.on(0); }
  /* a managed week: a reason each, one a day, and the parent has the last word */
  if (st > 0) {
    Tutor.setMode('week', 'c1'); d.path = null; const wk = Tutor.week('c1'); ok(wk.items.length <= 5 && wk.items.every(x => x.why[0] && x.why[1]), 'a week with reasons at ' + age);
    const pin0 = JSON.stringify(d.pin), day = Plan.today('c1'); ok(JSON.stringify(d.pin) === pin0, 'the family’s own pins are not touched');
    if (wk.items.length && b.w.Flow.dayKind(A.P()) === 'school') { const first = wk.items[0].s; ok(day.stops.some(s => s.s === first || (s.items || []).includes(first)), 'today holds the first of the week at ' + age); Tutor.weekOff(first, 'c1'); ok(!Plan.today('c1').why.some(x => x[0].startsWith('This week: ' + C.skill(first).title[0] + '.')), 'taken off, it is gone at ' + age); }
    Tutor.setMode('plan', 'c1'); ok(!d.tut.week, 'switching it off leaves nothing behind');
  }
  ok(!b.errors.length, 'no errors at ' + age + ' ' + b.errors[0]); b.w.close();
}
done();
