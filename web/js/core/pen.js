/* The writing surface. One sheet of paper that takes a finger, a pen, a mouse or typed words, on any size of screen.
   - Positions are kept in thousandths of the sheet's width, so a page written on a phone opens the same on a tablet and on paper.
   - A pen's pressure changes the line. Once a pen has been seen, the resting hand only moves the page.
   - Hold still at the end of a line and it becomes straight; hold at the end of a loop and it becomes round.
   - A stroke is a short piece of text (tool, colour, width, then steps), small enough to keep years of work on the device. */
(function () {
  'use strict';
  var A = window.A, L = A.L, esc = A.esc;
  var Pen = window.Pen = {};
  var COL = Pen.COL = { k: '#22262b', b: '#2454b4', g: '#1d7a52', o: '#d56a1a', y: '#eeb91f', n: '#7b4b2a', v: '#7a3fa0', t: '#1390a3', r: '#cf3128' };
  var CN = { k: ['Black', 'أسود'], b: ['Blue', 'أزرق'], g: ['Green', 'أخضر'], o: ['Orange', 'برتقالي'], y: ['Yellow', 'أصفر'], n: ['Brown', 'بنّي'], v: ['Purple', 'بنفسجي'], t: ['Teal', 'فيروزي'], r: ['Red', 'أحمر'] };
  var GOOD = /^[pch][kbgoynvtr][0-9a-z]{1,2}~?(?: -?[0-9a-z]{1,3}){2,6000}$/, r1 = function (v) { return Math.round(v * 10) / 10; };
  Pen.valid = function (s) { return typeof s === 'string' && s.length < 24000 && GOOD.test(s); };
  Pen.validText = function (x) { return !!x && isFinite(x.x) && isFinite(x.y) && isFinite(x.s) && x.s >= 12 && x.s <= 120 && typeof x.t === 'string' && x.t.length <= 2000; };

  /* ---------- a stroke and its short form ---------- */
  Pen.pack = function (st) {
    var o = st.t + st.c + Math.round(st.w).toString(36) + (st.pr ? '~' : ''), x = 0, y = 0;
    st.p.forEach(function (q) { var a = Math.round(q[0]), b = Math.round(q[1]); o += ' ' + (a - x).toString(36) + ' ' + (b - y).toString(36) + (st.pr ? ' ' + Math.max(1, Math.min(9, Math.round(q[2] * 9))) : ''); x = a; y = b; });
    return o;
  };
  var memo = Object.create(null), memoN = 0;
  Pen.unpack = function (s) {
    if (memo[s]) return memo[s]; if (!Pen.valid(s)) return null;
    var v = s.split(' '), h = v[0], pr = h.slice(-1) === '~', st = { t: h[0], c: h[1], w: parseInt(h.slice(2, pr ? -1 : undefined), 36), pr: pr, p: [] }, n = pr ? 3 : 2, x = 0, y = 0;
    for (var i = 1; i + n <= v.length; i += n) { x += parseInt(v[i], 36); y += parseInt(v[i + 1], 36); st.p.push(pr ? [x, y, parseInt(v[i + 2], 36) / 9] : [x, y]); }
    if (++memoN > 6000) { memo = Object.create(null); memoN = 0; } return memo[s] = st;
  };
  /* fewer points, the same line */
  function thin(p, tol) {
    if (p.length < 3) return p; var keep = [0, p.length - 1], stack = [[0, p.length - 1]];
    while (stack.length) { var s = stack.pop(), a = p[s[0]], b = p[s[1]], dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy) || 1e-6, far = 0, at = -1; for (var i = s[0] + 1; i < s[1]; i++) { var d = len < .01 ? Math.hypot(p[i][0] - a[0], p[i][1] - a[1]) : Math.abs(dy * (p[i][0] - a[0]) - dx * (p[i][1] - a[1])) / len; if (d > far) { far = d; at = i; } } if (far > tol) { keep.push(at); stack.push([s[0], at], [at, s[1]]); } }
    return keep.sort(function (x, y) { return x - y; }).map(function (i) { return p[i]; });
  }
  /* the line down the middle, smoothed */
  function spine(p) {
    var d = 'M' + r1(p[0][0]) + ' ' + r1(p[0][1]); if (p.length === 1) return d + 'l.1 .1';
    for (var i = 1; i < p.length - 1; i++) d += 'Q' + r1(p[i][0]) + ' ' + r1(p[i][1]) + ' ' + r1((p[i][0] + p[i + 1][0]) / 2) + ' ' + r1((p[i][1] + p[i + 1][1]) / 2);
    var e = p[p.length - 1]; return d + 'L' + r1(e[0]) + ' ' + r1(e[1]);
  }
  /* a pen that presses: the outline of the ink, wide where it was pressed */
  function skin(st) {
    var p = st.p, w = function (i) { return st.w * (.38 + p[i][2] * .92) / 2; };
    if (p.length === 1) { var r = w(0); return 'M' + r1(p[0][0] - r) + ' ' + r1(p[0][1]) + 'a' + r1(r) + ' ' + r1(r) + ' 0 1 0 ' + r1(2 * r) + ' 0a' + r1(r) + ' ' + r1(r) + ' 0 1 0 ' + r1(-2 * r) + ' 0Z'; }
    var a = [], b = [];
    p.forEach(function (q, i) { var m = p[Math.max(0, i - 1)], n = p[Math.min(p.length - 1, i + 1)], dx = n[0] - m[0], dy = n[1] - m[1], l = Math.hypot(dx, dy) || 1, k = w(i); a.push([q[0] - dy / l * k, q[1] + dx / l * k]); b.push([q[0] + dy / l * k, q[1] - dx / l * k]); });
    var cap = function (i, to) { var k = r1(w(i)); return 'A' + k + ' ' + k + ' 0 0 0 ' + r1(to[0]) + ' ' + r1(to[1]); };
    var side = function (v) { var d = ''; for (var i = 1; i < v.length - 1; i++) d += 'Q' + r1(v[i][0]) + ' ' + r1(v[i][1]) + ' ' + r1((v[i][0] + v[i + 1][0]) / 2) + ' ' + r1((v[i][1] + v[i + 1][1]) / 2); var e = v[v.length - 1]; return d + 'L' + r1(e[0]) + ' ' + r1(e[1]); };
    var back = b.slice().reverse(); return 'M' + r1(a[0][0]) + ' ' + r1(a[0][1]) + side(a) + cap(p.length - 1, back[0]) + side(back) + cap(0, a[0]) + 'Z';
  }
  var grain = {};
  function lead(g, c) {   /* pencil: graphite catches the tooth of the paper */
    if (grain[c]) return grain[c]; var n = 96, k = document.createElement('canvas'); k.width = k.height = n; var x = k.getContext('2d'), d = x.createImageData(n, n), h = COL[c], v = [1, 3, 5].map(function (i) { return parseInt(h.substr(i, 2), 16); }), s = 7;
    for (var i = 0; i < n * n; i++) { s = (s * 16807) % 2147483647; var a = s / 2147483647; d.data[i * 4] = v[0]; d.data[i * 4 + 1] = v[1]; d.data[i * 4 + 2] = v[2]; d.data[i * 4 + 3] = a < .22 ? 60 : 130 + a * 110; }
    x.putImageData(d, 0, 0); return grain[c] = g.createPattern(k, 'repeat');
  }
  function ink(g, st, k) {
    g.save(); g.scale(k, k); g.lineCap = st.t === 'h' ? 'butt' : 'round'; g.lineJoin = 'round';
    var c = st.t === 'c' ? lead(g, st.c) : COL[st.c]; if (st.t === 'c' && c && c.setTransform && window.DOMMatrix) c.setTransform(new DOMMatrix().scale(1 / k));
    if (st.t === 'h') { g.globalAlpha = .38; g.globalCompositeOperation = 'multiply'; }
    if (st.pr && st.t !== 'h') { g.fillStyle = c; g.fill(new Path2D(skin(st))); } else { g.strokeStyle = c; g.lineWidth = st.w; g.stroke(new Path2D(spine(st.p))); }
    g.restore();
  }
  /* for paper, thumbnails and grown-ups: the same ink as lines that stay sharp at any size */
  Pen.svg = function (list) {
    return (Array.isArray(list) ? list : []).map(function (s) {
      var st = Pen.unpack(s); if (!st || !st.p.length) return '';
      if (st.pr && st.t !== 'h') return '<path d="' + skin(st) + '" fill="' + COL[st.c] + '"' + (st.t === 'c' ? ' opacity=".8"' : '') + '/>';
      return '<path d="' + spine(st.p) + '" fill="none" stroke="' + COL[st.c] + '" stroke-width="' + st.w + '" stroke-linejoin="round" stroke-linecap="' + (st.t === 'h' ? 'butt' : 'round') + '"' + (st.t === 'h' ? ' opacity=".38" style="mix-blend-mode:multiply"' : st.t === 'c' ? ' opacity=".8"' : '') + '/>';
    }).join('');
  };
  function typed(x) { return 'left:' + Math.round(x.x) + 'px;top:' + Math.round(x.y) + 'px;' + (x.w > 0 ? 'width:' + Math.round(x.w) + 'px;' : 'max-width:' + Math.max(120, 990 - Math.round(x.x)) + 'px;') + 'font-size:' + Math.round(x.s) + 'px;color:' + (COL[x.c] || COL.k); }
  Pen.words = function (list, h) {
    var v = (Array.isArray(list) ? list : []).filter(Pen.validText); if (!v.length) return '';
    return '<foreignObject x="0" y="0" width="1000" height="' + h + '"><div xmlns="http://www.w3.org/1999/xhtml" style="position:relative;width:1000px;height:' + h + 'px">' + v.map(function (x) { return '<div dir="auto" style="position:absolute;white-space:pre-wrap;overflow-wrap:anywhere;font-weight:600;line-height:1.3;' + typed(x) + '">' + esc(x.t) + '</div>'; }).join('') + '</div></foreignObject>';
  };

  /* ---------- held still: a line made straight, a loop made round, a box made square ---------- */
  Pen.tidy = function (p) {
    var a = p[0], b = p[p.length - 1], len = 0, x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; p.forEach(function (q, i) { if (i) len += Math.hypot(q[0] - p[i - 1][0], q[1] - p[i - 1][1]); x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); });
    if (len < 90) return null; var gap = Math.hypot(a[0] - b[0], a[1] - b[1]), mp = p.reduce(function (s, q) { return s + (q[2] || .5); }, 0) / p.length, pt = function (x, y) { return [x, y, mp]; };
    if (gap > len * .86) {
      var ang = Math.atan2(b[1] - a[1], b[0] - a[0]), near = Math.round(ang / (Math.PI / 4)) * Math.PI / 4; if (Math.abs(ang - near) < .07) b = [a[0] + Math.cos(near) * gap, a[1] + Math.sin(near) * gap];
      return { k: 'line', p: [pt(a[0], a[1]), pt((a[0] + b[0]) / 2, (a[1] + b[1]) / 2), pt(b[0], b[1])] };
    }
    if (gap < len * .22) {
      var cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, rx = (x1 - x0) / 2, ry = (y1 - y0) / 2; if (rx < 14 || ry < 14) return null;
      var eO = 0, eB = 0; p.forEach(function (q) { eO += Math.abs(Math.hypot((q[0] - cx) / rx, (q[1] - cy) / ry) - 1); eB += Math.min(Math.abs(Math.abs(q[0] - cx) - rx) / rx, Math.abs(Math.abs(q[1] - cy) - ry) / ry); });
      if (Math.min(eO, eB) / p.length > .16) return null; if (Math.abs(rx - ry) / Math.max(rx, ry) < .16) rx = ry = (rx + ry) / 2;
      var o = [], i; if (eO <= eB) { for (i = 0; i <= 40; i++) o.push(pt(cx + Math.cos(i / 20 * Math.PI) * rx, cy + Math.sin(i / 20 * Math.PI) * ry)); return { k: 'round', p: o }; }
      [[-1, -1], [1, -1], [1, 1], [-1, 1], [-1, -1]].forEach(function (c, j, all) { var q = pt(cx + c[0] * rx, cy + c[1] * ry); o.push(q, q.slice()); if (all[j + 1]) o.push(pt(cx + (c[0] + all[j + 1][0]) / 2 * rx, cy + (c[1] + all[j + 1][1]) / 2 * ry)); });
      return { k: 'box', p: o };
    }
    return null;
  };

  /* ---------- the tools, as real things in a tray ---------- */
  function body(t, c) {
    var wood = '<linearGradient id="pn-w" x1="0" x2="1"><stop stop-color="#e9c48d"/><stop offset=".5" stop-color="#f7e0b6"/><stop offset="1" stop-color="#c99a5b"/></linearGradient>', shade = '<linearGradient id="pn-s" x1="0" x2="1"><stop stop-color="#000" stop-opacity=".28"/><stop offset=".32" stop-color="#fff" stop-opacity=".34"/><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".34"/></linearGradient>';
    var S = { p: '<path d="M17 4l5 15h-10z" fill="#e8e6df"/><path d="M17 4l1.9 5.700h-3.800z" fill="' + c + '"/><rect x="9" y="19" width="16" height="6" rx="1.500" fill="#cfa75c"/><path d="M8 25h18v45H8z" fill="#1d3b45"/><rect x="8" y="34" width="18" height="4" fill="' + c + '"/><path d="M8 19h18v51H8z" fill="url(#pn-s)"/>',
      c: '<path d="M17 4l8 19H9z" fill="url(#pn-w)"/><path d="M17 4l2.900 7h-5.800z" fill="' + c + '"/><path d="M9 23q2-3 4 0q2-3 4 0q2-3 4 0q2-3 4 0v47H9z" fill="' + c + '"/><path d="M9 23h16v47H9z" fill="url(#pn-s)"/>',
      h: '<path d="M12 6l10 4v9H12z" fill="' + c + '" opacity=".85"/><path d="M10 19h14l3 9H7z" fill="#e8e6df"/><path d="M7 28h20v42H7z" fill="#f5f2e9"/><rect x="7" y="36" width="20" height="9" fill="' + c + '" opacity=".85"/><path d="M7 19h20v51H7z" fill="url(#pn-s)"/>',
      e: '<rect x="6" y="8" width="22" height="26" rx="6" fill="#ee9ba0"/><rect x="6" y="26" width="22" height="44" fill="#3d7f9b"/><path d="M6 32h22M6 37h22" stroke="#fff" stroke-width="1.600" opacity=".7"/><path d="M6 8h22v62H6z" fill="url(#pn-s)" opacity=".7"/>',
      x: '<rect x="4" y="14" width="26" height="26" rx="6" fill="#f7f4ea"/><path d="M4 33h26v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z" fill="#c9c2ae"/><text x="17" y="31" text-anchor="middle" font-size="16" font-weight="700" fill="#22262b" font-family="Quicksand,sans-serif">' + (A.ar() ? 'أ' : 'a') + '</text><rect x="4" y="46" width="26" height="24" rx="5" fill="#dcd6c4"/>' };
    return '<svg viewBox="0 0 34 70" aria-hidden="true"><defs>' + wood + shade + '</defs>' + S[t] + '</svg>';
  }
  var TN = { p: ['Pen', 'قلم حبر'], c: ['Pencil', 'قلم رصاص'], h: ['Highlighter', 'قلم تمييز'], e: ['Rubber', 'ممحاة'], x: ['Type words', 'اكتب بلوحة المفاتيح'] };
  var svg = function (d) { return '<svg class="ic" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.900" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; };
  var IC = { undo: svg('<path d="M9 14L4 9l5-5"/><path d="M4 9h10.500a5.500 5.500 0 0 1 0 11H11"/>'), redo: svg('<path d="M15 14l5-5-5-5"/><path d="M20 9H9.500a5.500 5.500 0 0 0 0 11H13"/>'), zoom: svg('<circle cx="11" cy="11" r="6.500"/><path d="M16 16l4.500 4.500M8.500 11h5M11 8.500v5"/>'), hand: svg('<path d="M7 12V6.500a1.500 1.500 0 0 1 3 0V11M10 10.500v-6a1.500 1.500 0 0 1 3 0v6M13 11V6a1.500 1.500 0 0 1 3 0v6M16 9.500a1.500 1.500 0 0 1 3 0V15a6 6 0 0 1-6 6h-1c-2.500 0-3.800-1-5-3l-2.700-4.400a1.500 1.500 0 0 1 2.500-1.600L7 13.500"/>') };
  var W = { p: [3, 5, 9], c: [4, 7, 13], h: [26, 38, 56] };
  Pen.pick = { t: 'p', c: 'k', hc: 'y', s: 1 };

  /* ---------- the sheet ----------
     o: {h, bg (svg text), data {s, x, mk}, red (a grown-up marking), edit, over (html drawn above), size (typed words), change()} */
  Pen.mount = function (host, o) {
    var H = o.h, data = o.data, key = o.red ? 'mk' : 's', tk = o.red ? 'mx' : 'x', other = o.red ? 'x' : 'mx', edit = o.edit !== false, pk = o.red ? { t: 'p', c: 'r', hc: 'y', s: 0 } : Pen.pick, dead = false, zoom = 1, base = 1, cur = null, undo = [], redo = [], touches = {}, pan = null, hold = 0, raf = 0;
    data[key] = data[key] || []; data[tk] = data[tk] || [];
    var cols = o.red ? ['r', 'b'] : ['k', 'b', 'g', 'o', 'y', 'n', 'v', 't'];
    host.innerHTML = '<div class="pn' + (edit ? '' : ' look') + '"><div class="pn-stage"><div class="pn-room"><div class="pn-sheet" role="group" aria-label="' + esc(o.label || L(['Your page', 'صفحتك'])) + '"><svg class="pn-bg" viewBox="0 0 1000 ' + H + '" direction="ltr" aria-hidden="true"></svg><canvas class="pn-cv"></canvas><canvas class="pn-cv live"></canvas><div class="pn-type"></div></div></div></div>' +
      (edit ? '<div class="pn-tray" role="toolbar" aria-label="' + esc(L(['Writing tools', 'أدوات الكتابة'])) + '"><div class="pn-tools">' + ['p', 'c', 'h', 'e', 'x'].filter(function (t) { return !o.red || t !== 'c'; }).map(function (t) { return '<button type="button" class="pn-t" data-pt="' + t + '" aria-label="' + esc(L(TN[t])) + '" title="' + esc(L(TN[t])) + '"></button>'; }).join('') + '</div>' +
        '<button type="button" class="pn-dot" data-pop aria-expanded="false" aria-label="' + esc(L(['Colour and thickness', 'اللون والسماكة'])) + '"><i></i></button>' +
        '<div class="pn-pop" hidden><div class="pn-cols">' + cols.map(function (c) { return '<button type="button" class="pn-c" data-pc="' + c + '" style="--c:' + COL[c] + '" aria-label="' + esc(L(CN[c])) + '"></button>'; }).join('') + '</div><div class="pn-ws">' + [0, 1, 2].map(function (i) { return '<button type="button" class="pn-w" data-pw="' + i + '" aria-label="' + esc(L([['Thin', 'رفيع'], ['Medium', 'متوسط'], ['Thick', 'سميك']][i])) + '"><i style="--w:' + [3, 6, 11][i] + 'px"></i></button>'; }).join('') + '</div></div>' +
        '<div class="pn-side"><button type="button" class="pn-b" data-pu aria-label="' + esc(L(['Undo', 'تراجع'])) + '">' + IC.undo + '</button><button type="button" class="pn-b" data-pr aria-label="' + esc(L(['Redo', 'أعد'])) + '">' + IC.redo + '</button><button type="button" class="pn-b" data-pf aria-pressed="false" hidden aria-label="' + esc(L(['Write with a finger too', 'اكتب بالإصبع أيضًا'])) + '" title="' + esc(L(['Write with a finger too', 'اكتب بالإصبع أيضًا'])) + '">' + IC.hand + '</button><button type="button" class="pn-b" data-pz aria-pressed="false" aria-label="' + esc(L(['Closer', 'أقرب'])) + '">' + IC.zoom + '</button></div>' + (o.extra || '') + '</div>' : '') + '</div>';
    var root = host.firstChild, q = function (s) { return root.querySelector(s); }, qa = function (s) { return Array.prototype.slice.call(root.querySelectorAll(s)); };
    var stage = q('.pn-stage'), room = q('.pn-room'), sheet = q('.pn-sheet'), bg = q('.pn-bg'), cv = q('.pn-cv'), lv = q('.live'), ty = q('.pn-type'), g = cv.getContext('2d'), l = lv.getContext('2d', { desynchronized: true }) || lv.getContext('2d');
    var penOnly = function () { return !!A.S.penSeen && !Pen.finger; };
    function width() { return base * zoom; }
    function size() {
      if (dead) return; var aw = Math.max(200, stage.clientWidth - (o.tight ? 2 : 20)), ah = Math.max(160, stage.clientHeight - (o.tight ? 2 : 20)), whole = o.grow ? aw : Math.min(aw, ah * 1000 / H);
      base = whole < aw * .6 && !o.grow ? Math.min(aw, whole * 1.35) : whole; paint(true);
    }
    function paint(fresh) {
      var w = width(), h = w * H / 1000, d = Math.min(window.devicePixelRatio || 1, 2.5); if (w * h * d * d > 9e6) d = Math.sqrt(9e6 / (w * h));
      if (fresh) { sheet.style.width = w + 'px'; sheet.style.height = h + 'px'; [cv, lv].forEach(function (c) { c.width = Math.round(w * d); c.height = Math.round(h * d); }); ty.style.transform = 'scale(' + w / 1000 + ')'; ty.style.height = H + 'px'; }
      g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height); var k = cv.width / 1000;
      (o.red ? data.s || [] : []).concat(data[key], o.red ? [] : data.mk || []).forEach(function (s) { var st = Pen.unpack(s); if (st) ink(g, st, k); });
    }
    function live() { raf = 0; l.setTransform(1, 0, 0, 1, 0, 0); l.clearRect(0, 0, lv.width, lv.height); if (cur && cur.p) ink(l, cur, lv.width / 1000); }
    function soon() { if (!raf) raf = requestAnimationFrame(live); }
    var snap = function () { return JSON.stringify([data[key], data[tk]]); };
    function change(was) { undo.push(was); if (undo.length > 80) undo.shift(); redo = []; buttons(); if (o.change) o.change(); }
    function go(from, to) { if (!from.length) return; to.push(snap()); var v = JSON.parse(from.pop()); data[key] = v[0]; data[tk] = v[1]; paint(); words(); buttons(); if (o.change) o.change(); }
    function buttons() {
      if (!edit) return; q('[data-pu]').disabled = !undo.length; q('[data-pr]').disabled = !redo.length;
      var hi = pk.t === 'h', c = COL[hi ? pk.hc : pk.c]; qa('.pn-t').forEach(function (b) { var t = b.dataset.pt, on = t === pk.t; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); b.innerHTML = body(t, COL[t === 'h' ? pk.hc : pk.c]); });
      qa('.pn-c').forEach(function (b) { var on = b.dataset.pc === (hi ? pk.hc : pk.c); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); qa('.pn-w').forEach(function (b) { var on = +b.dataset.pw === pk.s; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
      q('.pn-dot').style.setProperty('--c', c); root.dataset.tool = pk.t; var f = q('[data-pf]'); f.hidden = !A.S.penSeen; f.setAttribute('aria-pressed', !!Pen.finger); f.classList.toggle('on', !!Pen.finger); var z = q('[data-pz]'); z.classList.toggle('on', zoom > 1); z.setAttribute('aria-pressed', zoom > 1);
    }
    function pt(e) { var r = sheet.getBoundingClientRect(), k = 1000 / r.width; return [Math.max(0, Math.min(1000, (e.clientX - r.left) * k)), Math.max(0, Math.min(H, (e.clientY - r.top) * k)), e.pressure || .5]; }
    function rub(p) { var r = 12, list = data[key]; for (var i = list.length - 1; i >= 0; i--) { var st = Pen.unpack(list[i]); if (!st) { list.splice(i, 1); continue; } var R = r + st.w / 2, hit = st.p.some(function (a, j) { var b = st.p[Math.min(j + 1, st.p.length - 1)], dx = b[0] - a[0], dy = b[1] - a[1], n = dx * dx + dy * dy, u = n ? Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / n)) : 0; return Math.hypot(a[0] + dx * u - p[0], a[1] + dy * u - p[1]) < R; }); if (hit) { list.splice(i, 1); cur.hit = true; paint(); } } }
    function settle(e) { clearTimeout(hold); if (!cur || !cur.p || cur.t === 'h' || cur.set) return; hold = setTimeout(function () { if (!cur || !cur.p || cur.set) return; var f = Pen.tidy(cur.p); if (!f) return; cur.set = f.k; cur.p = f.p; A.N.haptic('tick'); soon(); }, 520); }
    function drop() { clearTimeout(hold); cur = null; soon(); }
    if (edit) {
      sheet.addEventListener('pointerdown', function (e) {
        if (e.target.closest && e.target.closest('.pn-tx')) return; if (e.button > 0 && e.pointerType === 'mouse') return;
        close();
        if (e.pointerType === 'pen' && !A.S.penSeen) { A.S.penSeen = 1; A.save(); buttons(); }
        if (e.pointerType === 'touch') { touches[e.pointerId] = [e.clientX, e.clientY]; var ids = Object.keys(touches); if (ids.length === 2) { if (cur && cur.was) { data[key] = JSON.parse(cur.was)[0]; paint(); } drop(); pan = { ids: ids, z: zoom, d: apart(ids), at: middle(ids), l: stage.scrollLeft, t: stage.scrollTop }; try { sheet.setPointerCapture(e.pointerId); } catch (x) { } return; } if (penOnly()) { pan = { one: e.pointerId, at: [e.clientX, e.clientY], l: stage.scrollLeft, t: stage.scrollTop }; try { sheet.setPointerCapture(e.pointerId); } catch (x) { } return; } }
        if (pan || cur) return; var p = pt(e), t = e.buttons & 32 ? 'e' : pk.t; if (t === 'x') { e.preventDefault(); write(p); return; }
        e.preventDefault(); try { sheet.setPointerCapture(e.pointerId); } catch (x) { }
        if (document.activeElement && ty.contains(document.activeElement)) document.activeElement.blur();
        if (t === 'e') { cur = { id: e.pointerId, rub: true, was: snap() }; rub(p); return; }
        var pr = e.pointerType === 'pen' && e.pressure > 0; cur = { id: e.pointerId, t: t, c: t === 'h' ? pk.hc : pk.c, w: W[t][pk.s], pr: pr, p: [p], was: snap() }; soon();
      });
      sheet.addEventListener('pointermove', function (e) {
        if (touches[e.pointerId]) touches[e.pointerId] = [e.clientX, e.clientY];
        if (pan) { if (pan.one != null) { if (e.pointerId === pan.one) { stage.scrollLeft = pan.l + pan.at[0] - e.clientX; stage.scrollTop = pan.t + pan.at[1] - e.clientY; } return; } if (!touches[pan.ids[0]] || !touches[pan.ids[1]]) return; var m = middle(pan.ids), nz = Math.max(1, Math.min(4, pan.z * apart(pan.ids) / pan.d)); if (Math.abs(nz - zoom) > .03) { zoom = nz; paint(true); buttons(); } var k = zoom / pan.z; stage.scrollLeft = (pan.l + pan.at[0]) * k - m[0]; stage.scrollTop = (pan.t + pan.at[1]) * k - m[1]; return; }
        if (!cur || cur.id !== e.pointerId) return; e.preventDefault();
        var ev = e.getCoalescedEvents ? e.getCoalescedEvents() : null; (ev && ev.length ? ev : [e]).forEach(function (x) {
          var p = pt(x); if (cur.rub) { rub(p); return; } var z = cur.p[cur.p.length - 1];
          if (cur.set) { if (cur.set === 'line') cur.p = [cur.p[0], [(cur.p[0][0] + p[0]) / 2, (cur.p[0][1] + p[1]) / 2, z[2]], [p[0], p[1], z[2]]]; return; }
          var far = Math.hypot(p[0] - z[0], p[1] - z[1]); if (far < 1.2) return; if (cur.pr) p[2] = z[2] * .6 + p[2] * .4; if (far > 5) settle(); cur.p.push(p);
        }); if (!cur.rub) soon();
      });
      var up = function (e) {
        delete touches[e.pointerId]; if (pan) { if (pan.one === e.pointerId || !Object.keys(touches).length) pan = null; return; } if (!cur || cur.id !== e.pointerId) return; clearTimeout(hold); var c = cur; cur = null;
        if (c.rub) { if (c.hit) change(c.was); return; } if (e.type === 'pointercancel' && c.p.length < 4) { soon(); return; }
        c.p = c.set === 'box' ? c.p : thin(c.p, c.pr ? .7 : .9); if (c.p.length > 1900) c.p = thin(c.p, 2.4); var s = Pen.pack(c); data[key].push(s); var st = Pen.unpack(s); if (st) ink(g, st, cv.width / 1000); soon(); change(c.was);
      };
      sheet.addEventListener('pointerup', up); sheet.addEventListener('pointercancel', up);
      stage.addEventListener('wheel', function (e) { if (!e.ctrlKey) return; e.preventDefault(); set(zoom * (e.deltaY < 0 ? 1.12 : .89), e.clientX, e.clientY); }, { passive: false });
      root.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return; var d = b.dataset;
        if (d.pt) { if (pk.t === d.pt && 'pch'.indexOf(d.pt) >= 0) toggle(); else close(); pk.t = d.pt; buttons(); } else if (d.pc) { if (pk.t === 'h') pk.hc = d.pc; else { pk.c = d.pc; if (pk.t === 'e') pk.t = 'p'; } buttons(); } else if (d.pw) { pk.s = +d.pw; buttons(); } else if (d.pop != null) toggle(); else if (d.pu != null) go(undo, redo); else if (d.pr != null) go(redo, undo); else if (d.pf != null) { Pen.finger = !Pen.finger; buttons(); } else if (d.pz != null) { set(zoom > 1 ? 1 : 2); }
      });
    }
    function apart(i) { return Math.max(20, Math.hypot(touches[i[0]][0] - touches[i[1]][0], touches[i[0]][1] - touches[i[1]][1])); }
    function middle(i) { return [(touches[i[0]][0] + touches[i[1]][0]) / 2, (touches[i[0]][1] + touches[i[1]][1]) / 2]; }
    function set(z, x, y) { z = Math.max(1, Math.min(4, z)); var r = stage.getBoundingClientRect(), cx = (x || r.left + r.width / 2) - r.left, cy = (y || r.top + r.height / 2) - r.top, k = z / zoom, a = stage.scrollLeft, b = stage.scrollTop; zoom = z; paint(true); stage.scrollLeft = (a + cx) * k - cx; stage.scrollTop = (b + cy) * k - cy; buttons(); }
    function toggle() { var p = q('.pn-pop'); p.hidden = !p.hidden; q('.pn-dot').setAttribute('aria-expanded', !p.hidden); }
    function close() { var p = q('.pn-pop'); if (p && !p.hidden) toggle(); }
    /* typed words sit on the same page as the ink */
    function words() {
      ty.innerHTML = ''; data[tk] = data[tk].filter(Pen.validText);
      (data[other] || []).filter(Pen.validText).forEach(function (x) { put(x, 'div'); });
      data[tk].forEach(function (x) { var d = put(x, edit ? 'button' : 'div'); if (edit) d.onclick = function () { write(null, x); }; });
    }
    function put(x, tag) {
      var d = document.createElement(tag); d.className = 'pn-tx'; d.dir = 'auto'; d.style.cssText = typed(x); d.textContent = x.t; ty.appendChild(d); return d;
    }
    function write(p, x) {
      var was = snap(), nu = !x; x = x || { x: Math.min(820, p[0]), y: Math.max(0, Math.min(H - 60, p[1] - 24)), s: o.size || 38, c: pk.c, t: '' };
      var a = document.createElement('textarea'); a.className = 'pn-tx ed'; a.dir = 'auto'; a.rows = 1; a.maxLength = 2000; a.value = x.t; a.setAttribute('aria-label', L(['Type here', 'اكتب هنا'])); a.style.cssText = typed(x) + (x.w > 0 ? '' : ';width:' + (990 - Math.round(x.x)) + 'px');
      var fit = function () { a.style.height = 'auto'; a.style.height = a.scrollHeight + 'px'; }; words(); if (!nu) { var i = data[tk].indexOf(x), n = (data[other] || []).length; if (ty.children[n + i]) ty.children[n + i].hidden = true; }
      ty.appendChild(a); a.oninput = fit; a.onkeydown = function (e) { e.stopPropagation(); if (e.key === 'Escape') a.blur(); };
      var over = false; a.onblur = function () { if (over) return; over = true; var t = a.value.replace(/\s+$/, ''); if (t === x.t && !nu) { words(); return; } if (nu && !t) { words(); return; } if (!t) data[tk].splice(data[tk].indexOf(x), 1); else { x.t = t; if (nu) data[tk].push(x); } words(); change(was); };
      setTimeout(function () { a.focus(); fit(); }, 0);
    }
    function keys(e) { if (!edit || !(e.ctrlKey || e.metaKey) || /TEXTAREA|INPUT/.test((document.activeElement || {}).tagName || '')) return; var k = e.key.toLowerCase(); if (k === 'z' || k === 'y') { e.preventDefault(); if (k === 'y' || e.shiftKey) go(redo, undo); else go(undo, redo); } }
    var ro = window.ResizeObserver ? new ResizeObserver(function () { clearTimeout(size.t); size.t = setTimeout(size, 40); }) : null; if (ro) ro.observe(stage); else addEventListener('resize', size); document.addEventListener('keydown', keys);
    var api = {
      bg: function (s) { bg.innerHTML = s; }, paint: function () { paint(); words(); }, size: size, root: root, sheet: sheet,
      clear: function () { if (!data[key].length && !data[tk].length) return; var was = snap(); data[key] = []; data[tk] = []; paint(); words(); change(was); },
      /* the page writes itself again, in the order it was written: how a letter was formed shows a grown-up more than the finished letter */
      replay: function (done) {
        var list = data.s.slice(), i = 0, j = 0, k = cv.width / 1000, id = 0, step = Math.max(2, Math.round(list.reduce(function (n, s) { var u = Pen.unpack(s); return n + (u ? u.p.length : 0); }, 0) / 420)); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height);
        (function tick() { if (dead) return; var st = Pen.unpack(list[i] || ''); if (!st) { cur = null; live(); paint(); if (done) done(); return; } j += step; cur = Object.assign({}, st, { p: st.p.slice(0, Math.max(1, j)) }); live(); if (j >= st.p.length) { ink(g, st, k); i++; j = 0; } id = requestAnimationFrame(tick); })();
      },
      off: function () { if (document.activeElement && ty.contains(document.activeElement)) document.activeElement.blur(); dead = true; clearTimeout(hold); if (ro) ro.disconnect(); else removeEventListener('resize', size); document.removeEventListener('keydown', keys); }
    };
    api.bg(o.bg || ''); words(); buttons(); size(); return api;
  };
})();
