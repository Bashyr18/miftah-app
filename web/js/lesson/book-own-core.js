/* Workbook pages written for one lesson each: core (Arabic, mathematics, thinking). See book-own.js and book-pages.js.
   Arabic words and sentences stay in Arabic and run from right to left in both languages. No sacred text is copied for tracing or decoration. */
(function () {
  'use strict';
  var A = window.A, L = A.L, esc = A.esc, Book = window.Book, P = Book.for, T = Book.T, K = Book.kit;
  var line = K.line, rect = K.rect, circ = K.circ, text = K.text, para = K.para, mx = K.mx;
  var LN = '#b9cbd0', LT = '#dfe8e9', INK = '#2b4a52', GO = '#a9792b', KEY = '#1d7a52', RED = '#c4513a';
  var r1 = function (v) { return Math.round(v * 10) / 10; };
  var ar = function () { return A.ar(); };
  var gap = function () { return A.stage() <= 1 ? 92 : A.stage() === 2 ? 70 : 60; };
  var two = function (s) { var i = s.indexOf('|'); if (i < 0) return [s, s]; return [s.slice(0, i).trim(), s.slice(i + 1).trim()]; };
  function rules(x, y, w, n, g) { var b = '', i; for (i = 1; i <= n; i++) b += line(x, y + i * g, x + w, y + i * g); return b; }
  function squares(x, y, w, h, s, c) { var b = '', i; for (i = 0; i <= w / s + .01; i++) b += line(x + i * s, y, x + i * s, y + h, c || LT, 1.5); for (i = 0; i <= h / s + .01; i++) b += line(x, y + i * s, x + w, y + i * s, c || LT, 1.5); return b; }
  function arBox(x, y, w, h, html, s, o) {
    o = o || {};
    return '<foreignObject x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '"><div xmlns="http://www.w3.org/1999/xhtml" dir="rtl" lang="ar" style="font-family:Amiri,\'Plex Arabic\',serif;font-size:' + (s || 46) + 'px;line-height:' + (o.lh || 1.45) + ';font-weight:' + (o.b || 700) + ';color:' + (o.f || INK) + ';text-align:' + (o.a || 'center') + '">' + html + '</div></foreignObject>';
  }
  function head(x, y, t) { return para(mx(x, 960), y - 34, 960, 56, two(t), 28, { f: GO }); }
  var pair = function (h, fn) { return { h: h, bg: function () { return fn(false); }, key: function () { return fn(true); } }; };
  var hi = function (t, c) { return '<span style="background:' + (c || '#f6d98c') + ';border-radius:6px;padding:0 4px">' + t + '</span>'; };

  /* ---------- 1. Arabic practice rows: given prompt -> writing box with baseline ---------- */
  T.c_ar = function (o) {
    var rh = o.rh || (o.r.length >= 6 ? 138 : 156), g = gap(), y0 = 72 + o.r.length * rh;
    var h = y0 + (o.own ? 54 + 2 * g + 16 : 12), fs = o.s || 48;
    var h1 = two(o.h1 || 'Start with|البداية'), h2 = two(o.h2 || 'Write here|اكتب هنا');
    return pair(h, function (key) {
      var b = '<rect x="3" y="3" width="994" height="60" rx="16" fill="#f3e9d2"/>'
        + para(mx(20, 350), 16, 350, 44, h1, 26, { a: 'center', f: GO })
        + para(mx(430, 550), 16, 550, 44, h2, 26, { a: 'center', f: GO });
      o.r.forEach(function (q, i) {
        var y = 72 + i * rh, gx = mx(18, 350), ax = mx(384, 34), wx = mx(430, 550);
        b += rect(3, y + 3, 994, rh - 12);
        b += rect(gx, y + 14, 350, rh - 34, { r: 14, f: '#fffaf0', s: '#d9c08a', w: 2.5 });
        if (/\|/.test(q[0])) b += para(gx + 10, y + 26, 330, rh - 52, two(q[0]), 28, { a: 'center' });
        else b += arBox(gx + 8, y + (q[2] ? 14 : 26), 334, rh - 44, esc(ar() ? A.num(q[0]) : q[0]), q[0].length > 14 ? Math.min(fs, 36) : fs);
        if (q[2]) b += para(gx + 10, y + rh - 54, 330, 34, two(q[2]), 21, { a: 'center', f: GO, b: 600 });
        /* arrow from given to writing box */
        var ay = y + rh / 2 - 2;
        if (ar()) b += line(ax + 30, ay, ax + 4, ay, GO, 4) + '<path d="M' + r1(ax + 12) + ' ' + r1(ay - 9) + 'L' + r1(ax + 2) + ' ' + r1(ay) + 'L' + r1(ax + 12) + ' ' + r1(ay + 9) + '" fill="none" stroke="' + GO + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>';
        else b += line(ax + 4, ay, ax + 30, ay, GO, 4) + '<path d="M' + r1(ax + 22) + ' ' + r1(ay - 9) + 'L' + r1(ax + 32) + ' ' + r1(ay) + 'L' + r1(ax + 22) + ' ' + r1(ay + 9) + '" fill="none" stroke="' + GO + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>';
        /* writing box + dotted baseline */
        b += rect(wx, y + 14, 550, rh - 34, { r: 14, s: INK, w: 2.5 });
        b += line(wx + 24, y + rh - 44, wx + 526, y + rh - 44, LN, 2, '10 8');
        if (key && q[1]) b += arBox(wx + 14, y + 20, 522, rh - 46, esc(q[1]), q[1].length > 18 ? Math.min(fs, 34) : fs, { f: KEY });
      });
      if (o.own) b += head(20, y0 + 38, o.own) + rules(20, y0 + 50, 960, 2, g);
      return b;
    });
  };

  /* ---------- 2. Arabic passage to mark / vocalise / distil, followed by questions ---------- */
  T.c_ar_mark = function (o) {
    var fs = o.s || 40, lh = o.lh || 2.05, rows = o.t.split('/').length;
    var th = Math.max(190, rows * fs * lh + 54), g = gap(), y = th + 16;
    var at = o.q.map(function (q) { var a = y; y += 56 + q[1] * g + 16; return a; });
    var linesHtml = function (t) { return esc(t).split('/').map(function (q) { return q.trim(); }).join('<br/>'); };
    function draw(key) {
      var body = key && o.k ? o.k : linesHtml(o.t);
      var b = rect(3, 3, 994, th, { f: '#fffaf0', s: '#d9c08a' }) + arBox(32, 18, 936, th - 26, body, fs, { lh: lh, a: 'right', f: key && o.k ? INK : INK });
      b += o.q.map(function (q, i) {
        var r = head(18, at[i] + 40, q[0]) + rules(18, at[i] + 50, 964, q[1], g);
        if (key && q[2]) r += para(mx(26, 948), at[i] + 54, 948, q[1] * g, two(q[2]), 26, { f: KEY, b: 600 });
        return r;
      }).join('');
      return b;
    }
    var out = { h: y, bg: function () { return draw(false); } };
    if (o.k || o.q.some(function (q) { return q[2]; })) out.key = function () { return draw(true); };
    return out;
  };

  /* ---------- 3. Laid-out column arithmetic & long division on squared paper ---------- */
  T.c_col = function (o) {
    var s = 44, cw = 488, ch = 486;
    function dig(x, y, v, f, sz) {
      return '<text x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="middle" font-size="' + (sz || 34) + '" font-weight="700" fill="' + (f || INK) + '" direction="ltr">' + esc(A.num(String(v))) + '</text>';
    }
    function putRight(gx, gy, row, colRight, numStr, f) {
      var st = String(numStr), b = '';
      for (var k = 0; k < st.length; k++) {
        var col = colRight - (st.length - 1 - k);
        b += dig(gx + (col + .5) * s, gy + (row + .75) * s, st[k], f);
      }
      return b;
    }
    return pair(1000, function (key) {
      return o.items.map(function (q, i) {
        var cx = (i % 2) * 506 + 3, cy = Math.floor(i / 2) * 500 + 3;
        var gx = cx + 46, gy = cy + 56, cols = 9, rows = 9;
        var b = rect(cx, cy, cw, ch, { r: 18 }) + squares(gx, gy, cols * s, rows * s, s, LT);
        b += circ(cx + 30, cy + 30, 18, { f: '#f3e9d2', s: GO, w: 2 }) + text(cx + 30, cy + 39, String(i + 1), 24, { f: GO });
        var a = q[0], d = q[1], cr = 6;
        if (o.op === '+' || o.op === '−' || o.op === '×') {
          var ans = o.op === '+' ? a + d : o.op === '−' ? a - d : a * d;
          /* carry/borrow guide boxes on row 1 */
          for (var c = cr - String(Math.max(a, d)).length; c <= cr; c++) b += rect(gx + c * s + 6, gy + 1 * s + 6, s - 12, s - 12, { r: 6, s: '#d9c08a', w: 1.5, d: '4 4' });
          b += putRight(gx, gy, 2, cr, a, INK);
          b += dig(gx + (cr - Math.max(String(a).length, String(d).length) - .5) * s, gy + 3.75 * s, o.op, GO, 34);
          b += putRight(gx, gy, 3, cr, d, INK);
          b += line(gx + 1.5 * s, gy + 4 * s, gx + (cr + 1.3) * s, gy + 4 * s, INK, 4);
          b += line(gx + 1.5 * s, gy + 5.1 * s, gx + (cr + 1.3) * s, gy + 5.1 * s, LN, 2);
          if (key) b += putRight(gx, gy, 4, cr, ans, KEY);
        } else if (o.op === 'mul2') {
          var p1 = a * (d % 10), p2 = a * Math.floor(d / 10) * 10, tot = a * d;
          b += putRight(gx, gy, 1, cr, a, INK);
          b += dig(gx + (cr - 3.5) * s, gy + 2.75 * s, '×', GO, 34);
          b += putRight(gx, gy, 2, cr, d, INK);
          b += line(gx + 2 * s, gy + 3 * s, gx + (cr + 1.2) * s, gy + 3 * s, INK, 4);
          b += line(gx + 2 * s, gy + 5 * s, gx + (cr + 1.2) * s, gy + 5 * s, INK, 3);
          if (key) {
            b += putRight(gx, gy, 3, cr, p1, KEY);
            b += putRight(gx, gy, 4, cr, p2, KEY);
            b += putRight(gx, gy, 5, cr, tot, KEY);
          }
        } else if (o.op === 'div' || o.op === 'ldiv') {
          var qt = Math.floor(a / d), rem = a % d, aStr = String(a), dStr = String(d);
          var startCol = 3;
          b += putRight(gx, gy, 2, startCol - 1, dStr, GO);
          /* division bracket */
          var bx = gx + startCol * s, by = gy + 2 * s;
          b += '<path d="M' + r1(bx - 4) + ' ' + r1(by + s) + 'Q' + r1(bx + 8) + ' ' + r1(by + s / 2) + ' ' + r1(bx) + ' ' + r1(by) + 'H' + r1(bx + (aStr.length + .5) * s) + '" fill="none" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>';
          for (var j = 0; j < aStr.length; j++) b += dig(gx + (startCol + j + .5) * s, gy + 2.75 * s, aStr[j], INK);
          if (key) {
            b += putRight(gx, gy, 1, startCol + aStr.length - 1, qt, KEY);
            if (o.op === 'ldiv') {
              var cur = 0, row = 3;
              for (var p = 0; p < aStr.length; p++) {
                cur = cur * 10 + Number(aStr[p]);
                var qd = Math.floor(cur / d);
                if (qd > 0 || row > 3) {
                  var sub = qd * d, nxt = cur - sub;
                  if (row <= 7) {
                    b += dig(gx + (startCol + p - String(sub).length - .3) * s, gy + (row + .75) * s, '−', KEY, 26);
                    b += putRight(gx, gy, row, startCol + p, sub, KEY);
                    b += line(gx + (startCol + Math.max(0, p - String(sub).length)) * s, gy + (row + 1) * s, gx + (startCol + p + 1) * s, gy + (row + 1) * s, KEY, 2.5);
                    row++;
                    var bring = p + 1 < aStr.length ? String(nxt) + aStr[p + 1] : String(nxt);
                    if (row <= 8) b += putRight(gx, gy, row, p + 1 < aStr.length ? startCol + p + 1 : startCol + p, bring, KEY);
                    row++;
                  }
                  cur = nxt;
                }
              }
            } else if (rem) {
              b += dig(gx + (startCol + aStr.length + 1) * s, gy + 1.75 * s, 'r ' + rem, KEY, 26);
            }
          }
        }
        return b;
      }).join('');
    });
  };

  /* ---------- 4. Structured problem / proof working cards ---------- */
  T.c_steps = function (o) {
    var rh = o.rh || (o.r.length <= 3 ? 340 : 280), h = o.r.length * rh + 8;
    return pair(h, function (key) {
      return o.r.map(function (q, i) {
        var y = i * rh, mode = q[2] || 'grid', b = rect(3, y + 4, 994, rh - 14);
        b += '<rect x="3" y="' + (y + 4) + '" width="994" height="70" rx="16" fill="#f8f1df"/>';
        b += circ(mx(36), y + 39, 20, { f: '#f3e9d2', s: GO, w: 2 }) + text(mx(36), y + 48, String(i + 1), 24, { f: GO });
        b += para(mx(70, 900), y + 18, 900, 56, two(q[0]), 26, { b: 700 });
        if (mode === 'lines') b += rules(24, y + 74, 952, Math.max(2, Math.floor((rh - 150) / 52)), 52);
        else b += squares(24, y + 84, 952, Math.floor((rh - 160) / 36) * 36, 36, LT);
        /* answer box at bottom edge */
        var ax = mx(670, 306), lx = mx(510, 150);
        b += para(lx, y + rh - 60, 150, 40, ['Answer', 'الجواب'], 24, { a: ar() ? 'left' : 'right', f: GO });
        b += rect(ax, y + rh - 72, 306, 52, { r: 10, s: GO, w: 2.5, f: '#fffdf6' });
        if (key && q[1]) b += para(ax + 8, y + rh - 64, 290, 42, two(q[1]), 25, { a: 'center', f: KEY });
        return b;
      }).join('');
    });
  };

  /* ---------- 5. Geometry & trigonometry diagrams on squared cards ---------- */
  T.c_geo = function (o) {
    var cw = 488, ch = 506;
    function card(i, inner, ask, ans, key) {
      var x = (i % 2) * 506 + 3, y = Math.floor(i / 2) * 520 + 3;
      var b = rect(x, y, cw, ch, { r: 18 }) + squares(x + 14, y + 54, cw - 28, 340, 34, LT);
      b += circ(x + 30, y + 28, 17, { f: '#f3e9d2', s: GO, w: 2 }) + text(x + 30, y + 36, String(i + 1), 22, { f: GO });
      b += '<g transform="translate(' + x + ' ' + y + ')">' + inner + '</g>';
      b += para(x + 18, y + 404, 240, 86, two(ask), 24, { b: 700 });
      b += rect(x + 266, y + 416, 202, 62, { r: 12, s: GO, w: 2.5, f: '#fffdf6' });
      if (key) b += para(x + 272, y + 428, 190, 44, two(ans), 26, { a: 'center', f: KEY });
      return b;
    }
    return pair(1046, function (key) {
      var k = o.k;
      if (k === 'angles') {
        return [
          card(0, line(130, 310, 370, 310, INK, 5) + line(130, 310, 130, 120, INK, 5) + rect(130, 282, 28, 28, { r: 0, s: GO, w: 3 }), 'Quarter turn = ?|ربع دورة = ؟', '90° (right)|٩٠° (قائمة)', key),
          card(1, line(100, 270, 390, 270, INK, 5) + '<path d="M200 270 A45 45 0 0 1 290 270" fill="none" stroke="' + GO + '" stroke-width="3.5"/>' + circ(245, 270, 6, { f: INK, s: INK }), 'Half turn = ?|نصف دورة = ؟', '180° (straight)|١٨٠° (مستقيمة)', key),
          card(2, line(120, 320, 370, 320, INK, 5) + line(120, 320, 290, 150, INK, 5) + '<path d="M185 320 A65 65 0 0 0 166 274" fill="none" stroke="' + GO + '" stroke-width="3.5"/>', 'Less than 90°:|أصغر من ٩٠°:', 'acute|حادة', key),
          card(3, line(230, 310, 400, 310, INK, 5) + line(230, 310, 100, 160, INK, 5) + '<path d="M295 310 A65 65 0 0 0 187 261" fill="none" stroke="' + GO + '" stroke-width="3.5"/>', 'Between 90° and 180°:|بين ٩٠° و١٨٠°:', 'obtuse|منفرجة', key)
        ].join('');
      }
      if (k === 'tri180') {
        var tri = function (i, a, b, c, iso) {
          var g = '<polygon points="90,340 400,340 245,110" fill="#f4d58a" fill-opacity=".28" stroke="' + INK + '" stroke-width="4.5" stroke-linejoin="round"/>'
            + text(155, 325, a, 24) + text(335, 325, b, 24) + text(245, 165, c, 24, { f: c === '?' ? RED : INK });
          if (iso) g += line(158, 225, 178, 236, GO, 4) + line(332, 225, 312, 236, GO, 4);
          return card(i, g, 'Find the missing angle.|جد الزاوية الناقصة.', [String(iso ? 70 : i === 0 ? 70 : i === 1 ? 35 : 52) + '°', A.num(String(iso ? 70 : i === 0 ? 70 : i === 1 ? 35 : 52)) + '°'].join('|'), key);
        };
        return tri(0, '50°', '60°', '?') + tri(1, '90°', '55°', '?') + tri(2, '48°', '80°', '?') + tri(3, '?', '?', '40°', true);
      }
      if (k === 'parallel') {
        var par = function (i, lblA, lblB, ask, ans) {
          var g = line(60, 155, 430, 155, INK, 4.5) + line(60, 305, 430, 305, INK, 4.5)
            + '<path d="M235 147l14 8-14 8M235 297l14 8-14 8" fill="none" stroke="' + GO + '" stroke-width="3"/>'
            + line(160, 80, 330, 370, INK, 4);
          g += text(lblA[0], lblA[1], lblA[2], 25, { f: INK }) + text(lblB[0], lblB[1], lblB[2], 25, { f: RED });
          return card(i, g, ask, ans, key);
        };
        return par(0, [242, 140, '65°'], [330, 290, 'x'], 'Corresponding angle x|زاوية متناظرة x', '65°|٦٥°')
          + par(1, [242, 190, '72°'], [255, 290, 'y'], 'Alternate angle y|زاوية متبادلة y', '72°|٧٢°')
          + par(2, [242, 190, '110°'], [330, 290, 'z'], 'Co-interior angle z|زاوية متحالفة z', '70°|٧٠°')
          + par(3, [170, 140, '125°'], [248, 140, 'w'], 'Angles on a line w|زاويتان على مستقيم w', '55°|٥٥°');
      }
      if (k === 'pyth') {
        var rt = function (i, a, b, c, ans) {
          var g = '<polygon points="110,340 370,340 110,130" fill="#f4d58a" fill-opacity=".28" stroke="' + INK + '" stroke-width="4.5" stroke-linejoin="round"/>'
            + rect(110, 314, 26, 26, { r: 0, s: GO, w: 3 })
            + text(78, 240, a, 26, { f: a === '?' ? RED : INK }) + text(240, 374, b, 26, { f: b === '?' ? RED : INK }) + text(268, 222, c, 26, { f: c === '?' ? RED : INK });
          return card(i, g, 'Use a² + b² = c².|استعمل فيثاغورس.', ans, key);
        };
        return rt(0, '3', '4', '?', '5|٥') + rt(1, '5', '12', '?', '13|١٣') + rt(2, '?', '8', '10', '6|٦') + rt(3, '6', '8', '?', '10|١٠');
      }
      if (k === 'sohcah') {
        var st = function (i, th, a, b, c, ask, ans) {
          var g = '<polygon points="100,340 380,340 380,130" fill="#f4d58a" fill-opacity=".28" stroke="' + INK + '" stroke-width="4.5" stroke-linejoin="round"/>'
            + rect(354, 314, 26, 26, { r: 0, s: GO, w: 3 })
            + '<path d="M165 340 A65 65 0 0 0 152 301" fill="none" stroke="' + GO + '" stroke-width="3.5"/>'
            + text(185, 326, th, 24, { f: GO })
            + text(412, 240, a, 24) + text(240, 374, b, 24) + text(215, 220, c, 24);
          return card(i, g, ask, ans, key);
        };
        return st(0, 'θ', 'O = 3', 'A = 4', 'H = 5', 'sin θ = O / H|جا θ = المقابل ÷ الوتر', '3/5 = 0.6|٣/٥ = ٠٫٦')
          + st(1, 'θ', 'O = 3', 'A = 4', 'H = 5', 'cos θ = A / H|جتا θ = المجاور ÷ الوتر', '4/5 = 0.8|٤/٥ = ٠٫٨')
          + st(2, 'θ', 'O = 3', 'A = 4', 'H = 5', 'tan θ = O / A|ظا θ = المقابل ÷ المجاور', '3/4 = 0.75|٣/٤ = ٠٫٧٥')
          + st(3, '30°', 'x', '', '10', 'Find x (sin 30° = 0.5)|جد x (جا ٣٠° = ٠٫٥)', '5|٥');
      }
      if (k === 'bearings') {
        var br = function (i, deg, ask, ans) {
          var rad = (deg - 90) * Math.PI / 180, x2 = 240 + Math.cos(rad) * 130, y2 = 235 + Math.sin(rad) * 130;
          var g = line(240, 235, 240, 95, GO, 4) + text(240, 84, ['N', 'ش'], 24, { f: GO })
            + line(240, 235, x2, y2, INK, 4.5) + circ(240, 235, 6, { f: INK, s: INK }) + circ(x2, y2, 7, { f: RED, s: RED })
            + '<path d="M240 190 A45 45 0 ' + (deg > 180 ? 1 : 0) + ' 1 ' + r1(240 + Math.cos(rad) * 45) + ' ' + r1(235 + Math.sin(rad) * 45) + '" fill="none" stroke="' + RED + '" stroke-width="3"/>';
          return card(i, g, ask, ans, key);
        };
        return br(0, 60, 'Bearing of B from A (60°)|اتجاه B من A (٦٠°)', '060°|٠٦٠°')
          + br(1, 135, 'South-East as 3 digits|الجنوب الشرقي بثلاثة أرقام', '135°|١٣٥°')
          + br(2, 270, 'Due West bearing|اتجاه الغرب تمامًا', '270°|٢٧٠°')
          + br(3, 240, 'Back bearing of 060°|الاتجاه العكسي لـ ٠٦٠°', '240°|٢٤٠°');
      }
      /* circleth */
      return [
        card(0, circ(244, 224, 120, { s: INK, w: 4 }) + circ(244, 224, 5, { f: GO, s: GO }) + '<path d="M150 298L244 224L338 298M150 298L244 104L338 298" fill="none" stroke="' + INK + '" stroke-width="3.5"/>' + text(244, 152, '42°', 23) + text(244, 265, 'x', 25, { f: RED }), 'Angle at centre = 2 × edge|المركزية = ضعف المحيطية', '84°|٨٤°', key),
        card(1, circ(244, 224, 120, { s: INK, w: 4 }) + line(124, 224, 364, 224, GO, 4) + '<path d="M124 224L204 111L364 224" fill="none" stroke="' + INK + '" stroke-width="3.5"/>' + text(208, 150, 'y', 25, { f: RED }), 'Angle in a semicircle|الزاوية في نصف الدائرة', '90°|٩٠°', key),
        card(2, circ(244, 224, 120, { s: INK, w: 4 }) + '<polygon points="154,146 334,146 350,280 144,290" fill="#f4d58a" fill-opacity=".2" stroke="' + INK + '" stroke-width="3.5"/>' + text(185, 178, '105°', 23) + text(312, 265, 'z', 25, { f: RED }), 'Opposite angles add to 180°|المتقابلتان مجموعهما ١٨٠°', '75°|٧٥°', key),
        card(3, circ(244, 210, 105, { s: INK, w: 4 }) + line(90, 315, 400, 315, INK, 4) + line(244, 210, 244, 315, GO, 4) + text(272, 300, 'w', 25, { f: RED }), 'Tangent meets radius at:|المماس ونصف القطر:', '90°|٩٠°', key)
      ].join('');
    });
  };

  /* ============================================================================
     PART A: ALL 47 REMAINING CORE LESSONS FROM cur-full-core.js
     (m.long, m2.kg, t.code already have hand-written pages in book-own.js)
     ============================================================================ */

  /* ---------- Arabic: marks, reading, first grammar ---------- */
  P('a.fatha', 'c_ar', {
    h1: 'Letter|الحرف', h2: 'Add a fatḥah above|ضع فتحة فوق الحرف',
    r: [['ب', 'بَ', 'ba|بَ'], ['م', 'مَ', 'ma|مَ'], ['ن', 'نَ', 'na|نَ'], ['ل', 'لَ', 'la|لَ'], ['ك', 'كَ', 'ka|كَ']],
    own: 'Write كَتَبَ and put a fatḥah above each letter.|اكتب «كَتَبَ» وضع فتحة فوق كل حرف.'
  }, 'Write each letter with a fatḥah above it, and say the open sound aloud.|اكتب كل حرف وعليه فتحة، وانطق الصوت المفتوح بصوت عالٍ.', 'Add the fatḥah|ضع الفتحة');

  P('a.harakat', 'c_ar', {
    h1: 'Mark and sound|الحركة والصوت', h2: 'Write the letter with its mark|اكتب الحرف مع حركته',
    r: [['ب + fatḥah|ب + فتحة', 'بَ'], ['ب + kasrah|ب + كسرة', 'بِ'], ['ب + ḍammah|ب + ضمّة', 'بُ'], ['م + fatḥah|م + فتحة', 'مَ'], ['م + kasrah|م + كسرة', 'مِ'], ['م + ḍammah|م + ضمّة', 'مُ']]
  }, 'Put fatḥah above, kasrah below, and ḍammah as a small wāw above.|ضع الفتحة فوق، والكسرة تحت، والضمّة واوًا صغيرة فوق.', 'Three marks|ثلاث حركات');

  P('a.long', 'c_ar', {
    h1: 'Short (1 beat)|قصير (حركة)', h2: 'Stretch to 2 beats|مُدّه حركتين',
    r: [['بَ', 'بَا', 'add alif|زِد ألفًا'], ['بُ', 'بُو', 'add wāw|زِد واوًا'], ['بِ', 'بِي', 'add yāʾ|زِد ياءً'], ['نَ', 'نَا', 'add alif|زِد ألفًا'], ['لِ', 'لِي', 'add yāʾ|زِد ياءً']],
    own: 'Write two real words with a stretched sound, like بَاب and نُور.|اكتب كلمتين فيهما مدّ مثل «بَاب» و«نُور».'
  }, 'Turn each short sound into a long sound with alif, wāw, or yāʾ.|حوّل كل صوت قصير إلى ممدود بالألف أو الواو أو الياء.', 'Stretch the sound|مُدّ الصوت');

  P('a.sukun', 'c_ar', {
    h1: 'Sound by sound|صوتًا صوتًا', h2: 'Write with sukūn or shaddah|اكتب بالسكون أو الشدّة',
    r: [['مِ + نْ', 'مِنْ', 'rest on nūn|سكون على النون'], ['بِ + نْ + ت', 'بِنْت', 'rest on nūn|سكون على النون'], ['رُ + مْ + مَ + ان', 'رُمَّان', 'fold two mīms|شدّة على الميم'], ['سُ + كْ + كَ + ر', 'سُكَّر', 'fold two kāfs|شدّة على الكاف'], ['قِ + طْ + طَ + ة', 'قِطَّة', 'fold two ṭāʾs|شدّة على الطاء']]
  }, 'Mark the resting letter with sukūn, or fold two matching letters into one shaddah.|ضع السكون على الحرف الساكن، أو اجمع الحرفين المتماثلين بشدّة.', 'Rest or double|سكون أو شدّة');

  P('a.tanwin', 'c_ar', {
    h1: 'With tanwīn|بالتنوين', h2: 'Add al- and drop tanwīn|أدخل «أل» واحذف التنوين',
    r: [['كِتَابٌ', 'الْكِتَابُ'], ['بَيْتٌ', 'الْبَيْتُ'], ['قَلَمٌ', 'الْقَلَمُ'], ['بَابٌ', 'الْبَابُ'], ['وَلَدٌ', 'الْوَلَدُ']],
    own: 'Write one noun with all three tanwīn endings: un, an, in.|اكتب اسمًا واحدًا بأنواع التنوين الثلاثة: ضمّتين وفتحتين وكسرتين.'
  }, 'When al- enters the front of a noun, tanwīn leaves the end. Write each pair.|إذا دخلت «أل» في أول الاسم ذهب التنوين من آخره. اكتب كل زوج.', 'Al- in, tanwīn out|أل تدخل والتنوين يخرج');

  P('a.read1', 'c_ar', {
    h1: 'Separate letters|حروف متفرّقة', h2: 'Join into one word|صلها في كلمة واحدة',
    r: [['قَ  لَ  م', 'قَلَم', 'pen|قلم'], ['بَ  ا  ب', 'بَاب', 'alif does not join after|الألف لا تتّصل بما بعدها'], ['بَ  يْ  ت', 'بَيْت', 'house|بيت'], ['يَ  وْ  م', 'يَوْم', 'wāw does not join after|الواو لا تتّصل بما بعدها'], ['وَلَ  د', 'وَلَد', 'boy|ولد']]
  }, 'Join the letters from right to left. Leave a clean break after alif, wāw, and dāl.|صل الحروف من اليمين إلى اليسار، واترك فراغًا بعد الألف والواو والدال.', 'Join the letters|صل الحروف');

  P('a.read2', 'c_ar', {
    h1: 'Word|الكلمة', h2: 'Add al- (sukūn or shaddah)|أدخل «أل» (سكون أو شدّة)',
    r: [['قَمَر', 'الْقَمَر', 'moon letter|حرف قمري'], ['شَمْس', 'الشَّمْس', 'sun letter|حرف شمسي'], ['بَاب', 'الْبَاب', 'moon letter|حرف قمري'], ['نَهْر', 'النَّهْر', 'sun letter|حرف شمسي'], ['شَجَرَة', 'الشَّجَرَة', 'sun letter|حرف شمسي'], ['كِتَاب', 'الْكِتَاب', 'moon letter|حرف قمري']]
  }, 'Add al- to each word. For a moon letter, put a sukūn on the lām. For a sun letter, put a shaddah on the letter after it.|أدخل «أل» على كل كلمة: سكون على اللام للقمرية، وشدّة على الحرف التالي للشمسية.', 'Sun and moon|شمسية وقمرية');

  P('a.read3', 'c_ar', {
    h1: 'Parts|الأجزاء', h2: 'Join into one word|اجمعها في كلمة واحدة',
    r: [['بِـ + الْقَلَمِ', 'بِالْقَلَمِ', 'with the pen|بالقلم'], ['وَ + الْبَيْت', 'وَالْبَيْت', 'and the house|والبيت'], ['بِـ + الْمَاءِ', 'بِالْمَاءِ', 'with the water|بالماء'], ['وَ + الْكِتَاب', 'وَالْكِتَاب', 'and the book|والكتاب'], ['وَ + بِـ + الْمِفْتَاحِ', 'وَبِالْمِفْتَاحِ', 'and with the key|وبالمفتاح']]
  }, 'Join each small front letter directly onto the word. Never leave a single letter standing alone.|صل كل حرف صغير بأول الكلمة مباشرة، فالحرف الواحد لا يقف وحده.', 'Front letters|حروف في أول الكلمة');

  P('a.words', 'frames', { n: 4, cols: 2, c: ['miftāḥ (key)|مِفْتَاح', 'kitāb (book)|كِتَاب', 'bāb (door)|بَاب', 'qamar (moon)|قَمَر'] }, 'Draw each thing in its frame. Then write its Arabic name twice inside the box.|ارسم كل شيء في إطاره، ثم اكتب اسمه بالعربية مرّتين بخطّ واضح.', 'Four Arabic words|أربع كلمات عربية');

  P('a.kinds', 'table', {
    c: ['word|الكلمة', 'takes al-?|يقبل «أل»؟', 'has a time?|يدلّ على زمن؟', 'kind|النوع'],
    r: ['قَلَم|قَلَم', 'ذَهَبَ|ذَهَبَ', 'إِلَى|إِلَى', 'بَيْت|بَيْت', 'يَشْرَبُ|يَشْرَبُ', 'فِي|فِي'], w: 180
  }, 'Run the three tests on each word to decide whether it is ism, fiʿl, or ḥarf.|اختبر كل كلمة بالاختبارات الثلاثة لتعرف أهي اسم أم فعل أم حرف.', 'Test the word|اختبر الكلمة', { say: 'Qalam and bayt are ism; dhahaba and yashrabu are fiʿl; ilā and fī are ḥarf.|قلم وبيت اسمان، ذهب ويشرب فعلان، إلى وفي حرفان.' });

  P('a.gender', 'c_ar', {
    h1: 'Noun|الاسم', h2: 'Write hādhā or hādhihi + noun|اكتب «هٰذَا» أو «هٰذِهِ» مع الاسم',
    r: [['بَيْتٌ', 'هٰذَا بَيْتٌ'], ['مَدْرَسَةٌ', 'هٰذِهِ مَدْرَسَةٌ'], ['قَلَمٌ', 'هٰذَا قَلَمٌ'], ['شَمْسٌ', 'هٰذِهِ شَمْسٌ', 'feminine without tāʾ|مؤنّثة بلا تاء'], ['مُهَنْدِسَةٌ', 'هٰذِهِ مُهَنْدِسَةٌ']],
    own: 'Point to two things in your room and write both phrases.|أشر إلى شيئين في غرفتك واكتب الجملتين.'
  }, 'Match each noun with hādhā or hādhihi. Watch out for shams.|صل كل اسم بـ «هٰذَا» أو «هٰذِهِ»، وانتبه لكلمة «شمس».', 'Pointing words|أسماء الإشارة');

  P('a.nominal', 'c_ar', {
    h1: 'Two words|كلمتان', h2: 'Complete nominal sentence|جملة اسمية تامّة',
    r: [['بَاب / مَفْتُوح', 'الْبَابُ مَفْتُوحٌ'], ['قَلَم / جَدِيد', 'الْقَلَمُ جَدِيدٌ'], ['شَجَرَة / طَوِيلَة', 'الشَّجَرَةُ طَوِيلَةٌ'], ['سَمَاء / صَافِيَة', 'السَّمَاءُ صَافِيَةٌ'], ['مُعَلِّم / حَاضِر', 'الْمُعَلِّمُ حَاضِرٌ']],
    own: 'Write a nominal sentence about something you can see.|اكتب جملة اسمية من عندك عن شيء تراه.'
  }, 'Put al- on the first word and tanwīn on the second so the sentence says something complete.|ضع «أل» على الأول والتنوين على الثاني لتتمّ الجملة الاسمية.', 'Make a sentence|كوّن جملة اسمية');

  P('a.ladder', 'c_ar_mark', {
    s: 42, lh: 2.1,
    t: 'ذهب الولد إلى المسجد / هذه كتب جديدة / درس الطالب الدرس',
    k: 'ذَهَبَ الْوَلَدُ إِلَى الْمَسْجِدِ<br/>هٰذِهِ كُتُبٌ جَدِيدَةٌ<br/>دَرَسَ الطَّالِبُ الدَّرْسَ',
    q: [['Add the missing vowel marks above. Which word helped you read كتب?|أضف الحركات الناقصة أعلاه. أيّ كلمة دلّتك على قراءة «كتب»؟', 2, 'Hādhihi and jadīdah show it is the noun kutub (books).|«هذه» و«جديدة» تدلّان على أنها «كُتُبٌ».'], ['Write a sentence with no vowel marks. Can someone read it?|اكتب جملة عربية قصيرة بلا حركات واطلب من أحد قراءتها.', 2]]
  }, 'Read the sentences with no marks first. Then add the vowel marks above and below the letters.|اقرأ الجمل بلا حركات أولًا، ثم اضبطها بالحركات بخطّ واضح.', 'Climb the ladder|اصعد السلّم');

  /* ---------- Early & middle maths in cur-full-core.js ---------- */
  P('m.compare', 'frames', { n: 2, cols: 1, fh: 430, c: ['Spread-out row vs close row|صفّ متباعد وصفّ متقارب', 'My own matching lines|خطوط المطابقة من عندي'] }, 'In box 1, draw 5 dates spread out, and under them 7 dates close together. Join them one to one, and put a ring round the ones left over.|في الأول ارسم ٥ تمرات متباعدة فوق ٧ تمرات متقاربة، وصلها واحدة بواحدة وأحِط الزائد.', 'Match one to one|طابق واحدًا بواحد');

  P('m.skip', 'numline', { r: [[0, 20, 2, 1], [0, 25, 5, 1], [0, 100, 10, 1]] }, 'Draw the jumps along each line: twos on the first, fives on the second, tens on the third. Circle 14, 20 and 70.|ارسم أقواس القفز على كل خطّ: اثنين اثنين، ثم خمسة خمسة، ثم عشرة عشرة. وأحِط ١٤ و٢٠ و٧٠.', 'Jump along the line|اقفز على الخطّ');

  P('m.odd', 'boxes', { h: 1000, b: [['My four things (draw them)|أشيائي الأربعة (ارسمها)', 0, 0, 1000, 400], ['Sort 1: by colour|التصنيف ١: باللون', 0, 415, 490, 275, 'lines'], ['Sort 2: by shape|التصنيف ٢: بالشكل', 510, 415, 490, 275, 'lines'], ['Sort 3: by size or use|التصنيف ٣: بالحجم أو الاستعمال', 0, 705, 1000, 285, 'lines']] }, 'Draw four real things. Can three different ones be the odd one out? Give a true reason for each.|ارسم أربعة أشياء حقيقية بحيث يصحّ إخراج ثلاثة منها، لكل واحد سبب صادق.', 'Three ways to sort|ثلاث طرائق للتصنيف');

  P('m1.w0', 'frames', { n: 3, cols: 3, fh: 600, c: ['1|١', '2|٢', '3|٣'] }, 'Draw 1, 2, and 3 real things from your home. Write the number big at the top of each box.|ارسم شيئًا واحدًا وشيئين وثلاثة أشياء من بيتك، واكتب الرقم كبيرًا في أعلى كل مربّع.', 'One, two, three|واحد واثنان وثلاثة');

  P('m1.w1', 'frames', { n: 3, cols: 3, fh: 600, c: ['4|٤', '5|٥', '6|٦'] }, 'Draw 4, 5, and 6 things (like chair legs, fingers, or bee legs) and write each number clearly.|ارسم ٤ و٥ و٦ أشياء (كأرجل الكرسي والأصابع وأرجل النحلة) واكتب كل رقم بوضوح.', 'Four, five, six|أربعة وخمسة وستّة');

  P('m1.w2', 'frames', { n: 3, cols: 3, fh: 600, c: ['7|٧', '8|٨', '9|٩'] }, 'Draw 7, 8 and 9 dots in neat rows, so that someone can count them quickly. Write each number.|ارسم ٧ و٨ و٩ نقاط في صفوف مرتّبة ليسهل عدّها، واكتب كل رقم.', 'Seven, eight, nine|سبعة وثمانية وتسعة');

  P('m2.bigger', 'table', {
    c: ['pair|الزوج', 'tens|العشرات', 'ones|الآحاد', 'bigger|الأكبر'],
    r: ['48 and 52|٤٨ و٥٢', '72 and 79|٧٢ و٧٩', '61 and 58|٦١ و٥٨', '35 and 53|٣٥ و٥٣', 'my pair 1|زوجي ١', 'my pair 2|زوجي ٢'], w: 230
  }, 'Look at the tens first. Look at the ones only when the tens are the same. Then make up two tricky pairs of your own.|قارن العشرات أولًا، ولا تنظر إلى الآحاد إلا إذا تساوت العشرات. ثم ألّف زوجين من عندك.', 'Tens first|العشرات أولًا', { say: '52, 79, 61, 53.|٥٢، ٧٩، ٦١، ٥٣.' });

  P('m2.solid', 'table', {
    c: ['solid|المجسّم', 'object at home|شيء في بيتي', 'flat faces|الأوجه المستوية', 'rolls?|يتدحرج؟'],
    r: ['cube|مكعّب', 'cuboid|متوازي مستطيلات', 'cylinder|أسطوانة', 'sphere|كرة', 'cone|مخروط'], w: 230
  }, 'Walk round your home and find one thing for each shape. Count its flat faces. Does it roll?|تجوّل في البيت وجد شيئًا حقيقيًّا لكل مجسّم، وعُدّ أوجهه المستوية واختبر هل يتدحرج.', 'Solid hunt|البحث عن المجسّمات');

  P('m4.dbl', 'numline', { r: [[2, 3, .1, 2], [2.4, 2.5, .01, 2], [1, 1.5, .05, 2]] }, 'Mark 2.5 and 2.7 on the first line, 2.45 on the second, and 1.09, 1.3, 1.35, 1.4 on the third.|علّم ٢٫٥ و٢٫٧ على الخطّ الأول، و٢٫٤٥ على الثاني، و١٫٠٩ و١٫٣ و١٫٣٥ و١٫٤ على الثالث.', 'Zoom in on decimals|قرّب الكسور العشرية', { say: 'In order on the third line: 1.09, 1.30, 1.35, 1.40.|بالترتيب على الخطّ الثالث: ١٫٠٩ ثم ١٫٣٠ ثم ١٫٣٥ ثم ١٫٤٠.' });

  P('m5.prime', 'grid', { s: 45, h: 1035 }, 'Draw every different rectangle you can make with 12, 7, 9, 13, 15, and 17 squares. Circle the numbers that only make one long strip: those are prime.|ارسم كل مستطيل مختلف يمكنك تكوينه من ١٢ و٧ و٩ و١٣ و١٥ و١٧ مربّعًا، وأحِط الأعداد التي لا تصنع إلا صفًّا واحدًا: تلك هي الأوّلية.', 'Prime rectangles|مستطيلات الأعداد الأوّلية', { say: '7, 13, and 17 make only one strip each, so they are prime. 12, 9, and 15 make other rectangles.|٧ و١٣ و١٧ لا تصنع إلا شريطًا واحدًا فهي أوّلية، أمّا ١٢ و٩ و١٥ فتصنع مستطيلات أخرى.' });

  /* ---------- Thinking in cur-full-core.js ---------- */
  P('t.odd', 'boxes', { h: 1000, b: [['Draw four things. Make one of them a trap that only looks right|ارسم أربعة أشياء (واجعل فيها فخّ تشابه)', 0, 0, 1000, 480], ['The trap (why two look alike)|الفخّ (لماذا يتشابه اثنان)', 0, 500, 490, 490, 'lines'], ['The true group of three, and the odd one out|المجموعة الحقيقية للثلاثة، والشيء الخارج', 510, 500, 490, 490, 'lines']] }, 'Make an odd-one-out puzzle for someone at home. Sort by what things are, not only by how they look.|اصنع لغزًا للشيء المختلف لأحد في البيت، وتذكّر أن تصنّف بحقيقة الشيء لا بشكله فقط.', 'Make an odd-one-out|اصنع لغز المختلف');

  P('t.goes', 'table', {
    c: ['first thing|الشيء الأول', 'partner|رفيقه', 'say why with “because”|قل السبب بـ «لأنّ»'],
    r: ['rain|مطر', 'nail|مسمار', 'lock|قفل', 'seed|بذرة', 'my pair 1|زوجي ١', 'my pair 2|زوجي ٢'], w: 200
  }, 'Write each partner. Then say how the two go together in a full sentence with “because”.|اكتب رفيق كل شيء وأثبت العلاقة بجملة كاملة فيها «لأنّ».', 'Partners with because|متلازمان بـ لأنّ');

  P('t.more', 'frames', { n: 2, cols: 1, fh: 430, c: ['4 big balls vs 6 small dates|٤ كرات كبيرة و٦ تمرات صغيرة', 'My own big-vs-small test|اختباري للكبير والصغير'] }, 'Draw the big things in the top row and the small ones underneath. Join them one to one, and circle what is left over.|ارسم الكبيرة في صفّ أعلى والصغيرة تحتها مباشرة، وصلها واحدًا بواحد وأحِط الزائد.', 'Size can fool the eye|الحجم قد يخدع العين');

  P('t.count', 'c_steps', {
    r: [
      ['2, 4, 6, 8, ___  (Write the jump rule, then the next two numbers.)|٢، ٤، ٦، ٨، ___ (اكتب قاعدة القفزة ثم العددين التاليين.)', '+2 -> 10, 12|+٢ ← ١٠، ١٢', 'lines'],
      ['16, 14, 12, 10, ___  (Up or down? Write the next two numbers.)|١٦، ١٤، ١٢، ١٠، ___ (صعود أم نزول؟ اكتب العددين التاليين.)', '−2 -> 8, 6|−٢ ← ٨، ٦', 'lines'],
      ['4, 7, 10, 13, ___  (Find the step between neighbours.)|٤، ٧، ١٠، ١٣، ___ (جد الفرق بين كل متجاورين.)', '+3 -> 16, 19|+٣ ← ١٦، ١٩', 'lines'],
      ['25, 20, 15, ___  (Write the rule and the next two numbers.)|٢٥، ٢٠، ١٥، ___ (اكتب القاعدة والعددين التاليين.)', '−5 -> 10, 5|−٥ ← ١٠، ٥', 'lines']
    ]
  }, 'First look at the step from one number to the next. Write the rule, then carry on.|انظر بين الأعداد أولًا، واكتب قاعدة الخطوة، ثم أكمل كل سلّم.', 'Find the step|جد مقدار الدرجة');

  P('t.wodd', 'table', {
    c: ['four words|الكلمات الأربع', 'group of three|مجموعة الثلاث', 'odd word out|الكلمة الخارجة'],
    r: ['red, green, blue, tomato|أحمر، أخضر، أزرق، طماطم', 'Rajab, Shaʿbān, Muḥarram, Friday|رجب، شعبان، محرّم، الجمعة', 'carpenter, hammer, baker, farmer|نجّار، مطرقة، خبّاز، مزارع', 'apple, banana, carrot, grape|تفّاح، موز، جزر، عنب', 'my own set|مجموعتي الخاصة'], w: 380
  }, 'Find a group that three of the words fit exactly. Then write the word that is left out.|سمِّ مجموعة دقيقة تصدق على ثلاث كلمات فقط، ثم اكتب الكلمة الخارجة.', 'Tighter groups|مجموعة أدقّ', { say: 'Colours (tomato); months (Friday); workers (hammer); fruit (carrot).|ألوان (طماطم)؛ شهور (الجمعة)؛ أصحاب مهن (مطرقة)؛ فاكهة (جزر).' });

  P('t.analogy', 'table', {
    c: ['analogy|التناظر', 'the linking sentence|جملة العلاقة', 'missing word|الكلمة الناقصة'],
    r: ['hen : chick :: cow : ___|دجاجة : فرخ :: بقرة : ___', 'horse : stable :: bee : ___|حصان : إسطبل :: نحلة : ___', 'page : book :: brick : ___|صفحة : كتاب :: طوبة : ___', 'pen : writer :: needle : ___|قلم : كاتب :: إبرة : ___', 'my own analogy|تناظر من عندي'], w: 340
  }, 'Say how the first pair go together, in a full sentence. Then try the same sentence with the second pair.|قل علاقة الزوج الأول في جملة كاملة، ثم جرّب الزوج الثاني في الجملة نفسها.', 'Say the link|قل العلاقة', { say: 'calf, hive, wall, tailor.|عِجل، خليّة، جدار، خيّاط.' });

  P('t.letters', 'c_steps', {
    r: [
      ['A, C, E, G, ___  (Write the hop size.)|ا، ت، ج، خ، ___ (اكتب مقدار القفزة.)', '+2 -> I|+٢ ← ذ', 'lines'],
      ['V, U, T, S, ___  (Watch the direction.)|ك، ق، ف، غ، ___ (انتبه للاتجاه.)', '−1 -> R|−١ ← ع', 'lines'],
      ['B, E, H, K, ___  (Check the hop twice.)|ب، ج، د، ز، ___ (تحقّق من القفزة مرّتين.)', '+3 -> N|+٣ ← ش', 'lines'],
      ['AB, CD, EF, ___  (Pairs along the line.)|ا ب، ت ث، ج ح، ___ (أزواج متتابعة.)', 'GH|خ د', 'lines']
    ]
  }, 'Write the alphabet along the top of each box, count the jumps and fill the gap.|اكتب الحروف بخطّ خفيف أعلى كل خانة، وعُدّ القفزات، ثم أكمل الفراغ.', 'Alphabet hops|قفزات الحروف');

  /* ---------- Upper-years maths & statistics in cur-full-core.js ---------- */
  P('m11.marks', 'boxes', { h: 1120, b: [['Part (a): Solve 3x + 5 = 17, labelling M1 and A1|الفرع (أ): حلّ 3x + 5 = 17 مع تعيين M1 وA1', 0, 0, 1000, 320, 'grid'], ['A student makes a slip and gets x = 3. Which mark do they keep?|لو أخطأ طالب في السطر الأخير فكتب x = 3، أيّ درجة تبقى؟', 0, 335, 1000, 210, 'lines'], ['Part (b): use your answer to (a) to find 2x + 7|الفرع (ب): استعمل ناتج (أ) لإيجاد 2x + 7 مع إظهار المتابعة', 0, 560, 1000, 280, 'grid'], ['My rules for the exam: 3 things that save marks|قائمة عاداتي لحفظ درجات الطريقة (٣ قواعد)', 0, 855, 1000, 255, 'lines']] }, 'Write your working so that an examiner can follow it and give marks on every line.|تدرّب على كتابة خطوات واضحة يستطيع المصحّح مكافأتها سطرًا سطرًا.', 'Protect every mark|احفظ كل درجة', { say: '3x = 12 (M1), x = 4 (A1). With a slip at the end you still keep M1. In (b), 2 × 4 + 7 = 15.|3x = 12 (M1)، x = 4 (A1). وتبقى درجة الطريقة حتى مع خطأ حسابي أخير، وفي (ب) الناتج ١٥.' });

  P('m13.parts', 'c_steps', {
    r: [
      ['∫ 2x(x² + 1)³ dx  (State method, choose u, find du, integrate.)|∫ 2x(x² + 1)³ dx (حدّد الطريقة، واختر u، واحسب du، وكامل.)', '¼(x² + 1)⁴ + C|¼(x² + 1)⁴ + C', 'grid'],
      ['∫ 3x² cos(x³) dx  (Spot the inner derivative.)|∫ 3x² cos(x³) dx (ابحث عن مشتقّة الداخل.)', 'sin(x³) + C|sin(x³) + C', 'grid'],
      ['∫ x eˣ dx  (By parts: set u = x, dv = eˣ dx.)|∫ x eˣ dx (بالتجزيء: u = x و dv = eˣ dx.)', 'eˣ(x − 1) + C|eˣ(x − 1) + C', 'grid'],
      ['∫ x sin x dx  (By parts: watch the minus signs.)|∫ x sin x dx (بالتجزيء: انتبه لإشارات السالب.)', '−x cos x + sin x + C|−x cos x + sin x + C', 'grid']
    ]
  }, 'First decide: substitution or by parts? Show what you chose for u. Then differentiate your answer to check it.|قرّر التعويض أم التجزيء أولًا، واكتب اختيارك لـ u، ثم اشتقّ ناتجك للتحقّق.', 'Substitution or parts|تعويض أم تجزيء');

  P('m13.diffeq', 'coord', { n: 6, pts: [[0, 1, 'A'], [0, 2, 'B']] }, 'For dy/dx = 0.5y, draw short dashes at y = 1, 2, 3, 4 with slopes 0.5, 1, 1.5, 2. Then draw the curves that go through A(0, 1) and B(0, 2).|للمعادلة dy/dx = 0.5y ارسم شرطات ميل قصيرة عند y = 1, 2, 3, 4، ثم تتبّع المنحنيين المارّين بـ A(0, 1) وB(0, 2).', 'Sketch a slope field|ارسم حقل الميول', { say: 'A gives y = e^(0.5x) and B gives y = 2e^(0.5x). Both get steeper as y grows.|النقطة A تعطي y = e^(0.5x) وB تعطي 2e^(0.5x)، ويزداد انحدار كليهما مع ارتفاع y.' });

  P('m13.complex', 'boxes', { h: 1120, b: [['1. What I want to prove (for example, that √2 is irrational)|١. الادّعاء المطلوب إثباته (مثل: √2 غير نسبي، أو لانهائية الأوّليات)', 0, 0, 1000, 180, 'lines'], ['2. Suppose the opposite is true. Write it exactly|٢. النقيض الدقيق الذي نفترضه للتناقض', 0, 195, 1000, 200, 'lines'], ['3. Follow it, step by step, until something is impossible|٣. الخطوات المنطقية التي تقود إلى تناقض مستحيل', 0, 410, 1000, 440, 'grid'], ['4. Say why it is impossible, and what that proves|٤. لماذا يستحيل هذا التناقض، والخلاصة الختامية', 0, 865, 1000, 245, 'lines']] }, 'Write one whole proof by contradiction. Check that each step follows from the one before.|اكتب برهانًا كاملًا بالتناقض من البداية إلى النهاية، وتأكّد من سلامة كل خطوة.', 'Proof by contradiction|البرهان بالتناقض');

  P('m13.hyp', 'boxes', { h: 1120, b: [['1. Hypotheses H₀ and H₁ (define parameter p)|١. الفرضيتان H₀ وH₁ (عرّف المعلمة p)', 0, 0, 1000, 210, 'lines'], ['2. Significance level and test statistic|٢. مستوى الدلالة وإحصاء الاختبار', 0, 225, 490, 260, 'lines'], ['3. Probability / p-value calculation|٣. حساب الاحتمال / قيمة p', 510, 225, 490, 260, 'grid'], ['4. Compare p-value with significance level|٤. مقارنة قيمة p بمستوى الدلالة', 0, 500, 1000, 210, 'lines'], ['5. What I can say about the coin (never “100% proved”)|٥. الاستنتاج الدقيق في سياق المسألة (دون ادّعاء يقين مطلق)', 0, 725, 1000, 385, 'lines']] }, 'A coin is tossed 20 times and lands on heads 15 times. Test it at the 5% level.|طبّق اختبار فرضيات كاملًا على قطعة رُميت ٢٠ مرّة فظهرت ١٥ صورة عند مستوى ٥٪.', 'Hypothesis test frame|إطار اختبار الفرضيات', { say: 'H₀: p = 0.5, H₁: p > 0.5. P(X ≥ 15) = 0.0207 < 0.05, so there is evidence at the 5% level to reject H₀.|نرفض H₀ عند مستوى ٥٪ لأن قيمة p تساوي ٠٫٠٢٠٧ وهي أصغر من ٠٫٠٥.' });

  P('d12.proofs', 'table', {
    c: ['claim|الادّعاء', 'counterexample or exhaustion?|مثال مضاد أم استنفاد؟', 'my proof or counterexample|برهاني أو مثالي المضاد'],
    r: ['All prime numbers are odd|كل الأعداد الأوّلية فردية', 'n² + n + 41 is always prime (n ≥ 0)|n² + n + 41 أوّلي دائمًا', 'n(n + 1) is always even|n(n + 1) زوجي دائمًا', 'n² > n for every integer n|n² > n لكل عدد صحيح'], w: 320, rh: 210
  }, 'Is each statement true? If it is false, one counterexample is enough. If it is true, cover every case.|قرّر أهي عبارة خاطئة (اذكر مثالًا مضادًّا واحدًا) أم صحيحة (غطِّ كل الحالات دون استثناء).', 'Prove or disprove|أثبت أو أبطل', { say: 'Disprove with 2; disprove with n = 40 (1681 = 41²); prove with even/odd cases; disprove with n = 0 or 1.|نبطل بـ ٢؛ وبـ ٤٠؛ ونثبت بحالتي الزوجي والفردي؛ ونبطل بـ ٠ أو ١.' });

  P('d12.sampling', 'table', {
    c: ['method|الطريقة', 'how you pick 12 from 60 (30 Y7, 20 Y8, 10 Y9)|كيف تختار ١٢ من ٦٠ (٣٠ و٢٠ و١٠)', 'possible bias or risk|التحيّز أو الخطر المحتمل'],
    r: ['Opportunity|عرضية', 'Simple random|عشوائية بسيطة', 'Systematic|منتظمة', 'Stratified|طبقية'], w: 220, rh: 210
  }, 'Plan four ways to choose from the same 60 students. For the stratified row, work out how many come from each year.|خطّط الطرائق الأربع لمسح ٦٠ طالبًا، واحسب عدد كل فئة بدقّة في العينة الطبقية.', 'Four sampling plans|أربع خطط للعينات', { say: 'Stratified sample of 12: 6 from Y7, 4 from Y8, 2 from Y9.|العينة الطبقية من ١٢: ٦ من السابع، و٤ من الثامن، و٢ من التاسع.' });

  /* ---------- Upper-years Arabic in cur-full-core.js ---------- */
  P('a10.dict', 'c_ar', {
    h1: 'Derived word|الكلمة المشتقّة', h2: '3-letter root (and dictionary chapter)|الجذر الثلاثي (وباب المعجم)',
    r: [['مَكْتَبَة', 'ك ت ب', 'drop م and ة|احذف م وة'], ['مَدْرَسَة', 'د ر س', 'drop م and ة|احذف م وة'], ['مِفْتَاح', 'ف ت ح', 'drop م and ا|احذف م وا'], ['مَسْجِد', 'س ج د', 'drop م|احذف م'], ['مُعَلِّمُون', 'ع ل م', 'drop مُ and ون|احذف مُ وون'], ['اِسْتَغْفَرَ', 'غ ف ر', 'drop اِسْتَـ|احذف اِسْتَـ']]
  }, 'Cross out every letter that was added, and find the three-letter root. That is what you look up in an Arabic dictionary.|اشطب كل حرف زائد لتكشف الجذر الثلاثي الذي تبحث عنه في المعجم العربي.', 'Strip to the root|جرّد إلى الجذر');

  P('a10.write', 'c_ar', {
    h1: 'Two sentences + relation|جملتان والعلاقة', h2: 'Join with وَ / فَـ / ثُمَّ / لِأَنَّ / لٰكِنَّ|اربط بالأداة المناسبة',
    r: [
      ['دَقَّ الْجَرَسُ / دَخَلْنَا', 'دَقَّ الْجَرَسُ فَدَخَلْنَا الصَّفَّ', 'straight away|فورًا'],
      ['زَرَعَ الْبَذْرَةَ / نَبَتَتْ', 'زَرَعَ الْبَذْرَةَ ثُمَّ نَبَتَتِ الشَّجَرَةُ', 'later, after time|بعد مدّة'],
      ['بَقِينَا فِي الْبَيْتِ / الْمَطَرُ غَزِيرٌ', 'بَقِينَا فِي الْبَيْتِ لِأَنَّ الْمَطَرَ غَزِيرٌ', 'reason|السبب'],
      ['تَعِبَ الْمُسَافِرُ / وَاصَلَ السَّيْرَ', 'تَعِبَ الْمُسَافِرُ لٰكِنَّهُ وَاصَلَ السَّيْرَ', 'contrast|استدراك']
    ],
    own: 'Write one Arabic pair of your own joined with لِأَنَّ or لٰكِنَّ.|اكتب جملتين من عندك مربوطتين بـ «لِأَنَّ» أو «لٰكِنَّ».'
  }, 'Join each pair with the word that fits how the two ideas are connected.|اربط كل جملتين بأداة الربط التي تطابق العلاقة الحقيقية بينهما.', 'Choose the right link|اختر الرابط الدقيق');

  P('a11.ajr', 'c_ar_mark', {
    s: 42, lh: 1.9,
    t: 'الْكَلَامُ هُوَ اللَّفْظُ الْمُرَكَّبُ الْمُفِيدُ بِالْوَضْعِ',
    q: [
      ['Write the four conditions in your own words.|اذكر الشروط الأربعة بكلماتك (لفظ، مركّب، مفيد، بالوضع).', 3, 'Spoken sounds, two or more words, complete sense, in Arabic usage.|صوت يشتمل على حروف، من كلمتين فأكثر، يحسن السكوت عليه، بوضع العرب.'],
      ['Write one full sentence and one phrase. What is the difference?|اكتب جملة مفيدة وعبارة غير مفيدة وبيّن الفرق بينهما.', 2],
      ['In the margin: one question for my Arabic teacher.|حاشية: سؤال واحد تحمله إلى معلّمك في النحو.', 2]
    ]
  }, 'Read this first definition from al-Ājurrūmiyyah word by word. Then try it on examples of your own.|تأمّل مطلع الآجرّوميّة كلمة كلمة، ثم اختبره بأمثلة من عندك.', 'Unpack the matn|افتح المتن');

  P('a11.iraab', 'table', {
    c: ['word|الكلمة', 'kind|النوع', 'job|الوظيفة', 'ending sign|العلامة'],
    r: ['كَتَبَ|كَتَبَ', 'الطَّالِبُ|الطَّالِبُ', 'الدَّرْسَ|الدَّرْسَ', 'قَرَأَ|قَرَأَ', 'الْكِتَابَ|الْكِتَابَ', 'الطَّالِبُ (٢)|الطَّالِبُ (٢)'], w: 200
  }, 'Parse both sentences. In the second, the order is changed: qaraʾa l-kitāba ṭ-ṭālibu. Go by the endings, not by the order.|أعرب الجملتين: «كَتَبَ الطَّالِبُ الدَّرْسَ» و«قَرَأَ الْكِتَابَ الطَّالِبُ». اتبع العلامة لا الترتيب وحده.', 'Parse each word|أعرب كل كلمة', { say: 'Kataba/qaraʾa: past verb (fatḥah); aṭ-ṭālibu: doer (ḍammah); ad-darsa/al-kitāba: object (fatḥah).|كتب وقرأ: فعل ماضٍ؛ الطالبُ: فاعل مرفوع بالضمّة؛ الدرسَ والكتابَ: مفعول به منصوب بالفتحة.' });

  P('a12.tafsir', 'boxes', { h: 1120, b: [['1. Sūrah name and āyah numbers studied (do not copy āyāt here)|١. اسم السورة وأرقام الآيات (دون نسخ النصّ هنا)', 0, 0, 1000, 170, 'lines'], ['2. Unfamiliar Arabic words and their language meanings|٢. الكلمات العربية الغريبة ومعانيها في اللغة', 0, 185, 1000, 270, 'lines'], ['3. The main points from a short, trusted tafsīr (name the book)|٣. خلاصة من تفسير موجز موثوق (اذكر اسم الكتاب)', 0, 470, 1000, 350, 'lines'], ['4. My own questions for a teacher|٤. أسئلتي المستقلّة لأعرضها على معلّم متقن', 0, 835, 1000, 275, 'lines']] }, 'Use this with a short sūrah you know well. Keep what the book says apart from your own questions.|استعمل هذه الصفحة ذات الطبقات الأربع مع سورة قصيرة تعرفها، وافصل بين كلام المفسّر وأسئلتك.', 'Tafsīr study sheet|ورقة دراسة التفسير');

  P('a12.compose', 'c_ar_mark', {
    s: 40, lh: 1.9,
    t: 'الْكِتَابُ صَدِيقٌ لَا يَخُونُ',
    q: [
      ['1. Find the frame: [thing] is a [metaphor] that never [verb].|١. استخرج الإطار: [شيء] + [مشبّه به] + لا [فعل].', 1, 'Noun + predicate metaphor + negated present verb.|مبتدأ + خبر تشبيهي + فعل مضارع منفيّ.'],
      ['2. Write two sentences of your own on the same frame.|٢. اكتب جملتين فصيحتين من عندك على الإطار نفسه.', 3],
      ['3. Trim the padding from: الْعِلْمُ هُوَ نُورٌ كَبِيرٌ جِدًّا لَا يَنْطَفِئُ أَبَدًا.|٣. احذف الحشو من: «الْعِلْمُ هُوَ نُورٌ كَبِيرٌ جِدًّا لَا يَنْطَفِئُ أَبَدًا».', 2, 'الْعِلْمُ نُورٌ لَا يَنْطَفِئُ|الْعِلْمُ نُورٌ لَا يَنْطَفِئُ']
    ]
  }, 'Copy the balance of the model sentence. Then cut every word that adds nothing.|حاكِ توازن الجملة النموذجية، ثم احذف كل كلمة حشو لا تضيف معنى.', 'Frame and trim|الإطار والتشذيب');

  P('x10a.num', 'c_ar', {
    h1: 'Number + singular|العدد والمفرد', h2: 'Write the full Arabic phrase|اكتب العبارة العربية الصحيحة',
    r: [
      ['5 + كِتَاب', 'خَمْسَةُ كُتُبٍ', 'masculine|مذكّر'],
      ['3 + بِنْت', 'ثَلَاثُ بَنَاتٍ', 'feminine|مؤنّث'],
      ['5 + غُرْفَة', 'خَمْسُ غُرَفٍ', 'feminine|مؤنّث'],
      ['4 + قَلَم', 'أَرْبَعَةُ أَقْلَامٍ', 'masculine|مذكّر'],
      ['7 + سَيَّارَة', 'سَبْعُ سَيَّارَاتٍ', 'feminine|مؤنّث'],
      ['20 + طَالِب', 'عِشْرُونَ طَالِبًا', '11 to 99|من ١١ إلى ٩٩']
    ]
  }, 'Check the gender of the singular first. For 3 to 10 the number takes the opposite gender; for 11 to 99 the noun is singular with -an.|انظر إلى جنس المفرد أولًا: الأعداد من ٣ إلى ١٠ تخالف، ومن ١١ إلى ٩٩ يأتي المعدود مفردًا منصوبًا.', 'Numbers 3 to 99|العدد والمعدود');

  P('y12a.connect', 'c_ar_mark', {
    s: 36, lh: 2.0,
    t: 'توسّع القراءةُ الأفقَ، [١] تنمّي اللغةَ والفكرَ. / وفوائدها كثيرة، [٢] الإقبالَ عليها قليلٌ. / والمكتبة قريبة ومجّانية، [٣] فلنستفد منها جميعًا.',
    k: 'توسّع القراءةُ الأفقَ، ' + hi('فَضْلًا عَنْ أَنَّهَا') + ' تنمّي اللغةَ والفكرَ.<br/>وفوائدها كثيرة، ' + hi('غَيْرَ أَنَّ') + ' الإقبالَ عليها قليلٌ.<br/>والمكتبة قريبة ومجّانية، ' + hi('بِنَاءً عَلَى ذٰلِكَ') + ' فلنستفد منها جميعًا.',
    q: [
      ['Write the formal words for [1] and, [2] but, [3] so.|اكتب أداة الربط الفصيحة في [١] للإضافة، و[٢] للاستدراك، و[٣] للنتيجة.', 2, '1: faḍlan ʿan; 2: ghayra anna; 3: bināʾan ʿalā dhālika.|١: فضلًا عن، ٢: غير أنّ، ٣: بناءً على ذلك.'],
      ['Write two formal Arabic sentences of your own linked by إِذْ إِنَّ or بَيْدَ أَنَّ.|اكتب جملتين فصيحتين من عندك مربوطتين بـ «إِذْ إِنَّ» أو «بَيْدَ أَنَّ».', 3]
    ]
  }, 'In place of “and”, use the formal Arabic word that shows how each idea leads to the next.|استبدل بتكرار الواو أدوات ربط فصيحة دقيقة تبيّن العلاقة المنطقية.', 'Formal connectors|أدوات الربط الفصيحة');

  P('y13a.summary', 'c_ar_mark', {
    s: 35, lh: 1.95,
    t: 'الوقتُ أنفسُ ما عُنيتَ بحفظه وأسهلُ ما يضيع / وليس في الدنيا جوهرٌ أغلى من ساعاته / فإنْ صرفتَه في نافعٍ بقي أثرُه / وإنْ بدّدتَه في فضولٍ ذهب ولم يرجع / فلا يغرنّك طولُ الأمل وكثرةُ الفراغ',
    k: hi('الوقتُ أنفسُ ما عُنيتَ بحفظه وأسهلُ ما يضيع') + '<br/><span style="opacity:.4;text-decoration:line-through">وليس في الدنيا جوهرٌ أغلى من ساعاته</span><br/>' + hi('فإنْ صرفتَه في نافعٍ بقي أثرُه', '#cfe9d8') + '<br/>' + hi('وإنْ بدّدتَه في فضولٍ ذهب ولم يرجع', '#cfe9d8') + '<br/><span style="opacity:.4;text-decoration:line-through">فلا يغرنّك طولُ الأمل وكثرةُ الفراغ</span>',
    q: [
      ['Underline the claim, circle the contrast, cross out repeats.|ضع خطًّا تحت الفكرة المحورية، ودائرة حول المقابلة، واشطب الزخرف المكرّر.', 1],
      ['Say it in two lines of Arabic. Do not add your own opinion.|أعد الصياغة بأمانة في سطرين مركزين دون إضافة رأيك الشخصي.', 3, 'الوقتُ نفيسٌ وسريعُ الضياع، فإن نفعَ بقي أثرُه، وإلّا ذهب.|الوقتُ نفيسٌ وسريعُ الضياع، فإن نفعَ بقي أثرُه، وإلّا ذهب.']
    ]
  }, 'Read the whole paragraph first. Find the main idea under the fine words. Then say it briefly and truly.|اقرأ الفقرة التراثية كاملة، وافصل العمود الفقري عن الزينة، ثم لخّصها بأمانة.', 'Distil classical prose|تلخيص النصّ التراثي');

  P('y14a.essay', 'boxes', { h: 1140, b: [['1. Introduction and clear thesis (المقدّمة والأطروحة)|١. المقدّمة والأطروحة الواضحة', 0, 0, 1000, 230, 'lines'], ['2. Reasons and real examples (الحجج والأمثلة)|٢. فقرات الحجج والأمثلة الواقعية', 0, 245, 1000, 320, 'lines'], ['3. The best argument against me, and my calm answer (الرأي المخالف والردّ)|٣. أقوى رأي مخالف والردّ عليه بإنصاف', 0, 580, 1000, 280, 'lines'], ['4. Bringing it together (الخاتمة الجامعة)|٤. الخاتمة الجامعة والتوصية', 0, 875, 1000, 255, 'lines']] }, 'Plan an essay in Arabic before you write it. Should screen time be limited on school evenings?|خطّط مقالًا حجاجيًّا بالعربية قبل المسوّدة: هل ينبغي تحديد وقت الشاشات مساءً أيام الدراسة؟', 'Arabic essay arch|بناء المقال الحجاجي');

  /* ============================================================================
     PART B: 47 HIGH-VALUE AGES 8-18 ARABIC, MATHS & THINKING WORKBOOK PAGES
     ============================================================================ */

  /* ---------- Maths: column arithmetic & long division ---------- */
  P('m.addCol', 'c_col', { op: '+', items: [[247, 138], [365, 279], [486, 357], [548, 264]] }, 'Add the ones first, then the tens, then the hundreds. If you carry a ten, write it in the small dotted box at the top.|اجمع الآحاد أولًا ثم العشرات ثم المئات، واكتب الحمل في المربّع المتقطّع في الأعلى.', 'Column addition|الجمع في أعمدة');

  P('m.subCol', 'c_col', { op: '−', items: [[432, 157], [504, 238], [721, 365], [600, 247]] }, 'Subtract the ones first. If the top digit is too small, exchange a ten or a hundred in the top row.|اطرح الآحاد أولًا، وحين يصغر الرقم الأعلى استلف عشرة أو مئة واكتب التعديل في الصفّ الأعلى.', 'Column subtraction|الطرح في أعمدة');

  P('m4.mul21', 'c_col', { op: '×', items: [[34, 6], [58, 7], [146, 4], [239, 8]] }, 'Multiply the ones, then the tens, then the hundreds, and add what you carry. Estimate one of them first, as a check.|اضرب الآحاد ثم العشرات ثم المئات مع جمع الحمل، وتحقّق من واحدة بالتقدير أولًا.', 'Short multiplication|الضرب المختصر');

  P('m4.div', 'c_col', { op: 'div', items: [[84, 4], [96, 3], [156, 6], [294, 7]] }, 'Work from left to right. Carry what is left over to the next digit. Multiply back to check.|ابدأ من اليسار داخل علامة القسمة وانقل الباقي إلى المنزلة التالية، ثم تحقّق بالضرب.', 'Short division|القسمة القصيرة');

  P('m5.mul22', 'c_col', { op: 'mul2', items: [[23, 14], [36, 25], [47, 32], [58, 46]] }, 'Multiply by the ones digit on row 1, put a zero and multiply by the tens digit on row 2, then add both rows.|اضرب في الآحاد في السطر الأول، وضع صفرًا واضرب في العشرات في السطر الثاني، ثم اجمع السطرين.', 'Long multiplication|الضرب العمودي');

  P('m5.long', 'c_col', { op: 'ldiv', items: [[168, 12], [345, 15], [576, 24], [792, 18]] }, 'Divide, multiply, subtract, bring down. Write each subtraction in the squares below.|اقسم، اضرب، اطرح، أنزل الرقم التالي، واكتب كل طرح بانتظام في المربّعات أسفلها.', 'Long division|القسمة الطويلة');

  /* ---------- Maths: place value, fractions, zakāh, geometry, algebra, calculus ---------- */
  P('m.pv1000', 'table', {
    c: ['number|العدد', 'Th|آلاف', 'H|مئات', 'T|عشرات', 'O|آحاد', 'expanded sum|الصيغة التحليلية'],
    r: ['3,427|٣٤٢٧', '5,082|٥٠٨٢', '7,604|٧٦٠٤', '9,150|٩١٥٠', 'mine 1|عددي ١', 'mine 2|عددي ٢'], w: 160
  }, 'Put each number into its columns. Then write it as a sum.|فكّك كل عدد من أربع منازل إلى أعمدته، ثم اكتبه بصيغة الجمع التحليلية.', 'Four-digit place value|القيمة المكانية للألوف', { say: '3,427 = 3000 + 400 + 20 + 7; 5,082 = 5000 + 80 + 2.|٣٤٢٧ = ٣٠٠٠ + ٤٠٠ + ٢٠ + ٧.' });

  P('m.fadd', 'bars', { d: [4, 6, 8, 10] }, 'Use the bars to work out: 1/4 + 2/4 on bar 1; 1/3 + 1/6 on bar 2; 3/8 + 1/4 on bar 3; 2/5 + 3/10 on bar 4. Shade each part a different way.|استعمل الأشرطة لحساب: ١/٤ + ٢/٤، و١/٣ + ١/٦، و٣/٨ + ١/٤، و٢/٥ + ٣/١٠ بتظليل كل جزء بنمط مختلف.', 'Add with fraction bars|الجمع بأشرطة الكسور', { say: '3/4, 3/6 (= 1/2), 5/8, 7/10.|٣/٤، و١/٢، و٥/٨، و٧/١٠.' });

  P('m.zakah', 'table', {
    c: ['savings above niṣāb|المدّخرات فوق النصاب', '10% (÷ 10)|١٠٪ (÷ ١٠)', '2.5% (÷ 4 again)|٢٫٥٪ (÷ ٤)', 'check (× 40)|تحقّق (× ٤٠)'],
    r: ['800|٨٠٠', '2,400|٢٤٠٠', '6,000|٦٠٠٠', '10,000|١٠٠٠٠', 'my example|مثالي'], w: 230
  }, 'Find 2.5% for zakāh in two steps. Divide by 10 to get 10%, then divide by 4. To check, multiply by 40.|احسب زكاة ٢٫٥٪ بخطوتين هادئتين: اقسم على ١٠ ثم على ٤، وتحقّق بالضرب في ٤٠.', 'Zakāh workbench|جدول حساب الزكاة', { say: '20, 60, 150, 250.|٢٠، ٦٠، ١٥٠، ٢٥٠.' });

  P('m.angle', 'c_geo', { k: 'angles' }, 'Name each angle and write its turn or size in degrees. Then find one right angle and one acute angle in your room.|سمِّ كل زاوية واكتب مقدارها بالدرجات، ثم جد زاوية قائمة وأخرى حادة في غرفتك.', 'Turns and angles|الدورات والزوايا');

  P('m6.order', 'c_steps', {
    r: [
      ['3 + 4 × 5  (Multiply before you add.)|٣ + ٤ × ٥ (الضرب قبل الجمع.)', '23|٢٣', 'grid'],
      ['(3 + 4) × 5  (Brackets change the order.)|(٣ + ٤) × ٥ (الأقواس تغيّر الترتيب.)', '35|٣٥', 'grid'],
      ['20 − 12 ÷ 3  (Divide before you subtract.)|٢٠ − ١٢ ÷ ٣ (القسمة قبل الطرح.)', '16|١٦', 'grid'],
      ['2 × (6 + 3²)  (Brackets and powers first.)|٢ × (٦ + ٣²) (الأقواس والقوى أولًا.)', '30|٣٠', 'grid']
    ]
  }, 'Write one step on each line, so that anyone can see what you did first.|اكتب خطوة واحدة في كل سطر ليظهر أيّ عملية بدأت بها.', 'Order of operations|ترتيب العمليات');

  P('m6.primef', 'boxes', { h: 1020, b: [['24 =|٢٤ =', 0, 0, 490, 490, 'grid'], ['36 =|٣٦ =', 510, 0, 490, 490, 'grid'], ['60 =|٦٠ =', 0, 510, 490, 490, 'grid'], ['84 =|٨٤ =', 510, 510, 490, 490, 'grid']] }, 'Draw a factor tree for each number and circle the primes. Then write the number with powers.|ارسم شجرة العوامل لكل عدد، وأحِط كل عامل أوّلي، ثم اكتب الناتج بصيغة القوى.', 'Factor trees|شجرة العوامل', { say: '24 = 2³ × 3; 36 = 2² × 3²; 60 = 2² × 3 × 5; 84 = 2² × 3 × 7.|٢٤ = ٢³×٣؛ ٣٦ = ٢²×٣²؛ ٦٠ = ٢²×٣×٥؛ ٨٤ = ٢²×٣×٧.' });

  P('m6.fdp', 'table', {
    c: ['fraction|الكسر', 'decimal|العشري', 'percent|النسبة المئوية'],
    r: ['1/2|١/٢', '1/4|١/٤', '3/4|٣/٤', '1/5|١/٥', '3/10|٣/١٠', '1/8|١/٨', '2/5|٢/٥'], w: 260
  }, 'Fill in the decimal and the percentage for each fraction. Look at 1/8: how does it compare with 1/4?|املأ العدد العشري والنسبة المئوية لكل كسر، ولاحظ أن ١/٨ هو نصف ١/٤.', 'Three names for one value|ثلاث صور لقيمة واحدة', { say: '0.5 (50%), 0.25 (25%), 0.75 (75%), 0.2 (20%), 0.3 (30%), 0.125 (12.5%), 0.4 (40%).|٠٫٥، ٠٫٢٥، ٠٫٧٥، ٠٫٢، ٠٫٣، ٠٫١٢٥، ٠٫٤.' });

  P('m6.tri180', 'c_geo', { k: 'tri180' }, 'The angles in a triangle add up to 180°. Use that to find the missing ones. In box 4, the two marked sides are equal.|استعمل قاعدة ١٨٠° في المثلث لإيجاد كل زاوية ناقصة، وفي الرابع الضلعان المعلمان متساويان.', 'Angles in a triangle|زوايا المثلث');

  P('m7.parallel', 'c_geo', { k: 'parallel' }, 'Find each missing angle. Colour the Z, F or C shape that shows which rule you used.|جد كل زاوية ناقصة ولوّن شكل Z أو F أو C لتبيّن القاعدة التي استعملتها.', 'Parallel-line angles|زوايا الخطوط المتوازية');

  P('m8.slope', 'coord', { q: 4, pts: [[-2, -1, 'A'], [4, 2, 'B'], [-2, 5, 'C'], [2, -3, 'D']] }, 'Join A to B and C to D with a ruler. Draw a right-angled triangle on each line to find rise ÷ run. Then write both equations as y = mx + c.|صل A بـ B وC بـ D بمسطرة، وارسم مثلثًا قائمًا على كل مستقيم لحساب الميل وكتابة المعادلتين.', 'Rise over run|الميل والمقطع', { say: 'AB has gradient 1/2 and equation y = 0.5x; CD has gradient −2 and equation y = −2x + 1.|ميل AB هو ١/٢ ومعادلته y = 0.5x؛ وميل CD هو −٢ ومعادلته y = −2x + 1.' });

  P('m8.pyth', 'c_geo', { k: 'pyth' }, 'Square the two sides you know. Add to find the longest side; subtract to find a shorter one. Then take the square root.|ربّع الضلعين المعلومين، واجمع للوتر أو اطرح لضلع أقصر، ثم خذ الجذر التربيعي.', 'Pythagoras practice|تطبيق فيثاغورس');

  P('m8.ineq', 'numline', { r: [[-5, 5, 1, 1], [-5, 5, 1, 1], [-5, 5, 1, 1]] }, 'Draw three inequalities: line 1: x > 2; line 2: x ≤ −1; line 3: −3 ≤ x < 4. Use an open circle for < or > and a filled dot for ≤ or ≥.|مثّل ثلاث متباينات: الأولى x > 2، والثانية x ≤ −1، والثالثة −3 ≤ x < 4، بدائرة مفتوحة أو مغلقة.', 'Inequalities on a line|المتباينات على خطّ الأعداد');

  P('m9.fquad', 'c_steps', {
    r: [
      ['x² + 5x + 6  (Find two numbers that add to 5 and multiply to 6.)|x² + 5x + 6 (جد عددين مجموعهما ٥ وضربهما ٦.)', '(x + 2)(x + 3)|(x + 2)(x + 3)', 'grid'],
      ['x² − 7x + 12  (Same sign: both negative.)|x² − 7x + 12 (الإشارتان متشابهتان سالبتان.)', '(x − 3)(x − 4)|(x − 3)(x − 4)', 'grid'],
      ['x² + 2x − 15  (Opposite signs.)|x² + 2x − 15 (إشارتان مختلفتان.)', '(x + 5)(x − 3)|(x + 5)(x − 3)', 'grid'],
      ['x² − 9  (Difference of two squares.)|x² − 9 (الفرق بين مربّعين.)', '(x − 3)(x + 3)|(x − 3)(x + 3)', 'grid']
    ]
  }, 'List the pairs of factors. Factorise, then multiply the brackets out again to check.|اكتب أزواج عوامل الحدّ الثابت وحلّل كل عبارة تربيعية، ثم فكّ الأقواس للتحقّق.', 'Factorise and check|حلّل وتحقّق');

  P('m9.simul', 'c_steps', {
    rh: 340,
    r: [
      ['x + y = 10  and  x − y = 4  (Eliminate y by adding.)|x + y = 10 و x − y = 4 (احذف y بالجمع.)', 'x = 7, y = 3|x = 7 ، y = 3', 'grid'],
      ['2x + y = 11  and  x + y = 7  (Subtract the second from the first.)|2x + y = 11 و x + y = 7 (اطرح الثانية من الأولى.)', 'x = 4, y = 3|x = 4 ، y = 3', 'grid'],
      ['y = 2x + 1  and  3x + y = 16  (Substitute y into the second.)|y = 2x + 1 و 3x + y = 16 (عوّض y في الثانية.)', 'x = 3, y = 7|x = 3 ، y = 7', 'grid']
    ]
  }, 'Solve each pair step by step. Then put your x and y into both equations to check.|حلّ كل زوج خطوة بخطوة، ثم عوّض الناتج في المعادلتين الأصليتين للتحقّق.', 'Simultaneous equations|المعادلات الآنية');

  P('m9.sohcah', 'c_geo', { k: 'sohcah' }, 'Mark O, A and H on each triangle, as seen from the marked angle. Work out each ratio, and find x in box 4.|عيّن المقابل والمجاور والوتر بالنسبة للزاوية المعلمة، ثم احسب كل نسبة وجد x في الرابع.', 'Trigonometric ratios|النسب المثلثية');

  P('m9.bearings', 'c_geo', { k: 'bearings' }, 'Always start from north, go clockwise and write three digits. For the way back, add or subtract 180°.|قس دائمًا مع عقارب الساعة من الشمال واكتب ثلاثة أرقام، وللاتجاه العكسي أضف أو اطرح ١٨٠°.', 'Three-figure bearings|الاتجاهات بالدرجات');

  P('m9.tree', 'boxes', { h: 1080, b: [['A bag holds 3 red and 2 blue beads. Draw a tree for two draws WITH replacement.|في كيس ٣ خرزات حمراء و٢ زرقاوين. ارسم شجرة سحبين مع الإرجاع.', 0, 0, 1000, 520, 'grid'], ['Now draw a tree for two draws WITHOUT replacement. Check each pair of branches adds to 1.|الآن ارسم شجرة سحبين دون إرجاع، وتأكّد أن كل فرعين مجموعهما ١.', 0, 540, 1000, 530, 'grid']] }, 'Write the fraction on every branch. Multiply along a path to find P(both red). How do the two trees differ?|اكتب الكسر على كل فرع واضرب على المسار لإيجاد احتمال الحمراوين معًا، وقارن بين الشجرتين.', 'Probability trees|مخطّطات الشجرة', { say: 'With replacement: P(RR) = 3/5 × 3/5 = 9/25. Without replacement: P(RR) = 3/5 × 2/4 = 3/10.|مع الإرجاع ٩/٢٥، ودون إرجاع ٣/١٠.' });

  P('m10.circleth', 'c_geo', { k: 'circleth' }, 'Find each marked angle, and write the circle theorem that proves it.|جد كل زاوية معلمة واكتب نظرية الدائرة التي تثبتها في سطر واحد.', 'Circle theorems|نظريات الدائرة');

  P('m10.vec', 'grid', { s: 50, h: 1000 }, 'Mark a dot near the bottom left. Draw a = (3, 1) and b = (1, 3). Then draw a + b, 2a and a − b, and check each with its coordinates.|ضع نقطة بداية، وارسم المتجهين a = (3, 1) وb = (1, 3)، ثم ارسم a + b و2a وa − b وتحقّق بالإحداثيات.', 'Vector grid|شبكة المتجهات', { say: 'a + b = (4, 4), 2a = (6, 2), a − b = (2, −2).|المجموع (٤، ٤)، و٢a = (٦، ٢)، والفرق (٢، −٢).' });

  P('m12.diff', 'c_steps', {
    r: [
      ['y = 3x² − 4x + 7  (Find dy/dx.)|y = 3x² − 4x + 7 (جد dy/dx.)', '6x − 4|6x − 4', 'grid'],
      ['y = x³ − 6x² + 9x  (Find dy/dx and set it to 0.)|y = x³ − 6x² + 9x (جد المشتقّة وساوها بالصفر.)', 'x = 1 or x = 3|x = 1 أو x = 3', 'grid'],
      ['y = 4x^(1/2)  (Rewrite and apply power rule.)|y = 4x^(1/2) (طبّق قاعدة القوة.)', '2x^(−1/2)|2x^(−1/2)', 'grid'],
      ['Find the gradient of y = x² + 3x at x = 2.|جد ميل المنحنى y = x² + 3x عند x = 2.', '7|٧', 'grid']
    ]
  }, 'Use the power rule on one term at a time. Then say what your answer tells you about the slope.|طبّق قاعدة القوة حدًّا حدًّا، ثم فسّر المشتقّة بوصفها ميل المنحنى.', 'Differentiation sheet|ورقة الاشتقاق');

  P('m12.suvat', 'table', {
    c: ['problem|المسألة', 's, u, v, a, t (known / ?)|المعطى والمجهول', 'chosen formula & answer|القانون والجواب'],
    r: [
      'Starts at rest, a = 2 m/s² for 5 s. Find v.|يبدأ من سكون، a=2 مدة 5 ث. جد v.',
      'u = 4 m/s, v = 16 m/s, t = 6 s. Find s.|u=4 و v=16 و t=6. جد s.',
      'u = 10 m/s, a = −2 m/s², stops (v = 0). Find s.|u=10 و a=−2 حتى يتوقّف. جد s.',
      'Dropped from rest (a = 9.8) for 2 s. Find s.|سقط من سكون (a=9.8) مدة 2 ث. جد s.'
    ], w: 360, rh: 215
  }, 'Write s, u, v, a, t first and cross out the one you do not need. Then choose the equation, and give the unit.|اكتب الرموز الخمسة أولًا واشطب غير المطلوب واختر القانون المناسب مع الوحدات.', 'SUVAT organiser|منظّم معادلات الحركة', { say: 'v = 10 m/s; s = 60 m; s = 25 m; s = 19.6 m.|١٠ م/ث؛ ٦٠ م؛ ٢٥ م؛ ١٩٫٦ م.' });

  /* ---------- Arabic Ages 8-18 ---------- */
  P('a5.past', 'c_ar', {
    h1: 'Pronoun + كَتَبَ|الضمير مع «كَتَبَ»', h2: 'Write the past verb|اكتب الفعل الماضي',
    r: [['أَنَا', 'كَتَبْتُ', 'I|أنا'], ['أَنْتَ', 'كَتَبْتَ', 'you (m.)|أنتَ'], ['أَنْتِ', 'كَتَبْتِ', 'you (f.)|أنتِ'], ['هُوَ', 'كَتَبَ', 'he|هو'], ['هِيَ', 'كَتَبَتْ', 'she|هي'], ['نَحْنُ', 'كَتَبْنَا', 'we|نحن']]
  }, 'The three root letters stay the same. Add the right ending for each pronoun and circle it.|أبقِ الحروف الثلاثة ثابتة وألحق بها ضمير الفاعل، وضع دائرة حول النهاية.', 'Past-tense endings|تصريف الماضي');

  P('a5.present', 'c_ar', {
    h1: 'Pronoun + يَكْتُبُ|الضمير مع «يَكْتُبُ»', h2: 'Write the present verb|اكتب الفعل المضارع',
    r: [['أَنَا', 'أَكْتُبُ', 'I|أنا'], ['أَنْتَ', 'تَكْتُبُ', 'you (m.)|أنتَ'], ['هُوَ', 'يَكْتُبُ', 'he|هو'], ['هِيَ', 'تَكْتُبُ', 'she|هي'], ['نَحْنُ', 'نَكْتُبُ', 'we|نحن']],
    own: 'Now try the same five pronouns with يَقْرَأُ (to read).|الآن جرّب الضمائر الخمسة مع «يَقْرَأُ».'
  }, 'Watch the prefix letter at the front of each present verb: alif, tāʾ, yāʾ, or nūn (أَنَيْتُ).|راقب حرف المضارعة في أول الفعل: أ، ت، ي، ن.', 'Present-tense prefixes|حروف المضارعة');

  P('a6.idafa', 'c_ar', {
    h1: 'Two nouns|اسمان', h2: 'Join into an iḍāfah|كوّن إضافة صحيحة',
    r: [['كِتَاب + الطَّالِب', 'كِتَابُ الطَّالِبِ'], ['بَاب + الْمَسْجِد', 'بَابُ الْمَسْجِدِ'], ['مِفْتَاح + الْبَيْت', 'مِفْتَاحُ الْبَيْتِ'], ['قَلَم + الْمُعَلِّم', 'قَلَمُ الْمُعَلِّمِ'], ['غُرْفَة + الضَّيْف', 'غُرْفَةُ الضَّيْفِ']],
    own: 'Write two iḍāfah phrases of your own from around your home.|اكتب إضافتين من عندك من أشياء في بيتك.'
  }, 'Remember the two rules: no al- and no tanwīn on the first noun, and kasrah on the end of the second.|تذكّر القاعدتين: لا «أل» ولا تنوين على المضاف، وكسرة على آخر المضاف إليه.', 'Build an iḍāfah|كوّن الإضافة');

  P('a6.adj', 'c_ar', {
    h1: 'Noun + adjective|الاسم والصفة', h2: 'Make them agree|طابق بينهما',
    r: [
      ['كِتَابٌ + جَدِيد', 'كِتَابٌ جَدِيدٌ', 'indefinite|نكرة'],
      ['الْكِتَابُ + جَدِيد', 'الْكِتَابُ الْجَدِيدُ', 'definite|معرفة'],
      ['مَدْرَسَةٌ + كَبِير', 'مَدْرَسَةٌ كَبِيرَةٌ', 'feminine|مؤنّث'],
      ['الْمَدْرَسَةُ + كَبِير', 'الْمَدْرَسَةُ الْكَبِيرَةُ', 'definite feminine|معرفة مؤنّثة'],
      ['السَّيَّارَةُ + سَرِيع', 'السَّيَّارَةُ السَّرِيعَةُ', 'definite feminine|معرفة مؤنّثة']
    ]
  }, 'The describing word follows the noun in four things: gender, al-, number and the ending.|الصفة تتبع الموصوف في الجنس والتعريف والعدد والحركة.', 'Adjective agreement|الصفة والموصوف');

  P('a7.place', 'c_ar', {
    h1: '3-letter root + kind|الجذر والنوع', h2: 'Derive the place or tool word|صُغ اسم المكان أو الآلة',
    r: [
      ['ك ت ب', 'مَكْتَب', 'place|مكان'],
      ['س ج د', 'مَسْجِد', 'place|مكان'],
      ['د ر س', 'مَدْرَسَة', 'place|مكان'],
      ['ل ع ب', 'مَلْعَب', 'place|مكان'],
      ['ف ت ح', 'مِفْتَاح', 'tool|آلة'],
      ['ق ص ص', 'مِقَصّ', 'tool|آلة']
    ]
  }, 'Add a mīm to the front of each root. It gives you the place where something is done, or the tool that does it.|أضف الميم إلى أول كل جذر لتصوغ اسم المكان أو اسم الآلة.', 'Places and tools|اسم المكان والآلة');

  P('a7.doer', 'c_ar', {
    h1: 'Root|الجذر', h2: 'Doer (فَاعِل) / done to (مَفْعُول)|اسم الفاعل / اسم المفعول',
    r: [
      ['ك ت ب', 'كَاتِب  /  مَكْتُوب'],
      ['ف ت ح', 'فَاتِح  /  مَفْتُوح'],
      ['ع ل م', 'عَالِم  /  مَعْلُوم'],
      ['ق ر أ', 'قَارِئ  /  مَقْرُوء'],
      ['س م ع', 'سَامِع  /  مَسْمُوع']
    ]
  }, 'From each root, write the one who does it (fāʿil) and the one it is done to (mafʿūl).|صُغ من كل جذر ثلاثي اسم الفاعل على وزن «فاعل» واسم المفعول على وزن «مفعول».', 'Doer and done-to|الفاعل والمفعول');

  P('a8.inna', 'c_ar', {
    h1: 'Nominal sentence|جملة اسمية', h2: 'Add إِنَّ and change the ending|أدخل «إِنَّ» وغيّر العلامة',
    r: [
      ['الْعِلْمُ نُورٌ', 'إِنَّ الْعِلْمَ نُورٌ'],
      ['الْبَيْتُ قَرِيبٌ', 'إِنَّ الْبَيْتَ قَرِيبٌ'],
      ['الدَّرْسُ سَهْلٌ', 'إِنَّ الدَّرْسَ سَهْلٌ'],
      ['السَّمَاءُ صَافِيَةٌ', 'إِنَّ السَّمَاءَ صَافِيَةٌ'],
      ['الصِّدْقُ نَجَاةٌ', 'إِنَّ الصِّدْقَ نَجَاةٌ']
    ]
  }, 'Put inna at the front. The first noun takes a fatḥah; the second keeps its ḍammah.|أدخل «إِنَّ» على أول الجملة: ينصب الاسم الأول بالفتحة ويبقى الخبر مرفوعًا بالضمّة.', 'Inna and its sisters|إنّ وأخواتها');

  P('a8.kana', 'c_ar', {
    h1: 'Nominal sentence|جملة اسمية', h2: 'Add كَانَ and change the ending|أدخل «كَانَ» وغيّر العلامة',
    r: [
      ['الْجَوُّ بَارِدٌ', 'كَانَ الْجَوُّ بَارِدًا'],
      ['الطَّرِيقُ طَوِيلٌ', 'كَانَ الطَّرِيقُ طَوِيلًا'],
      ['الْبَابُ مَفْتُوحٌ', 'كَانَ الْبَابُ مَفْتُوحًا'],
      ['الْقَمَرُ مُنِيرٌ', 'كَانَ الْقَمَرُ مُنِيرًا'],
      ['الْمَاءُ عَذْبٌ', 'كَانَ الْمَاءُ عَذْبًا']
    ]
  }, 'Put kāna at the front. The first noun keeps its ḍammah. The second takes a fatḥah (with an alif when there is tanwīn).|أدخل «كَانَ» على أول الجملة: يبقى الأول مرفوعًا وينصب الخبر بالفتحة.', 'Kāna and its sisters|كان وأخواتها');

  P('a9.forms', 'table', {
    c: ['form|الوزن', 'from ع ل م|من «ع ل م»', 'how the meaning shifts|كيف يتغيّر المعنى'],
    r: ['I (فَعَلَ)|الأول (فَعَلَ)', 'II (فَعَّلَ)|الثاني (فَعَّلَ)', 'III (فَاعَلَ)|الثالث (فَاعَلَ)', 'IV (أَفْعَلَ)|الرابع (أَفْعَلَ)', 'V (تَفَعَّلَ)|الخامس (تَفَعَّلَ)'], w: 230
  }, 'Fill in forms I to V from the root ʿ-l-m: ʿalima, ʿallama, ʿālama, aʿlama, taʿallama. How does each one change the meaning?|أكمل الأوزان من الأول إلى الخامس من جذر «ع ل م» (عَلِمَ، علّم، عالَمَ، أعلم، تعلّم) وبيّن أثر كل وزن في المعنى.', 'Verb forms II to V|أوزان الأفعال', { say: 'ʿalima: knew; ʿallama: taught; aʿlama: informed; taʿallama: learned.|علِم: عرف؛ علّم: درّس؛ أعلم: أخبر؛ تعلّم: طلب العلم.' });

  P('a9.pass', 'c_ar', {
    h1: 'Active past verb|فعل ماضٍ معلوم', h2: 'Passive past verb (فُعِلَ)|فعل ماضٍ مجهول (فُعِلَ)',
    r: [['كَتَبَ', 'كُتِبَ'], ['فَتَحَ', 'فُتِحَ'], ['سَمِعَ', 'سُمِعَ'], ['شَرِبَ', 'شُرِبَ'], ['قَرَأَ', 'قُرِئَ']],
    own: 'Make this passive: كَتَبَ الطَّالِبُ الدَّرْسَ|حوّل «كَتَبَ الطَّالِبُ الدَّرْسَ» إلى المبني للمجهول.'
  }, 'In the past passive, put a ḍammah on the first letter and a kasrah on the second-to-last.|في الماضي المبني للمجهول نضمّ أوله ونكسر ما قبل آخره.', 'The passive voice|المبني للمجهول');

  P('a11.balagha', 'table', {
    c: ['Arabic simile|التشبيه', 'thing compared|المشبّه', 'compared to|المشبّه به', 'point of likeness|وجه الشبه'],
    r: ['الْعِلْمُ كَالنُّورِ فِي الْهِدَايَةِ|الْعِلْمُ كَالنُّورِ فِي الْهِدَايَةِ', 'الْكِتَابُ كَالصَّدِيقِ الْوَفِيِّ|الْكِتَابُ كَالصَّدِيقِ الْوَفِيِّ', 'الْوَقْتُ كَالسَّيْفِ|الْوَقْتُ كَالسَّيْفِ', 'my own simile|تشبيه من عندي'], w: 320, rh: 200
  }, 'Take each simile apart. Then write one of your own in the last row.|حلّل كل تشبيه إلى أركانه، ثم أنشئ تشبيهًا فصيحًا من عندك في الصفّ الأخير.', 'Pillars of simile|أركان التشبيه');

  P('a12.hadith', 'boxes', { h: 1120, b: [['1. Book, number, grade and narrator (do not copy or decorate the text)|١. الكتاب والرقم والدرجة والراوي (دون تزيين أو نسخ المتن)', 0, 0, 1000, 210, 'lines'], ['2. Important Arabic words, and what they mean|٢. مفردات عربية مفتاحية ومعانيها الدقيقة', 0, 225, 1000, 280, 'lines'], ['3. What it tells me to do, in my own words|٣. الهدي العملي المستفاد بكلماتي', 0, 520, 1000, 310, 'lines'], ['4. Questions to check with a teacher|٤. أسئلة للتحقّق منها مع معلّم', 0, 845, 1000, 265, 'lines']] }, 'Take one short, authentic hadith from your lesson or a trusted book. Learn its words, then write what you will do because of it.|ادرس حديثًا صحيحًا قصيرًا بالعربية مع تنظيم المفردات والفوائد والأسئلة.', 'Arabic ḥadīth study|دراسة الحديث بالعربية');

  /* ---------- Thinking & Mathematical Reasoning Ages 8-18 ---------- */
  P('t.balance', 'c_steps', {
    r: [
      ['□ + 3 = 8  (Take 3 off both sides.)|□ + ٣ = ٨ (اطرح ٣ من الطرفين.)', '□ = 5|□ = ٥', 'grid'],
      ['△ + △ = 10  (Share equally into two.)|△ + △ = ١٠ (قسّم بالتساوي على اثنين.)', '△ = 5|△ = ٥', 'grid'],
      ['△ + ○ = 9  and  △ = 4  (Find ○.)|△ + ○ = ٩ و △ = ٤ (جد ○.)', '○ = 5|○ = ٥', 'grid'],
      ['□ + □ + 2 = 14  (Take 2 first, then halve.)|□ + □ + ٢ = ١٤ (اطرح ٢ أولًا ثم نصّف.)', '□ = 6|□ = ٦', 'grid']
    ]
  }, 'Whatever you take from one side of the balance, take from the other, and it stays level.|كل ما تنقصه من كفّة الميزان أنقصه من الأخرى لتبقى الكفّتان متساويتين.', 'Keep it balanced|حافظ على التوازن');

  P('t.if', 'table', {
    c: ['if-then rule|قاعدة (إذا... فإنّ...)', 'reverse (converse)|العكس', 'is the reverse true? Give a counterexample if not.|هل العكس صحيح؟ اذكر مثالًا مضادًّا إن لم يصحّ.'],
    r: [
      'If it rains, the street is wet.|إذا أمطرت ابتلّ الشارع.',
      'If a shape is a square, it has 4 sides.|إذا كان الشكل مربّعًا فله ٤ أضلاع.',
      'If a number ends in 0, it is even.|إذا انتهى العدد بصفر فهو زوجي.',
      'My own rule|قاعدتي الخاصة'
    ], w: 300, rh: 215
  }, 'Turn each rule round. Is it still true? One counterexample is enough to show it is not.|اكتب عكس كل قاعدة واختبر هل يصحّ، ومثال مضاد واحد يكفي لإبطاله.', 'Rule vs reverse|القاعدة وعكسها', { say: 'A wet street might be washed with a hose; a rectangle has 4 sides without being a square; 6 is even without ending in 0.|قد يبتلّ الشارع بغسله، وللمستطيل ٤ أضلاع، و٦ زوجي ولا ينتهي بصفر.' });

  P('t.order', 'table', {
    c: ['person|الشخص', '1st|الأول', '2nd|الثاني', '3rd|الثالث', '4th|الرابع'],
    r: ['Bilal|بلال', 'Huda|هدى', 'Omar|عمر', 'Salma|سلمى'], w: 220, rh: 185
  }, 'Huda finished before Omar. Salma was not 4th. Bilal came straight after Omar. Salma was 1st. Use × and ✓ to work it out.|الأدلّة: هدى قبل عمر؛ سلمى ليست الرابعة؛ بلال بعد عمر مباشرة؛ سلمى الأولى. ضع × و✓ للحلّ.', 'Logic grid|شبكة المنطق', { say: '1st Salma, 2nd Huda, 3rd Omar, 4th Bilal.|الأولى سلمى، الثانية هدى، الثالث عمر، الرابع بلال.' });

  P('g5.gauss', 'c_steps', {
    rh: 330,
    r: [
      ['1 + 2 + 3 + … + 10  (Pair first and last: 1+10, 2+9, … How many pairs?)|١ + ٢ + … + ١٠ (ازوج الأول والأخير: كم زوجًا؟)', '5 × 11 = 55|٥ × ١١ = ٥٥', 'grid'],
      ['1 + 2 + 3 + … + 20  (Find the pair sum and number of pairs.)|١ + ٢ + … + ٢٠ (جد مجموع الزوج وعدد الأزواج.)', '10 × 21 = 210|١٠ × ٢١ = ٢١٠', 'grid'],
      ['1 + 2 + 3 + … + 100  (Use the same clever pairing.)|١ + ٢ + … + ١٠٠ (استعمل التزاوج الذكي نفسه.)', '50 × 101 = 5050|٥٠ × ١٠١ = ٥٠٥٠', 'grid']
    ]
  }, 'When you can make pairs, you never need to add one by one.|لا تجمع واحدًا واحدًا حين يحوّل التزاوج الجمع كله إلى ضربة واحدة.', 'Gauss pairing|تزاوج غاوس');

  P('g5.hand', 'dots', { h: 1000, s: 70 }, 'Mark 3 dots in a circle and join every pair: 3 lines. Do the same with 4, 5 and 6 dots. Write how many lines each has, and look for n(n − 1) ÷ 2.|حدّد ٣ نقاط على دائرة وصل كل نقطتين، وكرّر ذلك لـ ٤ و٥ و٦ نقاط، وسجّل الأعداد واكتشف القاعدة.', 'Handshake chords|أوتار المصافحات', { say: '3 dots: 3; 4 dots: 6; 5 dots: 10; 6 dots: 15.|٣ نقاط: ٣؛ ٤ نقاط: ٦؛ ٥ نقاط: ١٠؛ ٦ نقاط: ١٥.' });

  P('g7.mod', 'clocks', { c: ['9 + 5 (mod 12)|٩ + ٥ (بمقياس ١٢)', '11 + 7 (mod 12)|١١ + ٧ (بمقياس ١٢)', '4 − 7 (mod 12)|٤ − ٧ (بمقياس ١٢)', 'my own sum|مسألتي الخاصة'] }, 'Start at the first number on each clock and walk forward or back. Draw the hand where you land.|ابدأ من العدد الأول على كل ساعة وتقدّم أو ارجع، وارسم العقرب حيث تقف.', 'Clock arithmetic|حساب الساعة', { say: '2, 6, 9.|٢، ٦، ٩.' });

  P('g7.pigeon', 'boxes', { h: 1080, b: [['1. A drawer holds black and white socks. How many must you take to be sure of a pair?|١. في درج جوارب سوداء وبيضاء. ما أسوأ سحب قبل أن يُفرض زوج متطابق؟', 0, 0, 1000, 340, 'grid'], ['2. Why must at least 2 of 13 people share a birth month? Draw the 12 boxes.|٢. لماذا يشترك اثنان على الأقل من ١٣ شخصًا في شهر الميلاد؟ ارسم الخانات الـ١٢.', 0, 360, 1000, 360, 'grid'], ['3. Make up a pigeonhole puzzle. What are the pigeons, and what are the boxes?|٣. اخترع لغز برج حمام من عندك (سمِّ الحمام والخانات).', 0, 740, 1000, 330, 'lines']] }, 'Think of the worst luck you could have: spread things out as evenly as you can. Then add one more.|استدلّ دائمًا بأسوأ حالة: وزّع الأشياء بأقصى تباعد ممكن ثم ضع الشيء التالي.', 'Pigeonhole workbench|مبدأ برج الحمام', { say: '3 socks. With the worst luck you take 1 black and 1 white, and the 3rd must match. And 13 people is more than 12 months.|٣ جوارب تفرض زوجًا متطابقًا؛ و١٣ شخصًا أكثر من ١٢ شهرًا.' });

  P('g9.induct', 'boxes', { h: 1140, b: [['Claim: 1 + 2 + … + n = n(n + 1)/2 for every integer n ≥ 1. Step 1: Base case n = 1.|الادّعاء: مجموع ١ إلى n يساوي n(n+1)/2. الخطوة ١: حالة الأساس n = 1.', 0, 0, 1000, 200, 'grid'], ['Step 2: suppose it is true for n = k.|الخطوة ٢: فرضية الاستقراء (افترض صحتها عند n = k).', 0, 215, 1000, 190, 'lines'], ['Step 3: add k + 1 to both sides, and show that it is true for n = k + 1.|الخطوة ٣: خطوة الاستقراء (أضف k + 1 للطرفين وحلّل لتصل إلى n = k + 1).', 0, 420, 1000, 460, 'grid'], ['Step 4: say why steps 1 and 3 together prove it for every n.|الخطوة ٤: الخاتمة التي تربط الأساس بالخطوة.', 0, 895, 1000, 235, 'lines']] }, 'Write the whole proof by induction. Your algebra should end at (k + 1)(k + 2)/2.|اكتب برهانًا كاملًا بالاستقراء الرياضي وتأكّد أن خطواتك تصل بدقة إلى (k + 1)(k + 2)/2.', 'Proof by induction|البرهان بالاستقراء');
})();
