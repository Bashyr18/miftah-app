/* Moving pictures for the core lessons: Arabic, mathematics and thinking. See scene.js.
   Arabic words in these pictures are part of what is taught, so they stay in Arabic script in both languages, in the reading font.
   Words of the Qurʾān are never written here: they are read from the app's own text by sūrah, āyah and word. */
(function () {
  'use strict';
  var A = window.A, L = A.L, add = function (id, spec) { window.Scene.add('core-' + id, spec); }, esc = A.esc, D = Math.PI / 180, TAU = Math.PI * 2;
  var W = function (en, ar) { return [en, ar]; }, r1 = function (v) { return Math.round(v * 10) / 10; }, isAr = function () { return A.ar(); }, mx = function (x) { return isAr() ? 360 - x : x; };
  /* Arabic in the reading font */
  function T(x, y, s, z, o) { o = o || {}; return '<text lang="ar" x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (o.a || 'middle') + '" font-family="' + (o.q ? "'Amiri Quran'," : '') + "Amiri,'Plex Arabic',serif" + '" font-size="' + r1(z || 40) + '" fill="' + (o.f || '#24434b') + '" direction="rtl" unicode-bidi="plaintext"' + (o.b ? ' font-weight="700"' : '') + (o.o != null ? ' opacity="' + Math.round(o.o * 100) / 100 + '"' : '') + '>' + esc(s) + '</text>'; }
  /* a line in the child's language that is not a name to be learned, so the workbook does not blank it out */
  function S(x, y, t, z, o) { o = o || {}; var s = A.num(String(L(t))); return '<text x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (o.a === 'l' ? (isAr() ? 'end' : 'start') : o.a === 'r' ? (isAr() ? 'start' : 'end') : 'middle') + '" font-size="' + (z || 13) + '" font-weight="700" fill="' + (o.f || '#24434b') + '" direction="' + (isAr() ? 'rtl' : 'ltr') + '" unicode-bidi="plaintext"' + (o.o != null ? ' opacity="' + Math.round(o.o * 100) / 100 + '"' : '') + '>' + esc(s) + '</text>'; }
  /* a sum or a formula: left to right in both languages, in the child's digits */
  function E(x, y, s, z, o) { o = o || {}; s = String(s); if (isAr()) s = s.replace(/[0-9]+(?:\.[0-9]+)?/g, function (n) { return '\u200E' + A.num(n.replace('.', '٫')) + '\u200E'; }); return '<text x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (o.a || 'middle') + '" font-size="' + (z || 15) + '" font-weight="700" fill="' + (o.f || '#24434b') + '" direction="ltr"' + (o.o != null ? ' opacity="' + Math.round(o.o * 100) / 100 + '"' : '') + '>' + esc(s) + '</text>'; }
  /* full at its own stop, gone halfway to the next */
  function near(t, i, last) { if (last && t > i) return 1; return Math.max(0, Math.min(1, 1.5 - 3 * Math.abs(t - i))); }
  function card(k, x, y, w, h, f, s, sw) { return k.r(x - w / 2, y - h / 2, w, h, f || k.white, s || k.ink, 9, sw || 1.8); }
  function tick(k, x, y) { return k.p('M' + (x - 7) + ' ' + y + 'l5 6l10-13', 'none', k.leaf, 3.6); }
  function cross(k, x, y) { return k.p('M' + (x - 6) + ' ' + (y - 6) + 'l12 12m0-12l-12 12', 'none', k.red, 3.6); }

  /* small plain drawings, all about 60 wide, centred */
  var PIC = {
    door: function (k) { return k.p('M-20 30V-8Q-20-32 0-32Q20-32 20-8V30Z', k.wood) + k.l(0, -32, 0, 30, k.soil, 1.6) + k.c(-5, 4, 2.4, k.gold, 0) + k.c(5, 4, 2.4, k.gold, 0); },
    moon: function (k) { return k.c(0, 0, 32, k.night) + k.p('M6-22A23 23 0 1 0 6 22A18 18 0 1 1 6-22Z', '#f4e2a8', 0); },
    pen: function (k) { return k.g(k.r(-30, -6, 46, 12, k.gold, undefined, 2) + k.p('M16-6L32 0L16 6Z', '#f1dcb4') + k.p('M26-2.5L32 0L26 2.5Z', k.ink, 0) + k.r(-36, -6, 8, 12, k.red, undefined, 2), { r: -38 }); },
    key: function (k) { return k.c(-20, 0, 13, 'none', k.gold, 7) + k.l(-8, 0, 30, 0, k.gold, 7) + k.l(20, 0, 20, 12, k.gold, 6) + k.l(29, 0, 29, 9, k.gold, 6); },
    book: function (k) { return k.p('M0-16Q-14-26-34-20V20Q-14 14 0 24Q14 14 34 20V-20Q14-26 0-16Z', k.white) + k.l(0, -16, 0, 24, k.steel, 1.6) + [0, 1, 2].map(function (i) { return k.l(-28, -10 + i * 9, -8, -7 + i * 9, k.steel, 2) + k.l(8, -7 + i * 9, 28, -10 + i * 9, k.steel, 2); }).join(''); },
    tree: function (k) { return k.r(-5, 4, 10, 28, k.soil, undefined, 2) + k.c(-13, -4, 15, k.leaf) + k.c(13, -4, 15, k.leaf) + k.c(0, -18, 17, k.grass); },
    apple: function (k) { return k.p('M0-14C-8-22-28-18-27 4C-26 20-12 30 0 25C12 30 26 20 27 4C28-18 8-22 0-14Z', k.red) + k.p('M0-14Q0-24 6-30', 'none', k.soil, 3) + k.p('M3-23Q14-32 21-22Q11-17 3-23Z', k.leaf); },
    banana: function (k) { return k.p('M-28-14Q-22 26 26 20L30 12Q-4 14-16-20Z', k.sun) + k.p('M-28-14L-16-20', 'none', k.soil, 5); },
    pear: function (k) { return k.p('M0-28C-10-28-9-12-16-2C-26 10-20 28 0 28C20 28 26 10 16-2C9-12 10-28 0-28Z', '#b7c95a') + k.l(0, -28, 4, -36, k.soil, 3); },
    ball: function (k) { return k.c(0, 0, 27, k.red) + k.p('M-27 0Q0-14 27 0Q0 14-27 0Z', k.white); },
    car: function (k) { return k.p('M-34 10V0Q-32-6-22-7L-12-21H12L22-7Q34-6 34 2V10Z', k.blue) + k.glass('M-14-8L-8-17H0V-8ZM4-8V-17H10L16-8Z', 1.8) + k.c(-18, 12, 8, '#3a4448') + k.c(18, 12, 8, '#3a4448'); },
    rain: function (k) { return k.cloud(0, -8, .85, '#b9c4c8') + [-18, -4, 10, 23].map(function (x, i) { return k.drop(x, 18 + (i % 2) * 8, 5); }).join(''); },
    umbrella: function (k) { return k.p('M0-26V22Q0 31 8 31Q15 31 15 23', 'none', k.soil, 3.4) + k.p('M-34 0Q-30-28 0-28Q30-28 34 0Q26-8 17 0Q8-8 0 0Q-8-8-17 0Q-26-8-34 0Z', k.violet); },
    nail: function (k) { return k.r(-10, -30, 20, 6, k.steel, undefined, 1.5) + k.p('M-3.5-24H3.5V20L0 32L-3.5 20Z', k.steel); },
    hammer: function (k) { return k.r(-4, -14, 8, 48, k.wood, undefined, 2) + k.p('M-24-30H16Q26-28 28-16H18L14-14H-24Z', k.stone); },
    soap: function (k) { return k.r(-26, -4, 52, 26, '#f0b7c0', undefined, 9) + k.c(-14, -14, 8, '#dff1f7', k.blue, 1.2) + k.c(4, -20, 11, '#dff1f7', k.blue, 1.2) + k.c(20, -12, 6, '#dff1f7', k.blue, 1.2); },
    date: function (k) { return k.g(k.e(0, 0, 8, 13, '#7a4a26') + k.p('M-3-6Q-5 1-2 8', 'none', '#b27a48', 1.8), { r: 24 }); },
    cup: function (k) { return k.p('M-11-11H11L8 12H-8Z', k.white) + k.p('M10-6Q19-6 17 1T9 6', 'none', k.stone, 2.2); }
  };
  function pic(k, n, x, y, s, o) { return k.g(PIC[n](k), { x: x, y: y, s: s || 1, o: o }); }

  /* ================= Arabic: sounds ================= */
  /* one letter and the mark that lets it speak. o.s: [{w: word or words, p: up | down | '', s: [sound en, ar]}] */
  add('haraka', { draw: function (t, k, o) {
    var b = k.bg() + k.l(20, 146, 340, 146, k.gold, 1.6, '3 6');
    o.s.forEach(function (q, i) {
      var v = near(t, i); if (v < .02) return; var many = Array.isArray(q.w), g = '', slide = (1 - v) * 14;
      if (many) q.w.forEach(function (w, n) { var x = 180 + (( q.w.length - 1) / 2 - n) * 108; g += card(k, x, 104, 94, 132, k.white) + T(x, 122, w, 62) + (q.s[n] ? S(x, 196, q.s[n], 16, { f: k.red }) : ''); });
      else {
        g += k.e(118, q.p === 'down' ? 170 : 62, 40, 19, '#f6dc9a', 0) + (q.p ? '' : k.r(70, 40, 96, 140, 'none', 0));
        if (!q.p) g = '';
        g += T(118, 146, q.w, 104);
        if (q.s) { [0, 1, 2].forEach(function (n) { g += k.p('M' + (206 + n * 15) + ' ' + (94 - n * 9) + 'Q' + (222 + n * 18) + ' 112 ' + (206 + n * 15) + ' ' + (130 + n * 9), 'none', k.deep, 3.4); }); g += S(296, 122, q.s, 34, { f: k.red }); }
        else g += k.l(220, 112, 300, 112, k.steel, 4) + S(260, 98, W('no sound yet', 'لا صوت بعد'), 13);
        if (q.n) g += S(118, 206, q.n, 14);
      }
      b += k.g(g, { o: v, y: slide });
    }); return b;
  } });

  /* a short vowel is one beat; a vowel letter holds it for two. o.s: [[word, letter that stretches, beats, sound en, sound ar]] */
  add('madd', { draw: function (t, k, o) {
    var b = k.bg() + k.r(24, 138, 312, 44, '#efe2c4', k.ink, 10, 1.8), n, i = Math.round(t), beats = k.key(t, o.s.map(function (q) { return q[2]; }));
    var w = beats * 104, x = isAr() ? 336 - w : 24; b += k.r(x, 138, w, 44, k.gold, 0, 10); for (n = 1; n < 3; n++) b += k.l(24 + n * 104, 138, 24 + n * 104, 182, k.ink, 1.4, '3 5');
    for (n = 0; n < 3; n++) b += k.g(k.c(mx(76 + n * 104), 160, 9, k.white, k.ink, 1.8), { o: beats > n + .5 ? 1 : .25 });
    o.s.forEach(function (q, j) { var v = near(t, j); if (v < .02) return; b += k.g(T(q[1] ? 214 : 180, 104, q[0], 76) + S(q[1] ? 78 : 300, 92, W(q[3], q[4]), 26, { f: k.red }) + (q[1] ? k.c(118, 84, 0, 0, 0) : ''), { o: v }); });
    return b + S(180, 208, i ? W('two beats', 'حركتان') : W('one beat', 'حركة واحدة'), 15);
  } });

  /* sukūn rests on a letter; shaddah folds two of the same letter into one */
  add('still', { live: true, draw: function (t, k, o, c) {
    var b = k.bg(), j = k.f(t, .15, .9), f = k.f(t, 2.15, 2.95), m = Math.sin((c || 0) * 5) * 4, v1 = 1 - k.f(t, 1.3, 1.6), v2 = k.f(t, 1.5, 1.8);
    if (v1 > .02) b += k.g(k.g(card(k, 226, 92, 88, 104, '#fff6df') + T(226, 104, 'مِ', 62) + k.p('M202 ' + (164 + m) + 'q12-12 24 0t24 0', 'none', k.red, 3.4) + S(226, 194, W('it moves: mi', 'متحرّك: مِ'), 13), { x: -j * 8, o: 1 - j }) +
      k.g(card(k, 130, 92, 88, 104) + T(130, 104, 'نْ', 62) + k.l(106, 164, 154, 164, k.deep, 4) + S(130, 194, W('it rests: n', 'ساكن: نْ'), 13), { x: j * 8, o: 1 - j }) + k.g(T(180, 124, 'مِنْ', 96) + S(180, 192, W('min: from', 'مِنْ'), 18, { f: k.red }), { o: k.f(j, .5, 1) }), { o: v1 });
    if (v2 > .02) { var dx = f * 47; b += k.g(k.g(card(k, 246, 92, 84, 104) + T(246, 104, 'رُ', 58) + card(k, 158, 92, 84, 104, '#fff6df') + T(158, 104, 'مْ', 58) + card(k, 70, 92, 84, 104, '#fff6df') + T(70, 104, 'مَانُ'.slice(0, 2), 58) + k.a(140 , 168, 88, 168, k.red, 3) + S(114, 194, W('the same letter twice', 'الحرف نفسه مرّتين'), 13), { o: 1 - f, x: f * 10 }) + k.g(T(200, 128, 'رُمَّان', 92) + k.e(236, 48, 26, 14, 'none', k.red, 2.6) + S(180, 192, W('rummān: hear m twice', 'رُمْ + مَان'), 17, { f: k.red }), { o: k.f(f, .4, 1) }), { o: v2 }); void dx; }
    return b;
  } });

  /* a second mark is a nūn that is heard and not written */
  add('tanwin', { draw: function (t, k, o) {
    var b = k.bg(), s = [['كِتَابُ', W('kitābu', 'ضمّة واحدة'), 0], ['كِتَابٌ', W('kitābun', 'ضمّتان'), 1], ['كِتَابًا', W('kitāban', 'فتحتان'), 1], ['كِتَابٍ', W('kitābin', 'كسرتان'), 1], ['الْكِتَابُ', W('al-kitābu', 'مع أل'), 0]];
    s.forEach(function (q, i) {
      var v = near(t, i); if (v < .02) return; var n = q[2];
      b += k.g(T(218, 128, q[0], 84) + S(218, 194, q[1], 19, { f: k.red }) + (i === 4 ? k.g(k.c(56, 96, 27, k.white, k.steel, 2.4) + T(56, 110, 'ن', 38, { f: k.steel }) + cross(k, 78, 76) + S(56, 148, W('no nūn', 'لا نون'), 13), {}) : n ? k.l(112, 100, 84, 98, k.gold, 2.6, '3 5') + k.c(56, 96, 27, '#f6dc9a', k.gold, 2.6) + T(56, 110, 'ن', 38) + S(56, 148, W('heard, not written', 'تُسمع ولا تُكتب'), 12) : ''), { o: v });
    }); return b;
  } });

  /* ================= Arabic: words of the Qurʾān, read from the app's own text ================= */
  function qw(p) { var v = window.QURAN.q[p[0]].v[p[1] - 1][1]; return window.Voice.words(v)[p[2] - 1].t.split(' ')[0]; }
  var UNIT = /[\u0621-\u063a\u0641-\u064a\u0671][^\u0621-\u063a\u0641-\u064a\u0671]*/g;
  function units(w) { return w.match(UNIT) || [w]; }
  function bare(w) { return units(w).length; }
  /* letters stand apart, then join; the eye travels from the right */
  add('qjoin', { draw: function (t, k, o) {
    var b = k.bg('#f6efdd') + k.r(10, 10, 340, 200, 'none', k.gold, 14, 1.6);
    o.w.forEach(function (p, n) {
      var w = qw(p), u = units(w), at = n * 2, v = k.f(t, at - .5, at - .15) * (1 - k.f(t, at + 1.5, at + 1.85)); if (n === 0) v = 1 - k.f(t, 1.5, 1.85); if (v < .02) return;
      var j = k.f(t, at + .15, at + .8), gap = Math.min(78, 280 / u.length), g = '';
      u.forEach(function (x, i) { var X = 180 + ((u.length - 1) / 2 - i) * gap; g += k.g(card(k, X, 98, gap - 10, 96) + T(X, 112, x, 46, { q: 1 }) + E(X, 172, i + 1, 14, { f: k.gold }), { o: 1 - j, x: (180 - X) * j * .45 }); });
      g += k.g(T(180, 122, w, 74, { q: 1 }) + k.a(180 + 24 + u.length * 14, 178, 180 - 24 - u.length * 14, 178, k.gold, 4), { o: k.f(j, .45, 1) }); b += k.g(g, { o: v });
    }); return b;
  } });
  /* the lām of "the": heard before some letters, silent before others */
  add('sunmoon', { draw: function (t, k, o) {
    var b = k.bg('#f6efdd'), i, v;
    [[1, 2, 1, 1], [1, 3, 1, 0]].forEach(function (p, n) {
      v = near(t, n); if (v < .02) return; var w = qw(p), u = units(w), on = p[3];
      b += k.g(k.r(0, 0, 360, 220, on ? '#dfe7f0' : '#fbeac0', 0) + (on ? pic(k, 'moon', 44, 48, .8) : k.sunny(46, 48, 17)) + T(196, 118, w, 70, { q: 1 }) + card(k, 196, 176, 214, 50) + T(236, 188, u[1], 32, { q: 1, f: on ? k.red : k.steel }) + (on ? tick(k, 254, 176) : cross(k, 260, 176)) + S(160, 181, on ? W('lām is heard', 'اللام تُنطق') : W('lām is silent', 'اللام لا تُنطق'), 14), { o: v });
    });
    v = near(t, 2); if (v > .02) b += k.g(k.r(0, 0, 180, 220, '#dfe7f0', 0) + k.r(180, 0, 180, 220, '#fbeac0', 0) + pic(k, 'moon', 90, 48, .8) + k.sunny(270, 48, 18) + T(90, 138, 'الْقَمَر', 48) + T(270, 138, 'الشَّمْس', 48) + S(90, 186, W('al-qamar', 'نقول: اَلْقمر'), 16, { f: k.red }) + S(270, 186, W('ash-shams', 'نقول: اَشّمس'), 16, { f: k.red }), { o: v });
    v = near(t, 3, 1); if (v > .02) { b += k.g(k.r(0, 0, 180, 220, '#dfe7f0', 0) + k.r(180, 0, 180, 220, '#fbeac0', 0) + pic(k, 'moon', 90, 34, .55) + k.sunny(270, 34, 12), { o: v }); [['ابغحجكوخفعقيمه', 0], ['تثدذرزسشصضطظلن', 180]].forEach(function (q) { q[0].split('').forEach(function (ch, n) { b += k.g(T(q[1] + 156 - (n % 5) * 33, 98 + Math.floor(n / 5) * 46, ch, 32), { o: v }); }); }); } void i;
    return b;
  } });
  /* one small letter fixed to the front of a word */
  add('front', { draw: function (t, k, o) {
    var b = k.bg('#f6efdd') + k.r(10, 10, 340, 200, 'none', k.gold, 14, 1.6), one = function (w, u, a, v, q, g1, g2) { return k.g(k.g(T(180, 116, w, 70, { q: q }), { o: 1 - u }) + k.g(card(k, 282, 92, 82, 104, '#f6dc9a') + T(282, 108, a[0], 54, { q: q }) + card(k, 144, 92, 170, 104) + T(144, 108, a[1], 54, { q: q }) + S(282, 172, g1, 15, { f: k.red }) + S(144, 172, g2, 15, { f: k.red }) + E(233, 98, '+', 22), { o: u }), { o: v }); };
    var w1 = qw([114, 1, 3]), u1 = units(w1), w2 = qw([103, 1, 1]), u2 = units(w2);
    b += one(w1, k.f(t, .2, .9), [u1[0], u1.slice(1).join('')], 1 - k.f(t, 1.35, 1.6), 1, W('with, in', 'حرف جرّ'), W('Lord', 'رَبّ'));
    b += one(w2, k.f(t, 1.6, 1.95), [u2[0], u2.slice(1).join('')], k.f(t, 1.4, 1.65) * (1 - k.f(t, 2.35, 2.6)), 1, W('by (an oath)', 'واو القسم'), W('the time', 'العصر'));
    var v = k.f(t, 2.4, 2.75); if (v > .02) b += k.g(T(262, 92, 'بِالْقَلَمِ', 48) + S(262, 138, W('with the pen', 'بِـ + الْقَلَم'), 15, { f: k.red }) + pic(k, 'pen', 262, 178, .68) + T(96, 92, 'وَالْبَابُ', 48) + S(96, 138, W('and the door', 'وَ + الْبَاب'), 15, { f: k.red }) + pic(k, 'door', 96, 178, .68), { o: v });
    return b;
  } });

  /* ================= Arabic: words ================= */
  /* letters one by one, the joined word, and the thing itself. o.s: [[picture, letters, word, sound en]] */
  add('named', { draw: function (t, k, o) {
    var b = k.bg(); o.s.forEach(function (q, i) {
      var v = near(t, i); if (v < .02) return; var u = q[1].split(' '), g = k.frame(18, 30, 118, 150) + pic(k, q[0], 77, 104, 1.5), gap = Math.min(46, 200 / u.length);
      u.forEach(function (x, n) { var X = 246 + ((u.length - 1) / 2 - n) * gap; g += card(k, X, 54, gap - 6, 44, '#fff6df') + T(X, 64, x, 27); });
      b += k.g(g + k.a(246, 82, 246, 98, k.gold, 3) + T(246, 150, q[2], 62) + S(246, 196, W(q[3], q[4]), 17, { f: k.red }), { o: v });
    }); return b;
  } });

  /* three tests: it takes "the", it moves in time, or it cannot stand alone */
  add('kinds3', { h: 244, draw: function (t, k) {
    var b = k.bg(k.paper, 244), i = Math.round(t), nm = [W('Ism', 'اسم'), W('Fiʿl', 'فعل'), W('Ḥarf', 'حرف')], u = [1, k.on(t, 1), k.on(t, 2)], ar = isAr();
    var x1 = ar ? 226 : 254, x2 = ar ? 104 : 132, ax1 = ar ? 182 : 206, ax2 = ar ? 156 : 180;
    [0, 1, 2].forEach(function (n) {
      var y = 44 + n * 78, on = i === n || i === 3, g = k.r(10, y - 34, 340, 70, on ? k.white : '#f3ead4', on ? k.gold : undefined, 10, on ? 3 : 1.4) + k.t(mx(44), y + 6, nm[n], { s: 16, h: 0, f: k.red });
      if (n === 0) g += T(x1, y + 6, 'كِتَاب', 34) + (on ? k.a(ax1, y - 2, ax2, y - 2, k.gold, 3) + T(x2, y + 6, 'الْكِتَاب', 34) : '');
      if (n === 1) g += T(x1, y + 2, 'كَتَبَ', 32) + S(x1, y + 28, W('he wrote', 'أمس'), 11) + (u[1] > .1 ? k.g(k.a(ax1, y - 4, ax2, y - 4, k.gold, 3) + T(x2, y + 2, 'يَكْتُبُ', 32) + S(x2, y + 28, W('he writes', 'الآن'), 11), { o: u[1] }) : '');
      if (n === 2) g += T(x1, y - 2, 'فِي', 28) + S(x1, y + 29, u[2] > .5 ? W('in', 'حرف') : W('in …', 'في …'), 11) + (u[2] > .1 ? k.g(T(x2, y + 2, 'الْبَيْتِ', 30) + S(x2, y + 29, W('the house', 'البيت'), 11), { o: u[2] }) : k.r(x2 - 44, y - 20, 88, 38, 'none', k.steel, 8, 2));
      b += k.g(g, { o: on ? 1 : .55 });
    }); return b;
  } });

  /* the round tāʾ changes the word that points */
  add('gender', { draw: function (t, k) {
    var b = k.bg(), s = [['هٰذَا', 'كِتَابٌ', 0], ['هٰذِهِ', 'شَجَرَةٌ', 1], ['هٰذِهِ', 'مُعَلِّمَةٌ', 1], ['هٰذِهِ', 'شَمْسٌ', 2]], pc = ['book', 'tree', 'pen', ''];
    s.forEach(function (q, i) { var v = near(t, i); if (v < .02) return; var f = q[2] ? '#f3cfc6' : '#cfe3e8';
      b += k.g(card(k, 276, 92, 128, 92, f) + T(276, 112, q[0], 50) + T(116, 112, q[1], i === 2 ? 50 : 58) + (q[2] === 1 ? k.c(i === 2 ? 58 : 62, 88, 25, 'none', k.red, 3) : '') + (pc[i] ? pic(k, pc[i], 116, 168, .62) : k.sunny(116, 166, 13)) + S(180, 28, i === 3 ? W('Learn this one by heart', 'هذه تُحفظ') : q[2] ? W('feminine', 'مؤنّث') : W('masculine', 'مذكّر'), 15, { f: k.red }), { o: v }); });
    return b;
  } });

  /* two words click into a sentence; add "the" to the second and it falls apart again */
  add('nominal', { draw: function (t, k) {
    var b = k.bg(), u = k.f(t, .15, .9), ch = k.f(t, 1.15, 1.9), op = k.f(t, 2.15, 2.9), gap = k.lerp(26, 0, u), one = function (x, y, w, s, f) { return card(k, x, y, 142, 82, f) + T(x, y + 16, s, 44); };
    b += one(252 + gap / 2, 86, 142, 'الْبَيْتُ', '#cfe3e8') + k.g(one(108 - gap / 2, 86, 142, 'كَبِيرٌ', '#f6dc9a'), { o: 1 - k.f(ch, 0, .5) }) + k.g(one(108, 86, 142, 'جَمِيلٌ', '#f6dc9a'), { o: k.f(ch, .5, 1) * (1 - k.f(op, 0, .5)) }) + k.g(one(108, 86, 142, 'الْجَمِيلُ', '#cfe3e8'), { o: k.f(op, .5, 1) });
    b += k.t(252 + gap / 2, 146, W('who or what', 'المبتدأ'), { s: 13 }) + k.g(k.t(108 - gap / 2, 146, W('what we say', 'الخبر'), { s: 13 }), { o: 1 - op });
    var tx = [W('two words, not joined yet', 'كلمتان لم تتّصلا بعد'), W('“The house is big.” A full sentence.', 'جملة تامّة'), W('“The house is beautiful.”', 'خبر جديد وجملة جديدة'), W('“The beautiful house …” is what?', 'البيت الجميل … ما به؟')], i = Math.round(t);
    return b + S(180, 190, tx[i], 16, { f: i === 3 ? k.red : k.ink }) + (i === 1 || i === 2 ? tick(k, 334, 32) : i === 3 ? S(334, 40, W('?', '؟'), 26, { f: k.red }) : '');
  } });

  /* the marks fade, the meaning stays */
  add('bare', { draw: function (t, k) {
    var b = k.bg(), v = [near(t, 0), near(t, 1), near(t, 2), near(t, 3, 1)], full = 'فَتَحَ الْوَلَدُ الْبَابَ', ends = 'فتح الولدُ البابَ', none = 'فتح الولد الباب';
    [full, ends, none].forEach(function (s, i) { if (v[i] > .02) b += k.g(card(k, 180, 92, 328, 96) + T(180, 110, s, 50) + S(180, 188, [W('every mark', 'كل الحركات'), W('only the endings', 'أواخر الكلمات فقط'), W('no marks at all', 'بلا حركات')][i], 16, { f: k.red }), { o: v[i] }); });
    if (v[3] > .02) b += k.g(card(k, 180, 48, 110, 62, '#f6dc9a') + T(180, 62, 'كتب', 42) + k.a(214, 82, 262, 108, k.ink, 3) + k.a(146, 82, 98, 108, k.ink, 3) + T(262, 150, 'كَتَبَ', 44) + S(262, 180, W('he wrote', 'فعل'), 14) + T(98, 150, 'كُتُب', 44) + S(98, 180, W('books', 'جمع كتاب'), 14) + S(180, 208, W('The sentence tells you which.', 'الجملة تحدّد أيّهما المراد.'), 13, { f: k.red }), { o: v[3] });
    return b;
  } });

  /* ================= mathematics for the young ================= */
  function thing(k, n, x, y, s) { return n === 'dot' ? k.c(x, y, 7 * s, k.gold, k.ink, 1.6) : pic(k, n, x, y, s); }
  /* two rows. o: {a: [what, how many, gap when spread, size], b: the same}; matching settles it */
  add('pairs', { draw: function (t, k, o) {
    var b = k.bg(), u = k.f(t, .15, .95), ln = k.f(t, 1.1, 1.9), left = k.f(t, 2.1, 2.9), G = 38, n = Math.min(o.a[1], o.b[1]), row = function (q, y) { var g = ''; for (var i = 0; i < q[1]; i++) { var x0 = 180 + (i - (q[1] - 1) / 2) * q[2], x = 40 + i * G + (360 - 80 - (Math.max(o.a[1], o.b[1]) - 1) * G) / 2, extra = i >= n; g += (extra && left > .02 ? k.g(k.c(k.lerp(x0, x, u), y, 20, '#f6dc9a', k.gold, 2.4), { o: left }) : '') + thing(k, q[0], k.lerp(x0, x, u), y, k.lerp(q[3] || 1, Math.min(q[3] || 1, 1), u)); } return g; };
    var x1 = (360 - 80 - (Math.max(o.a[1], o.b[1]) - 1) * G) / 2 + 40; for (var i = 0; i < n; i++) if (ln > .02) b += k.g(k.l(x1 + i * G, 84, x1 + i * G, 134, k.deep, 3, '2 6'), { o: k.f(ln, i / n * .7, i / n * .7 + .3) });
    b += row(o.a, 62) + row(o.b, 156);
    return b + k.g(E(334, 30, o.a[1], 24, { f: o.a[1] > o.b[1] ? k.red : k.ink }) + E(334, 208, o.b[1], 24, { f: o.b[1] > o.a[1] ? k.red : k.ink }), { o: left });
  } });

  /* jumps along a line. o.s: [[start, step, jumps, end of line]] */
  add('hops', { draw: function (t, k, o) {
    var b = k.bg(); o.s.forEach(function (q, i) {
      var v = near(t, i); if (v < .02) return; var u = i ? k.f(t, i - .5, i - .02) : 1, X = function (n) { return 26 + n * 308 / q[3]; }, g = k.l(20, 146, 342, 146, k.ink, 3), n, big = q[3] > 20;
      for (n = 0; n <= q[3]; n += big ? 5 : 1) { var hit = n >= q[0] && (n - q[0]) % q[1] === 0 && n <= q[0] + q[1] * q[2]; g += k.l(X(n), hit ? 134 : 140, X(n), hit ? 158 : 152, hit ? k.red : k.ink, hit ? 3 : 1.8) + (hit ? E(X(n), 182, n, 17, { f: k.red }) : ''); }
      for (n = 0; n < q[2]; n++) { var a = X(q[0] + n * q[1]), z = X(q[0] + (n + 1) * q[1]), h = Math.min(66, 24 + (z - a) * .8), on = k.f(u, n / q[2], (n + 1) / q[2]); if (on > .02) g += k.g(k.p('M' + r1(a) + ' 130Q' + r1((a + z) / 2) + ' ' + r1(130 - h * 1.5) + ' ' + r1(z) + ' 130', 'none', k.deep, 3.6) + k.p('M' + r1(z - 7) + ' 121l7 10l5-11', 'none', k.deep, 3.2), { o: on }); }
      b += k.g(g + E(180, 34, '+' + q[1], 24, { f: k.red }), { o: v });
    }); return b;
  } });

  /* a staircase shows the rule. o.s: [[numbers, how many are shown]] */
  add('stairs', { draw: function (t, k, o) {
    var b = k.bg(); o.s.forEach(function (q, i) {
      var v = near(t, i); if (v < .02) return; var N = q[0], top = Math.max.apply(0, N), w = 300 / N.length, g = '';
      N.forEach(function (n, j) { var h = n / top * 108, x = 30 + j * w, shown = j < q[1]; g += k.r(x + 5, 178 - h, w - 10, h, shown ? k.mix(k.gold, k.deep, j / N.length) : 'none', shown ? k.ink : k.red, 4, shown ? 1.8 : 2.6) + E(x + w / 2, 200, shown ? n : '?', 18, { f: shown ? k.ink : k.red }); if (j) { var d = n - N[j - 1], y = 178 - Math.max(n, N[j - 1]) / top * 108 - 10; g += E(x, y, (d > 0 ? '+' : '−') + Math.abs(d), 14, { f: k.red }); } });
      b += k.g(g + k.l(24, 178, 336, 178, k.ink, 2.4), { o: v });
    }); return b;
  } });

  /* a ring for what they share; whatever fails the test stays outside.
     o.i: items [{p: picture} | {w: word} | {sh: shape, c: colour, z: size}], o.r: [{in: [numbers], l: [en, ar]}] */
  function thingy(k, q, x, y) {
    if (q.p) return pic(k, q.p, x, y, .9); if (q.w) return card(k, x, y, 82, 42) + S(x, y + 6, q.w, 15);
    var z = q.z || 24, f = k[q.c] || q.c; return q.sh === 'ci' ? k.c(x, y, z, f, k.ink, 2.2) : q.sh === 'sq' ? k.r(x - z, y - z, z * 2, z * 2, f, k.ink, 2, 2.2) : k.p('M' + x + ' ' + (y - z * 1.1) + 'L' + r1(x + z * 1.15) + ' ' + (y + z * .85) + 'H' + r1(x - z * 1.15) + 'Z', f, k.ink, 2.2);
  }
  add('ring', { draw: function (t, k, o) {
    var b = k.bg(), i = Math.round(t), home = [[70, 66], [70, 156], [178, 66], [178, 156]], slots = [[74, 72], [74, 150], [172, 112]], pos = function (n, s) { var r = o.r[s]; if (!r.in.length) return [70 + (n % 4) * 74, 112 + (n % 2 ? 26 : -26)]; var j = r.in.indexOf(n); return j >= 0 ? (r.in.length === 3 ? slots[j] : home[j]) : [300, 112]; };
    var a = Math.floor(Math.min(t, o.r.length - 1)), z = Math.min(o.r.length - 1, a + 1), u = k.f(t, a + .1, a + .9), ro = k.lerp(o.r[a].in.length ? 1 : 0, o.r[z].in.length ? 1 : 0, u);
    b += k.g(k.e(122, 112, 112, 92, '#fdeec4', k.gold, 3.4) + k.r(252, 60, 96, 104, 'none', k.red, 12, 2.4), { o: ro });
    o.i.forEach(function (q, n) { var p = pos(n, a), r = pos(n, z); b += thingy(k, q, k.lerp(p[0], r[0], u), k.lerp(p[1], r[1], u)); });
    if (o.r[i].l) b += S(o.r[i].in.length ? 122 : 180, 214, o.r[i].l, 15, { f: k.red }); return b;
  } });

  /* start from the same line, or the eye is fooled; then the scale decides weight */
  add('align', { draw: function (t, k) {
    var b = k.bg(), u = k.f(t, .15, .9), v = 1 - k.f(t, 1.4, 1.7), s = k.f(t, 1.5, 1.8), dn = k.f(t, 2.15, 2.9);
    if (v > .02) b += k.g(k.l(mx(40), 30, mx(40), 190, k.red, 3, '6 6') + [[40 + 92 * (1 - u), 72, 190, k.gold], [40, 138, 238, k.blue]].map(function (q) { var g = k.r(0, -13, q[2] - 26, 26, q[3], k.ink, 3) + k.p('M' + (q[2] - 26) + '-13L' + q[2] + ' 0L' + (q[2] - 26) + ' 13Z', '#f1dcb4', k.ink, 2) + k.p('M' + (q[2] - 8) + '-4L' + q[2] + ' 0L' + (q[2] - 8) + ' 4Z', k.ink, 0) + k.r(-1, -13, 14, 26, k.red, k.ink, 3); return '<g transform="translate(' + r1(mx(q[0])) + ' ' + q[1] + ')' + (isAr() ? 'scale(-1 1)' : '') + '">' + g + '</g>'; }).join('') + S(180, 204, u < .5 ? W('Which is longer? Look at the red line.', 'أيّهما أطول؟ انظر إلى الخطّ الأحمر.') : W('Now both start at the red line.', 'الآن يبدأ كلاهما من الخطّ الأحمر.'), 14), { o: v });
    if (s > .02) { var a = dn * 13; b += k.g(k.p('M180 184L166 200H194Z', k.wood, k.ink, 2) + k.l(180, 78, 180, 186, k.wood, 7) + k.g(k.l(-112, 0, 112, 0, k.soil, 6) + k.c(0, 0, 6, k.gold, k.ink, 2), { x: 180, y: 78, r: a }) + [[-112, 0], [112, 1]].map(function (q) { var x = 180 + q[0] * Math.cos(a * D), y = 78 + q[0] * Math.sin(a * D); return k.l(x, y, x - 24, y + 52, k.ink, 1.6) + k.l(x, y, x + 24, y + 52, k.ink, 1.6) + (q[1] ? k.p('M' + r1(x - 13) + ' ' + r1(y + 50) + 'Q' + r1(x - 14) + ' ' + r1(y + 32) + ' ' + r1(x + 2) + ' ' + r1(y + 30) + 'Q' + r1(x + 15) + ' ' + r1(y + 34) + ' ' + r1(x + 13) + ' ' + r1(y + 50) + 'Z', k.stone, k.ink, 2) : k.r(x - 27, y + 2, 54, 48, '#f3e2a6', k.ink, 9) + k.c(x - 12, y + 16, 3.4, '#d9bf72', 0) + k.c(x + 8, y + 30, 4, '#d9bf72', 0) + k.c(x + 14, y + 13, 3, '#d9bf72', 0)) + k.p('M' + r1(x - 32) + ' ' + r1(y + 51) + 'H' + r1(x + 32) + 'Q' + r1(x + 26) + ' ' + r1(y + 64) + ' ' + r1(x) + ' ' + r1(y + 64) + 'T' + r1(x - 32) + ' ' + r1(y + 51) + 'Z', k.steel, k.ink, 2); }).join('') + k.t(68, 26, W('sponge', 'إسفنجة'), { s: 14 }) + k.t(292, 26, W('stone', 'حجر'), { s: 14 }), { o: s }); }
    return b;
  } });

  /* a number written by the pen, again and again, beside that many dates. o.d: digits */
  function stroke(k, set, ch, u, x, y, s, c, w) {
    var d = ((window.STROKES || {})[set] || {})[ch] || [], len = d.map(function (p) { var l = 0; for (var i = 1; i < p.length; i++) l += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); return l || 6; }), all = len.reduce(function (a, b) { return a + b; }, 0), go = u * all, b = '', tip = null;
    d.forEach(function (p, i) { b += k.p('M' + p.map(function (q) { return r1(x + q[0] * s) + ' ' + r1(y + q[1] * s); }).join('L') + (p.length < 2 ? 'h.1' : ''), 'none', '#e8dcbf', w + 5); void i; });
    d.forEach(function (p, i) { if (go <= 0) return; var q = [p[0]], g = Math.min(go, len[i]), j; for (j = 1; j < p.length && g > 0; j++) { var l = Math.hypot(p[j][0] - p[j - 1][0], p[j][1] - p[j - 1][1]), f = Math.min(1, g / (l || 1)); q.push([k.lerp(p[j - 1][0], p[j][0], f), k.lerp(p[j - 1][1], p[j][1], f)]); g -= l; } b += k.p('M' + q.map(function (e) { return r1(x + e[0] * s) + ' ' + r1(y + e[1] * s); }).join('L') + (q.length < 2 ? 'h.1' : ''), 'none', c, w); tip = q[q.length - 1]; go -= len[i]; });
    if (d[0]) b += k.c(x + d[0][0][0] * s, y + d[0][0][1] * s, 5.5, k.gold, k.ink, 1.6); if (tip && u < 1) b += k.g(pic(k, 'pen', 0, 0, .62), { x: x + tip[0] * s + 15, y: y + tip[1] * s - 12, r: 0, sx: -1 }); return b;
  }
  add('numeral', { live: true, draw: function (t, k, o, c) {
    var b = k.bg() + k.frame(14, 16, 168, 188) + k.l(24, 172, 172, 172, k.steel, 1.4, '3 6'), i = Math.round(t), d = o.d[i], e = isAr() ? '٠١٢٣٤٥٦٧٨٩'[d] : String(d), set = isAr() ? 'arn' : 'num', u = c ? Math.min(1, (c % 4.2) / 2.4) : 1, v = near(t, i);
    b += k.g(stroke(k, set, e, u, 26, 30, 1.44, k.ink, 9), { o: v }); for (var n = 0; n < d; n++) b += k.g(pic(k, 'date', 222 + (n % 3) * 46, 50 + Math.floor(n / 3) * 58, 1.35), { o: v }); return b;
  } });

  /* two numbers as tens and ones. o.s: [[a, b, what to look at: '' | t | o]] */
  add('tens', { draw: function (t, k, o) {
    var b = k.bg(); o.s.forEach(function (q, i) {
      var v = near(t, i); if (v < .02) return; var g = k.l(180, 20, 180, 200, k.steel, 1.6, '4 6');
      [q[0], q[1]].forEach(function (n, s) {
        var x0 = s ? 192 : 12, T10 = Math.floor(n / 10), U = n % 10, j, win = q[2] && n === Math.max(q[0], q[1]);
        g += k.r(x0, 12, 156, 196, win ? '#fdeec4' : k.white, win ? k.gold : k.ink, 12, win ? 3.4 : 1.6);
        for (j = 0; j < T10; j++) g += k.g(k.r(0, 0, 11, 56, k.wood, k.ink, 2, 1.4) + k.l(3.700, 0, 3.700, 56, k.ink, .8) + k.l(7.300, 0, 7.300, 56, k.ink, .8) + k.r(-1.5, 22, 14, 9, k.red, k.ink, 2, 1.2), { x: x0 + 12 + (j % 7) * 14.5, y: 66 + Math.floor(j / 7) * 66, o: q[2] === 'o' ? .35 : 1 });
        for (j = 0; j < U; j++) g += k.g(k.r(0, 0, 4.500, 30, k.sun, k.ink, 1, 1.2), { x: x0 + 118 + (j % 3) * 10, y: 66 + Math.floor(j / 3) * 36, o: q[2] === 't' ? .35 : 1 });
        g += E(x0 + 64, 46, T10, 32, { f: q[2] === 't' ? k.red : k.ink, a: 'end' }) + E(x0 + 67, 46, U, 32, { f: q[2] === 'o' ? k.red : k.ink, a: 'start' });
      }); b += k.g(g, { o: v });
    }); return b;
  } });

  /* a kilogram on one side. o.s: [[left, right, left kg, right kg]] with pictures by name */
  add('kilos', { draw: function (t, k, o) {
    var b = k.bg(), i = Math.round(t), tilt = k.key(t, o.s.map(function (q) { return Math.max(-13, Math.min(13, (q[3] - q[2]) * 6)); })), end = function (x, y, n, w) {
      var g = k.l(x, y, x - 30, y + 54, k.ink, 1.6) + k.l(x, y, x + 30, y + 54, k.ink, 1.6), z = 0, j;
      if (n === 'kg') for (j = 0; j < w; j++) g += k.g(k.p('M-12 0L-9-20H9L12 0Z', '#5d6b70', k.ink, 1.8) + k.r(-4, -25, 8, 6, '#5d6b70', k.ink, 1.5, 1.6) + E(0, -5, '1', 11, { f: k.white }), { x: x - (w - 1) * 12 + j * 24, y: y + 55 });
      if (n === 'sugar') g += k.p('M' + r1(x - 17) + ' ' + r1(y + 55) + 'V' + r1(y + 20) + 'L' + r1(x - 11) + ' ' + r1(y + 12) + 'H' + r1(x + 11) + 'L' + r1(x + 17) + ' ' + r1(y + 20) + 'V' + r1(y + 55) + 'Z', k.white, k.ink, 2) + k.r(x - 17, y + 30, 34, 13, k.blue, k.ink, 0, 1.4);
      if (n === 'melon') g += k.e(x, y + 34, 29, 21, k.leaf, k.ink, 2) + [-14, 0, 14].map(function (q) { return k.p('M' + r1(x + q) + ' ' + r1(y + 15) + 'q' + (q > 0 ? 6 : -6) + ' 18 0 38', 'none', '#33582a', 3); }).join('');
      if (n === 'pillow') g += k.p('M' + r1(x - 34) + ' ' + r1(y + 12) + 'q34 10 68 0q-9 22 0 43q-34-8-68 0q9-22 0-43Z', '#dfe7f0', k.ink, 2);
      void z; return g + k.p('M' + r1(x - 38) + ' ' + r1(y + 55) + 'H' + r1(x + 38) + 'Q' + r1(x + 30) + ' ' + r1(y + 69) + ' ' + r1(x) + ' ' + r1(y + 69) + 'T' + r1(x - 38) + ' ' + r1(y + 55) + 'Z', k.steel, k.ink, 2);
    }, q = o.s[i], x = Math.cos(tilt * D) * 108, y = Math.sin(tilt * D) * 108;
    b += k.p('M180 186L162 204H198Z', k.wood, k.ink, 2) + k.l(180, 66, 180, 190, k.wood, 8) + k.g(k.l(-108, 0, 108, 0, k.soil, 6.5) + k.c(0, 0, 7, k.gold, k.ink, 2), { x: 180, y: 66, r: tilt }) + end(180 - x, 66 - y, q[0], q[2]) + end(180 + x, 66 + y, q[1], q[3]);
    return b + S(72, 212, q[0] === 'kg' ? '' : W(q[2] + ' kg', q[2] + ' كغ'), 15, { f: k.red }) + S(288, 212, W(q[3] + ' kg', q[3] + ' كغ'), 15, { f: k.red });
  } });

  /* a flat shape is pulled up, or spun, into a solid */
  add('solids', { draw: function (t, k) {
    var b = k.bg(), a = k.f(t, .15, .95), c = k.f(t, 1.15, 1.95), s = k.f(t, 2.15, 2.95), h = a * 62, g = c * 78, i = Math.round(t);
    var hl = function (n) { return i === n ? 1 : .75; };
    b += k.g((h > 1 ? k.p('M36 ' + r1(150 - h) + 'V150H86V' + r1(150 - h) + 'Z', k.blue, k.ink, 2) + k.p('M86 ' + r1(150 - h) + 'L106 ' + r1(134 - h) + 'V134L86 150Z', '#2f6187', k.ink, 2) : '') + k.p('M36 ' + r1(150 - h) + 'L56 ' + r1(134 - h) + 'H106L86 ' + r1(150 - h) + 'Z', '#8fbcdb', k.ink, 2) + (h > 1 && a < .98 ? k.a(116, 144, 116, 144 - h, k.red, 3) : ''), { o: hl(1) });
    b += k.g((g > 1 ? k.p('M150 ' + r1(146 - g) + 'V146A30 11 0 0 0 210 146V' + r1(146 - g) + 'Z', k.clay, k.ink, 2) : '') + k.e(180, 146 - g, 30, 11, '#e6b593', k.ink, 2) + (g > 1 && c < .98 ? k.a(222, 146, 222, 146 - g, k.red, 3) : ''), { o: hl(2) });
    var R = 34; b += k.g(s > .02 ? k.c(290, 112, R, k.leaf, k.ink, 2) + k.e(278, 98, 9, 6, '#b5d195', 0) + k.e(290, 112, R * Math.abs(Math.cos(s * Math.PI)), R, 'none', k.ink, 1.4) + (s < .98 ? k.p('M262 162Q290 178 318 162', 'none', k.red, 3) + k.p('M311 160l9 1l-4 9', 'none', k.red, 3) : '') : k.c(290, 112, R, '#a8c98a', k.ink, 2), { o: hl(3) });
    b += (a > .5 ? k.t(70, 184, W('cube', 'مكعّب'), { s: 15 }) : k.t(70, 184, W('square', 'مربّع'), { s: 15 })) + k.t(180, 184, c > .5 ? W('cylinder', 'أسطوانة') : W('circle', 'دائرة'), { s: 15 }) + k.t(290, 194, s > .5 ? W('sphere', 'كرة') : W('circle', 'دائرة'), { s: 15 }); return b;
  } });

  /* a line of tenths that opens into hundredths */
  function dec(v, p) { return v.toFixed(p == null ? 1 : p); }
  add('decline', { draw: function (t, k) {
    var lo = k.key(t, [2, 2, 2.4, 2.4]), hi = k.key(t, [3, 3, 2.6, 2.6]), X = function (v) { return 24 + (v - lo) / (hi - lo) * 312; }, b = k.bg(), n, i = Math.round(t), fine = hi - lo < .5, m = i < 2 ? [[2.5, 1], [2.7, 1]] : [[2.45, 2], [2.5, 1]];
    b += k.l(24, 126, 336, 126, k.ink, 3); for (n = 200; n <= 300; n++) { var v = n / 100, x = X(v); if (x < 20 || x > 340) continue; if (n % 10 === 0) b += k.l(x, 112, x, 140, k.ink, 3) + E(x, 162, dec(v), n % 100 ? 14 : 18); else if (fine) b += k.l(x, n % 5 ? 120 : 116, x, n % 5 ? 132 : 136, k.deep, 1.6); }
    m.forEach(function (q, j) { var x = X(q[0]), c = j ? k.red : k.blue; b += k.p('M' + r1(x) + ' 108l-9-16a11 11 0 1 1 18 0Z', c, k.ink, 1.8) + E(x, 68, dec(q[0], q[1]), 20, { f: c }); });
    if (i === 0) b += S(180, 200, W('Each step is one tenth.', 'كل خطوة عُشر واحد.'), 14); if (i === 1) b += k.a(X(2.5) + 6, 186, X(2.7) - 4, 186, k.red, 3.4) + S(180, 208, W('two tenths further', 'أبعد بعُشرين'), 14); if (i === 2) b += S(180, 200, W('Zoom in: ten small steps in each tenth.', 'قرّب: في كل عُشر عشر خطوات صغيرة.'), 14); if (i === 3) b += E(180, 204, '2.45 < 2.50', 22, { f: k.red }); return b;
  } });

  /* every rectangle a number can make. o.n: [numbers] */
  add('rects', { draw: function (t, k, o) {
    var b = k.bg(); o.n.forEach(function (n, i) {
      var v = near(t, i); if (v < .02) return; var P = [], a, g = '', y = 62; for (a = 1; a * a <= n; a++) if (n % a === 0) P.push([a, n / a]);
      var s = Math.min(22, 250 / n); P.forEach(function (p) { var w = p[1] * s, x = 110 + (190 - w) / 2 + 20, c, r; for (r = 0; r < p[0]; r++) for (c = 0; c < p[1]; c++) g += k.r(x + c * s, y + r * s, s, s, P.length === 1 && n > 1 ? k.gold : k.deep, k.ink, 1, 1.4); g += E(54, y + p[0] * s / 2 + 6, p[0] + ' × ' + p[1], 17); y += p[0] * s + 16; });
      b += k.g(E(54, 40, n, 34, { f: k.red }) + g + S(200, 208, n === 1 ? W('one factor only: 1', 'عامل واحد فقط: ١') : P.length === 1 ? W('one way only: prime', 'طريقة واحدة فقط: أوّلي') : W(P.length + ' ways: not prime', 'أكثر من طريقة: ليس أوّليًّا'), 15, { f: k.red }), { o: v });
    }); return b;
  } });

  /* ================= thinking ================= */
  /* one thing is needed because of the other. o.s: [[picture, picture, reason, joined?]] */
  add('because', { draw: function (t, k, o) {
    var b = k.bg(); o.s.forEach(function (q, i) { var v = near(t, i); if (v < .02) return; b += k.g(k.frame(22, 40, 110, 110) + k.frame(228, 40, 110, 110) + pic(k, q[0], 77, 98, 1.3) + pic(k, q[1], 283, 98, 1.3) + (q[3] ? k.a(140, 95, 220, 95, k.leaf, 5) + tick(k, 180, 74) : k.l(140, 95, 220, 95, k.steel, 4, '4 9') + cross(k, 180, 74)) + S(180, 188, q[2], 16, { f: q[3] ? k.ink : k.red }), { o: v }); }); return b;
  } });

  /* the same bridge used twice. o: {s: [[a, b, relation, c, d]]} with words; the second pair waits, then fills */
  add('relate', { draw: function (t, k, o) {
    var b = k.bg(), n = o.s.length; o.s.forEach(function (q, i) {
      var v = near(t, i); if (v < .02) return; var y1 = 62, y2 = 158, box = function (x, y, w, f, s) { return card(k, x, y, 116, 52, f, s) + (w ? S(x, y + 6, w, 16) : S(x, y + 9, W('?', '؟'), 26, { f: k.red })); }, L1 = mx(74), L2 = mx(286), d = isAr() ? -1 : 1;
      b += k.g(box(L1, y1, q[0], '#cfe3e8') + box(L2, y1, q[1], '#f6dc9a') + k.a(L1 + d * 62, y1, L2 - d * 64, y1, k.red, 3.4) + S(180, y1 - 14, q[2], 13, { f: k.red }) + (q[3] ? k.a(180, 82, 180, 128, k.gold, 3.4) + box(L1, y2, q[3], '#cfe3e8') + box(L2, y2, q[4], '#f6dc9a', q[4] ? 0 : k.red) + k.a(L1 + d * 62, y2, L2 - d * 64, y2, k.red, 3.4) + S(180, y2 - 14, q[2], 13, { f: k.red }) : ''), { o: v });
    }); void n; return b;
  } });

  var AZ = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split(''), AL = 'ا ب ت ث ج ح خ د ذ ر ز س ش ص ض ط ظ ع غ ف ق ك ل م ن ه و ي'.split(' ');
  function letters() { return isAr() ? AL : AZ; }
  function LT(x, y, s, z, f) { return isAr() ? T(x, y, s, z * 1.25, { f: f }) : E(x, y, s, z, { f: f }); }
  /* hops along the alphabet. o.s: [[start, step, how many shown, show the next?]] */
  add('alpha', { draw: function (t, k, o) {
    var b = k.bg(), al = letters(), G = 28; o.s.forEach(function (q, i) {
      var v = near(t, i); if (v < .02) return; var g = '', n, back = q[1] < 0, first = back ? q[0] + q[1] * q[2] : q[0], X = function (j) { return mx(26 + (j - first) * G); }, at = [], u = k.f(t, i - .5, i - .02); if (!i) u = 1;
      for (n = 0; n <= q[2]; n++) at.push(q[0] + n * q[1]);
      for (n = first; n < first + 12 && n < al.length; n++) { var on = at.indexOf(n); g += k.r(X(n) - 12, 110, 24, 40, on < 0 ? k.white : on === q[2] ? '#f3cfc6' : '#f6dc9a', on === q[2] ? k.red : k.ink, 5, on < 0 ? 1.2 : 2) + (on === q[2] && !q[3] ? LT(X(n), 137, isAr() ? '؟' : '?', 19, k.red) : LT(X(n), 137, al[n], on < 0 ? 15 : 19, on < 0 ? '#7f8d90' : k.ink)); }
      for (n = 0; n < q[2]; n++) { var a = X(at[n]), z = X(at[n + 1]), w = k.f(u, n / q[2], (n + 1) / q[2]); if (w > .02) g += k.g(k.p('M' + a + ' 104Q' + (a + z) / 2 + ' ' + (104 - Math.abs(z - a) * .9) + ' ' + z + ' 104', 'none', k.deep, 3.2) + k.p('M' + (z + (a < z ? -8 : 8)) + ' 97l' + (a < z ? 8 : -8) + ' 8l' + (a < z ? 3 : -3) + '-10', 'none', k.deep, 2.8), { o: w }); }
      b += k.g(g + S(180, 192, W((back ? 'back ' : 'on ') + Math.abs(q[1]) + ' each time', (back ? 'إلى الوراء ' : 'إلى الأمام ') + (Math.abs(q[1]) === 1 ? 'خطوة' : Math.abs(q[1]) === 2 ? 'خطوتين' : Math.abs(q[1]) + ' خطوات') + ' كل مرّة'), 16, { f: k.red }), { o: v });
    }); return b;
  } });

  /* a word and its coded twin. every letter moves the same way */
  add('shift', { draw: function (t, k, o) {
    var al = letters(), w = o.w[isAr() ? 1 : 0].split(''), b = k.bg(), n = w.length, i, G = 74, back = k.f(t, 2.3, 2.9), X = function (j) { return mx(180 + (j - (n - 1) / 2) * G); };
    w.forEach(function (ch, j) {
      var at = al.indexOf(ch), u = j === 0 ? k.f(t, .15, .9) : k.f(t, 1.1 + j * .2, 1.5 + j * .2), x = X(j), to = al[(at + o.by) % al.length];
      b += card(k, x, 58, 54, 58, '#cfe3e8') + k.g(LT(x, 68, ch, 30), { o: 1 }) + k.g(k.a(x, back > .5 ? 134 : 92, x, back > .5 ? 92 : 134, back > .5 ? k.leaf : k.red, 3.6) + E(x + 20, 118, (back > .5 ? '−' : '+') + o.by, 14, { f: back > .5 ? k.leaf : k.red }), { o: u }) + card(k, x, 168, 54, 58, u > .5 ? '#f6dc9a' : k.white) + k.g(LT(x, 178, to, 30, k.red), { o: u });
    }); void i;
    return b + S(mx(34), 64, W('word', 'الكلمة'), 13) + S(mx(34), 174, W('code', 'الرمز'), 13);
  } });

  /* ================= mathematics for the upper years ================= */
  /* working on the left, the examiner's marks on the right. o.s: [{l: [[line, mark, earned]], t: total, of: out of, n: note}] */
  add('marks', { draw: function (t, k, o) {
    var b = k.bg() + k.r(12, 10, 246, 176, k.white, k.ink, 6, 1.8) + k.l(212, 10, 212, 186, '#e2a79c', 1.6);
    o.s.forEach(function (q, i) { var v = near(t, i); if (v < .02) return; var g = ''; q.l.forEach(function (r, j) { var y = 44 + j * 38; g += E(24, y, r[0], 18, { a: 'start' }); if (r[1]) g += k.r(270, y - 21, 48, 28, r[2] ? '#dcebcf' : '#f3d5c8', r[2] ? k.leaf : k.red, 7, 2) + E(294, y - 1, r[1], 16) + (r[2] ? tick(k, 336, y - 8) : cross(k, 336, y - 8)); }); b += k.g(g + E(302, 206, q.t + ' / ' + q.of, 22, { f: q.t === q.of ? k.leaf : k.red }) + S(130, 208, q.n, 13.5), { o: v }); });
    return b;
  } });

  /* substitution folds an integral up; parts is a rectangle cut in two */
  add('uv', { draw: function (t, k) {
    var b = k.bg(), v0 = near(t, 0), v1 = near(t, 1), g = k.f(t, 1.5, 1.8);
    if (v0 > .02) b += k.g(E(180, 74, '∫ 2x (x² + 1)³ dx', 27) + k.r(158, 46, 64, 38, 'none', k.blue, 8, 2.6) + k.r(94, 46, 34, 38, 'none', k.red, 8, 2.6) + k.p('M190 88Q150 126 112 90', 'none', k.red, 2.8) + k.p('M121 92l-9-3l0 10', 'none', k.red, 2.8) + S(180, 140, W('Outside is the derivative of the inside.', 'ما في الخارج مشتقّة ما في الداخل.'), 15) + E(180, 174, 'd/dx (x² + 1) = 2x', 19, { f: k.red }), { o: v0 });
    if (v1 > .02) b += k.g(E(180, 50, 'u = x² + 1      du = 2x dx', 19, { f: k.blue }) + k.a(180, 62, 180, 84, k.gold, 3.4) + E(180, 114, '∫ u³ du = ¼ u⁴ + C', 24) + k.a(180, 126, 180, 148, k.gold, 3.4) + E(180, 180, '¼ (x² + 1)⁴ + C', 24, { f: k.red }), { o: v1 });
    if (g > .02) {
      var x0 = 60, y0 = 182, P = function (u) { return [x0 + u * 150, y0 - Math.pow(u, 1.7) * 128]; }, d = 'M' + x0 + ' ' + y0, i, sp = k.f(t, 2.2, 2.9); for (i = 1; i <= 20; i++) { var p = P(i / 20); d += 'L' + r1(p[0]) + ' ' + r1(p[1]); }
      b += k.g(k.g(k.p(d + 'L210 182Z', '#f3cfc6', 0), { x: sp * 0 }) + k.p(d + 'L60 54Z', '#cfe3e8', 0) + k.r(60, 54, 150, 128, 'none', k.ink, 0, 2.4) + k.p(d, 'none', k.ink, 3) + k.l(60, 190, 60, 36, k.ink, 2) + k.l(52, 182, 232, 182, k.ink, 2) + E(238, 187, 'v', 17) + E(60, 30, 'u', 17) + E(158, 160, '∫ u dv', 16, { f: k.red }) + E(104, 92, '∫ v du', 16, { f: k.blue }) + (sp < .5 ? S(292, 92, W('whole box', 'المستطيل كله'), 13) + E(292, 116, 'u × v', 20) : E(292, 74, '∫ u dv', 18, { f: k.red }) + E(292, 98, '= uv', 18) + E(292, 122, '− ∫ v du', 18, { f: k.blue })), { o: g });
    } return b;
  } });

  /* every point has a slope; a solution is a path that obeys all of them. o.s: [[k, starting value, drawn?]] */
  add('field', { draw: function (t, k, o) {
    var s = o.s, q = k.key(t, s.map(function (x) { return x[0]; })), y0 = k.key(t, s.map(function (x) { return x[1]; })), on = k.key(t, s.map(function (x) { return x[2]; })), X = function (x) { return 40 + x * 50; }, Y = function (y) { return 186 - y * 32; }, b = k.bg(), i, j, d = '';
    for (i = 0; i <= 12; i++) for (j = 0; j <= 9; j++) { var x = i / 2, y = j / 2 + .25, a = Math.atan(q * y * 32 / 50), c = Math.cos(a) * 8, e = Math.sin(a) * 8; b += k.l(X(x) - c, Y(y) + e, X(x) + c, Y(y) - e, k.deep, 1.7); }
    b += k.l(40, 192, 40, 18, k.ink, 2.4) + k.l(34, 186, 350, 186, k.ink, 2.4) + E(26, 30, 'y', 16) + E(346, 206, 'x', 16);
    for (i = 0; i <= 60 * on; i++) { var xx = i / 10, yy = y0 * Math.exp(q * xx); if (yy > 5.1) break; d += (d ? 'L' : 'M') + r1(X(xx)) + ' ' + r1(Y(yy)); }
    return b + (d && on > .03 ? k.p(d, 'none', k.red, 4.4) + k.c(X(0), Y(y0), 6, k.sun, k.ink, 2) : '') + k.r(218, 12, 132, 28, k.white, k.ink, 7, 1.4) + E(284, 32, 'dy/dx = ' + (q < 0 ? '−' : '') + Math.abs(q).toFixed(1) + 'y', 16);
  } });

  /* one square as big as two equal squares: put them inside and a smaller pair appears */
  add('root2', { draw: function (t, k) {
    var b = k.bg(), s = 150, a = k.f(t, .15, .9), c = s / Math.SQRT2, x0 = 105, y0 = 24, ov = 2 * c - s, r = s - c, z = k.f(t, 2.15, 2.9), hi = k.f(t, 1.1, 1.8);
    b += k.g(k.r(k.lerp(20, x0, a), y0, s, s, '#f6efdd', k.ink, 0, 2.6), {}) + k.g(k.r(k.lerp(206, x0, a), k.lerp(24, y0, a), c * k.lerp(.72, 1, a), c * k.lerp(.72, 1, a), k.blue, k.ink, 0, 2), { o: .55 }) + k.g(k.r(k.lerp(270, x0 + s - c, a), k.lerp(108, y0 + s - c, a), c * k.lerp(.72, 1, a), c * k.lerp(.72, 1, a), k.blue, k.ink, 0, 2), { o: .55 });
    if (a < .5) b += k.g(E(95, 104, 'a × a', 18) + E(244, 68, 'b × b', 15) + E(308, 152, 'b × b', 15) + E(194, 110, '=', 26), { o: 1 - a * 2 });
    if (hi > .02) b += k.g(k.r(x0 + r, y0 + r, ov, ov, k.red, k.ink, 0, 2) + k.r(x0 + c, y0, r, r, k.sun, k.ink, 0, 2) + k.r(x0, y0 + c, r, r, k.sun, k.ink, 0, 2), { o: hi }) + k.g(S(306, 72, W('covered twice', 'غُطّي مرّتين'), 13, { f: k.red }) + S(52, 98, W('not covered', 'لم يُغطَّ'), 13, { f: '#8a6420' }), { o: hi * (1 - z) });
    if (z > .02) b += k.g(k.r(x0 + r, y0 + r, ov, ov, 'none', k.white, 0, 3) + k.r(x0 + r, y0 + r, ov / Math.SQRT2, ov / Math.SQRT2, k.blue, k.ink, 0, 1.4) + k.r(x0 + r + ov - ov / Math.SQRT2, y0 + r + ov - ov / Math.SQRT2, ov / Math.SQRT2, ov / Math.SQRT2, k.blue, k.ink, 0, 1.4), { o: z });
    var tx = [W('Suppose a and b are whole numbers.', 'لنفترض أن a وb عددان صحيحان.'), W('Put both small squares inside the big one.', 'ضع المربّعين الصغيرين داخل الكبير.'), W('Red must equal the two gold ones.', 'فالأحمر يساوي الذهبيّين معًا.'), W('The same story, but smaller. For ever.', 'القصة نفسها بأعداد أصغر، بلا نهاية.')]; return b + S(180, 206, tx[Math.round(t)], 14.5);
  } });

  function choose(n, r) { var c = 1; for (var i = 0; i < r; i++) c = c * (n - i) / (i + 1); return c; }
  /* twenty tosses of a fair coin, and how rare the far end is. o.s: [first head count shaded, or 0] */
  function tailP(n, r) { var s = 0; for (var i = r; i <= n; i++) s += choose(n, i); return s / Math.pow(2, n); }
  window.Scene.tail = tailP;
  add('tail', { draw: function (t, k, o) {
    var b = k.bg(), n = 20, i, m = choose(n, 10), at = o.s[Math.round(t)], p = at ? tailP(n, at) : 0; b += k.l(20, 170, 344, 170, k.ink, 2.4);
    for (i = 0; i <= n; i++) { var h = choose(n, i) / m * 128, on = at && i >= at; b += k.r(24 + i * 15.2, 170 - h, 12.4, Math.max(h, .8), on ? k.red : k.deep, k.ink, 1, 1.1) + (i % 5 === 0 ? E(30 + i * 15.2, 188, i, 14) : ''); }
    if (at) b += k.a(30 + at * 15.2, 60, 30 + at * 15.2, 170 - choose(n, at) / m * 128 - 6, k.red, 3) + E(30 + at * 15.2, 52, at, 18, { f: k.red }) + k.r(12, 14, 116, 50, k.white, p < .05 ? k.red : k.ink, 8, 2) + S(70, 32, W(at + ' heads or more', at + ' صورة أو أكثر'), 11.5) + E(70, 54, (p * 100).toFixed(1) + '%', 18, { f: p < .05 ? k.red : k.ink });
    return b + S(180, 208, W('number of heads in 20 tosses of a fair coin', 'عدد الصور في ٢٠ رمية لقطعة عادلة'), 12.5);
  } });

  function isPrime(n) { if (n < 2) return false; for (var i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; }
  /* forty lamps that light and one that does not; then two boxes that hold every number there is */
  add('lamps', { draw: function (t, k) {
    var b = k.bg(), v = 1 - k.f(t, 1.4, 1.7), w = k.f(t, 1.5, 1.8), n, u = k.f(t, 1.9, 2.8), last = k.f(t, .2, .9);
    if (v > .02) { var g = ''; for (n = 0; n <= 40; n++) { var x = 32 + (n % 10) * 33, y = 40 + Math.floor(n / 10) * 32, ok = isPrime(n * n + n + 41), sh = n < 40 || last > .02; if (n < 40) g += k.c(x, y, 13, ok ? k.sun : k.red, k.ink, 1.6) + E(x, y + 5, n, 12); else if (sh) g += k.g(k.c(x, y, 15, ok ? k.sun : k.red, k.ink, 2.4) + E(x, y + 5, n, 13, { f: k.white }) + E(212, y + 6, '40² + 40 + 41 = ' + (40 * 40 + 40 + 41) + ' = 41 × 41', 16, { f: k.red }), { o: last }); } b += k.g(g + S(180, 208, W('gold: n² + n + 41 is prime', 'الذهبي: n² + n + 41 عدد أوّلي'), 13.5), { o: v }); }
    if (w > .02) { var box = function (x, l, f, ok, e) { return card(k, x, 96, 156, 132, f) + S(x, 54, l, 16) + e + (ok > .5 ? tick(k, x + 58, 146) : ''); }, dots = function (x, a, c, col) { var s = '', r, q; for (r = 0; r < a; r++) for (q = 0; q < c; q++) s += k.c(x + (q - (c - 1) / 2) * 17, 88 + (r - (a - 1) / 2) * 17, 6, col && q >= c / 2 ? k.red : k.deep, k.ink, 1.2); return s; };
      b += k.g(box(mx(92), W('n is even', 'n زوجي'), '#dfe7f0', k.f(u, .2, .5), dots(mx(92), 3, 4, 1) + E(mx(92), 140, 'n(n + 1)', 16) ) + box(mx(268), W('n is odd', 'n فردي'), '#fbeac0', k.f(u, .6, 1), dots(mx(268), 4, 3, 0).replace(/#4f93ad/g, '#4f93ad') + E(mx(268), 140, 'n(n + 1)', 16)) + S(180, 188, W('One of n and n + 1 is even, so the product is even.', 'أحد n وn + 1 زوجي، فالناتج زوجي.'), 13.5) + S(180, 208, W('Every whole number is in one of these boxes.', 'كل عدد صحيح في أحد الصندوقين.'), 12.5, { f: k.red }), { o: w }); }
    return b;
  } });

  /* sixty learners in three year groups, and four ways to choose six */
  add('sample', { draw: function (t, k) {
    var b = k.bg(), i, col = [k.deep, k.gold, k.clay], grp = function (n) { return n < 30 ? 0 : n < 50 ? 1 : 2; }, pick = [[0, 1, 2, 12, 13, 24], [7, 18, 22, 39, 41, 58], [4, 14, 24, 34, 44, 54], [3, 15, 27, 36, 45, 55]][Math.round(t)], v = near(t, Math.round(t));
    for (i = 0; i < 60; i++) { var x = mx(34 + (i % 12) * 26.5), y = 40 + Math.floor(i / 12) * 30; if (pick.indexOf(i) >= 0) b += k.g(k.c(x, y, 14, 'none', k.red, 3.4), { o: v }); b += k.c(x, y, 9, col[grp(i)], k.ink, 1.4); }
    b += [W('Year 7: 30', 'السابع: ٣٠'), W('Year 8: 20', 'الثامن: ٢٠'), W('Year 9: 10', 'التاسع: ١٠')].map(function (s, n) { return k.c(mx(30 + n * 114), 192, 7, col[n], k.ink, 1.4) + S(mx(42 + n * 114), 197, s, 13, { a: isAr() ? 'r' : 'l' }); }).join('');
    return b + S(180, 18, [W('the six nearest', 'أقرب ستة'), W('six drawn from a hat', 'ستة بالقرعة'), W('every tenth on the list', 'كل عاشر في القائمة'), W('three, two and one: in proportion', 'ثلاثة واثنان وواحد: بالتناسب')][Math.round(t)], 14, { f: k.red });
  } });

  /* ================= Arabic for the upper years ================= */
  /* added letters lift away until the root is left, and the root opens the dictionary */
  add('strip', { draw: function (t, k, o) {
    var b = k.bg(), l = o.l, n = l.length, u = k.f(t, .15, .9), g = k.f(t, 1.1, 1.9), z = k.f(t, 2.1, 2.9), v = 1 - k.f(t, 2, 2.35), kept = o.r;
    if (v > .02) { b += k.g(T(180, 60, o.w, 46), { o: v * (1 - g * .75) }); l.forEach(function (x, i) { var X = 180 + ((n - 1) / 2 - i) * 62, r = kept.indexOf(i), G = 180 + (1 - r) * 78; b += r >= 0 ? k.g(card(k, k.lerp(X, G, g), 128, 54, 70, g > .5 ? '#f6dc9a' : k.white) + T(k.lerp(X, G, g), 140, x, 38), { o: v }) : k.g(card(k, X, k.lerp(128, 104, u), 54, 70, '#eceae2', k.steel) + T(X, k.lerp(140, 116, u), x, 38, { f: k.stone }), { o: v * (1 - g) }); }); b += k.g(S(180, 200, g > .5 ? W('the root: look here in the dictionary', 'الجذر: ابحث عنه في المعجم') : u > .5 ? W('grey letters were added to the root', 'الحروف الرمادية زائدة على الجذر') : W(o.g[0], o.g[1]), 15, { f: k.red }), { o: v }); }
    if (z > .02) { b += k.g(k.p('M180 26Q100 10 16 26V196Q100 180 180 196Q260 180 344 196V26Q260 10 180 26Z', k.white, k.ink, 2.4) + k.l(180, 26, 180, 196, k.ink, 1.8) + T(262, 64, o.root, 36, { f: k.red }) + S(262, 86, W(o.rg[0], o.rg[1]), 13), { o: z }); o.fam.forEach(function (q, i) { var y = 60 + (i - 1) * 40, L1 = i === 0; b += k.g(L1 ? T(262, 128, q[0], 32) + S(262, 150, W(q[1], q[2]), 12.5) : (q[3] ? k.r(38, y - 27, 124, 38, '#f6dc9a', 0, 8) : '') + T(126, y, q[0], 29) + S(66, y - 4, W(q[1], q[2]), 12), { o: k.f(z, i * .15, i * .15 + .4) }); }); }
    return b;
  } });

  /* two thoughts and the small word that joins them. o.s: [{a, b: [Arabic, sense en, sense ar], k: kind, w: word, n: note}] */
  add('links', { h: 232, draw: function (t, k, o) {
    var b = k.bg(k.paper, 232); o.s.forEach(function (q, i) {
      var v = near(t, i); if (v < .02) return; var en = !isAr(), z = o.z || 25, g = '', part = function (x, r, f) { return card(k, x, 70, 154, 88, f) + T(x, en ? 70 : 80, r[0], z) + (en ? S(x, 98, r[1], 11.5) : ''); };
      g += part(270, q.a, '#cfe3e8') + part(90, q.b, '#f6dc9a');
      var Y = 150, c = q.k;
      if (c === 'and') g += k.p('M270 118V142M90 118V142M270 142H90', 'none', k.deep, 4);
      if (c === 'then') g += k.a(252, Y - 12, 108, Y - 12, k.leaf, 5);
      if (c === 'after') g += k.l(258, Y - 12, 216, Y - 12, k.leaf, 5) + [0, 1, 2].map(function (n) { return k.c(200 - n * 18, Y - 12, 4, k.leaf, 0); }).join('') + k.a(146, Y - 12, 102, Y - 12, k.leaf, 5);
      if (c === 'why') g += k.p('M92 118V142H262', 'none', k.violet, 4.6) + k.a(262, 142, 270, 118, k.violet, 4.6);
      if (c === 'but') g += k.p('M268 118V142H196', 'none', k.red, 4.6) + k.p('M184 126L176 158', 'none', k.red, 5) + k.a(164, 142, 94, 120, k.red, 4.6);
      if (c === 'so') g += k.p('M262 130H138V120L104 138L138 156V146H262Z', k.gold, k.ink, 2);
      b += k.g(g + card(k, 180, 188, Math.max(74, 30 + q.w.length * 11), 40, k.white, k.red, 2.6) + T(180, 199, q.w, 27, { f: k.red }) + S(180, 224, q.n, 13), { o: v });
    }); return b;
  } });

  /* a short text to know by heart, with room around it for everything a teacher adds */
  add('matn', { h: 236, draw: function (t, k) {
    var b = k.bg(k.paper, 236), v = 1 - k.f(t, 2.4, 2.7), z = k.f(t, 2.5, 2.8);
    if (v > .02) {
      var g = k.r(14, 12, 332, 208, k.white, k.gold, 10, 2.4) + k.r(74, 80, 212, 64, '#fbeac0', k.gold, 8, 2.4) + T(180, 108, 'الكلامُ هو اللفظُ المركَّبُ', 21) + T(180, 134, 'المفيدُ بالوضع', 21);
      var fade = 1 - k.f(t, 1.15, 1.5);
      [[W('it is spoken', 'اللفظ: صوت فيه حروف'), 180, 42], [W('it is put together', 'المركّب: من كلمتين فأكثر'), 180, 64], [W('it gives a complete sense', 'المفيد: يحسن السكوت عليه'), 180, 172], [W('it follows Arabic usage', 'بالوضع: على استعمال العرب'), 180, 196]].forEach(function (q, n) { var on = k.f(t, .15 + n * .18, .35 + n * .18) * fade; if (on > .02) g += k.g(S(q[1], q[2], q[0], 14, { f: k.deep }), { o: on }); });
      b += k.g(g, { o: v });
      var e = k.f(t, 1.5, 1.85) * v;
      if (e > .02) b += k.g(S(180, 52, W('Test “complete sense”:', 'اختبار «المفيد»:'), 14, { f: k.deep }) + k.r(24, 154, 146, 58, '#f3d5c8', k.red, 8, 2) + T(97, 178, 'إِنْ حَضَرَ زَيْدٌ …', 20) + S(97, 202, W('if Zayd comes …', 'لم تتمّ الفائدة'), 11.5) + k.r(190, 154, 146, 58, '#dcebcf', k.leaf, 8, 2) + T(263, 178, 'حَضَرَ زَيْدٌ', 22) + S(263, 202, W('Zayd came.', 'تمّت الفائدة'), 11.5), { o: e });
    }
    if (z > .02) [['الآجرّوميّة', W('a few pages', 'صفحات قليلة')], ['قطر الندى', W('a fuller book', 'كتاب أوسع')], ['ألفيّة ابن مالك', W('about 1,000 lines of verse', 'نحو ألف بيت')]].forEach(function (q, n) { var w = 188 + n * 58, y = 200 - n * 64; b += k.g(k.r(180 - w / 2, y - 50, w, 54, ['#f6dc9a', '#cfe3e8', '#dcebcf'][n], undefined, 8) + T(180, y - 24, q[0], 24) + S(180, y - 4, q[1], 12), { o: k.f(z, n * .2, n * .2 + .4) }); });
    return b;
  } });

  /* every word gives its kind, its job and its sign; then two words change places and the meaning holds */
  add('iraab', { h: 236, draw: function (t, k) {
    var b = k.bg(k.paper, 236), sw = k.f(t, 3.15, 3.9), X = [292, 180, 68], i = Math.round(t), C = ['#cfe3e8', '#f6dc9a', '#dcebcf'];
    [['كَتَبَ', W('verb, past', 'فعل ماضٍ'), W('fixed on fatḥah', 'مبنيّ على الفتح'), W('the action', 'الحدث')], ['الطَّالِبُ', W('noun', 'اسم'), W('sign: ḍammah', 'العلامة: الضمّة'), W('the doer', 'فاعل مرفوع')], ['الدَّرْسَ', W('noun', 'اسم'), W('sign: fatḥah', 'العلامة: الفتحة'), W('what it is done to', 'مفعول به منصوب')]].forEach(function (q, n) {
      var x = n ? k.lerp(X[n], X[3 - n], sw) : X[0], y = n === 1 ? -Math.sin(sw * Math.PI) * 22 : 0, on = n === 0 ? k.f(t, .2, .9) : k.on(t, n + 1); if (t > 3) on = 1;
      b += k.g(card(k, x, 58, 104, 78, C[n], i === n + 1 ? k.red : k.ink, i === n + 1 ? 3 : 1.8) + T(x, 72, q[0], 38) + k.g(k.l(x, 98, x, 112, k.ink, 1.6) + card(k, x, 156, 108, 86, k.white) + S(x, 136, q[3], isAr() ? 12.5 : 12, { f: k.red }) + S(x, 160, q[1], 12.5) + S(x, 184, q[2], 12), { o: on }), { y: y });
    });
    return b + S(180, 222, i < 4 && sw < .5 ? W('The student wrote the lesson.', 'كتب الطالب الدرس.') : W('Same meaning: the endings show who did it.', 'المعنى نفسه: فالعلامات تدلّ على الفاعل.'), 14);
  } });

  /* reading a commentary: the verse, the explanation and your own question are three different things. No verse is written here. */
  add('commentary', { h: 232, draw: function (t, k) {
    var b = k.bg(k.paper, 232), lines = function (x, y, w, n, c) { var s = ''; for (var i = 0; i < n; i++) s += k.l(x, y + i * 12, x + (i === n - 1 ? w * .6 : w), y + i * 12, c, 3.4); return s; }, u = [1, k.on(t, 1), k.on(t, 2), k.on(t, 3)], i = Math.round(t);
    b += k.g(k.r(200, 18, 146, 86, '#fbeac0', k.gold, 8, i === 0 ? 4 : 2) + k.p('M273 34l5 7l8-1l-3 8l5 6l-8 2l-1 8l-6-5l-6 5l-1-8l-8-2l5-6l-3-8l8 1z', k.gold, 0) + lines(216, 78, 114, 2, '#c9a65a'), {});
    b += k.t(273, 120, W('the verse', 'الآية'), { s: 13 });
    b += k.g(k.r(200, 132, 146, 62, '#cfe3e8', k.deep, 8, i === 1 ? 4 : 2) + lines(216, 148, 114, 3, k.deep), { o: u[1] }) + k.g(k.t(273, 210, W('word meanings', 'معاني الكلمات'), { s: 13 }), { o: u[1] });
    b += k.g(k.r(14, 18, 170, 116, '#dcebcf', k.leaf, 8, i === 2 ? 4 : 2) + lines(30, 38, 138, 7, k.leaf), { o: u[2] }) + k.g(k.t(99, 150, W('what the scholar explains', 'شرح المفسّر'), { s: 13 }), { o: u[2] });
    b += k.g(k.r(14, 160, 170, 34, k.white, k.red, 8, i === 3 ? 4 : 2) + S(99, 183, W('?  …', '؟  …'), 20, { f: k.red }), { o: u[3] }) + k.g(k.t(99, 212, W('my question, for a teacher', 'سؤالي لمعلّمي'), { s: 13 }), { o: u[3] }); return b;
  } });

  /* a good sentence is a frame. Take the words out, put your own in, then trim */
  add('model', { draw: function (t, k) {
    var b = k.bg(), en = !isAr(), S0 = [['الكِتَابُ', 'صَدِيقٌ', 'لَا يَخُونُ'], ['ــــ', 'ــــ', 'لَا ــــ'], ['اللَّيْلُ', 'سِتَارٌ', 'لَا يَفْضَحُ']], i = Math.round(t), X = [298, 188, 72], w = [100, 104, 114], role = [W('a thing', 'شيء'), W('what it is like', 'بِمَ نشبّهه'), W('what it never does', 'ما لا يفعله')];
    S0.forEach(function (q, n) { var v = near(t, n); if (v < .02) return; q.forEach(function (s, j) { b += k.g(card(k, X[j], 84, w[j], 72, n === 1 ? '#fbeac0' : ['#cfe3e8', '#f6dc9a', '#dcebcf'][j], n === 1 ? k.gold : 0) + T(X[j], 98, s, 32) + (n === 1 ? S(X[j], 140, role[j], 13, { f: k.red }) : ''), { o: v }); }); b += k.g(S(180, n === 1 ? 180 : 158, n === 0 ? W('“A book is a friend who does not betray.”', 'الجملة النموذج') : n === 1 ? W('three places to fill', 'ثلاثة مواضع نملؤها') : W('“Night is a curtain that does not expose.”', 'جملة جديدة على الإطار نفسه'), 15), { o: v }); });
    var z = near(t, 3, 1); if (z > .02) b += k.g(card(k, 180, 56, 332, 58, k.white) + T(180, 66, 'اللَّيْلُ هُوَ سِتَارٌ كَبِيرٌ جِدًّا لَا يَفْضَحُ أَبَدًا', 21) + k.l(234, 58, 260, 58, k.red, 2.8) + k.l(120, 58, 182, 58, k.red, 2.8) + k.l(32, 58, 58, 58, k.red, 2.8) + k.a(180, 92, 180, 114, k.gold, 4) + card(k, 180, 144, 250, 58, '#dcebcf') + T(180, 156, 'اللَّيْلُ سِتَارٌ لَا يَفْضَحُ', 30) + S(180, 200, W('Nothing was lost.', 'لم نفقد شيئًا من المعنى.'), 15, { f: k.red }), { o: z });
    void en; void i; return b;
  } });

  /* the tāʾ sits on the number or on the noun, never on both. o.s: [[number, noun, gloss en, ar, where the tāʾ is: n | m | '', singular]] */
  add('taa', { draw: function (t, k, o) {
    var b = k.bg(); o.s.forEach(function (q, i) {
      var v = near(t, i); if (v < .02) return; var y = 74; b += k.g(card(k, 264, y, 150, 92, q[4] === 'n' ? '#f6dc9a' : k.white) + T(264, y + 18, q[0], 46) + card(k, 98, y, 150, 92, q[4] === 'm' ? '#f6dc9a' : k.white) + T(98, y + 18, q[1], 46) + (q[4] ? k.c(q[4] === 'n' ? 300 : 134, 150, 21, k.white, k.red, 3) + T(q[4] === 'n' ? 300 : 134, 161, 'ة', 34, { f: k.red }) + k.c(q[4] === 'n' ? 134 : 300, 150, 21, 'none', k.steel, 2.4) + cross(k, q[4] === 'n' ? 134 : 300, 150) : '') + (q[5] ? T(q[4] === 'n' ? 62 : 58, 162, q[5], 30, { f: k.deep }) : '') + S(180, 204, W(q[2], q[3]), 15, { f: k.red }), { o: v });
    }); return b;
  } });

  /* a paragraph boils down to its claim. o.l: [[text, kind: c claim | e evidence | x said again]] */
  add('distil', { h: 236, draw: function (t, k, o) {
    var b = k.bg(k.paper, 236), i = Math.round(t), u = k.f(t, .15, .9), f = k.f(t, 1.15, 1.9), z = k.f(t, 2.1, 2.9), cl = { c: '#f6dc9a', e: '#dcebcf', x: '#eceae2' };
    o.l.forEach(function (q, n) { var y = 34 + n * 36; b += k.g(k.r(14, y - 22, 332, 32, k.mix(k.white, cl[q[1]], u), q[1] === 'c' && u > .5 ? k.gold : k.steel, 7, q[1] === 'c' && u > .5 ? 2.4 : 1.2) + T(334, y + 2, q[0], 21, { a: 'start' }), { o: (q[1] === 'x' ? 1 - f * .82 : 1) * (1 - z) }); });
    b += k.g([['c', W('the claim', 'الفكرة')], ['e', W('what follows from it', 'ما ينبني عليها')], ['x', W('ornament', 'زيادة للزينة')]].map(function (q, n) { return k.r(mx(24 + n * 118) - 8, 212, 16, 14, cl[q[0]], k.ink, 3, 1.2) + S(mx(38 + n * 118), 224, q[1], 12, { a: 'l' }); }).join(''), { o: u * (1 - z) });
    if (z > .02) b += k.g(card(k, 180, 104, 320, 112, '#fbeac0', k.gold, 3) + T(180, 92, o.r[0], 25) + T(180, 128, o.r[1], 25) + S(180, 190, W('two lines instead of five', 'سطران بدل خمسة'), 15, { f: k.red }), { o: z }); void i; return b;
  } });

  /* an argument stands like an arch: two sides, the stones between, and a weight that tests it */
  add('essay', { h: 232, draw: function (t, k) {
    var b = k.bg(k.sky, 232) + k.r(0, 196, 360, 36, '#e2c78f', 0) + k.l(0, 196, 360, 196, k.ink, 2), i = Math.round(t), u = [1, k.on(t, 1), k.on(t, 2), k.on(t, 3)], n, cx = 180, cy = 170, st = function (a0, a1, f, on) { var p = function (r, a) { return r1(cx - Math.cos(a * D) * r) + ' ' + r1(cy - Math.sin(a * D) * r); }; return k.g(k.p('M' + p(72, a0) + 'L' + p(116, a0) + 'L' + p(116, a1) + 'L' + p(72, a1) + 'Z', f, k.ink, 2), { o: on }); };
    b += k.g(k.r(mx(86) - 22, 168, 44, 28, '#cfe3e8', k.ink, 0, 2), {}) + k.g(k.r(mx(274) - 22, 168, 44, 28, '#dcebcf', k.ink, 0, 2), { o: u[3] });
    var F = ['#cfe3e8', '#f6dc9a', '#f6dc9a', '#f6dc9a', '#f3cfc6', '#dcebcf'], W0 = [0, 1, 1, 1, 2, 3]; for (n = 0; n < 6; n++) { var a = isAr() ? 180 - (n + 1) * 30 : n * 30; b += st(a, a + 30, F[n], u[W0[n]]); }
    var hv = u[2] * (1 - k.f(t, 2.6, 3)); if (hv > .02) b += k.g(k.a(mx(238), 14, mx(232), 56, k.red, 6), { o: hv });
    b += k.t(mx(38), 190, W('claim', 'الأطروحة'), { s: 13, o: 1 }) + k.g(k.t(mx(104), 44, W('reasons', 'الحجج'), { s: 14 }), { o: u[1] }) + k.g(k.t(mx(292), 58, W('the other view', 'الرأي الآخر'), { s: 13, f: k.red }), { o: u[2] }) + k.g(k.t(mx(326), 190, W('conclusion', 'الخاتمة'), { s: 12.5 }), { o: u[3] });
    return b + S(180, 164, [W('It cannot stand yet.', 'لا تقوم وحدها.'), W('Still leaning.', 'ما زال مائلًا.'), W('Can it bear this?', 'هل يحتمل هذا؟'), W('It holds.', 'ثبت.')][i], 14) + '';
  } });
})();
