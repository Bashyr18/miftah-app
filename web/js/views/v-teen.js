/* The app from age 12. A student runs their own study here: a clear day, a syllabus instead of a map, a record instead of a key ring, and real study tools.
   No scenes, no rays, no spoken prompts. The memory system underneath is the same one.
   The look is the house's own (css/19-teen.css): one lit band of the carved door on the day's page, the subjects' photographs, plain lines. */
(function () {
  'use strict';
  var A = window.A, C = window.C, M = window.M, Plan = window.Plan, Flow = window.Flow, Hifz = window.Hifz, Fx = window.Fx, Voice = window.Voice, I = window.I;
  var Chart = window.Chart;
  var $ = A.$, esc = A.esc, L = A.L, DAY = 864e5;
  var isTeen = function () { return A.P() && A.stage() >= 3; };
  var N = function (x) { return A.num(x); };
  function nav(on) {
    var t = function (k, ic, a) { return '<a href="#/' + k + '" class="' + (on === k ? 'on' : '') + '">' + A.icon(ic, 21) + '<span>' + esc(L(a)) + '</span></a>'; };
    return '<nav class="nav" aria-label="' + esc(L(['Sections', 'الأقسام'])) + '">' + t('home', 'path', ['Today', 'اليوم']) + t('rooms', 'rooms', ['Subjects', 'المواد']) + t('study', 'book', ['Study', 'الدراسة']) + t('keys', 'keys', ['Record', 'السجل']) + '</nav>';
  }
  function head(title, sub, back, side) { return '<header class="th t-head"><div class="grow">' + (back ? '<a class="backp" href="#/' + back[0] + '">' + A.icon('back', 18) + '<span>' + esc(L(back[1])) + '</span></a>' : '') + '<h1 dir="auto">' + esc(title) + '</h1>' + (sub ? '<p>' + esc(sub) + '</p>' : '') + '</div>' + (side || '') + '</header>'; }
  /* whole days on the calendar: tomorrow is 1, whatever the hour */
  function daysTo(iso) { var n = A.now(), a = String(iso).split('-'); return Math.round((Date.UTC(+a[0], a[1] - 1, +a[2]) - Date.UTC(n.getFullYear(), n.getMonth(), n.getDate())) / DAY); }
  /* a number with its noun, right in both languages */
  function count(n, w) { var m = n % 100; return A.ar() ? (n === 1 ? w[2] : n === 2 ? w[3] : N(n) + ' ' + (m >= 3 && m <= 10 ? w[4] : m > 10 ? w[5] : w[6] || w[5])) : n + ' ' + (n === 1 ? w[0] : w[1]); }
  var W_DAY = ['day', 'days', 'يوم واحد', 'يومان', 'أيام', 'يومًا', 'يوم'], W_WORD = ['word', 'words', 'كلمة واحدة', 'كلمتان', 'كلمات', 'كلمة'];
  function when(n) { return n === 0 ? L(['today', 'اليوم']) : n === 1 ? L(['tomorrow', 'غدًا']) : L(['in ', 'بعد ']) + (A.ar() && n === 2 ? 'يومين' : count(n, W_DAY)); }
  function photo(id, big) { var h = A.portalImg(id, !big); return h ? '<span class="t-ph t-ph-' + id + '">' + h + '</span>' : ''; }
  function bar(n, of) { return Chart ? Chart.steps(n, of) : ''; }
  function link(href, ic, title, sub, more) { return '<a class="t-link" href="' + href + '">' + A.icon(ic, 22) + '<span class="grow"><b>' + esc(L(title)) + '</b>' + (sub ? '<small dir="auto">' + esc(sub) + '</small>' : '') + '</span>' + (more || '') + A.icon('next', 18) + '</a>'; }
  function roomStats(r, pid) {
    var p = A.profile(pid), st = A.stage(p), all = 0, met = 0, fl = Flow.floorOf(p, r.id), yr = Flow.yearOf(p), cap = p && p.ahead ? 99 : yr + 1;
    r.units.forEach(function (u) { if (u.band > st || u.y < fl || u.y > cap) return; u.skills.forEach(function (s) { all++; if (M.met(s.id, pid)) met++; }); });
    return { all: all, met: met };
  }
  /* lessons that are fading, without the subjects a family has put away */
  function fading() { var p = A.P(); return M.due().filter(function (x) { return !(p.off || {})[C.skill(x.s).room]; }); }
  A.Teen = { nav: nav, head: head, daysTo: daysTo, count: count, when: when, photo: photo, bar: bar, link: link, roomStats: roomStats, fading: fading, DAY: W_DAY, WORD: W_WORD };
  /* ---------- today ---------- */
  function mins(s) { var m = Plan.est(s, A.stage()); return m < 1 ? '' : N(Math.round(m)) + ' ' + esc(L(['min', 'د'])); }
  function roomOfStop(s) { var u = s.t === 'check' && C.units[s.unit], k = s.t === 'lesson' && C.skill(s.s); return s.t === 'hifz' ? 'quran' : s.room || (u && u.room) || (k && k.room) || ''; }
  var STOP_ICON = { review: 'refresh', read: 'book', move: 'sun', mission: 'hand' };
  var baseHome = A.V.home;
  A.V.home = function (a, r) {
    if (!isTeen()) return baseHome(a, r);
    var p = A.P(), d = A.D(), pl = Plan.today(), nx = Plan.nextStop(), res = A.resumeOf(), sk = res && C.skill(res.skill), go = A.icon('next', 20), onScr = null;
    var exam = (p.exams || []).filter(function (e) { return daysTo(e.date) >= 0; }).sort(function (x, y) { return x.date < y.date ? -1 : 1; })[0];
    var due = fading().length, cards = flashDue().length, doneN = pl.stops.filter(function (s) { return s.done; }).length, left = Math.round(Plan.left());
    /* the one thing to do now: a lesson left half way, or the next stop of the day */
    var now, ns = nx >= 0 && pl.stops[nx], ni = ns && A.stopInfo(ns);
    var say = function (small, title, sub, btns) { return '<div class="tnext t-now">' + (small ? '<small>' + small + '</small>' : '') + '<h2 dir="auto">' + esc(title) + '</h2>' + (sub ? '<p>' + esc(sub) + '</p>' : '') + (btns ? '<div class="t-now-b">' + btns + '</div>' : '') + '</div>'; };
    if (sk) now = say(esc(L(['Pick up where you left off', 'تابع من حيث توقفت'])), L(sk.title), L(C.rooms[sk.room].name), '<button class="btn hs-go" data-a="go-resume">' + esc(L(['Continue', 'تابع'])) + go + '</button>');
    else if (ns) now = say(esc(L(doneN ? ['Up next', 'التالي'] : ['Up first today', 'أول مهام اليوم'])) + (mins(ns) ? ' · ' + mins(ns) : ''), L(ni.title), L(ni.sub), '<button class="btn hs-go" data-a="go-stop" data-i="' + nx + '">' + esc(L(['Start', 'ابدأ'])) + go + '</button>');
    else if (pl.stops.length) now = say('', L(['Today’s plan is complete', 'أنهيت خطة اليوم']), L(['You can stop here for today, or keep going with one more lesson.', 'يمكنك الاكتفاء بهذا اليوم، أو متابعة درس إضافي.']), (!Plan.over() && Plan.moreDoor() ? '<button class="btn hs-go" data-a="one-more">' + esc(L(['One more lesson', 'درس إضافي'])) + '</button>' : '') + '<button class="btn hs-alt" data-a="go-again">' + esc(L(['Review today’s work', 'راجع ما درسته اليوم'])) + '</button>');
    else now = say('', L(['Nothing scheduled today', 'يوم خالٍ من الدروس']), L(['Nothing is due today. Spend time reading or exploring a subject you enjoy.', 'لا شيء مطلوب اليوم. اقرأ أو استكشف مادة تحبها.']), '');
    var rows = pl.stops.map(function (s, i) {
      var inf = A.stopInfo(s), m = mins(s), pic = A.stopPic ? A.stopPic(s) : '';
      return '<button class="ti t-stop ' + (s.done ? 'done' : i === nx ? 'now' : '') + '" data-a="go-stop" data-i="' + i + '">' + (pic ? '<span class="t-ph t-ph-' + roomOfStop(s) + '">' + pic + '</span>' : '<span class="t-ph t-ph-i">' + A.icon(STOP_ICON[s.t] || 'path', 22) + '</span>') + '<span class="grow"><b dir="auto">' + esc(L(inf.title)) + '</b><small dir="auto">' + esc(L(inf.sub)) + '</small></span>' + (s.done ? '<span class="t-tick" role="img" aria-label="' + esc(L(['Done', 'تم'])) + '">' + A.icon('check', 16) + '</span>' : m ? '<span class="num">' + m + '</span>' : '') + '</button>';
    }).join('');
    var g = function (href, n, unit, label, hot) { return '<a class="t-g' + (href === '#/study' ? ' exam-bar' : '') + (hot ? ' hot' : '') + '" href="' + href + '"><b>' + n + (unit ? '<i>' + esc(unit) + '</i>' : '') + '</b><small dir="auto">' + esc(label) + '</small></a>'; };
    var dn = exam ? daysTo(exam.date) : 0, dw = exam && dn > 1 ? count(dn, W_DAY).split(' ') : [];
    var examBar = (exam ? g('#/study', dn > 1 ? esc(dw[0]) : esc(L(dn ? ['Tomorrow', 'غدًا'] : ['Today', 'اليوم'])), dw[1], exam.title, dn <= 14) : '');
    var glance = (due ? g('#/keys', N(due), '', L([due === 1 ? 'lesson to review' : 'lessons to review', due === 1 ? 'درس للمراجعة' : 'دروس للمراجعة'])) : '') + (cards ? g('#/flash', N(cards), '', L([cards === 1 ? 'card due' : 'cards due', cards === 1 ? 'بطاقة مستحقة' : 'بطاقات مستحقة'])) : '');
    var goal = (d.weekly && d.weekly.goal) || '', whoBtn = A.S.profiles.length > 1 ? '<a class="tbtn avatar h-' + (p.hue || 'gold') + '" href="#/who" aria-label="' + esc(L(['Switch learner', 'تغيير المتعلم'])) + '">' + esc(p.name.charAt(0).toUpperCase()) + '</a>' : '';
    var dayPath = Chart && pl.stops.length ? Chart.path(pl.stops.map(function (s) { return !!s.done; }), nx, { cls: 't-day-ch' }) : '';
    return {
      darkBars: true, cls: 't-day home-teen',
      html: '<header class="th t-door"><i class="t-door-p" aria-hidden="true" style="background-image:url(\'' + (window.Door ? Door.url(innerWidth < 600 ? 's' : '') : '') + '\')"></i><div class="t-door-in"><div class="t-top"><div class="grow"><small>' + esc(L(['As-salāmu ʿalaykum', 'السلام عليكم'])) + '</small><h1><bdi>' + esc(p.name) + '</bdi></h1><p class="dates">' + Voice.dateLine(innerWidth < 600) + '</p></div><div class="t-top-b">' + A.dn(1) + whoBtn + '<a class="tbtn" href="#/parent" aria-label="' + esc(L(['Parents', 'الوالدان'])) + '">' + A.icon('gear', 22) + '</a></div></div>' + examBar + now + '</div></header>' +
        '<div class="tw t-home"><span class="upd-slot">' + (window.Upd ? Upd.chip() : '') + '</span>' + (Flow.inSchoolBreak() ? '<p class="t-note">' + esc(L(['School break today', 'اليوم عطلة دراسية'])) + '</p>' : '') + '<div class="home-a"></div>' +
        '<div class="t-cols' + (glance ? '' : ' plain') + '">' + (glance ? '<div class="t-glance">' + glance + '</div>' : '') +
        '<section class="dk-main t-main"><div class="t-h"><h2>' + esc(L(['Today’s plan', 'خطة اليوم'])) + '</h2>' + (pl.stops.length ? '<small>' + esc(L([doneN + ' of ' + pl.stops.length + ' done', 'أُنجز ' + N(doneN) + ' من ' + N(pl.stops.length)])) + (left ? ' · ' + esc(L(['about ' + left + ' min left', 'بقي نحو ' + N(left) + ' د'])) : '') + '</small>' : '') + '</div>' + dayPath +
        '<div class="tl t-plan">' + (rows || '<p class="t-none">' + esc(L(['Nothing is planned for today.', 'لا شيء مخطّط لهذا اليوم.'])) + '</p>') + '</div></section>' +
        '<aside class="dk-side t-side"><a class="t-goal" href="#/study"><small>' + esc(L(['This week’s goal', 'هدف هذا الأسبوع'])) + '</small><b dir="auto">' + esc(goal || L(['Set a goal', 'حدد هدفًا'])) + '</b>' + A.icon('next', 18) + '</a>' + (window.Book && Book.door ? Book.door() : '') + (A.ideas ? A.ideas() : '') + '</aside></div></div>' + nav('home'),
      mount: function (v) {
        var box = $('.t-door', v), past = false; if (!box) return;
        onScr = function () { var over = box.getBoundingClientRect().bottom < 60; if (over !== past) { past = over; A.N.call('setSystemBars', over && document.documentElement.dataset.theme === 'light'); } };
        window.addEventListener('scroll', onScr, { passive: true });
      },
      unmount: function () { if (onScr) window.removeEventListener('scroll', onScr); },
      resume: function () { A.rerender(); }
    };
  };
  /* ---------- subjects ---------- */
  var baseRooms = A.V.rooms;
  A.V.rooms = function (a, r) {
    if (!isTeen()) return baseRooms(a, r);
    var p = A.P(), pid = p.id, off = p.off || {}, res = A.resumeOf(), rs = res && C.skill(res.skill), h = Hifz.state(), su = window.QURAN.order[h.i], ay = Object.keys(h.u).length;
    var markRoom = A.roomMarks(p);
    var card = function (id, line, chart, foot) { var R = C.rooms[id]; return '<a class="t-sub' + markRoom(id) + '" href="#/room/' + id + '">' + photo(id, true) + '<span class="t-sub-t"><b>' + esc(L(R.name)) + '</b><small dir="auto">' + esc(line) + '</small>' + (chart || '') + '<span class="num">' + foot + '</span></span></a>'; };
    /* a subject with nothing at their age (Thinking ends at eleven) is not listed */
    var rows = C.order.filter(function (id) { return id !== 'quran' && !off[id] && roomStats(C.rooms[id], pid).all > 0; }).map(function (id) {
      var s = roomStats(C.rooms[id], pid), nxt = C.next(id);
      return card(id, rs && rs.room === id ? L(['Continue: ', 'تابع: ']) + L(rs.title) : nxt ? L(['Up next: ', 'التالي: ']) + L(nxt.title) : L(['All caught up for now', 'أنجزت كل الدروس حاليًا']), Chart ? Chart.room(id, pid, { cls: 't-sub-ch' }) : '', esc(L([s.met + ' of ' + s.all + ' lessons', N(s.met) + ' من ' + N(s.all) + ' درسًا'])));
    }).join('');
    var qChart = Chart && su != null && window.QURAN && window.QURAN.q[su] ? Chart.ayat(su, pid) : '';
    return { html: head(L(['Subjects', 'المواد']), L(['Open a subject to see everything in it. Your daily plan keeps them balanced.', 'افتح أي مادة لتصفّح منهجها، وخطتك اليومية توازن بينها.'])) + '<div class="tw t-page"><div class="t-subs subject-index">' +
      card('quran', su != null ? L(['Memorising now: ', 'تحفظ الآن: ']) + A.surahName(su) : L(['Memorising and revising', 'الحفظ والمراجعة']), qChart, esc(ay ? count(ay, ['āyah memorised', 'āyāt memorised', 'آية محفوظة', 'آيتان محفوظتان', 'آيات محفوظة', 'آية محفوظة']) : L(['Memorising and revising', 'الحفظ والمراجعة']))) + rows + '</div>' +
      '<div class="t-links">' + link('#/lab', 'sparkle', ['The Lab', 'المختبر'], L(['Experiments to try on screen', 'تجارب ومحاكاة تفاعلية لموادك'])) + (window.Look && Look.door ? Look.door() : '') + '</div></div>' + nav('rooms') };
  };
  /* a syllabus, a year at a time */
  var baseRoom = A.V.room;
  A.V.room = function (args, r) {
    if (!isTeen() || args[0] === 'quran') return baseRoom(args, r);
    var R = C.rooms[args[0]]; if (!R) return { redirect: 'rooms' };
    var p = A.P(), st = A.stage(p), next = C.next(R.id), fl = Flow.floorOf(p, R.id), mine = R.units.filter(function (u) { return u.band <= st; });
    var years = []; mine.forEach(function (u) { if (years.indexOf(u.y) < 0) years.push(u.y); }); years.sort(function (x, y) { return x - y; });
    var hereU = next && mine.filter(function (u) { return u.skills.some(function (s) { return s.id === next.id; }); })[0];
    var want = args[1] && +args[1].slice(1), year = years.indexOf(want) >= 0 ? want : hereU ? hereU.y : years[years.length - 1];
    var got = function (list) { var all = 0, met = 0; list.forEach(function (u) { u.skills.forEach(function (s) { all++; if (M.met(s.id)) met++; }); }); return { all: all, met: met }; };
    var of = function (g) { return esc(L([g.met + ' of ' + g.all, N(g.met) + ' من ' + N(g.all)])); };
    var barH = years.length < 2 ? '' : '<div class="ryears t-years">' + years.map(function (n) { return '<button class="ryear' + (n === year ? ' on' : '') + '"' + (n === year ? ' aria-current="true"' : '') + ' data-a="room-year" data-r="' + R.id + '" data-y="' + n + '"><b>' + esc(L(C.yearName(n))) + '</b>' + (Chart ? Chart.year(R.id, p.id, n, { cls: 't-yr-ch' }) : '') + '</button>'; }).join('') + '</div>';
    var res = A.resumeOf(), rs = res && C.skill(res.skill), on = rs && rs.room === R.id ? rs : null, first = on || next, faded = {}, any = false;
    fading().forEach(function (x) { faded[x.s] = 1; });
    var nextH = first ? '<div class="t-nx"><div class="t-nx-in"><span class="grow"><small>' + esc(on ? L(['Pick up where you left off', 'تابع من حيث توقفت']) : L(['Next lesson', 'الدرس التالي'])) + (!on && hereU && hereU.y !== year ? ' · ' + esc(L(C.yearName(hereU.y))) : '') + '</small><b dir="auto">' + esc(L(first.title)) + '</b></span>' + (on ? '<button class="btn pri" data-a="go-resume">' + esc(L(['Continue', 'تابع'])) + A.icon('next', 18) + '</button>' : '<button class="btn pri" data-a="room-open" data-id="' + esc(first.id) + '">' + esc(L(['Start', 'ابدأ'])) + A.icon('next', 18) + '</button>') + '</div></div>' : '';
    var body = mine.filter(function (u) { return u.y === year; }).map(function (u) {
      var ug = got([u]);
      return '<section class="t-unit"><div class="t-h"><h2 dir="auto">' + esc(L(u.title)) + '</h2><small>' + of(ug) + '</small></div>' + (Chart ? Chart.steps(ug.met, ug.all, { cls: 't-u-ch' }) : '') + '<div class="tl">' + u.skills.map(function (s) {
        var met = M.met(s.id), open = met || C.open(s), now = first && first.id === s.id, lv = M.light(s.id), pct = N(Math.round((isFinite(lv) ? lv : 0) * 100)) + '%'; if (met) any = true;
        return '<button class="ti ' + (met ? 'done' : now ? 'now' : open ? '' : 'lock') + '" data-a="room-open" data-id="' + s.id + '"><span class="t-st" aria-hidden="true">' + (met ? A.icon('check', 14) : open ? '' : A.icon('lock', 13)) + '</span><span class="grow"><b dir="auto">' + esc(L(s.title)) + '</b></span>' + (met ? '<span class="num' + (faded[s.id] ? ' low' : '') + '" aria-label="' + esc(L(['Finished. How well you remember it: ', 'مكتمل. تقدير التذكّر: '])) + pct + '">' + pct + '</span>' : open ? '' : '<span class="xm-sr">' + esc(L(['Locked', 'لم يُفتح بعد'])) + '</span>') + '</button>';
      }).join('') + '</div></section>';
    }).join('');
    return { hue: R.hue, darkBars: true, mount: function (v) { if (r && r.again) return; var yb = $('.ryear.on', v); if (yb && yb.scrollIntoView) yb.scrollIntoView({ inline: 'center', block: 'nearest' }); }, html: '<div class="ph rp t-rp">' + (A.portalImg(R.id) ? '<span class="ph-portal">' + A.portalImg(R.id) + '</span>' : '') + '<a class="backp" href="#/rooms">' + A.icon('back', 18) + '<span>' + esc(L(['Subjects', 'المواد'])) + '</span></a><h1>' + esc(L(R.name)) + '</h1><p>' + esc(L(R.tag)) + '</p></div>' + nextH + barH + '<div class="tw">' + (R.id==='deen'?A.prayerDoor():'') + '<div class="t-units' + (body.split('class="t-unit"').length === 2 ? ' one' : '') + '">' + body + '</div>' +
      (any ? '<p class="t-fine">' + esc(L(['The number beside a finished lesson is our guess at how well you remember it today. Practise it, and the number goes back up.', 'النسبة بجانب كل درس مكتمل تقدّر مدى ثباته في ذاكرتك اليوم، والمراجعة ترفعها من جديد.'])) + '</p>' : '') + (year < fl ? '<p class="t-fine">' + esc(L(['Earlier years stay open whenever you want to revisit an older topic.', 'تبقى السنوات السابقة مفتوحة متى أردت مراجعة موضوع قديم.'])) + '</p>' : '') + '</div>' + nav('rooms') };
  };
  /* ---------- record ---------- */
  A.acts['t-transcript'] = function () {
    var p = A.P(), d = A.D(), html = '<h1 style="font-size:22pt;margin:0 0 4pt">' + esc(p.name) + '</h1><p style="margin:0 0 14pt">' + esc(L(['Learning record from Miftāḥ, printed ', 'سجل التعلم من مفتاح، طُبع في '])) + A.day() + '</p>';
    C.order.forEach(function (id) {
      if (id === 'quran') return; var R = C.rooms[id], rows = '';
      R.units.slice().sort(function (x, y) { return x.y - y.y; }).forEach(function (u) { var met = u.skills.filter(function (s) { return M.met(s.id); }); if (met.length) rows += '<tr><td style="padding:3pt 0;padding-inline-end:8pt;vertical-align:top">' + esc(L(C.yearName(u.y))) + '</td><td style="padding:3pt 0;padding-inline-end:8pt;vertical-align:top"><b>' + esc(L(u.title)) + '</b></td><td style="padding:3pt 0;vertical-align:top">' + met.map(function (s) { return esc(L(s.title)); }).join(', ') + '</td></tr>'; });
      if (rows) html += '<h2 style="font-size:14pt;margin:12pt 0 4pt">' + esc(L(R.name)) + '</h2><table style="border-collapse:collapse;font-size:10pt;width:100%">' + rows + '</table>';
    });
    var h = Hifz.state(); html += '<h2 style="font-size:14pt;margin:12pt 0 4pt">' + esc(L(C.rooms.quran.name)) + '</h2><p>' + esc(L(['Āyāt memorised: ', 'الآيات المحفوظة: '])) + N(Object.keys(h.u).length) + '</p>';
    if (window.Print && Print.send) Print.send(html, 'Miftah-record');
  };
  /* ---------- study hub ---------- */
  function val(id) { var e = $('#' + id); return e ? e.value.trim() : ''; }
  A.acts['t-exam-del'] = function (t) { var p = A.P(), s = (p.exams || []).slice().sort(function (x, y) { return x.date < y.date ? -1 : 1; }), e = s[+t.dataset.i]; p.exams = p.exams.filter(function (x) { return x !== e; }); A.saveNow(); A.rerender(); };
  /* close to an exam, new lessons give way to memory */
  var basePace = Flow.pace;
  Flow.pace = function (pid) {
    var r = basePace(pid), p = A.profile(pid), near = (p.exams || []).some(function (e) { var n = daysTo(e.date); return n >= 0 && n <= 56; });
    if (near && A.stage(p) >= 3) { r.news = Math.max(1, Math.min(r.news, 2)); r.why.push(['An exam is near, so review comes first.', 'اقترب اختبار، فالمراجعة أولًا.']); }
    return r;
  };
  /* ---------- flashcards: the student's own, on a simple widening schedule ---------- */
  function flashDue() { var c = A.D().cards || [], t = A.now().getTime(); return c.filter(function (x) { return (x.next || 0) <= t; }); }
  /* ---------- essays: plan, draft, check, keep every version ---------- */
  A.V.write = function (args) {
    if (!A.P()) return { redirect: 'home' };
    var d = A.D(), work = d.work || [], id = args && args[0];
    if (id == null) return { html: head(L(['Essays', 'المقالات']), L(['Your drafts are private. A parent can read one only if you share it.', 'مسوداتك خاصة بك، ولا يقرأ الوالدان أي عمل إلا إذا اخترت مشاركته.']), ['study', ['Study', 'الدراسة']]) + '<div class="tw t-page t-essays"><form class="t-new" onsubmit="return false"><label class="t-lab" for="t-w-t">' + esc(L(['Title or question', 'العنوان أو السؤال'])) + '</label><div><input class="tin" id="t-w-t" dir="auto" maxlength="160"><button class="btn pri" data-a="t-w-new">' + esc(L(['Start writing', 'ابدأ الكتابة'])) + '</button></div></form>' +
      '<section class="t-sec"><div class="t-h"><h2>' + esc(L(['My work', 'أعمالي'])) + '</h2></div>' + (work.length ? '<div class="t-links">' + work.map(function (w, i) { return { w: w, i: i }; }).sort(function (x, y) { return (y.w.t || 0) - (x.w.t || 0); }).map(function (x) { var w = x.w, tags = (w.mark ? '<i class="t-tag on">' + esc(L(['Feedback', 'ملاحظات'])) + '</i>' : '') + (w.shared ? '<i class="t-tag">' + esc(L(['Shared', 'مشارَك'])) + '</i>' : ''); return '<a class="t-link" href="#/write/' + x.i + '"><span class="grow"><b dir="auto">' + esc(w.title) + '</b><small>' + esc(words(w.text) ? count(words(w.text), W_WORD) : L(['Empty draft', 'مسودة فارغة'])) + (w.t ? ' · ' + esc(dayOf(w.t)) : '') + '</small></span>' + tags + A.icon('next', 18) + '</a>'; }).join('') + '</div>' : '<p class="t-none">' + esc(L(['No essays yet. Enter a title or question above to start your first draft.', 'لا مقالات بعد. اكتب عنوانًا أو سؤالًا في الأعلى لتبدأ أول مسودة.'])) + '</p>') + '</section></div>' };
    var idx = +id, w = work[idx]; if (!w) return { redirect: 'write' };
    var ch = (w.check || []), saveTimer = null, bEl = null, pEl = null, who = A.S.cur, key = A.Sync.workId(w);
    /* this writer's own essay, found by its own name: the computer can change whose turn it is while the page is still open, and a brother may have an essay with the same title */
    function curEssay() { var d = A.profile(who) && A.S.data[who]; return ((d && d.work) || []).filter(function (x) { return A.Sync.workId(x) === key; })[0] || null; }
    function flushDraft() { clearTimeout(saveTimer); return saveDraft(curEssay(), bEl, pEl); }
    function letGo() { clearTimeout(saveTimer); if (A.flushDraft === flushDraft) A.flushDraft = null; }
    function state(t) { var e = $('#t-w-s'); if (e) e.textContent = t; }
    return { letGo: letGo, unmount: function () { flushDraft(); letGo(); }, mount: function (v) {
      bEl = $('#t-w-b', v); pEl = $('#t-w-p', v); var cnt = $('#t-w-c', v);
      A.flushDraft = flushDraft;
      function queueDraft() {
        cnt.textContent = count(words(bEl.value), W_WORD); state('');
        clearTimeout(saveTimer);
        saveTimer = setTimeout(function () { flushDraft(); var at = bEl.value + '\u0000' + pEl.value; A.saveNow(function (ok) { if (ok && at === bEl.value + '\u0000' + pEl.value) state(L(['Saved', 'حُفظ'])); }); }, 800);
      }
      bEl.oninput = pEl.oninput = queueDraft;
      $('#t-w-save', v).onclick = function () { flushDraft(); A.saveSay(L(['Draft saved', 'حُفظت المسودة'])); };
    }, html: head(w.title, '', ['write', ['Essays', 'المقالات']]) + '<div class="tw t-page write-workspace"><div class="write-page">' + (w.mark ? '<section class="t-reply"><b>' + esc(L(['Feedback from your parents', 'ملاحظات والديك'])) + '</b><p dir="auto">' + esc(w.mark) + '</p></section>' : '') +
      '<label class="t-lab" for="t-w-p">' + esc(L(['Plan', 'الخطة'])) + '</label><textarea class="tin" id="t-w-p" dir="auto" rows="3" placeholder="' + esc(L(['Note your main point and three supporting reasons.', 'دوّن فكرتك الرئيسة وثلاث نقاط تدعمها.'])) + '">' + esc(w.plan || '') + '</textarea><div class="t-w-bar"><label class="t-lab" for="t-w-b">' + esc(L(['Draft', 'المسودة'])) + '</label><p><span id="t-w-s" role="status"></span><span id="t-w-c">' + esc(count(words(w.text), W_WORD)) + '</span></p></div><textarea class="tin" id="t-w-b" dir="auto">' + esc(w.text || '') + '</textarea></div>' +
      '<aside class="write-tools"><div class="t-h"><h2>' + esc(L(['Check before you finish', 'مراجعة ذاتية قبل الانتهاء'])) + '</h2></div>' + CHECK.map(function (c, i) { return '<button class="wcheck ' + (ch[i] ? 'on' : '') + '" role="checkbox" aria-checked="' + (ch[i] ? 'true' : 'false') + '" data-a="t-w-check" data-i="' + i + '" data-w="' + id + '"><i></i><span>' + esc(L(c)) + '</span></button>'; }).join('') + '<div class="t-w-acts"><button class="btn pri wide" id="t-w-save">' + esc(L(['Save draft', 'احفظ المسودة'])) +
      '</button><button class="btn sec wide" data-a="t-w-share" data-w="' + id + '">' + esc(w.shared ? L(['Stop sharing with parents', 'أوقف المشاركة']) : L(['Share with parents for feedback', 'شاركه مع الوالدين للملاحظات'])) + '</button></div></aside></div>' };
  };
  var CHECK = [['I answered the question directly', 'أجبت عن السؤال المطروح مباشرة'], ['Each paragraph focuses on one clear point', 'تركّز كل فقرة على فكرة واضحة واحدة'], ['I gave evidence or examples', 'دعمت نقاطي بأدلة أو أمثلة'], ['I considered the other side fairly', 'عرضت الرأي الآخر بإنصاف'], ['I read it aloud and fixed anything unclear', 'قرأته بصوت عالٍ وأصلحت ما بدا غير واضح']];
  function dayOf(t) { return new Date(t).toLocaleDateString(A.ar() ? 'ar-u-nu-arab' : 'en-GB', { day: 'numeric', month: 'short' }); }
  function words(t) { return (t || '').trim().split(/\s+/).filter(Boolean).length; }
  function saveDraft(w, b, p0) { if (!w || !b || !p0 || (w.text === b.value && w.plan === p0.value)) return; if (w.text !== b.value && w.text && Math.abs(words(w.text) - words(b.value)) > 40) { w.versions = (w.versions || []).concat([{ t: A.now().getTime(), text: w.text, plan: w.plan || '' }]).slice(-6); } w.text = b.value; w.plan = p0.value; w.t = A.Track.after(A.now().getTime(), w.t); A.save(); }
  A.acts['t-w-new'] = function () {
    var t = val('t-w-t');
    if (!t) {
      var title = $('#t-w-t'); title.setAttribute('aria-invalid', 'true');
      title.oninput = function () { title.removeAttribute('aria-invalid'); };
      title.focus(); A.toast(L(['Enter a title or question first.', 'اكتب عنوانًا أو سؤالًا أولًا.']), 'hint'); return;
    }
    var d = A.D();
    d.work = (d.work || []).concat([{ id: A.Sync.id(), title: t, text: '', plan: '', t: A.now().getTime() }]);
    A.saveNow(); A.go('write/' + (d.work.length - 1));
  };
  A.acts['t-w-check'] = function (t) { var w = A.D().work[+t.dataset.w], i = +t.dataset.i; w.check = w.check || []; w.check[i] = !w.check[i]; w.t = A.Track.after(A.now().getTime(), w.t); t.classList.toggle('on', w.check[i]); t.setAttribute('aria-checked', w.check[i] ? 'true' : 'false'); A.save(); };
  A.acts['t-w-share'] = function (t) { var i = +t.dataset.w, w = A.D().work[i]; saveDraft(w, $('#t-w-b'), $('#t-w-p')); w.shared = !w.shared; w.sharedAt = A.Track.after(A.now().getTime(), w.sharedAt); A.saveNow(); A.rerender(); };
  /* ---------- a timed paper: mixed, no hints; what goes wrong returns to the plan ---------- */

  /* ---------- new instruments ---------- */
  /* typed maths: negatives, decimals, fractions, algebra. Accepts anything equal in value, or any listed form. */
  function norm(s) { return String(s).replace(/\s+/g, '').replace(/−/g, '-').replace(/×/g, '*').toLowerCase(); }
  function exprNum(s) {
    if (/^-?(?:\d+\.?\d*|\.\d+)$/.test(s)) return Number(s);
    var m = /^(-?(?:\d+\.?\d*|\.\d+))\/((?:\d+\.?\d*|\.\d+))$/.exec(s);
    if (m && +m[2] !== 0) return Number(m[1]) / Number(m[2]);
    return NaN;
  }
  I.expr = function (c) {
    var s = c.step, val0 = '', keys = (s.keys || '789+x456-y123/^0.()').split(''), acc = (Array.isArray(s.a) ? s.a : [s.a]).map(norm);
    c.el.innerHTML = (s.html ? '<div class="pad-v">' + s.html + '</div>' : '') + (function () { if (!s.eq) return ''; var k = A.eqKind(s.eq); return k.code ? A.codeHtml(k.eq) : k.given ? '<div class="pad-given" dir="' + (k.rtl ? 'rtl' : 'ltr') + '">' + (k.rtl ? A.esc(A.num(k.text)) : A.bidi(A.esc(A.num(k.text)))) + '</div>' : '<div class="pad-eq" dir="ltr">' + A.esc(s.eq) + '</div>'; })() + '<div class="xout" aria-live="polite"><span>&nbsp;</span></div><div class="xkeys" dir="ltr">' + keys.map(function (k) { return '<button data-k="' + A.esc(k) + '">' + (k === '-' ? '−' : k === '/' ? '⁄' : A.esc(k)) + '</button>'; }).join('') + '<button class="w2" data-k="del" aria-label="' + A.esc(L(['Delete', 'حذف'])) + '">⌫</button><button class="w2 ok" data-k="ok">' + A.esc(L(['Check', 'تحقق'])) + '</button></div>';
    var box = A.$('.xout', c.el), out = A.$('.xout span', c.el), btns = A.$$('.xkeys button', c.el);
    if (c.onReveal) c.onReveal(function () { out.textContent = String(Array.isArray(s.a) ? s.a[0] : s.a).replace(/-/g, '−'); btns.forEach(function (b) { b.disabled = true; }); });
    btns.forEach(function (b) { b.onclick = function () {
      var k = b.dataset.k;
      if (k === 'del') val0 = val0.slice(0, -1);
      else if (k === 'ok') {
        if (!val0) return;
        var v = norm(val0), right = acc.indexOf(v) >= 0;
        if (!right) { var n = exprNum(v); right = !isNaN(n) && acc.some(function (a) { var x = exprNum(a); return !isNaN(x) && Math.abs(x - n) < 1e-6; }); }
        if (right) { btns.forEach(function (x) { x.disabled = true; }); c.ok(); } else { c.bad(box); }
      } else if (val0.length < 16) val0 += k;
      out.innerHTML = A.esc(val0.replace(/-/g, '−')) || '&nbsp;';
    }; });
  };
  /* a written answer: the student writes, then checks it honestly against what a good answer contains */
  I.write = function (c) {
    var s = c.step, done = {}, minW = s.min || 12, finished = false;
    c.el.innerHTML = '<textarea class="tin" id="i-w" aria-label="' + A.esc(L(['Your answer', 'جوابك'])) + '" placeholder="' + A.esc(L(['Write your answer in full sentences.', 'اكتب جوابك بجمل كاملة.'])) + '"></textarea><p id="i-w-cnt" style="color:var(--t3);font-size:calc(12.5px*var(--tz,1));margin-top:4px">' + N(0) + ' / ' + N(minW) + ' ' + A.esc(L(['words', 'كلمة'])) + '</p><button class="btn sec wide" id="i-w-go" style="margin-top:8px">' + A.esc(L(['Check against the key points', 'قارن بالنقاط الأساسية'])) + '</button><div id="i-w-ch" hidden><div class="tsec">' + A.esc(L(['A strong answer includes…', 'الجواب الجيد يتضمن…'])) + '</div>' + s.check.map(function (x, i) { return '<button class="wcheck" role="checkbox" aria-checked="false" data-i="' + i + '"><i></i><span>' + A.esc(L(x)) + '</span></button>'; }).join('') + '<button class="btn pri wide" id="i-w-end" style="margin-top:10px">' + A.esc(L(['Done', 'تم'])) + '</button></div>';
    var go = A.$('#i-w-go', c.el), ta = A.$('#i-w', c.el), cnt = A.$('#i-w-cnt', c.el), chBox = A.$('#i-w-ch', c.el), endBtn = A.$('#i-w-end', c.el);
    var compared = null;
    function resetCheck() {
      compared = null;
      done = {};
      chBox.hidden = true; go.hidden = false;
      A.$$('.wcheck', c.el).forEach(function (b) { b.classList.remove('on'); b.setAttribute('aria-checked','false'); });
    }
    ta.oninput = function () { if (!finished && compared !== null) resetCheck(); cnt.textContent = N(words(ta.value)) + ' / ' + N(minW) + ' ' + L(['words', 'كلمة']); };
    if (c.onReveal) c.onReveal(function () { go.hidden = true; chBox.hidden = false; endBtn.disabled = true; ta.disabled = true; });
    go.onclick = function () { if (words(ta.value) < minW) { A.toast(L(['Write at least ' + minW + ' words before checking your answer.', 'اكتب ' + N(minW) + ' كلمة على الأقل قبل مراجعة إجابتك.']), 'hint'); return; } compared = ta.value; go.hidden = true; chBox.hidden = false; };
    A.$$('.wcheck', c.el).forEach(function (b) { b.onclick = function () { if (finished) return; var i = b.dataset.i; done[i] = !done[i]; b.classList.toggle('on', done[i]); b.setAttribute('aria-checked', done[i] ? 'true' : 'false'); }; });
    endBtn.onclick = function () {
      if (finished) return;
      if (compared !== ta.value || words(ta.value) < minW || chBox.hidden) { resetCheck(); return; }
      var n = Object.keys(done).filter(function (k) { return done[k]; }).length;
      if (n * 2 >= s.check.length) {
        finished = true; endBtn.disabled = true; ta.disabled = true;
        var d = A.D(); d.work = (d.work || []).concat([{ id: A.Sync.id(), title: L(s.p), text: ta.value, plan: '', t: A.now().getTime(), self: n + '/' + s.check.length }]);
        c.ok();
      } else {
        resetCheck();
        A.toast(L(['Now improve your answer with the points you just read.', 'حاول تحسين إجابتك بالاستفادة من النقاط التي قرأتها للتو.']));
        ta.focus();
      }
    };
  };

  /* ---------- parents: summaries, with work only when shared ---------- */
  A.V.marking = function (args) {
    if (!A.grownOpen()) return A.grownGate();
    if (!A.P()) return { redirect: 'home' };
    var pid = args && args[0];
    var ch = A.S.profiles.filter(function (p) { return A.stage(p) >= 3 && (!pid || p.id === pid); }), html = '';
    if (pid && !ch.length) return { redirect: 'parent' };
    ch.forEach(function (p) {
      var d = A.D(p.id), shared = (d.work || []).map(function (w, i) { return { w: w, i: i }; }).filter(function (x) { return x.w.shared; }), papers = A.ofRooms(d.papers).slice(-3).reverse(), wk = d.weekly || {};
      html += '<div class="tsec">' + esc(p.name) + '</div><div class="tl"><div class="ti"><span class="grow"><b>' + esc(L(['Goal this week', 'هدف هذا الأسبوع'])) + '</b><small>' + esc(wk.goal || L(['None set', 'لم يُحدد'])) + '</small></span></div>' + (papers.length ? '<div class="ti"><span class="grow"><b>' + esc(L(['Recent practice papers', 'آخر الاختبارات'])) + '</b><small>' + papers.map(function (x) { return esc(L(window.C.rooms[x.r].name)) + ' ' + N(x.p) + '%'; }).join(' · ') + '</small></span></div>' : '') + (p.exams || []).map(function (e) { return '<div class="ti"><span class="grow"><b>' + esc(e.title) + '</b><small>' + esc(new Date(e.date + 'T12:00').toLocaleDateString(A.ar() ? 'ar-u-nu-arab' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' })) + '</small></span></div>'; }).join('') + '</div>' +
        (shared.length ? shared.map(function (x) { var mk = esc(p.id) + ':' + x.i; return '<div class="card mark-workspace"><div class="write-page"><h3>' + esc(x.w.title) + '</h3><p dir="auto" style="white-space:pre-wrap;line-height:1.5;margin:8px 0">' + esc(x.w.text || '') + '</p></div><aside class="write-tools"><p class="mark-count">' +
          esc(A.count(words(x.w.text), 'word', 'words', ['كلمة واحدة', 'كلمتان', 'كلمات', 'كلمة'])) + '</p>' +
          '<details class="mark-rubric" open><summary>' + esc(L(['Writing checklist', 'قائمة مراجعة الكتابة'])) + '</summary><ul>' +
          CHECK.map(function (item, i) { var checked = (x.w.check || [])[i]; return '<li><span role="img" aria-label="' +
            esc(checked ? L(['Checked', 'تم التحقق']) : L(['Unchecked', 'غير محدد'])) + '">' + (checked ? '✓' : '○') + '</span> ' + esc(L(item)) + '</li>'; }).join('') + '</ul></details><textarea class="tin" dir="auto" style="min-height:80px" data-mark="' + mk + '" aria-label="' + esc(L(['Your feedback', 'ملاحظاتك'])) + '" placeholder="' + esc(L(['Your feedback', 'ملاحظاتك'])) + '">' + esc(x.w.mark || '') + '</textarea><button class="btn sec sm" style="margin-top:8px" data-mark-save="' + mk + '">' + esc(L(['Save feedback', 'حفظ الملاحظات'])) + '</button></aside></div>'; }).join('') : '<p style="color:var(--t2);font-size:calc(13.5px*var(--tz,1));margin-top:8px">' + esc(L(['Essays only appear here when the student chooses to share them.', 'لا تظهر المقالات هنا إلا عندما يختار الطالب مشاركتها.'])) + '</p>');
    });
    if (!html) html = '<div class="card"><p style="color:var(--t2)">' + esc(L(['Students aged 12 and up will appear here once added.', 'يظهر الطلاب من سن ١٢ عامًا فأكثر هنا بعد إضافتهم.'])) + '</p></div>';
    var backHref = pid ? '#/parent/' + encodeURIComponent(pid) : '#/parent', backLbl = pid ? (A.profile(pid) ? A.profile(pid).name : L(['Back', 'رجوع'])) : L(['Parents', 'الوالدان']);
    return { html: '<header class="th"><div class="grow"><a class="backp" href="' + backHref + '">' + A.icon('back', 18) + '<span>' + esc(backLbl) + '</span></a><h1>' + esc(L(['Older students', 'الطلاب الأكبر'])) + '</h1><p>' + esc(L(['Weekly goals, practice papers, and any writing they chose to share.', 'الأهداف الأسبوعية وأوراق التدريب وأي كتابة اختاروا مشاركتها.'])) + '</p></div></header><div class="tw marking-page">' + html + '</div>', mount: function (v) {
      function saveOne(t, notify) {
        if (!A.grownOpen()) { A.rerender(); return; }
        var key = t.dataset.mark, i = key.lastIndexOf(':'), work = (A.D(key.slice(0, i)).work || [])[+key.slice(i + 1)];
        if (!work || !work.shared) return;
        if ((work.mark || '') !== t.value) { work.mark = t.value; work.markAt = A.Track.after(A.now().getTime(), work.markAt); }
        if (notify) A.saveSay(L(['Saved', 'حُفظ'])); else A.saveNow();
      }
      A.$$('[data-mark]', v).forEach(function (t) { t.onchange = function () { saveOne(t, false); }; });
      A.$$('[data-mark-save]', v).forEach(function (b) { b.onclick = function () { var ta = A.$('[data-mark="' + b.dataset.markSave + '"]', v); if (ta) saveOne(ta, true); }; });
    } };
  };
})();
