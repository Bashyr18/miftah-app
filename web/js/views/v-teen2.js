/* The student's tools, second pass: fewer sentences, more structure. Study hub, cards, papers against a real clock, a record worth reading. */
(function () {
  'use strict';
  var A = window.A, C = window.C, M = window.M, Flow = window.Flow, Hifz = window.Hifz, Fx = window.Fx, Player = window.Player;
  var $ = A.$, $$ = A.$$, esc = A.esc, L = A.L, DAY = 864e5, N = function (x) { return A.num(x); };
  var PLUS = '<svg class="ic" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>';
  var teen = function () { return A.P() && A.stage() >= 3; };
  function nav(on) { var t = function (k, ic, a) { return '<a href="#/' + k + '" class="' + (on === k ? 'on' : '') + '">' + A.icon(ic, 21) + '<span>' + esc(L(a)) + '</span></a>'; }; return '<nav class="nav" aria-label="' + esc(L(['Sections', 'الأقسام'])) + '">' + t('home', 'path', ['Today', 'اليوم']) + t('rooms', 'rooms', ['Subjects', 'المواد']) + t('study', 'book', ['Study', 'الدراسة']) + t('keys', 'keys', ['Record', 'السجل']) + '</nav>'; }
  function head(title, sub, back) { return '<header class="th"><div class="grow">' + (back ? '<a class="backp" href="#/' + back[0] + '">' + A.icon('back', 18) + '<span>' + esc(L(back[1])) + '</span></a>' : '') + '<h1>' + esc(title) + '</h1>' + (sub ? '<p>' + esc(sub) + '</p>' : '') + '</div></header>'; }
  function daysTo(iso) { return Math.ceil((new Date(iso + 'T23:59:00').getTime() - A.now().getTime()) / DAY); }
  function fmtDay(iso) { return new Date(iso + 'T12:00:00').toLocaleDateString(A.ar() ? 'ar-u-nu-arab' : 'en', { day: 'numeric', month: 'short', year: 'numeric' }); }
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
    if (st.t === 'review') return Object.assign({}, r, { title: ['Review', 'مراجعة'], sub: ['What is due today', 'ما حان موعده اليوم'] });
    if (st.t === 'hifz') return Object.assign({}, r, { title: ['Qurʾān', 'القرآن'] });
    if (st.t === 'check') return Object.assign({}, r, { title: ['Unit test', 'اختبار الوحدة'] });
    if (st.t === 'move') return Object.assign({}, r, { title: ['Step away', 'استراحة'], sub: ['A minute off the screen', 'دقيقة بعيدًا عن الشاشة'] });
    return r;
  };
  /* ---------- today: parents and profile switcher move to the header ---------- */
  var home0 = A.V.home;
  A.V.home = function (a, r) {
    var v = home0(a, r); if (!teen() || !v || !v.html) return v;
    var p = A.P(), whoBtn = A.S.profiles.length > 1 ? '<a class="abtn" href="#/who" aria-label="' + esc(L(['Change learner', 'تغيير المتعلم'])) + '" title="' + esc(L(['Change learner', 'تغيير المتعلم'])) + '"><span class="dv h-' + (p.hue || 'gold') + '" style="width:28px;height:28px;font-size:13px">' + esc(p.name.charAt(0).toUpperCase()) + '</span></a>' : '';
    v.html = v.html.replace(/<a class="btn ghost" style="margin-top:14px" href="#\/parent">[\s\S]*?<\/a>/, '').replace('</div></header>', '</div>' + A.dn() + whoBtn + '<a class="abtn" href="#/parent" aria-label="' + esc(L(['Parents', 'الوالدان'])) + '">' + A.icon('gear', 20) + '</a></header>');
    return v;
  };
  /* ---------- study hub ---------- */
  var tile = function (href, ic, title, summary) {
    return '<a class="st3" href="' + href + '">' + A.icon(ic, 24) + '<b>' + esc(L(title)) +
      '</b><small>' + esc(summary) + '</small></a>';
  };
  A.V.study = function () {
    if (!A.P()) return { redirect: 'home' };
    var p = A.P(), d = A.D(), wk = d.weekly || {}, exams = (p.exams || []).slice().sort(function (x, y) { return x.date < y.date ? -1 : 1; }), books = d.books || [];
    var papers = C.order.filter(function (r) { return r !== 'quran' && forgedIn(r).length >= 4; }).map(function (r) {
      var last = (d.papers || []).filter(function (x) { return x.r === r; }).slice(-1)[0];
      return '<a class="pap h-' + C.rooms[r].hue + '" href="#/paper/' + r + '"><b>' + esc(L(C.rooms[r].name)) + '</b><span>' + (last ? N(last.p) + '%' : N(20) + L([' min', ' د'])) + '</span></a>';
    }).join('');
    var ex = exams.map(function (e, i) { var left = daysTo(e.date); return '<div class="row2"><span class="grow"><b>' + esc(e.title) + '</b><small>' + esc(fmtDay(e.date)) + '</small></span>' + (left >= 0 ? '<span class="cnt' + (left <= 14 ? ' hot' : '') + '">' + N(left) + L(['d', 'ي']) + '</span>' : '') + '<button class="ibtn" data-ex-del="' + i + '" aria-label="' + esc(L(['Remove', 'حذف'])) + '">' + A.icon('close', 16) + '</button></div>'; }).join('');
    var bk = books.map(function (b, i) { var pc = b.of ? Math.min(100, Math.round((b.at || 0) / b.of * 100)) : 0; return '<button class="row2" data-a="b-edit" data-i="' + i + '"><span class="grow"><b>' + esc(b.title) + '</b><span class="tbar"><i style="width:' + pc + '%"></i></span></span><span class="cnt">' + N(b.at || 0) + '/' + N(b.of || 0) + '</span></button>'; }).join('');
    var card = function (t, add, body, empty) { return '<div class="card"><div class="chd"><h3>' + esc(L(t)) + '</h3>' + (add ? '<button class="ibtn on" data-a="' + add + '" aria-label="' + esc(L(['Add', 'إضافة'])) + '">' + PLUS + '</button>' : '') + '</div>' + (body || (empty ? '<p style="color:var(--t3);font-size:13px;margin-top:6px">' + esc(L(empty)) + '</p>' : '')) + '</div>'; };
    var due = flashDue().length, nextExam = exams.find(function (e) { return daysTo(e.date) >= 0; });
    return {
      html: head(L(['Study', 'الدراسة']), '', A.stage() >= 3 ? null : ['home', ['Today', 'اليوم']]) +
        '<div class="tw sw study-hub"><div class="st3s">' +
        tile('#/flash', 'keys', ['Flashcards', 'البطاقات التعليمية'], N(due) + ' ' + L(['due', 'مستحقة'])) +
        tile('#study-exams', 'target', ['Upcoming exams', 'الاختبارات القادمة'], nextExam ? nextExam.title : L(['None scheduled', 'لا اختبارات مجدولة'])) +
        tile('#study-notes', 'book', ['Reading & goal', 'القراءة والهدف'], wk.goal || N(books.length) + ' ' + L(['books', 'كتب'])) +
        '</div><div class="study-grid">' +
        '<section id="study-exams">' + card(['Exams', 'الاختبارات'], 'x-add', ex, ['Add upcoming exams so review steps up in time.', 'أضف الاختبارات القادمة لتتكثف المراجعة قبل موعدها.']) + '</section>' +
        card(['Books', 'الكتب'], 'b-add', bk, ['Track real books you are reading off screen.', 'تابع الكتب الحقيقية التي تقرؤها بعيدًا عن الشاشة.']) +
        '<section id="study-notes">' + card(['Weekly notes', 'ملاحظات الأسبوع'], null, '<input class="tin" id="t-goal" maxlength="80" aria-label="' + esc(L(['One goal', 'هدف واحد'])) + '" value="' + esc(wk.goal || '') + '" placeholder="' + esc(L(['One goal', 'هدف واحد'])) + '"><textarea class="tin" id="t-rev" rows="2" aria-label="' + esc(L(['Weekly review', 'مراجعة الأسبوع'])) + '" placeholder="' + esc(L(['Weekly review', 'مراجعة الأسبوع'])) + '">' + esc(wk.review || '') + '</textarea>') + '</section>' +
        card(['Study tools', 'أدوات الدراسة'], null, '<div class="study-tools"><a class="btn sec" href="#/write">' + A.icon('pen', 18) + esc(L(['Essays', 'المقالات'])) +
          '</a><a class="btn sec" href="#/lab">' + A.icon('sparkle', 18) + esc(L(['Lab', 'المختبر'])) + '</a></div>' +
          (papers ? '<div class="tsec">' + esc(L(['Timed papers', 'اختبارات موقوتة'])) + '</div><div class="paps">' + papers + '</div>' : '')) +
        '</div></div>' + (A.stage() >= 3 ? nav('study') : ''),
      mount: function (v) {
        var save = function () { var dd = A.D(); dd.weekly = { goal: $('#t-goal', v).value.trim(), review: $('#t-rev', v).value.trim(), t: A.now().getTime() }; A.save(); };
        $$('.st3[href^="#study-"]', v).forEach(function (link) {
          link.onclick = function (e) {
            e.preventDefault();
            var target = $(link.getAttribute('href'), v), control = $('button, input', target);
            target.scrollIntoView && target.scrollIntoView({ block: 'nearest' });
            if (control) control.focus({ preventScroll: true });
          };
        });
        $('#t-goal', v).oninput = save; $('#t-rev', v).oninput = save;
        $$('[data-ex-del]', v).forEach(function (b) { twoTap(b, function () { var p0 = A.P(), s0 = (p0.exams || []).slice().sort(function (x, y) { return x.date < y.date ? -1 : 1; }), ex0 = s0[+b.dataset.exDel]; p0.exams = (p0.exams || []).filter(function (x) { return x !== ex0; }); A.saveNow(); A.rerender(); }); });
      }
    };
  };
  A.acts['x-add'] = function () {
    A.sheet(L(['Exam', 'اختبار']), '<div class="ed"><input class="tin" id="x-t" placeholder="' + esc(L(['Name', 'الاسم'])) + '"><input class="tin" id="x-d" type="date" aria-label="' + esc(L(['Date', 'التاريخ'])) + '"><button class="btn pri wide" id="x-go">' + esc(L(['Add', 'إضافة'])) + '</button></div>', function (sh) {
      $('#x-go', sh).onclick = function () { var t = $('#x-t', sh).value.trim(), dt = $('#x-d', sh).value; if (!t) { Fx.shake($('#x-t', sh)); return; } if (!dt) { Fx.shake($('#x-d', sh).nextSibling || $('#x-d', sh)); return; } var p = A.P(); p.exams = (p.exams || []).concat([{ title: t, date: dt }]); A.saveNow(); A.closeSheet(); A.rerender(); };
    });
  };
  A.acts['b-add'] = function () {
    A.sheet(L(['Book', 'كتاب']), '<div class="ed"><input class="tin" id="b-t" placeholder="' + esc(L(['Title', 'العنوان'])) + '"><input class="tin" id="b-p" type="number" inputmode="numeric" min="1" placeholder="' + esc(L(['Pages', 'الصفحات'])) + '"><button class="btn pri wide" id="b-go">' + esc(L(['Add', 'إضافة'])) + '</button></div>', function (sh) {
      $('#b-go', sh).onclick = function () { var t = $('#b-t', sh).value.trim(); if (!t) { Fx.shake($('#b-t', sh)); return; } var d = A.D(); d.books = (d.books || []).concat([{ title: t, of: +$('#b-p', sh).value || 0, at: 0 }]); A.saveNow(); A.closeSheet(); A.rerender(); };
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
  function gapTxt(g) { return g < 1 ? N(15) + L([' min', ' د']) : N(Math.round(g)) + L(['d', 'ي']); }
  var flashSession;
  A.V.flash = function () {
    if (!A.P()) return { redirect: 'home' };
    var pid = A.P().id, cards = A.D().cards || [], due = flashDue();
    if (!flashSession || flashSession.pid !== pid) flashSession = { pid: pid, reviewed: new Set() };
    var session = flashSession;
    var queue = (session.early ? cards : due).filter(function (card) { return !session.reviewed.has(card); });
    var c = session.card = queue[0], gp = c && gaps(c), reviewed = session.reviewed.size;
    var total = reviewed + queue.length;
    var list = cards.map(function (x, i) { var left = Math.ceil(((x.next || 0) - A.now().getTime()) / DAY); return '<div class="row2"><span class="grow"><b>' + esc(x.f) + '</b><small>' + esc(x.deck || '') + '</small></span><span class="cnt' + (left <= 0 ? ' hot' : '') + '">' + (left <= 0 ? esc(L(['due', 'الآن'])) : N(left) + L(['d', 'ي'])) + '</span><button class="ibtn" data-del="' + i + '" aria-label="' + esc(L(['Delete', 'حذف'])) + '">' + A.icon('close', 16) + '</button></div>'; }).join('');
    var stage = c ? '<button class="tflash" data-a="t-flip" id="t-card" aria-pressed="false"><small>' + esc(c.deck || '') + '</small><span>' + esc(c.f) + '</span><small style="opacity:.7">' + esc(L(['Tap to reveal', 'انقر لإظهار الجواب'])) + '</small></button>' : (cards.length ? '<div class="tflash idle"><span>' + A.icon('check', 28) + '</span><small style="color:var(--t2)">' + esc(L(['All caught up for now.', 'أنجزت كل البطاقات المستحقة الآن.'])) + '</small><button class="btn sec sm" data-a="c-early">' + esc(L(['Review early', 'راجع مبكرًا'])) + '</button></div>' : '<button class="mempty" data-a="c-add"><span>' + PLUS + '</span><b>' + esc(L(['New card', 'بطاقة جديدة'])) + '</b></button>');
    var ratings = c ? '<div class="grades" id="t-grade" hidden><button data-a="t-grade" data-g="0"><b>' + esc(L(['Again', 'أعد'])) + '</b><small>' + gapTxt(gp[0]) + '</small></button><button data-a="t-grade" data-g="1"><b>' + esc(L(['Hard', 'صعبة'])) + '</b><small>' + gapTxt(gp[1]) + '</small></button><button class="on" data-a="t-grade" data-g="2"><b>' + esc(L(['Knew it', 'عرفتها'])) + '</b><small>' + gapTxt(gp[2]) + '</small></button></div>' : '';
    function keys(e) {
      if (e.defaultPrevented || e.repeat || e.ctrlKey || e.altKey || e.metaKey || e.shiftKey || e.isComposing || $('.sheet.on, .dk-pal') ||
          e.target.closest && e.target.closest('a, input, textarea, select, [contenteditable], [role="button"]')) return;
      var rating = /^[1-3١-٣]$/.test(e.key) ? ('123١٢٣'.indexOf(e.key) % 3) : -1;
      var button = e.key === ' ' && !document.activeElement.closest('button') ? $('#t-card') :
        rating >= 0 && $('#t-grade:not([hidden]) [data-g="' + rating + '"]');
      if (button) { e.preventDefault(); e.stopPropagation(); button.click(); }
    }
    return {
      html: head(L(['Cards', 'البطاقات']), '', ['study', ['Study', 'الدراسة']]) +
        '<div class="tw sw flash-workspace"><div class="flash-studio"><div class="flash-stage">' + stage +
        '</div><aside class="card flash-status"><div class="fl-k"><span><b>' + N(due.length) + '</b>' + esc(L(['due', 'مستحقة'])) +
        '</span><span><b>' + N(cards.length) + '</b>' + esc(L(['in all', 'الكل'])) + '</span><button class="ibtn on" data-a="c-add" aria-label="' +
        esc(L(['New card', 'بطاقة جديدة'])) + '">' + PLUS + '</button></div>' +
        (total ? '<label class="flash-progress"><span>' + esc(L(['Reviewed', 'تمت مراجعتها'])) + ' · ' + N(reviewed) + ' / ' + N(total) +
          '</span><progress value="' + reviewed + '" max="' + total + '"></progress></label>' : '') +
        ratings + (c ? '<p class="flash-keys">' + esc(L(['Space to flip · 1, 2, 3 to rate', 'المسافة لقلب البطاقة · ١، ٢، ٣ للتقييم'])) + '</p>' : '') +
        '<div class="fl-acts"><button class="btn ghost sm" data-a="c-imp">' + A.icon('download', 16) + '<span>' + esc(L(['Import deck', 'استيراد بطاقات'])) + '</span></button>' + (cards.length ? '<button class="btn ghost sm" data-a="c-exp">' + esc(L(['Export deck', 'تصدير البطاقات'])) + '</button>' : '') + '</div>' + '</aside></div>' +
        (list ? '<div class="card" style="margin-top:12px">' + list + '</div>' : '') + '</div>',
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
    stage.innerHTML = grades.hidden ?
      '<small>' + esc(card.deck || '') + '</small><span>' + esc(card.f) + '</span><small>' + esc(L(['Tap to reveal', 'انقر لإظهار الجواب'])) + '</small>' :
      '<small>' + esc(card.f) + '</small><span>' + esc(card.b) + '</span>';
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
    A.sheet(L(['New card', 'بطاقة جديدة']), '<div class="ed"><textarea class="tin" id="t-f" rows="2" placeholder="' + esc(L(['Question', 'سؤال'])) + '"></textarea><textarea class="tin" id="t-b" rows="2" placeholder="' + esc(L(['Answer', 'جواب'])) + '"></textarea><input class="tin" id="t-dk" placeholder="' + esc(L(['Subject', 'المادة'])) + '"><button class="btn pri wide" id="c-go">' + esc(L(['Add', 'إضافة'])) + '</button></div>', function (sh) {
      var f = $('#t-f', sh), b = $('#t-b', sh); setTimeout(function () { f.focus(); }, 220);
      $('#c-go', sh).onclick = function () { if (!f.value.trim()) { Fx.shake(f); return; } if (!b.value.trim()) { Fx.shake(b); return; } var d = A.D(); d.cards = (d.cards || []).concat([{ f: f.value.trim(), b: b.value.trim(), deck: $('#t-dk', sh).value.trim(), next: 0, gap: 0 }]); A.saveNow(); f.value = ''; b.value = ''; f.focus(); A.__cardsDirty = true; A.toast(L(['Added', 'أُضيفت'])); };
    });
  };
  A.acts['c-imp'] = function () {
    A.sheet(L(['Import cards', 'استيراد بطاقات']), '<div class="ed"><p class="bk-help">' + esc(L(['One card per line: question = answer, tab-separated, or CSV (front,back,subject).', 'بطاقة في كل سطر: سؤال = جواب، أو مفصولة بمسافة جدولة أو فاصلة.'])) + '</p><button class="btn sec wide" id="ci-fb">' + A.icon('download', 18) + '<span>' + esc(L(['Choose a .txt or .csv file', 'اختر ملف txt أو csv'])) + '</span></button><input type="file" id="ci-f" accept=".txt,.csv,.tsv,text/plain,text/csv" hidden><label for="ci-dk" class="bk-help">' + esc(L(['Default subject (optional)', 'المادة الافتراضية (اختياري)'])) + '</label><input class="tin" id="ci-dk" placeholder="' + esc(L(['e.g. Biology', 'مثلًا: الأحياء'])) + '"><label for="ci-t" class="bk-help">' + esc(L(['Cards to import', 'البطاقات المراد استيرادها'])) + '</label><textarea class="tin" id="ci-t" rows="6" dir="auto" placeholder="' + esc(A.ar() ? 'البناء الضوئي = تحويل الضوء إلى غذاء في النبات\nالانقسام المتساوي = انقسام الخلية إلى خليتين متطابقتين' : 'Photosynthesis = Plants turning light into glucose\nMitosis = Cell division producing two identical cells') + '"></textarea><button class="btn pri wide" id="ci-go">' + esc(L(['Import cards', 'استيراد البطاقات'])) + '</button></div>', function (sh) {
      var fi = $('#ci-f', sh), ta = $('#ci-t', sh);
      $('#ci-fb', sh).onclick = function () { fi.click(); };
      fi.onchange = function () {
        if (!fi.files || !fi.files[0]) return;
        if (fi.files[0].size > MAX_CARD_BYTES) { A.toast(L(['That file is too large (max 2 MB)', 'هذا الملف كبير جدًا (الحد ٢ ميغابايت)'])); fi.value = ''; return; }
        var r = new FileReader(); r.onload = function () { ta.value = String(r.result || ''); }; r.readAsText(fi.files[0]);
      };
      $('#ci-go', sh).onclick = function () {
        var r = A.Cards.importText(ta.value, $('#ci-dk', sh).value);
        if (r.tooLarge) { A.toast(L(['That text is too large (max 2 MB)', 'هذا النص كبير جدًا (الحد ٢ ميغابايت)'])); return; }
        if (!r.added) { A.toast(L(r.skipped ? ['All those cards are already in your deck', 'كل هذه البطاقات موجودة بالفعل'] : ['No cards found. Use question = answer on each line.', 'لم يُعثر على بطاقات. استعمل سؤال = جواب في كل سطر.'])); return; }
        A.closeSheet(); A.toast(L(['Added ', 'أُضيف ']) + N(r.added) + L([' cards', ' بطاقة']) + (r.skipped ? ' · ' + N(r.skipped) + ' ' + L(['skipped', 'تم تخطيها']) : '')); A.rerender();
      };
    });
  };
  A.acts['c-exp'] = function () {
    var cards = A.D().cards || []; if (!cards.length) return;
    var txt = A.Cards.text(cards), fname = 'Miftah-cards-' + A.day() + '.csv';
    if (A.N.has()) A.N.call('exportFile', fname, txt);
    else { var u = URL.createObjectURL(new Blob([txt], { type: 'text/csv;charset=utf-8' })), a = document.createElement('a'); a.href = u; a.download = fname; a.click(); setTimeout(function () { URL.revokeObjectURL(u); }, 60000); A.toast(L(['Deck exported', 'تم تصدير البطاقات'])); }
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
    v.unmount = function () { if (!gone && un0) un0(); };
    v.mount = function (el) {
      m0(el);
      var x = $('#t-w-x', el); if (x) twoTap(x, function () { gone = true; var d = A.D(); d.deletedWork = d.deletedWork || {}; d.deletedWork[A.Sync.workId(w)] = A.now().getTime(); d.work.splice(+id, 1); A.saveNow(); A.go('write'); });
      var vb = $('#t-w-v', el); if (vb) vb.onclick = function () { A.picker(L(['Versions', 'النسخ']), w.versions.map(function (q, i) { return { v: String(i), t: new Date(q.t).toLocaleDateString(A.ar() ? 'ar-u-nu-arab' : 'en', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }) + ' · ' + N(words(q.text)) + ' ' + L(['words', 'كلمة']) }; }).reverse(), '', function (i) { var q = w.versions[+i]; w.versions.push({ t: A.now().getTime(), text: w.text }); w.text = q.text; w.t = A.now().getTime(); A.saveNow(); gone = true; A.rerender(); }); };
    };
    return v;
  };
  /* ---------- a timed paper against a real clock ---------- */
  A.V.paper = function (args) {
    if (!A.P()) return { redirect: 'home' };
    var room = args[0], list = C.rooms[room] ? forgedIn(room) : [];
    if (list.length < 4) return { redirect: 'study' };
    var tm = 0, left = 20 * 60, t0 = A.now().getTime();
    return {
      bare: true, html: '<div id="t-paper"></div>', unmount: function () { clearInterval(tm); Player.stop(); Voice.stop(); },
      mount: function (v) {
        var rng = A.rng(A.seed()), steps = [];
        rng.shuffle(list).slice(0, 15).forEach(function (sk) { var st = sk.review(rng); (Array.isArray(st) ? st.slice(0, 1) : [st]).forEach(function (x) { steps.push(Object.assign({}, x, { ph: 'solo', skill: sk.id, hint: null, noHelp: true })); }); });
        Player.start($('#t-paper', v), {
          steps: steps, hue: C.rooms[room].hue, rng: rng, mode: 'review', exam: true, onExit: function () { A.go('study'); },
          onDone: function (res, host) {
            clearInterval(tm); var d = A.D(), pct = res.solo ? Math.round(res.soloOk / res.solo * 100) : 0, weak = {};
            d.led.forEach(function (e) { if (e.t >= t0 && !e.ok && e.k !== 'forge') weak[e.s] = 1; });
            d.papers = (d.papers || []).concat([{ r: room, t: A.now().getTime(), p: pct, n: res.solo, s: 1200 - left }]).slice(-100); A.saveNow();
            var mm = Math.floor((1200 - left) / 60), wk = Object.keys(weak).map(C.skill).filter(Boolean).slice(0, 6);
            host.innerHTML = '<div class="tres ' + (pct >= 70 ? 'ok' : 'no') + '"><small>' + esc(L(C.rooms[room].name)) + '</small><h2>' + N(pct) + '%</h2><div class="fl-k"><span><b>' + N(res.soloOk) + '/' + N(res.solo) + '</b>' + esc(L(['correct', 'صحيحة'])) + '</span><span><b>' + N(mm) + L([' min', ' د']) + '</b>' + esc(L(['taken', 'استغرق'])) + '</span></div>' + (wk.length ? '<div class="card" style="margin:6px 0 12px"><h3>' + esc(L(['To strengthen', 'لتقويته'])) + '</h3>' + wk.map(function (k) { return '<a class="act" href="#/lesson/' + k.id + '"><span class="grow"><b>' + esc(L(k.title)) + '</b></span>' + A.icon('next', 16) + '</a>'; }).join('') + '</div>' : '') + '<a class="btn pri wide" href="#/study">' + esc(L(['Done', 'تم'])) + '</a></div>';
          }
        });
        var clock = document.createElement('div'); clock.className = 'pclock'; clock.setAttribute('role', 'timer'); clock.dir = 'ltr';
        var sp = $('.pl-sp', v); if (sp) sp.replaceWith(clock); else $('.pl-top', v).appendChild(clock);
        var paint = function () { clock.textContent = N(Math.floor(left / 60)) + ':' + A.num(('0' + (left % 60)).slice(-2)); clock.classList.toggle('hot', left <= 120); };
        paint();
        tm = setInterval(function () { left = Math.max(0, left - 1); paint(); if (left <= 0) { clearInterval(tm); Player.finishNow(); } }, 1000);
      }
    };
  };
  /* ---------- the record ---------- */
  var keys0 = A.V.keys;
  A.V.keys = function (a, r) {
    if (!teen()) return keys0(a, r);
    var p = A.P(), d = A.D(), st = A.stage(), tot = 0, strSum = 0, cnt = M.counts();
    var dueList = M.due().filter(function (x) { return !(p.off || {})[C.skill(x.s).room]; });
    var toneOf = function (pct) { return pct >= 75 ? 'ok' : pct >= 45 ? 'warn' : 'bad'; };
    var rows = C.order.filter(function (id) { return id !== 'quran' && !(p.off || {})[id]; }).map(function (id) {
      var R = C.rooms[id], n = 0, str = 0, all = 0, yMet = 0, yAll = 0;
      var mine = R.units.filter(function (u) { return u.band <= st && u.skills.length; });
      var nx = C.next(id), unit = nx && mine.filter(function (u) { return u.skills.indexOf(nx) >= 0; })[0];
      var y = unit ? unit.y : (window.Flow ? Flow.yearOf(p) : 1);
      if (mine.length && !mine.some(function (u) { return u.y === y; })) {
        var ys = mine.map(function (u) { return u.y; }).sort(function (a, b) { return a - b; });
        var below = ys.filter(function (v) { return v <= y; });
        y = below.length ? below[below.length - 1] : ys[0];
      }
      mine.forEach(function (u) {
        u.skills.forEach(function (s) {
          all++;
          var met = !!(d.keys[s.id] && d.keys[s.id].forged);
          if (met) { n++; str += M.light(s.id); }
          if (u.y === y) { yAll++; if (met) yMet++; }
        });
      });
      tot += n; strSum += str;
      var kept = n ? Math.round(str / n * 100) : null;
      var barPct = (yAll && yMet > 0) ? Math.round(yMet / yAll * 100) : (all ? Math.round(n / all * 100) : 0);
      var hasAny = yMet > 0 || n > 0;
      var countLbl = yAll
        ? N(yMet) + '/' + N(yAll) + (n > yMet ? ' · ' + N(n) + ' ' + esc(L(['total', 'إجمالًا'])) : '')
        : N(n) + '/' + N(all);
      return '<a class="sr h-' + R.hue + '" href="#/room/' + id + '">' +
        A.subjectMark(id, 'sm') +
        '<span class="sr-top"><span class="sr-n">' + esc(L(R.name)) + '</span><span class="sr-yr">' + esc(L(C.yearName(y))) + '</span></span>' +
        '<span class="sr-pills">' + (kept != null ? '<span class="rec-pill ' + toneOf(kept) + '">' + N(kept) + '% ' + esc(L(['recall', 'تذكّر'])) + '</span>' : '') + '</span>' +
        '<span class="sr-b"><i class="' + (hasAny ? 'has-any' : '') + '" style="width:' + barPct + '%"></i></span>' +
        '<span class="sr-meta">' + countLbl + '</span></a>';
    }).join('');
    var pp = d.papers || [], pAvg = pp.length ? Math.round(pp.slice(-10).reduce(function (s, x) { return s + x.p; }, 0) / Math.min(10, pp.length)) : null, certs = d.certs || [], h = Hifz.state();
    var recallPct = tot ? Math.round(strSum / tot * 100) : null;
    var onlyF = Math.max(0, cnt.forged - cnt.proven), onlyP = Math.max(0, cnt.proven - cnt.deep), onlyD = cnt.deep;
    var tierBar = tot ? '<div class="rkpi-tiers" aria-hidden="true">' +
      (onlyF ? '<i class="t-f" style="flex:' + onlyF + '"></i>' : '') +
      (onlyP ? '<i class="t-p" style="flex:' + onlyP + '"></i>' : '') +
      (onlyD ? '<i class="t-d" style="flex:' + onlyD + '"></i>' : '') + '</div>' : '';
    var tierSub = tot
      ? (cnt.proven ? N(cnt.proven) + ' ' + esc(L(['proven', 'مثبّت'])) + (cnt.deep ? ' · ' + N(cnt.deep) + ' ' + esc(L(['deep', 'راسخ'])) : '') : esc(L(['Forged · ready to prove', 'مُتقَن · جاهز للتثبيت'])))
      : esc(L(['Complete your first topic', 'أنهِ أول موضوع']));
    var curS = window.QURAN && window.QURAN.order[h.i];
    var ayCount = Object.keys(h.u).length, surDone = (h.finished || []).length;
    var kpiHtml = '<div class="rec-kpis">' +
      '<div class="rkpi"><span class="rkpi-ic gold">' + A.icon('keys', 22) + '</span><div class="rkpi-body"><span class="rkpi-lbl">' + esc(L(['Mastered', 'المُتقَن'])) + '</span><strong class="rkpi-val">' + N(tot) + '</strong><span class="rkpi-sub">' + tierSub + '</span>' + tierBar + '</div></div>' +
      '<div class="rkpi">' + (recallPct != null ? A.metricRing(recallPct, 58, N(recallPct) + '%', toneOf(recallPct)) : '<span class="rkpi-ic">' + A.icon('sparkle', 22) + '</span>') + '<div class="rkpi-body"><span class="rkpi-lbl">' + esc(L(['Remembered', 'التذكّر'])) + '</span>' + (recallPct == null ? '<strong class="rkpi-val">–</strong>' : '') + '<span class="rkpi-sub">' + (recallPct == null ? esc(L(['Tracked after first mastery', 'يظهر بعد أول إتقان'])) : dueList.length ? N(dueList.length) + ' ' + esc(L(['ready for recall', 'جاهز للمراجعة'])) : esc(L(['All mastered topics fresh', 'كل المواضيع المتقنة حاضرة'])) ) + '</span></div></div>' +
      (pAvg != null
        ? '<a class="rkpi" href="#/study">' + A.metricRing(pAvg, 58, N(pAvg) + '%', toneOf(pAvg)) + '<div class="rkpi-body"><span class="rkpi-lbl">' + esc(L(['Papers', 'الاختبارات'])) + '</span><span class="rkpi-sub">' + N(pp.length) + ' ' + esc(L([pp.length === 1 ? 'timed paper' : 'timed papers', 'اختبار موقّت'])) + '</span></div></a>'
        : '<a class="rkpi" href="#/study"><span class="rkpi-ic">' + A.icon('target', 22) + '</span><div class="rkpi-body"><span class="rkpi-lbl">' + esc(L(['Papers', 'الاختبارات'])) + '</span><strong class="rkpi-val">' + N(0) + '</strong><span class="rkpi-cta">' + esc(L(['Try a timed paper', 'جرّب اختبارًا موقّتًا'])) + ' →</span></div></a>') +
      '<a class="rkpi" href="#/room/quran"><span class="rkpi-ic">' + A.icon('book', 22) + '</span><div class="rkpi-body"><span class="rkpi-lbl">' + esc(L(['Qurʾān', 'القرآن'])) + '</span><strong class="rkpi-val">' + N(ayCount) + '</strong><span class="rkpi-sub">' + (surDone ? N(surDone) + ' ' + esc(L(['sūrahs', 'سور'])) + ' · ' : '') + esc(curS ? A.surahName(curS) : L(['Āyāt memorised', 'آيات محفوظة'])) + '</span></div></a>' +
      '</div>';
    var dd = function (t) { return new Date(t).toLocaleDateString(A.ar() ? 'ar-u-nu-arab' : 'en', { day: 'numeric', month: 'short' }); };
    var focusCard = dueList.length ? '<div class="card"><h3>' + esc(L(['Ready to strengthen', 'جاهز لتقوية التذكّر'])) + '</h3><p class="rs-sub" style="margin:4px 0 0">' + esc(L(['Topics whose memory is fading. A quick recall brings them back to 100%.', 'موضوعات بدأ تذكّرها يخبو؛ مراجعة سريعة تعيدها إلى ١٠٠٪.'])) + '</p><div class="rec-focus-list">' +
      dueList.slice(0, 4).map(function (x) {
        var sk = C.skill(x.s), R = C.rooms[sk.room], pct = Math.round(x.p * 100);
        return '<button type="button" class="rec-focus-item h-' + R.hue + '" data-a="room-open" data-id="' + esc(sk.id) + '">' + A.subjectMark(R.id, 'sm') + '<span class="grow"><b>' + esc(L(sk.title)) + '</b><small>' + esc(L(R.name)) + '</small></span><span class="rec-pill ' + toneOf(pct) + '">' + N(pct) + '%</span></button>';
      }).join('') + '</div></div>' : '';
    var recent = pp.slice(-5).reverse().map(function (x) { return '<div class="ev2"><span class="grow"><b>' + esc(L(C.rooms[x.r].name)) + '</b><small>' + dd(x.t) + '</small></span><span class="cnt">' + N(x.p) + '%</span></div>'; }).join('');
    var cs = certs.map(function (c) { return '<button class="ev2 wide" data-a="c-cert" data-r="' + c.r + '" data-y="' + c.y + '">' + A.icon('star', 18) + '<span class="grow"><b>' + esc(L(C.rooms[c.r].name)) + ' · ' + esc(L(C.yearName(c.y))) + '</b><small>' + N(c.p) + '%</small></span>' + A.icon('print', 18) + '</button>'; }).join('');
    return {
      html: head(L(['Record', 'السجل']), L(['Your mastery, memory strength, and weekly practice in one place.', 'إتقانك وقوة تذكّرك وتدريبك الأسبوعي في مكان واحد.'])) +
        '<div class="tw student-record">' + kpiHtml +
        '<div class="rec-grid">' +
          '<div class="rec-left">' +
            A.practiceWeek(p.id) +
            focusCard +
            (cs ? '<div class="card"><h3>' + esc(L(['Certificates', 'الشهادات'])) + '</h3>' + cs + '</div>' : '') +
            (recent ? '<div class="card"><h3>' + esc(L(['Recent papers', 'آخر الاختبارات'])) + '</h3>' + recent + '</div>' : '') +
            '<div class="card"><div class="rs-head"><h3>' + esc(L(['Official record', 'السجل الرسمي'])) + '</h3></div><p class="rs-sub">' + esc(L(['Print or save a clean transcript of every mastered topic and Qurʾān āyah.', 'اطبع أو احفظ كشفًا منظمًا بكل ما أتقنته وحفظته من القرآن.'])) + '</p><button class="btn sec wide" data-a="t-transcript">' + A.icon('print', 18) + '<span>' + esc(L(['Print transcript', 'طباعة كشف الدرجات'])) + '</span></button></div>' +
          '</div>' +
          '<div class="rec-right"><div class="card record-subjects"><div class="rs-head"><h3>' + esc(L(['Subjects', 'المواد'])) + '</h3></div><p class="rs-sub">' + esc(L(['Progress bar tracks your current year; pill shows memory recall of mastered topics.', 'الشريط يقيس تقدّم سنتك الحالية؛ والشارة تعرض قوة تذكّر ما أتقنته.'])) + '</p>' + rows + '</div></div>' +
        '</div></div>' + nav('keys')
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
