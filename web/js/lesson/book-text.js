/* A workbook page as words: what is printed on it, and a place to type each answer. The drawn page is a picture, and a picture cannot be
   read aloud or filled in from a keyboard. This is the same page from the same questions, for anyone who listens, types, or would rather not draw.
   A page may say where its answers go: parts(seed) gives [{id, q the question, x y w h where the answer sits, a the answer}]. A page that does
   not is read out line by line, and its answer goes on a strip under the paper. What is typed is kept with the page's other typed words
   (x, with f: the part it answers), so a grown-up sees it on the sheet, and it is printed, sent and joined like the rest. */
(function () {
  'use strict';
  var A = window.A, L = A.L, esc = A.esc, Book = window.Book, Pen = window.Pen, MORE = 'more';
  var GAP = function () { return L(['blank', 'فراغ']); };

  /* a sum as it should be said: the gap has a name */
  Book.sayEq = function (s) { return A.num(String(s).replace(/…|\?/g, ' ' + GAP() + ' ').replace(/\s+/g, ' ').trim()); };
  var box = null;
  function plain(html) { box = box || document.createElement('textarea'); box.innerHTML = html.replace(/<br[^>]*>|<\/(div|p|pre)>/g, '\n').replace(/<span[^>]*border[^>]*>(&#160;|\s)*<\/span>/g, ' ' + GAP() + ' ').replace(/<[^>]+>/g, ''); return box.value.replace(/[ \u00a0]+/g, ' ').trim(); }
  /* every line of print on the page, in the order it is drawn. Numbers along an edge are read as one line */
  Book.printed = function (p, d) {
    var out = [], run = [], b = p.bg((d || {}).sd, d || {}), m, re = /<text\b[^>]*>([\s\S]*?)<\/text>|<foreignObject\b[^>]*>([\s\S]*?)<\/foreignObject>/g;
    function end() { if (run.length) out.push(run.join(L([', ', '، ']))); run = []; }
    while ((m = re.exec(b))) { var t = plain(m[1] != null ? m[1] : m[2]); if (!t) continue; if (/^[\d٠-٩.,٫−-]+$/.test(t)) { if (run.indexOf(t) < 0) run.push(t); } else { end(); if (out.indexOf(t) < 0) out.push(t); } }
    end(); return out;
  };
  Book.parts = function (p, d) {
    var l = p.parts ? p.parts((d || {}).sd, d || {}) : [];
    return l.length ? l : [{ id: MORE, q: L(['Your answer', 'إجابتك']), more: true }];
  };

  /* ---------- the size of an answer: as large as its place allows ---------- */
  function rows(t, w, s) { return t.split('\n').reduce(function (n, line) { return n + Book.kit.need([line], w, s); }, 0); }
  function fit(t, q) { var s = A.stage() <= 1 ? 44 : 34; while (s > 15 && rows(t, q.w, s) * s * 1.3 > q.h) s--; return s; }
  var more = function (d) { return (d && d.x || []).filter(function (x) { return x.f === MORE && Pen.validText(x); })[0]; };
  function deep(x) { return 70 + Math.max(1, rows(x.t, 920, x.s)) * x.s * 1.3 + 20; }
  /* the paper with its strip, when there is one */
  Book.paper = function (p, d, key) {
    var b = key && p.key ? p.key((d || {}).sd, d || {}) : p.bg((d || {}).sd, d || {}), x = more(d); if (!x) return { h: p.h, bg: b };
    var h = Math.round(p.h + deep(x)), k = Book.kit; return { h: h, bg: b + k.line(20, p.h + 12, 980, p.h + 12, '#b9cbd0', 3, '12 10') + k.text(k.mx(40), p.h + 48, ['Typed answer', 'إجابة مكتوبة'], 26, { a: 'l', f: '#a9792b' }) };
  };
  Book.typed = function (d, id) { var x = (d.x || []).filter(function (v) { return v.f === id; })[0]; return x ? x.t : ''; };
  Book.type = function (p, d, q, t) {
    t = String(t).replace(/\s+$/, '').slice(0, 2000); d.x = d.x || []; var i = -1; d.x.forEach(function (x, k) { if (x.f === q.id) i = k; });
    if (i < 0 ? !t : d.x[i].t === t) return false; if (!t) { d.x.splice(i, 1); return true; }
    var v = q.more ? { x: 40, y: p.h + 62, w: 920, s: 32 } : { x: Math.round(q.x), y: Math.round(q.y), w: Math.round(q.w), s: fit(t, q) };
    v.c = 'k'; v.t = t; v.f = q.id; if (i < 0) d.x.push(v); else d.x[i] = v; return true;
  };

  /* ---------- what a page says to someone who cannot see it ---------- */
  Book.about = function (p, d) { var l = p.about ? [].concat(p.about(d || {})) : [], q = Book.parts(p, d); return l.concat(q[0].more ? Book.printed(p, d) : q.map(function (x) { return x.g ? x.g + ': ' + x.q : x.q; })).concat(p.bank ? [L(['Words to use: ', 'كلمات تستعملها: ']) + p.bank.join(L([', ', '، ']))] : []); };
  Book.spoken = function (p, d) { var l = Book.about(p, d); return l.length ? '<div class="vh"><p>' + esc(L(['Printed on this page', 'المطبوع في هذه الصفحة'])) + '</p><ul>' + l.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></div>' : ''; };

  /* ---------- the page as a form ---------- o: {edit, answers, red} */
  var seq = 0;
  Book.form = function (host, p, d, o) {
    var q = Book.parts(p, d), n = 'bt' + (++seq), h = '', group = null, about = (p.about ? [].concat(p.about(d)) : []).concat(q[0].more ? Book.printed(p, d) : []);
    if (about.length) h += '<section class="bt-on"><h3>' + esc(L(['On the page', 'في الصفحة'])) + '</h3><ul>' + about.map(function (t) { return '<li dir="auto">' + esc(t) + '</li>'; }).join('') + '</ul></section>';
    q.forEach(function (x, i) {
      if ((x.g || null) !== group) { if (group) h += '</fieldset>'; group = x.g || null; if (group) h += '<fieldset><legend>' + esc(group) + '</legend>'; }
      var id = n + '-' + i, t = Book.typed(d, x.id), lab = (x.html ? '<span class="vh">' + esc(x.q) + '</span><span aria-hidden="true">' + x.html + '</span>' : esc(x.q));
      h += '<div class="bt-q">' + (o.edit ? '<label for="' + id + '">' + lab + '</label><textarea id="' + id + '" data-i="' + i + '" class="tin" dir="auto" rows="' + (x.more ? 4 : x.h > 190 && !x.short ? 3 : 1) + '" maxlength="' + (x.more ? 2000 : Math.max(60, Math.min(1200, Math.floor(x.w / 9 * x.h / 21)))) + '">' + esc(t) + '</textarea>'
        : '<p class="bt-l">' + lab + '</p><p class="bt-t' + (t ? '' : ' none') + '" dir="auto">' + esc(t || L(['Nothing typed here', 'لا كتابة هنا'])) + '</p>') + (o.answers && x.a != null ? '<p class="bt-a"><b>' + esc(L(['Answer', 'الجواب'])) + '</b> ' + esc(A.num(String(x.a))) + '</p>' : '') + '</div>';
    });
    if (group) h += '</fieldset>';
    var rest = (d.x || []).filter(function (x) { return Pen.validText(x) && !q.some(function (y) { return y.id === x.f; }); });
    if (rest.length) h += '<section class="bt-on"><h3>' + esc(L(['Also typed on the page', 'كُتب أيضًا في الصفحة'])) + '</h3><ul>' + rest.map(function (x) { return '<li dir="auto">' + esc(x.t) + '</li>'; }).join('') + '</ul></section>';
    if ((d.s || []).length) h += '<p class="bt-n">' + esc(L(['There is handwriting on this page too. Go back to the page to see it.', 'في الصفحة كتابة بالقلم أيضًا. عُد إلى الصفحة لتراها.'])) + '</p>';
    host.innerHTML = '<div class="bt" tabindex="-1">' + (o.edit ? '<p class="bt-n">' + esc(L(['Type your answers here. They are written on the page for you.', 'اكتب إجاباتك هنا، وستُكتب في مكانها من الصفحة.'])) + '</p>' : '') + h + '</div>';
    var late = 0;
    function take(e) { var x = q[+e.dataset.i]; if (Book.type(p, d, x, e.value) && o.change) o.change(); }
    Array.prototype.forEach.call(host.querySelectorAll('textarea'), function (e) {
      var grow = function () { e.style.height = 'auto'; e.style.height = Math.max(48, e.scrollHeight + 3) + 'px'; }; grow();
      e.oninput = function () { grow(); clearTimeout(late); late = setTimeout(function () { late = 0; take(e); }, 600); }; e.onblur = function () { if (late) { clearTimeout(late); late = 0; } take(e); };
      e.onkeydown = function (k) { k.stopPropagation(); };
    });
    return { flush: function () { clearTimeout(late); Array.prototype.forEach.call(host.querySelectorAll('textarea'), take); } };
  };
})();
