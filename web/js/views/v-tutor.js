/* What the connected tutor looks like from each side: ideas on the day's page, a way through a closed door, a say during a
   lesson, a sky of everything learned, and a plain report for a grown-up. The rules live in core/tutor.js. */
(function () {
  'use strict';
  var A = window.A, C = window.C, M = window.M, Plan = window.Plan, Flow = window.Flow, Tutor = window.Tutor, Fx = window.Fx;
  var $ = A.$, $$ = A.$$, esc = A.esc, L = A.L, N = A.num;
  var next = function (n) { return A.icon('next', n || 18); };
  var tt = function (id) { return esc(L(C.skill(id).title)); };
  var room = function (id) { return C.rooms[C.skill(id).room]; };
  var say = function (en, ar) { return esc(L([en, ar])); };
  /* a few lessons are for a grown-up to open, whatever the route to them */
  var GUARD = /^(b9\.repro|d11\.marriage|c14d\.marriage)(\.p2)?$/;
  function openLesson(id) {
    if (Plan.over()) { A.go('rest'); return; }
    var go = function () { Fx.door(room(id).hue, 'lesson/' + id); };
    if (GUARD.test(id) && !M.met(id)) A.askGrown(go); else go();
  }
  var guarded = A.acts['room-open'];

  /* ---------- ideas ---------- */
  var KIND = { mend: ['Helps with a tricky topic', 'يساعد في درس صعب'], again: ['Try again', 'حاول مجددًا'], use: ['Use what you know', 'استعمل ما تعرفه'], deep: ['Go further', 'توسّع'], visit: ['Try a new subject', 'جرّب موضوعًا جديدًا'], look: ['Look closely', 'انظر عن قرب'] };
  function ideaGo(x) { return x.kind === 'look' ? 'look/' + x.pic : x.kind === 'mend' && M.met(x.s) ? 'fresh/' + x.s + '/' + x.from : 'lesson/' + x.s; }
  A.ideas = function () {
    var p = A.P(); if (p && A.stage() === 0) return Look.door(); if (!p || Tutor.mode() !== 'suggest' || Flow.inSchoolBreak()) return '';
    var list = Tutor.suggest(); if (!list.length) return '';
    return '<section class="tu-ideas" aria-label="' + say('Ideas for you', 'أفكار لك') + '"><div class="tu-h"><h2>' + say('Or choose something else', 'أو اختر شيئًا آخر') + '</h2><a href="#/sky">' + A.icon('star', 16) + '<span>' + say('My sky', 'سمائي') + '</span></a></div>' +
      list.map(function (x) {
        return '<div class="tu-idea h-' + room(x.s).hue + '"><button class="tu-go" data-a="tu-idea" data-to="' + esc(ideaGo(x)) + '" data-hue="' + room(x.s).hue + '" data-s="' + esc(x.s) + '">' + (x.pic && window.Look ? '<img class="tu-pic" src="' + Look.small(x.pic) + '" style="' + Look.at(Look.get(x.pic)) + '" alt="" loading="lazy" decoding="async">' : A.stopPic && A.stopPic({ t: 'lesson', s: x.s }) ? A.stopPic({ t: 'lesson', s: x.s }).replace('class="', 'class="tu-pic ') : '<span class="tu-art">' + A.art(C.skill(x.s).art || room(x.s).art, 40) + '</span>') +
          '<span class="grow"><small>' + esc(L(KIND[x.kind])) + '</small><b>' + (x.pic && window.Look ? esc(L(Look.get(x.pic).t)) : tt(x.s)) + '</b><span class="tu-why">' + esc(L(x.kind === 'look' ? Look.get(x.pic).ask : x.why)) + '</span></span></button>' +
          '<button class="tu-x" data-a="tu-hide" data-k="' + esc(x.key) + '" aria-label="' + say('Not today', 'ليس اليوم') + '">' + A.icon('close', 16) + '</button></div>';
      }).join('') + '</section>';
  };
  A.acts['tu-idea'] = function (t) { if (Plan.over()) { A.go('rest'); return; } if (GUARD.test(t.dataset.s)) { openLesson(t.dataset.s); return; } Fx.door(t.dataset.hue, t.dataset.to); };
  A.acts['tu-hide'] = function (t) {
    var k = t.dataset.k, pid = A.S.cur; Tutor.dismiss(k); A.rerender();
    A.toast(L(['Put away for today', 'أُخفي لليوم']), 'ok', [L(['Undo', 'تراجع']), function () { delete Tutor.box(pid).hide[k]; A.saveNow(); A.rerender(); }]);
  };

  /* ---------- a closed door says why, and offers three ways through ---------- */
  /* the nearest open lesson on the way to this one */
  function startOf(sk) {
    var seen = {}, q = (sk.needs || []).slice(), n = 0;
    while (q.length && n++ < 60) { var id = q.shift(), x = C.skill(id); if (!x || seen[id] || M.met(id)) continue; seen[id] = 1; if (C.open(x)) return x; q = q.concat(x.needs || []); }
    return null;
  }
  A.acts['room-open'] = function (t) {
    var sk = C.skill(t.dataset.id); if (!sk) return;
    if (C.open(sk) || M.met(sk.id)) { if (GUARD.test(sk.id) && !M.met(sk.id)) openLesson(sk.id); else guarded(t); return; }
    if (Plan.over()) { A.go('rest'); return; }
    var first = startOf(sk), st = A.stage(), can = Tutor.under(sk.id).some(function (x) { return Tutor.askable(C.skill(x)); }) && sk.room !== 'quran';
    var opt = function (a, ic, t1, t2, id) { return '<button class="tu-opt" data-a="' + a + '" data-id="' + esc(id) + '">' + A.icon(ic, 22) + '<span class="grow"><b>' + t1 + '</b><small>' + t2 + '</small></span>' + next(18) + '</button>'; };
    A.sheet(L(sk.title), '<div class="tu-door h-' + room(sk.id).hue + '"><p class="tu-lead">' + (first ? say('This lesson comes a little later. The next step on the way is', 'هذا الدرس يأتي لاحقًا. والخطوة التالية في طريقه هي') + ' <b>' + tt(first.id) + '</b>.' : say('This lesson comes a little later.', 'هذا الدرس يأتي لاحقًا.')) + '</p>' +
      (first ? opt('tu-open', 'path', say('Take the next step', 'خذ الخطوة التالية'), tt(first.id), first.id) : '') +
      (can && st > 0 ? opt('tu-bridge', 'target', say('See if I am ready', 'هل أنا مستعد؟'), say('A few quick questions on the ideas it builds on', 'بضعة أسئلة قصيرة عمّا يبني عليه هذا الدرس'), sk.id) : '') +
      (sk.room !== 'quran' ? opt('tu-open', 'keys', say('Try it anyway', 'أجرّبه على أي حال'), say('You can come back to your path whenever you like', 'يمكنك العودة إلى طريقك متى شئت'), sk.id) : '') + '</div>');
  };
  A.acts['tu-open'] = function (t) { A.closeSheet(); openLesson(t.dataset.id); };
  A.acts['tu-bridge'] = function (t) { A.closeSheet(); if (Plan.over()) { A.go('rest'); return; } A.go('bridge/' + t.dataset.id); };

  /* ---------- during a lesson: the learner's own say ---------- */
  var WAY = { look: ['eye', ['Look at a real photo', 'انظر إلى صورة حقيقية']], model: ['hand', ['Try a hands-on model', 'جرّب نموذجًا بيدك']], sim: ['sparkle', ['Try it in the lab', 'أجرّبه في المختبر']], body: ['run', ['Act it out', 'طبّقه بجسمك']], pages: ['book', ['Read the explanation again', 'أقرأ الشرح مرة أخرى']] };
  A.acts['pl-way'] = function () {
    var id = Player.skill(); if (!id) return; var sk = C.skill(id), quran = sk.room === 'quran', st = A.stage(), ways = Tutor.ways(id);
    var row = function (a, ic, t1, t2) { return '<button class="tu-opt" data-w="' + a + '">' + A.icon(ic, 22) + '<span class="grow"><b>' + t1 + '</b>' + (t2 ? '<small>' + t2 + '</small>' : '') + '</span></button>'; };
    A.sheet(L(['My way', 'طريقتي']), '<div class="tu-way">' +
      '<h3>' + say('Show me another way', 'أرني طريقة أخرى') + '</h3><div class="tu-ways">' + ways.map(function (w) { return '<button data-way="' + w.k + '" data-ref="' + esc(w.ref) + '">' + A.icon(WAY[w.k][0], 24) + '<span>' + esc(L(WAY[w.k][1])) + '</span></button>'; }).join('') + '<button data-way="pages">' + A.icon('book', 24) + '<span>' + esc(L(WAY.pages[1])) + '</span></button></div>' +
      '<h3>' + say('Lesson options', 'خيارات الدرس') + '</h3>' +
      (Tutor.askable(sk) && !quran && !M.met(id) ? row('know', 'check', say('I already know this', 'أعرف هذا بالفعل'), say('Answer four questions to skip ahead', 'أجب عن أربعة أسئلة لتنتقل لما بعده')) : '') +
      (!quran && Tutor.under(id).some(function (x) { return Tutor.askable(C.skill(x)); }) ? row('bridge', 'target', say('I am missing an earlier idea', 'ينقصني درس سابق'), say('Find the gap together, then come back', 'نكتشفه معًا ثم نعود')) : '') +
      row('rest', 'clock', say('Not today', 'ليس اليوم'), say('Save it for three days from now', 'نؤجّله ثلاثة أيام')) +
      row('flag', 'flag', say('Something is wrong here', 'هناك خطأ هنا'), say('Let your grown-up know', 'أخبر الكبير')) + '</div>', function (sh) {
      $$('[data-way]', sh).forEach(function (b) { b.onclick = function () { var k = b.dataset.way; Tutor.used(k); way(k, b.dataset.ref, id); }; });
      $$('[data-w]', sh).forEach(function (b) { b.onclick = function () {
        var k = b.dataset.w;
        if (k === 'know') { A.closeSheet(); A.go('prove/' + id); }
        else if (k === 'bridge') { A.closeSheet(); A.go('bridge/' + id); }
        else if (k === 'flag') flagSheet(id);
        else { A.closeSheet(); Tutor.rest(id); var res = A.D().resume; Player.stop(); if (res && res.skill === id) A.D().resume = null; Plan.today().stops.forEach(function (s) { if (s.t === 'lesson' && s.s === id && !s.done) { s.done = true; s.later = true; } }); A.saveSay(L(['Saved for later. It will come back in a few days.', 'تم تأجيله، وسيعود بعد أيام.'])); A.go('home'); }
      }; });
    });
  };
  function way(k, ref, id) {
    if (k === 'pages') { A.closeSheet(); var b = $('[data-a="aid-back"]'); if (b) { b.click(); return; } var ps = window.Aids ? Aids.pages(Player.run()) : []; Player.assist(Player.run()); A.sheet(L(['The explanation', 'الشرح']), '<div class="lb">' + (ps.map(function (p) { return '<p>' + esc(L(p.p)) + '</p>'; }).join('') || '<p>' + say('This lesson has no reading page yet. Ask a grown-up to go through it with you.', 'ليس لهذا الدرس صفحة قراءة. اطلب من الكبير أن يوضّحه لك.') + '</p>') + '</div>'); return; }
    /* help is help: the question on screen is no longer answered alone */
    Player.assist(Player.run());
    if (k === 'look') { Look.sheet(ref); return; }
    if (k === 'model') { A.closeSheet(); A.acts['ws-open']({ dataset: { id: ref } }); return; }
    if (k === 'sim') { A.closeSheet(); A.go('lab/' + ref); return; }
    if (k === 'body') { var bd = Flow.bodyFor(C.skill(id)); A.closeSheet(); A.sheet(L(['With your body', 'بجسمك']), '<div class="tu-body">' + A.art(bd.art, 120) + '<p>' + esc(L(bd.t)) + '</p></div>'); }
  }
  function flagSheet(id) {
    var run = Player.run(), q = run && run.step ? L(run.step.q || run.step.p || '') : '';
    A.closeSheet();
    A.sheet(L(['What went wrong?', 'ما المشكلة؟']), '<div class="tu-door">' + Object.keys(Tutor.FLAGS).map(function (k) { return '<button class="tu-opt" data-f="' + k + '">' + A.icon('flag', 20) + '<span class="grow"><b>' + esc(L(Tutor.FLAGS[k])) + '</b></span></button>'; }).join('') + '<p class="ref">' + say('This note stays on this device and appears on the parent page.', 'تبقى هذه الملاحظة على هذا الجهاز وتظهر في صفحة الوالدين.') + '</p></div>', function (sh) {
      $$('[data-f]', sh).forEach(function (b) { b.onclick = function () { Tutor.flag(b.dataset.f, { s: id, q: q }); A.closeSheet(); A.toast(L(['Thank you. Your grown-up will see this note.', 'شكرًا لك. سيرى الكبير هذه الملاحظة.']), 'ok'); }; });
    });
  }

  /* ---------- short runs: freshen up, prove it, find the start ---------- */
  function bare(run, back) { return { bare: true, html: '<div id="plh"></div>', mount: function (v) { run($('#plh', v)); }, unmount: function () { Player.stop(); Voice.stop(); }, onBack: function () { Player.stop(); A.go(back); return 'handled'; } }; }
  function questions(sk, rng, n) {
    var out = [], seen = {};
    for (var i = 0; i < n * 8 && out.length < n; i++) { var q = window.Casework ? Casework.probe(sk, rng, i % 4) : sk.review(rng); q = Array.isArray(q) ? q[0] : q; if (!q || q.k === 'say' || q.k === 'mission' || q.k === 'write') continue; var sig = JSON.stringify([q.p, q.eq, q.a, q.q, q.qArt, q.qHtml, (q.o || []).filter(function (o) { return o.ok; }).map(function (o) { return [o.t, o.art, o.html]; })]); if (seen[sig]) continue; seen[sig] = 1; out.push(Object.assign({}, q, { ph: 'solo', skill: sk.id })); }
    return out;
  }
  Tutor.questions = questions;
  function result(el, hue, o) {
    el.innerHTML = '<div class="tu-res h-' + hue + '"><span class="tu-res-a">' + A.art(o.art || 'lantern', 96) + '</span><small>' + o.k + '</small><h2>' + o.t + '</h2><p>' + o.p + '</p>' + (o.html || '') + '<div class="tu-res-b">' + o.b.map(function (b, i) { return '<button class="btn ' + (i ? 'sec' : 'pri') + ' big wide" data-to="' + esc(b[1]) + '">' + b[0] + '</button>'; }).join('') + '</div></div>';
    $$('[data-to]', el).forEach(function (b) { b.onclick = function () { var to = b.dataset.to; if (to.indexOf('lesson/') === 0) openLesson(to.slice(7)); else A.go(to); }; });
  }
  A.V.fresh = function (args) {
    var sk = C.skill(args[0]), from = C.skill(args[1]); if (!A.P() || !sk || !Tutor.askable(sk)) return { redirect: 'home' };
    return bare(function (el) {
      var rng = A.rng(A.seed()), steps = questions(sk, rng, 4); if (!steps.length) { A.go('lesson/' + sk.id); return; }
      Player.start(el, { steps: steps, hue: room(sk.id).hue, rng: rng, mode: 'review', label: ['Quick review', 'مراجعة سريعة'], onExit: function () { A.go('home'); }, onDone: function (res) {
        var ok = res.passed; result(el, room(sk.id).hue, { art: ok ? 'key' : 'lantern', k: ok ? say('Fresh again', 'أصبحت جاهزًا') : say('Worth another look', 'يستحق مراجعة أخرى'), t: tt(sk.id), p: ok && from ? say('Now you are ready to return to', 'أنت الآن مستعد للعودة إلى') + ' “' + tt(from.id) + '”.' : ok ? say('It will be easier to build on now.', 'صار البناء عليه أسهل الآن.') : say('Go through the lesson once more. It is quicker the second time.', 'أعد الدرس مرة واحدة. المرة الثانية أسرع.'),
          b: (ok ? (from ? [[tt(from.id), 'lesson/' + from.id]] : []) : [[say('Open the lesson', 'افتح الدرس'), 'lesson/' + sk.id]]).concat([[say('Back to today', 'العودة إلى اليوم'), 'home']]) });
      } });
    }, 'home');
  };
  /* four right, with no help, and the lesson is known. Anything less, and nothing is lost: the lesson is still there. */
  A.V.prove = function (args) {
    var sk = C.skill(args[0]); if (!A.P() || !sk || !Tutor.askable(sk) || M.met(sk.id)) return { redirect: 'home' };
    return bare(function (el) {
      var rng = A.rng(A.seed()), steps = questions(sk, rng, 4).map(function (s) { return Object.assign(s, { hint: null, noHelp: true }); }), R = room(sk.id);
      if (steps.length < 3) { result(el, R.hue, { k: say('Try the full lesson', 'جرّب الدرس كاملًا'), t: tt(sk.id), p: say('This lesson has too few questions for a quick check. Finish the lesson to earn its key.', 'أسئلة هذا الدرس قليلة لاختبار سريع. أكمل الدرس لتحصل على مفتاحه.'), b: [[say('Go to the lesson', 'إلى الدرس'), 'lesson/' + sk.id]] }); return; }
      Player.start(el, { steps: steps, hue: R.hue, rng: rng, mode: 'review', probe: true, exam: true, label: ['Show what you know', 'أظهر ما تعرف'], onExit: function () { A.go('lesson/' + sk.id); }, onDone: function (res) {
        var ok = res.solo && res.soloOk === res.solo;
        if (ok) { M.log(sk.id, { k: 'forge', ok: true, by: 'leap' }); Flow.record(sk.id, true, undefined, { clean: true }); M.clearNotYet(sk.id); Plan.completeSkill(sk.id); var d = A.D(); if (d.resume && d.resume.skill === sk.id) d.resume = null; A.saveNow(); }
        var nx = ok ? C.next(sk.room) : null;
        result(el, R.hue, ok ? { art: 'key', k: say('You already know this', 'أنت تتقن هذا بالفعل'), t: tt(sk.id), p: say('The key is yours. It will come back for review like any other.', 'المفتاح لك، وسيعود للمراجعة كغيره.'), b: (nx ? [[tt(nx.id), 'lesson/' + nx.id]] : []).concat([[say('Back to today', 'العودة إلى اليوم'), 'home']]) }
          : { k: N(res.soloOk) + ' / ' + N(res.solo), t: say('There is still something new to learn here', 'لا يزال هنا شيء جديد لتتعلّمه'), p: say('Your place in the lesson is saved.', 'مكانك في الدرس محفوظ.'), b: [[say('Continue the lesson', 'تابع الدرس'), 'lesson/' + sk.id], [say('Find what is missing', 'اكتشف ما ينقص'), 'bridge/' + sk.id]] });
      } });
    }, 'home');
  };
  A.V.bridge = function (args) {
    var sk = C.skill(args[0]); if (!A.P() || !sk) return { redirect: 'home' };
    return bare(function (el) {
      var b = Tutor.bridge(sk.id), rng = A.rng(A.seed()), R = room(sk.id);
      (function ask() {
        var q = Tutor.bridgeNext(b); if (!q) return end();
        var s = questions(C.skill(q.id), rng, 1)[0]; if (!s) { b.queue.shift(); return ask(); }
        Player.start(el, { steps: [Object.assign(s, { hint: null, noHelp: true })], hue: room(q.id).hue, rng: rng, mode: 'review', probe: true, exam: true, label: ['Finding where to start', 'نبحث عن نقطة البداية'], onExit: function () { A.go('home'); }, onDone: function (res) { Tutor.bridgeAnswer(b, res.soloOk > 0); ask(); } });
      })();
      function end() {
        var s = Tutor.bridgeStart(b), li = function (id, ok) { return '<li class="' + (ok ? 'ok' : 'no') + '">' + A.icon(ok ? 'check' : 'target', 18) + '<span>' + tt(id) + '</span></li>'; };
        var list = '<ul class="tu-ladder">' + b.known.map(function (x) { return li(x, 1); }).join('') + b.gaps.slice().sort(function (x, y) { return x.d - y.d; }).map(function (x) { return li(x.id, 0); }).join('') + '</ul>';
        A.saveNow();
        if (!b.n) { result(el, R.hue, { k: say('Ready to begin', 'جاهز للبدء'), t: tt(sk.id), p: say('This lesson starts a fresh topic. You can begin right away.', 'يبدأ هذا الدرس موضوعًا جديدًا. يمكنك البدء مباشرة.'), b: [[say('Start the lesson', 'ابدأ الدرس'), 'lesson/' + sk.id]] }); return; }
        if (!s) { result(el, R.hue, { art: 'key', k: say('You are ready', 'أنت مستعد'), t: tt(sk.id), p: say('You know everything that comes before this lesson.', 'كل ما يبني عليه هذا الدرس ثابت لديك.'), html: list, b: [[say('Start the lesson', 'ابدأ الدرس'), 'lesson/' + sk.id], [say('Back to today', 'العودة إلى اليوم'), 'home']] }); return; }
        result(el, room(s.id).hue, { k: say('Start here', 'ابدأ من هنا'), t: tt(s.id), p: say('One wrong answer is only a clue. This is a good place to begin.', 'الخطأ في سؤال واحد مجرد إشارة مفيدة، فهذه نقطة جيدة لتبدأ منها.'), html: list, b: [[say('Start here', 'ابدأ من هنا'), M.met(s.id) ? 'fresh/' + s.id + '/' + sk.id : 'lesson/' + s.id], [say('Go to the lesson anyway', 'إلى الدرس على أي حال'), 'lesson/' + sk.id]] });
      }
    }, 'home');
  };

  /* ---------- one idea and its neighbours ---------- */
  function lit(id) { var k = M.state(id); return k === 'new' || k === 'started' ? (M.met(id) ? .45 : 0) : Math.max(.3, M.light(id)); }
  function word(id) { var k = M.state(id), l = Math.round(M.light(id) * 100); return M.met(id) ? (k === 'new' || k === 'started' ? say('Known from before', 'معروف من قبل') : say('Learned', 'تعلّمته') + ' · ' + N(l) + '%') : k === 'started' ? say('Started', 'بدأته') : say('Not yet', 'ليس بعد'); }
  A.V.map = function (args) {
    var id = args[0], sk = C.skill(id); if (!A.P() || !sk) return { redirect: 'home' };
    var st = A.stage(), byLight = function (a, b) { return lit(b) - lit(a); };
    var up = Tutor.over(id).filter(function (x) { return C.skill(x).band <= Math.max(st, sk.band) + 1; }).sort(function (a, b) { return C.skill(a).band - C.skill(b).band || byLight(a, b); }).slice(0, 6), down = Tutor.under(id).slice(0, 6);
    var node = function (x, big) { var R = room(x); return '<a class="tu-node h-' + R.hue + (big ? ' big' : '') + (lit(x) ? ' lit' : '') + '" style="--l:' + lit(x).toFixed(2) + '" data-n="' + esc(x) + '" ' + (big ? '' : 'href="#/map/' + esc(x) + '"') + '><i>' + A.art(C.skill(x).art || R.art, big ? 56 : 34) + '</i><b>' + tt(x) + '</b><small>' + esc(L(R.name)) + ' · ' + word(x) + '</small></a>'; };
    var can = M.met(id) || Tutor.ready(id);
    return {
      html: '<div class="ph h-' + room(id).hue + '"><a class="backp" href="#/sky">' + A.icon('back', 18) + '<span>' + say('My sky', 'سمائي') + '</span></a><h1>' + tt(id) + '</h1><p>' + say('What it builds on, and what it unlocks', 'ما يبني عليه وما يفتحه') + '</p></div><div class="wrap tu-map"><svg class="tu-lines" aria-hidden="true"></svg>' +
        '<h2>' + say('What it unlocks', 'ما يفتحه') + '</h2><div class="tu-row" data-r="up">' + (up.map(function (x) { return node(x); }).join('') || '<p class="ref">' + say('This is the last step on this path for now.', 'هذه آخر خطوة في هذا المسار حاليًا.') + '</p>') + '</div>' +
        '<div class="tu-row mid">' + node(id, 1) + '<div class="tu-mid-b"><button class="btn pri" data-a="' + (can ? 'tu-open' : 'room-open') + '" data-id="' + esc(id) + '">' + (M.met(id) ? say('Review this lesson', 'راجع هذا الدرس') : say('Go to the lesson', 'إلى الدرس')) + '</button></div></div>' +
        '<h2>' + say('What it builds on', 'ما يبني عليه') + '</h2><div class="tu-row" data-r="down">' + (down.map(function (x) { return node(x); }).join('') || '<p class="ref">' + say('No earlier lessons needed. You can start right here.', 'لا يحتاج إلى دروس سابقة. يمكنك البدء من هنا.') + '</p>') + '</div></div>',
      mount: function (v) {
        var box = $('.tu-map', v), svg = $('.tu-lines', v), mid = $('.tu-node.big', v);
        var draw = function () { if (!box.isConnected) return; var b = box.getBoundingClientRect(), at = function (e, top) { var r = e.getBoundingClientRect(); return [r.left - b.left + r.width / 2, (top ? r.top : r.bottom) - b.top]; };
          svg.setAttribute('viewBox', '0 0 ' + b.width + ' ' + b.height); svg.style.height = b.height + 'px';
          svg.innerHTML = $$('.tu-row[data-r] .tu-node', v).map(function (e) { var isUp = e.parentNode.dataset.r === 'up', a = at(e, !isUp), m = at(mid, isUp), y = (a[1] + m[1]) / 2; return '<path class="' + (e.classList.contains('lit') && mid.classList.contains('lit') ? 'lit' : '') + '" d="M' + a[0] + ' ' + a[1] + 'C' + a[0] + ' ' + y + ' ' + m[0] + ' ' + y + ' ' + m[0] + ' ' + m[1] + '"/>'; }).join(''); };
        draw(); if (window.ResizeObserver) { this._ro = new ResizeObserver(draw); this._ro.observe(box); }
      },
      unmount: function () { if (this._ro) this._ro.disconnect(); }
    };
  };

  /* ---------- the sky: every lesson a star, lit by memory ----------
     From far away, each subject is a part of the sky and each year a ring. Touch a subject and it opens out, year by year. */
  A.V.sky = function (args) {
    if (!A.P()) return { redirect: 'home' };
    var st = A.stage(), p = A.P(), rooms = C.order.filter(function (r) { return r !== 'quran' && !(p.off || {})[r] && C.rooms[r].units.some(function (u) { return u.band <= Math.max(1, st); }); }), focus = args[0] && rooms.indexOf(args[0]) >= 0 ? args[0] : null;
    var stars = [], at = {}, known = 0, bright = 0;
    rooms.forEach(function (r, ri) {
      var years = {}, list = []; C.rooms[r].units.forEach(function (u) { if (u.band > Math.max(1, st)) return; u.skills.forEach(function (s) { var y = u.y || 1; (years[y] = years[y] || []).push(s.id); list.push([s.id, y]); }); });
      var ys = Object.keys(years).map(Number).sort(function (a, b) { return a - b; });
      list.forEach(function (x) { var row = years[x[1]], i = row.indexOf(x[0]), g = A.rng(hash(x[0])), l = lit(x[0]), a = (ri + .5 + ((i + .5) / row.length - .5) * .8) / rooms.length * Math.PI * 2 - Math.PI / 2, rad = .24 + .74 * (ys.indexOf(x[1]) + .5 + (g() - .5) * .6) / ys.length;
        /* and opened out: a band for each year, first year at the foot */
        var per = Math.ceil(Math.sqrt(row.length * 2.2)), rows = Math.ceil(row.length / per), rr = Math.floor(i / per), cc = i % per;
        at[x[0]] = stars.length; stars.push({ id: x[0], r: r, hue: C.rooms[r].hue, l: l, a: a, rad: rad, y: x[1], px: (cc + .5 + (g() - .5) * .5 + (rr % 2 ? .22 : -.22)) / per, py: 1 - (ys.indexOf(x[1]) + (rr + .5 + (g() - .5) * .4) / rows) / ys.length, tw: g() }); if (l) known++; if (l > .6) bright++; });
      rooms[ri] = { id: r, years: ys, n: list.length, met: list.filter(function (x) { return lit(x[0]); }).length };
    });
    var links = []; stars.forEach(function (s, i) { (C.GRAPH[s.id] || []).forEach(function (n) { if (at[n] != null) links.push([i, at[n]]); }); });
    var chip = function (r) { var R = C.rooms[r.id]; return '<button class="tu-chip h-' + R.hue + (focus === r.id ? ' on' : '') + '" data-room="' + r.id + '" aria-pressed="' + (focus === r.id) + '"><b>' + esc(L(R.name)) + '</b><small>' + N(r.met) + ' / ' + N(r.n) + '</small></button>'; };
    return {
      cls: 'tu-skyv', darkBars: true, bare: true,
      html: '<div class="tu-sky"><canvas role="img" aria-label="' + say('Stars for every lesson. ' + known + ' are lit.', 'نجمة لكل درس. أُضيء منها ' + N(known) + '.') + '"></canvas><header><a class="tu-back" href="#/home" aria-label="' + say('Back', 'رجوع') + '">' + A.icon('back', 22) + '</a><div><h1>' + say('My sky', 'سمائي') + '</h1><p id="tu-sum"></p></div></header><div class="tu-star" id="tu-star" aria-live="polite" hidden></div><div class="tu-chips">' + rooms.map(chip).join('') + '</div></div>',
      mount: function (v) {
        var cv = $('canvas', v), g = cv.getContext('2d'), W = 0, H = 0, t = focus ? 1 : 0, goal = t, raf = 0, pick = -1, show = focus, start = 0, from = 0, self = this, top = 86, foot = 104, intro = A.reduced() ? 1 : 0, chain = {}, glow = {}, dust = [], dr = A.rng(77);
        for (var di = 0; di < 150; di++) dust.push([dr(), dr(), .4 + dr() * .7, .08 + dr() * .2]);
        var hues = {}; rooms.forEach(function (r) { var e = $('[data-room="' + r.id + '"]', v), h = getComputedStyle(e).getPropertyValue('--h').trim(); hues[C.rooms[r.id].hue] = h || '#f1d59e'; });
        /* one soft light for each colour, drawn once and stamped */
        function halo(h) { if (glow[h]) return glow[h]; var c = document.createElement('canvas'); c.width = c.height = 64; var x = c.getContext('2d'), q = x.createRadialGradient(32, 32, 0, 32, 32, 32), col = hues[h], a = function (v) { return col[0] === '#' && col.length === 7 ? col + Math.round(v * 255).toString(16).padStart(2, '0') : col; }; q.addColorStop(0, 'rgba(255,244,222,.8)'); q.addColorStop(.2, a(.28)); q.addColorStop(1, a(0)); x.fillStyle = q; x.fillRect(0, 0, 64, 64); return glow[h] = c; }
        /* everything a star leans on, and how far down it is */
        function chainOf(i) { chain = {}; if (i < 0) return; chain[i] = 0; var q = [i]; while (q.length) { var j = q.shift(); if (chain[j] > 5) continue; (C.GRAPH[stars[j].id] || []).forEach(function (n) { var k = at[n]; if (k != null && chain[k] == null) { chain[k] = chain[j] + 1; q.push(k); } }); } }
        var ease = function (x) { return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
        function pos(s) {
          var cx = W / 2, cy = top + (H - top - foot) / 2, hw = W * .5 - 16, hh = (H - top - foot) / 2 - 20, R = Math.min(hw, hh), ar = A.ar() ? -1 : 1, open = s.rad * (.55 + .45 * intro);
          var ax = cx + Math.cos(s.a) * open * Math.min(hw, R * 1.7) * ar, ay = cy + Math.sin(s.a) * open * Math.min(hh, R * 1.6); if (!t) return [ax, ay, 1];
          var pw = Math.min(W - 90, 760), x0 = (W - pw) / 2 + (ar > 0 ? 22 : -22), bx = x0 + (ar > 0 ? s.px : 1 - s.px) * pw, by = top + 14 + s.py * (H - top - foot - 34), k = ease(t);
          if (s.r !== show && chain[at[s.id]] != null) { var ys = rooms.filter(function (r) { return r.id === show; })[0].years, yi = Math.max(-.3, Math.min(ys.length - .7, s.y - ys[0])); by = top + 14 + (1 - (yi + .15 + s.tw * .7) / ys.length) * (H - top - foot - 34); return [bx, by, .95]; }
          if (s.r !== show) { var dx = ax - cx, dy = ay - cy; return [cx + dx * (1 + k * 1.6), cy + dy * (1 + k * 1.6), 1 - k]; }
          return [ax + (bx - ax) * k, ay + (by - ay) * k, 1];
        }
        function paint() {
          var dpr = Math.min(2, window.devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; if (!W) return;
          top = H < 460 ? 64 : 86; foot = H < 460 ? 84 : 104;
          if (cv.width !== Math.round(W * dpr)) { cv.width = Math.round(W * dpr); } if (cv.height !== Math.round(H * dpr)) cv.height = Math.round(H * dpr);
          g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
          var P = stars.map(pos), k = ease(t);
          g.fillStyle = '#cfe0e4'; dust.forEach(function (d) { g.globalAlpha = d[3]; g.beginPath(); g.arc(d[0] * W, d[1] * H, d[2], 0, 7); g.fill(); });
          links.forEach(function (e) { var a = stars[e[0]], b = stars[e[1]], on = a.l && b.l, sel = chain[e[0]] != null && chain[e[1]] != null, al = Math.min(P[e[0]][2], P[e[1]][2]) * intro; if (al < .05 || (!on && !sel)) return; g.globalAlpha = al * (sel ? Math.max(.4, 1 - chain[e[0]] * .16) : (pick >= 0 ? .3 : 1) * (.1 + .24 * Math.min(a.l, b.l) * (1 + k))); g.strokeStyle = sel ? '#fff3d0' : hues[a.hue]; g.lineWidth = sel ? 1.7 : .8; g.beginPath(); g.moveTo(P[e[0]][0], P[e[0]][1]); g.quadraticCurveTo((P[e[0]][0] + P[e[1]][0]) / 2 + (P[e[1]][1] - P[e[0]][1]) * .1, (P[e[0]][1] + P[e[1]][1]) / 2 - (P[e[1]][0] - P[e[0]][0]) * .1, P[e[1]][0], P[e[1]][1]); g.stroke(); });
          stars.forEach(function (s, i) { var q = P[i], al = q[2] * Math.max(0, Math.min(1, intro * 1.8 - s.rad * .8)); if (al < .04) return; var inn = chain[i] != null, big = s.r === show ? 1 + k * 1.1 : Math.min(1.35, Math.max(1, W / 700)), r = (s.l ? .9 + s.l * 1.5 : .8) * big; if (pick >= 0 && !inn) al *= .45;
            if (s.l > .45) { var gr = r * (2.2 + 2.6 * s.l); g.globalAlpha = al * s.l * .55; g.drawImage(halo(s.hue), q[0] - gr, q[1] - gr, gr * 2, gr * 2); }
            g.fillStyle = s.l ? '#fff1d6' : inn ? '#fff3d0' : '#9fb4bd'; g.globalAlpha = al * (s.l ? .5 + .5 * s.l : inn ? .8 : .46 + .22 * k); g.beginPath(); g.arc(q[0], q[1], r, 0, 7); g.fill();
            if (s.l > .7) { g.fillStyle = '#fffdf4'; g.globalAlpha = al * .9; g.beginPath(); g.arc(q[0], q[1], r * .5, 0, 7); g.fill(); }
            if (i === pick) { g.globalAlpha = 1; g.strokeStyle = '#fff3d0'; g.lineWidth = 2; g.beginPath(); g.arc(q[0], q[1], r + 6, 0, 7); g.stroke(); } });
          g.globalAlpha = 1; g.textAlign = 'center'; g.fillStyle = '#dfe8e6'; var fam = A.ar() ? "'Plex Arabic',sans-serif" : "Quicksand,sans-serif";
          if (k < .5) { g.font = '600 14px ' + fam; g.globalAlpha = 1 - k * 2; var cy = top + (H - top - foot) / 2; var hw = W * .5 - 16, hh = (H - top - foot) / 2 - 20, R0 = Math.min(hw, hh); g.globalAlpha *= intro; g.font = '700 30px ' + fam; g.fillStyle = '#fff3d0'; g.fillText(N(known), W / 2, cy + 3); g.font = '600 14px ' + fam; g.fillStyle = '#b9cacb'; g.fillText(L(['lit', 'مضيئة']), W / 2, cy + 23);
            /* each subject's name at the edge of its own part of the sky (hidden on short landscape screens where chips sit below) */
            if (W >= 700 && H >= 480) { g.font = '700 15px ' + fam; rooms.forEach(function (r, i) { var a = (i + .5) / rooms.length * Math.PI * 2 - Math.PI / 2, nm = L(C.rooms[r.id].name), w = g.measureText(nm).width / 2 + 24, x = W / 2 + Math.cos(a) * (Math.min(hw, R0 * 1.7) + 34) * (A.ar() ? -1 : 1), y = cy + Math.sin(a) * (Math.min(hh, R0 * 1.6) + 12); g.fillStyle = '#f0e2c4'; g.globalAlpha = (1 - k * 2) * intro * .9; g.fillText(nm, Math.max(w, Math.min(W - w, x)), y + 4); }); } }
          else if (show) { var R = rooms.filter(function (r) { return r.id === show; })[0]; g.globalAlpha = (k - .5) * 2 * .85; g.font = '600 13px ' + fam; g.textAlign = A.ar() ? 'right' : 'left'; g.fillStyle = '#b9cacb'; R.years.forEach(function (y, i) { var yy = top + 14 + (1 - (i + .5) / R.years.length) * (H - top - foot - 34); g.fillText(L(C.yearName(y)), A.ar() ? W - 12 : 12, yy + 4); }); }
          g.globalAlpha = 1; self._pos = P;
        }
        function step(now) { if (!cv.isConnected) return; var q = Math.min(1, (now - start) / 720); t = from + (goal - from) * q; paint(); if (q < 1) raf = requestAnimationFrame(step); else { raf = 0; if (!goal) show = null; } }
        function go(r) { from = t; if (r) { if (show && show !== r) from = t = 0; show = r; goal = 1; } else goal = 0; pick = -1; chainOf(-1); card(); focus = r; $$('.tu-chip', v).forEach(function (b) { var on = b.dataset.room === r; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); sum(); start = performance.now(); cancelAnimationFrame(raf); if (A.reduced()) { t = goal; paint(); if (!goal) show = null; } else raf = requestAnimationFrame(step); }
        function sum() { $('#tu-sum', v).textContent = focus ? L(['Tap a star to see what it builds on.', 'المس نجمة لترى ما تبني عليه.']) : L(['Every lesson is a star. It gets brighter as you remember it. Tap a subject to look closer.', 'كل درس نجمة يزداد نورها كلما تذكّرته. اختر مادة لتستكشفها.']); }
        function card() { var b = $('#tu-star', v); if (pick < 0) { b.hidden = true; return; } var s = stars[pick]; b.className = 'tu-star h-' + s.hue; b.hidden = false; b.innerHTML = '<span class="grow"><b>' + tt(s.id) + '</b><small>' + word(s.id) + (Object.keys(chain).length > 1 ? ' · ' + esc(L(['builds on ' + (Object.keys(chain).length - 1) + ' others', 'يبني على ' + N(Object.keys(chain).length - 1)])) : '') + '</small></span><a class="btn sec sm" href="#/map/' + esc(s.id) + '">' + say('See connections', 'انظر الروابط') + next(16) + '</a>'; }
        cv.onclick = function (e) { var b = cv.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top, best = -1, bd = focus ? 900 : 1e9; (self._pos || []).forEach(function (q, i) { if (focus && stars[i].r !== focus) return; var d = (q[0] - x) * (q[0] - x) + (q[1] - y) * (q[1] - y); if (d < bd) { bd = d; best = i; } }); if (!focus) { if (best >= 0) go(stars[best].r); return; } if (best < 0) { go(null); return; } pick = best; chainOf(best); card(); paint(); };
        $$('.tu-chip', v).forEach(function (b) { b.onclick = function () { go(focus === b.dataset.room ? null : b.dataset.room); }; });
        /* once, on the way in, the sky opens out */
        if (!intro) { var t0 = performance.now(); (function lift(now) { if (!cv.isConnected) return; intro = ease(Math.min(1, Math.max(.001, (now - t0) / 1100))); if (!raf) paint(); if (intro < 1) requestAnimationFrame(lift); })(t0); }
        sum(); paint(); if (window.ResizeObserver) { this._ro = new ResizeObserver(function () { if (!raf) paint(); }); this._ro.observe(cv); } if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (cv.isConnected && !raf) paint(); });
      },
      unmount: function () { if (this._ro) this._ro.disconnect(); },
      onBack: function () { A.go('home'); return 'handled'; }
    };
  };
  function hash(s) { var h = 7; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; }

  /* ---------- for the grown-up ---------- */
  function evid(r) { return r && r.n ? L([r.ok + ' on their own, ' + r.help + ' with help, ' + r.miss + ' missed', N(r.ok) + ' بمفرده، ' + N(r.help) + ' بمساعدة، ' + N(r.miss) + ' أخطأ فيها']) : L(['No answers yet', 'لا إجابات بعد']); }
  function finding(f, pid) {
    var q = function (id) { return '“' + L(C.skill(id).title) + '”'; }, head, body, help = f.root || f.s;
    if (f.kind === 'pattern') { var E = M.ERR[f.e]; head = L(E.t); body = L(['Seen ' + f.count + ' times lately, in ', 'ظهر ' + N(f.count) + ' مرات مؤخرًا في ']) + f.skills.slice(0, 2).map(q).join(L([' and ', ' و'])) + '. ' + L(E.fix); }
    else if (f.kind === 'firm') { head = L([q(f.s) + ' does not make sense to them yet', q(f.s) + ' لم يثبت بعد']); body = L(['What comes before it looks fine. A different explanation may help more than extra practice.', 'الدروس السابقة تبدو ثابتة، فقد يفيد شرح بطريقة مختلفة أكثر من مزيد من التدريب.']); }
    else { head = L([q(f.s) + ' builds on ' + q(f.root), q(f.s) + ' يبني على ' + q(f.root)]);
      body = f.kind === 'seen' ? L(['That is likely the best place to start. ', 'والأفضل أن تبدأ من هناك. ']) + evid(f.r) + '.' : f.kind === 'fading' ? L(['They knew this before. A quick reminder may be enough. ', 'كان متقنًا من قبل وقد يحتاج إلى مراجعة سريعة. ']) + evid(f.r) + '.' : L(['We have not checked this yet, so it is a clue, not an answer.', 'لم نتحقّق من هذا بعد، فاعتبره مؤشرًا للاستكشاف وليس حكمًا نهائيًا.']); }
    return '<div class="tu-find"><b>' + esc(head) + '</b><p>' + esc(body) + '</p><div class="tu-find-b"><button class="btn sm sec" data-a="ws-guide" data-p="' + esc(pid) + '" data-s="' + esc(help) + '">' + A.icon('hand', 17) + '<span>' + say('Five minutes together', 'خمس دقائق معًا') + '</span></button>' + (Tutor.askable(C.skill(help)) ? '<button class="btn sm ghost" data-a="tu-plan" data-p="' + esc(pid) + '" data-s="' + esc(help) + '">' + say('Add to today’s plan', 'أضفه لخطة اليوم') + '</button>' : '') + '</div></div>';
  }
  A.tutorCard = function (p) {
    var pid = p.id; if (A.stage(p) === 0) return '';
    var fs = Tutor.findings(pid), good = Tutor.strong(pid), fl = Tutor.flags(pid);
    var flags = fl.length ? '<div class="card"><h3>' + say('Reported from a lesson', 'بلاغ من درس') + '</h3><div class="lst">' + fl.slice(0, 5).map(function (f) { return '<div class="li"><span class="grow"><b>' + esc(L(Tutor.FLAGS[f.w])) + '</b><small>' + tt(f.s) + (f.q ? ' · “' + esc(f.q) + '”' : '') + '</small></span><span class="li-acts"><button class="btn sm sec" data-a="ws-guide" data-p="' + esc(pid) + '" data-s="' + esc(f.s) + '">' + say('View', 'اعرضه') + '</button><button class="btn sm ghost" data-a="tu-seen" data-p="' + esc(pid) + '" data-id="' + esc(f.id) + '">' + say('Done', 'تم') + '</button></span></div>'; }).join('') + '</div></div>' : '';
    if (!fs.length && !good.length) return flags;
    return flags + '<div class="card tu-card"><h3>' + say('Where to help', 'أين تساعد') + '</h3>' + (fs.length ? fs.map(function (f) { return finding(f, pid); }).join('') : '<p class="tu-none">' + say('Everything is moving smoothly.', 'كل شيء يسير بسلاسة.') + '</p>') +
      (good.length ? '<p class="tu-good">' + A.icon('check', 18) + '<span><b>' + say('Secure now', 'ثابت الآن') + '</b> ' + good.map(function (r) { return tt(r.id); }).join(' · ') + '</span></p>' : '') + '</div>';
  };
  A.acts['tu-plan'] = function (t) {
    if (!A.grownOpen()) return; var pid = t.dataset.p, id = t.dataset.s, d = A.D(pid);
    if (M.met(id, pid)) { var pl = Plan.today(pid), rv = pl.stops.filter(function (s) { return s.t === 'review' && !s.done; })[0]; if (rv) { rv.items = [id].concat(rv.items.filter(function (x) { return x !== id; })); } else pl.stops.unshift({ t: 'review', items: [id], done: false }); }
    else { d.pin = [id].concat((d.pin || []).filter(function (x) { return x !== id; })); if (!Plan.today(pid).stops.some(function (s) { return s.s === id; })) Plan.today(pid).stops.unshift({ t: 'lesson', s: id, done: false }); }
    A.saveSay(L(['Added to the top of today’s plan', 'أُضيف إلى بداية خطة اليوم'])); A.rerender();
  };
  A.acts['tu-seen'] = function (t) { if (!A.grownOpen()) return; Tutor.unflag(t.dataset.id, t.dataset.p); A.rerender(); };
  /* how the days are chosen, and this week's five when the tutor is asked to choose */
  var MODE = { plan: [['The plan only', 'الخطة فقط'], ['Only the daily path appears on the page.', 'طريق اليوم وحده يظهر في الصفحة.']], suggest: [['With ideas', 'مع أفكار'], ['The daily path, plus up to three extra ideas your child can choose from.', 'طريق اليوم ومعه ثلاث أفكار إضافية على الأكثر يختار منها الطفل.']], week: [['Managed week', 'أسبوع مُدار'], ['The tutor adds one chosen lesson a day. You can remove any of them.', 'يضيف المعلّم درسًا مختارًا كل يوم، ويمكنك حذف أي منها.']] };
  A.tutorPlan = function (p) {
    if (A.stage(p) === 0) return ''; var pid = p.id, m = Tutor.mode(pid), wk = m === 'week' ? Tutor.week(pid) : null;
    return '<div class="card tu-mode"><h3>' + say('How daily lessons are chosen', 'كيف تُختار دروس اليوم') + '</h3><div class="segs">' + Tutor.MODES.map(function (k) { return '<button class="seg ' + (k === m ? 'on' : '') + '" aria-pressed="' + (k === m) + '" data-a="tu-mode" data-p="' + esc(pid) + '" data-v="' + k + '">' + esc(L(MODE[k][0])) + '</button>'; }).join('') + '</div><p class="ref" style="text-align:start">' + esc(L(MODE[m][1])) + ' ' + say('This uses simple rules and the learning record on this device. Nothing else.', 'يعتمد هذا على سجل التعلّم في هذا الجهاز وحده وفق قواعد واضحة.') + '</p>' +
      (wk ? '<div class="lst">' + (wk.items.map(function (x) { return '<div class="li' + (x.off ? ' tu-off' : '') + '"><i class="rdot h-' + room(x.s).hue + '"></i><span class="grow"><b>' + tt(x.s) + '</b><small>' + esc(L(x.why)) + '</small></span>' + (Tutor.weekDone(x, pid) ? A.icon('check', 18) : '<button class="btn sm ghost" data-a="tu-off" data-p="' + esc(pid) + '" data-s="' + esc(x.s) + '">' + (x.off ? say('Restore', 'أعده') : say('Remove', 'احذفه')) + '</button>') + '</div>'; }).join('') || '<p class="ref">' + say('Nothing extra this week. The daily path is enough.', 'لا إضافة هذا الأسبوع. طريق اليوم يكفي.') + '</p>') + '</div>' : '') + '</div>';
  };
  A.acts['tu-mode'] = function (t) { if (!A.grownOpen()) return; var pid = t.dataset.p, d = A.D(pid); Tutor.setMode(t.dataset.v, pid); if (d.path && !d.path.stops.some(function (s) { return s.done; })) d.path = null; A.saveNow(); A.rerender(); };
  A.acts['tu-off'] = function (t) { if (!A.grownOpen()) return; Tutor.weekOff(t.dataset.s, t.dataset.p); A.rerender(); };
  /* ways in from the pages they already use */
  function after(html, block) { if (html.indexOf('<!--more-->') > 0) return html.replace('<!--more-->', block + '<!--more-->'); var m = /<div class="(wrap|tw)"[^>]*>/.exec(html); return m ? html.replace(m[0], m[0] + block) : html; }
  var rooms0 = A.V.rooms; A.V.rooms = function (a, r) { var v = rooms0(a, r); if (v && v.html && A.P() && A.stage() >= 1) v.html = after(v.html, Look.door()); return v; };
  var keys0 = A.V.keys; A.V.keys = function (a, r) { var v = keys0(a, r); if (v && v.html && A.P() && A.stage() >= 1) v.html = after(v.html, '<a class="labl" href="#/sky">' + A.icon('star', 20) + '<span class="grow"><b>' + say('My sky', 'سمائي') + '</b><small>' + say('Every lesson is a star that gets brighter as you remember it', 'كل درس نجمة يضيئها ما تتذكره') + '</small></span>' + next(18) + '</a>'); return v; };
})();
