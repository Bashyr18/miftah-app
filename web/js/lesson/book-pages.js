/* The pages of the workbook. A page belongs to a lesson: its own picture to label, its own question to explain, its own paper to plan on.
   Pages come from three places, in this order: written by hand for one lesson (Book.for), made from the lesson's own picture, photograph,
   letters or questions, and plain paper to use freely. A page is {id, n: name, p: prompt, h: height for a width of 1000, bg(seed): the
   printed part, key(seed): the same page with the answer, say: a model answer in words, bank: words to choose from}. */
(function () {
  'use strict';
  var A = window.A, L = A.L, C = window.C, esc = A.esc;
  var Book = window.Book = {}, own = Object.create(null), T = Book.T = {};
  var LN = '#b9cbd0', LT = '#dfe8e9', INK = '#2b4a52', GO = '#a9792b', KEY = '#1d7a52';
  function two(s) { var i = s.indexOf('|'); if (i < 0) throw Error('One language only: ' + s); return [s.slice(0, i).trim(), s.slice(i + 1).trim()]; }
  var r1 = function (v) { return Math.round(v * 10) / 10; }, ar = function () { return A.ar(); }, mx = function (x, w) { return ar() ? 1000 - x - (w || 0) : x; };
  function line(a, b, c, d, s, w, x) { return '<line x1="' + r1(a) + '" y1="' + r1(b) + '" x2="' + r1(c) + '" y2="' + r1(d) + '" stroke="' + (s || LN) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"' + (x ? ' stroke-dasharray="' + x + '"' : '') + '/>'; }
  function rect(x, y, w, h, o) { o = o || {}; return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '" rx="' + (o.r == null ? 18 : o.r) + '" fill="' + (o.f || 'none') + '" stroke="' + (o.s || LN) + '" stroke-width="' + (o.w || 3) + '"' + (o.d ? ' stroke-dasharray="' + o.d + '"' : '') + '/>'; }
  function circ(x, y, r, o) { o = o || {}; return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + (o.f || 'none') + '" stroke="' + (o.s || LN) + '" stroke-width="' + (o.w || 3) + '"' + (o.d ? ' stroke-dasharray="' + o.d + '"' : '') + '/>'; }
  function text(x, y, t, s, o) { o = o || {}; var v = Array.isArray(t) ? L(t) : String(t); if (!o.raw) v = A.num(arab(v)); var rtl = ar() && /[\u0621-\u064a]/.test(v), a = o.a === 'l' ? (rtl ? 'start' : ar() ? 'end' : 'start') : o.a === 'r' ? (rtl ? 'end' : ar() ? 'start' : 'end') : 'middle'; return '<text x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + a + '" font-size="' + (s || 28) + '" font-weight="700" fill="' + (o.f || INK) + '" direction="' + (rtl ? 'rtl' : 'ltr') + '">' + esc(v) + '</text>'; }
  /* a sentence that wraps inside a box */
  function para(x, y, w, h, t, s, o) { o = o || {}; return '<foreignObject x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"><div xmlns="http://www.w3.org/1999/xhtml" dir="' + (ar() ? 'rtl' : 'ltr') + '" style="font-size:' + (s || 30) + 'px;line-height:1.35;font-weight:' + (o.b || 700) + ';color:' + (o.f || INK) + ';text-align:' + (o.a || 'start') + '">' + (o.html || esc(A.num(arab(String(Array.isArray(t) ? L(t) : t))))) + '</div></foreignObject>'; }
  /* the most lines a label needs at this width, in either language, so the paper keeps its shape when the language changes */
  function need(t, w, s) { return Math.max.apply(null, t.map(function (v, i) { var e = s * (i ? .5 : .57), n = 1, x = 0; v.split(' ').forEach(function (q) { var l = q.length * e; if (x && x + e * .5 + l > w) { n++; x = l; } else x += (x ? e * .5 : 0) + l; }); return n; })); }
  /* Arabic text for paper: formulas the right way round, and the Arabic decimal and thousands marks */
  function arab(v) { return /[\u0621-\u064a]/.test(v) ? A.eq(v).replace(/(\d)\.(\d)/g, '$1٫$2').replace(/(\d),(?=\d{3})/g, '$1٬') : v; }
  Book.kit = { line: line, rect: rect, circ: circ, text: text, para: para, mx: mx, need: need };
  function rules(x, y, w, n, gap) { var b = ''; for (var i = 1; i <= n; i++) b += line(x, y + i * gap, x + w, y + i * gap, LN, 2); return b; }
  function squares(x, y, w, h, s, c) { var b = '', i; for (i = 0; i <= w / s + .01; i++) b += line(x + i * s, y, x + i * s, y + h, c || LT, 1.6); for (i = 0; i <= h / s + .01; i++) b += line(x, y + i * s, x + w, y + i * s, c || LT, 1.6); return b; }
  var gapFor = function () { return A.stage() <= 1 ? 92 : A.stage() === 2 ? 70 : 60; };

  var said = function (t) { return A.num(arab(L(t))); };

  /* ---------- kinds of paper ----------
     parts: where each typed answer goes (book-text.js). Paper without it takes one answer, on a strip underneath */
  T.plain = function (o) { return { h: o.h || 1200, bg: function () { return ''; } }; };
  T.lines = function (o) { var g = gapFor(), h = o.h || 1150; return { h: h, bg: function () { return rules(40, 0, 920, Math.floor((h - 20) / g), g); } }; };
  T.grid = function (o) { var s = o.s || 50, h = o.h || 1200; return { h: h, bg: function () { return squares(0, 0, 1000, h, s, LN); } }; };
  /* real centimetres: when printed at full size, one square is one centimetre */
  T.cm = function (o) { var s = 1000 / 18.8, h = o.h || 1064; return { h: h, bg: function () { return squares(0, 0, 1000, h, s, LN) + (o.shape || []).map(function (p) { return '<path d="M' + p.map(function (q) { return r1(q[0] * s) + ' ' + r1(q[1] * s); }).join('L') + 'Z" fill="#f4d58a" fill-opacity=".45" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>'; }).join(''); } }; };
  T.dots = function (o) { var h = o.h || 1200, b = '', s = o.s || 50; for (var y = s / 2; y < h; y += s) for (var x = s / 2; x < 1000; x += s) b += '<circle cx="' + x + '" cy="' + y + '" r="3" fill="' + LN + '"/>'; return { h: h, bg: function () { return b; } }; };
  T.iso = function (o) { var h = o.h || 1200, b = '', s = 60, u = s * Math.sqrt(3) / 2, r = 0; for (var x = 20; x < 1000; x += u, r++) for (var y = r % 2 ? s / 2 + 10 : 10; y < h; y += s) b += '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="3.400" fill="' + LN + '"/>'; return { h: h, bg: function () { return b; } }; };
  /* a space to draw, then lines to write on */
  T.draw = function (o) { var g = gapFor(), n = o.n || 4, d = o.d || 640, h = d + 20 + n * g + 12; return { h: h, bg: function () { return rect(3, 3, 994, d) + rules(20, d + 20, 960, n, g); } }; };
  T.boxes = function (o) { var h = o.h || 1100; return { h: h, bg: function () { return o.b.map(function (b) { var x = mx(b[1] + 3, b[3] - 6), t = two(b[0]), k = need(t, b[3] - 60, 30), d = (k - 1) * 38; return rect(x, b[2] + 3, b[3] - 6, b[4] - 6) + (b[5] === 'grid' ? squares(x + 14, b[2] + 62 + d, b[3] - 34, Math.floor((b[4] - 82 - d) / 40) * 40, 40) : b[5] === 'lines' ? rules(x + 24, b[2] + 50 + d, b[3] - 54, Math.floor((b[4] - 70 - d) / gapFor()), gapFor()) : '') + (k > 1 ? para(mx(b[1] + 30, b[3] - 56), b[2] + 14, b[3] - 56, k * 41, t, 29, { f: GO }) : text(mx(b[1] + 30), b[2] + 46, t, 30, { a: 'l', f: GO })); }).join(''); }, parts: function () { return o.b.map(function (b, i) { var t = two(b[0]), d = (need(t, b[3] - 60, 30) - 1) * 38; return { id: 'b' + i, q: said(t), x: mx(b[1] + 3, b[3] - 6) + 24, y: b[2] + 62 + d, w: b[3] - 60, h: b[4] - 78 - d }; }); } }; };
  T.table = function (o) {
    var c = o.c.map(two), n = o.n || (o.r || []).length, w0 = o.w || (o.r ? 300 : 0), ws = c.map(function (_, i) { return w0 && i === 0 ? w0 : (994 - w0) / (c.length - (w0 ? 1 : 0)); }), hk = Math.max.apply(null, c.map(function (t, i) { return need(t, ws[i] - 18, 28); })), hh = 46 + hk * 38, rh = o.rh || Math.max(96, Math.min(170, (1080 - hh) / n)), h = hh + n * rh + 6;
    function parts() { var out = [], x, i, j; for (i = 0; i < n; i++) for (j = o.r ? 1 : 0, x = 3 + (o.r ? ws[0] : 0); j < c.length; x += ws[j++]) out.push({ id: 'r' + i + 'c' + j, g: o.r && o.r[i] ? said(two(o.r[i])) : L(['Row ', 'الصف ']) + A.num(i + 1), q: said(c[j]), x: mx(x + 12, ws[j] - 24), y: hh + i * rh + 12, w: ws[j] - 24, h: rh - 20 }); return out; }
    return { h: h, parts: parts, bg: function () { var b = '<rect x="3" y="3" width="994" height="' + hh + '" rx="18" fill="#f3e9d2"/>', x = 3; c.forEach(function (t, i) { b += para(mx(x + 8, ws[i] - 16), 22, ws[i] - 16, hk * 38 + 4, t, 28, { a: 'center' }); if (i) b += line(mx(x), 3, mx(x), h - 3, LN, 2.5); x += ws[i]; }); for (var i = 0; i < n; i++) { if (i) b += line(3, hh + i * rh, 997, hh + i * rh); if (o.r && o.r[i]) b += para(mx(24, ws[0] - 36), hh + i * rh + 14, ws[0] - 36, rh - 16, two(o.r[i]), 27); } return b + rect(3, 3, 994, h - 6); } };
  };
  T.frames = function (o) { var n = o.n || o.c.length, cols = o.cols || 2, rows = Math.ceil(n / cols), w = 1000 / cols, fh = o.fh || (cols === 1 ? 420 : w * .78), cap = o.c ? 64 : 10, h = rows * (fh + cap); return { h: h, parts: function () { var out = []; for (var i = 0; i < n; i++) out.push({ id: 'f' + i, q: L(['Picture ', 'الصورة ']) + A.num(i + 1) + (o.c && o.c[i] ? ': ' + said(two(o.c[i])) : ''), x: mx((i % cols) * w + 6, w - 12) + 16, y: Math.floor(i / cols) * (fh + cap) + 74, w: w - 44, h: fh - 100 }); return out; }, bg: function () { var b = ''; for (var i = 0; i < n; i++) { var x = mx((i % cols) * w + 6, w - 12), y = Math.floor(i / cols) * (fh + cap) + 4; b += rect(x, y, w - 12, fh - 8) + circ(mx((i % cols) * w + 44), y + 38, 24, { f: '#f3e9d2', s: GO, w: 2 }) + text(mx((i % cols) * w + 44), y + 48, String(i + 1), 28, { f: GO }); if (o.c && o.c[i]) b += text(x + (w - 12) / 2, y + fh + 32, two(o.c[i]), 26); } return b; } }; };
  T.circles = function (o) { var n = o.c.length, cols = o.cols || 4, w = 1000 / cols, r = w * .4, h = Math.ceil(n / cols) * (w * .84 + 62) + 10; return { h: h, bg: function () { return o.c.map(function (t, i) { var x = mx((i % cols + .5) * w), y = Math.floor(i / cols) * (w * .84 + 62) + r + 8; return circ(x, y, r, { f: o.f }) + text(x, y + r + 42, two(t), 26); }).join(''); } }; };
  T.venn = function (o) { return { h: 900, parts: function () { return [{ id: 'va', q: said(two(o.a)), x: mx(70, 240), y: 320, w: 240, h: 300 }, { id: 'vb', q: said(two(o.b)), x: mx(690, 240), y: 320, w: 240, h: 300 }, { id: 'vc', q: L(['both', 'كلاهما']), x: 390, y: 320, w: 220, h: 260 }]; }, bg: function () { return circ(345, 450, 330) + circ(655, 450, 330) + text(mx(210), 80, two(o.a), 32, { f: GO }) + text(mx(790), 80, two(o.b), 32, { f: GO }) + text(500, 240, ['both', 'كلاهما'], 26); } }; };
  T.time = function (o) { var n = o.c.length, rh = o.rh || 190; return { h: n * rh + 10, parts: function () { return o.c.map(function (t, i) { return { id: 't' + i, q: t ? said(two(t)) : L(['Step ', 'الخطوة ']) + A.num(i + 1), x: mx(118, 870) + 16, y: i * rh + 74, w: 838, h: rh - 86 }; }); }, bg: function () { return line(mx(70), 30, mx(70), n * rh - 40, GO, 6) + o.c.map(function (t, i) { var y = i * rh + 40; return circ(mx(70), y, 18, { f: '#fffdf6', s: GO, w: 6 }) + (t ? text(mx(120), y + 10, two(t), 30, { a: 'l', f: GO }) : '') + rect(mx(118, 870), y + 26, 870, rh - 70); }).join(''); } }; };
  T.axes = function (o) { var h = 1000, x0 = 130, y0 = 840, W = 840, H = 780, nx = (o.bars || []).length || o.nx || 10, ny = o.ny || 10; return { h: h, bg: function () { var b = squares(x0, y0 - H, W, H, H / ny); for (var i = 0; i <= ny; i++) if (o.y1) b += text(x0 - 22, y0 - i * H / ny + 9, String(Math.round(i * o.y1 / ny * 10) / 10), 24, { a: ar() ? 'l' : 'r' }); if (o.bars) o.bars.forEach(function (t, k) { b += text(x0 + (k + .5) * W / nx, y0 + 40, two(t), 24); }); else for (i = 0; i <= nx; i++) if (o.x1) b += text(x0 + i * W / nx, y0 + 36, String(Math.round(i * o.x1 / nx * 10) / 10), 24); return b + line(x0, y0, x0 + W, y0, INK, 5) + line(x0, y0, x0, y0 - H, INK, 5) + (o.x ? text(x0 + W / 2, y0 + 96, two(o.x), 28, { f: GO }) : '') + (o.y ? '<g transform="rotate(-90 44 ' + (y0 - H / 2) + ')">' + text(44, y0 - H / 2, two(o.y), 28, { f: GO }) + '</g>' : ''); } }; };
  T.clocks = function (o) { var n = o.c.length, w = 1000 / 2, r = 185, rh = 470; return { h: Math.ceil(n / 2) * rh, bg: function () { return o.c.map(function (t, i) { var cx = mx((i % 2 + .5) * w), cy = Math.floor(i / 2) * rh + r + 14, b = circ(cx, cy, r, { s: INK, w: 5, f: '#fffdf6' }); for (var k = 0; k < 60; k++) { var a = k * 6 * Math.PI / 180, q = k % 5 ? r - 12 : r - 24; b += line(cx + Math.sin(a) * q, cy - Math.cos(a) * q, cx + Math.sin(a) * (r - 5), cy - Math.cos(a) * (r - 5), INK, k % 5 ? 2 : 5); } for (k = 1; k <= 12; k++) { a = k * 30 * Math.PI / 180; b += text(cx + Math.sin(a) * (r - 54), cy - Math.cos(a) * (r - 54) + 11, String(k), 32); } return b + circ(cx, cy, 7, { f: INK, s: INK }) + (t ? text(cx, cy + r + 52, two(t), 30, { f: GO }) : line(cx - 130, cy + r + 58, cx + 130, cy + r + 58, LN, 3)); }).join(''); } }; };
  T.numline = function (o) { var g = 1000 / o.r.length; return { h: 1000, bg: function () { return o.r.map(function (q, i) { var y = g * (i + .62), n = Math.round((q[1] - q[0]) / q[2]), b = line(50, y, 950, y, INK, 4); for (var k = 0; k <= n; k++) { var x = 50 + k * 900 / n; b += line(x, y - 14, x, y + 14, INK, 3) + (!q[3] || k % q[3] === 0 ? text(x, y + 52, String(Math.round((q[0] + k * q[2]) * 100) / 100), n > 12 ? 22 : 28) : ''); } return b; }).join(''); } }; };
  T.tens = function (o) { var n = o.n || 4; return { h: Math.ceil(n / 2) * 330, bg: function () { var b = ''; for (var i = 0; i < n; i++) for (var k = 0; k < 10; k++) b += rect((i % 2) * 505 + 8 + (k % 5) * 94, Math.floor(i / 2) * 330 + 10 + Math.floor(k / 5) * 94, 94, 94, { r: 0, s: INK, w: 3 }); for (i = 0; i < n; i++) b += line((i % 2) * 505 + 120, Math.floor(i / 2) * 330 + 270, (i % 2) * 505 + 370, Math.floor(i / 2) * 330 + 270, LN, 3); return b; } }; };
  T.bars = function (o) { var rh = 150; return { h: o.d.length * rh + 10, bg: function () { return o.d.map(function (d, i) { var b = ''; for (var k = 0; k < d; k++) b += rect(8 + k * 984 / d, i * rh + 10, 984 / d, 96, { r: 0, s: INK, w: 3 }); return b; }).join(''); } }; };
  T.whole = function (o) { var n = o.n || 3, rh = 340; return { h: n * rh, bg: function () { var b = ''; for (var i = 0; i < n; i++) { var y = i * rh; b += circ(200, y + 80, 68, { s: INK }) + circ(100, y + 240, 68, { s: INK }) + circ(300, y + 240, 68, { s: INK }) + line(160, y + 136, 134, y + 180, INK, 4) + line(240, y + 136, 266, y + 180, INK, 4) + rules(440, y + 10, 520, 3, 92); } return b; } }; };
  T.coord = function (o) { var q = o.q === 4, n = o.n || (q ? 6 : 10), s = 900 / (q ? 2 * n : n), x0 = q ? 500 : 80, y0 = q ? 480 : 920; return { h: 990, bg: function () { var b = squares(q ? 50 : 80, q ? 30 : 20, 900, 900, s, LN), i; b += line(q ? 50 : 80, y0, q ? 950 : 980, y0, INK, 5) + line(x0, q ? 30 : 20, x0, q ? 930 : 920, INK, 5); for (i = q ? -n : 0; i <= n; i++) { if (!i && q) continue; b += text(x0 + i * s, y0 + 36, i < 0 ? '−' + -i : i, 24) + (i ? text(x0 - 30, y0 - i * s + 9, i < 0 ? '−' + -i : i, 24) : ''); } return b + text(q ? 970 : 978, y0 - 14, ['x', 'س'], 30, { f: GO }) + text(x0 + 24, q ? 44 : 40, ['y', 'ص'], 30, { f: GO }) + (o.pts || []).map(function (p) { return circ(x0 + p[0] * s, y0 - p[1] * s, 9, { f: '#c4513a', s: '#c4513a' }) + text(x0 + p[0] * s + 22, y0 - p[1] * s - 12, p[2], 28, { raw: 1 }); }).join(''); } }; };
  /* half a pattern, and a mirror */
  var HALF = {
    star: function () { var d = ''; for (var i = 0; i <= 8; i++) { var a = (i * 22.5 - 90) * Math.PI / 180, r = i % 2 ? 250 : 420; d += (i ? 'L' : 'M') + r1(500 + Math.cos(a) * r) + ' ' + r1(500 + Math.sin(a) * r); } return d; },
    leaf: function () { return 'M500 90C640 170 760 330 740 520C725 680 620 790 500 830M500 250L640 330M500 400L700 430M500 560L690 560M500 830L500 930'; },
    moth: function () { return 'M500 260C520 200 560 170 590 130M500 300C600 180 800 130 880 220C930 300 860 440 700 470C820 500 860 620 790 720C720 800 580 720 500 560M500 720L500 260M700 300a46 46 0 1 0 .1 0M690 610a34 34 0 1 0 .1 0'; },
    arch: function () { return 'M500 120C620 190 720 270 720 430V900H860V360C860 200 700 90 500 40M500 330C560 370 600 420 600 500V900M500 900H860'; }
  };
  T.mirror = function (o) { return { h: 960, bg: function () { return squares(0, 0, 1000, 950, 50) + line(500, 10, 500, 950, '#c4513a', 5, '18 14') + '<path d="' + HALF[o.k || 'star']() + '" fill="none" stroke="' + INK + '" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>'; }, key: function () { var p = '<path d="' + HALF[o.k || 'star']() + '" fill="none" stroke-width="7" stroke-linejoin="round" stroke-linecap="round" stroke="'; return squares(0, 0, 1000, 950, 50) + p + INK + '"/><g transform="translate(1000 0) scale(-1 1)">' + p + KEY + '"/></g>'; } }; };
  T.pixel = function (o) { var n = o.n || 16, s = 900 / n; return { h: 960, bg: function () { var b = squares(80, 50, 900, 900, s, LN) + rect(80, 50, 900, 900, { r: 0, s: INK }); for (var i = 0; i < n; i++) b += text(80 + (i + .5) * s, 38, String(i + 1), 20) + text(48, 50 + (i + .65) * s, String(i + 1), 20); return b; } }; };
  T.flow = function (o) { var c = o.c, bh = 130, g = 66; return { h: c.length * (bh + g) - g + 14, bg: function () { return c.map(function (t, i) { var y = i * (bh + g) + 6, d = t[0] === '?'; t = d ? t.slice(1) : t; return (d ? '<path d="M500 ' + (y - 14) + 'L830 ' + (y + bh / 2) + 'L500 ' + (y + bh + 14) + 'L170 ' + (y + bh / 2) + 'Z" fill="none" stroke="' + INK + '" stroke-width="4"/>' : rect(190, y, 620, bh, { s: INK, r: i === 0 || i === c.length - 1 ? 65 : 14 })) + (t ? need(two(t), d ? 400 : 560, 26) > 1 ? para(d ? 290 : 215, y + 14, d ? 420 : 570, 76, two(t), 26, { a: 'center', f: GO }) : text(500, y + 40, two(t), 26, { f: GO }) : '') + (i < c.length - 1 ? line(500, y + bh + (d ? 14 : 0), 500, y + bh + g - 14, INK, 4) + '<path d="M488 ' + (y + bh + g - 18) + 'h24l-12 16z" fill="' + INK + '"/>' : ''); }).join(''); } }; };
  T.letter = function () { var g = gapFor(); return { h: 1150, parts: function () { return [{ id: 'to', q: L(['To', 'إلى']), x: mx(130, 480), y: 212, w: 480, h: 46, short: true }, { id: 'say', q: L(['Your letter', 'رسالتك']), x: 70, y: 276, w: 860, h: 690 }, { id: 'from', q: L(['From', 'من']), x: mx(160, 400), y: 1040, w: 400, h: 46, short: true }]; }, bg: function () { return rect(3, 3, 994, 1144, { r: 26, s: '#d9c08a' }) + rules(mx(640, 300), 20, 300, 2, 70) + text(mx(60), 250, ['To', 'إلى'], 30, { a: 'l', f: GO }) + rules(60, 260, 880, Math.floor(700 / g), g) + text(mx(60), 1080, ['From', 'من'], 30, { a: 'l', f: GO }) + line(mx(160, 400), 1090, mx(160, 400) + 400, 1090, LN, 3); } }; };
  T.web = function (o) { var n = o.n || 6; return { h: 1000, parts: function () { var out = []; for (var i = 0; i < n; i++) { var a = (i / n * 360 - 90) * Math.PI / 180; out.push({ id: 'w' + i, q: said(two(o.w)) + ' ' + A.num(i + 1), x: 500 + Math.cos(a) * 350 - 105, y: 490 + Math.sin(a) * 370 - 62, w: 210, h: 124 }); } return out; }, bg: function () { var b = ''; for (var i = 0; i < n; i++) { var a = (i / n * 360 - 90) * Math.PI / 180; b += line(500 + Math.cos(a) * 160, 490 + Math.sin(a) * 110, 500 + Math.cos(a) * 250, 490 + Math.sin(a) * 260, GO, 4) + '<ellipse cx="' + r1(500 + Math.cos(a) * 350) + '" cy="' + r1(490 + Math.sin(a) * 370) + '" rx="142" ry="104" fill="none" stroke="' + LN + '" stroke-width="3"/>'; } return b + '<ellipse cx="500" cy="490" rx="180" ry="112" fill="#f3e9d2" stroke="' + GO + '" stroke-width="4"/>' + para(345, 452, 310, 90, two(o.w), 34, { a: 'center' }); } }; };
  T.rose = function () { return { h: 960, bg: function () { var b = circ(500, 480, 250, { s: LN }); [0, 90, 180, 270].forEach(function (d) { b += '<g transform="rotate(' + d + ' 500 480)"><path d="M500 190L540 440L500 480L460 440Z" fill="' + (d ? '#f3e9d2' : GO) + '" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/></g>'; }); return b + [[500, 90], [900, 480], [500, 890], [100, 480]].map(function (p) { return rect(p[0] - 95, p[1] - 42, 190, 84); }).join(''); }, key: function () { var N = [['north', 'شمال'], ['east', 'شرق'], ['south', 'جنوب'], ['west', 'غرب']]; return T.rose().bg() + [[500, 90], [900, 480], [500, 890], [100, 480]].map(function (p, i) { return text(p[0], p[1] + 12, N[i], 34, { f: KEY }); }).join(''); } }; };
  T.beakers = function (o) { return { h: 660, bg: function () { return o.c.map(function (t, i) { var w = 1000 / o.c.length, x = mx(i * w + w * .18, w * .64), b = '<path d="M' + r1(x) + ' 40V470Q' + r1(x) + ' 510 ' + r1(x + 40) + ' 510H' + r1(x + w * .64 - 40) + 'Q' + r1(x + w * .64) + ' 510 ' + r1(x + w * .64) + ' 470V40" fill="none" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/>'; for (var k = 1; k < 5; k++) b += line(x + 6, 40 + k * 94, x + 40, 40 + k * 94, INK, 3); return b + text(x + w * .32, 566, two(t), 28, { f: GO }) + line(x, 636, x + w * .64, 636, LN, 3); }).join(''); } }; };

  /* ---------- pages written for one lesson: id, paper, its settings, 'what to do' (English|Arabic), 'name' ---------- */
  Book.for = function (id, t, o, p, n, more) { (own[id] = own[id] || []).push(Object.assign({ t: t, o: o || {}, p: two(p), n: n ? two(n) : null }, more || {})); };
  Book.own = function () { return Object.keys(own); };

  /* ---------- pages made from the lesson itself ---------- */
  var OPEN = /^(why|how (?!many|much|far|long|old)|what (?:would|might|could|happens|will|can .* do|do we learn)|explain)/i, CLOSED = /which of|of these|right\?|shown|highlighted|this picture|the picture/i;
  function questions(sk) {
    var f = window.Full && Full.get(sk.id), list = f ? f.qs : [], out = [], seen = {};
    if (!f) { try { var r = A.rng(7), a = sk.solo ? (typeof sk.solo === 'function' ? [0, 1, 2, 3].map(function (i) { return sk.solo(r, i); }) : [].concat(sk.solo)) : [], b = sk.review ? [1, 2, 3, 4, 5, 6].map(function () { return sk.review(r); }) : []; list = a.concat(b).map(function (x) { return Array.isArray(x) ? x[0] : x; }); } catch (e) { list = []; } }
    list.forEach(function (q) {
      if (!q || q.k !== 'choice' || q.html || q.qHtml || q.qArt || q.q || !Array.isArray(q.p)) return; var ok = (q.o || []).filter(function (x) { return x.ok; })[0]; if (!ok || !Array.isArray(ok.t) || seen[q.p[0]] || !OPEN.test(q.p[0]) || CLOSED.test(q.p[0])) return; seen[q.p[0]] = 1;
      var why = q.after || (q.hint && !/^(look back|think back|read )/i.test(q.hint[0]) ? q.hint : null); out.push({ p: q.p, a: ok.t, why: why });
    });
    return out;
  }
  Book.questions = questions;
  /* the words that a picture shows at a stop, and the picture with places to write them */
  function sceneWords(f, t) { var K = Scene.K, w = []; K.blank = function (x, y, s) { if (w.indexOf(s) < 0) w.push(s); return ''; }; try { Scene.frame(f.scene, t, f.o, 0); } finally { K.blank = null; } return w; }
  function sceneSvg(f, t, blank) {
    var K = Scene.K, h = Scene.height(f.scene, f.o), boxes = [];
    if (blank) K.blank = function (x, y, s, o) {
      var z = o.s || 13, w = Math.max(40, Math.min(104, s.length * z * .56 + 12)), bh = Math.max(15, z * 1.5);
      var a = o.a === 'l' ? 0 : o.a === 'r' ? -w : -w / 2;   /* K.t keeps a name on the same side of its point in both languages */
      var id = boxes.length; boxes.push({ x: x + a, y: y - z * 1.1, w: w, h: bh, dead: false });
      return '<!--BB' + id + '-->';
    };
    var body;
    try { body = Scene.frame(f.scene, t, f.o, 0).replace(/^<svg[^>]*>|<\/svg>$/g, ''); } finally { K.blank = null; }
    if (blank && boxes.length) {
      var mul = function (A, B) { return [A[0] * B[0] + A[2] * B[1], A[1] * B[0] + A[3] * B[1], A[0] * B[2] + A[2] * B[3], A[1] * B[2] + A[3] * B[3], A[0] * B[4] + A[2] * B[5] + A[4], A[1] * B[4] + A[3] * B[5] + A[5]]; };
      var st = [{ m: [1, 0, 0, 1, 0, 0], op: 1 }], tok = /<g\b[^>]*>|<\/g>|<!--BB(\d+)-->/g, m;
      while ((m = tok.exec(body))) {
        var tk = m[0];
        if (tk === '</g>') { if (st.length > 1) st.pop(); continue; }
        if (m[1] != null) {
          var cur = st[st.length - 1], bx = boxes[+m[1]], M = cur.m;
          if (cur.op < .15) { bx.dead = true; continue; }
          var cx0 = bx.x + bx.w / 2, cy0 = bx.y + bx.h / 2;
          var wx = M[0] * cx0 + M[2] * cy0 + M[4], wy = M[1] * cx0 + M[3] * cy0 + M[5];
          var scx = Math.hypot(M[0], M[1]), scy = Math.hypot(M[2], M[3]);
          bx.w = Math.min(354, Math.max(24, bx.w * scx)); bx.h = Math.min(h - 6, Math.max(14, bx.h * scy));
          bx.x = Math.max(3, Math.min(357 - bx.w, wx - bx.w / 2));
          bx.y = Math.max(3, Math.min(h - bx.h - 3, wy - bx.h / 2));
          continue;
        }
        if (tk.slice(-2) === '/>') continue;
        var pv = st[st.length - 1], nm = pv.m, nop = pv.op;
        var om = tk.match(/\bopacity="([^"]+)"/); if (om) nop *= +om[1];
        var tm = tk.match(/\btransform="([^"]+)"/);
        if (tm) {
          var opRe = /(translate|scale|rotate)\(([^)]+)\)/gi, opm;
          while ((opm = opRe.exec(tm[1]))) {
            var fn = opm[1].toLowerCase(), vs = opm[2].trim().split(/[\s,]+/).map(Number);
            if (fn === 'translate') nm = mul(nm, [1, 0, 0, 1, vs[0] || 0, vs[1] || 0]);
            else if (fn === 'scale') nm = mul(nm, [vs[0], 0, 0, vs.length > 1 ? vs[1] : vs[0], 0, 0]);
            else if (fn === 'rotate') {
              var rad = vs[0] * Math.PI / 180, cs = Math.cos(rad), sn = Math.sin(rad);
              if (vs.length > 2) nm = mul(nm, [1, 0, 0, 1, vs[1], vs[2]]);
              nm = mul(nm, [cs, sn, -sn, cs, 0, 0]);
              if (vs.length > 2) nm = mul(nm, [1, 0, 0, 1, -vs[1], -vs[2]]);
            }
          }
        }
        st.push({ m: nm, op: nop });
      }
      var live = boxes.filter(function (q) { return !q.dead; }), i, j, a, b, pass;
      for (i = 0; i < live.length; i++) {
        a = live[i]; if (a.dead) continue;
        for (j = i + 1; j < live.length; j++) {
          b = live[j]; if (b.dead) continue;
          var xo = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
          var yg = Math.max(b.y - (a.y + a.h), a.y - (b.y + b.h));
          var topY = Math.min(a.y, b.y), botY = Math.max(a.y + a.h, b.y + b.h);
          if (xo > Math.min(a.w, b.w) * .45 && yg <= 8 && botY - topY <= 48) {
            var lx = Math.min(a.x, b.x), rx = Math.max(a.x + a.w, b.x + b.w);
            a.x = lx; a.y = topY; a.w = rx - lx; a.h = botY - topY; b.dead = true;
          }
        }
      }
      for (pass = 0; pass < 12; pass++) {
        var moved = false;
        for (i = 0; i < live.length; i++) {
          a = live[i]; if (a.dead) continue;
          for (j = i + 1; j < live.length; j++) {
            b = live[j]; if (b.dead) continue;
            var ox = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x) + 2;
            var oy = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y) + 2;
            if (ox <= 0 || oy <= 0) continue;
            moved = true;
            var dx = (b.x + b.w / 2) - (a.x + a.w / 2), dy = (b.y + b.h / 2) - (a.y + a.h / 2);
            if (Math.abs(dx) * .85 >= Math.abs(dy)) {
              var L0 = dx >= 0 ? a : b, R0 = dx >= 0 ? b : a;
              var mid = (Math.max(L0.x, R0.x) + Math.min(L0.x + L0.w, R0.x + R0.w)) / 2;
              var lNeed = (L0.x + L0.w) - (mid - 1.5), rNeed = (mid + 1.5) - R0.x;
              if (lNeed > 0) { var shL = Math.min(lNeed, Math.max(0, L0.x - 3)); L0.x -= shL; lNeed -= shL; if (lNeed > 0) L0.w = Math.max(16, L0.w - lNeed); }
              if (rNeed > 0) { var shR = Math.min(rNeed, Math.max(0, 357 - (R0.x + R0.w))); R0.x += shR; rNeed -= shR; if (rNeed > 0) { var dr = Math.min(rNeed, Math.max(0, R0.w - 16)); R0.x += dr; R0.w -= dr; } }
            } else {
              var T0 = dy >= 0 ? a : b, B0 = dy >= 0 ? b : a;
              var half = oy / 2, up = Math.min(half, Math.max(0, T0.y - 3)), dn = Math.min(half, Math.max(0, h - 3 - (B0.y + B0.h)));
              T0.y -= up; B0.y += dn;
              var rem = oy - up - dn;
              if (rem > 0) {
                var up2 = Math.min(rem, Math.max(0, T0.y - 3)); T0.y -= up2; rem -= up2;
                var dn2 = Math.min(rem, Math.max(0, h - 3 - (B0.y + B0.h))); B0.y += dn2; rem -= dn2;
                if (rem > 0) {
                  var shT = Math.min(rem / 2, Math.max(0, T0.h - 12)); T0.h -= shT; rem -= shT;
                  var shB = Math.min(rem, Math.max(0, B0.h - 12)); B0.y += shB; B0.h -= shB;
                }
              }
            }
          }
        }
        if (!moved) break;
      }
      body = body.replace(/<!--BB(\d+)-->/g, '');
      body += live.filter(function (q) { return !q.dead; }).map(function (q) {
        q.x = Math.max(2, Math.min(358 - q.w, q.x)); q.y = Math.max(2, Math.min(h - 2 - q.h, q.y));
        q.w = Math.min(q.w, 358 - q.x); q.h = Math.min(q.h, h - 2 - q.y);
        return '<rect x="' + r1(q.x) + '" y="' + r1(q.y) + '" width="' + r1(q.w) + '" height="' + r1(q.h) + '" rx="5" fill="#fffdf6" stroke="#a9792b" stroke-width="1.200" stroke-dasharray="3 2.500"/>';
      }).join('');
    }
    return '<svg x="0" y="0" width="1000" height="' + r1(h / .36) + '" viewBox="0 0 360 ' + h + '">' + body + '</svg>';
  }
  /* how each subject thinks on paper: [ages 5 to 7, older] */
  var SUBJECT = {
    math: [
      { n: ['Make one up', 'ألّف مسألة'], p: ['Draw a number story like the ones in this lesson. Ask someone at home to answer it.', 'ارسم قصة أعداد مثل قصص هذا الدرس. ثم اطلب من أحد في البيت أن يحلّها.'], h: 900, b: [['My story|قصتي', 0, 0, 1000, 640], ['The answer|الجواب', 0, 655, 1000, 240, 'grid']] },
      { n: ['Make one up', 'ألّف مسألة'], p: ['Write a question that needs this lesson. Solve it, then find the mistake someone else might make.', 'اكتب مسألة تحتاج إلى هذا الدرس. حُلّها، ثم اذكر الخطأ الذي قد يقع فيه غيرك.'], b: [['My question|مسألتي', 0, 0, 1000, 250, 'lines'], ['A drawing of it|رسم يوضّحها', 0, 265, 490, 430], ['My working|خطواتي', 510, 265, 490, 430, 'grid'], ['How I checked|كيف تحقّقت', 0, 710, 490, 385, 'lines'], ['A mistake to watch for|خطأ أنتبه له', 510, 710, 490, 385, 'lines']] }],
    think: [
      { n: ['My thinking', 'تفكيري'], p: ['Draw the puzzle. Then draw how you worked it out.', 'ارسم اللغز. ثم ارسم كيف حللته.'], h: 1000, b: [['The puzzle|اللغز', 0, 0, 1000, 490], ['How I did it|كيف حللته', 0, 505, 1000, 490]] },
      { n: ['My thinking', 'تفكيري'], p: ['Take one problem from this lesson. Show the way you tried first, even if it failed.', 'خذ مسألة من هذا الدرس. أظهر الطريقة التي جرّبتها أولًا، حتى لو لم تنجح.'], b: [['The problem in my words|المسألة بكلماتي', 0, 0, 1000, 220, 'lines'], ['What I tried first|ما جرّبته أولًا', 0, 235, 490, 440, 'grid'], ['What worked|ما نجح', 510, 235, 490, 440, 'grid'], ['Where else would this idea help?|أين تنفع هذه الفكرة أيضًا؟', 0, 690, 1000, 405, 'lines']] }],
    world: [
      { n: ['Then and now', 'بين الأمس واليوم'], p: ['Draw something from this lesson. Then draw the same thing where you live.', 'ارسم شيئًا من هذا الدرس. ثم ارسم مثله حيث تعيش.'], h: 1000, b: [['There|هناك', 0, 0, 1000, 490], ['Here|هنا', 0, 505, 1000, 490]] },
      { n: ['Ask the evidence', 'اسأل الدليل'], p: ['Choose one claim from this lesson. Say how we know it, and what we still cannot be sure of.', 'اختر قولًا من هذا الدرس. بيّن كيف عرفناه، وما الذي لا نجزم به بعد.'], b: [['The claim|القول', 0, 0, 1000, 220, 'lines'], ['How we know|كيف عرفنا', 0, 235, 490, 400, 'lines'], ['What is not certain|ما ليس مؤكّدًا', 510, 235, 490, 400, 'lines'], ['What came of it, for whom|ما نتج عنه، ولمن', 0, 650, 1000, 445, 'lines']] }],
    computing: [
      { n: ['My steps', 'خطواتي'], p: ['Draw the steps in order. Then let someone follow them exactly.', 'ارسم الخطوات بالترتيب. ثم دع أحدًا ينفّذها كما هي.'], h: 1000, b: [['1|١', 0, 0, 490, 490], ['2|٢', 510, 0, 490, 490], ['3|٣', 0, 505, 490, 490], ['4|٤', 510, 505, 490, 490]] },
      { n: ['On paper first', 'على الورق أولًا'], p: ['Plan a small program or system that uses this lesson. Then try to break your own plan.', 'خطّط لبرنامج أو نظام صغير يستعمل هذا الدرس. ثم حاول أن تجد عيبًا في خطتك.'], b: [['What goes in|المدخلات', 0, 0, 490, 230, 'lines'], ['What comes out|المخرجات', 510, 0, 490, 230, 'lines'], ['What happens between, step by step|ما يحدث بينهما خطوة خطوة', 0, 245, 1000, 460, 'grid'], ['A case that could break it|حالة قد تُفشله', 0, 720, 490, 375, 'lines'], ['How I would fix that|كيف أصلح ذلك', 510, 720, 490, 375, 'lines']] }],
    engineering: [
      { n: ['My plan', 'خطتي'], p: ['Draw what you will build. Write what you need.', 'ارسم ما ستبنيه. واكتب ما تحتاج إليه.'], h: 1000, b: [['It looks like this|شكله هكذا', 0, 0, 1000, 660], ['I need|أحتاج إلى', 0, 675, 1000, 320, 'lines']] },
      { n: ['Design sheet', 'ورقة التصميم'], p: ['Sketch it with measurements. Test it, then change one thing only.', 'ارسمه بالمقاسات. اختبره، ثم غيّر شيئًا واحدًا فقط.'], b: [['What it must do|ما يجب أن يؤدّيه', 0, 0, 1000, 200, 'lines'], ['Sketch with measurements|رسم بالمقاسات', 0, 215, 1000, 470, 'grid'], ['What the test showed|ما أظهره الاختبار', 0, 700, 490, 395, 'lines'], ['The one thing I change|الشيء الذي أغيّره', 510, 700, 490, 395, 'lines']] }]
  };
  SUBJECT.life = [
    { n: ['I will try', 'سأجرّب'], p: ['Draw yourself a reminder. Then draw a mark each day you do it.', 'ارسم لنفسك تذكيرًا. ثم ضع علامة في كل يوم تفعله.'], h: 900, b: [['My reminder|تذكيري', 0, 0, 1000, 620], ['Seven days|سبعة أيام', 0, 635, 1000, 260, 'grid']] },
    { n: ['Make it real', 'اجعله واقعًا'], p: ['Turn this lesson into one thing you will do this week. Come back in seven days and finish the page.', 'حوّل هذا الدرس إلى عمل واحد هذا الأسبوع. ثم عُد بعد سبعة أيام وأكمل الصفحة.'], b: [['What I will do, and when|ما سأفعله ومتى', 0, 0, 1000, 280, 'lines'], ['What could get in the way|ما قد يعيقني', 0, 295, 490, 360, 'lines'], ['Who can help|من يعينني', 510, 295, 490, 360, 'lines'], ['Seven days later|بعد سبعة أيام', 0, 670, 1000, 425, 'lines']] }];
  function made(sk) {
    var out = [], f = window.Full && Full.ids().concat(Full.shown()).indexOf(sk.id) >= 0 ? Full.step(sk.id) : null, st = A.stage(), g = gapFor();
    if (f) {
      var n = f.caps.length, best = -1, at = 0; for (var i = 0; i < n; i++) { var c = sceneWords(f, i).length; if (c >= best && c <= 9) { best = c; at = i; } }
      var H = Math.round(Scene.height(f.scene, f.o) / .36);
      if (best >= 2) out.push({ id: 'label', n: ['Name it', 'سمِّ الأجزاء'], p: ['Write each name in its place. Then draw one thing more that belongs here.', 'اكتب كل اسم في مكانه. ثم ارسم شيئًا آخر ينتمي إلى هنا.'], h: H + 3 * g + 40, bg: function () { return sceneSvg(f, at, true) + rules(20, H + 10, 960, 3, g); }, key: function () { return sceneSvg(f, at) + rules(20, H + 10, 960, 3, g); }, say: f.caps[at], about: function () { return L(['The picture from this lesson, with its names taken off.', 'صورة هذا الدرس وقد حُذفت منها الأسماء.']); }, bank: st <= 1 ? sceneWords(f, at) : null });
      if (n >= 3 && f.scene !== 'map') out.push({ id: 'next', n: ['What happens next?', 'ماذا يحدث بعد ذلك؟'], p: ['This is how it starts. Draw how it ends.', 'هكذا يبدأ. ارسم كيف ينتهي.'], h: 2 * H + 40, bg: function () { return sceneSvg(f, 0) + rect(3, H + 30, 994, H + 4); }, key: function () { return sceneSvg(f, 0) + '<g transform="translate(0 ' + (H + 32) + ')">' + sceneSvg(f, n - 1) + '</g>'; }, about: function () { return L(['How it starts: ', 'كيف يبدأ: ']) + A.num(L(f.caps[0])); }, say: f.caps[n - 1] });
    }
    var ph = window.Look && Look.forSkill ? Look.forSkill(sk.id)[0] : null;
    if (ph) { var m = (window.LOOKSRC || {})[ph.id] || { w: 4, h: 3 }, ih = Math.round(Math.min(720, 1000 * m.h / m.w)), src = Look.src(ph.id); out.push({ id: 'look', n: ['Field sketch', 'رسم من الملاحظة'], p: ['Draw what you really see, one square at a time. Then write one thing you had not noticed before.', 'ارسم ما تراه حقًّا، مربّعًا مربّعًا. ثم اكتب شيئًا لم تنتبه له من قبل.'], h: 2 * ih + 30 + 2 * g, bg: function () { return '<image href="' + src + '" x="0" y="0" width="1000" height="' + ih + '" preserveAspectRatio="xMidYMid slice"/>' + squares(0, 0, 1000, ih, 1000 / 6, '#ffffff') + squares(0, ih + 16, 1000, ih, 1000 / 6, LN) + rules(20, 2 * ih + 16, 960, 2, g); }, about: function () { return L(['A photograph: ', 'صورة: ']) + L(ph.t || ''); }, pic: ph.id }); }
    var fam = (C.FAM || []).filter(function (x) { return x[0] === sk.id; })[0], snd = (C.SOUNDLESSONS || []).filter(function (x) { return x.id === sk.id; })[0], dig = { 'm1.w0': '123', 'm1.w1': '456', 'm1.w2': '789', 'm1.w3': '0' }[sk.id], set = dig ? (A.ar() ? 'arn' : 'num') : fam ? 'ar' : 'en', chars = dig ? dig.split('').map(function (c) { return A.ar() ? '٠١٢٣٤٥٦٧٨٩'[+c] : c; }) : fam ? fam[1] : snd ? snd.g : null;
    if (chars && (chars = chars.filter(function (x) { return (STROKES[set] || {})[x]; })).length) out.push({ id: 'trace', about: function () { return (dig ? L(['Numbers to write: ', 'أرقام تُكتب: ']) : L(['Letters to write: ', 'حروف تُكتب: '])) + chars.join(' '); }, n: dig ? ['Write the numbers', 'اكتب الأرقام'] : ['Write the letters', 'اكتب الحروف'], p: ['Start at the gold dot and follow the arrow. Then write it without the line.', 'ابدأ من النقطة الذهبية واتبع السهم. ثم اكتبه بلا خط.'], h: chars.length * 330 + 10, bg: function () { return chars.map(function (ch, r) { return ['guide', 'ghost', 'blank'].map(function (k, c) { var x = set === 'ar' ? 670 - c * 335 : c * 335; return rect(x + 4, r * 330 + 4, 322, 318) + '<svg x="' + (x + 24) + '" y="' + (r * 330 + 22) + '" width="284" height="284" viewBox="-4 -4 108 108">' + Print.traceSvg(set, ch, k).replace(/^<svg[^>]*>|<\/svg>$/g, '') + '</svg>'; }).join(''); }).join(''); } });
    /* sums from this lesson, on squared paper, with room for the working */
    if (sk.review) {
      var sums = function (sd) { var r = A.rng(sd || 11), o = [], s = {}; for (var k = 0; k < 40 && o.length < (st <= 1 ? 3 : 4); k++) { var q = sk.review(r); q = Array.isArray(q) ? q[0] : q; if (!q || q.k !== 'pad' || q.html || q.qHtml || q.dia || !q.eq || !/[0-9]/.test(q.eq) || s[q.eq]) continue; s[q.eq] = 1; o.push(q); } return o.some(function (q) { return A.eqKind(q.eq).code; }) ? o.slice(0, 3) : o; };
      if (sums(11).length >= 3) {
        /* the same sums for the paper, for its answers, and for the page as words: worked out once for each set of numbers */
        var last = null, kept = function (sd) { if (!last || last.sd !== (sd || 11)) last = { sd: sd || 11, q: sums(sd) }; return last.q; };
        var shown = function (x, k) { var pr = x.p ? L(x.p).trim() : ''; return !!(pr && pr !== String(x.eq).trim() && (k.given || !/^(work it out|add|subtract|multiply|divide|simplify|solve|type|calculate|answer)\.?$/i.test(Array.isArray(x.p) ? x.p[0] : pr))); };
        var parts = function (sd) {
          var q = kept(sd), rh = 1080 / q.length;
          return q.map(function (x, i) {
            var k = A.eqKind(x.eq), pr = x.p ? L(x.p).trim() : '', showP = shown(x, k), top = k.code ? 70 : showP ? (Math.ceil(pr.length / 54) > 1 ? 132 : 104) : 86, raw = k.code ? A.codeLines(x.eq) : k.text, expr = raw.indexOf('?') >= 0 || k.given ? raw : raw + ' = …', v = k.code ? raw : k.given ? A.num(raw) : Book.sayEq(expr);
            return { id: 's' + i, q: A.num(i + 1) + '. ' + (showP || k.code ? A.num(arab(pr)) + ' ' : '') + v, a: x.a, x: k.code ? 552 : 36, y: i * rh + top + 6, w: k.code ? 412 : 928, h: rh - top - 34,
              html: k.code ? '<span>' + esc(A.num(i + 1) + '. ' + A.num(arab(pr))) + '</span><pre dir="ltr">' + esc(raw) + '</pre>' : '<span>' + esc(A.num(i + 1) + '. ' + (showP ? A.num(arab(pr)) : '')) + '</span> <span dir="' + (k.rtl ? 'rtl' : 'ltr') + '">' + (window.Teach && Teach.math ? Teach.math(expr.replace('?', '…')) : esc(A.num(expr))) + '</span>' };
          });
        };
        var sheet = function (sd, ans) {
          var q = kept(sd), rh = 1080 / q.length;
          return q.map(function (x, i) {
            var y = i * rh, k = A.eqKind ? A.eqKind(x.eq) : { text: x.eq, rtl: false, given: false };
            var pr = x.p ? L(x.p).trim() : '', showP = shown(x, k);
            /* a program keeps its own lines, with squares beside it for the trace table */
            if (k.code) {
              var fo = function (fx, fy, w, h, body) { return '<foreignObject x="' + fx + '" y="' + fy + '" width="' + w + '" height="' + h + '"><div xmlns="http://www.w3.org/1999/xhtml">' + body + '</div></foreignObject>'; };
              return rect(3, y + 4, 994, rh - 14) + fo(24, y + 14, 950, 40, '<div dir="' + (ar() ? 'rtl' : 'ltr') + '" style="font-size:25px;line-height:1.25;font-weight:700;color:' + GO + '">' + esc(pr) + (ans ? ' <span style="color:' + KEY + '">' + esc(A.num(String(x.a))) + '</span>' : '') + '</div>') +
                fo(24, y + 58, 500, rh - 74, '<pre dir="ltr" style="margin:0;font:500 21px/1.32 Consolas,Menlo,monospace;color:' + INK + ';white-space:pre;text-align:left">' + esc(A.codeLines(x.eq)) + '</pre>') + squares(540, y + 62, 436, Math.floor((rh - 84) / 40) * 40, 40);
            }
            var raw = k.text, hasQ = raw.indexOf('?') >= 0;
            var expr = hasQ ? raw.replace('?', ans ? String(x.a) : '…') : k.given ? raw : raw + ' = ' + (ans ? String(x.a) : '…');
            var mathH = window.Teach && Teach.math ? Teach.math(expr) : esc(A.num(expr));
            var ansH = k.given && ans ? ' <span dir="' + (ar() ? 'rtl' : 'ltr') + '" style="margin-inline-start:14px;font-size:28px;color:' + KEY + '">' + esc(L(['Answer: ', 'الجواب: ']) + A.num(String(x.a))) + '</span>' : '';
            var pLines = showP ? Math.min(2, Math.ceil(pr.length / 54)) : 0, topY = showP ? (pLines > 1 ? 132 : 104) : 86, boxH = topY - 10;
            var eqSize = expr.length > 42 ? 28 : expr.length > 30 ? 34 : showP ? 38 : 48;
            var pH = showP ? '<div dir="' + (ar() ? 'rtl' : 'ltr') + '" style="font-size:25px;line-height:1.25;font-weight:700;color:' + GO + ';margin-bottom:4px">' + esc(A.num(arab(pr))) + '</div>' : '';
            var eqH = '<div dir="' + (k.rtl ? 'rtl' : 'ltr') + '" style="font-size:' + eqSize + 'px;line-height:1.2;font-weight:700;color:' + (ans ? KEY : INK) + '">' + mathH + ansH + '</div>';
            return rect(3, y + 4, 994, rh - 14) + squares(24, y + topY, 952, Math.floor((rh - topY - 22) / 40) * 40, 40) + '<foreignObject x="24" y="' + (y + 12) + '" width="950" height="' + boxH + '"><div xmlns="http://www.w3.org/1999/xhtml">' + pH + eqH + '</div></foreignObject>';
          }).join('');
        };
        out.push({ id: 'sums', n: ['Show your working', 'اكتب خطوات الحل'], p: ['Work each one out on the squares. Then check it a different way.', 'حُلّ كل واحدة على المربّعات. ثم تحقّق بطريقة أخرى.'], h: 1080, bg: function (sd) { return sheet(sd); }, key: function (sd) { return sheet(sd, true); }, parts: parts, fresh: true });
      }
    }
    questions(sk).slice(0, 2).forEach(function (q, i) { var qh = 560; out.push({ id: 'why' + i, n: ['Explain it', 'اشرح الفكرة'], p: q.p, sub: ['Draw it, then say why in your own words.', 'ارسم الفكرة، ثم اكتب السبب بكلماتك.'], h: qh + 30 + 4 * g, bg: function () { return rect(3, 3, 994, qh) + rules(20, qh + 14, 960, 4, g); }, parts: function () { return [{ id: 'why', q: said(q.p), x: 26, y: qh + 26, w: 940, h: 4 * g - 16 }]; }, say: q.why ? [q.a[0] + '. ' + q.why[0], q.a[1] + '. ' + q.why[1]] : q.a }); });
    var R = sk.room, story = /^d(2|3|4|5)?\.(s\d|adam|nuh|ibrahim|yusuf|musa|yunus|ayyub|sulayman|dawud|maryam|last|hud|salih|shuayb|zakariyya|cave|luqman)/.test(sk.id);
    if (R === 'deen' || R === 'seerah' || R === 'adab' || R === 'quran') out.push({ id: 'mine', n: story ? ['What I keep from it', 'ما أحتفظ به منها'] : ['Living it', 'أعيش به'], p: story ? ['Write what happened in your own words. Then write one thing it changes in how you live.', 'اكتب ما حدث بكلماتك. ثم اكتب شيئًا واحدًا يغيّره في حياتك.'] : ['Plan it: when will you do this, where, and what will help you remember?', 'خطّط: متى ستفعل هذا، وأين، وما الذي يعينك على التذكّر؟'], h: 1100, box: story ? { b: [['What happened|ما حدث', 0, 0, 1000, 620, 'lines'], ['What it changes for me|ما يغيّره فيّ', 0, 640, 1000, 450, 'lines']] } : { b: [['What I learned|ما تعلّمته', 0, 0, 1000, 360, 'lines'], ['When and where|متى وأين', 0, 380, 490, 330, 'lines'], ['What will help me|ما يعينني', 510, 380, 490, 330, 'lines'], ['How it went, after a week|كيف مضى بعد أسبوع', 0, 730, 1000, 360, 'lines']] } });
    if (R === 'science' && !out.some(function (x) { return x.id === 'next'; })) out.push({ id: 'record', n: ['My experiment', 'تجربتي'], p: ['Try something from this lesson with real things. Write it down as you go.', 'جرّب شيئًا من هذا الدرس بأشياء حقيقية. واكتب وأنت تعمل.'], h: 1100, box: { b: [['I want to find out|أريد أن أعرف', 0, 0, 1000, 230, 'lines'], ['I think that|أظنّ أن', 0, 245, 490, 330, 'lines'], ['What I set up|ما أعددته', 510, 245, 490, 330], ['What I saw or measured|ما رأيته أو قسته', 0, 590, 1000, 270, 'grid'], ['So now I know|إذن أعرف الآن', 0, 875, 1000, 225, 'lines']] } });
    if (R === 'english' || R === 'arabic') out.push({ id: 'write', n: ['Write with it', 'اكتب به'], p: R === 'arabic' ? ['Write three sentences of your own in Arabic, using what this lesson taught.', 'اكتب ثلاث جمل من عندك مستعملًا ما علّمه هذا الدرس.'] : ['Write three sentences of your own, using what this lesson taught.', 'اكتب ثلاث جمل من عندك بالإنجليزية مستعملًا ما علّمه هذا الدرس.'], h: T.draw({ d: 420, n: 6 }).h, bg: function () { return T.draw({ d: 420, n: 6 }).bg(); } });
    var S = SUBJECT[R]; if (S && !(R === 'world' && out.length)) { S = S[st <= 1 ? 0 : 1]; out.push({ id: 'work', n: S.n, p: S.p, h: S.h || 1100, box: { b: S.b, h: S.h || 1100 } }); }
    return out;
  }
  Book.PAPER = [['plain', ['Plain', 'سادة'], {}], ['lines', ['Lines', 'مسطّرة'], {}], ['grid', ['Squares', 'مربّعات'], { s: 50 }], ['dots', ['Dots', 'منقّطة'], {}], ['iso', ['Triangle dots', 'نقاط مثلّثية'], {}], ['cm', ['Centimetres', 'سنتيمترات'], {}]];
  var keep = Object.create(null);
  Book.pages = function (id) {
    var sk = C.skill(id); if (!sk) return []; var ck = id + '|' + A.S.lang + '|' + A.stage(); if (keep[ck]) return keep[ck];
    var out = (own[id] || own[id.replace(/\.p2$/, '')] || []).map(function (x, i) { var t = T[x.t](x.o); return { id: 'own' + i, n: x.n || ['Work it out', 'اعمل عليها'], p: x.p, h: Math.round(t.h), bg: t.bg, key: t.key, parts: t.parts, about: t.about, say: x.say ? two(x.say) : null, best: true }; }).concat(made(sk));
    out.forEach(function (p) { if (p.box) { var t = T.boxes(p.box); p.bg = t.bg; p.parts = t.parts; } p.h = Math.round(p.h); ['n', 'p', 'say'].forEach(function (k) { if (Array.isArray(p[k])) p[k] = [p[k][0], arab(p[k][1])]; }); });
    out.push({ id: 'free', n: ['My own page', 'صفحتي'], p: ['Anything you want to keep about this lesson.', 'أيّ شيء تريد أن تحتفظ به عن هذا الدرس.'], h: 1200, free: true, bg: function (sd, d) { var q = Book.PAPER.filter(function (x) { return x[0] === (d && d.b || 'plain'); })[0] || Book.PAPER[0]; return T[q[0]](Object.assign({ h: 1200 }, q[2])).bg(); } });
    return keep[ck] = out;
  };
  Book.page = function (id, pg) { return Book.pages(id).filter(function (x) { return x.id === pg; })[0] || null; };
  /* the page to put inside the lesson itself: made for it, never generic paper */
  Book.first = function (id) { var p = Book.pages(id)[0]; return p && !p.free && ['mine', 'write', 'record', 'work'].indexOf(p.id) < 0 ? p : null; };
})();
