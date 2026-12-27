/* The lesson player. Every lesson, in every room, runs one rhythm, so a child's attention goes to the idea and not the interface:
   remember, meet, name it, try together, on your own, make it, then the key. The key at the top forms tooth by tooth as they go.
   Wrong answers teach: first a calmer look, then a hint (which marks the work as assisted), then the answer shown and tried later.
   A key is only forged by unaided work. Nothing here shows a score. */
(function () {
  'use strict';
  var A = window.A, $ = A.$, esc = A.esc, L = A.L, T = A.T;
  var Player = window.Player = {};
  var PH = {
    recall: ['Remember', 'تذكّر'], meet: ['Meet', 'تعرّف'], name: ['Name it', 'سمِّها'], try: ['Try together', 'جرّب معنا'],
    do: ['With your body', 'بجسمك'], watch: ['Watch', 'شاهد'], solo: ['On your own', 'وحدك'], stretch: ['Stretch', 'تحدٍّ'], make: ['Make it', 'اصنع'], review: ['Polish your keys', 'لمّع مفاتيحك'], key: ['Your key', 'مفتاحك']
  };
  Player.PH = PH;
  var KIND = { choice: 'recognition', sort: 'recognition', match: 'recognition', order: 'recall', pad: 'recall', plate: 'recall', line: 'recall', clock: 'recall', tenframe: 'production', bond: 'production', blocks: 'production', array: 'production', frac: 'production', share: 'production', trace: 'production', build: 'production', sentence: 'recall', root: 'recall', mission: 'exposure', predict: 'exposure', phon: 'recall', pick: 'recognition' };
  var I = window.I = {};  /* instruments register here */

  var run = null;
  /* expand a skill into its ordered steps */
  Player.compose = function (sk, rng, resume) {
    /* the lesson as it is written now; one left open before it was rewritten carries on as it was */
    var newer = window.Full && (!resume || resume.full); if (newer) sk = Full.lesson(sk);
    var steps = [];
    var activity = (!resume || resume.casework) && Casework.get(sk.id);
    var mapped = activity && activity.pairs;
    function add(ph, list, source) {
      if (!list) return;
      var arr = typeof list === 'function' ? list(rng) : list;
      (Array.isArray(arr) ? arr : [arr]).forEach(function (s) { if (s) steps.push(Object.assign({}, s, { ph: ph }, source ? { skill: source } : {})); });
    }
    /* retrieval first: one quick recall from what this builds on */
    var pre = (sk.needs || []).map(C.skill).filter(function (x) { return x && x.review && M.met(x.id); });
    var concept = Workshop.foundation(sk);
    if (resume && resume.recall !== undefined) {
      var saved = C.skill(resume.recall);
      pre = saved && saved.review ? [saved] : [];
    } else if (!resume && concept) {
      pre = concept.review && M.met(concept.id) ? [concept] : [];
    }
    if (pre.length && !sk.noRecall) add('recall', (newer ? Full.lesson(pre[pre.length - 1]) : pre[pre.length - 1]).review(rng), pre[pre.length - 1].id);
    /* a parent's own videos for this lesson come in where they chose */
    if (window.Media) add('watch', Media.steps(sk, 'before'));
    add('meet', sk.meet);
    if (mapped) add('meet', Casework.page(activity));
    /* then one real photograph, when there is one they have not met. The saved lesson keeps its picture, so it reopens in the same place */
    var pic = resume ? (resume.look === true ? Look.pick(sk.id) : resume.look && Look.get(resume.look)) : Look.pick(sk.id);
    if (pic) add('meet', Look.step(pic));
    add('name', sk.name); add('try', sk.guided);
    /* then the body: young children always, older ones in about half their lessons */
    var bd = window.Flow && !sk.quiet ? Flow.bodyFor(sk) : null;
    if (bd && (A.stage() <= 1 || sk.id.length % 2 === 0)) add('do', { k: 'body', p: ['Now try it with your body', 'والآن جرّبها بجسمك'], art: bd.art, t: bd.t, adult: bd.adult, silent: false, speak: bd.t });
    // A constant instruction can hide changing question text, artwork or
    // correct choices. Distractors and shuffled order are not new questions.
    // Keep the original draw sequence on old saves.
    var previous = resume && !resume.applied;
    function signature(x, review) {
      var a = Array.isArray(x) ? x[0] : x;
      if (!a) return '';
      var key = [a.p, a.eq, a.a];
      if (!review) key.push(a.html);
      if (!previous && a.k === 'choice') {
        var choices = (a.o || []).filter(function (item) { return item && item.ok; }).map(function (item) {
          return JSON.stringify([item.t, item.art, item.html]);
        }).sort();
        key.push(a.q, a.qArt, a.qHtml, choices);
      }
      return JSON.stringify(key);
    }
    var n = sk.soloN || 3;
    if (sk.solo) {
      if (typeof sk.solo === 'function') {
        var seenQ = {};
        for (var i = 0; i < n; i++) { var got = null; for (var tr = 0; tr < 8; tr++) { var q0 = sk.solo(rng, i), g0 = signature(q0); if (!seenQ[g0]) { seenQ[g0] = 1; got = q0; break; } } if (got) add('solo', got); }
      }
      else add('solo', sk.solo);
    }
    /* from eight, one lucky guess is not mastery: draw on the lesson's review for at least three different questions */
    if (!mapped && A.stage() >= 2 && sk.review) {
      var sigOf = function (x) { return signature(x, true); }, soloSeen = {}, soloN = 0;
      steps.forEach(function (x) { if (x.ph === 'solo') { soloSeen[sigOf(x)] = 1; soloN++; } });
      for (var more = 0; more < 10 && soloN < 3; more++) { var q1 = sk.review(rng), q2 = Array.isArray(q1) ? q1[0] : q1; if (q2 && q2.k !== 'say' && !soloSeen[sigOf(q2)]) { soloSeen[sigOf(q2)] = 1; soloN++; steps.push(Object.assign({}, q2, { ph: 'solo' })); } }
    }
    /* deeper teaching for lessons not yet written in full (the taught lessons have their own pages): from the lesson's own
       questions and hints, one solved in front of the child before they try, and one answer to check (spotting a mistake
       is understanding, not recall). Not in the Qurʾān or Living Islam. */
    if (mapped) {
      add('solo', Casework.check(activity));
      add('solo', Casework.question(activity));
    } else if (!sk.teach && DEEP[sk.room] && sk.review && A.stage() >= 1) {
      var wk = worked(sk, rng, steps); if (wk) { var at = steps.findIndex(function (x) { return x.ph === 'try' || x.ph === 'do' || x.ph === 'solo'; }); if (at < 0) steps.push(wk); else steps.splice(at, 0, wk); }
      var jd = judge(sk, rng, newer ? steps : null); if (jd) steps.push(Object.assign(jd, { ph: 'solo' }));
    }
    /* a page of their own, made for this lesson; a place saved before the workbook keeps its old steps */
    var bk = window.Book && Book.step && (!resume || resume.book) ? Book.step(sk) : null; if (bk) steps.push(bk);
    add('make', sk.make);
    if (activity) add('make', Casework.mission(sk,activity));
    if (window.Media) add('watch', Media.steps(sk, 'after'));
    return steps;
  };

  var DEEP = { math: 1, english: 1, science: 1, world: 1, think: 1, computing: 1, engineering: 1 };
  function one(sk, rng) { for (var i = 0; i < 6; i++) { var q = sk.review(rng); q = Array.isArray(q) ? q[0] : q; if (q && (q.k === 'pad' || q.k === 'choice')) return q; } return null; }
  function rightOf(q) { if (q.k === 'pad') return { t: [String(q.a), A.num ? String(q.a).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }) : String(q.a)] }; var o = (q.o || []).filter(function (x) { return x.ok; })[0]; return o && o.t != null && !o.art ? o : null; }
  /* a program is shown as a program, never squeezed into one line of a sum */
  function codeOf(q) { return q.k === 'pad' && !!q.eq && A.eqKind(q.eq).code; }
  /* the question as the child would read it: a sum on its own, or the words of the question */
  function askOf(q, fill) {
    if (q.k === 'pad' && q.eq && q.eq !== '?' && /[0-9]/.test(q.eq)) { var ek = A.eqKind(q.eq), eq = ek.rtl ? ek.text : q.eq, e = eq.indexOf('?') < 0 ? eq + ' = ?' : eq; return (q.q ? L(q.q) + ' · ' : '') + (fill != null ? e.replace('?', fill) : e); }
    return [q.q ? L(q.q) : '', L(q.p)].filter(Boolean).join(' · ');
  }
  /* "I do": the question answered, with the reason, before the child tries */
  function worked(sk, rng, steps) {
    var q = one(sk, rng); if (!q || q.html || q.qHtml || q.qArt) return null; var ok = rightOf(q); if (!ok) return null;
    // A generated example can be the exact upcoming test. Keep its slot
    // and RNG use stable for saved lessons, but ask for reasoning instead.
    if (steps.some(function (s) { return s.ph === 'solo' && s.k === q.k && askOf(s) === askOf(q); })) {
      var topic = Workshop.find(sk.id);
      return { k:'say', ph:'try', lab:['Think aloud','فكّر بصوت مسموع'],
        p: topic ? topic.next : A.stage() < 2 ? ['Show a grown-up how you would do it.','أرِ الكبير كيف تفعل ذلك.'] : ['Explain this in your own words, without looking back. Give your own example. Then say how you would check it.', 'اشرح هذه الفكرة بأسلوبك دون أن تنظر إلى الدرس. أعط مثالًا من عندك، ثم اذكر كيف تتحقّق منه.'],
        rehearsal: true };
    }
    var why = q.hint ? L(q.hint) : '';
    return { k: 'say', ph: 'try', lab: ['Worked example', 'مثال محلول'], p: ['Here is one worked out for you.', 'هذا مثال محلول لك.'],
      html: '<div class="wk">' + (codeOf(q) ? '<p class="wk-q">' + esc(L(q.p)) + '</p>' + A.codeHtml(q.eq) + '<p class="wk-a">' + A.icon('check', 20) + '<b>' + esc(A.num(L(ok.t))) + '</b></p>' : q.k === 'pad' && /[0-9]/.test(q.eq || '') ? '<p class="wk-a">' + A.icon('check', 20) + '<b' + (A.eqKind(q.eq).rtl ? ' dir="rtl"' : '') + '>' + esc(A.num(askOf(q, q.a))) + '</b></p>' : '<p class="wk-q">' + esc(A.num(askOf(q))) + '</p><p class="wk-a">' + A.icon('check', 20) + '<b>' + esc(A.num(L(ok.t))) + '</b></p>') + (why ? '<p class="wk-w">' + esc(why) + '</p>' : '') + '</div>' };
  }
  /* "check the work": someone answered; were they right? Half the time they were, so guessing does not pay */
  var WHO = [['Sami', 'سامي'], ['Huda', 'هدى', 1], ['Bilal', 'بلال'], ['Maryam', 'مريم', 1]];
  function judge(sk, rng, asked) {
    var q = one(sk, rng);
    /* never the question they have just answered: look for another, and if the lesson has no other, leave this page out */
    if (asked) { var was = {}; asked.forEach(function (s) { if (s.ph === 'solo' || s.ph === 'recall') was[s.k + askOf(s)] = 1; }); for (var t = 0; q && was[q.k + askOf(q)] && t < 12; t++) q = one(sk, rng); if (q && was[q.k + askOf(q)]) return null; }
    if (!q || q.html || q.qHtml || q.qArt) return null; var ok = rightOf(q); if (!ok) return null;
    var claim = ok, isRight = rng.bool(), who = rng.pick(WHO);
    if (!isRight) {
      if (q.k === 'pad') { var n = +q.a; if (!isFinite(n)) return null; var off = rng.pick([-2, -1, 1, 2, 10, -10].filter(function (d) { return n + d >= 0 && Math.abs(d) < Math.max(3, Math.abs(n)); })); if (off == null) return null; claim = { t: [String(n + off), String(n + off).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; })] }; }
      else { var wr = (q.o || []).filter(function (x) { return !x.ok && x.t != null && !x.art; }); if (!wr.length) return null; claim = rng.pick(wr); }
    }
    var A2 = [{ t: ['Yes, that is right', 'نعم، هذا صحيح'], ok: isRight, e: q.err || 'understanding' }, { t: ['No, that is not right', 'لا، هذا غير صحيح'], ok: !isRight, e: q.err || 'understanding' }];
    return { k: 'choice', lab: ['Check the work', 'تحقّق من الحل'], p: [who[0] + ' gave this answer. Is ' + who[0] + ' right?', who[2] ? 'أجابت ' + who[1] + ' هكذا. هل إجابتها صحيحة؟' : 'أجاب ' + who[1] + ' هكذا. هل إجابته صحيحة؟'],
      qHtml: '<div class="wk">' + (codeOf(q) ? '<p class="wk-q">' + esc(L(q.p)) + '</p>' + A.codeHtml(q.eq) + '<p class="wk-c">' + esc(L(who)) + ': <b>' + esc(A.num(L(claim.t))) + '</b></p>' : q.k === 'pad' && /[0-9]/.test(q.eq || '') ? '<p class="wk-c">' + esc(L(who)) + ':</p><p class="wk-s"' + (A.eqKind(q.eq).rtl ? ' dir="rtl" style="direction:rtl"' : '') + '>' + esc(A.num(askOf(q, (Array.isArray(claim.t) ? claim.t[0] : claim.t)))) + '</p>' : '<p class="wk-q">' + esc(A.num(askOf(q))) + '</p><p class="wk-c">' + esc(L(who)) + ': <b>' + esc(A.num(L(claim.t))) + '</b></p>') + '</div>', o: A2, shuffle: false, cols: 1, err: q.err || 'understanding',
      hint: ['Work it out yourself first. Then compare your answer.', 'حاول حلّها بنفسك أولًا ثم قارن إجابتك.'] };
  }
  /* "why": the right reason, from the lesson's own hint, among reasons from other lessons in the same room */
  function explain(sk, rng) {
    var q = one(sk, rng); if (!q || !q.hint || q.html || q.qHtml || q.qArt) return null; var ok = rightOf(q); if (!ok) return null;
    var others = [], room = C.rooms[sk.room];
    for (var t = 0; t < 30 && others.length < 2; t++) { var u = rng.pick(room.units), o = u && u.skills.length ? rng.pick(u.skills) : null; if (!o || o === sk || !o.review) continue; var x = o.review(rng); x = Array.isArray(x) ? x[0] : x; if (x && x.hint && L(x.hint) !== L(q.hint) && others.every(function (y) { return L(y) !== L(x.hint); })) others.push(x.hint); }
    if (others.length < 2) return null;
    var en = Array.isArray(ok.t) ? ok.t[0] : ok.t, arT = Array.isArray(ok.t) ? (ok.t[1] || ok.t[0]) : ok.t;
    return { k: 'choice', lab: ['Why?', 'لماذا؟'], p: ['The answer is ' + en + '. Which explanation shows why?', 'الإجابة هي ' + arT + '. أيّ تفسير يوضّح السبب؟'],
      q: q.q || q.p, o: rng.shuffle([{ t: q.hint, ok: true }].concat(others.map(function (h) { return { t: h, e: 'understanding' }; }))), shuffle: false, cols: 1, err: 'understanding' };
  }
  var PH3 = { recall: ['Recall', 'تذكّر'], meet: ['Learn', 'تعلّم'], name: ['Terms', 'مصطلحات'], try: ['Worked example', 'مثال محلول'], do: ['Practical', 'عملي'], watch: ['Watch', 'شاهد'], solo: ['Practice', 'تدريب'], stretch: ['Stretch', 'تحدٍّ'], make: ['Apply', 'تطبيق'], review: ['Review', 'مراجعة'] };
  function stepKinds(steps) { var seen = [], order = ['recall', 'watch', 'meet', 'name', 'try', 'do', 'solo', 'stretch', 'make']; order.forEach(function (o) { if (steps.some(function (s) { return s.ph === o; })) seen.push(o); }); return seen; }

  /* ---------- the real picture a lesson belongs under ----------
     Its own photograph when it has one, else the picture it moves, else a part of the real thing that stands for its room.
     A room's photograph is one object; each lesson shows a different place on it, always the same place for the same lesson. */
  var SPOT = { /* across, down, how near */
    arabic: [[50, 62, 1.25], [34, 47, 2], [62, 52, 1.8], [40, 70, 1.8], [24, 48, 2.3], [72, 60, 2]],
    computing: [[40, 38, 1.9], [70, 40, 1.8], [45, 60, 2.2], [68, 66, 1.9], [30, 48, 2.4], [80, 88, 2.2]],
    deen: [[50, 40, 1.3], [50, 34, 2.4], [24, 40, 2.2], [76, 40, 2.2], [50, 84, 2.1], [50, 55, 2.6]],
    engineering: [[40, 34, 1.5], [36, 34, 2.2], [66, 46, 2.1], [46, 52, 2.3], [20, 42, 2.2], [78, 34, 2.1]],
    english: [[34, 50, 1.4], [6, 40, 2], [8, 68, 2.2], [60, 26, 1.7], [4, 54, 1.7], [58, 76, 1.8]],
    life: [[50, 45, 1.25], [46, 68, 2.1], [64, 26, 2.2], [48, 26, 2.3], [30, 36, 2.1], [50, 84, 2.1]],
    math: [[50, 50, 1.25], [50, 48, 2.2], [34, 36, 2.3], [66, 36, 2.3], [38, 66, 2.3], [64, 64, 2.3]],
    quran: [[42, 46, 1.4], [42, 46, 2.4], [42, 14, 2.2], [14, 40, 2.2]],
    science: [[48, 48, 1.4], [46, 46, 2.4], [30, 24, 2.2], [74, 34, 2.2], [40, 72, 2.2], [62, 62, 2.3]],
    think: [[50, 50, 1.3], [26, 24, 2.2], [74, 26, 2.2], [50, 50, 2.6], [26, 74, 2.2], [74, 74, 2.2]],
    world: [[58, 48, 1.3], [60, 26, 2.2], [52, 44, 2.3], [64, 66, 2.2], [36, 52, 2.2], [76, 48, 2.2]]
  };
  function spotOf(id) { var h = 7; String(id).split('').forEach(function (c) { h = (h * 31 + c.charCodeAt(0)) >>> 0; }); return h; }
  /* o: {i: place in a list, so neighbours never match; own: false keeps to the room, beside a question the photograph could answer} */
  A.lessonPic = function (id, o) {
    o = o || {}; var sk = C.skill(id), room = sk ? sk.room : id, own = o.own !== false && sk && window.Look && Look.forSkill ? Look.forSkill(id)[0] : null;
    if (own) return '<span class="lsp lsp-p' + (own.id === 'bacteria' ? ' cut' : '') + '"><img src="' + (o.i != null ? Look.small : Look.src)(own.id) + '" style="' + Look.at(own) + '" alt="" draggable="false" decoding="async" loading="lazy"></span>';
    if (o.own !== false && !o.photo && sk && window.Full && window.Scene) {
      var f = Full.get(sk.id) || (Full.shown().indexOf(sk.id) >= 0 ? Full.step(sk.id) : null);
      if (f) { try { return '<span class="lsp lsp-s">' + Scene.frame(f.scene, Math.min(1, f.caps.length - 1), f.o || {}, 1.3) + '</span>'; } catch (e) { } }
    }
    var img = A.portalImg(room); if (!img || !SPOT[room]) return '';
    var q = SPOT[room][(o.i != null ? o.i : spotOf(id)) % SPOT[room].length];
    return '<span class="lsp lsp-r" style="--x:' + q[0] + '%;--y:' + q[1] + '%;--z:' + (o.whole ? 1 : q[2]) + '">' + img.replace('<img ', '<img loading="lazy" ') + '</span>';
  };

  /* the key that forms at the top: one tooth per phase */
  function keyBar(phases, curPh, frac, hue) {
    var teeth = phases.map(function (p, i) {
      var on = phases.indexOf(curPh) > i ? 1 : phases.indexOf(curPh) === i ? frac : 0;
      return '<span class="tooth' + (on >= 1 ? ' full' : on > 0 ? ' part' : '') + '"><i style="width:' + Math.round(on * 100) + '%"></i></span>';
    }).join('');
    return '<div class="keybar" role="progressbar" aria-valuenow="' + Math.round((phases.indexOf(curPh) + frac) / phases.length * 100) + '" aria-valuemin="0" aria-valuemax="100"><span class="keybar-bow">' + (A.hasImg('key-front-s') ? '<img src="' + A.imgUrl('key-front-s') + '" alt="">' : A.art('key', 34)) + '</span><span class="keybar-shaft">' + teeth + '</span></div>';
  }

  Player.start = function (host, o) {
    /* o: {steps, skill, mode, hue, title, onDone, onExit} */
    if (run && window.Aids) Aids.release(run);
    var st = A.stage();
    var at = o.at && Number.isInteger(o.at.i) && o.at.i >= 0 && o.at.i <= o.steps.length ? o.at : null;
    run = { o: o, at: at, i: at ? at.i : 0, phases: stepKinds(o.steps), solo: at ? at.solo || 0 : 0, soloOk: at ? at.soloOk || 0 : 0, stN: at && at.stN, stOk: at && at.stOk, tries: 0, hinted: false, started: Date.now(), last: Date.now(), wrong: [], retried: false, retries: [] };
    if (o.mode === 'review') run.phases = ['review'];
    var home = o.skill && C.skill(o.skill), roomPic = home && A.portalImg(home.room) ? A.lessonPic(home.id, { own: false, whole: true }) : '';
    host.innerHTML = '<div class="pl lx lx' + st + (roomPic ? A.S.lxAway ? ' np lx-away' : '' : ' np') + ' h-' + (o.hue || 'gold') + (o.quiet ? ' quiet' : '') + '">' +
      (roomPic ? '<div class="lx-pic"><span class="lx-img" aria-hidden="true">' + roomPic + '</span><div class="lx-t"><small>' + esc(L(C.rooms[home.room].name)) + '</small><b>' + esc(L(home.title)) + '</b></div><button type="button" class="lx-hide" data-a="pl-pic">' + A.icon('next', 16) + '<span>' + esc(L(['Hide picture', 'أخفِ الصورة'])) + '</span></button></div>' : '') +
      '<div class="pl-top"><button class="pl-x" data-a="pl-exit" aria-label="' + esc(T('Leave')) + '">' + A.icon('close', 24) + '</button>' + (roomPic ? '<button type="button" class="pl-x pl-pic" data-a="pl-pic" aria-label="' + esc(L(['Show the picture', 'أظهر الصورة'])) + '" title="' + esc(L(['Show the picture', 'أظهر الصورة'])) + '">' + A.icon('next', 20) + '</button>' : '') + '<div class="pl-bar"></div>' + (st > 0 && o.mode === 'lesson' && o.skill && !o.exam ? '<button class="pl-x pl-way" data-a="pl-way" aria-label="' + esc(L(['More: explain it another way, save it for later, or report a problem', 'خيارات الدرس: شرح آخر أو تأجيل أو إبلاغ عن مشكلة'])) + '">' + A.icon('list', 22) + '</button>' + (window.Book && Book.pages(o.skill).length ? '<button class="pl-x pl-book' + (Book.list(A.S.cur, o.skill).length ? ' has' : '') + '" data-a="bk-open" data-s="' + esc(o.skill) + '" aria-label="' + esc(L(['Write in my workbook', 'اكتب في دفتري'])) + '">' + Book.icon.book + '</button>' : '') : '') + '<button class="pl-sp" data-a="pl-say" aria-label="' + esc(T('Hear it again')) + '">' + A.icon('speak', 26) + '</button></div>' +
      '<div class="pl-head"><div class="pl-ph"></div><div class="pl-prompt"></div></div><div class="pl-body"></div><div class="pl-msg" aria-live="polite" aria-atomic="true"></div><div class="pl-foot"></div></div>';
    run.host = host; run.st = st;
    var lx = $('.pl', host); lx.addEventListener('click', hold, true);
    /* a key held down answers once: it must not run on into the next step */
    lx.addEventListener('keydown', function (e) { if (e.repeat && e.key === 'Enter' && e.target.closest('button')) e.preventDefault(); });
    show();
  };
  /* the clock ran out: what was not reached counts as not done */
  Player.finishNow = function () { if (!run) return; var r = run, left = r.o.steps.length - r.i - (r.answered ? 1 : 0); r.solo += Math.max(0, left); finish(); };
  Player.cur = function () { return run && run.step; };
  Player.run = function () { return run; };
  Player.skill = function () { return run && run.o.mode === 'lesson' && run.o.skill || null; };
  Player.stop = function () { if (run && window.Aids) Aids.release(run); if (run && run.cleanup) { try { run.cleanup(); } catch (e) { } } run = null; };
  A.acts['gu-show'] = function (t) { A.toast(t.dataset.w); };
  A.acts['pl-say'] = function () { if (run && run.step) sayStep(run.step); };
  A.acts['pl-exit'] = function () { if (!run) return; Voice.stop(); var o = run.o; Player.stop(); if (o.onExit) o.onExit(); };
  /* on a wide window the photograph can be put away, and stays away until it is asked for */
  A.acts['pl-pic'] = function () {
    var pl = run && run.host && $('.pl', run.host); if (!pl) return; var away = !pl.classList.contains('lx-away');
    pl.classList.toggle('lx-away', away); pl.classList.toggle('np', away); if (away) A.S.lxAway = 1; else delete A.S.lxAway; A.save();
    var b = $(away ? '.pl-pic' : '.lx-hide', pl); if (b) b.focus({ preventScroll: true }); window.dispatchEvent(new Event('resize'));
  };
  A.acts['pl-help'] = function () { if (run && !run.o.exam && !run.step.noHelp) hint(); };
  A.acts['pl-next'] = function () { if (run) advance(); };
  /* a keyboard answers too: figures and Enter on the number pad, 1 to 9 for a choice, Enter to go on. The Windows app has its own keys. */
  document.addEventListener('keydown', function (e) {
    if (!run || !run.host || !run.host.isConnected || window.MIFTAH_DESKTOP || e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
    var t = e.target, tag = t && t.tagName;
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(tag) || (t && t.isContentEditable) || $('.sheet') || $('.bk-pane')) return;
    var at = '٠١٢٣٤٥٦٧٨٩'.indexOf(e.key), k = e.key.length === 1 && at >= 0 ? String(at) : e.key, box = $('.step', run.host), pad = box && $('.pad', box), hit = null;
    var live = function (b) { return b && !b.disabled && b.getClientRects().length ? b : null; };
    var onControl = tag === 'A' || (tag === 'BUTTON' && !(pad && pad.contains(t)));
    if (pad && (/^[0-9]$/.test(k) || k === '.' || k === '-' || k === '/')) hit = live($('button[data-d="' + k + '"]', pad));
    else if (pad && k === 'Backspace') hit = live($('.pad-del', pad));
    else if (k === 'Enter' && !onControl) hit = (pad && live($('.pad-go', pad))) || live($('.pl-next', run.host));
    else if (!pad && box && /^[1-9]$/.test(k)) hit = live(A.$$('.ch .opt', box)[+k - 1]);
    if (hit) { e.preventDefault(); hit.click(); }
  });

  function sayStep(s) {
    var reading = run && run.ctx && run.ctx.reading;
    if (reading) { Voice.say(reading(), { lang: s.lang }); return; }
    var txt = s.speak ? L(s.speak) : L(s.p);
    if (s.speakAr) { Voice.say(s.speakAr, { lang: 'ar', key: s.vk }); return; }
    if (txt) Voice.say(txt, { lang: A.ar() ? 'ar' : (s.lang || 'en'), key: s.vk });
  }

  // The same help contract applies to a spoken hint and to reopening the teaching.
  Player.assist = function (r) {
    if (!r || r !== run || r.o.exam || r.step.noHelp || r.answered) return;
    r.hinted = true;
    savePlace(r);
  };
  function savePlace(r) {
    if (!r.o.track) return;
    var i = r.i + (r.answered ? 1 : 0);
    A.D().resume = i || r.tries || r.hinted ? Object.assign({}, r.o.track, {
      i: i, solo: r.solo, soloOk: r.soloOk, stN: r.stN, stOk: r.stOk,
      tries: r.answered ? 0 : r.tries, hinted: !r.answered && r.hinted, t: A.now().getTime()
    }) : null;
    A.save();
  }

  /* Compose eligible steps inside the player. CSS switches the layout at the viewport breakpoint. */
  function workspace(r, inner, prompt) {
    var answer = $(':scope > :is(.pad,.expr,.ch)', inner);
    var context = $('.pl-worked-lead', inner);
    var example = $('.wkx, .wk', inner);
    var paper = (answer && answer.matches('.pad,.expr')) || (r.step.k === 'expr' && $('.xkeys', inner));
    if (paper && window.Aids) {
      var exercise = document.createElement('div'); exercise.className = 'pl-exercise';
      while (inner.firstChild) exercise.appendChild(inner.firstChild);
      inner.appendChild(exercise);
      Aids.paper(r, inner);
    } else if (answer && answer.matches('.ch')) {
      if (!prompt.firstChild && inner.children.length === 1) return;
      var question = document.createElement('div'); question.className = 'pl-choice-context';
      Array.from(inner.children).forEach(function (el) { if (el !== answer) question.appendChild(el); });
      inner.insertBefore(question, answer);
      context = question;
    } else if (!context && example && r.step.k === 'say') {
      context = document.createElement('div'); context.className = 'pl-worked-lead';
      // Authored HTML can wrap the example in .sc-html. insertBefore
      // requires an immediate child of this exact container.
      while (example.parentNode !== inner) example = example.parentNode;
      inner.insertBefore(context, example);
    } else if (!context) {
      return;
    }
    if (context && prompt.firstChild) {
      var lead = prompt.firstChild.cloneNode(true); lead.classList.add('pl-context-prompt');
      context.insertBefore(lead, context.firstChild);
    }
    if (context && !context.children.length) return;
    inner.classList.add('pl-split');
  }

  /* ---------- the keyboard and a screen reader, inside a lesson ----------
     A new step starts at its question. A choice that goes away hands over to the next one. Once a step is answered, Next is waiting. */
  function lost() { var a = document.activeElement; return !a || a === document.body || !!a.disabled || !a.isConnected; }
  function ours(r) { return !document.querySelector('.sheet[aria-modal]') && (lost() || r.host.contains(document.activeElement)); }
  function shown(e) { return !e.getClientRects || !!e.getClientRects().length; }
  function land(r) {
    var q = A.$$('.pl-context-prompt,.pl-p', r.host).filter(function (e) { return shown(e) && e.textContent.trim(); })[0] || $('.pl-ph', r.host);
    q.setAttribute('role', 'heading'); q.setAttribute('aria-level', '1'); q.tabIndex = -1; q.classList.add('no-ring');
    if (ours(r) && (lost() || !$('.step', r.host).contains(document.activeElement))) q.focus({ preventScroll: true });
  }
  function hold(e) {   /* after a press: if the thing pressed is gone or spent, stay where it was */
    var r = run, a = e.target.closest('button,a,input,select,[tabindex]'), step = r && r.step, at = a && A.place(a), box = r && $('.step', r.host);
    if (!at || !box) return;
    var list = function () { return A.$$('button,a[href],input,select,textarea,[tabindex="0"]', box); }, n = Math.max(0, list().indexOf(a));
    setTimeout(function () {
      if (run !== r || r.step !== step || !lost() || !ours(r)) return;
      var next = r.answered ? $('.pl-next', r.host) : A.placed(at), l = list();
      if (!next) next = l.slice(n).concat(l.slice(0, n)).filter(function (x) { return !x.disabled && shown(x); })[0];
      if (next) next.focus({ preventScroll: true }); else land(r);
    }, 60);
  }

  function show() {
    var r = run, s = r.o.steps[r.i];
    if (!s) return finish();
    if (window.Aids) Aids.release(r);
    s = r.o.steps[r.i] = Voice.adapt(s);
    r.step = s; r.tries = r.at ? r.at.tries || 0 : 0; r.hinted = !!(r.at && r.at.hinted); r.answered = false;
    r.at = null;
    savePlace(r);
    if (r.cleanup) { try { r.cleanup(); } catch (e) { } r.cleanup = null; }
    var ph = r.o.mode === 'review' ? 'review' : s.ph;
    var same = r.o.steps.filter(function (x) { return (r.o.mode === 'review') || x.ph === s.ph; });
    var pos = same.indexOf(s);
    $('.pl-bar', r.host).innerHTML = r.st >= 3 ? '<div class="pbar" role="progressbar" aria-valuenow="' + r.i + '" aria-valuemax="' + r.o.steps.length + '"><i style="width:' + Math.round(r.i / r.o.steps.length * 100) + '%"></i></div>' : keyBar(r.phases, ph, (pos) / Math.max(1, same.length), r.o.hue);
    var phEl = $('.pl-ph', r.host);
    var progress = $('.pbar,.keybar', r.host);
    if (progress) progress.setAttribute('aria-label', L(['Lesson progress', 'تقدّم الدرس']));
    phEl.innerHTML = '<span>' + esc(L(r.o.label || s.lab || (r.st >= 3 && PH3[ph]) || PH[ph] || ['', ''])) + '</span>' + (r.st >= 3 && (r.o.mode === 'review' || ph === 'solo' || (ph === 'meet' && same.length > 1)) ? '<em>' + A.num(pos + 1) + ' / ' + A.num(same.length) + '</em>' : '');
    if (r.o.mode==='lesson' && r.o.skill && !r.o.exam && r.st>0) {
      var skill=C.skill(r.o.skill);
      if (skill && C.rooms[skill.room]) {
        var subject=document.createElement('bdi');
        subject.className='lesson-subject';
        subject.textContent=L(C.rooms[skill.room].name);
        phEl.prepend(subject);
      }
    }
    var body = $('.pl-body', r.host), foot = $('.pl-foot', r.host);
    body.innerHTML = '';
    foot.innerHTML = '';
    var box = document.createElement('div'); box.className = 'step st-' + s.k;
    var pr = $('.pl-prompt', r.host), msg = $('.pl-msg', r.host);
    var promptNow = window.Aids && Aids.silent(s) ? ['Ask a grown-up to say this sound, then say it together.', 'اطلب من الكبير أن ينطق هذا الصوت، ثم قولاه معًا.'] : s.p;
    pr.innerHTML = promptNow && !s.noPrompt && r.st !== 0 ? '<div class="pl-p">' + esc(L(promptNow)) + '</div>' : '';
    if (!A.reduced() && pr.firstChild) pr.firstChild.animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.16,1,.3,1)' });
    msg.innerHTML = '';
    /* the lesson opens under its photograph. Beside a question only the room is shown, never a picture that could answer it */
    var frame = $('.pl', r.host), teaching = /^(meet|name|watch)$/.test(s.ph) && s.k !== 'choice';
    frame.classList.toggle('lx-open', s === r.o.steps.filter(function (x) { return /^(meet|name|watch)$/.test(x.ph) && x.k !== 'choice'; })[0]); frame.dataset.k = s.k;
    if (!frame.classList.contains('np') && r.o.skill && r.pic !== teaching) { r.pic = teaching; $('.lx-img', frame).innerHTML = A.lessonPic(r.o.skill, { own: teaching, photo: true, whole: true }); }
    var inner = document.createElement('div'); inner.className = 'step-in'; box.appendChild(inner);
    body.appendChild(box);
    if (!A.reduced()) box.animate([{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.16,1,.3,1)' });
    var ctx = {
      el: inner, step: s, rng: r.o.rng || A.rng(A.seed()), stage: r.st, hue: r.o.hue, phase: ph,
      ok: function (x, opts) { onOk(x, opts); }, bad: function (e, el, why) { onBad(e, el, why); },
      done: function () { showNext(); }, say: function (t, o) { return Voice.say(L(t), o || {}); },
      next: function () { advance(); }, setCleanup: function (f) { r.cleanup = f; }, showNext: showNext,
      foot: foot, skillId: s.skill || r.o.skill, logErr: function (e) { var rr = run; if (rr && (s.skill || rr.o.skill)) M.log(s.skill || rr.o.skill, { k: 'exposure', ok: false, a: true, e: e }); }
    };
    r.ctx = ctx;
    var fn = I[s.k];
    if (!fn) { inner.innerHTML = '<p>' + esc(s.k) + '</p>'; showNext(); return; }
    r.reveal = null;
    ctx.onReveal = function (f) { r.reveal = f; };
    fn(ctx);
    /* go and do it: with the lesson's own photograph, where it has one */
    var deed = s.k === 'mission' && r.o.skill && window.Look && Look.forSkill && Look.forSkill(r.o.skill)[0] && $('.ms-art', inner);
    if (deed) { deed.innerHTML = A.lessonPic(r.o.skill); deed.classList.add('ph'); }
    /* a teaching page headed by the lesson's own name says it once: the photograph already carries it */
    var named = C.skill(r.o.skill), headed = $('.pl-p', pr);
    frame.classList.toggle('lx-same', !!(named && headed && headed.textContent === L(named.title)));
    if (A.arWrap) { A.arWrap(inner); A.arWrap(pr); }
    workspace(r, inner, pr);
    if (s.gu) { var gub = document.createElement('button'); gub.className = 'gu'; gub.dataset.a = 'gu-show'; gub.dataset.w = s.gu; gub.textContent = L(['For a grown-up: tap to see what to say', 'للكبير: انقر لترى ما تقوله']); /* under the answers, inside the step: placed in the lesson body it stood beside them as a tall empty panel */ box.appendChild(gub); }
    var spb = $('.pl-sp', r.host); if (spb) { var spT = s.speakAr || (s.speak ? L(s.speak) : L(s.p)); spb.style.visibility = Voice.can(spT, { key: s.vk }) ? 'visible' : 'hidden'; }
    if (window.Aids) Aids.after(r, foot);
    Workshop.offer(r, inner);
    if (!r.o.exam && s.hint && !s.noHelp && r.st < 2) { var h = document.createElement('button'); h.className = 'pl-help'; h.dataset.a = 'pl-help'; h.innerHTML = A.icon('help', 22) + '<span>' + esc(T('Help me')) + '</span>'; foot.appendChild(h); }
    land(r);
    if (!s.silent && (r.st <= 1 || s.autoSay)) setTimeout(function () { if (run === r && r.step === s) sayStep(s); }, 240);
  }

  function hint() {
    var r = run, s = r.step; if (!s) return;
    Player.assist(r);
    if (r.st >= 2 && window.Aids && Aids.generic(s.hint)) { var wh = Aids.why(r); if (wh) { $('.pl-msg', r.host).innerHTML = wh; return; } }
    var box = $('.pl-hint', r.host);
    if (!box) { box = document.createElement('div'); box.className = 'pl-hint'; $('.pl-msg', r.host).appendChild(box); }
    box.innerHTML = '<span class="pl-hint-i">' + A.art('lantern', 34) + '</span><span>' + esc(L(s.hint)) + '</span>' + (s.hintScene && window.Scene ? '<span class="pl-hint-s">' + Scene.frame(s.hintScene.id, s.hintScene.t, s.hintScene.o, 1.3) + '</span>' : '');
    Voice.say(L(s.hint), { lang: A.ar() ? 'ar' : 'en' });
    if (s.onHint && r.ctx) s.onHint(r.ctx);
  }

  function log(ok, e) {
    var r = run, s = r.step, sk = s.skill || r.o.skill;
    if (!sk || s.k === 'write') return;
    var kind = s.ev || KIND[s.k] || 'recognition';
    var now = Date.now(), ms = now - r.last; r.last = now;
    /* right after a miss is helped: the feedback taught it. And a review counts its first attempt only. */
    var first = ok ? r.tries === 0 : r.tries <= 1;
    M.log(sk, { k: kind, ok: ok, a: r.hinted || s.ph === 'try' || (ok && r.tries > 0), e: e, ms: ms, rv: r.o.mode === 'review' && first && (!r.o.probe || M.met(sk)) });
  }

  function onOk(x, opts) {
    var r = run; if (!r || r.answered) return;
    var s = r.step;
    opts = opts || {};
    r.answered = true;
    log(true);
    /* unaided means right first time. The youngest get one gentle second go. */
    if (s_isSolo(r.step)) { r.solo++; if (!r.hinted && r.tries <= (r.st <= 1 ? 1 : 0)) r.soloOk++; }
    if (r.step.ph === 'stretch') { r.stN = (r.stN || 0) + 1; if (!r.hinted && r.tries === 0) r.stOk = (r.stOk || 0) + 1; }
    savePlace(r);
    Fx.ok();
    if (!r.o.quiet) Fx.bloomAt(x || $('.step-in', r.host), getHue(r), false);
    var delay = opts.delay != null ? opts.delay : (r.st >= 3 ? 420 : r.st === 2 ? 700 : 950);
    if (opts.note || r.step.after) { var n = opts.note || r.step.after; note(n, true); delay = 0; showNext(); return; }
    setTimeout(function () { if (run === r && r.answered && r.step === s) advance(); }, delay);
  }
  function s_isSolo(s) { return s.k !== 'mission' && s.k !== 'write' && (s.ph === 'solo' || s.ph === 'make'); }
  function getHue(r) { var el = $('.pl', r.host); return el ? getComputedStyle(el).getPropertyValue('--h2').trim() || '#d9b26f' : '#d9b26f'; }

  var COAX = [['Not quite yet. Take another look.', 'ليس بعد. ألقِ نظرة أخرى.'], ['Almost there. Try one more time.', 'اقتربت كثيرًا. حاول مرة أخرى.']];
  function onBad(e, el, why) {
    var r = run; if (!r || r.answered) return;
    r.tries++;
    var s = r.step;
    /* an exam gives one attempt, no coaching and no giving away the answer */
    if (r.o.exam) { log(false, e || s.err); r.answered = true; if (s_isSolo(s)) r.solo++; Fx.soft(); setTimeout(function () { if (run === r && r.step === s) advance(); }, 280); return; }
    Fx.soft(); if (el) Fx.shake(el);
    log(false, e || s.err);
    if (r.tries >= 3) {
      /* Keep the missed mark when the learner leaves with the answer on screen. */
      r.answered = true;
      if (s_isSolo(s)) { r.solo++; }
      savePlace(r);
      if (r.reveal) r.reveal();
      if (s.workS && window.Teach) { var oldH = $('.pl-hint', r.host); if (oldH) oldH.remove(); Teach.reveal(r.ctx, s); note(['Here is how to work it out. Read it, then carry on.', 'إليك طريقة الحل. اقرأها بهدوء ثم تابع.'], true); showNext(); return; }
      note(s.show || ['Here is the answer. This will come back soon, so you can practise it.', 'هذه هي الإجابة. ستراها مرة أخرى قريبًا لتتدرّب عليها.'], true);
      if (window.Aids) { var whyH = Aids.why(r); if (whyH) $('.pl-msg', r.host).insertAdjacentHTML('beforeend', whyH); }
      showNext();
      return;
    }
    if (r.tries === 2) r.hinted = true;
    if (why) { note(why, true); if (r.tries === 2 && s.hint) hint(); }
    else if (r.tries === 2 && s.hint) hint();
    else { var coax = COAX[r.tries - 1]; note(coax, false); if (r.st < 2) Voice.say(L(coax), { lang: A.ar() ? 'ar' : 'en' }); }
    savePlace(r);
  }
  function note(txt, keep) {
    var r = run; var n = $('.pl-note', r.host);
    if (!n) { n = document.createElement('div'); n.className = 'pl-note'; $('.pl-msg', r.host).appendChild(n); }
    n.textContent = L(txt); n.classList.remove('in'); void n.offsetWidth; n.classList.add('in');
    if (!keep) { clearTimeout(n._t); n._t = setTimeout(function () { n.classList.remove('in'); }, 2200); }
  }
  function showNext() {
    var r = run; if (!r) return; var f = $('.pl-foot', r.host);
    if ($('.pl-next', f)) return;
    var b = document.createElement('button'); b.className = 'pl-next btn pri big'; b.dataset.a = 'pl-next';
    b.innerHTML = '<span>' + esc(r.step.nextLabel ? L(r.step.nextLabel) : T('Next')) + '</span>' + A.icon('next', 24);
    f.appendChild(b);
    /* a moment later, so the key that gave the answer is not also taken as pressing Next */
    if (r.answered) setTimeout(function () { if (run === r && b.isConnected && ours(r)) b.focus({ preventScroll: true }); }, 80);
    if (!A.reduced()) b.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 280 });
  }
  function advance() {
    var r = run; if (!r) return;
    Voice.stop();
    r.i++;
    show();
  }
  function finish() {
    var r = run, o = r.o, res = { solo: r.solo, soloOk: r.soloOk, guided: r.solo === 0, passed: r.solo > 0 && r.soloOk / r.solo >= (r.st >= 2 ? .75 : .66), clean: r.solo > 0 && r.soloOk === r.solo, ms: Date.now() - r.started, stretch: r.stN || 0, stretchOk: r.stOk || 0 };
    if (r.cleanup) { try { r.cleanup(); } catch (e) { } }
    if (window.Aids) Aids.release(r);
    var host = r.host; run = null;
    if (o.track) { A.D().resume = null; A.save(); }
    if (o.onDone) o.onDone(res, host);
    /* what follows the last step starts at its own heading */
    setTimeout(function () { if (!run && lost() && host.isConnected && host.firstElementChild && A.toHeading) A.toHeading(host); }, 60);
  }
})();
