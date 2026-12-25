/* The workbook: a page of every lesson that is the child's own. Written on inside the lesson, beside it on a wide screen, or later from
   the shelf; kept on the device and in the family file; shown to a grown-up only when the child chooses; printed like any other paper.
   No machine marks it. "Compare" shows the lesson's own answer, and the child says how close they were.
   Kept in D.wb: { 'lesson~page': {s strokes, x typed words, mk + mx a grown-up's red, t, mt, sd which set of sums, b paper, self, ask, back} } */
(function () {
  'use strict';
  var A = window.A, L = A.L, esc = A.esc, C = window.C, $ = A.$, Book = window.Book;
  var $$ = function (s, e) { return Array.prototype.slice.call((e || document).querySelectorAll(s)); };
  var shelf = function (pid) { var d = A.D(pid); return d.wb = d.wb && typeof d.wb === 'object' ? d.wb : {}; };
  function any(x) { return !!x && ((x.s || []).length > 0 || (x.x || []).length > 0); }
  Book.any = any;
  Book.list = function (pid, skill) { var b = (A.D(pid) || {}).wb || {}; return Object.keys(b).filter(function (k) { return any(b[k]) && (!skill || k.split('~')[0] === skill) && C.skill(k.split('~')[0]) && Book.page(k.split('~')[0], k.split('~')[1]); }).sort(function (a, c) { return (b[c].t || 0) - (b[a].t || 0); }).map(function (k) { var v = k.split('~'); return { id: k, skill: v[0], page: v[1], d: b[k] }; }); };
  Book.get = function (pid, skill, page) { return ((A.D(pid) || {}).wb || {})[skill + '~' + page]; };
  /* two devices, one page: the newer writing stands, and what only the older one had is offered back, never lost */
  Book.merge = function (a, b) {
    var out = {}; [a || {}, b || {}].forEach(function (src) { Object.keys(src).forEach(function (k) {
      var x = src[k], y = out[k]; if (!x || typeof x !== 'object') return; if (!y) { out[k] = x; return; }
      var n = (x.t || 0) > (y.t || 0) ? x : y, o = n === x ? y : x, r = Object.assign({}, n), m = (x.mt || 0) > (y.mt || 0) ? x : y; ['mk', 'mx', 'mt', 'back'].forEach(function (f) { if (m[f] != null) r[f] = m[f]; else delete r[f]; });
      r.pseen = Math.max(x.pseen || 0, y.pseen || 0) || undefined; r.seen = Math.max(x.seen || 0, y.seen || 0) || undefined; r.done = Math.max(x.done || 0, y.done || 0) || undefined;
      var gone = (o.s || []).filter(function (s) { return (n.s || []).indexOf(s) < 0; }); if (gone.length && (o.t || 0) !== (n.t || 0)) r.alt = o.s; out[k] = r;
    }); }); return out;
  };
  Book.skillPages = function (id) { return Book.pages(id); };
  /* the whole page as one drawing */
  Book.svg = function (skill, pg, d, o) {
    o = o || {}; var p = typeof pg === 'string' ? Book.page(skill, pg) : pg; if (!p) return ''; d = d || {}; var K = Scene.K, base = o.key && p.key ? p.key(d.sd, d) : p.bg(d.sd, d); void K;
    return '<svg class="bk-svg" viewBox="0 0 1000 ' + p.h + '" direction="ltr" preserveAspectRatio="xMidYMin meet" aria-hidden="true">' + base + (o.blank ? '' : Pen.svg(d.s) + Pen.words(d.x, p.h) + Pen.svg(d.mk) + Pen.words(d.mx, p.h)) + '</svg>';
  };
  function title(skill) { var k = C.skill(skill); return k ? L(k.title) : ''; }
  Book.title = title;

  var SELF = [['Nearly all of it', 'معظمه', 3], ['Some of it', 'بعضه', 2], ['Not yet', 'ليس بعد', 1]];
  var ic = function (d) { return '<svg class="ic" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.900" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; };
  var I2 = { book: ic('<path d="M12 6c-2-1.700-5-2-8-1.500V19c3-.5 6-.2 8 1.500 2-1.700 5-2 8-1.500V4.500C17 4 14 4.300 12 6z"/><path d="M12 6v14.500"/>'), cmp: ic('<rect x="3.500" y="5" width="8" height="14" rx="1.500"/><path d="M14.500 5H19a1.500 1.500 0 0 1 1.500 1.500v11A1.500 1.500 0 0 1 19 19h-4.500" stroke-dasharray="2.500 2.500"/>'), big: ic('<path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"/>'), more: ic('<circle cx="5.500" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="18.500" cy="12" r="1"/>'), show: ic('<path d="M4 12l16-7-5 15-3.500-6z"/><path d="M11.500 14L20 5"/>'), play: ic('<path d="M7 5l11 7-11 7z"/>') };
  Book.icon = I2;

  /* ---------- a page, ready to write on ----------
     o: {skill, page, pid, mode 'child' | 'parent' | 'board' | 'look', tight (inside a lesson), pages (show the tabs), onPage, onChange} */
  Book.mount = function (host, o) {
    var pages = Book.pages(o.skill), at = pages.filter(function (p) { return p.id === o.page; })[0] || pages[0], pen = null, d = null, cmp = false, red = o.mode === 'parent', board = o.mode === 'board', edit = o.mode !== 'look', store = board ? (A.S.boards = A.S.boards || {}) : null;
    function key() { return o.skill + '~' + at.id; }
    function save() {
      var now = A.now().getTime(), book = store || shelf(o.pid); if (red) d.mt = now; else { d.t = now; if (d.done) delete d.done; }
      if (!red && !any(d) && !d.mk && !d.b) delete book[key()]; else book[key()] = d;
      if (store) { var ks = Object.keys(store); while (ks.length > 24) { ks.sort(function (a, b) { return (store[a].t || 0) - (store[b].t || 0); }); delete store[ks.shift()]; } }
      A.save(); acts(); if (o.onChange) o.onChange(d, at);
    }
    function acts() {
      var h = $('.bk-acts', host); if (!h) return; var b = '', hasKey = !!(at.key || at.say);
      if (edit && hasKey) b += '<button type="button" class="bk-a' + (cmp ? ' on' : '') + '" data-k="cmp" aria-pressed="' + cmp + '">' + I2.cmp + '<span>' + esc(L(cmp ? ['My page', 'صفحتي'] : ['Compare', 'قارن'])) + '</span></button>';
      if (at.free && edit) b += '<button type="button" class="bk-a" data-k="paper">' + I2.book + '<span>' + esc(L(['Paper', 'الورق'])) + '</span></button>';
      if (o.mode === 'child' && !o.tight) b += '<button type="button" class="bk-a" data-k="ask"' + (any(d) && !d.ask ? '' : ' disabled') + '>' + I2.show + '<span>' + esc(L(d.ask ? ['Shared', 'أُرسلت'] : ['Show parent', 'أرِها'])) + '</span></button>';
      if (red || o.mode === 'look') b += '<button type="button" class="bk-a" data-k="play"' + (any(d) ? '' : ' disabled') + '>' + I2.play + '<span>' + esc(L(['Replay writing', 'شاهدها تُكتب'])) + '</span></button>';
      if (!o.tight) b += '<button type="button" class="bk-a ico" data-k="more" aria-label="' + esc(L(['More', 'المزيد'])) + '">' + I2.more + '</button>'; else b += '<button type="button" class="bk-a ico" data-k="big" aria-label="' + esc(L(['Expand full page', 'افتح الصفحة كاملة'])) + '">' + I2.big + '</button>';
      h.innerHTML = b;
    }
    function draw() { pen.bg(cmp && at.key ? at.key(d.sd, d) : at.bg(d.sd, d)); }
    function say() {
      var s = $('.bk-say', host); if (!s) return; s.hidden = !cmp; if (!cmp) { s.innerHTML = ''; return; }
      s.innerHTML = (at.say ? '<p><b>' + esc(L(['Example answer', 'إجابة جيدة'])) + '</b> ' + esc(A.num(L(at.say))) + '</p>' : '') + (o.mode === 'child' && any(d) ? '<div class="bk-self" role="group" aria-label="' + esc(L(['How close was your answer?', 'كم اقتربت؟'])) + '"><span>' + esc(L(['How close was your answer?', 'كم اقتربت؟'])) + '</span>' + SELF.map(function (x) { return '<button type="button" data-self="' + x[2] + '" class="' + (d.self === x[2] ? 'on' : '') + '" aria-pressed="' + (d.self === x[2]) + '">' + esc(L(x)) + '</button>'; }).join('') + '</div>' : '');
    }
    function show(p) {
      if (pen) pen.off(); at = p; cmp = false; d = (store || shelf(o.pid))[key()] || {}; if (d.mt && !red && o.mode === 'child' && !(d.seen >= d.mt)) { d.seen = d.mt; A.save(); }
      var tabs = o.tight || pages.length < 2 ? '' : '<div class="bk-tabs" role="tablist">' + pages.map(function (x) { var g = (store || shelf(o.pid))[o.skill + '~' + x.id]; return '<button type="button" role="tab" class="bk-tab' + (x === at ? ' on' : '') + '" aria-selected="' + (x === at) + '" data-pg="' + x.id + '">' + (any(g) ? '<i></i>' : '') + esc(L(x.n)) + '</button>'; }).join('') + '</div>';
      host.innerHTML = '<div class="bk' + (o.tight ? ' tight' : '') + '" data-mode="' + (o.mode || 'child') + '">' + tabs + '<div class="bk-top"><div class="bk-p">' + (o.tight ? '' : '<p>' + esc(A.num(L(at.p))) + '</p>') + (at.sub ? '<small>' + esc(L(at.sub)) + '</small>' : '') + (at.bank && !red ? '<div class="bk-bank">' + at.bank.map(function (w) { return '<span>' + esc(w) + '</span>'; }).join('') + '</div>' : '') + (d.back && !red ? '<div class="bk-back"><b>' + esc(L(['Note from your parent', 'من وليّ أمرك'])) + '</b> ' + esc(d.back) + '</div>' : '') + '</div><div class="bk-acts"></div></div><div class="bk-say" hidden aria-live="polite"></div><div class="bk-pen"></div></div>';
      pen = Pen.mount($('.bk-pen', host), { h: at.h, bg: at.bg(d.sd, d), data: d, red: red, edit: edit, tight: !!o.tight, size: A.stage() <= 1 ? 48 : 38, label: L(at.n) + '. ' + L(at.p), change: save }); acts(); if (o.onPage) o.onPage(at);
      var on = $('.bk-tab.on', host); if (on && on.scrollIntoView) { var bar = on.parentNode; bar.scrollLeft = on.offsetLeft - bar.clientWidth / 2 + on.offsetWidth / 2; }
    }
    host.onclick = function (e) {
      var b = e.target.closest('button'); if (!b || !host.contains(b)) return; var k = b.dataset.k;
      if (b.dataset.pg) { show(pages.filter(function (p) { return p.id === b.dataset.pg; })[0]); return; }
      if (b.dataset.self) { d.self = +b.dataset.self; save(); say(); if (d.self < 3) { Pen.pick.c = 'g'; Pen.pick.t = 'p'; cmp = false; draw(); acts(); say(); var sheet = $('.pn-t[data-pt="p"]', host); if (sheet) { sheet.click(); var pp = $('.pn-pop', host); if (pp) pp.hidden = true; } A.toast(L(['Switched to green pen. Add what you missed.', 'القلم الأخضر: أضف ما نقص.'])); } else if (window.Fx) Fx.bloomAt(b, '#f1d59e'); return; }
      if (k === 'cmp') { cmp = !cmp; draw(); acts(); say(); }
      else if (k === 'ask') { d.ask = A.now().getTime(); save(); A.toast(L(['Shared. Your parent can see this page now.', 'سيرى وليّ أمرك هذه الصفحة.'])); }
      else if (k === 'play') pen.replay();
      else if (k === 'big') Book.open({ skill: o.skill, page: at.id, pid: o.pid, mode: o.mode, done: function () { show(at); } });
      else if (k === 'paper') A.sheet(L(['Choose the paper', 'اختر الورق']), '<div class="bk-papers">' + Book.PAPER.map(function (x) { return '<button type="button" data-b="' + x[0] + '"' + ((d.b || 'plain') === x[0] ? ' class="on"' : '') + '><svg viewBox="0 0 1000 700">' + Book.T[x[0]](Object.assign({ h: 700 }, x[2])).bg() + '</svg><span>' + esc(L(x[1])) + '</span></button>'; }).join('') + '</div>', function (sh) { $$('[data-b]', sh).forEach(function (q) { q.onclick = function () { d.b = q.dataset.b; save(); draw(); A.closeSheet(); }; }); });
      else if (k === 'more') more();
    };
    function more() {
      var it = function (k, i, t, s) { return '<button type="button" class="li" data-m="' + k + '">' + i + '<span class="grow"><b>' + esc(L(t)) + '</b>' + (s ? '<small>' + esc(L(s)) + '</small>' : '') + '</span></button>'; };
      A.sheet(title(o.skill), '<div class="lst bk-more">' + it('print', A.icon('print', 20), ['Print this page', 'اطبع هذه الصفحة'], ['Includes your writing, or saves as a PDF', 'مع الكتابة التي عليها، أو احفظها PDF']) + it('blank', A.icon('print', 20), ['Print blank page', 'اطبعها فارغة'], ['To fill in by hand', 'لإنجازها على الورق']) + (any(d) ? it('play', I2.play, ['Replay writing', 'شاهدها تُكتب']) : '') + (at.fresh && edit && !red ? it('fresh', I2.book, ['New questions', 'مسائل جديدة'], ['The same page with new numbers', 'تبدأ الصفحة من جديد بأعداد أخرى']) : '') + (d.alt && edit && !red ? it('alt', I2.book, ['Bring in the writing from the other device', 'أعد النسخة الأخرى'], ['This page also has writing saved on another device', 'كُتب على هذه الصفحة من جهاز آخر أيضًا']) : '') + (edit ? it('clear', ic('<path d="M5 7h14M9 7V4.500h6V7M7 7l1 12.500h8L17 7"/>'), red ? ['Clear my marks', 'امسح علاماتي'] : ['Clear this page', 'ابدأ هذه الصفحة من جديد'], ['You can still tap Undo to bring it back', 'ويمكن التراجع بعدها']) : '') + '</div>', function (sh) {
        $$('[data-m]', sh).forEach(function (b) { b.onclick = function () {
          var m = b.dataset.m; A.closeSheet(); if (m === 'print' || m === 'blank') Book.print([{ skill: o.skill, page: at.id, d: d }], o.pid, { blank: m === 'blank' }); else if (m === 'play') pen.replay(); else if (m === 'clear') pen.clear();
          else if (m === 'fresh') { pen.clear(); d.sd = 1 + Math.floor(Math.random() * 99999); delete d.self; save(); draw(); } else if (m === 'alt') { d.s = (d.s || []).concat(d.alt.filter(function (s) { return d.s.indexOf(s) < 0; })); delete d.alt; save(); pen.paint(); }
        }; });
      });
    }
    show(at);
    return { off: function () { if (pen) pen.off(); host.onclick = null; A.saveNow(); }, page: function () { return at; }, data: function () { return d; } };
  };

  /* ---------- open over the lesson, or beside it when there is room for both ---------- */
  var openNow = null;
  Book.close = function () { if (!openNow) return false; var x = openNow; openNow = null; x.b.off(); document.body.classList.remove('bk-dock'); var el = x.el; if (A.reduced()) el.remove(); else { el.classList.add('out'); setTimeout(function () { el.remove(); }, 220); } if (x.o.done) x.o.done(); if (x.back && x.back.isConnected) x.back.focus({ preventScroll: true }); return true; };
  Book.isOpen = function () { return !!openNow; };
  Book.open = function (o) {
    Book.close(); var dock = !o.done && innerWidth >= 1080 && innerHeight >= 560 && !!$('.pl'), el = document.createElement('section'); el.className = 'bk-pane' + (dock ? ' dock' : ''); el.setAttribute('role', dock ? 'complementary' : 'dialog'); el.setAttribute('aria-label', L(['Workbook', 'دفتري'])); if (!dock) el.setAttribute('aria-modal', 'true');
    var room = C.rooms[C.skill(o.skill).room]; el.innerHTML = '<header class="bk-h h-' + room.hue + '"><button type="button" class="bk-x" aria-label="' + esc(L(['Back to the lesson', 'العودة إلى الدرس'])) + '">' + A.icon(dock ? 'close' : 'back', 22) + '</button><div class="grow"><small>' + esc(L(['My workbook', 'دفتري'])) + '</small><b>' + esc(title(o.skill)) + '</b></div></header><div class="bk-in"></div>';
    document.body.appendChild(el); if (dock) document.body.classList.add('bk-dock'); openNow = { el: el, o: o, back: document.activeElement };
    openNow.b = Book.mount($('.bk-in', el), Object.assign({ mode: 'child' }, o)); $('.bk-x', el).onclick = Book.close; if (!dock) $('.bk-x', el).focus({ preventScroll: true });
  };
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && openNow && !$('.sheet')) { e.stopPropagation(); Book.close(); } }, true);
  window.addEventListener('hashchange', function () { Book.close(); });
  A.acts['bk-open'] = function (t) { var id = t.dataset.s, p = A.P(); if (!p || !C.skill(id)) return; if (openNow) { Book.close(); return; } var s = window.Player && Player.cur && Player.cur(), f = Book.first(id); Book.open({ skill: id, page: s && s.k === 'page' ? s.page : f ? f.id : 'free', pid: p.id }); };

  /* ---------- one page inside the lesson ---------- */
  window.I.page = function (c) {
    var p = A.P(), s = c.step, b = Book.mount(c.el, { skill: s.book, page: s.page, pid: p.id, mode: 'child', tight: true }); c.setCleanup(function () { b.off(); }); c.done();
  };
  Book.step = function (sk) { if (!sk || sk.hifz || sk.quiet || A.stage() < 1 || sk.room === 'quran') return null; var p = Book.first(sk.id); return p ? { k: 'page', ph: 'make', book: sk.id, page: p.id, p: p.p, silent: true, noHelp: true, lab: ['In my workbook', 'في دفتري'] } : null; };

  /* ---------- on paper ---------- */
  Book.sheet = function (x, pid, o) {
    var p = Book.page(x.skill, x.page), pr = A.profile(pid) || { name: '' }, room = C.rooms[C.skill(x.skill).room]; o = o || {}; if (!p) return ''; var d = o.blank ? { sd: (x.d || {}).sd, b: (x.d || {}).b } : x.d || {};
    return '<section class="pp bkp" dir="' + (A.ar() ? 'rtl' : 'ltr') + '"><header class="pp-h"><div class="pp-ti"><small>' + esc(L(room.name)) + (o.key ? ' · ' + esc(L(['Answers', 'الإجابات'])) : '') + '</small><b>' + esc(title(x.skill)) + '</b></div><div class="pp-who"><span>' + esc(L(['Name', 'الاسم'])) + '<u>' + esc(pr.name) + '</u></span><span>' + esc(L(['Date', 'التاريخ'])) + '<u>' + (d.t && !o.blank ? esc(new Date(d.t).toLocaleDateString(A.ar() ? 'ar-u-nu-arab' : 'en', { day: 'numeric', month: 'short' })) : '') + '</u></span></div></header><div class="bkp-p">' + esc(A.num(L(p.p))) + (p.sub ? ' <span>' + esc(L(p.sub)) + '</span>' : '') + (o.key && p.say ? '<em>' + esc(A.num(L(p.say))) + '</em>' : '') + '</div><div class="bkp-b">' + Book.svg(x.skill, p, d, { key: o.key, blank: o.key }) + '</div><footer class="pp-f"><span>' + esc(L(['Miftāḥ workbook', 'دفتر مفتاح'])) + '</span><span>' + esc(L(p.n)) + '</span><span>' + (o.n || '') + '</span></footer></section>';
  };
  Book.CSS = '<style>.bkp .bkp-p{flex:none;font-size:13pt;line-height:1.35;margin-bottom:4mm}.bkp .bkp-p span{color:#6b5f4c}.bkp .bkp-p em{display:block;font-style:normal;color:#1d7a52;margin-top:1.500mm}.bkp .bkp-b{flex:1 1 0;min-height:0}.bkp .bkp-b svg.bk-svg{display:block;width:100%;height:100%}.bkc{align-items:center;justify-content:center;text-align:center}.bkc-f{width:150mm;height:215mm;border:2.200mm double #b98c3f;border-radius:6mm;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:7mm;padding:12mm}.bkc-f svg{width:62mm;height:62mm}.bkc-f h1{font-size:34pt;margin:0;line-height:1.1}.bkc-f p{font-size:15pt;margin:0;color:#6b5f4c}.bkc-f u{text-decoration:none;border-bottom:1.200pt solid #1b1610;min-width:90mm;font-size:22pt;padding-bottom:1mm;display:block}.bkt{width:100%;border-collapse:collapse;font-size:12.500pt}.bkt td{border-bottom:.8pt solid #dccfae;padding:2.600mm 1mm}.bkt td:last-child{text-align:end;width:16mm;color:#8a6420}</style>';
  Book.print = function (list, pid, o) { var n = list.length; Print.send(Book.CSS + list.map(function (x, i) { return Book.sheet(x, pid, Object.assign({ n: n > 1 ? A.num(i + 1) + ' / ' + A.num(n) : '' }, o || {})); }).join(''), 'Miftah-workbook'); };

  /* ---------- the shelf ---------- */
  function thumb(x, href, tag) {
    var d = x.d || {}, mark = d.mt && !(d.seen >= d.mt), k = C.skill(x.skill), p = Book.page(x.skill, x.page);
    return '<a class="bk-card h-' + C.rooms[k.room].hue + '" href="' + href + '"><span class="bk-th" style="--r:' + 1000 / Math.min(p.h, 1150) + '">' + Book.svg(x.skill, p, d) + (mark ? '<i class="bk-new">' + esc(L(['New reply', 'اقرأها'])) + '</i>' : '') + '</span><b>' + esc(L(k.title)) + '</b><small>' + esc(tag || L(p.n)) + '</small></a>';
  }
  Book.thumb = thumb;
  var day = function (t) { return new Date(t).toLocaleDateString(A.ar() ? 'ar-u-nu-arab' : 'en', { day: 'numeric', month: 'short' }); };
  A.V.book = function (args) {
    var p = A.P(); if (!p) return { redirect: 'home' }; var stop = null;
    if (args[0] && C.skill(args[0])) {
      var id = args[0], room = C.rooms[C.skill(id).room]; return { bare: true, hue: room.hue, html: '<div class="bk-pane page"><header class="bk-h h-' + room.hue + '"><a class="bk-x" href="#/book" aria-label="' + esc(L(['My workbook', 'دفتري'])) + '">' + A.icon('back', 22) + '</a><div class="grow"><small>' + esc(L(room.name)) + '</small><b>' + esc(title(id)) + '</b></div><a class="btn sec sm" href="#/lesson/' + id + '">' + esc(L(['The lesson', 'الدرس'])) + '</a></header><div class="bk-in"></div></div>', mount: function (v) { stop = Book.mount($('.bk-in', v), { skill: id, page: args[1], pid: p.id, mode: 'child', onPage: function (pg) { history.replaceState(null, '', '#/book/' + id + '/' + pg.id); } }); }, unmount: function () { if (stop) stop.off(); }, onBack: function () { A.go('book'); return 'handled'; } };
    }
    var all = Book.list(p.id), rid = args[0] === 'in' && C.rooms[args[1]] ? args[1] : '', rooms = []; all.forEach(function (x) { var r = C.skill(x.skill).room; if (rooms.indexOf(r) < 0) rooms.push(r); });
    var list = rid ? all.filter(function (x) { return C.skill(x.skill).room === rid; }) : all, back = all.filter(function (x) { return x.d.mt && !(x.d.seen >= x.d.mt); });
    var todo = []; try { Plan.today().stops.forEach(function (s) { if (s.t === 'lesson' && C.skill(s.s) && todo.length < 3 && !Book.list(p.id, s.s).length) { var f = Book.first(s.s); if (f) todo.push({ skill: s.s, page: f.id, d: {} }); } }); } catch (e) { }
    var chip = function (r, t) { return '<a class="bk-tab' + (r === rid ? ' on' : '') + '" href="#/book' + (r ? '/in/' + r : '') + '">' + esc(t) + '</a>'; };
    return { html: '<header class="abar"><a class="abtn" href="#/home" aria-label="' + esc(L(['Back', 'رجوع'])) + '">' + A.icon('back', 20) + '</a><div class="abar-t"><h1>' + esc(L(['My workbook', 'دفتري'])) + '</h1><small>' + esc(all.length ? L([all.length === 1 ? '1 saved page' : all.length + ' saved pages', A.num(all.length) + ' من الصفحات بخطّ يدك']) : L(['Every lesson has pages you can write on', 'لكل درس صفحات تكتب عليها'])) + '</small></div></header><div class="wrap bk-shelf">' +
      (back.length ? '<section><h2>' + esc(L(['Your parent has seen this', 'كُتب لك عليها'])) + '</h2><div class="bk-grid">' + back.slice(0, 4).map(function (x) { return thumb(x, '#/book/' + x.skill + '/' + x.page); }).join('') + '</div></section>' : '') +
      (todo.length && !rid ? '<section><h2>' + esc(L(['For today’s lessons', 'لدروس اليوم'])) + '</h2><div class="bk-grid">' + todo.map(function (x) { return thumb(x, '#/book/' + x.skill + '/' + x.page); }).join('') + '</div></section>' : '') +
      (all.length ? '<section><h2>' + esc(L(['My pages', 'صفحاتي'])) + '</h2>' + (rooms.length > 1 ? '<div class="bk-tabs">' + chip('', L(['All', 'الكل'])) + rooms.map(function (r) { return chip(r, L(C.rooms[r].name)); }).join('') + '</div>' : '') + '<div class="bk-grid">' + list.slice(0, 60).map(function (x) { return thumb(x, '#/book/' + x.skill + '/' + x.page, L(Book.page(x.skill, x.page).n) + ' · ' + day(x.d.t)); }).join('') + '</div></section>' : '<p class="bk-none">' + esc(L(['Tap the workbook at the top of any lesson to write, draw or work something out. Your pages are kept here.', 'في أيّ درس، انقر الدفتر في الأعلى لتكتب أو ترسم أو تحلّ. وتُحفظ صفحاتك هنا.'])) + '</p>') + '</div>' };
  };
  /* a way in from the home page: the last page worked on, or the first for today */
  Book.door = function () {
    var p = A.P(); if (!p || A.stage() < 1) return ''; var all = Book.list(p.id), back = all.filter(function (x) { return x.d.mt && !(x.d.seen >= x.d.mt); })[0], x = back || all[0];
    return '<a class="bk-door" href="#/book' + (back ? '/' + back.skill + '/' + back.page : '') + '"><span class="bk-door-p">' + (x ? Book.svg(x.skill, x.page, x.d) : '<svg viewBox="0 0 1000 1200">' + Book.T.grid({ h: 1200 }).bg() + '<path d="M210 720C330 470 420 430 470 560S560 860 690 600 800 470 830 520" fill="none" stroke="#2454b4" stroke-width="22" stroke-linecap="round"/></svg>') + '</span><span class="grow"><b>' + esc(L(back ? ['New note on your workbook', 'على صفحتك ردّ'] : ['My workbook', 'دفتري'])) + '</b><small>' + esc(back ? title(back.skill) : all.length ? L([all.length === 1 ? '1 page so far' : all.length + ' pages so far', A.num(all.length) + ' من الصفحات حتى الآن']) : L(['Write, draw, and work things out', 'اكتب وارسم وحُلّ'])) + '</small></span>' + A.icon('next', 20) + '</a>';
  };
})();
