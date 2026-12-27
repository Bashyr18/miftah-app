/* The grown-up's side of the workbook: read a page, write on it in red, answer it; teach from a page on the big screen; and the press,
   which turns lessons into a bound workbook on paper. Child's pages are never scored here: a page is something to talk about. */
(function () {
  'use strict';
  var A = window.A, L = A.L, esc = A.esc, C = window.C, $ = A.$, Book = window.Book, N = function (n) { return A.num(n); };
  var $$ = function (s, e) { return Array.prototype.slice.call((e || document).querySelectorAll(s)); };
  var waits = Book.waits;
  Book.waiting = function (pid) { return Book.list(pid).filter(function (x) { return waits(x.d); }); };
  function bar(back, small, big, right) { return '<header class="bk-h h-gold"><a class="bk-x" href="#/' + back + '" aria-label="' + esc(L(['Back', 'رجوع'])) + '">' + A.icon('back', 22) + '</a><div class="grow"><small>' + esc(small) + '</small><b>' + esc(big) + '</b></div>' + (right || '') + '</header>'; }

  function read(pid, skill, page) {
    var p = A.profile(pid), d = Book.get(pid, skill, page), b = null; if (!p || !d) return { redirect: 'parent/' + pid + '/book' };
    return { bare: true, html: '<div class="bk-pane page">' + bar('parent/' + pid + '/book', p.name, Book.title(skill)) + (Book.returned(d) ? '<p class="bk-again">' + A.icon('note', 18) + '<span>' + esc(L(['Changed since you last looked, and shown to you again.', 'تغيّرت منذ آخر مرة رأيتها، وأُرسلت إليك من جديد.'])) + '</span></p>' : '') + '<div class="bk-in"></div><form class="bk-note"><input class="tin" maxlength="240" value="' + esc(d.back || '') + '" placeholder="' + esc(L(['Write a short note back about what you noticed', 'اكتب له ملاحظة قصيرة عما لفت انتباهك'])) + '" aria-label="' + esc(L(['Your reply', 'ردّك'])) + '"><button class="btn pri sm">' + esc(L(['Send', 'أرسل'])) + '</button></form></div>',
      mount: function (v) {
        b = Book.mount($('.bk-in', v), { skill: skill, page: page, pid: pid, mode: 'parent' }); if (waits(d) || (d.ask && Book.shown(d) === 'again')) { Book.looked(d); A.save(); }
        $('.bk-note', v).onsubmit = function (e) { e.preventDefault(); var x = b.data(), t = $('.bk-note input', v).value.trim(); if (t) x.back = t; else delete x.back; x.mt = Math.max(A.now().getTime(), (x.ask || 0) + 1); x.pv = x.t || 0; A.saveNow(); A.toast(L([p.name + ' will see it in the workbook.', 'سيراه ' + p.name + ' في دفتره.'])); };
      }, unmount: function () { if (b) b.off(); }, onBack: function () { A.go('parent/' + pid + '/book'); return 'handled'; } };
  }
  function shelf(pid) {
    var p = A.profile(pid); if (!p) return { redirect: 'parent' }; var all = Book.list(pid), wait = all.filter(function (x) { return waits(x.d); }), rest = all.filter(function (x) { return !waits(x.d); });
    var grid = function (l) { return '<div class="bk-grid">' + l.slice(0, 60).map(function (x) { var y = { skill: x.skill, page: x.page, d: Object.assign({}, x.d, { seen: 9e15 }) }; return Book.thumb(y, '#/parent/' + pid + '/book/' + x.skill + '/' + x.page, L(x.d.self === 3 ? ['“Nearly all of it”', '«معظمه»'] : x.d.self === 2 ? ['“Some of it”', '«بعضه»'] : x.d.self === 1 ? ['“Not yet”', '«ليس بعد»'] : Book.page(x.skill, x.page).n)); }).join('') + '</div>'; };
    return { html: '<div class="ph h-gold">' + A.woodHead() + '<a class="backp" href="#/parent/' + pid + '/today">' + A.icon('back', 18) + '<span>' + esc(p.name) + '</span></a><h1>' + esc(L(['Workbook', 'الدفتر'])) + '</h1></div><div class="wrap bk-shelf"><p class="bk-lead">' + esc(L(['Everything they wrote, drew and worked out. Open a page to mark it in red.', 'كل ما كتبه ورسمه وحلّه. افتح أي صفحة لتضيف ملاحظاتك بالأحمر.'])) + '</p><p style="margin-top:14px"><a class="btn sec" href="#/parent/' + pid + '/press">' + A.icon('print', 20) + '<span>' + esc(L(['Print a workbook', 'اطبع دفترًا'])) + '</span></a></p>' + (wait.length ? '<section><h2>' + esc(L(['Waiting for you', 'تنتظرك'])) + '</h2>' + grid(wait) + '</section>' : '') + (rest.length ? '<section><h2>' + esc(L(['All pages', 'كل الصفحات'])) + '</h2>' + grid(rest) + '</section>' : '') + (all.length ? '' : '<p class="bk-none">' + esc(L(['Nothing here yet. Every lesson has a workbook button at the top, and a page to write on near the end.', 'لا توجد صفحات محفوظة بعد. في أعلى كل درس زر للدفتر، وفي آخره صفحة خاصة للتطبيق.'])) + '</p>') + '</div>' };
  }

  /* ---------- the board: one page, big, for a grown-up to teach on ---------- */
  function board(skill, page) {
    if (!C.skill(skill)) return { redirect: 'parent' }; var b = null, f = Book.first(skill);
    return { bare: true, html: '<div class="bk-pane page board">' + bar('parent', L(['On the board', 'على السبورة']), Book.title(skill)) + '<div class="bk-in"></div></div>', mount: function (v) { b = Book.mount($('.bk-in', v), { skill: skill, page: page || (f ? f.id : 'free'), pid: A.S.cur, mode: 'board' }); }, unmount: function () { if (b) b.off(); } };
  }

  /* ---------- the press ---------- */
  var STAR = function () { var s = '<svg viewBox="-110 -110 220 220" fill="none" stroke="#b98c3f" stroke-linejoin="round">', i; for (var r = 100; r > 20; r *= .6) { s += '<path stroke-width="2.400" d="'; for (i = 0; i <= 16; i++) { var a = i * Math.PI / 8 - Math.PI / 2, k = i % 2 ? r * .765 : r; s += (i ? 'L' : 'M') + (Math.cos(a) * k).toFixed(1) + ' ' + (Math.sin(a) * k).toFixed(1); } s += 'Z"/>'; } for (i = 0; i < 8; i++) s += '<path stroke-width="1.400" d="M0 0L' + (Math.cos(i * Math.PI / 4) * 100).toFixed(1) + ' ' + (Math.sin(i * Math.PI / 4) * 100).toFixed(1) + '"/>'; return s + '<circle r="105" stroke-width="1.400"/></svg>'; };
  var mem = {};
  function press(pid) {
    var p = A.profile(pid); if (!p) return { redirect: 'parent' }; var st = A.stage(p), m = mem[pid] = mem[pid] || { mode: 'new', on: null, per: 1, key: true, cover: true, name: true, drop: {} }, seen = {}, week = [], late = [], cur = A.S.cur;
    var ok = function (id) { return C.skill(id) && !seen[id] && !C.skill(id).hifz && C.skill(id).room !== 'quran' && (seen[id] = 1); };
    /* pages are made for the reader's age, so they are made as that child */
    function as(f) { var c = A.S.cur; A.S.cur = pid; try { return f(); } finally { A.S.cur = c; } } void cur; void st;
    try { Flow.preview(pid, 7).forEach(function (d) { d.lessons.forEach(function (s) { if (ok(s.id)) week.push(s.id); }); }); } catch (e) { }
    var K = A.D(pid).keys || {}; Object.keys(K).filter(function (s) { return C.skill(s); }).sort(function (a, b) { return (K[b].lastOk || K[b].first || 0) - (K[a].lastOk || K[a].first || 0); }).slice(0, 12).forEach(function (s) { if (ok(s)) late.push(s); });
    if (!m.on) { m.on = {}; week.slice(0, 5).forEach(function (s) { m.on[s] = 1; }); }
    function sheets() {
      return as(function () {
        if (m.mode === 'mine') return Book.list(pid).reverse().filter(function (x) { return !m.drop[x.id]; }).map(function (x) { return { skill: x.skill, page: x.page, d: x.d }; });
        var out = []; Object.keys(m.on).filter(function (s) { return m.on[s]; }).forEach(function (s) { Book.pages(s).filter(function (g) { return !g.free; }).slice(0, m.per).forEach(function (g) { if (!m.drop[s + '~' + g.id]) out.push({ skill: s, page: g.id, d: {} }); }); }); return out;
      });
    }
    var row = function (id) { return '<label class="li bp-l h-' + C.rooms[C.skill(id).room].hue + '"><input type="checkbox" data-l="' + id + '"' + (m.on[id] ? ' checked' : '') + '><i class="rdot"></i><span class="grow"><b>' + esc(L(C.skill(id).title)) + '</b><small>' + esc(L(C.rooms[C.skill(id).room].name)) + '</small></span></label>'; };
    var fold = function (t, l) { return l.length ? '<details class="bp-u"' + (l.some(function (id) { return m.on[id]; }) ? ' open' : '') + '><summary>' + esc(t) + ' <small>' + N(l.length) + '</small></summary><div class="lst">' + l.map(row).join('') + '</div></details>' : ''; };
    var seg = function (k, v, t) { return '<button type="button" class="seg' + (String(m[k]) === String(v) ? ' on' : '') + '" data-o="' + k + '" data-v="' + v + '" aria-pressed="' + (String(m[k]) === String(v)) + '">' + esc(L(t)) + '</button>'; };
    var tick = function (k, t) { return '<label class="li bp-l"><input type="checkbox" data-t="' + k + '"' + (m[k] ? ' checked' : '') + '><span class="grow"><b>' + esc(L(t)) + '</b></span></label>'; };
    function rooms() { return C.order.filter(function (r) { return r !== 'quran' && C.rooms[r].units.some(function (u) { return u.band <= st; }); }); }
    function list(r) { return C.rooms[r].units.filter(function (u) { return u.band <= st && u.band >= Math.max(1, st - 1); }).map(function (u) { return '<details class="bp-u"><summary>' + esc(L(u.title)) + '</summary><div class="lst">' + u.skills.filter(function (s) { return !/\.p2$/.test(s.id); }).map(function (s) { return row(s.id); }).join('') + '</div></details>'; }).join(''); }
    return {
      html: '<div class="ph h-gold">' + A.woodHead() + '<a class="backp" href="#/parent/' + pid + '/make">' + A.icon('back', 18) + '<span>' + esc(p.name) + '</span></a><h1>' + esc(L(['Make a workbook', 'اصنع دفترًا'])) + '</h1></div><div class="wrap bp"><div class="bp-side"><div class="segs">' + seg('mode', 'new', ['New pages', 'صفحات جديدة']) + seg('mode', 'mine', ['What they wrote', 'ما كتبه']) + '</div><div class="bp-new"' + (m.mode === 'new' ? '' : ' hidden') + '>' +
        (week.length ? '<div class="card"><h3>' + esc(L(['Coming this week', 'هذا الأسبوع'])) + '</h3><div class="lst">' + week.slice(0, 8).map(row).join('') + '</div>' + fold(L(['More this week', 'بقية هذا الأسبوع']), week.slice(8)) + fold(L(['Learned lately', 'تعلّمه مؤخرًا']), late) + '</div>' : late.length ? '<div class="card"><h3>' + esc(L(['Learned lately', 'تعلّمه مؤخرًا'])) + '</h3><div class="lst">' + late.map(row).join('') + '</div></div>' : '') +
        '<div class="card"><h3>' + esc(L(['Any lesson', 'أيّ درس'])) + '</h3><select class="tin" id="bp-r" aria-label="' + esc(L(['Subject', 'المادة'])) + '"><option value="">' + esc(L(['Choose a subject', 'اختر مادة'])) + '</option>' + rooms().map(function (r) { return '<option value="' + r + '">' + esc(L(C.rooms[r].name)) + '</option>'; }).join('') + '</select><div id="bp-list"></div></div><div class="card"><h3>' + esc(L(['Pages for each lesson', 'صفحات كل درس'])) + '</h3><div class="segs">' + seg('per', 1, ['One', 'واحدة']) + seg('per', 2, ['Two', 'اثنتان']) + seg('per', 9, ['All', 'الكل']) + '</div></div></div><div class="card"><div class="lst">' + tick('cover', ['Cover and contents', 'غلاف وفهرس']) + tick('name', ['Their name on every page', 'الاسم على كل صفحة']) + '<div class="bp-k"' + (m.mode === 'new' ? '' : ' hidden') + '>' + tick('key', ['Answer pages at the end', 'صفحات الإجابات في النهاية']) + '</div></div></div></div><div class="bp-main"><div class="bp-go"><b id="bp-n" aria-live="polite"></b><button class="btn pri" id="bp-p">' + A.icon('print', 20) + '<span>' + esc(L(['Print or save as PDF', 'اطبع أو احفظ PDF'])) + '</span></button></div><div class="bp-sheets" id="bp-s"></div></div></div>',
      mount: function (v) {
        function paint() {
          var s = sheets(), n = as(function () { return plan(s, m).n; }); if (!s.length) n = 0;
          $('#bp-n', v).textContent = !s.length ? L(m.mode === 'mine' ? ['No workbook pages yet', 'لا توجد صفحات مكتوبة بعد'] : ['Choose at least one lesson', 'اختر درسًا واحدًا على الأقل']) : L([n === 1 ? '1 page' : n + ' pages', A.arCount(n, ['صفحة واحدة', 'صفحتان', 'صفحات', 'صفحة'])]); $('#bp-p', v).disabled = !s.length;
          as(function () { $('#bp-s', v).innerHTML = s.slice(0, 48).map(function (x) { var g = Book.page(x.skill, x.page); return '<figure class="h-' + C.rooms[C.skill(x.skill).room].hue + '"><span class="bk-th">' + Book.svg(x.skill, g, x.d) + '</span><figcaption>' + esc(L(C.skill(x.skill).title)) + '</figcaption><button type="button" data-x="' + x.skill + '~' + x.page + '" aria-label="' + esc(L(['Remove this page', 'احذف هذه الصفحة'])) + '">' + A.icon('close', 18) + '</button></figure>'; }).join('') + (s.length > 48 ? '<p class="bp-more">' + esc(L([(s.length - 48) + ' more will print. Only the first 48 are shown here.', 'وستُطبع أيضًا ' + A.num(s.length - 48) + ' من الصفحات بعدها. تظهر هنا أول ' + A.num(48) + ' فقط.'])) + '</p>' : ''); });
        }
        v.addEventListener('change', function (e) { var t = e.target; if (t.dataset.l) { m.on[t.dataset.l] = t.checked ? 1 : 0; Object.keys(m.drop).forEach(function (k) { if (k.split('~')[0] === t.dataset.l) delete m.drop[k]; }); $$('[data-l="' + t.dataset.l + '"]', v).forEach(function (q) { q.checked = t.checked; }); paint(); } else if (t.dataset.t) { m[t.dataset.t] = t.checked; paint(); } else if (t.id === 'bp-r') $('#bp-list', v).innerHTML = t.value ? list(t.value) : ''; });
        v.addEventListener('click', function (e) { var b = e.target.closest('[data-o],[data-x]'); if (!b) return; if (b.dataset.x) { m.drop[b.dataset.x] = 1; paint(); return; } var k = b.dataset.o; m[k] = k === 'per' ? +b.dataset.v : b.dataset.v; $$('[data-o="' + k + '"]', v).forEach(function (q) { q.classList.toggle('on', q === b); q.setAttribute('aria-pressed', q === b); }); if (k === 'mode') { $('.bp-new', v).hidden = $('.bp-k', v).hidden = m.mode !== 'new'; m.drop = {}; } paint(); });
        $('#bp-p', v).onclick = function () { as(function () { Print.send(Book.bind(sheets(), pid, m), 'Miftah-workbook-' + (p.name || '')); }); };
        paint();
      }
    };
  }
  /* ---------- the binding ----------
     Paper is measured in millimetres on A4 less the margins. A page's drawing prints at its true width; what is left under it, when that is
     worth having, becomes room to draw or ruled notes, so no sheet comes out a third empty. The answers share pages: several to a side, each
     with the number of the page it answers, and an answer that is only a sentence takes only a sentence's room. */
  var W = 182, BODY = 243, TOC = 20, ACOL = 212;
  var BIND = '<style>#printroot .pp.bkp,#printroot .pp.bkw{padding-left:14mm;padding-right:14mm}.bkp .bkp-p{text-wrap:pretty}.bkp .bkp-b.fit{flex:0 1 var(--h)}.bkm{flex:1 1 0;min-height:0;margin-top:5mm!important}.bkm b{font-size:11pt;color:#6b4d16}' +
    '.bkr{flex:none;border:1.200pt solid #b3261e;border-radius:3mm;padding:2.500mm 3.500mm;margin:0 0 4mm;font-size:12.500pt;line-height:1.4}.bkr b{display:block;font-size:9.500pt;color:#b3261e}' +
    '.bko{width:100%;border-collapse:collapse}.bko td{border-bottom:.8pt solid #cdbf9c;padding:2.400mm 1.500mm;vertical-align:middle;line-height:1.25}.bko td:first-child{width:9mm;padding-inline-start:0}.bko i{display:block;width:5.500mm;height:5.500mm;border:1.100pt solid #6b5f4c;border-radius:1.200mm}.bko b{display:block;font-size:13pt}.bko small{display:block;font-size:10pt;color:#55493a;margin-top:.4mm}.bko td:last-child{width:14mm;text-align:end;font-size:13pt;font-weight:700;color:#6b4d16;padding-inline-end:0}' +
    '.bka{flex:1 1 0;min-height:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 7mm;align-items:start}.bka article{padding:0 0 4mm;margin:0 0 4mm;border-bottom:.8pt solid #cdbf9c}.bka article:last-child{border-bottom:0}.bka small{display:block;font-size:9pt;color:#6b4d16;font-weight:700}.bka b{display:block;font-size:12.500pt;line-height:1.25}.bka p{margin:1.200mm 0 0;font-size:11.500pt;line-height:1.38;color:#155c3d}.bka svg.bk-svg{display:block;width:100%;height:auto;max-height:84mm;margin-top:2mm}' +
    '.pp.bkc{padding:0!important}.bkc>svg{position:absolute;inset:0;width:100%;height:100%}.bkc-p{position:relative;width:128mm;background:#fff;border:1.200pt solid #7a4a2a;outline:.6pt solid #b98c3f;outline-offset:2.200mm;border-radius:3mm;padding:14mm 12mm 13mm;display:flex;flex-direction:column;align-items:center;gap:6mm;box-shadow:0 0 0 5mm #fff}.bkc-p svg{width:38mm;height:38mm}.bkc-p h1{font-size:34pt;margin:0;line-height:1.1;font-weight:700}.bkc-p u{text-decoration:none;display:block;width:100%;border-bottom:1.200pt solid #1b1610;font-size:22pt;padding-bottom:1mm;min-height:12mm;line-height:1.3}.bkc-p p{font-size:13pt;margin:0;color:#55493a}</style>';
  /* the cover is the carved door in line: eight-pointed stars whose points meet, and the crosses between them */
  function lattice() {
    var ring = function (R, r) { var d = '', i; for (i = 0; i < 16; i++) { var a = i * Math.PI / 8, k = i % 2 ? r : R; d += (i ? 'L' : 'M') + (15 + Math.cos(a) * k).toFixed(2) + ' ' + (15 + Math.sin(a) * k).toFixed(2); } return d + 'Z'; };
    return '<svg viewBox="0 0 210 297" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><pattern id="bkl" width="30" height="30" patternUnits="userSpaceOnUse" y="-1.500"><path d="' + ring(15, 11.5) + '" fill="#fbf4e4" stroke="#8a5a34" stroke-width=".55" stroke-linejoin="round"/><path d="' + ring(8.4, 6.4) + '" fill="#fff" stroke="#b98c3f" stroke-width=".45" stroke-linejoin="round"/><circle cx="15" cy="15" r="1.700" fill="none" stroke="#b98c3f" stroke-width=".45"/></pattern></defs><rect x="15" y="13.500" width="180" height="270" fill="url(#bkl)"/><rect x="15" y="13.500" width="180" height="270" fill="none" stroke="#7a4a2a" stroke-width="1.200"/><rect x="12.500" y="11" width="185" height="275" fill="none" stroke="#b98c3f" stroke-width=".4"/></svg>';
  }
  function rowsOf(t, per) { return Math.max(1, Math.ceil(String(t || '').length / per)); }
  /* which sheets there will be: one place decides it, so the number on the button is the number that prints */
  function plan(s, m) {
    var front = m.cover && s.length ? 1 + Math.ceil(s.length / TOC) : 0, ans = [];
    if (m.mode === 'new' && m.key) {
      var col = null, page = null, used = 0;
      s.forEach(function (x, i) {
        var g = Book.page(x.skill, x.page); if (!g.key && !g.say) return;
        var h = 13 + 5.6 * (rowsOf(Book.title(x.skill), 34) - 1) + (g.say ? 1.2 + 5.7 * rowsOf(L(g.say), 40) : 0) + (g.key ? 2 + Math.min(84, g.h * .0875) : 0);
        if (!col || used + h > ACOL) { if (!page || page.length === 2) { page = []; ans.push(page); } col = []; page.push(col); used = 0; }
        col.push({ x: x, g: g, n: front + i + 1, h: h }); used += h;
      });
      /* a last side with one full column and one empty one is shared between the two */
      if (page && page.length === 1 && col.length > 1) { var top = 0, k = 0; while (k < col.length - 1 && top + col[k].h / 2 < used / 2) top += col[k++].h; if (k) page.push(col.splice(k)); }
    }
    return { front: front, ans: ans, n: front + s.length + ans.length };
  }
  Book.bindPlan = plan;
  Book.bind = function (s, pid, m) {
    var p = A.profile(pid), who = m.name === false ? '' : p.name, dir = A.ar() ? 'rtl' : 'ltr', st = A.stage(p), loc = A.ar() ? 'ar-u-nu-arab' : 'en-GB', pl = plan(s, m), h = Book.CSS + BIND;
    var date = A.now().toLocaleDateString(loc, { month: 'long', year: 'numeric' }), mine = m.mode === 'mine', book = L(['My workbook', 'دفتري']);
    var head = function (kick, title, day) { return '<header class="pp-h"><div class="pp-ti"><small>' + esc(kick) + '</small><b>' + esc(title) + '</b></div><div class="pp-who"><span>' + esc(L(['Name', 'الاسم'])) + '<u>' + esc(who) + '</u></span>' + (day == null ? '' : '<span>' + esc(L(['Date', 'التاريخ'])) + '<u>' + esc(day) + '</u></span>') + '</div></header>'; };
    var foot = function (mid, n) { return '<footer class="pp-f"><span>' + esc(L(['Miftāḥ workbook', 'دفتر مفتاح'])) + '</span><span>' + esc(mid) + '</span><span class="bk-no">' + N(n) + '</span></footer>'; };
    if (pl.front) {
      h += '<section class="pp bkc" dir="' + dir + '">' + lattice() + '<div class="bkc-p">' + STAR() + '<h1>' + esc(book) + '</h1><u>' + (who ? esc(who) : '&nbsp;') + '</u><p>' + esc(date) + '</p></div></section>';
      for (var t = 0; t < pl.front - 1; t++) {
        var part = s.slice(t * TOC, (t + 1) * TOC), last = t === pl.front - 2;
        h += '<section class="pp bkw" dir="' + dir + '">' + head(book, L(['Contents', 'المحتويات'])) + '<div class="pp-b"><table class="bko">' + part.map(function (x, i) { return '<tr><td><i></i></td><td><b>' + esc(Book.title(x.skill)) + '</b><small>' + esc(L(C.rooms[C.skill(x.skill).room].name) + ' · ' + L(Book.page(x.skill, x.page).n)) + '</small></td><td>' + N(pl.front + t * TOC + i + 1) + '</td></tr>'; }).join('') +
          (last && pl.ans.length ? '<tr><td></td><td><b>' + esc(L(['Answers', 'الإجابات'])) + '</b></td><td>' + N(pl.front + s.length + 1) + '</td></tr>' : '') + '</table>' + (last && part.length <= 12 ? '<div class="box fill bkm"><b>' + esc(L(['Notes', 'ملاحظات'])) + '</b><div class="lines"></div></div>' : '') + '</div>' + foot(date, t + 2) + '</section>';
      }
    }
    h += s.map(function (x, i) {
      var g = Book.page(x.skill, x.page), d = x.d || {}, ask = A.num(L(g.p)), sub = g.sub ? L(g.sub) : '', back = mine && d.back ? d.back : '', full = Book.paper(g, d).h * W / 1000;
      var left = BODY - 6.2 * rowsOf(ask + ' ' + sub, 78) - 9 * (rowsOf(Book.title(x.skill), 32) - 1) - (back ? 14 + 6 * rowsOf(back, 78) : 0) - full;
      return '<section class="pp bkp" dir="' + dir + '">' + head(L(C.rooms[C.skill(x.skill).room].name), Book.title(x.skill), d.t ? new Date(d.t).toLocaleDateString(loc, { day: 'numeric', month: 'short' }) : '') + '<div class="bkp-p">' + esc(ask) + (sub ? ' <span>' + esc(sub) + '</span>' : '') + '</div>' + (back ? '<div class="bkr"><b>' + esc(L(['What a grown-up wrote back', 'ردّ من الكبار'])) + '</b>' + esc(back) + '</div>' : '') +
        '<div class="bkp-b fit" style="--h:' + full.toFixed(1) + 'mm">' + Book.svg(x.skill, g, d) + '</div>' +
        (left > 40 && !mine ? '<div class="box fill bkm"><b>' + esc(L(st < 2 ? ['More room to draw or write', 'مساحة أخرى للرسم أو الكتابة'] : ['My notes and working', 'ملاحظاتي وخطواتي'])) + '</b>' + (st < 2 ? '' : '<div class="lines"></div>') + '</div>' : left > 6 ? '<div style="flex:1"></div>' : '') + foot(L(g.n), pl.front + i + 1) + '</section>';
    }).join('');
    return h + pl.ans.map(function (cols, i) {
      return '<section class="pp bkw" dir="' + dir + '">' + head(L(['For whoever marks it', 'لمن يصحّح']), L(['Answers', 'الإجابات'])) + '<div class="bka">' + cols.map(function (c) { return '<div>' + c.map(function (q) { return '<article><small>' + esc(L(['Page ', 'صفحة '])) + N(q.n) + '</small><b>' + esc(Book.title(q.x.skill)) + '</b>' + (q.g.say ? '<p>' + esc(A.num(L(q.g.say))) + '</p>' : '') + (q.g.key ? Book.svg(q.x.skill, q.g, q.x.d, { key: true, blank: true }) : '') + '</article>'; }).join('') + '</div>'; }).join('') + '</div>' + foot(L(['Answers', 'الإجابات']), pl.front + s.length + i + 1) + '</section>';
    }).join('');
  };

  /* ---------- where grown-ups already look ---------- */
  var par0 = A.V.parent;
  A.V.parent = function (args, r) {
    if (args && (args[1] === 'book' || args[1] === 'press' || args[0] === 'board')) { if (A.grownOpen && !A.grownOpen()) return par0(args, r); if (args[0] === 'board') return board(args[1], args[2]); if (args[1] === 'press') return press(args[0]); return args[2] ? read(args[0], args[2], args[3]) : shelf(args[0]); }
    var v = par0(args, r); if (!v || !v.html || (A.grownOpen && !A.grownOpen()) || !args || !A.profile(args[0]) || A.stage(A.profile(args[0])) < 1) return v; var pid = args[0], tab = args[1] || 'today';
    if (tab === 'make') { var h = '<a class="bp-door" href="#/parent/' + pid + '/press"><span class="bp-stack" aria-hidden="true"><i></i><i></i><i>' + STAR() + '</i></span><span class="grow"><b>' + esc(L(['Make a workbook', 'اصنع دفترًا'])) + '</b><small>' + esc(L(['Pages from their own lessons, ready to print with a cover, a contents page and answers', 'صفحات من دروسه جاهزة للطباعة مع غلاف وفهرس وإجابات'])) + '</small></span>' + A.icon('next', 20) + '</a>', i = v.html.indexOf('<!--door-->'); if (i >= 0) v.html = v.html.slice(0, i) + h + v.html.slice(i); }
    return v;
  };
  A.acts['bk-board'] = function (t) { A.closeSheet(); A.go('parent/board/' + t.dataset.s); };
})();
