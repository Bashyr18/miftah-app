/* The student's tools, second pass: fewer sentences, more structure. Study hub, cards, papers against a real clock, a record worth reading. */
(function () {
  'use strict';
  var A = window.A, C = window.C, M = window.M, Flow = window.Flow, Hifz = window.Hifz, Fx = window.Fx, Player = window.Player, Chart = window.Chart;
  var $ = A.$, $$ = A.$$, esc = A.esc, L = A.L, DAY = 864e5, N = function (x) { return A.num(x); };
  var PLUS = '<svg class="ic" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>';
  var teen = function () { return A.P() && A.stage() >= 3; };
  var TN = A.Teen, nav = TN.nav, head = TN.head, daysTo = TN.daysTo, count = TN.count, when = TN.when, photo = TN.photo, link = TN.link;
  function fmtDay(iso) { return new Date(iso + 'T12:00:00').toLocaleDateString(A.ar() ? 'ar-u-nu-arab' : 'en-GB', { weekday: 'short', day: 'numeric', month: 'long' }); }
  function words(t) { return (t || '').trim().split(/\s+/).filter(Boolean).length; }
  function forgedIn(room) { var d = A.D(), out = []; C.rooms[room].units.forEach(function (u) { u.skills.forEach(function (s) { if (d.keys[s.id] && d.keys[s.id].forged && s.review) out.push(s); }); }); return out; }
  function flashDue() { var c = A.D().cards || [], t = A.now().getTime(); return c.filter(function (x) { return (x.next || 0) <= t; }); }
  function twoTap(b, fn) {
    var orig = b.querySelector('span') ? b.querySelector('span').textContent : null, timer = 0;
    b.onclick = function () {
      if (b.dataset.arm !== '1') {
        b.dataset.arm = '1'; b.classList.add('armed');
        if (orig) b.querySelector('span').textContent = L(['Tap again', 'انقر مجددًا']);
        clearTimeout(timer);
        timer = setTimeout(function () { b.dataset.arm = ''; b.classList.remove('armed'); if (orig && b.querySelector('span')) b.querySelector('span').textContent = orig; }, 3500);
        return;
      }
      clearTimeout(timer); fn();
    };
  }

  /* ---------- plain words from twelve up ---------- */
  var info0 = A.stopInfo;
  A.stopInfo = function (st) {
    var r = info0(st); if (!teen()) return r;
    if (st.t === 'review') return Object.assign({}, r, { title: ['Review', 'مراجعة'], sub: ['Due for review today', 'دروس حان موعد مراجعتها اليوم'] });
    if (st.t === 'hifz') return Object.assign({}, r, { title: ['Qurʾān', 'القرآن'] });
    if (st.t === 'check') return Object.assign({}, r, { title: ['Unit test', 'اختبار الوحدة'] });
    if (st.t === 'move') return Object.assign({}, r, { title: ['Short break', 'استراحة قصيرة'], sub: ['Take a minute away from the screen', 'خذ دقيقة بعيدًا عن الشاشة'] });
    return r;
  };
  /* ---------- study hub: the exam that is coming, the ways to practise, then the week ---------- */
  A.V.study = function () {
    if (!A.P()) return { redirect: 'home' };
    var p = A.P(), d = A.D(), wk = d.weekly || {}, exams = (p.exams || []).slice().sort(function (x, y) { return x.date < y.date ? -1 : 1; }), books = d.books || [], work = d.work || [];
    var nextExam = exams.filter(function (e) { return daysTo(e.date) >= 0; })[0], near = nextExam && daysTo(nextExam.date) <= 56 && A.stage() >= 3;
    var sec = function (id, t, add, body, empty) { return '<section class="t-sec" id="' + id + '"><div class="t-h"><h2>' + esc(L(t)) + '</h2>' + (add ? '<button class="btn sec sm" data-a="' + add[0] + '">' + PLUS + '<span>' + esc(L(add[1])) + '</span></button>' : '') + '</div>' + (body || '<p class="t-none">' + esc(L(empty)) + '</p>') + '</section>'; };
    function examRow(e, i) {
      var left = daysTo(e.date), top = e === nextExam;
      return '<div class="t-ex' + (top ? ' top featured-exam' : '') + (left < 0 ? ' past' : '') + '"><span class="grow"><b dir="auto">' + esc(e.title) + '</b><small>' + esc(fmtDay(e.date)) + '</small></span>' + (top ? '' : '<span class="t-ex-n">' + esc(left >= 0 ? when(left) : L(['past', 'انتهى'])) + '</span>') + '<button class="ibtn" data-ex-del="' + i + '" aria-label="' + esc(L(['Remove', 'حذف']) + ' ' + e.title) + '">' + A.icon('close', 16) + '</button></div>';
    }
    var ex = exams.map(function (e, i) { return e === nextExam ? '' : examRow(e, i); }).join('');
    var desk = '', note = '';
    if (near) note = '<p class="t-fine">' + esc(L(['You have an exam coming, so your plan has more review and fewer new lessons.', 'مع اقتراب الاختبار، تعطي خطتك اليومية الأولوية للمراجعة على الدروس الجديدة.'])) + '</p>';
    if (nextExam) {
      var days = daysTo(nextExam.date), label = days > 1 ? count(days, TN.DAY).split(' ') : [when(days)];
      desk = '<section class="study-desk"><div class="study-days"><b>' + esc(label[0]) + '</b>' +
        (label[1] ? '<small>' + esc(label[1]) + '</small>' : '') + '</div><div class="study-slot"><h2 class="study-eyebrow">' +
        esc(L(['Next exam', 'الاختبار القادم'])) + '</h2>' + examRow(nextExam, exams.indexOf(nextExam)) + note +
        '</div><div class="study-act"><button class="btn sec sm" data-a="x-add">' + PLUS + '<span>' +
        esc(L(['Add an exam', 'أضف اختبارًا'])) + '</span></button></div></section>';
    }
    var bk = books.map(function (b, i) { return '<button class="t-bk" data-a="b-edit" data-i="' + i + '"><span class="grow"><b dir="auto">' + esc(b.title) + '</b>' + (b.of && Chart ? Chart.steps(b.at || 0, b.of, { cls: 't-bk-ch' }) : '') + '</span><span class="num">' + esc(b.of ? L(['page ' + (b.at || 0) + ' of ' + b.of, 'صفحة ' + N(b.at || 0) + ' من ' + N(b.of)]) : L(['page ', 'صفحة ']) + N(b.at || 0)) + '</span></button>'; }).join('');
    var due = flashDue().length, cards = (d.cards || []).length, lastW = work.map(function (w, i) { return { w: w, i: i }; }).filter(function (x) { return !x.w.self; }).sort(function (x, y) { return (y.w.t || 0) - (x.w.t || 0); })[0], pages = window.Book && Book.list ? Book.list(p.id).length : 0;
    var X = window.ExamMath, mx = A.MathExam && X && ['D', 'A', 'B'].filter(function (k) { return A.MathExam.open(k); })[0];
    var tools = '<div class="t-links">' +
      link('#/flash', 'keys', ['Flashcards', 'البطاقات التعليمية'], cards ? L([(due ? due + ' due' : 'All caught up') + ' · ' + cards + ' total', (due ? N(due) + ' مستحقة' : 'أنجزت المستحق') + ' · المجموع ' + N(cards)]) : L(['Make your own cards and test yourself', 'اصنع بطاقاتك الخاصة للاستذكار النشط']), due ? '<i class="t-n">' + N(due) + '</i>' : '') +
      link('#/write', 'pen', ['Essays', 'المقالات'], lastW ? lastW.w.title : L(['Plan it, write it, check it', 'خطط لكتابتك واكتبها وراجعها بنفسك'])) +
      (A.age(p) >= 14 || A.stage() >= 4 ? link('#/mathexam', 'target', ['Maths papers', 'أوراق الرياضيات'], mx ? L(['In progress: ', 'قيد الإنجاز: ']) + L(X.forms[mx].name) : L(['Quick topic check and two full practice papers', 'فحص سريع للموضوعات وورقتا تدريب كاملتان'])) : '') +
      link('#/book', 'book', ['My workbook', 'دفتري'], pages ? count(pages, ['saved page', 'saved pages', 'صفحة واحدة محفوظة', 'صفحتان محفوظتان', 'صفحات محفوظة', 'صفحة محفوظة']) : L(['Write, draw and work things out by hand', 'اكتب وارسم وحلّ المسائل بيدك'])) +
      link('#/lab', 'sparkle', ['The Lab', 'المختبر'], L(['Experiments to try on screen', 'تجارب ومحاكاة تفاعلية لموادك'])) + '</div>';
    var papers = C.order.filter(function (r) { return r !== 'quran' && forgedIn(r).length >= 4; }).map(function (r) {
      var last = (d.papers || []).filter(function (x) { return x.r === r; }).slice(-1)[0];
      return '<a class="t-pap" href="#/paper/' + r + '">' + photo(r) + '<span class="grow"><b>' + esc(L(C.rooms[r].name)) + '</b><small>' + (last ? esc(L(['Last score: ', 'آخر نتيجة: '])) + N(last.p) + '%' : esc(L(['Not taken yet', 'لم تتقدم له بعد']))) + '</small></span></a>';
    }).join('');
    return {
      html: head(L(['Study', 'الدراسة']), '', A.stage() >= 3 ? null : ['home', ['Today', 'اليوم']]) +
        '<div class="tw t-page t-study">' + desk + '<div class="t-two"><div>' +
        (desk && !ex ? '' : sec('study-exams', ['Exams', 'الاختبارات'], desk ? null : ['x-add', ['Add an exam', 'أضف اختبارًا']], ex, ['Add the date, and your plan will give you more review as the exam gets closer.', 'أضف موعد اختبار فتبدأ خطتك اليومية بالتركيز على المراجعة كلما اقترب.'])) +
        sec('study-tools', ['Study tools', 'أدوات الدراسة'], null, tools) + '</div><div>' +
        sec('study-papers', ['Timed papers', 'اختبارات موقوتة'], null, papers ? '<p class="t-fine first">' + esc(L(['Up to 15 mixed questions in 20 minutes, with no hints.', 'حتى ١٥ سؤالًا متنوعًا في ٢٠ دقيقة، بلا تلميحات.'])) + '</p><div class="t-paps">' + papers + '</div>' : '', ['Finish four lessons in a subject to open its timed paper.', 'يُفتح الاختبار الموقوت لأي مادة بعد إكمال أربعة دروس فيها.']) +
        sec('study-books', ['Books', 'الكتب'], ['b-add', ['Add a book', 'أضف كتابًا']], bk, ['Keep your place in the real books you are reading.', 'سجّل موضعك في الكتب الورقية التي تقرؤها.']) +
        sec('study-notes', ['This week', 'هذا الأسبوع'], null, '<label class="t-lab" for="t-goal">' + esc(L(['One goal for this week', 'هدف واحد لهذا الأسبوع'])) + '</label><input class="tin" id="t-goal" maxlength="80" dir="auto" value="' + esc(wk.goal || '') + '"><label class="t-lab" for="t-rev">' + esc(L(['How the week went', 'كيف مضى الأسبوع؟'])) + '</label><textarea class="tin" id="t-rev" rows="3" dir="auto">' + esc(wk.review || '') + '</textarea>') +
        '</div></div></div>' + (A.stage() >= 3 ? nav('study') : ''),
      mount: function (v) {
        var save = function () { var dd = A.D(); dd.weekly = { goal: $('#t-goal', v).value.trim(), review: $('#t-rev', v).value.trim(), t: A.now().getTime() }; A.save(); };
        $('#t-goal', v).oninput = save; $('#t-rev', v).oninput = save;
        $$('[data-ex-del]', v).forEach(function (b) { twoTap(b, function () { var p0 = A.P(), s0 = (p0.exams || []).slice().sort(function (x, y) { return x.date < y.date ? -1 : 1; }), ex0 = s0[+b.dataset.exDel]; p0.exams = (p0.exams || []).filter(function (x) { return x !== ex0; }); A.saveNow(); A.rerender(); }); });
      }
    };
  };
  A.acts['x-add'] = function () {
    A.sheet(L(['Add an exam', 'أضف اختبارًا']), '<div class="ed"><input class="tin" id="x-t" placeholder="' + esc(L(['Exam name', 'اسم الاختبار'])) + '"><input class="tin" id="x-d" type="date" aria-label="' + esc(L(['Date', 'التاريخ'])) + '"><button class="btn pri wide" id="x-go">' + esc(L(['Add', 'إضافة'])) + '</button></div>', function (sh) {
      $('#x-go', sh).onclick = function () { var t = $('#x-t', sh).value.trim(), dt = $('#x-d', sh).value; if (!t) { A.need($('#x-t', sh), L(['Write its name first', 'اكتب اسمه أولًا'])); return; } if (!dt) { Fx.shake($('#x-d', sh).nextSibling || $('#x-d', sh)); A.toast(L(['Choose the date', 'اختر التاريخ']), 'hint'); return; } var p = A.P(); p.exams = (p.exams || []).concat([{ title: t, date: dt }]); A.saveNow(); A.closeSheet(); A.rerender(); };
    });
  };
  A.acts['b-add'] = function () {
    A.sheet(L(['Add a book', 'أضف كتابًا']), '<div class="ed"><input class="tin" id="b-t" placeholder="' + esc(L(['Book title', 'عنوان الكتاب'])) + '"><input class="tin" id="b-p" type="number" inputmode="numeric" min="1" placeholder="' + esc(L(['Total pages (optional)', 'عدد الصفحات (اختياري)'])) + '"><button class="btn pri wide" id="b-go">' + esc(L(['Add', 'إضافة'])) + '</button></div>', function (sh) {
      $('#b-go', sh).onclick = function () { var t = $('#b-t', sh).value.trim(); if (!t) { A.need($('#b-t', sh), L(['Write its title first', 'اكتب عنوانه أولًا'])); return; } var d = A.D(); d.books = (d.books || []).concat([{ title: t, of: +$('#b-p', sh).value || 0, at: 0 }]); A.saveNow(); A.closeSheet(); A.rerender(); };
    });
  };
  A.acts['b-edit'] = function (t) {
    var i = +t.dataset.i, b = A.D().books[i]; if (!b) return;
    A.sheet(b.title, '<div class="ed"><div class="stepr"><button class="ibtn big" id="b-m" aria-label="' + esc(L(['Back 10 pages', 'رجوع ١٠ صفحات'])) + '">−</button><input class="tin" id="b-at" type="number" inputmode="numeric" value="' + (b.at || 0) + '" aria-label="' + esc(L(['Page', 'الصفحة'])) + '"><button class="ibtn big" id="b-u" aria-label="' + esc(L(['Forward 10 pages', 'تقدم ١٠ صفحات'])) + '">+</button></div><div class="trow"><button class="btn pri" id="b-s">' + esc(L(['Save', 'حفظ'])) + '</button><button class="btn sec" id="b-x">' + A.icon('trash', 18) + '<span>' + esc(L(['Delete', 'حذف'])) + '</span></button></div></div>', function (sh) {
      var inp = $('#b-at', sh), bump = function (n) { inp.value = Math.max(0, Math.min(b.of || 1e6, (+inp.value || 0) + n)); };
      $('#b-m', sh).onclick = function () { bump(-10); }; $('#b-u', sh).onclick = function () { bump(10); };
      $('#b-s', sh).onclick = function () { b.at = Math.max(0, Math.min(b.of || 1e6, +inp.value || 0)); A.saveNow(); A.closeSheet(); A.rerender(); };
      twoTap($('#b-x', sh), function () { A.D().books.splice(i, 1); A.saveNow(); A.closeSheet(); A.rerender(); });
    });
  };
  /* ---------- flashcards ---------- */
  var MAX_CARD_BYTES = 2 * 1024 * 1024;
  function csvCell(s) {
    var v = String(s || '').replace(/\r\n/g, '\n');
    return /[",\r\n\u060C]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v;
  }
  function splitDelim(line, delim, allowArComma) {
    var out = [], cur = '', inQ = false;
    for (var i = 0; i < line.length; i++) {
      var ch = line.charAt(i);
      if (inQ) { if (ch === '"' && line.charAt(i + 1) === '"') { cur += '"'; i++; } else if (ch === '"') inQ = false; else cur += ch; }
      else if (ch === '"') inQ = true;
      else if (ch === delim || (allowArComma && ch === '،')) { out.push(cur.trim()); cur = ''; }
      else cur += ch;
    }
    out.push(cur.trim());
    return out;
  }
  function parseCsvRecords(raw) {
    var rows = [], row = [], cur = '', inQ = false;
    for (var i = 0; i < raw.length; i++) {
      var ch = raw.charAt(i);
      if (inQ) {
        if (ch === '"' && raw.charAt(i + 1) === '"') { cur += '"'; i++; }
        else if (ch === '"') inQ = false;
        else cur += ch;
      } else if (ch === '"') { inQ = true; }
      else if (ch === ',') { row.push(cur.trim()); cur = ''; }
      else if (ch === '\r' || ch === '\n') {
        if (ch === '\r' && raw.charAt(i + 1) === '\n') i++;
        row.push(cur.trim()); cur = '';
        if (row.some(Boolean)) rows.push(row);
        row = [];
      } else { cur += ch; }
    }
    row.push(cur.trim());
    if (row.some(Boolean)) rows.push(row);
    return rows;
  }
  function findUnquoted(line, ch) {
    var inQ = false;
    for (var i = 0; i < line.length; i++) {
      var c = line.charAt(i);
      if (inQ) { if (c === '"' && line.charAt(i + 1) === '"') i++; else if (c === '"') inQ = false; }
      else if (c === '"') inQ = true;
      else if (c === ch) return i;
    }
    return -1;
  }
  function cardKey(c) {
    return String(c.f || '').trim().toLowerCase() + '\u0000' + String(c.b || '').trim().toLowerCase() + '\u0000' + String(c.deck || '').trim().toLowerCase();
  }
  A.Cards = {
    parse: function (text, defaultDeck) {
      var raw = String(text || '').replace(/^\uFEFF/, '');
      if (raw.length > MAX_CARD_BYTES) return { tooLarge: true, items: [] };
      var out = [], def = String(defaultDeck || '').trim();
      var lead = raw.match(/^\s*#\s*miftah-cards-v1\s*(?:\r?\n|$)/i);
      if (lead) {
        parseCsvRecords(raw.slice(lead[0].length)).forEach(function (cols) {
          if (cols.length >= 2 && cols[0] && cols[1]) out.push({ f: cols[0], b: cols[1], deck: (cols[2] || def || '').trim() });
        });
        return out;
      }
      var lines = raw.split(/\r?\n/), firstData = true;
      lines.forEach(function (line0) {
        var line = line0.trim(); if (!line || line.charAt(0) === '#') return;
        var cols, tabAt = findUnquoted(line, '\t'), eqAt = findUnquoted(line, '='), cAt = findUnquoted(line, ','), acAt = findUnquoted(line, '،');
        var commaAt = cAt >= 0 && acAt >= 0 ? Math.min(cAt, acAt) : Math.max(cAt, acAt);
        if (tabAt >= 0) cols = splitDelim(line, '\t', false);
        else if (line.charAt(0) === '"' || (commaAt >= 0 && (eqAt < 0 || commaAt < eqAt))) cols = splitDelim(line, ',', true);
        else if (eqAt >= 0) cols = [line.slice(0, eqAt).trim(), line.slice(eqAt + 1).trim()];
        else if (commaAt >= 0) cols = splitDelim(line, ',', true);
        else return;
        if (cols.length < 2 || !cols[0] || !cols[1]) return;
        if (firstData) {
          firstData = false;
          if (/^(front|question|term|السؤال|المصطلح)$/i.test(cols[0]) && /^(back|answer|meaning|definition|الجواب|المعنى)$/i.test(cols[1])) return;
        }
        out.push({ f: cols[0], b: cols[1], deck: (cols[2] || def || '').trim() });
      });
      return out;
    },
    text: function (cards) {
      var rows = (cards || []).map(function (c) { return csvCell(c.f) + ',' + csvCell(c.b) + ',' + csvCell(c.deck || ''); });
      return '# miftah-cards-v1\n' + rows.join('\n') + (rows.length ? '\n' : '');
    },
    importText: function (text, defaultDeck) {
      var parsed = A.Cards.parse(text, defaultDeck);
      if (parsed && parsed.tooLarge) return { added: 0, skipped: 0, tooLarge: true };
      var items = parsed || [], d = A.D(), existing = d.cards || [], seen = Object.create(null), added = 0, skipped = 0;
      existing.forEach(function (c) { seen[cardKey(c)] = 1; });
      items.forEach(function (c) {
        var k = cardKey(c);
        if (seen[k]) { skipped++; return; }
        seen[k] = 1; existing.push({ f: c.f, b: c.b, deck: c.deck, next: 0, gap: 0 }); added++;
      });
      d.cards = existing;
      if (added) A.saveNow();
      return { added: added, skipped: skipped };
    }
  };
  function gaps(c) { return [.01, Math.max(1, (c.gap || 1) * 1.2), Math.min(180, Math.max(1, (c.gap || .5) * 2.4))]; }
  function gapTxt(g) { return esc(g < 1 ? L(['in 15 min', 'بعد ١٥ د']) : when(Math.round(g))); }
  /* the two sides of a card */
  function face(c, back) { return back ? '<small dir="auto">' + esc(c.f) + '</small><span dir="auto">' + esc(c.b) + '</span>' : (c.deck ? '<small dir="auto">' + esc(c.deck) + '</small>' : '') + '<span dir="auto">' + esc(c.f) + '</span>'; }
  var flashSession;
  A.V.flash = function () {
    if (!A.P()) return { redirect: 'home' };
    var pid = A.P().id, cards = A.D().cards || [], due = flashDue();
    if (!flashSession || flashSession.pid !== pid) flashSession = { pid: pid, reviewed: new Set() };
    var session = flashSession;
    var queue = (session.early ? cards : due).filter(function (card) { return !session.reviewed.has(card); });
    var c = session.card = queue[0], gp = c && gaps(c), reviewed = session.reviewed.size;
    var total = reviewed + queue.length;
    var list = cards.map(function (x, i) { var far = ((x.next || 0) - A.now().getTime()) / DAY, left = far <= 0 ? -1 : Math.round(far); return '<div class="t-cd"><span class="grow"><b dir="auto">' + esc(x.f) + '</b><small dir="auto">' + esc(x.deck || '') + '</small></span><span class="num' + (left < 0 ? ' low' : '') + '">' + esc(left < 0 ? L(['due', 'مستحقة']) : when(left)) + '</span><button class="ibtn" data-del="' + i + '" aria-label="' + esc(L(['Delete', 'حذف']) + ' ' + x.f) + '">' + A.icon('close', 16) + '</button></div>'; }).join('');
    var stage = c ? '<button class="tflash" data-a="t-flip" id="t-card" aria-pressed="false">' + face(c, false) + '</button>' : (cards.length ? '<div class="tflash idle"><span>' + esc(L(['All caught up for now', 'أنجزت كل البطاقات المستحقة الآن'])) + '</span><button class="btn sec" data-a="c-early">' + esc(L(['Practise early', 'راجع مبكرًا'])) + '</button></div>' : '<div class="tflash idle"><span>' + esc(L(['Put a question on the front and the answer on the back. Cards come back right before you forget them.', 'ضع سؤالًا على الوجه الأول وجوابه على الثاني، وستعود البطاقات قبل أن تنساها.'])) + '</span><button class="btn pri" data-a="c-add">' + esc(L(['Create your first card', 'أنشئ أول بطاقة'])) + '</button></div>');
    var ratings = c ? '<div class="t-under"><button class="btn pri wide" id="t-show" data-a="t-flip">' + esc(L(['Show answer', 'أظهر الجواب'])) + '</button><div class="grades" id="t-grade" hidden><button data-a="t-grade" data-g="0"><b>' + esc(L(['Again', 'أعد'])) + '</b><small>' + gapTxt(gp[0]) + '</small></button><button data-a="t-grade" data-g="1"><b>' + esc(L(['Hard', 'صعبة'])) + '</b><small>' + gapTxt(gp[1]) + '</small></button><button class="on" data-a="t-grade" data-g="2"><b>' + esc(L(['Got it', 'عرفتها'])) + '</b><small>' + gapTxt(gp[2]) + '</small></button></div><p class="flash-keys">' + esc(L(['Press Space to flip the card, then 1, 2, or 3 to rate it.', 'اضغط المسافة لقلب البطاقة، ثم ١ أو ٢ أو ٣ لتقييمها.'])) + '</p></div>' : '';
    function keys(e) {
      if (e.defaultPrevented || e.repeat || e.ctrlKey || e.altKey || e.metaKey || e.shiftKey || e.isComposing || $('.sheet.on, .dk-pal') ||
          e.target.closest && e.target.closest('a, input, textarea, select, [contenteditable], [role="button"]')) return;
      var rating = /^[1-3١-٣]$/.test(e.key) ? ('123١٢٣'.indexOf(e.key) % 3) : -1;
      var button = e.key === ' ' && !document.activeElement.closest('button') ? $('#t-card') :
        rating >= 0 && $('#t-grade:not([hidden]) [data-g="' + rating + '"]');
      if (button) { e.preventDefault(); e.stopPropagation(); button.click(); }
    }
    return {
      html: head(L(['Flashcards', 'البطاقات التعليمية']), '', ['study', ['Study', 'الدراسة']], '<button class="btn sec sm t-add" data-a="c-add">' + PLUS + '<span>' + esc(L(['New card', 'بطاقة جديدة'])) + '</span></button>') +
        '<div class="tw t-page flash-workspace">' + (total ? '<div class="flash-progress"><span>' + esc(L([reviewed + ' of ' + total + ' reviewed', 'راجعت ' + N(reviewed) + ' من ' + N(total)])) + '</span>' + (Chart ? Chart.segs(reviewed, total) : '') + '</div>' : '') +
        '<div class="flash-stage">' + stage + ratings + '</div>' +
        '<section class="t-sec"><div class="t-h"><h2>' + esc(L(['Your cards', 'بطاقاتك'])) + '</h2>' + (cards.length ? '<small>' + N(cards.length) + '</small>' : '') + '</div>' + (list || '<p class="t-none">' + esc(L(['Cards you create or import will appear here.', 'ستظهر هنا البطاقات التي تنشئها أو تستوردها.'])) + '</p>') +
        '<div class="fl-acts"><button class="btn sec sm" data-a="c-imp">' + A.icon('download', 16) + '<span>' + esc(L(['Import cards', 'استيراد بطاقات'])) + '</span></button>' + (cards.length ? '<button class="btn sec sm" data-a="c-exp">' + esc(L(['Export cards', 'تصدير البطاقات'])) + '</button>' : '') + '</div></section></div>',
      mount: function (v) {
        $$('[data-del]', v).forEach(function (b) { twoTap(b, function () { var card = A.D().cards.splice(+b.dataset.del, 1)[0]; session.reviewed.delete(card); A.saveNow(); A.rerender(); }); });
        document.addEventListener('keydown', keys, true);
      },
      unmount: function () {
        document.removeEventListener('keydown', keys, true);
        if (A.route() !== 'flash') flashSession = null;
      }
    };
  };
  A.acts['t-flip'] = function () {
    var card = flashSession && flashSession.card, stage = $('#t-card'), grades = $('#t-grade');
    if (!card || !stage || !grades) return;
    grades.hidden = !grades.hidden;
    stage.setAttribute('aria-pressed', String(!grades.hidden));
    stage.innerHTML = face(card, !grades.hidden);
    var show = $('#t-show'); if (show) show.hidden = !grades.hidden;
  };
  A.acts['t-grade'] = function (t) {
    var card = flashSession && flashSession.card, grade = +t.dataset.g;
    var grades = $('#t-grade');
    if (!card || !grades || grades.hidden || ![0, 1, 2].includes(grade)) return;
    card.gap = gaps(card)[grade];
    card.next = A.now().getTime() + card.gap * DAY;
    flashSession.reviewed.add(card);
    A.saveNow(); A.rerender();
  };
  A.acts['c-early'] = function () {
    if (!flashSession) return;
    flashSession.early = true;
    flashSession.reviewed.clear();
    A.rerender();
  };
  A.acts['c-add'] = function () {
    A.sheet(L(['New card', 'بطاقة جديدة']), '<div class="ed"><textarea class="tin" id="t-f" rows="2" placeholder="' + esc(L(['Front (question or prompt)', 'الوجه الأول (السؤال أو المصطلح)'])) + '"></textarea><textarea class="tin" id="t-b" rows="2" placeholder="' + esc(L(['Back (answer)', 'الوجه الثاني (الجواب)'])) + '"></textarea><input class="tin" id="t-dk" placeholder="' + esc(L(['Subject or deck (optional)', 'المادة أو المجموعة (اختياري)'])) + '"><button class="btn pri wide" id="c-go">' + esc(L(['Add card', 'إضافة البطاقة'])) + '</button></div>', function (sh) {
      var f = $('#t-f', sh), b = $('#t-b', sh); setTimeout(function () { f.focus(); }, 220);
      $('#c-go', sh).onclick = function () { if (!f.value.trim()) { A.need(f, L(['Write the question first', 'اكتب السؤال أولًا'])); return; } if (!b.value.trim()) { A.need(b, L(['Write the answer too', 'اكتب الإجابة أيضًا'])); return; } var d = A.D(); d.cards = (d.cards || []).concat([{ f: f.value.trim(), b: b.value.trim(), deck: $('#t-dk', sh).value.trim(), next: 0, gap: 0 }]); A.saveNow(); f.value = ''; b.value = ''; f.focus(); A.__cardsDirty = true; A.toast(L(['Added', 'أُضيفت']), 'ok'); };
    });
  };
  A.acts['c-imp'] = function () {
    A.sheet(L(['Import cards', 'استيراد بطاقات']), '<div class="ed"><p class="bk-help">' + esc(L(['Write one card on each line: question = answer. A spreadsheet file (.csv) works too: front, back, subject.', 'أدخل بطاقة في كل سطر: سؤال = جواب، أو مفصولة بمسافة جدولة، أو CSV (السؤال، الجواب، المادة).'])) + '</p><button class="btn sec wide" id="ci-fb">' + A.icon('download', 18) + '<span>' + esc(L(['Choose a .txt or .csv file', 'اختر ملف txt أو csv'])) + '</span></button><input type="file" id="ci-f" accept=".txt,.csv,.tsv,text/plain,text/csv" hidden><label for="ci-dk" class="bk-help">' + esc(L(['Default subject (optional)', 'المادة الافتراضية (اختياري)'])) + '</label><input class="tin" id="ci-dk" placeholder="' + esc(L(['e.g. Biology', 'مثلًا: الأحياء'])) + '"><label for="ci-t" class="bk-help">' + esc(L(['Cards to import', 'البطاقات المراد استيرادها'])) + '</label><textarea class="tin" id="ci-t" rows="6" dir="auto" placeholder="' + esc(A.ar() ? 'البناء الضوئي = تحويل الضوء إلى غذاء في النبات\nالانقسام المتساوي = انقسام الخلية إلى خليتين متطابقتين' : 'Photosynthesis = Plants turning light into glucose\nMitosis = Cell division producing two identical cells') + '"></textarea><button class="btn pri wide" id="ci-go">' + esc(L(['Import cards', 'استيراد البطاقات'])) + '</button></div>', function (sh) {
      var fi = $('#ci-f', sh), ta = $('#ci-t', sh);
      $('#ci-fb', sh).onclick = function () { fi.click(); };
      fi.onchange = function () {
        if (!fi.files || !fi.files[0]) return;
        if (fi.files[0].size > MAX_CARD_BYTES) { A.toast(L(['That file is too large (max 2 MB)', 'هذا الملف كبير جدًا (الحد ٢ ميغابايت)']), 'bad'); fi.value = ''; return; }
        var r = new FileReader(); r.onload = function () { ta.value = String(r.result || ''); }; r.readAsText(fi.files[0]);
      };
      $('#ci-go', sh).onclick = function () {
        var r = A.Cards.importText(ta.value, $('#ci-dk', sh).value);
        if (r.tooLarge) { A.toast(L(['That text is too large (max 2 MB)', 'هذا النص كبير جدًا (الحد ٢ ميغابايت)']), 'bad'); return; }
        if (!r.added) { A.toast(L(r.skipped ? ['All of those cards are already in your deck.', 'كل هذه البطاقات موجودة بالفعل.'] : ['No cards found. Write one on each line, like this: question = answer.', 'لم يُعثر على بطاقات صالحة. اكتب بطاقة في كل سطر بصيغة سؤال = جواب.']), 'hint'); return; }
        A.closeSheet(); A.toast(L(['Added ', 'أُضيف ']) + N(r.added) + L([' cards', ' بطاقة']) + (r.skipped ? ' · ' + N(r.skipped) + ' ' + L(['skipped', 'تم تخطيها']) : ''), 'ok'); A.rerender();
      };
    });
  };
  A.acts['c-exp'] = function () {
    var cards = A.D().cards || []; if (!cards.length) return;
    var txt = A.Cards.text(cards), fname = 'Miftah-cards-' + A.day() + '.csv';
    if (A.N.has()) A.N.call('exportFile', fname, txt);
    else { var u = URL.createObjectURL(new Blob([txt], { type: 'text/csv;charset=utf-8' })), a = document.createElement('a'); a.href = u; a.download = fname; a.click(); setTimeout(function () { URL.revokeObjectURL(u); }, 60000); A.toast(L(['Deck exported', 'تم تصدير البطاقات']), 'ok'); }
  };
  var close1 = A.closeSheet; A.closeSheet = function () { var r = close1(); if (A.__cardsDirty) { A.__cardsDirty = false; if (A.route() === 'flash') A.rerender(); } return r; };
  /* ---------- essays: delete, and bring back an earlier version ---------- */
  var write0 = A.V.write;
  A.V.write = function (args) {
    var v = write0(args); var id = args && args[0]; if (id == null || !v || !v.html || !v.mount) return v;
    var w = (A.D().work || [])[+id]; if (!w) return v;
    var vers = (w.versions || []).length;
    v.html = v.html.replace('</aside></div>', '<div class="trow" style="margin-top:8px">' + (vers ? '<button class="btn sec" id="t-w-v">' + esc(L(['Versions', 'النسخ'])) + ' · ' + N(vers) + '</button>' : '') + '<button class="btn sec" id="t-w-x">' + A.icon('trash', 18) + '<span>' + esc(L(['Delete', 'حذف'])) + '</span></button></div></aside></div>');
    var m0 = v.mount, un0 = v.unmount; var gone = false;
    v.unmount = function () { if (gone) v.letGo(); else if (un0) un0(); };   /* deleted or replaced: what is still in the boxes must not be written back */
    v.mount = function (el) {
      m0(el);
      var x = $('#t-w-x', el); if (x) twoTap(x, function () { gone = true; var d = A.D(); d.deletedWork = d.deletedWork || {}; d.deletedWork[A.Sync.workId(w)] = A.now().getTime(); d.work.splice(+id, 1); A.saveNow(); A.go('write'); });
      var vb = $('#t-w-v', el); if (vb) vb.onclick = function () { A.picker(L(['Versions', 'النسخ']), w.versions.map(function (q, i) { return { v: String(i), t: new Date(q.t).toLocaleDateString(A.ar() ? 'ar-u-nu-arab' : 'en', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }) + ' · ' + A.count(words(q.text), 'word', 'words', ['كلمة واحدة', 'كلمتان', 'كلمات', 'كلمة']) }; }).reverse(), '', function (i) { var q = w.versions[+i]; if (A.flushDraft) A.flushDraft(); var now = A.now().getTime(); w.versions = w.versions.concat([{ t: now, text: w.text, plan: w.plan || '' }]).slice(-6); w.text = q.text; if (q.plan != null) w.plan = q.plan; w.t = A.Track.after(now, w.t); A.saveNow(); gone = true; A.rerender(); }); };
    };
    return v;
  };
  /* ---------- a timed paper against a real clock ---------- */
  A.V.paper = function (args) {
    if (!A.P()) return { redirect: 'home' };
    var room = args[0], list = C.rooms[room] ? forgedIn(room) : [];
    if (list.length < 4) return { redirect: 'study' };
    var tm = 0, left = 20 * 60, t0 = 0, seen = null, last = (A.D().papers || []).filter(function (x) { return x.r === room; }).slice(-1)[0], qn = Math.min(15, list.length);
    return {
      bare: true, html: '<div id="t-paper"><div class="t-lob">' + photo(room, true) + '<div class="t-lob-t"><a class="backp" href="#/study">' + A.icon('back', 18) + '<span>' + esc(L(['Study', 'الدراسة'])) + '</span></a><h1>' + esc(L(['Timed paper: ', 'اختبار موقوت: '])) + esc(L(C.rooms[room].name)) + '</h1><p>' + esc(L([(qn > 14 ? 'Up to ' : '') + qn + ' mixed questions in 20 minutes, from lessons you have finished.', (qn > 14 ? 'حتى ' : '') + N(qn) + ' سؤالًا متنوعًا في ٢٠ دقيقة، من دروس أكملتها.'])) + '</p><p>' + esc(L(['There are no hints in a paper. Anything you miss comes back for review.', 'لا تتوفر تلميحات أثناء الاختبار، وأي موضوع تخطئ فيه يعود إلى قائمة مراجعتك.'])) + '</p>' + (last ? '<p class="t-lob-l">' + esc(L(['Last score: ', 'آخر نتيجة: '])) + '<b>' + N(last.p) + '%</b></p>' : '') + '<button class="btn pri big" id="t-paper-go">' + esc(L(['Start timed paper', 'ابدأ الاختبار الموقوت'])) + '</button></div></div></div>', unmount: function () { clearInterval(tm); if (seen) document.removeEventListener('visibilitychange', seen); Player.stop(); Voice.stop(); },
      mount: function (v) { $('#t-paper-go', v).onclick = function () {
        t0 = A.now().getTime(); $('#t-paper', v).innerHTML = '';
        var rng = A.rng(A.seed()), steps = [];
        rng.shuffle(list).slice(0, 15).forEach(function (sk) { var st = Casework.review(sk, rng, true); (Array.isArray(st) ? st.slice(0, 1) : [st]).forEach(function (x) { steps.push(Object.assign({}, x, { ph: 'solo', skill: sk.id, hint: null, noHelp: true })); }); });
        Player.start($('#t-paper', v), {
          steps: steps, hue: C.rooms[room].hue, rng: rng, mode: 'review', exam: true, onExit: function () { A.go('study'); },
          onDone: function (res, host) {
            clearInterval(tm); if (seen) document.removeEventListener('visibilitychange', seen); var d = A.D(), pct = res.solo ? Math.round(res.soloOk / res.solo * 100) : 0, weak = {};
            d.led.forEach(function (e) { if (e.t >= t0 && !e.ok && e.k !== 'forge') weak[e.s] = 1; });
            d.papers = (d.papers || []).concat([{ r: room, t: A.now().getTime(), p: pct, n: res.solo, s: 1200 - left }]).slice(-100); A.saveNow();
            var mm = Math.floor((1200 - left) / 60), wk = Object.keys(weak).map(C.skill).filter(Boolean).slice(0, 6);
            host.innerHTML = '<div class="t-res"><small>' + esc(L(C.rooms[room].name)) + '</small><h1 tabindex="-1">' + N(pct) + '%</h1>' + (Chart && res.solo ? Chart.steps(res.soloOk, res.solo, { cls: 't-res-ch' }) : '') + '<p>' + esc(L([res.soloOk + ' of ' + res.solo + ' correct, in ' + Math.max(1, mm) + ' min', N(res.soloOk) + ' من ' + N(res.solo) + ' صحيحة، في ' + N(Math.max(1, mm)) + ' د'])) + '</p>' + (last ? '<p class="t-fine">' + esc(L(['Last score: ', 'آخر نتيجة: '])) + N(last.p) + '%</p>' : '') + (wk.length ? '<section class="t-sec"><div class="t-h"><h2>' + esc(L(['Topics to review', 'موضوعات للمراجعة'])) + '</h2></div><div class="t-links">' + wk.map(function (k) { return '<a class="t-link" href="#/lesson/' + k.id + '"><span class="grow"><b dir="auto">' + esc(L(k.title)) + '</b></span>' + A.icon('next', 18) + '</a>'; }).join('') + '</div></section>' : '') + '<a class="btn pri wide" href="#/study">' + esc(L(['Done', 'تم'])) + '</a></div>';
          }
        });
        var clock = document.createElement('div'); clock.className = 'pclock'; clock.setAttribute('role', 'timer'); clock.dir = 'ltr';
        var sp = $('.pl-sp', v); if (sp) sp.replaceWith(clock); else $('.pl-top', v).appendChild(clock);
        var paint = function () { clock.textContent = N(Math.floor(left / 60)) + ':' + A.num(('0' + (left % 60)).slice(-2)); clock.classList.toggle('hot', left <= 120); };
        paint();
        /* twenty minutes by the clock: a tablet that sleeps, or a page left behind another, does not stop it */
        var over = false, tell = function () {
          if (over) return; left = Math.max(0, Math.min(left, Math.ceil((t0 + 1200000 - A.now().getTime()) / 1000))); paint();
          if (left <= 0) { over = true; clearInterval(tm); Player.finishNow(); }
        };
        seen = function () { if (!document.hidden) tell(); }; document.addEventListener('visibilitychange', seen);
        tm = setInterval(tell, 1000);
      }; }
    };
  };
  /* ---------- the record: what was learnt, how much of it is still there, and what to do about it ---------- */
  var keys0 = A.V.keys;
  A.V.keys = function (a, r) {
    if (!teen()) return keys0(a, r);
    var p = A.P(), d = A.D(), st = A.stage(), off = p.off || {}, tot = 0, strSum = 0, cnt = M.counts(), dueList = TN.fading();
    var rows = C.order.filter(function (id) { return id !== 'quran' && !off[id] && TN.roomStats(C.rooms[id], p.id).all > 0; }).map(function (id) {
      var R = C.rooms[id], n = 0, str = 0, yMet = 0, yAll = 0;
      var mine = R.units.filter(function (u) { return u.band <= st && u.skills.length; });
      var nx = C.next(id), unit = nx && mine.filter(function (u) { return u.skills.indexOf(nx) >= 0; })[0];
      var y = unit ? unit.y : Flow.yearOf(p);
      if (mine.length && !mine.some(function (u) { return u.y === y; })) {
        var ys = mine.map(function (u) { return u.y; }).sort(function (a, b) { return a - b; }), below = ys.filter(function (v) { return v <= y; });
        y = below.length ? below[below.length - 1] : ys[0];
      }
      mine.forEach(function (u) { u.skills.forEach(function (s) { var met = !!(d.keys[s.id] && d.keys[s.id].forged); /* only what was really done here, never what a starting place assumed */ if (met) { n++; var lv = M.light(s.id); str += isFinite(lv) ? lv : 0; } if (u.y === y) { yAll++; if (met) yMet++; } }); });
      tot += n; strSum += str;
      return '<a class="t-sr" href="#/room/' + id + '">' + photo(id) + '<span class="grow"><b>' + esc(L(R.name)) + '</b><small>' + esc(L(C.yearName(y))) + ': ' + esc(L([yMet + ' of ' + yAll, N(yMet) + ' من ' + N(yAll)])) + (n > yMet ? ' · ' + esc(L([n + ' across all years', N(n) + ' في كل السنوات'])) : '') + '</small>' + (Chart ? Chart.year(id, p.id, y, { cls: 't-sr-ch' }) : '') + '</span><span class="num">' + (n ? N(Math.round(str / n * 100)) + '%' : '') + '</span></a>';
    }).join('');
    var pp = A.ofRooms(d.papers), ten = pp.slice(-10), pAvg = ten.length ? Math.round(ten.reduce(function (s, x) { return s + x.p; }, 0) / ten.length) : null, certs = A.ofRooms(d.certs), h = Hifz.state(), ay = Object.keys(h.u).length, su = window.QURAN && window.QURAN.order ? window.QURAN.order[h.i] : null, recall = tot ? Math.round(strSum / tot * 100) : null;
    var hasTime = Object.keys(d.time || {}).some(function (k) { return d.time[k] > 0; }) || Object.keys(d.screen || {}).some(function (k) { return d.screen[k] > 0; });
    var big = function (v, t, sub, href) { return '<' + (href ? 'a href="' + href + '"' : 'div') + ' class="t-big"><b>' + v + '</b><span>' + esc(L(t)) + '</span>' + (sub ? '<small>' + esc(sub) + '</small>' : '') + '</' + (href ? 'a' : 'div') + '>'; };
    var nums = tot || ay || pp.length ? '<div class="t-bigs">' + big(N(tot), ['lessons finished', 'دروس مكتملة'], cnt.proven ? L([cnt.proven + ' remembered later', N(cnt.proven) + ' أُعيد تذكّرها لاحقًا']) : '') +
      (recall == null ? '' : big(N(recall) + '%', ['remembered today', 'تقدير التذكّر'], L(['our guess, over all finished lessons', 'في الدروس المكتملة']))) +
      (pAvg == null ? '' : big(N(pAvg) + '%', ['timed paper average', 'متوسط الاختبارات الموقوتة'], ten.length > 1 ? L(['last ' + ten.length + ' papers', 'آخر ' + N(ten.length) + ' أوراق']) : L(['1 paper so far', 'ورقة واحدة حتى الآن']), '#/study')) +
      big(N(ay), ay === 1 ? ['āyah memorised', 'آية محفوظة'] : ['āyāt memorised', 'آيات محفوظة'], (h.finished || []).length ? count(h.finished.length, ['sūrah finished', 'sūrahs finished', 'سورة مكتملة', 'سورتان مكتملتان', 'سور مكتملة', 'سورة مكتملة']) : '', '#/room/quran') + '</div>' :
      '<p class="t-none t-lead">' + esc(L(['Your record begins as soon as you finish your first lesson.', 'يبدأ سجلك فور إنهائك أول درس.'])) + '</p><a class="btn pri" href="#/home">' + esc(L(['Go to today’s plan', 'انتقل إلى خطة اليوم'])) + '</a>';
    var dd = function (t) { return new Date(t).toLocaleDateString(A.ar() ? 'ar-u-nu-arab' : 'en-GB', { day: 'numeric', month: 'short' }); };
    var sec = function (t, note, body) { return '<section class="t-sec"><div class="t-h"><h2>' + esc(L(t)) + '</h2></div>' + (note ? '<p class="t-fine first">' + esc(note) + '</p>' : '') + body + '</section>'; };
    var focus = dueList.length ? sec(['Due for review', 'مستحقة للمراجعة'], L([(dueList.length === 1 ? '1 lesson is' : dueList.length + ' lessons are') + ' starting to fade. Begin with these. Your daily plan brings back the rest, a few at a time.', 'بدأ تذكّرك يضعف في ' + count(dueList.length, ['', '', 'درس واحد', 'درسين', 'دروس', 'درسًا', 'درس']) + '. هذه أولاها بالمراجعة، وتعيد خطتك اليومية الباقي تدريجيًا.']), '<div class="tl">' + dueList.slice().sort(function (x, y) { return x.p - y.p; }).slice(0, 5).map(function (x) {
      var sk = C.skill(x.s); return '<button type="button" class="ti" data-a="room-open" data-id="' + esc(sk.id) + '">' + photo(sk.room) + '<span class="grow"><b dir="auto">' + esc(L(sk.title)) + '</b><small>' + esc(L(C.rooms[sk.room].name)) + '</small></span><span class="num low">' + N(Math.round(x.p * 100)) + '%</span></button>'; }).join('') + '</div>') : '';
    var daysSec = Chart && (tot || hasTime) ? sec(['Study days', 'أيام الدراسة'], '', Chart.days(p.id)) : '';
    var paperTrend = Chart && pp.length >= 2 ? Chart.trend(pp.map(function (x) { return { t: x.t, p: x.p, name: L(C.rooms[x.r].name) }; })) : '';
    var papers = pp.length ? sec(['Timed papers', 'اختبارات موقوتة'], '', paperTrend + '<div class="t-marks">' + pp.slice(-6).reverse().map(function (x) { return '<div class="t-mark"><span class="grow"><b>' + esc(L(C.rooms[x.r].name)) + '</b><small>' + esc(dd(x.t)) + '</small></span>' + (Chart ? Chart.steps(x.p, 100, { cls: 't-mk-ch' }) : '') + '<span class="num">' + N(x.p) + '%</span></div>'; }).join('') + '</div>') : '';
    var cs = certs.length ? sec(['Certificates', 'الشهادات'], '', '<div class="tl">' + certs.map(function (c) { return '<button class="ti" data-a="c-cert" data-r="' + c.r + '" data-y="' + c.y + '"><span class="t-seal">' + A.icon('star', 18) + '</span><span class="grow"><b>' + esc(L(C.rooms[c.r].name)) + ', ' + esc(L(C.yearName(c.y))) + '</b><small>' + N(c.p) + '%</small></span><span class="t-act">' + A.icon('print', 18) + esc(L(['Print', 'اطبع'])) + '</span></button>'; }).join('') + '</div>') : '';
    var qSec = Chart && ay > 0 && su != null && window.QURAN && window.QURAN.q[su] ? sec(['Qurʾān', 'القرآن'], L(['Current sūrah: ', 'السورة الحالية: ']) + A.surahName(su), '<a class="t-qrec" href="#/room/quran">' + Chart.ayat(su, p.id) + '</a>' + Chart.ayatKey()) : '';
    var leftCol = focus + (tot ? A.practiceWeek(p.id) : '') + daysSec + papers + cs;
    var rightCol = sec(['Subjects', 'المواد'], tot ? L(['Each doorway is a unit from your year. The more you remember, the brighter it is. The number shows how much you remember today, on average.', 'كل باب يمثّل وحدة في سنتك الحالية ويضيء بما تتذكره، والنسبة هي متوسط تذكّرك اليوم.']) : '', '<div class="t-srs">' + rows + '</div>' + (tot && Chart ? Chart.key() : '')) +
      qSec +
      '<div class="t-links">' + link('#/sky', 'star', ['My sky', 'سمائي'], L(['Every lesson is a star that gets brighter as you remember it', 'كل درس نجمة في سمائك، يزداد نورها كلما تذكّرته'])) + '</div>' +
      (tot || ay ? '<button class="btn sec wide" data-a="t-transcript">' + A.icon('print', 18) + '<span>' + esc(L(['Print learning record', 'اطبع سجل التعلم'])) + '</span></button>' : '');
    return {
      html: head(L(['Record', 'السجل']), '') + '<div class="tw t-page student-record">' + nums + '<div class="t-two' + (leftCol ? '' : ' t-two-full') + '">' + (leftCol ? '<div>' + leftCol + '</div>' : '') + '<div>' + rightCol + '</div></div></div>' + nav('keys')
    };
  };
  /* ---------- real maths: 7^6 reads as a power ---------- */
  var POW = /\^(\([^()\s]{1,10}\)|[-−]?[0-9a-zA-Zθ٠-٩]{1,4})/g;
  function pretty(root) {
    if (!root) return;
    A.$$('.pad-eq', root).forEach(function (e) { Array.prototype.forEach.call(e.childNodes, function (n) { if (n.nodeType === 3 && /(^|[\s(])-(?=[\d.a-z(])/i.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace(/(^|[\s(])-(?=[\d.a-z(])/gi, '$1−'); }); });
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), hits = [], n;
    while ((n = w.nextNode())) { if (n.nodeValue.indexOf('^') >= 0 && !(n.parentNode.closest && n.parentNode.closest('[data-k],textarea,input'))) hits.push(n); }
    hits.forEach(function (t) {
      var s = t.nodeValue, next = t.nextSibling;
      /* an answer box written as a power: 7^ followed by the box */
      if (/\^\s*$/.test(s) && next && next.classList && next.classList.contains('pad-out')) { t.nodeValue = s.replace(/\^\s*$/, ''); next.classList.add('pad-sup'); s = t.nodeValue; }
      if (!POW.test(s)) { POW.lastIndex = 0; return; } POW.lastIndex = 0;
      var f = document.createDocumentFragment(), last = 0, m;
      while ((m = POW.exec(s))) { f.appendChild(document.createTextNode(s.slice(last, m.index))); var u = document.createElement('sup'); u.textContent = m[1].replace(/^\((.*)\)$/, '$1').replace(/-/g, '−'); f.appendChild(u); last = m.index + m[0].length; }
      f.appendChild(document.createTextNode(s.slice(last))); t.parentNode.replaceChild(f, t);
    });
  }
  A.prettyMaths = pretty;
  var queued = false;
  new MutationObserver(function () { if (queued || !A.$('.pl')) return; queued = true; requestAnimationFrame(function () { queued = false; pretty(A.$('.pl')); }); }).observe(document.documentElement, { childList: true, subtree: true });
})();
