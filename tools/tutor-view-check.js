/* The tutor as a family meets it, through the real pages: ideas, a closed door, a say during a lesson, short runs, and what
   the grown-up sees. Made-up learners in a test page only; nothing is written to disk. */
const { boot, tally } = require('./tutor-kit.js');
const { ok, done } = tally('tutor pages');
const START = '2026-11-05T09:00:00';
const wait = ms => new Promise(r => setTimeout(r, ms));
const kid = age => ({ id: 'c1', name: 'Amina', by: 2026 - age, bm: 1, bk: 1, g: 'f', hue: 'emerald', since: '2026-09-01' });
const EASTERN = '٠١٢٣٤٥٦٧٨٩';

async function family(age, lang) {
  const b = boot({ profiles: [kid(age)], cur: 'c1', lang, motion: 'off', sound: false }, START);
  const { w, A } = b, { C, M, Tutor, Plan, Player, document: d } = w, st = A.stage(), tag = ' ' + age + lang;
  const $ = s => d.querySelector(s), $$ = s => [...d.querySelectorAll(s)], at = () => w.location.hash.replace('#/', '');
  const until = async f => { for (let i = 0; i < 60 && !f(); i++) await wait(25); return !!f(); };
  C.list.filter(s => s.band < Math.max(1, st) && s.review && s.room !== 'quran').slice(0, 40).forEach(s => M.forge(s.id, 'c1'));

  /* ideas: at most three, each with a reason, and "not today" is obeyed */
  b.go('home');
  const n = $$('.tu-idea').length;
  ok(n > 0 && n <= 3, 'ideas on the page ' + n + tag);
  ok($$('.tu-why').every(x => x.textContent.trim()) && $$('.tu-x').every(x => x.getAttribute('aria-label')), 'each says why' + tag);
  if (n) {
    const key = $('.tu-x').dataset.k;
    $('.tu-x').click(); await wait(5);
    ok(!$$('.tu-x').some(x => x.dataset.k === key), 'not today' + tag);
  }
  /* the plan is still first: ideas never come before it */
  const first = $('.hs-now') || $('.tnext'), ideas = $('.tu-ideas');
  ok(first && (!ideas || first.compareDocumentPosition(ideas) & 4), 'today comes first' + tag);

  /* a closed door explains itself and can be opened */
  const shut = C.list.find(s => s.band <= st && s.room === 'math' && !C.open(s) && !M.met(s.id) && Tutor.askable(s));
  if (ok(shut, 'a closed door to try' + tag)) {
    const led = A.D().led.length;
    A.acts['room-open']({ dataset: { id: shut.id } });
    const opts = $$('.tu-door .tu-opt');
    ok(opts.length >= 2, 'ways through' + tag);
    const any = opts.filter(o => o.dataset.a === 'tu-open').pop();
    ok(any.dataset.id === shut.id, 'try it anyway' + tag);
    any.click();
    ok(await until(() => at() === 'lesson/' + shut.id), 'the door opens: ' + at() + tag);
    b.go('lesson/' + shut.id);
    ok(await until(() => $('.pl')), 'and the lesson runs' + tag);
    ok(A.D().led.length === led, 'opening it proves nothing' + tag);

    /* a say during the lesson */
    ok($('.pl-way'), 'my way is there' + tag);
    A.acts['pl-way']();
    ok($$('.tu-ways button').length >= 1 && $$('.tu-way [data-w]').length >= 2, 'ways and changes' + tag);
    $('[data-w=flag]').click();
    ok(await until(() => $('[data-f=unclear]')), 'what is wrong' + tag);
    $('[data-f=unclear]').click();
    ok(Tutor.flags('c1').length === 1 && Tutor.flags('c1')[0].s === shut.id, 'the report is kept' + tag);
    A.acts['pl-way']();
    await until(() => $('[data-w=rest]'));
    $('[data-w=rest]').click();
    ok(Tutor.resting(shut.id) && at() === 'home', 'put away for now' + tag);
    ok(!Plan.today().stops.some(s => s.s === shut.id && !s.done), 'and it leaves today' + tag);

    /* prove it, and find the start, with the answers decided for us */
    const start = Player.start; let r = null;
    Player.start = (el, o) => {
      ok(o.steps.length && (!o.exam || o.steps.every(s => !s.hint && s.noHelp)), 'no help while proving' + tag);
      setTimeout(() => o.onDone(r), 0);
    };
    r = { solo: 4, soloOk: 3, passed: true };
    b.go('prove/' + shut.id);
    ok(await until(() => $('.tu-res')) && !M.met(shut.id), 'three of four is not proof' + tag);
    r = { solo: 1, soloOk: 0 };
    b.go('bridge/' + shut.id);
    ok(await until(() => $('.tu-res')) && $$('.tu-res-b button').length >= 1, 'the bridge ends somewhere useful' + tag);
    ok(!M.met(shut.id), 'and gives no key' + tag);
    r = { solo: 4, soloOk: 4, passed: true };
    b.go('home'); b.go('prove/' + shut.id);
    ok(await until(() => M.met(shut.id)), 'four of four is' + tag);
    Player.start = start;

    /* what a grown-up sees */
    b.go('parent');
    const sum = $('.gate p').textContent.replace(/[٠-٩]/g, x => EASTERN.indexOf(x)).split('+').map(x => parseInt(x.replace(/\D/g, ''), 10));
    $$('.numopt').find(x => +x.dataset.v === sum[0] + sum[1]).click(); await wait(10);
    b.go('parent/c1/today');
    if (ok($('[data-a=tu-seen]'), 'the report reaches the grown-up' + tag)) {
      $('[data-a=tu-seen]').click();
      ok(!Tutor.flags('c1').length, 'and is closed by them' + tag);
    }
    b.go('parent/c1/plan');
    ok($$('[data-a=tu-mode]').length === 3, 'three ways to choose the days' + tag);
    $('[data-a=tu-mode][data-v=week]').click();
    ok(Tutor.mode('c1') === 'week' && $('.tu-mode .lst'), 'a managed week, shown' + tag);
    $('[data-a=tu-mode][data-v=plan]').click();
    b.go('home');
    ok(!$('.tu-idea'), 'the plan only means only the plan' + tag);
  }

  /* the few lessons a grown-up opens are never offered as ideas */
  Tutor.setMode('suggest', 'c1');
  const asked = Tutor.suggest('c1', true).filter(x => /^(b9\.repro|d11\.marriage|c14d\.marriage)/.test(x.s));
  ok(!asked.length, 'sensitive lessons are not suggested' + tag + ' ' + asked.map(x => x.key));
  for (const r of ['sky', 'sky/science', 'map/m5.sim', 'cabinet', 'look/moon', 'rooms', 'keys']) { b.go(r); ok(d.body.textContent.trim(), 'opens ' + r + tag); }
  ok(!b.errors.length, 'no errors' + tag + ' ' + b.errors[0]);
  w.close();
}

(async () => {
  for (const [age, lang] of [[6, 'en'], [10, 'ar'], [13, 'en'], [16, 'ar']]) await family(age, lang);
  done();
  process.exit();
})().catch(e => { console.log('FAIL', e); process.exit(1); });
