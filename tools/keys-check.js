/* My keys with years of work in it: only what is open is drawn, every key is still there, and the way back leads to where the learner was.
   node tools/keys-check.js */
const { boot, tally } = require('./tutor-kit'), T = tally('keys'), ok = T.ok;
const wait = ms => new Promise(r => setTimeout(r, ms));
const kid = { id: 'c1', name: 'Amina', by: 2015, bm: 1, bk: 1, g: 'f', hue: 'teal', since: '2026-10-03' };
function open(n, lang) {
  const x = boot({ v: 2, lang, cur: 'c1', motion: 'off', profiles: [Object.assign({}, kid)], data: {} }, '2026-12-23T09:00:00'), { A, w: { C, M } } = x;
  x.d = x.w.document;
  x.w.Element.prototype.getClientRects = function () { const f = this.closest('details'); return this.isConnected && !(f && !f.open && !this.closest('summary')) ? [{}] : []; };   /* jsdom lays nothing out */
  const d = A.D('c1'), t = A.now().getTime(), all = [];
  C.order.forEach(r => C.rooms[r].units.forEach(u => u.skills.forEach(s => all.push(s.id))));
  all.slice(0, n).forEach((id, i) => { const f = t - (i % 700) * 864e5; d.keys[id] = Object.assign(M.blank(), { first: f, forged: f, h: 1 + i % 200, lastOk: f }); });
  x.one = s => x.d.querySelector(s); x.all = s => Array.from(x.d.querySelectorAll(s));
  return x;
}
(async () => {
  for (const lang of ['en', 'ar']) {
    const x = open(900, lang), { w, A } = x, C = w.C, n = lang + ': '; x.go('home'); x.go('keys'); await wait(60);   /* the address change is heard a moment later */
    const folds = x.all('details[data-keys]'), keysIn = r => C.rooms[r].units.reduce((l, u) => l.concat(u.skills), []).map(s => s.id).filter(k => (A.D().keys[k] || {}).forged);
    ok(folds.length >= 3, n + 'long subjects are folded (' + folds.length + ')');
    ok(folds.every(f => !f.querySelector('.keyt')) && x.all('.keyt').length <= 9 * x.all('.kgroup').length, n + 'nothing hidden is drawn with the page (' + x.all('.keyt').length + ' keys)');
    const box = folds.slice().sort((a, b) => keysIn(b.dataset.keys).length - keysIn(a.dataset.keys).length)[0], id = box.dataset.keys, want = keysIn(id);
    const filled = async () => { for (let i = 0; i < 100 && x.all('details[data-keys="' + id + '"] .keyt').length < want.length - 9; i++) await wait(50); };
    box.querySelector('summary').click();
    ok(box.querySelectorAll('.keyt').length === Math.min(36, want.length - 9), n + 'the first rows are there with the press itself');
    await filled();
    const got = Array.from(box.closest('.kgroup').querySelectorAll('.keyt')).map(e => e.dataset.id), when = got.map(k => A.D().keys[k].forged);
    ok(want.length > 60 && got.length === want.length && new Set(got).size === want.length && want.every(k => got.includes(k)), n + 'then every key, once each (' + got.length + ' of ' + want.length + ')');
    ok(when.every((t, i) => !i || when[i - 1] >= t), n + 'newest first all the way down');
    ok(x.all('details[data-keys]').filter(f => f !== box).every(f => !f.querySelector('.keyt')), n + 'the other subjects stay undrawn');

    /* the same page drawn again, and the page come back to */
    box.open = true; await wait(30);
    const find = k => x.all('details[data-keys="' + id + '"] .keyt').find(e => e.dataset.id === k), last = got[got.length - 1];
    A.rerender(); ok(x.one('details[data-keys="' + id + '"]').open && find(got[12]), n + 'a page drawn again keeps the subject open');
    await filled();
    const tile = find(last), door = w.Fx.door; tile.focus(); w.Fx.door = () => { }; tile.click(); w.Fx.door = door;
    w.location.hash = '#/rooms'; await wait(80); w.location.hash = '#/keys'; await wait(80);
    ok(x.one('details[data-keys="' + id + '"]').open && x.d.activeElement.dataset.id === last, n + 'coming back finds the subject open, at the key that was used');
    x.go('home'); x.go('book'); x.go('keys'); await wait(60);
    ok(x.all('details[data-keys]').every(f => !f.open && !f.querySelector('.keyt')), n + 'a fresh visit starts closed');
    ok(!x.errors.length, n + 'no errors ' + x.errors.slice(0, 2));
  }
  const y = open(5, 'en'); y.go('keys'); ok(!y.one('details[data-keys]') && y.all('.keyt').length === 5, 'a short ring has no folds');
  T.done(); process.exit(process.exitCode || 0);
})().catch(e => { console.error(e); process.exit(1); });
