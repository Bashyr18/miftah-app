/* The release's second file, which holds the written lessons: whole, missing, cut short, from another version, broken half way, incomplete and late.
   A lesson opens only when the whole file is there; otherwise the page says so and the child's place is kept. Runs on a real bundle.
   node tools/pack-check.js [bundle dir]   (with no folder it makes a bundle of its own) */
const fs = require('fs'), os = require('os'), path = require('path'), { spawnSync } = require('child_process');
const { boot, tally } = require('./tutor-kit.js'), T = tally('pack-check'), ok = T.ok;
let dir = process.argv[2] && path.resolve(process.argv[2]), mine = null;
if (!dir) {
  mine = dir = fs.mkdtempSync(path.join(os.tmpdir(), 'miftah-pack-'));
  const py = process.platform === 'win32' ? 'python' : 'python3', r = spawnSync(py, [path.join(__dirname, 'bundle.py'), path.join(__dirname, '../web'), dir], { encoding: 'utf8', env: { ...process.env, PYTHONUTF8: '1' } });
  if (r.status) { console.error(r.stdout + r.stderr); process.exit(1); }
}
const lessons = fs.readFileSync(path.join(dir, 'lessons.js'), 'utf8'), appJs = fs.readFileSync(path.join(dir, 'app.js'), 'utf8');
const want = JSON.parse(/MIFTAH_BUILD=\{id:'\w+',n:(\{[^}]+\})/.exec(appJs)[1]);
const wait = ms => new Promise(r => setTimeout(r, ms)), until = async f => { for (let i = 0; i < 200 && !f(); i++) await wait(50); };
const place = { skill: 's.living', i: 3, t: new Date('2026-12-24T08:55:00').getTime(), full: true, seed: 7, tries: 1 };
function open(limit) {
  const b = boot({ v: 2, lang: 'en', cur: 'c1', profiles: [{ id: 'c1', name: 'A', by: 2016, bm: 1, bk: 1, hue: 'teal' }], data: {} }, '2026-12-24T09:00:00', dir), w = b.w;
  w.MIFTAH_PACK_WAIT = limit || 20000; w.console.error = () => { };
  w.A.D().resume = Object.assign({}, place); w.A.save();
  b.said = () => w.document.querySelector('#app').textContent;
  b.asked = () => [...w.document.querySelectorAll('script[src$="lessons.js"]')];
  b.go('home'); b.at = JSON.stringify(w.A.D().resume); b.kept = () => JSON.stringify(w.A.D().resume) === b.at;
  return b;
}
/* the browser has read the file: run it, then say it was loaded */
const arrive = (b, code) => { const s = b.asked().pop(); try { b.w.eval(code); } catch (e) { } s.onload(); };
const refused = (b, name, why) => {
  ok(!b.w.A.packed && b.w.A.packFailed === why, name + ': refused as "' + why + '", got ' + b.w.A.packFailed);
  ok(/did not open/.test(b.said()) && b.w.document.querySelector('#pack-again'), name + ': the page says so and offers another try');
  ok(b.kept(), name + ': the place in the lesson is kept'); ok(!b.w.document.querySelector('.pl'), name + ': no lesson is shown');
  ['exam/science', 'paper', 'challenge', 'parent/c1/books'].forEach(h => { b.go(h); ok(/did not open|Parents|sum/i.test(b.said()) && !b.w.document.querySelector('.pl'), name + ': ' + h + ' is not made from less'); });
  b.go('quran'); ok(!/did not open/.test(b.said()), name + ': the Qurʾān still opens'); b.go('home'); ok(!/did not open/.test(b.said()), name + ': home still opens');
  b.go('lesson/s.living');
};
(async () => {
  let b = open(); b.w.A.pack(); ok(b.asked().length === 1, 'whole: asked for once'); b.go('lesson/s.living'); ok(!b.w.document.querySelector('.pl'), 'whole: the lesson waits for it');
  arrive(b, lessons); ok(b.w.A.packed && !b.w.A.packFailed, 'whole: taken'); const n = b.w.A.packCount(); ok(JSON.stringify(n) === JSON.stringify(want) && n.lessons > 480, 'whole: everything is there ' + JSON.stringify(n));
  ok(b.w.document.querySelector('.pl'), 'whole: the lesson opens by itself'); const steps = b.w.Player.compose(b.w.C.skill('s.living'), b.w.A.rng(7)); ok(steps.some(s => s.k === 'scene') && steps.length >= 8, 'whole: the lesson as written, ' + steps.length + ' steps');
  arrive(b, lessons); ok(b.w.A.packed && !b.errors.length, 'whole: a second copy changes nothing ' + (b.errors[0] || ''));

  b = open(); b.go('lesson/s.living'); b.asked().pop().onerror(); ok(!b.w.A.packFailed, 'missing: tried again quietly first'); await until(() => b.asked().length === 2); ok(b.asked().length === 2, 'missing: asked for a second time'); b.asked().pop().onerror(); refused(b, 'missing', 'load');
  b.w.document.querySelector('#pack-again').click(); ok(/Getting the lessons ready/.test(b.said()) && b.asked().length === 3, 'missing: "Try again" asks once more'); arrive(b, lessons); ok(b.w.A.packed && b.w.document.querySelector('.pl'), 'missing: and the lesson opens when it comes'); ok(b.w.A.D().resume.skill === 's.living' && b.w.A.D().resume.i === 3, 'missing: at the page where they stopped');

  b = open(); b.go('lesson/s.living'); arrive(b, lessons.slice(0, lessons.length >> 1)); await until(() => b.asked().length === 2); arrive(b, lessons.slice(0, lessons.length >> 1)); refused(b, 'cut short', 'load');
  b = open(); b.go('lesson/s.living'); arrive(b, lessons.replace(/packIn\('\w+'/, "packIn('0000000000000000'")); refused(b, 'another version', 'other'); ok(/install Miftāḥ again/.test(b.said()), 'another version: says what helps'); ok(/Do not remove it first/.test(b.said()), 'another version: and what would erase the record');
  b = open(); b.go('lesson/s.living'); arrive(b, lessons.replace('\n});', ';throw Error("half way")\n});')); refused(b, 'broken', 'broken');
  b = open(); b.go('lesson/s.living'); b.w.MIFTAH_BUILD.n.lessons++; arrive(b, lessons); refused(b, 'incomplete', 'short');
  b = open(6000); b.go('lesson/s.living'); await until(() => /Getting the lessons ready/.test(b.said())); ok(/Getting the lessons ready/.test(b.said()), 'late: the page says it is coming'); await until(() => b.w.A.packFailed); refused(b, 'late', 'slow'); arrive(b, lessons); ok(b.w.A.packed && b.w.document.querySelector('.pl'), 'late: taken when it does come');
  b = open(900); b.go('lesson/s.living'); await wait(100); b.go('home'); arrive(b, lessons); ok(b.w.A.packed && !b.w.document.querySelector('.pl'), 'left while waiting: home stays home');
  b = open(); b.w.A.S.lang = 'ar'; b.go('lesson/s.living'); b.asked().pop().onerror(); await until(() => b.asked().length === 2); b.asked().pop().onerror(); ok(/لم تُفتح الدروس/.test(b.said()) && !/[a-z]{3}/i.test(b.said()), 'Arabic page is all Arabic: ' + b.said());
  if (mine) fs.rmSync(mine, { recursive: true, force: true });
  T.done(); process.exit(process.exitCode || 0);
})().catch(e => { console.error('FAIL', e); process.exit(1); });
