/* The workbook: every page of every lesson is drawn in both languages, at the right age, on screen and on paper; writing survives being
   packed, saved, merged between two devices and reopened; nothing in it is scored. node tools/book-check.js [part of parts] */
const { boot, tally } = require('./tutor-kit.js');
const T = tally('book-check'), ok = T.ok, by = [2023, 2020, 2016, 2013, 2010];
const b = boot({ lang: 'en', cur: 'c0', profiles: by.map((y, i) => ({ id: 'c' + i, name: 'Maryam', by: y, bm: 1, bk: 1, hue: 'teal' })) }, '2026-12-24T09:00:00');
const { A, C, Book, Pen, Player } = b.w, isAr = /[\u0600-\u06ff]/, bad = /NaN|undefined|Infinity|\[object/;
const pair = (t, w) => ok(Array.isArray(t) && t.length === 2 && t[0].trim() && t[1].trim() && (t[0] === t[1] || isAr.test(t[1]) || !/[a-z]{3}/i.test(t[1])), w + ' has both languages: ' + JSON.stringify(t));
const as = i => { A.S.cur = 'c' + i; };
const ids = []; C.order.forEach(r => C.rooms[r].units.forEach(u => u.skills.forEach(s => { if (!s.hifz) ids.push([s.id, Math.max(1, Math.min(4, u.band || 1))]); })));
const [k, n] = (process.argv[2] || '1/1').split('/').map(Number), mine = ids.filter((x, i) => i % n === k - 1);

/* 1. every page */
mine.forEach(([id, st]) => {
  as(st); A.S.lang = 'en'; const seen = {};
  const list = Book.pages(id); ok(list.length > 1 || C.skill(id).room === 'quran', id + ' has a page of its own'); ok(list[list.length - 1].free, id + ' ends with a free page');
  list.forEach(p => { const w = id + '/' + p.id; ok(!seen[p.id], w + ' is there once'); seen[p.id] = 1; pair(p.n, w + ' name'); pair(p.p, w + ' task'); if (p.say) pair(p.say, w + ' answer'); ok(p.h >= 200 && p.h <= 2600, w + ' height ' + p.h); });
  ['en', 'ar'].forEach(l => {
    A.S.lang = l; Book.pages(id).forEach(p => {
      const w = id + '/' + p.id + ' ' + l; let h = '', q = ''; try { h = p.bg(11, {}); if (p.key) q = p.key(11, {}); } catch (e) { ok(false, w + ' draws: ' + e.message); return; }
      ok(!bad.test(h) && !bad.test(q), w + ' has a broken value ' + ((h + q).match(/.{30}(NaN|undefined|Infinity|\[object).{20}/) || [''])[0]);
      if (p.key) ok(q !== h, w + ' answer page shows something the blank page does not');
      /* the same page as words: every question is there, every answer has a place on the paper, and a long one still fits it */
      let q2 = [], said = []; try { q2 = Book.parts(p, {}); said = Book.about(p, {}); } catch (e) { ok(false, w + ' as words: ' + e.message); return; }
      const all = said.join(' ') + q2.map(x => (x.g || '') + x.q + (x.html || '')).join(' '); ok(q2.length && new Set(q2.map(x => x.id)).size === q2.length && q2.every(x => x.q && x.q.trim()) && !bad.test(all) && !/<\/?(div|span|pre|text|svg|b|br)\b|&(amp|lt|gt|quot|#)/.test(said.join(' ') + q2.map(x => x.q).join(' ')) , w + ' reads whole as words: ' + all.slice(0, 160));
      if (!q2[0].more) { ok(q2.every(x => x.x >= 0 && x.x + x.w <= 1001 && x.y >= 0 && x.y + x.h <= p.h + 1 && x.w >= 90 && x.h >= 34), w + ' keeps its answers on the paper ' + JSON.stringify(q2.filter(x => !(x.x >= 0 && x.x + x.w <= 1001 && x.y >= 0 && x.y + x.h <= p.h + 1 && x.w >= 90 && x.h >= 34)).map(x => [x.id, x.x, x.y, x.w, x.h].map(v => v.toFixed ? Math.round(v) : v))[0]));
        ok(q2.every((x, i) => q2.every((y, j) => j <= i || x.x + x.w <= y.x + 2 || y.x + y.w <= x.x + 2 || x.y + x.h <= y.y + 2 || y.y + y.h <= x.y + 2)), w + ' answers do not lie on each other'); }
      else if (!p.free && !/^(own|write)/.test(p.id)) ok(said.length > 0, w + ' says what is on it');
      if (p.id === 'sums') { const nums = (h.replace(/<[^>]+>/g, ' ').match(/[\d٠-٩]+/g) || []).length; ok(q2.length >= 3 && q2.every(x => x.a != null && /[\d٠-٩]/.test(x.q)) && nums >= 3, w + ' gives each sum'); }
      if (l === 'en') { const d = {}; q2.forEach(x => Book.type(p, d, x, 'ok')); ok(d.x.length === q2.length && d.x.every(x => Pen.validText(x)) && q2.every(x => Book.typed(d, x.id) === 'ok') && !bad.test(Book.svg(id, p, d)) && Book.paper(p, d).h === (q2[0].more ? Book.paper(p, d).h : p.h) && Book.paper(p, d).h >= p.h, w + ' takes typed answers'); q2.forEach(x => Book.type(p, d, x, '')); ok(!d.x.length, w + ' lets them go'); }
    });
  });
  A.S.lang = 'en';
});
Book.own().forEach(id => ok(!!C.skill(id), 'a page is written for a lesson that exists: ' + id));

/* 2. writing */
if (k === 1) {
  const pts = []; for (let i = 0; i < 60; i++) pts.push([100 + i * 7, 200 + Math.round(Math.sin(i / 5) * 40), .5]);
  const s = Pen.pack({ t: 'p', c: 'b', w: 9, p: pts }), u = Pen.unpack(s);
  ok(typeof s === 'string' && s.length < 420, 'a stroke is small: ' + (s || '').length); ok(u && u.p.length === pts.length, 'a stroke comes back whole'); ok(u && u.p.every((q, i) => Math.abs(q[0] - pts[i][0]) <= 2 && Math.abs(q[1] - pts[i][1]) <= 2), 'a stroke comes back where it was');
  ok(Pen.valid(s), 'a real stroke is accepted'); ['', 'zz', '<b>', 'pb9 ' + 'x"onload=', null, 5, {}].forEach(x => ok(!Pen.valid(x), 'a damaged stroke is refused: ' + JSON.stringify(x)));
  ok(!/onload|<script/i.test(Pen.svg([s, 'pb9 x"onload=1'])), 'damaged writing cannot carry code');
  const a = { 'm.x~own0': { t: 10, s: ['A'] }, 'm.y~free': { t: 5, s: ['L'], mt: 9, mk: ['R'], back: 'Good' } }, c = { 'm.x~own0': { t: 20, s: ['B'] }, 'm.y~free': { t: 7, s: ['N'] }, 'm.z~free': { t: 1, s: ['Z'] } };
  const m1 = Book.merge(a, c), m2 = Book.merge(c, a); ok(JSON.stringify(m1['m.x~own0'].s) === '["B"]', 'the newest writing is kept'); ok(!!m1['m.z~free'], 'a page from the other device arrives'); ok(m1['m.y~free'].s[0] === 'N' && m1['m.y~free'].alt.back === 'Good' && m1['m.y~free'].alt.s[0] === 'L' && Book.reply(m1['m.y~free']), 'a reply stays with the writing it answers, and newer writing is kept too');
  Object.keys(m1).forEach(x => ok(JSON.stringify(m1[x].s) === JSON.stringify(m2[x].s) && m1[x].back === m2[x].back, 'merging either way gives the same page: ' + x)); ok(JSON.stringify(Book.merge(m1, c)[ 'm.x~own0'].s) === '["B"]', 'merging twice changes nothing');
  /* 3. the page inside the lesson, and a lesson left open before there were pages */
  let withPage = 0; ids.forEach(([id, st]) => { if (Object.keys(C.skill(id)).length && Book.own().indexOf(id) >= 0) { as(st); const sk = C.skill(id), kinds = x => x.map(q => (q.q || q).k), nw = Player.compose(sk, A.rng(3), null), old = Player.compose(sk, A.rng(3), { full: true, casework: true, applied: true, look: true }); const g = x => JSON.stringify(x).match(/"k":"page"/g); if (g(nw)) withPage++; ok(!g(old), id + ' opens an old bookmark without a new step'); } }); ok(withPage > 60, 'lessons with their own page ask for it: ' + withPage);
  /* 4. bound on paper */
  ['en', 'ar'].forEach(l => { A.S.lang = l; as(2); const h = Book.bind(['s2.parts', 'm3.symm', 'k3.steps'].map(x => ({ skill: x, page: Book.pages(x)[0].id, d: {} })), 'c2', { mode: 'new', key: true, cover: true, name: true }); ok(!bad.test(h), 'a bound workbook has no broken value ' + l); const n = c => (h.match(new RegExp('<section class="pp ' + c + '"', 'g')) || []).length; ok(n('bkc') === 1 && n('bkp') === 3 && n('bkw') >= 2 && h.includes('class="bko"') && h.includes('class="bka"') && (h.match(/<article>/g) || []).length === ['s2.parts', 'm3.symm', 'k3.steps'].map(x => Book.page(x, Book.pages(x)[0].id)).filter(g => g.key || g.say).length, 'cover, contents, pages and answers are bound ' + l); }); A.S.lang = 'en';
}
T.done ? T.done() : 0; setTimeout(() => process.exit(process.exitCode || 0), 50);
