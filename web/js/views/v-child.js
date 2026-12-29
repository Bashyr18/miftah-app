/* The child's world: welcome, who is learning, today, the rooms, a room's winding map, the key ring, and running each stop. */
(function () {
  'use strict';
  var A = window.A, $ = A.$, $$ = A.$$, esc = A.esc, L = A.L, T = A.T, C = window.C, M = window.M, Plan = window.Plan, Hifz = window.Hifz;
  var NAVBAR = function (on) {
    var tab = function (k, href, ic, t) { return '<a href="#/' + href + '" class="' + (on === k ? 'on' : '') + '">' + A.icon(ic, 22) + '<span>' + esc(T(t)) + '</span></a>'; };
    return '<nav class="nav" aria-label="' + esc(T('Sections')) + '">' + tab('home', 'home', 'path', 'Today') + (A.stage() > 0 ? tab('rooms', 'rooms', 'rooms', 'Rooms') : '') + tab('keys', 'keys', 'keys', 'My keys') + '</nav>';
  };
  A.avatar = function (p, cls) { return '<span class="avatar ' + (cls || '') + ' h-' + (p.hue || 'gold') + '" style="--a:var(--h2)">' + esc((p.name || '?').charAt(0).toUpperCase()) + '</span>'; };
  var HUES = ['emerald', 'rose', 'sapphire', 'violet', 'teal', 'amber'];

  /* ===== the threshold: a real door, closed, and the question of who is learning on the other side ===== */
  A.V.welcome = function () {
    return {
      bare: true, darkBars: true, html: '<div class="thr" data-door><div class="thr-d"></div><div class="thr-p" id="wc"></div></div>',
      mount: function (v) { this.d = Door.still($('.thr-d', v), { hue: 'gold', open: 0 }); sceneKey(); }, unmount: function () { if (this.d) this.d.off(); }
    };
  };
  function sceneKey() {
    var el = $('#wc'), had = window.HAD && window.HAD['muslim:2699'];
    var quote = had ? '<blockquote class="thr-q"><p class="wel-had-ar" lang="ar" dir="rtl">' + esc(had.ar) + '</p>' + (A.S.lang === 'en' ? '<p class="wel-had-en"><small>' + esc(T('Translation')) + '</small> “' + esc(had.en) + '”</p>' : '') + '<button type="button" class="thr-src" data-src>' + esc(L([had.ref, A.num(had.refa)])) + A.icon('help', 16) + '<span class="vh">' + esc(L(['About this narration', 'عن هذا الحديث'])) + '</span></button></blockquote>' : '';
    el.innerHTML = '<div class="thr-n"><span lang="ar">مِفْتَاح</span><h1>Miftāḥ</h1></div><p class="thr-s">' + esc(L(['A guided Islamic homeschool for ages 2 to 18, a little each day. Lessons work without the internet.', 'تعليم إسلامي منزلي موجّه من عمر ٢ إلى ١٨، قليل كل يوم. وتعمل الدروس دون إنترنت.'])) + '</p>' +
      '<div class="thr-l" role="group" aria-label="' + esc(L(['Language', 'اللغة'])) + '"><button data-lang="en">English</button><button data-lang="ar">العربية</button></div><button class="btn hs-go" id="wel-go">' + esc(L(['Begin', 'ابدأ'])) + A.icon('next', 22) + '</button>' + quote;
    $$('[data-lang]', el).forEach(function (b) { b.classList.toggle('on', b.dataset.lang === A.S.lang); b.setAttribute('aria-pressed', String(b.dataset.lang === A.S.lang)); b.onclick = function () { A.S.lang = b.dataset.lang; A.applyTheme(); A.saveNow(); sceneKey(); $('.thr-l .on', el).focus({ preventScroll: true }); }; });
    var src = $('[data-src]', el); if (src) src.onclick = function () {
      A.sheet(L(['About this narration', 'عن هذا الحديث']), '<div class="thr-about"><p lang="ar" dir="rtl" class="wel-had-ar">' + esc(had.ar) + '</p><dl><dt>' + esc(L(['Source', 'المصدر'])) + '</dt><dd>' + esc(L([had.ref, A.num(had.refa)])) + '</dd><dt>' + esc(L(['Grade', 'الدرجة'])) + '</dt><dd>' + esc(L([had.g, 'صحيح'])) + '</dd><dt>' + esc(L(['Shown here', 'المعروض هنا'])) + '</dt><dd>' + esc(L(['Part of a longer narration', 'جزء من حديث أطول'])) + '</dd></dl><button class="btn sec wide" id="thr-read">' + A.icon('globe', 18) + '<span>' + esc(L(['Read all of it on sunnah.com', 'اقرأه كاملًا على sunnah.com'])) + '</span></button></div>', function (sh) {
        $('#thr-read', sh).onclick = function () { if (A.N.has()) A.N.call('openUrl', had.url); else window.open(had.url, '_blank', 'noopener'); };
      });
    };
    var done = false, begin = function () {
      if (done) return; done = true; Fx.tap();
      /* the first door opens, onto the question of who is learning */
      if (A.reduced() || !Door.play('gold', true, { route: sceneWho, sound: Fx.doorSound })) sceneWho();
    };
    $('#wel-go', el).onclick = begin; $('.thr-d').onclick = begin;
  }
  function sceneWho() {
    var host = $('#wc'); if (!host) return; var t = $('.thr'); t.classList.add('in'); t.removeAttribute('data-door');
    A.V.__form(host, null, function (np) { A.placeDefault(np); A.saveNow(); Fx.door('gold', 'home'); });
    var title = $('.form-h', host); title.tabIndex = -1; title.focus({ preventScroll: true }); host.scrollTop = 0;
  }

  function monthName(m) { return new Date(2026, m - 1, 15).toLocaleDateString(A.ar() ? 'ar-u-nu-arab' : 'en-GB', { month: 'long' }); }
  /* the child form, shared with the parent area */
  A.V.__form = function (el, prof, done) {
    var p = prof || { name: '', g: 'm' };
    var inCard = !!(el && el.closest && el.closest('.card'));
    el.innerHTML = (inCard ? '<h3>' + esc(T('Edit child')) + '</h3>' : '<h2 class="form-h">' + esc(prof ? T('Edit child') : T('Who is learning?')) + '</h2>') +
      '<div class="field"><label for="f-n">' + esc(T('Name')) + '</label><input class="input" id="f-n" required dir="auto" aria-describedby="f-err" autocomplete="off" maxlength="24" value="' + esc(p.name) + '"><span class="name-error" id="f-err" role="alert"></span></div>' +
      '<div class="field"><label>' + esc(T('Age')) + '</label><div class="segs" id="f-age" style="display:grid;grid-template-columns:repeat(5,1fr)">' + [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18].map(function (a) { return '<button class="seg" data-age="' + a + '">' + A.num(a) + '</button>'; }).join('') + '</div></div>' +
      '<div class="field"><label>' + esc(T('For the prayer pictures')) + '</label><div class="segs" id="f-g"><button class="seg" data-g="m">' + esc(T('Boy')) + '</button><button class="seg" data-g="f">' + esc(T('Girl')) + '</button></div></div>' +
      '<div class="stagehint" style="min-height:22px;color:var(--t2);font-size:calc(14px*var(--tz,1))"></div>' +
      '<div class="field"><label for="f-m">' + esc(L(['Month of birth (optional)', 'شهر الميلاد (اختياري)'])) + '</label><select class="input" id="f-m" aria-describedby="f-mh"><option value="0">' + esc(L(['Not given', 'غير محدد'])) + '</option>' + [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(function (m) { return '<option value="' + m + '">' + esc(monthName(m)) + '</option>'; }).join('') + '</select><small id="f-mh" class="f-hint">' + esc(L(['So their age goes up at the right time.', 'ليزيد العمر في وقته الصحيح.'])) + '</small></div>' +
      '<button class="btn pri big wide" id="f-go" style="max-width:400px">' + esc(prof ? T('Save') : T('Open the door')) + '</button>';
    var age = prof ? Math.max(2, Math.min(18, A.age(prof))) : 6, month = prof && (prof.bk === 1 || (!prof.bk && prof.bm > 1)) ? prof.bm : 0, age0 = age, month0 = month, g = p.g || 'm';
    $('#f-m', el).value = String(month);
    function paint() {
      $$('[data-age]', el).forEach(function (b) { b.classList.toggle('on', +b.dataset.age === age); b.setAttribute('aria-pressed', String(+b.dataset.age === age)); });
      $$('[data-g]', el).forEach(function (b) { b.classList.toggle('on', b.dataset.g === g); b.setAttribute('aria-pressed', String(b.dataset.g === g)); });
      var st = A.stageAt(age);
      $('.stagehint', el).textContent = L(A.STAGES[st].name) + ' · ' + L([['You sit with them. Mostly real play', 'يجلس كبير بجانبه، ومعظمه لعب حقيقي'], ['Big buttons and a voice to help, with you nearby', 'أزرار كبيرة وتعليمات منطوقة وكبير قريب'], ['Reads alone and follows a daily plan', 'يقرأ التعليمات ويتبع خطة اليوم'], ['Runs their own day, on a calmer screen', 'يتولى خطته بتصميم أهدأ'], ['Studies alone, with practice exams and longer reading', 'يدير دراسته بنفسه مع الاختبارات والكتب']][st]);
    }
    $$('[data-age]', el).forEach(function (b) { b.onclick = function () { age = +b.dataset.age; Fx.tap(); paint(); }; });
    $$('[data-g]', el).forEach(function (b) { b.onclick = function () { g = b.dataset.g; Fx.tap(); paint(); }; });
    paint();
    var input = $('#f-n', el);
    input.oninput = function () { input.removeAttribute('aria-invalid'); $('#f-err', el).textContent = ''; };
    input.onkeydown = function (e) { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); $('#f-go', el).click(); } };
    $('#f-go', el).onclick = function () {
      var nm = $('#f-n', el).value.trim();
      if (!nm) {
        input.setAttribute('aria-invalid', 'true');
        $('#f-err', el).textContent = L(['Enter a name to continue.', 'أدخل اسمًا للمتابعة.']);
        if (!A.reduced()) Fx.shake(input);
        input.focus(); return;
      }
      month = +$('#f-m', el).value;
      if (prof) {
        /* a new name changes the name alone: the stage a parent chose stays. A new age sets the stage again, as the line under the ages says */
        prof.name = nm; prof.g = g;
        if (age !== age0 || month !== month0) Object.assign(prof, A.born(age, month));
        if (age !== age0) { delete prof.stage; delete prof.stSeen; A.D(prof.id).path = null; }
        if (done) done(prof); return;
      }
      var b = A.born(age, month), np = { id: 'c' + Date.now().toString(36), name: nm, by: b.by, bm: b.bm, bk: b.bk, g: g, hue: HUES[A.S.profiles.length % HUES.length], since: A.day() };
      A.S.profiles.push(np); A.S.cur = np.id;
      if (done) done(np);
    };
  };

  A.V.who = function () {
    return {
      bare: true, darkBars: true,
      html: '<div class="thr" data-door><div class="thr-d"></div><div class="thr-p"><h2 class="thr-h">' + esc(T('Who is learning?')) + '</h2><div class="thr-w">' +
        A.S.profiles.map(function (p) { return '<button class="who-c" data-a="who-pick" data-id="' + p.id + '">' + A.avatar(p) + '<span class="grow"><b>' + esc(p.name) + '</b><small>' + esc(L(A.STAGES[A.stage(p)].name)) + '</small></span>' + A.icon('next', 20) + '</button>'; }).join('') +
        '</div><a class="btn ghost thr-g" href="#/parent">' + A.icon('gear', 20) + '<span>' + esc(T('Parents')) + '</span></a></div></div>',
      mount: function (v) { this.d = Door.still($('.thr-d', v), { hue: 'gold', open: 0 }); },
      unmount: function () { if (this.d) this.d.off(); }
    };
  };
  A.acts['who-pick'] = function (t) { A.S.cur = t.dataset.id; A.saveNow(); Fx.tap(); var p = A.P(); Fx.door(p.hue, 'home'); };

  function stopInfo(st) {
    if (st.t === 'move') return { hue: 'amber', art: Flow.moveFor(st.n).art, title: ['Move your body', 'حرّك جسمك'], sub: ['A minute away from the screen', 'دقيقة بعيدًا عن الشاشة'] };
    if (st.t === 'leap') { var lr0 = C.rooms[st.room]; return { hue: lr0.hue, art: 'key', title: ['Leap ahead', 'قفزة للأمام'], sub: lr0.name }; }
    if (st.t === 'check') { var un = C.units[st.unit]; return { hue: C.rooms[un.room].hue, art: 'lantern', title: ['Show what you know', 'أرِنا ما تعرف'], sub: un.title }; }
    if (st.t === 'practice') { var pr0 = C.rooms[st.room]; return { hue: pr0.hue, art: pr0.art, title: ['Practice', 'تدريب'], sub: pr0.name }; }
    if (st.t === 'read') { var bk = (A.D().books || []).filter(function (b) { return !b.of || (b.at || 0) < b.of; })[0]; return { hue: 'amber', art: 'book', title: ['Read a real book', 'اقرأ كتابًا حقيقيًا'], sub: bk ? [bk.title, bk.title] : ['Any good book, off the screen', 'أي كتاب جيد بعيدًا عن الشاشة'] }; }
    if (st.t === 'review') return { hue: 'gold', art: 'key', title: ['Polish your keys', 'لمّع مفاتيحك'], sub: ['Remember what you learned', 'تذكّر ما تعلمته'] };
    if (st.t === 'hifz') { return { hue: 'emerald', art: 'rehal', title: ['Time with the Qurʾān', 'وقت القرآن'], sub: Hifz.summary ? Hifz.summary() : ['Listen, repeat, keep', 'استمع وكرر واحفظ'] }; }
    if (st.t === 'mission') { var m = C.missions[st.id]; return { hue: 'teal', art: m.art, title: m.title && m.hands ? m.title : ['Go and do it', 'اذهب وافعلها'], sub: m.short || ['A real deed, off the screen', 'عمل حقيقي بعيدًا عن الشاشة'] }; }
    if (st.t === 'nursery') { var nu = C.nursery[st.id]; return { hue: nu.hue || 'gold', art: nu.art, title: nu.title, sub: C.experience(nu.x) }; }
    var sk = C.skill(st.s), r = C.rooms[sk.room];
    return { hue: r.hue, art: sk.art || r.art, title: sk.title, sub: r.name };
  }
  A.stopInfo = stopInfo;
  /* a real photograph for a step of the day: the lesson's own picture, or its room's. Steps away from the screen keep their drawing. */
  A.stopPic = function (st) {
    var sk = st.t === 'lesson' && C.skill(st.s), room = sk ? sk.room : st.t === 'hifz' ? 'quran' : st.room || (st.t === 'check' && C.units[st.unit] || {}).room;
    var own = sk && window.Look && Look.forSkill(sk.id)[0]; if (own) return '<img class="room-img" src="' + Look.small(own.id) + '" alt="" loading="lazy" decoding="async">';
    return room && window.ROOMSRC && A.portalImg(room, true) || '';
  };
  function minutes(n) { return A.num(Math.max(1, Math.round(n))) + ' ' + T('min'); }

  /* where a saved lesson continues: its stop on today's path, or the lesson itself */
  function resumeRoute() {
    var d = A.D(), r = A.resumeOf(); if (!r) return null;
    var pl = Plan.today(), at = -1; pl.stops.forEach(function (s, i) { if (s.t === 'lesson' && s.s === r.skill && !s.done) at = i; });
    return at >= 0 ? 'stop/' + at : 'lesson/' + r.skill;
  }

  /* ===== today: one clear next step, then the rest of the path ===== */
  A.V.home = function () {
    if (!A.S.profiles.length) return { redirect: 'welcome' };
    if (!A.P()) return { redirect: 'who' };
    var p = A.P(), st = A.stage(p), pl = Plan.today(), nx = Plan.nextStop(), onScr = null;
    var res = A.resumeOf(), resSk = res ? C.skill(res.skill) : null;
    var doneN = pl.stops.filter(function (s) { return s.done; }).length, left = Plan.left();
    var teeth = pl.stops.map(function (s, i) { return '<i class="' + (s.done ? 'full' : i === nx ? 'now' : '') + '"></i>'; }).join('');
    var prog = pl.stops.length ? '<div class="dayprog"><div class="dayteeth" role="progressbar" aria-label="' + esc(T('Today’s path')) + '" aria-valuemin="0" aria-valuemax="' + pl.stops.length + '" aria-valuenow="' + doneN + '">' + (window.Chart ? Chart.path(pl.stops.map(function (s) { return !!s.done; }), nx) : teeth) + '</div><small>' + A.num(doneN) + ' / ' + A.num(pl.stops.length) + (left > 0 ? ' · ' + esc(T('About')) + ' ' + minutes(left) + ' ' + esc(T('left')) : '') + '</small></div>' : '';
    /* the one thing to do now, and the door it is behind: ajar while there is something to go to, closed when the day is done */
    var hero = '', hue = 'gold', ajar = 0, NX = A.icon('next', 22).replace('class="ic"', 'class="ic ic-flip"');
    var now = function (small, title, sub, art, btn) { return '<div class="hs-now">' + (st <= 1 ? '<span class="hs-art">' + A.art(art, 72) + '</span>' : '') + '<small>' + small + '</small><h2>' + esc(L(title)) + '</h2>' + (sub ? '<p>' + esc(L(sub)) + '</p>' : '') + btn + '</div>'; };
    if (resSk) {
      var rr = C.rooms[resSk.room]; hue = rr.hue; ajar = .16;
      hero = now(esc(T('Carry on where you stopped')), resSk.title, rr.name, resSk.art || rr.art, '<button class="btn hs-go" data-a="go-resume">' + esc(T('Carry on')) + NX + '</button>');
    } else if (nx >= 0) {
      var inf = stopInfo(pl.stops[nx]); hue = inf.hue; ajar = .13;
      hero = now(esc(T(doneN ? 'Next' : 'First today')) + ' · ' + esc(T('About')) + ' ' + minutes(Plan.est(pl.stops[nx], st)), inf.title, inf.sub, inf.art, '<button class="btn hs-go" data-a="go-stop" data-i="' + nx + '">' + esc(T('Open the door')) + NX + '</button>');
    } else {
      var more = pl.stops.length && st > 0 && !Plan.over() && Plan.moreDoor();
      hero = '<div class="hs-now done"><h2>' + esc(T('Today’s path is walked')) + '</h2><p>' + esc(T(st === 0 ? 'Now go and play. The best learning is out there with you.' : 'Well done. Now go and play, help at home, and come back tomorrow.')) + '</p><div class="again-r">' + (more ? '<button class="btn hs-go" data-a="one-more">' + esc(T('One more door')) + '</button>' : '') + (st > 0 && pl.stops.length ? '<button class="btn hs-alt" data-a="go-again">' + A.icon('refresh', 18) + '<span>' + esc(L(['Review today’s lessons', 'اليوم مرة أخرى'])) + '</span></button>' : '') + '</div></div>';
    }
    var prom = Flow.promiseToShow(), promH = prom ? '<button class="promise" data-a="promise-seen" data-id="' + prom.id + '">' + A.art('star', 44) + '<span><small>' + esc(T('You earned what your family promised')) + '</small><b>' + esc(prom.what) + '</b></span></button>' : '';
    var waiting = Flow.inbox().filter(function (x) { return x.kind !== 'stuck'; }).length;
    var off = Flow.inSchoolBreak() ? '<p class="card">' + esc(L(['School break today', 'اليوم عطلة دراسية'])) + '</p>' : '';
    var stops = pl.stops.map(function (s, i) {
      var inf = stopInfo(s), pic = A.stopPic(s), cls = s.done ? 'done' : i === nx ? 'now' : 'later';
      return '<button class="pstop ' + cls + ' h-' + inf.hue + '" style="--i:' + i + '" data-a="go-stop" data-i="' + i + '"><span class="pmed' + (pic ? ' pic' : '') + '">' + (pic || A.art(inf.art, 38)) + (s.done ? '<span class="pdone">' + A.icon('check', 14) + '</span>' : '') + '</span><span class="ptxt"><b>' + esc(L(inf.title)) + '</b><small>' + esc(s.done && s.later ? T('Saved for another day') : L(inf.sub)) + '</small></span>' + (s.done ? '' : '<span class="pmin">' + minutes(Plan.est(s, st)) + '</span>') + '</button>';
    }).join('');
    var door = null;
    return {
      cls: 'court', darkBars: true,
      html: '<div class="house home-' + A.stage(p) + '"><section class="hs-door h-' + hue + '" data-door aria-label="' + esc(T('Today')) + '"><div class="hs-d"></div><div class="hs-top"><div class="hello"><small>' + esc(T('As-salāmu ʿalaykum')) + '</small><h1>' + esc(p.name) + '</h1><small class="dates">' + Voice.dateLine(true) + '</small></div><div class="topbtns">' + A.dn(1) + '<a class="tbtn avatar h-' + (p.hue || 'gold') + '" href="#/who" aria-label="' + esc(T('Change child')) + '" style="--a:var(--h2)">' + esc(p.name.charAt(0).toUpperCase()) + '</a><a class="tbtn" href="#/parent" aria-label="' + esc(T('Parents')) + '">' + A.icon('gear', 22) + (waiting ? '<i class="tdot"></i>' : '') + '</a></div></div>' + hero + '</section>' +
        '<div class="pathbox"><div class="home-a"><span class="upd-slot hello-up">' + (window.Upd ? Upd.chip() : '') + '</span>' + off + promH + '</div><div class="home-b"><div class="sec-h"><h2>' + esc(T('Today’s path')) + '</h2>' + (Plan.round() > 1 ? '<span class="round-t">' + esc(L(['Round ' + Plan.round(), 'الجولة ' + A.num(Plan.round())])) + '</span>' : '') + '</div>' + prog + '<div class="path">' + stops + '</div>' + (window.Book && Book.door ? Book.door() : '') + (A.ideas ? A.ideas() : '') + '</div></div></div>' + NAVBAR('home'),
      mount: function (v) {
        var box = $('.hs-door', v); if (!box) return; door = Door.still($('.hs-d', v), { hue: hue, open: ajar }); $('.hs-d', v).onclick = function () { var b = $('.hs-go', box); if (b) b.click(); };
        var past = false; onScr = function () { var now = box.getBoundingClientRect().bottom < 80; if (now !== past) { past = now; var vw = v; if (vw) vw.classList.toggle('past', now); A.N.call('setSystemBars', now && document.documentElement.dataset.theme === 'light'); } };
        window.addEventListener('scroll', onScr, { passive: true });
      },
      unmount: function () { if (door) door.off(); if (onScr) window.removeEventListener('scroll', onScr); },
      resume: function () { A.rerender(); }
    };
  };
  A.acts['promise-seen'] = function (t) { var pr = (A.P().promises || []).filter(function (x) { return x.id === t.dataset.id; })[0]; if (pr) { pr.shown = A.now().getTime(); A.saveNow(); Fx.bloomAt(t, '#f1d59e', true); setTimeout(A.rerender, 500); } };
  A.acts['door'] = function (t, e) { e.preventDefault(); Fx.door(t.dataset.hue, t.dataset.to); };
  A.acts['go-stop'] = function (t) {
    var i = +t.dataset.i, pl = Plan.today(), s = pl.stops[i];
    if (!s) return;
    if (s.done && s.t !== 'lesson') { Fx.soft(); return; }
    if (Plan.over()) { A.go('rest'); return; }
    if (s.t === 'move') { A.go('stop/' + i); return; }
    Fx.door(stopInfo(s).hue, 'stop/' + i);
  };
  /* a second round of today: revision of what was learned, practice in the same subjects. Past the day's screen time, a grown-up decides. */
  A.acts['go-again'] = function () {
    var run = function () { var n = Plan.again(); if (!n) { A.toast(L(['Nothing from today to review yet', 'لا شيء من اليوم للمراجعة بعد']), 'hint'); return; } A.toast(L(['Round ' + n + ': reviewing today’s lessons', 'الجولة ' + A.num(n) + ': مراجعة اليوم'])); A.rerender(); };
    if (Plan.over()) A.askGrown(run); else run();
  };
  A.acts['go-resume'] = function () { var to = resumeRoute(), r = A.resumeOf(); if (!to) return; if (Plan.over()) { A.go('rest'); return; } Fx.door(C.rooms[C.skill(r.skill).room].hue, to); };
  A.acts['one-more'] = function () {
    var sk = Plan.moreDoor(); if (!sk) return;
    var pl = Plan.today(); pl.stops.push({ t: 'lesson', s: sk.id, done: false, extra: true }); A.saveNow();
    Fx.door(C.rooms[sk.room].hue, 'stop/' + (pl.stops.length - 1));
  };

  /* ===== time to rest: the limit is the parent's, and it is never reached mid-lesson ===== */
  A.V.rest = function () {
    if (!A.P()) return { redirect: 'home' };
    var stop = null;
    return {
      bare: true, darkBars: true,
      /* the door, closed for the evening: the same one that opened this morning */
      html: '<div class="rs"><div class="rs-d"></div><div class="rs-p"><h1>' + esc(T('Time to rest your eyes')) + '</h1><p>' + esc(T('That is enough screen for today. Go and play, help at home, and pray. Your place is saved.')) + '</p><a class="btn hs-go" href="#/home">' + esc(T('Back to the courtyard')) + '</a><button class="btn rs-more" data-a="rest-more">' + A.icon('grown', 20) + '<span>' + esc(T('A grown-up can add time')) + '</span></button></div></div>',
      mount: function (v) { stop = Door.still($('.rs-d', v), { hue: 'gold', open: 0, live: false }); },
      unmount: function () { if (stop) stop.off(); }
    };
  };
  A.acts['rest-more'] = function () { A.askGrown(function () { Plan.extend(15); A.toast(T('Saved'), 'ok'); A.go('home'); }); };

  /* ===== the rooms ===== */
  function roomStatus(id, p) {
    var r = C.rooms[id];
    if (id === 'quran') { var h = Hifz.state(), su = window.QURAN.order[h.i]; return { t: su != null ? T('Learning now') + ': ' + A.surahName(su) : T('Finished sūrahs'), n: (h.finished || []).length, of: window.QURAN.order.length }; }
    var n = 0, of = 0, st = A.stage(p); r.units.forEach(function (u) { if (u.band > st) return; u.skills.forEach(function (s) { if (s.band > st) return; of++; if (M.met(s.id)) n++; }); });
    var nx = C.next(id);
    return { t: nx ? T('Next') + ': ' + L(nx.title) : T('Every door is open'), n: n, of: of };
  }
  A.roomStatus = roomStatus;
  /* Resolve the two subject lists from the same plan, once per render. */
  A.roomMarks = function (p) {
    var today = {}, due = {}, first;
    Plan.today(p.id).stops.forEach(function (stop) {
      var skill = stop.s && C.skill(stop.s);
      var id = stop.room || (stop.t === 'hifz' ? 'quran' : skill && skill.room);
      if (!id) return;
      today[id] = true;
      if (!first && !stop.done) first = id;
    });
    M.due(p.id).forEach(function (item) {
      var skill = C.skill(item.s);
      if (skill) due[skill.room] = true;
    });
    return function (id) {
      if (!today[id]) return due[id] ? ' room-dim' : '';
      return ' room-today' + (id === first ? ' room-lead' : '') + '" data-plan-state="' + esc(L(['Today', 'اليوم']));
    };
  };
  A.V.rooms = function () {
    if (!A.P()) return { redirect: 'home' };
    var p = A.P(); if (A.stage(p) === 0) return { redirect: 'home' };
    var markRoom = A.roomMarks(p);
    return {
      html: '<div class="ph pg"><h1>' + esc(T('The rooms')) + '</h1><p>' + esc(T('Each room is a subject, and each has its own level. Go in whenever you like.')) + '</p></div><div class="wrap"><div class="rooms rms">' + C.order.filter(function (r) { return C.rooms[r].units.some(function (u) { return r === 'quran' || u.band <= A.stage(p); }) || r === 'quran'; }).filter(function (r) { return !(p.off || {})[r]; }).map(function (id, i) {
        var r = C.rooms[id], s = roomStatus(id, p), pct = s.of ? Math.round(s.n / s.of * 100) : 0;
        var mark = window.Chart ? (id === 'quran' ? Chart.steps(s.n, s.of, { cls: 'portal-ch' }) : Chart.room(id, p.id, { cls: 'portal-ch' })) : '';
        return '<a class="portal h-' + r.hue + markRoom(id) + '" href="#/room/' + id + '" data-a="door" data-hue="' + r.hue + '" data-to="room/' + id + '" style="--i:' + i + '"><span class="portal-a">' + (A.portalImg(id) || A.portal(r.hue) + '<span class="portal-o">' + A.art(id === 'quran' ? 'rehal' : r.art, 72) + '</span>') + '</span><span class="portal-t"><b>' + esc(L(r.name)) + '</b><small>' + esc(s.t) + '</small>' + (mark || '<span class="portal-p"><i style="width:' + pct + '%"></i></span>') + '</span>' + (s.n ? '<span class="portal-n">' + A.icon('keys', 15) + A.num(s.n) + '</span>' : '') + '</a>';
      }).join('') + '</div><div class="rm-more"><!--more--></div></div>' + NAVBAR('rooms')
    };
  };

  /* ===== a room: a winding road of doors, drawn to the child's place on it ===== */
  function keyIcon(id, size) {
    var s = M.state(id), l = M.light(id), o = s === 'new' || s === 'started' ? '' : 'style="opacity:' + (0.45 + 0.55 * l).toFixed(2) + '"';
    return '<span class="keyicon k-' + s + '" ' + o + '>' + A.art('key', size || 34) + '</span>';
  }
  A.keyIcon = keyIcon;
  var ROW = 188, UNIT = 74, TOP = 26;
  A.V.room = function (args, route) {
    if (!A.P()) return { redirect: 'home' };
    var r = C.rooms[args[0]]; if (!r || A.stage() === 0) return { redirect: 'home' };
    if (args[0] === 'quran') return A.V.quran ? A.V.quran(args) : { redirect: 'home' };
    var p = A.P(), st = A.stage(p), next = C.next(r.id), y = TOP, idx = 0, nodes = '', pts = [], lastDone = -1, rtl = A.ar();
    /* one year of the road at a time: a child sees where they are, and the map stays quick however long the road grows */
    var mine = r.units.filter(function (u) { return u.band <= st && u.skills.some(function (s) { return s.band <= st; }); });
    var years = []; mine.forEach(function (u) { if (years.indexOf(u.y) < 0) years.push(u.y); }); years.sort(function (a, b) { return a - b; });
    var hereU = next && mine.filter(function (u) { return u.skills.some(function (s) { return s.id === next.id; }); })[0];
    var want = args[1] && +args[1].slice(1), year = years.indexOf(want) >= 0 ? want : hereU ? hereU.y : years[years.length - 1];
    var yearBar = years.length < 2 ? '' : '<div class="ryears">' + years.map(function (n) {
      var all = 0, met = 0; mine.forEach(function (u) { if (u.y === n) u.skills.forEach(function (s) { if (s.band <= st) { all++; if (M.met(s.id)) met++; } }); });
      return '<button class="ryear' + (n === year ? ' on' : '') + (all && met === all ? ' full' : '') + '" data-a="room-year" data-r="' + r.id + '" data-y="' + n + '"><b>' + esc(L(C.yearName(n))) + '</b><i style="--p:' + (all ? Math.round(met / all * 100) : 0) + '%"></i></button>';
    }).join('') + '</div>';
    /* the lesson's marker is a real picture: a letter for a letter, its own photograph, or a part of the room's */
    function face(sk, i) { return sk.glyph ? '<span class="mapg' + (sk.glyph.indexOf(' ') > 0 ? ' two' : '') + '" lang="ar">' + esc(sk.glyph) + '</span>' : A.lessonPic(sk.id, { i: i }) || A.art(sk.art || r.art, 64); }
    function badge(sk, done, open) { return done ? '<span class="mapk">' + keyIcon(sk.id, 26) + '</span>' : !open ? '<span class="mapl">' + A.icon('lock', 16) + '</span>' : ''; }
    /* a road to walk for the young; from eight, a contents page to read */
    var desk = !!window.MIFTAH_DESKTOP && innerWidth > 860, list2 = st >= 2 || desk;
    mine.filter(function (u) { return u.y === year; }).forEach(function (u) {
      var list = u.skills.filter(function (sk) { return sk.band <= st; }); if (!list.length) return;
      if (list2) nodes += '<section class="rl-u"><h2>' + esc(L(u.title)) + '</h2><div class="rl-g">';
      var emb = { 'd-seerah': 'seerah', 'd-adab': 'adab' }[u.id], embH = 0;
      if (!list2) nodes += '<div class="rmap-unit" style="top:' + y + 'px">' + (embH ? '<em>' + A.portalImg(emb, true) + '</em>' : '') + '<span>' + esc(L(u.title)) + '</span></div>'; y += UNIT + embH;
      list.forEach(function (sk) {
        var open = C.open(sk) || M.met(sk.id), isNext = next && next.id === sk.id, done = M.met(sk.id);
        var x = 50 + 25 * Math.sin(idx * .95); if (rtl) x = 100 - x;
        var cy = y + 46;
        pts.push([x, cy]); if (done) lastDone = pts.length - 1;
        if (list2) {
          nodes += '<button class="mapn h-' + r.hue + (done ? ' done' : isNext ? ' now' : open ? ' open' : ' lock') + '" data-a="room-open" data-id="' + esc(sk.id) + '"><span class="mapm">' + face(sk, idx) + badge(sk, done, open) + '</span><span class="rl-t"><b>' + esc(L(sk.title)) + '</b><small>' + esc(stateText(sk.id, open) || (isNext ? T('Next') : '')) + '</small></span></button>';
          idx++; return;
        }
        nodes += '<button class="mapn h-' + r.hue + (done ? ' done' : isNext ? ' now' : open ? ' open' : ' lock') + '" style="left:' + x.toFixed(1) + '%;top:' + y + 'px" data-a="room-open" data-id="' + esc(sk.id) + '"><span class="mapm">' + (sk.glyph ? '<span class="mapg' + (sk.glyph.indexOf(' ') > 0 ? ' two' : '') + '" lang="ar">' + esc(sk.glyph) + '</span>' : face(sk, idx)) + badge(sk, done, open) + '</span><b>' + esc(L(sk.title)) + '</b><small>' + esc(stateText(sk.id, open)) + '</small></button>';
        y += ROW + (L(sk.title).length > 15 ? 22 : 0) + (stateText(sk.id, open) || isNext ? 18 : 0); idx++;   /* a long name or a line about the key needs its own room before the next arch */
      });
      if (list2) nodes += '</div></section>';
    });
    function seg(a, b) { var dy = (b[1] - a[1]) / 2; return 'C' + a[0].toFixed(1) + ' ' + (a[1] + dy).toFixed(0) + ' ' + b[0].toFixed(1) + ' ' + (b[1] - dy).toFixed(0) + ' ' + b[0].toFixed(1) + ' ' + b[1].toFixed(0); }
    var dAll = pts.length ? 'M' + pts[0][0].toFixed(1) + ' ' + pts[0][1] : '', dDone = dAll;
    for (var i = 1; i < pts.length; i++) { var c = seg(pts[i - 1], pts[i]); dAll += c; if (i <= Math.max(0, lastDone + (next ? 1 : 0))) dDone += c; }
    return {
      hue: r.hue,
      html: '<div class="ph rp h-' + r.hue + '">' + (A.portalImg(r.id) ? '<span class="ph-portal">' + A.portalImg(r.id) + '</span>' : '<svg class="girih" viewBox="0 0 100 100">' + A.girih(null, .55) + '</svg>') + '<a class="backp" href="#/rooms">' + A.icon('back', 18) + '<span>' + esc(A.stage() >= 3 ? L(['Subjects', 'المواد']) : T('Rooms')) + '</span></a><h1>' + esc(L(r.name)) + '</h1><p>' + esc(L(r.tag)) + '</p></div>' + (next ? '<div class="t-nx"><div class="t-nx-in"><span class="grow"><small>' + esc(L(['Next lesson', 'الدرس التالي'])) + (hereU && hereU.y !== year ? ' · ' + esc(L(C.yearName(hereU.y))) : '') + '</small><b>' + esc(L(next.title)) + '</b></span><button class="btn pri" data-a="room-open" data-id="' + esc(next.id) + '">' + esc(L(['Start', 'ابدأ'])) + A.icon('next', 18) + '</button></div></div>' : '') + yearBar + '<div class="wrap">' + (r.id==='deen'?A.prayerDoor():'') + shelfHtml(r.id) + (list2 ? '<div class="rmap rlist h-' + r.hue + '">' + nodes + '</div></div>' + NAVBAR('rooms') : '<div class="rmap h-' + r.hue + '" style="height:' + y + 'px"><svg class="rmap-line" viewBox="0 0 100 ' + y + '" preserveAspectRatio="none" aria-hidden="true"><path d="' + dAll + '" class="ml-b"/><path d="' + dAll + '" class="ml-t"/>' + (lastDone >= 0 || next ? '<path d="' + dDone + '" class="ml-d"/>' : '') + '</svg>' + nodes + '</div></div>' + NAVBAR('rooms')),
      mount: function (v) { if (desk || (route && route.again)) return; var n = $('.mapn.now', v), yb = $('.ryear.on', v); if (yb && yb.scrollIntoView) yb.scrollIntoView({ inline: 'center', block: 'nearest' }); /* the header stays in view unless the child's place really is further down */
        if (n && n.scrollIntoView) setTimeout(function () { if (n.isConnected && n.getBoundingClientRect().bottom > innerHeight - 100) n.scrollIntoView({ block: 'center' }); }, 30); }
    };
  };
  function shelfHtml(room) {
    var list = Media.shelf(room); if (!list.length) return '';
    return '<div class="shelf"><h3>' + esc(T('From your family')) + '</h3><div class="shelf-r">' + list.map(function (m) { return '<a class="shelf-i" href="#/watch/' + esc(m.id) + '"><span class="shelf-t">' + (m.kind === 'youtube' ? A.art(C.rooms[room].art || 'book',48) : (m.kind === 'image' ? '<img src="media/' + encodeURIComponent(m.ref) + '" alt="">' : '')) + (m.kind === 'image' ? '' : '<i>' + A.icon('play', 20) + '</i>') + '</span><b>' + esc(m.title) + '</b></a>'; }).join('') + '</div></div>';
  }
  function stateText(id, open, pid) {
    if (!open) return '';
    var s = M.state(id, pid), resume = A.resumeOf(pid);
    if (resume && resume.skill === id) return T('Carry on where you stopped');
    if (s === 'new') return '';
    if (s === 'started') return T('Your key is being made');
    var l = M.light(id, pid);
    var lab = { forged: 'Forged', proven: 'Proven', deep: 'Deep in your heart' }[s];
    return T(lab) + (l < .72 ? ' · ' + T('Needs polishing') : '');
  }
  A.stateText = stateText;
  A.acts['room-year'] = function (t) { A.go('room/' + t.dataset.r + '/y' + t.dataset.y, { replace: true }); };
  A.acts['room-open'] = function (t) {
    var sk = C.skill(t.dataset.id);
    if (!C.open(sk) && !M.met(sk.id)) { Fx.soft(); Fx.shake(t); return; }
    if (Plan.over()) { A.go('rest'); return; }
    Fx.door(C.rooms[sk.room].hue, 'lesson/' + sk.id);
  };

  /* ===== the key ring ===== */
  /* the ring itself: one real key for each subject begun, as bright as what is still remembered */
  function ringHtml(list) {
    var n = Math.max(1, list.length), wide = Math.min(118, 26 * (n - 1)), key = A.hasImg('key-front') ? A.imgUrl('key-front') : '';
    return '<div class="kr' + (list.length ? '' : ' none') + '" role="img" aria-label="' + esc(list.length ? list.map(function (x) { return L(x[0].name) + ' ' + A.num(x[1]); }).join(', ') : T('My keys')) + '"><span class="kr-in" aria-hidden="true">' + (list.length ? list : [[null, 0, .1]]).map(function (x, i) { return '<span class="kr-k" style="--r:' + (n > 1 ? (i / (n - 1) - .5) * wide : 8).toFixed(1) + 'deg;--l:' + x[2].toFixed(2) + '">' + (key ? '<img src="' + key + '" alt="" draggable="false">' : A.art('key', 120)) + '</span>'; }).join('') + '<i class="kr-ring"></i></span></div>';
  }
  function lanternsHtml() {
    var all = Flow.lanterns(), lit = all.filter(function (x) { return x.lit; }).length; if (!all.length) return '';
    return '<div class="lamps"><h3>' + esc(T('Lanterns')) + ' · ' + A.num(lit) + ' / ' + A.num(all.length) + '</h3>' + (function () {
      /* one row per subject: a wall of grey lanterns said nothing, a row says how far each subject has come */
      var by = {}; all.forEach(function (x) { var g = by[x.room] = by[x.room] || { n: 0, lit: 0, list: [] }; g.n++; if (x.lit) g.lit++; g.list.push(Object.assign({ pid: A.P().id }, x)); });
      return '<div class="lamp-rows">' + C.order.filter(function (r) { return by[r]; }).map(function (r) { var g = by[r], R = C.rooms[r]; return '<div class="lamp-row h-' + R.hue + '"><span class="lamp' + (g.lit ? ' lit' : '') + '">' + A.art('lantern', 28) + '</span><span class="grow"><b>' + esc(L(R.name)) + '</b>' + (window.Chart ? Chart.lamps(g.list) : '<i class="lamp-bar"><i style="width:' + Math.round(g.lit / g.n * 100) + '%"></i></i>') + '</span><span class="num">' + A.num(g.lit) + ' / ' + A.num(g.n) + '</span></div>'; }).join('') + '</div>';
    })() + '<p>' + esc(T('Finish every lesson in a unit to light its lantern.')) + '</p></div>';
  }
  /* years of keys: the newest nine of a subject are drawn with the page. The rest are only drawn when someone opens them, a few rows at a time, so a
     long record opens as quickly as a short one. `opened` remembers which subjects were open, and which key was used, for the way back. */
  var opened = {}, FIRST = 9, ROWS = 36;
  A.V.keys = function (args, route) {
    if (!A.P()) return { redirect: 'home' };
    var pid = A.P().id, was = route && route.again && opened[pid] || {}, rest = {};
    opened[pid] = {};
    var d = A.D(), c = M.counts(), any = false, ring = [];
    var groups = C.order.map(function (id) {
      var r = C.rooms[id], ks = [];
      r.units.forEach(function (u) { u.skills.forEach(function (sk) { if (d.keys[sk.id] && d.keys[sk.id].forged) ks.push(sk); }); });
      if (id === 'quran' && Hifz) { var h = Hifz.state(); (h.finished || []).forEach(function (s) { ks.push({ hifz: s, title: [window.QURAN.q[s].name, window.QURAN.q[s].ar.replace(/^سُورَةُ\s*/, '')] }); }); }
      if (!ks.length) return '';
      any = true;
      var tile = function (sk, i) {
        if (sk.hifz) return '<div class="keyt"><span class="keyt-p"><span class="mapg" lang="ar">' + esc(sk.title[1]) + '</span></span><small>' + esc(L(sk.title)) + '</small></div>';
        var l = M.light(sk.id), old = l < .72;
        return '<button class="keyt' + (old ? ' old' : '') + '" data-a="key-open" data-id="' + sk.id + '" style="--l:' + l.toFixed(2) + '"><span class="keyt-p">' + (sk.glyph ? '<span class="mapg' + (sk.glyph.indexOf(' ') > 0 ? ' two' : '') + '" lang="ar">' + esc(sk.glyph) + '</span>' : A.lessonPic(sk.id, { i: i }) || A.art(sk.art || r.art, 42)) + '<span class="mapk">' + keyIcon(sk.id, 24) + '</span></span><small>' + esc(L(sk.title)) + (old ? '<em>' + esc(T('Needs polishing')) + '</em>' : '') + '</small></button>';
      };
      /* the newest first, and the rest of a long ring folded away */
      ks.sort(function (a, b) { return a.hifz || b.hifz ? 0 : (d.keys[b.id].forged || 0) - (d.keys[a.id].forged || 0); });
      ring.push([r, ks.length, ks.reduce(function (n, sk) { return n + (sk.hifz ? 1 : M.light(sk.id)); }, 0) / ks.length]);
      if (ks.length > FIRST) rest[id] = {
        n: ks.length - FIRST,
        html: function (from, to) { return ks.slice(FIRST + from, FIRST + to).map(function (sk, i) { return tile(sk, from + i); }).join(''); },
        at: function (key) { return ks.map(function (sk) { return sk.id; }).indexOf(key) - FIRST; }
      };
      return '<section class="kgroup h-' + r.hue + '"><h3>' + esc(L(r.name)) + '<span>' + A.num(ks.length) + '</span></h3><div class="keys-grid">' + ks.slice(0, FIRST).map(tile).join('') + '</div>' + (rest[id] ? '<details data-keys="' + id + '"><summary>' + esc(L(['Show the rest', 'أظهر الباقي'])) + ' (' + A.num(rest[id].n) + ')</summary><div class="keys-grid"></div></details>' : '') + '</section>';
    }).join('');
    return {
      html: '<div class="ph pg kp"><h1>' + esc(T('My keys')) + '</h1><p>' + esc(T('A key shines while you remember it. When it goes dim, it is time to practise.')) + '</p></div><div class="wrap">' +
        (any ? ringHtml(ring) : '') + (A.stage() >= 1 ? A.practiceWeek(A.P().id) : '') + (any ? '<div class="kstats">' + [[c.forged, T('Forged'), ['Learned', 'تعلّمه وأظهره'], 1], [c.proven, T('Proven'), ['Remembered after a break', 'ما زال صحيحًا بعد مدة'], 2], [c.deep, T('Deep'), ['Still there two weeks later', 'ثابت بعد أسبوعين'], 3]].map(function (x) { return '<div class="kst"><i class="kst-lv l' + x[3] + '" aria-hidden="true"><em></em><em></em><em></em></i><b>' + A.num(x[0]) + '</b><span>' + esc(x[1]) + '</span><small>' + esc(L(x[2])) + '</small></div>'; }).join('') + '</div><!--more-->' + '<div class="key-columns">' + lanternsHtml() + '<div>' + groups + '</div></div>' : '<div class="empty kr0">' + ringHtml([]) + '<p>' + esc(T('Finish today’s first lesson to earn your first key.')) + '</p><a class="btn pri" href="#/home">' + esc(T('Go to today')) + '</a></div>') + '</div>' + NAVBAR('keys'),
      mount: function (view) {
        var fill = function (box, key) {
          var get = rest[box.dataset.keys], grid = $('.keys-grid', box), n = 0; if (!get || box.dataset.full) return; box.dataset.full = 1;
          var more = function (to) {
            if (n && !grid.isConnected) return;
            var part = document.createElement('div'); part.innerHTML = get.html(n, to); n = to; A.arWrap(part);
            while (part.firstChild) grid.appendChild(part.firstChild);
            if (n < get.n) setTimeout(function () { more(n + ROWS); }, 30);
          };
          more(Math.max(ROWS, key ? get.at(key) + 1 : 0));
        };
        view.addEventListener('click', function (e) { var s = e.target.closest('.kgroup summary'); if (s) fill(s.parentNode); });
        /* a fold can also be opened without a click, by a screen reader for one */
        view.addEventListener('toggle', function (e) { var b = e.target, id = b.dataset && b.dataset.keys; if (!id || !view.isConnected) return; if (b.open) { fill(b); opened[pid][id] = opened[pid][id] || ''; } else delete opened[pid][id]; }, true);
        A.$$('details[data-keys]', view).forEach(function (b) { var id = b.dataset.keys; if (was[id] == null) return; opened[pid][id] = was[id]; fill(b, was[id]); b.open = true; });
      }
    };
  };
  A.acts['key-open'] = function (t) { var sk = C.skill(t.dataset.id), fold = t.closest('details[data-keys]'); if (fold && opened[A.P().id]) opened[A.P().id][fold.dataset.keys] = sk.id; if (Plan.over()) { A.go('rest'); return; } Fx.door(C.rooms[sk.room].hue, 'lesson/' + sk.id); };

  /* ===== running a lesson ===== */
  function keyReveal(size) {
    var mask = A.hasImg('key-forged') ? '<i class="sheen" style="-webkit-mask-image:url(' + A.imgUrl('key-forged') + ');mask-image:url(' + A.imgUrl('key-forged') + ')"></i>' : '';
    return A.art('key', size) + mask;
  }
  /* the same door behind every finish: a little open when something was earned, closed when it is still being made */
  function doorBehind(el, open) {
    var f = $('.forge', el); if (!f) return;
    var d = document.createElement('div'); d.className = 'fk-d'; f.insertBefore(d, f.firstChild); f.classList.add('fk');
    if (window.Door) Door.still(d, { hue: 'gold', open: open ? .2 : 0, live: false });
  }
  /* the photograph beside a plain result: the lesson's own, or its room's */
  function endPic(id) { return '<div class="tres-pic" aria-hidden="true">' + A.lessonPic(id, { photo: true, whole: true }) + '</div>'; }
  function forgeScreen(host, sk, res, hue, after) {
    if (res.guided) {
      M.log(sk.id, { k: 'exposure', ok: true, by: 'guided' });
      Plan.completeSkill(sk.id);
      A.saveNow();
      host.innerHTML = '<div class="tres tresp">' + endPic(sk.id) + '<small class="tres-k">' + esc(L(['Guided practice', 'تدريب بإرشاد'])) + '</small><h2>' + esc(L(sk.title)) + '</h2><p>' + esc(L(['Try this together with a parent when you get the chance.', 'جرّب ذلك مع شخص كبير حين تتاح الفرصة.'])) + '</p><button class="btn pri wide" id="fgo">' + esc(T('Continue')) + '</button></div>';
      $('#fgo',host).onclick = after;
      return;
    }
    var passed = res.passed;
    var firstForge = false;
    if (passed) { var k = M.key(sk.id); if (!k || !k.forged) { M.forge(sk.id); firstForge = true; } M.clearNotYet(sk.id); }
    else M.noteNotYet(sk.id);
    Flow.record(sk.id, passed, undefined, res);
    /* a lesson they went to themselves says something about what they enjoy */
    if (!Plan.today().stops.some(function (s) { return s.s === sk.id; })) { var hs = A.D().hist; hs[hs.length - 1].by = 'own'; }
    Plan.completeSkill(sk.id); Flow.checkPromises();
    A.saveNow();
    /* from 12, a clear result and on with the work */
    if (A.stage() >= 3) {
      var nxI = Plan.nextStop(), nxS = nxI != null && nxI >= 0 && Plan.today().stops[nxI], nxT = nxS && !nxS.done ? L(A.stopInfo(nxS).title) : '';
      host.innerHTML = '<div class="tres tresp ' + (passed ? 'ok' : 'no') + '">' + endPic(sk.id) + '<div class="tres-top"><span class="tres-art">' + A.art('key', 60) + '</span>' + (res.solo ? '<span class="tres-sc"><b>' + A.num(res.soloOk) + '<i>/' + A.num(res.solo) + '</i></b><small>' + esc(L(['correct on your own', 'صحيحة وحدك'])) + '</small></span>' : '') + '</div><small class="tres-k">' + esc(L(passed ? ['Lesson complete', 'اكتمل الدرس'] : ['Not yet', 'ليس بعد'])) + '</small><h2>' + esc(L(sk.title)) + '</h2><p>' + esc(L(passed ? ['This will come back just before you forget it.', 'سيعود للمراجعة حين تبدأ بنسيانه.'] : ['We will come back to this soon, starting with an easier step.', 'سيعود قريبًا مع ما يبنى عليه.'])) + '</p>' + (function () { var ui = Flow.usedIn ? Flow.usedIn(sk.id) : []; return passed && ui.length ? '<p style="font-size:calc(14px*var(--tz,1))">' + esc(L(['You will use this later in: ', 'ستستعمله في: '])) + ui.slice(0, 3).map(function (k) { return esc(L(k.title)) + ' (' + esc(L(C.rooms[k.room].name)) + ')'; }).join(', ') + '</p>' : ''; })() + (passed ? '' : '<a class="btn sec wide tu-after" href="#/bridge/' + sk.id + '">' + A.icon('target', 18) + '<span>' + esc(L(['Go over what comes before it', 'لنجد ما ينقص'])) + '</span></a>') + '<button class="btn pri wide" id="fgo">' + esc(T('Continue')) + A.icon('next', 18) + '</button>' + (nxT ? '<p class="tres-next">' + esc(L(['Next: ', 'التالي: '])) + esc(nxT) + '</p>' : '') + '</div>';
      $('#fgo', host).onclick = after; return;
    }
    host.innerHTML = '<div class="forge h-' + hue + '"><div class="forge-rays" style="' + (passed ? '' : 'display:none') + '"></div></div>';
    doorBehind(host, passed);
    var f = $('.forge', host);
    var title = passed ? (firstForge ? T('A new key') : T('Your key shines')) : T('Your key is still being made');
    var body = passed ? T(firstForge ? 'Tomorrow, see if you still remember. That is how a key becomes proven.' : 'Remembering makes it stronger.') : T('That is how learning goes. We will come back to this door soon.');
    var text = function () {
      var t = document.createElement('div'); t.className = 'forge-txt';
      t.innerHTML = '<small>' + esc(title) + '</small><h2>' + esc(L(sk.title)) + '</h2><p>' + esc(body) + '</p><button class="btn pri big" id="fgo"><span>' + esc(T('Continue')) + '</span>' + A.icon('next', 22).replace('class="ic"', 'class="ic ic-flip"') + '</button>';
      f.appendChild(t);
      $('#fgo', t).onclick = function () { after(); };
      if (A.stage() < 2) Voice.say(title + '. ' + L(sk.title), { lang: A.ar() ? 'ar' : 'en' });
    };
    if (!passed) { var w = document.createElement('div'); w.className = 'forge-key unmade'; w.innerHTML = A.art('key', Math.min(innerWidth, innerHeight) * .46); f.appendChild(w); text(); return; }
    /* calm: the key is simply there */
    if (A.motion() !== 'full' || A.stage() < 1) { var ck = document.createElement('div'); ck.className = 'forge-key'; ck.innerHTML = A.art('key', Math.min(innerWidth, innerHeight) * .42); f.appendChild(ck); A.N.haptic('success'); text(); return; }
    Fx.forge(f).then(function (c) {
      var size = Math.min(innerWidth, innerHeight) * .62, w = document.createElement('div'); w.className = 'forge-key'; w.innerHTML = keyReveal(size); f.appendChild(w);
      if (c) c.remove();
      Fx.bloom(innerWidth / 2, innerHeight * .42, '#f1d59e', true);
      Fx.clack();
      text();
    });
  }
  A.forgeScreen = forgeScreen;
  function runSkill(el, sk, stopI) {
    var res = A.resumeOf(); if (res && res.skill !== sk.id) res = null;
    var seed = res ? res.seed : A.seed(), rng = A.rng(seed), r = C.rooms[sk.room];
    // An in-flight v1 lesson has one question here. Do not move its bookmark
    // into the two new application questions or change its original review draw.
    var legacy = res && !res.applied && ['k10.recur','w2.dir','l8.time'].indexOf(sk.id) >= 0;
    var source = legacy ? Object.assign({}, sk, { solo: sk.solo.slice(0,1),
      review: function (r) { return r.pick(sk.solo.slice(0,1)); } }) : sk;
    var full = !res || !!res.full; if (full) source = Full.lesson(source);
    var steps = Player.compose(source, rng, res);
    var casework = !res || !!res.casework;
    var activity = casework && Casework.get(sk.id);
    /* depth for a child moving fast: harder questions at the end, with no help, one of them from the next lesson. They never stop
       a key being forged; they show how far the idea really reaches */
    var fastNow = res ? !!res.fast : (A.stage() >= 1 && Flow.pace().fast !== 'steady');
    if (fastNow && sk.review && !sk.hifz) {
      var extra = [], u0 = C.units[sk.unit], nextSk = u0 ? u0.skills[u0.skills.indexOf(sk) + 1] : null;
      for (var si = 0; si < 2 && !(activity && activity.pairs); si++) { var q0 = source.review(rng); q0 = Array.isArray(q0) ? q0[0] : q0; if (q0 && q0.k !== 'say' && q0.k !== 'mission') extra.push(Object.assign({}, q0, { ph: 'stretch', hint: null, noHelp: true })); }
      if (nextSk && nextSk.review) { var q1 = (full ? Full.lesson(nextSk) : nextSk).review(rng); q1 = Array.isArray(q1) ? q1[0] : q1; if (q1 && q1.k !== 'say' && q1.k !== 'mission') extra.push(Object.assign({}, q1, { ph: 'stretch', hint: null, noHelp: true, skill: nextSk.id })); }
      var mk = steps.findIndex ? steps.findIndex(function (x) { return x.ph === 'make' || x.ph === 'watch' && steps.indexOf(x) > 0; }) : -1;
      if (extra.length) { if (mk < 0) steps = steps.concat(extra); else steps = steps.slice(0, mk).concat(extra, steps.slice(mk)); }
    }
    Player.start(el, {
      steps: steps, skill: sk.id, hue: r.hue, rng: rng, mode: 'lesson', quiet: !!sk.quiet,
      track: { skill: sk.id, recall: steps[0] && steps[0].ph === 'recall' ? steps[0].skill : null, applied: !legacy, casework: casework, full: full, book: !res || !!res.book, look: (steps.filter(function (x) { return x.k === 'look'; })[0] || {}).pic || null, seed: seed, stop: stopI, fast: fastNow }, at: res,
      onExit: function () { A.toast(T('Your place is saved'), 'ok'); A.go(stopI != null ? 'home' : 'room/' + sk.room); },
      onDone: function (res2, host) {
        forgeScreen(host, sk, res2, r.hue, function () {
          if (stopI != null) afterStop(); else Fx.door(r.hue, 'room/' + sk.room);
        });
      }
    });
  }
  function afterStop() {
    if (Plan.over()) { A.go('rest'); return; }
    var nx = Plan.nextStop();
    if (nx >= 0) { var st0 = Plan.today().stops[nx], inf = stopInfo(st0); if (st0.t === 'move') A.go('stop/' + nx); else Fx.door(inf.hue, 'stop/' + nx); }
    else Fx.door('gold', 'home');
  }
  A.afterStop = afterStop;

  A.V.lesson = function (args) {
    if (!A.P()) return { redirect: 'home' };
    var sk = C.skill(args[0]); if (!sk) return { redirect: 'home' };
    return { bare: true, hue: C.rooms[sk.room].hue, html: '<div id="plh"></div>', mount: function (v) { runSkill($('#plh', v), sk, null); }, unmount: function () { Player.stop(); Voice.stop(); }, onBack: function () { Player.stop(); A.go('room/' + sk.room); return 'handled'; } };
  };
  A.V.stop = function (args) {
    if (!A.P()) return { redirect: 'home' };
    var i = +args[0], pl = Plan.today(), s = pl.stops[i];
    if (!s) return { redirect: 'home' };
    if (s.t === 'lesson') return { bare: true, html: '<div id="plh"></div>', mount: function (v) { runSkill($('#plh', v), C.skill(s.s), i); }, unmount: function () { Player.stop(); Voice.stop(); }, onBack: function () { Player.stop(); A.go('home'); return 'handled'; } };
    if (s.t === 'review') return { bare: true, html: '<div id="plh"></div>', mount: function (v) { runReview($('#plh', v), s, i); }, unmount: function () { Player.stop(); Voice.stop(); }, onBack: function () { Player.stop(); A.go('home'); return 'handled'; } };
    if (s.t === 'mission') return { bare: true, html: '<div id="plh"></div>', mount: function (v) { runMission($('#plh', v), s, i); }, unmount: function () { Player.stop(); }, onBack: function () { Player.stop(); A.go('home'); return 'handled'; } };
    if (s.t === 'move') return { bare: true, html: '<div id="plh"></div>', mount: function (v) { runMove($('#plh', v), s, i); }, unmount: function () { Player.stop(); Voice.stop(); }, onBack: function () { Player.stop(); A.go('home'); return 'handled'; } };
    if (s.t === 'leap') return { bare: true, html: '<div id="plh"></div>', mount: function (v) { runLeap($('#plh', v), s, i); }, unmount: function () { Player.stop(); Voice.stop(); }, onBack: function () { Player.stop(); A.go('home'); return 'handled'; } };
    if (s.t === 'check') return { bare: true, html: '<div id="plh"></div>', mount: function (v) { runCheck($('#plh', v), s, i); }, unmount: function () { Player.stop(); Voice.stop(); }, onBack: function () { Player.stop(); A.go('home'); return 'handled'; } };
    if (s.t === 'practice') return { bare: true, html: '<div id="plh"></div>', mount: function (v) { runPractice($('#plh', v), s, i); }, unmount: function () { Player.stop(); Voice.stop(); }, onBack: function () { Player.stop(); A.go('home'); return 'handled'; } };
    if (s.t === 'read') return { bare: true, html: '<div id="plh"></div>', mount: function (v) { runRead($('#plh', v), s, i); } };
    if (s.t === 'hifz') return A.V.hifz([String(i)]);
    if (s.t === 'nursery') return A.V.nursery([String(i)]);
    return { redirect: 'home' };
  };
  function runMove(el, s, i) {
    var mv = Flow.moveFor(s.n);
    Player.start(el, {
      steps: [{ k: 'body', ph: 'do', p: ['Stand up', 'قف'], art: mv.art, t: mv.t, s: mv.s, speak: mv.t, nextLabel: ['I did it', 'فعلتها'] }], hue: 'amber', mode: 'lesson',
      onExit: function () { A.go('home'); },
      onDone: function () { Plan.complete(i); afterStop(); }
    });
  }
  /* a unit's check: every lesson once more, mixed up, no hints. Passing lights a lantern; not yet means a little more polishing and another go. */
  /* a leap: the next lessons in a room, two questions each with no help. A lesson answered fully right is known already: its key is
     forged as earned, and it comes back for review like any other. The first one missed is where teaching starts again. */
  function runLeap(el, s, i) {
    var rng = A.rng(A.seed()), R = C.rooms[s.room], used = [], list = [];
    for (var k = 0; k < 3; k++) { var nx = C.next(s.room, A.S.cur, used); if (!nx || !nx.review || nx.hifz) break; used.push(nx.id); list.push(nx); }
    if (!list.length) { Plan.complete(i); afterStop(); return; }
    var passed = [], at = 0;
    function one() {
      if (at >= list.length) return done();
      var sk = list[at], steps = [];
      for (var q = 0; q < 2; q++) { var x = Casework.probe(sk,rng,q); (Array.isArray(x) ? x.slice(0, 1) : [x]).forEach(function (y) { if (y && y.k !== 'mission' && y.k !== 'say') steps.push(Object.assign({}, y, { ph: 'solo', skill: sk.id, hint: null, noHelp: true })); }); }
      if (!steps.length) { at++; return one(); }
      Player.start(el, { steps: steps, hue: R.hue, rng: rng, mode: 'review', exam: true, label: ['Leap ahead', 'قفزة للأمام'],
        onExit: function () { Plan.complete(i); A.go('home'); },
        onDone: function (res) { if (res.solo && res.soloOk === res.solo) { M.log(sk.id, { k: 'forge', ok: true, by: 'leap' }); Flow.record(sk.id, true, undefined, { clean: true }); passed.push(sk); at++; one(); } else done(); } });
    }
    function done() {
      Plan.complete(i); A.saveNow();
      var n = passed.length;
      el.innerHTML = '<div class="forge h-' + R.hue + '"><div class="forge-rays" style="' + (n ? '' : 'display:none') + '"></div><div class="forge-key">' + A.art('key', Math.min(innerWidth, innerHeight) * .42) + '</div><div class="forge-txt"><small>' + esc(L(R.name)) + '</small><h2>' + esc(n ? L(['You jumped ahead by ' + n + (n === 1 ? ' lesson' : ' lessons'), 'قفزت فوق ' + A.num(n) + (n === 1 ? ' درس' : ' دروس')]) : L(['Great, this is the right place to start', 'جيد: من هنا نبدأ'])) + '</h2><p>' + esc(n ? passed.map(function (x) { return L(x.title); }).join(' · ') : L(list[0].title)) + '</p><button class="btn pri big" id="fgo">' + esc(T('Next')) + '</button></div></div>';
      doorBehind(el, n);
      if (n) { Fx.clack(); Fx.bloom(innerWidth / 2, innerHeight * .42, '#f1d59e', true); }
      A.$('#fgo', el).onclick = function () { afterStop(); };
    }
    one();
  }
  function runCheck(el, s, i) {
    var rng = A.rng(A.seed()), u = C.units[s.unit], d = A.D(), steps = [], list = u ? rng.shuffle(u.skills.filter(function (x) { return d.keys[x.id] && d.keys[x.id].forged && x.review; })) : [];
    list.slice(0, 7).forEach(function (sk) { var st = Casework.review(sk,rng,true); (Array.isArray(st) ? st.slice(0, 1) : [st]).forEach(function (x) { steps.push(Object.assign({}, x, { ph: 'solo', skill: sk.id, hint: null, noHelp: true })); }); });
    if (!steps.length) { Plan.complete(i); afterStop(); return; }
    Player.start(el, {
      steps: steps, hue: C.rooms[u.room].hue, rng: rng, mode: 'review', exam: true,
      onExit: function () { A.go('home'); },
      onDone: function (res, host) {
        var ok = res.solo === 0 || res.soloOk / res.solo >= .75;
        if (ok) Flow.unitDone(u.id); else Flow.unitNotYet(u.id);
        Plan.complete(i);
        host.innerHTML = '<div class="forge h-' + C.rooms[u.room].hue + '"><div class="forge-rays" style="' + (ok ? '' : 'display:none') + '"></div><div class="forge-key lantern' + (ok ? ' lit' : '') + '">' + A.art('lantern', Math.min(innerWidth, innerHeight) * .5) + '</div><div class="forge-txt"><small>' + esc(T(ok ? 'A lantern is lit' : 'Nearly there')) + '</small><h2>' + esc(L(u.title)) + '</h2><p>' + esc(T(ok ? 'You can show all of this now. Your family can print your certificate.' : 'We will polish these keys, and try again in a few days.')) + '</p><button class="btn pri big" id="fgo">' + esc(T('Continue')) + '</button></div></div>';
        doorBehind(host, ok);
        if (ok) { Fx.clack(); Fx.bloom(innerWidth / 2, innerHeight * .42, '#f1d59e', true); }
        A.$('#fgo', host).onclick = function () { afterStop(); };
      }
    });
  }
  /* a mixed set in what they have already mastered: mixing makes it stick, and it never runs out */
  function runPractice(el, s, i) {
    var rng = A.rng(A.seed()), d = A.D(), R = C.rooms[s.room], list = [];
    R.units.forEach(function (u) { u.skills.forEach(function (x) { if (d.keys[x.id] && d.keys[x.id].forged && x.review) list.push(x); }); });
    var n = [0, 0, 8, 12, 15][A.stage()] || 8, steps = [], seen = {};
    for (var t = 0; t < n * 4 && steps.length < n; t++) { var sk = rng.pick(list), q = sk && Full.lesson(sk).review(rng), one = Array.isArray(q) ? q[0] : q, sig = one && JSON.stringify([one.p, one.eq, one.a]); if (one && !seen[sig]) { seen[sig] = 1; steps.push(Object.assign({}, one, { ph: 'solo', skill: sk.id })); } }
    if (!steps.length) { Plan.complete(i); afterStop(); return; }
    Player.start(el, { steps: steps, hue: R.hue, rng: rng, mode: 'review', label: ['Practice', 'تدريب'], onExit: function () { A.go('home'); }, onDone: function (res, host) {
      Plan.complete(i); var pct = res.solo ? Math.round(res.soloOk / res.solo * 100) : 0;
      host.innerHTML = '<div class="tres tresp ' + (pct >= 75 ? 'ok' : 'no') + '">' + endPic(R.id) + '<small class="tres-k">' + esc(L(R.name)) + '</small><h2>' + A.num(res.soloOk) + ' / ' + A.num(res.solo) + '</h2><button class="btn pri wide" id="fgo">' + esc(L(['Continue', 'متابعة'])) + '</button></div>';
      $('#fgo', host).onclick = afterStop;
    } });
  }
  /* reading is off the screen, so it only asks for the time it deserves, and trusts them */
  function runRead(el, s, i) {
    var mins = [0, 0, 15, 20, 30][A.stage()] || 15, d = A.D(), info = stopInfo(s);
    el.innerHTML = '<div class="tres tresp">' + endPic(s.room || 'english') + '<small class="tres-k">' + esc(L(['Off the screen', 'بعيدًا عن الشاشة'])) + '</small><h2>' + esc(L(info.title)) + '</h2><p>' + esc(L(info.sub)) + '</p><div class="fl-k"><span><b>' + A.num(mins) + '</b>' + esc(L(['minutes', 'دقيقة'])) + '</span></div><button class="btn pri wide" id="r-d">' + esc(L(['I finished reading', 'قرأت'])) + '</button><a class="btn ghost wide" href="#/home" style="margin-top:8px">' + esc(L(['Later', 'لاحقًا'])) + '</a></div>';
    $('#r-d', el).onclick = function () { d.read = d.read || {}; var k = A.day(); d.read[k] = (d.read[k] || 0) + mins; Plan.complete(i); afterStop(); };
  }
  function runReview(el, s, i) {
    var rng = A.rng(A.seed());
    var ids = rng.shuffle(s.items), steps = [];
    ids.forEach(function (id) { var sk = C.skill(id); if (!sk || !sk.review) return; var st = Casework.review(sk,rng,false); (Array.isArray(st) ? st : [st]).forEach(function (x) { steps.push(Object.assign({}, x, { ph: 'solo', skill: id })); }); });
    // One new situation on a later day, never in a placement or timed assessment.
    const data=A.D();
    const follow=ids.find(id=>Revisit.get(id) && M.key(id) && M.key(id).forged &&
      A.now().getTime()-M.key(id).forged>=86400000 &&
      !(data.pending||[]).concat(data.obs||[]).some(x=>x.id==='transfer:'+id));
    if (steps.length && follow) steps.unshift(Revisit.step(follow));
    if (!steps.length) { Plan.complete(i); afterStop(); return; }
    Player.start(el, {
      steps: steps, hue: 'gold', rng: rng, mode: 'review',
      onExit: function () { A.go('home'); },
      onDone: function (res, host) {
        host.innerHTML = '<div class="forge h-gold"><div class="forge-rays"></div><div class="forge-key">' + keyReveal(Math.min(innerWidth, innerHeight) * .5) + '</div><div class="forge-txt"><small>' + esc(T('Polished')) + '</small><h2>' + esc(T('Your keys shine again')) + '</h2><p>' + esc(T('Remembering makes them stronger.')) + '</p><button class="btn pri big" id="fgo">' + esc(T('Continue')) + '</button></div></div>';
        doorBehind(host, true);
        Fx.clack(); Fx.bloom(innerWidth / 2, innerHeight * .42, '#f1d59e', true);
        A.$('#fgo', host).onclick = function () { Plan.complete(i); afterStop(); };
      }
    });
  }
  /* "We did it" is a child's claim. It waits for a grown-up, and only then counts as seen in real life. */
  function runMission(el, s, i) {
    var m = C.missions[s.id];
    Player.start(el, {
      steps: [Object.assign({ k: 'mission', ph: 'make', skill: m.skill, mid: s.id }, m)], hue: 'teal', mode: 'lesson', skill: m.skill,
      onExit: function () { A.go('home'); },
      onDone: function (res) {
        var st = Plan.today().stops[i];
        if (!(res.solo > 0) && st) st.later = true;
        Plan.complete(i); afterStop();
      }
    });
  }
  /* missions come from skills the child already knows, so they turn knowledge into deeds */
  C.missionToday = function (pid, handsFirst) {
    var ids = Object.keys(C.missions), seed = A.dayNum(), p = A.profile(pid), st = A.stage(p);
    var pool = ids.filter(function (id) { var m = C.missions[id]; return (m.band == null || m.band <= st) && (!m.skill || M.met(m.skill, pid) || m.free); });
    if (!pool.length) return null;
    var d = A.D(pid), recent = {};
    (d.obs || []).slice(-6).forEach(function (o) { recent[o.id] = 1; });
    (d.pending || []).forEach(function (o) { recent[o.id] = 1; });
    var fresh = pool.filter(function (x) { return !recent[x]; });
    var use = fresh.length ? fresh : pool;
    /* a consolidating day is for making things; other days, about one in three */
    var hands = use.filter(function (id) { return C.missions[id].hands; });
    if (hands.length && (handsFirst || seed % 3 === 0)) use = hands;
    return use[seed % use.length];
  };
})();
