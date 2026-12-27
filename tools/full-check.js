/* The rewritten lessons and their moving pictures. Every stop of every picture is drawn in both languages; every question has one
   right answer and two languages; lessons ask different things; a lesson left open before the rewrite still opens where it was. */
const { boot, tally } = require('./tutor-kit.js');
const T = tally('full-check'), ok = T.ok;
const b = boot({ lang: 'en', cur: 'c1', profiles: [{ id: 'c1', name: 'A', by: 2016, bm: 1, bk: 1, hue: 'teal' }] }, '2026-12-24T09:00:00');
const { A, C, Scene, Full, Player, Casework, ART } = b.w, isAr = /[\u0600-\u06ff]/, hasArt = a => !!(A.art(a, 20) || '').length;
const pair = (t, w) => ok(Array.isArray(t) && t.length === 2 && t[0].trim() && isAr.test(t[1]) && !isAr.test(t[0]) && !/undefined|null/.test(t.join()), w + ' two languages: ' + JSON.stringify(t));
const numeric = t => /^[\d٠-٩.,%½ ]+$/.test(t[0]);
const known = {}; Object.keys(b.w.ART || A.ART || {}).forEach(k => known[k] = 1);
const used = {};
const draw = (id, o, n, w) => ['en', 'ar'].forEach(l => {
  A.S.lang = l; for (let t = 0; t <= n - 1 + 1e-9; t += .25) { let h = ''; try { h = Scene.frame(id, t, o, 1.7); } catch (e) { ok(false, w + ' draws at ' + t + ': ' + e.message); return; } if (/NaN|undefined|Infinity/.test(h)) { ok(false, w + ' has a broken number at ' + t + ' ' + l + ' ' + (h.match(/.{40}(NaN|undefined|Infinity).{20}/) || [''])[0]); return; } }
  ok(true, w); A.S.lang = 'en';
});
/* every kind of question, in the shape the instruments expect */
function question(q, w) {
  pair(q.p, w + ' prompt'); if (q.after) pair(q.after, w + ' after');
  const arts = [], item = (x, z) => { if (!(x.t && numeric(x.t))) pair(x.t, z); if (x.art) arts.push(x.art); };
  if (q.k === 'choice') {
    ok(q.o.filter(x => x.ok).length === 1, w + ' one right answer'); ok(q.o.length >= 3, w + ' three answers');
    [0, 1].forEach(i => ok(new Set(q.o.map(x => x.t[i])).size === q.o.length, w + ' answers differ'));
    q.o.forEach(x => { item(x, w + ' option'); if (!x.ok) { ok(x.why, w + ' says why it is wrong: ' + x.t[0]); if (x.why) pair(x.why, w + ' why'); } });
  } else if (q.k === 'sort') {
    ok(q.bins.length === 2, w + ' bins'); q.bins.forEach(x => item(x, w + ' bin')); q.items.forEach(x => { item(x, w + ' item'); ok(x.b === 0 || x.b === 1, w + ' bin number'); });
    ok(q.items.some(x => !x.b) && q.items.some(x => x.b), w + ' both bins used'); [0, 1].forEach(i => ok(new Set(q.items.map(x => x.t[i])).size === q.items.length, w + ' items differ'));
  } else if (q.k === 'order') { q.items.forEach(x => item(x, w + ' item')); [0, 1].forEach(i => ok(new Set(q.items.map(x => x.t[i])).size === q.items.length, w + ' items differ')); }
  else if (q.k === 'match') { q.pairs.forEach(p => p.forEach(x => item(x, w + ' pair'))); [0, 1].forEach(s => [0, 1].forEach(i => ok(new Set(q.pairs.map(p => p[s].t[i])).size === q.pairs.length, w + ' pairs differ'))); }
  else if (q.k === 'pad') { if (q.eq && /[÷×+−]/.test(q.eq)) { const e = q.eq.replace('?', q.a).replace(/÷/g, '/').replace(/×/g, '*').replace(/−/g, '-').split('='); ok(Math.abs(eval(e[0]) - eval(e[1])) < 1e-9, w + ' sum is right: ' + q.eq + ' ' + q.a); } else ok(Number.isFinite(q.a), w + ' number'); }
  else ok(false, w + ' unknown kind ' + q.k);
  arts.forEach(a => ok(known[a], w + ' drawing exists: ' + a));
}
const steps = (sk, res) => Player.compose(sk, A.rng(7), res);
const sig = s => JSON.stringify([s.k, s.p, s.o && s.o.map(x => x.t), s.items && s.items.map(x => x.t), s.pairs]);
let longest = 0, choices = 0, stops = 0;
Full.ids().concat(Full.shown()).forEach(id => {
  const sk = C.skill(id), f = Full.get(id), st = Full.step(id); if (!ok(sk, 'lesson exists: ' + id)) return;
  ok(Scene.get(st.scene), id + ' picture exists'); used[st.scene] = Math.max(used[st.scene] || 0, st.caps.length); pair(st.p, id + ' picture question'); st.caps.forEach((c, i) => { pair(c, id + ' caption ' + i); ok(c[0].length <= 230 && c[1].length <= 230, id + ' caption ' + i + ' is short enough: ' + c[0].length); }); stops += st.caps.length;
  draw(st.scene, st.o, st.caps.length, id);
  if (st.o.marks) st.o.marks.forEach(m => { if (m[2]) pair(m[2], id + ' place'); ok((m[3] || 0) < st.caps.length, id + ' place appears'); }); if (st.o.routes) st.o.routes.forEach(r => ok(r.to <= st.caps.length - 1 + .02, id + ' route is drawn'));
  if (st.scene === 'robot') ok(st.caps.length === st.o.steps.length + 1, id + ' one line for each step');
  const now = steps(sk), solo = now.filter(s => s.ph === 'solo'), start = now.findIndex(s => s.k === 'scene');
  ok(now.filter(s => s.k === 'scene').length === 1, id + ' has its picture once'); ok(start >= 0 && now.findIndex(s => s.ph === 'solo') > start, id + ' teaches before it asks');
  if (f) {
    ok(f.qs.length >= 3, id + ' three questions'); f.qs.forEach((q, i) => { question(q, id + ' q' + i); ok(q.stop < st.caps.length, id + ' q' + i + ' hint stop'); });
    ok(f.qs.some(q => q.k === 'choice'), id + ' can be printed'); ok(new Set(f.qs.map(q => q.k)).size >= 2, id + ' more than one kind of question');
    ok(new Set(solo.map(sig)).size === solo.length && solo.length >= 3, id + ' asks different things');
    f.qs.filter(q => q.k === 'choice').forEach(q => { choices++; const r = q.o.find(x => x.ok).t[0].length; if (q.o.every(x => x.ok || x.t[0].length < r)) longest++; });
    for (let i = 0; i < 4; i++) { const e = Full.ask(id, i, true); ok(!e.hint && !e.after && !e.show && !e.hintScene && !(e.o || []).some(x => x.why), id + ' gives nothing away in a test'); }
    ok(Casework.probe(sk, A.rng(3), 0).p !== Casework.probe(sk, A.rng(3), 1).p, id + ' placement asks two things');
  }
  /* a place saved before the rewrite: same steps as before, and never the new picture */
  const old = { seed: 7, applied: true, casework: true, recall: null, look: null }, was = steps(sk, old);
  ok(!was.some(s => s.k === 'scene'), id + ' old place keeps the old lesson');
  /* a place saved in the new lesson: exactly the same steps again */
  const again = steps(sk, Object.assign({ full: true, book: true, look: (now.find(s => s.k === 'look') || {}).pic || null, recall: now[0].ph === 'recall' ? now[0].skill : null }, { seed: 7, applied: true, casework: true }));
  ok(again.length === now.length && again.every((s, i) => s.k === now[i].k && s.ph === now[i].ph), id + ' reopens at the same step');
});
Scene.ids().filter(i => i !== 'map').forEach(i => ok(used[i], 'picture is used by a lesson: ' + i));
ok(longest / choices < .5, 'the right answer is not usually the longest: ' + longest + '/' + choices);
/* the question they have just answered is not asked again as "check the work", in any room, and girls are "she" in Arabic */
let repeats = 0, girls = 0, lessons = 0;
A.S.lang = 'ar';
C.list.map(k => typeof k === 'string' ? C.skill(k) : k).forEach(sk => {
  if (!sk || !sk.solo) return; lessons++;
  for (let n = 1; n < 4; n++) {
    let st; try { st = Player.compose(sk, A.rng(n * 97)); } catch (e) { ok(false, sk.id + ' composes: ' + e.message); return; }
    const j = st.find(s => s.lab && s.lab[0] === 'Check the work'); if (!j) continue;
    const seen = st.filter(s => s.ph === 'solo' && s !== j && (s.k === 'choice' || s.k === 'pad') && !s.qHtml && !s.qArt).map(s => (s.k === 'pad' && s.eq && /\d/.test(s.eq) ? A.num(s.eq) : A.L(s.q || s.p)));
    const text = j.qHtml.replace(/<[^>]*>/g, ' '); if (st.filter(s => s.ph === 'solo' && s !== j).some(s => s.k === 'choice' && !s.eq && s.q == null && text.includes(A.num(A.esc(A.L(s.p)))) && s.p[1].length > 24 && (s.o || []).every(x => !x.art))) repeats++;
    if (/^(Huda|Maryam)/.test(j.p[0])) { girls++; ok(/^أجابت .*هل إجابتها صحيحة/.test(j.p[1]), sk.id + ' Arabic says she'); } else ok(/^أجاب .*هل إجابته صحيحة/.test(j.p[1]), sk.id + ' Arabic says he');
  }
});
A.S.lang = 'en';
ok(repeats === 0, 'check-the-work repeats a question: ' + repeats); ok(girls > 20, 'girls are named too: ' + girls);
ok(b.errors.length === 0, 'no page errors: ' + b.errors.slice(0, 2).join(' | '));
console.log(Full.ids().length + ' lessons in full, ' + Full.shown().length + ' with a new picture, ' + stops + ' stops, ' + Scene.ids().length + ' pictures; right answer longest ' + longest + '/' + choices + '; ' + lessons + ' lessons composed');
T.done(); process.exit(process.exitCode);
