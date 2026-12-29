/* The parent's dashboard: the family at a glance, each child at a glance, then the detail. Numbers and shape do the explaining. And the media library, as a gallery. */
(function () {
  'use strict';
  var A = window.A, C = window.C, M = window.M, Plan = window.Plan, Flow = window.Flow, Hifz = window.Hifz, Media = window.Media, Voice = window.Voice, Chart = window.Chart;
  var $ = A.$, $$ = A.$$, esc = A.esc, L = A.L, N = function (x) { return A.num(x); }, DAY = 864e5;
  var PHOTO = '<svg class="ic" viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4.5" width="18" height="15" rx="2.5"/><circle cx="8.5" cy="9.5" r="1.6"/><path d="M4 17l5-4.5 3.5 3 3-2.5L20.5 17"/></svg>';
  var SYNC = '<svg class="ic" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 0 1 13.7-5.6L20 9M20 4v5h-5M20 12a8 8 0 0 1-13.7 5.6L4 15M4 20v-5h5"/></svg>';
  A.acts['s-sync'] = function () { A.Sync.open(); };
  var PLUS = '<svg class="ic" viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>';
  function mins(ms) { var m = Math.round(ms / 60000), h = Math.floor(m / 60), r = m % 60; return m < 60 ? N(m) + L([' min', ' د']) : N(h) + L([' h', ' س']) + (r ? ' ' + N(r) + L([' m', ' د']) : ''); }
  function avatar(p, s) { return '<span class="dv h-' + (p.hue || 'gold') + '" style="width:' + s + 'px;height:' + s + 'px">' + esc(p.name.charAt(0).toUpperCase()) + '</span>'; }
  function stats(p) {
    var pid = p.id, pl = Plan.today(pid), done = pl.stops.filter(function (s) { return s.done; }).length, wk = M.week ? M.week(pid) : [], d = A.D(pid), ret = M.retention(pid, 30), c = M.counts(pid);
    var since = A.dayNum() - 7, fresh = (d.hist || []).filter(function (h) { return h.n > since && h.p; }).length;
    var time = 0, bars = [], now = A.now(); for (var i = 6; i >= 0; i--) { var k = A.day(new Date(now.getFullYear(), now.getMonth(), now.getDate() - i)), ms = A.dayMs(pid, k); time += ms; bars.push(ms); }
    return { pl: pl, done: done, total: pl.stops.length, week: time, bars: bars, recall: ret.of >= 3 ? Math.round(ret.ok / ret.of * 100) : null, ret: ret, keys: c.forged, proven: c.proven, deep: c.deep, fresh: fresh, need: Flow.inbox(pid).length, due: M.due(pid).length };
  }
  var UPD = '<svg class="ic" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 16V5M7 9.5l5-5 5 5M5 20h14"/></svg>';
  function appbar(title, sub, back, right) { return '<header class="abar"><a class="abtn" href="#/' + back + '" aria-label="' + esc(L(['Back', 'رجوع'])) + '">' + A.icon('back', 20) + '</a><div class="abar-t"><h1>' + esc(title) + '</h1>' + (sub ? '<small>' + esc(sub) + '</small>' : '') + '</div>' + (right || '') + '</header>'; }
  /* ---------- the family ---------- */
  /* what a parent needs ready today, from every child's real plan */
  function haveReady() {
    var seen = {}, out = [];
    A.S.profiles.forEach(function (p) {
      Plan.today(p.id).stops.forEach(function (x) {
        if (x.done) return; var m = x.t === 'mission' ? C.missions[x.id] : x.t === 'nursery' ? C.nursery[x.id] : null, mat = m && m.materials && L(m.materials);
        if (mat && !seen[mat]) { seen[mat] = 1; out.push(mat); }
      });
    });
    return out;
  }
  function nextFor(p) {
    var pl = Plan.today(p.id), i = -1; for (var k = 0; k < pl.stops.length; k++) if (!pl.stops[k].done) { i = k; break; }
    if (Flow.inSchoolBreak() || Flow.isOff(p.id)) return { text: L(['Day off', 'يوم راحة']), off: true };
    if (i < 0) return { text: L(['Finished for today', 'أنهى دروس اليوم']), done: true };
    var was = A.S.cur; A.S.cur = p.id; var inf = A.stopInfo(pl.stops[i]); A.S.cur = was;
    return { text: L(inf.title) };
  }
  function yearLine(p) { var st = A.stage(p); return (st === 0 ? L(['Early years', 'الطفولة المبكرة']) : L(C.yearName(Flow.yearOf(p)))) + ' · ' + L(['age ', 'العمر ']) + N(A.age(p)); }
  A.acts['fam-go'] = function (t) { A.S.cur = t.dataset.id; A.saveNow(); A.go('home'); };
  A.acts['fam-off'] = function () { var off = A.S.profiles.every(function (p) { return Flow.isOff(p.id); }); A.S.profiles.forEach(function (p) { Flow.setOff(p.id, !off); }); A.rerender(); };
  function breakLabel(day) {
    return new Date(day + 'T12:00:00').toLocaleDateString(A.ar() ? 'ar' : 'en', {
      calendar: 'gregory', day: 'numeric', month: 'short', year: 'numeric'
    });
  }
  A.acts['fam-break'] = function () {
    if (!A.grownOpen()) return;
    var today = A.day(), range = Flow.schoolBreak();
    if (range && range.end < today) range = null;
    function dateField(id, label, first, value) {
      return '<label for="' + id + '">' + esc(L(label)) + '</label>' +
        '<input class="tin" type="date" required id="' + id + '" min="' + esc(first) + '" value="' + esc(value) + '">';
    }
    A.sheet(L(['School break', 'عطلة دراسية']),
      '<p>' + esc(L(['A break for everyone on this device, from the first day to the last.',
        'أوقف الدروس المجدولة للجميع على هذا الجهاز. يشمل التوقف يومَي البداية والنهاية.'])) + '</p>' +
      '<form id="break-form" style="display:grid;gap:8px">' +
      dateField('break-from', ['First day', 'اليوم الأول'], range && range.start < today ? range.start : today, range ? range.start : today) +
      dateField('break-to', ['Last day', 'اليوم الأخير'], range ? range.start : today, range ? range.end : today) +
      '<p id="break-error" role="alert" hidden>' + esc(L(['Choose a valid date range.', 'اختر فترة زمنية صحيحة.'])) + '</p>' +
      '<button type="submit" class="btn pri wide">' + esc(L(['Save break', 'احفظ العطلة'])) + '</button>' +
      (range ? '<button type="button" class="btn sec wide" id="break-remove">' + esc(L(['Cancel break', 'ألغِ العطلة'])) + '</button>' : '') +
      '</form>', function (sh) {
        var from = $('#break-from', sh), to = $('#break-to', sh), remove = $('#break-remove', sh);
        from.onchange = function () { to.min = from.value; };
        $('#break-form', sh).onsubmit = function (event) {
          event.preventDefault();
          if (!A.grownOpen()) return;
          if (!Flow.setSchoolBreak(from.value, to.value)) { $('#break-error', sh).hidden = false; return; }
          A.closeSheet(); A.rerender();
        };
        if (remove) remove.onclick = function () {
          if (!A.grownOpen()) return;
          Flow.setSchoolBreak(null); A.closeSheet(); A.rerender();
        };
      });
  };
  function actionsFor(p) { return A.needs(p).map(function (x) { return { href: x.href, ic: x.ic, label: x.t, sub: x.sub }; }); }
  function teachingWeek() {
    var title = L(['This week’s teaching', 'التدريس هذا الأسبوع']);
    var cards = A.S.profiles.map(function (p) {
      var id = encodeURIComponent(p.id), href = '#/parent/' + id, d = A.D(p.id);
      var actions = actionsFor(p);
      var stuck = M.stuck(p.id).find(function (skill) { return !!C.skill(skill); });
      if (stuck) actions.push({ href: href + '/log', ic: 'flag', label: L(['Go over something again', 'راجع مهارة']), sub: L(C.skill(stuck).title) });
      var next = nextFor(p);
      if (!next.off && !next.done) actions.push({ href: href + '/plan', ic: 'book', label: L(['Prepare the next lesson', 'حضّر الدرس التالي']), sub: next.text });
      var rows = actions.slice(0, 3).map(function (action) {
        return '<a class="li" href="' + esc(action.href) + '">' + A.icon(action.ic, 20) + '<span class="grow"><b>' +
          esc(action.label) + '</b><small>' + esc(action.sub || '') + '</small></span>' + A.icon('next', 16) + '</a>';
      }).join('');
      var evidence = (d.led || []).filter(function (entry) { return entry.t >= A.now().getTime() - 7 * DAY && entry.by === 'parent'; }).length;
      return '<section class="card"><h2>' + esc(p.name) + '</h2><p style="color:var(--t2);font-size:calc(13.5px*var(--tz,1));line-height:1.45;margin:2px 0 6px">' + esc(L(!evidence ? ['No parent notes recorded yet this week', 'لا ملاحظات من وليّ الأمر هذا الأسبوع بعد'] :
        [N(evidence) + (evidence === 1 ? ' parent note this week' : ' parent notes this week'), 'ملاحظات وليّ الأمر هذا الأسبوع: ' + N(evidence)])) + '</p>' +
        (rows ? '<div class="lst">' + rows + '</div>' : '<p>' + esc(L(['Nothing waiting for you this week.', 'لا يوجد عمل بانتظارك هذا الأسبوع.'])) + '</p>') + '</section>';
    }).join('');
    return { html: appbar(title, '', 'parent') + '<div class="dwrap fgrid">' + cards + '</div>' };
  }
  function matchCandidate(profile, other) {
    /* the year can be one apart: each device works it out from the age and month it was told */
    return profile !== other && Math.abs(profile.by - other.by) <= 1 && !(profile.bk === 1 && other.bk === 1 && profile.bm !== other.bm) &&
      profile.name.trim().toLowerCase() === other.name.trim().toLowerCase();
  }
  A.acts['stage-ok'] = function (t) { var p = A.grownOpen() && A.profile(t.dataset.p); if (!p) return; p.stSeen = +t.dataset.n; A.saveNow(); A.rerender(); };
  A.acts['stage-keep'] = function (t) { var p = A.grownOpen() && A.profile(t.dataset.p); if (!p) return; p.stage = +t.dataset.n; A.D(p.id).path = null; A.saveNow(); A.rerender(); };
  A.acts['fam-match'] = function (target) {
    if (!A.grownOpen()) return;
    var keep = A.profile(target.dataset.id);
    if (!keep) return;
    var candidates = A.S.profiles.filter(function (p) { return matchCandidate(keep, p); });
    function birth(p) {
      var n = A.age(p), s = p.since ? new Date(p.since + 'T12:00:00').toLocaleDateString(A.ar() ? 'ar-u-nu-arab' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
      return p.name + ' · ' + L(['age ' + n, 'العمر ' + N(n)]) + (s ? ' · ' + L(['added ' + s, 'أُضيف في ' + s]) : '');
    }
    function confirm(id) {
      var other = A.profile(id);
      if (!other || !matchCandidate(keep, other)) return;
      A.sheet(L(['Are these the same learner?', 'هل هذان الملفّان للمتعلّم نفسه؟']), '<p>' +
        esc(L(['Keep', 'احتفظ بـ'])) + ' ' + esc(birth(keep)) + '</p><p>' +
        esc(L(['Combine with', 'ادمج مع'])) + ' ' + esc(birth(other)) + '</p><p>' +
        esc(L(['Their two records will become one on every paired device. A backup is saved first.', 'ستُدمج سجلات التعلّم على الأجهزة المقترنة. تُحفظ نقطة استعادة أولًا.'])) +
        '</p><button class="btn pri wide" id="join-profiles">' + esc(L(['Combine profiles', 'ادمج الملفّات'])) + '</button>', function (sheet) {
        $('#join-profiles', sheet).onclick = function () {
          if (!A.grownOpen() || !A.profile(keep.id) || !A.profile(other.id)) return;
          if (!A.Sync.saveRestorePoint()) { A.toast(L(['Could not save today’s record first.', 'تعذّر حفظ سجل اليوم أولًا.']), 'bad'); return; }
          var links = Object.assign({}, A.S.profileLinks);
          links[other.id] = keep.id;
          A.Track.stamp(); A.adopt(A.Sync.merge(A.S, { profiles: [], profileLinks: links }, true).S);
          A.closeSheet(); A.saveNow(); A.rerender();
        };
      });
    }
    if (candidates.length === 1) confirm(candidates[0].id);
    else if (candidates.length) A.picker(L(['Choose the other profile', 'اختر الملفّ الآخر']), candidates.map(function (p) {
      return { v: p.id, t: birth(p) };
    }), '', confirm);
  };
  /* the carved door behind a grown-up's page heading: a picture, so nothing here has to run */
  A.woodHead = function () { return '<span class="gu-wood" aria-hidden="true"><img src="img/door/leaves-s.webp" alt="" decoding="async"></span>'; };
  function dayPath(r) {
    if (r.off || !r.total) return '';
    var next = -1;
    for (var i = 0; i < r.rows.length; i++) if (!r.rows[i].done) { next = i; break; }
    return Chart.path(r.rows.map(function (x) { return x.done; }), next);
  }
  function dayName(date) { return date.toLocaleDateString(A.ar() ? 'ar-u-nu-arab' : 'en-GB', { weekday: 'long' }); }
  function ago(key) {
    var n = A.dayNum() - A.dayNum(new Date(key + 'T12:00:00'));
    return n === 1 ? L(['yesterday', 'أمس']) : L([n + ' days ago', 'قبل ' + A.arCount(n, ['يوم', 'يومين', 'أيام', 'يومًا'])]);
  }
  /* one sentence: how today went. Said the same way on the family page and on the child's own. */
  function todayLine(p, r) {
    var he = function (m, f) { return A.arHe(p, m, f); }, time = r.ms >= 60000 ? mins(r.ms) : '';
    if (r.off) return { big: L(['Day off', 'يوم راحة']), small: '' };
    if (r.total && r.done + r.skipped >= r.total && r.done) return { big: L(['Finished today’s plan', he('أنجز خطة اليوم كاملة', 'أنجزت خطة اليوم كاملة')]), small: time };
    if (r.done || time || r.also.length) return { big: L([r.done + ' of ' + r.total + ' done today', he('أنجز ', 'أنجزت ') + N(r.done) + ' من ' + N(r.total) + ' اليوم']), small: time };
    return { big: L(['Not started yet today', 'لم يبدأ اليوم بعد']), small: r.last ? L(['Last active ' + ago(r.last), 'آخر نشاط ' + ago(r.last)]) : L(['Nothing recorded yet', 'لا أيام مسجّلة بعد']) };
  }
  function family() {
    var kids = A.S.profiles, weeks = kids.map(function (p) { return A.lastDays(p.id, 7); });
    var top = Math.max.apply(null, [30 * 60000].concat(weeks.map(function (w) { return Math.max.apply(null, w.map(function (x) { return x.ms; })); })));
    var waiting = 0, first = null;
    var cards = kids.map(function (p, ki) {
      var s = stats(p), r = A.dayRead(p.id), line = todayLine(p, r), nx = nextFor(p), st = A.stage(p), fresh = st >= 2 && !s.keys && !Object.keys(A.D(p.id).placed || {}).length, acts = actionsFor(p);
      var stuck = st > 0 ? M.stuck(p.id).filter(function (x) { return !!C.skill(x); }) : []; waiting += acts.length + stuck.length;
      if (stuck.length) acts.push({ href: '#/parent/' + p.id + '/today', ic: 'hand', label: L(['Needs a hand with this', A.arHe(p, 'يحتاج مساعدتك في هذا', 'تحتاج مساعدتك في هذا')]), sub: L(C.skill(stuck[0]).title) + (stuck.length > 1 ? ' +' + N(stuck.length - 1) : '') });
      if (acts.length && !first) first = { p: p, act: acts[0] };
      return '<div class="fc ' + (acts.length ? 'fc-pending ' : '') + 'h-' + esc(p.hue || 'gold') + '"><a class="fc-top" href="#/parent/' + p.id + '"><div class="fc-h">' + avatar(p, 52) + '<div class="fc-n"><b>' + esc(p.name) + '</b><small>' + esc(yearLine(p)) + '</small></div>' + A.icon('next', 18) + '</div><div class="fc-day"><b>' + esc(line.big) + '</b>' + (line.small ? '<small>' + esc(line.small) + '</small>' : '') + dayPath(r) + '</div></a>' +
        '<div class="fc-need">' + (acts.length ? acts.slice(0, 3).map(function (act) { return '<a class="fc-go fc-act" href="' + esc(act.href) + '">' + A.icon(act.ic, 20) + '<span class="grow"><small>' + esc(act.label) + '</small><b>' + esc(act.sub) + '</b></span>' + A.icon('next', 14) + '</a>'; }).join('') + (acts.length > 3 ? '<a class="fc-more" href="#/parent/' + p.id + '/today">' + esc(L([(acts.length - 3) + ' more', N(acts.length - 3) + ' أخرى'])) + '</a>' : '') : '<p class="fc-ok">' + A.icon('check', 18) + '<span>' + esc(L(['Nothing waiting for you', 'لا شيء ينتظرك'])) + '</span></p>') +
        (fresh ? '<a class="fc-go fc-lvl" href="#/parent/' + p.id + '/rooms">' + A.icon('flag', 18) + '<span class="grow">' + esc(L(['Set their starting level', A.arHe(p, 'حدّد مستواه أولًا', 'حدّد مستواها أولًا')])) + '</span>' + A.icon('next', 14) + '</a>' : '') +
        (kids.some(function (other) { return matchCandidate(p, other); }) ? '<button class="fc-go" data-a="fam-match" data-id="' + esc(p.id) + '"><span>' + esc(L(['Compare matching profiles', 'قارن الملفّات المتشابهة'])) + '</span></button>' : '') + '</div>' +
        '<div class="fc-w">' + Chart.minutes(weeks[ki], top) + '<div class="fc-k"><div><b>' + mins(s.week) + '</b><small>' + esc(L(['in 7 days', 'في ٧ أيام'])) + '</small></div>' + (st > 0 ? '<div><b>' + N(s.keys) + '</b><small>' + esc(L(['lessons learned', 'دروس أُتقنت'])) + '</small></div>' + (s.recall == null ? '' : '<div><b>' + N(s.recall) + L(['%', '٪']) + '</b><small>' + esc(L(['remembered later', 'تذكّره لاحقًا'])) + '</small></div>') : '') + '</div></div>' +
        '<button class="fc-go fc-next' + (nx.done || nx.off ? ' quiet' : '') + '" data-a="fam-go" data-id="' + p.id + '"><span class="grow"><small>' + esc(nx.done || nx.off ? L(['Open their page', 'افتح صفحته']) : st <= 1 ? L(['Next (sit together)', A.arHe(p, 'التالي (اجلس معه)', 'التالي (اجلس معها)')]) : L(['Next', 'التالي'])) + '</small><b>' + esc(nx.text) + '</b></span>' + A.icon('next', 16) + '</button></div>';
    }).join('');
    var tile = function (href, ic, t, extra) { return '<a class="tl-b" href="#/parent/' + href + '">' + A.icon(ic, 24) + '<span>' + esc(L(t)) + '</span>' + (extra || '') + '</a>'; };
    var btile = function (act, svg, t) { return '<button class="tl-b" data-a="' + act + '">' + svg + '<span>' + esc(L(t)) + '</span></button>'; };
    var created = A.S.created ? new Date(A.S.created + 'T12:00:00').getTime() : A.now().getTime();
    var stale = kids.length && A.now().getTime() - Math.max(A.S.lastBackup || 0, A.S.lastSync || 0, created) > 30 * DAY;
    var g = A.grown(), teach = g && g.role === 'teacher';
    var nudge = stale ? '<a class="bkp" href="#/parent/settings">' + A.icon('flag', 18) + '<span class="grow">' + esc(L(['Time to back up', 'حان وقت النسخ الاحتياطي'])) + '</span>' + A.icon('next', 16) + '</a>' : '';
    if (!A.S.pin && kids.some(function (p) { return A.age(p) >= 8; })) nudge += '<a class="bkp" href="#/parent/settings">' + A.icon('lock', 18) + '<span class="grow">' + esc(L(g && g.role !== 'parent' ? ['Set a PIN for grown-ups', 'عيّن رمزًا للكبار'] : ['Set a parent PIN', 'عيّن رمز الوالدين'])) + '</span>' + A.icon('next', 16) + '</a>';
    var paused = Flow.inSchoolBreak(), range = Flow.schoolBreak();
    var ready = kids.length && !paused ? haveReady() : [], allOff = kids.length && kids.every(function (p) { return Flow.isOff(p.id); });
    var breakButton = '<button class="chip2' + (paused ? ' on' : '') + '" data-a="fam-break">' +
      esc(L(paused ? ['On school break', 'في عطلة دراسية'] : ['School break', 'عطلة دراسية'])) + '</button>';
    var breakDates = range && range.end >= A.day() ? '<small>' +
      esc(breakLabel(range.start) + ' – ' + breakLabel(range.end)) + '</small>' : '';
    var sum = !kids.length ? L(['Add a child to get started.', 'أضف طفلًا للبدء.']) : waiting ? L([waiting === 1 ? '1 thing waiting for you' : waiting + ' things waiting for you', A.arCount(waiting, ['أمر واحد يحتاج إليك', 'أمران يحتاجان إليك', 'أمور تحتاج إليك', 'أمرًا يحتاج إليك'])]) : L(['Everything is up to date today', 'كل شيء مرتّب اليوم']);
    /* the grown-up's own card: who they are, and the two things a grown-up looks for first, Settings and Updates */
    var updNew = window.Upd && (Upd.state === 'ready' || Upd.state === 'allow');
    var me = '<section class="gp"><a class="gp-me" href="#/parent/me">' + A.grownAvatar(40) + '<span class="grow"><small>' + esc(g ? L(A.ROLES[g.role] || A.ROLES.parent) + (g.org ? ' · ' + g.org : '') : L(['Your profile', 'ملفّك'])) + '</small><b>' + esc(g ? g.name : L(['Add your name', 'أضف اسمك'])) + '</b></span></a>' +
      '<div class="gp-acts"><a class="gp-b" href="#/parent/settings">' + A.icon('gear', 20) + '<span>' + esc(L(['Settings', 'الإعدادات'])) + '</span></a>' +
      '<a class="gp-b' + (updNew ? ' new' : '') + '" href="#/parent/updates">' + UPD + '<span>' + esc(L(['Updates', 'التحديثات'])) + '</span>' + (updNew ? '<i class="gp-dot"></i>' : '') + '</a></div></section>';
    /* the first thing waiting is the first thing on the page to press */
    var go1 = first ? '<a class="gu-first" href="' + esc(first.act.href) + '">' + avatar(first.p, 42) + '<span class="grow"><small>' + esc(first.p.name + ' · ' + first.act.label) + '</small><b>' + esc(first.act.sub || '') + '</b></span>' + A.icon('next', 18) + '</a>' : '';
    var day = kids.length ? '<div class="fam-day" role="group" aria-label="' + esc(L(['Today', 'اليوم'])) + '">' + (paused ? '' : '<button class="chip2' + (allOff ? ' on' : '') + '" data-a="fam-off">' + esc(L(['Day off', 'يوم راحة'])) + '</button>') + breakButton + breakDates + '</div>' : '';
    var need = ready.length && !allOff ? '<div class="gu-ready"><b>' + esc(L(['Have ready today', 'جهّز لليوم'])) + '</b><span>' + ready.slice(0, 5).map(function (m) { return esc(m); }).join('</span><span>') + '</span></div>' : '';
    var tools = '<div class="tl-groups"><section class="tl-grp"><h2 class="tl-h">' + esc(L(['Teaching tools', 'أدوات التدريس'])) + '</h2><div class="tl-grid">' + (kids.length ? tile('week', 'note', ['This week’s teaching', 'تدريس هذا الأسبوع']) : '') + tile('books', 'book', ['Courses', 'المقررات']) + tile('media', 'video', ['Media', 'الوسائط']) + tile('voices', 'mic', ['My voice', 'صوتي']) + tile('about', 'help', ['Guide and credits', 'الدليل والمصادر']) + '</div></section>' +
      '<section class="tl-grp"><h2 class="tl-h">' + esc(L(['Share', 'شارك'])) + '</h2><div class="tl-grid">' + btile('s-sync', SYNC, ['Devices', 'الأجهزة']) + btile('grp-open', A.icon('talk', 24), ['Group', 'المجموعة']) + '</div></section></div>';
    return { html: '<header class="gu-hero">' + A.woodHead() + '<div class="gu-hero-in"><div class="gu-hero-b"><a class="abtn" href="#/home" aria-label="' + esc(L(['Back', 'رجوع'])) + '">' + A.icon('back', 20) + '</a><span class="abar">' + A.dn() + '</span></div><div class="gu-hero-t"><b class="dates">' + Voice.dateLine() + '</b><h1>' + esc(L(teach ? ['Class', 'الصف'] : ['Family', 'الأسرة'])) + '</h1><p>' + esc(sum) + '</p>' + go1 + '</div><div class="family-head">' + me + '</div></div></header>' +
      '<div class="dwrap family-desk n' + Math.min(4, kids.length) + '"><div class="upd-band-slot">' + (window.Upd ? Upd.band() : '') + '</div>' + (A.recordCard ? A.recordCard() : '') + (need || nudge || day ? '<div class="family-actions">' + need + day + nudge + '</div>' : '') + '<h2 class="family-title">' + esc(L(teach ? ['Learners', 'المتعلّمون'] : ['Children', 'الأطفال'])) + '<span>' + N(kids.length) + '</span></h2><div class="fgrid">' + cards + '<a class="fc fc-add" href="#/parent/add">' + PLUS + '<span>' + esc(L(teach ? ['Add a learner', 'أضف متعلّمًا'] : ['Add a child', 'أضف طفلًا'])) + '</span></a></div>' + tools + '</div>' };
  }
  /* ---------- one child ---------- */
  function subjectRows(p) {
    var pid = p.id, st = A.stage(p), last = {}; A.D(pid).led.forEach(function (e) { var s = C.skill(e.s); if (s) last[s.room] = e.t; });
    var now = A.now().getTime(), rows = C.order.filter(function (r) { return r !== 'quran' && C.rooms[r].units.some(function (u) { return u.band <= st; }) && !(p.off || {})[r]; }).map(function (r) {
      var R = C.rooms[r], mine = R.units.filter(function (u) { return u.band <= st && u.skills.length; });
      var nx = C.next(r, pid), unit = nx && mine.filter(function (u) { return u.skills.indexOf(nx) >= 0; })[0], y = unit ? unit.y : Flow.yearOf(p), all = 0, met = 0;
      if (mine.length && !mine.some(function (u) { return u.y === y; })) {
        var ys = mine.map(function (u) { return u.y; }).sort(function (a, b) { return a - b; });
        var below = ys.filter(function (v) { return v <= y; });
        y = below.length ? below[below.length - 1] : ys[0];
      }
      mine.forEach(function (u) { if (u.y === y) u.skills.forEach(function (s) { all++; if (M.met(s.id, pid)) met++; }); });
      var idle = last[r] ? Math.floor((A.now().getTime() - last[r]) / DAY) : null;
      var mark = Chart.year(r, pid, y) || Chart.room(r, pid) || Chart.steps(met, all);
      return { t: last[r] || 0, h: '<a class="sr h-' + R.hue + '" href="#/parent/' + pid + '/log"><span class="sr-n">' + esc(L(R.name)) + '</span><span class="sr-y">' + esc(L(C.yearName(y))) + '</span><span class="sr-ch">' + mark + '</span><span class="sr-c">' + N(met) + '/' + N(all) + '</span>' + (idle != null && idle >= 7 ? '<span class="sr-w">' + esc(L(['Last visited ' + idle + ' days ago', 'آخر مرة قبل ' + A.arCount(idle, ['يوم', 'يومين', 'أيام', 'يومًا'])])) + '</span>' : idle == null ? '<span class="sr-w no">' + esc(L(['Not started yet', 'لم يبدأ بعد'])) + '</span>' : '') + '</a>' };
    }).sort(function (a, b) { return a.t - b.t; });
    if (!rows.some(function (x) { return x.t; })) return '<p class="gu-none">' + esc(L(['No subjects started yet. If they already know some of the material, set their starting level first.', 'لم تبدأ أي مادة بعد. إن كان يعرف بعض الدروس من قبل، فحدّد مستواه أولًا.'])) + '</p><a class="gu-link" href="#/parent/' + pid + '/rooms">' + esc(L(['Set their level', 'حدّد المستوى'])) + A.icon('next', 16) + '</a>';
    var left = rows.filter(function (x) { return now - x.t >= 7 * DAY; }).length, n = Math.max(3, Math.min(5, left)), html = function (l) { return l.map(function (x) { return x.h; }).join(''); };
    return (left ? '' : '<p class="gu-none">' + esc(L(['Every subject has been visited this week.', 'زار كل المواد هذا الأسبوع.'])) + '</p>') + html(rows.slice(0, n)) + (rows.length > n ? '<details class="gu-more"><summary>' + esc(L(['All subjects', 'كل المواد'])) + '</summary>' + html(rows.slice(n)) + '</details>' : '');
  }
  function activity(p) {
    var d = A.D(p.id), ev = [];
    d.led.forEach(function (e) { if (e.k === 'forge') { var s = C.skill(e.s); if (s) ev.push({ t: e.t, ic: 'keys', x: L(s.title), y: L(C.rooms[s.room].name) }); } });
    A.ofRooms(d.exams).forEach(function (x) { ev.push({ t: x.t, ic: 'target', x: L(C.rooms[x.r].name) + ' · ' + L(C.yearName(x.y)), y: N(x.p) + '%' }); });
    A.ofRooms(d.certs).forEach(function (x) { ev.push({ t: x.t, ic: 'star', x: L(C.rooms[x.r].name) + ' · ' + L(C.yearName(x.y)), y: L(['Certificate', 'شهادة']) }); });
    ev.sort(function (a, b) { return b.t - a.t; });
    return ev.slice(0, 4).map(function (e) { return '<div class="ev2">' + A.icon(e.ic, 18) + '<span class="grow"><b>' + esc(e.x) + '</b><small>' + esc(e.y) + '</small></span><time>' + new Date(e.t).toLocaleDateString(A.ar() ? 'ar-u-nu-arab' : 'en-GB', { day: 'numeric', month: 'short' }) + '</time></div>'; }).join('');
  }
  /* one thing waiting for a grown-up, with the way to deal with it on the same line */
  function needRow(x, p) {
    var pid = esc(p.id), go = ' ' + A.icon('next', 18), btns = '', pic = '<span class="gu-i">' + A.icon(x.ic, 22) + '</span>', sub = x.sub, day = function (t) { return new Date(t).toLocaleDateString(A.ar() ? 'ar-u-nu-arab' : 'en-GB', { day: 'numeric', month: 'short' }); };
    var b = function (cls, attrs, t) { return '<button class="btn ' + cls + '" ' + attrs + '>' + esc(t) + '</button>'; };
    if (x.k === 'page') pic = '<span class="gu-pg">' + Book.svg(x.page.skill, x.page.page, x.page.d) + '</span>';
    if (x.k === 'flag') btns = b('sec', 'data-a="ws-guide" data-p="' + pid + '" data-s="' + esc(x.skill) + '"', L(['See the lesson', 'اعرض الدرس'])) + b('ghost', 'data-a="tu-seen" data-p="' + pid + '" data-id="' + esc(x.id) + '"', L(['Dealt with', 'عولج']));
    if (x.k === 'deed') {
      var rv = x.id === 'transfer:' + x.deed.skill && window.Revisit && Revisit.get(x.deed.skill); if (rv) sub += ' · ' + L(rv.adult);
      sub += ' · ' + day(x.deed.t);
      btns = b('sec', 'data-conf="1" data-id="' + esc(x.id) + '"', A.T('Yes')) + b('ghost', 'data-conf="0" data-id="' + esc(x.id) + '"', A.T('Not yet'));
    }
    if (x.k === 'sheet') {
      sub += ' · ' + day(x.sheet.sub || x.sheet.t) + (x.twin ? ' · ' + x.sheet.id : '');
      if (!x.mark) btns = b('sec', 'data-sdone="' + esc(x.sheet.id) + '"', L(['Done', 'أُنجزت'])) + b('ghost', 'data-sskip="' + esc(x.sheet.id) + '"', L(['Not used', 'لم تُستعمل']));
      /* a print that was cancelled looks the same to the app as one that came out, so a grown-up can always put it away */
      else if (!x.sheet.scr) btns = '<a class="btn sec" href="' + esc(x.href) + '">' + esc(L(['Mark it', 'صحّحها'])) + '</a>' + b('ghost', 'data-sskip="' + esc(x.sheet.id) + '"', L(['Not used', 'لم تُستعمل']));
    }
    if (x.k === 'stage') btns = b('sec', 'data-a="stage-ok" data-p="' + pid + '" data-n="' + x.up.now + '"', L(['That is fine', 'حسنًا'])) + b('ghost', 'data-a="stage-keep" data-p="' + pid + '" data-n="' + x.up.was + '"', L(['Stay in ' + A.STAGES[x.up.was].name[0], 'البقاء في «' + A.STAGES[x.up.was].name[1] + '»']));
    if (x.k === 'promise') btns = b('sec', 'data-kept="' + esc(x.id) + '"', A.T('Kept it'));
    var body = pic + '<span class="grow"><b>' + esc(x.t) + '</b><small>' + esc(sub) + '</small></span>';
    return btns ? '<div class="gu-need">' + body + '<span class="li-acts">' + btns + '</span></div>' : '<a class="gu-need" href="' + esc(x.href) + '">' + body + go + '</a>';
  }
  /* what to try, in one sentence that can be done at a kitchen table. From the lesson's own teaching notes where it has them. */
  function tryLine(f, p) {
    var id = f.root || f.s, spec = window.Workshop && Workshop.find(id), st = A.stage(p), m = null;
    if (f.kind === 'pattern') return L(M.ERR[f.e].fix);
    Object.keys(C.missions).some(function (k) { if (C.missions[k].skill === id && C.missions[k].t) m = C.missions[k]; return !!m; });
    if (m) return L(m.t);
    if (spec && spec.ask) return L(spec.ask);
    if (f.root) { var nm = L(C.skill(f.root).title); return L(['Pause the new lesson for now. Ask for one example of “' + nm + '” from memory, then work through one together.', 'اترك الدرس الجديد الليلة. اطلب مثالًا واحدًا على «' + nm + '» من الذاكرة، ثم حُلّا مثالًا معًا.']); }
    return L(st < 2 ? ['Try it with real things at home, and let them show you.', 'اعملاه بأشياء حقيقية من البيت، ودع الطفل يريك.'] : ['Ask them to explain it to you with a quick sketch. Wherever they pause is where to step in.', A.arHe(p, 'اطلب منه أن يشرحه لك برسم بسيط. وحيث يتوقف تكون المساعدة.', 'اطلب منها أن تشرحه لك برسم بسيط. وحيث تتوقف تكون المساعدة.')]);
  }
  function tonight(p) {
    var pid = p.id, ev = A.evidence(pid), fs = window.Tutor ? Tutor.findings(pid) : [], good = window.Tutor ? Tutor.strong(pid) : [], q = function (id) { var t = L(C.skill(id).title); return A.ar() ? '«' + t + '»' : '“' + t + '”'; };
    var count = function (r) { return r && r.n ? A.tallyText({ ok: r.ok, help: r.help, miss: r.miss }) : L(['No answers yet', 'لا إجابات بعد']); };
    var part = function (f, lead) {
      var help = f.root || f.s, head, why;
      if (f.kind === 'pattern') { head = L(M.ERR[f.e].t); why = L(['Seen ' + f.count + ' times lately, in ', 'ظهر ' + A.arCount(f.count, ['مرة', 'مرتين', 'مرات', 'مرة']) + ' مؤخرًا في ']) + f.skills.slice(0, 2).map(q).join(L([' and ', ' و'])); }
      else {
        head = L(C.skill(f.s).title); why = count(f.n) + '. ';
        if (f.kind === 'firm') why += L(['They know what comes before it. A different explanation will help more than extra practice.', 'المهارات السابقة تبدو ثابتة، فقد يفيد شرح جديد أكثر من تكرار التدريب.']);
        else if (f.kind === 'seen') why += L(['It builds on ' + q(f.root) + ', and they are not sure of that yet: ', 'يقوم على ' + q(f.root) + '، وهو غير ثابت أيضًا: ']) + count(f.r) + '.';
        else if (f.kind === 'fading') why += L(['It builds on ' + q(f.root) + '. They knew that before, but may have forgotten some of it.', 'يقوم على ' + q(f.root) + '، وكان معروفًا من قبل وقد يحتاج إلى مراجعة.']);
        else why += L(['It builds on ' + q(f.root) + '. We have not checked that yet, so ask about it first.', 'يقوم على ' + q(f.root) + '، ولم نتحقق منه بعد، فاسأل عنه أولًا.']);
      }
      return '<div class="gu-stuck' + (lead ? ' lead' : '') + '"><h3>' + esc(head) + '</h3><p>' + esc(why) + '</p><p class="gu-try"><b>' + esc(L(['Try', 'جرّب'])) + '</b> ' + esc(tryLine(f, p)) + '</p><div class="gu-b"><button class="btn ' + (lead ? 'pri' : 'sec') + '" data-a="ws-guide" data-p="' + esc(pid) + '" data-s="' + esc(help) + '">' + A.icon('hand', 19) + '<span>' + esc(L(['Five minutes together', 'خمس دقائق معًا'])) + '</span></button>' + (Tutor.askable(C.skill(help)) ? '<button class="btn ghost" data-a="tu-plan" data-p="' + esc(pid) + '" data-s="' + esc(help) + '">' + esc(L(['Add to today', 'أضفه إلى اليوم'])) + '</button>' : '') + '</div></div>';
    };
    var secure = good.length ? '<p class="gu-good">' + A.icon('check', 18) + '<span>' + esc(L(['Solid right now: ', 'ثابت الآن: '])) + good.map(function (r) { return esc(L(C.skill(r.id).title)); }).join(' · ') + '</span></p>' : '';
    var body = fs.length ? part(fs[0], true) + (fs.length > 1 ? '<details class="gu-more"><summary>' + esc(L([(fs.length - 1) + ' more to watch', 'أمور أخرى للمتابعة: ' + N(fs.length - 1)])) + '</summary>' + fs.slice(1).map(function (f) { return part(f); }).join('') + '</details>' : '')
      : '<p class="gu-none">' + esc(ev.few ? L([ev.n ? 'Too early to tell yet. ' + (ev.n === 1 ? '1 answer' : ev.n + ' answers') + ' in the last 30 days is not enough to go on.' : 'Too early to tell yet. After a few more lessons, you will see here what they find hard.', ev.n ? 'من المبكر الحكم الآن. ' + A.arCount(ev.n, ['إجابة واحدة', 'إجابتان', 'إجابات', 'إجابة']) + ' في آخر ٣٠ يومًا لا تكفي لرصد الأنماط.' : 'من المبكر الحكم الآن. بعد بضعة دروس ستظهر هنا أي مواضع تحتاج مساعدة.']) : L(['They are not stuck on anything right now.', 'لا توجد موضوعات متعثّرة حاليًا.'])) + '</p>';
    return '<section class="gu-sec gu-tonight" aria-labelledby="gu-t"><h2 id="gu-t">' + esc(fs.length ? L(['Where they are stuck, and how to help', 'أين يتعثّر، وكيف تساعده']) : L(['Needs extra help', 'مواضع تحتاج مساعدة'])) + '</h2>' + body + secure + '</section>';
  }
  /* the path as it went: what was done and how, then what is left, with a way to skip a stop */
  function todayList(p, r, label) {
    var pid = p.id, won = '<span class="gu-won">' + A.icon('keys', 16) + esc(L(['Mastered', 'أتقنه'])) + '</span>';
    var room = function (s) { return s.t === 'lesson' && C.skill(s.s) ? L(C.rooms[C.skill(s.s).room].name) : ''; };
    var row = function (x) { var note = x.skipped ? L(['Skipped by a grown-up', 'تخطّاه أحد الكبار']) : x.done ? x.note || room(x.s) : room(x.s); return '<div class="gu-st' + (x.done ? ' ok' : '') + (x.skipped ? ' sk' : '') + '"><span class="stepn' + (x.done && !x.skipped ? ' ok' : '') + '">' + (x.done && !x.skipped ? A.icon('check', 14) : N(x.i + 1)) + '</span><span class="grow"><b>' + esc(label(x.s)) + '</b>' + (note ? '<small>' + esc(note) + '</small>' : '') + '</span>' + (x.won ? won : '') + (x.done ? '' : '<button class="btn sm ghost" data-skip="' + x.i + '" aria-label="' + esc(L(['Skip ', 'تخطَّ ']) + label(x.s)) + '">' + esc(L(['Skip', 'تخطَّ'])) + '</button>') + '</div>'; };
    var done = r.rows.filter(function (x) { return x.done; }), left = r.rows.filter(function (x) { return !x.done; });
    var also = r.also.length ? '<h3 class="gu-h3">' + esc(L(['Extra lessons done today', 'دروس إضافية أُنجزت اليوم'])) + '</h3>' + r.also.slice(0, 6).map(function (x) { return '<div class="gu-st ok"><span class="stepn ok">' + A.icon('check', 14) + '</span><span class="grow"><b>' + esc(L(C.skill(x.id).title)) + '</b>' + (x.note ? '<small>' + esc(x.note) + '</small>' : '') + '</span>' + (x.won ? won : '') + '</div>'; }).join('') : '';
    var why = r.why.length ? '<p class="gu-why">' + r.why.map(function (w) { return esc(L(w)); }).join(' ') + '</p>' : '';
    return '<section class="gu-sec" aria-labelledby="gu-d"><h2 id="gu-d">' + esc(done.length || r.also.length ? L(['Done today', 'ما أُنجز اليوم']) : L(['Today’s plan', 'خطة اليوم'])) + '</h2>' + done.map(row).join('') + also +
      (left.length ? '<details class="gu-more"' + (done.length || r.also.length ? '' : ' open') + '><summary>' + esc(L([left.length + (left.length === 1 ? ' stop left' : ' stops left') + (r.off ? '' : ': ' + label(left[0].s)), 'بقي ' + A.arCount(left.length, ['محطة واحدة', 'محطتان', 'محطات', 'محطة']) + (r.off ? '' : ': ' + label(left[0].s))])) + '</summary>' + left.map(row).join('') + why + '</details>' : why) + '</section>';
  }
  function ahead(p) {
    var pid = p.id, st = A.stage(p); if (st === 0) return '';
    var days = Flow.preview(pid, 7), pr = Flow.prep(pid), shown = days.slice(0, 4);
    var need = pr.need.length ? '<p class="gu-ready in"><b>' + esc(L(['Have ready for tomorrow', 'جهّز للغد'])) + '</b>' + pr.need.map(function (x) { return '<span>' + esc(L(x.m.materials)) + '</span>'; }).join('') + '</p>' : '';
    return '<section class="gu-sec" aria-labelledby="gu-n"><h2 id="gu-n">' + esc(L(['Coming up this week', 'قادم هذا الأسبوع'])) + '</h2>' + need + shown.map(function (d, i) {
      return '<div class="gu-day"><b>' + esc(i ? dayName(d.date) : L(['Tomorrow', 'غدًا'])) + '</b><div>' + (d.kind === 'rest' ? '<small>' + esc(L(['Rest day: Qurʾān and offline activities', 'راحة: القرآن وأنشطة واقعية'])) + '</small>' : d.kind === 'light' ? '<small>' + esc(L(['Review and making things, no new lessons', 'مراجعة ومشاريع عملية، بلا دروس جديدة'])) + '</small>' : d.lessons.length ? d.lessons.map(function (s) { return '<button class="gu-ls h-' + C.rooms[s.room].hue + '" data-a="ws-guide" data-p="' + esc(pid) + '" data-s="' + esc(s.id) + '"><i class="rdot"></i><span>' + esc(L(s.title)) + '</span></button>'; }).join('') : '<small>' + esc(L(['Every open lesson is finished', 'أُنجزت كل الدروس المتاحة'])) + '</small>') + '</div></div>';
    }).join('') + '<a class="gu-link" href="#/parent/' + esc(pid) + '/plan">' + esc(L(['See the full plan', 'عرض الخطة كاملة'])) + A.icon('next', 16) + '</a></section>';
  }
  A.tDash = function (p, label) {
    var pid = p.id, s = stats(p), st = A.stage(p), d = A.D(pid), r = A.dayRead(pid), line = todayLine(p, r), list = A.needs(p), round = Plan.round(pid);
    /* the code printed on a sheet tells two copies apart: shown only when two waiting sheets share a title */
    var seen = {}; list.forEach(function (x) { if (x.k === 'sheet') seen[x.sub] = (seen[x.sub] || 0) + 1; }); list.forEach(function (x) { if (x.k === 'sheet' && seen[x.sub] > 1) x.twin = true; });
    var used = Math.round(Plan.used(pid) / 60000), limit = Plan.limit(p) + ((d.extra || {})[A.day()] || 0);
    var sit = st <= 1 && !r.off ? Plan.today(pid).stops.filter(function (x) { return !x.done && (x.t === 'lesson' || x.t === 'nursery'); })[0] : null;
    var sitRow = sit ? '<button class="gu-need" data-a="fam-go" data-id="' + esc(pid) + '"><span class="gu-i">' + A.icon('hand', 22) + '</span><span class="grow"><b>' + esc(L(['Next lesson to sit together for', 'الدرس التالي الذي تجلس معه فيه'])) + '</b><small>' + esc(label(sit)) + '</small></span> ' + A.icon('next', 18) + '</button>' : '';
    var waiting = list.length + (sit ? 1 : 0);
    var brief = '<div class="glance-item ' + (waiting ? 'attn' : 'good') + '"><b>' +
      (waiting ? N(waiting) : A.icon('check', 24)) + '</b><small>' +
      esc(L(waiting ? ['Waiting for you', 'يحتاج إليك الآن'] : ['All caught up', 'كل شيء منجز'])) + '</small></div>';
    if (st && s.recall != null) brief += '<div class="glance-item"><b>' + N(s.recall) + L(['%', '٪']) +
      '</b><small>' + esc(L(['Remembered after a break (30 days)', 'التذكّر بعد فترة (٣٠ يومًا)'])) + '</small></div>';
    var lead = '<section class="gu-lead lead-brief"><div class="lead-main"><h2>' + esc(line.big) + '</h2><p>' + esc([line.small, round > 1 ? L(['round ' + round, 'الجولة ' + N(round)]) : '', used ? L([used + ' of ' + limit + ' screen minutes used', 'استُعمل ' + N(used) + ' من ' + N(limit) + ' دقيقة شاشة']) : ''].filter(Boolean).join(' · ')) + '</p>' + dayPath(r) + '</div><div class="lead-side">' + brief + '</div></section>';
    var needs = '<section class="gu-sec gu-needs" aria-labelledby="gu-w"><h2 id="gu-w">' + esc(L(['Waiting for you', 'يحتاج إليك الآن'])) + (waiting ? '<span class="count-pill">' + N(waiting) + '</span>' : '') + '</h2>' + (list.length || sitRow ? list.slice(0, 6).map(function (x) { return needRow(x, p); }).join('') + sitRow + (list.length > 6 ? '<details class="gu-more"><summary>' + esc(L([(list.length - 6) + ' more', N(list.length - 6) + ' أخرى'])) + '</summary>' + list.slice(6).map(function (x) { return needRow(x, p); }).join('') + '</details>' : '') : '<p class="gu-none">' + A.icon('check', 20) + '<span>' + esc(L(['All caught up. Nothing is waiting for you.', 'كل شيء منجز، لا يوجد ما ينتظرك.'])) + '</span></p>') + '</section>';
    /* four figures, each with what it means. A figure without enough behind it says so. */
    var fig = function (v, t, more) { return '<div class="kpi"><b>' + v + '</b><small>' + esc(t) + '</small>' + (more ? '<em>' + esc(more) + '</em>' : '') + '</div>'; };
    var none = !d.led.length && !Object.keys(d.time).concat(Object.keys(d.screen || {})).length, wkDays = A.lastDays(pid, 7), active = wkDays.filter(function (x) { return x.ms > 0; }).length;
    var kpi = '<section class="gu-sec" aria-labelledby="gu-k"><h2 id="gu-k">' + esc(L(['The last seven days', 'آخر سبعة أيام'])) + '</h2>' + (none ? '<p class="gu-none">' + esc(L(['Nothing yet. This fills in after the first lesson.', 'لا يوجد نشاط مسجّل بعد. سيمتلئ هذا بعد أول درس.'])) + '</p></section>' : '<div class="kpis">' + fig(mins(s.week), L(['learning', 'تعلّم']), L([active + ' of 7 days', N(active) + ' من ٧ أيام'])) +
      (st > 0 ? fig(N(s.keys), L(['lessons learned in all', 'دروس أُتقنت إجمالًا']), s.fresh ? L([s.fresh + ' new this week', N(s.fresh) + ' جديد هذا الأسبوع']) : L(['none new this week', 'لا جديد هذا الأسبوع'])) + (s.recall == null ? fig('–', L(['remembered later', 'تذكّره لاحقًا']), L(['too few reviews to tell yet', 'المراجعات قليلة، لا نحكم بعد'])) : fig(N(s.recall) + L(['%', '٪']), L(['remembered later', 'تذكّره لاحقًا']), L([s.ret.ok + ' of ' + s.ret.of + ' in 30 days', N(s.ret.ok) + ' من ' + N(s.ret.of) + ' في ٣٠ يومًا']))) + fig(N(s.due), L(['due for review', 'حان وقت مراجعته']), L(['put back in the plan', 'تعود تلقائيًا في الخطة'])) : '') + '</div>' + (st > 0 && A.practiceWeek ? A.practiceWeek(pid, { parent: true }) : Chart.minutes(wkDays, Math.max.apply(null, [600000].concat(wkDays.map(function (x) { return x.ms; }))))) + '</section>');
    var marking = '#/marking/' + esc(encodeURIComponent(pid));
    var hz = st > 0 ? Hifz.state(pid) : null, cur = hz && window.QURAN.order[hz.i];
    var qc = hz ? '<a class="gu-sec gu-row dq" href="#/parent/' + pid + '/hear"><h2>' + esc(L(C.rooms.quran.name)) + '</h2><p>' + esc(L(['Learning ', 'يحفظ الآن '])) + '<b>' + esc(cur ? A.surahName(cur) : '–') + '</b> · ' + esc(L([(hz.finished || []).length + ' sūrahs finished', 'سور مكتملة: ' + N((hz.finished || []).length)])) + ' · ' + esc(L([Object.keys(hz.u).length + ' āyāt kept', 'آيات محفوظة: ' + N(Object.keys(hz.u).length)])) + '</p>' + A.icon('next', 18) + '</a>' : '';
    var pages = st > 0 && window.Book ? Book.list(pid) : [], bk = st > 0 && window.Book ? '<a class="gu-sec gu-row" href="#/parent/' + pid + '/book"><h2>' + esc(L(['Workbook', 'الدفتر'])) + '</h2><p>' + esc(pages.length ? L([pages.length === 1 ? '1 page written' : pages.length + ' pages written', A.arCount(pages.length, ['صفحة واحدة مكتوبة', 'صفحتان مكتوبتان', 'صفحات مكتوبة', 'صفحة مكتوبة'])]) : L(['No pages written yet', 'لم يُكتب شيء بعد'])) + '</p>' + A.icon('next', 18) + '</a>' : '';
    var teen = st >= 3 ? '<a class="gu-sec gu-row tln" href="' + marking + '"><h2>' + esc(L(['Summary and shared work', 'الملخص والأعمال المشتركة'])) + '</h2><p>' + esc(L(['Work they chose to share with you', 'ما اختار أن يشاركه معك'])) + '</p>' + A.icon('next', 18) + '</a>' : '';
    var acts = activity(p);
    var subj = st > 0 ? '<section class="gu-sec" aria-labelledby="gu-s"><h2 id="gu-s">' + esc(L(['Subjects to check on', 'المواد التي تحتاج متابعة'])) + '</h2>' + subjectRows(p) + '</section>' : '<section class="gu-sec"><h2>' + esc(L(['Your notes', 'ملاحظاتك'])) + '</h2>' + ((d.obs || []).length ? d.obs.slice(-4).reverse().map(function (o) { return '<div class="gu-st"><span class="grow"><b>' + esc(o.title) + '</b><small>' + esc([o.value, new Date(o.t).toLocaleDateString(A.ar() ? 'ar-u-nu-arab' : 'en-GB', { day: 'numeric', month: 'short' })].filter(Boolean).join(' · ')) + '</small></span></div>'; }).join('') : '<p class="gu-none">' + esc(L(['No notes yet. After each activity, pick a quick note on how it went.', 'لا ملاحظات بعد. بعد كل نشاط اختر ملاحظة سريعة عما رأيته.'])) + '</p>') + '</section>';
    return lead + '<div class="dcols"><div class="dcol">' + needs + (st > 0 ? tonight(p) : '') + todayList(p, r, label) + ahead(p) + '</div><div class="dcol">' + kpi + subj + '<div class="gu-rows">' + bk + qc + teen + '</div>' + (acts ? '<section class="gu-sec" aria-labelledby="gu-r"><h2 id="gu-r">' + esc(L(['Recently mastered', 'أُتقن مؤخرًا'])) + '</h2>' + acts + '</section>' : '') + '</div></div>';
  };
  /* ---------- the media library: a gallery ---------- */
  var KIND = { youtube: 'play', video: 'video', audio: 'speak', image: 'eye', html: 'sparkle' };
  function thumb(m) {
    var ic = '<i class="mth-ic">' + A.icon(KIND[m.kind] || 'note', 20) + '</i>';
    if (m.kind === 'youtube') return '<span class="mth mth-video">' + A.art((C.rooms[roomOf(m)] || {}).art || 'book',64) + ic + '</span>';
    if (m.kind === 'image') return '<span class="mth"><img src="media/' + encodeURIComponent(m.ref) + '" alt="">' + '</span>';
    return '<span class="mth mth-' + esc(m.kind) + '">' + ic + '</span>';
  }
  function roomOf(m) { var a = m.attach || {}; if (a.type === 'room') return a.id; if (a.type === 'unit') return C.units[a.id] && C.units[a.id].room; var s = C.skill(a.id); return s && s.room; }
  function mediaLib() {
    var list = Media.list().slice().reverse();
    return { html: appbar(L(['Media', 'الوسائط']), '', 'parent') + '<div class="dwrap">' + Library.parents() + (list.length ? '<div class="mgrid">' + list.map(function (m) { var R = C.rooms[roomOf(m)]; return '<button class="mi" data-a="m-edit" data-id="' + esc(m.id) + '">' + thumb(m) + '<b>' + esc(m.title) + '</b><small>' + esc(R ? L(R.name) : '') + '</small></button>'; }).join('') + '</div>' : '<button class="mempty" data-a="m-add"><span>' + PLUS + '</span><b>' + esc(L(['Add your first', 'أضف أول عنصر'])) + '</b></button>') + '</div>' + (list.length ? '<button class="fab" data-a="m-add" aria-label="' + esc(L(['Add', 'إضافة'])) + '">' + PLUS + '</button>' : '') };
  }
  A.acts['m-add'] = function () {
    var opt = function (a, ic, t) { return '<button class="ao" data-add="' + a + '">' + (ic.charAt(0) === '<' ? ic : A.icon(ic, 26)) + '<span>' + esc(L(t)) + '</span></button>'; };
    A.sheet(L(['Add', 'إضافة']), '<div class="ao-g">' + opt('link', 'play', ['YouTube', 'يوتيوب']) + opt('image/*', PHOTO, ['Image', 'صورة']) + opt('video/*', 'video', ['Video', 'فيديو']) + opt('audio/*', 'speak', ['Audio', 'صوت']) + opt('text/html', 'sparkle', ['Simulation', 'محاكاة']) + '</div><p class="ref" style="margin-top:12px">' + esc(L(['Files can be up to 1 GB each. They stay on your family’s own devices.', 'يصل حجم الملف الواحد إلى ١ غيغابايت، وتبقى الملفات على أجهزة أسرتك فقط.'])) + '</p>', function (sh) {
      $$('[data-add]', sh).forEach(function (b) { b.onclick = function () {
        var t = b.dataset.add;
        if (t === 'link') { linkSheet(); return; }
        A.closeSheet();
        Media.onPicked = function (ref, kind, name) { var m = Media.add({ kind: kind, ref: ref, title: (name || '').replace(/\.[^.]+$/, ''), when: 'shelf', ages: [0, 1, 2, 3, 4], attach: { type: 'room', id: 'math' } }); A.rerender(); editSheet(m.id); };
        A.N.call('mediaPickType', t);
      }; });
    });
  };
  function linkSheet() {
    A.sheet(L(['YouTube', 'يوتيوب']), '<input class="tin" id="m-url" inputmode="url" placeholder="https://youtu.be/…"><button class="btn pri wide" id="m-go" style="margin-top:12px">' + esc(L(['Continue', 'متابعة'])) + '</button>', function (sh) {
      var i = $('#m-url', sh); setTimeout(function () { i.focus(); }, 200);
      $('#m-go', sh).onclick = function () { var q = Media.parse(i.value); if (!q) { window.Fx.shake(i); return; } var m = Media.add({ kind: q.kind, ref: q.ref, start: q.start || 0, title: L(['New video', 'مقطع جديد']), when: 'shelf', ages: [0, 1, 2, 3, 4], attach: { type: 'room', id: 'math' } }); A.closeSheet(); A.rerender(); setTimeout(function () { editSheet(m.id); }, 260); };
    });
  }
  function editSheet(id) {
    var m = Media.get(id); if (!m) return;
    var when = m.when || 'shelf', stageChip = function (i) { return '<button class="chip2 ' + (m.ages.indexOf(i) >= 0 ? 'on' : '') + '" data-age="' + i + '">' + esc(L(A.STAGES[i].ages)) + '</button>'; };
    var wc = function (v, t) { return '<button class="chip2 ' + (when === v ? 'on' : '') + '" data-when="' + v + '">' + esc(L(t)) + '</button>'; };
    var at = m.attach || { type: 'room', id: 'math' }, rid = roomOf(m) || 'math';
    var rows = C.order.map(function (r) { return '<option value="' + r + '"' + (rid === r ? ' selected' : '') + '>' + esc(L(C.rooms[r].name)) + '</option>'; }).join('');
    var lessonOpts = function (r) { var h = '<option value="">' + esc(L(['Whole subject', 'المادة كلها'])) + '</option>'; C.rooms[r].units.slice().sort(function (a, b) { return a.y - b.y; }).forEach(function (u) { h += '<optgroup label="' + esc(L(C.yearName(u.y)) + ' · ' + L(u.title)) + '">' + u.skills.map(function (s) { return '<option value="' + s.id + '"' + (at.type === 'skill' && at.id === s.id ? ' selected' : '') + '>' + esc(L(s.title)) + '</option>'; }).join('') + '</optgroup>'; }); return h; };
    var href = m.kind === 'html' ? '#/lab/h-' + m.id : '#/watch/' + m.id;
    A.sheet(L(['Details', 'التفاصيل']), '<div class="ed">' + thumb(m) + '<div class="field"><label>' + esc(L(['Title', 'العنوان'])) + '</label><input class="tin" id="e-t" value="' + esc(m.title) + '"></div><div class="field"><label>' + esc(L(['Subject', 'المادة'])) + '</label><select id="e-r" aria-label="' + esc(L(['Subject', 'المادة'])) + '">' + rows + '</select></div><div class="field"><label>' + esc(L(['Lesson', 'الدرس'])) + '</label><select id="e-l" aria-label="' + esc(L(['Lesson', 'الدرس'])) + '">' + lessonOpts(rid) + '</select></div><div class="field" id="e-wf"' + (at.type === 'skill' ? '' : ' hidden') + '><label>' + esc(L(['Shows', 'يظهر'])) + '</label><div class="chips">' + wc('shelf', ['On the shelf', 'على الرف']) + wc('before', ['Before', 'قبل']) + wc('after', ['After', 'بعد']) + '</div></div><div class="field"><label>' + esc(L(['Ages', 'الأعمار'])) + '</label><div class="chips">' + [0, 1, 2, 3, 4].map(stageChip).join('') + '</div></div><div class="trow"><a class="btn pri" id="e-p" href="' + href + '">' + (m.kind === 'image' ? A.icon('eye', 18) : A.icon('play', 18)) + '<span>' + esc(m.kind === 'image' ? L(['Open', 'فتح']) : L(['Play', 'تشغيل'])) + '</span></a><button class="btn sec" id="e-d">' + A.icon('trash', 18) + '<span>' + esc(L(['Delete', 'حذف'])) + '</span></button></div></div>', function (sh) {
      var save = function () { var t = $('#e-t', sh).value.trim(); if (t) m.title = t; var l = $('#e-l', sh).value, r = $('#e-r', sh).value; m.attach = l ? { type: 'skill', id: l } : { type: 'room', id: r }; m.when = l ? when : 'shelf'; A.saveNow(); A.__mediaDirty = true; };
      $('#e-t', sh).onchange = save;
      $('#e-r', sh).onchange = function () { var sel = $('#e-l', sh); at = { type: 'room', id: this.value }; sel.innerHTML = lessonOpts(this.value); sel.value = ''; var bt = sel.nextSibling; if (bt && bt.querySelector) bt.querySelector('.pk-t').textContent = L(['Whole subject', 'المادة كلها']); $('#e-wf', sh).hidden = true; save(); };
      $('#e-l', sh).onchange = function () { $('#e-wf', sh).hidden = !this.value; save(); };
      $$('[data-when]', sh).forEach(function (b) { b.onclick = function () { when = b.dataset.when; $$('[data-when]', sh).forEach(function (x) { x.classList.toggle('on', x === b); }); save(); }; });
      $$('[data-age]', sh).forEach(function (b) { b.onclick = function () { var i = +b.dataset.age, k = m.ages.indexOf(i); if (k >= 0) m.ages.splice(k, 1); else m.ages.push(i); b.classList.toggle('on', k < 0); A.saveNow(); }; });
      $('#e-p', sh).onclick = function (event) {
        event.preventDefault();
        if (!A.grownOpen()) { A.closeSheet(); A.rerender(); return; }
        save(); A.closeSheet(); Media.preview(m);
      };
      $('#e-d', sh).onclick = function () { if (this.dataset.arm !== '1') { this.dataset.arm = '1'; this.querySelector('span').textContent = L(['Tap again', 'انقر مجددًا']); return; } Media.remove(m.id); A.closeSheet(); A.rerender(); };
    });
  }
  A.acts['m-edit'] = function (t) { editSheet(t.dataset.id); };
  var close0 = A.closeSheet; A.closeSheet = function () { var r = close0(); if (A.__mediaDirty && A.route() === 'parent/media') { A.__mediaDirty = false; A.rerender(); } return r; };
  A.family = family; A.teachingWeek = teachingWeek; A.mediaLib = mediaLib;
})();
