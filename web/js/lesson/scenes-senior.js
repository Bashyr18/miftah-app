/* Moving pictures for the senior lessons. See scene.js.
   t is the slider: 0 is the first caption, 1 the second. Every figure on a picture is worked out here, not typed in, wherever it can be. */
(function () {
  'use strict';
  var A = window.A, add = window.Scene.add, D = Math.PI / 180;
  var W = function (en, ar) { return [en, ar]; };
  /* a number as each language writes it */
  function N(v, d) { var s = (d == null ? String(v) : v.toFixed(d)).replace('-', '−'); s = s.replace(/\B(?=(\d{3})+(?!\d))/g, function (m, g, i, all) { return all.indexOf('.') >= 0 && i > all.indexOf('.') ? '' : ','; }); return [s, s.replace('.', '٫').replace(/,/g, '٬')]; }
  function J(a, b) { return [a[0] + b[0], a[1] + b[1]]; }
  /* program text: always left to right, always the digits a keyboard types */
  function mono(k, x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" text-anchor="' + (o.a || 'start') + '" font-size="' + (o.s || 12) + '" font-weight="' + (o.b || 600) + '" fill="' + (o.f || k.ink) + '" direction="ltr" xml:space="preserve" style="font-family:ui-monospace,Menlo,Consolas,monospace;white-space:pre">' + A.esc(s) + '</text>'; }
  function pane(k, x, y, w, h, f, s) { return k.r(x, y, w, h, f || k.white, s || k.ink, 8, 1.8); }
  function tx(k, x, y, t, o) { return k.t(x, y, t, Object.assign({ h: 0, s: 12 }, o || {})); }
  /* left and right swap in Arabic for things that are read, not for things that are measured */
  function side(x, w) { return A.ar() ? 360 - x - (w || 0) : x; }
  /* where reading begins and ends: B() grows from its x in the reading direction, E() ends there */
  /* A step-to-step arrow that follows the reading direction */
  function go(k, x1, x2, y, c, w) { return A.ar() ? k.a(360 - x1, y, 360 - x2, y, c, w) : k.a(x1, y, x2, y, c, w); }
  function B() { return A.ar() ? 'r' : 'l'; }
  function E() { return A.ar() ? 'l' : 'r'; }
  function ground(k, y, c, h) { return k.r(0, y, 360, (h || 220) - y, c || k.grass, 0) + k.l(0, y, 360, y, k.ink, 2); }
  function tick(k, x, y, ok, s) { s = s || 1; return ok ? k.p('M' + (x - 5 * s) + ' ' + y + 'l' + 4 * s + ' ' + 5 * s + 'l' + 8 * s + ' ' + -10 * s, 'none', k.leaf, 3.2) : k.p('M' + (x - 5 * s) + ' ' + (y - 5 * s) + 'l' + 10 * s + ' ' + 10 * s + 'm0 ' + -10 * s + 'l' + -10 * s + ' ' + 10 * s, 'none', k.red, 3.2); }
  function curve(pts) { return 'M' + pts.map(function (p) { return Math.round(p[0] * 10) / 10 + ' ' + Math.round(p[1] * 10) / 10; }).join('L'); }
  /* axes with a plotter: x0..x1 across, y0..y1 up */
  function axes(k, x, y, w, h, r) { var X = function (v) { return x + (v - r[0]) / (r[1] - r[0]) * w; }, Y = function (v) { return y + h - (v - r[2]) / (r[3] - r[2]) * h; }; return { X: X, Y: Y, box: k.r(x, y, w, h, k.white, 0) + k.l(x, y, x, y + h, k.ink, 2.2) + k.l(x, y + h, x + w, y + h, k.ink, 2.2), line: function (f, a, b, c, sw, dash) { var p = [], n = 48; for (var i = 0; i <= n; i++) { var v = a + (b - a) * i / n; p.push([X(v), Y(f(v))]); } return k.p(curve(p), 'none', c, sw || 3, dash ? ' stroke-dasharray="' + dash + '"' : ''); } }; }

  /* ---------- computing ---------- */
  /* a program running one line at a time: {src, steps: [{l: line, v: [[name, value]], out: [], f: [name, [[n, v]]]}]} */
  add('code', { h: function (o) { return Math.max(200, 34 + o.src.length * 21 + 62); }, draw: function (t, k, o) {
    var i = Math.round(t), s = o.steps[i], p = o.steps[Math.max(0, i - 1)], H = this.h(o), w = o.w || 214, b = k.bg(null, H), cy = k.key(t, o.steps.map(function (q) { return Math.max(0, q.l); })), y0 = 32, old = {}; p.v.forEach(function (q) { old[q[0]] = q[1]; });
    b += k.r(10, 12, w, H - 74, '#20343d', k.ink, 8, 2); if (s.l >= 0) b += k.r(12, y0 - 14.5 + cy * 21, w - 4, 20, '#4a6b46', 0, 4) + k.p('M16 ' + (y0 - 9 + cy * 21) + 'l6 4.5l-6 4.500z', k.sun, 0);
    o.src.forEach(function (q, n) { b += mono(k, 27, y0 + n * 21, q, { f: n === s.l ? '#fff6d8' : '#cfdfe2', s: o.fs || 12 }); });
    var bx = w + 20, bw = 330 - w, y = 26; b += tx(k, bx + bw / 2, y, W('variables', 'المتغيّرات')); y += 8;
    s.v.forEach(function (q) { var ch = i > 0 && old[q[0]] !== q[1]; b += k.r(bx, y, bw, 24, ch ? k.sun : k.white, k.ink, 6, ch ? 2.6 : 1.5) + mono(k, bx + 7, y + 16.500, q[0], { s: 12 }) + mono(k, bx + bw - 7, y + 16.500, String(q[1]), { a: 'end', b: 800, s: 12.500, f: ch ? k.ink : k.red }); y += 28; });
    if (s.f) { y += 14; b += k.r(bx - 4, y - 14, bw + 8, 24 + s.f[1].length * 26, '#dcebd0', k.leaf, 8, 2) + mono(k, bx + bw / 2, y + 1, s.f[0], { a: 'middle', f: k.leaf, b: 800, s: 11.500 }); y += 8; s.f[1].forEach(function (q) { b += k.r(bx, y, bw, 22, k.white, k.ink, 6, 1.4) + mono(k, bx + 7, y + 15.500, q[0], { s: 12 }) + mono(k, bx + bw - 7, y + 15.500, String(q[1]), { a: 'end', b: 800, f: k.red, s: 12 }); y += 26; }); }
    b += k.r(10, H - 52, 340, 42, k.ink, k.ink, 8, 2) + tx(k, side(22), H - 26, W('screen', 'الشاشة'), { a: B(), f: '#9fc0c6' }); s.out.forEach(function (q, n) { b += mono(k, 96, H - 26 + (n - (s.out.length - 1) / 2) * 15, q, { f: '#fff6d8', b: 700, s: 12.500 }); }); return b;
  } });

  /* fifteen face-down cards in order, and four looks */
  add('halve', { draw: function (t, k) {
    var v = [3, 8, 12, 19, 23, 31, 36, 42, 47, 55, 60, 68, 74, 81, 90], look = [7, 11, 9, 8], lo = [0, 8, 8, 8, 8, 8], hi = [14, 14, 10, 8, 8, 8], i = Math.round(t), b = k.bg(), n = Math.min(4, i), z = k.on(t, 5);
    b += k.t(180, 28, W('find 47', 'ابحث عن 47'), { s: 17 });
    v.forEach(function (q, j) { var seen = look.slice(0, n).indexOf(j) >= 0, out = j < lo[i] || j > hi[i], hit = n === 4 && j === 8, cur = n && look[n - 1] === j; b += k.g(k.r(0, 0, 21, 40, hit ? k.sun : seen ? k.white : '#7fa2a8', k.ink, 4, cur ? 3 : 1.4) + (seen ? k.t(10.500, 25, String(q), { h: 0, s: 12.500 }) : k.p('M5 8h11M5 14h11M5 20h11M5 26h11M5 32h11', 'none', '#5d8188', 1.4)), { x: 15 + j * 22.1, y: cur ? 48 : 54, o: out && !seen ? .22 : out ? .5 : 1 }); });
    if (i < 5) { var a = 15 + lo[i] * 22.1, c = 15 + hi[i] * 22.1 + 21; b += k.p('M' + a + ' 104v8H' + c + 'v-8', 'none', k.red, 2.6) + k.t(Math.max(64, Math.min(296, (a + c) / 2)), 130, n === 4 ? W('found', 'وُجد') : W('it can only be here', 'لا يكون إلا هنا'), { f: k.red }); }
    b += k.g(tx(k, 180, 168, W('looks so far', 'عدد النظرات')) + k.t(180, 200, String(n), { s: 28, f: k.blue }), { o: 1 - z });
    if (z > .02) { var r = [[W('15 cards', '15 بطاقة'), 4], [W('1,000 cards', '1٬000 بطاقة'), 10], [W('1,000,000 cards', '1٬000٬000 بطاقة'), 20]], g = ''; r.forEach(function (q, j) { var y = 122 + j * 32; g += k.t(side(128), y + 15, q[0], { a: E(), s: 12.500 }) + k.r(A.ar() ? 224 - q[1] * 9 : 136, y, q[1] * 9, 22, k.blue, k.ink, 4, 1.6) + k.t(A.ar() ? 214 - q[1] * 9 : 146 + q[1] * 9, y + 16, String(q[1]), { s: 14 }); }); b += k.g(k.r(0, 110, 360, 110, k.paper, 0) + g, { o: z }); }
    return b;
  } });

  /* a search that spreads one road at a time */
  add('bfs', { h: 232, draw: function (t, k) {
    var P = { A: [36, 116], B: [98, 48], C: [98, 178], D: [172, 84], E: [180, 190], F: [246, 48], G: [262, 200], H: [322, 116] }, E = [['A', 'B', 3], ['A', 'C', 4], ['B', 'D', 3], ['C', 'D', 6], ['C', 'E', 5], ['D', 'F', 2], ['E', 'G', 2], ['E', 'H', 9], ['F', 'H', 4]], ds = { A: 0, B: 1, C: 1, D: 2, E: 2, F: 3, G: 3, H: 3 }, col = [k.red, '#e0913f', k.sun, '#9cc27a'], b = k.bg('#e9efe6', 232), i = Math.round(t), w = k.on(t, 5), back = k.f(t, 3.1, 4), wave = Math.min(3, t);
    var on = function (p, a, c) { for (var j = 0; j < p.length - 1; j++) if ((p[j] === a && p[j + 1] === c) || (p[j] === c && p[j + 1] === a)) return true; return false; };
    E.forEach(function (e) { var p = P[e[0]], q = P[e[1]], few = back > .4 && on(['A', 'C', 'E', 'H'], e[0], e[1]), quick = w > .4 && on(['A', 'B', 'D', 'F', 'H'], e[0], e[1]); b += k.l(p[0], p[1], q[0], q[1], k.ink, few || quick ? 9 : 5) + k.l(p[0], p[1], q[0], q[1], quick ? k.leaf : few ? k.red : k.white, few || quick ? 5.500 : 2.500); });
    E.forEach(function (e) { if (w > .05) { var p = P[e[0]], q = P[e[1]]; b += k.g(k.c((p[0] + q[0]) / 2, (p[1] + q[1]) / 2, 10.500, k.white, k.ink, 1.500) + k.t((p[0] + q[0]) / 2, (p[1] + q[1]) / 2 + 4.500, String(e[2]), { h: 0, s: 12 }), { o: w }); } });
    Object.keys(P).forEach(function (n) { var u = k.f(wave, ds[n] - .8, ds[n] - .1), p = P[n]; if (n === 'A') u = 1; b += k.c(p[0], p[1], 17, k.mix(k.white, col[ds[n]], u), k.ink, 2.4) + (u > .5 && i < 5 ? k.t(p[0], p[1] + 5.500, String(ds[n]), { h: 0, s: 15, f: ds[n] ? k.ink : k.white }) : mono(k, p[0], p[1] + 5, n, { a: 'middle', s: 14, b: 800 })); if (n === 'A' || n === 'H') b += k.t(p[0], p[1] + 34, n === 'A' ? W('home', 'البيت') : W('market', 'السوق'), { h: '#e9efe6' }); });
    return b + (w > .1 ? k.g(k.t(180, 24, W('numbers: minutes on each road', 'الأعداد: دقائق كل طريق'), { h: '#e9efe6', s: 12.500 }), { o: w }) : k.t(180, 24, W('roads from home', 'عدد الطرق من البيت'), { h: '#e9efe6', s: 12.500 }));
  } });

  /* a small table with three faults, its average, and its plot */
  add('clean', { draw: function (t, k) {
    var rows = [[W('Mon', 'الإثنين'), 21], [W('Tue', 'الثلاثاء'), 22], [W('Tue', 'الثلاثاء'), 22, 'd'], [W('Wed', 'الأربعاء'), 210, 'w'], [W('Thu', 'الخميس'), null, 'm'], [W('Fri', 'الجمعة'), 23], [W('Sat', 'السبت'), 24]], f = k.on(t, 1), c = k.f(t, 1.1, 2), p = k.on(t, 3), b = k.bg(), y = 40, x = side(12, 132);
    var sum = function (a) { return a.reduce(function (m, q) { return m + q; }, 0) / a.length; }, bad = sum(rows.filter(function (q) { return q[1] != null; }).map(function (q) { return q[1]; })), good = sum([21, 22, 21, 23, 24]);
    b += pane(k, x, 12, 132, 196) + tx(k, x + (A.ar() ? 98 : 34), 29, W('day', 'اليوم')) + tx(k, x + (A.ar() ? 34 : 98), 29, W('°C', '°م')) + k.l(x, 36, x + 132, 36, k.ink, 1.6);
    rows.forEach(function (q, n) { var hot = q[2] ? f * (1 - c) : 0, val = q[2] === 'w' && c > .5 ? 21 : q[1], gone = q[2] === 'd' || q[2] === 'm' ? c : 0; b += k.g((hot > .05 ? k.g(k.r(x + 3, y + n * 24 - 1, 126, 22, '#f2b9a4', 0, 5), { o: hot }) : '') + tx(k, x + (A.ar() ? 98 : 34), y + n * 24 + 15, q[0], { s: 12.500 }) + tx(k, x + (A.ar() ? 34 : 98), y + n * 24 + 15, val == null ? '—' : String(val), { s: 14, f: q[2] === 'w' ? k.red : k.ink }), { o: 1 - gone * .85 }); if (gone > .1) b += k.g(k.l(x + 8, y + n * 24 + 10, x + 124, y + n * 24 + 10, k.red, 2), { o: gone }); });
    var x2 = side(158, 190); b += k.g(k.r(x2, 12, 190, 74, c > .5 ? '#dcebd0' : k.white, k.ink, 10, 2) + tx(k, x2 + 95, 34, W('average', 'المتوسّط')) + k.t(x2 + 95, 68, J(N(k.lerp(bad, good, c), 1), W(' °C', ' °م')), { h: 0, s: 26, f: c > .5 ? k.leaf : k.red }), {});
    if (p < .95) b += k.g([W('counted twice', 'مكرّر'), W('210? a missing point', '210؟ فاصلة ناقصة'), W('no reading', 'لا قراءة')].map(function (q, n) { return k.c(x2 + (A.ar() ? 178 : 12), 112 + n * 30, 5, k.red, 0) + tx(k, x2 + (A.ar() ? 166 : 24), 116.500 + n * 30, q, { a: B(), s: 12.500 }); }).join(''), { o: f * (1 - p) });
    if (p > .02) { var a = axes(k, x2 + 22, 100, 160, 84, [0, 6.500, 18, 26]), d = [[1, 21], [2, 22], [3, 21], [5, 23], [6, 24]]; b += k.g(a.box + k.p(curve(d.map(function (q) { return [a.X(q[0]), a.Y(q[1])]; })), 'none', k.blue, 2.4) + d.map(function (q) { return k.c(a.X(q[0]), a.Y(q[1]), 5, k.red, k.ink, 1.4); }).join('') + tx(k, a.X(4), a.Y(19), '?', { s: 15, f: k.red }) + tx(k, x2 + 102, 202, W('days of the week', 'أيّام الأسبوع')), { o: p }); } return b;
  } });

  /* a shifted message, its letter counts, and a lock made of two primes; each language has its own alphabet and its own message */
  add('cipher', { draw: function (t, k) {
    var r = A.ar(), al = (r ? 'ابتثجحخدذرزسشصضطظعغفقكلمنهوي' : 'ABCDEFGHIJKLMNOPQRSTUVWXYZ').split(''), msg = (r ? 'الكتاب في الدار' : 'MEET ME AT THE TREE').split(''), sh = function (c) { var j = al.indexOf(c); return j < 0 ? c : al[(j + 3) % al.length]; }, w = Math.min(21, 336 / msg.length), x0 = 180 - w * msg.length / 2, u = k.f(t, .1, 1), f = k.on(t, 2), g = k.on(t, 3), z = k.on(t, 4), b = k.bg(), cnt = {}, top;
    var at = function (j) { return r ? 360 - x0 - (j + .5) * w : x0 + (j + .5) * w; }, L1 = function (x, y, c, s, col) { return '<text x="' + Math.round(x * 10) / 10 + '" y="' + y + '" text-anchor="middle" font-size="' + s + '" font-weight="800" fill="' + (col || k.ink) + '">' + c + '</text>'; };
    msg.forEach(function (c, j) { if (c === ' ') return; var s = sh(c); cnt[s] = (cnt[s] || 0) + 1; }); top = Object.keys(cnt).sort(function (a, c) { return cnt[c] - cnt[a]; });
    var q = ''; msg.forEach(function (c, j) { if (c === ' ') return; var X = at(j), hit = g > .3 && sh(c) === top[0]; q += k.r(X - w / 2 + 1, 16, w - 2, 26, k.white, k.ink, 4, 1.3) + L1(X, 35, c, 15) + (u > .02 ? k.g(k.r(X - w / 2 + 1, 60, w - 2, 26, hit ? k.sun : '#d5e3ea', k.ink, 4, 1.3) + L1(X, 79, s2(c), 15, k.blue), { o: u, y: -(1 - u) * 34 }) : ''); }); function s2(c) { return sh(c); }
    b += k.g(q + k.g(k.a(at(0), 44, at(0), 58, k.red, 2.4), { o: u }), { o: 1 - z });
    if (f > .02 && z < .98) { var bw = Math.min(40, 300 / top.length), g1 = ''; top.forEach(function (c, j) { var X = r ? 330 - j * bw - bw / 2 : 30 + j * bw + bw / 2, h = cnt[c] * 12.5 * f; g1 += k.r(X - bw / 2 + 4, 190 - h, bw - 8, h, j ? k.steel : g > .3 ? k.sun : k.blue, k.ink, 3, 1.4) + L1(X, 208, c, 14) + tx(k, X, 185 - h, String(cnt[c])); }); b += k.g(g1 + k.l(20, 190, 340, 190, k.ink, 2) + k.g(k.t(side(232), 116, r ? 'ث يقابل ا' : 'H stands for E', { s: 15, f: k.red }) + k.t(side(232), 136, W('so the shift is 3', 'إذن الإزاحة 3'), { s: 13 }), { o: g }), { o: 1 - z }); }
    if (z > .02) b += k.g(k.r(26, 52, 74, 48, k.white, k.ink, 9, 2) + k.t(63, 84, '61', { h: 0, s: 26 }) + k.t(116, 84, '×', { s: 24 }) + k.r(132, 52, 74, 48, k.white, k.ink, 9, 2) + k.t(169, 84, '53', { h: 0, s: 26 }) + k.a(214, 76, 244, 76, k.leaf, 5) + k.r(252, 52, 90, 48, k.sun, k.ink, 9, 2) + k.t(297, 84, N(3233), { h: 0, s: 24 }) + k.t(180, 36, W('multiply: easy', 'الضرب: سهل'), { f: k.leaf, s: 14 }) + k.p('M297 112V146H63V114', 'none', k.red, 3.4, ' stroke-dasharray="6 6"') + k.p('M63 106l-7 12h14z', k.red, 0) + k.t(180, 168, W('find the two primes: slow', 'إيجاد العددين الأوّليين: بطيء'), { f: k.red, s: 14 }) + k.t(180, 196, W('Real locks use primes hundreds of digits long.', 'والأقفال الحقيقية بأعداد من مئات الأرقام.'), { s: 12 }), { o: z });
    return b;
  } });

  /* eight points, a line that turns, and the squares of its misses */
  var REG = [[1, 3], [2, 4], [3, 4], [4, 6], [5, 6], [6, 8], [7, 7], [8, 9]];
  function fit(p) { var n = p.length, mx = 0, my = 0, a = 0, c = 0; p.forEach(function (q) { mx += q[0] / n; my += q[1] / n; }); p.forEach(function (q) { a += (q[0] - mx) * (q[1] - my); c += (q[0] - mx) * (q[0] - mx); }); return [a / c, my - a / c * mx]; }
  add('regress', { h: 236, draw: function (t, k) {
    var a = axes(k, 40, 14, 206, 184, [0, 9, 0, 12]), best = fit(REG), far = fit(REG.concat([[8.500, 1]])), m = k.key(t, [.25, .25, .25, best[0], far[0]]), c = k.key(t, [6, 6, 6, best[1], far[1]]), l = k.on(t, 1), s = k.on(t, 2), z = k.on(t, 4), pts = z > .5 ? REG.concat([[8.500, 1]]) : REG, f = function (x) { return m * x + c; }, sse = 0, b = k.bg(null, 236) + a.box, u = 184 / 12, ux = 206 / 9; b += '<clipPath id="sqc"><rect x="40" y="14" width="206" height="184"/></clipPath>';
    pts.forEach(function (q) { var e = q[1] - f(q[0]); sse += e * e; }); var sq = ''; pts.forEach(function (q) { var x = a.X(q[0]), y = a.Y(q[1]), y2 = a.Y(f(q[0])), h = Math.abs(y - y2); sq += k.g(k.r(x, Math.min(y, y2), h, h, '#f0b48c', k.red, 0, 1), { o: s * .55 }) + k.g(k.l(x, y, x, y2, k.red, 2.6), { o: l }); });
    b += '<g clip-path="url(#sqc)">' + sq + k.g(a.line(f, 0, 9, k.blue, 3.6), { o: l }) + '</g>'; pts.forEach(function (q, n) { b += k.g(k.c(a.X(q[0]), a.Y(q[1]), 5.200, n === 8 ? k.red : k.sun, k.ink, 1.8), { o: n === 8 ? z : 1 }); });
    b += tx(k, 143, 222, W('hours practised', 'ساعات التدرّب')) + '<g transform="rotate(-90 22 106)">' + tx(k, 22, 106, W('score', 'الدرجة')) + '</g>';
    return b + k.g(pane(k, 258, 30, 92, 96) + tx(k, 304, 52, W('total of', 'مجموع')) + tx(k, 304, 68, W('the squares', 'المربّعات')) + k.t(304, 104, N(sse, 1), { h: 0, s: 24, f: k.red }), { o: s });
  } });

  /* two inputs, two middle units, one answer: forward, then the correction travelling back */
  add('network', { h: 232, draw: function (t, k) {
    var x = [1, 2], w = [[.5, .5], [1, -.25]], h = w.map(function (q) { return q[0] * x[0] + q[1] * x[1]; }), v0 = [1, 1], y0 = v0[0] * h[0] + v0[1] * h[1], T0 = 3, e = T0 - y0, v1 = v0.map(function (q, j) { return q + .1 * e * h[j]; }), y1 = v1[0] * h[0] + v1[1] * h[1], b = k.bg('#efe9db', 232), P = [[44, 70], [44, 164]], H = [[172, 62], [172, 172]], O = [298, 117], i = Math.round(t), a = k.on(t, 1), c = k.on(t, 2), r = k.on(t, 3), n = k.on(t, 4), v = n > .5 ? v1 : v0;
    var edge = function (p, q, val, col, on, at) { var X = k.lerp(p[0], q[0], at), Y = k.lerp(p[1], q[1], at); return k.l(p[0], p[1], q[0], q[1], on ? col : k.stone, on ? 4.500 : 2.200) + k.r(X - 19, Y - 9, 38, 18, on ? k.white : '#e4ddcb', on ? k.ink : k.stone, 6, 1.3) + k.t(X, Y + 4.500, N(val), { h: 0, s: 11.500 }); }, unit = function (p, s, f) { return k.c(p[0], p[1], 23, f, k.ink, 2.6) + k.t(p[0], p[1] + 6, s, { h: 0, s: 15 }); };
    P.forEach(function (p, j) { H.forEach(function (q, m) { b += edge([p[0] + 22, p[1]], [q[0] - 22, q[1]], w[m][j], k.blue, i === 1, j === m ? .5 : .28); }); }); H.forEach(function (q, m) { b += edge([q[0] + 22, q[1]], [O[0] - 24, O[1]], v[m], r > .5 && n < .5 ? k.red : k.blue, i >= 2, .46); });
    P.forEach(function (p, j) { b += unit(p, N(x[j]), k.white); }); H.forEach(function (p, j) { b += unit(p, a > .5 ? N(h[j]) : '', a > .5 ? '#cfe0ec' : k.white); }); b += unit(O, c > .5 ? N(n > .5 ? y1 : y0) : '', c > .5 ? k.sun : k.white);
    if (r > .05) b += k.g(k.a(O[0] - 8, O[1] + 34, H[1][0] + 30, H[1][1] + 18, k.red, 4) + k.t(298, 178, J(W('miss: ', 'الخطأ: '), N(n > .5 ? T0 - y1 : e)), { f: k.red, s: 14, h: '#efe9db' }), { o: r }); if (c > .05) b += k.g(k.t(298, 78, J(W('wanted: ', 'المطلوب: '), N(T0)), { s: 13, h: '#efe9db' }), { o: c });
    return b + tx(k, 44, 222, W('inputs', 'المدخلات')) + tx(k, 172, 222, W('middle units', 'الوحدات الوسطى')) + tx(k, 298, 222, W('answer', 'الجواب'));
  } });

  /* twelve names, then one project opened up */
  add('folio', { h: 232, draw: function (t, k) {
    var i = Math.round(t), b = k.bg('#e8e1d1', 232), z = k.on(t, 1), x = side(14, 104), j; for (j = 0; j < 9; j++) b += k.g(k.r(x, 14 + j * 23, 104, 18, j === 3 && z > .3 ? k.sun : k.white, k.ink, 5, j === 3 && z > .3 ? 2.4 : 1.2) + k.r(side(24, 62 - j * 7 % 28), 20.500 + j * 23, 62 - j * 7 % 28, 5, k.steel, 0, 3), { o: j === 3 ? 1 : 1 - z * .5 });
    if (z < .98) b += k.g(k.t(side(238), 104, W('Nine names.', 'تسعة أسماء.'), { h: '#e8e1d1', s: 17 }) + k.t(side(238), 128, W('What can this person do?', 'ماذا يُحسن صاحبها؟'), { h: '#e8e1d1', s: 13 }), { o: 1 - z });
    if (z > .02) { var X = side(132, 214), T1 = function (y, t0, on, h) { return k.g((i > 0 && on ? k.r(X + 8, y - 15, 198, h, '#f7e3ae', 0, 6) : '') + tx(k, side(148), y, t0, { a: B(), s: 12.500 }), {}); }; b += k.g(pane(k, X, 12, 214, 208) + T1(34, W('What it does, and for whom', 'ماذا يفعل ولمن'), i === 1, 58) + tx(k, side(148), 52, W('Tells our masjid library which', 'يخبر مكتبة مسجدنا أيّ'), { a: B(), s: 11.500 }) + tx(k, side(148), 67, W('books are out, and with whom.', 'الكتب معارة وعند من.'), { a: B(), s: 11.500 }) + T1(94, W('How to run it, in 3 lines', 'كيف تشغّله في 3 أسطر'), i === 1, 34) + T1(130, W('What went wrong', 'ما الذي تعطّل'), i === 2, 46) + tx(k, side(148), 147, W('One book was lent out twice.', 'أُعير كتاب واحد مرّتين.'), { a: B(), s: 11.500 }) + T1(176, W('What I would change next', 'ما سأغيّره بعد ذلك'), i === 2, 24), { o: z });
      if (i === 3 || t > 2.3) b += k.g(k.r(X + 12, 190, 190, 24, k.leaf, k.ink, 8, 1.8) + tx(k, X + 107, 206.500, W('A stranger ran it in 5 minutes', 'شغّله غريب في 5 دقائق'), { f: k.white, s: 12 }), { o: k.on(t, 3) }); } return b;
  } });

  /* saved versions: a line of dots, a side road, and the way back */
  add('commits', { h: 226, draw: function (t, k) {
    var i = Math.round(t), b = k.bg('#eef0e8', 226), y = 74, X = [44, 104, 164, 224, 316], dot = function (x, yy, c, o) { return k.g(k.c(x, yy, 13, c, k.ink, 2.6), { o: o == null ? 1 : o }); }, a = k.on(t, 1), r = k.on(t, 2), br = k.on(t, 3), mg = k.on(t, 4), bad = a * (1 - r); b += k.l(X[0], y, k.lerp(X[1], X[2], Math.max(a * (1 - r), br > 0 ? 0 : 0)), y, k.ink, 4);
    if (mg > .02) b += k.g(k.l(X[1], y, X[4], y, k.ink, 4), { o: mg }); if (br > .02) b += k.g(k.p('M' + X[1] + ' ' + y + 'C130 ' + y + ' 130 150 ' + X[2] + ' 150H' + X[3], 'none', k.leaf, 4), { o: br }); if (mg > .02) b += k.g(k.p('M' + X[3] + ' 150C270 150 280 ' + y + ' ' + X[4] + ' ' + y, 'none', k.leaf, 4), { o: mg });
    b += dot(X[0], y, k.sun) + dot(X[1], y, k.sun) + (bad > .02 || r > .02 && br < .9 ? dot(X[2], y, k.red, Math.max(bad, .25 * (1 - br))) + k.g(k.p('M' + (X[2] - 5) + ' ' + (y - 5) + 'l10 10m0-10l-10 10', 'none', k.white, 2.6), { o: bad }) : '') + (br > .02 ? dot(X[2], 150, '#9cc27a', br) + dot(X[3], 150, '#9cc27a', br) : '') + (mg > .02 ? dot(X[4], y, k.sun, mg) : '');
    b += k.t(X[0], y - 22, W('first page', 'أوّل صفحة'), { s: 11.500, h: '#eef0e8' }) + k.t(X[1] - 16, y + 32, W('search works', 'البحث يعمل'), { s: 11.500, h: '#eef0e8' }) + (bad > .3 ? k.t(X[2] + 14, y - 22, W('broke the search', 'تعطّل البحث'), { s: 12, f: k.red, h: '#eef0e8' }) : '') + (r > .3 && br < .5 ? k.a(X[2] - 16, y - 18, X[1] + 8, y - 18, k.blue, 4) + k.t(X[2] + 50, y - 26, W('go back', 'ارجع'), { s: 14, f: k.blue, h: '#eef0e8' }) : '') + (br > .3 ? k.t(X[2] + 30, 184, W('branch: new-menu', 'فرع: قائمة جديدة'), { s: 12.500, f: k.leaf, h: '#eef0e8' }) : '') + (mg > .3 ? k.t(X[4] - 8, y - 22, W('merged', 'دُمج'), { s: 14, h: '#eef0e8' }) : '');
    return b + k.r(12, 194, 336, 24, '#20343d', k.ink, 7, 1.6) + mono(k, 24, 210.500, ['git commit -m "search works"', 'git commit -m "new search"', 'git revert HEAD', 'git switch -c new-menu', 'git merge new-menu'][i], { f: '#fff6d8', s: 12 });
  } });

  /* the same page with structure, then style, then behaviour */
  add('webpage', { h: 232, draw: function (t, k) {
    var i = Math.round(t), c = k.on(t, 1), j = k.on(t, 2), n = i >= 3 ? 3 : 0, b = k.bg('#e8e6df', 232), src = [['<h1>Dates</h1>', '<p>Fresh today</p>', '<button>Add</button>'], ['h1 {', '  color: green;', '}'], ['button.onclick =', '  () => count++']], y = 34;
    b += k.r(8, 12, 164, 204, '#20343d', k.ink, 8, 2); src.forEach(function (g, m) { var on = m === 0 ? 1 : m === 1 ? c : j; b += k.g(mono(k, 18, y, ['HTML', 'CSS', 'JavaScript'][m], { f: k.sun, s: 11.500, b: 800 }) + g.map(function (q, z) { return mono(k, 18, y + 16 + z * 15, q, { f: '#e6eef0', s: 11.500 }); }).join(''), { o: .16 + .84 * on }); y += 20 + g.length * 15 + 4; });
    b += k.r(184, 12, 168, 204, k.mix(k.white, '#f4ecd2', c), k.ink, 8, 2) + k.r(184, 12, 168, 22, '#cfd6d4', k.ink, 8, 1.8) + [0, 1, 2].map(function (m) { return k.c(196 + m * 11, 23, 3.500, [k.red, k.sun, k.leaf][m], 0); }).join('');
    b += '<text x="' + (c > .5 ? 268 : 198) + '" y="76" text-anchor="' + (c > .5 ? 'middle' : 'start') + '" font-size="' + (22 + c * 6) + '" font-weight="800" fill="' + k.mix('#1b1b1b', '#3f7f36', c) + '" ' + (c > .5 ? '' : 'style="font-family:Georgia,serif"') + '>Dates</text><text x="' + (c > .5 ? 268 : 198) + '" y="104" text-anchor="' + (c > .5 ? 'middle' : 'start') + '" font-size="14" fill="#333" ' + (c > .5 ? '' : 'style="font-family:Georgia,serif"') + '>Fresh today</text>';
    b += k.r(c > .5 ? 228 : 198, 124, c > .5 ? 80 : 46, c > .5 ? 32 : 24, k.mix('#dddddd', k.sun, c), '#555', c > .5 ? 16 : 3, 1.4) + '<text x="' + (c > .5 ? 268 : 221) + '" y="' + (c > .5 ? 145 : 141) + '" text-anchor="middle" font-size="14" font-weight="700" fill="#222">Add</text>';
    if (j > .05) b += k.g(k.t(268, 190, J(W('in the basket: ', 'في السلّة: '), N(n)), { h: 0, s: 15, f: k.red }) + (n ? k.p('M274 148l4 20l5-5l7 1z', k.white, k.ink, 1.6) : ''), { o: j }); return b;
  } });

  /* a hundred photographs, eighty to learn from, twenty kept back, and what went wrong with three of them */
  add('confusion', { h: 232, draw: function (t, k) {
    var b = k.bg(null, 232), s = k.on(t, 1), m = k.on(t, 2), z = k.on(t, 3), j; for (j = 0; j < 100; j++) { var col = j % 20, row = Math.floor(j / 20), te = j % 5 === 4, dark = [4, 29, 54, 79, 14].indexOf(j) >= 0, x = 14 + col * 9.6, y = 20 + row * 17, tx1 = te ? 14 + (Math.floor(j / 5) % 10) * 14 : 14 + ((j - Math.floor((j + 1) / 5)) % 20) * 9.6, ty = te ? 130 + Math.floor(j / 50) * 18 : 20 + Math.floor((j - Math.floor((j + 1) / 5)) / 20) * 17; b += k.g(k.r(0, 0, 8.500, 13, j % 2 ? '#7a4a28' : '#d9a441', k.ink, 2, 1.1), { x: k.lerp(x, tx1, s), y: k.lerp(y, ty, s) }); }
    b += k.g(k.t(116, 112, W('80 to learn from', '80 للتعلّم'), { s: 13 }) + k.t(90, 184, W('20 kept back', '20 محجوزة'), { s: 13, f: k.red }), { o: s }) + k.g(k.t(180, 150, W('100 photographs of dates: ripe or not?', '100 صورة تمر: ناضج أم لا؟'), { s: 13.500 }), { o: 1 - s });
    if (m > .02) { var X = 246, Y = 52, cells = [[9, k.leaf], [1, k.red], [2, k.red], [8, k.leaf]]; b += k.g(tx(k, X + 50, 22, W('the program says', 'يقول البرنامج')) + tx(k, X + 25, 42, W('ripe', 'ناضج')) + tx(k, X + 78, 42, W('not', 'غير')) + cells.map(function (q, n) { var cx = X + (n % 2) * 53, cy = Y + Math.floor(n / 2) * 50; return k.r(cx, cy, 49, 46, n === 0 || n === 3 ? '#dcebd0' : '#f5d3c5', k.ink, 6, z > .4 && (n === 1 || n === 2) ? 3.600 : 1.600) + k.t(cx + 24.5, cy + 31, String(q[0]), { h: 0, s: 22, f: q[1] }); }).join('') + k.t(X - 5, Y + 27, W('ripe', 'ناضج'), { a: 'r', s: 11.500 }) + k.t(X - 5, Y + 77, W('not', 'غير'), { a: 'r', s: 11.500 }) + k.t(X + 48, Y + 122, W('17 of 20 right', '17 من 20 صحيحة'), { s: 14 }), { o: m }); }
    if (z > .02) b += k.g(k.r(12, 194, 336, 28, '#33424a', k.ink, 8, 1.8) + tx(k, 180, 212.500, W('All 3 mistakes were photographs taken in the dark.', 'الأخطاء 3 كلّها في صور التُقطت في الظلام.'), { f: '#fff6d8', s: 12.500 }), { o: z }); return b;
  } });

  /* a word as a row of numbered boxes, and the number behind each letter */
  add('letters', { draw: function (t, k) {
    var r = A.ar(), ch = r ? ['س', 'ل', 'ا', 'م'] : ['s', 'a', 'l', 'a', 'm'], n = ch.length, w = 52, x0 = 180 - n * w / 2, at = function (j) { return r ? 360 - x0 - (j + 1) * w : x0 + j * w; }, i = Math.round(t), sl = k.at(t, 2), rv = k.on(t, 3) * (1 - k.on(t, 4)), un = k.on(t, 4), b = k.bg();
    ch.forEach(function (c, j) { var tgt = k.lerp(at(j), at(n - 1 - j), rv), hot = (i === 1 && j === 0) || (i === 2 && j >= 1 && j < 3); b += k.r(tgt + 2, 56 - Math.sin(rv * Math.PI) * (j < n / 2 ? 34 : -34), w - 4, 54, hot ? k.sun : k.white, k.ink, 7, hot ? 3 : 1.8) + '<text x="' + Math.round(tgt + w / 2) + '" y="' + Math.round(92 - Math.sin(rv * Math.PI) * (j < n / 2 ? 34 : -34)) + '" text-anchor="middle" font-size="28" font-weight="800" fill="' + k.ink + '">' + c + '</text>' + (rv < .05 ? mono(k, at(j) + w / 2, 46, String(j), { a: 'middle', f: k.red, s: 14, b: 800 }) : ''); if (un > .05) b += k.g(k.a(at(j) + w / 2, 114, at(j) + w / 2, 130, k.ink, 2.2) + mono(k, at(j) + w / 2, 148, String(c.charCodeAt(0)), { a: 'middle', s: 14, f: k.blue, b: 800 }) + mono(k, at(j) + w / 2, 166, ('00000000' + (c.charCodeAt(0) & 255).toString(2)).slice(-8), { a: 'middle', s: 9.500 }), { o: un }); });
    b += k.r(30, 178, 300, 30, '#20343d', k.ink, 7, 1.8) + mono(k, 180, 198, r ? ['word = "سلام"', 'word[0]  →  س', 'word[1:3]  →  لا', 'word[::-1]  →  مالس', 'ord("س")  →  1587'][i] : ['word = "salam"', 'word[0]  →  s', 'word[1:3]  →  al', 'word[::-1]  →  malas', 'ord("s")  →  115'][i], { a: 'middle', f: '#fff6d8', s: 14 });
    return b + (i < 3 ? k.t(180, 26, W('the counting starts at 0', 'العدّ يبدأ من 0'), { s: 13, f: k.red }) : i === 4 ? k.t(180, 26, W('every letter has a number in Unicode', 'لكل حرف رقم في يونيكود'), { s: 13 }) : ''); 
  } });

  /* one guess, one turn of the loop: the state is the only thing that remembers */
  add('guess', { draw: function (t, k) {
    var g = [50, 25, 37], lo = [1, 1, 26, 26], hi = [100, 49, 49, 49], i = Math.min(3, Math.round(t)), n = i, b = k.bg(), X = function (v) { return 24 + (v - 1) / 99 * 312; }, L0 = k.key(t, lo), H0 = k.key(t, hi), won = k.on(t, 3), st = [['tries', String(n)], ['low', String(lo[i])], ['high', String(hi[i])], ['won', i === 3 ? 'True' : 'False']];
    b += k.r(24, 52, 312, 18, k.steel, k.ink, 9, 1.8) + k.r(X(L0), 52, X(H0) - X(L0), 18, '#9cc27a', k.ink, 9, 1.8) + k.t(24, 90, '1') + k.t(332, 90, '100'); g.slice(0, n).forEach(function (q, j) { b += k.a(X(q), 24, X(q), 48, j === 2 ? k.leaf : k.red, 4) + k.t(X(q) + (j === 2 ? 6 : 0), 18, String(q), { s: 15, f: j === 2 ? k.leaf : k.red }); });
    var nm = [W('ask', 'اسأل'), W('compare', 'قارن'), W('update', 'حدّث')], P = [[62, 126], [138, 126], [100, 186]]; b += k.a(88, 126, 108, 126, k.ink, 2.600) + k.a(132, 142, 116, 170, k.ink, 2.600) + k.a(86, 170, 70, 143, k.ink, 2.600); P.forEach(function (p, j) { b += k.r(p[0] - 32, p[1] - 15, 64, 30, k.sun, k.ink, 10, 2) + tx(k, p[0], p[1] + 4.500, nm[j], { s: 12.500 }); });
    b += pane(k, 200, 104, 148, 106, '#f4ecd8') + tx(k, 274, 121, W('the state', 'الحالة')); st.forEach(function (q, j) { b += mono(k, 212, 142 + j * 18, q[0], { s: 13 }) + mono(k, 338, 142 + j * 18, q[1], { s: 13, a: 'end', b: 800, f: k.red }); }); return b;
  } });

  /* a table that disagrees with itself, then two tables joined by a number */
  add('tables', { h: 240, draw: function (t, k) {
    var i = Math.round(t), b = k.bg('#ece7da', 240), s = k.on(t, 2), z = k.on(t, 3), bad = k.on(t, 1), g = '', cell = function (x, y, w, tt, f, sz) { return k.r(x, y, w, 23, f || k.white, k.ink, 0, 1.200) + (typeof tt === 'string' && /^[A-Za-z]/.test(tt) ? mono(k, x + w / 2, y + 15.500, tt, { a: 'middle', s: sz || 11.500 }) : tx(k, x + w / 2, y + 16, tt, { s: sz || 12 })); };
    var N1 = [W('Huda', 'هدى'), W('Huda', 'هدى'), W('Yusuf', 'يوسف')], B1 = [W('Maps', 'الخرائط'), W('Stars', 'النجوم'), W('Bees', 'النحل')], P1 = ['0551', '0551', '0772'];
    if (s < .98) { g = cell(40, 40, 90, 'name', '#cfdbe0') + cell(130, 40, 90, 'phone', '#cfdbe0') + cell(220, 40, 100, 'book', '#cfdbe0'); N1.forEach(function (q, j) { var ph = j === 1 && bad > .5 ? '0559' : P1[j]; g += cell(40, 63 + j * 23, 90, q) + cell(130, 63 + j * 23, 90, ph, j < 2 && bad > .5 ? '#f2b9a4' : null, 13) + cell(220, 63 + j * 23, 100, B1[j]); }); g += k.t(180, 26, W('one table for everything', 'جدول واحد لكل شيء'), { h: 0, s: 14 }) + k.g(k.t(180, 162, W('Which number is Huda’s?', 'أيّ رقم هو رقم هدى؟'), { h: 0, s: 15, f: k.red }), { o: bad }); b += k.g(g, { o: 1 - s }); }
    if (s > .02) { g = mono(k, 80, 22, 'members', { a: 'middle', b: 800, s: 13 }) + mono(k, 262, 22, 'loans', { a: 'middle', b: 800, s: 13 }) + cell(10, 30, 32, 'id', '#f4d58a') + cell(42, 30, 56, 'name', '#cfdbe0') + cell(98, 30, 56, 'phone', '#cfdbe0') + [[1, W('Huda', 'هدى'), '0559'], [2, W('Yusuf', 'يوسف'), '0772']].map(function (q, j) { var hot = z > .4 && j === 0 ? '#f7e3ae' : null; return cell(10, 53 + j * 23, 32, String(q[0]), hot) + cell(42, 53 + j * 23, 56, q[1], hot) + cell(98, 53 + j * 23, 56, q[2], hot, 12.500); }).join('') + cell(192, 30, 84, 'member_id', '#f4d58a') + cell(276, 30, 74, 'book', '#cfdbe0') + [[1, B1[0]], [1, B1[1]], [2, B1[2]]].map(function (q, j) { var hot = z > .4 && j < 2 ? '#f7e3ae' : null; return cell(192, 53 + j * 23, 84, String(q[0]), hot) + cell(276, 53 + j * 23, 74, q[1], hot); }).join('') + k.p('M26 101Q30 146 120 140T230 124', 'none', k.red, 2.800, ' stroke-dasharray="5 5"') + k.t(110, 160, W('the key joins them', 'المفتاح يربطهما'), { h: '#ece7da', f: k.red }); b += k.g(g, { o: s }); }
    if (z > .02) b += k.g(k.r(10, 172, 226, 58, '#20343d', k.ink, 8, 1.600) + ['SELECT book FROM loans', 'JOIN members ON id = member_id', "WHERE name = 'Huda'"].map(function (q, j) { return mono(k, 18, 189 + j * 16, q, { f: '#fff6d8', s: 11.500 }); }).join('') + k.a(238, 200, 252, 200, k.ink, 2.600) + cell(256, 178, 92, B1[0], '#dcebd0') + cell(256, 201, 92, B1[1], '#dcebd0'), { o: z }); return b;
  } });

  /* the same two numbers drawn honestly, and on a cut axis */
  add('baseline', { h: 232, draw: function (t, k) {
    var i = Math.round(t), b = k.bg(null, 232), cut = 1 - k.f(t, .1, 1), y0 = k.lerp(0, 88, cut), nb = k.on(t, 2), z = k.on(t, 3), a = axes(k, 44, 24, 150, 160, [0, 2, y0, k.lerp(100, 93, cut)]), bar = function (x, v, f, w) { return k.r(a.X(x) - 26, a.Y(v), 52, a.Y(y0) - a.Y(v), f, k.ink, 3, 1.8) + k.t(a.X(x), a.Y(v) - 7 + z * 40, J(N(v), W('%', '٪')), { s: 14 }); };
    b += a.box + tx(k, 38, a.Y(y0) + 4, String(Math.round(y0)), { a: 'r' }) + tx(k, 38, 32, cut > .5 ? '93' : '100', { a: 'r' }) + bar(.52, 90, k.steel) + bar(1.48, 92, k.blue); b += tx(k, a.X(.52), 203, W('older', 'الأقدم')) + tx(k, a.X(1.48), 203, W('this paper', 'هذه الورقة')) + (z > .02 ? k.g([90, 92].map(function (v, n) { var x = a.X(n ? 1.48 : .52), e = 2 * Math.sqrt(v * (100 - v) / 200); return k.l(x, a.Y(v - e), x, a.Y(Math.min(100, v + e)), k.red, 3) + k.l(x - 8, a.Y(v - e), x + 8, a.Y(v - e), k.red, 3) + k.l(x - 8, a.Y(Math.min(100, v + e)), x + 8, a.Y(Math.min(100, v + e)), k.red, 3); }).join(''), { o: z }) : '');
    var q = [W('What did it beat?', 'على ماذا تفوّقت؟'), W('Whose data?', 'بيانات مَن؟'), W('How many tests?', 'كم اختبارًا؟')], v = [W('one 5-year-old method', 'طريقة عمرها 5 سنوات'), W('the authors’ own photos', 'صور المؤلّفين أنفسهم'), W('200 pictures', '200 صورة')]; b += k.g(q.map(function (c, n) { return k.r(206, 26 + n * 56, 146, 48, k.white, k.ink, 8, 1.8) + tx(k, 279, 45 + n * 56, c, { s: 12.500, f: k.red }) + tx(k, 279, 63 + n * 56, v[n], { s: 11.500 }); }).join(''), { o: nb });
    return b + k.t(118, 224, i === 0 ? W('axis cut at 88', 'المحور مقطوع عند 88') : W('axis from 0', 'المحور من 0'), { s: 12.500, f: i ? k.leaf : k.red });
  } });

  /* source to tokens, tokens to a tree, tree to instructions, instructions run */
  add('compile', { h: 236, draw: function (t, k) {
    var i = Math.round(t), b = k.bg('#e9ece4', 236), a = k.on(t, 1), tr = k.on(t, 2), c = k.on(t, 3), r = k.on(t, 4), tk = ['x', '=', '2', '+', 'y', '*', '3'], col = ['#cfe0ec', '#ead9f0', '#f4d58a', '#ead9f0', '#cfe0ec', '#ead9f0', '#f4d58a']; b += k.r(12, 10, 336, 34, '#20343d', k.ink, 8, 2);
    tk.forEach(function (q, j) { var x0 = 110 + j * 21, x1 = 36 + j * 48; b += k.g(k.r(-16, -14, 32, 27, col[j], k.ink, 6, 1.6), { x: k.lerp(x0, x1, a), y: k.lerp(27, 64, a), o: a }) + mono(k, k.lerp(x0, x1, a), k.lerp(32, 69, a), q, { a: 'middle', s: 16, b: 800, f: a > .4 ? k.ink : '#fff6d8' }); }); if (a > .5) b += mono(k, 180, 32, 'x = 2 + y * 3', { a: 'middle', s: 15, f: '#8fa9b0' });
    if (tr > .02) { var N1 = [['=', 92, 106], ['x', 48, 142], ['+', 124, 136], ['2', 92, 174], ['*', 158, 168], ['y', 132, 208], ['3', 186, 208]], E = [[0, 1], [0, 2], [2, 3], [2, 4], [4, 5], [4, 6]]; b += k.g(E.map(function (e) { return k.l(N1[e[0]][1], N1[e[0]][2], N1[e[1]][1], N1[e[1]][2], k.ink, 2.4); }).join('') + N1.map(function (q) { return k.c(q[1], q[2], 14, /[=+*]/.test(q[0]) ? '#ead9f0' : q[0] === 'x' || q[0] === 'y' ? '#cfe0ec' : '#f4d58a', k.ink, 2) + mono(k, q[1], q[2] + 5, q[0], { a: 'middle', s: 15, b: 800 }); }).join(''), { o: tr }); }
    if (c > .02) { var ins = ['LOAD  y', 'MUL   3', 'ADD   2', 'STORE x'], v = ['4', '12', '14', '14']; b += k.g(k.r(222, 92, 78, 100, '#20343d', k.ink, 8, 1.8) + ins.map(function (q, j) { return mono(k, 230, 112 + j * 22, q, { f: '#fff6d8', s: 12.500 }); }).join('') + k.g(ins.map(function (q, j) { return k.t(324, 113 + j * 22, v[j], { h: 0, s: 15, f: k.red }); }).join('') + k.t(282, 214, W('if y is 4, x is 14', 'إذا كان y = 4 فإن x = 14'), { s: 12.500, h: '#e9ece4' }), { o: r }), { o: c }); }
    return b + (i > 0 && i < 4 ? k.t(i === 3 ? 262 : 290, i === 3 ? 214 : i === 2 ? 116 : 104, [0, W('tokens', 'رموز'), W('a tree', 'شجرة'), W('instructions', 'تعليمات')][i], { s: 14, f: k.red, h: '#e9ece4' }) : '');
  } });

  /* one small change, seen by a second pair of eyes */
  add('review', { h: 236, draw: function (t, k) {
    var i = Math.round(t), b = k.bg('#e9e7e0', 236), f = k.on(t, 1), c = k.on(t, 2), m = k.on(t, 3), ln = function (y, s, kind, o) { return k.g(k.r(14, y - 13, 332, 19, kind === '+' ? '#cfe3b5' : kind === '-' ? '#f2c9ba' : '#f7f3e8', 0, 0) + mono(k, 20, y, kind || ' ', { s: 12.500, b: 800, f: kind === '-' ? k.red : k.leaf }) + mono(k, 34, y, s, { s: 11.500 }), { o: o == null ? 1 : o }); };
    b += pane(k, 12, 10, 336, 122) + k.r(12, 10, 336, 24, '#cfdbe0', k.ink, 8, 1.8) + mono(k, 22, 26, 'fix-login-timeout', { s: 12, b: 800 }) + ln(52, 'def test_slow_network():', '+') + ln(71, '    assert login(delay=8) == "ok"', '+') + ln(96, 'TIMEOUT = 5', f > .3 ? '-' : '') + ln(115, c > .5 ? 'TIMEOUT = 10  # slow mobile networks' : 'TIMEOUT = 10', '+', f);
    var lamp = function (x, tt, ok, on) { return k.g(k.r(x, 142, 106, 26, on ? (ok ? '#dcebd0' : '#f5d3c5') : k.white, k.ink, 8, 1.6) + tick(k, x + 14, 155, ok) + tx(k, x + 62, 159.500, tt, { s: 12 }), { o: on ? 1 : .35 }); }; b += lamp(14, W('test', 'الاختبار'), i >= 1, 1) + lamp(127, W('review', 'المراجعة'), i >= 3 || i < 2, i >= 2) + lamp(240, W('merged', 'مدموج'), 1, i >= 3);
    if (c > .02) b += k.g(k.p('M40 182H320Q330 182 330 192V216Q330 226 320 226H40Q30 226 30 216V192Q30 182 40 182ZM174 183l8-10l8 10', '#fff3cf', k.ink, 1.8) + tx(k, 180, 200, W('Why 10? Say so beside the number,', 'لماذا 10؟ اكتب السبب بجانب الرقم،'), { s: 12.500 }) + tx(k, 180, 217, W('or the next person will undo it.', 'وإلا ألغاه من يأتي بعدك.'), { s: 12.500 }), { o: c }); return b;
  } });

  /* tidy code from a machine, read line by line */
  add('readcode', { h: 236, draw: function (t, k) {
    var i = Math.round(t), a = k.on(t, 1), c = k.on(t, 2), z = k.on(t, 3), b = k.bg('#e9e7e0', 236), src = [['def check(typed, saved):', 0], ['    log.write(typed)', 1], ['    if typed == saved:', 2], ['        return True', 0], ['    return False', 0]], fx = ['def check(typed, saved):', '', '    return compare_digest(', '        hash(typed), saved)', ''];
    b += k.r(12, 12, 236, 124, '#20343d', k.ink, 8, 2); (c > .5 ? fx.map(function (q) { return [q, 0]; }) : src).forEach(function (q, n) { b += (q[1] && a > .2 ? k.g(k.r(15, 22 + n * 22, 230, 20, k.red, 0, 4), { o: a * .75 }) : '') + mono(k, 22, 36 + n * 22, q[0], { f: '#f2efe2', s: 12.500 }); });
    b += k.g(pane(k, 256, 22, 94, 46, '#fff3cf') + tx(k, 303, 40, W('writes the', 'يكتب كلمة'), { s: 11.500 }) + tx(k, 303, 56, W('password down', 'السرّ في ملف'), { s: 11.500 }) + pane(k, 256, 78, 94, 46, '#fff3cf') + tx(k, 303, 96, W('compares the', 'يقارن السرّ'), { s: 11.500 }) + tx(k, 303, 112, W('plain password', 'من غير تشفير'), { s: 11.500 }), { o: a * (1 - c) }) + k.g(tick(k, 303, 62, 1, 2.200) + tx(k, 303, 96, W('rewritten', 'أُعيدت كتابته')), { o: c });
    var ts = [W('right password', 'السرّ الصحيح'), W('wrong password', 'سرّ خاطئ'), W('empty', 'فارغ')]; return b + ts.map(function (q, n) { var x = side(12 + n * 114, 108); return k.g(k.r(x, 150, 108, 34, z > .4 ? '#dcebd0' : k.white, k.ink, 8, 1.6) + tx(k, x + 54, 171.500, q, { s: 12 }), { o: .35 + .65 * z }) + (z > .4 ? k.g(tick(k, x + 54, 200, 1), { o: z }) : ''); }).join('') + (i < 2 ? k.t(180, 214, i ? W('It looked finished.', 'كان يبدو مكتملًا.') : W('It ran, and one test passed.', 'اشتغل ونجح في اختبار واحد.'), { h: '#e9e7e0', s: 14 }) : '');
  } });

  /* a little machine for averages, and what is fed to it */
  add('tests', { h: 228, draw: function (t, k) {
    var ca = [['[2, 4]', '3'], ['[5]', '5'], ['[-2, 2]', '0'], ['[]', ''], ['[]', 'error']], i = Math.round(t), b = k.bg(null, 228), q = ca[Math.min(3, i)], u = t - Math.floor(t), crash = i === 3, fx = i >= 4; b += k.r(116, 52, 128, 60, crash ? '#f2b9a4' : fx ? '#dcebd0' : '#cfdbe0', k.ink, 12, 2.6) + mono(k, 180, 78, 'average()', { a: 'middle', s: 14, b: 800 }) + mono(k, 180, 97, crash ? '0 / 0' : fx ? 'if not items:' : 'sum / count', { a: 'middle', s: 11.500, f: crash ? k.red : k.ink }) + k.a(82, 82, 112, 82, k.ink, 3.4) + k.a(248, 82, 278, 82, crash ? k.red : k.ink, 3.4) + k.r(10, 66, 70, 32, k.white, k.ink, 7, 1.8) + mono(k, 45, 87, q[0], { a: 'middle', s: 13.500, b: 800 });
    b += crash ? k.p('M316 60l6 13l14-4l-8 12l10 10l-14-1l-5 14l-6-13l-14 4l8-12l-9-10l13 1z', k.red, k.ink, 1.8) : k.r(282, 66, 68, 32, fx ? '#dcebd0' : k.white, k.ink, 7, 1.8) + (fx ? tx(k, 316, 86, W('clear error', 'خطأ واضح'), { s: 11 }) : k.t(316, 88, N(+q[1]), { h: 0, s: 17 }));
    var nm = [W('usual', 'معتادة'), W('one item', 'عنصر واحد'), W('below zero', 'تحت الصفر'), W('empty', 'فارغة')]; nm.forEach(function (n, j) { var x = side(10 + j * 86, 82), done = j < 3 ? k.on(t, j) : i >= 3 ? 1 : 0, ok = j < 3 || fx; if (j === 0) done = 1; b += k.r(x, 142, 82, 60, done > .5 ? (ok ? '#dcebd0' : '#f5d3c5') : k.white, k.ink, 9, i === j ? 3 : 1.5) + tx(k, x + 41, 162, n) + (done > .5 ? tick(k, x + 41, 183, ok, 1.200) : ''); }); return b + k.t(180, 28, crash ? W('The edge breaks it.', 'الحافّة تُعطّله.') : fx ? W('Now it fails politely.', 'الآن يعتذر بوضوح.') : W('Feed it a list. Is the answer right?', 'أعطه قائمة. هل الجواب صحيح؟'), { s: 14, f: crash ? k.red : k.ink });
  } });

  /* four pieces of code with four labels, and which gates open */
  add('licence', { h: 232, draw: function (t, k) {
    var i = Math.round(t), b = k.bg('#ebe7dc', 232), c = [[null, W('no licence', 'بلا رخصة'), [0, 0, 0]], ['MIT', W('keep the notice', 'أبقِ الإشعار'), [1, 1, 1]], ['GPL', W('share changes', 'انشر تعديلاتك'), [1, 1, 1]], ['©', W('proprietary', 'تجاريّ مغلق'), [0, 0, 0]]][i], g = [W('read it', 'تقرؤه'), W('use it', 'تستعمله'), W('sell with it', 'تبيع به')]; g.forEach(function (q, n) { var open = n === 0 && i !== 3 ? 1 : c[2][n], y = 28 + n * 48, x = side(176, 0), dir = A.ar() ? -1 : 1; b += k.l(x, y, x, y + 34, k.ink, 6) + k.g(k.r(dir > 0 ? 0 : -40, -4, 40, 8, open ? k.leaf : k.red, k.ink, 3, 1.600), { x: x, y: y + 17, r: open ? -68 * dir : 0 }) + k.t(x + dir * 66, y + 22, q, { a: B(), s: 15, h: '#ebe7dc' }) + tick(k, x + dir * 152, y + 17, open, 1.200); });
    var X = side(24, 116); b += k.p('M' + X + ' 26h88l28 28v112H' + X + 'Z', k.white, k.ink, 2.4) + k.p('M' + (X + 88) + ' 26v28h28', '#dfe6e6', k.ink, 1.8) + [0, 1, 2, 3, 4].map(function (n) { return k.r(X + 14 + (n % 2) * 12, 72 + n * 13, 66 - n * 7 % 26, 5, k.steel, 0, 2); }).join('') + (c[0] ? k.r(X + 12, 38, 54, 24, i === 3 ? '#f2b9a4' : k.sun, k.ink, 6, 1.800) + mono(k, X + 39, 55, c[0], { a: 'middle', s: 14, b: 800 }) : k.t(X + 39, 56, W('?', '؟'), { h: 0, s: 22, f: k.red })) + k.t(X + 58, 156, c[1], { h: 0, s: 12 });
    var say = [W('No label means no permission.', 'غياب الرخصة يعني غياب الإذن.'), W('Yes, with the author’s name kept.', 'نعم، مع إبقاء اسم صاحبه.'), W('Yes, and what you build stays open.', 'نعم، ويبقى ما تبنيه مفتوحًا.'), W('Only what you paid for.', 'ما دفعت ثمنه فقط.')]; return b + k.r(14, 184, 332, 34, i === 0 || i === 3 ? '#f5d3c5' : '#dcebd0', k.ink, 9, 1.800) + tx(k, 180, 206, say[i], { s: 14 });
  } });

  /* a small thing that works, tried by someone, and made better */
  add('versions', { h: 236, draw: function (t, k) {
    var i = Math.round(t), b = k.bg('#e6e9e2', 236), ph = function (x, on, body) { return k.g(k.r(x, 14, 96, 166, '#2b3f47', k.ink, 14, 2.200) + k.r(x + 6, 24, 84, 146, k.white, 0, 6) + body, { o: on }); }, row = function (x, y, w, f) { return k.r(x + 12, y, 72, 18, f || '#eef2ee', k.stone, 4, 1.200) + k.r(x + 18, y + 6.500, w, 5, k.steel, 0, 2); }, a = k.on(t, 1), c = k.on(t, 2), z = k.on(t, 3), p = [14, 132, 250];
    b += ph(p[0], 1, tx(k, p[0] + 48, 42, W('Books', 'الكتب')) + [0, 1, 2].map(function (n) { return row(p[0], 52 + n * 23, 40 - n * 8); }).join('') + k.r(p[0] + 18, 134, 60, 22, k.sun, k.ink, 11, 1.500) + tx(k, p[0] + 48, 149.500, W('lend', 'أعِر'))) + k.t(p[0] + 48, 200, W('version 1', 'النسخة 1'), { h: '#e6e9e2' });
    b += k.g(k.t(238, 62, W('not yet', 'ليس الآن'), { h: '#e6e9e2', s: 15, f: k.red }) + [W('accounts and passwords', 'حسابات وكلمات سرّ'), W('colours and themes', 'ألوان ومظاهر'), W('yearly reports', 'تقارير سنوية')].map(function (q, n) { return k.t(238, 90 + n * 24, q, { h: '#e6e9e2', s: 13, o: .7 }); }).join(''), { o: 1 - a * 1.6 });
    b += k.g([W('Where do I', 'أين أسجّل'), W('return a book?', 'إعادة الكتاب؟'), W('I cannot read', 'لا أستطيع قراءة'), W('the small words.', 'الكلام الصغير.')].map(function (q, n) { var gy = n < 2 ? 0 : 1; return (n % 2 ? '' : k.p('M' + (p[1] + 2) + ' ' + (36 + gy * 72) + 'h92v46h-60l-12 12v-12h-20z', '#fff3cf', k.ink, 1.700)) + tx(k, p[1] + 48, 55 + gy * 72 + (n % 2) * 16, q, { s: 11.500 }); }).join('') + k.t(p[1] + 48, 200, W('three users', 'ثلاثة مستعملين'), { h: '#e6e9e2' }), { o: a });
    b += ph(p[2], c, tx(k, p[2] + 48, 44, W('Books', 'الكتب'), { s: 15 }) + [0, 1].map(function (n) { return k.r(p[2] + 10, 54 + n * 32, 76, 27, '#eef2ee', k.stone, 5, 1.300) + k.r(p[2] + 17, 64 + n * 32, 52 - n * 12, 8, k.steel, 0, 3); }).join('') + k.r(p[2] + 10, 128, 36, 32, k.sun, k.ink, 8, 1.500) + tx(k, p[2] + 28, 148, W('lend', 'أعِر'), { s: 11 }) + k.r(p[2] + 50, 128, 36, 32, '#9cc27a', k.ink, 8, 1.500) + tx(k, p[2] + 68, 148, W('back', 'أعِد'), { s: 11 })) + k.g(k.t(p[2] + 48, 200, W('version 2', 'النسخة 2'), { h: '#e6e9e2' }), { o: c });
    b += k.g(k.a(112, 96, 128, 96, k.ink, 3), { o: a }) + k.g(k.a(230, 96, 246, 96, k.ink, 3), { o: c }); return b + k.g(k.p('M298 208Q290 230 180 229Q70 230 64 212', 'none', k.red, 3) + k.p('M64 206l-6 11h12z', k.red, 0) + k.t(180, 223, W('and round again', 'ثم من جديد'), { h: '#e6e9e2', f: k.red }), { o: z });
  } });

  /* ---------- science ---------- */
  function vial(k, x, y, w, h, froth, lab, o) { return k.g(k.r(x + 2, y + h * .45, w - 4, h * .55 - 2, '#e6cf96', 0, 8) + (froth > 0 ? k.r(x + 2, y + h * .45 - froth, w - 4, froth + 3, '#fff8e6', '#d8c79b', 5, 1.2) + [0, 1, 2, 3].map(function (n) { return k.c(x + 7 + (n * 9) % (w - 12), y + h * .45 - froth * (.2 + n * .2), 2.2, '#fff', '#d8c79b', 1); }).join('') : '') + k.glass('M' + x + ' ' + y + 'V' + (y + h - 12) + 'Q' + x + ' ' + (y + h) + ' ' + (x + w / 2) + ' ' + (y + h) + 'Q' + (x + w) + ' ' + (y + h) + ' ' + (x + w) + ' ' + (y + h - 12) + 'V' + y, 2.6) + k.t(x + w / 2, y + h + 19, lab, { s: 12, h: '#e9d3ab' }), { o: o == null ? 1 : o }); }
  add('yeast', { h: 232, draw: function (t, k) {
    var T0 = [10, 20, 30, 40, 60], v = [2, 6, 13, 18, 1], r = k.f(t, .1, 1), c = k.on(t, 2), m = k.on(t, 3), z = k.on(t, 4), b = k.bg('#eaf0ee', 232), i = Math.round(t); b += k.r(0, 186, 360, 46, k.wood, 0) + k.l(0, 186, 360, 186, k.ink, 2);
    T0.forEach(function (q, n) { var x = 14 + n * 50; b += vial(k, x, 66, 36, 114, v[n] * 2.4 * r, J(N(q), W(' °C', ' °م'))) + (r > .5 ? k.t(x + 18, 56, String(v[n]), { s: 15, f: z > .5 && n === 3 ? k.red : k.blue }) : ''); });
    b += k.g(k.l(268, 40, 268, 208, k.ink, 1.6, '4 5') + vial(k, 296, 66, 36, 114, 0, W('40 °C', '40 °م')) + k.t(314, 56, '0', { s: 15, f: k.blue }) + k.t(314, 34, W('boiled yeast', 'خميرة مغليّة'), { s: 12, f: k.red, h: '#eaf0ee' }), { o: c });
    b += k.t(132, 30, i < 1 ? W('one thing changes: how warm', 'شيء واحد يتغيّر: الحرارة') : i === 3 ? W('40 °C, three times: 17, 18, 19', '40 °م ثلاث مرّات: 17، 18، 19') : i === 4 ? W('next: try 35, 45 and 50 °C', 'التالي: جرّب 35 و45 و50 °م') : W('cm³ of gas in 10 minutes', 'سم³ من الغاز في 10 دقائق'), { s: 12.5, h: '#eaf0ee', f: i === 3 || i === 4 ? k.red : k.ink });
    return b + (m > .02 && z < .5 ? k.g(k.r(160, 40, 44, 164, 'none', k.red, 8, 2.6), { o: m }) : '') + (z > .02 ? k.g(k.p('M' + [2, 6, 13, 18].map(function (q, n) { return (32 + n * 50) + ' ' + (117 - q * 2.4 - 3); }).join('L') + 'L182 70L232 112', 'none', k.red, 2.4, ' stroke-dasharray="5 5"'), { o: z }) : '');
  } });

  add('moles', { h: 232, draw: function (t, k) {
    var b = k.bg(null, 232), Mg = function (x, y) { return k.c(x, y, 11, '#a9b7bb', k.ink, 1.8) + mono(k, x, y + 4, 'Mg', { a: 'middle', s: 10.5, b: 800 }); }, O = function (x, y) { return k.c(x, y, 8.5, k.red, k.ink, 1.8) + mono(k, x, y + 4, 'O', { a: 'middle', s: 10.5, b: 800, f: k.white }); }, i = Math.round(t), a = k.on(t, 1), c = k.on(t, 2), d = k.on(t, 3), z = k.on(t, 4), bx = function (x, y, top, val, f, on) { return k.g(k.r(x, y, 92, 52, f, k.ink, 10, 2) + tx(k, x + 46, y + 18, top, { s: 11.5 }) + k.t(x + 46, y + 42, val, { h: 0, s: 18 }), { o: on }); };
    b += k.r(12, 10, 336, 66, k.white, k.ink, 10, 2) + Mg(40, 32) + Mg(66, 32) + k.t(94, 38, '+', { h: 0, s: 18 }) + O(116, 32) + O(130, 32) + k.a(152, 32, 184, 32, k.ink, 3) + Mg(212, 32) + O(229, 32) + Mg(262, 32) + O(279, 32) + mono(k, 180, 66, '2Mg + O2  →  2MgO', { a: 'middle', s: 13.5, b: 800 });
    b += bx(12, 92, W('magnesium', 'مغنيسيوم'), J(N(4.8, 1), W(' g', ' غ')), '#d5dde0', 1) + bx(12, 172, W('magnesium', 'مغنيسيوم'), J(N(.2, 2), W(' mol', ' مول')), '#cfe0ec', a) + bx(256, 172, W('oxide, MgO', 'أكسيد المغنيسيوم'), J(N(.2, 2), W(' mol', ' مول')), '#cfe0ec', c) + bx(256, 92, W('oxide, MgO', 'أكسيد المغنيسيوم'), J(N(8, 1), W(' g', ' غ')), k.sun, d);
    b += k.g(k.a(58, 145, 58, 170, k.red, 3.6) + k.t(78, 163, '÷ 24', { a: 'l', f: k.red, s: 14 }), { o: a }) + k.g(k.a(108, 198, 252, 198, k.red, 3.6) + k.t(180, 190, W('2 makes 2', '2 يعطي 2'), { f: k.red, s: 14 }), { o: c }) + k.g(k.a(302, 171, 302, 147, k.red, 3.6) + k.t(284, 163, '× 40', { a: 'r', f: k.red, s: 14 }), { o: d });
    return b + k.g(k.r(114, 94, 132, 62, '#dcebd0', k.leaf, 10, 2) + tx(k, 180, 112, W('check: oxygen used', 'تحقّق: الأكسجين')) + tx(k, 180, 129, J(J(N(.1, 1), J(W(' × 32 = ', ' × 32 = '), N(3.2, 1))), W(' g', ' غ')), { s: 13 }) + tx(k, 180, 147, J(N(4.8, 1), J(W(' + ', ' + '), J(N(3.2, 1), J(W(' = ', ' = '), N(8, 1))))), { s: 14, f: k.leaf }), { o: z });
  } });

  add('braking', { h: 232, draw: function (t, k) {
    var i = Math.round(t), b = k.bg('#efe7d3', 232) + k.r(0, 0, 360, 76, k.sky, 0) + k.r(0, 74, 360, 30, '#6d7579', k.ink, 0, 2) + k.l(0, 89, 360, 89, k.white, 2, '14 12'), u = Math.min(1, t / .9), s = 1 - (1 - u) * (1 - u), X = k.lerp(48, 258, s), v = 20 * (1 - u), c = function (n) { return k.on(t, n); }; b += k.g(k.p('M-28 0V-12Q-26-16-18-17L-10-28H12L22-17Q30-15 30-8V0Z', k.red, k.ink, 2) + k.p('M-6-25H9L16-17H-12Z', '#d5e9ef', k.ink, 1.4) + k.c(-15, 0, 7, '#333', k.ink, 1.6) + k.c(17, 0, 7, '#333', k.ink, 1.6), { x: X, y: 82 }) + k.l(48, 112, 258, 112, k.ink, 1.8) + k.l(48, 107, 48, 117, k.ink, 1.8) + k.l(258, 107, 258, 117, k.ink, 1.8) + k.r(130, 105, 46, 16, '#efe7d3', 0) + k.t(153, 118, W('50 m', '50 م'), { s: 14, h: 0 }) + k.t(318, 34, J(N(Math.round(v)), W(' m/s', ' م/ث')), { s: 16, h: k.sky }) + (u > .1 && u < 1 ? k.a(X - 36, 68, X - 36 - 5 - v * 1.4, 68, k.red, 3) : '');
    var card = function (x, w, f, o, inner) { return k.g(k.r(x, 128, w, 96, f, k.ink, 9, 2) + inner, { o: o }); };
    b += card(8, 82, k.white, c(1), tx(k, 49, 145, W('known', 'المعطيات')) + mono(k, 49, 163, 'u = 20', { a: 'middle', s: 13 }) + mono(k, 49, 180, 'v = 0', { a: 'middle', s: 13 }) + mono(k, 49, 197, 's = 50', { a: 'middle', s: 13 }) + mono(k, 49, 215, 'a = ?', { a: 'middle', s: 13, f: k.red, b: 800 }));
    b += card(96, 104, '#f7e3ae', c(2), tx(k, 148, 145, W('equation', 'المعادلة')) + mono(k, 148, 173, 'v² = u² + 2as', { a: 'middle', s: 12, b: 800 }) + tx(k, 148, 203, W('no time in it', 'لا زمن فيها'), { s: 11.5 }));
    b += card(206, 146, i === 4 ? '#dcebd0' : '#cfe0ec', c(3), i < 4 ? tx(k, 279, 145, W('substitute', 'التعويض')) + mono(k, 279, 168, '0 = 400 + 100a', { a: 'middle', s: 13 }) + mono(k, 279, 190, '100a = -400', { a: 'middle', s: 13 }) + mono(k, 279, 213, 'a = -4 m/s²', { a: 'middle', s: 14.5, f: k.red, b: 800 }) : tx(k, 279, 145, W('is it sensible?', 'هل هو معقول؟')) + tx(k, 279, 165, W('minus: it slows', 'السالب: يتباطأ')) + tx(k, 279, 185, W('loses 4 every second', 'يفقد 4 كل ثانية')) + tx(k, 279, 208, W('20 ÷ 4 = 5 seconds', '20 ÷ 4 = 5 ثوانٍ'), { f: k.leaf, s: 13.5 })); return b;
  } });

  function agm(d) { var a = 1, g = Math.cos(d * D / 2), m; for (var i = 0; i < 8; i++) { m = (a + g) / 2; g = Math.sqrt(a * g); a = m; } return 1 / a; }
  add('pendulum', { live: true, h: 232, draw: function (t, k, o, c) {
    var i = Math.round(t), z = k.on(t, 2), lift = k.on(t, 1) * (1 - z), g = 9.8 + 2 * lift, amp = k.lerp(12, 60, z), T1 = 2 * Math.PI * Math.sqrt(1 / g) * (z > .5 ? agm(amp) : 1), a = amp * Math.cos((c || 0) * 2 * Math.PI / T1) * D, b = k.bg('#edf0ea', 232), px = 92, py = 34, len = k.lerp(126, 92, z); b += k.g(k.r(26, 22, 132, 186, '#dfe5e2', k.ink, 6, 2.4) + k.l(92, 22, 92, 0, k.ink, 4) + k.a(172, 128, 172, 78, k.red, 5), { o: lift }) + k.r(62, 26, 60, 9, k.wood, k.ink, 2, 2);
    b += k.p('M' + (px - Math.sin(amp * D) * len) + ' ' + (py + Math.cos(amp * D) * len) + 'A' + len + ' ' + len + ' 0 0 0 ' + (px + Math.sin(amp * D) * len) + ' ' + (py + Math.cos(amp * D) * len), 'none', k.stone, 2, ' stroke-dasharray="3 6"') + k.l(px, py, px + Math.sin(a) * len, py + Math.cos(a) * len, k.ink, 2.2) + k.c(px + Math.sin(a) * len, py + Math.cos(a) * len, 13, k.gold, k.ink, 2.4);
    b += k.g(pane(k, 196, 20, 154, 78, '#fffdf6') + tx(k, 273, 42, W('one full swing', 'اهتزازة كاملة')) + k.t(273, 78, J(N(T1, 2), W(' s', ' ث')), { h: 0, s: 26, f: k.red }), {});
    b += k.g(pane(k, 196, 110, 154, 106) + tx(k, 273, 134, i ? W('gravity seems stronger', 'كأن الجاذبية أقوى') : W('a textbook question', 'سؤال من الكتاب')) + mono(k, 273, 160, 'T = 2π√(l / g)', { a: 'middle', s: 13, b: 800 }) + tx(k, 273, 184, J(W('l = 1 m', '1 م طولًا'), W('', ''))) + tx(k, 273, 203, J(N(g, 1), W(' m/s²', ' م/ث²')), { f: lift > .5 ? k.red : k.ink, s: 13 }), { o: 1 - z });
    if (z > .02) { var x = axes(k, 226, 112, 118, 76, [0, 95, 1.9, 2.5]), f = function (d) { return 2.0071 * agm(d); }; b += k.g(x.box + x.line(function () { return 2.0071; }, 0, 95, k.steel, 2.4, '5 5') + [10, 30, 50, 70, 90].map(function (d) { return k.c(x.X(d), x.Y(f(d)), 5, k.red, k.ink, 1.5); }).join('') + tx(k, 222, x.Y(2) + 4, N(2, 1), { a: 'r', s: 11.5 }) + tx(k, 222, x.Y(2.4) + 4, N(2.4, 1), { a: 'r', s: 11.5 }) + tx(k, 285, 206, W('width of swing: 0 to 90°', 'سعة الاهتزاز: 0 إلى 90°'), { s: 11.5 }) + (i === 3 ? x.line(f, 0, 92, k.blue, 3) : ''), { o: z }); }
    return b;
  } });

  add('writeup', { h: 236, draw: function (t, k) {
    var c = [0, .2, .4, .6, .8], v = [12, 5, -3, -10, -14], i = Math.round(t), p = k.on(t, 1), l = k.on(t, 2), z = k.on(t, 3), e = k.on(t, 4), b = k.bg(null, 236); b += pane(k, 8, 14, 112, 208) + tx(k, 36, 32, W('sugar', 'السكّر')) + tx(k, 36, 47, W('mol/dm³', 'مول/دسم³'), { s: 10.5 }) + tx(k, 90, 32, W('change', 'التغيّر')) + tx(k, 90, 47, W('in mass, %', 'في الكتلة ٪'), { s: 10.5 }) + k.l(8, 56, 120, 56, k.ink, 1.6) + k.l(62, 14, 62, 222, k.ink, 1.2); c.forEach(function (q, n) { b += tx(k, 36, 78 + n * 33, N(q, 1), { s: 14 }) + tx(k, 90, 78 + n * 33, N(v[n]), { s: 14 }); });
    var a = axes(k, 160, 20, 184, 172, [0, .9, -18, 16]); b += k.g(k.r(160, 20, 184, 172, k.white, 0) + k.l(160, 20, 160, 192, k.ink, 2.2) + k.l(160, a.Y(0), 344, a.Y(0), k.ink, 2.2) + [-10, 10].map(function (q) { return tx(k, 154, a.Y(q) + 4, N(q), { a: 'r', s: 11.5 }) + k.l(160, a.Y(q), 344, a.Y(q), '#e5dcc4', 1.2); }).join('') + tx(k, 154, a.Y(0) + 4, '0', { a: 'r', s: 11.5 }) + c.slice(1).map(function (q) { return tx(k, a.X(q), a.Y(0) + (q < .3 ? 15 : -7), N(q, 1), { s: 11 }); }).join('') + tx(k, 252, 210, W('sugar in the water', 'تركيز السكّر في الماء')), { o: p });
    b += k.g(k.p('M' + a.X(0) + ' ' + a.Y(12) + 'C' + a.X(.1) + ' ' + a.Y(9) + ' ' + a.X(.15) + ' ' + a.Y(7) + ' ' + a.X(.2) + ' ' + a.Y(5) + 'L' + a.X(.4) + ' ' + a.Y(-3) + 'C' + a.X(.5) + ' ' + a.Y(-7) + ' ' + a.X(.55) + ' ' + a.Y(-8.6) + ' ' + a.X(.6) + ' ' + a.Y(-10) + 'Q' + a.X(.7) + ' ' + a.Y(-12.8) + ' ' + a.X(.8) + ' ' + a.Y(-14), 'none', k.blue, 3), { o: l }) + c.map(function (q, n) { return k.g(k.c(a.X(q), a.Y(v[n]), 4.6, k.sun, k.ink, 1.6), { o: p }); }).join('');
    b += k.g(k.c(a.X(.6), a.Y(-2), 4.6, k.white, k.red, 2) + k.c(a.X(.6), a.Y(-2), 11, 'none', k.red, 2.2) + (i === 2 ? k.t(a.X(.6) + 6, a.Y(4), W('does not fit', 'لا توافق'), { f: k.red, h: k.white }) : ''), { o: l });
    b += k.g(k.l(a.X(.325), a.Y(0), a.X(.325), 40, k.leaf, 2.4, '4 4') + k.t(a.X(.5), 36, W('no change at 0.33', 'لا تغيّر عند 0.33'), { f: k.leaf, h: k.white, s: 13 }), { o: z }); return b + k.g(k.r(166, 126, 90, 60, '#fff3cf', k.ink, 7, 1.6) + tx(k, 211, 143, W('limit: drying', 'الحدّ: التجفيف'), { s: 11.5 }) + tx(k, 211, 159, W('was not even', 'لم يكن متساويًا'), { s: 11 }) + tx(k, 211, 174, W('fix: 10 s each', 'الحلّ: 10 ثوانٍ'), { s: 11, f: k.leaf }), { o: e });
  } });

  /* a thousand people as dots */
  add('thousand', { h: 236, draw: function (t, k) {
    var i = Math.round(t), b = k.bg('#eef0ea', 236), n, d = '', a = k.on(t, 1), c = k.on(t, 2), z = k.on(t, 3); if (a < .98) b += k.g(k.r(24, 40, 312, 96, k.white, k.ink, 4, 2.4) + k.r(24, 40, 312, 20, k.ink, 0) + tx(k, 180, 92, W('This food HALVES', 'هذا الطعام يخفض خطر'), { s: 20 }) + tx(k, 180, 120, W('your risk', 'المرض إلى النصف'), { s: 20, f: k.red }) + k.t(180, 176, W('Half of what?', 'نصف ماذا؟'), { s: 18, h: '#eef0ea' }), { o: 1 - a });
    for (n = 0; n < 1000; n++) d += 'M' + (15.5 + (n % 50) * 6.7) + ' ' + (22 + Math.floor(n / 50) * 7.6) + 'h.01'; var P = function (m) { return [15.5 + (m % 50) * 6.7, 22 + Math.floor(m / 50) * 7.6]; }, p1 = P(312), p2 = P(684);
    if (a > .02) b += k.g('<path d="' + d + '" stroke="#8fb0b6" stroke-width="4.4" stroke-linecap="round" fill="none"/>' + k.c(p1[0], p1[1], 6, k.red, k.ink, 1.8) + k.g(k.c(p2[0], p2[1], 6, k.red, k.ink, 1.8), { o: 1 - c }) + k.g(k.c(p2[0], p2[1], 7, 'none', k.leaf, 2.8), { o: c }), { o: a });
    if (i === 1) b += k.t(180, 200, W('without the food: 2 in 1,000 fall ill', 'من دون الطعام: يمرض 2 من 1,000'), { s: 14, h: '#eef0ea' }); if (i === 2) b += k.t(180, 196, W('with it: 1 in 1,000', 'مع الطعام: 1 من 1,000'), { s: 14, h: '#eef0ea' }) + k.t(180, 218, W('1 person fewer in every 1,000', 'أقلّ بشخص واحد في كل 1,000'), { s: 14, f: k.leaf, h: '#eef0ea' });
    return b + k.g(k.r(280, 16, 71, 40, 'none', k.red, 5, 3) + k.t(180, 196, W('the study watched only 40 people', 'الدراسة راقبت 40 شخصًا فقط'), { s: 14, f: k.red, h: '#eef0ea' }) + k.t(180, 218, W('expected to fall ill among 40: 0.08', 'المتوقّع أن يمرض من 40: 0.08'), { s: 13, h: '#eef0ea' }), { o: z });
  } });

  /* the energy ladder of common salt, drawn to scale */
  add('bornhaber', { h: 248, draw: function (t, k) {
    var i = Math.round(t), Y = function (e) { return 118 - e * .13; }, L = [0, 229, 725, 376, -411], b = k.bg(null, 248), z = k.on(t, 5), nm = ['Na(s) + ½Cl2(g)', 'Na(g) + Cl(g)', 'Na+ + e- + Cl', 'Na+ + Cl-', 'NaCl(s)'], X = [[14, 176], [40, 176], [130, 246], [214, 330], [14, 344]], st = function (n, on) { return k.g(k.l(X[n][0], Y(L[n]), X[n][1], Y(L[n]), k.ink, 3) + mono(k, [172, 42, 188, 330, 180][n], Y(L[n]) + (n === 4 ? 17 : n === 0 ? 15 : -6), nm[n], { a: ['end', 'start', 'middle', 'end', 'middle'][n], s: 11.5, b: 800 }), { o: on }); }, ar1 = function (x, a, c, v, col, on, sd) { return k.g(k.a(x, Y(a), x, Y(c), col, 4) + k.t(x + (sd || 8), (Y(a) + Y(c)) / 2 + 5, N(v), { a: sd < 0 ? 'r' : 'l', f: col, s: 13.5 }), { o: on }); };
    var m = '' + st(0, 1) + st(4, 1) + ar1(30, 0, -411, -411, k.leaf, 1) + st(1, k.on(t, 1)) + ar1(110, 0, 229, 229, k.red, k.on(t, 1)) + st(2, k.on(t, 2)) + ar1(152, 229, 725, 496, k.red, k.on(t, 2)) + st(3, k.on(t, 3)) + ar1(226, 725, 376, -349, k.leaf, k.on(t, 3)) + ar1(248, 376, -411, -787, k.blue, k.on(t, 4)); b += k.g(m + tx(k, 306, 22, W('kJ/mol', 'كج/مول')) + k.g(k.t(318, 118, W('lattice', 'طاقة'), { f: k.blue }) + k.t(318, 135, W('energy', 'الشبكة'), { f: k.blue }), { o: k.on(t, 4) }), { o: 1 - z });
    if (z > .02) { var Q = function (x, name, v, r1, r2, s1, s2, c1) { return k.r(x, 218 - v * .042, 60, v * .042, c1, k.ink, 3, 2) + k.t(x + 30, 208 - v * .042, N(v), { s: 15 }) + mono(k, x + 30, 236, name, { a: 'middle', s: 14, b: 800 }) + k.c(x + 96, 176, r1, '#b8a6d8', k.ink, 2) + k.c(x + 96 + r1 + r2, 176, r2, '#9cc27a', k.ink, 2) + mono(k, x + 96, 181, s1, { a: 'middle', s: 11.5, b: 800 }) + mono(k, x + 96 + r1 + r2, 181, s2, { a: 'middle', s: 11.5, b: 800 }); }; b += k.g(Q(14, 'NaCl', 787, 14, 25, '1+', '1-', k.steel) + Q(200, 'MgO', 3791, 10.5, 19.5, '2+', '2-', k.blue) + k.t(120, 36, W('charges: 1 × 1 and 2 × 2', 'الشحنتان: 1 × 1 و2 × 2'), { s: 13 }), { o: z }); } return b;
  } });

  /* oxygen held against oxygen around: Hill's curve with n = 2.7 */
  add('oxygen', { h: 236, draw: function (t, k) {
    var f = function (p50) { return function (p) { return p <= 0 ? 0 : 100 / (1 + Math.pow(p50 / p, 2.7)); }; }, i = Math.round(t), a = axes(k, 44, 16, 226, 172, [0, 14, 0, 100]), s = k.on(t, 3), fe = k.on(t, 4), p5 = k.lerp(3.55, 4.5, s * (1 - fe)), b = k.bg(null, 236) + a.box, pt = function (p, v, col, on) { return k.g(k.l(a.X(p), a.Y(0), a.X(p), a.Y(v), col, 1.8, '4 4') + k.l(a.X(0), a.Y(v), a.X(p), a.Y(v), col, 1.8, '4 4') + k.c(a.X(p), a.Y(v), 6, col, k.ink, 1.8), { o: on }); };
    b += [0, 50, 100].map(function (q) { return tx(k, 38, a.Y(q) + 4, J(N(q), W('%', '٪')), { a: 'r', s: 11.5 }); }).join('') + [0, 5, 10].map(function (q) { return tx(k, a.X(q), 203, String(q), { s: 11.5 }); }).join('') + tx(k, 157, 224, W('oxygen around it, kPa', 'الأكسجين المحيط به، كيلوباسكال')) + (s > .1 && fe < .5 ? a.line(f(3.55), 0, 14, k.steel, 2.6, '6 5') : '') + a.line(f(p5), 0, 14, k.red, 3.8) + k.g(a.line(f(2.6), 0, 14, k.blue, 3.6), { o: fe });
    b += pt(13.3, f(p5)(13.3), k.leaf, 1 - fe) + pt(5.3, f(3.55)(5.3), k.gold, k.at(t, 1)) + pt(3, f(p5)(3), k.blue, i >= 2 ? (1 - fe) * k.on(t, 2) : 0); if (fe > .02) b += k.g(k.t(a.X(3.2), a.Y(84), W('before birth', 'قبل الولادة'), { f: k.blue, h: k.white, a: 'r', s: 12 }) + k.t(a.X(7), a.Y(66), W('adult', 'البالغ'), { f: k.red, h: k.white, s: 12.5 }) + k.l(a.X(4), a.Y(0), a.X(4), a.Y(f(2.6)(4)), k.ink, 1.6, '3 4'), { o: fe });
    var P = [[W('lungs', 'الرئتان'), f(p5)(13.3), k.leaf], [W('resting', 'في الراحة'), f(3.55)(5.3), k.gold], [W('working', 'أثناء الجهد'), f(p5)(3), k.blue]], sh = fe > .5 ? [] : i === 0 ? [0] : i === 1 ? [0, 1] : [0, 2]; sh.forEach(function (n, j) { b += k.r(280, 26 + j * 70, 72, 58, k.white, P[n][2], 9, 2.6) + tx(k, 316, 44 + j * 70, P[n][0], { s: 11.5 }) + k.t(316, 72 + j * 70, J(N(Math.round(P[n][1])), W('%', '٪')), { h: 0, s: 20 }); }); return b + (i === 3 ? k.t(316, 184, W('more CO₂', 'زيادة CO₂'), { s: 12 }) + k.t(316, 200, W('moves it right', 'تزيحه يمينًا'), { s: 11.5 }) : '');
  } });

  add('glucose', { h: 240, draw: function (t, k) {
    var i = Math.round(t), W1 = k.on(t, 4), H = k.key(t, [.6, 1.7, 3.6, 13.5, 13.5]), g = function (h) { return h < 1 ? 5 : h < 3.6 ? 5 + 3 * Math.exp(-Math.pow((h - 1.75) / .5, 2)) * (h < 1.75 ? 1 : 1) + (h < 1.02 ? 0 : 0) : 5 - .6 * k.f(h, 3.6, 8); }, a = axes(k, 40, 16, 200, 146, [0, 14, 2, 10]), b = k.bg(null, 240), m = ''; m += k.r(40, 16, 200, 146, k.white, 0) + k.r(40, a.Y(7), 200, a.Y(4) - a.Y(7), '#dcebd0', 0) + k.l(40, 16, 40, 162, k.ink, 2.2) + k.l(40, 162, 240, 162, k.ink, 2.2) + tx(k, 34, a.Y(4) + 4, '4', { a: 'r' }) + tx(k, 34, a.Y(7) + 4, '7', { a: 'r' }) + tx(k, 140, 34, W('sugar in the blood, mmol/L', 'سكّر الدم، مليمول/لتر'), { s: 11.5 }) + tx(k, 140, 180, W('hours: 0 to 14', 'الساعات: 0 إلى 14'), { s: 11.5 }) + k.a(a.X(1), 158, a.X(1), 140, k.gold, 3) + (i === 1 ? k.t(a.X(1) + 28, 152, W('a meal', 'وجبة'), { h: '#fff', s: 12 }) : '') + a.line(g, 0, H, k.red, 3.4) + k.c(a.X(H), a.Y(g(H)), 6, k.red, k.ink, 1.8);
    var ins = k.key(t, [.25, .75, .95, .08, .08]), glu = k.key(t, [.3, .12, .1, .85, .85]), st = k.key(t, [.5, .55, .9, .35, .35]); [[W('insulin', 'إنسولين'), ins, k.blue], [W('glucagon', 'غلوكاغون'), glu, k.gold], [W('liver store', 'مخزن الكبد'), st, '#a8606c']].forEach(function (q, n) { var y = 32 + n * 52; m += tx(k, 304, y, q[0]) + k.r(258, y + 6, 92, 16, k.white, k.ink, 8, 1.6) + k.r(259, y + 7, 90 * q[1], 14, q[2], 0, 7); }); m += k.r(18, 194, 324, 34, i === 3 ? '#f7e3ae' : i === 2 ? '#cfe0ec' : '#efe6d2', k.ink, 9, 1.8) + tx(k, 180, 216, [W('kept between about 4 and 7', 'يبقى بين 4 و7 تقريبًا'), W('too high: the pancreas notices', 'ارتفع: ينتبه البنكرياس'), W('insulin: store it. It falls back.', 'الإنسولين: خزّنه. فينخفض.'), W('glucagon: release some. It holds.', 'الغلوكاغون: أطلق بعضه. فيثبت.'), ''][i], { s: 13.5 }); b += k.g(m, { o: 1 - W1 });
    if (W1 > .02) { var w = k.p('M30 70H330M30 112H330', 'none', k.ink, 3) + k.r(30, 72, 300, 38, '#f0dfa0', 0) + tx(k, 180, 96, W('a tube in the kidney', 'أنبوب في الكلية'), { s: 13 }) + tx(k, 180, 28, W('A thirsty day: more ADH', 'يوم عطش: مزيد من هرمون ADH'), { s: 15, f: k.blue }) + tx(k, 180, 48, W('opens gates in the wall', 'يفتح بوّابات في الجدار')); for (var n = 0; n < 6; n++) w += k.r(52 + n * 48, 107, 16, 9, k.white, k.ink, 2, 1.4) + k.a(60 + n * 48, 118, 60 + n * 48, 146, k.deep, 4); w += k.r(14, 152, 332, 34, '#dd949c', k.ink, 14, 2) + tx(k, 180, 174, W('blood: the water goes back', 'الدم: يعود إليه الماء'), { s: 13.5 }) + tx(k, 180, 214, W('little urine, and dark', 'بول قليل داكن'), { s: 13 }); b += k.g(w, { o: W1 }); } return b;
  } });

  add('crispr', { h: 240, draw: function (t, k) {
    var top = 'AGCCAGTTACTGGA'.split(''), cm = { A: 'T', T: 'A', G: 'C', C: 'G' }, col = { A: '#e9a15a', T: '#7fb0d6', G: '#8fbf6a', C: '#c9a0d8', U: '#7fb0d6' }, i = Math.round(t), b = k.bg('#eef0ea', 240), g = k.on(t, 1), cut = k.on(t, 2), rp = k.on(t, 3), z = k.on(t, 4), w = 23, x0 = 19, gap = cut * (1 - rp) * 13, X = function (n) { return x0 + n * w + (n > 6 ? gap : -gap); }, L1 = function (x, y, c, h) { return k.r(x, y, w - 2, 22, col[c], k.ink, 3, h ? 2.6 : 1.2) + mono(k, x + w / 2 - 1, y + 16, c, { a: 'middle', s: 14, b: 800 }); }, m = '';
    top.forEach(function (c, n) { var tg = n >= 2 && n <= 9, up = g * (1 - rp) * (tg ? 1 : 0), fixed = rp > .5 && n === 7 ? 'A' : c; m += L1(X(n), 62 - up * 20, fixed, n === 7 && rp > .5) + L1(X(n), 86 + up * 42, cm[fixed], n === 7 && rp > .5); if (tg && g > .02 && rp < .5) m += k.g(L1(X(n), 104, c === 'T' ? 'U' : c, 1), { o: g * (1 - rp * 2) }); });
    m += k.l(X(0), 58 - 0, X(1) + 21, 58, k.ink, 2.4) + (g > .3 && rp < .4 ? k.t(200, 176, W('guide RNA, 20 letters in life', 'الدليل، وطوله الحقيقي 20 حرفًا'), { s: 12.5, h: '#eef0ea', f: k.red }) + k.a(130, 164, 130, 152, k.red, 0) : '') + (i < 3 ? k.p('M' + (X(10)) + ' 52v-6H' + (X(12) + 21) + 'v6', 'none', k.gold, 2.6) + k.t((X(10) + X(12) + 21) / 2, 38, W('NGG: the lock', 'علامة NGG'), { s: 12, h: '#eef0ea' }) : '');
    m += k.g(k.p('M0-12V96', 'none', k.red, 3, ' stroke-dasharray="6 4"') + k.p('M-6-16l12 0l-6 9z', k.red, 0), { x: X(6) + w - 1 + gap, y: 52, o: cut * (1 - rp) }) + k.t(180, 218, [W('one stretch among 3 billion pairs', 'مقطع واحد من 3 مليارات زوج'), W('the letters must match', 'لا بدّ أن تتطابق الحروف'), W('Cas9 cuts both strands here', 'يقطع الإنزيم الشريطين هنا'), W('repaired with one letter changed', 'أُصلح وقد تغيّر حرف واحد'), ''][i], { s: 14.5, h: '#eef0ea' }); b += k.g(m, { o: 1 - z });
    if (z > .02) { var tree = function (x, tt, all, sub) { var s = k.t(x, 30, tt, { h: 0, s: 13.5 }) + k.l(x, 64, x - 36, 104, k.ink, 2) + k.l(x, 64, x + 36, 104, k.ink, 2) + [-1, 1].map(function (q) { return k.l(x + q * 36, 104, x + q * 36 - 18, 148, k.ink, 2) + k.l(x + q * 36, 104, x + q * 36 + 18, 148, k.ink, 2); }).join(''); [[0, 64, 1], [-36, 104, 0], [36, 104, 0], [-54, 148, 0], [-18, 148, 0], [18, 148, 0], [54, 148, 0]].forEach(function (q, n) { s += k.c(x + q[0], q[1], n ? 12 : 16, all ? k.red : k.white, k.ink, 2.2) + (!all && !n ? k.p('M' + x + ' ' + 64 + 'L' + x + ' 48A16 16 0 0 1 ' + (x + 16) + ' 64Z', k.red, 0) : ''); }); return s + k.t(x, 190, sub[0], { h: 0, s: 12.5 }) + k.t(x, 208, sub[1], { h: 0, s: 12.5 }); }; b += k.g(k.l(180, 16, 180, 222, k.stone, 1.6, '4 5') + tree(92, W('body cells', 'خلايا الجسم'), 0, [W('some cells of one patient;', 'بعض خلايا مريض واحد؛'), W('ends with that person', 'ينتهي عنده')]) + tree(268, W('an embryo', 'جنين'), 1, [W('every cell, and', 'كل خلية، وكل'), W('every child after', 'ذرّية بعده')]), { o: z }); } return b;
  } });

  add('genome', { h: 236, draw: function (t, k) {
    var i = Math.round(t), sz = [249, 242, 198, 190, 182, 171, 159, 145, 138, 134, 135, 133, 114, 107, 102, 90, 83, 80, 59, 64, 47, 51, 156], b = k.bg('#eef0ea', 236), a = k.on(t, 1), c = k.on(t, 2), h = k.on(t, 3), z = k.on(t, 4), m = '', n; if (a < .98) { sz.forEach(function (s, j) { var x = 14 + j * 14.6, H = s * .52; m += [0, 1].map(function (q) { return k.r(x + q * 6, 164 - H, 4.6, H, j === 22 ? k.gold : q ? '#7fa2a8' : k.violet, k.ink, 2.3, .8); }).join(''); }); b += k.g(m + k.t(180, 194, W('23 pairs of chromosomes', '23 زوجًا من الكروموسومات'), { s: 15, h: '#eef0ea' }) + k.t(180, 216, W('in almost every cell', 'في كل خلية تقريبًا'), { s: 12.5, h: '#eef0ea' }), { o: 1 - a }); }
    if (a > .02 && c < .98) { var row = function (y, s, lab) { return tx(k, 180, y - 9, lab, { s: 13 }) + s.split('').map(function (q, j) { return k.r(13 + j * 21, y, 19, 26, j === 7 ? k.sun : k.white, k.ink, 3, j === 7 ? 2.8 : 1.2) + mono(k, 22.5 + j * 21, y + 18, q, { a: 'middle', s: 14, b: 800 }); }).join(''); }; b += k.g(row(56, 'GATTCAGCTAAGTCCA', W('one person', 'شخص')) + row(120, 'GATTCAGTTAAGTCCA', W('another person', 'شخص آخر')) + k.t(180, 184, W('about 3 billion letters in one set', 'نحو 3 مليارات حرف في النسخة'), { s: 14, h: '#eef0ea' }) + k.t(180, 206, W('two people share about 99.9% of them', 'يشترك أيّ شخصين في نحو 99.9٪ منها'), { s: 12.5, h: '#eef0ea' }), { o: a * (1 - c) }); }
    if (c > .02) { m = ''; for (n = 0; n < 100; n++) { var on = n === 27 || n === 63 || (n === 45 && h > .5), one = z > .5 && n < 97; m += k.c(33 + (n % 20) * 15.4, 34 + Math.floor(n / 20) * 26, 6, z > .5 ? (one ? k.red : '#c9d8d8') : on ? k.red : '#c9d8d8', k.ink, 1.3); } b += k.g(m + k.t(180, 182, i === 4 ? W('a few rare single-gene conditions', 'بعض الأمراض النادرة من جين واحد') : i === 3 ? W('with the variant: 3 in 100', 'مع هذا التغيّر: 3 من 100') : W('usual risk: 2 in 100', 'الخطر المعتاد: 2 من 100'), { s: 15, h: '#eef0ea' }) + k.t(180, 206, i === 4 ? W('nearly certain, so testing guides care', 'شبه مؤكّدة، فالفحص يوجّه الرعاية') : i === 3 ? W('“50% higher”, and 97 stay well', '«أعلى بـ50٪» ويبقى 97 سليمين') : W('98 never get it', '98 لا يصيبهم أبدًا'), { s: 13, f: k.leaf, h: '#eef0ea' }), { o: c }); } return b;
  } });

  /* ---------- engineering ---------- */
  /* microcontroller board wired to a resistor and LED, blinking on a clean pulse */
  add('mcu', { h: 232, draw: function (t, k) {
    var i = Math.round(t), w = k.on(t, 1), r = k.on(t, 2), b2 = k.on(t, 3), lit = i >= 3, b = k.bg('#ebe7dc', 232);
    /* PCB board */
    b += k.r(14, 34, 134, 118, '#2d6a6b', null, 8) + k.r(2, 68, 18, 28, k.steel, null, 3) + k.r(56, 68, 46, 46, '#2a3338', null, 4) + mono(k, 79, 95, 'MCU', { a: 'middle', f: '#cfdfe2', s: 11, b: 800 });
    for (var j = 0; j < 6; j++) b += k.r(136, 46 + j * 16, 10, 9, k.gold, null, 2);
    b += mono(k, 132, 54, 'D7', { a: 'end', f: '#fff6d8', s: 10 }) + mono(k, 132, 134, 'GND', { a: 'end', f: '#fff6d8', s: 10 });
    /* breadboard & components */
    b += k.r(198, 40, 148, 108, '#f6f2e8', null, 8);
    if (w > .02) {
      b += k.g(k.p('M146 50H222V76', 'none', k.red, 3) + k.p('M146 130H314V104', 'none', k.ink, 3) + k.p('M264 76H296', 'none', k.ink, 2.4), { o: w });
      /* LED body + glow */
      if (lit) b += k.g(k.c(306, 76, 22, k.sun, 0), { o: .35 * b2 });
      b += k.g(k.p('M296 86V68A10 10 0 0 1 316 68V86Z', lit ? '#e85d3f' : '#c99387', null) + k.l(302, 86, 302, 104, k.ink, 2) + k.l(310, 86, 310, 104, k.ink, 2) + k.glass('M296 86V68A10 10 0 0 1 316 68V86Z', 2), { o: w });
    }
    if (r > .02) b += k.g(k.r(224, 68, 40, 16, '#d9c095', null, 5) + k.r(232, 68, 4, 16, '#c4513a', 0) + k.r(240, 68, 4, 16, '#24434b', 0) + k.r(248, 68, 4, 16, '#b06a2c', 0) + mono(k, 244, 104, '300 Ω', { a: 'middle', s: 11.5, b: 800, f: k.red }), { o: r });
    /* timing wave & code bar */
    b += k.r(14, 164, 332, 56, '#20343d', null, 8);
    if (b2 < .5) b += mono(k, 26, 186, i === 0 ? 'pin = D7  # 5 V output' : i === 1 ? 'D7 -> LED -> GND  (closed loop)' : 'I = (5 - 2) / 300 = 0.01 A (10 mA)', { f: '#fff6d8', s: 12 }) + tx(k, 180, 208, i === 0 ? W('pins switch between 0 V and 5 V', 'الأرجل تتبدّل بين 0 و5 فولت') : i === 1 ? W('current flows round a closed loop', 'يسري التيار في حلقة مغلقة') : W('the resistor limits current safely', 'المقاومة تحدّ التيار بأمان'), { f: '#9fc0c6', s: 11.5 });
    else b += k.p('M28 206H68V178H128V206H188V178H248V206H308', 'none', k.sun, 3) + mono(k, 98, 174, 'ON 0.5s', { a: 'middle', f: '#fff6d8', s: 10.5 }) + mono(k, 158, 216, 'OFF 0.5s', { a: 'middle', f: '#9fc0c6', s: 10.5 }) + mono(k, 316, 196, '1 s', { a: 'start', f: k.sun, s: 11.5, b: 800 });
    return b + tx(k, 180, 20, [W('a small computer with electric pins', 'حاسوب صغير بأرجل كهربائية'), W('wire a loop from pin to ground', 'وصّل حلقة من الرجل إلى الأرضي'), W('add a resistor so the LED survives', 'أضف مقاومة ليَسلم المصباح'), W('a repeating pulse: 0.5 s on, 0.5 s off', 'نبضة متكرّرة: 0.5 ث إضاءة و0.5 إطفاء')][i], { s: 13 });
  } });

  /* soil sensor -> code decision -> pump motor */
  add('senseact', { h: 232, draw: function (t, k) {
    var i = Math.round(t), moist = k.key(t, [280, 280, 280, 620]), pump = moist < 400 && i >= 2, b = k.bg('#eef0ea', 232);
    /* pot + soil + sensor probe */
    b += k.r(18, 118, 92, 62, k.clay, null, 6) + k.r(24, 120, 80, 18, k.mix(k.soil, '#3d281a', k.f(moist, 280, 620)), 0, 4) + k.plant(56, 120, .82, { h: 72, nofl: 1 }) + k.r(78, 96, 12, 52, '#3d6370', null, 3) + k.l(81, 148, 81, 166, k.gold, 2.4) + k.l(87, 148, 87, 166, k.gold, 2.4);
    b += k.r(16, 188, 96, 30, k.white, null, 6) + tx(k, 64, 201, W('reading', 'القراءة'), { s: 10.5 }) + mono(k, 64, 214, String(Math.round(moist)), { a: 'middle', s: 13, b: 800, f: moist < 400 ? k.red : k.leaf });
    /* controller box */
    b += k.a(110, 124, 136, 124, k.ink, 3) + k.r(140, 74, 102, 100, '#20343d', null, 8) + tx(k, 191, 93, W('DECIDE', 'القرار'), { f: k.sun, s: 11.5 }) + mono(k, 148, 114, 'if m < 400:', { f: '#fff6d8', s: 11 }) + mono(k, 154, 131, 'pump = ON', { f: pump ? '#9cc27a' : '#8fa9b0', s: 11 }) + mono(k, 148, 148, 'else:', { f: '#fff6d8', s: 11 }) + mono(k, 154, 164, 'pump = OFF', { f: !pump && i >= 3 ? '#9cc27a' : '#8fa9b0', s: 11 });
    /* pump & water tube */
    b += k.a(244, 124, 268, 124, pump ? k.leaf : k.ink, 3) + k.r(272, 94, 72, 58, pump ? '#5f8f3e' : k.steel, null, 10) + tx(k, 308, 120, W('PUMP', 'المضخّة'), { f: pump ? k.white : k.ink, s: 12 }) + tx(k, 308, 138, pump ? W('ON', 'تعمل') : W('OFF', 'متوقّفة'), { f: pump ? k.sun : k.ink, s: 12 });
    if (pump) b += k.p('M308 94V38H66V86', 'none', k.blue, 3.6, ' stroke-dasharray="7 5"') + k.drop(66, 98, 6, k.blue);
    return b + tx(k, 180, 22, [W('1. Sense: dry soil reads 280', '1. استشعار: التربة الجافّة تقرأ 280'), W('2. Decide: 280 is below 400', '2. قرار: 280 أقلّ من 400'), W('3. Act: the pump waters the soil', '3. فعل: تسقي المضخّة التربة'), W('4. Loop: 620 is damp, so pump stops', '4. تكرار: 620 رطبة فتتوقّف المضخّة')][i], { s: 13 });
  } });

  /* L-bracket unfolded into front, plan and side orthographic views with mm dimensions */
  add('ortho', { h: 236, draw: function (t, k) {
    var i = Math.round(t), v1 = k.on(t, 1), v2 = k.on(t, 2), dm = k.on(t, 3), b = k.bg('#f1eee5', 236);
    /* 3D isometric bracket on left */
    var iso = k.p('M34 148L94 176L134 152L74 124Z', '#b8c5c8') + k.p('M34 148V88L50 78V122L94 144L94 176Z', '#8fa5ab') + k.p('M94 176V144L134 120V152Z', '#6c848b') + k.p('M34 88L50 78L90 98L74 108Z', '#d6e0e2') + k.p('M50 78L90 98V126L50 106Z', '#a4b4b8') + k.p('M50 122L90 102L134 120L94 144Z', '#c9d4d6');
    b += k.g(iso + tx(k, 84, 198, W('3D object', 'الجسم ثلاثي الأبعاد'), { s: 12 }), {});
    /* orthographic panel on right */
    b += k.r(156, 28, 192, 192, k.white, null, 8);
    /* Front view (bottom-left of panel): 60 wide x 50 high, step 15 */
    var fx = 176, fy = 128;
    if (v1 > .02) b += k.g(k.p('M' + fx + ' ' + fy + 'h18v42h54v18h-72Z', '#9eb5bc') + tx(k, fx + 36, fy + 76, W('front', 'أمامي'), { s: 11 }), { o: v1 });
    /* Plan view (top-left, aligned above front): 60 wide x 40 deep */
    var py = 52;
    if (v2 > .02) b += k.g(k.r(fx, py, 72, 48, '#b9cbd0', null, 0) + k.l(fx + 18, py, fx + 18, py + 48, k.ink, 1.8) + tx(k, fx + 36, py - 8, W('plan (top)', 'علوي'), { s: 11 }) + k.l(fx, py + 48, fx, fy, k.stone, 1.2, '3 3') + k.l(fx + 72, py + 48, fx + 72, fy, k.stone, 1.2, '3 3'), { o: v2 });
    /* Side view (bottom-right, aligned beside front): 40 deep x 50 high */
    var sx = 276;
    if (v2 > .02) b += k.g(k.r(sx, fy, 48, 60, '#8ba2a8', null, 0) + k.l(sx, fy + 42, sx + 48, fy + 42, k.ink, 1.8) + tx(k, sx + 24, fy + 76, W('side', 'جانبي'), { s: 11 }) + k.l(fx + 72, fy, sx, fy, k.stone, 1.2, '3 3') + k.l(fx + 72, fy + 60, sx, fy + 60, k.stone, 1.2, '3 3'), { o: v2 });
    /* Dimensions in mm */
    if (dm > .02) b += k.g(k.l(fx, fy - 9, fx + 72, fy - 9, k.red, 1.6) + mono(k, fx + 36, fy - 12, '60 mm', { a: 'middle', f: k.red, s: 10.5, b: 800 }) + k.l(sx + 56, fy, sx + 56, fy + 60, k.red, 1.6) + mono(k, sx + 59, fy + 34, '50', { f: k.red, s: 10.5, b: 800 }) + k.l(fx + 80, py, fx + 80, py + 48, k.red, 1.6) + mono(k, fx + 84, py + 28, '40', { f: k.red, s: 10.5, b: 800 }), { o: dm });
    return b + tx(k, 180, 18, [W('one shape, hard to measure in 3D', 'شكل واحد يصعب قياسه مجسّمًا'), W('front view: true width and height', 'المسقط الأمامي: العرض والارتفاع'), W('plan and side align on shared lines', 'العلوي والجانبي على خطوط محاذاة'), W('add millimetres so anyone can build it', 'أضف المليمترات ليبنيه أيّ صانع')][i], { s: 12.5 });
  } });

  /* 3-4-5 triangular truss under 16 kN load: exact 8 kN supports, 10 kN compression, 6 kN tension */
  add('trussf', { h: 232, draw: function (t, k) {
    var i = Math.round(t), ld = k.on(t, 1), fm = k.on(t, 2), nm = k.on(t, 3), b = k.bg('#eef0ea', 232);
    var A1 = [72, 174], B1 = [288, 174], C1 = [180, 70]; /* span 6 m, height 4 m -> 3-4-5 */
    b += k.r(0, 188, 360, 44, k.stone, 0) + k.p('M58 188L72 174L86 188Z', k.wood) + k.p('M274 188L288 174L302 188Z', k.wood);
    /* members: red compression on rafters, blue tension on bottom tie */
    var rc = fm > .5 ? k.red : '#5b727a', tc = fm > .5 ? k.blue : '#5b727a';
    b += k.l(A1[0], A1[1], C1[0], C1[1], rc, 9) + k.l(B1[0], B1[1], C1[0], C1[1], rc, 9) + k.l(A1[0], A1[1], B1[0], B1[1], tc, 9);
    [A1, B1, C1].forEach(function (p) { b += k.c(p[0], p[1], 7, k.gold); });
    /* applied load & support reactions */
    if (ld > .02) b += k.g(k.a(180, 20, 180, 58, k.red, 5) + k.t(224, 38, W('16 kN', '16 كن'), { f: k.red, s: 14 }) + k.a(72, 222, 72, 192, k.leaf, 4) + k.t(38, 212, W('8 kN', '8 كن'), { f: k.leaf, s: 13 }) + k.a(288, 222, 288, 192, k.leaf, 4) + k.t(322, 212, W('8 kN', '8 كن'), { f: k.leaf, s: 13 }), { o: ld });
    if (fm > .02) b += k.g(k.t(102, 108, W('compression', 'ضغط'), { f: k.red, s: 12 }) + k.t(258, 108, W('compression', 'ضغط'), { f: k.red, s: 12 }) + k.t(180, 162, W('tension (pulled)', 'شدّ (ممدود)'), { f: k.blue, s: 12 }), { o: fm });
    if (nm > .02) b += k.g(k.r(14, 42, 92, 40, k.white, null, 7) + tx(k, 60, 58, W('rafters', 'المائلان'), { s: 11 }) + tx(k, 60, 74, W('10 kN each', '10 كن لكلٍّ'), { f: k.red, s: 12 }) + k.r(254, 42, 92, 40, k.white, null, 7) + tx(k, 300, 58, W('bottom tie', 'السفلي'), { s: 11 }) + tx(k, 300, 74, W('6 kN pull', '6 كن شدّ'), { f: k.blue, s: 12 }), { o: nm });
    return b + tx(k, 180, 16, [W('a 3-4-5 triangle: 6 m wide, 4 m tall', 'مثلّث 3-4-5: عرضه 6 م وارتفاعه 4 م'), W('each support carries half: 8 kN', 'يحمل كل مسند النصف: 8 كن'), W('top bars squash; bottom bar stretches', 'العلويان ينضغطان والسفلي ينشدّ'), W('vertical 8 → rafter 10, tie 6', 'رأسي 8 ← مائل 10 وسفلي 6')][i], { s: 12.5 });
  } });

  /* qanat underground gravity tunnel + gravel/sand/charcoal bottle filter */
  add('qanat', { h: 232, draw: function (t, k) {
    var i = Math.round(t), fl = k.on(t, 1), sh = k.on(t, 2), bt = k.on(t, 3), b = k.bg(k.sky, 232);
    /* mountain to valley cross section */
    var q = k.p('M0 58L96 58L180 124L360 148V232H0Z', k.soil, 0) + k.p('M0 58L96 58L180 124L360 148L360 156L180 132L96 66L0 66Z', k.grass, 0);
    /* underground water table in mountain */
    q += k.p('M0 112Q56 108 106 130V172H0Z', k.deep, 0) + tx(k, 46, 148, W('aquifer', 'خزّان جوفي'), { f: k.white, s: 11 });
    /* gently sloping qanat tunnel from (84,142) to (296,154) */
    q += k.p('M84 136L296 148V158L84 146Z', '#3a2b20', 0);
    if (fl > .02) q += k.g(k.l(86, 143, 296, 155, k.sea, 5) + k.a(140, 146, 200, 149.5, k.white, 2.4) + k.plant(326, 148, .9, { h: 52, nofl: 1 }) + k.r(296, 148, 64, 10, k.blue, 0), { o: fl });
    /* vertical access shafts */
    if (sh > .02) q += k.g([84, 134, 184, 234].map(function (x, n) { var yt = [58, 88, 125, 136][n], yb = 136 + (x - 84) * 12 / 212; return k.r(x - 4, yt, 8, yb - yt, '#4e3c2f', 0) + k.r(x - 8, yt - 4, 16, 5, k.clay, null, 2); }).join('') + tx(k, 184, 44, W('vertical shafts for air and upkeep', 'آبار للتهوية والصيانة'), { s: 11.5 }), { o: sh });
    b += k.g(q, { o: 1 - bt });
    /* stop 3: bottle water filter */
    if (bt > .02) {
      var f = k.r(0, 0, 360, 232, '#eaf0ee', 0);
      f += k.r(110, 44, 88, 34, k.stone, 0) + k.r(110, 78, 88, 34, k.land, 0) + k.r(110, 112, 88, 34, '#3a3f42', 0) + k.r(134, 146, 40, 14, k.white, 0);
      f += k.glass('M110 38V146L134 166H174L198 146V38', 3) + k.drop(154, 184, 7, k.blue) + k.r(124, 198, 60, 22, k.sea, 0) + k.glass('M124 190V220H184V190', 2.4);
      f += tx(k, 214, 65, W('gravel: twigs', 'حصى: شوائب كبيرة'), { a: 'l', s: 12 }) + tx(k, 214, 99, W('sand: fine silt', 'رمل: طمي دقيق'), { a: 'l', s: 12 }) + tx(k, 214, 133, W('charcoal: odour', 'فحم: روائح'), { a: 'l', s: 12 }) + tx(k, 214, 208, W('still boil to kill microbes', 'ما زال يحتاج غليًا للميكروبات'), { a: 'l', s: 11.5, f: k.red });
      b += k.g(f, { o: bt });
    }
    return b + tx(k, 180, 18, [W('groundwater sits higher in the hills', 'الماء الجوفي أعلى في التلال'), W('gravity carries it for kilometres, with no pump', 'تنقله الجاذبية كيلومترات بلا مضخّة'), W('underground: almost none evaporates', 'تحت الأرض لا يكاد يتبخّر'), W('a layered filter clears dirt, not germs', 'المرشّح يزيل العوالق لا الجراثيم')][i], { s: 12.5 });
  } });

  /* turning coil in magnet -> AC voltage; wind/hydro/steam turbines vs silent solar panel */
  add('turbines', { live: true, h: 232, draw: function (t, k, o, clk) {
    var i = Math.round(t), sp = k.on(t, 1), srcs = k.on(t, 2), pv = k.on(t, 3), ang = (clk || 0) * (sp > .3 ? 2.4 : 0), b = k.bg('#edf0ea', 232);
    /* magnet poles + spinning coil */
    var gen = k.r(30, 56, 48, 92, k.red, null, 6) + tx(k, 54, 108, 'N', { f: k.white, s: 20 }) + k.r(202, 56, 48, 92, k.blue, null, 6) + tx(k, 226, 108, 'S', { f: k.white, s: 20 });
    var rx = 44 * Math.cos(ang);
    gen += k.p('M' + (140 - rx) + ' 74L' + (140 + rx) + ' 74L' + (140 + rx) + ' 130L' + (140 - rx) + ' 130Z', 'none', k.gold, 5) + k.l(140, 130, 140, 168, k.ink, 3) + k.c(140, 102, 5, k.ink, 0);
    /* voltmeter */
    var v = Math.sin(ang) * (sp > .3 ? 24 : 0);
    gen += k.r(266, 60, 80, 84, k.white, null, 8) + tx(k, 306, 80, W('voltage', 'الجهد'), { s: 11.5 }) + mono(k, 306, 114, (v >= 0 ? '+' : '') + Math.round(v) + ' V', { a: 'middle', s: 17, b: 800, f: sp > .3 ? k.leaf : k.stone });
    b += k.g(gen, { o: 1 - Math.max(srcs, pv) });
    if (srcs > .02 && pv < .98) {
      var cards = [[W('Wind', 'الرياح'), k.sky, W('air pushes blades', 'الهواء يدير الشفرات')], [W('Hydro', 'المياه'), k.sea, W('falling water turns', 'الماء الساقط يدير')], [W('Steam', 'البخار'), '#e8c4a6', W('heat boils water', 'الحرارة تغلي الماء')]];
      b += k.g(cards.map(function (q, n) { var x = 14 + n * 114; return k.r(x, 42, 104, 136, q[1], null, 10) + tx(k, x + 52, 68, q[0], { s: 14 }) + k.g(k.p('M0 -24L6 -4L-6 -4Z M0 24L6 4L-6 4Z M-24 0L-4 6L-4 -6Z M24 0L4 6L4 -6Z', k.white, null), { x: x + 52, y: 110, r: (clk || 0) * 60 }) + k.c(x + 52, 110, 6, k.ink, 0) + tx(k, x + 52, 162, q[2], { s: 10.5 }); }).join('') + tx(k, 180, 206, W('All three turn the same kind of generator', 'الثلاثة كلّها تدير المولّد نفسه'), { s: 12.5, f: k.red }), { o: srcs * (1 - pv) });
    }
    if (pv > .02) {
      b += k.g(k.sunny(74, 64, 22) + [0, 1, 2].map(function (n) { return k.a(102 + n * 18, 72 + n * 10, 146 + n * 18, 106 + n * 10, k.gold, 3); }).join('') + k.p('M132 146L176 92L318 92L274 146Z', '#274d70') + k.l(180, 92, 136, 146, '#90b8d8', 1.4) + k.l(226, 92, 182, 146, '#90b8d8', 1.4) + k.l(272, 92, 228, 146, '#90b8d8', 1.4) + k.l(154, 119, 296, 119, '#90b8d8', 1.4) + tx(k, 225, 178, W('solar cell: sunlight frees electrons directly', 'الخلية الشمسية: الضوء يحرّر الإلكترونات مباشرة'), { s: 12 }) + tx(k, 225, 202, W('no moving parts at all', 'بلا أيّ أجزاء متحرّكة'), { s: 12.5, f: k.leaf }), { o: pv });
    }
    return b + tx(k, 180, 20, [W('a coil at rest: 0 volts', 'ملفّ ساكن: 0 فولت'), W('spin the coil in the magnet: electricity flows', 'أدر الملفّ في المغناطيس فيسري التيار'), W('most power stations turn turbines', 'معظم المحطّات تدير التوربينات'), W('solar panels skip the turbine', 'الألواح الشمسية تستغني عن التوربين')][i], { s: 12.5 });
  } });

  /* top-down line-following robot with 2 sensors and 2 independent wheels */
  add('linebot', { h: 232, draw: function (t, k) {
    var i = Math.round(t), poses = [[104, 132, 0, 1, 1, 0, 0], [164, 122, -14, 0, 1, 1, 0], [218, 106, -34, 1, 1, 0, 0], [268, 94, 16, 1, 0, 0, 1]], p = poses[i], b = k.bg('#f2eee3', 232);
    /* curved black track */
    b += k.p('M24 132H144Q200 132 232 98T340 108', 'none', '#23282b', 16);
    /* robot body rotated at pose */
    var lS = p[5], rS = p[6], lW = p[3], rW = p[4];
    var bot = k.r(-24, -18, 48, 36, k.sun, null, 8) + k.r(-18, -24, 18, 7, lW ? k.leaf : k.red, null, 2) + k.r(-18, 17, 18, 7, rW ? k.leaf : k.red, null, 2) + k.c(24, -10, 5, lS ? k.red : k.white) + k.c(24, 10, 5, rS ? k.red : k.white);
    b += k.g(bot, { x: p[0], y: p[1], r: p[2] });
    /* dashboard readout */
    b += k.r(14, 168, 332, 52, k.white, null, 8);
    b += tx(k, 86, 188, W('left sensor', 'الحسّاس الأيسر'), { s: 11 }) + tx(k, 86, 208, lS ? W('DARK (line)', 'داكن (الخط)') : W('white', 'أبيض'), { f: lS ? k.red : k.ink, s: 12 });
    b += tx(k, 180, 188, W('motors L / R', 'المحركان يسار/يمين'), { s: 11 }) + mono(k, 180, 208, (lW ? 'ON' : 'STOP') + ' / ' + (rW ? 'ON' : 'STOP'), { a: 'middle', s: 12.5, b: 800, f: k.blue });
    b += tx(k, 274, 188, W('right sensor', 'الحسّاس الأيمن'), { s: 11 }) + tx(k, 274, 208, rS ? W('DARK (line)', 'داكن (الخط)') : W('white', 'أبيض'), { f: rS ? k.red : k.ink, s: 12 });
    return b + tx(k, 180, 22, [W('the line is between the sensors: drive straight on', 'على جانبي الخطّ: المحركان يدفعان للأمام'), W('left sensor sees the line: stop the left wheel, turn left', 'الأيسر يرى الخطّ: يقف اليسار فينعطف يسارًا'), W('back on the line: both motors run again', 'عاد إلى المسار: يعمل المحركان معًا'), W('right sensor sees the line: stop the right wheel, turn right', 'الأيمن يرى الخطّ: يقف اليمين فينعطف يمينًا')][i], { s: 12 });
  } });

  /* safety factor: working load vs breaking load under real gusts and flaws */
  add('sfact', { h: 232, draw: function (t, k) {
    var i = Math.round(t), sf = k.key(t, [1, 1, 3, 3]), load = k.key(t, [6, 8.2, 6, 8.2]), cap = 6 * sf, snap = load > cap, b = k.bg('#efe9db', 232);
    /* cable + hanging block */
    b += k.r(44, 34, 96, 12, k.wood, null, 3);
    if (!snap) b += k.l(92, 46, 92, 134, k.steel, 3 + sf * 2) + k.r(60, 134, 64, 48, k.clay, null, 6) + tx(k, 92, 162, J(N(load, 1), W(' kN', ' كن')), { f: k.white, s: 14 });
    else b += k.l(92, 46, 92, 86, k.red, 4) + k.l(92, 108, 92, 152, k.red, 4) + k.r(60, 152, 64, 48, k.red, null, 6) + tx(k, 92, 180, W('SNAPPED', 'انقطع'), { f: k.white, s: 13 });
    /* strength gauge on right */
    var gx = 178, gw = 160, X = function (v) { return gx + v / 20 * gw; };
    b += k.r(gx, 52, gw, 120, k.white, null, 8) + tx(k, gx + 80, 72, W('load vs breaking strength', 'الحمل مقابل حدّ الكسر'), { s: 11.5 });
    b += k.r(gx + 10, 88, Math.min(gw - 20, cap / 20 * (gw - 20)), 22, '#dcebd0', null, 4) + tx(k, gx + (cap > 11 ? 14 : 18 + cap * 7), 103, J(W('breaks: ', 'الكسر: '), J(N(cap, 0), W(' kN', ' كن'))), { a: 'l', s: 11 });
    b += k.r(gx + 10, 122, Math.min(gw - 20, load / 20 * (gw - 20)), 22, snap ? k.red : k.blue, null, 4) + tx(k, gx + 18 + load * 7, 137, J(W('load: ', 'الحمل: '), J(N(load, 1), W(' kN', ' كن'))), { a: 'l', s: 11 });
    b += k.r(gx, 182, gw, 34, snap ? '#f2b9a4' : '#dcebd0', null, 8) + tx(k, gx + 80, 204, J(W('Safety factor = ', 'معامل الأمان = '), N(sf, 0)), { f: snap ? k.red : k.leaf, s: 14 });
    return b + tx(k, 180, 20, [W('SF = 1: just enough on a calm day', 'معامل أمان 1: يكفي في يوم هادئ فقط'), W('one strong gust pulls with more than 6 kN: it snaps', 'هبّة ريح قوية تتجاوز 6 كن فينقطع'), W('SF = 3: built to hold 18 kN for a 6 kN job', 'معامل 3: يتحمّل 18 كن لعمل قدره 6 كن'), W('now the same 8.2 kN gust does no harm', 'الآن الهبّة نفسها 8.2 كن آمنة بسهولة')][i], { s: 12.5 });
  } });

  /* turning a vague wish into a measurable design brief */
  add('brief', { h: 232, draw: function (t, k) {
    var i = Math.round(t), m1 = k.on(t, 1), m2 = k.on(t, 2), m3 = k.on(t, 3), b = k.bg('#ebe7dc', 232);
    var rows = [
      [W('Who?', 'لمن؟'), W('“Anyone”', '«لأيّ أحد»'), W('School gardener, 1 hand free', 'بستاني المدرسة بيد واحدة')],
      [W('Load', 'الحمل'), W('“Strong”', '«قويّ»'), W('Holds 15 kg without bending', 'يحمل 15 كغ بلا انحناء')],
      [W('Mass', 'الوزن'), W('“Light”', '«خفيف»'), W('Total mass under 1.2 kg', 'الكتلة الكلّية أقلّ من 1.2 كغ')],
      [W('Cost', 'الكلفة'), W('“Cheap”', '«رخيص»'), W('Parts under $25 total', 'قطع بأقلّ من 25 دولارًا')]
    ];
    b += tx(k, 180, 22, [W('a vague wish cannot be tested', 'الأمنية الغامضة لا تُختبر'), W('replace adjectives with numbers', 'استبدل الصفات بأرقام'), W('add limits on weight and cost', 'أضف حدود الوزن والكلفة'), W('now a test gives a clear pass or fail', 'الآن يعطي الاختبار نجاحًا أو فشلًا واضحًا')][i], { s: 12.5 });
    rows.forEach(function (q, n) {
      var y = 38 + n * 44, good = (n < 2 && m1 > .4) || (n >= 2 && m2 > .4);
      b += k.r(14, y, 64, 36, '#d9e3e6', null, 7) + tx(k, 46, y + 22, q[0], { s: 12 });
      b += k.r(84, y, 224, 36, good ? '#dcebd0' : '#f5d3c5', null, 7) + tx(k, 196, y + 22, good ? q[2] : q[1], { s: 12, f: good ? k.ink : k.red });
      if (m3 > .02) b += k.g(k.r(314, y, 32, 36, '#dcebd0', null, 7) + tick(k, 330, y + 18, 1, 1.1), { o: m3 });
    });
    return b;
  } });

  /* failure chain: Hyatt hanger doubling load + layered defences */
  add('failtree', { h: 232, draw: function (t, k) {
    var i = Math.round(t), bad = k.on(t, 1), ch = k.on(t, 2), fix = k.on(t, 3), b = k.bg('#efe9db', 232);
    /* stop 0-1: single rod (1x load per nut) vs offset rods (2x load on top nut) */
    if (ch < .98) {
      var g = k.r(26, 76, 128, 16, k.steel, null, 3) + k.r(26, 146, 128, 16, k.steel, null, 3) + k.l(90, 34, 90, 174, k.ink, 4) + k.r(82, 92, 16, 8, k.gold, null, 2) + k.r(82, 162, 16, 8, k.gold, null, 2) + tx(k, 90, 198, W('1 rod: 100 kN each', 'قضيب واحد: 100 كن لكلّ'), { s: 11.5, f: k.leaf });
      g += k.g(k.r(206, 76, 128, 16, k.steel, null, 3) + k.r(206, 146, 128, 16, k.steel, null, 3) + k.l(252, 34, 252, 102, k.ink, 4) + k.l(292, 74, 292, 174, k.ink, 4) + k.r(244, 92, 16, 8, k.red, null, 2) + k.r(284, 162, 16, 8, k.gold, null, 2) + tx(k, 270, 198, W('offset: 200 kN on top nut', 'إزاحة: 200 كن على العليا'), { s: 11.5, f: k.red }), { o: bad });
      b += k.g(g, { o: 1 - ch });
    }
    /* stop 2-3: 3 defence slices lining up vs blocking the failure */
    if (ch > .02) {
      var sl = [W('design check', 'فحص التصميم'), W('warning heard', 'سماع التحذير'), W('stop-work rule', 'قاعدة الإيقاف')], hY = fix > .5 ? [72, 146, 72] : [112, 112, 112], g2 = '';
      sl.forEach(function (nm, n) { var x = 58 + n * 102; g2 += k.r(x, 48, 34, 134, '#d9c598', null, 6) + k.c(x + 17, hY[n], 13, '#efe9db', 0) + tx(k, x + 17, 202, nm, { s: 11 }); });
      g2 += fix > .5 ? k.a(16, 112, 156, 112, k.leaf, 4.5) + tx(k, 240, 122, W('stopped before harm', 'توقّف قبل الضرر'), { f: k.leaf, s: 13 }) : k.a(16, 112, 344, 112, k.red, 4.5) + tx(k, 316, 94, W('disaster', 'كارثة'), { f: k.red, s: 13 });
      b += k.g(g2, { o: ch });
    }
    return b + tx(k, 180, 22, [W('original plan: each nut holds one floor', 'الأصل: كل صامولة تحمل طابقًا'), W('a small change doubled the load on one nut', 'تعديل صغير ضاعف الحمل على صامولة'), W('failures happen when every guard has a hole', 'تقع الكوارث حين تصطفّ الثغرات'), W('investigate honestly to close the holes', 'التحقيق الأمين يغلق الثغرات')][i], { s: 12 });
  } });

  /* PID control response curve: target line vs open-loop vs P-only oscillation vs PID settling */
  add('pidctrl', { h: 236, draw: function (t, k) {
    var i = Math.round(t), a = axes(k, 42, 30, 296, 160, [0, 10, 0, 140]), b = k.bg('#eef0ea', 236) + a.box;
    b += a.line(function () { return 100; }, 0, 10, k.leaf, 2.2, '6 5') + tx(k, 36, a.Y(100) + 4, '100', { a: 'r', s: 11 }) + tx(k, 36, a.Y(0) + 4, '0', { a: 'r', s: 11 }) + tx(k, 190, 212, W('time (seconds)', 'الزمن (ثوانٍ)'), { s: 11.5 });
    var open = function (x) { return 74 * (1 - Math.exp(-x * .5)); };
    var pOnly = function (x) { return 92 * (1 - Math.exp(-x * .35) * Math.cos(x * 1.9)); };
    var pid = function (x) { return 100 * (1 - Math.exp(-x * .95) * (Math.cos(x * 1.1) + .35 * Math.sin(x * 1.1))); };
    if (i === 0) b += a.line(open, 0, 10, k.steel, 3.6) + tx(k, 264, a.Y(64), W('no sensor: stops short', 'بلا حسّاس: يقصّر'), { s: 11.5, f: k.red });
    if (i >= 1) b += k.g(a.line(pOnly, 0, 10, k.red, i === 1 ? 3.6 : 2, i === 1 ? '' : '4 4'), { o: i === 1 ? 1 : .45 });
    if (i === 1) b += tx(k, 232, a.Y(126), W('P only: overshoots, leaves gap', 'تناسبي فقط: يتجاوز ويبقي فرقًا'), { s: 11, f: k.red });
    if (i >= 2) b += a.line(pid, 0, 10, k.blue, 3.6) + tx(k, 240, a.Y(112), i === 2 ? W('I closes the gap; D damps swings', 'التكامل يغلق الفرق والتفاضل يهدّئ') : W('settled cleanly on target', 'استقرّ بدقّة على الهدف'), { s: 11, f: k.blue });
    return b + tx(k, 180, 18, [W('open loop: blind to disturbance', 'حلقة مفتوحة: لا ترى الاضطراب'), W('proportional push: reacts to present error', 'التحكم التناسبي: يستجيب للخطأ الحالي'), W('add integral (past) and derivative (trend)', 'أضف التكامل (الماضي) والتفاضل (الاتّجاه)'), W('PID holds steady even if load changes', 'يثبت PID حتى لو تغيّر الحمل')][i], { s: 12 });
  } });

  /* major engineering project: weighted decision matrix + iterative milestones */
  add('engproj', { h: 236, draw: function (t, k) {
    var i = Math.round(t), d = k.on(t, 1), m = k.on(t, 2), z = k.on(t, 3), b = k.bg('#ebe7dc', 236);
    var st = [W('1. The need', '1. الحاجة'), W('2. Compare', '2. المقارنة'), W('3. Build, test', '3. بناء واختبار'), W('4. Improve', '4. التحسين')];
    st.forEach(function (nm, n) { var x = side(10 + n * 86, 80), on = i >= n; b += k.r(x, 34, 80, 32, on ? k.sun : k.white, null, 7) + tx(k, x + 40, 54, nm, { s: 11 }); });
    if (d < .98) b += k.g(k.r(24, 86, 312, 126, k.white, null, 10) + tx(k, 180, 114, W('Start with real people, not a gadget', 'ابدأ بمستعملين حقيقيين لا بقطعة جذّابة'), { s: 13.5, f: k.red }) + tx(k, 180, 144, W('Example: shaded rainwater collector for a garden', 'مثال: جامع مطر مظلّل لحديقة'), { s: 12 }) + tx(k, 180, 174, W('Goal: 50 L from one rainfall, under $40, a clean screen', 'الهدف: 50 لترًا، أقلّ من 40 دولارًا، مصفاة نظيفة'), { s: 11.5 }), { o: 1 - d });
    if (d > .02 && m < .98) {
      var rows = [[W('Criterion (weight)', 'المعيار (الوزن)'), W('Idea A', 'فكرة أ'), W('Idea B', 'فكرة ب')], [W('Reliability (×3)', 'الموثوقية (×3)'), W('4 → 12', '4 ← 12'), W('2 → 6', '2 ← 6')], [W('Cost (×2)', 'الكلفة (×2)'), W('3 → 6', '3 ← 6'), W('5 → 10', '5 ← 10')], [W('Easy upkeep (×1)', 'سهولة الصيانة (×1)'), W('5 → 5', '5 ← 5'), W('4 → 4', '4 ← 4')], [W('Total', 'المجموع'), '23', '20']];
      var g = k.r(20, 80, 320, 140, k.white, null, 8);
      rows.forEach(function (q, n) { var y = 98 + n * 26; g += (n === 4 ? k.r(22, y - 16, 316, 24, '#dcebd0', 0, 4) : '') + tx(k, side(32), y, q[0], { a: B(), s: 11.5 }) + tx(k, side(232), y, q[1], { s: 12, f: n === 4 ? k.leaf : k.ink }) + tx(k, side(304), y, q[2], { s: 12 }); });
      b += k.g(g, { o: d * (1 - m) });
    }
    if (m > .02) {
      var g2 = k.r(side(18, 152), 84, 152, 128, '#f5d3c5', null, 8) + tx(k, side(94), 106, W('Prototype v1', 'نموذج ن1'), { f: k.red, s: 13 }) + tx(k, side(94), 132, W('caught 32 L', 'جمع 32 لترًا'), { s: 12 }) + tx(k, side(94), 154, W('mesh clogged fast', 'انسدّت المصفاة سريعًا'), { s: 11.5 }) + tx(k, side(94), 180, W('fix: angled screen', 'الإصلاح: مصفاة مائلة'), { s: 11.5, f: k.ink });
      g2 += k.g(go(k, 174, 190, 148, k.ink, 3) + k.r(side(194, 148), 84, 148, 128, '#dcebd0', null, 8) + tx(k, side(268), 106, W('Version v2', 'النسخة ن2'), { f: k.leaf, s: 13 }) + tx(k, side(268), 132, W('caught 54 L', 'جمع 54 لترًا'), { s: 12 }) + tx(k, side(268), 154, W('leaves slid off', 'انزلقت الأوراق عنها'), { s: 11.5 }) + tx(k, side(268), 180, W('cost: $34', 'الكلفة: 34 دولارًا'), { s: 12, f: k.leaf }), { o: z });
      b += k.g(g2, { o: m });
    }
    return b + tx(k, 180, 18, W('a major project is proved by its tests', 'المشروع الكبير يثبت باختباراته'), { s: 13 });
  } });

  /* engineering report anatomy: 6 structured sections so a stranger can repeat the build */
  add('engrep', { h: 232, draw: function (t, k) {
    var i = Math.round(t), b = k.bg('#ebe7dc', 232), sec = [
      [W('1. Summary', '1. الملخّص'), W('The goal, the main number and the answer, in 4 lines', 'الهدف والرقم الرئيس والحكم في 4 أسطر')],
      [W('2. Method & Parts', '2. الطريقة والقطع'), W('Sizes, circuit and tools, so others can repeat it', 'مقاسات ودائرة وأدوات ليعيدها غيرك')],
      [W('3. Results + Units', '3. النتائج بالوحدات'), W('14.2, 14.6, 14.4 N → mean 14.4 ± 0.2 N', '14.2، 14.6، 14.4 ن ← متوسّط 14.4 ± 0.2 ن')],
      [W('4. Limits & Next', '4. الحدود والتوصية'), W('The glue joint broke first; make the tab 5 mm wider', 'انفصل الغراء أوّلًا؛ وسّع اللسان 5 مم')]
    ];
    b += k.r(18, 32, 324, 188, k.white, null, 10);
    sec.forEach(function (q, n) {
      var y = 46 + n * 42, hot = n === i, done = n <= i;
      b += k.g(k.r(28, y, 304, 34, hot ? '#f7e3ae' : done ? '#eef3ea' : '#f4f2ec', null, 7) + tx(k, 40, y + 14, q[0], { a: 'l', s: 11.5, f: hot ? k.red : k.ink }) + tx(k, 40, y + 29, q[1], { a: 'l', s: 10.5 }), { o: done ? 1 : .35 });
    });
    return b + tx(k, 180, 18, [W('give the answer first; do not keep the reader waiting', 'ابدأ بالخلاصة لا بالتشويق'), W('write the method so a stranger can repeat it', 'اكتب الطريقة ليعيدها غريب'), W('every measurement needs its unit and its spread', 'كل قياس يحمل وحدته وتشتّته'), W('say what went wrong: that is how the next one gets better', 'الحدود الصادقة تحوّل الاختبار إلى تصميم أفضل')][i], { s: 12 });
  } });

  /* ---------- world (ages 12-18) ---------- */

  /* w7.future: keys of knowledge opening outward into four areas of service */
  add('sr_keys', { h: 232, draw: function (t, k) {
    var i = Math.round(t), a = k.on(t, 1), c = k.on(t, 2), z = k.on(t, 3), b = k.bg('#efe8d8', 232);
    var doors = [
      [W('Clean water', 'ماء نظيف'), k.blue, 22],
      [W('Healing', 'تداوٍ وعناية'), k.leaf, 106],
      [W('Teaching', 'تعليم ونفع'), k.gold, 190],
      [W('Building', 'بناء وإعمار'), k.clay, 274]
    ];
    b += k.r(0, 186, 360, 46, k.wood, 0);
    doors.forEach(function (q, n) {
      var open = k.f(t, 1 + n * .18, 1.8 + n * .18), x = q[2];
      b += k.p('M' + x + ' 186V86A32 32 0 0 1 ' + (x + 64) + ' 86V186Z', k.stone, null);
      b += k.p('M' + (x + 7) + ' 186V90A25 25 0 0 1 ' + (x + 57) + ' 90V186Z', q[1], 0);
      var dw = Math.max(4, 50 * (1 - open * .82));
      b += k.r(x + 7, 90, dw, 96, k.wood, null, 2);
      b += tx(k, x + 32, 208, q[0], { s: 11, f: k.white });
    });
    var ky = k.key(t, [44, 44, 62, 44]);
    b += k.g(k.c(142, ky, 11, k.gold, null) + k.c(142, ky, 4.5, '#efe8d8', 0) + k.r(152, ky - 3, 52, 6, k.gold, null, 2) + k.r(186, ky + 3, 5, 9, k.gold, null, 1) + k.r(196, ky + 3, 5, 6, k.gold, null, 1), { o: 1 - c * .3 });
    if (z > .02) b += k.g(k.r(40, 118, 280, 46, k.white, null, 9) + tx(k, 180, 138, W('Knowledge is a trust: use it to help people', 'العلم أمانة لنفع الناس'), { s: 11.5, f: k.ink }) + tx(k, 180, 155, W('for the sake of Allah', 'ابتغاء وجه الله'), { s: 11.5, f: k.leaf }), { o: z });
    return b + tx(k, 180, 20, [W('every skill you learned is a key', 'كل مهارة تعلّمتها مفتاح'), W('a key is not meant to sit in a box', 'لم يُصنع المفتاح ليبقى في صندوق'), W('use it for something people really need', 'استعمله في حاجات الناس الحقيقية'), W('ten years from now: what will you build?', 'بعد عشر سنوات: ماذا ستبني؟')][i], { s: 12.5 });
  } });

  /* w10.waqf: permanent endowment capital producing perpetual community benefit */
  add('sr_waqf', { h: 232, draw: function (t, k) {
    var i = Math.round(t), fl = k.on(t, 1), yr = k.on(t, 2), z = k.on(t, 3), b = k.bg('#f0eadb', 232);
    /* Top endowment asset: stone building + orchard */
    b += k.r(94, 34, 172, 54, k.stone, null, 8) + k.r(108, 46, 36, 30, k.wood, null, 3) + k.r(156, 46, 36, 30, k.wood, null, 3) + k.r(212, 48, 36, 26, k.grass, null, 6);
    b += tx(k, 180, 102, W('The waqf itself: kept whole, never sold', 'أصل الوقف (محفوظ لا يُباع)'), { s: 11.5, f: k.ink });
    /* Yield flowing down to three community institutions */
    var out = [[62, W('Hospital', 'مستشفى'), k.red], [180, W('School', 'مدرسة'), k.blue], [298, W('Fountain', 'سبيل ماء'), k.leaf]];
    if (fl > .02) {
      out.forEach(function (q) {
        b += k.g(k.a(180, 110, q[0], 144, k.gold, 3.2) + k.r(q[0] - 46, 148, 92, 40, q[2], null, 8) + tx(k, q[0], 172, q[1], { f: k.white, s: 12 }), { o: fl });
      });
    }
    if (yr > .02) b += k.g(k.r(34, 198, 292, 24, k.white, null, 7) + tx(k, 180, 214, z > .5 ? W('The asset stays; its income helps people every year', 'الأصل باقٍ، والريع السنوي يموّل النفع أجيالًا') : W('Year 1 → Year 50 → Year 300: still running', 'سنة 1 ← سنة 50 ← سنة 300: ما زال قائمًا'), { s: 11, f: k.leaf }), { o: yr });
    return b + tx(k, 180, 20, [W('give something lasting: it is never sold or spent', 'حبس الأصل فلا يُباع ولا يُنفق'), W('only the income it earns is spent on good works', 'ويُصرف ريعه المتجدّد في وجوه الخير'), W('so hospitals, schools and fountains ran for centuries', 'فبقيت المستشفيات والمدارس والسبل قرونًا'), W('ṣadaqah jāriyah: charity that keeps on giving', 'صدقة جارية يدوم نفعها عبر الأجيال')][i], { s: 12 });
  } });

  /* w11.source: primary source scroll under magnifying glass with four historical checks */
  add('sr_source', { h: 232, draw: function (t, k) {
    var i = Math.round(t), b = k.bg('#ece6d6', 232);
    /* Scroll in centre */
    b += k.r(122, 44, 116, 134, k.white, null, 6) + k.r(114, 38, 132, 12, k.wood, null, 5) + k.r(114, 174, 132, 12, k.wood, null, 5);
    [66, 84, 102, 120, 138, 156].forEach(function (y, n) { b += k.r(136, y, n % 2 ? 72 : 88, 5, '#9ab0b5', 0, 2); });
    /* Glass magnifier moving across scroll */
    var lx = k.key(t, [180, 152, 204, 180]), ly = k.key(t, [106, 84, 116, 136]);
    b += k.l(lx + 15, ly + 15, lx + 34, ly + 34, k.wood, 5) + k.glass('M' + (lx - 22) + ' ' + ly + 'a22 22 0 1 0 44 0a22 22 0 1 0 -44 0', 3);
    /* Four side cards */
    var qs = [
      [14, 48, W('1. Origin', '1. الأصل'), W('Who? When?', 'من؟ ومتى؟')],
      [252, 48, W('2. Purpose', '2. الغرض'), W('Why? For whom?', 'لماذا؟ ولمن؟')],
      [14, 124, W('3. Context', '3. السياق'), W('Events around it', 'ماذا جرى آنذاك؟')],
      [252, 124, W('4. Usefulness', '4. الفائدة'), W('Bias tells you too', 'التحيّز دليل')]
    ];
    qs.forEach(function (q, n) {
      var on = i >= n, hot = i === n;
      b += k.g(k.r(q[0], q[1], 94, 54, hot ? k.sun : k.white, null, 8) + tx(k, q[0] + 47, q[1] + 22, q[2], { s: 11.5, f: hot ? k.ink : k.blue }) + tx(k, q[0] + 47, q[1] + 40, q[3], { s: 10.5 }), { o: on ? 1 : .3 });
    });
    return b + tx(k, 180, 20, [W('before you read a source, find out who made it', 'لا تقرأ مصدرًا دون معرفة من صنعه ومتى'), W('ask who it was meant to persuade', 'اسأل من أراد صاحبه إقناعه ولماذا'), W('place it beside what you know of that time', 'ضعه بجانب ما تعرفه عن ذلك العصر'), W('even a biased source shows its maker’s view', 'حتى المصدر المتحيّز يكشف وجهة نظر صاحبه')][i], { s: 12 });
  } });

  /* w11.essay: wooden balance beam weighing causes instead of listing them */
  add('sr_weigh', { h: 232, draw: function (t, k) {
    var i = Math.round(t), s1 = k.on(t, 1), s2 = k.on(t, 2), s3 = k.on(t, 3), b = k.bg('#efe9db', 232);
    var tilt = k.key(t, [0, -10, -6, -12]);
    b += k.r(0, 198, 360, 34, k.stone, 0) + k.p('M156 198L180 128L204 198Z', k.wood, null);
    var beam = k.r(-118, -5, 236, 10, k.gold, null, 4) + k.c(0, 0, 7, k.ink, 0);
    /* Left pan: main structural cause */
    beam += k.l(-96, 5, -96, 46, k.ink, 2) + k.r(-134, 46, 76, 10, k.wood, null, 3);
    if (s1 > .02) beam += k.g(k.r(-124, 14, 56, 32, k.clay, null, 5) + tx(k, -96, 34, W('Main cause', 'السبب الرئيس'), { f: k.white, s: 10 }), { o: s1 });
    /* Right pan: contributing causes */
    beam += k.l(96, 5, 96, 46, k.ink, 2) + k.r(58, 46, 76, 10, k.wood, null, 3);
    if (s2 > .02) beam += k.g(k.r(64, 24, 30, 22, k.blue, null, 4) + k.r(98, 28, 30, 18, k.leaf, null, 4) + tx(k, 96, 69, W('other causes', 'أسباب مساعدة'), { s: 10.5 }), { o: s2 });
    b += k.g(beam, { x: 180, y: 124, r: tilt });
    if (s3 > .02) b += k.g(k.r(44, 40, 272, 34, '#dcebd0', null, 8) + tx(k, 180, 61, W('Verdict: A mattered most; B and C set it off', 'الحكم: السبب أ رئيس، عجّل به ب وج'), { s: 11, f: k.leaf }), { o: s3 });
    return b + tx(k, 180, 20, [W('“how far…?” asks you to weigh causes, not list them', 'سؤال «إلى أيّ حد» يطلب ميزانًا لا قائمة'), W('put the cause in the question on one side, with evidence', 'ضع السبب المطروح في كفّة بأدلّته'), W('weigh at least two other causes against it', 'وازن سببين آخرين على الأقلّ مقابله'), W('finish with a clear verdict and the reason for it', 'واختم بحكم واضح مسنود بالأدلّة')][i], { s: 12 });
  } });

  /* w11.geo: geography case study card (2015 Nepal earthquake: real figures, short vs long term) */
  add('sr_case', { h: 236, draw: function (t, k) {
    var i = Math.round(t), f1 = k.on(t, 1), f2 = k.on(t, 2), f3 = k.on(t, 3), b = k.bg('#ebe7dc', 236);
    b += k.r(16, 34, 328, 188, k.white, null, 10);
    /* Header band */
    b += k.r(24, 42, 312, 34, '#24434b', null, 7) + tx(k, 180, 63, W('Gorkha Earthquake, Nepal  |  25 April 2015  |  M 7.8', 'زلزال غورخا، نيبال | 25 أبريل 2015 | القوّة 7.8'), { f: k.white, s: 11 });
    /* Three columns lighting up */
    var cols = [
      [24, W('Primary', 'آثار مباشرة'), W('~9,000 deaths', 'نحو 9٬000 وفاة'), W('600,000+ homes', '+600 ألف منزل'), '#f5d3c5', f1],
      [132, W('Secondary', 'آثار ثانوية'), W('landslides', 'انهيارات أرضية'), W('blocked roads', 'انقطاع الطرق'), '#f7e3ae', f2],
      [240, W('Response', 'الاستجابة'), W('tents & water', 'خيام وماء فورًا'), W('safer codes', 'بناء مقاوم لاحقًا'), '#dcebd0', f3]
    ];
    cols.forEach(function (q) {
      b += k.g(k.r(q[0], 86, 96, 122, q[4], null, 8) + tx(k, q[0] + 48, 108, q[1], { s: 12, f: k.ink }) + tx(k, q[0] + 48, 142, q[2], { s: 10.5 }) + tx(k, q[0] + 48, 168, q[3], { s: 10.5 }), { o: Math.max(.22, q[5]) });
    });
    return b + tx(k, 180, 20, [W('name the place, date and scale first', 'اذكر المكان والتاريخ والمقدار أوّلًا'), W('add real figures for direct impacts', 'أضف أرقامًا حقيقية للآثار المباشرة'), W('then the effects that followed from those', 'افصل الآثار الثانوية المترتّبة عليها'), W('compare help in the first days with rebuilding later', 'وفرّق بين الإغاثة العاجلة وإعادة البناء الطويلة')][i], { s: 12 });
  } });

  /* w12.econ: elasticity slopes + market failure external cost gap + corrective tax */
  add('sr_econ', { h: 236, draw: function (t, k) {
    var i = Math.round(t), mf = k.on(t, 2), tx0 = k.on(t, 3), a = axes(k, 42, 34, 212, 162, [0, 10, 0, 10]), b = k.bg('#eef0ea', 236) + a.box;
    b += tx(k, 148, 216, W('Quantity (Q)', 'الكمّية (Q)'), { s: 11.5 }) + '<g transform="rotate(-90 22 115)">' + tx(k, 22, 115, W('Price (P)', 'السعر (P)'), { s: 11.5 }) + '</g>';
    /* Stops 0-1: Inelastic vs Elastic demand */
    if (mf < .98) {
      var g = a.line(function (x) { return 11 - 1.6 * x; }, 1.2, 6.2, k.red, 3.4) + tx(k, a.X(3.2), a.Y(8.4), W('inelastic', 'قليل المرونة'), { s: 11, f: k.red });
      if (i >= 1) g += a.line(function (x) { return 6.8 - .42 * x; }, 1, 9, k.blue, 3.4) + tx(k, a.X(7.4), a.Y(4.4), W('elastic', 'مرن'), { s: 11, f: k.blue });
      b += k.g(g, { o: 1 - mf });
    }
    /* Stops 2-3: Market failure MPC vs MSC */
    if (mf > .02) {
      var g2 = a.line(function (x) { return 9.2 - .8 * x; }, 1, 9, k.blue, 3) + tx(k, a.X(8.9), a.Y(3.1), 'MSB', { s: 10.5, f: k.blue });
      g2 += a.line(function (x) { return 1.2 + .8 * x; }, 1, 9, k.stone, 3) + tx(k, a.X(8.8), a.Y(6.6), 'MPC', { s: 10.5 });
      g2 += a.line(function (x) { return 3.2 + .8 * x; }, 1, 7.6, k.red, 3.4) + tx(k, a.X(6.4), a.Y(9.2), 'MSC', { s: 10.5, f: k.red });
      /* Market eq (5, 5.2) vs Social optimum (3.75, 6.2) */
      g2 += k.c(a.X(5), a.Y(5.2), 4.5, k.ink, 0) + k.c(a.X(3.75), a.Y(6.2), 4.5, k.leaf, 0);
      if (tx0 > .02) g2 += k.g(k.a(a.X(5), a.Y(5.2) - 4, a.X(5), a.Y(7.2) + 4, k.leaf, 3) + tx(k, a.X(7.4), a.Y(5.2), W('tax or rule', 'ضريبة أو تنظيم'), { s: 10.5, f: k.leaf }), { o: tx0 });
      b += k.g(g2, { o: mf });
    }
    /* Right note box */
    b += k.r(262, 48, 88, 128, k.white, null, 8) + tx(k, 306, 74, [W('Draw', 'ارسم'), W('Compare', 'قارن'), W('External', 'كلفة'), W('Judge', 'احكم')][i], { s: 12.5, f: k.red });
    b += tx(k, 306, 102, [W('steep line:', 'خطّ حادّ:'), W('flatter line:', 'خطّ أقلّ ميلًا:'), W('cost falls', 'خارجية'), W('weigh tax', 'وازن الضريبة')][i], { s: 10.5 });
    b += tx(k, 306, 122, [W('buyers keep', 'يستمرّ الشراء'), W('buyers switch', 'يتحوّل الناس'), W('on others', 'على غير البائع'), W('against', 'مع كلفتها')][i], { s: 10.5 });
    b += tx(k, 306, 142, [W('buying', 'رغم السعر'), W('when P rises', 'عند ارتفاعه'), W('(pollution)', '(التلوّث)'), W('side effects', 'على الفقراء')][i], { s: 10.5 });
    return b + tx(k, 180, 18, [W('draw first: for things people need, demand is inelastic', 'المخطّط أوّلًا: طلب قليل المرونة (ضروريات)'), W('with elastic demand, a small price rise loses many buyers', 'الطلب المرن يتأثّر بشدّة بتغيّر السعر'), W('market failure: the price leaves out the harm to others', 'فشل السوق: السعر يتجاهل الضرر الخارجي'), W('a policy can fix this, but it has costs of its own', 'السياسة تعالج الفشل لكن لها كلفة وموازنة')][i], { s: 11.5 });
  } });

  /* w12.hist: same archive seen through two historians' lenses */
  add('sr_interp', { h: 232, draw: function (t, k) {
    var i = Math.round(t), l1 = k.on(t, 1), l2 = k.on(t, 2), jg = k.on(t, 3), b = k.bg('#efe9dc', 232);
    /* Central archive box */
    b += k.r(124, 34, 112, 50, k.wood, null, 7) + tx(k, 180, 56, W('Shared archive', 'الأرشيف المشترك'), { f: k.white, s: 12 }) + tx(k, 180, 73, W('treaties, letters, coins', 'معاهدات، رسائل، نقود'), { f: '#f8f0dd', s: 10 });
    /* Two historian panels */
    if (l1 > .02) b += k.g(k.a(150, 86, 94, 114, k.blue, 3) + k.r(18, 116, 152, 74, '#d9e9f4', null, 8) + tx(k, 94, 136, W('Historian A', 'المؤرّخ أ'), { f: k.blue, s: 12.5 }) + tx(k, 94, 156, W('Asks: political unity?', 'يسأل: الوحدة السياسية؟'), { s: 10.5 }) + tx(k, 94, 174, W('Focus: court chronicles', 'يركّز على سجلات البلاط'), { s: 10.5 }), { o: l1 });
    if (l2 > .02) b += k.g(k.a(210, 86, 266, 114, k.clay, 3) + k.r(190, 116, 152, 74, '#f5ded0', null, 8) + tx(k, 266, 136, W('Historian B', 'المؤرّخ ب'), { f: k.red, s: 12.5 }) + tx(k, 266, 156, W('Asks: tax & trade?', 'يسأل: الضرائب والتجارة؟'), { s: 10.5 }) + tx(k, 266, 174, W('Focus: port & land records', 'يركّز على سجلات الموانئ'), { s: 10.5 }), { o: l2 });
    if (jg > .02) b += k.g(k.r(38, 198, 284, 24, '#dcebd0', null, 7) + tx(k, 180, 214, W('Which view explains more of the evidence?', 'احكم أيّ التفسيرين يفسّر قدرًا أكبر من الأدلّة'), { f: k.leaf, s: 11 }), { o: jg });
    return b + tx(k, 180, 18, [W('history starts from the records that happened to survive', 'يبدأ التاريخ من سجلات باقية غير مكتملة'), W('one historian asks political questions', 'مؤرّخ يطرح أسئلة سياسية'), W('another asks economic or social questions', 'وآخر يطرح أسئلة اقتصادية واجتماعية'), W('disagreeing is normal: test both against the evidence', 'الاختلاف طبيعي: اختبرهما على الأدلّة')][i], { s: 12 });
  } });

  /* a13w.decline: testing single-cause myths against dated counter-evidence */
  add('sr_decline', { h: 236, draw: function (t, k) {
    var i = Math.round(t), a = k.on(t, 1), c = k.on(t, 2), d = k.on(t, 3), b = k.bg('#eee8d8', 236);
    /* Claim banner */
    b += k.r(20, 34, 320, 34, '#f5d3c5', null, 8) + tx(k, 180, 55, W('Claim to test: “1258 ended all Muslim science”', 'دعوى للفحص: «1258 أنهت كل علم المسلمين»'), { f: k.red, s: 11.5 });
    /* Timeline axis */
    b += k.l(26, 126, 334, 126, k.ink, 3);
    var ev = [
      [56, '1258', W('Baghdad sacked', 'سقوط بغداد'), k.red, 1],
      [142, '1259', W('Marāghah', 'مرصد مراغة'), k.leaf, a],
      [226, W('about 1500', 'نحو 1500'), W('Ocean routes', 'طرق المحيط'), k.blue, c],
      [304, W('about 1600', 'نحو 1600'), W('Sinan & Taj', 'سنان وتاج محل'), k.gold, a]
    ];
    ev.forEach(function (q, n) {
      var up = n % 2 === 0;
      b += k.g(k.c(q[0], 126, 7, q[3], null) + tx(k, q[0], up ? 110 : 146, q[1], { s: 11.5, f: q[3] }) + tx(k, q[0], up ? 94 : 162, q[2], { s: 10.5 }), { o: q[4] });
    });
    if (d > .02) b += k.g(k.r(24, 178, 312, 46, '#dcebd0', null, 8) + tx(k, 180, 198, W('Verdict: heavy blow, not an end.', 'الحكم: ضربة قاسية لا نهاية.'), { f: k.leaf, s: 12 }) + tx(k, 180, 215, W('Ask: relative to whom, where, and on what evidence?', 'اسأل: نسبة إلى من وأين وبأيّ دليل؟'), { s: 10.5 }), { o: d });
    return b + tx(k, 180, 18, [W('be careful with any story that has only one cause', 'احذر قصّة السبب الواحد في التاريخ'), W('test it: the Marāghah observatory was founded in 1259', 'اختبرها: أُسّس مرصد مراغة سنة 1259'), W('new sea routes round Africa changed where trade went', 'تحوّل الطرق البحرية حول أفريقيا غيّر التجارة'), W('falling behind others is not the same as stopping', 'التراجع النسبي يختلف عن الانهيار الكامل')][i], { s: 12 });
  } });

  /* a13w.decol: post-1945 decolonisation comparison (India 1947 vs Algeria 1962) & lasting legacy */
  add('sr_decol', { h: 236, draw: function (t, k) {
    var i = Math.round(t), s1 = k.on(t, 1), s2 = k.on(t, 2), s3 = k.on(t, 3), b = k.bg('#ece8db', 236);
    b += k.l(24, 52, 336, 52, k.ink, 3) + k.c(56, 52, 6, k.blue, null) + tx(k, 56, 40, '1945', { s: 11, f: k.blue }) + k.c(142, 52, 6, k.gold, null) + tx(k, 142, 40, '1947', { s: 11, f: k.gold }) + k.c(286, 52, 6, k.red, null) + tx(k, 286, 40, '1962', { s: 11, f: k.red });
    /* Two comparison cards */
    if (s1 > .02) b += k.g(k.r(18, 72, 154, 102, k.white, null, 8) + tx(k, 95, 92, W('India (1947)', 'الهند (1947)'), { f: k.gold, s: 13 }) + tx(k, 95, 114, W('Ruled through officials', 'حكم عبر موظّفين'), { s: 11 }) + tx(k, 95, 134, W('Mass protest movement', 'حركة احتجاج شعبية'), { s: 11 }) + tx(k, 95, 156, W('Partition: ~15M displaced', 'التقسيم: نزوح نحو 15 مليونًا'), { s: 10, f: k.red }), { o: s1 });
    if (s2 > .02) b += k.g(k.r(188, 72, 154, 102, k.white, null, 8) + tx(k, 265, 92, W('Algeria (1962)', 'الجزائر (1962)'), { f: k.red, s: 13 }) + tx(k, 265, 114, W('~1 million settlers', 'نحو مليون مستوطن'), { s: 11 }) + tx(k, 265, 134, W('8-year war of liberation', 'حرب تحرير دامية'), { s: 11 }) + tx(k, 265, 156, W('Settlers refused to leave', 'تشدّد الاستيطان في البقاء'), { s: 10, f: k.red }), { o: s2 });
    if (s3 > .02) b += k.g(k.r(18, 184, 324, 40, '#f4e8ce', null, 8) + tx(k, 180, 202, W('After the flag changed: drawn borders, export-only railways', 'بعد الاستقلال: حدود مرسومة من الخارج وسكك للتصدير فقط'), { s: 10.5, f: k.ink }) + tx(k, 180, 217, W('Independence is a date; decolonisation is a long process', 'الاستقلال تاريخ، وإنهاء الاستعمار مسار طويل'), { s: 10.5, f: k.blue }), { o: s3 });
    return b + tx(k, 180, 18, [W('after 1945, tired empires faced calls for independence', 'بعد 1945 واجهت الإمبراطوريات المنهكة حركات الاستقلال'), W('India 1947: mass protest, then a partition that cost many lives', 'الهند 1947: احتجاج شعبي ثم تقسيم مكلف'), W('Algeria 1962: many settlers, and a long, brutal war', 'الجزائر 1962: الاستيطان الكثيف قاد إلى حرب قاسية'), W('borders and export railways shaped the decades after', 'الحدود واقتصادات التصدير أثّرت عقودًا بعد الاستقلال')][i], { s: 11.5 });
  } });

  /* a13w.sci: Ibn al-Haytham's camera obscura experiment + Popper's falsifiability test */
  add('sr_optics', { h: 232, draw: function (t, k) {
    var i = Math.round(t), ex = k.on(t, 1), pp = k.on(t, 2), lm = k.on(t, 3), b = k.bg('#ebe8dd', 232);
    if (pp < .98) {
      var g = k.r(148, 42, 186, 148, '#20343d', null, 8) + k.r(144, 108, 10, 16, '#ebe8dd', 0);
      /* Two candles outside */
      g += k.r(46, 68, 14, 34, k.clay, null, 2) + k.p('M53 50Q60 60 53 68Q46 60 53 50Z', k.sun, 0);
      g += k.r(46, 140, 14, 34, k.blue, null, 2) + k.p('M53 122Q60 132 53 140Q46 132 53 122Z', k.sun, 0);
      if (ex > .02) {
        /* Straight light rays crossing pinhole -> inverted image on back wall */
        g += k.g(k.l(58, 58, 316, 158, k.sun, 2) + k.l(58, 130, 316, 82, k.sky, 2) + k.c(318, 158, 6, k.sun, 0) + k.c(318, 82, 6, k.sky, 0) + tx(k, 236, 174, W('inverted image: light enters', 'صورة مقلوبة: الضوء يدخل'), { f: k.sun, s: 11 }), { o: ex });
      } else {
        g += tx(k, 236, 118, W('dark room with pinhole', 'غرفة مظلمة بها ثقب صغير'), { f: k.white, s: 12 });
      }
      b += k.g(g, { o: 1 - pp });
    }
    if (pp > .02) {
      var g2 = k.r(18, 46, 154, 144, '#dcebd0', null, 9) + tx(k, 95, 70, W('Testable (scientific)', 'قابل للاختبار (علمي)'), { f: k.leaf, s: 12 }) + tx(k, 95, 102, W('"Light travels in straight', '«الضوء يسير في خطوط') , { s: 10.5 }) + tx(k, 95, 118, W('lines." Cover one candle', 'مستقيمة». احجب شمعة'), { s: 10.5 }) + tx(k, 95, 134, W('and its image vanishes.', 'فيختفي خيالها فورًا.'), { s: 10.5 }) + tick(k, 95, 166, 1, 1.3);
      g2 += k.r(188, 46, 154, 144, '#f5d3c5', null, 9) + tx(k, 265, 70, W('Cannot be tested', 'دعوى غير قابلة للإبطال'), { f: k.red, s: 12 }) + tx(k, 265, 102, W('"An invisible force that', '«قوّة خفيّة لا يظهر'), { s: 10.5 }) + tx(k, 265, 118, W('leaves zero effect anywhere', 'لها أيّ أثر أو قياس'), { s: 10.5 }) + tx(k, 265, 134, W('causes everything."', 'في أيّ مكان».'), { s: 10.5 }) + tick(k, 265, 166, 0, 1.3);
      if (lm > .02) g2 += k.g(k.r(24, 198, 312, 26, k.white, null, 7) + tx(k, 180, 215, W('Science shows how nature works, not why we are here', 'العلم يبيّن كيف يعمل الكون، لا لماذا خُلقنا'), { s: 10.5, f: k.blue }), { o: lm });
      b += k.g(g2, { o: pp });
    }
    return b + tx(k, 180, 20, [W('Ptolemy said rays leave the eye; Ibn al-Haytham tested it', 'زعم بطليموس خروج الضوء من العين فاختبره ابن الهيثم'), W('candle rays cross in the hole: light comes in, not out', 'أشعّة الشموع تعبر الثقب: الضوء يدخل لا يخرج'), W('Popper: a scientific claim is one a test could prove wrong', 'بوبر: الدعوى العلمية يمكن اختبارها وإبطالها بالتجربة'), W('know what science can do, and where it stops', 'اعرف قوّة العلم وحدوده معًا')][i], { s: 11.5 });
  } });

  /* x8w.weather: Hadley cell cross-section (0 deg to 30 deg N) + underground qanat in arid zone */
  add('sr_hadley', { h: 236, draw: function (t, k) {
    var i = Math.round(t), up = k.on(t, 1), dn = k.on(t, 2), qn = k.on(t, 3), b = k.bg(k.sky, 236);
    /* Ground strip: rainforest on left (0 deg), rocky desert on right (30 deg N) */
    b += k.r(0, 168, 150, 68, k.grass, 0) + k.r(150, 168, 210, 68, k.land, 0) + k.p('M290 168L360 132V168Z', k.stone, 0);
    b += tx(k, 60, 186, W('0° (equator)', '0° (خطّ الاستواء)'), { s: 11, f: k.white }) + (qn > .5 ? '' : tx(k, 248, 186, W('30° north: desert belt', '30° شمالًا: حزام الصحارى'), { s: 11 }));
    /* Sun heating equator */
    b += k.sunny(44, 52, 16);
    if (up > .02) {
      b += k.g(k.a(54, 158, 54, 96, k.red, 3.5) + k.cloud(68, 76, .85, k.white) + k.drop(58, 114, 5, k.blue) + k.drop(76, 124, 5, k.blue) + k.plant(30, 168, .9, { h: 46, nofl: 1 }) + tx(k, 142, 104, W('rises, cools, rains', 'يصعد فيبرد فيمطر'), { s: 10.5, f: '#245a86' }), { o: up });
    }
    if (dn > .02) {
      b += k.g(k.a(98, 56, 236, 56, k.blue, 3) + k.a(248, 66, 248, 150, k.clay, 3.5) + tx(k, 296, 104, W('sinks and dries', 'يهبط ويجفّ'), { s: 11, f: k.red }) + k.a(222, 160, 82, 160, k.ink, 2.2), { o: dn });
    }
    if (qn > .02) {
      b += k.g(k.p('M336 164L204 202V210L336 172Z', '#3a2b20', 0) + k.l(334, 169, 206, 207, k.sea, 3.5) + [290, 250].map(function (x) { return k.r(x, 168, 5, 22 + (290 - x) * .3, '#4e3c2f', 0); }).join('') + tx(k, 268, 226, W('qanat: little evaporates', 'قناة جوفية: تبخّر ضئيل'), { s: 11, f: k.blue }), { o: qn });
    }
    return b + tx(k, 180, 18, [W('strong sun heats the equator most', 'تُسخّن الشمس خطّ الاستواء أكثر'), W('warm moist air rises, cools and rains', 'يصعد الهواء الدافئ الرطب فيبرد ويمطر'), W('dry air sinks near 30° N and S, and deserts form', 'يهبط الهواء الجافّ قرب 30° فتتشكّل الصحارى'), W('qanats and aflāj carry hill water underground', 'نقلت القنوات والأفلاج الماء تحت الأرض')][i], { s: 11.5 });
  } });

  /* x9w.indust: Britain ~1760 linked causes driving output chart + human cost ledger */
  add('sr_indust', { h: 236, draw: function (t, k) {
    var i = Math.round(t), gr = k.on(t, 1), cs = k.on(t, 2), bl = k.on(t, 3), b = k.bg('#ece7da', 236);
    /* 4 linked cause tiles on left */
    var tiles = [[W('Coal + Iron', 'فحم وحديد'), '#4b555a'], [W('Canals & Steam', 'قنوات وبخار'), k.blue], [W('Banks & Patents', 'بنوك وبراءات'), k.gold], [W('Empire Cotton', 'قطن المستعمرات'), k.clay]];
    tiles.forEach(function (q, n) {
      var y = 36 + n * 44;
      b += k.r(16, y, 128, 36, q[1], null, 7) + tx(k, 80, y + 22, q[0], { f: k.white, s: 11.5 });
    });
    /* Right panel: rising cloth output curve -> joined by human cost panel */
    var a = axes(k, 174, 44, 164, 90, [1760, 1850, 0, 100]);
    if (gr > .02) {
      b += k.g(a.box + a.line(function (x) { return 8 + 86 * Math.pow((x - 1760) / 90, 2); }, 1760, 1850, k.leaf, 3.4) + tx(k, 256, 148, W('1760 → 1850 output', 'الإنتاج 1760 ← 1850'), { s: 10.5, f: k.leaf }), { o: gr });
    }
    if (cs > .02) {
      b += k.g(k.r(160, 158, 184, 62, '#f5d3c5', null, 8) + tx(k, 252, 178, W('What it cost people:', 'كلفة إنسانية مع النموّ:'), { f: k.red, s: 11 }) + tx(k, 252, 196, W('child mill labour, city disease,', 'عمالة الأطفال وأمراض المدن'), { s: 10.5 }) + tx(k, 252, 211, W('enslaved cotton plantations', 'ومزارع القطن بالرقّ'), { s: 10.5 }), { o: cs });
    }
    return b + tx(k, 180, 18, [W('why Britain first? several causes, all linked', 'لماذا بريطانيا أوّلًا؟ أسباب مترابطة لا سبب واحد'), W('steam and mills multiplied cloth output over decades', 'ضاعف البخار والمصانع الإنتاج عبر عقود'), W('growth and great suffering happened at the same time', 'حدث النموّ والكلفة الإنسانية القاسية معًا'), W('honest history keeps both sides in view', 'وازن الوجهين معًا لقراءة تاريخية أمينة')][i], { s: 11.5 });
  } });

  /* x9w.slave: archival voyage ledger (36,000+ logs -> 12.5M embarked, 10.7M survived) + honest historical mirror */
  add('sr_voyage', { h: 236, draw: function (t, k) {
    var i = Math.round(t), br = k.on(t, 1), ms = k.on(t, 2), hn = k.on(t, 3), b = k.bg('#eee8db', 236);
    if (ms < .98) {
      var g = k.r(18, 36, 324, 52, k.white, null, 8) + tx(k, 180, 56, W('Evidence: 36,000+ ship logs, port & insurance records', 'الدليل: أكثر من 36٬000 سجلّ سفن وموانئ وتأمين'), { s: 11.5, f: k.blue }) + tx(k, 180, 75, W('The numbers come from archives, not guesses', 'أرقام مبنية على السجلّات لا التخمين'), { s: 10.5 });
      if (br > .02) {
        g += k.g(tx(k, 24, 114, W('Forced aboard: about 12.5 million', 'أُركبوا قسرًا: نحو 12.5 مليونًا'), { a: 'l', s: 11.5 }) + k.r(24, 120, 300, 22, k.clay, null, 5) + tx(k, 24, 164, W('Survived the crossing: about 10.7 million', 'نجوا من العبور: نحو 10.7 ملايين'), { a: 'l', s: 11.5 }) + k.r(24, 170, 256.8, 22, k.blue, null, 5) + k.r(280.8, 170, 43.2, 22, k.red, null, 4) + tx(k, 180, 212, W('About 1.8 million people died at sea', 'مات في البحر نحو 1.8 مليون إنسان'), { f: k.red, s: 11 }), { o: br });
      }
      b += k.g(g, { o: 1 - ms });
    }
    if (ms > .02) {
      var g2 = k.r(18, 42, 156, 134, '#dcebd0', null, 9) + tx(k, 96, 66, W('What the law asked', 'ما حثّت عليه الشريعة'), { f: k.leaf, s: 12 }) + tx(k, 96, 94, W('Freeing slaves is praised', 'الحثّ على فكّ الرقاب'), { s: 10.5 }) + tx(k, 96, 114, W('al-Balad 90:12–13', 'سورة البلد 90: 12-13'), { s: 10.5, f: k.blue }) + tx(k, 96, 136, W('Rights & expiation', 'كفّارات وحقوق مقيّدة'), { s: 10.5 });
      g2 += k.r(186, 42, 156, 134, '#f5d3c5', null, 9) + tx(k, 264, 66, W('What people often did', 'ما وقع في الواقع كثيرًا'), { f: k.red, s: 12 }) + tx(k, 264, 94, W('Slavery persisted widely', 'استمرّ الرقّ في بلاد عدّة'), { s: 10.5 }) + tx(k, 264, 114, W('Rules were often broken', 'وكثيرًا ما خولفت أحكامه'), { s: 10.5 }) + tx(k, 264, 136, W('Real suffering occurred', 'ووقع ظلم حقيقي'), { s: 10.5 });
      if (hn > .02) g2 += k.g(k.r(24, 188, 312, 34, k.white, null, 8) + tx(k, 180, 209, W('One wrong never excuses another', 'مقارنة المظالم لا تبرّر أيًّا منها'), { f: k.ink, s: 11.5 }), { o: hn });
      b += k.g(g2, { o: ms });
    }
    return b + tx(k, 180, 18, [W('historians count from the voyage records that survive', 'يحصي المؤرّخون من سجلات الرحلات الباقية'), W('about 12.5 million taken; about 1.8 million died at sea', 'أُركب نحو 12.5 مليونًا ومات نحو 1.8 مليون في البحر'), W('look at your own history honestly too: law and practice', 'انظر لتاريخك بأمانة أيضًا: الفرق بين الحكم والواقع'), W('honest history names the good and the wrong', 'التاريخ الأمين يذكر الفضائل والأخطاء معًا')][i], { s: 11.5 });
  } });

  /* x10w.global: tracing a $10 cotton T-shirt across the global container chain */
  add('sr_supply', { h: 236, draw: function (t, k) {
    var i = Math.round(t), a = k.on(t, 1), c = k.on(t, 2), d = k.on(t, 3), b = k.bg('#ebf0ee', 236);
    var st = [
      [14, W('1. Cotton', '1. القطن'), W('India', 'الهند'), k.grass],
      [100, W('2. Sewn', '2. الخياطة'), W('Bangladesh', 'بنغلاديش'), k.clay],
      [186, W('3. Shipped', '3. الشحن'), W('Container', 'حاوية'), k.blue],
      [272, W('4. Sold', '4. البيع'), W('Shop: $10', 'المتجر: 10$'), k.gold]
    ];
    st.forEach(function (q, n) {
      q[0] = side(q[0], 74);
      b += k.r(q[0], 42, 74, 62, q[3], null, 8) + tx(k, q[0] + 37, 66, q[1], { f: k.white, s: 11 }) + tx(k, q[0] + 37, 86, q[2], { f: '#fff6d8', s: 10 });
      if (n < 3) b += go(k, 89 + n * 86, 99 + n * 86, 73, k.ink, 2.2);
    });
    if (a > .02) {
      /* $10 cost split bar */
      b += k.g(tx(k, 180, 126, W('Where does a $10 T-shirt price go? (illustrative split)', 'أين تذهب 10 دولارات من ثمن القميص؟ (تقسيم توضيحي)'), { s: 10.5 }) + k.r(20, 134, 24, 24, k.red, 0) + k.r(44, 134, 46, 24, k.clay, 0) + k.r(90, 134, 22, 24, k.blue, 0) + k.r(112, 134, 228, 24, k.gold, 0) + tx(k, 32, 174, W('wage', 'الأجر'), { s: 9.5, f: k.red }) + tx(k, 96, 174, W('ship', 'شحن'), { s: 9.5, f: k.blue }) + tx(k, 226, 174, W('brand, shop, tax & margin', 'العلامة والمتجر والضرائب'), { s: 10 }), { o: a });
    }
    if (c > .02) b += k.g(k.r(18, 186, 324, 38, d > .5 ? '#f5d3c5' : '#dcebd0', null, 8) + tx(k, 180, 202, d > .5 ? W('Hidden cost: Rana Plaza (2013) killed over 1,100 workers', 'كلفة خفيّة: انهيار رانا بلازا (2013) أودى بأكثر من 1٬100 عامل') : W('Containers made trade cheap and raised many incomes', 'أرخصت الحاويات والإنترنت الشحن ورفعت دخول كثيرين'), { s: 10.5, f: d > .5 ? k.red : k.leaf }) + tx(k, 180, 217, d > .5 ? W('A fair question: who really paid for a cheap shirt?', 'سؤال منصف: من تحمّل الكلفة الحقيقية للسلعة الرخيصة؟') : W('But lost jobs, danger and pollution move out of sight', 'لكن الوظائف والمخاطر والتلوّث تنتقل أيضًا بعيدًا عن الأنظار'), { s: 10 }), { o: c });
    return b + tx(k, 180, 20, [W('one shirt crosses four countries before you buy it', 'قميص واحد يعبر أربعة بلدان قبل أن تشتريه'), W('shipping costs very little; so does the sewing wage', 'الشحن قروش، وأجر الخياطة شريحة صغيرة'), W('global trade raises incomes and also moves harm abroad', 'التجارة العالمية ترفع الدخول وتنقل التكاليف معًا'), W('weigh the gains against the safety of the workers', 'وازن بين المكاسب وسلامة العمّال في كل سلسلة')][i], { s: 11.5 });
  } });

  /* x10w.media: dissecting a viral headline step by step */
  add('sr_media', { h: 236, draw: function (t, k) {
    var i = Math.round(t), s1 = k.on(t, 1), s2 = k.on(t, 2), s3 = k.on(t, 3), b = k.bg('#edf0ee', 236);
    b += k.r(20, 34, 320, 44, '#f5d3c5', null, 9) + tx(k, 180, 54, W('Viral post: "Scientists PROVE phones cause cancer!"', 'منشور منتشر: «العلماء يثبتون أن الهواتف تسبّب السرطان!»'), { f: k.red, s: 11.5 }) + tx(k, 180, 70, W('No named journal  |  No link  |  Shared 40,000 times', 'بلا مجلّة مسمّاة | بلا رابط | نُشر 40 ألف مرّة'), { s: 10 });
    var steps = [
      [W('1. Trace source', '1. تتبّع المصدر'), W('The study was on rats, at very high doses, not people', 'الدراسة على جرذان بجرعات قصوى لا على بشر'), s1, '#f7e3ae'],
      [W('2. Fact vs Opinion', '2. الخبر مقابل الرأي'), W('Separate what was measured from words that stir you up', 'افصل البيانات المقيسة عن الكلمات الانفعالية'), s2, '#d9e9f4'],
      [W('3. Second source', '3. مصدر ثانٍ مستقلّ'), W('Check before you share (al-Ḥujurāt 49:6)', 'تبيّن قبل النشر (الحجرات 49: 6)'), s3, '#dcebd0']
    ];
    steps.forEach(function (q, n) {
      var y = 88 + n * 44;
      b += k.g(k.r(20, y, 320, 36, q[3], null, 8) + tx(k, 32, y + 15, q[0], { a: 'l', s: 11, f: k.ink }) + tx(k, 32, y + 30, q[1], { a: 'l', s: 10.5 }), { o: Math.max(.2, q[2]) });
    });
    return b + tx(k, 180, 18, [W('shocking headlines spread fast because few people check', 'العناوين الصادمة تنتشر أسرع حين لا يتحقّق أحد'), W('find the real study behind “scientists say”', 'ابحث عن الدراسة الأصلية خلف «يقول العلماء»'), W('a real photo can have a false caption or an old date', 'الصورة الحقيقية قد تحمل تعليقًا كاذبًا أو تاريخًا قديمًا'), W('stop, and check a second, separate source first', 'تمهّل وتحقّق من مصدر ثانٍ مستقلّ قبل النشر')][i], { s: 11.5 });
  } });

  /* c14w.polit: comparing Al-Mawardi (d. 1058) and Locke (d. 1704) supporting Justice */
  add('sr_polit', { h: 236, draw: function (t, k) {
    var i = Math.round(t), m1 = k.on(t, 1), m2 = k.on(t, 2), m3 = k.on(t, 3), b = k.bg('#efe9dc', 236);
    /* Top lintel: Justice binds ruler and ruled */
    b += k.r(24, 34, 312, 34, k.stone, null, 6) + tx(k, 180, 56, W('Both put limits on the ruler’s power', 'كلاهما يقيّد سلطة الحاكم بحدود'), { f: k.white, s: 12.5 });
    /* Two pillars */
    if (m1 > .02) b += k.g(k.r(28, 76, 144, 108, '#dcebd0', null, 8) + tx(k, 100, 98, W('al-Māwardī (d. 1058)', 'الماوردي (ت 1058)'), { f: k.leaf, s: 12 }) + tx(k, 100, 120, W('Rule is a trust (amānah)', 'الحكم أمانة ومسؤولية'), { s: 10.5 }) + tx(k, 100, 140, W('Bound by the Sharīʿah', 'مقيّد بأحكام الشريعة'), { s: 10.5 }) + tx(k, 100, 160, W('Protects faith and order', 'حفظ الدين والنظام'), { s: 10.5 }), { o: m1 });
    if (m2 > .02) b += k.g(k.r(188, 76, 144, 108, '#d9e9f4', null, 8) + tx(k, 260, 98, W('John Locke (d. 1704)', 'جون لوك (ت 1704)'), { f: k.blue, s: 12 }) + tx(k, 260, 120, W('Rule rests on consent', 'الحكم يقوم على الرضا'), { s: 10.5 }) + tx(k, 260, 140, W('Bound by a social contract', 'مقيّد بالعقد الاجتماعي'), { s: 10.5 }) + tx(k, 260, 160, W('Protects life and rights', 'حماية الحياة والحقوق'), { s: 10.5 }), { o: m2 });
    if (m3 > .02) b += k.g(k.r(28, 192, 304, 34, '#f7e3ae', null, 8) + tx(k, 180, 213, W('Be just, even against yourself (an-Nisāʾ 4:135)', 'العدل واجب ولو على النفس والأهل (النساء 4: 135)'), { s: 11, f: k.ink }), { o: m3 });
    return b + tx(k, 180, 18, [W('what gives a ruler the right to rule, and what limits it?', 'ما الذي يجعل السلطة مشروعة، وما الذي يحدّها؟'), W('al-Māwardī: a trust, bound by the Sharīʿah and by duty', 'الماوردي: أمانة مقيّدة بالشريعة وواجب العدل'), W('Locke: people agree to be ruled so their rights are safe', 'لوك: رضا المحكومين لحماية الحقوق'), W('compare the questions they asked and what they assumed', 'قارن المفكّرين بأسئلتهم وافتراضاتهم')][i], { s: 11.5 });
  } });

  /* y13w.sources: triangulating three primary sources (court chronicle, merchant letter, tax ledger) */
  add('sr_corrob', { h: 236, draw: function (t, k) {
    var i = Math.round(t), b1 = k.on(t, 1), b2 = k.on(t, 2), b3 = k.on(t, 3), b = k.bg('#eee8d9', 236);
    /* Top source: Court chronicle */
    b += k.r(94, 34, 172, 48, '#f7e3ae', null, 8) + tx(k, 180, 54, W('Court Chronicle', 'سجلّ البلاط الرسمي'), { s: 12, f: k.ink }) + tx(k, 180, 72, W('"A bountiful harvest year"', '«سنة حصاد وفير»'), { s: 10.5 });
    /* Bottom left: Merchant letter */
    if (b1 > .02) b += k.g(k.l(146, 84, 96, 126, k.ink, 2) + k.r(14, 128, 152, 54, '#f5d3c5', null, 8) + tx(k, 90, 148, W('Merchant’s Letter', 'رسالة تاجر خاصّة'), { s: 12, f: k.red }) + tx(k, 90, 168, W('"Grain stalls stood empty"', '«الأسواق خالية من الحبوب»'), { s: 10.5 }), { o: b1 });
    /* Bottom right: Tax ledger */
    if (b2 > .02) b += k.g(k.l(214, 84, 264, 126, k.ink, 2) + k.l(168, 155, 192, 155, k.ink, 2) + k.r(194, 128, 152, 54, '#d9e9f4', null, 8) + tx(k, 270, 148, W('Port Tax Ledger', 'دفتر ضرائب الميناء'), { s: 12, f: k.blue }) + tx(k, 270, 168, W('Grain tax fell 38%', 'هبطت ضريبة الحبوب 38٪'), { s: 10.5 }), { o: b2 });
    if (b3 > .02) b += k.g(k.r(24, 192, 312, 34, '#dcebd0', null, 8) + tx(k, 180, 213, W('The ledger backs the letter; the court told its own story', 'التقاطع: الدفتر يؤكّد الرسالة، والسجلّ يكشف الدعاية'), { f: k.leaf, s: 10.5 }), { o: b3 });
    return b + tx(k, 180, 18, [W('one official record gives only one side', 'السجلّ الرسمي وحده يعطي زاوية واحدة'), W('check it against a private record from the same year', 'قابِله بسجلّ خاصّ من السنة نفسها'), W('add separate evidence, such as tax records or digs', 'أضف دليلًا مستقلًّا كالضرائب أو الآثار'), W('together they show what happened, and who hid it', 'معًا تبيّن الثلاثة ما جرى ومن أخفاه')][i], { s: 11.5 });
  } });

  /* y14w.policy: free city buses trade-off dashboard + second-order effects */
  add('sr_policy', { h: 236, draw: function (t, k) {
    var i = Math.round(t), tr = k.on(t, 1), fk = k.on(t, 2), s2 = k.on(t, 3), b = k.bg('#edf0ec', 236);
    /* Top proposal */
    b += k.r(24, 34, 312, 30, '#24434b', null, 7) + tx(k, 180, 53, W('The idea: make all city buses free', 'مقترح سياسة: جعل حافلات المدينة مجّانية'), { f: k.white, s: 11.5 });
    /* Bars: Ridership up, Low-income help up, Fare revenue down */
    var bars = [
      [W('Ridership', 'عدد الركّاب'), 120, k.leaf],
      [W('Help for low incomes', 'عون ذوي الدخل المحدود'), 108, k.blue],
      [W('Money from fares', 'إيراد التذاكر'), i >= 1 ? 8 : 96, i >= 1 ? k.red : k.gold]
    ];
    bars.forEach(function (q, n) {
      var y = 68 + n * 23;
      b += tx(k, 148, y + 14, q[0], { a: 'r', s: 10.5 }) + k.r(156, y, q[1], 18, q[2], null, 4);
    });
    if (fk > .02) {
      b += k.g(k.r(18, 166, 156, 56, '#f7e3ae', null, 8) + tx(k, 96, 186, W('Option A: Raise taxes', 'خيار أ: رفع الضرائب'), { s: 11.5, f: k.ink }) + tx(k, 96, 206, W('keeps buses frequent', 'يحفظ انتظام الحافلات'), { s: 10 }), { o: fk });
      b += k.g(k.r(186, 166, 156, 56, '#f5d3c5', null, 8) + tx(k, 264, 186, W('Option B: Cut routes', 'خيار ب: تقليص الخطوط'), { s: 11.5, f: k.red }) + tx(k, 264, 206, W('slow buses lose riders', 'البطء ينفّر الركّاب'), { s: 10 }), { o: fk });
    }
    if (s2 > .02) b += k.g(k.r(84, 137, 192, 25, '#dcebd0', null, 6) + tx(k, 180, 154, W('Always ask: "And then what?"', 'اسأل دائمًا: «وماذا بعد؟»'), { f: k.leaf, s: 11 }), { o: s2 });
    return b + tx(k, 180, 18, [W('first, measure what the policy gains', 'قِس مكاسب السياسة الواقعية أوّلًا'), W('every gain has to be paid for somehow', 'كل مكسب يقابله ثمن وتمويل بديل'), W('compare real choices, not a real one with a perfect one', 'قارن خيارات واقعية لا الواقع بالخيال'), W('then ask what people will do next because of it', 'تتبّع الآثار التالية: كيف يتصرّف الناس بعدها')][i], { s: 11.5 });
  } });

  /* ---------- life skills (ages 12-18) ---------- */

  /* l8.study: forgetting curve vs spaced retrieval practice */
  add('sr_spaced', { h: 236, draw: function (t, k) {
    var i = Math.round(t), sp = k.on(t, 1), rr = k.on(t, 2), z = k.on(t, 3), a = axes(k, 44, 34, 292, 158, [0, 21, 0, 100]), b = k.bg('#eef0ea', 236) + a.box;
    b += tx(k, 190, 214, W('days after first learning', 'أيّام بعد التعلّم الأوّل'), { s: 11.5 }) + '<g transform="rotate(-90 20 114)">' + tx(k, 20, 114, W('recalled %', 'المتذكّر ٪'), { s: 11 }) + '</g>';
    /* Raw decay curve */
    b += a.line(function (x) { return 100 * Math.exp(-x * .24); }, 0, 21, k.red, 3);
    b += tx(k, a.X(11), a.Y(14), W('no review', 'بلا مراجعة'), { s: 10.5, f: k.red });
    /* Spaced retrieval sawtooth holding high */
    if (sp > .02) {
      var segs = [[0, 1, .22], [1, 4, .11], [4, 10, .055], [10, 21, .025]];
      var g = '';
      segs.forEach(function (q) {
        g += a.line(function (x) { return 96 * Math.exp(-(x - q[0]) * q[2]); }, q[0], q[1], k.leaf, 3.4);
        if (q[0] > 0) g += k.c(a.X(q[0]), a.Y(96), 4.5, k.gold, null);
      });
      g += tx(k, a.X(13.4), a.Y(60), W('spaced self-testing', 'اختبار ذاتي متباعد'), { s: 11, f: k.leaf });
      b += k.g(g, { o: sp });
    }
    if (rr > .02 && z < .98) b += k.g(k.r(124, 102, 194, 46, '#f7e3ae', null, 8) + tx(k, 221, 121, W('Re-reading feels easy, yet', 'إعادة القراءة تبدو سهلة لكنها'), { s: 10.5 }) + tx(k, 221, 138, W('fades almost as fast', 'تتلاشى بالسرعة نفسها تقريبًا'), { s: 10.5, f: k.red }), { o: rr * (1 - z) });
    if (z > .02) b += k.g(k.r(110, 112, 212, 42, '#dcebd0', null, 8) + tx(k, 216, 131, W('Close the book → recall → check', 'أغلق الكتاب ← استرجع ← ثم تحقّق'), { s: 11, f: k.leaf }) + tx(k, 216, 146, W('Days 1, 4 and 10 beat one long night', 'أيّام 1 و4 و10 تغلب الحشو ليلة واحدة'), { s: 10 }), { o: z });
    return b + tx(k, 180, 18, [W('forgetting starts fast on day one', 'يبدأ النسيان سريعًا منذ اليوم الأوّل'), W('test yourself before it fades, and it fades more slowly', 'اختبارك لنفسك قبل النسيان يبطئ التلاشي'), W('re-reading feels like knowing, because the page looks familiar', 'القراءة المتكرّرة توهمك بالإتقان'), W('close the book and test yourself; do not just highlight', 'أغلق الكتاب واختبر نفسك، ولا تكتفِ بالتظليل')][i], { s: 11.5 });
  } });

  /* l8.cook: safe kitchen bench (separate boards, inward pan handle) + scaling a recipe x3 */
  add('sr_kitchen', { h: 236, draw: function (t, k) {
    var i = Math.round(t), s1 = k.on(t, 1), s2 = k.on(t, 2), s3 = k.on(t, 3), b = k.bg('#efe9db', 236);
    /* Countertop */
    b += k.r(14, 34, 332, 134, k.wood, null, 8);
    /* Two cutting boards */
    b += k.r(28, 52, 86, 62, '#f5d3c5', null, 6) + tx(k, 71, 86, W('Raw meat', 'لحم نيء'), { f: k.red, s: 11.5 });
    b += k.r(128, 52, 86, 62, '#dcebd0', null, 6) + tx(k, 171, 86, W('Vegetables', 'خضار'), { f: k.leaf, s: 11.5 });
    if (s1 > .02) b += k.g(k.l(121, 46, 121, 120, k.ink, 2.4, '4 3') + tx(k, 121, 136, W('separate boards and knives', 'افصل الألواح والسكاكين'), { f: k.white, s: 10.5 }), { o: s1 });
    /* Hob & saucepan with handle turned inward */
    var ang = k.key(t, [90, 90, -145, -145]);
    b += k.c(286, 102, 34, '#2f3d44', null) + k.c(286, 102, 26, k.steel, null);
    b += k.g(k.r(24, -4, 34, 8, '#24434b', null, 3), { x: 286, y: 102, r: ang });
    if (s2 > .02) b += k.g(tx(k, 286, 152, W('handle turned IN', 'المقبض للداخل'), { f: '#fff6d8', s: 10.5 }), { o: s2 });
    /* Recipe scaling bar at bottom */
    if (s3 > .02) {
      b += k.g(k.r(14, 178, 332, 46, k.white, null, 8) + tx(k, 90, 198, W('Serves 2 → 6 (×3)', 'من شخصين إلى 6 (×3)'), { f: k.blue, s: 11 }) + tx(k, 250, 198, W('150 g rice → 450 g', '150 غ أرز ← 450 غ'), { s: 11 }) + tx(k, 250, 215, W('2 tbsp oil → 6 tbsp', 'ملعقتا زيت ← 6 ملاعق'), { s: 11, f: k.leaf }), { o: s3 });
    }
    return b + tx(k, 180, 18, [W('wash your hands first; six good dishes will always feed you', 'اغسل يديك أوّلًا؛ ستّ وجبات متقنة تكفيك للعمر'), W('keep raw meat away from food you eat uncooked', 'افصل اللحم النيء عمّا يُؤكل طازجًا'), W('turn pan handles inward so nobody knocks them', 'وجّه مقبض المقلاة للداخل كي لا يصطدم بها أحد'), W('multiply every ingredient by the same number', 'ضاعف كل مكوّن بالنسبة نفسها')][i], { s: 11.5 });
  } });

  /* l8.firstaid: calm 4-step emergency visual guide (no people/faces) */
  add('sr_firstaid', { h: 236, draw: function (t, k) {
    var i = Math.round(t), b = k.bg('#edf0ee', 236);
    var cards = [
      [16, 38, W('1. Danger', '1. الخطر'), W('Look first', 'انظر أوّلًا'), k.sun],
      [186, 38, W('2. Call', '2. اطلب العون'), W('Adult and place', 'كبير + المكان'), k.blue],
      [16, 134, W('3. Bleeding', '3. النزيف'), W('Press firmly', 'اضغط بثبات'), k.red],
      [186, 134, W('4. Burn', '4. الحرق'), W('Cool water, 20 min', 'ماء بارد 20 د'), k.leaf]
    ];
    cards.forEach(function (q, n) {
      var on = i >= n, hot = i === n, x = q[0], y = q[1];
      b += k.g(k.r(x, y, 158, 86, hot ? '#fff6d8' : k.white, null, 9) + k.r(x + 8, y + 8, 42, 70, q[4], null, 7) + tx(k, x + 104, y + 36, q[2], { s: 13, f: n === 0 ? k.ink : q[4] }), { o: on ? 1 : .3 });
      /* Clean icon in colour box */
      var ic = '';
      if (n === 0) ic = k.p('M' + (x + 29) + ' ' + (y + 24) + 'L' + (x + 44) + ' ' + (y + 56) + 'H' + (x + 14) + 'Z', k.white, 0) + tx(k, x + 29, y + 51, '!', { f: k.red, s: 18 });
      if (n === 1) ic = k.r(x + 19, y + 22, 20, 42, k.white, null, 4) + k.c(x + 29, y + 56, 2.5, k.blue, 0);
      if (n === 2) ic = k.r(x + 15, y + 34, 28, 18, k.white, null, 4) + k.a(x + 29, y + 16, x + 29, y + 32, k.white, 3);
      if (n === 3) ic = k.drop(x + 29, y + 40, 10, k.white) + tx(k, x + 29, y + 68, W('20 min', '20 د'), { s: 10, f: k.white });
      b += k.g(ic + tx(k, x + 104, y + 58, [W('traffic? live wires?', 'تحقّق من السير والكهرباء'), W('where, and what', 'عنوان واضح وما رأيت'), W('press a clean cloth', 'اضغط بقماش نظيف'), W('no ice, no butter', 'بلا ثلج ولا زبدة')][n], { s: 10.5 }), { o: on ? 1 : .3 });
    });
    return b + tx(k, 180, 20, [W('look for danger first, or you may be hurt as well', 'لا تندفع للخطر فتصبح مصابًا ثانيًا'), W('call an adult or the emergency number; say where you are', 'أبلغ كبيرًا موثوقًا أو رقم الطوارئ بمكان واضح'), W('heavy bleeding: press firmly with a clean cloth', 'في النزيف الشديد اضغط بقطعة نظيفة بثبات'), W('a burn: cool running water for 20 minutes', 'برّد الحرق بماء جارٍ معتدل البرودة 20 دقيقة')][i], { s: 11.5 });
  } });

  /* l10.budget: $400 monthly income split in priority order */
  add('sr_budget', { h: 236, draw: function (t, k) {
    var i = Math.round(t), s1 = k.on(t, 1), s2 = k.on(t, 2), s3 = k.on(t, 3), b = k.bg('#efe9dc', 236);
    /* Income bar ($400 = 320 px, 0.8 px per $) */
    b += tx(k, 20, 44, W('Monthly income: $400', 'الدخل الشهري: 400$'), { a: 'l', s: 12.5, f: k.ink }) + k.r(20, 52, 320, 30, '#d9e3e6', null, 6);
    var parts = [
      [20, 32, k.leaf, W('Charity $40', 'صدقة 40$'), 1],
      [52, 48, k.blue, W('Save $60', 'ادّخار 60$'), s1],
      [100, 176, k.clay, W('Needs $220', 'ضروريات 220$'), s2],
      [276, 64, k.gold, W('Wants $80', 'رغبات 80$'), s2]
    ];
    parts.forEach(function (q) { b += k.g(k.r(q[0], 52, q[1], 30, q[2], 0, 3), { o: q[4] }); });
    /* Legend rows */
    parts.forEach(function (q, n) {
      var x = 20 + (n % 2) * 166, y = 96 + Math.floor(n / 2) * 34;
      b += k.g(k.r(x, y, 154, 26, k.white, null, 6) + k.c(x + 14, y + 13, 6, q[2], 0) + tx(k, x + 28, y + 17, q[3], { a: 'l', s: 11.5 }), { o: Math.max(.2, q[4]) });
    });
    if (s3 > .02) b += k.g(k.r(20, 170, 320, 52, '#dcebd0', null, 8) + tx(k, 180, 190, W('Track real spending for 30 days', 'تتبّع مصروفك الفعلي 30 يومًا'), { f: k.leaf, s: 12 }) + tx(k, 180, 209, W('40 + 60 + 220 + 80 = $400: every dollar has a job', '40 + 60 + 220 + 80 = 400$ | كل مبلغ في خانته'), { s: 10.5 }), { o: s3 });
    return b + tx(k, 180, 18, [W('Set aside charity and zakāh first', 'ابدأ بتخصيص الزكاة والصدقة أوّلًا'), W('put your savings away before you start spending', 'ضع الادّخار قبل أن يبدأ الصرف'), W('pay for needs, then set a clear limit for wants', 'غطِّ الضروريات ثم ضع سقفًا واضحًا للرغبات'), W('each month, compare the plan with what you really spent', 'قارن الخطة بالمصروف الحقيقي كل شهر')][i], { s: 11.5 });
  } });

  /* l10.work: written halal work agreement + punctuality & ihsan */
  add('sr_work', { h: 232, draw: function (t, k) {
    var i = Math.round(t), b = k.bg('#ece7da', 232);
    b += k.r(20, 34, 212, 184, k.white, null, 9) + tx(k, 126, 56, W('Simple Work Agreement', 'اتّفاق عمل واضح'), { f: k.blue, s: 12.5 });
    var rows = [
      [W('Task:', 'المهمّة:'), W('Tutor 4 maths lessons', 'تدريس 4 حصص رياضيات')],
      [W('When:', 'الموعد:'), W('Sat 10:00 each week', 'السبت 10:00 أسبوعيًّا')],
      [W('Fee:', 'الأجر:'), W('$15 per hour, paid Fri', '15$ للساعة تُدفع الجمعة')],
      [W('Done:', 'الاكتمال:'), W('Notes + practice set', 'ملخّص + تمارين')]
    ];
    rows.forEach(function (q, n) {
      var y = 74 + n * 34, on = i >= Math.min(n, 2);
      b += k.g(k.r(30, y, 192, 26, i === n ? '#f7e3ae' : '#f3f1ea', null, 5) + tx(k, 38, y + 17, q[0], { a: 'l', s: 10.5, f: k.red }) + tx(k, 90, y + 17, q[1], { a: 'l', s: 10.5 }), { o: on ? 1 : .35 });
    });
    /* Right reliability badge */
    b += k.r(244, 48, 98, 152, '#dcebd0', null, 9) + k.c(293, 92, 24, k.white, null) + k.l(293, 92, 293, 76, k.ink, 2.4) + k.l(293, 92, 305, 92, k.red, 2.2);
    b += tx(k, 293, 138, W('On time', 'في الموعد'), { f: k.leaf, s: 12 }) + tx(k, 293, 158, W('Honest work', 'كسب حلال'), { s: 11 }) + tx(k, 293, 178, W('Iḥsān', 'إحسان وإتقان'), { f: k.blue, s: 12 });
    return b + tx(k, 180, 18, [W('honest, ḥalāl work has dignity, however small', 'الكسب الحلال شرف مهما كان صغيرًا'), W('agree the task, the time and the fee before you start', 'اتّفق على المهمّة والوقت والأجر قبل البدء'), W('agree how you will both know the job is finished', 'حدّد كيف يعرف الطرفان اكتمال العمل'), W('keep your word, arrive early and work with iḥsān', 'أوفِ بوعدك وحافظ على الوقت وأتقن عملك')][i], { s: 11.5 });
  } });

  /* l10.business: unit economics of buying 10 items at 12, selling at 15, minus 8 extra costs */
  add('sr_ledger', { h: 236, draw: function (t, k) {
    var i = Math.round(t), rev = k.on(t, 1), gr = k.on(t, 2), net = k.on(t, 3), b = k.bg('#eee9dc', 236);
    var bx = 26, bw = 62, y0 = 186, sc = .85;
    /* Stock cost = 120 */
    b += k.r(bx, y0 - 120 * sc, bw, 120 * sc, k.clay, null, 5) + tx(k, bx + 31, y0 - 120 * sc - 8, '120', { f: k.red, s: 13 }) + tx(k, bx + 31, 206, W('Stock', 'البضاعة'), { s: 11 });
    /* Revenue = 150 */
    if (rev > .02) b += k.g(k.r(bx + 80, y0 - 150 * sc, bw, 150 * sc, k.blue, null, 5) + tx(k, bx + 111, y0 - 150 * sc - 8, '150', { f: k.blue, s: 13 }) + tx(k, bx + 111, 206, W('Revenue', 'الإيراد'), { s: 11 }), { o: rev });
    /* Gross surplus = 30 */
    if (gr > .02) b += k.g(k.r(bx + 160, y0 - 30 * sc, bw, 30 * sc, k.gold, null, 5) + tx(k, bx + 191, y0 - 30 * sc - 8, '30', { f: k.gold, s: 13 }) + tx(k, bx + 191, 206, W('Gross', 'الإجمالي'), { s: 11 }), { o: gr });
    /* Net surplus = 22 (after 8 extra cost) */
    if (net > .02) b += k.g(k.r(bx + 240, y0 - 22 * sc, bw, 22 * sc, k.leaf, null, 5) + tx(k, bx + 271, y0 - 22 * sc - 8, '22', { f: k.leaf, s: 13 }) + tx(k, bx + 271, 206, W('Net', 'الصافي'), { s: 11 }) + tx(k, 260, 108, W('− 8 wrapping & fare', '− 8 تغليف ونقل'), { f: k.red, s: 11 }), { o: net });
    b += k.l(18, y0, 342, y0, k.ink, 2);
    return b + tx(k, 180, 18, [W('10 items bought for 120 (12 each)', 'اشتريت 10 قطع بـ120 (القطعة بـ12)'), W('all 10 sold at 15 each: 150 comes in', 'بعتها كلها بـ15 للقطعة ← إيراد 150'), W('150 in, minus 120 for stock, leaves 30: gross profit', 'الإيراد 150 ناقص 120 = فائض إجمالي 30'), W('take off the small costs (8) too: 22 is the net profit', 'اطرح النفقات الأخرى (8) لتعرف الصافي الحقيقي: 22')][i], { s: 11.5 });
  } });

  /* l10.house: weekly household board with backup rota */
  add('sr_house', { h: 232, draw: function (t, k) {
    var i = Math.round(t), bk = k.on(t, 2), z = k.on(t, 3), b = k.bg('#efe9dc', 232);
    var q = [
      [18, 38, W('Kitchen & dishes', 'المطبخ والأطباق'), W('Daily', 'يوميًّا'), '#dcebd0'],
      [188, 38, W('Laundry & floors', 'الغسيل والترتيب'), W('Twice weekly', 'مرّتان أسبوعيًّا'), '#d9e9f4'],
      [18, 126, W('Bills & meters', 'الفواتير والعدّادات'), W('1st of month', 'أوّل الشهر'), '#f7e3ae'],
      [188, 126, W('Backup cover', 'البديل عند الغياب'), bk > .5 ? W('Someone else is ready', 'بديل جاهز بعدل') : W('Unassigned', 'غير محدّد'), bk > .5 ? '#dcebd0' : '#f5d3c5']
    ];
    q.forEach(function (c, n) {
      b += k.r(c[0], c[1], 154, 74, c[4], null, 9) + tx(k, c[0] + 77, c[1] + 30, c[2], { s: 12, f: k.ink }) + tx(k, c[0] + 77, c[1] + 54, c[3], { s: 11, f: n === 3 && bk < .5 ? k.red : k.blue });
    });
    if (z > .02) b += k.g(k.r(34, 206, 292, 20, k.white, null, 6) + tx(k, 180, 220, W('Everyone at home shares the work', 'الجميع في البيت يشاركون في خدمته'), { s: 11, f: k.leaf }), { o: z });
    return b + tx(k, 180, 18, [W('running a home is a skill everyone needs', 'إدارة البيت مهارة يحتاجها كل شابّ وفتاة'), W('write down the daily, weekly and monthly jobs', 'دوّن المهام اليومية والأسبوعية والشهرية بوضوح'), W('decide who takes over when someone is ill or away', 'ضع بديلًا عادلًا قبل غياب أحد أو مرضه'), W('the Prophet ﷺ helped with the work of his home', 'كان النبي ﷺ في مهنة أهله يخدم في بيته')][i], { s: 11.5 });
  } });

  /* l11.route: Cambridge IGCSE -> AS -> A Level path + exam centre entry & clash check */
  add('sr_route', { h: 236, draw: function (t, k) {
    var i = Math.round(t), a = k.on(t, 1), c = k.on(t, 2), d = k.on(t, 3), b = k.bg('#edf0ec', 236);
    var st = [[20, 'IGCSE', W('~Age 16', 'نحو 16'), k.blue], [134, 'AS Level', W('~Age 17', 'نحو 17'), k.gold], [248, 'A Level', W('~Age 18', 'نحو 18'), k.leaf]];
    st.forEach(function (q, n) {
      q[0] = side(q[0], 92);
      b += k.r(q[0], 42, 92, 54, q[3], null, 9) + mono(k, q[0] + 46, 66, q[1], { a: 'middle', f: k.white, s: 13, b: 800 }) + tx(k, q[0] + 46, 85, q[2], { f: '#fff6d8', s: 11 });
      if (n < 2) b += go(k, 114 + n * 114, 132 + n * 114, 69, k.ink, 3);
    });
    if (a > .02) b += k.g(k.r(20, 110, 320, 44, k.white, null, 8) + tx(k, 180, 128, W('Home-taught students enter as private candidates', 'يدخل المتعلّم منزليًّا كمرشّح خاصّ'), { f: k.blue, s: 12 }) + tx(k, 180, 146, W('through an approved exam centre (book early)', 'عبر مركز اختبارات معتمد (احجز مبكّرًا)'), { s: 10.5 }), { o: a });
    if (c > .02) b += k.g(k.r(20, 164, 320, 56, d > .5 ? '#dcebd0' : '#f5d3c5', null, 8) + tx(k, 180, 184, W('Example clash: 14 May, morning: Maths 1 and Biology 2', 'فحص تعارض: 14 مايو صباحًا ← رياضيات 1 وأحياء 2'), { f: k.red, s: 10.5 }) + tx(k, 180, 206, d > .5 ? W('Check dates and clash rules with your centre and a parent', 'راجع المواعيد وقواعد التعارض مع المركز ووالديك') : W('Look for clashes months ahead, not the week before', 'اكتشف التعارض قبل أشهر لا في الأسبوع الأخير'), { s: 10.5, f: d > .5 ? k.leaf : k.ink }), { o: c });
    return b + tx(k, 180, 18, [W('three stages, from IGCSE to full A Levels', 'ثلاث مراحل من IGCSE إلى AS ثم A Level'), W('the centre runs the papers, the practicals and ID checks', 'المراكز المعتمدة تتولّى الأوراق والعملي والهوية'), W('check entry deadlines and timetables together', 'راجع مواعيد التسجيل والجداول مع والديك'), W('ask the centre itself to confirm every detail', 'أكّد كل تفصيل مباشرة من المركز الرسمي')][i], { s: 11.5 });
  } });

  /* l12.choose: four overlapping circles of choosing a path + shura & istikharah */
  add('sr_choose', { h: 236, draw: function (t, k) {
    var i = Math.round(t), c1 = k.on(t, 1), c2 = k.on(t, 2), c3 = k.on(t, 3), b = k.bg('#efe9dc', 236);
    var cs = [[142, 92, k.blue, W('Strengths', 'نقاط قوّتك'), 1], [218, 92, k.leaf, W('Needs', 'حاجة الناس'), c1], [142, 152, k.gold, W('Interest', 'ما تحبّه'), c1], [218, 152, k.clay, W('Ḥalāl work', 'كسب حلال'), c2]];
    cs.forEach(function (q) { b += k.g(k.c(q[0], q[1], 48, q[2], 0), { o: q[4] * .34 }); });
    cs.forEach(function (q) { b += k.g(tx(k, q[0] + (q[0] < 180 ? -24 : 24), q[1] + (q[1] < 120 ? -8 : 12), q[3], { s: 11.5 }), { o: q[4] }); });
    if (c2 > .02) b += k.g(k.c(180, 122, 16, k.white, null) + tx(k, 180, 126, W('Fit', 'مناسب'), { s: 10.5, f: k.red }), { o: c2 });
    if (c3 > .02) b += k.g(k.r(28, 198, 304, 28, '#dcebd0', null, 8) + tx(k, 180, 216, W('Research → ask people who do it → pray istikhārah', 'ابحث ← استشر أهل المجال ← استخر الله'), { f: k.leaf, s: 11 }), { o: c3 });
    return b + tx(k, 180, 18, [W('start by knowing what you do well', 'ابدأ بمعرفة ما تتقنه وتتميّز فيه'), W('then what people need, and what interests you', 'اربط قوّتك بحاجة الناس وبما تميل إليه'), W('check that it leads to ḥalāl work you can live on', 'تحقّق أن المسار يتيح كسبًا حلالًا مستقرًّا'), W('do not just copy friends: take advice, pray istikhārah', 'لا تقلّد صديقًا: استشر أهل الخبرة واستخر')][i], { s: 11.5 });
  } });

  /* l12.statement: replacing vague adjectives with concrete evidence */
  add('sr_stmt', { h: 232, draw: function (t, k) {
    var i = Math.round(t), a = k.on(t, 1), c = k.on(t, 2), d = k.on(t, 3), b = k.bg('#ece7da', 232);
    b += k.r(20, 36, 320, 68, '#f5d3c5', null, 9) + tx(k, 34, 56, W('Weak draft: only adjectives', 'مسودّة ضعيفة (صفات):'), { a: 'l', f: k.red, s: 11.5 }) + tx(k, 34, 78, W('“I am passionate about biology and I work very hard.”', '«أنا شغوف جدًّا بالأحياء ومجتهد للغاية».'), { a: 'l', s: 10.5 });
    if (a > .02) b += k.g(k.l(32, 74, 326, 74, k.red, 2.4), { o: a });
    if (c > .02) b += k.g(k.r(20, 114, 320, 74, '#dcebd0', null, 9) + tx(k, 34, 134, W('Strong draft: evidence', 'مسودّة قوية (أدلّة):'), { a: 'l', f: k.leaf, s: 11.5 }) + tx(k, 34, 155, W('“I grew yeast at 5 temperatures, then read Nick Lane', '«ربّيت الخميرة عند 5 درجات حرارة ثم قرأت'), { a: 'l', s: 10.5 }) + tx(k, 34, 173, W('on energy in cells. Now I want to know what limits it.”', 'عن الطاقة في الخلية، وأريد أن أعرف ما يحدّها».'), { a: 'l', s: 10.5 }), { o: c });
    if (d > .02) b += k.g(k.r(44, 196, 272, 26, k.white, null, 7) + tx(k, 180, 213, W('Every line must be true, and your own', 'كل سطر يجب أن يكون صادقًا ومن عملك أنت'), { f: k.blue, s: 11 }), { o: d });
    return b + tx(k, 180, 18, [W('anyone can write “I am passionate”; it proves nothing', 'كل متقدّم يكتب «أنا شغوف» فلا تثبت شيئًا'), W('cross out words nobody could check', 'اشطب الصفات الفارغة التي لا تُختبر'), W('write what you made, what you read and what you thought', 'استبدلها بما فعلت وقرأت وتعلّمت منه'), W('ask a trusted adult: is every line true?', 'اعرضها على كبير موثوق والتزم الصدق التامّ')][i], { s: 11.5 });
  } });

  /* l12.apply: 12-month application & scholarship countdown */
  add('sr_apply', { h: 236, draw: function (t, k) {
    var i = Math.round(t), m1 = k.on(t, 1), m2 = k.on(t, 2), m3 = k.on(t, 3), b = k.bg('#edf0ec', 236);
    b += k.l(30, 68, 330, 68, k.ink, 3.5);
    var pts = [[56, W('12 months to go', 'قبل 12 شهرًا'), W('Research', 'بحث'), k.blue, 1], [142, W('6 months', 'قبل 6 أشهر'), W('Docs & refs', 'أوراق وتزكيات'), k.gold, m1], [234, W('2 weeks', 'قبل أسبوعين'), W('My target', 'هدفي'), k.leaf, m2], [312, W('Deadline', 'يوم الإغلاق'), W('Official', 'الرسمي'), k.red, m2]];
    pts.forEach(function (q) {
      q[0] = side(q[0]);
      b += k.g(k.c(q[0], 68, 8, q[3], null) + tx(k, q[0], 50, q[1], { s: 10.5, f: q[3] }) + tx(k, q[0], 92, q[2], { s: 10.5 }), { o: q[4] });
    });
    if (m1 > .02) b += k.g(k.r(20, 110, 320, 50, k.white, null, 8) + tx(k, 180, 130, W('Funding: scholarships, grants, family savings', 'التمويل: منح التفوّق والحاجة، الإعانات، والادّخار'), { s: 10.5, f: k.blue }) + tx(k, 180, 148, W('Avoid loans with interest; ask your parents and a scholar', 'تجنّب القروض الربوية واستشر والديك وعالمًا موثوقًا'), { s: 10.5, f: k.leaf }), { o: m1 });
    if (m3 > .02) b += k.g(k.r(20, 170, 320, 52, '#f7e3ae', null, 8) + tx(k, 180, 190, W('List: ID, transcripts, 2 referees, statement, fee waiver', 'القائمة: الهوية، الشهادات، مزكّيان، البيان، طلب المنحة'), { s: 10.5 }) + tx(k, 180, 209, W('Send it 2 weeks before the official deadline', 'سلّم قبل الموعد الرسمي بأسبوعين تفاديًا للأعطال'), { f: k.red, s: 10.5 }), { o: m3 });
    return b + tx(k, 180, 18, [W('scholarships and applications often open a year ahead', 'تُفتح المنح والطلبات قبل الموعد بسنة غالبًا'), W('look for ḥalāl funding early, with your parents', 'ابحث عن المنح والتمويل الحلال مبكّرًا مع والديك'), W('set your own deadline two weeks before the real one', 'اجعل هدفك الشخصي قبل الموعد الرسمي بأسبوعين'), W('tick off every document on a written list', 'تحقّق من كل مستند في قائمة مكتوبة')][i], { s: 11.5 });
  } });

  /* l12.interview: STAR answer tiles + calm thinking aloud */
  add('sr_star', { h: 236, draw: function (t, k) {
    var i = Math.round(t), a = k.on(t, 1), r = k.on(t, 2), u = k.on(t, 3), b = k.bg('#efe9dc', 236);
    var tiles = [
      ['S', W('Situation', 'الموقف'), [W('Club website', 'تعطّل موقع'), W('went down', 'النادي')], k.steel, 1],
      ['T', W('Task', 'المهمّة'), [W('Fix it before', 'إصلاحه قبل'), W('Friday', 'الجمعة')], k.blue, 1],
      ['A', W('Your action', 'فعلك أنت'), [W('I found the', 'بحثت حتى'), W('fault myself', 'وجدت الخلل')], k.gold, a],
      ['R', W('Result', 'النتيجة'), [W('Working in', 'عاد يعمل'), W('two hours', 'خلال ساعتين')], k.leaf, r]
    ];
    tiles.forEach(function (q, n) {
      var x = 14 + n * 85;
      b += k.g(k.r(x, 40, 79, 108, q[3], null, 8) + mono(k, x + 39, 68, q[0], { a: 'middle', f: k.white, s: 22, b: 800 }) + tx(k, x + 39, 90, q[1], { f: '#fff6d8', s: 11 }) + tx(k, x + 39, 114, q[2][0], { f: k.white, s: 10.5 }) + tx(k, x + 39, 130, q[2][1], { f: k.white, s: 10.5 }), { o: Math.max(.25, q[4]) });
    });
    if (u > .02) b += k.g(k.r(18, 160, 324, 60, k.white, null, 9) + tx(k, 180, 182, W('If you do not know, think aloud calmly:', 'إذا سُئلت عمّا لا تعرفه فكّر بصوت مسموع:'), { f: k.blue, s: 11.5 }) + tx(k, 180, 204, W('“I do not know yet, but here is how I would find out…”', '«لا أعرف بعد، لكن هذه الطريقة التي أجرّبها للوصول...»'), { s: 10.5, f: k.leaf }), { o: u });
    return b + tx(k, 180, 18, [W('prepare true stories, not slogans learnt by heart', 'جهّز قصصًا حقيقية لا شعارات محفوظة'), W('say what you did yourself, not only what “we” did', 'أبرز إسهامك أنت تحديدًا لا «نحن» فقط'), W('finish with what happened, honestly', 'واختم بنتيجة واضحة وصادقة'), W('thinking honestly is better than bluffing', 'التفكير الصادق يغلب التظاهر بالمعرفة دائمًا')][i], { s: 11.5 });
  } });

  /* l13.alone: living away essentials & fallback plan */
  add('sr_alone', { h: 236, draw: function (t, k) {
    var i = Math.round(t), f1 = k.on(t, 1), f2 = k.on(t, 2), f3 = k.on(t, 3), b = k.bg('#ece8db', 236);
    var cols = [
      [16, 40, W('1. Essentials', '1. الضروريات'), W('Rent, bills, food', 'الإيجار والفواتير والطعام'), '#d9e9f4', 1],
      [186, 40, W('2. Steady points', '2. الثوابت'), W('Masjid, calls home', 'المسجد وتواصل الأهل'), '#dcebd0', f1],
      [16, 132, W('3. Limits', '3. الحدود'), W('Weekly limit, notes', 'سقف أسبوعي ودفتر'), '#f7e3ae', f2],
      [186, 132, W('4. Plan B', '4. الخطة البديلة'), W('Missed train, spare cash', 'رحلة فائتة ومبلغ احتياط'), '#f5d3c5', f3]
    ];
    cols.forEach(function (q) {
      b += k.g(k.r(q[0], q[1], 158, 82, q[4], null, 9) + tx(k, q[0] + 79, q[1] + 32, q[2], { s: 12.5, f: k.ink }) + tx(k, q[0] + 79, q[1] + 58, q[3], { s: 10.5 }), { o: Math.max(.22, q[5]) });
    });
    return b + tx(k, 180, 20, [W('sort out rent, bills and simple food before you move', 'اضبط الإيجار والفواتير والطعام قبل السفر'), W('find a masjid nearby and set a time to call home', 'تعرّف على أقرب مسجد وحدّد موعدًا ثابتًا لأهلك'), W('set a weekly limit so the money lasts all month', 'التزم بسقف أسبوعي حتى يكفي المال الشهر كلّه'), W('keep an emergency number and a plan for a missed train', 'احتفظ برقم طوارئ وخطة بديلة لرحلة فائتة')][i], { s: 11.5 });
  } });

  /* l14.purpose: brass compass rose with worship at the centre */
  add('sr_purpose', { h: 236, draw: function (t, k) {
    var i = Math.round(t), a = k.on(t, 1), c = k.on(t, 2), d = k.on(t, 3), b = k.bg('#efe8d8', 236);
    var cx = 180, cy = 124;
    b += k.c(cx, cy, 78, k.white, null) + k.c(cx, cy, 66, '#f6efe0', null);
    /* Four arms */
    b += k.p('M180 48L192 114H168Z', k.blue, null) + k.p('M180 200L192 134H168Z', k.leaf, null) + k.p('M104 124L170 112V136Z', k.clay, null) + k.p('M256 124L190 112V136Z', k.gold, null);
    /* Centre core */
    b += k.c(cx, cy, 28, '#24434b', null) + tx(k, cx, cy + 4, W('Worship', 'العبادة'), { f: k.sun, s: 11 });
    /* Cardinal labels */
    b += tx(k, 180, 38, W('Lifelong Knowledge', 'طلب العلم مدى الحياة'), { f: k.blue, s: 11.5 });
    b += k.g(tx(k, 302, 128, W('Honest Work', 'العمل الحلال'), { f: k.gold, s: 11 }), { o: a });
    b += k.g(tx(k, 56, 128, W('Family, Adab', 'الأهل والأدب'), { f: k.red, s: 11 }), { o: c });
    b += k.g(tx(k, 180, 218, W('Pass It On', 'النفع وتوريث الخير'), { f: k.leaf, s: 11.5 }), { o: d });
    return b + tx(k, 180, 18, [W('worship and good character come first in any career', 'في قلب كل مسار عبادة الله وحسن الخلق'), W('does your week match what you say matters?', 'وافق جدولك الأسبوعي مع القيم التي تؤمن بها'), W('hold on to family, humility and learning', 'الزم برّ الأهل والتواضع وطلب العلم دائمًا'), W('every key you hold can open a door for someone else', 'كل مفتاح بيدك وُضع ليفتح أبواب خير لغيرك')][i], { s: 11.5 });
  } });

  /* li9.goals: turning a vague wish into a measured plan with daily habit and review date */
  add('sr_goals', { h: 232, draw: function (t, k) {
    var i = Math.round(t), a = k.on(t, 1), c = k.on(t, 2), d = k.on(t, 3), b = k.bg('#edf0ec', 232);
    b += k.r(24, 34, 312, 42, '#f5d3c5', null, 9) + tx(k, 180, 59, W('Vague wish: "I want to read more and be better"', 'أمنية غامضة: «أريد أن أقرأ أكثر وأتحسّن»'), { f: k.red, s: 11.5 });
    if (a > .02) b += k.g(k.a(180, 78, 180, 96, k.ink, 3) + k.r(24, 100, 152, 54, '#d9e9f4', null, 8) + tx(k, 100, 122, W('Specific + Date', 'محدّد بتاريخ'), { f: k.blue, s: 11.5 }) + tx(k, 100, 142, W('1 page a week until Ramaḍān', 'صفحة أسبوعيًا حتى رمضان'), { s: 10 }), { o: a });
    if (c > .02) b += k.g(k.r(184, 100, 152, 54, '#dcebd0', null, 8) + tx(k, 260, 122, W('Tiny Daily Habit', 'عادة يومية صغيرة'), { f: k.leaf, s: 11.5 }) + tx(k, 260, 142, W('10 min after Fajr', '10 دقائق بعد الفجر'), { s: 10 }), { o: c });
    if (d > .02) b += k.g(k.r(24, 166, 312, 50, '#f7e3ae', null, 8) + tx(k, 180, 186, W('Weekly review: Friday evening', 'مراجعة أسبوعية: مساء الجمعة'), { f: k.ink, s: 12 }) + tx(k, 180, 204, W('Did it work? Change the habit, keep the goal', 'هل نجحت؟ عدّل العادة ولا تترك الهدف'), { s: 10.5 }), { o: d });
    return b + tx(k, 180, 18, [W('with a vague wish you never know if you got there', 'الأمنية الغامضة لا تقيس بها تقدّمك'), W('say exactly how much, and by when', 'أضف مقدارًا دقيقًا وتاريخ انتهاء واضحًا'), W('make the habit small enough to keep on a hard day', 'صغّر العادة اليومية حتى تداوم عليها في الأيام الصعبة'), W('once a week, look back and change what is not working', 'حدّد يوم مراجعة أسبوعي لترى التقدّم وتعدّل')][i], { s: 11.5 });
  } });

  /* li9.talk: anatomy and pacing bar of a clear 3-minute talk */
  add('sr_talk', { h: 232, draw: function (t, k) {
    var i = Math.round(t), a = k.on(t, 1), c = k.on(t, 2), d = k.on(t, 3), b = k.bg('#efe9dc', 232);
    /* 3-minute structure blocks */
    var segs = [[20, 74, W('Opening', 'الافتتاح'), '0:30', k.gold], [102, 156, W('2–3 Clear Points', 'نقطتان أو ثلاث'), '2:00', k.blue], [266, 74, W('Closing', 'الختام'), '0:30', k.leaf]];
    segs.forEach(function (q, n) {
      q[0] = side(q[0], q[1]);
      b += k.r(q[0], 40, q[1], 56, q[4], null, 8) + tx(k, q[0] + q[1] / 2, 64, q[2], { f: k.white, s: 11.5 }) + tx(k, q[0] + q[1] / 2, 84, q[3], { f: '#fff6d8', s: 11 });
    });
    /* Pacing gauge: rushed vs steady with pause */
    if (a > .02) {
      var slow = c > .5;
      b += k.g(k.r(20, 112, 320, 48, k.white, null, 8) + tx(k, side(102), 132, slow ? W('Steady, with pauses', 'وتيرة هادئة مع وقفة') : W('Nervous and too fast', 'تسرّع التوتّر (سريع جدًّا)'), { f: slow ? k.leaf : k.red, s: 11.5 }) + tx(k, side(102), 150, slow ? W('130 words a minute', '130 كلمة في الدقيقة') : W('210 words a minute', '210 كلمات في الدقيقة'), { s: 11, f: slow ? k.leaf : k.red }), { o: a });
      /* Rhythm bars */
      var bars = slow ? [14, 22, 18, 0, 16, 24, 14, 0, 18] : [22, 24, 20, 26, 22, 24, 20, 24, 22];
      bars.forEach(function (h, n) {
        if (h) b += k.g(k.r(side(200 + n * 14, 8), 150 - h, 8, h, slow ? k.leaf : k.red, 0, 2), { o: a });
      });
    }
    if (d > .02) b += k.g(k.r(20, 170, 320, 48, '#dcebd0', null, 8) + tx(k, 180, 190, W('Choose words for your listener: a child or an adult', 'خاطب كل مستمع بلغته: الطفل غير الكبير'), { f: k.ink, s: 11.5 }) + tx(k, 180, 208, W('Stand up straight, look up, know your first and last lines', 'قف باعتدال وارفع بصرك وأتقن أوّل جملة وآخرها'), { s: 10.5 }), { o: d });
    return b + tx(k, 180, 18, [W('learn your first and last lines, so you start and end well', 'أعدّ أوّل جملة وآخرها لتبدأ وتختم بثبات'), W('when we are nervous we speed up without noticing', 'المتوتّر يسرع في كلامه دون أن يشعر'), W('slow down, and leave short silences', 'تمهّل واترك وقفات صمت قصيرة'), W('choose examples that suit the people in front of you', 'عدّل أمثلتك بحسب من يستمع إليك')][i], { s: 11.5 });
  } });

  /* li9.repair: home utility safety panel (stopcock + breaker OFF) & DIY vs expert boundary */
  add('sr_repair', { h: 236, draw: function (t, k) {
    var i = Math.round(t), off = k.on(t, 1), tl = k.on(t, 2), ex = k.on(t, 3), b = k.bg('#ebe8dc', 236);
    /* Left: Fuse box + Water stopcock */
    b += k.r(18, 38, 154, 128, k.stone, null, 8) + tx(k, 95, 58, W('Where to turn it off', 'مفاتيح الأمان بالبيت'), { f: k.white, s: 11.5 });
    /* Breaker switch */
    b += k.r(32, 70, 56, 78, k.white, null, 6) + k.r(48, off > .5 ? 106 : 82, 24, 24, off > .5 ? k.leaf : k.red, null, 4) + tx(k, 60, 140, off > .5 ? W('OFF', 'مفصول') : W('LIVE', 'متّصل'), { s: 10, f: off > .5 ? k.leaf : k.red });
    /* Water stopcock valve */
    b += k.l(104, 108, 160, 108, k.blue, 8) + k.r(124, 90, 16, 20, k.gold, null, 3) + k.r(116, 86, 32, 7, k.red, null, 3) + tx(k, 132, 140, W('stopcock', 'محبس الماء'), { s: 10, f: k.white });
    /* Right: Safe jobs vs Expert only */
    if (tl > .02) b += k.g(k.r(186, 38, 156, 62, '#dcebd0', null, 8) + tx(k, 264, 58, W('Safe, with an adult', 'آمن بأدوات بسيطة'), { f: k.leaf, s: 11 }) + tx(k, 264, 76, W('tighten a hinge, measure,', 'شدّ مفصّلة، قياس بالمتر'), { s: 10 }) + tx(k, 264, 92, W('change a bulb (power off)', 'تبديل مصباح (الكهرباء مفصولة)'), { s: 10 }), { o: tl });
    if (ex > .02) b += k.g(k.r(186, 108, 156, 58, '#f5d3c5', null, 8) + tx(k, 264, 128, W('Call a professional', 'استعن بمختصّ معتمد'), { f: k.red, s: 11 }) + tx(k, 264, 146, W('mains wiring, gas leaks,', 'تمديدات الكهرباء والغاز'), { s: 10 }) + tx(k, 264, 160, W('pipes inside walls', 'وأنابيب داخل الجدار'), { s: 10 }), { o: ex });
    b += k.r(18, 178, 324, 44, k.white, null, 8) + tx(k, 180, 198, W('Rule 1: find the stopcock and fuse box with a parent today', 'القاعدة 1: اعرف مكان محبس الماء ولوحة الكهرباء مع والديك اليوم'), { s: 10.5, f: k.blue }) + tx(k, 180, 214, W('Rule 2: power off, and check, before you touch a lamp', 'القاعدة 2: افصل الكهرباء وتأكّد قبل لمس أيّ مصباح'), { s: 10.5, f: k.red });
    return b + tx(k, 180, 18, [W('know where to turn off water and power before you need to', 'اعرف مكان فصل الماء والكهرباء قبل الطوارئ'), W('always turn the power off before any electrical job', 'افصل الكهرباء دائمًا قبل أيّ عمل كهربائي'), W('a tape measure and a screwdriver do many small jobs', 'المتر والمفكّ يحلّان عشرات الإصلاحات البسيطة'), W('know when to stop: gas and wiring are for professionals', 'اعرف الحدّ: الغاز والتمديدات الرئيسة للمختصّين')][i], { s: 11.5 });
  } });

  /* li13.cv: one-page CV structure + transforming adjective line into measurable result */
  add('sr_cv', { h: 236, draw: function (t, k) {
    var i = Math.round(t), a = k.on(t, 1), c = k.on(t, 2), d = k.on(t, 3), b = k.bg('#edf0ee', 236);
    /* Left mini 1-page CV sheet */
    b += k.r(16, 36, 102, 184, k.white, null, 7) + k.r(24, 46, 86, 14, '#24434b', 0, 3) + tx(k, 67, 56, W('1 Page', 'صفحة واحدة'), { f: k.white, s: 9 });
    [72, 104, 146, 182].forEach(function (y, n) { b += k.r(24, y, 42, 6, k.gold, 0, 2) + k.r(24, y + 10, 82, 5, '#c6d4d8', 0, 2) + k.r(24, y + 19, 68, 5, '#c6d4d8', 0, 2); });
    /* Right transformation panel */
    b += k.r(132, 36, 212, 74, '#f5d3c5', null, 8) + tx(k, 144, 56, W('Weak line:', 'سطر سيرة ضعيف:'), { a: 'l', f: k.red, s: 11.5 }) + tx(k, 144, 78, W('“Hard-working helper at the', '«مساعد مجتهد في مكتبة'), { a: 'l', s: 10.5 }) + tx(k, 144, 94, W('masjid library.” No evidence.', 'المسجد». (بلا دليل)'), { a: 'l', s: 10.5 });
    if (a > .02) b += k.g(k.l(142, 74, 330, 74, k.red, 2.2), { o: a });
    if (c > .02) b += k.g(k.r(132, 122, 212, 98, '#dcebd0', null, 8) + tx(k, 144, 142, W('Strong line: what changed?', 'سطر قويّ (فعل + نتيجة):'), { a: 'l', f: k.leaf, s: 11 }) + tx(k, 144, 164, W('“Listed 180 books in one', '«فهرست 180 كتابًا في جدول'), { a: 'l', s: 10.5 }) + tx(k, 144, 180, W('simple table. Finding a book', 'بسيط فقلّ وقت البحث'), { a: 'l', s: 10.5 }) + tx(k, 144, 196, W('now takes 2 minutes, not 10.”', 'من 10 دقائق إلى دقيقتين».'), { a: 'l', s: 10.5, f: k.blue }), { o: c });
    if (d > .02) b += k.g(tx(k, 238, 214, W('Checked by a trusted adult', 'راجَعها كبير موثوق'), { f: k.leaf, s: 10 }), { o: d });
    return b + tx(k, 180, 18, [W('one tidy page is enough for a student CV', 'اجعل سيرة الطالب صفحة واحدة مرتّبة'), W('leave out empty words such as “hard-working”', 'احذف الصفات الفارغة مثل «مجتهد»'), W('show what you did and what got better, with a number', 'أظهر ما فعلته وما تحسّن بسببه بالأرقام'), W('ask an adult to check the facts, spelling and layout', 'اعرضها على كبير للتحقّق من الصدق والدقّة')][i], { s: 11.5 });
  } });

  /* li14.give: recipient-confirmed need -> small start -> feedback -> teaching younger multiplies */
  add('sr_give', { h: 236, draw: function (t, k) {
    var i = Math.round(t), a = k.on(t, 1), c = k.on(t, 2), d = k.on(t, 3), b = k.bg('#efe9dc', 236);
    var st = [
      [18, 42, W('1. Ask first', '1. اسأل أوّلًا'), W('what is needed?', 'تأكّد من الحاجة'), k.blue, 1],
      [130, 42, W('2. Start small', '2. ابدأ صغيرًا'), W('keep it going', 'استمرّ بثبات'), k.gold, a],
      [242, 42, W('3. Look back', '3. راجع الأثر'), W('did it help them?', 'هل نفعهم فعلًا؟'), k.leaf, c]
    ];
    st.forEach(function (q, n) {
      q[0] = side(q[0], 100);
      b += k.g(k.r(q[0], q[1], 100, 62, q[4], null, 8) + tx(k, q[0] + 50, q[1] + 26, q[2], { f: k.white, s: 11 }) + tx(k, q[0] + 50, q[1] + 46, q[3], { f: '#fff6d8', s: 10 }), { o: Math.max(.25, q[5]) });
      if (n < 2) b += k.g(go(k, 120 + n * 112, 128 + n * 112, 73, k.ink, 2.2), { o: Math.max(.25, st[n + 1][5]) });
    });
    /* Bottom multiplying tree: 1 teaches 2 -> 4 -> 8 */
    if (d > .02) {
      var g = k.r(18, 118, 324, 102, k.white, null, 9) + tx(k, 180, 138, W('Teach one skill to someone younger, and it spreads', 'علّم مهارة لمن هو أصغر منك فيتضاعف النفع'), { f: k.leaf, s: 11 });
      g += k.c(side(64), 182, 12, k.gold, null) + tx(k, side(64), 186, '1', { f: k.white, s: 12 });
      [165, 199].forEach(function (y) { g += k.l(side(76), 182, side(153), y, k.ink, 2) + k.c(side(164), y, 10, k.blue, null) + tx(k, side(164), y + 4, '2', { f: k.white, s: 11 }); });
      [156, 173, 191, 208].forEach(function (y, n) { g += k.l(side(174), n < 2 ? 165 : 199, side(256), y, k.ink, 1.6) + k.c(side(264), y, 7, k.leaf, null); });
      g += tx(k, side(306), 186, W('grows on', 'يستمرّ'), { f: k.leaf, s: 11 });
      b += k.g(g, { o: d });
    }
    return b + tx(k, 180, 18, [W('ask people what they need before you help', 'اسأل من تريد نفعهم عمّا يحتاجونه فعلًا'), W('a little, kept up, is better than a big promise broken', 'عمل صغير مستمرّ خير من وعد كبير ينقطع'), W('make it easy for people to say if it really helped', 'اجعل للمستفيدين سبيلًا يبيّنون به هل نفعهم'), W('teach what you learned, so the good goes on after you', 'علّم ما أتقنته ليمتدّ أثره من بعدك')][i], { s: 11.5 });
  } });

})();
