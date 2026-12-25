/* Mathematics exam readiness, ages about 14 to 16: a quick check, two practice papers, handing in, marking and printing.
   #/mathexam · #/mathexam/start/A · #/mathexam/run/<id> · #/mathexam/review/<id>
   Questions, schemes and the marking rules live in curriculum/exam-math-data.js. What a student writes lives in d.mexam and is saved as it is
   typed. Two rules hold everywhere here: no solution is put on the page before the paper is handed in, and marks the app checked are never
   added to marks a person gave. Nothing here writes to the ledger, the keys or the plan. */
(function () {
  'use strict';
  var A = window.A, C = window.C, E = window.ExamMath, Chart = window.Chart, $ = A.$, $$ = A.$$, esc = A.esc, L = A.L, N = A.num;
  var say = function (en, ar) { return esc(N(L([en, ar]))); };
  var LAB = [['a', 'أ'], ['b', 'ب'], ['c', 'ج'], ['d', 'د']];
  var count = function (n, one, many, a1, a2, few, lots) { return A.ar() ? (n === 1 ? a1 : n === 2 ? a2 : N(n) + ' ' + (n % 100 >= 3 && n % 100 <= 10 ? few : lots)) : n + ' ' + (n === 1 ? one : many); };
  var marks = function (n) { return count(n, 'mark', 'marks', 'درجة واحدة', 'درجتان', 'درجات', 'درجة'); };
  var mins = function (n) { return count(n, 'minute', 'minutes', 'دقيقة واحدة', 'دقيقتان', 'دقائق', 'دقيقة'); };
  var next = function () { return A.icon('next', 16); };

  /* ---------- words with maths in them ---------- */
  var DG = '0-9٠-٩', FR = new RegExp('(^|[^' + DG + './>])([' + DG + ']+)/([' + DG + ']+)(?![' + DG + './])', 'g');
  /* A direction mark as the first letter of an inline element can make the browser draw that element with no width: x² read as x, and whole sums were gone.
     These lines are left to right already, so the first mark is not needed; the marks after each number keep the signs in order. */
  function up(html) { return html.replace(/(^|<sup>|<i>)\u200E/g, '$1'); }
  function math(raw) {
    return up(A.bidi(A.pow(esc(N(raw))).replace(FR, function (m, pre, a, b) { return pre + '<span class="xm-fr"><i>' + a + '</i><s>/</s><i>' + b + '</i></span>'; })));
  }
  function rich(t) {
    return String(L(t)).split(/(\{[^}]*\})/).map(function (x) { return x[0] === '{' ? '<bdi class="xm-m' + (x.length < 24 ? ' one' : '') + '" dir="ltr">' + math(x.slice(1, -1)) + '</bdi>' : esc(N(x)); }).join('');
  }
  A.xmRich = rich;
  /* what was typed, set as maths */
  function typed(raw) { return math(E.plain(raw).replace(/\*/g, '×').replace(/-/g, '−').replace(/²/g, '^2').replace(/³/g, '^3')); }

  /* ---------- the record ---------- */
  function store() { var d = A.D(); if (!d.mexam || !d.mexam.runs || !d.mexam.peek) d.mexam = E.clean(d.mexam); return d.mexam; }
  function runs(form) { var s = store(); return Object.keys(s.runs).map(function (k) { return s.runs[k]; }).filter(function (r) { return !form || r.f === form; }).sort(function (a, b) { return b.t0 - a.t0; }); }
  function open(form) { return runs(form).filter(function (r) { return !r.done && !r.x; })[0]; }
  function begin(form, lim) {
    var now = Date.now(), id = 'x' + now.toString(36) + Math.random().toString(36).slice(2, 6), s = store();
    var r = { id: id, f: form, v: E.VER, t0: now, u: now, at: now, lim: lim || 0, used: 0, gaps: 0, away: 0, q: 0, done: 0, seen: runs(form).length || s.peek[form] ? 1 : 0, a: {}, w: {}, fl: {}, m: {}, dis: {} };
    s.runs[id] = r; d0(); A.saveNow(); return id;
  }
  function d0() { A.D().mexam = E.clean(A.D().mexam); }
  function peek(form) { var s = store(); if (!s.peek[form]) { s.peek[form] = Date.now(); A.saveNow(); } }
  function drop(r) { r.x = 1; r.a = {}; r.w = {}; r.fl = {}; r.u = Date.now(); A.saveNow(); }
  function has(run, p) { /* 0 nothing, 1 some of it, 2 all of it */
    var ids = []; p.f.forEach(function (f) { E.slots(f).forEach(function (s) { ids.push(p.id + '.' + s); }); });
    var n = ids.filter(function (i) { return E.plain(run.a[i]); }).length;
    if (p.why) return (run.w[p.id] || '').trim() || run.a[p.id + '.paper'] ? 2 : 0;
    return !n ? ((run.w[p.id] || '').trim() ? 1 : 0) : n < ids.length ? 1 : 2;
  }
  function qState(run, q) { var h = q.parts.map(function (p) { return has(run, p); }); return h.every(function (x) { return x === 2; }) ? 2 : h.some(Boolean) ? 1 : 0; }

  /* marks the app checked and marks a person gave are counted apart and never joined */
  function score(run) {
    var o = { app: { got: 0, of: 0, ft: 0, again: 0 }, hand: { got: 0, of: 0, left: 0, me: 0, grown: 0 }, topics: {}, parts: {} };
    E.parts(run.f).forEach(function (p) {
      var T0 = o.topics[p.t] = o.topics[p.t] || { app: 0, appOf: 0, hand: 0, handOf: 0, left: 0, fix: [] }, auto = {}, lost = 0, left = 0;
      E.markPart(p, run.a).forEach(function (r) { auto[r.i] = r; });
      p.m.forEach(function (m, i) {
        if (m.by === 'app') { var r = auto[i], dz = run.dis[p.id + '.' + i]; o.app.of++; T0.appOf++; if (r.got) { o.app.got++; T0.app++; if (r.why === 'ft') o.app.ft++; } else { lost++; if (dz && dz.v) o.app.again++; } }
        else { var h = run.m[p.id + '.' + i]; o.hand.of++; T0.handOf++; if (!h) { o.hand.left++; T0.left++; left++; } else if (h.v) { o.hand.got++; T0.hand++; o.hand[h.by === 'grown' ? 'grown' : 'me']++; } else lost++; }
      });
      if (lost) T0.fix.push(p);
      o.parts[p.id] = { auto: auto, lost: lost, left: left };
    });
    return o;
  }
  A.MathExam = { score: score, open: open, runs: runs };

  /* how it was done, in plain words: never only the good parts */
  function honest(run) {
    var out = [], used = Math.max(1, Math.round(run.used / 60));
    if (run.f !== 'D') {
      out.push(run.lim ? say('Timed: ' + mins(run.lim / 60), 'موقوتة: ' + mins(run.lim / 60)) : say('No timer', 'بلا مؤقّت'));
      if (run.lim && run.used > run.lim) out.push(say('Over time by ', 'تجاوز الوقت بمقدار ') + esc(mins(Math.max(1, Math.round((run.used - run.lim) / 60)))));
    }
    out.push(say('Time used: ', 'الوقت المستغرق: ') + esc(mins(used)));
    out.push(run.gaps ? say('Stopped and came back: ', 'توقف ثم عاد: ') + esc(count(run.gaps, 'time', 'times', 'مرة واحدة', 'مرتان', 'مرات', 'مرة')) : say('Completed in one sitting', 'أُنجز في جلسة واحدة'));
    out.push(run.seen ? say('Questions seen before', 'سبقت رؤية هذه الأسئلة') : say('First time seeing these questions', 'أول مرة مع هذه الأسئلة'));
    return out;
  }
  function dateOf(t) { return new Date(t).toLocaleDateString(A.ar() ? 'ar-u-nu-arab' : 'en-GB', { day: 'numeric', month: 'long' }); }
  var OWN = ['Miftāḥ wrote these questions. They are not from an exam board. No outside examiner has checked the marking, so use the mark as a guide. It does not tell you what grade you would get.', 'هذه أسئلة تدريب من إعداد مفتاح، وليست صادرة عن أي جهة امتحانات ولا تمثّلها. الدرجات مبدئية لم يراجعها مصحّح خارجي، ولا تتنبأ بأي تقدير.'];
  function top(back, title, sub) { return '<header class="xm-top"><a class="xm-back" href="#/' + back + '">' + A.icon('back', 18) + '<span>' + say('Back', 'رجوع') + '</span></a><h1 tabindex="-1">' + title + '</h1>' + (sub ? '<p>' + sub + '</p>' : '') + '</header>'; }

  /* the first page wears the subject's own photograph, like the maths page it belongs to */
  function band(title, sub) { var h = A.portalImg('math'); return h ? '<div class="ph rp t-rp"><span class="ph-portal">' + h + '</span><a class="backp" href="#/study">' + A.icon('back', 18) + '<span>' + say('Study', 'الدراسة') + '</span></a><h1 tabindex="-1">' + title + '</h1><p>' + sub + '</p></div>' : top('study', title, sub); }
  /* ---------- the first page ---------- */
  function home() {
    var row = function (k) {
      var F = E.forms[k], o = open(k), n = o ? E.parts(k).filter(function (p) { return has(o, p) === 2; }).length : 0, all = E.parts(k).length;
      return '<li class="xm-pick" data-f="' + k + '"><div class="xm-pick-t"><h2>' + esc(L(F.name)) + '</h2><p>' + (o ? say('Started ', 'بدأت في ') + esc(dateOf(o.t0)) + ' · ' + say(n + ' of ' + all + ' answered', 'أُجيب عن ' + n + ' من ' + all) : k === 'D' ? esc(N(L(F.about))) : say('10 questions, 40 marks, about 45 minutes.', '10 أسئلة، 40 درجة، نحو 45 دقيقة.')) + '</p>' + (o && Chart ? Chart.steps(n, all, { cls: 'xm-st-ch' }) : '') + '</div>' +
        '<div class="xm-pick-b">' + (o ? '<a class="btn pri" href="#/mathexam/run/' + o.id + '">' + say('Continue', 'تابع') + '</a><button class="btn sec" data-again="' + o.id + '">' + say('Start again', 'ابدأ من جديد') + '</button>' : k === 'D' ? '<button class="btn pri" data-go="D">' + say('Start', 'ابدأ') + '</button>' : '<a class="btn pri" href="#/mathexam/start/' + k + '">' + say('Open', 'افتح') + '</a>') + '</div><div class="xm-ask" role="group" hidden></div></li>';
    };
    var past = runs().filter(function (r) { return r.done; }), prints = ['A', 'B'].map(function (k) { return '<li><span>' + esc(L(E.forms[k].name)) + '</span><button class="btn sec sm" data-paper="' + k + '">' + A.icon('print', 16) + say('Paper', 'الورقة') + '</button><button class="btn sec sm" data-scheme="' + k + '">' + A.icon('print', 16) + say('Mark scheme', 'سلّم التصحيح') + '</button></li>'; }).join('');
    var trendHtml = '';
    if (Chart && past.length >= 2) {
      var pts = past.slice().reverse().map(function (r) { var s = score(r); return { t: r.done, p: s.app.of ? Math.round(s.app.got / s.app.of * 100) : 0, name: L(E.forms[r.f].name) }; });
      trendHtml = '<p class="xm-note">' + say('Your final answers in each paper, checked by the app. Marks for working are not counted here.', 'الأجوبة النهائية التي صحّحها التطبيق عبر أوراقك المُسلّمة (نسبة درجات التطبيق فقط).') + '</p>' + Chart.trend(pts);
    }
    return {
      html: '<div class="xm">' + band(say('Mathematics papers', 'أوراق الرياضيات'), say('Ages about 14 to 16. Miftāḥ’s own practice, not from an exam board.', 'للأعمار من 14 إلى 16 سنة تقريبًا. تدريب من إعداد مفتاح، وليس من جهة امتحانات.')) + '<main class="xm-w">' +
        '<ul class="xm-picks">' + ['D', 'A', 'B'].map(row).join('') + '</ul>' +
        (past.length ? '<section class="xm-sec"><h2>' + say('Completed papers', 'الأوراق المُسلّمة') + '</h2>' + trendHtml + '<ul class="xm-past">' + past.map(function (r) { var s = score(r); return '<li><a href="#/mathexam/review/' + r.id + '"><span><b>' + esc(L(E.forms[r.f].name)) + '</b><small>' + esc(dateOf(r.done)) + '</small></span><span class="xm-past-n">' + say('App-checked: ' + s.app.got + ' of ' + s.app.of, 'صحّحه التطبيق: ' + s.app.got + ' من ' + s.app.of) + (s.hand.of ? '<br>' + (s.hand.left === s.hand.of ? say('Working not marked yet', 'لم تُصحّح الخطوات بعد') : say('Marked by hand: ' + s.hand.got + ' of ' + s.hand.of, 'صُحّح يدويًا: ' + s.hand.got + ' من ' + s.hand.of)) : '') + '</span>' + next() + '</a></li>'; }).join('') + '</ul></section>' : '') +
        '<section class="xm-sec"><h2>' + say('Print on paper', 'على الورق') + '</h2><p class="xm-note">' + say('Print a paper on A4 and work by hand. The answers print on their own, for a parent or teacher.', 'اطبع الورقة على A4 للحل باليد، ويُطبع سلّم التصحيح منفصلًا للوالد أو المعلم.') + '</p><ul class="xm-prints">' + prints + '</ul></section>' +
        '<p class="xm-own">' + esc(L(OWN)) + '</p></main></div>',
      mount: function (v) {
        $$('[data-go]', v).forEach(function (b) { b.onclick = function () { A.go('mathexam/run/' + begin('D', 0)); }; });
        $$('[data-again]', v).forEach(function (b) { b.onclick = function () {
          var box = $('.xm-ask', b.closest('li')), r = store().runs[b.dataset.again]; if (!r) return;
          box.hidden = false; box.innerHTML = '<p>' + say('Start again and clear your answers?', 'هل تبدأ من جديد وتُحذف إجاباتك في هذه المحاولة؟') + '</p><div><button class="btn sec sm" data-y>' + say('Yes, start again', 'نعم، ابدأ من جديد') + '</button><button class="btn sec sm" data-n>' + say('Keep it', 'أبقِها') + '</button></div>';
          $('[data-n]', box).onclick = function () { box.hidden = true; box.innerHTML = ''; b.focus(); };
          $('[data-y]', box).onclick = function () { drop(r); if (r.f === 'D') A.go('mathexam/run/' + begin('D', 0)); else A.go('mathexam/start/' + r.f); };
          $('[data-n]', box).focus();
        }; });
        $$('[data-paper]', v).forEach(function (b) { b.onclick = function () { peek(b.dataset.paper); printPaper(b.dataset.paper); }; });
        $$('[data-scheme]', v).forEach(function (b) { b.onclick = function () { var k = b.dataset.scheme, go = function () { peek(k); printScheme(k); }; if (runs(k).some(function (r) { return r.done; })) go(); else A.askGrown(go); }; });
      }
    };
  }

  /* ---------- before a paper ---------- */
  function start(form) {
    var F = E.forms[form]; if (!F || form === 'D') return { redirect: 'mathexam' };
    if (open(form)) return { redirect: 'mathexam/run/' + open(form).id };
    var seen = runs(form).length || store().peek[form], opt = function (s, t, d) { return '<label class="xm-radio"><input type="radio" name="xm-lim" value="' + s + '"' + (s ? '' : ' checked') + '><span><b>' + t + '</b><small>' + d + '</small></span></label>'; };
    return {
      html: '<div class="xm">' + top('mathexam', esc(L(F.name)), say('10 questions, 40 marks, about 45 minutes', '10 أسئلة، 40 درجة، نحو 45 دقيقة')) + '<main class="xm-w">' +
        '<section class="xm-sec first"><h2>' + say('What you will need', 'ما ستحتاج إليه') + '</h2><p>' + say('Paper, a pencil, a ruler, and a scientific calculator with sin, cos, and tan. A calculator is allowed on every question.', 'ورق وقلم رصاص ومسطرة وآلة حاسبة علمية فيها sin وcos وtan. يُسمح باستعمال الآلة الحاسبة في جميع الأسئلة.') + '</p><p>' + say('More than half the marks are for how you got there. Type your working here, or write it on paper and keep the sheet for marking.', 'أكثر من نصف الدرجات مخصّص لخطوات الحل والتعليل. اكتبها هنا أو على ورقة واحتفظ بها عند التصحيح.') + '</p></section>' +
        '<fieldset class="xm-sec"><legend>' + say('Timer', 'المؤقّت') + '</legend>' + opt(0, say('No timer', 'بلا مؤقّت'), say('Take as much time as you need', 'خذ ما تحتاج إليه من وقت')) + opt(2700, esc(mins(45)), say('Standard timing for this paper', 'الوقت المعتاد لهذه الورقة')) + opt(3600, esc(mins(60)), say('With extra time', 'مع وقت إضافي')) + '</fieldset>' +
        '<p class="xm-note">' + say('Your answers are saved as you type. If you leave, the clock stops, and your result will say you took a break.', 'تُحفظ إجاباتك تلقائيًا أثناء الكتابة. إذا خرجت في منتصف الورقة يتوقف المؤقّت ويُذكر التوقف في نتيجتك.') + (seen ? ' <b>' + say('You have opened this paper before, so your result will say you had seen the questions.', 'سبق أن فتحت هذه الورقة، لذلك ستذكر النتيجة أن الأسئلة شُوهدت من قبل.') + '</b>' : '') + '</p>' +
        '<button class="btn pri big xm-start">' + say('Start paper', 'ابدأ الورقة') + '</button></main></div>',
      mount: function (v) { $('.xm-start', v).onclick = function () { A.go('mathexam/run/' + begin(form, +$('input[name=xm-lim]:checked', v).value), { replace: true }); }; }
    };
  }

  /* ---------- a question on the page. It never carries an answer, a scheme or a hint ---------- */
  function table(tab) { return '<div class="xm-tabw"><table class="xm-tab"><tbody>' + tab.map(function (r) { return '<tr>' + r.map(function (c, i) { return i ? '<td>' + esc(N(c)) + '</td>' : '<th scope="row">' + esc(L(c)) + '</th>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>'; }
  function ask(p) { return '<p class="xm-q">' + rich(p.q) + '</p>' + (p.eq ? '<p class="xm-eq" dir="ltr">' + math(p.eq) + '</p>' : '') + (p.tab ? table(p.tab) : '') + (p.dia ? '<div class="xm-dw0">' + p.dia() + '</div>' : ''); }
  function letter(q, p) { return q.parts.length > 1 ? L(LAB[p.pn]) : ''; }
  function field(run, q, p, f, first) {
    var pid = p.id + '.', part = letter(q, p), al = function (s) { return esc(N((part ? L(['Part ', 'الفقرة ']) + part + (A.ar() ? '، ' : ', ') : '') + s)); };
    var inp = function (slot, label, cls) { var id = pid + slot; return '<input class="xm-in' + (cls ? ' ' + cls : '') + '" data-id="' + id + '" value="' + esc(run.a[id] || '') + '" aria-label="' + al(label) + '" type="text" inputmode="' + (f.k === 'expr' ? 'text' : 'decimal') + '" dir="ltr" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" maxlength="40" aria-describedby="xm-s-' + p.id + '-' + f.id + '">'; };
    var name = f.lab ? L(f.lab).replace(/[{}=]/g, '').trim() : L(['Answer', 'الجواب']), lead = '<span class="xm-lab">' + (f.lab ? rich(f.lab) : esc(name)) + '</span>', body, keys = f.k === 'expr' ? ['x', '²', '+', '−', '(', ')'] : ['−', '/', '.'];
    var dir = f.lab && f.lab[0][0] === '{' ? ' dir="ltr"' : '';
    if (f.k === 'set') body = '<span class="xm-line"' + dir + '>' + lead + inp(f.id + 0, name + ' ' + N(1), 's') + '<span>' + say('or', 'أو') + '</span>' + inp(f.id + 1, name + ' ' + N(2), 's') + '</span>';
    else if (f.k === 'std') body = '<span class="xm-line" dir="ltr">' + inp(f.id + 0, L(['the number between 1 and 10', 'العدد بين 1 و10']), 's') + '<span>' + math('× 10') + '</span>' + inp(f.id + 1, L(['the power of 10', 'أس العدد 10']), 'p') + '</span>';
    else body = '<span class="xm-line"' + dir + '>' + lead + inp(f.id, name + (f.u ? ' (' + L(f.u) + ')' : ''), f.k === 'expr' ? 'w' : '') + (f.u ? '<span class="xm-u">' + esc(L(f.u)) + '</span>' : '') + '</span>';
    var NAME = { 'x': ['x', 'x'], '²': ['squared', 'تربيع'], '+': ['plus', 'زائد'], '−': ['minus', 'ناقص'], '(': ['open bracket', 'فتح قوس'], ')': ['close bracket', 'إغلاق قوس'], '/': ['fraction bar', 'خط الكسر'], '.': ['decimal point', 'فاصلة عشرية'] };
    return '<div class="xm-f">' + body + '<div class="xm-keys" dir="ltr">' + keys.map(function (k) { return '<button type="button" data-k="' + k + '" aria-label="' + esc(L(NAME[k])) + '">' + k + '</button>'; }).join('') + '</div><p class="xm-say" id="xm-s-' + p.id + '-' + f.id + '" aria-live="polite"></p></div>';
  }
  function partHtml(run, q, p) {
    var hand = p.m.some(function (m) { return m.by === 'hand'; }), l = letter(q, p), pk = p.id + '.paper';
    return '<section class="xm-part" data-p="' + p.id + '"><div class="xm-part-h">' + (l ? '<b class="xm-l">' + esc(l) + '</b>' : '<span></span>') + (run.f === 'D' ? '' : '<small>' + esc(marks(p.n)) + '</small>') + '</div>' + ask(p) +
      (hand ? '<label class="xm-work"><span>' + (p.why ? say('Your answer and reasons', 'إجابتك وتعليلك') : say('Working', 'خطوات الحل')) + '</span><textarea data-w="' + p.id + '" dir="auto" rows="' + (p.why ? 4 : 3) + '" maxlength="2000" spellcheck="false">' + esc(run.w[p.id] || '') + '</textarea></label><label class="xm-paper"><input type="checkbox" data-pp="' + p.id + '"' + (run.a[pk] ? ' checked' : '') + '><span>' + say('Working is on paper', 'الخطوات على ورقتي') + '</span></label>' : '') +
      p.f.map(function (f, i) { return field(run, q, p, f, !i); }).join('') + '</section>';
  }

  /* ---------- the paper ---------- */
  function sit(id) {
    var run = store().runs[id]; if (!run || run.x) return { redirect: 'mathexam' }; if (run.done) return { redirect: 'mathexam/review/' + id };
    var F = E.forms[run.f], qs = F.qs, at = Math.min(run.q, qs.length - 1), ending = false, el = null, tick = 0, last = 0, lastSave = 0, told = {}, alive = false;
    var R = function () { return store().runs[id] || run; };
    function touch() { var r = R(); r.u = r.at = Date.now(); A.save(); }
    function wake() { /* back after a break: say so in the record */
      var r = R(), now = Date.now(), gone = now - (r.at || now); if (gone > 5000 && (r.used > 0 || Object.keys(r.a).length)) { r.gaps++; r.away += Math.round(gone / 1000); } r.at = r.u = last = now; alive = true; A.save();
    }
    function sleep() { if (!alive) return; beat(); alive = false; R().at = Date.now(); A.saveNow(); }
    function beat() { var now = Date.now(), dt = now - last, r = R(); if (!alive) return; if (dt > 30000) { r.gaps++; r.away += Math.round(dt / 1000); } else r.used += dt / 1000; last = now; r.at = now; if (now - lastSave > 15000) { lastSave = now; r.u = now; A.save(); } }
    function live(t) { var x = $('#xm-live', el); if (x) x.textContent = t; }
    function clock() {
      var c = $('#xm-clock', el), r = R(); if (!c) return; if (!r.lim) { c.hidden = true; return; }
      var left = r.lim - r.used, m = Math.floor(Math.abs(left) / 60), s = Math.floor(Math.abs(left) % 60);
      c.innerHTML = '<bdi dir="ltr">' + (left < 0 ? '+' : '') + N(m) + ':' + N(('0' + s).slice(-2)) + '</bdi>'; c.classList.toggle('low', left <= 300);
      [[600, 'Ten minutes left.', 'بقيت عشر دقائق.'], [300, 'Five minutes left.', 'بقيت خمس دقائق.']].forEach(function (x) { if (left <= x[0] && left > x[0] - 20 && !told[x[0]]) { told[x[0]] = 1; live(L([x[1], x[2]])); } });
      if (left <= 0) { var b = $('#xm-over', el); if (b && b.hidden) { b.hidden = false; b.innerHTML = '<p>' + say('Time is up. Hand in now, or finish what you are doing. Your result will show the extra minutes.', 'انتهى الوقت. يمكنك التسليم الآن أو إكمال ما تعمل عليه، وستُذكر الدقائق الإضافية في نتيجتك.') + '</p>'; } }
    }
    function navHtml() {
      var r = R(), W = [['not answered', 'بلا إجابة'], ['partly answered', 'أُجيب عن بعضه'], ['answered', 'أُجيب عنه']];
      return qs.map(function (q, i) { var s = qState(r, q), fl = r.fl[q.n], here = i === at && !ending; return '<button type="button" class="xm-n s' + s + (fl ? ' fl' : '') + '" data-q="' + i + '"' + (here ? ' aria-current="step"' : '') + ' aria-label="' + esc(L(['Question ', 'السؤال ']) + N(q.n) + (A.ar() ? '، ' : ', ') + L(W[s]) + (fl ? (A.ar() ? '، ' : ', ') + L(['flagged', 'عليه علامة']) : '')) + '">' + N(q.n) + '</button>'; }).join('') + '<button type="button" class="xm-n end" data-q="end"' + (ending ? ' aria-current="step"' : '') + '>' + say('Hand in', 'تسليم') + '</button>';
    }
    function nav() {
      var n = $('#xm-nav-b', el), f = document.activeElement && document.activeElement.dataset ? document.activeElement.dataset.q : null; if (!n) return;
      n.innerHTML = navHtml(); $$('[data-q]', n).forEach(function (b) { b.onclick = function () { shut(); if (b.dataset.q === 'end') finish(); else show(+b.dataset.q, true); }; });
      var lc = $('#xm-list-n', el); if (lc) { var r = R(), dn = qs.filter(function (q) { return qState(r, q) === 2; }).length; lc.textContent = N(dn) + '/' + N(qs.length); }
      if (f != null) { var g = $('[data-q="' + f + '"]', n); if (g) g.focus(); }
    }
    function shut() { var n = $('.xm-nav', el), b = $('#xm-list', el); n.classList.remove('open'); b.setAttribute('aria-expanded', 'false'); }
    function show(i, focus) {
      ending = false; at = Math.max(0, Math.min(qs.length - 1, i)); var r = R(), q = qs[at], body = $('#xm-body', el); r.q = at; touch();
      body.innerHTML = '<h2 tabindex="-1" id="xm-h">' + say('Question ' + q.n, 'السؤال ' + q.n) + '</h2>' + (q.stem ? '<p class="xm-stem">' + rich(q.stem) + '</p>' : '') + (q.dia ? '<div class="xm-dw0">' + q.dia() + '</div>' : '') + q.parts.map(function (p) { return partHtml(r, q, p); }).join('');
      bindInputs(body); nav(); foot(); if (focus) { window.scrollTo(0, 0); try { $('#xm-h', el).focus({ preventScroll: true }); } catch (e) { } }
    }
    function foot() {
      var r = R(), q = qs[at], fl = !!r.fl[q.n], b = $('#xm-foot', el);
      b.innerHTML = '<button class="btn sec" data-m="prev"' + (at || ending ? '' : ' disabled') + '>' + A.icon('back', 16) + '<span>' + say('Previous', 'السابق') + '</span></button>' + (ending ? '' : '<button class="btn sec xm-flag' + (fl ? ' on' : '') + '" data-m="flag" aria-pressed="' + fl + '">' + A.icon('flag', 16) + '<span>' + (fl ? say('Flagged', 'عليه علامة') : say('Flag', 'ضع علامة')) + '</span></button><button class="btn pri" data-m="next"><span>' + (at === qs.length - 1 ? say('Finish', 'إنهاء') : say('Next', 'التالي')) + '</span>' + A.icon('next', 16) + '</button>');
      $$('[data-m]', b).forEach(function (x) { x.onclick = function () { var m = x.dataset.m; if (m === 'prev') show(ending ? at : at - 1, true); else if (m === 'next') { if (at === qs.length - 1) finish(); else show(at + 1, true); } else { var r2 = R(); if (r2.fl[q.n]) delete r2.fl[q.n]; else r2.fl[q.n] = 1; touch(); nav(); foot(); $('[data-m="flag"]', el).focus(); } }; });
    }
    function check(inp, soft) { /* tell the student only whether it can be read, never whether it is right */
      var box = inp.closest('.xm-f'), out = $('.xm-say', box), v = inp.value, p = E.parts(run.f).filter(function (x) { return x.id === inp.dataset.id.split('.')[0]; })[0], fid = inp.dataset.id.split('.')[1], f = p.f.filter(function (x) { return E.slots(x).indexOf(fid) >= 0; })[0];
      if (!E.plain(v)) { out.className = 'xm-say'; out.innerHTML = ''; return; }
      var ok = f.k === 'expr' ? E.readExpr(v, f.v) : E.readNum(v, f);
      if (!ok) {
        if (soft && !out.classList.contains('bad')) return;
        out.className = 'xm-say bad';
        out.innerHTML = f.k === 'expr' ? say('We cannot read this yet. Use numbers, x, brackets, + and −.', 'تعذّرت قراءة هذا التعبير بعد. استعمل الأعداد وx والأقواس وإشارتي + و−.') : say('We cannot read this as a number yet. Try something like −3, 2.5 or 3/4.', 'تعذّرت قراءة هذا العدد بعد. اكتب قيمة مثل −3 أو 2.5 أو 3/4.').replace(/([−٠-٩0-9][٠-٩0-9.\/]*)/g, '<bdi dir="ltr">$1</bdi>');
      }
      else if (f.k === 'expr' || /[/½⅓⅔¼¾⅕⅛⅜]/.test(v)) { out.className = 'xm-say'; out.innerHTML = say('Reads as', 'يُقرأ') + ' <bdi class="xm-m" dir="ltr">' + typed(v) + '</bdi>'; }
      else { out.className = 'xm-say'; out.innerHTML = ''; }
    }
    function bindInputs(body) {
      $$('.xm-in', body).forEach(function (i) {
        i.oninput = function () { R().a[i.dataset.id] = i.value; touch(); nav(); check(i, true); };
        i.onchange = function () { check(i, false); };
        i.onkeydown = function (e) { if (e.key === 'Enter') check(i, false); };
        if (i.value) check(i, false);
      });
      $$('textarea', body).forEach(function (t) { t.oninput = function () { R().w[t.dataset.w] = t.value; touch(); nav(); }; });
      $$('[data-pp]', body).forEach(function (c) { c.onchange = function () { var r = R(), k = c.dataset.pp + '.paper'; if (c.checked) r.a[k] = '1'; else delete r.a[k]; touch(); nav(); }; });
      $$('.xm-keys button', body).forEach(function (b) { b.onpointerdown = b.onmousedown = function (e) { e.preventDefault(); }; b.onclick = function () { var box = b.closest('.xm-f'), ins = $$('.xm-in', box), i = ins.indexOf(document.activeElement) >= 0 ? document.activeElement : box._last || ins[0], s = i.selectionStart == null ? i.value.length : i.selectionStart, e = i.selectionEnd == null ? s : i.selectionEnd; if (i.value.length - (e - s) >= 40) return; i.value = i.value.slice(0, s) + b.dataset.k + i.value.slice(e); i.focus(); try { i.setSelectionRange(s + 1, s + 1); } catch (x) { } i.oninput(); }; });
      $$('.xm-f', body).forEach(function (f) { f.addEventListener('focusin', function (e) { if (e.target.classList.contains('xm-in')) f._last = e.target; }); });
    }
    function finish() {
      ending = true; var r = R(), blank = qs.filter(function (q) { return qState(r, q) < 2; }), fl = qs.filter(function (q) { return r.fl[q.n]; }), body = $('#xm-body', el);
      var links = function (l) { return '<div class="xm-jump">' + l.map(function (q) { return '<button type="button" class="btn sec sm" data-j="' + (q.n - 1) + '">' + say('Question ' + q.n, 'السؤال ' + q.n) + '</button>'; }).join('') + '</div>'; };
      body.innerHTML = '<h2 tabindex="-1" id="xm-h">' + say('Ready to hand in?', 'هل أنت مستعد للتسليم؟') + '</h2>' +
        (blank.length ? '<h3>' + say('Incomplete questions', 'أسئلة غير مكتملة') + '</h3>' + links(blank) : '<p class="xm-stem">' + say('Every question has been answered.', 'أُجيب عن جميع الأسئلة.') + '</p>') + (fl.length ? '<h3>' + say('Flagged for review', 'أسئلة وضعت عليها علامة') + '</h3>' + links(fl) : '') +
        '<p class="xm-stem">' + say('After you hand in, you cannot change your answers. Then you can see the marking and the full solutions.', 'بعد التسليم تُقفل إجاباتك وتظهر الحلول الكاملة وسلّم التصحيح.') + '</p><div class="xm-hand"><button class="btn pri big" id="xm-yes">' + say('Hand in paper', 'سلّم الورقة') + '</button><button class="btn sec big" id="xm-no">' + say('Keep working', 'أكمل العمل') + '</button></div>';
      $$('[data-j]', body).forEach(function (b) { b.onclick = function () { show(+b.dataset.j, true); }; });
      $('#xm-no', body).onclick = function () { show(at, true); };
      $('#xm-yes', body).onclick = function () { beat(); alive = false; var x = R(); x.done = x.u = Date.now(); x.v = E.VER; x.app = score(x).app.got; A.saveNow(); A.go('mathexam/review/' + id, { replace: true }); };
      nav(); foot(); window.scrollTo(0, 0); $('#xm-h', el).focus({ preventScroll: true });
    }
    function vis() { if (document.hidden) sleep(); else if (!alive) { wake(); clock(); } }
    return {
      bare: true, cls: 'xm-sit',
      html: '<div class="xm xm-run"><header class="xm-bar"><a class="xm-x" href="#/mathexam" aria-label="' + say('Leave. Your work is saved.', 'خروج. عملك محفوظ.') + '">' + A.icon('back', 20) + '</a><h1>' + esc(L(F.name)) + '</h1><span id="xm-clock" role="timer" aria-label="' + say('Time left', 'الوقت المتبقي') + '"></span><button type="button" id="xm-list" aria-expanded="false" aria-controls="xm-nav-b">' + A.icon('list', 18) + '<span>' + say('Questions', 'الأسئلة') + '</span><small id="xm-list-n" dir="ltr"></small></button></header>' +
        '<nav class="xm-nav" aria-label="' + say('Questions', 'الأسئلة') + '"><div id="xm-nav-b"></div></nav><main class="xm-main"><div id="xm-over" role="status" hidden></div><div id="xm-body"></div></main><footer class="xm-foot" id="xm-foot"></footer><p class="xm-sr" id="xm-live" role="status"></p></div>',
      mount: function (v) {
        el = v; wake(); show(at); clock();
        $('#xm-list', v).onclick = function () { var n = $('.xm-nav', v), o = n.classList.toggle('open'); this.setAttribute('aria-expanded', String(o)); if (o) { var c = $('[aria-current]', n); if (c) c.focus(); } };
        v.addEventListener('keydown', function (e) { if (e.key === 'Escape' && $('.xm-nav', v).classList.contains('open')) { e.preventDefault(); shut(); $('#xm-list', v).focus(); } });
        tick = setInterval(function () { if (!document.hidden && alive) { beat(); clock(); } }, 1000);
        document.addEventListener('visibilitychange', vis); window.addEventListener('pagehide', sleep);
      },
      unmount: function () { clearInterval(tick); document.removeEventListener('visibilitychange', vis); window.removeEventListener('pagehide', sleep); if (alive) sleep(); else A.saveNow(); },
      onBack: function () { if ($('.xm-nav', el).classList.contains('open')) { shut(); return 'handled'; } if (ending) { show(at, true); return 'handled'; } A.go('mathexam'); return 'handled'; }
    };
  }

  /* ---------- after handing in ---------- */
  var WHY = {
    ok: ['Correct', 'صحيح'], ft: ['You get this mark. Your working is right for the earlier answer you used', 'درجة متابعة مستحقة: صحيحة بناءً على إجابتك السابقة'], blank: ['No answer given', 'بلا إجابة'], wrong: ['Incorrect', 'غير صحيح'],
    unread: ['Miftāḥ could not read this answer, so it has no mark. Ask a parent or teacher to check it.', 'تعذّرت قراءة الإجابة تلقائيًا فلم تُمنح درجة. اطلب من والد أو معلم مراجعتها.'], round: ['Right value, but not rounded the way the question asks', 'القيمة صحيحة لكنها غير مقرّبة كما يطلب السؤال'],
    exact: ['Close. This question needs the exact value, not a rounded one', 'قريب، لكن السؤال يطلب قيمة دقيقة لا عددًا عشريًا مقرّبًا'], form: ['Right value, but not written the way the question asks', 'قيمة مساوية، لكنها ليست بالصورة المطلوبة'], half: ['One of the two answers is missing or wrong', 'إحدى القيمتين المطلوبتين ناقصة أو خطأ']
  };
  var KIND = { M: ['Method', 'الطريقة'], A: ['Answer', 'الجواب'], R: ['Reason', 'التعليل'] };
  function lesson(id) { var k = C.skill(id); return k ? '<a class="xm-go" href="#/lesson/' + id + '">' + A.icon('book', 18) + '<span>' + say('Lesson: ', 'الدرس: ') + esc(N(L(k.title))) + '</span>' + next() + '</a>' : ''; }
  function answered(run, p) {
    if (!p.f.length) return '';
    return p.f.map(function (f) { var g = E.slots(f).map(function (s) { return run.a[p.id + '.' + s] || ''; }), t; if (g.every(function (x) { return !E.plain(x); })) t = '<em>' + say('No answer', 'بلا إجابة') + '</em>'; else { t = f.k === 'std' ? typed(g[0]) + math(' × 10') + up('<sup>' + typed(g[1]) + '</sup>') : g.filter(function (x) { return E.plain(x); }).map(typed).join(f.k === 'set' ? ' \u200E' + say('or', 'أو') + '\u200E ' : ''); t = '<bdi class="xm-m" dir="ltr">' + t + '</bdi>'; } return '<span class="xm-ans"' + (f.lab && f.lab[0][0] === '{' ? ' dir="ltr"' : '') + '>' + (f.lab ? rich(f.lab) + ' ' : '') + t + '</span>'; }).join('');
  }
  function solution(p) { return '<ol class="xm-sol">' + p.sol.map(function (l) { return '<li>' + rich(l) + '</li>'; }).join('') + '</ol>' + (p.ok ? '<p class="xm-okd"><b>' + say('Also accepted, or not: ', 'ما يُقبل وما لا يُقبل: ') + '</b>' + rich(p.ok) + '</p>' : ''); }
  function slip(p) { return '<div class="xm-slip"><p><b>' + say('Common mistake: ', 'خطأ شائع: ') + '</b>' + rich(p.slip.w) + '</p><p><b>' + say('How to fix it: ', 'كيف تصحّحه: ') + '</b>' + rich(p.slip.fix) + '</p>' + lesson(p.slip.s) + '</div>'; }
  function reviewPart(run, q, p, s) {
    var st = s.parts[p.id], l = letter(q, p), hand = p.m.some(function (m) { return m.by === 'hand'; }), w = (run.w[p.id] || '').trim();
    var rows = p.m.map(function (m, i) {
      var key = p.id + '.' + i, head = '<span class="xm-mk-k">' + esc(L(KIND[m.k])) + '</span><span class="xm-mk-t">' + rich(m.t) + '</span>';
      if (m.by === 'app') { var r = st.auto[i], dz = run.dis[key]; return '<li class="xm-mk ' + (r.got ? 'yes' : 'no') + '" data-key="' + key + '">' + head + '<span class="xm-mk-s">' + A.icon(r.got ? 'check' : 'close', 16) + '<span>' + esc(L(WHY[r.why])) + '</span></span>' + (m.ft && !r.got ? '<small class="xm-mk-n">' + rich(m.ft.t) + '</small>' : '') + (r.got || r.why === 'blank' ? '' : '<div class="xm-dis">' + disHtml(dz) + '</div>') + '</li>'; }
      return '<li class="xm-mk hand" data-key="' + key + '">' + head + '<span class="xm-give" role="group" aria-label="' + say('This mark', 'هذه الدرجة') + '">' + handHtml(run.m[key]) + '</span></li>';
    }).join('');
    return '<section class="xm-part rv" data-p="' + p.id + '"><div class="xm-part-h">' + (l ? '<b class="xm-l">' + esc(l) + '</b>' : '<span></span>') + '<small>' + esc(marks(p.n)) + '</small></div>' + ask(p) +
      '<div class="xm-mine"><h4>' + say('Your answer', 'إجابتك') + '</h4>' + answered(run, p) + (hand ? (w ? '<p class="xm-wtext" dir="auto">' + esc(w) + '</p>' : '') + (run.a[p.id + '.paper'] ? '<p class="xm-note">' + say('Working is on paper.', 'الخطوات على الورق.') + '</p>' : '') + (!w && !run.a[p.id + '.paper'] ? '<p class="xm-note">' + (p.why ? say('Nothing written.', 'لم يُكتب شيء.') : say('No working written.', 'لم تُكتب خطوات.')) + '</p>' : '') : '') + '</div>' +
      '<h4>' + say('Marks', 'الدرجات') + '</h4><ul class="xm-mks">' + rows + '</ul><h4>' + say('Solution', 'الحل') + '</h4>' + solution(p) + (st.lost || st.left ? slip(p) : '') + '</section>';
  }
  function handHtml(h) { return ['1', '0'].map(function (v) { var on = h && String(h.v) === v; return '<button type="button" data-v="' + v + '" aria-pressed="' + !!on + '">' + (v === '1' ? say('Earned', 'مستحقة') : say('Not earned', 'غير مستحقة')) + '</button>'; }).join('') + (h ? '<small>' + (h.by === 'grown' ? say('by a grown-up', 'صحّحها كبير') : say('by the student', 'صحّحها الطالب')) + '</small>' : ''); }
  function disHtml(z) { return !z ? '<button type="button" class="xm-link" data-dis>' + say('Ask for a second look', 'اطلب نظرة ثانية') + '</button>' : z.v == null ? '<small>' + say('You have asked for a second look. The app’s mark stays as it is.', 'طُلبت نظرة ثانية، وتبقى درجة التطبيق كما هي.') + '</small><span class="xm-give"><button type="button" data-z="1">' + say('Grown-up: award mark', 'الكبير: تُمنح') + '</button><button type="button" data-z="0">' + say('Grown-up: leave unmarked', 'الكبير: تبقى') + '</button></span>' : '<small>' + (z.v ? say('A grown-up looked again and gave the mark. It is counted apart from the app’s marks.', 'نظرة ثانية من كبير: الدرجة مستحقة، وتُحسب منفصلة عن درجات التطبيق.') : say('A grown-up looked again and did not give the mark.', 'نظرة ثانية من كبير: لا درجة.')) + '</small>'; }
  function totals(run, s) {
    var h = s.hand, a = s.app;
    return '<div class="xm-tot"><div><h3>' + say('Checked by the app', 'صحّحه التطبيق') + '</h3><p class="xm-big"><bdi dir="ltr">' + N(a.got) + ' / ' + N(a.of) + '</bdi></p>' + (Chart && a.of ? Chart.steps(a.got, a.of, { cls: 'xm-sc-ch' }) : '') + '<p>' + (run.f === 'D' ? say('Final answers only.', 'الأجوبة النهائية فقط.') : say('Final answers only, checked by fixed rules.', 'الأجوبة النهائية فقط وفق قواعد ثابتة.')) + (a.ft ? ' ' + say('Marks for right working after an earlier slip: ' + a.ft + '.', 'درجات متابعة محفوظة: ' + a.ft + '.') : '') + (a.again ? ' ' + say('A grown-up’s second look would add ' + a.again + '.', 'النظرة الثانية من كبير تضيف ' + a.again + '.') : '') + '</p></div>' +
      (h.of ? '<div><h3>' + say('Marked by a person', 'صحّحه شخص') + '</h3><p class="xm-big">' + (h.left === h.of ? say('Not marked yet', 'لم يُصحّح بعد') : '<bdi dir="ltr">' + N(h.got) + ' / ' + N(h.of) + '</bdi>') + '</p>' + (Chart && h.left < h.of ? Chart.steps(h.got, h.of, { cls: 'xm-sc-ch' }) : '') + '<p>' + (h.left ? say('Still to mark: ' + h.left + '. ', 'بقي للتصحيح: ' + h.left + '. ') : '') + (h.me || h.grown ? say('Marks the student gave: ' + h.me + '. By a grown-up: ' + h.grown + '.', 'منحها الطالب: ' + h.me + '. ومنحها كبير: ' + h.grown + '.') : say('Your working, marked with the guide below.', 'الخطوات والتعليل، وتُصحّح وفق السلّم أدناه.')) + '</p></div>' : '') + '</div>' +
      (h.of ? '<p class="xm-note">' + say('We keep the two scores apart. Marking your own work helps you learn, but it is not the same as someone else checking it.', 'تبقى النتيجتان منفصلتين. التصحيح الذاتي يساعدك على التعلم، لكنه لا يغني عن مراجعة شخص آخر.') + '</p>' : '');
  }
  function topicList(run, s) {
    var keys = Object.keys(E.TOPICS).filter(function (k) { return s.topics[k]; }), diag = run.f === 'D';
    if (diag) {
      var li = function (k) { var t = s.topics[k], links = {}; t.fix.forEach(function (p) { links[p.slip.s] = 1; }); return '<li><div class="xm-tp"><b>' + esc(L(E.TOPICS[k])) + '</b><span>' + say(t.app + ' of ' + t.appOf, t.app + ' من ' + t.appOf) + '</span></div>' + Object.keys(links).map(lesson).join('') + '</li>'; };
      var good = keys.filter(function (k) { return s.topics[k].app === s.topics[k].appOf; }), some = keys.filter(function (k) { return s.topics[k].app && s.topics[k].app < s.topics[k].appOf; }), none = keys.filter(function (k) { return !s.topics[k].app; });
      var sec = function (t, l) { return l.length ? '<section class="xm-sec"><h2>' + t + '</h2><ul class="xm-tps">' + l.map(li).join('') + '</ul></section>' : ''; };
      return sec(say('Start here', 'ابدأ من هنا'), none) + sec(say('Nearly there', 'اقتربت'), some) + sec(say('You knew this in the check', 'ثابت في هذا الفحص'), good) + '<p class="xm-note">' + say('Two questions on a topic only tell you a little. Start here, but do not judge yourself by it.', 'سؤالان في الموضوع إشارة صغيرة فقط. اعتبرها نقطة بداية لا حكمًا.') + '</p>';
    }
    return '<section class="xm-sec"><h2>' + say('By topic', 'بحسب الموضوع') + '</h2><div class="xm-tabw"><table class="xm-topics"><thead><tr><th scope="col">' + say('Topic', 'الموضوع') + '</th><th scope="col">' + say('App', 'التطبيق') + '</th><th scope="col">' + say('Person', 'شخص') + '</th></tr></thead><tbody>' + keys.map(function (k) { var t = s.topics[k]; return '<tr><th scope="row">' + esc(L(E.TOPICS[k])) + '</th><td><bdi dir="ltr">' + N(t.app) + ' / ' + N(t.appOf) + '</bdi></td><td>' + (t.left === t.handOf ? '<small>' + say('to mark', 'للتصحيح') + '</small>' : '<bdi dir="ltr">' + N(t.hand) + ' / ' + N(t.handOf) + '</bdi>' + (t.left ? ' <small>' + say(t.left + ' left', 'بقي ' + t.left) + '</small>' : '')) + '</td></tr>'; }).join('') + '</tbody></table></div></section>';
  }
  function review(id) {
    var run = store().runs[id]; if (!run || run.x) return { redirect: 'mathexam' }; if (!run.done) return { redirect: 'mathexam/run/' + id };
    var F = E.forms[run.f], s = score(run), who = 'me', diag = run.f === 'D';
    var qh = function (q) { return '<section class="xm-rq"><h3>' + say('Question ' + q.n, 'السؤال ' + q.n) + '</h3>' + (q.stem ? '<p class="xm-stem">' + rich(q.stem) + '</p>' : '') + (q.dia ? '<div class="xm-dw0">' + q.dia() + '</div>' : '') + q.parts.map(function (p) { return reviewPart(run, q, p, s); }).join('') + '</section>'; };
    return {
      html: '<div class="xm">' + top('mathexam', esc(L(F.name)), say('Handed in ', 'سُلّم في ') + esc(dateOf(run.done))) + '<main class="xm-w"><ul class="xm-how">' + honest(run).map(function (x) { return '<li>' + x + '</li>'; }).join('') + '<li>' + say('Done at home. No one checked the conditions.', 'أُنجز في البيت ولم يتحقق أحد من الظروف.') + '</li></ul>' +
        '<div id="xm-tot" aria-live="polite">' + totals(run, s) + '</div><div id="xm-top">' + topicList(run, s) + '</div>' + (run.v !== E.VER ? '<p class="xm-note"><b>' + say('The mark scheme has changed since this was handed in. The app gave ' + run.app + ' then.', 'تغيّر سلّم التصحيح منذ التسليم. منح التطبيق حينها ' + run.app + '.') + '</b></p>' : '') +
        (diag ? '' : '<fieldset class="xm-sec xm-who"><legend>' + say('Who is marking?', 'من يصحّح؟') + '</legend><button type="button" data-who="me" aria-pressed="true">' + say('Student (self-marking)', 'الطالب (تصحيح ذاتي)') + '</button><button type="button" data-who="grown" aria-pressed="false">' + say('Parent or teacher', 'والد أو معلم') + '</button><p class="xm-note">' + say('Go through the working line by line with the guide below. If the answer is right and nothing in the working is wrong, give the marks for working. One early slip should lose one mark, not every mark after it.', 'قارن خطوات الحل بسلّم التصحيح أدناه سطرًا بسطر. إذا كان الجواب النهائي صحيحًا وليس في الخطوات خطأ فدرجات الطريقة مستحقة عادة. والخطأ المبكر يُفقد درجة واحدة لا كل خطوة صحيحة بُنيت عليه.') + '</p></fieldset>') +
        '<section class="xm-sec"><h2>' + say('Every question', 'كل الأسئلة') + '</h2>' + F.qs.map(qh).join('') + '</section><p class="xm-own">' + esc(L(OWN)) + '</p></main></div>',
      mount: function (v) {
        function fresh() { s = score(run); $('#xm-tot', v).innerHTML = totals(run, s); $('#xm-top', v).innerHTML = topicList(run, s); }
        function saveIt() { run.u = Date.now(); A.saveNow(); fresh(); }
        $$('[data-who]', v).forEach(function (b) { b.onclick = function () { var set = function () { who = b.dataset.who; $$('[data-who]', v).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); }; if (b.dataset.who === 'grown') A.askGrown(set); else set(); }; });
        v.addEventListener('click', function (e) {
          var b = e.target.closest('button'), li = b && b.closest('.xm-mk'); if (!li) return; var key = li.dataset.key;
          if (b.dataset.v != null) { var was = run.m[key], val = +b.dataset.v; if (was && was.v === val && was.by === who) delete run.m[key]; else run.m[key] = { v: val, by: who, t: Date.now() }; saveIt(); var g = $('.xm-give', li); g.innerHTML = handHtml(run.m[key]); $('[data-v="' + val + '"]', g).focus(); }
          else if (b.dataset.dis != null) { run.dis[key] = { t: Date.now() }; saveIt(); $('.xm-dis', li).innerHTML = disHtml(run.dis[key]); }
          else if (b.dataset.z != null) A.askGrown(function () { run.dis[key] = { t: Date.now(), v: +b.dataset.z, by: 'grown' }; saveIt(); $('.xm-dis', li).innerHTML = disHtml(run.dis[key]); });
        });
      }
    };
  }

  /* ---------- on paper: A4 pages, each block measured at its true size so that nothing is cut ---------- */
  var PCSS = '.pp.xmp{font-size:11.5pt;font-weight:500;line-height:1.45;font-family:Quicksand,"Plex Arabic",sans-serif}.pp.xmp[dir=rtl]{font-family:"Plex Arabic",Quicksand,sans-serif}.xmp p{margin:0 0 2mm}.xmp-b{padding-bottom:4mm}.xmp .pp-b>.xmp-b:first-child .xmp-q{border-top:0;padding-top:0}.xmp-q{font-weight:700;font-size:12.5pt;border-top:.6pt solid #bdb4a2;padding-top:3mm}.xmp-p{display:grid;grid-template-columns:11mm minmax(0,1fr) auto;column-gap:2mm}.xmp-p>b{font-weight:700}.xmp-p>small{font-size:9.5pt;color:#55493a;white-space:nowrap}.xmp-a{display:flex;align-items:flex-end;justify-content:flex-end;gap:3mm;margin-top:2mm}.xmp-a u{display:inline-block;width:44mm;border-bottom:.8pt solid #1b1610;text-decoration:none;height:8mm}.xmp-a u.s{width:20mm}.xmp .pq-w{margin-top:1mm}.xmp-l i{display:block;height:8.5mm;border-bottom:.6pt solid #b5a88c}.xmp[dir=rtl] .xm-sol{list-style:arabic-indic}.xmp .xm-m{unicode-bidi:isolate}.xmp .xm-m.one{white-space:nowrap}.xmp .xm-eq{text-align:center;font-size:13.5pt;font-weight:700}.xmp .xm-fr{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.1;font-size:.84em;margin:0 .6mm}.xmp .xm-fr i{font-style:normal;padding:0 .6mm}.xmp .xm-fr i:first-child{border-bottom:.8pt solid}.xmp .xm-fr s{display:none}.xmp .xm-dw0{display:flex;justify-content:center;margin:1mm 0 2mm}.xmp .xm-d{direction:ltr;width:86mm;height:auto;display:block}.xmp .xm-ds,.xmp .xm-dd,.xmp .xm-dc,.xmp .xm-da,.xmp .xm-dw{stroke:#1b1610;stroke-width:1.4;fill:none}.xmp .xm-dw{stroke-width:3}.xmp .xm-dc{stroke-width:2.2}.xmp .xm-dd{stroke-dasharray:4 4;stroke-width:1.1}.xmp .xm-da{stroke-width:1}.xmp .xm-dg{stroke:#d9d2c2;stroke-width:.7}.xmp .xm-dg2{stroke:#a89a7e;stroke-width:.9}.xmp .xm-df{fill:#f6f2e8;stroke:#1b1610;stroke-width:1.4}.xmp .xm-df2{fill:#e5dcc6;stroke:#1b1610;stroke-width:1.2}.xmp .xm-dk{fill:#1b1610}.xmp .xm-dh{paint-order:stroke;stroke:#fff;stroke-width:3.5px}.xmp .xm-dt{fill:#1b1610;font-size:12px;font-weight:600}.xmp .xm-tab{border-collapse:collapse;margin:1mm auto 2mm}.xmp .xm-tab th,.xmp .xm-tab td{border:.7pt solid #8a7a5c;padding:1.4mm 4mm;text-align:center;font-weight:500}.xmp.sch{font-size:10pt}.xmp.sch .xmp-b{padding-bottom:2.5mm}.xmp-m{display:grid;grid-template-columns:19mm minmax(0,1fr) 28mm;gap:1mm 3mm;border-top:.5pt solid #ddd3bd;padding:1mm 0}.xmp-m b{font-weight:700}.xmp-m small{font-size:8.5pt;color:#55493a}.xmp .xm-sol{margin:1mm 0 1.5mm;padding-inline-start:6mm}.xmp-s{font-size:9.5pt;color:#3a3226}';
  function pages(title, note, blocks, code, o) {
    o = o || {}; var ar = A.ar(), p = A.P(), frame = function (body, i, n) {
      return '<section class="pp xmp' + (o.cls ? ' ' + o.cls : '') + '" dir="' + (ar ? 'rtl' : 'ltr') + '"><header class="pp-h"><div class="pp-ti"><small>' + say('Mathematics, ages about 14 to 16', 'الرياضيات، من 14 إلى 16 سنة تقريبًا') + '</small><b>' + esc(title) + '</b></div>' + (o.score && i === 0 ? '<div class="pp-who"><span>' + say('Name', 'الاسم') + '<u>' + esc(p ? p.name : '') + '</u></span><span>' + say('Date', 'التاريخ') + '<u></u></span><span class="pp-sc">' + say('Marks', 'الدرجة') + '<u>/ ' + N(o.score) + '</u></span></div>' : '') + '</header>' + (i === 0 ? '<div class="pp-n">' + note + '</div>' : '') + '<div class="pp-b">' + body + '</div><footer class="pp-f"><span>' + say('Miftāḥ', 'مفتاح') + ' · ' + esc(code) + '</span><span>' + say('Miftāḥ’s own practice. Not from an exam board.', 'تدريب من إعداد مفتاح، وليس من جهة امتحانات.') + '</span><span>' + (n ? N(i + 1) + ' / ' + N(n) : '') + '</span></footer></section>';
    };
    var host = document.createElement('div'), sizes = null, first = 0, rest = 0, MM = 96 / 25.4;
    host.style.cssText = 'position:absolute;left:-40000px;top:0;visibility:hidden;pointer-events:none';
    if (host.attachShadow) { document.body.appendChild(host); try {
      var root = host.attachShadow({ mode: 'open' }); root.innerHTML = '<style>' + window.Print.CSS.replace(/@page\{[^}]*\}/, '') + PCSS + '.pp{width:210mm!important;height:297mm!important;padding:11mm!important}</style>' + frame('<div>' + blocks.map(function (b) { return '<div class="xmp-b">' + b + '</div>'; }).join('') + '</div>', 0, 9) + frame('', 1, 9);
      var b0 = root.querySelectorAll('.pp-b'); first = b0[0].getBoundingClientRect().height / MM; rest = b0[1].getBoundingClientRect().height / MM; sizes = $$('.xmp-b', root).map(function (b) { return b.getBoundingClientRect().height / MM; });
    } catch (e) { sizes = null; } host.remove(); }
    if (!sizes || !(first > 50)) { sizes = blocks.map(function () { return 60; }); first = rest = 235; }
    var out = [], cur = [], used = 0; sizes.forEach(function (h, i) { var room = (out.length ? rest : first) - 1; if (cur.length && used + h > room) { out.push(cur); cur = []; used = 0; } cur.push(i); used += h; }); if (cur.length) out.push(cur);
    return { n: out.length, html: '<style>' + PCSS + '</style>' + out.map(function (ix, i) { return frame(ix.map(function (k) { return '<div class="xmp-b">' + blocks[k] + '</div>'; }).join(''), i, out.length); }).join(''), over: sizes.filter(function (h) { return h > rest; }).length };
  }
  function qHead(q) { return '<div class="xmp-q">' + (q.stem ? N(q.n) : '') + '</div>' + (q.stem ? '<p>' + rich(q.stem) + '</p>' : '') + (q.dia ? '<div class="xm-dw0">' + q.dia() + '</div>' : ''); }
  function paperOf(form) {
    var F = E.forms[form], blocks = [];
    F.qs.forEach(function (q) { q.parts.forEach(function (p, i) {
      var l = letter(q, p), hand = p.m.filter(function (m) { return m.by === 'hand'; }).length, mm = p.why ? 17 + 8.5 * hand : hand ? 12 + 11 * hand : 0; 
      blocks.push((i ? '' : qHead(q)) + '<div class="xmp-p"><b>' + (l ? N(q.n) + ' ' + esc(l) : q.stem ? '' : N(q.n)) + '</b><div>' + ask(p) + '</div><small>[' + esc(marks(p.n)) + ']</small></div>' + (p.why ? '<div class="xmp-l">' + new Array(3 + hand).join('<i></i>') + '</div>' : mm ? '<div class="pq-w sq" style="height:' + mm + 'mm"></div>' : '') +
        p.f.map(function (f) { var u = '<u' + (f.k === 'set' || f.k === 'std' ? ' class="s"' : '') + '></u>'; return '<div class="xmp-a"' + (f.lab && f.lab[0][0] === '{' ? ' dir="ltr"' : '') + '>' + (f.lab ? '<span>' + rich(f.lab) + '</span>' : '') + (f.k === 'set' ? u + '<span>' + say('or', 'أو') + '</span>' + u : f.k === 'std' ? '<bdi dir="ltr" class="xmp-a">' + u + '<span>' + math('× 10') + '</span>' + u + '</bdi>' : u) + (f.u ? '<span>' + esc(L(f.u)) + '</span>' : '') + '</div>'; }).join(''));
    }); });
    return pages(L(F.name), say('10 questions, 40 marks, about 45 minutes. You may use a calculator. Show your working: more than half the marks are for working and reasons.', '10 أسئلة، 40 درجة، نحو 45 دقيقة. يمكنك استعمال الآلة الحاسبة. اكتب خطوات الحل: أكثر من نصف الدرجات للخطوات والتعليل.'), blocks, 'M-' + form + E.VER, { score: F.marks });
  }
  function schemeOf(form) {
    var F = E.forms[form], blocks = [];
    F.qs.forEach(function (q) { q.parts.forEach(function (p) { var l = letter(q, p), k = C.skill(p.slip.s);
      blocks.push('<div class="xmp-q">' + N(q.n) + (l ? ' ' + esc(l) : '') + ' <small>[' + esc(marks(p.n)) + ']</small></div>' + p.m.map(function (m) { return '<div class="xmp-m"><b>' + esc(L(KIND[m.k])) + '</b><span>' + rich(m.t) + (m.ft ? '<br><small>' + rich(m.ft.t) + '</small>' : '') + '</span><small>' + (m.by === 'app' ? say('final answer', 'جواب نهائي') : say('needs judgement', 'يحتاج إلى تقدير')) + '</small></div>'; }).join('') + '<ol class="xm-sol">' + p.sol.map(function (x) { return '<li>' + rich(x) + '</li>'; }).join('') + '</ol><div class="xmp-s">' + (p.ok ? rich(p.ok) + '<br>' : '') + '<b>' + say('Common slip: ', 'خطأ شائع: ') + '</b>' + rich(p.slip.w) + ' ' + rich(p.slip.fix) + (k ? ' <b>' + say('Lesson: ', 'الدرس: ') + '</b>' + esc(N(L(k.title))) : '') + '</div>');
    }); });
    return pages(L(F.name) + ': ' + L(['mark scheme', 'سلّم التصحيح']), say('One mark a line. Give marks for good working even if a later number is wrong. If the final answer is right and nothing in the working is wrong, give the marks for working. No outside examiner has checked this marking, so use it as a guide.', 'درجة واحدة لكل سطر. امنح درجات الطريقة حتى لو أخطأ الطالب في عدد لاحق. إذا كان الجواب النهائي صحيحًا وليس في الخطوات خطأ فدرجات الطريقة مستحقة عادة. هذه الدرجات مبدئية لم يراجعها مصحّح خارجي.'), blocks, 'M-' + form + E.VER, { cls: 'sch' });
  }
  function printPaper(form) { window.Print.send(paperOf(form).html, 'Miftah maths ' + form); }
  function printScheme(form) { window.Print.send(schemeOf(form).html, 'Miftah maths ' + form + ' scheme'); }
  A.MathExam.paperOf = paperOf; A.MathExam.schemeOf = schemeOf;

  A.V.mathexam = function (args) {
    if (!A.P()) return { redirect: 'home' };
    d0();
    return args[0] === 'start' ? start(args[1]) : args[0] === 'run' ? sit(args[1]) : args[0] === 'review' ? review(args[1]) : home();
  };
})();
