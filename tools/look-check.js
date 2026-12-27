/* The real photographs: every picture is on file, open, described in both languages, points at something inside its frame,
   belongs to lessons that exist, and keeps its place when a lesson is left and reopened. */
const fs = require('fs'), path = require('path');
const { boot, tally } = require('./tutor-kit.js');
const { ok, done } = tally('Look closely');
const root = path.join(__dirname, '..', 'web'), AR = /[\u0600-\u06ff]/;
const kid = age => ({ lang: 'en', theme: 'light', cur: 'c1', profiles: [{ id: 'c1', name: 'A', by: 2026 - age, bm: 1, bk: 1, hue: 'teal' }] });
const b = boot(kid(9), '2026-12-23T09:00:00'), { Look, LOOKSRC, C, A, M, Player, Tutor, document } = b.w;
const files = fs.readdirSync(path.join(root, 'img/look')).map(f => f.replace(/\.webp$/, ''));
ok(Look.LIST.length >= 38 && new Set(Look.LIST.map(p => p.id)).size === Look.LIST.length, 'each picture once');
ok(files.length === Look.LIST.length && files.every(f => Look.BY[f]), 'no picture without words: ' + files.filter(f => !Look.BY[f]));
let bytes = 0;
for (const p of Look.LIST) {
  const m = LOOKSRC[p.id], f = path.join(root, 'img/look', p.id + '.webp'); bytes += fs.statSync(f).size;
  ok(m && /^(public domain|cc0|pdm)/i.test(m.lic) && m.by && /^https:/.test(m.page), 'source and licence ' + p.id);
  ok(m.w >= 700 && Math.abs(m.w / m.h) > .4, 'large enough to look into ' + p.id);
  ok(Look.GROUPS.some(g => g[0] === p.g) && p.b >= 0 && p.b <= 4, 'group and age ' + p.id);
  const pairs = [p.t, p.alt, p.ask, p.q, p.a, p.go].concat(...p.parts.map(x => [x[2], x[3]]));
  pairs.forEach(t => ok(t.length === 2 && t[0].trim() && AR.test(t[1]) && !/—| – /.test(t.join('')), 'both languages ' + p.id + ': ' + t[0]));
  ok(p.parts.length >= 3 && p.parts.length <= 6, 'three to six parts ' + p.id);
  p.parts.forEach((x, i) => { ok(x[0] >= 3 && x[0] <= 97 && x[1] >= 3 && x[1] <= 97, 'inside the picture ' + p.id + ' ' + x[2][0]); p.parts.slice(0, i).forEach(y => ok(Math.hypot((x[0] - y[0]) * m.w, (x[1] - y[1]) * m.h) / 100 > m.w * .055, 'points not on top of each other ' + p.id + ': ' + x[2][0] + ' / ' + y[2][0])); });
  p.s.forEach(s => { const k = C.skill(s); ok(k, 'lesson exists ' + p.id + ' ' + s); if (k) ok(k.band >= Math.min(p.b, 1) && k.band >= p.b - 1, 'not above its lesson ' + p.id + ' ' + s); });
}
ok(bytes < 6.5e6, 'light enough to carry: ' + bytes);
/* in a lesson: one picture, after meeting the idea, and the same place on return */
for (const p of Look.LIST) for (const s of p.s) {
  const sk = C.skill(s), steps = Player.compose(sk, A.rng(15)), at = steps.findIndex(x => x.k === 'look'), n = steps.filter(x => x.k === 'look').length;
  ok(n === 1, 'one picture in ' + s + ': ' + n); if (at < 0) continue;
  ok(steps[at].ph === 'meet' && !steps.slice(0, at).some(x => ['try', 'solo', 'name'].includes(x.ph)), 'after meeting, before practice ' + s);
  const again = Player.compose(sk, A.rng(15), { applied: true, casework: true, full: true, book: true, recall: steps[0].ph === 'recall' ? steps[0].skill : null, look: steps[at].pic });
  ok(JSON.stringify(again.map(x => [x.ph, x.k])) === JSON.stringify(steps.map(x => [x.ph, x.k])), 'the same steps on return ' + s);
  ok(!Player.compose(sk, A.rng(15), { applied: true, casework: true, recall: null }).some(x => x.k === 'look'), 'a lesson saved before pictures keeps its own steps ' + s);
}
Look.LIST.forEach(p => Look.mark(p.id)); ok(!Player.compose(C.skill('s6.cells'), A.rng(1)).some(x => x.k === 'look'), 'a picture they have met is not repeated');
/* by hand, from noticing to the end, at three ages and in both languages */
for (const age of [3, 6, 14]) for (const lang of ['en', 'ar']) {
  const c = boot(Object.assign(kid(age), { lang }), '2026-12-23T09:00:00'), d = c.w.document; let fin = 0;
  for (const p of c.w.Look.mine()) {
    const el = d.createElement('div'); d.body.appendChild(el); fin = 0; const off = c.w.Look.mount(el, p.id, { done: () => fin++ }), go = () => el.querySelector('.lk-go').click();
    go(); const dots = [...el.querySelectorAll('.lk-dot')]; ok(dots.length === p.parts.length && dots.every(x => x.getAttribute('aria-label')), 'named points ' + p.id); dots.forEach(x => x.click()); ok(el.querySelector('.lk-part b').textContent.trim(), 'a part speaks ' + p.id);
    go(); if (age > 3) { ok(!el.querySelector('.lk-dot').textContent, 'names hidden ' + p.id); go(); go(); ok(el.querySelector('.lk-a').textContent && el.querySelector('.lk-near').textContent, 'an answer and something near ' + p.id); }
    ok(fin === 1 && c.w.Look.seen(p.id), 'finished once ' + p.id + ' ' + age + lang); off(); el.remove();
  }
  ok(c.w.A.stage() === (age < 5 ? 0 : age < 8 ? 1 : 3), 'the stage meant ' + age);
  c.go('cabinet'); ok(d.querySelectorAll('.lk-grid a').length === c.w.Look.mine().length, 'the cabinet holds them all ' + age); ok(!/CC0|public domain/i.test(d.body.textContent), 'no licence words in a child’s page');
  if (age === 3) { c.go('home'); ok(d.querySelector('.lk-door'), 'the youngest have a way in'); }
  ok(!c.errors.length, 'no errors ' + age + lang + ' ' + c.errors[0]); c.w.close();
}
b.w.close(); done();
