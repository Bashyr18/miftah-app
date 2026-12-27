/* The workbook: a page of every lesson that is the child's own. Written on inside the lesson, beside it on a wide screen, or later from
   the shelf; kept on the device and in the family file; shown to a grown-up only when the child chooses; printed like any other paper.
   No machine marks it. "Compare" shows the lesson's own answer, and the child says how close they were.
   Kept in D.wb: { 'lesson~page': {s strokes, x typed words, mk + mx a grown-up's red, t, mt, sd which set of sums, b paper, self, ask, back,
   pseen + pv when a grown-up last opened it and which writing they saw, vv what it grew from, alt a version from another device that nobody has chosen between yet} } */
(function () {
  'use strict';
  var A = window.A, L = A.L, esc = A.esc, C = window.C, $ = A.$, Book = window.Book;
  var $$ = function (s, e) { return Array.prototype.slice.call((e || document).querySelectorAll(s)); };
  var shelf = function (pid) { var d = A.D(pid); return d.wb = d.wb && typeof d.wb === 'object' ? d.wb : {}; };
  function any(x) { return !!x && ((x.s || []).length > 0 || (x.x || []).length > 0); }
  Book.any = any;
  Book.list = function (pid, skill) { var b = (A.D(pid) || {}).wb || {}; return Object.keys(b).filter(function (k) { return any(b[k]) && (!skill || k.split('~')[0] === skill) && C.skill(k.split('~')[0]) && Book.page(k.split('~')[0], k.split('~')[1]); }).sort(function (a, c) { return (b[c].t || 0) - (b[a].t || 0); }).map(function (k) { var v = k.split('~'); return { id: k, skill: v[0], page: v[1], d: b[k] }; }); };
  Book.get = function (pid, skill, page) { return ((A.D(pid) || {}).wb || {})[skill + '~' + page]; };
  /* ---------- one page, written on two devices ----------
     Every page carries what it grew from: vv {device: when it last wrote here}. A version that grew from another stands in its place. Two that grew
     apart are both kept whole, with their own words, numbers and parent's notes: the later one is the page, the other waits in `alt` until someone chooses. */
  var MARK = ['mk', 'mx', 'mt', 'back', 'mon'];
  function top(vv) { return Object.keys(vv).reduce(function (m, k) { return Math.max(m, +vv[k] || 0); }, 0); }
  function grew(d) { var v = Object.assign({}, d.vv); if ((d.t || 0) > top(v)) v['?'] = d.t; return v; }   /* '?': written before pages kept this */
  function joinVv(a, b) { var o = Object.assign({}, a); Object.keys(b).forEach(function (k) { o[k] = Math.max(o[k] || 0, b[k]); }); return o; }
  function within(a, b) {   /* everything written on b is on a too */
    var ax = (a.x || []).map(function (x) { return JSON.stringify(x); }); if (any(b) && (a.sd || 0) !== (b.sd || 0)) return false;
    return (b.s || []).every(function (s) { return (a.s || []).indexOf(s) >= 0; }) && (b.x || []).every(function (x) { return ax.indexOf(JSON.stringify(x)) >= 0; });
  }
  function follows(a, b) {   /* a grew from b */
    var x = grew(a), y = grew(b), more = Object.keys(x).some(function (k) { return k !== '?' && !(y[k] >= x[k]); });
    if (!Object.keys(y).every(function (k) { return x[k] >= y[k]; })) return false;
    return !y['?'] || (x['?'] === y['?'] && more) || within(a, b);
  }
  Book.versions = function (d) {
    var out = [], n = 0; for (var v = d; v && typeof v === 'object' && n < 8; n++) { if (Array.isArray(v)) v = { t: 1, s: v, x: [], vv: { old: 1 } }; var c = Object.assign({}, v); delete c.alt; out.push(c); v = v.alt; } return out;
  };
  function chain(list) { return list.reduceRight(function (next, v) { var c = Object.assign({}, v); delete c.alt; if (next) c.alt = next; return c; }, null); }
  function absorb(v, w) {   /* w is no longer needed: what only it knew goes to v */
    var o = Object.assign({}, v), m = (w.mt || 0) > (v.mt || 0) ? w : v; o.vv = joinVv(grew(v), grew(w));
    MARK.forEach(function (f) { if (m[f] != null) o[f] = m[f]; else delete o[f]; });
    ['seen', 'pseen', 'ask', 'pv'].forEach(function (f) { var n = Math.max(v[f] || 0, w[f] || 0); if (n) o[f] = n; else delete o[f]; }); return o;
  }
  function firstOf(a, b) { return (b.t || 0) - (a.t || 0) || (JSON.stringify(a) > JSON.stringify(b) ? -1 : 1); }
  function add(list, w) {
    for (var i = 0; i < list.length; i++) {
      var v = list[i], bare = !any(w) && !w.mt, none = !any(v) && !v.mt;
      if (follows(v, w) || bare || within(v, w)) { list[i] = absorb(v, w); return list; }
      if (follows(w, v) || none || within(w, v)) { list[i] = absorb(w, v); return list; }
    }
    list.push(w); return list;
  }
  function join(x, y) {
    var list = Book.versions(x).concat(Book.versions(y)), n;
    do { n = list.length; list = list.sort(firstOf).reduce(add, []); } while (list.length < n);   /* two that became one may now stand for a third */
    return chain(list.sort(firstOf).slice(0, 6));
  }
  Book.merge = function (a, b) {
    var out = {}; [a || {}, b || {}].forEach(function (src) { Object.keys(src).forEach(function (k) { var x = src[k]; if (x && typeof x === 'object') out[k] = out[k] ? join(out[k], x) : x; }); }); return out;
  };
  /* the child has written on it: dated under this device's mark. While another version waits, a second mark is used, so that this one never claims to have grown from it */
  function wrote(d) {
    var alts = Book.versions(d).slice(1), vv = grew(d), dev = A.Sync.device(), id = dev, n = 0;
    while (alts.some(function (v) { return grew(v)[id]; })) id = dev + '~' + ++n;
    d.t = vv[id] = Math.max(A.now().getTime(), top(vv) + 1); d.vv = vv;
  }
  function settle(d, list) { var vv = {}; list.forEach(function (v) { vv = joinVv(vv, grew(v)); }); delete d.alt; d.vv = vv; d.t = Math.max(d.t || 0, top(vv)); return d; }
  function together(list) {
    var o = Object.assign({}, list[0], { s: (list[0].s || []).slice(), x: (list[0].x || []).slice(), mk: (list[0].mk || []).slice(), mx: (list[0].mx || []).slice() }), notes = list[0].back ? [list[0].back] : [];
    list.slice(1).forEach(function (v) {
      ['s', 'mk'].forEach(function (f) { (v[f] || []).forEach(function (s) { if (o[f].indexOf(s) < 0) o[f].push(s); }); });
      ['x', 'mx'].forEach(function (f) { (v[f] || []).forEach(function (x) {
        if (o[f].some(function (y) { return JSON.stringify(y) === JSON.stringify(x); })) return; var c = Object.assign({}, x);
        while (o[f].some(function (y) { return Math.abs(y.y - c.y) < 50 && Math.abs(y.x - c.x) < 200; })) c.y += 60; o[f].push(c); }); });
      if (v.back && notes.indexOf(v.back) < 0) notes.push(v.back); o.mt = Math.max(o.mt || 0, v.mt || 0); ['ask', 'pseen', 'pv'].forEach(function (f) { o[f] = Math.max(o[f] || 0, v[f] || 0); });
    });
    if (notes.length) o.back = notes.join('\n'); ['mt', 'ask', 'pseen', 'pv'].forEach(function (f) { if (!o[f]) delete o[f]; }); return o;
  }
  Book._two = { settle: settle, together: together, wrote: wrote };
  /* a reply the child has not seen yet, on whichever version it was written */
  Book.reply = function (d) { return Book.versions(d).some(function (v) { return v.mt && !(v.seen >= v.mt); }); };
  /* ---------- showing a page to a parent ----------
     ask: when the child last showed it. pseen, mt: when the parent last opened it, or wrote back. pv: which writing the parent had in front of them.
     Showing is always the child's own act: writing on a page never tells a parent anything by itself. */
  function answered(d) { return Math.max(d.mt || 0, d.pseen || 0); }
  Book.waits = function (d) { return !!d.ask && d.ask > answered(d); };
  /* 'new' never shown · 'sent' the parent has not looked yet · 'again' looked at, and changed since · 'seen' looked at as it is now */
  Book.shown = function (d) { return !d.ask ? 'new' : Book.waits(d) ? 'sent' : (d.t || 0) > (d.pv || answered(d)) ? 'again' : 'seen'; };
  Book.show = function (d) { d.ask = Math.max(A.now().getTime(), answered(d) + 1); };
  /* shown again after the parent had already looked or answered */
  Book.returned = function (d) { return Book.waits(d) && answered(d) > 0; };
  Book.looked = function (d) { var n = Math.max(A.now().getTime(), (d.ask || 0) + 1); d.pseen = n; d.pv = d.t || 0; };
  Book.skillPages = function (id) { return Book.pages(id); };
  /* the whole page as one drawing */
  Book.svg = function (skill, pg, d, o) {
    o = o || {}; var p = typeof pg === 'string' ? Book.page(skill, pg) : pg; if (!p) return ''; d = d || {}; var paper = o.blank && !o.key ? { h: p.h, bg: p.bg(d.sd, d) } : Book.paper(p, o.blank ? { sd: d.sd, b: d.b } : d, o.key), base = paper.bg;
    return '<svg class="bk-svg" viewBox="0 0 1000 ' + paper.h + '" direction="ltr" preserveAspectRatio="xMidYMin meet" aria-hidden="true">' + base + (o.blank ? '' : Pen.svg(d.s) + Pen.words(d.x, paper.h) + Pen.svg(d.mk) + Pen.words(d.mx, paper.h)) + '</svg>';
  };
  function title(skill) { var k = C.skill(skill); return k ? L(k.title) : ''; }
  Book.title = title;

  var WORDS = ['Read and type', 'اقرأ واكتب'];
  var SELF = [['Nearly all of it', 'معظمه', 3], ['Some of it', 'بعضه', 2], ['Not yet', 'ليس بعد', 1]];
  var ic = function (d) { return '<svg class="ic" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.900" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; };
  var I2 = { book: ic('<path d="M12 6c-2-1.700-5-2-8-1.500V19c3-.5 6-.2 8 1.500 2-1.700 5-2 8-1.500V4.500C17 4 14 4.300 12 6z"/><path d="M12 6v14.500"/>'), cmp: ic('<rect x="3.500" y="5" width="8" height="14" rx="1.500"/><path d="M14.500 5H19a1.500 1.500 0 0 1 1.500 1.500v11A1.500 1.500 0 0 1 19 19h-4.500" stroke-dasharray="2.500 2.500"/>'), big: ic('<path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"/>'), more: ic('<circle cx="5.500" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="18.500" cy="12" r="1"/>'), show: ic('<path d="M4 12l16-7-5 15-3.500-6z"/><path d="M11.500 14L20 5"/>'), play: ic('<path d="M7 5l11 7-11 7z"/>'), type: ic('<rect x="3" y="6" width="18" height="12" rx="2.500"/><path d="M7 10h.01M10.500 10h.01M14 10h.01M17 10h.01M8 14h8"/>') };
  Book.icon = I2;

  /* ---------- a page, ready to write on ----------
     o: {skill, page, pid, mode 'child' | 'parent' | 'board' | 'look', tight (inside a lesson), pages (show the tabs), onPage, onChange} */
  Book.mount = function (host, o) {
    var pages = Book.pages(o.skill), at = pages.filter(function (p) { return p.id === o.page; })[0] || pages[0], pen = null, form = null, d = null, cmp = false, who = o.pid && o.mode === 'child' ? A.profile(o.pid) : null, words = !!(who && who.typed), red = o.mode === 'parent', board = o.mode === 'board', edit = o.mode !== 'look', store = board ? (A.S.boards = A.S.boards || {}) : null;
    function key() { return o.skill + '~' + at.id; }
    function save() {
      var now = A.now().getTime(), book = store || shelf(o.pid); if (red) { d.mt = now; d.mon = d.pv = d.t || 0; } else { if (store) d.t = now; else wrote(d); if (d.done) delete d.done; }
      /* a page wiped clean is kept as a clean page, so the other device wipes it too */
      if (store && !any(d) && !d.b) delete book[key()]; else book[key()] = d;
      if (store) { var ks = Object.keys(store); while (ks.length > 24) { ks.sort(function (a, b) { return (store[a].t || 0) - (store[b].t || 0); }); delete store[ks.shift()]; } }
      A.save(); acts(); if (o.onChange) o.onChange(d, at);
    }
    function acts() {
      var h = $('.bk-acts', host); if (!h) return; var b = '', hasKey = !!(at.key || at.say), on = h.contains(document.activeElement) ? document.activeElement.dataset.k : '';
      if (edit && hasKey) b += '<button type="button" class="bk-a' + (cmp ? ' on' : '') + '" data-k="cmp" aria-pressed="' + cmp + '">' + I2.cmp + '<span>' + esc(L(cmp ? ['My page', 'صفحتي'] : ['Compare', 'قارن'])) + '</span></button>';
      b += '<button type="button" class="bk-a ico' + (words ? ' on' : '') + '" data-k="words" aria-pressed="' + words + '" title="' + esc(L(WORDS)) + '" aria-label="' + esc(L(WORDS)) + '">' + I2.type + '</button>';
      if (at.free && edit) b += '<button type="button" class="bk-a" data-k="paper">' + I2.book + '<span>' + esc(L(['Paper', 'الورق'])) + '</span></button>';
      if (o.mode === 'child' && !o.tight) b += '<button type="button" class="bk-a" data-k="ask"' + (any(d) && /new|again/.test(Book.shown(d)) ? '' : ' disabled') + '>' + I2.show + '<span>' + esc(L({ 'new': ['Show parent', 'أرِها'], sent: ['Shared', 'أُرسلت'], again: ['Show again', 'أرِها مجددًا'], seen: ['Seen', 'شوهدت'] }[Book.shown(d)])) + '</span></button>';
      if (red || o.mode === 'look') b += '<button type="button" class="bk-a" data-k="play"' + (any(d) ? '' : ' disabled') + '>' + I2.play + '<span>' + esc(L(['Replay writing', 'شاهدها تُكتب'])) + '</span></button>';
      if (!o.tight) b += '<button type="button" class="bk-a ico" data-k="more" aria-label="' + esc(L(['More', 'المزيد'])) + '">' + I2.more + '</button>'; else b += '<button type="button" class="bk-a ico" data-k="big" aria-label="' + esc(L(['Expand full page', 'افتح الصفحة كاملة'])) + '">' + I2.big + '</button>';
      h.innerHTML = b; if (on) { var same = $('[data-k="' + on + '"]', h); if (same) (same.disabled ? $('[data-k="words"]', h) : same).focus({ preventScroll: true }); }   /* pressing a button does not lose your place */
    }
    function draw() { if (pen) pen.bg(Book.paper(at, d, cmp).bg); else lay(); }
    /* the page as a picture to write on, or as words to read and type */
    function lay() {
      if (pen) { pen.off(); pen = null; } if (form) { form.flush(); form = null; } var el = $('.bk-pen', host); el.innerHTML = ''; el.classList.toggle('as-text', words); $('.bk-print', host).innerHTML = words ? '' : Book.spoken(at, d);
      if (words) { form = Book.form(el, at, d, { edit: edit && !red, answers: cmp, change: save }); return; }
      var pp = Book.paper(at, d, cmp); pen = Pen.mount(el, { h: pp.h, bg: pp.bg, data: d, red: red, edit: edit, tight: !!o.tight, size: A.stage() <= 1 ? 48 : 38, label: L(at.n) + '. ' + L(at.p), change: save });
    }
    function say() {
      var s = $('.bk-say', host); if (!s) return; s.hidden = !cmp || (words && !at.say && o.mode !== 'child'); if (!cmp) { s.innerHTML = ''; return; }
      s.innerHTML = (at.say ? '<p><b>' + esc(L(['Example answer', 'إجابة جيدة'])) + '</b> ' + esc(A.num(L(at.say))) + '</p>' : '') + (words || !at.key ? '' : Book.parts(at, d).filter(function (x) { return x.a != null; }).map(function (x) { return '<p class="vh">' + esc(x.q + '. ' + L(['Answer: ', 'الجواب: ']) + A.num(String(x.a))) + '</p>'; }).join('')) + (o.mode === 'child' && any(d) ? '<div class="bk-self" role="group" aria-label="' + esc(L(['How close was your answer?', 'كم اقتربت؟'])) + '"><span>' + esc(L(['How close was your answer?', 'كم اقتربت؟'])) + '</span>' + SELF.map(function (x) { return '<button type="button" data-self="' + x[2] + '" class="' + (d.self === x[2] ? 'on' : '') + '" aria-pressed="' + (d.self === x[2]) + '">' + esc(L(x)) + '</button>'; }).join('') + '</div>' : '');
    }
    function show(p) {
      if (pen) pen.off(); if (form) form.flush(); pen = form = null; at = p; cmp = false; d = (store || shelf(o.pid))[key()] || {}; if (!red && o.mode === 'child' && Book.reply(d)) { for (var q = d; q; q = q.alt) if (q.mt) q.seen = q.mt; A.save(); }
      var tabs = o.tight || pages.length < 2 ? '' : '<div class="bk-tabs" role="tablist">' + pages.map(function (x) { var g = (store || shelf(o.pid))[o.skill + '~' + x.id]; return '<button type="button" role="tab" class="bk-tab' + (x === at ? ' on' : '') + '" aria-selected="' + (x === at) + '" tabindex="' + (x === at ? 0 : -1) + '" data-pg="' + x.id + '">' + (any(g) ? '<i></i>' : '') + esc(L(x.n)) + '</button>'; }).join('') + '</div>';
      host.innerHTML = '<div class="bk' + (o.tight ? ' tight' : '') + '" data-mode="' + (o.mode || 'child') + '">' + tabs + '<div class="bk-top"><div class="bk-p">' + (o.tight ? '' : '<p>' + esc(A.num(L(at.p))) + '</p>') + (at.sub ? '<small>' + esc(L(at.sub)) + '</small>' : '') + (at.bank && !red ? '<div class="bk-bank">' + at.bank.map(function (w) { return '<span>' + esc(w) + '</span>'; }).join('') + '</div>' : '') + (d.back && !red ? '<div class="bk-back"><b>' + esc(L(['Note from your parent', 'من وليّ أمرك'])) + '</b> ' + esc(d.back) + '</div>' : '') +
        (d.alt && edit ? '<div class="bk-two"><p><b>' + esc(L(['There are two versions of this page', 'لهذه الصفحة نسختان'])) + '</b> ' + esc(L(['It was written on two devices.', 'كُتب عليها من جهازين.'])) + '</p><button type="button" class="btn sm sec" data-k="two">' + esc(L(['See both', 'اعرضهما'])) + '</button></div>' : '') + '</div><div class="bk-acts"></div></div><div class="bk-say" hidden aria-live="polite"></div><div class="bk-print"></div><div class="bk-pen"></div></div>';
      lay(); acts(); if (o.onPage) o.onPage(at);
      A.tabSeen($('.bk-tab.on', host));
    }
    host.onclick = function (e) {
      var b = e.target.closest('button'); if (!b || !host.contains(b)) return; var k = b.dataset.k;
      if (b.dataset.pg) { show(pages.filter(function (p) { return p.id === b.dataset.pg; })[0]); return; }
      if (b.dataset.self) { d.self = +b.dataset.self; save(); say(); if (d.self < 3) { Pen.pick.c = 'g'; Pen.pick.t = 'p'; cmp = false; draw(); acts(); say(); var sheet = $('.pn-t[data-pt="p"]', host); if (sheet) { sheet.click(); var pp = $('.pn-pop', host); if (pp) pp.hidden = true; } A.toast(L(['Switched to green pen. Add what you missed.', 'القلم الأخضر: أضف ما نقص.'])); } else if (window.Fx) Fx.bloomAt(b, '#f1d59e'); return; }
      if (k === 'words') { words = !words; if (who) { if (words) who.typed = 1; else delete who.typed; A.save(); } lay(); acts(); say(); }
      else if (k === 'cmp') { cmp = !cmp; draw(); acts(); say(); }
      else if (k === 'ask') { var again = Book.shown(d) === 'again'; Book.show(d); A.save(); acts(); if (o.onChange) o.onChange(d, at); A.toast(L(again ? ['Shared again with your parent.', 'أُرسلت من جديد إلى وليّ أمرك.'] : ['Shared. Your parent can see this page now.', 'سيرى وليّ أمرك هذه الصفحة.']), 'ok'); }
      else if (k === 'two') two();
      else if (k === 'play') replay();
      else if (k === 'big') Book.open({ skill: o.skill, page: at.id, pid: o.pid, mode: o.mode, done: function () { show(at); } });
      else if (k === 'paper') A.sheet(L(['Choose the paper', 'اختر الورق']), '<div class="bk-papers">' + Book.PAPER.map(function (x) { return '<button type="button" data-b="' + x[0] + '"' + ((d.b || 'plain') === x[0] ? ' class="on"' : '') + '><svg viewBox="0 0 1000 700">' + Book.T[x[0]](Object.assign({ h: 700 }, x[2])).bg() + '</svg><span>' + esc(L(x[1])) + '</span></button>'; }).join('') + '</div>', function (sh) { $$('[data-b]', sh).forEach(function (q) { q.onclick = function () { d.b = q.dataset.b; save(); draw(); A.closeSheet(); }; }); });
      else if (k === 'more') more();
    };
    function replay() { if (words) { words = false; lay(); acts(); } pen.replay(); }
    function clear() { if (words) { words = false; lay(); pen.clear(); words = true; lay(); acts(); } else { pen.clear(); if (!any(d)) lay(); } }
    function more() {
      var it = function (k, i, t, s) { return '<button type="button" class="li" data-m="' + k + '">' + i + '<span class="grow"><b>' + esc(L(t)) + '</b>' + (s ? '<small>' + esc(L(s)) + '</small>' : '') + '</span></button>'; };
      A.sheet(title(o.skill), '<div class="lst bk-more">' + it('print', A.icon('print', 20), ['Print this page', 'اطبع هذه الصفحة'], ['Includes your writing, or saves as a PDF', 'مع الكتابة التي عليها، أو احفظها PDF']) + it('blank', A.icon('print', 20), ['Print blank page', 'اطبعها فارغة'], ['To fill in by hand', 'لإنجازها على الورق']) + it('words', I2.type, words ? ['Back to the page', 'العودة إلى الصفحة'] : WORDS, words ? null : ['The page as words, with a box for each answer', 'الصفحة نصًّا، مع خانة لكل إجابة']) + (any(d) ? it('play', I2.play, ['Replay writing', 'شاهدها تُكتب']) : '') + (at.fresh && edit && !red ? it('fresh', I2.book, ['New questions', 'مسائل جديدة'], ['The same page with new numbers', 'تبدأ الصفحة من جديد بأعداد أخرى']) : '') + (edit ? it('clear', ic('<path d="M5 7h14M9 7V4.500h6V7M7 7l1 12.500h8L17 7"/>'), red ? ['Clear my marks', 'امسح علاماتي'] : ['Clear this page', 'ابدأ هذه الصفحة من جديد'], ['You can still tap Undo to bring it back', 'ويمكن التراجع بعدها']) : '') + '</div>', function (sh) {
        $$('[data-m]', sh).forEach(function (b) { b.onclick = function () {
          var m = b.dataset.m; A.closeSheet(); if (m === 'print' || m === 'blank') Book.print([{ skill: o.skill, page: at.id, d: d }], o.pid, { blank: m === 'blank' }); else if (m === 'play') replay(); else if (m === 'clear') clear(); else if (m === 'words') $('[data-k="words"]', host).click();
          else if (m === 'fresh') { clear(); d.sd = 1 + Math.floor(Math.random() * 99999); delete d.self; save(); draw(); }
        }; });
      });
    }
    /* both versions, side by side: keep one, or put the writing of both on one page */
    function two() {
      var list = Book.versions(d), same = list.every(function (v) { return (v.sd || 0) === (list[0].sd || 0); }), who = list.map(function (v) { return v.t > 1 ? new Date(v.t).toLocaleString(A.ar() ? 'ar-u-nu-arab' : 'en', { weekday: 'long', hour: 'numeric', minute: '2-digit' }) : L(['Earlier', 'سابقًا']); });
      A.sheet(L(['Which version do you want?', 'أيّ النسختين تريد؟']), '<div class="bk-2">' + list.map(function (v, i) { return '<figure><span class="bk-th" style="--r:' + 1000 / Math.min(at.h, 1150) + '">' + Book.svg(o.skill, at, v) + '</span><figcaption>' + esc(who[i]) + (v.back ? '<br><b>' + esc(L(['Note from your parent', 'من وليّ أمرك'])) + '</b> ' + esc(v.back) : '') + '</figcaption><button type="button" class="btn sec wide" data-keep="' + i + '">' + esc(L(['Keep this one', 'أبقِ هذه'])) + '</button></figure>'; }).join('') + '</div>' +
        (same ? '<button type="button" class="btn pri wide" data-both>' + esc(L(['Put the writing of both on one page', 'اجمع الكتابتين في صفحة واحدة'])) + '</button>' : '<p class="bk-note2">' + esc(L(['Each version has its own numbers, so they cannot be put on one page.', 'لكل نسخة أعدادها، فلا يمكن جمعهما في صفحة واحدة.'])) + '</p>'), function (sh) {
        function done(v, say) { d = settle(v, list); d.s = d.s || []; d.x = d.x || []; if (!store) wrote(d); shelf(o.pid)[key()] = d; A.saveNow(); A.closeSheet(); show(at); A.toast(L(say)); }
        $$('[data-keep]', sh).forEach(function (b) { b.onclick = function () { if (b.dataset.arm !== '1') { $$('[data-keep]', sh).forEach(function (q) { q.dataset.arm = ''; q.textContent = L(['Keep this one', 'أبقِ هذه']); }); b.dataset.arm = '1'; b.textContent = L(['Tap again. The other will be removed.', 'انقر مجددًا. ستُحذف الأخرى.']); return; } done(list[+b.dataset.keep], ['Kept', 'حُفظت']); }; });
        var all = $('[data-both]', sh); if (all) all.onclick = function () { done(together(list), ['Both are on this page now', 'اجتمعت الكتابتان في هذه الصفحة']); };
      });
    }
    show(at);
    return { off: function () { if (pen) pen.off(); if (form) form.flush(); host.onclick = null; A.saveNow(); }, page: function () { return at; }, data: function () { return d; } };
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
    var d = x.d || {}, mark = Book.reply(d), k = C.skill(x.skill), p = Book.page(x.skill, x.page);
    return '<a class="bk-card h-' + C.rooms[k.room].hue + '" href="' + href + '"><span class="bk-th" style="--r:' + 1000 / Math.min(Book.paper(p, d).h, 1150) + '">' + Book.svg(x.skill, p, d) + (mark ? '<i class="bk-new">' + esc(L(['New reply', 'اقرأها'])) + '</i>' : '') + '</span><b>' + esc(L(k.title)) + '</b><small>' + esc(tag || L(p.n)) + '</small></a>';
  }
  Book.thumb = thumb;
  var day = function (t) { return new Date(t).toLocaleDateString(A.ar() ? 'ar-u-nu-arab' : 'en', { day: 'numeric', month: 'short' }); };
  A.V.book = function (args) {
    var p = A.P(); if (!p) return { redirect: 'home' }; var stop = null;
    if (args[0] && C.skill(args[0])) {
      var id = args[0], room = C.rooms[C.skill(id).room]; return { bare: true, hue: room.hue, html: '<div class="bk-pane page"><header class="bk-h h-' + room.hue + '"><a class="bk-x" href="#/book" aria-label="' + esc(L(['My workbook', 'دفتري'])) + '">' + A.icon('back', 22) + '</a><div class="grow"><small>' + esc(L(room.name)) + '</small><b>' + esc(title(id)) + '</b></div><a class="btn sec sm" href="#/lesson/' + id + '">' + esc(L(['The lesson', 'الدرس'])) + '</a></header><div class="bk-in"></div></div>', mount: function (v) { stop = Book.mount($('.bk-in', v), { skill: id, page: args[1], pid: p.id, mode: 'child', onPage: function (pg) { history.replaceState(null, '', '#/book/' + id + '/' + pg.id); } }); }, unmount: function () { if (stop) stop.off(); }, onBack: function () { A.go('book'); return 'handled'; } };
    }
    var all = Book.list(p.id), rid = args[0] === 'in' && C.rooms[args[1]] ? args[1] : '', rooms = []; all.forEach(function (x) { var r = C.skill(x.skill).room; if (rooms.indexOf(r) < 0) rooms.push(r); });
    var list = rid ? all.filter(function (x) { return C.skill(x.skill).room === rid; }) : all, back = all.filter(function (x) { return Book.reply(x.d); });
    var todo = []; try { Plan.today().stops.forEach(function (s) { if (s.t === 'lesson' && C.skill(s.s) && todo.length < 3 && !Book.list(p.id, s.s).length) { var f = Book.first(s.s); if (f) todo.push({ skill: s.s, page: f.id, d: {} }); } }); } catch (e) { }
    /* an empty shelf offers something to pick up: a page from the next lesson of each room */
    var fresh = !all.length && !todo.length; if (fresh) C.order.forEach(function (r) { if (todo.length > 4 || r === 'quran' || (p.off || {})[r]) return; var n = C.next(r, p.id), f = n && Book.first(n.id); if (f) todo.push({ skill: n.id, page: f.id, d: {} }); });
    /* on a wide window the next page stands open, large enough to read, in place of an empty half of the screen */
    var top = rid ? null : todo[0] || all[0], openPage = top && Book.page(top.skill, top.page), big = openPage ? '<a class="bk-next h-' + C.rooms[C.skill(top.skill).room].hue + '" href="#/book/' + top.skill + '/' + top.page + '"><span class="bk-th" aria-hidden="true">' + Book.svg(top.skill, openPage, top.d) + '</span><span><small>' + esc(L(todo[0] ? ['Your next page', 'صفحتك التالية'] : ['Your last page', 'آخر صفحة كتبت فيها'])) + '</small><h2>' + esc(title(top.skill)) + '</h2><p>' + esc(A.num(L(openPage.p))) + '</p><span class="btn pri">' + esc(L(todo[0] ? ['Open the page', 'افتح الصفحة'] : ['Carry on', 'أكمل'])) + A.icon('next', 18) + '</span></span></a>' : '';
    var chip = function (r, t) { return '<a class="bk-tab' + (r === rid ? ' on' : '') + '" href="#/book' + (r ? '/in/' + r : '') + '">' + esc(t) + '</a>'; };
    return { html: '<header class="abar"><a class="abtn" href="#/home" aria-label="' + esc(L(['Back', 'رجوع'])) + '">' + A.icon('back', 20) + '</a><div class="abar-t"><h1>' + esc(L(['My workbook', 'دفتري'])) + '</h1><small>' + esc(all.length ? L([all.length === 1 ? '1 saved page' : all.length + ' saved pages', A.num(all.length) + ' من الصفحات بخطّ يدك']) : L(['Every lesson has pages you can write on', 'لكل درس صفحات تكتب عليها'])) + '</small></div></header><div class="wrap bk-shelf' + (big ? ' bk-has-next' + (todo.length === 1 ? ' only' : '') : '') + '">' + big +
      (back.length ? '<section><h2>' + esc(L(['Your parent has seen this', 'كُتب لك عليها'])) + '</h2><div class="bk-grid">' + back.slice(0, 4).map(function (x) { return thumb(x, '#/book/' + x.skill + '/' + x.page); }).join('') + '</div></section>' : '') +
      (todo.length && !rid ? '<section class="bk-todo"><h2>' + esc(L(fresh ? ['Pages to start with', 'صفحات تبدأ بها'] : ['For today’s lessons', 'لدروس اليوم'])) + '</h2><div class="bk-grid">' + todo.map(function (x, i) { var t = thumb(x, '#/book/' + x.skill + '/' + x.page); return i ? t : t.replace('class="bk-card', 'class="bk-first bk-card'); }).join('') + '</div></section>' : '') +
      (all.length ? '<section><h2>' + esc(L(['My pages', 'صفحاتي'])) + '</h2>' + (rooms.length > 1 ? '<div class="bk-tabs">' + chip('', L(['All', 'الكل'])) + rooms.map(function (r) { return chip(r, L(C.rooms[r].name)); }).join('') + '</div>' : '') + '<div class="bk-grid">' + list.slice(0, 60).map(function (x) { return thumb(x, '#/book/' + x.skill + '/' + x.page, L(Book.page(x.skill, x.page).n) + ' · ' + day(x.d.t)); }).join('') + '</div></section>' : '<p class="bk-none">' + esc(L(['Tap the workbook at the top of any lesson to write, draw or work something out. Your pages are kept here.', 'في أيّ درس، انقر الدفتر في الأعلى لتكتب أو ترسم أو تحلّ. وتُحفظ صفحاتك هنا.'])) + '</p>') + '</div>' };
  };
  /* a way in from the home page: the last page worked on, or the first for today */
  Book.door = function () {
    var p = A.P(); if (!p || A.stage() < 1) return ''; var all = Book.list(p.id), back = all.filter(function (x) { return Book.reply(x.d); })[0], x = back || all[0];
    return '<a class="bk-door" href="#/book' + (back ? '/' + back.skill + '/' + back.page : '') + '"><span class="bk-door-p">' + (x ? Book.svg(x.skill, x.page, x.d) : '<svg viewBox="0 0 1000 1200">' + Book.T.grid({ h: 1200 }).bg() + '<path d="M210 720C330 470 420 430 470 560S560 860 690 600 800 470 830 520" fill="none" stroke="#2454b4" stroke-width="22" stroke-linecap="round"/></svg>') + '</span><span class="grow"><b>' + esc(L(back ? ['New note on your workbook', 'على صفحتك ردّ'] : ['My workbook', 'دفتري'])) + '</b><small>' + esc(back ? title(back.skill) : all.length ? L([all.length === 1 ? '1 page so far' : all.length + ' pages so far', A.num(all.length) + ' من الصفحات حتى الآن']) : L(['Write, draw, and work things out', 'اكتب وارسم وحُلّ'])) + '</small></span>' + A.icon('next', 20) + '</a>';
  };
})();
