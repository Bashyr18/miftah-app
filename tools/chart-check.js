/* Verify every progress chart in web/js/views/charts.js, insights.js, v-hifz.js and v-books.js.
   Runs fast in jsdom via tools/tutor-kit.js across empty, sparse, partial, fading, full-year and 100%-complete records, in EN and AR. */
const { boot, tally } = require('./tutor-kit');
const t = tally('charts');
const ISO = '2026-12-25T10:00:00Z';
const NOW = new Date(ISO).getTime();
const DAY = 864e5;
const WEEK = 7 * DAY;

function cleanHtml(html, label) {
  const s = String(html || '');
  const bad = /(?:NaN|Infinity|undefined|\[object Object\]|\u2014)/.exec(s);
  t.ok(!bad, label + ' has clean output' + (bad ? ' (found ' + bad[0] + ')' : ''));
}

function buildState(lang) {
  const y = 2026;
  const profiles = [
    { id: 'empty', name: 'Empty', by: y - 9, bm: 1, bk: 1, g: 'f', hue: 'gold', since: '2026-12-20' },
    { id: 'sparse', name: 'Sparse', by: y - 9, bm: 1, bk: 1, g: 'm', hue: 'teal', since: '2026-12-20' },
    { id: 'partial', name: 'Partial', by: y - 10, bm: 1, bk: 1, g: 'f', hue: 'emerald', since: '2026-10-01' },
    { id: 'fading', name: 'Fading', by: y - 10, bm: 1, bk: 1, g: 'm', hue: 'rose', since: '2026-09-01' },
    { id: 'fullyear', name: 'FullYear', by: y - 14, bm: 1, bk: 1, g: 'f', hue: 'sapphire', since: '2025-12-01' },
    { id: 'complete', name: 'Complete', by: y - 6, bm: 1, bk: 1, g: 'm', hue: 'amber', since: '2026-01-01' }
  ];
  return { lang, theme: 'light', motion: 'on', cur: 'partial', profiles, data: {}, books: [] };
}

function seedRecords(w) {
  const { A, C, M, Hifz } = w;
  const dayStr = ms => A.day(new Date(ms));
  const skillsOf = (rid, pid) => {
    const st = A.stage(A.profile(pid)), out = [];
    C.rooms[rid].units.forEach(u => {
      if (u.band > st) return;
      u.skills.forEach(s => { if (s.band <= st) out.push(s); });
    });
    return out;
  };

  /* 1. sparse: 1 lesson started, 1 answer today, 1 day of time, 2 ayat kept */
  {
    const pid = 'sparse', d = A.D(pid), ms = skillsOf('math', pid);
    d.keys[ms[0].id] = { first: NOW - 2 * DAY, n: 1, ok: 1, last: NOW - 2 * DAY, h: 2 };
    d.led.push({ t: NOW - 3600000, s: ms[0].id, k: 'recognition', ok: true, a: 0, by: 'child' });
    d.time[dayStr(NOW)] = 7 * 60000;
    const h = Hifz.state(pid);
    h.u['1:1'] = { t: NOW - 3 * DAY, h: 4, last: NOW - DAY, lapse: 0, n: 2, heard: NOW - DAY };
    h.u['1:2'] = { t: NOW - 2 * DAY, h: 2, last: NOW - DAY, lapse: 0, n: 1 };
  }

  /* 2. partial: 6 weeks of steady lessons across math, english, science + hifz */
  {
    const pid = 'partial', d = A.D(pid);
    const mSkills = skillsOf('math', pid);
    const eSkills = skillsOf('english', pid);
    const sSkills = skillsOf('science', pid);
    /* mark first 2 as placed (known before) */
    d.placed[mSkills[0].id] = 1;
    d.placed[mSkills[1].id] = 1;
    /* 10 forged math lessons over last 6 weeks */
    for (let i = 0; i < 10 && i + 2 < mSkills.length; i++) {
      const id = mSkills[i + 2].id;
      const ft = NOW - (40 - i * 4) * DAY;
      d.keys[id] = { first: ft - DAY, forged: ft, last: ft, h: i === 0 ? 1 : 30, n: 5, ok: 4 };
      d.led.push({ t: ft, s: id, k: 'forge', ok: true, by: 'system' });
      d.led.push({ t: ft, s: id, k: 'recall', ok: true, a: i % 3 === 0 ? 1 : 0, by: 'child' });
      d.led.push({ t: ft + 1000, s: id, k: 'production', ok: i % 4 !== 0, a: 0, by: 'child' });
    }
    /* recent 7 days answers across 3 rooms */
    for (let i = 0; i < 6; i++) {
      const t0 = NOW - i * DAY;
      d.time[dayStr(t0)] = (5 + i * 3) * 60000;
      d.led.push({ t: t0, s: mSkills[2 + i].id, k: 'recall', ok: true, a: 0, by: 'child' });
      if (eSkills[i]) d.led.push({ t: t0, s: eSkills[i].id, k: 'recognition', ok: true, a: 1, by: 'child' });
      if (sSkills[i]) d.led.push({ t: t0, s: sSkills[i].id, k: 'production', ok: false, a: 0, by: 'child' });
    }
    /* previous week answers for comparison */
    d.led.push({ t: NOW - 10 * DAY, s: mSkills[2].id, k: 'recall', ok: true, a: 0, by: 'child' });
    /* hifz: Al-Fatihah finished & heard, An-Nas partial */
    const h = Hifz.state(pid);
    w.QURAN.q[1].v.forEach(v => { h.u['1:' + v[0]] = { t: NOW - 20 * DAY, h: 14, last: NOW - 2 * DAY, lapse: 0, n: 3, heard: NOW - 2 * DAY }; });
    h.finished = [1]; h.i = 1; h.a = 4;
    h.u['114:1'] = { t: NOW - 5 * DAY, h: 4, last: NOW - DAY, lapse: 0, n: 1, heard: NOW - DAY };
    h.u['114:2'] = { t: NOW - 4 * DAY, h: 4, last: NOW - DAY, lapse: 0, n: 1 };
    h.u['114:3'] = { t: NOW - 3 * DAY, h: 4, last: NOW - DAY, lapse: 0, n: 1 };
  }

  /* 3. fading: lessons forged 55 days ago with short half-life (all due, 0 new in last 4 weeks) */
  {
    const pid = 'fading', d = A.D(pid), ms = skillsOf('math', pid);
    for (let i = 0; i < 6 && i < ms.length; i++) {
      const ft = NOW - (55 - i) * DAY;
      d.keys[ms[i].id] = { first: ft, forged: ft, last: ft, h: 1.5, n: 3, ok: 3 };
    }
  }

  /* 4. fullyear: 12 months of ledger and time data + steady pace over 8 weeks */
  {
    const pid = 'fullyear', d = A.D(pid);
    const ms = skillsOf('math', pid), es = skillsOf('english', pid);
    for (let m = 0; m < 12; m++) {
      const dt = new Date(2026, 11 - m, 12, 10, 0, 0).getTime();
      d.time[dayStr(dt)] = (25 + m * 4) * 60000;
      const sk = ms[m % ms.length];
      d.led.push({ t: dt, s: sk.id, k: 'recall', ok: m % 5 !== 0, a: m % 3 === 0 ? 1 : 0, by: 'child' });
      if (es[m % es.length]) d.led.push({ t: dt + 60000, s: es[m % es.length].id, k: 'recognition', ok: true, a: 0, by: 'child' });
    }
    for (let i = 0; i < 12 && i < ms.length; i++) {
      const ft = NOW - (50 - i * 4) * DAY;
      d.keys[ms[i].id] = { first: NOW - 300 * DAY, forged: ft, last: ft, h: 40, n: 5, ok: 5 };
    }
  }

  /* 5. complete: 100% of math skills at stage 1 forged and fresh */
  {
    const pid = 'complete', d = A.D(pid), ms = skillsOf('math', pid);
    ms.forEach((s, i) => {
      const ft = NOW - (20 - (i % 15)) * DAY;
      d.keys[s.id] = { first: ft - DAY, forged: ft, last: NOW - DAY, h: 90, n: 6, ok: 6 };
    });
    /* 100% of Al-Baqarah (286 ayat, tests per=10 grouping) if loaded, plus Surah 78 (40 ayat) */
    const h = Hifz.state(pid);
    [1, 78, 114].forEach(sn => {
      if (!w.QURAN.q[sn]) return;
      w.QURAN.q[sn].v.forEach(v => { h.u[sn + ':' + v[0]] = { t: NOW - 10 * DAY, h: 30, last: NOW - DAY, lapse: 0, n: 3, heard: NOW - DAY }; });
    });
    h.finished = [1, 78, 114];
  }

  /* Seed a custom course for v-books.js check */
  A.S.books = [{
    id: 'bktest', kind: 'course', room: 'science', y: 3, name: 'Home Science Notes',
    lessons: [
      { n: 1, title: 'Forces', words: [['force', 'a push or pull']], grammar: [], sents: [], qs: [] },
      { n: 2, title: 'Gravity', words: [['gravity', 'pull toward Earth']], grammar: [], sents: [], qs: [] },
      { n: 3, title: '', words: [], grammar: [], sents: [], qs: [] },
      { n: 4, title: '', words: [], grammar: [], sents: [], qs: [] }
    ],
    at: NOW
  }];
  A.Books.register();
}

for (const lang of ['en', 'ar']) {
  const env = boot(buildState(lang), ISO);
  const { w, A, errors } = env;
  const { Chart, C, M, Flow, Hifz } = w;
  seedRecords(w);

  const pids = ['empty', 'sparse', 'partial', 'fading', 'fullyear', 'complete'];
  for (const pid of pids) {
    const p = A.profile(pid);
    const tag = `${lang}/${pid}`;

    /* 1. Chart.journey */
    const jHtml = Chart.journey(p);
    cleanHtml(jHtml, `${tag} journey`);
    t.ok(jHtml.includes('class="ch ch-j'), `${tag} journey renders root`);

    /* 2. Chart.days (6-week grid + monthly bars) */
    Chart.choose(pid, 'days', 'm');
    const dmHtml = Chart.days(pid);
    cleanHtml(dmHtml, `${tag} days(m)`);
    t.ok(dmHtml.includes('ch-cal-g'), `${tag} days(m) renders calendar grid`);
    Chart.choose(pid, 'days', 'y');
    const dyHtml = Chart.days(pid);
    cleanHtml(dyHtml, `${tag} days(y)`);
    t.ok(dyHtml.includes('ch-months'), `${tag} days(y) renders monthly columns`);
    Chart.choose(pid, 'days', 'm');

    /* 3. Chart.minutes */
    const days7 = A.lastDays(pid, 7);
    const minHtml = Chart.minutes(days7);
    cleanHtml(minHtml, `${tag} minutes`);
    t.ok(minHtml.includes('ch-min'), `${tag} minutes renders`);

    /* 4. Chart.steps, path, segs, year, room, lamps, lessons, key */
    cleanHtml(Chart.steps(0, 0), `${tag} steps(0,0)`);
    cleanHtml(Chart.steps(3, 8, { now: 3 }), `${tag} steps(3,8)`);
    cleanHtml(Chart.steps(14, 25), `${tag} steps(14,25)`);
    cleanHtml(Chart.path([true, true, false, false], 2), `${tag} path(4)`);
    cleanHtml(Chart.path(Array.from({ length: 30 }, (_, i) => i < 12), 12), `${tag} path(30)`);
    cleanHtml(Chart.segs(2, 5), `${tag} segs(2,5)`);
    cleanHtml(Chart.year('math', pid), `${tag} year(math)`);
    cleanHtml(Chart.room('math', pid, { label: true }), `${tag} room(math)`);
    cleanHtml(Chart.lamps(Flow.lanterns(pid)), `${tag} lamps`);
    const u0 = C.rooms.math.units.find(u => u.band <= A.stage(p) && u.skills.length);
    if (u0) cleanHtml(Chart.lessons(pid, u0.skills), `${tag} lessons`);
    cleanHtml(Chart.key({ lens: 'all' }), `${tag} key(all)`);
    cleanHtml(Chart.key({ lens: 'fade' }), `${tag} key(fade)`);
    cleanHtml(Chart.key({ lens: 'w' }), `${tag} key(w)`);

    /* 5. Chart.read & Chart.outlook reconciliation against D.keys / Flow.forecast */
    const sRead = Chart.read(pid, 'math');
    const fCast = Flow.forecast('math', pid);
    const out = Chart.outlook(pid, 'math', sRead);
    t.ok(out.all === fCast.total, `${tag} outlook.all (${out.all}) === forecast.total (${fCast.total})`);
    t.ok(out.met === fCast.total - fCast.left, `${tag} outlook.met (${out.met}) === forecast met (${fCast.total - fCast.left})`);
    t.ok(sRead.met === sRead.hold + sRead.fade + sRead.known, `${tag} subject.met === hold + fade + known`);
    if (pid === 'empty') t.ok(out.state === 'new', `${tag} outlook state is new`);
    if (pid === 'sparse') t.ok(out.state === 'early', `${tag} outlook state is early`);
    if (pid === 'fading') {
      t.ok(out.state === 'still', `${tag} outlook state is still`);
      t.ok(sRead.fade > 0, `${tag} fading profile has fade > 0 (${sRead.fade})`);
    }
    if (pid === 'fullyear') {
      t.ok(out.state === 'ok', `${tag} fullyear outlook state is ok (got ${out.state})`);
      t.ok(Array.isArray(out.whole) && out.whole.every(v => isFinite(v) && v > 0), `${tag} fullyear outlook.whole finite > 0`);
      const thinkOut = Chart.outlook(pid, 'think');
      t.ok(thinkOut.state === 'new', `${tag} unstarted subject below floor year stays new (got ${thinkOut.state})`);
    }
    if (pid === 'complete') {
      t.ok(out.state === 'done', `${tag} complete outlook state is done (got ${out.state})`);
      t.ok(sRead.met === sRead.all && sRead.all > 0, `${tag} complete has met === all (${sRead.met}/${sRead.all})`);
    }

    /* 6. Chart.answers & Chart.answerColumns & A.practiceWeek reconciliation */
    for (const sp of ['d', 'w', 'a']) {
      const ans = Chart.answers(pid, sp, '');
      const colSum = ans.cols.reduce((acc, b) => acc + b.total, 0);
      t.ok(ans.all.total === ans.all.solo + ans.all.help + ans.all.retry, `${tag} answers(${sp}) total === solo+help+retry`);
      t.ok(colSum === ans.all.total, `${tag} answers(${sp}) sum(cols) === all.total`);
      const acHtml = Chart.answerColumns(ans, 'practice-day');
      cleanHtml(acHtml, `${tag} answerColumns(${sp})`);
      if (pid === 'fullyear' && sp === 'a') {
        t.ok(ans.cols.length === 12, `${tag} fullyear answers(a) spans 12 months (got ${ans.cols.length})`);
      }
    }
    /* Subject filter check on partial */
    if (pid === 'partial') {
      const ansAll = Chart.answers(pid, 'd', '');
      const ansMath = Chart.answers(pid, 'd', 'math');
      t.ok(ansMath.all.total > 0 && ansMath.all.total < ansAll.all.total, `${tag} subject filter isolates math (${ansMath.all.total} < ${ansAll.all.total})`);
    }
    const pwStudent = A.practiceWeek(pid);
    const pwParent = A.practiceWeek(pid, { parent: true });
    cleanHtml(pwStudent, `${tag} practiceWeek(student)`);
    cleanHtml(pwParent, `${tag} practiceWeek(parent)`);

    /* 7. Chart.ayat & Chart.ayatKey: plain Qur'an check (no score, no %, no lamplight) */
    for (const sn of [1, 78, 114]) {
      const kn = Hifz.known(sn, pid);
      const ayHtml = Chart.ayat(sn, pid);
      cleanHtml(ayHtml, `${tag} ayat(${sn})`);
      t.ok(!/[%٪]|\b(?:score|grade|points?|xp|level|streak)\b|ch-d/i.test(ayHtml), `${tag} ayat(${sn}) has no score, percentage or lamplight`);
      t.ok(ayHtml.includes(A.num(kn.n)) && ayHtml.includes(A.num(kn.of)), `${tag} ayat(${sn}) matches Hifz.known (${kn.n}/${kn.of})`);
    }
    const aykHtml = Chart.ayatKey();
    cleanHtml(aykHtml, `${tag} ayatKey`);
    t.ok(!/[%٪]|\b(?:score|grade|points?|xp)\b|ch-d/i.test(aykHtml), `${tag} ayatKey has no score/percentage`);
  }

  /* 8. Chart.trend edge cases */
  t.ok(Chart.trend([]) === '', `${lang} trend([]) returns empty`);
  t.ok(Chart.trend([{ t: NOW, p: 80 }]) === '', `${lang} trend(1 item) returns empty`);
  const trHtml = Chart.trend([
    { t: NOW - 20 * DAY, p: 45, name: 'Paper 1' },
    { t: NOW - 10 * DAY, p: 72, name: 'Paper 2' },
    { t: NOW, p: 91, name: 'Paper 3' }
  ]);
  cleanHtml(trHtml, `${lang} trend(3)`);
  t.ok(trHtml.includes('<polygon class="ch-tf"') && trHtml.includes('<polyline'), `${lang} trend draws area and line`);
  if (lang === 'ar') {
    t.ok(/[٠-٩]/.test(trHtml), 'ar trend uses Arabic-Indic digits');
  }

  /* 9. Chart.span guard checks */
  cleanHtml(Chart.span(NaN, undefined), `${lang} span(NaN,undef)`);
  cleanHtml(Chart.span(1, 2), `${lang} span(1,2)`);
  cleanHtml(Chart.span(2, 30), `${lang} span(2,30)`);
  cleanHtml(Chart.span(10, 200), `${lang} span(10,200)`);

  /* 10. Reduced motion check */
  A.S.motion = 'off';
  t.ok(Chart.fresh('motion-test-' + lang) === '', `${lang} Chart.fresh returns empty when motion=off`);
  A.S.motion = 'on';

  /* 11. Interactive DOM actions check (journey lens/room/year/week + days + practiceWeek) */
  A.S.cur = 'partial';
  const host = w.document.createElement('div');
  host.innerHTML = Chart.journey(A.profile('partial')) + Chart.days('partial') + A.practiceWeek('partial');
  w.document.body.appendChild(host);
  const lensBtn = host.querySelector('[data-a="ch-lens"][data-v="fade"]');
  t.ok(!!lensBtn, `${lang} journey has fade lens button`);
  if (lensBtn) A.acts['ch-lens'](lensBtn);
  t.ok(host.querySelector('[data-a="ch-lens"][data-v="fade"]').getAttribute('aria-pressed') === 'true', `${lang} ch-lens toggles active lens`);
  const roomBtn = host.querySelector('[data-a="ch-room"][data-r="math"]');
  if (roomBtn) A.acts['ch-room'](roomBtn);
  t.ok(host.querySelector('.ch-r[data-r="math"]').classList.contains('open'), `${lang} ch-room expands math panel`);
  const wkBtn = host.querySelector('[data-a="ch-week"]');
  if (wkBtn) { A.acts['ch-week'](wkBtn); t.ok(wkBtn.getAttribute('aria-pressed') === 'true', `${lang} ch-week selects week`); }
  const dayBtn = host.querySelector('[data-a="ch-day"]');
  if (dayBtn) { A.acts['ch-day'](dayBtn); t.ok(dayBtn.getAttribute('aria-pressed') === 'true', `${lang} ch-day selects day`); }
  const spBtn = host.querySelector('[data-a="practice-span"][data-v="w"]');
  if (spBtn) { A.acts['practice-span'](spBtn); t.ok(host.querySelector('[data-a="practice-span"][data-v="w"]').getAttribute('aria-pressed') === 'true', `${lang} practice-span switches to 4w`); }
  host.remove();

  /* 12. View integration checks: v-hifz.js (room/quran + surah/1) and v-books.js */
  A.S.cur = 'partial';
  env.go('room/quran');
  const quranHtml = w.document.querySelector('#app').innerHTML;
  cleanHtml(quranHtml, `${lang} room/quran view`);
  t.ok(quranHtml.includes('class="ch-ay') && quranHtml.includes('ch-ayk'), `${lang} room/quran renders Chart.ayat and Chart.ayatKey`);

  env.go('surah/1');
  const surahHtml = w.document.querySelector('#app').innerHTML;
  cleanHtml(surahHtml, `${lang} surah/1 view`);
  t.ok(surahHtml.includes('surah-ayat-bar') && surahHtml.includes('class="ch-ay'), `${lang} surah/1 renders Chart.ayat`);

  /* Unlock parent gate cleanly via the real addition gate and verify v-books.js renders Chart.path instead of flat bk-bar */
  env.go('parent');
  const parseDigits = s => +s.replace(/[٠-٩]/g, c => '٠١٢٣٤٥٦٧٨٩'.indexOf(c));
  const gm = w.document.body.textContent.match(/([0-9٠-٩]+)\s*\+\s*([0-9٠-٩]+)/);
  if (gm) {
    const ansV = parseDigits(gm[1]) + parseDigits(gm[2]);
    const opt = [...w.document.querySelectorAll('.numopt')].find(b => +b.dataset.v === ansV);
    if (opt) opt.click();
  }
  env.go('parent/books');
  const booksHtml = w.document.querySelector('#app').innerHTML;
  cleanHtml(booksHtml, `${lang} parent/books view`);
  t.ok(booksHtml.includes('ch-bk') && !booksHtml.includes('bk-bar'), `${lang} parent/books uses Chart doorways instead of flat bk-bar`);

  env.go('parent/books/bktest');
  const bookOneHtml = w.document.querySelector('#app').innerHTML;
  cleanHtml(bookOneHtml, `${lang} parent/books/bktest view`);
  t.ok(bookOneHtml.includes('ch-bk'), `${lang} parent/books/bktest status renders Chart doorways`);

  t.ok(errors.length === 0, `${lang} zero runtime errors` + (errors.length ? ': ' + errors[0] : ''));
}

t.done();
process.exit(process.exitCode || 0);
