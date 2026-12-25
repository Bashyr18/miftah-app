/* Moving pictures for science. t is the slider: 0 is the first caption, 1 the second, and so on, with everything between them drawn too. */
(function () {
  'use strict';
  var add = window.Scene.add, L = window.A.L, D = Math.PI / 180;
  var W = function (en, ar) { return [en, ar]; };
  function ground(k, y, c, h) { return k.r(0, y, 360, (h || 220) - y, c || k.grass, 0) + k.l(0, y, 360, y, k.ink, 2); }
  function sheep(k, x, y, s) { return k.g(k.l(-14, 12, -14, 26, k.ink, 3.5) + k.l(-5, 13, -5, 26, k.ink, 3.5) + k.l(9, 13, 9, 26, k.ink, 3.5) + k.l(17, 12, 17, 26, k.ink, 3.5) + k.p('M-24 6A10 10 0 0 1-22-10A11 11 0 0 1-6-16A11 11 0 0 1 12-15A10 10 0 0 1 25-4A10 10 0 0 1 20 13A12 12 0 0 1 2 15A12 12 0 0 1-17 14A9 9 0 0 1-24 6Z', k.white, k.ink, 2) + k.p('M22-8Q36-14 40-2Q38 8 28 6Q20 2 22-8Z', '#4d4a45', k.ink, 1.6) + k.p('M25-9Q20-15 16-10Q19-5 25-6Z', '#4d4a45', k.ink, 1.4), { x: x, y: y, s: s || 1 }); }
  function wolf(k, x, y, s) { return k.g(k.p('M-34-2Q-46 2-48 18Q-40 16-32 10L-30 27H-23L-20 12Q-4 16 10 11L13 27H20L22 4Q30 0 32-8L48-10Q46-17 34-19L30-28L24-20Q14-18 6-10Q-18-14-34-2Z', '#7c8488', k.ink, 2), { x: x, y: y, s: s || 1 }); }
  function flame(k, x, y, s) { return k.g(k.p('M0 0C-16-6-14-24-4-34C-4-24 4-26 4-40C18-28 18-6 0 0Z', '#ec8b3c', k.ink, 1.6) + k.p('M0-2C-8-6-6-14 0-20C6-14 8-6 0-2Z', k.sun, 0), { x: x, y: y, s: s }); }
  function glass(k, x, y, w, h, fill, lvl) { return k.r(x + 2, y + h * (1 - lvl), w - 4, h * lvl - 2, fill, 0) + k.glass('M' + x + ' ' + y + 'V' + (y + h - 6) + 'Q' + x + ' ' + (y + h) + ' ' + (x + 6) + ' ' + (y + h) + 'H' + (x + w - 6) + 'Q' + (x + w) + ' ' + (y + h) + ' ' + (x + w) + ' ' + (y + h - 6) + 'V' + y); }

  add('alive', { draw: function (t, k) {
    var g = k.key(t, [0, .45, .8, 1]), un = 1 - k.f(t, 0, .8);
    return k.bg(k.sky) + ground(k, 150, k.earth) + k.r(0, 150, 360, 9, k.grass, 0) + k.l(0, 150, 360, 150, k.ink, 2) +
      k.e(100, 170, 9, 6, '#e6c98a', k.ink, 1.8) + (g > .05 ? k.p('M100 172Q92 184 96 198M101 172Q110 184 106 200M100 172Q100 186 101 206', 'none', '#e9d9b5', 2.2) : '') + (g > .02 ? k.l(100, 166, 100, 150, k.leaf, 4) + k.plant(100, 151, g, { h: 112 }) : '') +
      k.p('M228 150Q224 120 250 110Q284 104 300 124Q308 140 304 150Z', k.stone, k.ink, 2.2) + k.p('M246 122Q256 116 268 120M282 134Q290 134 294 140', 'none', k.ink, 1.4) + k.tag(100, 214, W('seed', 'بذرة'), { v: un, f: k.white, h: k.soil }) + k.t(266, 172, W('stone', 'حجر'), { f: k.white, h: k.soil });
  } });

  /* the turning Earth: sunlight always comes from the left, and one place is marked */
  add('spin', { draw: function (t, k) {
    var cx = 128, cy = 112, R = 84, a = -90 + t * 90, lon0 = 39.8 - a, v = k.see(39.8, 21.4, lon0, 32), px = cx + v[0] * R, py = cy - v[1] * R, back = v[2] < 0;
    var day = Math.max(0, Math.min(1, .5 + Math.cos(t * 90 * D) * 1.6)), dusk = Math.max(0, 1 - Math.abs(Math.cos(t * 90 * D)) * 2.2), sky = k.mix(k.mix(k.night, '#bfe3f0', day), '#f0a76a', dusk * .75), b = k.bg('#12262f');
    for (var i = 0; i < 26; i++) b += k.c((i * 97) % 360, (i * 53) % 220, .8 + (i % 3) * .35, '#f4ecd2', 0);
    for (i = 0; i < 5; i++) b += k.a(4, 52 + i * 30, 34, 52 + i * 30, k.sun, 2.6);
    b += k.globe(cx, cy, R, lon0, 32) + k.half(cx, cy, R, 0) + k.g(k.c(px, py, 6, k.red, k.white, 2), { o: back ? .45 : 1 });
    /* what that place sees */
    var hx = 236, hy = 56, sa = (t * 90 + 90) * D, sx = hx + 54 - Math.cos(sa) * 0, un = Math.cos(t * 90 * D);
    b += '<clipPath id="spinw"><rect x="236" y="56" width="110" height="104" rx="12"/></clipPath><g clip-path="url(#spinw)">' + k.r(hx, hy, 110, 104, sky, 0);
    if (day < .3) for (i = 0; i < 9; i++) b += k.g(k.c(hx + 8 + (i * 37) % 98, hy + 8 + (i * 23) % 52, 1.3, k.white, 0), { o: 1 - day * 3 });
    b += k.c(hx + 55 + Math.sin(t * 90 * D) * 46, hy + 84 - un * 62, 11, k.sun, k.gold, 1.6) + k.r(hx, hy + 84, 110, 22, k.mix('#33402c', k.grass, day), 0) + k.p('M' + (hx + 38) + ' ' + (hy + 86) + 'v-22h30v22zM' + (hx + 34) + ' ' + (hy + 64) + 'h38v-5h-38z', k.mix('#6d5c48', '#e9d7ae', day), k.ink, 1.6) + k.r(hx + 48, hy + 71, 10, 10, k.mix(k.sun, '#8a6a43', day), k.ink, 1, 1.4) + '</g>' + k.r(hx, hy, 110, 104, 'none', '#f4ecd2', 12, 2) + k.c(hx + 55, hy + 122, 5, k.red, k.white, 1.6) + k.l(hx + 55, hy + 116, hx + 55, hy + 105, '#f4ecd2', 1.6);
    return b;
  } });

  add('weather', { draw: function (t, k, o, c) {
    var b = k.bg(k.mix(k.sky, '#b9c3c6', k.f(t, .4, 1.5) * (1 - k.f(t, 2.4, 3)))) + ground(k, 158), names = [0, 1, 2, 3], i;
    b += k.g(k.sunny(86, 62, 22), { o: 1 - k.f(t, .2, 1) * .85 }) + k.g(k.cloud(94, 62, 1.35, k.mix(k.white, '#9ca9ad', k.f(t, 1.2, 2))), { x: k.lerp(-150, 0, k.f(t, .1, 1)) + k.f(t, 2.2, 3) * 40, o: k.f(t, .1, .6) });
    var rain = k.at(t, 2); if (rain > .05) for (i = 0; i < 9; i++) { var y = 88 + ((i * 17 + (c || 0) * 60) % 62); b += k.g(k.l(56 + i * 10, y, 52 + i * 10, y + 9, k.blue, 2.4), { o: rain }); }
    var wd = k.f(t, 2.3, 3), sw = wd * (12 + 5 * Math.sin((c || 0) * 5)); b += k.l(170, 158, 170, 92, k.wood, 5) + k.p('M170 94Q' + (170 + 22 + sw) + ' ' + (88 - sw * .2) + ' ' + (170 + 34 + sw) + ' ' + (104 + 16 - sw * 1.6) + 'L170 116Z', k.red, k.ink, 1.8);
    b += k.frame(222, 26, 122, 118) + k.t(283, 44, W('My record', 'سجلّي'), { h: 0, s: 12 });
    for (i = 0; i < 4; i++) { var y0 = 64 + i * 20, on = k.on(t, i); b += i === 0 ? k.c(238, y0 - 4, 6, k.sun, k.ink, 1.2) : i === 1 ? k.cloud(238, y0 - 3, .22) : i === 2 ? k.drop(238, y0 - 4, 7) : k.p('M231 ' + (y0 - 6) + 'q6-4 12 0M231 ' + (y0 - 1) + 'q8-3 14 0', 'none', k.ink, 1.8); for (var j = 0; j < [3, 2, 1, 1][i]; j++) b += k.g(k.l(258 + j * 9, y0 - 10, 256 + j * 9, y0 + 3, k.ink, 2.6), { o: on }); }
    return b;
  } });

  add('shadow', { draw: function (t, k) {
    var a = k.lerp(30, 150, t / 2), x = 180, y = 168, sx = x - Math.cos(a * D) * 150, sy = y - Math.sin(a * D) * 138, len = Math.min(150, 46 / Math.tan(Math.max(14, a > 90 ? 180 - a : a) * D)) * (a < 90 ? 1 : -1);
    return k.bg(k.mix('#f6d9b0', k.sky, Math.sin(a * D) * 1.1 - .1)) + k.p('M' + [30, 45, 60, 75, 90, 105, 120, 135, 150].map(function (v) { return Math.round(x - Math.cos(v * D) * 150) + ' ' + Math.round(y - Math.sin(v * D) * 138); }).join('L'), 'none', k.gold, 1.6, ' stroke-dasharray="3 6"') + ground(k, y, '#e2c78f') + k.p('M' + (x - 5) + ' ' + (y + 2) + 'L' + (x + len - 5) + ' ' + (y + 15) + 'L' + (x + len + 5) + ' ' + (y + 21) + 'L' + (x + 5) + ' ' + (y + 8) + 'Z', '#7d6a48', 0) + k.r(x - 5, y - 46, 10, 51, k.wood, k.ink, 3) + k.sunny(sx, sy, 15) + k.l(sx, sy, x, y - 46, k.gold, 1.4, '4 5') + k.l(x, y - 46, x + len, y + 17, k.gold, 1.4, '4 5') + k.t(26, 162, W('E', 'ق')) + k.t(334, 162, W('W', 'غ'));
  } });

  function circ(k, on, sw, cut, c) {
    var b = '', i, x0 = 70, x1 = 290, y0 = 56, y1 = 168;
    b += k.l(x0, y0, 152, y0, k.red, 4) + k.l(208, y0, x1, y0, k.red, 4) + k.l(x1, y0, x1, cut ? 96 : y1, k.red, 4) + (cut ? k.l(x1, 128, x1, y1, k.red, 4) + k.l(x1, 128, x1 + 7, 120, k.clay, 2.4) + k.l(x1, 96, x1 - 7, 103, k.clay, 2.4) : '') + k.l(x1, y1, 214, y1, k.red, 4) + k.l(146, y1, x0, y1, k.red, 4) + k.l(x0, y1, x0, y0, k.red, 4);
    if (on > .9) for (i = 0; i < 14; i++) { var P = 664, d = (i * P / 14 + (c || 0) * 46) % P, x, y; if (d < 220) { x = x0 + d; y = y0; } else if (d < 332) { x = x1; y = y0 + d - 220; } else if (d < 552) { x = x1 - (d - 332); y = y1; } else { x = x0; y = y1 - (d - 552); } if (!(y === y0 && x > 150 && x < 210) && !(y === y1 && x > 146 && x < 214)) b += k.c(x, y, 3.4, k.sun, k.ink, 1); }
    b += k.r(146, y1 - 15, 60, 30, k.gold, k.ink, 4) + k.r(146, y1 - 15, 22, 30, '#3a4448', k.ink, 4) + k.r(206, y1 - 7, 8, 14, k.steel, k.ink, 2) + k.t(157, y1 + 5, '−', { f: k.white, h: 0, s: 17 }) + k.t(190, y1 + 6, '+', { h: 0, s: 17 });
    b += k.g(k.c(180, 44, 40, k.sun, 0), { o: on * .32 }) + k.g(k.c(180, 44, 29, k.sun, 0), { o: on * .4 }) + k.c(180, 42, 20, k.mix('#e8eeee', '#ffe9a0', on), k.ink, 2) + k.p('M172 60V44L176 36L180 44L184 36L188 44V60', 'none', on > .5 ? k.red : k.ink, 1.8) + k.r(166, 58, 28, 12, k.steel, k.ink, 2) + k.l(152, y0, 166, 64, k.red, 4) + k.l(194, 64, 208, y0, k.red, 4);
    b += k.c(x0, 92, 5, k.steel, k.ink, 2) + k.c(x0, 134, 5, k.steel, k.ink, 2) + k.l(x0, 96, x0, 130, k.paper, 8) + k.g(k.r(-3.5, -42, 7, 42, k.wood, k.ink, 3), { x: x0, y: 134, r: -46 * (1 - sw) });
    return b;
  }
  add('circuit', { live: true, draw: function (t, k, o, c) { var sw = k.f(t, .1, 1), cut = t > 1.5; return k.bg() + circ(k, cut ? 0 : k.f(t, .85, 1), sw, cut, c) + k.t(118, 120, W('switch', 'مفتاح')) + (cut ? k.t(262, 116, W('gap', 'فجوة'), { f: k.red }) : ''); } });

  add('needs', { draw: function (t, k) {
    var dry = k.f(t, .2, 1) * (1 - k.f(t, 1.1, 1.8)), dark = k.f(t, 1.1, 2) * (1 - k.f(t, 2.1, 2.9)), ic = [[W('water', 'ماء'), 1 - dry], [W('light', 'ضوء'), 1 - dark], [W('air', 'هواء'), 1], [W('soil', 'تربة'), 1]], b = k.bg(k.mix(k.sky, '#54636a', dark)) + ground(k, 176, k.mix(k.wood, '#5c4a36', dark));
    b += k.pot(106, 142) + k.plant(106, 137, .97, { h: 98, w: dry * .95, p: dark * .95 }) + (dark < .98 ? k.g(k.sunny(40, 42, 17), { o: 1 - dark }) : '') + (dry < .98 ? k.g(k.drop(150, 120, 8) + k.drop(160, 104, 6), { o: 1 - dry }) : '');
    ic.forEach(function (q, i) { var y = 34 + i * 42; b += k.frame(212, y - 18, 132, 34, q[1] > .5 ? k.white : '#f3d5c8') + k.t(240, y + 4, q[0], { a: 'l', h: 0, s: 14 }) + (q[1] > .5 ? k.p('M222 ' + (y - 1) + 'l4 5l8-10', 'none', k.leaf, 3.4) : k.p('M223 ' + (y - 6) + 'l9 10m0-10l-9 10', 'none', k.red, 3.4)); });
    return b;
  } });

  add('parts', { h: 236, draw: function (t, k) {
    var x = 150, y = 150, i = Math.round(t), hl = function (n) { return i === n ? k.at(t, n) : 0; }, b = k.bg(k.sky, 236) + ground(k, y, k.earth, 236), lab = [[W('roots', 'الجذور'), 206, 204], [W('stem', 'الساق'), 196, 126], [W('leaves', 'الأوراق'), 236, 86], [W('flower', 'الزهرة'), 208, 36]];
    b += k.g(k.e(x, 184, 46, 34, k.sun, 0), { o: hl(0) * .8 }) + k.p('M150 150Q148 172 126 196M150 154Q150 180 152 218M150 152Q156 172 180 192M142 176Q130 178 114 174M151 184Q162 196 168 210M152 180Q142 196 140 212', 'none', '#efdfbd', 3.6) + (hl(0) ? '' : '');
    b += k.g(k.l(x, y, x, 46, k.sun, 20), { o: hl(1) * .8 }) + k.g(k.e(116, 100, 40, 24, k.sun, 0) + k.e(184, 84, 40, 24, k.sun, 0), { o: hl(2) * .8 }) + k.g(k.c(x, 38, 34, k.sun, 0), { o: hl(3) * .8 });
    b += k.l(x, y + 1, x, 44, k.leaf, 6);
    [[x, 122, -158, 50], [x, 106, -22, 50], [x, 88, -152, 42], [x, 76, -28, 40]].forEach(function (q) { b += k.g(k.p('M0 0Q' + q[3] * .4 + ' ' + -q[3] * .42 + ' ' + q[3] + ' 0Q' + q[3] * .4 + ' ' + q[3] * .42 + ' 0 0Z', k.leaf, k.ink, 2) + k.l(3, 0, q[3] * .85, 0, k.ink, 1) + k.l(q[3] * .3, 0, q[3] * .48, -7, k.ink, .8) + k.l(q[3] * .3, 0, q[3] * .48, 7, k.ink, .8), { x: q[0], y: q[1], r: q[2] }); });
    var pet = ''; for (var j = 0; j < 9; j++) pet += '<g transform="rotate(' + j * 40 + ')">' + k.e(0, -17, 6.5, 12, k.red, k.ink, 1.6) + '</g>'; b += k.g(pet + k.c(0, 0, 9, k.sun, k.ink, 1.8), { x: x, y: 38 });
    lab.forEach(function (q, n) { b += k.t(q[1], q[2], q[0], { a: 'l', s: i === n ? 16 : 13, o: i === n ? 1 : .75, h: n ? k.sky : k.earth, f: n ? k.ink : k.white }); });
    if (i === 0) for (j = 0; j < 3; j++) b += k.drop(96 + j * 14, 210 - j * 8, 6); return b;
  } });

  /* four coverings, close enough to touch */
  add('covers', { draw: function (t, k) {
    var i = Math.round(t), b = k.bg(), nm = [W('fur', 'فرو'), W('feathers', 'ريش'), W('wet scales', 'حراشف رطبة'), W('dry scales', 'حراشف جافّة')], x, y, j;
    for (var n = 0; n < 4; n++) {
      var ox = 12 + (n % 2) * 172, oy = 10 + (n > 1 ? 104 : 0), s = '', cl = ['#c99a5e', '#6f9fbb', '#9cc4c8', '#9a9a56'][n];
      s += '<clipPath id="cv' + n + '"><rect width="164" height="96" rx="12"/></clipPath><g clip-path="url(#cv' + n + ')">' + k.r(0, 0, 164, 96, cl, 0);
      if (n === 0) for (y = 0; y < 8; y++) for (x = 0; x < 17; x++) s += k.p('M' + (x * 11 + (y % 2) * 5) + ' ' + (y * 13 - 4) + 'q4 8 1 17', 'none', (x + y) % 3 ? '#8c6237' : '#e5c08a', 2.4);
      if (n === 1) for (j = 0; j < 4; j++) s += k.g(k.p('M0 0Q18-20 78-4Q80 0 78 4Q18 20 0 0Z', j % 2 ? '#4f86a6' : '#a7cfe0', k.ink, 1.8) + k.l(-12, 0, 74, 0, k.white, 2.4) + [0, 1, 2, 3, 4, 5].map(function (m) { return k.l(12 + m * 10, 0, 20 + m * 10, -8, k.ink, .9) + k.l(12 + m * 10, 0, 20 + m * 10, 8, k.ink, .9); }).join(''), { x: 20 + (j % 2) * 56, y: 18 + j * 21, r: -14 });
      if (n === 2 || n === 3) for (y = 5; y >= 0; y--) for (x = -1; x < 9; x++) s += n === 2 ? k.p('M' + (x * 21 + (y % 2) * 10) + ' ' + (y * 17 - 2) + 'a10.5 13 0 0 0 21 0', (x + y) % 3 ? '#cfe5e6' : '#7fb0b8', k.ink, 1.5) : k.p('M' + (x * 21 + (y % 2) * 10 + 10) + ' ' + (y * 18 - 10) + 'l10 9l-10 9l-10-9z', (x * 7 + y) % 3 ? '#b7b66e' : '#767a3c', k.ink, 1.5);
      if (n === 2) s += k.p('M128-4Q112 46 130 100H170V-4Z', '#8fb9bd', k.ink, 2) + [0, 1, 2].map(function (m) { return k.p('M' + (136 + m * 9) + ' 20Q' + (126 + m * 9) + ' 48 ' + (137 + m * 9) + ' 76', 'none', k.red, 3); }).join('');
      s += '</g>' + k.r(0, 0, 164, 96, 'none', i === n ? k.gold : k.ink, 12, i === n ? 5 : 1.6); b += k.g(s, { x: ox, y: oy, o: i === n ? 1 : .55 }) + (i === n ? k.t(ox + 82, oy + 88, nm[n], { s: 16, h: k.white }) : '');
    }
    return b;
  } });

  add('chain', { draw: function (t, k) {
    var b = k.bg(k.sky) + ground(k, 150), i, ar = [[68, 78, 88, 122], [122, 138, 164, 138], [226, 138, 262, 138]];
    b += k.sunny(42, 48, 22); for (i = 0; i < 7; i++) b += k.p('M' + (82 + i * 5) + ' 152q' + (i % 2 ? 5 : -5) + '-16 ' + (i - 3) + '-30', 'none', k.leaf, 3.4);
    b += k.g(sheep(k, 192, 128, 1), { o: .25 + .75 * k.on(t, 1) }) + k.g(wolf(k, 308, 126, .95), { o: .25 + .75 * k.on(t, 2) });
    ar.forEach(function (q, n) { b += k.g(k.a(q[0], q[1], q[2], q[3], k.red, 4), { o: n === 0 ? 1 : k.on(t, n) }); });
    [W('sun', 'شمس'), W('grass', 'عشب'), W('sheep', 'خروف'), W('wolf', 'ذئب')].forEach(function (w, n) { b += k.t([42, 98, 194, 306][n], n ? 176 : 96, w, { h: n ? k.grass : k.sky, s: 14 }); });
    if (t > 2.05) { var u = k.f(t, 2.1, 3); b += k.g(k.t(180, 206, W('Take away the grass, and all of it ends.', 'أزل العشب فتنتهي السلسلة كلها.'), { h: k.grass, s: 13 }), { o: u }) + k.g(k.p('M78 122l40 34m0-34l-40 34', 'none', k.red, 5), { o: u }); } return b;
  } });

  add('germs', { live: true, draw: function (t, k, o, c) {
    var b = k.bg('#eef3ee') + k.r(0, 168, 360, 52, k.wood, 0) + k.l(0, 168, 360, 168, k.ink, 2), wash = k.f(t, 1.3, 2), i;
    b += k.r(26, 40, 70, 128, '#b98a57', k.ink, 4) + k.r(74, 100, 9, 22, k.gold, k.ink, 4) + k.p('M160 120h44v34q0 14-14 14h-16q-14 0-14-14z', '#e8eef0', k.ink, 2.2) + k.p('M204 128q18 0 16 14t-18 12', 'none', k.ink, 3) + k.p('M262 168q-4-30 32-32q38 2 34 32z', '#d9a55b', k.ink, 2.2) + k.p('M276 146l8 10M292 142l8 12M308 146l6 9', 'none', k.ink, 1.6);
    var spots = [[78, 104], [80, 112], [77, 118], [170, 132], [186, 140], [196, 130], [176, 150], [282, 150], [300, 148], [314, 156], [292, 160]]; spots.forEach(function (p, j) { var g = j < 3 ? 0 : j < 7 ? 1 : 1.25, v = (j < 3 ? 1 : k.f(t, g - .8, g)) * (j < 3 ? 1 : 1 - wash); if (v > .03) b += k.g(k.c(0, 0, 4.6, '#6fa04a', k.ink, 1.2) + k.l(-7, 0, 7, 0, '#6fa04a', 1.6) + k.l(0, -7, 0, 7, '#6fa04a', 1.6), { x: p[0] + Math.sin((c || 0) * 2 + j) * 1.2, y: p[1], s: v }); });
    b += k.g(k.a(96, 96, 156, 118, k.red, 3) + k.a(216, 112, 262, 126, k.red, 3), { o: k.f(t, .3, 1) * (1 - wash) }); if (wash > .02) { for (i = 0; i < 12; i++) b += k.g(k.c(150 + (i * 47) % 180, 160 - ((i * 23 + (c || 0) * 14) % 90), 4 + i % 4 * 2, '#dff1f7', k.blue, 1.4), { o: wash * .9 }); b += k.g(k.r(120, 186, 50, 20, '#f0b7c0', k.ink, 8), { o: wash }); } return b;
  } });

  add('teeth', { draw: function (t, k) {
    var i = Math.round(t), b = k.bg('#f5dfd6'), gum = function (y) { return k.p('M0 ' + y + 'H360V' + (y < 100 ? 0 : 220) + 'H0Z', '#d98a86', k.ink, 2); }, chis = 'M-15-34H15V6L9 22H-9L-15 6Z', mol = 'M-30-34H30V8Q24 24 15 12Q8 24 0 12Q-8 24-15 12Q-24 24-30 8Z', bite = k.key(t, [0, 0, 0]) + (1 - Math.abs((t % 1) - .5) * 2) * 0, dn = 8;
    b += gum(46) + k.r(0, 176, 360, 44, '#d98a86', 0) + k.l(0, 176, 360, 176, k.ink, 2);
    b += k.g(k.g(k.p(chis, k.white, k.ink, 2.2), { x: 66, y: 78 }) + k.g(k.p(chis, k.white, k.ink, 2.2), { x: 100, y: 78 }) + k.g(k.p(chis, k.white, k.ink, 2.2), { x: 66, y: 146, sx: 1, sy: -1 }) + k.g(k.p(chis, k.white, k.ink, 2.2), { x: 100, y: 146, sx: 1, sy: -1 }) + k.p('M10 104L110 98L112 126L10 122Q4 113 10 104Z', '#ea8f3a', k.ink, 2), { o: i === 0 ? 1 : .4 });
    b += k.g(k.g(k.p(mol, k.white, k.ink, 2.2), { x: 206, y: 78 }) + k.g(k.p(mol, k.white, k.ink, 2.2), { x: 206, y: 150, sx: 1, sy: -1 }) + [0, 1, 2, 3, 4, 5].map(function (n) { return k.c(182 + n * 10 + (n % 2) * 2, 112 + (n % 3) * 4, 4.6, '#cfa15c', k.ink, 1.3); }).join(''), { o: i === 1 ? 1 : .4 });
    var h = k.on(t, 2); b += k.g(k.g(k.p(mol, k.white, k.ink, 2.2), { x: 306, y: 150, sx: 1, sy: -1 }) + k.g(k.p('M290 146Q294 132 306 138Q320 132 320 148Q312 164 300 160Q288 158 290 146Z', '#5b4334', k.ink, 1.8) + k.r(278, 110, 13, 13, k.white, k.ink, 2, 1.6) + k.r(300, 104, 13, 13, k.white, k.ink, 2, 1.6) + k.t(306, 92, W('sugar', 'سكّر'), { h: '#f5dfd6' }), { o: h }), { o: i === 2 ? 1 : .4 });
    return b + k.t(84, 206, W('cut', 'قطع'), { h: 0, s: 15 }) + k.t(206, 206, W('grind', 'طحن'), { h: 0, s: 15 }) + k.t(306, 206, W('hole', 'تسوّس'), { h: 0, s: 15 });
  } });

  add('panes', { draw: function (t, k) {
    var i = Math.round(t), b = k.bg('#efe4cc') + k.r(0, 176, 360, 44, k.wood, 0) + k.l(0, 176, 360, 176, k.ink, 2), nm = [W('glass', 'زجاج'), W('wood', 'خشب'), W('cloth', 'قماش')];
    for (var n = 0; n < 3; n++) { var x = 26 + n * 110, on = i === n ? 1 : .5; b += k.g(k.r(x, 26, 88, 104, k.sky, 0) + k.sunny(x + 60, 54, 11) + (n === 0 ? k.g(k.r(x, 26, 88, 104, '#e4f3f5', 0), { o: .35 }) + k.l(x + 14, 60, x + 34, 38, k.white, 4) + k.l(x + 20, 76, x + 50, 44, k.white, 3) : n === 1 ? k.r(x, 26, 88, 104, '#b98a57', 0) + [0, 1, 2, 3].map(function (m) { return k.p('M' + x + ' ' + (42 + m * 24) + 'q22-8 44 0t44 0', 'none', '#8a6238', 2); }).join('') : k.p('M' + x + ' 26h88v104q-11 8-22 0t-22 0t-22 0t-22 0z', '#c98a9a', 0) + [1, 2, 3].map(function (m) { return k.l(x + m * 22, 26, x + m * 22, 130, '#a56676', 2); }).join('')) + k.r(x, 26, 88, 104, 'none', k.ink, 2, 4), { o: on }) + (n === 0 ? k.g(k.p('M' + x + ' 176L' + (x + 14) + ' 208H' + (x + 104) + 'L' + (x + 88) + ' 176Z', '#ffe9a0', 0), { o: on }) : '') + k.t(x + 44, 160, nm[n], { h: '#efe4cc', s: i === n ? 16 : 13 }); }
    return b;
  } });

  add('push', { draw: function (t, k) {
    var x = k.key(t, [70, 210, 96, 96]), sq = k.f(t, 2.2, 3), b = k.bg(k.sky) + ground(k, 168, '#d9bd83');
    if (t <= 2.4) b += k.g(k.r(0, 0, 74, 44, k.wood, k.ink, 4) + k.c(16, 50, 12, k.steel, k.ink, 2.4) + k.c(58, 50, 12, k.steel, k.ink, 2.4) + k.l(16, 50, 16 + 10 * Math.cos(x / 12), 50 + 10 * Math.sin(x / 12), k.ink, 2) + k.l(58, 50, 58 + 10 * Math.cos(x / 12), 50 + 10 * Math.sin(x / 12), k.ink, 2) + k.l(74, 20, 96, 12, k.ink, 3), { x: x, y: 106, o: 1 - k.f(t, 2, 2.4) });
    if (t < 1.4) b += k.g(k.a(x - 54, 126, x - 4, 126, k.red, 6) + k.t(x - 30, 108, W('push', 'دفع'), { s: 15 }), { o: 1 - k.f(t, 1, 1.4) }); else if (t < 2.4) b += k.g(k.a(x + 98, 118, x + 152, 118, k.red, 6) + k.t(x + 126, 102, W('pull', 'سحب'), { s: 15 }), { o: k.f(t, 1.4, 1.8) * (1 - k.f(t, 2, 2.4)) });
    if (t > 2) b += k.g(k.e(180, 168 - k.lerp(36, 14, sq), k.lerp(36, 62, sq), k.lerp(36, 14, sq), k.clay, k.ink, 2.4) + k.a(180, k.lerp(40, 90, sq), 180, k.lerp(92, 136, sq), k.red, 6) + k.t(238, 90, W('push', 'دفع'), { s: 15 }), { o: k.f(t, 2, 2.5) }); return b;
  } });

  add('float', { live: true, draw: function (t, k, o, c) {
    var y = k.key(t, [44, 172, 106, 113]), bowl = k.f(t, 1.3, 2), coins = k.f(t, 2.2, 3), wl = k.key(t, [112, 107, 101, 96]), bob = t > 1.8 ? Math.sin((c || 0) * 2) * 1.4 : 0, b = k.bg('#efe9d8') + k.r(40, wl, 280, 196 - wl, '#8cc3d4', 0) + k.l(42, wl, 318, wl, k.white, 2.4) + k.p('M40 60V188Q40 198 50 198H310Q320 198 320 188V60', 'none', k.ink, 3);
    b += bowl < .5 ? k.c(180, y + bob, k.lerp(21, 19, bowl), k.clay, k.ink, 2.4) : k.g(k.p('M-52-20Q-48 16 0 16Q48 16 52-20Q46-16 42-18Q36 4 0 4Q-36 4-42-18Q-46-16-52-20Z', k.clay, k.ink, 2.4) + (coins > .1 ? [0, 1, 2, 3, 4].map(function (n) { return k.g(k.e(-22 + n * 11, 0 - (n % 2) * 6, 8, 4.4, k.gold, k.ink, 1.5), { o: k.f(coins, n * .16, n * .16 + .2) }); }).join('') : ''), { x: 180, y: y + bob, s: k.lerp(.6, 1, (bowl - .5) * 2) });
    if (t > 1.6) b += k.g(k.a(152, 186, 152, 160, k.blue, 3.4) + k.a(208, 186, 208, 160, k.blue, 3.4), { o: k.f(t, 1.7, 2) }); return b + k.g(k.l(326, 112, 338, 112, k.red, 2.4) + k.t(332, 104, W('start', 'البداية'), { s: 12, h: '#efe9d8' }), {});
  } });

  function halton(i, b) { var f = 1, r = 0; while (i > 0) { f /= b; r += f * (i % b); i = Math.floor(i / b); } return r; }
  /* the same twenty-four particles, held, sliding, and flying */
  add('states', { live: true, draw: function (t, k, o, c) {
    var b = k.bg(), i, u1 = k.f(t, .15, 1), u2 = k.f(t, 1.15, 2), heat = t / 2; c = c || 0;
    b += k.r(20, 20, 176, 150, k.white, k.ink, 6, 2.4);
    for (i = 0; i < 24; i++) { var r = Math.floor(i / 6), q = i % 6, j = .9 + heat * 1.1, sx = 56 + q * 21 + Math.sin(c * 11 + i * 2.1) * j, sy = 159 - r * 20 + Math.cos(c * 12 + i * 1.7) * j, lx = 34 + (i % 8) * 21 + 7 * Math.sin(c * .7 + r * 2.1 + i * .4), ly = 159 - Math.floor(i / 8) * 18 - 3 * Math.sin(c * .9 + i * 1.9), p1 = (halton(i + 1, 2) * 312 + c * (34 + i % 5 * 9)) % 312, p2 = (halton(i + 1, 3) * 260 + c * (28 + i % 7 * 8)) % 260, gx = 30 + (p1 < 156 ? p1 : 312 - p1), gy = 30 + (p2 < 130 ? p2 : 260 - p2), x = k.lerp(k.lerp(sx, lx, u1), gx, u2), y = k.lerp(k.lerp(sy, ly, u1), gy, u2); b += k.c(x, y, 8.6, k.mix('#5e9fc4', k.red, heat * .55), k.ink, 1.5); }
    b += [0, 1, 2].map(function (n) { return flame(k, 72 + n * 36, 214, .35 + .5 * k.f(heat, 0, 1)); }).join('');
    /* what it looks like from outside */
    b += k.e(278, 162, 58, 8, '#d9cba8', 0) + k.g(k.p('M250 104l28-12l30 12v38l-30 14l-28-14z', '#d5eef5', k.ink, 2.2) + k.p('M250 104l28 12l30-12M278 116v40', 'none', k.ink, 1.8), { o: 1 - u1 }) + k.g(k.p('M226 158Q232 144 262 146Q300 140 330 156Q322 168 276 167Q234 168 226 158Z', '#8cc3d4', k.ink, 2.2), { o: u1 * (1 - u2) });
    if (u2 > .05) for (i = 0; i < 4; i++) b += k.g(k.p('M' + (248 + i * 20) + ' 156q-12-18 0-34t0-34t4-26', 'none', '#8fb0ba', 4), { o: u2 * (.6 + .3 * Math.sin(c * 2 + i)) });
    return b + k.t(278, 190, [W('ice', 'ثلج'), W('water', 'ماء'), W('steam', 'بخار')][Math.round(t)], { s: 16 });
  } });

  function phase(k, x, y, R, ph) { /* ph 0 new, 90 first quarter, 180 full: the bright part, as seen from the northern half */
    var c = Math.cos(ph * D), w = ph <= 180, rx = Math.abs(c) * R, sw = w ? (c > 0 ? 0 : 1) : (c > 0 ? 1 : 0);
    return k.c(x, y, R, '#33424a', 0) + '<path d="M' + x + ' ' + (y - R) + 'A' + R + ' ' + R + ' 0 0 ' + (w ? 1 : 0) + ' ' + x + ' ' + (y + R) + 'A' + r2(rx) + ' ' + R + ' 0 0 ' + sw + ' ' + x + ' ' + (y - R) + 'Z" fill="#fbf0cc"/>' + k.c(x, y, R, 'none', '#f4ecd2', 1.6);
  }
  function r2(v) { return Math.round(v * 100) / 100; }
  add('moon', { draw: function (t, k) {
    var ph = k.key(t, [38, 90, 180, 270, 322]), a = (180 + ph) * D, cx = 118, cy = 110, R = 72, mx = cx + Math.cos(a) * R, my = cy - Math.sin(a) * R, b = k.bg('#12262f'), i;
    for (i = 0; i < 5; i++) b += k.a(2, 50 + i * 30, 26, 50 + i * 30, k.sun, 2.6); b += '<circle cx="118" cy="110" r="72" fill="none" stroke="#5e7680" stroke-width="1.6" stroke-dasharray="3 6"/>';
    b += k.globe(cx, cy, 24, 40, 40) + k.half(cx, cy, 24, 0) + k.c(mx, my, 11, '#fbf0cc', 0) + k.half(mx, my, 11, 0, .85) + k.c(mx, my, 11, 'none', '#f4ecd2', 1.4) + k.l(cx, cy, mx, my, '#f4ecd2', 1, '2 4');
    return b + phase(k, 282, 102, 46, ph) + k.t(282, 172, W('what we see', 'ما نراه'), { f: '#f4ecd2', h: 0 });
  } });

  add('seasons', { draw: function (t, k) {
    var ang = (180 + t * 90) * D, cx = 180, cy = 116, ex = cx + Math.cos(ang) * 132, y = cy - Math.sin(ang) * 50, R = 25, b = k.bg('#12262f');
    b += '<ellipse cx="180" cy="116" rx="132" ry="50" fill="none" stroke="#5e7680" stroke-width="1.6" stroke-dasharray="3 6"/>' + k.sunny(cx, cy, 15);
    var dir = Math.atan2(cy - y, cx - ex) / D, g = k.globe(0, 0, R, 20, 18) + k.l(0, -R - 13, 0, -R, k.red, 3) + k.l(0, R, 0, R + 10, k.red, 3) + '<ellipse rx="' + R + '" ry="7" fill="none" stroke="#fff" stroke-width="1.4" opacity=".8"/>';
    b += k.g(g, { x: ex, y: y, r: 23.4 }) + k.g(k.half(0, 0, R, 0), { x: ex, y: y, r: dir + 180 });
    var i = Math.round(t) % 4, nm = [W('June', 'يونيو'), W('September', 'سبتمبر'), W('December', 'ديسمبر'), W('March', 'مارس')];
    return b + k.t(180, 24, nm[i], { f: '#f4ecd2', h: '#12262f', s: 17 }) + k.t(180, 214, [W('North: summer. South: winter.', 'الشمال: صيف. الجنوب: شتاء.'), W('Day and night about equal', 'يتساوى الليل والنهار تقريبًا'), W('North: winter. South: summer.', 'الشمال: شتاء. الجنوب: صيف.'), W('Day and night about equal', 'يتساوى الليل والنهار تقريبًا')][i], { f: k.sun, h: 0 });
  } });

  add('watercycle', { live: true, draw: function (t, k, o, c) {
    var b = k.bg(k.sky), i; c = c || 0; b += k.sunny(40, 38, 18) + k.p('M150 176L250 60L286 100L306 82L372 150V220H150Z', '#a3b07a', k.ink, 2.2) + k.p('M228 86L250 60L270 82L258 90L248 80L240 92Z', k.white, k.ink, 1.6) + k.p('M0 172H172Q196 176 210 220H0Z', k.deep, k.ink, 2.2) + k.p('M10 186q8-5 16 0t16 0M70 200q8-5 16 0t16 0M112 186q8-5 16 0t16 0', 'none', '#cfe7ee', 2);
    b += k.p('M262 106Q250 134 232 148Q214 164 186 186', 'none', k.mix('#a3b07a', k.deep, k.on(t, 3)), 8); var cx = k.key(t, [104, 124, 246, 246]), cl = k.on(t, 1);
    b += k.g(k.cloud(cx, 40, 1.15, k.mix(k.white, '#93a4ab', k.f(t, 1.3, 2) * (1 - k.f(t, 2.5, 3)))), { o: cl });
    var up = 1 - k.f(t, 1, 1.6); if (up > .03) for (i = 0; i < 5; i++) { var y = 168 - ((i * 27 + c * 22) % 108); b += k.g(k.p('M' + (56 + i * 22) + ' ' + y + 'q-6-7 0-14t0-14', 'none', k.white, 3), { o: up * Math.min(1, (y - 50) / 50) }); }
    var rn = k.at(t, 2); if (rn > .03) for (i = 0; i < 12; i++) { var ry = 60 + ((i * 19 + c * 70) % 62); b += k.g(k.l(216 + i * 6, ry, 214 + i * 6, ry + 8, k.blue, 2.4), { o: rn }); }
    if (t > 2.5) for (i = 0; i < 4; i++) { var u = ((i / 4 + c * .22) % 1), px = k.lerp(262, 186, u), py = k.lerp(106, 186, Math.pow(u, .85)); b += k.g(k.c(px, py, 3, k.white, 0), { o: k.f(t, 2.5, 3) }); }
    return b;
  } });

  add('soil', { draw: function (t, k) {
    var b = k.bg(k.sky) + k.r(0, 178, 360, 42, k.stone, 0) + k.l(0, 178, 360, 178, k.ink, 2), a = 1 - k.f(t, 1.2, 1.8), i, cr = k.f(t, .2, 1), gr = k.on(t, 2) * (1 - k.f(t, 2.3, 2.9)), so = k.f(t, 2.3, 3);
    b += k.g(k.g(k.p('M0 0Q-60-6-66-60Q-52-104 0-108Z', '#a7a8a2', k.ink, 2.4), { x: 180 - cr * 9, y: 178, r: -cr * 5 }) + k.g(k.p('M0 0Q66-4 70-54Q56-100 0-108Z', '#b5b6af', k.ink, 2.4), { x: 180 + cr * 9, y: 178, r: cr * 5 }) + k.g(k.drop(180, 100, 9) + k.drop(178, 130, 7), { o: cr }), { o: a });
    if (gr > .02) for (i = 0; i < 26; i++) b += k.g(k.g(k.p('M-9 6L-6-7L5-8L10 3L2 9Z', i % 2 ? '#a7a8a2' : '#8f918b', k.ink, 1.6), { x: 60 + (i * 41) % 246, y: 174 - (i % 3) * 13, r: i * 50, s: .7 + i % 3 * .25 }), { o: gr });
    if (so > .02) { b += k.g(k.r(0, 122, 360, 58, k.soil, 0) + k.r(0, 116, 360, 9, k.grass, 0) + k.l(0, 116, 360, 116, k.ink, 2) + k.p('M250 150q10-10 20 0t20 0', 'none', '#d99a8c', 6) + [0, 1, 2, 3, 4, 5, 6, 7].map(function (n) { return k.e(24 + n * 44, 152 + (n % 3) * 9, 5, 3.4, n % 2 ? k.stone : '#b98a57', 0); }).join('') + k.p('M130 122Q128 144 116 160M130 124Q132 148 146 164M130 126V166', 'none', '#e9d9b5', 2.4) + k.plant(130, 118, .8, { h: 82, nofl: 1 }), { o: so }); }
    return b;
  } });

  /* true to scale against one another */
  add('planets', { h: 170, draw: function (t, k) {
    var d = [[W('Mercury', 'عطارد'), 1.8, '#a59a8c', 40], [W('Venus', 'الزهرة'), 4.4, '#e3c27a', 55], [W('Earth', 'الأرض'), 4.6, '#4f93ad', 73], [W('Mars', 'المريخ'), 2.5, '#c4613a', 89], [W('Jupiter', 'المشتري'), 46, '#d9b184', 143], [W('Saturn', 'زحل'), 38.6, '#e2cc94', 250], [W('Uranus', 'أورانوس'), 16.4, '#a5d4d8', 318], [W('Neptune', 'نبتون'), 15.9, '#4d74b8', 342]], b = k.bg('#12262f', 170), i = Math.round(t), y = 82;
    d[6][3] = 326; d[7][3] = 0; b += k.c(-134, y, 160, k.sun, k.gold, 2);
    d.forEach(function (p, n) { if (n === 7) { b += k.c(336, 140, p[1], p[2], k.ink, 1.4); p[3] = 336; return; } b += k.c(p[3], y, p[1], p[2], k.ink, n < 4 ? .8 : 1.4); if (n === 4) b += k.g([-26, -10, 8, 24].map(function (q) { var w = Math.sqrt(46 * 46 - q * q) - 2; return k.l(p[3] - w, y + q, p[3] + w, y + q, '#b98455', 5); }).join('') + k.e(p[3] + 16, y + 15, 10, 6, k.red, 0), { o: .75 }); if (n === 5) b += k.g(k.e(0, 0, 54, 12, 'none', '#cdb780', 5) + k.p('M-38 0A38 38 0 0 1 38 0Z', p[2], 0), { x: p[3], y: y, r: -14 }); });
    var p = d[i], py = i === 7 ? 140 : y; return b + k.c(p[3], py, p[1] + 6, 'none', k.white, 2) + k.t(Math.min(318, Math.max(40, p[3])), i === 7 ? 112 : i === 6 ? 54 : 154, p[0], { f: k.white, h: '#12262f', s: 15 });
  } });

  add('sound', { live: true, draw: function (t, k, o, c) {
    c = c || 0; var amp = t < .3 ? 0 : t < 1.5 ? k.f(t, .3, 1) : 1 - k.f(t, 1.6, 2), s = Math.sin(c * 22) * amp, b = k.bg() + k.r(0, 128, 150, 92, k.wood, 0) + k.p('M0 128H150V220', 'none', k.ink, 2.4), i, j;
    b += k.r(60, 108, 60, 20, '#7a5c86', k.ink, 3) + k.p('M40 124H150Q200 ' + (124 + s * 14) + ' 232 ' + (124 + s * 34) + 'L232 ' + (130 + s * 34) + 'Q200 ' + (130 + s * 14) + ' 150 128H40Z', '#e5c46d', k.ink, 1.8);
    if (amp > .4) b += k.g(k.p('M150 126Q200 112 232 92M150 128Q200 140 232 162', 'none', k.ink, 1.2), { o: .35 });
    for (i = 0; i < 9; i++) for (j = 0; j < 7; j++) { var x0 = 246 + i * 13, y0 = 74 + j * 17, dx = Math.sin(c * 9 - i * .85) * 5 * amp; b += k.c(x0 + dx, y0, 2.6, k.blue, 0); }
    return b + k.t(300, 56, W('air', 'هواء')) + k.t(100, 160, W('ruler on a table', 'مسطرة على طاولة'), { h: k.wood, s: 12 });
  } });

  add('friction', { draw: function (t, k) {
    var b = k.bg(), ln = [[W('smooth wood', 'خشب أملس'), '#d9b27a', 326], [W('carpet', 'سجّاد'), '#b06a72', 206], [W('long grass', 'عشب طويل'), k.grass, 128]];
    ln.forEach(function (q, n) { var y = 60 + n * 66, u = n === 0 ? 1 : k.f(t, n - .9, n), x = k.lerp(44, q[2], u), i; b += k.r(0, y, 360, 16, q[1], 0) + k.l(0, y, 360, y, k.ink, 2); if (n === 1) for (i = 0; i < 60; i++) b += k.l(3 + i * 6, y, 5 + i * 6, y - 4, '#8a4d55', 1.4); if (n === 2) for (i = 0; i < 60; i++) b += k.l(3 + i * 6, y, 4 + i * 6 + (i % 3 - 1) * 2, y - 13, k.leaf, 1.6); if (u > .01) b += k.l(44, y - 13, x - 14, y - 13, k.ink, 1.4, '3 5'); b += k.g(k.c(0, 0, 13, k.red, k.ink, 2) + k.l(-9, 0, 9, 0, k.white, 2.4), { x: x, y: y - 14, r: (x - 44) * 4.4 }) + k.t(10, y - 34, q[0], { a: 'l', s: 13 }); }); return b;
  } });

  add('ramp', { draw: function (t, k, o) {
    var i = Math.round(t), len = k.key(t, [0, 120, 236]), x1 = 300, h = 86, y = 178, x0 = x1 - Math.max(.01, len), an = len < 1 ? 90 : Math.atan2(h, len) / D, S = Math.hypot(len, h), F = h / S, b = k.bg(k.sky) + ground(k, y, '#d9bd83') + k.r(x1, y - h, 60, h, k.stone, k.ink, 0);
    if (len > 2) b += k.p('M' + x0 + ' ' + y + 'L' + x1 + ' ' + (y - h) + 'V' + y + 'Z', k.wood, k.ink, 2.4);
    var u = .52, bx = len < 2 ? x1 - 24 : k.lerp(x0, x1, u), by = len < 2 ? y - 44 : k.lerp(y, y - h, u); b += k.g(k.box(-17, len < 2 ? -17 : -34, 34, 34, '#d6a45e'), { x: bx, y: by, r: len < 2 ? 0 : -an });
    var ca = Math.cos(an * D), sa = Math.sin(an * D), ax = len < 2 ? bx : bx + ca * 20 - sa * 17, ay = len < 2 ? by - 20 : by - sa * 20 - ca * 17, Ln = 66 * F + 10; b += k.a(ax, ay, len < 2 ? ax : ax + ca * Ln, len < 2 ? ay - Ln * .8 : ay - sa * Ln, k.red, 3 + 5 * F);
    return b + k.t(66, 40, W('effort', 'الجهد')) + k.r(20, 48, 92, 14, k.white, k.ink, 7, 1.6) + k.r(21, 49, 90 * F, 12, k.red, 0, 6) + k.t(66, 88, W('distance', 'المسافة')) + k.r(20, 96, 92, 14, k.white, k.ink, 7, 1.6) + k.r(21, 97, 90 * S / 252, 12, k.blue, 0, 6);
  } });

  add('blood', { live: true, h: 236, draw: function (t, k, o, c) {
    c = c || 0; var i = Math.round(t), b = k.bg('#f6e7da', 236), pul = 1 + .04 * Math.sin(c * 6), R = k.red, B = '#5b6ea8', seg = [['M164 116C110 112 96 84 124 52', B], ['M236 52C264 84 250 112 196 116', R], ['M196 128C268 134 268 176 226 192', R], ['M134 192C92 176 92 134 164 128', B]];
    b += k.p('M128 60C96 58 92 18 124 10C146 8 156 28 154 62C146 66 136 64 128 60Z', '#eab8b0', k.ink, 2.2) + k.p('M232 60C264 58 268 18 236 10C214 8 204 28 206 62C214 66 224 64 232 60Z', '#eab8b0', k.ink, 2.2) + k.r(118, 180, 124, 42, '#dcb48c', k.ink, 14, 2.2) + k.t(180, 206, W('the body', 'الجسم'), { h: 0, s: 14 }) + k.t(180, 34, W('lungs', 'الرئتان'), { h: '#f6e7da', s: 14 });
    seg.forEach(function (s, n) { b += '<path d="' + s[0] + '" fill="none" stroke="' + k.ink + '" stroke-width="13" stroke-linecap="round"/><path d="' + s[0] + '" fill="none" stroke="' + s[1] + '" stroke-width="' + (i === n ? 10 : 8.5) + '" stroke-linecap="round" opacity="' + (i === n ? 1 : .55) + '"/>' + (i === n ? '<path d="' + s[0] + '" pathLength="100" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" stroke-dasharray="1 13" stroke-dashoffset="' + r2(-(c * 16) % 14) + '"/>' : ''); });
    return b + k.g(k.p('M0 30C-40 4-34-26-14-26C-4-26 0-18 0-14C0-18 4-26 14-26C34-26 40 4 0 30Z', '#c4513a', k.ink, 2.6) + k.p('M0-14V22', 'none', k.ink, 1.6), { x: 180, y: 122, s: pul }) + k.t(60, 128, W('oxygen used', 'نقص الأكسجين'), { f: B, s: 12, h: '#f6e7da' }) + k.t(302, 128, W('oxygen fresh', 'غنيّ بالأكسجين'), { f: R, s: 12, h: '#f6e7da' });
  } });

  add('muscle', { draw: function (t, k) {
    var u = k.key(t, [0, 1, 0]), a = u * 105, b = k.bg(), ex = 180, ey = 160, fx = Math.cos(a * D), fy = Math.sin(a * D), bone = function (x, y, r, l) { return k.g(k.r(0, -6, l, 12, k.white, k.ink, 6, 2.2) + k.c(2, -5, 7, k.white, k.ink, 2.2) + k.c(2, 6, 7, k.white, k.ink, 2.2) + k.r(4, -5, 12, 10, k.white, 0) + k.c(l - 2, -5, 7, k.white, k.ink, 2.2) + k.c(l - 2, 6, 7, k.white, k.ink, 2.2) + k.r(l - 15, -5, 13, 10, k.white, 0), { x: x, y: y, r: r }); };
    var hx = ex + fx * 34, hy = ey - fy * 34, up = k.lerp(9, 21, u), dn = k.lerp(20, 8, u);
    b += k.p('M58 146Q110 ' + (140 - up * 2) + ' ' + hx + ' ' + (hy - 6) + 'Q118 ' + (150) + ' 58 146Z', k.red, k.ink, 2.2) + k.p('M58 172Q108 ' + (176 + dn * 1.8) + ' ' + (ex - fx * 12) + ' ' + (ey + 12) + 'Q110 168 58 172Z', '#d98a86', k.ink, 2.2) + bone(46, ey, 0, 132) + bone(ex, ey, -a, 128) + k.c(ex, ey, 8, k.gold, k.ink, 2);
    return b + k.t(112, 104 - up, u > .5 ? W('pulls: short', 'تشدّ: تقصر') : W('relaxed: long', 'مرتخية: تطول'), { f: k.red }) + k.t(112, 212, u > .5 ? W('relaxed: long', 'مرتخية: تطول') : W('pulls: short', 'تشدّ: تقصر'), { f: '#a55a56' });
  } });

  add('mix', { live: true, draw: function (t, k, o, c) {
    c = c || 0; var a = 1 - k.f(t, 2.3, 2.7), w = k.f(t, 2.5, 3), b = k.bg() + k.r(0, 186, 360, 34, k.wood, 0) + k.l(0, 186, 360, 186, k.ink, 2), i, ds = k.f(t, .2, 1), lv = k.key(t, [.7, .7, .05, .05]);
    if (a > .02) { b += k.g(glass(k, 118, 70, 124, 116, '#a9d8e4', Math.max(.04, lv)) + Array.apply(null, Array(16)).map(function (_, n) { var s = t < 1.5 ? 1 - ds : k.f(t, 1.5, 2); return k.g(k.r(-4, -4, 8, 8, k.white, k.ink, 1, 1.3), { x: 134 + (n % 8) * 13 + (n > 7 ? 5 : 0), y: 178 - (n > 7 ? 8 : 0), r: n * 31, s: s }); }).join('') + (t > 1.1 && t < 2.2 ? [0, 1, 2].map(function (n) { return k.g(k.p('M' + (150 + n * 30) + ' 60q-7-9 0-18t0-18', 'none', '#8fb0ba', 3.4), { o: k.at(t, 1.7) * (.7 + .3 * Math.sin(c * 3 + n)) }); }).join('') : ''), { o: a }); }
    if (w > .02) b += k.g(k.p('M60 186L96 176L148 182L160 186Z', '#5b5a57', k.ink, 1.8) + k.g(k.r(200, 162, 110, 22, '#a8743f', k.ink, 9) + k.c(309, 173, 10, '#dcb27a', k.ink, 2) + k.r(214, 144, 80, 20, '#a8743f', k.ink, 9), {}) + flame(k, 236, 148, 1.1 + .08 * Math.sin(c * 9)) + flame(k, 268, 146, 1.3 + .08 * Math.cos(c * 8)) + k.t(110, 208, W('ash', 'رماد'), { h: k.wood, s: 14 }) + k.t(256, 208, W('wood', 'خشب'), { h: k.wood, s: 14 }) + k.a(198, 120, 124, 156, k.ink, 3), { o: w }); return b;
  } });

  add('plates', { live: true, draw: function (t, k, o, c) {
    c = c || 0; var p = k.f(t, .1, 1), s = k.at(t, 1) * Math.sin(c * 30) * 1.6 * (k.on(t, 1)), v = k.on(t, 2), b = k.bg(k.sky), up = p * 40; b += k.r(0, 176, 360, 44, '#d9603a', 0) + k.g(k.p('M0 188q20-8 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0', 'none', k.sun, 3), { o: .7 });
    b += k.g(k.p('M-20 112H' + (180 + p * 4) + 'L' + (214 + p * 6) + ' 186L-20 178Z', '#8a7a66', k.ink, 2.4) + k.r(-20, 104, 200 + p * 4, 10, k.deep, k.ink, 0, 1.6), { x: s, y: p * 4 });
    b += k.g(k.p('M380 104H' + (270) + 'L' + (232) + ' ' + (104 - up) + 'L' + (196) + ' ' + (110 - up * .3) + 'L' + (182 - p * 0) + ' 112L216 180H380Z', '#a5936f', k.ink, 2.4) + k.p('M380 104H' + 276 + 'L232 ' + (104 - up), 'none', k.grass, 5), { x: -s });
    if (v > .02) b += k.g(k.p('M224 176Q234 140 232 ' + (104 - up), 'none', '#e8622e', 7) + k.c(232, 50, 13, '#6d6a66', 0) + k.c(246, 40, 15, '#807d78', 0) + k.c(224, 34, 13, '#8f8b85', 0) + [0, 1, 2, 3].map(function (n) { var u = (c * .7 + n / 4) % 1; return k.c(232 + (n - 1.5) * 22 * u, 62 - 40 * u + 70 * u * u, 3.4, '#e8622e', 0); }).join(''), { o: v });
    if (t > .5 && t < 1.5) for (var i = 1; i < 4; i++) b += k.g('<circle cx="200" cy="138" r="' + (i * 16 + (c * 20) % 16) + '" fill="none" stroke="' + k.red + '" stroke-width="2.4"/>', { o: k.at(t, 1) * (1 - i / 4.4) });
    return b + k.a(24, 146, 74, 146, k.white, 5) + k.a(336, 146, 286, 146, k.white, 5);
  } });

  add('energy', { live: true, draw: function (t, k, o, c) {
    c = c || 0; var a = 1 - k.f(t, .4, 1), w = k.f(t, .4, 1) * (1 - k.f(t, 1.5, 2)), s = k.f(t, 1.4, 2), b = k.bg(k.mix('#bfc4c0', k.sky, 1 - a)) + ground(k, 168), i;
    if (a > .02) b += k.g(k.r(60, 118, 96, 50, '#a7968a', k.ink, 2) + k.r(74, 62, 20, 58, '#8c6f62', k.ink, 1) + k.r(112, 72, 20, 48, '#8c6f62', k.ink, 1) + [0, 1, 2, 3, 4].map(function (n) { var u = (c * .16 + n / 5) % 1; return k.g(k.c(84 + u * 90, 54 - u * 34, 9 + u * 15, '#6c6f6f', 0), { o: 1 - u }); }).join('') + k.p('M180 168l10-16l16-4l14 12l8 8z', '#33373a', k.ink, 2), { o: a });
    [0, 1].forEach(function (n) { if (w > .02) { var x = 70 + n * 100, y = 72 + n * 14; b += k.g(k.p('M' + (x - 4) + ' 168L' + (x - 2) + ' ' + y + 'h4L' + (x + 4) + ' 168Z', k.white, k.ink, 2) + k.g([0, 120, 240].map(function (d) { return '<g transform="rotate(' + d + ')">' + k.p('M-3 0Q-8-26 0-52Q6-26 3 0Z', k.white, k.ink, 1.8) + '</g>'; }).join('') + k.c(0, 0, 5, k.red, k.ink, 1.8), { x: x, y: y, r: c * 90 % 360 }), { o: w }); } });
    if (s > .02) b += k.g(k.sunny(60, 44, 20) + [0, 1].map(function (n) { return k.g(k.p('M0 0L76 0L60 48L-16 48Z', '#2f5277', k.ink, 2.2) + k.p('M19 0L3 48M38 0L22 48M57 0L41 48M-5 16H71M-11 32H65', 'none', '#9fc0dc', 1.4) + k.l(30, 48, 30, 62, k.ink, 3), { x: 50 + n * 96, y: 108 }); }).join(''), { o: s });
    return b + k.r(284, 108, 52, 60, '#ecd9ae', k.ink, 2) + k.p('M276 110L310 82L344 110Z', k.clay, k.ink, 2.2) + k.r(300, 126, 20, 18, k.sun, k.ink, 1) + k.p('M196 169V182H310V169', 'none', k.ink, 2.4);
  } });

  add('fairtest', { draw: function (t, k) {
    var g = k.key(t, [.3, 1, 1]), un = k.on(t, 2), b = k.bg(k.sky) + k.r(0, 176, 360, 44, k.wood, 0) + k.l(0, 176, 360, 176, k.ink, 2) + k.sunny(180, 30, 14);
    b += k.pot(96, 142, null, '#5a3d28') + k.pot(264, 142, null, '#e0c48a') + k.plant(96, 137, .1 + .88 * g, { h: 88 }) + k.plant(264, 137, .1 + (un > .5 ? .88 : .42) * g, { h: 88 }) + k.t(96, 206, W('garden soil', 'تربة حديقة'), { h: k.wood }) + k.t(264, 206, W('sand', 'رمل'), { h: k.wood });
    b += k.drop(148, 120, 8) + k.drop(212, 120, 8) + k.g(k.drop(200, 100, 8) + k.drop(214, 94, 8) + k.drop(200, 76, 8) + k.t(180, 66, W('not fair!', 'ليس عادلًا!'), { f: k.red, s: 16 }), { o: un }); return b;
  } });

  add('measure', { draw: function (t, k) {
    var v = [12, 13, 12, 17, 12], srt = [12, 12, 12, 13, 17], u = k.f(t, 1.1, 2), b = k.bg(), x = function (n) { return 40 + (n - 10) * 35; }, i; b += k.r(24, 150, 312, 40, '#e5c46d', k.ink, 4); for (i = 0; i <= 8; i++) b += k.l(x(10 + i), 150, x(10 + i), 164, k.ink, 2) + k.t(x(10 + i), 182, String(10 + i), { h: 0 });
    v.forEach(function (q, n) { var on = k.f(t, n * .2 - .2, n * .2 + .02), stack = v.slice(0, n).filter(function (z) { return z === q; }).length, sx = 100 + n * 40, px = k.lerp(x(q), sx, u), py = k.lerp(138 - stack * 24, 70, u), val = u > .5 ? srt[n] : q; b += k.g(k.c(px, py, 10.5, val === 17 ? k.red : u > .6 && n === 2 ? k.gold : k.blue, k.ink, 2) + k.t(px, py + 4.5, String(val), { h: 0, f: k.white, s: 12 }), { o: Math.max(on, u) }); });
    return b + k.g(k.t(180, 38, W('middle', 'الوسط'), { s: 15 }) + k.a(180, 44, 180, 56, k.ink, 2.6), { o: k.on(t, 2) }) + k.g(k.t(x(17) - 6, 112, W('a slip?', 'خطأ؟'), { f: k.red }), { o: k.f(t, .6, 1) * (1 - u) });
  } });

  add('habitat', { live: true, draw: function (t, k, o, c) {
    c = c || 0; var d = k.key(t, [0, .75, 1]), g = 1 - k.f(t, 1.1, 1.9), b = k.bg(k.mix(k.sky, '#efdcb0', d)) + ground(k, 120, k.mix(k.grass, '#d0b070', d)), w = 1 - d * .85, i; b += k.e(180, 166, 150, 40, '#b99a68', k.ink, 2) + (w > .16 ? k.e(180, 168, 146 * w, 36 * w, k.deep, 0) : '') + k.g(k.p('M128 164l26 8M196 158l24 10M160 184l30-6M214 180l22-8', 'none', k.earth, 1.8), { o: d });
    for (i = 0; i < 9; i++) b += k.g(k.p('M0 0Q' + (i % 2 ? 5 : -5) + '-30 ' + (i - 4) + '-54', 'none', k.mix(k.leaf, '#b0964f', d), 4) + (i % 2 ? k.e(i - 4, -58, 4, 9, k.earth, k.ink, 1.4) : ''), { x: 34 + i * 9 + (i > 4 ? 226 : 0), y: 152, r: d * (i % 2 ? 14 : -14) });
    if (g > .03) b += k.g(k.g(k.p('M-14 0Q0-11 14 0L24-8V8L14 0Q0 11-14 0Z', '#e0913f', k.ink, 1.6), { x: 160 + Math.sin(c * .8) * 26 * w, y: 172, sx: Math.cos(c * .8) > 0 ? -1 : 1 }) + k.g(k.p('M-12 6Q-14-8 0-8Q14-8 12 6Z', '#6f9a3f', k.ink, 1.6) + k.c(-6, -9, 4, '#6f9a3f', k.ink, 1.4) + k.c(6, -9, 4, '#6f9a3f', k.ink, 1.4), { x: 222, y: 150 }) + k.g(k.p('M-4 0V34M5 0V34', 'none', k.ink, 2) + k.p('M-22-2Q-6-18 16-8Q18-30 8-38Q14-46 22-38L38-33L22-30Q28-8 14 4Q-6 8-22-2Z', k.white, k.ink, 1.9), { x: 104, y: 122 }) + k.g(k.p('M0 0Q8-14 16-2Q8 2 0 0M0 0Q-8-14-16-2Q-8 2 0 0M-18 0H10', '#cfe5ee', k.ink, 1.3), { x: 262 + Math.sin(c * 2) * 5, y: 104 + Math.cos(c * 3) * 3 }), { o: g }); return b;
  } });

  add('classify', { h: 236, draw: function (t, k) {
    var b = k.bg(null, 236), card = function (x, y, w, tx, f, on) { return k.g(k.r(x - w / 2, y - 15, w, 30, f, k.ink, 10, 2) + k.t(x, y + 5, tx, { h: 0, s: 13 }), { o: on }); }, a = k.on(t, 1), c = k.on(t, 2), ln = function (x1, y1, x2, y2, on) { return k.g(k.l(x1, y1, x2, y2, k.ink, 2.4), { o: on }); };
    b += ln(180, 38, 92, 78, 1) + ln(180, 38, 268, 78, 1) + ln(92, 108, 38, 150, a) + ln(92, 108, 104, 150, a) + ln(268, 108, 226, 150, c) + ln(268, 108, 310, 150, c);
    b += card(180, 24, 150, W('Has it a backbone?', 'هل له عمود فقري؟'), k.sun, 1) + card(92, 93, 92, W('yes', 'نعم'), '#cfe3b5', 1) + card(268, 93, 118, W('no', 'لا'), '#e9c6b4', 1) + k.t(92, 130, '', {});
    b += card(38, 166, 62, W('camel', 'جمل'), k.white, a) + card(104, 166, 58, W('fish', 'سمكة'), k.white, a) + card(38, 204, 62, W('snake', 'ثعبان'), k.white, a) + card(104, 204, 58, W('bird', 'طائر'), k.white, a);
    b += card(212, 166, 74, W('6 legs', '٦ أرجل'), '#cfe0ec', c) + card(308, 166, 82, W('8 legs', '٨ أرجل'), '#cfe0ec', c) + card(212, 204, 84, W('butterfly', 'فراشة'), k.white, c) + card(308, 204, 78, W('spider', 'عنكبوت'), k.white, c); return b;
  } });

  add('leafwork', { live: true, draw: function (t, k, o, c) {
    c = c || 0; var a = k.on(t, 1), z = k.on(t, 2), b = k.bg(k.sky), u = (c * .5) % 1; b += k.sunny(44, 40, 20) + k.g(k.p('M-110 0Q-40-78 110-6Q-30 78-110 0Z', k.leaf, k.ink, 2.6) + k.p('M-146 6Q-120 2-104 0H90', 'none', '#cfe0a8', 5) + k.p('M-60 0L-36-30M-60 0L-34 28M-14 0L16-28M-14 0L14 26M32-1L56-18M32-1L54 14', 'none', '#cfe0a8', 2.4), { x: 190, y: 116 });
    b += k.a(68, 58, 132, 92, k.sun, 5) + k.t(74, 92, W('light', 'ضوء')) + k.a(20, 160, 74, 128, k.blue, 5) + k.t(48, 178, W('water', 'ماء'), { f: k.blue }) + k.a(204, 206, 198, 158, '#6d7f86', 5) + k.t(236, 204, W('carbon dioxide', 'ثاني أكسيد الكربون'), { a: 'l', s: 12 });
    b += k.g([0, 1, 2, 3].map(function (n) { return k.p('M' + (150 + n * 24) + ' ' + (104 + n % 2 * 20) + 'l7-4l7 4v8l-7 4l-7-4z', k.white, k.ink, 1.6); }).join('') + k.t(196, 92, W('sugar', 'سكّر'), { h: '#dfe9c5', s: 14 }), { o: a });
    return b + k.g(k.a(262, 86, 316, 52, k.red, 5) + k.t(302, 40, W('oxygen', 'أكسجين'), { f: k.red, s: 14 }) + [0, 1, 2].map(function (n) { var v = (u + n / 3) % 1; return k.c(262 + v * 64, 80 - v * 44, 3.4, k.white, k.red, 1.4); }).join(''), { o: z });
  } });

  add('nerves', { live: true, draw: function (t, k, o, c) {
    c = c || 0; var w = k.key(t, [2.4, 7, 14]), sp = k.key(t, [.25, .55, 1.1]), b = k.bg('#efe6d6'), P = 'M70 120C120 40 170 190 210 110S280 70 300 108', cell = function (x, y) { var s = ''; for (var i = 0; i < 7; i++) s += '<g transform="rotate(' + i * 51 + ')">' + k.p('M0-16Q3-26-3-36', 'none', k.violet, 5) + '</g>'; return k.g(s + k.c(0, 0, 21, '#a99ad1', k.ink, 2.2) + k.c(0, 0, 8, k.violet, 0), { x: x, y: y }); };
    b += '<path d="' + P + '" fill="none" stroke="' + k.ink + '" stroke-width="' + (w + 4) + '" stroke-linecap="round"/><path d="' + P + '" fill="none" stroke="#e5c46d" stroke-width="' + w + '" stroke-linecap="round"/><path d="' + P + '" pathLength="100" fill="none" stroke="' + k.red + '" stroke-width="' + Math.max(4, w * .7) + '" stroke-linecap="round" stroke-dasharray="4 100" stroke-dashoffset="' + r2(-((c * sp * 60) % 100)) + '"/>';
    return b + cell(64, 124) + cell(306, 112) + k.t(180, 208, [W('first try', 'المحاولة الأولى'), W('after ten days', 'بعد عشرة أيام'), W('after a hundred', 'بعد مئة يوم')][Math.round(t)], { s: 15, h: '#efe6d6' });
  } });

  add('acid', { draw: function (t, k) {
    var i = Math.round(t), b = k.bg() + k.r(0, 176, 360, 44, k.wood, 0) + k.l(0, 176, 360, 176, k.ink, 2), it = [[W('lemon juice', 'عصير ليمون'), '#f2e39a', k.red], [W('water', 'ماء'), '#cfe9f0', '#6fa04a'], [W('soapy water', 'ماء وصابون'), '#dfe6ee', '#5a4fa0']];
    it.forEach(function (q, n) { var x = 60 + n * 120, dip = n === 0 ? 1 : k.f(t, n - .8, n - .1), y = k.lerp(8, 62, dip); b += glass(k, x - 34, 88, 68, 86, q[1], .72) + k.r(x - 7, y, 14, 88, '#f3ecd6', k.ink, 2, 1.6) + (dip > .6 ? k.r(x - 6, y + 46, 12, 41, q[2], 0) : '') + k.t(x, 200, q[0], { h: k.wood, s: i === n ? 14 : 12 }); }); return b;
  } });

  add('density', { live: true, draw: function (t, k, o, c) {
    c = c || 0; var u = k.f(t, .2, 1), h = k.on(t, 2), b = k.bg(), i, x = 96, w = 168, y = 36, H = 150; b += k.r(0, 186, 360, 34, k.wood, 0) + k.l(0, 186, 360, 186, k.ink, 2) + k.r(x, 74, w, 112, '#a9d8e4', 0);
    for (i = 0; i < 34; i++) { var x0 = x + 18 + (i * 43) % (w - 36), y0 = 84 + (i * 31) % 94; b += k.g(k.e(x0, k.lerp(y0, 84 + i % 3 * 5, u), k.lerp(6, 13, u), k.lerp(6, 8, u), '#e9b93f', 0), {}); }
    if (u > .85) b += k.g(k.r(x, 74, w, 28, '#e9b93f', 0), { o: (u - .85) / .15 }); if (h > .02) b += k.r(x, 186 - 30 * h, w, 30 * h, '#a8641f', 0);
    b += k.p('M96 36V180Q96 186 102 186H258Q264 186 264 180V36', 'none', k.ink, 2.8); if (u > .8) b += k.g(k.t(276, 92, W('oil', 'زيت'), { a: 'l' }) + k.t(276, 134, W('water', 'ماء'), { a: 'l' }), { o: (u - .8) * 5 }); return b + k.g(k.t(276, 176, W('honey', 'عسل'), { a: 'l' }), { o: h });
  } });

  add('prism', { draw: function (t, k) {
    var col = ['#d33a2f', '#ea8a2e', '#f2d13f', '#59a84b', '#3f86c4', '#5a4fa0', '#8a4a9c'], dr = k.on(t, 2), u = k.f(t, .1, 1), b = k.bg('#1a2f39');
    if (dr < .98) { var s = k.l(0, 150, 134, 112, k.white, 6); col.forEach(function (c, i) { s += k.g(k.l(200, 104 + i * 2.4, 200 + 160 * u, (104 + i * 2.4) + (10 + i * 11) * u, c, 7), { o: u }); }); s += k.p('M168 44L226 150H110Z', '#cfe5ee', k.white, 2.4, ' fill-opacity=".45"'); b += k.g(s, { o: 1 - dr }); }
    if (dr > .02) { var q = k.r(0, 176, 360, 44, '#4c6b45', 0) + k.sunny(30, 34, 14) + k.a(52, 40, 150, 66, k.white, 4); col.forEach(function (c, i) { q += '<path d="M' + (70 + i * 7) + ' 176A' + (140 - i * 7) + ' ' + (118 - i * 7) + ' 0 0 1 ' + (350 - i * 7) + ' 176" fill="none" stroke="' + c + '" stroke-width="7.4"/>'; }); for (var i = 0; i < 9; i++) q += k.drop(110 + (i * 47) % 200, 30 + (i * 29) % 46, 6, '#cfe5ee'); b += k.g(q, { o: dr }); } return b;
  } });
})();
