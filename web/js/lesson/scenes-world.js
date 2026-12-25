/* Moving pictures for the world, engineering, computing and maths. */
(function () {
  'use strict';
  var add = window.Scene.add, A = window.A, D = Math.PI / 180;
  var W = function (en, ar) { return [en, ar]; };
  function ground(k, y, c) { return k.r(0, y, 360, 220 - y, c || k.grass, 0) + k.l(0, y, 360, y, k.ink, 2); }

  /* from the front door out to the whole Earth, one box inside the next */
  add('nested', { draw: function (t, k) {
    var i = Math.round(t), b = k.bg(k.sky), z = function (n) { return Math.pow(3.1, n - t); }, lay = [
      function () { return k.g(k.r(-260, 30, 520, 120, k.grass, 0), { o: 1 - k.f(t, 0, .6) }) + k.r(-44, -24, 88, 62, '#ecd9ae', k.ink, 2) + k.p('M-56-22L0-64L56-22Z', k.clay, k.ink, 2.4) + k.r(-11, 6, 22, 32, '#8a5a3a', k.ink, 2) + k.r(-36, -8, 18, 16, k.sun, k.ink, 1) + k.r(18, -8, 18, 16, k.sun, k.ink, 1); },
      function () { var s = k.g(k.r(-260, -180, 520, 360, '#b9cf8f', 0) + k.r(-260, 26, 520, 26, '#8f8d86', 0), { o: 1 - k.f(t, 1, 1.7) }) + k.r(-150, 26, 300, 26, '#8f8d86', 0) + k.l(-150, 39, 150, 39, k.white, 2, '9 9'); [-112, -64, 64, 112].forEach(function (x, n) { s += k.r(x - 18, -8, 36, 28, ['#f0c9a8', '#d8dfe4', '#e9dcb0', '#d9b7a8'][n], k.ink, 1) + k.p('M' + (x - 23) + ' -7L' + x + ' -26L' + (x + 23) + ' -7Z', k.clay, k.ink, 1.8); }); return s; },
      function () { var s = k.g(k.r(-260, -180, 520, 360, '#b9cf8f', 0), { o: 1 - k.f(t, 2, 2.6) }) + k.l(-190, 14, 190, 14, '#8f8d86', 9) + k.l(-54, -120, -54, 120, '#8f8d86', 9) + k.l(66, -120, 66, 120, '#8f8d86', 9) + k.p('M-190 80Q-60 40 20 74T190 64', 'none', k.deep, 13); for (var n = 0; n < 34; n++) { var x = -146 + (n * 53) % 292, y = -88 + (n * 37) % 130; if (Math.abs(x) < 34 && Math.abs(y) < 24 || Math.abs(x + 54) < 12 || Math.abs(x - 66) < 12 || Math.abs(y - 14) < 13) continue; s += k.r(x - 6, y - 5, 12, 10, n % 3 ? k.clay : '#e9dcb0', k.ink, 1, 1.2); } return s; },
      function () { return k.g(k.r(-260, -180, 520, 360, k.sea, 0), { o: 1 - k.f(t, 3, 3.5) }) + k.p('M-96-58Q-30-92 36-70Q104-60 98-8Q112 46 42 66Q-20 82-70 56Q-116 20-96-58Z', '#b9cf8f', k.ink, 2.4) + k.p('M-40 70Q-14 20 26 4T60-68', 'none', k.deep, 4) + [[-52, -26], [48, 28], [30, -40], [-30, 34]].map(function (p) { return k.c(p[0], p[1], 5, k.clay, k.ink, 1.4); }).join(''); },
      function () { return k.r(-180, -110, 360, 220, '#12262f', 0) + k.globe(0, 0, 88, 40, 20); }];
    for (var n = 4; n >= 0; n--) { var s = z(n); if (s > 9 || s < .02) continue; var inn = lay[n](); b += k.g(inn, { x: 180, y: 104, s: Math.min(s * (n === 0 ? 1.25 : 1.05), 9), o: n === 0 ? 1 : k.f(t, n - 1, n - .35) * (n < 4 ? 1 - k.f(t, 3.1, 3.8) : 1) }); }
    /* the house stays marked as the view pulls away */
    if (t > .3) { var sc = Math.max(.12, z(0) * 1.25); b += k.g(lay[0](), { x: 180, y: 104, s: sc, o: 1 - k.f(t, 1.6, 2.2) }) + k.g(k.p('M0 0C-12-14-10-26 0-26C10-26 12-14 0 0Z', k.red, k.white, 1.8) + k.c(0, -17, 4, k.white, 0), { x: 180, y: 104, o: k.f(t, 1.4, 2) }); }
    return b + k.t(180, 208, [W('home', 'البيت'), W('street', 'الشارع'), W('town', 'المدينة'), W('country', 'البلد'), W('Earth', 'الأرض')][i], { s: 17, h: i === 4 ? '#12262f' : k.paper, f: i === 4 ? k.white : k.ink });
  } });

  /* one room, the eye rising from the doorway to the ceiling */
  add('plan', { draw: function (t, k) {
    var p = k.lerp(16, 90, t / 2) * D, sp = Math.sin(p), cp = Math.cos(p), U = 27, P = function (x, y, z) { return [180 + (x - 4) * U + (1 - sp) * (y - 2.5) * 9, 112 + (y - 2.5) * U * sp - z * U * cp + (1 - sp) * 40]; }, q = function (a, f, sw) { return k.p('M' + a.map(function (v) { return Math.round(v[0] * 10) / 10 + ' ' + Math.round(v[1] * 10) / 10; }).join('L') + 'Z', f, k.ink, sw || 1.8); };
    var bx = function (x, y, w, d, h, f, f2) { return q([P(x, y + d, 0), P(x + w, y + d, 0), P(x + w, y + d, h), P(x, y + d, h)], f2) + q([P(x, y, h), P(x + w, y, h), P(x + w, y + d, h), P(x, y + d, h)], f); };
    var b = k.bg('#e9dfc9') + q([P(0, 0, 0), P(8, 0, 0), P(8, 5, 0), P(0, 5, 0)], '#f3e7c8', 2.6); if (cp > .06) b += q([P(0, 0, 0), P(8, 0, 0), P(8, 0, 2.6), P(0, 0, 2.6)], '#dfe9e4') + q([P(4.6, 0, 1), P(6.4, 0, 1), P(6.4, 0, 2.1), P(4.6, 0, 2.1)], k.sky);
    b += q([P(3, 1.7, 0), P(5.8, 1.7, 0), P(5.8, 3.9, 0), P(3, 3.9, 0)], '#b85c52') + q([P(3.35, 2, 0), P(5.45, 2, 0), P(5.45, 3.6, 0), P(3.35, 3.6, 0)], '#e5b97a') + bx(.2, .2, 1.9, 3.2, .8, '#8fb3c9', '#6d8fa5') + bx(.35, .3, 1.6, .7, .95, k.white, '#d9d5c6') + bx(6.2, .3, 1.5, 1.5, 1.1, '#c49a63', '#9a7443') + bx(6.4, 3.4, .9, .9, .6, '#7fa15a', '#5c7a3d');
    var i = Math.round(t); if (i === 2) b += k.t(P(1.15, 2.2, 0)[0], P(1.15, 2.2, 0)[1], W('bed', 'سرير'), { h: '#8fb3c9' }) + k.t(P(6.95, 1.1, 0)[0], P(6.95, 1.1, 0)[1] + 4, W('table', 'طاولة'), { h: '#c49a63' }) + k.t(P(4.4, 2.8, 0)[0], P(4.4, 2.8, 0)[1] + 4, W('rug', 'بساط'), { h: '#e5b97a' });
    /* where the eye is */
    b += k.g(k.p('M-8 0Q0-8 8 0Q0 8-8 0Z', k.white, k.ink, 1.8) + k.c(0, 0, 2.6, k.ink, 0), { x: 336, y: k.lerp(150, 26, t / 2) }); return b;
  } });

  add('thennow', { draw: function (t, k) {
    var i = Math.min(3, Math.round(t)), b = k.bg() + k.r(180, 0, 180, 220, '#e4eef0', 0) + k.l(180, 14, 180, 180, k.ink, 1.4, '3 5') + k.t(90, 206, W('long ago', 'قديمًا'), { h: 0, s: 15 }) + k.t(270, 206, W('now', 'الآن'), { h: 0, s: 15 }), pr = [
      [k.p('M50 122Q90 146 130 122L118 142H62Z', k.clay, k.ink, 2.4) + k.p('M130 124l18-8l-4 14z', k.clay, k.ink, 2) + k.p('M146 112Q136 96 148 80Q160 98 146 112Z', k.sun, k.ink, 1.8), k.c(270, 90, 32, '#ffe9a0', k.ink, 2.4) + k.r(256, 120, 28, 20, k.steel, k.ink, 3) + k.p('M260 100l6-14l4 12l4-12l6 14', 'none', k.red, 2)],
      [[62, 74, 104, 116].map(function (x, n) { return k.l(x, 112, x + (n % 2 ? 3 : -1), 144, k.ink, 9) + k.l(x, 112, x + (n % 2 ? 3 : -1), 144, n % 2 ? '#b98f54' : '#cfa667', 5); }).join('') + k.p('M50 104Q42 110 45 122', 'none', k.ink, 2.4) + k.p('M50 108Q50 95 65 93Q76 90 82 76Q88 66 95 76Q101 91 111 94Q121 99 127 86Q129 70 134 64Q146 57 157 66Q157 73 143 75Q141 94 133 109Q125 121 108 121H64Q51 120 50 108Z', '#cfa667', k.ink, 2.4) + k.p('M135 64l-3-7l7 4', '#cfa667', k.ink, 1.8), k.r(212, 100, 116, 34, k.red, k.ink, 8, 2.4) + k.p('M232 100l14-24h42l18 24z', k.sky, k.ink, 2.4) + k.c(238, 136, 13, k.ink, k.steel, 4) + k.c(304, 136, 13, k.ink, k.steel, 4)],
      [k.p('M56 78h64q8 0 8 8t-8 8v46q0 8-8 8H50q-8 0-8-8t8-8V86q0-8 6-8z', '#f3e2b3', k.ink, 2.4) + k.p('M62 104h46M62 114h40M62 124h46', 'none', k.ink, 1.8) + k.p('M110 130q22-34 34-62q-22 12-34 62z', k.white, k.ink, 1.8), k.r(244, 58, 52, 92, '#2e3d44', k.ink, 9) + k.r(249, 68, 42, 68, k.sky, 0, 2) + k.r(253, 76, 24, 10, k.white, 0, 4) + k.r(262, 92, 25, 10, '#bfe0a8', 0, 4) + k.r(253, 108, 20, 10, k.white, 0, 4)],
      [k.p('M52 104h76v40H52z', k.stone, k.ink, 2.4) + k.p('M60 104V60M120 104V60M52 60h76', 'none', k.wood, 6) + k.l(90, 60, 90, 88, k.ink, 1.8) + k.p('M80 88h20l-3 18H83z', k.wood, k.ink, 2), k.p('M232 78h40q16 0 16 16v8h-16v-6q0-4-6-4h-34z', k.steel, k.ink, 2.4) + k.l(250, 78, 250, 64, k.ink, 3) + k.l(238, 64, 262, 64, k.steel, 7) + k.drop(280, 120, 9) + k.drop(280, 144, 7)]];
    pr.forEach(function (q, n) { var v = Math.max(0, 1 - Math.abs(t - n) * 2); if (v > .02) b += k.g(q[0] + q[1], { o: v }); }); return b;
  } });

  /* a line of time. o: {from, to, ticks, items:[[year, end|null, name]], unit} */
  add('time', { h: 170, draw: function (t, k, o) {
    var x = function (y) { return 24 + (y - o.from) / (o.to - o.from) * 312; }, b = k.bg(null, 170), i = Math.round(t), y0 = 96; b += k.l(16, y0, 344, y0, k.ink, 3) + (o.ticks || []).map(function (v) { return k.l(x(v), y0 - 6, x(v), y0 + 6, k.ink, 2) + k.t(x(v), y0 + 24, String(v), { s: 12 }); }).join('');
    o.items.forEach(function (m, n) { var on = k.on(t, n), hot = i === n, w = m[1] ? Math.max(5, x(m[1]) - x(m[0])) : 0; if (on < .02 && n) return; b += k.g(w ? k.r(x(m[0]), y0 - 13, w, 26, [k.gold, k.blue, k.leaf, k.red, k.violet, k.clay][n % 6], k.ink, 5, 1.6) : k.c(x(m[0]), y0, hot ? 9 : 6, k.red, k.white, 2), { o: hot ? 1 : .5 }); if (hot) { var tx = Math.min(300, Math.max(60, x(m[0]) + w / 2)); b += k.l(x(m[0]) + w / 2, y0 - 14, x(m[0]) + w / 2, 58, k.ink, 1.4) + k.t(tx, 48, m[2], { s: 16 }) + (m[3] ? k.t(tx, 26, m[3], { s: 13, f: k.red }) : ''); } });
    return b + (o.unit ? k.t(180, 156, o.unit, { s: 12 }) : '');
  } });

  add('accord', { draw: function (t, k) {
    var pt = [[92, 58], [268, 58], [296, 146], [44, 146], [180, 186]], b = k.bg('#eadcb8'), a = k.on(t, 1), c = k.on(t, 2), i, hut = function (x, y, f) { return k.g(k.r(-17, -10, 34, 24, f, k.ink, 2) + k.r(-5, 0, 10, 14, k.soil, k.ink, 1, 1.4) + k.l(-21, -10, 21, -10, k.ink, 4), { x: x, y: y }); };
    for (i = 0; i < 9; i++) b += k.g(k.l(0, 0, 2, -24, k.earth, 4) + k.p('M2-24Q-14-30-18-18M2-24Q18-30 22-18M2-24Q-6-38-16-34M2-24Q10-38 20-34', 'none', k.leaf, 4), { x: 20 + (i * 83) % 330, y: 38 + (i * 61) % 170, s: .7, o: .6 });
    pt.forEach(function (p) { b += k.g(k.l(p[0], p[1], 180, 104, k.gold, 5), { o: a }); }); pt.forEach(function (p, n) { b += hut(p[0], p[1], ['#e9d7ae', '#d9b98a', '#e3c7a0', '#cfae7c', '#e9d7ae'][n]) + hut(p[0] + 30, p[1] + 8, '#dcc394'); });
    b += k.g(k.r(134, 76, 92, 56, k.white, k.ink, 4, 2.4) + k.p('M146 92h68M146 104h68M146 116h44', 'none', k.ink, 2) + k.c(208, 120, 8, k.red, k.ink, 1.6), { o: a }); return b + k.g('<rect x="9" y="9" width="342" height="202" rx="44" fill="none" stroke="' + k.red + '" stroke-width="4" stroke-dasharray="10 8"/>', { o: c * .9 });
  } });

  /* al-jabr: what is added to one side is added to the other */
  add('algebra', { draw: function (t, k) {
    var i = Math.round(t), u = k.f(t, .2, 1), v = k.f(t, 1.2, 2), b = k.bg(), tilt = t > 1.05 && t < 1.95 ? 0 : 0, pan = function (x) { return k.p('M' + (x - 58) + ' 120H' + (x + 58) + 'Q' + (x + 50) + ' 142 ' + x + ' 142Q' + (x - 50) + ' 142 ' + (x - 58) + ' 120Z', k.gold, k.ink, 2.4); }, w = function (x, y, f) { return k.r(x - 10, y - 20, 20, 20, f || k.blue, k.ink, 3, 2); };
    b += k.p('M172 200h16l-4-132h-8z', k.wood, k.ink, 2.2) + k.r(136, 198, 88, 10, k.wood, k.ink, 4) + k.l(92, 70, 268, 70, k.ink, 5) + k.c(180, 68, 7, k.gold, k.ink, 2) + k.l(92, 70, 40, 120, k.ink, 1.6) + k.l(92, 70, 144, 120, k.ink, 1.6) + k.l(268, 70, 216, 120, k.ink, 1.6) + k.l(268, 70, 320, 120, k.ink, 1.6) + pan(92) + pan(268);
    b += k.p('M58 120V92Q58 84 66 84H84Q92 84 92 92V120Z', k.red, k.ink, 2.2) + k.t(75, 110, W('x', 'س'), { f: k.white, h: 0, s: 18 }); [0, 1, 2].forEach(function (n) { b += k.g(w(106 + n * 20 - (n === 2 ? 29 : 0), n === 2 ? 100 : 120), { o: 1 - u, y: -u * 40 }); }); for (var n = 0; n < 8; n++) b += k.g(w(232 + (n % 4) * 23, 120 - Math.floor(n / 4) * 20), n > 4 ? { o: 1 - u, y: -u * 40 } : {});
    return b + k.t(180, 36, [W('x + 3 = 8', 'س + 3 = 8'), W('take 3 from each side', 'أزل 3 من كل طرف'), W('x = 5', 'س = 5')][i], { s: 19 });
  } });

  add('witness', { draw: function (t, k, o) {
    var b = k.bg(), c = k.on(t, 1), z = k.on(t, 2), pg = function (x, y, n) { return k.r(x - 30, y - 38, 60, 76, k.white, k.ink, 4, 2.2) + k.p('M' + (x - 20) + ' ' + (y - 22) + 'h40M' + (x - 20) + ' ' + (y - 10) + 'h40M' + (x - 20) + ' ' + (y + 2) + 'h40M' + (x - 20) + ' ' + (y + 14) + 'h26', 'none', k.stone, 2.6) + k.c(x, y + 48, 11, k.gold, k.ink, 2) + k.t(x, y + 53, String(n), { h: 0 }); };
    b += pg(60, 64, 1) + pg(150, 64, 2) + pg(280, 64, 3) + k.g(k.r(66, 170, 78, 34, k.red, k.ink, 8) + k.t(105, 192, W('source A', 'المصدر أ'), { h: 0, f: k.white }) + k.a(64, 126, 92, 166, k.red, 3.4) + k.a(146, 126, 118, 166, k.red, 3.4), { o: c });
    return b + k.g(k.r(241, 170, 78, 34, k.leaf, k.ink, 8) + k.t(280, 192, W('source B', 'المصدر ب'), { h: 0, f: k.white }) + k.a(280, 126, 280, 166, k.leaf, 3.4) + k.t(190, 190, W('and', 'و'), { s: 16 }), { o: z });
  } });

  add('ruler', { draw: function (t, k) {
    var b = k.bg('#eadcb8'), v = k.on(t, 1), w = k.on(t, 2), i; b += k.p('M40 40Q120 12 210 30Q316 22 326 92Q338 176 250 192Q140 210 66 186Q14 130 40 40Z', k.land, k.ink, 2.4) + k.p('M40 118Q120 92 176 128T330 118', 'none', k.deep, 6); var cl = ['#c4513a', '#3f7fb0', '#5f8f3e'];
    for (i = 0; i < 42; i++) { var x = 58 + (i * 47) % 250, y = 48 + (i * 31) % 132, g = x < 140 ? 0 : x < 232 ? 1 : 2; b += k.c(x, y, 5, cl[g], k.white, 1.4); }
    b += k.g(k.l(182, 26, 182, 200, k.ink, 4, '10 6'), { o: v }) + k.g(k.r(160, 14, 20, 180, '#e5c46d', k.ink, 2) + [0, 1, 2, 3, 4, 5, 6, 7, 8].map(function (n) { return k.l(172, 26 + n * 20, 180, 26 + n * 20, k.ink, 1.4); }).join(''), { o: k.at(t, 1), x: -4 }); return b + k.g('<ellipse cx="186" cy="112" rx="50" ry="78" fill="none" stroke="' + cl[1] + '" stroke-width="4"/>', { o: w });
  } });

  /* the walls, the chain across the harbour, and ships drawn over the hill */
  add('horn', { draw: function (t, k) {
    var b = k.bg(k.sea), s = k.on(t, 1), u = k.f(t, 1.1, 2), ship = function (x, y, r) { return k.g(k.p('M-16-3H16Q12 8 0 8Q-12 8-16-3Z', k.wood, k.ink, 1.8) + k.l(0, -3, 0, -20, k.ink, 2) + k.p('M1-20L13-7H1Z', k.white, k.ink, 1.4), { x: x, y: y, r: r || 0 }); };
    b += k.p('M0 60Q60 66 120 92Q190 112 222 146Q214 176 160 188Q80 202 0 196Z', k.land, k.ink, 2.2) + k.p('M0 0H214Q246 40 232 84Q214 96 182 84Q110 60 0 34Z', '#b9cf8f', k.ink, 2.2) + k.p('M360 0H300Q276 60 292 120Q300 180 330 220H360Z', '#b9cf8f', k.ink, 2.2) + k.p('M56 74Q40 130 52 194', 'none', k.ink, 9) + k.p('M56 74Q40 130 52 194', 'none', k.stone, 5, ' stroke-dasharray="9 3"');
    b += k.t(140, 146, W('the city', 'المدينة'), { s: 15, h: k.land }) + k.t(36, 214, W('walls', 'الأسوار'), { h: k.sea }) + k.t(32, 55, W('harbour', 'الميناء'), { h: k.sea, s: 12 }) + k.g(k.l(216, 92, 218, 134, k.ink, 6, '2 6') + k.t(262, 116, W('chain', 'سلسلة'), { f: k.red, h: k.sea }), { o: s });
    b += k.g(k.p('M258 60Q210 12 150 34T108 72', 'none', k.red, 3.4, ' stroke-dasharray="6 5"'), { o: u }); [0, 1, 2].forEach(function (n) { var w = Math.max(0, Math.min(1, u * 1.5 - n * .22)), q = 1 - w, x = q * q * 262 + 2 * q * w * 196 + w * w * (88 + n * 34), y = q * q * (46 + n * 20) + 2 * q * w * 0 + w * w * (68 + n * 13); b += k.g(ship(0, 0), { x: x, y: y, s: 1 - w * .2 }); }); return b;
  } });

  add('steam', { live: true, draw: function (t, k, o, c) {
    c = c || 0; var on = k.on(t, 1), all = k.on(t, 2), a = c * 3.2 * (on > .5 ? 1 : 0), px = 166 + Math.cos(a) * 20 * on, b = k.bg() + k.r(0, 186, 360, 34, '#9a8d7d', 0) + k.l(0, 186, 360, 186, k.ink, 2);
    b += k.r(20, 96, 76, 90, '#8c5c4a', k.ink, 4) + k.p('M38 186v-24q20-18 40 0v24z', '#2f2a28', k.ink, 2) + k.p('M50 184q-8-16 4-24q0 8 6 8q2-8 0-12q16 12 6 28z', '#ec8b3c', 0) + k.r(28, 64, 60, 34, k.steel, k.ink, 12) + k.p('M58 64V44H128V86', 'none', k.ink, 9) + k.p('M58 64V44H128V86', 'none', k.steel, 5) + k.r(114, 86, 96, 38, '#e6ecee', k.ink, 4, 2.6) + k.r(px, 88, 9, 34, k.red, k.ink, 2, 1.6) + k.l(px + 9, 105, 226 + Math.cos(a) * 20 * on, 105, k.ink, 5);
    if (on > .3) for (var i = 0; i < 7; i++) b += k.g(k.c(120 + (i * 13) % Math.max(10, px - 122), 94 + (i * 11) % 24, 3.4, '#a9d0da', 0), { o: on }); var wx = 284, wy = 118, cx = wx + Math.cos(a) * 24, cy = wy + Math.sin(a) * 24, sp = ''; for (i = 0; i < 6; i++) sp += k.l(0, 0, Math.cos(i * 60 * D) * 46, Math.sin(i * 60 * D) * 46, k.wood, 5);
    b += '<circle cx="284" cy="118" r="48" fill="none" stroke="' + k.ink + '" stroke-width="12"/><circle cx="284" cy="118" r="48" fill="none" stroke="' + k.wood + '" stroke-width="7"/>' + k.g(sp, { x: wx, y: wy, r: a / D }) + k.l(226 + Math.cos(a) * 20 * on, 105, cx, cy, k.ink, 6) + k.c(cx, cy, 5, k.gold, k.ink, 1.8) + k.c(wx, wy, 7, k.steel, k.ink, 2);
    return b + k.g([0, 1, 2, 3, 4, 5].map(function (n) { return k.r(150 + n * 30, 194 + (n % 2) * 2, 24, 16, ['#c98a9a', '#e5c46d', '#8fb3c9'][n % 3], k.ink, 2, 1.6); }).join(''), { o: all });
  } });

  add('tax', { live: true, draw: function (t, k, o, c) {
    c = c || 0; var a = k.on(t, 1), z = k.on(t, 2), b = k.bg() + ground(k, 176, '#d9c79c'), i; for (i = 0; i < 4; i++) { b += k.r(14, 24 + i * 38, 40, 26, ['#f0c9a8', '#d8dfe4', '#e9dcb0', '#d9b7a8'][i], k.ink, 1) + k.p('M9 ' + (25 + i * 38) + 'l25-14l25 14z', k.clay, k.ink, 1.8); }
    b += k.p('M136 92L180 62L224 92Z', k.white, k.ink, 2.4) + k.r(140, 92, 80, 10, k.white, k.ink, 0) + [0, 1, 2, 3].map(function (n) { return k.r(148 + n * 19, 102, 9, 48, k.white, k.ink, 0, 1.8); }).join('') + k.r(134, 150, 92, 12, k.white, k.ink, 2) + k.t(180, 200, W('the public purse', 'المال العام'), { h: 0 });
    for (i = 0; i < 4; i++) { var u = (c * .35 + i * .25) % 1; b += k.g(k.c(k.lerp(62, 134, u), k.lerp(38 + i * 38, 112, u), 7, k.gold, k.ink, 1.6), { o: a * (1 - Math.max(0, u - .85) * 6) }); }
    var it = [[W('roads', 'طرق'), 40], [W('schools', 'مدارس'), 84], [W('clinics', 'مستوصفات'), 128]]; it.forEach(function (q, n) { b += k.g(k.a(230, 118, 262, q[1], k.leaf, 3.4) + k.r(264, q[1] - 17, 90, 34, k.white, k.ink, 9) + k.t(309, q[1] + 5, q[0], { h: 0 }), { o: z }); }); return b;
  } });

  add('market', { draw: function (t, k) {
    var i = Math.round(t), n = Math.round(k.key(t, [8, 2, 16])), pr = k.key(t, [.5, .92, .22]), b = k.bg(k.sky) + ground(k, 168, '#d9c79c') + k.r(28, 112, 178, 56, k.wood, k.ink, 3) + k.p('M20 64H214L200 34H34Z', k.red, k.ink, 2.4) + [0, 1, 2].map(function (m) { return k.p('M' + (50 + m * 60) + ' 64L' + (62 + m * 50) + ' 34h20L' + (78 + m * 60) + ' 64Z', k.white, 0); }).join('') + k.l(36, 64, 36, 112, k.ink, 4) + k.l(198, 64, 198, 112, k.ink, 4);
    for (var m = 0; m < n; m++) b += k.g(k.e(0, 0, 9, 6.4, '#7a4a28', k.ink, 1.6) + k.l(-4, -2, 3, -2, '#c49a63', 1.4), { x: 52 + (m % 8) * 18 + (m > 7 ? 5 : 0), y: 105 - Math.floor(m / 8) * 12 }); b += k.r(272, 34, 30, 134, k.white, k.ink, 6) + k.r(275, 165 - 128 * pr, 24, 128 * pr, k.mix(k.leaf, k.red, pr), 0, 4) + k.t(287, 200, W('price', 'السعر'), { h: 0, s: 15 }) + k.t(116, 200, W('dates to sell', 'التمر المعروض'), { h: 0, s: 14 });
    return b + (i ? k.a(330, i === 1 ? 120 : 70, 330, i === 1 ? 70 : 120, i === 1 ? k.red : k.leaf, 6) : '');
  } });

  add('freshwater', { draw: function (t, k) {
    var b = k.bg(), a = k.on(t, 1), z = k.on(t, 2); for (var i = 0; i < 100; i++) { var x = 30 + (i % 20) * 15.8, y = 30 + Math.floor(i / 20) * 32, fr = i >= 97, ice = i === 97 || i === 98; b += k.g(k.drop(0, 0, 9.4, fr ? (ice ? k.mix(k.sun, '#dfeef4', z) : k.sun) : k.deep), { x: x, y: y, o: fr ? 1 : 1 - a * .55, s: fr ? 1 + a * .16 : 1 }); }
    return b + k.g(k.t(330, 188, W('fresh', 'عذب'), { a: 'r', f: k.red, s: 15 }), { o: a * (1 - z) }) + k.g(k.t(330, 188, W('2 are ice, 1 is not', 'اثنتان جليد وواحدة سائلة'), { a: 'r', f: k.red, s: 14 }), { o: z });
  } });

  add('noon', { h: 184, draw: function (t, k) {
    var H = 184, pr = window.Scene.project('world', H), lon = 120 - t * 60, seg = function (c, w) { var a = [], y; for (y = -88; y <= 88; y += 8) a.push(pr(c - w, y)); for (y = 88; y >= -88; y -= 8) a.push(pr(c + w, y)); return 'M' + a.map(function (p) { return Math.round(p[0] * 10) / 10 + ' ' + Math.round(p[1] * 10) / 10; }).join('L') + 'Z'; }, b = '', c;
    for (c = -172.5; c < 180; c += 15) { var d = Math.abs(((c - lon + 540) % 360) - 180); b += '<path d="' + seg(c, 7.6) + '" fill="#0b1d27" opacity="' + (d < 82 ? 0 : d < 97 ? .28 : .56) + '"/>'; }
    var p = pr(lon, 0); b += '<path d="' + seg(lon, 3) + '" fill="' + k.sun + '" opacity=".75"/>' + k.sunny(p[0], 15, 7); [[106.8, -6.2, W('Jakarta', 'جاكرتا')], [39.8, 21.4, W('Makkah', 'مكة')], [3.4, 6.5, W('Lagos', 'لاغوس')], [-74, 40.7, W('New York', 'نيويورك')]].forEach(function (m) { var q = pr(m[0], m[1]); b += k.c(q[0], q[1], 4, k.red, k.white, 1.4) + k.t(q[0], q[1] + 17, m[2], { s: 12, h: k.white }); }); return b;
  }, base: function (k) { return window.Scene.get('map').base(k, {}); } });

  /* latitude, then longitude, then a place where they cross */
  add('address', { draw: function (t, k) {
    var cx = 180, cy = 110, R = 96, lon0 = 22, lat0 = 18, b = k.bg('#12262f') + k.globe(cx, cy, R, lon0, lat0), ln = function (f, n, c, w, o) { var d = '', pen = 0; for (var i = 0; i <= n; i++) { var q = f(i / n), v = k.see(q[0], q[1], lon0, lat0); if (v[2] < 0) { pen = 0; continue; } d += (pen ? 'L' : 'M') + Math.round((cx + v[0] * R) * 10) / 10 + ' ' + Math.round((cy - v[1] * R) * 10) / 10; pen = 1; } return k.p(d, 'none', c, w, ' opacity="' + o + '"'); }, a = k.f(t, .2, 1), i;
    for (i = -60; i <= 60; i += 20) (function (v) { b += ln(function (u) { return [u * 360 - 180, v]; }, 72, k.white, 1.2, .5); })(i); for (i = -180; i < 180; i += 20) (function (v) { b += ln(function (u) { return [v, u * 170 - 85]; }, 40, k.white, 1, .3 + .3 * a); })(i);
    b += ln(function (u) { return [u * 360 - 180, 0]; }, 72, k.sun, 3, 1) + (t > .3 ? ln(function (u) { return [0, u * 170 - 85]; }, 40, k.red, 3, a) : ''); if (t > 1.2) { var z = k.f(t, 1.2, 2), v = k.see(39.8, 21.4, lon0, lat0); b += ln(function (u) { return [u * 39.8, 21.4]; }, 30, k.white, 3.4, z) + ln(function (u) { return [39.8, u * 21.4]; }, 30, k.white, 3.4, z) + k.g(k.c(cx + v[0] * R, cy - v[1] * R, 6.5, k.red, k.white, 2) + k.t(cx + v[0] * R + 10, cy - v[1] * R - 8, W('Makkah: 21° N, 40° E', 'مكة: 21° شمالًا، 40° شرقًا'), { s: 13, h: k.white, a: 'm' }), { o: z }); }
    return b + k.t(40, 116, W('equator', 'خط الاستواء'), { s: 12, f: k.sun, h: '#12262f' }) + k.g(k.t(150, 212, W('0° line', 'خط ٠°'), { s: 12, f: '#ff9d86', h: '#12262f' }), { o: a });
  } });

  /* al-Idrisi put south at the top. The land is the same; the page has turned */
  add('turned', { base: null, draw: function (t, k) { var a = t * 90, m = window.Scene.get('map'), o = { view: [-20, 80, -10, 62] }; if (!this.pic) this.pic = m.base(k, o); return '<g transform="rotate(' + Math.round(a * 10) / 10 + ' 180 110)">' + this.pic.replace('width="360" height="220"', 'x="-80" y="-120" width="520" height="460"') + '</g>' + k.g(k.c(0, 0, 21, k.white, k.ink, 2) + k.g(k.p('M0-16L6 0H-6Z', k.red, k.ink, 1.4) + k.p('M0 16L6 0H-6Z', k.white, k.ink, 1.4), { r: a }) + k.t(Math.sin(a * D) * 31, -Math.cos(a * D) * 31 + 5, W('N', 'ش'), { s: 14 }), { x: 318, y: 50 }) + k.g(k.t(Math.cos((a + 90) * D) * 0 + 180, 24, W('south at the top', 'الجنوب في الأعلى'), { s: 15 }), { o: k.on(t, 2) }); } });

  /* ---------- engineering ---------- */
  add('tower', { draw: function (t, k) {
    var i = Math.round(t), b = k.bg(k.sky) + ground(k, 180, '#d9bd83'), w = k.f(t, 1.1, 2), bk = function (x, y, n, c) { var s = ''; for (var j = 0; j < n; j++) s += k.r(x - n * 13 + j * 26, y - 20, 26, 20, (j + c) % 2 ? '#e0a45c' : '#c97f4a', k.ink, 2, 1.8); return s; }, l = '', r = '', q;
    [4, 3, 3, 2, 2, 1].forEach(function (n, j) { l += bk(0, -j * 20, n, j); }); b += k.g(l, { x: 100, y: 180, r: Math.sin(w * Math.PI) * 2 });
    /* the narrow-footed one leans, then comes down as a heap of the same fifteen bricks */
    var m = 0; [1, 2, 2, 3, 3, 4].forEach(function (n, j) { for (var g = 0; g < n; g++, m++) { var lean = k.f(w, 0, .45) * 26 * D, fall = k.f(w, .4, 1), ox = -n * 13 + g * 26 + 13, oy = -j * 20 - 10, x1 = 262 + ox * Math.cos(lean) - oy * Math.sin(lean), y1 = 180 + ox * Math.sin(lean) + oy * Math.cos(lean), row = m < 6 ? 0 : m < 11 ? 1 : m < 14 ? 2 : 3, col = m - [0, 6, 11, 14][row], x2 = 192 + row * 16 + col * 29 + (row ? (m * 7) % 9 - 4 : 0), y2 = 170 - row * 20 - (row ? 1 : 0), tl = row ? [-9, 6, 12, -5, 8][m % 5] : 0; r += k.g(k.r(-13, -10, 26, 20, (g + j) % 2 ? '#e0a45c' : '#c97f4a', k.ink, 2, 1.8), { x: k.lerp(x1, x2, fall), y: k.lerp(y1, y2, fall), r: k.lerp(lean / D, tl, fall) }); } }); b += r;
    q = k.on(t, 1); return b + k.g(k.c(100, 132, 6, k.red, k.white, 2) + k.l(100, 138, 100, 180, k.red, 2, '4 4') + (w < .1 ? k.c(262, 113, 6, k.red, k.white, 2) + k.l(262, 119, 262, 180, k.red, 2, '4 4') : ''), { o: q }) + k.g(k.a(8, 90, 44, 90, k.ink, 4) + k.a(180, 90, 214, 90, k.ink, 4), { o: k.f(t, 1, 1.3) * (1 - k.f(t, 1.5, 1.9)) });
  } });

  add('fold', { draw: function (t, k) {
    var a = k.f(t, .2, 1), f = k.f(t, 1.1, 2), b = k.bg(k.sky) + ground(k, 188, '#d9bd83') + k.r(20, 96, 44, 92, '#8c5c4a', k.ink, 3) + k.r(296, 96, 44, 92, '#8c5c4a', k.ink, 3), sag = a * 54 * (1 - f), i, d; var y = function (x) { var u = (x - 50) / 260; return 94 + sag * 4 * u * (1 - u); };
    if (f < .15) b += k.p('M50 94Q180 ' + (94 + sag * 2) + ' 310 94', 'none', k.ink, 7) + k.p('M50 94Q180 ' + (94 + sag * 2) + ' 310 94', 'none', k.white, 4); else { d = 'M50 94'; for (i = 1; i <= 26; i++) d += 'L' + (50 + i * 10) + ' ' + (y(50 + i * 10) - (i % 2 ? 15 * f : 0)); b += k.p(d, k.white, k.ink, 2.6); }
    var top = f > .15 ? 78 : y(180) - 4; b += k.g([0, 1, 2, 3].map(function (n) { return k.e(180, top - 4 - n * 7, 15, 5, k.gold, k.ink, 1.6); }).join(''), { o: a }); return b + k.t(180, 210, [W('one flat sheet', 'ورقة مسطّحة'), W('four coins', 'أربع قطع نقدية'), W('the same sheet, folded', 'الورقة نفسها مطويّة')][Math.round(t)], { h: 0, s: 15 });
  } });

  add('cycle', { draw: function (t, k, o) {
    var it = [W('ask', 'اسأل'), W('imagine', 'تخيّل'), W('plan', 'خطّط'), W('build', 'ابنِ'), W('test', 'اختبر'), W('improve', 'حسّن')], b = k.bg(), i = Math.round(t), n; b += '<circle cx="180" cy="112" r="76" fill="none" stroke="' + k.wood + '" stroke-width="10"/>';
    for (n = 0; n < 6; n++) { var a = (-90 + n * 60) * D, x = 180 + Math.cos(a) * 118, y = 112 + Math.sin(a) * 80, on = n === i; b += k.r(x - 40, y - 17, 80, 34, on ? k.sun : k.white, k.ink, 17, on ? 3 : 1.8) + k.t(x, y + 5, it[n], { h: 0, s: on ? 15 : 13 }); } var g = (-90 + t * 60) * D; return b + k.g(k.p('M-10-7L10 0L-10 7Z', k.red, k.ink, 1.6), { x: 180 + Math.cos(g) * 54, y: 112 + Math.sin(g) * 46, r: -90 + t * 60 }) + (i === 5 ? k.t(180, 117, W('then test again', 'ثم اختبر ثانيةً'), { s: 13 }) : '');
  } });

  add('lever', { draw: function (t, k) {
    var L1 = k.key(t, [60, 120, 180]), px = 110, py = 158, F = 60 / L1, an = -7, b = k.bg(k.sky) + ground(k, 184, '#d9bd83') + k.p('M110 150L90 184H130Z', k.stone, k.ink, 2.4), ca = Math.cos(an * D), sa = Math.sin(an * D), ex = px + L1 * ca, ey = py - 8 + L1 * sa * -1 * -1; ey = 150 - L1 * Math.sin(-an * D) * -1 * -1; ey = 150 + L1 * sa;
    b += k.g(k.r(-66, -5, 66 + L1 + 8, 10, k.wood, k.ink, 4) + k.p('M-66-5L-60-42Q-42-54-26-40L-20-5Z', '#8f918b', k.ink, 2.4), { x: 110, y: 148, r: an }) + k.a(ex, ey - 12 - 62 * F, ex, ey - 10, k.red, 3 + 6 * F);
    return b + k.t(ex + (L1 > 150 ? -46 : 40), ey - 22 - 30 * F, W('push', 'ادفع'), { s: 14 }) + k.t(66, 78, W('rock', 'صخرة'), { s: 14 }) + k.l(112, 200, 110 + L1, 200, k.blue, 4) + k.t(112 + L1 / 2, 216, W('arm', 'الذراع'), { h: 0, s: 12 });
  } });

  add('truss', { draw: function (t, k) {
    var s = k.f(t, .1, 1) * (1 - k.f(t, 1.05, 1.5)), g = k.on(t, 2), b = k.bg(k.sky) + ground(k, 186, '#d9bd83'), dx = s * 46, y0 = 180, h = 104, y1 = y0 - h * (1 - s * .12), J = function (x, y) { return k.c(x, y, 7, k.gold, k.ink, 2); }, bar = function (a, c, d, e, f) { return k.l(a, c, d, e, k.ink, 11) + k.l(a, c, d, e, f || k.wood, 7); };
    b += bar(48, y0, 148, y0) + bar(48, y0, 48 + dx, y1) + bar(148, y0, 148 + dx, y1) + bar(48 + dx, y1, 148 + dx, y1) + k.g(bar(48, y0, 148, y0 - h, k.red), { o: g }) + J(48, y0) + J(148, y0) + J(48 + dx, y1) + J(148 + dx, y1) + bar(212, y0, 322, y0) + bar(212, y0, 267, y0 - h) + bar(322, y0, 267, y0 - h) + J(212, y0) + J(322, y0) + J(267, y0 - h);
    return b + k.g(k.a(6, 74, 40, 74, k.red, 5) + k.a(212, 74, 250, 74, k.red, 5), { o: k.f(t, .1, .6) });
  } });

  add('arch', { draw: function (t, k) {
    var a = k.on(t, 1), s = k.on(t, 2), b = k.bg(k.sky) + ground(k, 188, '#d9bd83'), n = 9, i, R = 92, r = 62, cx = 180, cy = 150; b += k.r(62, 150, 40, 38, k.stone, k.ink, 2) + k.r(258, 150, 40, 38, k.stone, k.ink, 2);
    for (i = 0; i < n; i++) { var a0 = (180 - i * 20) * D, a1 = (160 - i * 20) * D, P = function (q, m) { return Math.round((cx + Math.cos(q) * m) * 10) / 10 + ' ' + Math.round((cy - Math.sin(q) * m) * 10) / 10; }, key = i === 4, dr = key ? (1 - k.f(t, .1, .8)) * 62 : 0; b += k.g(k.p('M' + P(a0, r) + 'L' + P(a0, R + 18) + 'L' + P(a1, R + 18) + 'L' + P(a1, r) + 'Z', key ? k.sun : i % 2 ? '#d9c7a0' : '#c9b48a', k.ink, 2.2), { y: -dr }); }
    b += k.g(k.p('M176 52Q104 66 82 146', 'none', k.red, 4) + k.a(84, 130, 80, 150, k.red, 4) + k.p('M184 52Q256 66 278 146', 'none', k.red, 4) + k.a(276, 130, 280, 150, k.red, 4), { o: a }); return b + k.g(k.r(140, 8, 80, 24, '#8f918b', k.ink, 3) + k.a(180, 32, 180, 46, k.red, 5) + k.a(82, 188, 82, 210, k.red, 5) + k.a(278, 188, 278, 210, k.red, 5), { o: s });
  } });

  add('wheel', { draw: function (t, k) {
    var i = t < 1 ? t : t - 1, b = k.bg(k.sky) + ground(k, 172, '#d9bd83'), u = t <= 1 ? k.f(t, .1, 1) : k.f(t, 1.1, 2), w = t > 1.05, x = w ? k.lerp(40, 226, u) : k.lerp(40, 92, u), F = w ? .32 : 1; b += k.box(x, w ? 100 : 114, 74, 58, '#d6a45e');
    if (w) b += [16, 58].map(function (d) { return k.g(k.c(0, 0, 13, k.wood, k.ink, 2.6) + k.l(-10, 0, 10, 0, k.ink, 2) + k.l(0, -10, 0, 10, k.ink, 2) + k.c(0, 0, 3.4, k.steel, k.ink, 1.6), { x: x + d, y: 159, r: x * 4.4 }); }).join(''); else for (var n = 0; n < 7; n++) b += k.l(x + 4 + n * 11, 174, x - 4 + n * 11, 181, k.ink, 2);
    return b + k.a(x + 76, 128, x + 82 + 62 * F, 128, k.red, 3 + 6 * F) + k.t(180, 208, w ? W('rolls: a small pull', 'تتدحرج: سحب خفيف') : W('drags: a big pull', 'يُجرّ: سحب قويّ'), { h: 0, s: 15 });
  } });

  add('pulley', { draw: function (t, k) {
    var i = Math.round(t), n = [1, 2, 4][i], up = 26, b = k.bg() + k.r(0, 0, 360, 16, k.wood, 0) + k.l(0, 16, 360, 16, k.ink, 2.4), wh = function (x, y) { return k.c(x, y, 17, k.steel, k.ink, 2.4) + k.c(x, y, 4, k.ink, 0); }, y = 150 - up, x = 130, W1 = function (yy) { return k.r(x - 30, yy, 60, 44, '#6d7f86', k.ink, 5, 2.4) + k.t(x, yy + 28, W('12 kg', '١٢ كغ'), { h: 0, f: k.white, s: 15 }); };
    if (n === 1) b += k.l(x + 17, 16, x + 17, 32, k.ink, 3) + wh(x + 17, 44) + k.l(x, 44, x, y, k.red, 3.4) + k.p('M' + x + ' 44A17 17 0 0 1 ' + (x + 34) + ' 44', 'none', k.red, 3.4) + k.l(x + 34, 44, x + 34 + 40, 118, k.red, 3.4) + W1(y);
    if (n === 2) b += k.l(x - 17, 16, x - 17, 98, k.red, 3.4) + k.p('M' + (x - 17) + ' 98A17 17 0 0 0 ' + (x + 17) + ' 98', 'none', k.red, 3.4) + wh(x, 98) + k.l(x + 17, 98, x + 17, 46, k.red, 3.4) + k.l(x + 34, 16, x + 34, 34, k.ink, 3) + wh(x + 34, 46) + k.p('M' + (x + 17) + ' 46A17 17 0 0 1 ' + (x + 51) + ' 46', 'none', k.red, 3.4) + k.l(x + 51, 46, x + 74, 118, k.red, 3.4) + k.l(x, 102, x, y + 4, k.ink, 4) + W1(y);
    if (n === 4) b += wh(x - 18, 46) + wh(x + 20, 46) + wh(x - 18, 98) + wh(x + 20, 98) + k.l(x - 18, 16, x - 18, 46, k.ink, 3) + k.l(x + 20, 16, x + 20, 46, k.ink, 3) + [-35, -1, 3, 37].map(function (d) { return k.l(x + d, 46, x + d, 98, k.red, 3.4); }).join('') + k.l(x + 37, 46, x + 74, 118, k.red, 3.4) + k.l(x - 18, 98, x - 18, y + 4, k.ink, 4) + k.l(x + 20, 98, x + 20, y + 4, k.ink, 4) + W1(y);
    var F = 12 / n; b += k.a(x + 74, 118, x + 74 + 10, 122 + 14 + F * 4, k.red, 3 + F * .4); return b + k.t(292, 46, W('you pull', 'تسحب ما يساوي'), { s: 13 }) + k.t(292, 74, W(F + ' kg', F + ' كغ'), { s: 22, f: k.red }) + k.t(292, 122, W('rope to lift 1 m', 'الحبل لرفع متر'), { s: 13 }) + k.t(292, 150, W(n + ' m', n + ' م'), { s: 22, f: k.blue });
  } });

  add('hydraulic', { draw: function (t, k) {
    var u = k.key(t, [0, 1, 1]), big = t > 1.5, q = big ? .36 : 1, b = k.bg() + k.r(0, 192, 360, 28, k.wood, 0), y1 = 78 + u * 50, y2 = 128 - u * 50 * q, w2 = big ? 78 : 40, x2 = 262; b += k.r(70, 84, 40, 90, k.white, 0) + k.r(72, y1 + 16, 36, 156 - y1, k.sea, 0) + k.r(x2 - w2 / 2, 84, w2, 90, k.white, 0) + k.r(x2 - w2 / 2 + 2, y2 + 16, w2 - 4, 156 - y2, k.sea, 0) + k.p('M90 172V186H' + x2 + 'V172', 'none', k.ink, 11) + k.p('M90 170V186H' + x2 + 'V170', 'none', k.sea, 7);
    b += k.p('M70 74V174H110V74', 'none', k.ink, 2.6) + k.p('M' + (x2 - w2 / 2) + ' 74V174H' + (x2 + w2 / 2) + 'V74', 'none', k.ink, 2.6) + k.r(72, y1 + 6, 36, 12, k.red, k.ink, 2) + k.r(85, y1 - 30, 10, 38, k.steel, k.ink, 1) + k.r(74, y1 - 38, 32, 9, k.steel, k.ink, 3) + k.r(x2 - w2 / 2 + 2, y2 + 6, w2 - 4, 12, k.red, k.ink, 2) + k.r(x2 - 5, y2 - 22, 10, 30, k.steel, k.ink, 1) + k.r(x2 - (big ? 34 : 20), y2 - (big ? 58 : 46), big ? 68 : 40, big ? 38 : 26, '#d6a45e', k.ink, 3);
    return b + k.a(90, y1 - 38 - 34, 90, y1 - 42, k.red, big ? 5 : 5) + (u > .3 ? k.a(x2 + w2 / 2 + 20, 128, x2 + w2 / 2 + 20, big ? 84 : 98, k.red, big ? 9 : 5) : '');
  } });

  add('solar', { live: true, draw: function (t, k, o, c) {
    c = c || 0; var i = Math.round(t), a = k.on(t, 1), z = k.on(t, 2), T = k.key(t, [38, 62, 94]), b = k.bg(k.sky) + ground(k, 182, '#d9bd83') + k.sunny(44, 38, 20), n; for (n = 0; n < 3; n++) b += k.l(74 + n * 8, 48 + n * -4, 168 + n * 12, 116, k.sun, 3, '8 6');
    b += k.g(k.p('M100 150Q180 212 262 150L250 146Q180 196 112 146Z', k.steel, k.ink, 2.2) + k.a(120, 150, 160, 128, k.sun, 4) + k.a(244, 150, 204, 128, k.sun, 4), { o: a }) + k.r(152, 108, 60, 44, k.mix('#dfe3e4', '#2b2f33', a), k.ink, 7, 2.4) + k.r(146, 102, 72, 9, k.mix('#dfe3e4', '#2b2f33', a), k.ink, 4) + k.g('<rect x="134" y="84" width="96" height="80" rx="14" fill="#fff" opacity=".4"/>' + k.r(134, 84, 96, 80, 'none', k.white, 14, 3), { o: z });
    if (T > 80) for (n = 0; n < 3; n++) b += k.g(k.p('M' + (164 + n * 18) + ' 96q-6-8 0-15t0-15', 'none', k.white, 3.4), { o: .5 + .4 * Math.sin(c * 3 + n) }); return b + k.r(300, 34, 18, 120, k.white, k.ink, 9) + k.r(303, 150 - T * 1.12, 12, T * 1.12, k.red, 0, 5) + k.c(309, 160, 14, k.red, k.ink, 2.2) + k.t(309, 200, W(Math.round(T) + '°C', Math.round(T) + '°م'), { h: 0, s: 16 });
  } });

  /* ---------- computing: a robot on squares, and the program it is obeying. o: {prog:['F','R','F'], start:[c,r,dir], goal, wall, blocks} ---------- */
  add('robot', { draw: function (t, k, o) {
    var S = 36, gx = 16, gy = 20, cols = 5, rows = 5, b = k.bg(), x, y, p = { x: o.start[0], y: o.start[1], d: o.start[2] }, DX = [0, 1, 0, -1], DY = [-1, 0, 1, 0], steps = o.steps, n = Math.min(steps.length, Math.floor(t + 1e-6)), u = t - n, path = [[p.x, p.y]], i, hit = false;
    for (y = 0; y < rows; y++) for (x = 0; x < cols; x++) b += k.r(gx + x * S, gy + y * S, S, S, (x + y) % 2 ? '#efe2c2' : '#e4d3a8', '#b9a067', 0, 1); (o.wall || []).forEach(function (w) { b += k.r(gx + w[0] * S + 1, gy + w[1] * S + 1, S - 2, S - 2, '#a3694f', k.ink, 2) + k.p('M' + (gx + w[0] * S + 1) + ' ' + (gy + w[1] * S + 12) + 'h34m-34 12h34m-24-23v11m12 1v11m-8 1v10', 'none', '#e9d2c0', 1.4); }); if (o.goal) b += k.g(k.p('M0 14V-14L18-7L0 0', k.leaf, k.ink, 2), { x: gx + o.goal[0] * S + 12, y: gy + o.goal[1] * S + 18 });
    var walk = function (s, f) { if (s === 'R') p.d += f; else if (s === 'L') p.d -= f; else { var dd = ((Math.round(p.d) % 4) + 4) % 4, nx = p.x + DX[dd] * f, ny = p.y + DY[dd] * f; if ((o.wall || []).some(function (w) { return Math.abs(w[0] - (p.x + DX[dd])) < .1 && Math.abs(w[1] - (p.y + DY[dd])) < .1; })) { hit = true; nx = p.x + DX[dd] * Math.min(f, .18); ny = p.y + DY[dd] * Math.min(f, .18); } p.x = nx; p.y = ny; path.push([p.x, p.y]); } };
    for (i = 0; i < n; i++) walk(steps[i], 1); if (u > .001 && steps[n]) walk(steps[n], k.f(u, 0, 1)); b += k.p('M' + path.map(function (q) { return (gx + q[0] * S + 18) + ' ' + (gy + q[1] * S + 18); }).join('L'), 'none', k.blue, 3.4, ' stroke-dasharray="5 5"');
    b += k.g(k.r(-12, -11, 24, 24, k.steel, k.ink, 6, 2.2) + k.p('M0-17L7-9H-7Z', k.red, k.ink, 1.6) + k.r(-15, -6, 4, 14, k.ink, 0, 2) + k.r(11, -6, 4, 14, k.ink, 0, 2) + k.c(0, 3, 4, k.sun, k.ink, 1.4), { x: gx + p.x * S + 18, y: gy + p.y * S + 18, r: p.d * 90 }); if (hit) b += k.t(gx + p.x * S + 18, gy + p.y * S - 4, W('bump!', 'اصطدام!'), { f: k.red, s: 14 });
    var nm = { F: W('forward', 'للأمام'), R: W('turn right', 'يمينًا'), L: W('turn left', 'يسارًا') }, list = o.show || steps.map(function (s) { return [s]; }), cur = Math.round(t) - 1; if (o.loop) b += k.r(212, 26, 132, 60, '#cfe0ec', k.ink, 10) + k.t(278, 46, W('repeat ' + o.loop + ' times', 'كرّر ' + o.loop + ' مرّات'), { h: 0, s: 13 }) + k.r(226, 54, 110, 24, k.sun, k.ink, 7) + k.t(281, 71, nm.F, { h: 0 }) + k.t(278, 122, String(Math.min(o.loop, Math.max(0, cur + 1))), { s: 34, f: k.red });
    else steps.forEach(function (s, j) { var yy = 20 + j * 27; b += k.r(212, yy, 132, 23, j === o.bad ? '#f3c9bd' : j === cur ? k.sun : k.white, j === cur ? k.ink : k.stone, 7, j === cur ? 2.6 : 1.4) + k.t(278, yy + 16, nm[s], { h: 0, s: 13 }); }); return b;
  } });

  add('learn', { draw: function (t, k) {
    var i = Math.round(t), b = k.bg() + k.frame(20, 16, 222, 176), A1 = [[52, 60], [70, 96], [92, 50], [60, 134], [104, 82], [84, 120], [46, 90], [120, 56], [96, 146], [72, 38]], B1 = [[180, 150], [202, 110], [168, 172], [214, 150], [150, 164], [190, 78], [220, 90], [172, 120], [212, 48], [146, 178]], n = Math.round(k.key(t, [2, 5, 10, 10])), j; var ln = k.key(t, [.0, .5, 1, 1]);
    for (j = 0; j < n; j++) b += k.c(A1[j][0], A1[j][1], 7, k.leaf, k.ink, 1.6) + k.g(k.r(-7, -7, 14, 14, '#e0913f', k.ink, 2, 1.6), { x: B1[j][0], y: B1[j][1] }); b += k.l(k.lerp(60, 156, ln), 18, k.lerp(200, 104, ln) + 6, 190, k.red, 3.6, '9 6'); var z = k.on(t, 3); b += k.g(k.c(100, 108, 13, k.sun, k.ink, 2.4) + k.t(100, 113, W('?', '؟'), { h: 0, s: 15 }) + k.a(112, 118, 268, 160, k.ink, 2.4) + k.t(300, 166, W('green', 'خضراء'), { s: 14, f: k.leaf }), { o: z });
    return b + k.t(300, 58, String(n * 2), { s: 34, f: k.red }) + k.t(300, 80, W('examples', 'مثالًا'), { s: 13 });
  } });

  /* ---------- maths ---------- */
  add('equal', { draw: function (t, k) {
    var i = Math.round(t), cuts = [k.key(t, [.68, .5, .5]), 0], b = k.bg(), x = 50, y = 46, w = 260, h = 96, s = k.on(t, 2); b += k.r(x, y, w, h, '#e5b97a', k.ink, 12, 2.6) + k.r(x + 8, y + 8, w - 16, h - 16, '#f3dca8', 0, 8); for (var n = 0; n < 9; n++) b += k.c(x + 24 + n * 26.5, y + 26 + (n % 3) * 20, 4, '#a8641f', 0);
    var cx = x + w * cuts[0]; b += k.g(k.r(x + 3, y + 3, cx - x - 4, h - 6, k.sun, 0, 9), { o: .45 * (1 - s) }) + k.l(cx, y - 14, cx, y + h + 14, k.red, 4, '8 5') + k.g(k.l(x, y + h / 2, x + w, y + h / 2, k.red, 4, '8 5'), { o: s }); return b + k.t(180, 192, [W('two parts, not halves', 'جزآن، لكن ليسا نصفين'), W('two halves', 'نصفان'), W('four quarters', 'أربعة أرباع')][i], { s: 17 });
  } });
  /* strips of one whole. o: {rows:[[shaded, parts, colour?]], line} each row arrives with its caption */
  add('strips', { h: function (o) { return 34 + o.rows.length * 44 + (o.line ? 34 : 0); }, draw: function (t, k, o) {
    var H = this.h(o), b = k.bg(null, H), x = 24, w = 266; o.rows.forEach(function (r, n) { var on = k.on(t, r[3] != null ? r[3] : n), y = 18 + n * 44, i; if (on < .02) return; var s = ''; for (i = 0; i < r[1]; i++) s += k.r(x + i * w / r[1], y, w / r[1], 32, i < r[0] ? (r[2] || k.sun) : i < r[0] + (r[4] || 0) ? '#8fb3c9' : k.white, k.ink, 0, 2); b += k.g(s + frac(k, 320, y + 16, r[0] + (r[4] || 0), r[1]), { o: on }); });
    if (o.mark != null) { var u = k.on(t, o.rows.length - 1); b += k.g(k.l(x + w * o.mark, 8, x + w * o.mark, 18 + o.rows.length * 44, k.red, 3, '6 5'), { o: u }); } return b;
  } });
  function frac(k, x, y, a, c) { return k.t(x, y - 4, String(a), { h: 0, s: 16 }) + k.l(x - 13, y + 1, x + 13, y + 1, k.ink, 2.2) + k.t(x, y + 17, String(c), { h: 0, s: 16 }); }

  /* a hill, and the same hill on a map */
  add('contour', { h: 236, draw: function (t, k) {
    var b = k.bg(k.sky, 236), i = Math.round(t), P = 'M20 118Q70 112 100 74Q118 40 142 28Q160 24 186 48Q240 96 340 118Z', lv = [118, 95, 72, 49], xs = [[20, 340], [86, 251], [104, 208], [121, 187]], a = k.on(t, 1), z = k.on(t, 2); b += k.r(0, 118, 360, 118, k.paper, 0) + k.p(P, '#a3b07a', k.ink, 2.4) + k.l(0, 118, 360, 118, k.ink, 1.6);
    lv.forEach(function (y, n) { b += k.g(k.l(xs[n][0], y, xs[n][1], y, k.red, 2.2) + k.t(12, y - 3, String(n * 10), { s: 12, a: 'l' }) + [0, 1].map(function (m) { return k.l(xs[n][m], y, xs[n][m], 178, k.red, 1, '2 4'); }).join(''), { o: a * (n ? 1 : .4) }); });
    b += k.g(xs.map(function (q, n) { return k.e((q[0] + q[1]) / 2, 180, (q[1] - q[0]) / 2, [48, 32, 20, 10][n], n ? 'none' : '#e6ecc9', '#a5713f', 2.2); }).join('') + k.t(62, 184, W('steep', 'حادّ'), { f: k.red, s: 14 }) + k.t(292, 184, W('gentle', 'خفيف'), { s: 14 }), { o: z }); return b;
  } });

  /* a journey on paper and on the ground */
  add('mapscale', { draw: function (t, k) {
    var b = k.bg('#e9dfc9') + k.r(24, 18, 312, 128, k.white, k.ink, 4, 2.4) + k.p('M24 96Q110 60 190 104T336 84V146H24Z', k.sea, 0) + k.p('M60 58Q120 34 180 62T300 48', 'none', k.stone, 1.4), u = k.key(t, [0, 1, 1]), x0 = 70, cm = 40, i; b += k.l(x0, 66, x0 + 5 * cm, 66, k.red, 4) + k.c(x0, 66, 6, k.red, k.white, 2) + k.c(x0 + 5 * cm, 66, 6, k.red, k.white, 2) + k.t(x0, 52, W('home', 'البيت'), { h: k.white }) + k.t(x0 + 5 * cm, 52, W('the sea', 'البحر'), { h: k.white });
    b += k.g(k.r(x0 - 14, k.lerp(150, 76, u), 5 * cm + 28, 24, '#e5c46d', k.ink, 2) + [0, 1, 2, 3, 4, 5].map(function (n) { return k.l(x0 + n * cm, k.lerp(150, 76, u), x0 + n * cm, k.lerp(150, 76, u) + 9, k.ink, 2) + k.t(x0 + n * cm, k.lerp(150, 76, u) + 21, String(n), { h: 0, s: 12 }); }).join(''), { o: k.f(t, .1, .5) }); for (i = 0; i < 5; i++) b += k.g(k.r(x0 + i * cm, 166, cm, 16, i % 2 ? k.white : k.ink, k.ink, 0) + k.t(x0 + (i + 1) * cm, 202, W((i + 1) * 2 + ' km', (i + 1) * 2 + ' كم'), { h: 0, s: 12 }), { o: k.f(t, 1 + i * .16, 1.2 + i * .16) }); return b;
  } });
})();
