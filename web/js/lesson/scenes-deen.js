/* Moving pictures for the deen lessons. See scene.js.
   Objects and places only: doors, dishes, water, garments, coins, lamps, roads. No person, no face, nothing of the unseen, no verse
   and no duʿāʾ. The only religious words shown are the short greetings the lessons already use. */
(function () {
  'use strict';
  /* every name here begins with dn-, so it cannot meet a picture from another subject */
  var add = function (id, spec) { window.Scene.add('dn-' + id, spec); }, A = window.A, D = Math.PI / 180;
  var W = function (en, ar) { return [en, ar]; };
  var SALAM = W('As-salāmu ʿalaykum', 'السلام عليكم'), BISM = W('Bismillāh', 'بسم الله'), HAMD = W('Al-ḥamdu lillāh', 'الحمد لله');
  var SAND = '#e3cf9f', WALL = '#ecd9ae', DARK = '#16303d', GREEN = '#7fa15a';

  /* ---------- objects ---------- */
  function ground(k, y, c) { return k.r(0, y, 360, 240 - y, c || k.grass, 0) + k.l(0, y, 360, y, k.ink, 2); }
  /* evening and night colours laid on plain: the kit would take a warm wide band for planks of wood */
  function sky(c, h) { return '<rect width="360" height="' + (h || 224) + '" fill="url(#ms-' + c.slice(1) + ')"/>'; }
  function wall(c) { return '<rect width="360" height="224" fill="url(#mw-' + c.slice(1) + ')"/>'; }
  function wrap(s, n) { var o = [], l = ''; s.split(' ').forEach(function (w) { if (l && (l + ' ' + w).length > n) { o.push(l); l = w; } else l = l ? l + ' ' + w : w; }); if (l) o.push(l); return o; }
  /* words spoken: a card with a small tail at x + tx */
  function say(k, x, y, t, o) {
    o = o || {}; var s = Array.isArray(t) ? A.L(t) : t, z = o.s || 14, ln = wrap(s, o.n || 22), w = Math.max.apply(null, ln.map(function (q) { return q.length; })) * z * (A.ar() ? .47 : .54) + 22, h = ln.length * (z + 4) + 12, tx = Math.max(18 - w / 2, Math.min(w / 2 - 18, o.tx || 0));
    return k.g(k.p('M' + (tx - 7) + ' ' + (h / 2 - 1) + 'L' + tx + ' ' + (h / 2 + 11) + 'L' + (tx + 7) + ' ' + (h / 2 - 1), o.f || k.white, k.ink, 2) + k.r(-w / 2, -h / 2, w, h, o.f || k.white, k.ink, 9, 2) + k.r(tx - 6, h / 2 - 4, 12, 4, o.f || k.white, 0) + ln.map(function (q, i) { return k.t(0, -h / 2 + 5 + (i + 1) * (z + 4) - 4 + 1, q, { s: z, h: 0 }); }).join(''), { x: x, y: y, o: o.o, s: o.z });
  }
  function tick(k, x, y, s) { return k.g(k.c(0, 0, 11, k.leaf, k.white, 2) + k.p('M-5 0L-1 4L6-4', 'none', k.white, 3), { x: x, y: y, s: s || 1 }); }
  function cross(k, x, y, s) { return k.g(k.c(0, 0, 11, k.red, k.white, 2) + k.p('M-4-4L4 4M4-4L-4 4', 'none', k.white, 3), { x: x, y: y, s: s || 1 }); }
  function crescent(k, x, y, r, f) { return k.p('M' + (x + r * .35) + ' ' + (y - r) + 'A' + r + ' ' + r + ' 0 1 0 ' + (x + r * .35) + ' ' + (y + r) + 'A' + r * 1.15 + ' ' + r * 1.15 + ' 0 0 1 ' + (x + r * .35) + ' ' + (y - r) + 'Z', f || '#f4e3b0', 0); }
  function stars(k, o) { var b = ''; for (var i = 0; i < 16; i++) b += k.c((i * 97 + 23) % 356, (i * 41 + 11) % 92, i % 3 ? 1.2 : 2, '#f7edc8', 0); return k.g(b, { o: o == null ? 1 : o }); }
  function masjid(k, x, y, s, lit) { return k.g(k.r(50, -96, 13, 96, '#f2ead6', k.ink, 1) + k.p('M47-96H66L56.5-114Z', k.leaf, k.ink, 2) + k.p('M-30-40Q-34-72 0-82Q34-72 30-40Z', k.leaf, k.ink, 2.2) + k.l(0, -82, 0, -92, k.gold, 3) + k.r(-44, -42, 88, 42, '#f2ead6', k.ink, 2) + k.p('M-11 0V-18Q-11-30 0-34Q11-30 11-18V0Z', lit ? k.sun : '#7b5236', k.ink, 1.8) + k.p('M-34-12V-22Q-28-31-22-22V-12ZM22-12V-22Q28-31 34-22V-12Z', lit ? k.sun : k.sky, k.ink, 1.6), { x: x, y: y, s: s || 1 }); }
  function house(k, x, y, s, wall, lit, open) { return k.g(k.r(-34, -46, 68, 46, wall || WALL, k.ink, 2) + k.r(-39, -52, 78, 8, k.clay, k.ink, 2, 1.8) + (open ? k.r(-10, -28, 20, 28, k.sun, k.ink, 1, 1.8) + k.p('M-10-28L-19-23V4L-10 0Z', '#8a5a3a', k.ink, 1.8) : k.r(-10, -28, 20, 28, '#8a5a3a', k.ink, 1, 1.8) + k.c(5, -13, 1.6, k.gold, 0)) + k.r(17, -34, 11, 12, lit ? k.sun : k.sky, k.ink, 1, 1.6) + k.r(-28, -34, 11, 12, lit ? k.sun : k.sky, k.ink, 1, 1.6), { x: x, y: y, s: s || 1 }); }
  function palm(k, x, y, s) { return k.g(k.p('M-4 0Q1-34-1-66H6Q8-34 5 0Z', k.earth, k.ink, 1.8) + k.p('M2-66Q-18-84-36-64Q-16-70 2-62ZM2-66Q22-84 40-64Q20-70 2-62ZM2-66Q-10-96-30-90Q-12-84 0-64ZM2-66Q14-96 34-90Q16-84 4-64ZM2-66Q0-92 4-98Q10-84 5-64Z', k.leaf, k.ink, 1.6), { x: x, y: y, s: s || 1 }); }
  function kaabah(k, x, y, s) { return k.g(k.p('M-34-62L12-70L40-60V-4L12 6L-34-2Z', '#22272a', k.ink, 2) + k.l(12, -70, 12, 6, '#3c4448', 1.6) + k.p('M-34-46L12-52L40-43V-36L12-44L-34-38Z', k.gold, 0) + k.p('M-6-2V-30L4-31V0Z', '#d9ac4a', k.ink, 1.2), { x: x, y: y, s: s || 1 }); }
  function lamp(k, x, y, s, on) { return k.g((on > .02 ? k.g(k.c(0, 0, 34, k.sun, 0), { o: .32 * on }) : '') + k.l(0, -34, 0, -24, k.ink, 2) + k.p('M-9-22H9L13-14H-13Z', k.gold, k.ink, 1.8) + k.p('M-13-14H13L10 16H-10Z', k.mix('#c9d6d4', '#ffe49a', on), k.ink, 1.8) + k.r(-12, 16, 24, 6, k.gold, k.ink, 2, 1.8) + (on > .05 ? k.p('M0-6Q8 4 0 12Q-8 4 0-6Z', '#ec8b3c', 0) : ''), { x: x, y: y, s: s || 1 }); }
  function mat(k, x, y, w, h, f, r) { return k.g(k.r(-w / 2, -h / 2, w, h, f || '#a94f45', k.ink, 2, 1.8) + k.p('M' + -w * .3 + ' ' + h * .36 + 'V' + -h * .12 + 'Q' + -w * .3 + ' ' + -h * .3 + ' 0 ' + -h * .4 + 'Q' + w * .3 + ' ' + -h * .3 + ' ' + w * .3 + ' ' + -h * .12 + 'V' + h * .36 + 'Z', '#eccb86', k.ink, 1), { x: x, y: y, r: r }); }
  function tap(k, x, y, s, u) { return k.g(k.p('M-44-26H-8Q14-26 14-4V4H0V-2Q0-12-10-12H-44Z', k.steel, k.ink, 2.2) + k.r(-26, -40, 8, 14, k.steel, k.ink, 2, 1.8) + k.l(-34, -41, -10, -41, '#7e8a8d', 5) + (u > .02 ? k.r(3, 5, 8, 90 * u, '#8cc6d8', 0, 3) : ''), { x: x, y: y, s: s || 1 }); }
  function garment(k, x, y, s, f) { return k.g(k.p('M0-58Q0-68 7-66', 'none', k.ink, 2.4) + k.p('M-26-46Q0-60 26-46', 'none', k.wood, 5) + k.p('M-12-50Q0-42 12-50L30-42L50-4L36 4L26-14L30 62H-30L-26-14L-36 4L-50-4L-30-42Z', f || k.white, k.ink, 2.2) + k.l(0, -45, 0, -12, k.stone, 1.6) + k.c(0, -34, 1.6, k.ink, 0) + k.c(0, -24, 1.6, k.ink, 0), { x: x, y: y, s: s || 1 }); }
  function bird(k, x, y, s, f, flip) { return k.g(k.p('M-14 0Q-10-13 4-11Q10-16 15-10L21-8L15-6Q13 6 0 7Q-10 7-22 12Q-18 4-14 0Z', f || '#a8743f', k.ink, 1.8) + k.p('M-8-2Q0-8 7-1Q0 6-8-2Z', k.mix(f || '#a8743f', '#000000', .18), k.ink, 1.2) + k.l(-2, 7, -2, 13, k.ink, 1.6) + k.l(4, 6, 4, 13, k.ink, 1.6), { x: x, y: y, sx: (flip ? -1 : 1) * (s || 1), sy: s || 1 }); }
  function date(k, x, y, s) { return k.g(k.e(0, 0, 13, 8, '#7a4a28', k.ink, 1.8) + k.p('M-7-3Q0-6 7-2', 'none', '#c49a63', 1.8), { x: x, y: y, s: s || 1 }); }
  function loaf(k, x, y, s) { return k.g(k.e(0, 0, 24, 11, '#d9a05a', k.ink, 2) + k.p('M-12-4l5 6M-2-6l4 8M9-6l3 6', 'none', '#a8713a', 2), { x: x, y: y, s: s || 1 }); }
  function cup(k, x, y, s, f) { return k.g(k.p('M13-18Q30-18 26-4Q22 6 10 6', 'none', k.mix(f || k.blue, '#2b1a1c', .45), 5.4) + k.p('M13-18Q30-18 26-4Q22 6 10 6', 'none', f || k.blue, 3) + k.p('M-16-24H16L12 16H-12Z', f || k.blue, k.ink, 2.2) + k.e(0, -24, 16, 4, k.white, k.ink, 1.8), { x: x, y: y, s: s || 1 }); }
  function kettle(k, x, y, h, c) {
    var r = Math.sin(c * 26) * 2.6 * h, b = '', i; for (i = 0; i < 6; i++) { var u = (c * .5 + i / 6) % 1; b += k.g(k.c(x + 62 + u * 34 + Math.sin(i * 2 + c) * 5, y - 58 - u * 70, 6 + u * 13, '#d5e2e4', 0), { o: h * (1 - u) }); }
    b += k.r(x - 60, y + 6, 120, 12, '#5a6163', k.ink, 3); for (i = 0; i < 5; i++) b += k.g(k.p('M0 0Q-9-10-3-20Q0-12 3-26Q12-12 6 0Z', k.mix('#6f9fc0', '#ec7a35', h), 0), { x: x - 40 + i * 20, y: y + 6, s: .25 + .75 * h });
    return b + k.p('M' + (x + 38) + ' ' + (y - 30) + 'L' + (x + 64) + ' ' + (y - 54) + 'L' + (x + 68) + ' ' + (y - 46) + 'L' + (x + 44) + ' ' + (y - 10) + 'Z', k.steel, k.ink, 2) + k.p('M' + (x - 34) + ' ' + (y - 50) + 'Q' + x + ' ' + (y - 96) + ' ' + (x + 34) + ' ' + (y - 50), 'none', k.ink, 6) + k.p('M' + (x - 34) + ' ' + (y - 52) + 'H' + (x + 34) + 'Q' + (x + 52) + ' ' + (y - 26) + ' ' + (x + 44) + ' ' + y + 'H' + (x - 44) + 'Q' + (x - 52) + ' ' + (y - 26) + ' ' + (x - 34) + ' ' + (y - 52) + 'Z', k.steel, k.ink, 2.4) + k.g(k.p('M' + (x - 34) + ' ' + (y - 52) + 'H' + (x + 34) + 'Q' + (x + 52) + ' ' + (y - 26) + ' ' + (x + 44) + ' ' + y + 'H' + (x - 44) + 'Q' + (x - 52) + ' ' + (y - 26) + ' ' + (x - 34) + ' ' + (y - 52) + 'Z', '#d9767c', 0), { o: h * .55 }) + k.g(k.p('M-26 0Q0-14 26 0Z', k.steel, k.ink, 2.2) + k.c(0, -10, 4, k.ink, 0), { x: x, y: y - 52 - 5 * h + r, r: r * 1.6 });
  }
  /* a bare footprint */
  function foot(k, x, y, f, right, z) { return k.g(k.p('M-7 27Q-12 12-10-3Q-8-15 1-15Q11-13 10-1Q7 10 8 26Q1 34-7 27Z', f, k.ink, 1.6) + [[-7, -21, 4.6], [0, -23, 3.4], [5.4, -21, 3], [9.6, -17.4, 2.7], [12.6, -13, 2.4]].map(function (c) { return k.e(c[0], c[1], c[2], c[2] * 1.15, f, k.ink, 1.2); }).join(''), { x: x, y: y, sx: (right ? 1 : -1) * (z || 1), sy: z || 1 }); }
  function sofa(k, y) { return k.r(0, 0, 360, y, '#efe3c8', 0) + ground(k, y, '#cdb183'); }

  /* ---------- manners ---------- */
  add('pillars', { draw: function (t, k, o) {
    var n = 5, b = k.bg(k.sky) + ground(k, 176, SAND), i, r = k.f(t, 4.05, 5); b += k.r(24, 170, 312, 12, k.stone, k.ink, 2);
    for (i = 0; i < n; i++) { var u = i ? k.f(t, i - .85, i) : 1, x = 56 + i * 62, h = 92 * u; if (A.ar()) x = 360 - x; if (u < .02) continue; b += k.r(x - 12, 168 - h, 24, h, '#f2ead6', k.ink, 1) + (u > .8 ? k.l(x - 4, 164, x - 4, 176 - h, k.stone, 1.6) + k.l(x + 4, 164, x + 4, 176 - h, k.stone, 1.6) : '') + k.r(x - 18, 164 - h, 36, 8, k.gold, k.ink, 2, 1.8) + k.g(k.t(x, 200, o.n[i], { s: 13, h: SAND }), { o: u }); }
    return b + k.g(k.r(24, 58, 312, 14, '#e9dcb0', k.ink, 2) + k.p('M30 58Q180-14 330 58Z', k.leaf, k.ink, 2.4), { y: -46 * (1 - r), o: r });
  } });

  /* a greeting crosses the street and doors open to it. o.all: every door, known or not */
  add('salam', { draw: function (t, k, o) {
    var ar = A.ar(), u = k.f(t, .15, 1), op = t > 1.35, all = k.on(t, 2), b = k.bg(k.sky) + ground(k, 168, '#c9b48a'), X = function (x) { return ar ? 360 - x : x; };
    b += k.r(0, 182, 360, 24, '#d9c79c', 0) + (o.all ? k.g(house(k, 180, 168, .8, '#d9b7a8', all > .5, all > .5), {}) : k.plant(180, 168, .8, { nofl: 1, h: 60 })) + house(k, X(62), 168, 1.25, WALL, true, true) + house(k, X(298), 168, 1.25, '#d8dfe4', op, op);
    b += say(k, X(k.lerp(86, 226, u)), 60 - Math.sin(u * Math.PI) * 16 - all * (o.all ? 22 : 0), SALAM, { tx: X(k.lerp(60, 292, u)) - X(k.lerp(86, 226, u)) });
    return b + (o.all && all > .1 ? k.g(say(k, 180, 94, SALAM, { s: 12, f: '#fff3cf' }), { o: all }) : '');
  } });

  /* a shared dish seen from above. o.food how much is left at each stop, o.near / o.right / o.say when things appear */
  add('meal', { draw: function (t, k, o) {
    var cx = 168, cy = 112, R = 72, i = Math.round(t), b = k.bg('#c49a63') + [0, 1, 2, 3, 4].map(function (n) { return k.l(0, 44 * n + 8, 360, 44 * n + 8, '#b58a54', 1.6); }).join(''), nr = o.near == null ? 0 : k.on(t, o.near), rt = o.right == null ? 0 : k.on(t, o.right), fd = k.key(t, o.food);
    b += k.c(cx, cy, R + 14, k.white, k.ink, 2.4) + k.c(cx, cy, R, '#f6ecd3', k.stone, 1.6);
    for (var n = 0; n < 42; n++) { var a = n * 137.5 * D, r = 8 + Math.sqrt(n) * 9.1, x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r, me = y > cy + 14 && Math.abs(x - cx) < (y - cy) * .95; if ((o.near != null ? me : 1) && (n * 29 % 42) / 42 >= fd) continue; b += k.e(x, y, 7, 4.6, ['#e8d59a', '#d9a95c', '#8fae62'][n % 3], k.ink, 1); }
    b += k.g(k.p('M' + cx + ' ' + (cy + 4) + 'L' + (cx - 54) + ' ' + (cy + 62) + 'Q' + cx + ' ' + (cy + 100) + ' ' + (cx + 54) + ' ' + (cy + 62) + 'Z', k.sun, 0), { o: nr * .28 }) + k.g(k.p('M' + cx + ' ' + (cy + 4) + 'L' + (cx - 54) + ' ' + (cy + 62) + 'M' + cx + ' ' + (cy + 4) + 'L' + (cx + 54) + ' ' + (cy + 62), 'none', k.red, 3, ' stroke-dasharray="6 5"') + k.a(cx, 214, cx, 176, k.red, 4), { o: nr });
    b += k.g(k.g(k.c(0, 0, 25, k.sun, 0), { o: .5 * rt }) + k.e(0, -22, 9, 13, k.steel, k.ink, 2) + k.l(0, -9, 0, 36, '#7e8a8d', 6) + k.l(-.6, -9, -.6, 36, k.steel, 4), { x: 288, y: 118 }) + k.g(k.t(288, 184, W('right', 'اليمين'), { s: 14, h: '#c49a63' }), { o: rt });
    b += k.c(44, 70, 22, k.blue, k.ink, 2.2) + k.c(44, 70, 16, '#b9dbe6', 0);
    var s = o.say && o.say[i]; return b + (s ? say(k, 180, 28, s, { s: 15, tx: -20 }) : '');
  } });

  /* a broken cup, or a spilled one, and what can be done about it */
  add('cup', { draw: function (t, k, o) {
    var f = k.f(t, .1, .9), sw = k.f(t, 2.05, 2.9), spill = o.spill, i, b = sofa(k, 176) + k.r(20, 104, 200, 12, k.wood, k.ink, 3) + k.r(40, 116, 11, 60, k.wood, k.ink, 0) + k.r(188, 116, 11, 60, k.wood, k.ink, 0) + k.r(270, 40, 58, 70, k.sky, 0, 3) + k.glass('M270 40H328V110H270Z', 2.4) + k.l(299, 40, 299, 110, k.ink, 2);
    if (spill) { b += k.g(k.p('M-34 0Q-20-7 0-5Q34-9 52 0Q30 7 0 5Q-26 7-34 0Z', '#8a5a3a', 0), { x: 126, y: 104, sx: Math.max(.01, f * (1 - sw)), sy: 1 }) + k.g(cup(k, 0, 0, 1), { x: 96, y: 90 + 6 * f - 6 * sw, r: 84 * f * (1 - sw) }) + k.g(k.p('M-22-8Q0-16 24-8L28 8Q0 2-26 8Z', '#f0c9a8', k.ink, 2), { x: k.lerp(176, 118, k.f(t, 1.2, 2.4)), y: 96, o: k.on(t, 2) }); return b + (t > 1.3 ? say(k, 260, 150, W('Let me help', 'دعني أساعدك'), { o: k.f(t, 1.3, 2) }) : ''); }
    if (f < .98) b += k.g(cup(k, 0, 0, 1), { x: k.lerp(150, 246, f), y: k.lerp(88, 160, f * f), r: f * 118 }); else for (i = 0; i < 7; i++) b += k.g(k.p('M-9 6L-4-9L9-3L6 8Z', i % 2 ? k.blue : '#6fa3c7', k.ink, 1.8), { x: k.lerp(214 + i * 14, 274 + (i % 3) * 8, sw), y: k.lerp(182 + (i * 7) % 18, 190 - (i % 2) * 5, sw), r: i * 53 });
    b += k.g(k.p('M250 200H306L298 178H258Z', k.gold, k.ink, 2.2) + k.l(302, 190, 332, 176, '#6b4a33', 6), { o: k.on(t, 2) }) + k.g(k.l(0, 0, 0, -84, k.wood, 6) + k.p('M-14 0H14L20 22H-20Z', '#d9b45c', k.ink, 2), { x: k.lerp(196, 240, sw), y: 172, r: 12, o: k.on(t, 2) });
    return b + (t > .7 && t < 1.95 ? k.g(say(k, 110, 48, o.w || W('It was me', 'أنا كسرته'), { tx: -30 }), { o: k.f(t, .75, 1.1) * (1 - k.f(t, 1.7, 1.95)) }) : '') + (t > 2.6 ? lamp(k, 60, 78, .8, k.f(t, 2.6, 3)) : '');
  } });

  /* washing up done by someone who was not asked */
  add('sink', { draw: function (t, k, o) {
    var n = 6, d = k.key(t, o.d || [0, 3, 6]), b = k.bg('#efe3c8') + k.r(120, 22, 120, 62, k.key(t, [0, .5, 1]) > .5 ? '#f3c98a' : k.sky, 0, 3) + k.glass('M120 22H240V84H120Z', 2.4) + k.l(180, 22, 180, 84, k.ink, 2) + k.r(0, 148, 360, 80, k.wood, k.ink, 0) + k.r(118, 138, 124, 30, '#dfe7e8', k.ink, 6) + tap(k, 196, 122, .7, d > .1 && d < 5.9 ? .28 : 0), i;
    for (i = 0; i < n; i++) { var u = Math.max(0, Math.min(1, d - i)); b += u < .5 ? k.g(k.e(0, 0, 32, 7, k.white, k.ink, 2) + k.e(0, -1, 18, 3, '#c98a5a', 0), { x: 60, y: 142 - (n - 1 - i) * 10, o: 1 - u * 2 }) : k.g(k.c(0, 0, 24, k.white, k.ink, 2) + k.c(0, 0, 14, 'none', k.stone, 1.6), { x: 262 + i * 15, y: 120, o: u * 2 - 1 }); }
    b += k.l(250, 146, 352, 146, '#7e8a8d', 4); [0, 1, 2, 3, 4, 5, 6].forEach(function (m) { b += k.l(252 + m * 15.5, 146, 252 + m * 15.5, 126, '#7e8a8d', 2.4); });
    return b + (t > 1.5 && o.say ? say(k, 296, 50, o.say, { o: k.f(t, 1.5, 2), s: 13, n: 15 }) : '');
  } });

  add('kettle', { live: true, draw: function (t, k, o, c) { var h = k.key(t, o.h || [.1, 1, .5, 0]); return sofa(k, 170) + k.r(238, 22, 88, 66, k.sky, 0, 3) + k.glass('M238 22H326V88H238Z', 2.4) + k.l(282, 22, 282, 88, k.ink, 2) + kettle(k, 150, 152, h, c || .35) + (o.say && o.say[Math.round(t)] ? say(k, 276, 128, o.say[Math.round(t)], { n: 13, s: 14, tx: -40 }) : ''); } });

  /* an empty bowl in the heat, water, and the creatures that come. o.well: begin at the well */
  add('drink', { draw: function (t, k, o) {
    var w = k.key(t, o.w || [0, 1, .8]), n = k.key(t, o.b || [0, 0, 3]), hot = 1 - k.f(t, .4, 1.2), b = k.bg(k.mix(k.sky, '#f3dcae', hot)) + k.sunny(312, 40, 17) + ground(k, 156, k.mix('#b9c77e', '#dcbf85', hot)), i;
    if (o.well) { b += k.r(28, 118, 78, 50, k.stone, k.ink, 4) + k.e(67, 118, 39, 10, '#33464c', k.ink, 2) + k.l(34, 118, 34, 62, k.wood, 7) + k.l(100, 118, 100, 62, k.wood, 7) + k.l(28, 62, 106, 62, k.wood, 8) + k.l(67, 64, 67, k.key(t, [84, 104, 84, 84]), k.ink, 2) + k.g(k.p('M-11-8H11L8 10H-8Z', k.wood, k.ink, 2), { x: 67, y: k.key(t, [90, 112, 90, 90]) }); }
    else b += k.p('M46 156Q52 110 48 78H60Q58 110 66 156Z', k.earth, k.ink, 2) + k.c(54, 62, 36, k.mix(k.leaf, '#b8a45c', hot * .7), k.ink, 2) + k.c(28, 76, 21, k.mix(k.leaf, '#b8a45c', hot * .7), k.ink, 2) + k.c(82, 78, 20, k.mix(k.leaf, '#b8a45c', hot * .7), k.ink, 2);
    b += k.p('M150 168H250L238 194H162Z', k.clay, k.ink, 2.4) + k.e(200, 168, 50, 10, '#8f5637', k.ink, 2.2) + (w > .03 ? k.e(200, 168 + (1 - w) * 4, 46 * (.6 + .4 * w), 8 * (.6 + .4 * w), '#8cc6d8', 0) : '');
    [[138, 154, 0], [262, 152, 1], [300, 182, 1], [112, 190, 0]].forEach(function (p, m) { var u = Math.max(0, Math.min(1, n - m)); if (u > .02) b += bird(k, k.lerp(p[2] ? 400 : -40, p[0], u), k.lerp(30, p[1], u), 1.15, ['#a8743f', '#5f7f96', '#7a6a58', '#b0683a'][m], p[2]); });
    return b;
  } });

  /* an empty purse, and all that can still be given */
  add('gifts', { draw: function (t, k, o) {
    var b = k.bg(), it = o.g, n = it.length; b += k.g(k.p('M-40-22Q-54 38-34 44H34Q54 38 40-22Z', '#b0653f', k.ink, 2.4) + k.p('M-40-22Q0-40 40-22Q0-6-40-22Z', '#5d3a28', k.ink, 2.2) + k.l(-30, -30, 30, -30, k.gold, 5), { x: 180, y: 118 }) + k.t(180, 190, W('no coins', 'لا نقود'), { s: 14 });
    it.forEach(function (g, i) { var u = k.on(t, i + 1), x = [66, 294, 66, 294][i], y = [58, 58, 156, 156][i], c = Math.round(t) === i + 1; if (u < .02) return; b += k.g(k.l(180 + (x < 180 ? -46 : 46), 112 + (y < 100 ? -16 : 18), x + (x < 180 ? 46 : -46), y, k.gold, 3, '5 5') + k.r(x - 52, y - 28, 104, 56, c ? '#ffe9ad' : k.white, k.ink, 14, 2.2) + k.t(x, y + 5, g, { s: 15, h: 0 }), { o: u }); });
    return b;
  } });

  add('path', { draw: function (t, k) {
    var u = k.f(t, 1.05, 2), w = k.f(t, 2.05, 3), b = k.bg(k.sky) + ground(k, 92, k.grass) + k.p('M110 220L160 92H204L292 220Z', '#d8c294', k.ink, 2.2) + k.g(k.p('M0 0L6-34M0 0L-9-26M0 0L18-20', 'none', k.leaf, 4), { x: 40, y: 122 }) + house(k, 300, 98, .7);
    b += k.g(k.p('M-52 6Q-10-12 50 2', 'none', k.earth, 8) + [-40, -24, -8, 8, 24, 40].map(function (x, i) { return k.p('M' + x + ' ' + (-2 + (i > 3 ? 2 : 0)) + 'l' + (i % 2 ? 7 : -5) + ' ' + (i % 2 ? 15 : -16), 'none', k.earth, 4); }).join('') + k.p('M8-8Q18-26 32-22Q26-8 12-6Z', k.leaf, k.ink, 1.6), { x: k.lerp(196, 62, u), y: 168 - Math.sin(u * Math.PI) * 44, r: u * -14, s: k.lerp(1, .8, u) });
    b += t > .3 && t < 1.6 ? k.g(k.p('M196 116L214 146H178Z', k.sun, k.ink, 2.4) + k.t(196, 141, '!', { h: 0, s: 19 }), { o: k.f(t, .3, .9) * (1 - k.f(t, 1.1, 1.6)) }) : '';
    if (w > .02) for (var i = 0; i < 6; i++) { var q = w * 6 - i; if (q < 0) continue; b += k.g(k.e(0, 0, 7, 11, k.earth, 0) + k.e(0, 14, 5, 5, k.earth, 0), { x: (i % 2 ? 212 : 192) - i * 2, y: 204 - i * 19, s: 1 - i * .11, o: Math.min(1, q) }); }
    return b + (w > .9 ? tick(k, 292, 44, 1.5) : '');
  } });

  add('share', { draw: function (t, k) {
    var u = k.f(t, 1.05, 2), plate = function (x) { return k.e(x, 150, 72, 24, k.white, k.ink, 2.4) + k.e(x, 148, 50, 15, '#efe6d2', k.stone, 1.4); }, b = k.bg('#efe3c8') + k.r(0, 124, 360, 100, k.wood, k.ink, 0) + plate(96) + plate(264); b += date(k, 80, 146, 1.6) + date(k, k.lerp(116, 264, u), 146 - Math.sin(u * Math.PI) * 58, 1.6);
    return b + k.t(96, 204, W('mine', 'لي'), { s: 15, h: k.wood }) + k.t(264, 204, W('my sister’s', 'لأختي'), { s: 15, h: k.wood }) + (t > .4 && t < 1.7 ? k.g(k.t(264, 154, '?', { s: 30, f: k.red }), { o: k.f(t, .4, .9) * (1 - k.f(t, 1.2, 1.7)) }) : '') + (t > 1.7 ? k.g(tick(k, 96, 84, 1.3) + tick(k, 264, 84, 1.3), { o: k.f(t, 1.7, 2) }) : '');
  } });

  /* words come to a gate and answer a question before they may go out. o.q the question, o.w [[word, may pass]] */
  add('gate', { draw: function (t, k, o) {
    var gw = Math.max(46, A.L(o.q).length * 3.9 + 12), ar = A.ar(), X = function (x) { return ar ? 360 - x : x; }, b = k.bg() + ground(k, 172, SAND) + k.r(180 - gw, 34, gw * 2, 30, k.gold, k.ink, 7) + k.t(180, 55, o.q, { h: 0, s: 14 }) + k.r(138, 64, 11, 108, k.wood, k.ink, 2) + k.r(211, 64, 11, 108, k.wood, k.ink, 2);
    var a = 0; o.w.forEach(function (w, i) { var u = k.f(t, i + .1, i + 1), p = w[1] ? k.lerp(66, 292, u) : k.lerp(66, 66, u); if (w[1]) a = Math.max(a, Math.sin(u * Math.PI)); if (t < i - .6 || t > i + 1.7) return; var z = k.f(t, i - .6, i) * (1 - k.f(t, i + 1.1, i + 1.7)); b += k.g(k.r(-54, -20, 108, 40, w[1] ? k.white : k.mix('#fffdf6', '#e8c3b6', u), k.ink, 9, 2) + k.t(0, 5, w[0], { s: 12.5, h: 0 }), { x: X(p), y: 118 + (w[1] ? 0 : u * 52), o: z }) + (u > .85 ? k.g(w[1] ? tick(k, X(292), 82) : cross(k, X(116), 152), { o: z }) : ''); });
    return b + k.g(k.r(-30, -5, 60, 10, k.red, k.ink, 4), { x: 180, y: 118, r: 90 * (1 - a) * (ar ? -1 : 1), o: 1 - a });
  } });

  /* two seats and the words that pass between them. o.b [[side, words]] in order */
  add('turns', { draw: function (t, k, o) {
    var ar = A.ar(), X = function (x) { return ar ? 360 - x : x; }, i = Math.round(t), b = sofa(k, 150), seat = function (x, f) { return k.r(x - 44, 150, 88, 34, f, k.ink, 12, 2.4) + k.r(x - 44, 118, 88, 42, k.mix(f, '#ffffff', .2), k.ink, 14, 2.4); }; b += seat(X(80), '#8fb3c9') + seat(X(280), '#d9a889') + k.r(156, 164, 48, 8, k.wood, k.ink, 2) + k.l(180, 172, 180, 204, k.wood, 6) + cup(k, 178, 154, .5);
    if (o.under) b += k.t(X(80), 206, o.under[0], { s: 13, h: '#cdb183' }) + k.t(X(280), 206, o.under[1], { s: 13, h: '#cdb183' });
    o.b.forEach(function (q, n) { var u = Math.max(0, 1 - Math.abs(t - n) * 1.7), l = typeof q[1] === 'function' ? q[1]() : q[1], s = q[0] === 0; if (u > .02) b += k.g(say(k, X(s ? 128 : 232), 62, l, { s: 14, n: o.n || 24, tx: X(s ? 84 : 276) - X(s ? 128 : 232), f: n === i ? k.white : '#eee' }), { o: u }); }); return b;
  } });

  /* a knot: pulling hard locks it, patience opens it */
  add('knot', { draw: function (t, k) {
    var a = k.key(t, [.5, 0, .55, 1]), hard = k.at(t, 1), b = k.bg(), y = 112, r = k.lerp(13, 46, Math.min(1, a / .6)), op = k.f(a, .6, 1), d; if (op < .02) d = 'M20 ' + y + 'H' + (180 - r) + 'C' + (180 + r) + ' ' + (y - r * 1.8) + ' ' + (180 + r * 1.4) + ' ' + (y + r) + ' 180 ' + (y + r * .8) + 'C' + (180 - r * 1.4) + ' ' + (y + r * .7) + ' ' + (180 - r) + ' ' + (y - r * 1.7) + ' ' + (180 + r) + ' ' + y + 'H340'; else d = 'M20 ' + y + 'H' + k.lerp(134, 90, op) + 'C' + 150 + ' ' + (y - 60 * (1 - op)) + ' ' + 210 + ' ' + (y + 60 * (1 - op)) + ' ' + k.lerp(226, 270, op) + ' ' + y + 'H340';
    b += k.p(d, 'none', '#7a452b', 12) + k.p(d, 'none', '#c9825a', 8.6) + k.p(d, 'none', '#e2ab86', 2.4, ' stroke-dasharray="5 5"') + k.r(8, y - 9, 24, 18, k.gold, k.ink, 4) + k.r(328, y - 9, 24, 18, k.gold, k.ink, 4);
    return b + k.g(k.a(66, y - 32, 18, y - 32, k.red, 6) + k.a(294, y - 32, 342, y - 32, k.red, 6), { o: hard }) + k.t(180, 200, [W('a knot', 'عقدة'), W('pulled hard', 'شُدّت بقوّة'), W('worked loose, gently', 'تُرخى برفق'), W('open', 'انفتحت')][Math.round(t)], { s: 16 }) + (t > 2.7 ? tick(k, 180, 58, 1.5) : '');
  } });

  /* one great splash, or a drop every day */
  add('jars', { draw: function (t, k, o) {
    var b = k.bg() + ground(k, 182, k.wood), l = k.key(t, [0, .5, .16, .02]), r = k.key(t, [0, .1, .48, .86]), jar = function (x, u) { return k.e(x, 183, 42, 5, '#8a6a42', 0) + (u > .01 ? k.r(x - 42, 180 - 104 * u, 84, 104 * u, '#7fbdd3', 0, 8) + k.e(x, 180 - 104 * u, 42, 3.4, '#b9e0ea', 0) : '') + k.glass('M' + (x - 34) + ' 58V70Q' + (x - 44) + ' 76 ' + (x - 44) + ' 90V170Q' + (x - 44) + ' 182 ' + (x - 32) + ' 182H' + (x + 32) + 'Q' + (x + 44) + ' 182 ' + (x + 44) + ' 170V90Q' + (x + 44) + ' 76 ' + (x + 34) + ' 70V58Z') + k.r(x - 37, 53, 74, 7, '#dff1f4', '#8fb3bd', 3, 1.4); };
    b += jar(96, l) + jar(264, r) + (t > .3 && t < 1.3 ? k.g(k.drop(96, 44, 17), { o: k.at(t, .8) }) : '') + k.g(k.drop(264, 44 + (t % 1) * 50, 7), { o: t > .1 && t < 2.98 ? 1 : 0 });
    var dn = Math.round(k.key(t, [0, 1, 4, 7])); for (var i = 0; i < 7; i++) b += k.c(222 + i * 14, 18, 4.4, i < dn ? k.leaf : k.white, k.ink, 1.4);
    return b + k.t(96, 208, W('all at once', 'دفعة واحدة'), { s: 15, h: k.wood }) + k.t(264, 208, W('every day', 'كل يوم'), { s: 15, h: k.wood });
  } });

  /* lamps lit one after another, each from the last. o.n names; o.road: a road climbing */
  add('lamps', { draw: function (t, k, o) {
    var n = o.c || (o.n && o.n.length) || 5, b = k.bg(DARK) + stars(k, .7) + (o.road ? k.p('M-10 214Q90 206 150 176T370 118V230H-10Z', '#3b4b43', k.ink, 2) + k.p('M-10 206Q90 198 150 168T370 110', 'none', '#cdb183', 7) : ground(k, 176, '#5b4a3a')), i;
    for (i = 0; i < n; i++) { var x = 180 + (i - (n - 1) / 2) * Math.min(68, 330 / n) * (o.road || !A.ar() ? 1 : -1), y = o.road ? 176 - Math.pow((i + .4) / n, 1.4) * 74 : 128, on = i ? k.f(t, i - .5, i - .02) : 1; if (o.road) b += k.l(x, y - 14, x, y + 24, '#7d5c3a', 5); b += lamp(k, x, y - (o.road ? 24 : 0), o.road ? .9 : 1.15, on); if (i && on > .02 && on < .98) b += k.g(k.p('M0-6Q8 4 0 12Q-8 4 0-6Z', '#ec8b3c', 0), { x: x - 34 * (1 - on) * (o.road || !A.ar() ? 1 : -1), y: y - 4 }); if (o.n) b += k.g(k.t(x, 196 + (n > 3 && i % 2 ? 17 : 0), o.n[i], { s: 13, h: '#5b4a3a', f: '#fff4d2' }), { o: .58 + .42 * on }); }
    return b;
  } });

  /* ---------- the day ---------- */
  /* a window through the night. o.s [how far through the night], o.l words */
  add('night', { draw: function (t, k, o) {
    var n = k.key(t, o.s), day = k.f(n, .7, 1), sky = k.mix(k.mix('#3e5a78', DARK, k.f(n, 0, .4)), '#bfe3ee', day), b = wall(k.mix('#4a4038', '#efe3c8', .15 + .85 * day)) + k.r(118, 18, 132, 104, sky, 0, 4), i;
    b += k.g(k.g(stars(k, 1 - day), { s: .33, x: 124, y: 24 }) + (n < .85 ? crescent(k, k.lerp(150, 226, n), 58 - Math.sin(n * 3) * 14, 12) : '') + (day > .02 ? k.sunny(152, k.lerp(120, 66, day), 13) : ''), {}) + k.glass('M118 18H250V122H118Z', 3) + k.l(184, 18, 184, 122, k.ink, 3) + k.l(118, 70, 250, 70, k.ink, 3) + k.r(0, 186, 360, 40, k.mix('#5b4a3a', '#cdb183', .2 + .8 * day), k.ink, 0);
    b += k.r(34, 146, 220, 40, k.wood, k.ink, 5) + k.r(40, 130, 208, 28, k.white, k.ink, 9) + k.p('M112 128H240Q252 130 250 162H104Q100 134 112 128Z', '#6d8fa5', k.ink, 2.2) + k.r(46, 118, 54, 22, k.white, k.ink, 9) + k.r(24, 102, 12, 84, k.wood, k.ink, 3) + k.r(286, 142, 46, 44, k.wood, k.ink, 3) + lamp(k, 309, 118, .85, 1 - k.f(n, .12, .35));
    var s = o.l && o.l[Math.round(t)]; return b + (s ? k.t(180, 208, s, { s: 15, h: 0, f: day > .4 ? k.ink : '#fff4d2' }) : '');
  } });

  /* the front door from outside: going, and coming back */
  add('door', { draw: function (t, k, o) {
    var open = k.key(t, o.o || [0, 1, 0, 1]), ev = k.key(t, o.e || [0, 0, 1, 1]), away = k.key(t, o.a || [0, 1, .3, 0]), b = sky(k.mix(k.sky, '#eeb084', ev)) + (ev < .6 ? k.sunny(48, 40, 14) : k.g(k.c(48, 76, 18, '#f2b04a', 0), { o: ev })) + ground(k, 176, k.mix(k.grass, '#8b8a55', ev * .6)) + k.p('M206 176H258L330 220H190Z', '#d8c294', k.ink, 2) + k.r(140, 30, 184, 146, k.mix(WALL, '#d9b98c', ev), k.ink, 2) + k.r(128, 20, 208, 14, k.clay, k.ink, 3) + k.r(156, 62, 36, 40, ev > .5 ? k.sun : '#a9d0da', k.ink, 2) + k.l(174, 62, 174, 102, k.ink, 2);
    b += k.r(206, 70, 52, 106, k.mix('#5d4432', '#ffe2a0', open * (.5 + .5 * ev)), k.ink, 1) + (open > .5 ? k.r(218, 150, 28, 26, k.wood, k.ink, 1, 1.6) + loaf(k, 232, 147, .5) : '') + k.p('M206 70L' + k.lerp(258, 224, open) + ' ' + k.lerp(70, 82, open) + 'V' + k.lerp(176, 190, open) + 'L206 176Z', '#8a5a3a', k.ink, 2.4) + k.c(k.lerp(249, 219, open), 126, 3, k.gold, k.ink, 1);
    b += k.g(k.p('M-15 0Q-15-13-4-11L6-8Q17-5 17 0Z', k.earth, k.ink, 1.8), { x: k.lerp(276, 96, away), y: 196 - away * 4 }) + k.g(k.p('M-15 0Q-15-13-4-11L6-8Q17-5 17 0Z', k.earth, k.ink, 1.8), { x: k.lerp(300, 62, away), y: 203 - away * 4 }) + k.plant(28, 178, .8, { nofl: 1, h: 46 });
    var s = o.l && o.l[Math.round(t)]; return b + (s ? k.t(74, 114, s, { s: 15 }) : '');
  } });

  add('washroom', { draw: function (t, k) {
    var i = Math.round(t), b = k.bg('#e6ecea') + ground(k, 180, '#b9c9c6'), cl = t < .5 ? 0 : 1 - k.f(t, 1.4, 2), wash = k.f(t, 2.1, 2.8); b += k.r(52, 44, 82, 136, '#54656a', k.ink, 2) + k.p('M52 44L' + k.lerp(74, 134, cl) + ' ' + k.lerp(56, 44, cl) + 'V' + k.lerp(194, 180, cl) + 'L52 180Z', '#7fa0a8', k.ink, 2.4) + k.c(k.lerp(69, 124, cl), 116, 3.4, k.gold, k.ink, 1.2) + k.r(230, 126, 104, 18, k.white, k.ink, 8, 2.4) + k.p('M256 144H308L300 180H264Z', k.white, k.ink, 2.2) + tap(k, 278, 92, .62, wash * .4) + k.r(312, 112, 24, 14, '#e6a7b2', k.ink, 5);
    if (wash > .3) for (var n = 0; n < 6; n++) b += k.c(262 + n * 10, 122 - (n * 7) % 15, 5, k.white, '#8cc6d8', 1.6);
    return b + k.g(k.r(-46, -17, 92, 34, k.sun, k.ink, 9) + k.t(0, 5, [W('before', 'قبل'), W('inside', 'في الداخل'), W('after', 'بعد'), W('wash', 'اغسل يديك')][i], { h: 0, s: 15 }), { x: i === 3 ? 282 : 180, y: i === 3 ? 48 : 32 });
  } });

  add('dress', { draw: function (t, k, o) {
    var u = k.f(t, .1, 1), b = k.bg('#efe3c8') + ground(k, 184, '#cdb183') + k.r(206, 34, 128, 150, k.wood, k.ink, 4) + k.r(214, 42, 112, 134, '#e6c894', k.ink, 2) + k.l(214, 86, 326, 86, '#7d5c3a', 4) + k.l(214, 132, 326, 132, '#7d5c3a', 4); [[230, 76, '#8fb3c9'], [230, 66, '#d9a889'], [230, 122, '#8fae62']].forEach(function (p) { b += k.r(p[0], p[1] - 8, 56, 11, p[2], k.ink, 4, 1.8); });
    b += k.l(30, 38, 176, 38, '#7d5c3a', 6) + k.g(k.r(-28, -7, 56, 14, k.white, k.ink, 4), { x: k.lerp(258, 104, u), y: k.lerp(122, 96, u) - Math.sin(u * Math.PI) * 30, o: 1 - k.f(u, .75, 1) }) + (u > .75 ? garment(k, 104, 106, k.lerp(.7, 1, k.f(u, .75, 1))) : '') + (t > 1.4 ? k.g(tick(k, 164, 62, 1.4), { o: k.f(t, 1.4, 2) }) : '');
    var s = o.l && o.l[Math.round(t)]; return b + (s ? k.t(104, 206, s, { s: 15, h: '#cdb183' }) : '');
  } });

  /* rain at the window, then a kettle that is taken off the heat */
  add('rainheat', { live: true, draw: function (t, k, o, c) {
    c = c || 0; var u = k.f(t, 1.3, 1.9), w = k.on(t, 1), b = '', i; if (u < .99) { b = k.bg(k.mix('#cfe0e4', '#9db4bd', w)) + ground(k, 172, k.mix('#dcc69a', '#8c6544', w)) + k.cloud(110, 50, 1.4, k.mix('#fffdf6', '#c3cdd0', w)) + k.cloud(236, 44, 1.7, k.mix('#fffdf6', '#b4c1c6', w)); for (i = 0; i < 26; i++) { var y = (c * 150 + i * 47) % 116; b += k.g(k.l(66 + (i * 37) % 230, 66 + y, 63 + (i * 37) % 230, 77 + y, k.deep, 3), { o: w }); } [70, 140, 210, 290].forEach(function (x, n) { b += k.plant(x, 176, .5 + .35 * w, { h: 62, w: .55 * (1 - w), nofl: n % 2 }); }); }
    return b + (u > .01 ? k.g(window.Scene.get('dn-kettle').draw(t < 2.5 ? 1 : k.lerp(1, 3, k.f(t, 2.5, 3)), k, {}, c), { o: u }) : '');
  } });

  /* where the sun is. o.s [[angle from the eastern horizon, sky colour, name]] */
  add('suns', { draw: function (t, k, o) {
    var S = o.s, i = Math.max(0, Math.min(S.length - 1, Math.floor(t))), j = Math.min(S.length - 1, i + 1), u = k.f(t, i, i + 1), a = k.lerp(S[i][0], S[j][0], u), sky = k.mix(S[i][1], S[j][1], u), nt = Math.max(k.f(a, 192, 225) * (1 - k.f(a, 335, 366)), k.f(-a, 4, 16) * .5), cur = Math.round(t), b = '<rect width="360" height="224" fill="url(#ms-' + sky.slice(1) + ')"/>' + stars(k, nt) + '<path d="M42 166A138 128 0 0 1 318 166" fill="none" stroke="' + (nt > .5 ? '#7f93a0' : k.ink) + '" stroke-width="2" stroke-dasharray="3 7"/>', x = 180 - Math.cos(a * D) * 138, y = 166 - Math.sin(a * D) * 128;
    S.forEach(function (s, n) { var q = Math.min(180, Math.max(0, s[0])); if (s[0] > 200 || s[0] < 0) return; b += k.c(180 - Math.cos(q * D) * 138, 166 - Math.sin(q * D) * 128, 4.5, n <= cur ? k.gold : k.white, k.ink, 1.4); });
    b += y < 186 ? k.sunny(x, y, 14) : ''; if (a > 200) b += k.g(crescent(k, 262, 58, 13), { o: k.f(a, 200, 226) * (1 - k.f(a, 320, 350)) }); b += ground(k, 166, k.mix('#9bb36c', '#2f4a44', Math.max(nt, k.f(a, 150, 185) * (1 - k.f(a, 335, 366)) * .4))) + masjid(k, 172, 172, .82, nt > .3 || (a > 176 && a < 350));
    var hw = Math.max(62, A.L(S[cur][2]).length * 5 + 14); return b + k.g(k.r(-hw, -16, hw * 2, 31, k.white, k.ink, 9) + k.t(0, 6, S[cur][2], { h: 0, s: 16 }), { x: 180, y: 197 });
  } });

  /* the call goes out, and play stops */
  add('call', { live: true, draw: function (t, k, o, c) {
    c = c || 0; var on = k.on(t, 1), st = k.f(t, 1.3, 2), x = 92 + (((c * 34) % 200) * (1 - st)) * (st > .98 ? 0 : 1), b = k.bg(k.sky) + ground(k, 166, '#b9cf8f') + masjid(k, 262, 166, 1.15, false), i; x = k.lerp(92 + 50 * Math.sin(c * 1.2), 110, st);
    for (i = 0; i < 4; i++) { var u = (c * .3 + i / 4) % 1; b += '<path d="M' + (300 - u * 150) + ' ' + (58 - u * 34) + 'Q' + (286 - u * 190) + ' ' + (72 + u * 10) + ' ' + (300 - u * 150) + ' ' + (92 + u * 46) + '" fill="none" stroke="' + k.gold + '" stroke-width="4" stroke-linecap="round" opacity="' + Math.round(on * (1 - u) * 100) / 100 + '"/>'; }
    b += k.g(k.r(-26, -22, 52, 18, k.red, k.ink, 5) + k.r(4, -40, 20, 20, k.red, k.ink, 3) + k.c(-14, -2, 8, k.ink, k.steel, 3) + k.c(14, -2, 8, k.ink, k.steel, 3), { x: x, y: 188 }) + k.c(k.lerp(196 + 8 * Math.sin(c * 2), 180, st), 192, 10, k.sun, k.ink, 2);
    return b + (st > .3 ? say(k, 92, 122, W('listen, and repeat', 'أنصت وردّد'), { o: st, tx: 10 }) : '');
  } });

  /* seventeen units, a mat for each. */
  add('rakah', { h: 236, draw: function (t, k) {
    var N = [2, 4, 4, 3, 4], nm = [W('Fajr', 'الفجر'), W('Ẓuhr', 'الظهر'), W('ʿAṣr', 'العصر'), W('Maghrib', 'المغرب'), W('ʿIshāʾ', 'العشاء')], ar = A.ar(), X = function (x) { return ar ? 360 - x : x; }, b = k.bg(null, 236), i = Math.round(t), sum = 0; N.forEach(function (n, r) { var on = r ? k.on(t, r) : 1, y = 26 + r * 39; b += k.g(k.r(14, y - 17, 332, 34, r === i ? '#ffe9ad' : k.white, r === i ? k.gold : k.stone, 8, 1.6) + k.t(X(28), y + 6, nm[r], { a: ar ? 'r' : 'l', s: 16, h: 0 }), {}); for (var m = 0; m < n; m++) b += k.g(mat(k, X(142 + m * 42), y, 20, 29, ['#6d8fa5', '#c9825a', '#a94f45', '#7d6bb0', '#3f6f5e'][r]), { o: on }); if (on > .5) { sum += n; b += k.t(X(330), y + 6, String(n), { s: 18, h: 0 }); } });
    return b + k.t(180, 226, W('so far: ' + sum, 'حتى الآن: ' + sum), { s: 16 });
  } });

  /* how high, how low: the moves of prayer as a line, with no figure */
  add('level', { draw: function (t, k, o) {
    var P = o.p, n = P.length, ar = A.ar(), X = function (i) { var x = 40 + i * 280 / (n - 1); return ar ? 360 - x : x; }, Y = [46, 96, 128, 160], i = Math.round(t), b = k.bg(), d = 'M'; Y.forEach(function (y) { b += k.l(20, y, 340, y, '#dfd2b2', 1.6, '3 6'); }); b += k.r(20, 172, 320, 10, '#a94f45', k.ink, 3);
    P.forEach(function (p, m) { if (m && m <= t + .001) d += 'L'; if (m <= t + .001) d += X(m) + ' ' + Y[p[0]]; }); var a = Math.floor(t), f = Math.min(n - 1, a + 1), u = t - a, cx = k.lerp(X(a), X(f), u), cy = k.lerp(Y[P[a][0]], Y[P[f][0]], u); d += 'L' + cx + ' ' + cy; b += k.p(d, 'none', k.gold, 5);
    P.forEach(function (p, m) { b += k.c(X(m), Y[p[0]], m === i ? 0 : 6, m < i ? k.gold : k.white, k.ink, 1.8); }); return b + k.c(cx, cy, 12, k.red, k.white, 2.6) + k.t(180, 208, P[i][1], { s: 19 });
  } });

  /* a masjid floor from above */
  add('masjidplan', { draw: function (t, k) {
    var ar = A.ar(), X = function (x) { return ar ? 360 - x : x; }, b = k.bg('#d9c79c') + k.r(30, 8, 300, 186, '#b7685c', k.ink, 3, 4), i; for (i = 0; i < 5; i++) b += k.l(34, 44 + i * 32, 326, 44 + i * 32, '#e5b97a', 3); b += k.p('M158 10Q180-10 202 10V18H158Z', k.white, k.ink, 2) + k.r(152, 188, 56, 12, '#d9c79c', 0) + k.t(180, 214, W('door', 'الباب'), { s: 13, h: '#d9c79c' });
    b += k.r(X(258) - 38, 199, 76, 18, k.wood, k.ink, 2) + [0, 1, 2].map(function (m) { return k.g(k.e(-4, 0, 3.4, 6, k.ink, 0) + k.e(4, 0, 3.4, 6, k.ink, 0), { x: X(258) - 24 + m * 24, y: 208 }); }).join('') + mat(k, 180, 96, 36, 54, '#3f6f5e');
    var a = k.on(t, 1), f = k.on(t, 2) * (1 - k.f(t, 2.4, 3)), g = k.on(t, 3), z = k.on(t, 4); b += k.g(foot(k, -8, 0, '#f3e6c6', false, .5) + foot(k, 8, -15, k.sun, true, .5), { x: 180, y: 176, o: 1 - k.f(t, .5, 1) }) + k.g(k.p('M180 176V158H' + X(276) + 'V142', 'none', k.white, 4, ' stroke-dasharray="2 9"'), { o: a * (1 - k.f(t, 1.5, 2)) });
    b += k.g(k.l(X(292), 52, X(70), 52, k.red, 5, '10 7') + cross(k, 180, 52, 1.2) + k.t(180, 32, W('not in front', 'لا تمرّ أمامه'), { s: 14 }), { o: f }) + k.g(k.p('M' + X(292) + ' 146H' + X(82), 'none', k.white, 5) + k.a(X(120), 146, X(70), 146, k.white, 5) + k.t(180, 166, W('behind', 'خلفه'), { s: 14 }), { o: g }) + k.g(k.r(-8, -6, 16, 12, k.white, k.ink, 2, 1.6), { x: X(k.lerp(276, 300, z)), y: k.lerp(112, 186, z), r: 20, o: t < 3 ? 1 : 1 - k.f(t, 3.6, 4) });
    return b + (z > .5 ? tick(k, X(276), 112, 1.2) : '');
  } });

  add('mushaf', { live: true, draw: function (t, k, o, c) {
    c = c || 0; var b = sofa(k, 182) + k.r(218, 48, 124, 10, k.wood, k.ink, 2) + k.l(232, 58, 232, 74, k.ink, 3) + k.l(328, 58, 328, 74, k.ink, 3) + k.r(228, 142, 104, 40, k.wood, k.ink, 3) + cup(k, 256, 126, .7) + k.c(306, 131, 11, k.sun, k.ink, 2), w = 1 - k.f(t, .3, .9), up = k.f(t, 2.15, 3), book = function (x, y, s, q) { return k.g(q ? k.p('M-34-18Q-16-26 0-16Q16-26 34-18V16Q16 8 0 18Q-16 8-34 16Z', k.white, k.ink, 2.2) + k.l(0, -16, 0, 18, k.ink, 1.8) : k.r(-24, -17, 48, 34, '#2f6b55', k.ink, 4, 2.2) + k.r(-17, -11, 34, 22, 'none', k.gold, 3, 2) + k.p('M0-7L6 0L0 7L-6 0Z', k.gold, 0), { x: x, y: y, s: s }); };
    b += k.g(tap(k, 96, 70, .9, .75) + k.p('M52 156H148L136 182H64Z', k.white, k.ink, 2.2), { o: w }) + k.g(k.p('M64 182L128 138M136 182L72 138', 'none', '#7d5c3a', 10) + k.p('M64 182L128 138M136 182L72 138', 'none', k.wood, 6), { o: 1 - w });
    var bx = k.lerp(100, 280, up), by = k.lerp(128, 31, up) - Math.sin(up * Math.PI) * 14; b += w > .98 ? book(280, 31, 1, 0) : up > .02 ? book(bx, by, 1, 0) : k.g(book(100, 126, 1.05, 1) + k.g([0, 1, 2].map(function (n) { return '<path d="M' + (142 + n * 13) + ' ' + (110 - n * 7) + 'q' + (9 + n * 3) + ' ' + (16 + n * 7) + ' 0 ' + (32 + n * 14) + '" fill="none" stroke="' + k.gold + '" stroke-width="4" stroke-linecap="round"/>'; }).join(''), { o: k.on(t, 2) * (.65 + .35 * Math.sin(c * 2)) }), { o: 1 - w }) + k.g(book(280, 31, 1, 0), { o: w });
    return b;
  } });

  /* mats turned to one house from every side; seen from above */
  add('rings', { draw: function (t, k) {
    var b = k.bg('#e9e2d2'), cx = 180, cy = 108, i, r; for (r = 0; r < 3; r++) b += '<circle cx="180" cy="108" r="' + (58 + r * 34) + '" fill="none" stroke="#d3c8ae" stroke-width="2"/>'; for (r = 0; r < 3; r++) { var n = 10 + r * 6; for (i = 0; i < n; i++) { var a = i / n * 360 + 90, on = Math.min(1, Math.max(0, (t < 1 ? k.f(t, .2, 1) * (r === 0 && Math.abs(a - 90) < 40 ? 1 : 0) : (r === 0 && Math.abs(a - 90) < 40 ? 1 : k.f(t, 1.05 + r * .2, 1.5 + r * .2))))); if (on < .02) continue; var x = cx + Math.cos(a * D) * (58 + r * 34), y = cy + Math.sin(a * D) * (58 + r * 34); if (y > 214 || y < 4) continue; b += k.g(mat(k, x, y, 15, 24, ['#a94f45', '#3f6f5e', '#6d8fa5'][i % 3], a - 90), { o: on }); } }
    return b + k.r(cx - 24, cy - 24, 48, 48, '#22272a', k.ink, 1, 2.4) + k.r(cx - 24, cy - 24, 48, 48, 'none', k.gold, 1, 3) + (t > 2.2 ? k.g(k.r(-128, -21, 256, 42, k.white, k.ink, 12) + k.t(0, 6, W('one direction for the prayer', 'وجهة واحدة للصلاة'), { s: 16, h: 0 }), { x: 180, y: 190, o: k.f(t, 2.4, 3) }) : '');
  } });

  /* a day of fasting as a line from dawn to sunset. o.m how much of it is filled at each stop */
  add('fastday', { draw: function (t, k, o) {
    var ar = A.ar(), X = function (x) { return ar ? 360 - x : x; }, m = k.key(t, o.m), i = Math.round(t), pos = o.p ? k.key(t, o.p) : m, hue = pos < .5 ? k.mix('#6d86a8', '#cfe7ee', k.f(pos, 0, .3)) : k.mix('#cfe7ee', '#e8a066', k.f(pos, .7, 1)), a = pos < .5 ? k.lerp(-20, 90, pos * 2) : k.lerp(90, 200, pos * 2 - 1), b = sky(hue) + k.sunny(X(180 - Math.cos(a * D) * 136), 122 - Math.sin(a * D) * 88, 13) + ground(k, 122, '#d9c79c');
    b += k.r(40, 150, 280, 20, k.white, k.ink, 10) + (m > .01 ? k.r(ar ? 320 - 280 * m : 40, 150, 280 * m, 20, k.leaf, k.ink, 10) : '') + k.t(X(44), 192, W('dawn', 'الفجر'), { s: 14, h: '#d9c79c' }) + k.t(180, 192, W('midday', 'الظهر'), { s: 14, h: '#d9c79c' }) + k.t(X(316), 192, W('sunset', 'المغرب'), { s: 14, h: '#d9c79c' }) + k.l(180, 146, 180, 174, k.ink, 2);
    var eat = o.eat ? o.eat[i] : 0; b += k.g(k.e(0, 0, 34, 9, k.white, k.ink, 2) + (eat ? date(k, -10, -4, .8) + date(k, 11, -4, .8) : k.p('M-24-2Q0-36 24-2Z', k.steel, k.ink, 2) + k.c(0, -20, 3, k.ink, 0)), { x: 180, y: 116 });
    return b + (o.l && o.l[i] ? k.t(180, 214, o.l[i], { s: 14, h: '#d9c79c' }) : '');
  } });

  /* one coin in forty */
  add('forty', { draw: function (t, k) {
    var a = k.on(t, 1), u = k.f(t, 1.1, 2), z = k.on(t, 3), ar = A.ar(), X = function (x) { return ar ? 360 - x : x; }, b = k.bg(), i; for (i = 0; i < 40; i++) { var x = 26 + (i % 8) * 25, y = 34 + Math.floor(i / 8) * 28, me = i === 39; b += k.g(k.c(0, 0, 10.5, me ? k.mix(k.gold, '#ffd95c', a) : k.gold, k.ink, me && a > .5 ? 3 : 1.8) + k.c(0, 0, 6, 'none', '#8f6a24', 1.2), { x: me ? X(k.lerp(x, 292, u)) : X(x), y: me ? k.lerp(y, 128, u) - Math.sin(u * Math.PI) * 60 : y, s: me ? 1 + a * .25 : 1 }); }
    b += k.p('M' + (X(292) - 46) + ' 122H' + (X(292) + 46) + 'Q' + (X(292) + 40) + ' 164 ' + X(292) + ' 164Q' + (X(292) - 40) + ' 164 ' + (X(292) - 46) + ' 122Z', k.clay, k.ink, 2.4) + k.t(X(292), 186, W('for those in need', 'للمحتاجين'), { s: 13 }) + k.t(X(112), 186, W('savings', 'المدّخرات'), { s: 14 });
    return b + k.g(loaf(k, X(270), 114, .9) + k.r(X(306) - 26, 78, 52, 26, '#ffe9ad', k.ink, 8) + k.t(X(306), 96, W('smile', 'ابتسامة'), { s: 12, h: 0 }), { o: z });
  } });

  /* the places of ḥajj, laid out in a line, and the way between them. o.r [index of place at each stop] */
  add('hajj', { draw: function (t, k, o) {
    var P = { k: [52, 128], s: [72, 66], m: [158, 132], z: [236, 128], a: [312, 112] }, ar = A.ar(), X = function (x) { return ar ? 360 - x : x; }, R = o.r, b = k.bg('#efdcb0') + k.p('M0 60Q60 24 118 54T236 44T360 34V0H0Z', '#dfc08e', k.ink, 1.8), i = Math.round(t), d = '', n;
    for (n = 0; n < R.length; n++) if (n <= t + .001) d += (d ? 'L' : 'M') + X(P[R[n]][0]) + ' ' + (P[R[n]][1] + 26); var f = Math.floor(t), g = Math.min(R.length - 1, f + 1), u = k.f(t, f, g === f ? f + 1 : g), px = k.lerp(P[R[f]][0], P[R[g]][0], u), py = k.lerp(P[R[f]][1], P[R[g]][1], u) + 26; b += k.p('M' + [P.k, P.m, P.z, P.a].map(function (p) { return X(p[0]) + ' ' + (p[1] + 26); }).join('L'), 'none', '#d8c08c', 14) + k.p(d + 'L' + X(px) + ' ' + py, 'none', k.red, 4, ' stroke-dasharray="7 6"');
    b += kaabah(k, X(52), 140, .62) + k.p('M' + (X(72) - 30) + ' 78l12-16l12 16zM' + (X(72) + 8) + ' 78l12-16l12 16z', k.earth, k.ink, 1.8) + k.l(X(72) - 6, 74, X(72) + 8, 74, k.ink, 2, '2 4'); [0, 1, 2].forEach(function (m) { b += k.p('M' + (X(158) - 32 + m * 21) + ' 138l11-20l11 20z', k.white, k.ink, 1.8); }); [0, 1, 2, 3, 4].forEach(function (m) { b += k.e(X(236) - 20 + m * 10, 134 - (m % 2) * 6, 5, 3.6, k.stone, k.ink, 1.4); }); b += k.p('M' + (X(312) - 32) + ' 122Q' + X(312) + ' 62 ' + (X(312) + 32) + ' 122Z', k.earth, k.ink, 2) + k.c(X(px), py, 9, k.red, k.white, 2.4);
    [['k', W('Kaʿbah', 'الكعبة'), 188], ['s', W('Ṣafā, Marwah', 'الصفا والمروة'), 50], ['m', W('Minā', 'منى'), 188], ['z', W('Muzdalifah', 'مزدلفة'), 188], ['a', W('ʿArafah', 'عرفة'), 188]].forEach(function (q) { b += k.t(X(P[q[0]][0]) + (q[0] === 's' ? (ar ? -10 : 10) : 0), q[2], q[1], { s: q[0] === R[i] ? 14.5 : 12, f: q[0] === R[i] ? k.red : k.ink, h: '#efdcb0' }); }); return b + k.t(180, 212, W('not to scale', 'الرسم للترتيب لا للمسافة'), { s: 12, h: 0 });
  } });

  /* two years side by side, and a month that slides back through the seasons */
  add('moonyear', { draw: function (t, k) {
    var ar = A.ar(), X = function (x, w) { return ar ? 360 - x - (w || 0) : x; }, b = k.bg(), i, a = k.on(t, 1), z = k.on(t, 2), g = 288; b += [['#8fae62', W('spring', 'الربيع')], ['#e5b94e', W('summer', 'الصيف')], ['#c9825a', W('autumn', 'الخريف')], ['#8fb3c9', W('winter', 'الشتاء')]].map(function (q, n) { return k.r(X(28 + n * 76, 76), 116, 76, 34, q[0], k.ink, 0, 1.8) + k.t(X(28 + n * 76, 76) + 38, 138, q[1], { s: 13, h: 0 }); }).join('') + k.t(X(150), 170, W('one year by the sun', 'سنة شمسية'), { s: 13 });
    for (i = 0; i < 12; i++) b += k.g(k.r(X(28 + i * 24.5, 24.5), 48, 24.5, 34, i === 8 ? '#ffe9ad' : k.white, k.ink, 0, 1.6) + k.g(crescent(k, 0, 0, 6, k.gold), { x: X(28 + i * 24.5, 24.5) + 12, y: 65 })); b += k.t(180, 38, W('twelve months by the moon', 'اثنا عشر شهرًا قمريًّا'), { s: 14 }) + k.g(k.r(X(28 + g + 6, 304 - g - 6), 48, 304 - g - 6, 34, 'none', k.red, 0, 2) + k.p('M' + X(326) + ' 44V28', 'none', k.red, 2.4) + k.t(X(300), 22, W('shorter', 'أقصر'), { s: 13, f: k.red }), { o: a });
    var p = k.lerp(250, 64, k.f(t, 2.1, 3)); return b + k.g(k.p('M0 0L10 18H-10Z', k.red, k.ink, 1.8) + k.r(-44, 18, 88, 27, k.white, k.ink, 8) + k.t(0, 37, W('Ramaḍān', 'رمضان'), { s: 14, h: 0 }), { x: X(p), y: 152 + 20, o: z });
  } });

  /* ---------- strips of places, passed one after another: o.p names, o.l words under each ---------- */
  var PLACE = {
    tap: function (k, v) { return k.r(110, 26, 140, 134, '#dfe9e4', k.ink, 8) + tap(k, 176, 74, 1.1, v * .75) + k.p('M126 150H234L218 184H142Z', k.white, k.ink, 2.4) + (v > .4 ? k.e(180, 152, 48 * v, 6, '#8cc6d8', 0) : ''); },
    garment: function (k, v) { return k.l(96, 34, 264, 34, '#7d5c3a', 6) + garment(k, 180, 104, .8 + .25 * v) + k.g(k.p('M0-12L3-3L12 0L3 3L0 12L-3 3L-12 0L-3-3Z', k.sun, k.gold, 1.4), { x: 250, y: 66, s: v }); },
    noon: function (k, v) { return k.sunny(180, k.lerp(96, 28, v), 15) + masjid(k, 172, 176, 1.2, false); },
    rows: function (k, v) { var b = k.r(0, 60, 360, 170, '#b9cf8f', 0) + k.l(0, 60, 360, 60, k.ink, 2) + palm(k, 30, 66, .5) + palm(k, 330, 66, .6), r, i; for (r = 0; r < 3; r++) for (i = 0; i < 7; i++) b += k.g(mat(k, 60 + i * 40 + r * 1, 92 + r * 40, 24, 34, ['#a94f45', '#3f6f5e', '#6d8fa5'][(i + r) % 3]), { o: Math.max(0, Math.min(1, v * 4 - r - i * .1)) }); return b; },
    crescent: function (k, v) { return k.r(0, 0, 360, 176, DARK, 0) + stars(k) + k.g(crescent(k, 0, 0, 22), { x: 180, y: 66, s: .5 + .5 * v }) + house(k, 90, 176, .9, WALL, true) + house(k, 270, 176, .9, '#d8dfe4', true); },
    sack: function (k, v) { return house(k, 262, 176, 1.5, WALL, v > .6, v > .6) + k.g(k.p('M-24 0Q-32-34-16-48H16Q32-34 24 0Z', '#d9b45c', k.ink, 2.4) + k.p('M-16-48Q-22-60-10-58H10Q22-60 16-48Z', '#d9b45c', k.ink, 2.2) + k.p('M0-34V-12M0-30q-9-2-8-10M0-30q9-2 8-10M0-20q-9-2-8-10M0-20q9-2 8-10', 'none', k.earth, 2.4), { x: k.lerp(70, 196, v), y: 190 }); },
    dish: function (k, v) { var b = k.r(20, 140, 320, 14, k.wood, k.ink, 3) + k.r(48, 154, 12, 40, k.wood, k.ink, 0) + k.r(300, 154, 12, 40, k.wood, k.ink, 0); [80, 146, 212, 278].forEach(function (x, i) { b += k.g(k.e(x, 134, 30, 8, k.white, k.ink, 2) + (i % 2 ? loaf(k, x, 126, .8) : date(k, x - 8, 128, .8) + date(k, x + 9, 128, .8)), { o: Math.max(0, Math.min(1, v * 4 - i)) }); }); return b; },
    sheets: function (k, v) { return k.l(40, 40, 320, 40, '#7d5c3a', 6) + k.g(k.p('M-52 0H52V104Q26 112 0 104T-52 104Z', k.white, k.ink, 2.4) + k.l(-26, 8, -26, 96, '#d9d6cb', 2) + k.l(22, 8, 22, 96, '#d9d6cb', 2), { x: 112, y: 40, o: .4 + .6 * v }) + k.g(k.p('M-52 0H52V104Q26 112 0 104T-52 104Z', k.white, k.ink, 2.4) + k.l(-20, 8, -20, 96, '#d9d6cb', 2) + k.l(28, 8, 28, 96, '#d9d6cb', 2), { x: 248, y: 40, o: .4 + .6 * v }); },
    plain: function (k, v) { var b = k.p('M96 176Q170 40 262 176Z', k.earth, k.ink, 2.4), i; for (i = 0; i < 9; i++) b += k.g(k.p('M-15 0L0-24L15 0Z', k.white, k.ink, 1.8), { x: 26 + i * 39, y: 186 + (i % 2) * 14, o: Math.max(0, Math.min(1, v * 5 - i * .4)) }); return b; },
    kaabah: function (k, v) { return kaabah(k, 176, 170, 1 + .3 * v); },
    well: function (k, v) { return palm(k, 60, 176, .9) + k.r(140, 116, 84, 60, k.stone, k.ink, 4) + k.e(182, 116, 42, 13, '#1f2d33', k.ink, 2.4) + k.p('M224 116Q250 126 246 160', 'none', k.wood, 5) + k.g(k.p('M-14-10H14L10 12H-10Z', k.wood, k.ink, 2), { x: 252, y: 178 }); },
    prison: function (k, v) { var b = k.r(0, 0, 360, 176, '#6f6a61', 0) + k.r(136, 34, 88, 74, '#a9c8d3', k.ink, 3, 4); [154, 172, 190, 208].forEach(function (x) { b += k.l(x, 34, x, 108, k.ink, 5); }); return b + k.g(k.p('M136 108L70 176H190L224 108Z', '#fff0b8', 0), { o: .35 * v }); },
    granary: function (k, v) { var b = '', i; [92, 180, 268].forEach(function (x, n) { var h = 92 * Math.min(1, v * 1.5 - n * .2 > 0 ? v * 1.5 - n * .2 : 0); b += k.r(x - 34, 84, 68, 92, '#efe0ba', k.ink, 4) + k.r(x - 30, 172 - h * .88, 60, h * .88, '#e2b34c', 0, 3) + k.p('M' + (x - 40) + ' 84Q' + x + ' 34 ' + (x + 40) + ' 84Z', k.clay, k.ink, 2.4); }); return b; },
    bread: function (k, v) { return house(k, 110, 176, 1.7, WALL, true, true) + k.r(214, 136, 116, 12, k.wood, k.ink, 3) + k.r(226, 148, 9, 28, k.wood, k.ink, 0) + k.r(308, 148, 9, 28, k.wood, k.ink, 0) + [0, 1, 2].map(function (i) { return k.g(loaf(k, 242 + i * 30, 128, .8), { o: Math.max(0, Math.min(1, v * 3 - i)) }); }).join(''); },
    blocks: function (k, v) { return [70, 150, 230, 304].map(function (x, i) { return k.p('M' + (x - 20) + ' 176L' + (x - 15) + ' ' + (96 + (i % 2) * 18) + 'H' + (x + 15) + 'L' + (x + 20) + ' 176Z', k.stone, k.ink, 2.2) + k.r(x - 26, 168, 52, 10, '#827f78', k.ink, 1); }).join('') + k.g(k.t(180, 62, '?', { s: 44, f: k.red }), { o: v }); },
    fire: function (k, v) { var b = k.p('M96 178L264 160M96 160L264 178', 'none', k.earth, 13), i; for (i = 0; i < 9; i++) b += k.g(k.p('M0 0Q-20-26-6-54Q0-30 6-68Q26-30 14 0Z', i % 2 ? '#e8743a' : '#f4b942', 0), { x: 100 + i * 20, y: 168, s: (.9 + (i % 3) * .2) * (1 - v) + .02 }); for (i = 0; i < 7; i++) b += k.g(k.p('M0 0Q-6-16-14-18M0 0Q2-18 0-26M0 0Q8-14 15-16', 'none', k.leaf, 4), { x: 90 + i * 30, y: 178, s: v }); return b; },
    walls: function (k, v) { var b = '', r, i; for (r = 0; r < 6; r++) for (i = 0; i < 5; i++) if (r * 5 + i < v * 30) b += k.r(112 + i * 26 + (r % 2 ? 4 : 0), 156 - r * 20, 26, 20, ['#a89f8e', '#968d7d', '#b5ac9a'][(r + i) % 3], k.ink, 2, 1.6); return b + k.p('M40 176Q70 130 100 176M260 176Q300 118 344 176', '#dfc08e', k.ink, 2); },
    palace: function (k, v) { return k.r(110, 74, 140, 102, '#e0bd84', k.ink, 2) + [128, 160, 192, 224].map(function (x) { return k.r(x - 7, 84, 14, 92, '#efd9a5', k.ink, 1); }).join('') + k.r(100, 62, 160, 14, k.gold, k.ink, 2) + k.p('M10 176L56 92L104 176ZM262 176L306 104L350 176Z', '#e0bd84', k.ink, 2.2); },
    sea: function (k, v) { var g = v * 74, b = k.r(0, 74, 360, 150, '#e0c890', 0); return b + k.p('M0 60Q' + (90 - g / 2) + ' 40 ' + (180 - g) + ' 62Q' + (190 - g) + ' 140 ' + (172 - g) + ' 224H0Z', k.deep, k.ink, 2.4) + k.p('M360 60Q' + (270 + g / 2) + ' 40 ' + (180 + g) + ' 62Q' + (170 + g) + ' 140 ' + (188 + g) + ' 224H360Z', k.deep, k.ink, 2.4) + k.p('M20 100q20-9 40 0M30 150q20-9 40 0M280 104q20-9 40 0M290 156q20-9 40 0', 'none', '#a9d0da', 3) + (v > .5 ? k.g(k.p('M180 214V96', 'none', k.earth, 4, ' stroke-dasharray="3 10"'), { o: v }) : ''); },
    shore: function (k, v) { return k.p('M0 150Q60 140 120 176Q130 200 110 224H0Z', k.deep, k.ink, 2.2) + k.sunny(270, 48, 16) + palm(k, 226, 180, 1) + palm(k, 292, 186, .8) + (v > .8 ? tick(k, 160, 70, 1.6) : ''); },
    town: function (k, v) { return k.r(0, 0, 360, 176, DARK, 0) + stars(k) + kaabah(k, 180, 170, .8) + house(k, 76, 176, .95, '#a98f6a', true) + house(k, 292, 176, 1, '#9c8f78', true); },
    cave: function (k, v) { return k.r(0, 0, 360, 176, DARK, 0) + stars(k) + k.p('M40 178Q110 60 178 48Q250 62 330 178Z', k.earth, k.ink, 2.4) + k.p('M150 176Q152 124 184 122Q216 126 216 176Z', '#120f0d', k.ink, 2.4) + [0, 1, 2].map(function (i) { return k.g(crescent(k, 278 + i * 28, 34, 9), { o: Math.max(0, Math.min(1, v * 3 - i)) }); }).join(''); },
    road: function (k, v) { return k.r(0, 0, 360, 176, '#2b4356', 0) + stars(k, .8) + k.p('M0 150Q70 104 150 140T360 122V224H0Z', '#dfc08e', k.ink, 2) + k.p('M10 212Q120 176 170 186T350 146', 'none', '#7d5c3a', 5, ' stroke-dasharray="3 11"'); },
    palms: function (k, v) { return k.sunny(64, 44, 15) + palm(k, 96, 180, 1.15) + palm(k, 146, 184, .85) + palm(k, 300, 182, 1.1) + house(k, 222, 178, 1.1, WALL, false, true); },
    stopped: function (k, v) { return kaabah(k, 300, 118, .55) + k.p('M0 200Q120 170 190 160T300 122', 'none', '#cda873', 15) + k.g(k.r(-46, -9, 92, 16, k.red, k.ink, 3) + k.p('M-32-9l12 16M-8-9l12 16M16-9l12 16', 'none', k.white, 5) + k.l(-36, 7, -36, 34, '#6b4a33', 5) + k.l(36, 7, 36, 34, '#6b4a33', 5), { x: 184, y: 142, o: v }); },
    scroll: function (k, v) { return k.r(112, 40, 136 * 1, 34 + 90 * v, '#f3e2b3', k.ink, 2) + k.r(102, 32, 156, 16, k.wood, k.ink, 7) + k.r(102, 70 + 90 * v, 156, 16, k.wood, k.ink, 7) + [0, 1, 2, 3].map(function (i) { return k.g(k.l(130, 64 + i * 22, i === 3 ? 190 : 230, 64 + i * 22, k.stone, 4), { o: Math.max(0, Math.min(1, v * 5 - i - 1)) }); }).join(''); },
    roads: function (k, v) { var b = '', E = [[34, 46], [110, 28], [180, 20], [250, 28], [326, 46]]; E.forEach(function (e, i) { var u = Math.max(0, Math.min(1, v * 2 - i * .2)); b += k.p('M180 206Q180 130 ' + k.lerp(180, e[0], u) + ' ' + k.lerp(206, e[1] + 26, u), 'none', '#cda873', 10); if (u > .8) b += house(k, e[0], e[1] + 30, .62, ['#f0c9a8', '#d8dfe4', '#e9dcb0', '#d9b7a8', WALL][i], true); }); return b + k.c(180, 200, 12, k.leaf, k.ink, 2.4); },
    busstop: function (k, v) { return k.l(110, 60, 110, 178, '#6f7c80', 6) + k.r(82, 34, 56, 40, k.blue, k.ink, 8) + k.r(90, 44, 40, 18, k.white, k.ink, 4, 1.6) + k.c(100, 64, 4, k.ink, 0) + k.c(121, 64, 4, k.ink, 0) + k.r(166, 146, 130, 11, k.wood, k.ink, 3) + k.l(182, 157, 182, 178, '#6b4a33', 5) + k.l(280, 157, 280, 178, '#6b4a33', 5); },
    stairs: function (k, v) { var b = ''; for (var i = 0; i < 6; i++) b += k.r(70 + i * 36, 176 - i * 20 - 20, 216 - i * 36, 20, i < v * 6 ? '#ffe2a0' : '#d9c7a0', k.ink, 1, 1.8); return b; },
    kitchen: function (k, v) { return k.r(30, 140, 300, 40, k.wood, k.ink, 3) + kettle(k, 180, 128, .35, .6); },
    school: function (k, v) { return k.r(60, 34, 240, 84, '#3f6f5e', k.wood, 4, 7) + k.r(96, 148, 74, 10, k.wood, k.ink, 2) + k.r(190, 148, 74, 10, k.wood, k.ink, 2) + k.l(106, 158, 106, 178, '#6b4a33', 5) + k.l(160, 158, 160, 178, '#6b4a33', 5) + k.l(200, 158, 200, 178, '#6b4a33', 5) + k.l(254, 158, 254, 178, '#6b4a33', 5); },
    trade: function (k, v) { return k.r(50, 146, 260, 12, k.wood, 0, 3) + k.p('M174 146h12l-3-92h-6z', k.wood) + k.l(104, 62, 256, 62, '#8f6a24', 5) + k.l(104, 62, 84, 108, k.ink, 1.6) + k.l(104, 62, 124, 108, k.ink, 1.6) + k.l(256, 62, 236, 108, k.ink, 1.6) + k.l(256, 62, 276, 108, k.ink, 1.6) + k.p('M76 108H132Q120 124 104 124Q88 124 76 108Z', k.gold) + k.p('M228 108H284Q272 124 256 124Q240 124 228 108Z', k.gold) + k.g(k.p('M-18 0Q-24-24-12-32H12Q24-24 18 0Z', '#d9b45c') + k.p('M-26 4H-8Q-4-14-17-16Q-30-14-26 4Z', '#8fb3c9'), { x: 104, y: 108, o: .5 + .5 * v }) + k.g(k.c(-8, -6, 9, k.gold) + k.c(8, -6, 9, k.gold) + k.c(0, -16, 9, k.gold), { x: 256, y: 108, o: .5 + .5 * v }); },
    firstlight: function (k, v) { return sky(DARK, 176) + stars(k, .85) + house(k, 74, 176, .9, '#6d6255', false) + house(k, 286, 176, .9, '#6d6255', false) + house(k, 180, 176, 1.25, WALL, v > .2, v > .4) + k.g(k.c(180, 118, 56, k.sun, 0), { o: .24 * v }) + lamp(k, 180, 86, .95, v); },
    homecomfort: function (k, v) { return k.r(122, 46, 116, 130, k.mix('#8a5a3a', '#ffe2a0', .3 + .7 * v), 0, 4) + k.p('M122 46L156 58V186L122 176Z', '#8a5a3a') + lamp(k, 186, 92, 1.05, .3 + .7 * v) + k.r(254, 128, 72, 48, '#d9a889', 0, 10) + k.r(254, 108, 72, 28, '#e3bc9f', 0, 10); },
    firstyes: function (k, v) { return k.r(96, 38, 168, 126, '#f3e2b3', 0, 10) + k.r(108, 50, 144, 102, k.white, 0, 6) + k.g(tick(k, 180, 101, 2.2), { o: .3 + .7 * v }); },
    caliph1: function (k, v) { return k.r(50, 152, 260, 14, k.wood, 0, 3) + k.p('M96 152V56Q96 40 112 42', 'none', '#7d5c3a', 8) + k.r(148, 86, 112, 66, '#f3e2b3', 0, 5) + k.l(164, 106, 242, 106, k.stone, 3) + k.l(164, 124, 224, 124, k.stone, 3) + lamp(k, 284, 104, .95, .3 + .7 * v); },
    nightlamp: function (k, v) { return sky(DARK, 176) + stars(k, .8) + house(k, 64, 176, .95, '#7e715f', false) + house(k, 180, 176, .95, '#7e715f', false) + house(k, 296, 176, .95, '#7e715f', v > .7) + lamp(k, k.lerp(42, 242, v), 146, .9, 1); },
    flour: function (k, v) { return sky(DARK, 176) + stars(k, .65) + house(k, 256, 176, 1.45, '#b9a385', v > .65, v > .65) + k.g(k.p('M-24 0Q-32-34-16-48H16Q32-34 24 0Z', '#e5d4ad') + k.p('M-16-48Q-22-60-10-58H10Q22-60 16-48Z', '#d9c28f'), { x: k.lerp(66, 196, v), y: 186 }) + (v > .6 ? loaf(k, 196, 184, .75) : ''); },
    balance: function (k, v) { return k.p('M174 176h12l-3-112h-6z', k.wood) + k.r(144, 170, 72, 10, k.wood, 0, 3) + k.l(92, 70, 268, 70, '#8f6a24', 6) + k.l(92, 70, 68, 124, k.ink, 1.8) + k.l(92, 70, 116, 124, k.ink, 1.8) + k.l(268, 70, 244, 124, k.ink, 1.8) + k.l(268, 70, 292, 124, k.ink, 1.8) + k.p('M60 124H124Q112 140 92 140Q72 140 60 124Z', k.gold) + k.p('M236 124H300Q288 140 268 140Q248 140 236 124Z', k.gold) + k.c(180, 70, 7, k.gold) + (v > .5 ? tick(k, 180, 40, 1.2) : ''); },
    openwell: function (k, v) { return palm(k, 48, 176, .85) + k.r(122, 112, 94, 64, k.stone, 0, 4) + k.e(169, 112, 47, 13, '#4f93ad') + k.l(128, 112, 128, 56, k.wood, 6) + k.l(210, 112, 210, 56, k.wood, 6) + k.l(122, 56, 216, 56, k.wood, 7) + k.l(169, 58, 169, 96, k.ink, 2) + [244, 282, 316].map(function (x, i) { return k.g(k.p('M-11 0Q-14-18-7-24H7Q14-18 11 0Z', k.clay) + k.e(0, -24, 7, 2.5, '#7fbdd3', 0), { x: x, y: 176, o: Math.max(.2, Math.min(1, v * 3 - i * .5)) }); }).join(''); },
    mushafcopy: function (k, v) { return k.r(34, 152, 292, 12, k.wood, 0, 3) + [92, 180, 268].map(function (x, i) { return k.g(k.r(-26, -34, 52, 34, '#2f6b55', 0, 4) + k.r(-19, -28, 38, 22, 'none', k.gold, 2, 1.8) + k.p('M0-22L5-17L0-12L-5-17Z', k.gold, 0), { x: x, y: 152, o: Math.max(.15, Math.min(1, v * 3 - i * .4)) }); }).join(''); },
    cities: function (k, v) { var E = [[44, 54], [126, 34], [234, 34], [316, 54]]; return E.map(function (e, i) { var u = Math.max(0, Math.min(1, v * 2.2 - i * .22)); return k.p('M180 184Q180 120 ' + k.lerp(180, e[0], u) + ' ' + k.lerp(184, e[1] + 28, u), 'none', '#cda873', 9) + (u > .6 ? house(k, e[0], e[1] + 34, .65, ['#f0c9a8', '#d8dfe4', '#e9dcb0', WALL][i], true) : ''); }).join('') + masjid(k, 180, 178, .6, true); },
    homechild: function (k, v) { return house(k, 136, 176, 1.45, WALL, true, true) + k.r(234, 108, 86, 68, k.wood, 0, 6) + k.r(242, 116, 70, 52, '#f5ecd2', 0, 3) + [0, 1, 2].map(function (i) { return k.g(k.l(252, 130 + i * 13, 300, 130 + i * 13, k.ink, 2.4), { o: Math.max(0, Math.min(1, v * 3 - i * .5)) }); }).join(''); },
    shield: function (k, v) { return k.g(k.c(180, 106, 54, '#8a5a3a') + k.c(180, 106, 42, '#c8963c') + k.c(180, 106, 26, '#8a5a3a') + k.c(180, 106, 11, k.gold), { s: .85 + .15 * v }); },
    inkbook: function (k, v) { return k.r(38, 152, 284, 14, k.wood, 0, 3) + k.p('M72 150Q110 138 148 150Q186 138 224 150V96Q186 84 148 96Q110 84 72 96Z', k.white) + k.l(148, 96, 148, 150, k.stone, 1.6) + [0, 1, 2].map(function (i) { return k.g(k.l(86, 112 + i * 12, 136, 112 + i * 12, k.stone, 2.4) + k.l(160, 112 + i * 12, 210, 112 + i * 12, k.stone, 2.4), { o: Math.max(.2, Math.min(1, v * 3 - i * .4)) }); }).join('') + k.r(256, 126, 28, 26, '#394f56', 0, 5) + k.r(262, 118, 16, 10, '#394f56', 0, 2) + k.l(276, 124, 306, 72, '#8a5a3a', 4); },
    studyroom: function (k, v) { return k.r(44, 46, 126, 10, k.wood, 0, 2) + [58, 78, 98, 118, 138].map(function (x, i) { return k.r(x, 18, 14, 28, ['#2f6b55', '#a94f45', '#6d8fa5', '#c8963c', '#7d6bb0'][i], 0, 2); }).join('') + lamp(k, 250, 62, 1, .4 + .6 * v) + k.r(68, 138, 224, 12, k.wood, 0, 3) + k.p('M130 136Q156 126 180 136Q204 126 230 136V102Q204 92 180 102Q156 92 130 102Z', k.white); },
    manyscrolls: function (k, v) { var b = k.r(48, 154, 264, 12, k.wood, 0, 3), r, i, n = 0; for (r = 0; r < 3; r++) for (i = 0; i < 4 - r; i++, n++) b += k.g(k.r(94 + i * 44 + r * 22, 134 - r * 22, 38, 18, '#f3e2b3', 0, 8) + k.r(108 + i * 44 + r * 22, 134 - r * 22, 10, 18, k.gold, 0, 1), { o: Math.max(.2, Math.min(1, v * 5 - n * .35)) }); return b; },
    teachall: function (k, v) { return house(k, 180, 116, 1.05, WALL, true, true) + [[56, 178], [138, 186], [222, 186], [304, 178]].map(function (p, i) { var u = Math.max(0, Math.min(1, v * 2.4 - i * .2)); return k.p('M180 116Q' + ((180 + p[0]) / 2) + ' 146 ' + k.lerp(180, p[0], u) + ' ' + k.lerp(116, p[1], u), 'none', '#cda873', 7) + (u > .6 ? lamp(k, p[0], p[1] - 18, .55, u) : ''); }).join(''); },
    heavyrock: function (k, v) { return k.sunny(304, 42, 16) + k.p('M102 174Q98 120 144 108Q198 96 244 122Q262 146 254 174Z', k.stone) + k.g(k.r(-62, -18, 124, 36, '#fff3cf', k.gold, 10, 2) + k.t(0, 6, W('One, One', 'أحد أحد'), { s: 16, h: 0 }), { x: 180, y: 60, o: .3 + .7 * v }); },
    adhanhigh: function (k, v) { return masjid(k, 180, 176, 1.25, false) + [0, 1, 2].map(function (i) { var r = 24 + i * 22; return '<path d="M' + (252 + r) + ' ' + (54 - r * .5) + 'Q' + (266 + r * 1.1) + ' 64 ' + (252 + r) + ' ' + (78 + r * .5) + 'M' + (226 - r) + ' ' + (54 - r * .5) + 'Q' + (212 - r * 1.1) + ' 64 ' + (226 - r) + ' ' + (78 + r * .5) + '" fill="none" stroke="' + k.gold + '" stroke-width="3.6" stroke-linecap="round" opacity="' + Math.round(Math.max(0, Math.min(1, v * 2 - i * .3)) * 100) / 100 + '"/>'; }).join(''); },
    pietyscale: function (k, v) { var a = 12 * v, ca = Math.cos(a * D), sa = Math.sin(a * D), lx = 180 - 94 * ca, ly = 64 - 94 * sa, rx = 180 + 94 * ca, ry = 64 + 94 * sa; return k.p('M174 176h12l-3-112h-6z', k.wood) + k.r(142, 170, 76, 10, k.wood, 0, 3) + k.l(lx, ly, rx, ry, '#8f6a24', 6) + k.l(lx, ly, lx - 26, ly + 48, k.ink, 1.6) + k.l(lx, ly, lx + 26, ly + 48, k.ink, 1.6) + k.l(rx, ry, rx - 26, ry + 48, k.ink, 1.6) + k.l(rx, ry, rx + 26, ry + 48, k.ink, 1.6) + k.p('M' + (lx - 34) + ' ' + (ly + 48) + 'H' + (lx + 34) + 'Q' + (lx + 22) + ' ' + (ly + 62) + ' ' + lx + ' ' + (ly + 62) + 'Q' + (lx - 22) + ' ' + (ly + 62) + ' ' + (lx - 34) + ' ' + (ly + 48) + 'Z', k.gold) + k.p('M' + (rx - 34) + ' ' + (ry + 48) + 'H' + (rx + 34) + 'Q' + (rx + 22) + ' ' + (ry + 62) + ' ' + rx + ' ' + (ry + 62) + 'Q' + (rx - 22) + ' ' + (ry + 62) + ' ' + (rx - 34) + ' ' + (ry + 48) + 'Z', k.gold) + k.p('M' + (lx - 14) + ' ' + (ly + 48) + 'Q' + (lx - 18) + ' ' + (ly + 24) + ' ' + lx + ' ' + (ly + 24) + 'Q' + (lx + 18) + ' ' + (ly + 24) + ' ' + (lx + 14) + ' ' + (ly + 48) + 'Z', '#b0653f') + lamp(k, rx, ry + 30, .72, 1) + k.t(lx, ly + 78, W('wealth', 'المال'), { s: 12 }) + k.t(rx, ry + 78, W('piety', 'التقوى'), { s: 13 }); },
    welcome: function (k, v) { return k.r(62, 48, 86, 128, '#ffe2a0', 0, 2) + k.p('M62 48L92 58V184L62 176Z', '#8a5a3a') + k.r(194, 126, 104, 40, '#c4513a', 0, 12) + k.r(194, 102, 104, 34, '#d97666', 0, 12) + lamp(k, 246, 52, .85, .3 + .7 * v); },
    millstone: function (k, v) { return k.e(142, 152, 58, 18, k.stone) + k.e(142, 134, 54, 16, '#b4b5af') + k.c(142, 134, 9, '#5e615e', 0) + k.l(174, 130, 174, 102, k.wood, 6) + k.p('M258 174Q244 134 258 112H286Q300 134 286 174Z', k.clay) + k.e(272, 112, 14, 4, '#7fbdd3', 0); },
    modestlamp: function (k, v) { return k.r(104, 136, 152, 14, k.wood, 0, 3) + k.r(116, 150, 10, 26, k.wood, 0, 0) + k.r(234, 150, 10, 26, k.wood, 0, 0) + k.r(124, 118, 52, 18, '#2f6b55', 0, 3) + lamp(k, 212, 104, 1.05, .3 + .7 * v); },
    tallpillars: function (k, v) { return [62, 136, 220, 294].map(function (x, i) { var h = (118 + (i % 2) * 26) * (.4 + .6 * v); return k.r(x - 16, 176 - h, 32, h, k.stone, 0, 2) + k.r(x - 22, 170 - h, 44, 9, '#b5ac9a', 0, 2); }).join(''); },
    windstorm: function (k, v) { return k.r(0, 0, 360, 176, '#7e8c94', 0) + k.cloud(104, 42, 1.6, '#5c6a72') + k.cloud(256, 38, 1.7, '#5c6a72') + [0, 1, 2, 3].map(function (i) { return k.p('M' + (26 + i * 24) + ' ' + (74 + i * 24) + 'Q' + (140 + i * 20) + ' ' + (62 + i * 24) + ' ' + (270 + i * 16) + ' ' + (80 + i * 24), 'none', '#d8e3e6', 4.5); }).join('') + [88, 156, 224, 286].map(function (x, i) { return k.g(k.r(-16, -12, 32, 22, k.stone, 0, 2), { x: x, y: 166 - (i % 2) * 6, r: (i % 2 ? 18 : -24) * v }); }).join(''); },
    savedcamp: function (k, v) { return k.sunny(296, 44, 15) + palm(k, 72, 176, .95) + [138, 198, 258].map(function (x, i) { return k.g(k.p('M-26 0L0-42L26 0Z', k.white) + k.p('M-7 0L0-18L7 0Z', '#5d4432', 0), { x: x, y: 178, o: .4 + .6 * v }); }).join(''); },
    rockhomes: function (k, v) { return k.p('M26 176L44 48Q180 28 318 52L334 176Z', k.clay) + [96, 180, 264].map(function (x) { return k.p('M' + (x - 18) + ' 176V124Q' + x + ' 104 ' + (x + 18) + ' 124V176Z', '#3b241c', 0) + k.r(x - 24, 98, 48, 8, '#a66240', 0, 2); }).join(''); },
    waterturn: function (k, v) { return k.p('M28 176Q68 82 132 176Z', k.clay) + k.e(196, 162, 68, 16, k.stone) + k.e(196, 160, 56, 11, '#7fbdd3', 0) + k.g(k.r(-68, -16, 136, 32, '#fff3cf', k.gold, 9, 2) + k.t(0, 6, W('do not harm', 'لا تؤذوها'), { s: 14, h: 0 }), { x: 224, y: 74, o: .3 + .7 * v }); },
    sunpass: function (k, v) { var a = k.lerp(20, 160, v); return k.sunny(180 - Math.cos(a * D) * 124, 146 - Math.sin(a * D) * 102, 14) + k.p('M52 178Q126 70 184 62Q254 74 316 178Z', k.earth) + k.p('M154 176Q158 128 184 126Q210 128 212 176Z', '#1b1714', 0); },
    fridaybook: function (k, v) { return k.r(68, 152, 224, 12, k.wood, 0, 3) + k.p('M102 152L152 118M160 152L110 118', 'none', '#7d5c3a', 8) + k.p('M94 114Q112 104 131 114Q150 104 168 114V86Q150 76 131 86Q112 76 94 86Z', k.white) + lamp(k, 240, 112, 1, .35 + .65 * v); },
    basketriver: function (k, v) { return k.r(0, 114, 360, 66, k.deep, 0) + k.p('M0 128Q45 120 90 128T180 128T270 128T360 128', 'none', '#a9d0da', 3) + k.g(k.p('M-26 0Q-20 18 0 18Q20 18 26 0Z', '#c99752') + k.l(-20, 6, 20, 6, '#8a5a3a', 2), { x: k.lerp(66, 258, v), y: 136 }) + k.plant(312, 174, 1, { h: 80, nofl: 1 }) + k.plant(332, 174, .85, { h: 66, nofl: 1 }); },
    steadylight: function (k, v) { return k.r(0, 0, 360, 176, '#464d54', 0) + k.r(126, 36, 108, 110, '#2a333b', 0, 8) + lamp(k, 180, 92, 1.15, .35 + .65 * v) + k.glass('M126 36H234V146H126Z', 2.6); },
    waterskin: function (k, v) { return k.p('M40 176Q140 72 250 176Z', k.earth) + k.g(k.p('M-22 10Q-30-16-8-26L-4-34H8L12-26Q30-16 22 10Q14 26 0 26Q-14 26-22 10Z', '#9a623c') + k.l(-8, -26, 12, -26, k.gold, 4), { x: 138, y: 146 }) + k.r(212, 144, 58, 28, k.white, 0, 10) + k.l(230, 144, 230, 172, k.stone, 2); },
    travelpack: function (k, v) { return k.p('M0 176Q120 144 200 156T360 128V176Z', '#dfc08e') + k.g(k.r(-26, -24, 52, 44, '#9a623c', 0, 8) + k.r(-26, -24, 52, 16, '#b5784d', 0, 6) + k.r(-6, -12, 12, 10, k.gold, 0, 2) + k.r(-20, -34, 40, 12, '#f3e2b3', 0, 5), { x: k.lerp(84, 256, v), y: 144 }); },
    sahihbook: function (k, v) { return k.r(50, 152, 260, 12, k.wood, 0, 3) + [76, 98, 120].map(function (x) { return k.r(x, 128, 16, 24, '#f3e2b3', 0, 3); }).join('') + k.a(148, 134, 194, 134, k.gold, 4) + k.g(k.r(206, 96, 78, 56, '#2f6b55', 0, 5) + k.r(214, 104, 62, 40, 'none', k.gold, 3, 2) + k.p('M245 114L253 124L245 134L237 124Z', k.gold, 0), { o: .35 + .65 * v }); },
    fortyscrolls: function (k, v) { var b = k.r(74, 88, 212, 88, k.wood, 0, 6) + k.r(84, 96, 192, 72, '#6b4a33', 0, 3), i; for (i = 0; i < 16; i++) b += k.g(k.c(102 + (i % 8) * 22, 118 + Math.floor(i / 8) * 26, 8, '#f3e2b3'), { o: Math.max(.2, Math.min(1, v * 4 - i * .15)) }); return b + lamp(k, 180, 48, .8, 1); }
  };
  var SKYOF = { tap: '#efe3c8', sheets: '#efe3c8', garment: '#efe3c8', dish: '#efe3c8', kitchen: '#efe3c8', school: '#efe3c8', scroll: '#efe3c8', stairs: '#efe3c8', trade: '#efe3c8', homecomfort: '#efe3c8', firstyes: '#efe3c8', caliph1: '#efe3c8', balance: '#efe3c8', mushafcopy: '#efe3c8', shield: '#efe3c8', inkbook: '#efe3c8', studyroom: '#efe3c8', manyscrolls: '#efe3c8', pietyscale: '#efe3c8', welcome: '#efe3c8', millstone: '#efe3c8', modestlamp: '#efe3c8', fridaybook: '#efe3c8', sahihbook: '#efe3c8', fortyscrolls: '#efe3c8' }, SOIL = { town: '#6b5a44', cave: '#6b5a44', road: '#6b5a44', prison: '#54504a', sea: '#e0c890', shore: '#e0c890', palace: '#e0c890', walls: SAND, fire: SAND, blocks: SAND, well: SAND, granary: SAND, kaabah: '#e9e2d2', plain: SAND, stopped: SAND, crescent: '#4c5b45', garment: '#cdb183', sheets: '#cdb183', tap: '#b9c9c6', dish: '#cdb183', kitchen: '#cdb183', school: '#cdb183', scroll: '#cdb183', stairs: '#cdb183', trade: '#cdb183', homecomfort: '#cdb183', firstyes: '#cdb183', caliph1: '#cdb183', balance: '#cdb183', mushafcopy: '#cdb183', shield: '#cdb183', inkbook: '#cdb183', studyroom: '#cdb183', manyscrolls: '#cdb183', pietyscale: '#cdb183', welcome: '#cdb183', millstone: '#cdb183', modestlamp: '#cdb183', fridaybook: '#cdb183', sahihbook: '#cdb183', fortyscrolls: '#cdb183', firstlight: '#4e4337', nightlamp: '#4e4337', flour: '#4e4337', steadylight: '#4e4337', heavyrock: SAND, tallpillars: SAND, windstorm: SAND, savedcamp: SAND, rockhomes: SAND, waterturn: SAND, sunpass: SAND, waterskin: SAND, travelpack: SAND, cities: SAND };
  add('walk', { draw: function (t, k, o) {
    var b = '', n = o.p.length, ar = A.ar(), i; for (i = 0; i < n; i++) { var dx = (i - t) * 360 * (ar ? -1 : 1); if (Math.abs(dx) >= 360) continue; var id = o.p[i], v = i ? k.f(t, i - .45, i) : (id === 'fire' ? 0 : k.f(t, -.2, .0)); if (o.v && o.v[i] != null) v = k.key(t, o.v[i]); b += k.g(k.bg(SKYOF[id] || k.sky) + ground(k, 176, SOIL[id] || '#b9cf8f') + PLACE[id](k, v), { x: dx }); }
    var s = o.l && o.l[Math.round(t)]; return b + (s ? k.g(k.r(-k_w(s), -15, 2 * k_w(s), 29, k.white, k.ink, 9) + k.t(0, 5, s, { s: 15, h: 0 }), { x: 180, y: 201 }) : '');
    function k_w(q) { return Math.max(38, A.L(q).length * (ar ? 3.9 : 4.3) + 14); }
  } });

  /* ---------- stories told with things ---------- */
  add('cloth', { draw: function (t, k) {
    var a = 1 - k.f(t, .2, .9), sp = k.f(t, 1.1, 2), up = k.f(t, 2.1, 3), b = k.bg('#efdcb0') + ground(k, 150, SAND), i, L = up * 44; b += k.g(k.r(110, 104, 140, 72, '#8a5a3a', k.ink, 6, 2.4) + k.p('M110 104Q180 66 250 104Z', '#a06b45', k.ink, 2.4) + k.r(170, 100, 20, 22, k.gold, k.ink, 3) + [40, 76, 284, 322].map(function (x, m) { return k.g(k.p('M-16 0Q-24-22-8-30H8Q24-22 16 0Z', ['#6d8fa5', '#c9825a', '#7fa15a', '#7d6bb0'][m], k.ink, 2) + k.l(-9, -30, 9, -30, '#6b4a33', 4), { x: x, y: 190 }); }).join(''), { o: a });
    if (a < .98) { var C = [[70, 128, '#a94f45'], [290, 128, '#3f6f5e'], [40, 196, '#6d8fa5'], [320, 196, k.gold]], cy = 162; b += k.g((sp > .02 ? k.p('M' + k.lerp(180, 96, sp) + ' ' + (k.lerp(cy, 136, sp) - L) + 'Q180 ' + (146 - L + up * 26) + ' ' + k.lerp(180, 264, sp) + ' ' + (k.lerp(cy, 136, sp) - L) + 'L' + k.lerp(180, 296, sp) + ' ' + (k.lerp(cy, 192, sp) - L) + 'Q180 ' + (206 - L + up * 30) + ' ' + k.lerp(180, 64, sp) + ' ' + (k.lerp(cy, 192, sp) - L) + 'Z', '#f0e3c4', k.ink, 2.4) : '') + k.e(180, k.lerp(166, 164, sp) - L + up * 20, 27, 17, '#26292b', k.ink, 2.4) + k.p('M' + 166 + ' ' + (158 - L + up * 20) + 'q8-6 18-4', 'none', '#6d7478', 3), { o: 1 - a }); C.forEach(function (c, m) { var x = [96, 264, 64, 296][m], y = [136, 136, 192, 192][m]; b += k.g(k.a(c[0], c[1] - 40, k.lerp(c[0], x, sp), k.lerp(c[1], y, sp) - L - 6, c[2], 6), { o: (1 - a) * (up > .02 ? 1 : .8) }); }); }
    return b;
  } });

  /* an empty place becomes a town: the masjid, then homes joined in pairs, then an agreement around them all */
  add('city', { draw: function (t, k) {
    var m = k.f(t, .15, 1), j = k.f(t, 1.1, 2), z = k.on(t, 3), P = [[52, 74], [108, 44], [252, 44], [308, 74], [52, 168], [112, 196], [248, 196], [308, 168]], b = k.bg('#d3c791'), i; [[24, 120], [336, 122], [180, 30]].forEach(function (p) { b += palm(k, p[0], p[1] + 12, .42); });
    [[0, 1], [2, 3], [4, 5], [6, 7]].forEach(function (q) { b += k.g(k.l(P[q[0]][0], P[q[0]][1] - 10, P[q[1]][0], P[q[1]][1] - 10, k.gold, 6), { o: j }) + k.g(loaf(k, (P[q[0]][0] + P[q[1]][0]) / 2, (P[q[0]][1] + P[q[1]][1]) / 2 - 12, .55), { o: j }); });
    P.forEach(function (p, n) { b += house(k, p[0], p[1], .56, n % 2 ? '#d8dfe4' : WALL, j > .6, j > .6); }); b += k.r(128, 84, 104, 62, '#e2d2a6', k.ink, 2) + k.g(k.r(128, 146 - 62 * m, 104, 62 * m, '#c79d6c', k.ink, 1) + (m > .6 ? [142, 162, 198, 218].map(function (x) { return k.r(x - 4, 96, 8, 50, k.earth, k.ink, 1, 1.6); }).join('') + k.p('M122 96Q180 74 238 96L232 84Q180 62 128 84Z', k.leaf, k.ink, 2) + k.r(170, 116, 20, 30, '#5d3a28', k.ink, 1) : ''), {});
    return b + k.g('<ellipse cx="180" cy="118" rx="166" ry="96" fill="none" stroke="' + k.red + '" stroke-width="4" stroke-dasharray="10 7"/>', { o: z });
  } });

  add('turnback', { draw: function (t, k) {
    var ar = A.ar(), b = k.bg(k.sky) + ground(k, 66, '#a9c07a') + k.p('M178 220Q176 160 180 130Q190 96 270 74', 'none', '#e8d3a0', 26) + k.p('M178 220Q176 160 180 130Q170 96 84 78', 'none', '#cdb183', 22), P = function (u) { return u < 1 ? [k.lerp(178, 180, u), k.lerp(206, 132, u)] : u < 2 ? [k.lerp(180, 104, u - 1), 132 - Math.sin((u - 1) * 1.57) * 46] : u < 3 ? [k.lerp(104, 180, u - 2), k.lerp(86, 132, u - 2)] : [k.lerp(180, 256, u - 3), 132 - Math.sin((u - 3) * 1.57) * 50]; }, u = k.key(t, [.3, 2, 2.5, 4]), p = P(u), i;
    b += k.p('M52 80l14-30l14 30zM76 82l12-26l12 26z', k.stone, k.ink, 2) + lamp(k, 296, 62, .8, k.f(t, 2.4, 3)); for (i = 0; i < u * 5; i++) { var q = P(i / 5); b += k.g(k.e(-3, 0, 3, 5, '#8a6a42', 0) + k.e(4, 6, 3, 5, '#8a6a42', 0), { x: q[0], y: q[1], o: .75 }); }
    b += k.g(k.l(0, 0, 0, -44, k.wood, 6) + k.p('M0-44H34L42-36L34-28H0Z', k.white, k.ink, 2), { x: 206, y: 156 }); return b + k.c(p[0], p[1], 10, k.red, k.white, 2.6) + (t > 1.5 && t < 2.6 ? k.g(k.p('M132 116Q96 128 100 100', 'none', k.red, 4) + k.a(102, 112, 134, 124, k.red, 4), { o: k.at(t, 2) }) : '');
  } });

  /* a ship built where there is no sea, and then the water comes */
  add('flood', { live: true, draw: function (t, k, o, c) {
    c = c || 0; var bd = k.f(t, .1, 1), rn = k.f(t, 1.4, 2) * (1 - k.f(t, 2.6, 3)), w = k.key(t, [0, 0, .45, .8]), wy = 196 - w * 92, b = k.bg(k.mix(k.sky, '#7f97a3', rn)) + (t > 2.6 ? k.g(k.sunny(300, 38, 15), { o: k.f(t, 2.6, 3) }) : '') + k.p('M0 176Q40 90 92 134Q130 70 176 140Q230 176 360 170V224H0Z', '#dfc08e', k.ink, 2.2), y = Math.min(178, wy + 8), r = w > .1 ? Math.sin(c * 1.4) * 2 : 0, i;
    var ship = k.p('M-84-34Q0-22 84-34Q74 6 48 12H-48Q-74 6-84-34Z', '#a8743f', k.ink, 2.6) + k.p('M-78-20Q0-8 78-20M-68-6Q0 4 68-6', 'none', '#7c5230', 2.4) + (bd > .7 ? k.g(k.r(-42, -60, 84, 30, '#c49a63', k.ink, 3) + k.p('M-50-60L0-78L50-60Z', k.clay, k.ink, 2.4) + k.r(-8, -52, 16, 14, '#5d3a28', k.ink, 2, 1.8), { o: k.f(bd, .7, 1) }) : '');
    b += bd < .98 ? k.g(ship, { x: 232, y: y, o: .25 + .75 * bd }) + k.g([-60, -20, 20, 60].map(function (x) { return k.l(232 + x, 188, 232 + x * 1.1, 128, k.wood, 4); }).join('') + k.r(60, 176, 60, 8, k.wood, k.ink, 1) + k.r(66, 168, 60, 8, k.wood, k.ink, 1), { o: 1 - bd }) : k.g(ship, { x: k.lerp(232, 180, w), y: y, r: r });
    if (w > .01) b += k.g(k.p('M0 ' + wy + 'Q45 ' + (wy - 8) + ' 90 ' + wy + 'T180 ' + wy + 'T270 ' + wy + 'T360 ' + wy + 'V226H0Z', k.deep, k.ink, 2.2), { o: .88 }); if (rn > .02) { b += k.cloud(90, 40, 1.5, '#aebbc0') + k.cloud(250, 34, 1.7, '#9fadb3'); for (i = 0; i < 26; i++) b += k.g(k.l((i * 41) % 356, 60 + (c * 160 + i * 37) % 120, (i * 41) % 356 - 4, 72 + (c * 160 + i * 37) % 120, '#e2eef2', 2.4), { o: rn }); }
    return b;
  } });

  /* down into the dark sea, and up to a shore in the light */
  add('deep', { live: true, draw: function (t, k, o, c) {
    c = c || 0; var d = k.key(t, [0, 1, 1, 0]), dk = k.key(t, [0, .9, .78, 0]), sh = k.f(t, 2.3, 3), top = 92 - d * 150, b = k.bg(k.mix('#cfe7ee', '#f5e6bd', sh)) + k.r(0, top + 6, 360, 420, k.mix(k.deep, '#0d2430', dk), 0), i; b += k.p('M0 ' + top + 'Q45 ' + (top - 10) + ' 90 ' + top + 'T180 ' + top + 'T270 ' + top + 'T360 ' + top + 'V' + (top + 14) + 'H0Z', k.mix(k.deep, '#0d2430', dk), 0);
    b += k.g(k.p('M-60-16Q0-6 60-16Q50 14 34 18H-34Q-50 14-60-16Z', '#a8743f', k.ink, 2.4) + k.l(0, -14, 0, -76, '#6b4a33', 4) + k.p('M4-74Q48-52 40-22H4Z', k.white, k.ink, 2), { x: 120, y: top - 2 + Math.sin(c) * 2, o: 1 - sh }) + k.g(k.p('M230 224Q250 116 370 104V224Z', SAND, k.ink, 2.4) + k.plant(312, 122, .9, { h: 66 }), { o: sh, x: 0, y: d * 150 });
    for (i = 0; i < 9; i++) b += k.g(k.c(30 + (i * 43) % 310, 210 - ((c * 18 + i * 29) % 190), 3 + i % 3, 'none', '#9cc6d2', 1.6), { o: d * .5 }); if (d > .5) b += k.g(k.c(180, 120, 70, '#ffe9ad', 0), { o: .22 * k.at(t, 2) }) + k.g(lamp(k, 180, 120, 1.1, 1), { o: k.at(t, 2) }); return b;
  } });

  /* a tree that loses everything but its roots, and is given it back */
  add('tree', { draw: function (t, k) {
    var lf = k.key(t, [1, .12, .3, 1.15]), wd = k.key(t, [0, 1, .5, 0]), gr = k.mix('#a9c07a', '#dcc69a', wd), b = k.bg(k.mix(k.sky, '#b9c3c4', wd)) + ground(k, 150, gr) + k.p('M172 152Q150 178 116 186M180 152Q180 186 172 210M190 152Q214 176 250 184', 'none', k.earth, 6) + k.p('M164 152Q174 110 166 78L182 88L196 66L194 96Q188 126 200 152Z', k.earth, k.ink, 2.4) + k.p('M168 90Q140 76 124 54M194 82Q220 70 236 46M182 88Q182 56 178 34', 'none', k.earth, 6), i;
    for (i = 0; i < 46; i++) { var a = i * 137.5 * D, r = Math.sqrt(i) * 10.4, x = 180 + Math.cos(a) * r * 1.15, y = 60 + Math.sin(a) * r * .72, on = i / 46 < lf; b += on ? k.g(k.e(0, 0, 9, 6, i % 3 ? k.leaf : '#8fae62', k.ink, 1.2), { x: x, y: y, r: i * 40 }) : i % 3 === 0 ? k.g(k.e(0, 0, 8, 5, '#c9954a', k.ink, 1.2), { x: x + 60 * wd, y: 160 + (i * 7) % 44, r: i * 40, o: wd }) : ''; if (lf > 1 && i % 6 === 0) b += k.c(x, y + 8, 5 * (lf - 1) * 6.6, k.red, k.ink, 1.2); }
    return b + k.g(k.p('M20 60H84Q98 58 92 46M36 78H110Q124 78 122 92M250 98H316Q330 96 324 84', 'none', k.white, 5), { o: k.at(t, 1) });
  } });

  add('ants', { draw: function (t, k) {
    var b = k.bg(k.mix(k.sky, '#e6d6ae', k.on(t, 1))) + ground(k, 72, '#dcbf85') + k.p('M262 116Q300 74 340 116Z', k.earth, k.ink, 2.4) + k.e(300, 112, 15, 7, '#2a211a', k.ink, 2), i, h = k.f(t, 1.1, 2), z = k.f(t, 2.2, 3), ds = k.on(t, 1) * (1 - z); for (i = 0; i < 6; i++) b += k.g(k.c(12 + i * 17, 60 - (i % 2) * 9, 15, '#d8c294', 0), { o: ds * .8 }); b += k.p('M20 178Q120 150 170 166T286 122', 'none', '#c5a468', 9);
    for (i = 0; i < 9; i++) { var u = Math.min(1.1, .06 + i * .1 + h * (1.1) - 0); if (z > 0) u = Math.max(.06 + i * .1, 1.12 - z * (1.06 - i * .1)); if (u > 1) continue; var x = k.lerp(20, 286, u), y = u < .5 ? k.lerp(178, 160, u * 2) : k.lerp(162, 122, Math.pow((u - .5) * 2, 1.4)); b += k.g(k.p('M-7 7L-3 0M0 8V0M7 7L3 0M-7-7L-3 0M0-8V0M7-7L3 0', 'none', k.ink, 1.6) + k.c(-8, 0, 4.4, '#3a2a20', 0) + k.c(0, 0, 3.4, '#3a2a20', 0) + k.c(7, 0, 3.8, '#3a2a20', 0) + (i % 2 ? k.e(9, -7, 6, 4, '#e8d59a', k.ink, 1.2) : ''), { x: x, y: y, r: -14 }); }
    return b + k.plant(60, 118, .9, { h: 50, nofl: 1 }) + k.plant(160, 104, .9, { h: 40 });
  } });

  /* ---------- older learners ---------- */
  /* the same gift twice; only the reason inside is different */
  add('intent', { draw: function (t, k, o) {
    var b = k.bg() + ground(k, 180, k.wood), op = k.f(t, 1.1, 2), u = k.f(t, .1, 1), bx = function (x, l, good) { return (u > .97 ? '' : k.c(x, k.lerp(34, 96, u), 12, k.gold, k.ink, 2.2) + k.c(x, k.lerp(34, 96, u), 7, 'none', '#8f6a24', 1.2)) + k.r(x - 48, 92, 96, 88, '#b9824e', k.ink, 4, 2.4) + k.r(x - 54, 82, 108, 16, '#a06b3c', k.ink, 3) + k.r(x - 16, 87, 32, 6, k.ink, 0, 3) + k.g(k.r(x - 60, 112, 120, 50, good ? '#fff0bf' : k.white, k.ink, 7, 2.2) + k.t(x, 142, l, { s: 14, h: 0 }), { o: op }) + (op < .98 ? k.g(k.t(x, 148, '?', { s: 34, f: k.white, h: '#a06b3c' }), { o: (1 - op) * k.f(t, .5, 1) }) : ''); };
    b += bx(98, o.a, true) + bx(262, o.b, false); return b + (t > 2.3 ? k.g(lamp(k, 98, 44, .95, 1), { o: k.f(t, 2.3, 3) }) : '') + k.t(180, 210, t < 1.5 ? (o.same || W('the same gift', 'العطاء نفسه')) : W('two reasons', 'نيّتان'), { s: 15, h: k.wood });
  } });

  add('isnad', { draw: function (t, k) {
    var ar = A.ar(), X = function (x) { return ar ? 360 - x : x; }, i, b = k.bg(), c = k.on(t, 1), z = k.on(t, 2), w = k.on(t, 3), N = [W('teacher', 'شيخ'), W('teacher', 'شيخ'), W('teacher', 'شيخ'), W('book', 'كتاب')]; b += k.r(60, 20, 240, 48, '#f3e2b3', k.ink, 6) + k.t(180, 50, W('the text: matn', 'النصّ: المتن'), { s: 16, h: 0 });
    for (i = 0; i < 4; i++) { var x = X(54 + i * 84), bad = i === 1 ? w : 0; if (i < 3) b += k.g(k.l(X(54 + i * 84 + 24), 128, X(54 + i * 84 + 60), 128, bad > .5 || (i === 0 && w > .5) ? k.red : k.ink, 5, w > .5 && i < 2 ? '4 8' : ''), { o: c }); b += k.g(k.c(x, 128, 24, k.mix('#fffdf6', '#efb8a8', bad), k.ink, 2.4) + (i === 3 ? k.p('M' + (x - 12) + ' 118Q' + (x - 5) + ' 114 ' + x + ' 119Q' + (x + 5) + ' 114 ' + (x + 12) + ' 118V136Q' + (x + 5) + ' 132 ' + x + ' 137Q' + (x - 5) + ' 132 ' + (x - 12) + ' 136Z', k.gold, k.ink, 1.8) : k.t(x, 134, String(i + 1), { s: 17, h: 0 })) + k.t(x, 170, N[i], { s: 13 }), { o: c }) + k.g(i === 1 && w > .5 ? k.g(k.t(x, 100, '?', { s: 24, f: k.red }), {}) : tick(k, x + 17, 108, .75), { o: z }); }
    return b + k.t(180, 204, w > .5 ? W('one link is weak', 'حلقة ضعيفة') : c > .5 ? W('the chain: isnād', 'السلسلة: الإسناد') : '', { s: 15, f: w > .5 ? k.red : k.ink });
  } });

  /* one spring, several channels. o.n garden names */
  add('spring', { live: true, draw: function (t, k, o, c) {
    c = c || 0; var N = o.n, n = N.length, b = k.bg('#c3cf94'), u = k.f(t, .15, 1), i; N.forEach(function (q, m) { var x = 180 + (m - (n - 1) / 2) * (n > 2 ? 84 : 150), d = 'M180 66Q180 104 ' + (180 + (x - 180) * .7) + ' 118T' + x + ' 166'; b += k.p(d, 'none', '#a98a58', 17) + '<path d="' + d + '" fill="none" stroke="#6fb0c6" stroke-width="11" stroke-linecap="round" pathLength="100" stroke-dasharray="' + Math.round(u * 100) + ' 200"/>' + '<path d="' + d + '" fill="none" stroke="#dff0f4" stroke-width="2.4" stroke-dasharray="4 16" stroke-dashoffset="' + -Math.round(c * 22) % 200 + '" opacity="' + (u > .95 ? .9 : 0) + '"/>' + k.g(k.e(x, 178, 32, 11, '#7c9a4c', k.ink, 1.8) + k.plant(x - 12, 178, .3 + .7 * k.f(t, 1, 2), { h: 34, nofl: 1 }) + k.plant(x + 12, 180, .3 + .7 * k.f(t, 1, 2), { h: 40 }), {}) + k.t(x, 211, q, { s: 13, h: '#c3cf94' }); });
    return b + k.p('M138 74Q132 34 180 28Q228 34 222 74Z', k.stone, k.ink, 2.4) + k.e(180, 68, 34, 11, '#6fb0c6', k.ink, 2.2) + k.t(180, 21, o.s, { s: 14, h: '#c3cf94' });
  } });

  /* next door. o.end: more houses at the last stop */
  add('neighbour', { live: true, draw: function (t, k, o, c) {
    c = c || 0; var ar = A.ar(), X = function (x) { return ar ? 360 - x : x; }, ns = k.key(t, [0, 1, 0, 0]), u = k.f(t, 1.2, 2), z = k.on(t, 3), b = sky(k.mix(k.sky, '#f0d3a2', z * .6)) + ground(k, 170, '#b9cf8f') + k.g(house(k, X(20), 132, .7, '#d9b7a8', true) + house(k, X(180), 118, .6, '#e9dcb0', true) + house(k, X(338), 132, .7, '#d8dfe4', true), { o: z }) + house(k, X(84), 172, 1.6, WALL, true, t > 1.2) + house(k, X(276), 172, 1.6, '#d8dfe4', t < .5 || t > 1.5, u > .8) + k.r(174, 128, 12, 44, k.stone, k.ink, 1), i;
    if (o.need) b += k.g(k.t(X(276), 84, '?', { s: 40, f: k.red }), { o: ns }); else for (i = 0; i < 3; i++) { var q = (c * .5 + i / 3) % 1; b += '<path d="M' + X(122 + q * 40) + ' ' + (96 - q * 16) + 'q' + (ar ? -14 : 14) + ' ' + (14 + q * 14) + ' 0 ' + (30 + q * 30) + '" fill="none" stroke="' + k.red + '" stroke-width="4" stroke-linecap="round" opacity="' + Math.round(ns * (1 - q * .7) * 100) / 100 + '"/>'; }
    return b + (u > .02 ? k.g(k.e(0, 6, 28, 7, k.white, k.ink, 2) + loaf(k, 0, -1, .8), { x: X(k.lerp(104, 246, u)), y: 186 - Math.sin(u * Math.PI) * 18 }) : '') + (o.say && t > 2.4 ? say(k, 180, 40, o.say, { o: k.f(t, 2.4, 3) }) : '');
  } });

  add('tapsave', { draw: function (t, k) {
    var f = k.key(t, [1, 1, 0, 0]), w = k.key(t, [.35, 1, 1, .2]), g = k.on(t, 3), b = k.bg('#e6ecea') + ground(k, 186, '#b9c9c6') + tap(k, 118, 62, 1, f > .5 ? .92 : 0), i; b += k.p('M' + (78 - w * 11) + ' ' + (182 - w * 68) + 'H' + (164 + w * 11) + 'L163 183H79Z', '#7fbdd3', 0) + k.e(121, 182 - w * 68, 43 + w * 11, 3, '#b9e0ea', 0) + k.glass('M66 108H176L164 184H78Z') + (t > .6 && t < 1.8 ? k.g([60, 80, 164, 184].map(function (x, n) { return k.drop(x, 150 + (n % 2) * 24, 7); }).join('') + k.e(122, 194, 82, 8, '#8cc6d8', 0), { o: k.at(t, 1) }) : '');
    return b + k.pot(276, 146) + k.plant(276, 140, .55 + .45 * g, { h: 88, w: .7 * (1 - g) }) + (t > 1.6 && t < 2.6 ? k.g(tick(k, 122, 24, 1.3), { o: k.at(t, 2) }) : '') + (g > .05 ? k.g([0, 1, 2].map(function (n) { return k.drop(k.lerp(190, 256, n / 2), 100 + n * 12, 7); }).join(''), { o: g }) : '');
  } });

  /* a month of thirty days, three missed, three made up */
  add('makeup', { draw: function (t, k) {
    var ar = A.ar(), X = function (x) { return ar ? 360 - x : x; }, b = k.bg(), i, a = k.f(t, .1, 1), u = k.f(t, 2.1, 3); b += k.t(180, 26, W('Ramaḍān', 'رمضان'), { s: 16 }); for (i = 0; i < 30; i++) { var x = X(36 + (i % 10) * 32), y = 52 + Math.floor(i / 10) * 32, ill = i > 10 && i < 14, on = !ill && i / 30 < a; b += k.r(x - 13, y - 13, 26, 26, ill && t > 1.1 ? '#f3d2c6' : on ? '#cfe0b4' : k.white, k.ink, 5, 1.6) + (on ? k.p('M' + (x - 6) + ' ' + y + 'l4 5l8-10', 'none', k.leaf, 3) : ill && t > 1.1 ? k.l(x - 5, y, x + 5, y, k.red, 3) : ''); }
    b += k.t(180, 152, W('after Ramaḍān', 'بعد رمضان'), { s: 16 }); for (i = 0; i < 3; i++) { x = 148 + i * 32; b += k.r(X(x) - 13, 166, 26, 26, u * 3 > i + .5 ? '#cfe0b4' : k.white, k.ink, 5, 1.6) + (u * 3 > i + .5 ? k.p('M' + (X(x) - 6) + ' 179l4 5l8-10', 'none', k.leaf, 3) : ''); } return b;
  } });

  /* steps with a word on each */
  add('steps', { draw: function (t, k, o) {
    var N = o.n, n = N.length, ar = A.ar(), i, b = k.bg(k.sky) + ground(k, 190, '#d9c79c'), w = 330 / n, h = Math.min(36, 140 / n), p = k.f(t, Math.floor(t), Math.floor(t) + 1) + Math.floor(t); for (i = 0; i < n; i++) { var x = ar ? 345 - (i + 1) * w : 15 + i * w, y = 190 - (i + 1) * h, on = i <= t + .3; b += k.r(x, y, w, (i + 1) * h, on ? '#f0d79a' : '#dfe3da', k.ink, 2, 2); var L = wrap(A.L(N[i]), Math.max(7, Math.floor(w / 7.2))); L.forEach(function (q, m) { b += k.g(k.t(x + w / 2, y + 18 + m * 14, q, { s: 13, h: 0 }), { o: on ? 1 : .45 }); }); }
    var X = function (v) { var q = 15 + (v + .5) * w; return ar ? 360 - q : q; }; return b + lamp(k, X(p), 190 - (p + 1) * h - 22 - Math.sin((p % 1) * Math.PI) * 14, .8, 1);
  } });

  /* white cloth takes the colour of the pot it is kept in */
  add('dye', { draw: function (t, k) {
    var i = Math.round(t), u = k.f(t, .2, 1), v = k.f(t, 1.2, 2), b = k.bg('#efe3c8') + ground(k, 178, '#cdb183'), pot = function (x, f) { return k.p('M' + (x - 50) + ' 124H' + (x + 50) + 'Q' + (x + 52) + ' 182 ' + (x + 24) + ' 186H' + (x - 24) + 'Q' + (x - 52) + ' 182 ' + (x - 50) + ' 124Z', '#8f918b', k.ink, 2.4) + k.e(x, 124, 50, 11, f, k.ink, 2.4); }, up = v, y = k.lerp(56, 122, u) - up * 66; var cl = function (x, f) { return k.p('M' + (x - 26) + ' ' + (y - 34) + 'H' + (x + 26) + 'L' + (x + 22) + ' ' + (y + 28) + 'Q' + x + ' ' + (y + 36) + ' ' + (x - 22) + ' ' + (y + 28) + 'Z', f, k.ink, 2.2); };
    b += k.l(30, 16, 330, 16, '#7d5c3a', 6) + k.l(98, 16, 98, y - 34, k.ink, 2) + k.l(262, 16, 262, y - 34, k.ink, 2); return b + cl(98, k.mix('#fffdf6', '#5f8f3e', k.f(t, .8, 2))) + cl(262, k.mix('#fffdf6', '#454a58', k.f(t, .8, 2))) + pot(98, '#5f8f3e') + pot(262, '#4a4846') + k.t(98, 208, W('green dye', 'صبغة خضراء'), { s: 14, h: '#cdb183' }) + k.t(262, 208, W('soot', 'سُخام'), { s: 14, h: '#cdb183' });
  } });

  /* a mind that wanders from the line and is brought back */
  add('wander', { draw: function (t, k) {
    var ar = A.ar(), X = function (x) { return ar ? 360 - x : x; }, i, b = k.bg() + k.l(24, 124, 336, 124, '#d3c39a', 9), d = '', e = k.key(t, [.14, .42, .56, 1]), f = function (u) { var a = u < .22 ? 0 : u < .5 ? Math.sin((u - .22) / .28 * Math.PI) * 74 : u < .62 ? 0 : u < .76 ? -Math.sin((u - .62) / .14 * Math.PI) * 30 : 0; return [24 + u * 312, 124 - a]; }; if (t > .4 && t < 1.6) { b += k.g(k.r(118, 24, 38, 26, k.red, k.ink, 5) + k.c(128, 51, 5, k.ink, 0) + k.c(147, 51, 5, k.ink, 0) + k.c(196, 36, 13, k.sun, k.ink, 2), { o: k.at(t, 1) }); }
    for (i = 0; i <= 60; i++) { if (i / 60 > e) break; var p = f(i / 60); d += (d ? 'L' : 'M') + X(p[0]) + ' ' + p[1]; } b += k.p(d, 'none', k.leaf, 5); var q = f(e); return b + mat(k, X(336) + (ar ? 4 : -4), 124, 24, 36) + k.c(X(q[0]), q[1], 10, k.red, k.white, 2.6) + k.t(180, 190, [W('paying attention', 'حاضر القلب'), W('it wanders', 'يشرد'), W('come back gently', 'ارجع برفق'), W('as often as you need', 'كلّما احتجت')][Math.round(t)], { s: 16 });
  } });

  /* seven days, one promise. o.l words for the last stop */
  add('week', { draw: function (t, k) {
    var ar = A.ar(), D7 = [W('Sat', 'السبت'), W('Sun', 'الأحد'), W('Mon', 'الاثنين'), W('Tue', 'الثلاثاء'), W('Wed', 'الأربعاء'), W('Thu', 'الخميس'), W('Fri', 'الجمعة')], X = function (i) { return ar ? 360 - (32 + i * 49.4) : 32 + i * 49.4; }, b = k.bg(), i, d = k.key(t, [1, 1, 4, 4]); for (i = 0; i < 7; i++) b += k.r(X(i) - 22, 72, 44, 52, i === 6 ? '#ffe9ad' : k.white, k.ink, 6, 1.8) + k.t(X(i), 90, D7[i], { s: 11.5, h: 0 }); b += k.g(k.p('M-9-14Q0-19 9-14V12H-9Z', '#3f7fb0', k.ink, 2) + k.l(-4, -14, -4, 12, k.ink, 1.6), { x: X(6), y: 109, s: .8, o: 1 - k.on(t, 3) }) + k.p('M' + X(d) + ' 70L' + (X(d) + 8) + ' 56H' + (X(d) - 8) + 'Z', k.red, k.ink, 1.8) + k.t(X(d), 48, W('today', 'اليوم'), { s: 13 });
    if (t > .5 && t < 1.6) b += k.g(k.r(X(5) - 23, 71, 46, 54, 'none', k.red, 6, 4) + k.r(X(6) - 23, 71, 46, 54, 'none', k.red, 6, 4) + k.t(180, 30, W('away from home', 'خارج البيت'), { s: 13, f: k.red }), { o: k.at(t, 1) }); if (t > 1.4 && t < 2.7) b += k.g(say(k, 180, 168, W('I will be away. May I bring it today?', 'سأكون غائبًا. هل أحضره اليوم؟'), { s: 13, n: 40 }), { o: k.at(t, 2) });
    if (t > 2.3) b += k.g(k.r(100, 176, 160, 11, k.wood, k.ink, 2) + [120, 138, 156, 204, 222, 240].map(function (x, n) { return k.r(x - 7, 142 + (n % 2) * 4, 14, 34 - (n % 2) * 4, ['#c4513a', '#7fa15a', '#c8963c'][n % 3], k.ink, 1, 1.8); }).join('') + k.r(172, 138, 17, 38, '#3f7fb0', k.ink, 1, 2) + tick(k, 180, 156, .6), { o: k.f(t, 2.3, 3) }); return b;
  } });

  add('stools', { draw: function (t, k) {
    var u = k.f(t, 1.2, 2), b = k.bg('#efe3c8') + k.e(150, 118, 134, 88, '#e5cf9c', k.stone, 2) + k.e(150, 122, 36, 20, '#a94f45', k.ink, 2), i, st = function (x, y, f) { return k.g(k.l(-12, 4, -15, 24, '#6b4a33', 5) + k.l(12, 4, 15, 24, '#6b4a33', 5) + k.e(0, 0, 21, 9, f, k.ink, 2.2), { x: x, y: y }); }, n = 5, A0 = [-40, 32, 104, 176, 248], A1 = [-62, 62, 118, 180, 240]; for (i = 0; i < n; i++) { var an = k.lerp(A0[i], A1[i], u) * D; b += st(150 + Math.cos(an) * 92, 108 + Math.sin(an) * 56, ['#8fb3c9', '#d9a889', '#8fae62', '#e5c46d', '#b9a3cf'][i]); }
    b += st(k.lerp(330, 246, u), k.lerp(170, 110, u), k.red) + (t > .5 && t < 1.7 ? k.g(k.p('M290 60L316 160', 'none', k.red, 4, ' stroke-dasharray="7 7"') + k.t(318, 212, W('left out', 'مُستبعَد'), { s: 14 }), { o: k.at(t, 1) }) : ''); return b + (t > 1.4 ? say(k, 220, 28, W('Come and sit with us', 'تعال اجلس معنا'), { o: k.f(t, 1.4, 2), tx: 14 }) : '') + (t > 2.4 ? lamp(k, 40, 40, .7, k.f(t, 2.4, 3)) : '');
  } });

  /* one made-up day of twenty-four hours. o.h [[hours, colour, name]] */
  add('hours', { draw: function (t, k, o) {
    var ar = A.ar(), X = function (x) { return ar ? 360 - x : x; }, b = k.bg(), i = 0, H = o.h; H.forEach(function (h, s) { for (var n = 0; n < h[0]; n++, i++) { var x = X(33 + (i % 12) * 26.8), y = 46 + Math.floor(i / 12) * 42, on = s ? k.on(t, s) : 1; b += k.r(x - 12, y - 17, 24, 34, k.white, k.ink, 5, 1.4) + k.g(k.r(x - 12, y - 17, 24, 34, h[1], k.ink, 5, Math.round(t) === s ? 2.6 : 1.4), { o: on }); } var kx = X(30 + (s % 2) * 206), ky = 138 + Math.floor(s / 2) * 24; b += k.g(k.r(kx - 7, ky - 12, 15, 15, h[1], k.ink, 4, 1.6) + k.t(kx + (ar ? -14 : 14), ky + 1, h[2], { a: ar ? 'r' : 'l', s: 13, h: 0 }), { o: s ? .25 + .75 * k.on(t, s) : 1 }); }); return b;
  } });

  /* a tin turned round to the words that matter */
  add('tin', { draw: function (t, k) {
    var ar = A.ar(), u = k.f(t, .15, 1), z = k.on(t, 2), q = k.on(t, 3), sx = Math.cos(u * Math.PI), b = k.bg('#efe3c8') + ground(k, 188, '#cdb183') + k.r(92, 28, 176, 160, '#c4513a', k.ink, 12, 2.6) + k.e(180, 30, 88, 12, k.steel, k.ink, 2.4) + k.e(180, 188, 88, 10, '#9c3f2c', k.ink, 2.4); b += sx > 0 ? k.g(k.c(0, 0, 44, '#ffe9ad', k.ink, 2.4) + k.p('M-20 6Q0-30 20 6Q0 22-20 6Z', '#e8743a', k.ink, 2) + k.p('M0-18l4-10', 'none', k.leaf, 4), { x: 180, y: 110, sx: Math.max(.04, sx) }) : k.g(k.r(-78, -62, 156, 124, k.white, k.ink, 4, 2) + k.t(0, -42, W('ingredients', 'المكوّنات'), { s: 14, h: 0 }) + [W('sugar', 'سكّر'), W('water', 'ماء'), W('gelatine', 'جيلاتين'), W('fruit', 'فاكهة')].map(function (w, i) { return (i === 2 && z > .02 ? k.g(k.r(-68, -32 + i * 22, 136, 21, k.sun, k.red, 5, 2.4), { o: z }) : '') + k.t(0, -16 + i * 22, w, { s: 14, h: 0 }); }).join(''), { x: 180, y: 112, sx: Math.max(.04, -sx) });
    return b + (q > .02 ? say(k, ar ? 58 : 302, 40, W('Where is it from?', 'من أين هو؟'), { o: q, s: 14, tx: ar ? 34 : -34, n: 12 }) : '');
  } });

  /* a trader’s scale: a thumb on the pan, then none */
  add('scales', { draw: function (t, k) {
    var th = k.key(t, [0, 1, 0, 0]), a = k.key(t, [0, 8, -13, 0]), sk = k.key(t, [.72, .72, .72, 1]), b = k.bg(k.sky) + ground(k, 188, '#d9c79c') + k.p('M174 188h12l-3-138h-6z', k.wood, k.ink, 2.2) + k.r(140, 182, 80, 10, k.wood, k.ink, 3), ca = Math.cos(a * D), sa = Math.sin(a * D), lx = 180 - 104 * ca, ly = 54 - 104 * sa, rx = 180 + 104 * ca, ry = 54 + 104 * sa, pan = function (x, y) { return k.l(x, y, x - 36, y + 66, k.ink, 1.8) + k.l(x, y, x + 36, y + 66, k.ink, 1.8) + k.p('M' + (x - 44) + ' ' + (y + 66) + 'H' + (x + 44) + 'Q' + (x + 32) + ' ' + (y + 84) + ' ' + x + ' ' + (y + 84) + 'Q' + (x - 32) + ' ' + (y + 84) + ' ' + (x - 44) + ' ' + (y + 66) + 'Z', k.gold, k.ink, 2.2); };
    b += k.l(lx, ly, rx, ry, '#8f6a24', 7) + k.l(lx, ly - 1.4, rx, ry - 1.4, '#d8b056', 2) + k.c(180, 54, 7, k.gold, k.ink, 2) + k.p('M' + (lx - 22) + ' ' + (ly + 65) + 'v-26h12v-9h20v9h12v26z', '#7e8a8d', k.ink, 2.2) + k.t(lx, ly + 58, W('1 kg', '١ كغ'), { s: 12, h: 0, f: k.white }) + k.g(k.p('M-26 0Q-34-34-17-44H17Q34-34 26 0Z', '#d9b45c', k.ink, 2.2) + k.p('M-9-44Q0-54 9-44', 'none', k.ink, 3), { x: rx, y: ry + 65, s: sk }) + pan(lx, ly) + pan(rx, ry);
    b += k.g(k.a(rx + 24, ry + 14, rx + 24, ry + 58, k.red, 7), { o: th }); return b + k.t(180, 211, [W('a sack to sell', 'كيس للبيع'), W('pressed down in secret', 'ضُغطت خفية'), W('let go: it was short', 'رُفع الضغط: ناقص'), W('full weight', 'وزن وافٍ')][Math.round(t)], { s: 15, h: '#d9c79c' });
  } });

  /* a flame in the wind, behind glass */
  add('flame', { live: true, draw: function (t, k, o, c) {
    c = c || 0; var w = k.key(t, [0, 1, 1, .1]), g = k.f(t, 1.2, 2), ln = w * (1 - g), f = Math.sin(c * 9) * 3 * ln, b = k.bg(k.mix('#28404e', DARK, .4)) + stars(k, .5) + ground(k, 184, '#4d4336'), i; b += k.g(k.c(180, 112, 88, k.sun, 0), { o: .16 + .12 * g }) + k.r(140, 168, 80, 16, k.gold, k.ink, 4) + k.r(168, 138, 24, 30, '#f2ead6', k.ink, 3) + k.l(180, 138, 180, 128, k.ink, 3) + k.p('M172 132Q' + (160 + ln * 34 + f) + ' 104 ' + (180 + ln * 44 + f) + ' ' + (76 + ln * 24) + 'Q' + (202 + ln * 24) + ' 108 188 132Q180 138 172 132Z', '#f0a03c', k.ink, 1.6) + k.p('M176 131Q' + (172 + ln * 20) + ' 114 ' + (181 + ln * 24) + ' 104Q' + (190 + ln * 10) + ' 118 185 131Z', '#ffe9ad', 0);
    b += k.g(k.glass('M146 168V76Q146 50 180 48Q214 50 214 76V168Z', 4) + k.r(168, 38, 24, 12, k.gold, k.ink, 3) + k.l(157, 84, 157, 138, k.white, 3), { o: g }); for (i = 0; i < 4; i++) { var x = ((c * 90 + i * 97) % 240) - 40; b += k.g(k.p('M' + x + ' ' + (62 + i * 28) + 'h44q12-2 8-12', 'none', '#a9c1c9', 4), { o: w * (x > 100 && g > .5 ? .15 : .8) }); } return b;
  } });

  /* a phone that fills, is put down, and is handed to someone trusted */
  add('phone', { draw: function (t, k) {
    var i, n = k.key(t, [1, 6, 6, 0]), d = k.f(t, 2.1, 3), sh = k.on(t, 2) * (1 - d), b = k.bg('#efe3c8') + ground(k, 190, '#cdb183') + k.r(230, 144, 104, 46, k.wood, k.ink, 4) + k.p('M224 144H340L328 122H236Z', '#b58452', k.ink, 2.4), ph = k.r(-40, -76, 80, 152, '#2e3d44', k.ink, 13, 2.6) + k.r(-33, -64, 66, 124, k.mix('#cfe7ee', '#39505a', d), 0, 5); for (i = 0; i < 6; i++) { var u = Math.max(0, Math.min(1, n - i)); if (u > .02) ph += k.g(k.r(-29, -60 + i * 20, 58, 16, i === 3 && t > 1.2 ? '#e8a48f' : k.white, k.ink, 5, 1.4) + k.c(-20, -52 + i * 20, 4, ['#c4513a', '#c8963c', '#7d6bb0'][i % 3], 0) + k.l(-10, -52 + i * 20, 20, -52 + i * 20, k.stone, 3), { o: u }); }
    b += k.g(ph, { x: k.lerp(120, 282, d), y: k.lerp(102, 136, d), s: k.lerp(1, .42, d), r: d * 90 }); if (d > .6) b += k.g(k.r(230, 144, 104, 46, k.wood, k.ink, 4) + k.t(282, 172, W('until morning', 'حتى الصباح'), { s: 13, h: 0 }), { o: k.f(d, .6, 1) }) + k.g(crescent(k, 100, 62, 24, k.gold), { o: d }); return b + (sh > .02 ? k.g(say(k, 262, 62, W('Can you look at this with me?', 'هل تنظر إلى هذا معي؟'), { n: 16, s: 14, tx: -50 }), { o: sh }) : '');
  } });

  add('thanks', { draw: function (t, k, o) {
    var b = k.bg('#efe3c8') + ground(k, 180, '#cdb183') + k.r(16, 28, 100, 88, k.sky, 0, 4) + k.p('M18 114Q46 74 66 96T114 82V114Z', '#8fae62', k.ink, 1.8) + k.sunny(88, 54, 9) + k.glass('M16 28H116V116H16Z', 2.6) + k.r(130, 140, 100, 11, k.wood, k.ink, 3) + k.l(142, 151, 142, 180, '#6b4a33', 5) + k.l(218, 151, 218, 180, '#6b4a33', 5) + loaf(k, 162, 130, .85) + k.c(202, 128, 11, k.red, k.ink, 2) + k.p('M202 118l3-7', 'none', k.leaf, 3) + house(k, 296, 176, 1.25, WALL, true, true); [[66, 72, 64], [180, 132, 58], [296, 134, 62]].forEach(function (p, n) { b += k.g('<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="' + p[2] + '" ry="' + (n === 1 ? 36 : 54) + '" fill="none" stroke="' + k.red + '" stroke-width="4"/>', { o: k.at(t, n) }); }); return b + (t > 2.3 ? say(k, 232, 40, HAMD, { o: k.f(t, 2.3, 3), s: 16 }) : '');
  } });

  /* the right side first: at the dish, and at the door of the masjid */
  add('right', { draw: function (t, k) {
    var u = k.f(t, 1.05, 1.7), v = k.f(t, 1.7, 2), z = 1 - k.f(t, .35, .8), b = ''; if (z > .02) b += k.g(window.Scene.get('dn-meal').draw(0, k, { food: [.8, .8], right: 0 }), { o: 1 }); if (z < .98) { var q = k.bg('#b9c9c6') + k.r(60, 0, 240, 104, '#b7685c', k.ink, 0, 2.4) + k.l(64, 34, 296, 34, '#e5b97a', 3) + k.l(64, 70, 296, 70, '#e5b97a', 3) + k.r(60, 100, 240, 12, k.wood, k.ink, 0) + k.t(180, 22, W('masjid', 'المسجد'), { s: 14, h: '#b7685c' }), shoe = function (x) { return k.g(k.p('M-9 6Q-11-18 0-21Q11-18 9 6Q8 20 0 21Q-8 20-9 6Z', '#8a5a3a', k.ink, 1.8) + k.p('M-7-4Q0-13 7-4', 'none', '#e0bd84', 3), { x: x, y: 166 }); };
    q += k.r(26, 138, 74, 54, '#c49a63', k.ink, 4) + shoe(48) + shoe(78) + k.t(63, 210, W('shoes stay here', 'الأحذية هنا'), { s: 13, h: '#b9c9c6' }) + foot(k, 162, k.lerp(166, 62, v), '#e8d3a0', false) + foot(k, 200, k.lerp(166, 62, u), k.sun, true) + k.g(k.a(236, 176, 236, 124, k.red, 5), { o: 1 - u }) + k.t(296, 156, W('right first', 'اليمين أولًا'), { s: 14, h: '#b9c9c6' }); b += k.g(q, { o: 1 - z }); } return b;
  } });

  /* ---------- seerah, prophets, creed, fiqh, and senior lessons ---------- */
  add('elephant', { draw: function (t, k) {
    var st = k.on(t, 1) * (1 - k.f(t, 2.2, 2.8)), bd = k.f(t, 1.8, 2.6) * (1 - k.f(t, 2.8, 3)), hm = k.on(t, 3), b = sky(k.mix(k.mix(k.sky, '#9aa8b0', st), '#f2d8a7', hm)) + ground(k, 172, SAND) + k.p('M0 172Q56 112 118 172M248 172Q306 116 360 172', '#d2b27c');
    b += kaabah(k, 180, 174, .95);
    if (st > .02) for (var i = 0; i < 6; i++) b += k.g(k.c(24 + i * 20, 152 - (i % 2) * 14, 16 + (i % 3) * 5, '#8c8376', 0), { o: st * .85 });
    if (bd > .02) [[86, 62], [134, 48], [186, 56], [238, 46], [282, 64]].forEach(function (p, i) { b += k.g(k.p('M-14 4Q-7-8 0 0Q7-8 14 4', 'none', '#36454a', 3), { x: p[0] + (1 - bd) * 40, y: p[1] + Math.sin(i * 2) * 6, o: bd }); });
    return b + (hm > .02 ? k.g(house(k, 294, 174, .95, WALL, true, true) + lamp(k, 294, 88, .85, hm), { o: hm }) : '');
  } });

  add('pasture', { draw: function (t, k) {
    var u = k.f(t, 1.2, 2.3), ev = k.on(t, 2), b = sky(k.mix(k.sky, '#eec08b', ev * .7)) + k.p('M0 132Q90 96 186 124T360 112V224H0Z', k.grass) + k.p('M260 128Q308 106 360 138V176H256Z', k.stone);
    b += k.r(44, 158, 72, 22, k.stone, 0, 5) + k.e(80, 158, 32, 6, '#7fbdd3', 0) + k.p('M42 184V92Q42 74 58 76', 'none', '#7d5c3a', 6);
    [[116, 154], [148, 166], [174, 148], [198, 168]].forEach(function (p) { b += k.e(p[0], p[1], 14, 9, k.white) + k.c(p[0] - 8, p[1] - 3, 6, k.white, 0) + k.c(p[0] + 8, p[1] - 2, 6, k.white, 0); });
    var sx = k.lerp(296, 162, u), sy = k.lerp(136, 182, u);
    return b + (t > .4 && t < 2.1 ? k.g(k.p('M296 136Q230 194 162 182', 'none', k.gold, 3.4, ' stroke-dasharray="5 6"'), { o: 1 - k.f(t, 1.8, 2.2) }) : '') + k.e(sx, sy, 13, 8, '#fff7de') + (ev > .5 ? tick(k, 180, 54, 1.3) : '');
  } });

  add('hira', { draw: function (t, k) {
    var lt = k.on(t, 1), hm = k.f(t, 1.3, 1.95), bk = k.on(t, 3), b = sky(k.mix(DARK, '#284556', lt * .5)) + stars(k, .85);
    b += k.g(k.p('M0 224L84 74Q164 34 246 84L360 224Z', k.earth) + k.p('M136 164Q144 106 176 104Q208 106 216 164Z', k.mix('#14100d', '#f5cb73', lt * .85)) + (lt > .1 ? k.g(k.c(176, 132, 68, k.sun, 0), { o: .25 * lt * (1 - hm) }) + k.g(k.r(-46, -18, 92, 36, '#fff8e2', k.gold, 10, 2) + k.t(0, 6, W('Read', 'اقرأ'), { s: 17, h: 0 }), { x: 176, y: 52, o: lt * (1 - hm) }) : ''), { o: 1 - hm * .85 });
    if (hm > .02) b += k.g(ground(k, 174, '#5a4d3f') + house(k, 118, 174, 1.35, WALL, true, true) + lamp(k, 118, 86, .95, hm) + k.g(k.p('M216 146Q244 134 272 146Q300 134 328 146V104Q300 92 272 104Q244 92 216 104Z', k.white) + k.l(272, 104, 272, 146, k.stone, 1.8), { o: bk }), { o: hm });
    return b;
  } });

  add('steadfast', { draw: function (t, k, o) {
    var st = k.key(t, [0, 1, .85, 0]), clr = k.on(t, 3), b = sky(k.mix(k.mix(k.sky, '#647680', st), '#f0d7a2', clr * .6)) + ground(k, 174, k.mix(SAND, '#9b8d74', st * .6));
    if (st > .05) { b += k.cloud(86, 44, 1.5, '#6d7b82') + k.cloud(266, 38, 1.6, '#6d7b82'); for (var i = 0; i < 4; i++) b += k.g(k.p('M' + (18 + i * 24) + ' ' + (78 + i * 22) + 'h66q12-2 8-10', 'none', '#c9d7dc', 4), { o: st * .8 }); }
    b += k.r(154, 86, 52, 90, k.stone, 0, 4) + k.r(144, 166, 72, 12, '#7d7f7b', 0, 3) + lamp(k, 180, 62, 1.05, 1) + (clr > .3 ? k.sunny(298, 42, 15) : '');
    var s = o.l && o.l[Math.round(t)]; return b + (s ? k.t(180, 204, s, { s: 15, h: SAND }) : '');
  } });

  add('taif', { draw: function (t, k) {
    var rj = k.on(t, 1) * (1 - k.f(t, 1.8, 2.3)), hp = k.on(t, 2), lt = k.on(t, 3), b = sky(k.mix(k.sky, '#f0d8a8', lt * .5)) + k.p('M0 176L66 56L146 176Z', k.earth) + k.p('M214 176L294 56L360 176Z', k.earth) + ground(k, 172, SAND);
    b += lt < 1 ? k.g(house(k, 160, 172, .9, WALL) + house(k, 206, 172, .75, '#dcc9a3'), { o: 1 - lt }) : ''; if (lt > .02) b += k.g(masjid(k, 176, 172, .8, true), { o: lt });
    if (rj > .02) [[118, 184], [150, 192], [198, 188], [234, 194]].forEach(function (p) { b += k.g(k.e(p[0], p[1], 7, 5, k.stone), { o: rj }); });
    if (hp > .02) b += k.g(k.plant(252, 206, hp, { h: 48 }), { o: hp });
    return b;
  } });

  add('badr', { draw: function (t, k) {
    var nt = k.at(t, 1), dn = k.on(t, 2), b = sky(k.mix(k.mix(k.sky, DARK, nt), '#f2c484', dn)) + stars(k, nt) + (dn > .1 ? k.g(k.sunny(180, k.lerp(168, 72, dn), 16), { o: dn }) : '') + ground(k, 166, k.mix(SAND, '#5c5140', nt * .7));
    [54, 90, 122].forEach(function (x) { b += k.p('M' + (x - 16) + ' 172L' + x + ' 142L' + (x + 16) + ' 172Z', k.white); });
    for (var i = 0; i < 7; i++) b += k.g(k.p('M' + (206 + i * 20) + ' 172L' + (218 + i * 20) + ' 136L' + (230 + i * 20) + ' 172Z', '#5a5f66'), { o: 1 - dn * .75 });
    return b + (nt > .1 ? lamp(k, 90, 112, .9, nt) : '') + k.t(90, 198, W('few', 'قلة'), { s: 14, h: nt > .5 ? '#5c5140' : SAND, f: nt > .5 ? '#fff4d2' : k.ink }) + k.g(k.t(268, 198, W('many', 'كثرة'), { s: 14, h: nt > .5 ? '#5c5140' : SAND, f: nt > .5 ? '#fff4d2' : k.ink }), { o: 1 - dn * .6 });
  } });

  add('fath', { draw: function (t, k, o) {
    var cl = k.f(t, 2.1, 3), op = k.on(t, 2), b = sky(k.mix(k.sky, '#f4dba4', op * .5)) + ground(k, 174, SAND) + kaabah(k, 180, 174, 1.05);
    [[96, 176], [128, 182], [234, 182], [266, 176]].forEach(function (p) { b += k.g(k.r(p[0] - 9, p[1] - 32, 18, 32, k.stone, 0, 2), { o: 1 - cl }); });
    b += house(k, 52, 174, .85, WALL, op > .4, op > .4) + house(k, 308, 174, .85, WALL, op > .4, op > .4);
    var s = o.l && o.l[Math.round(t)]; return b + (s ? k.g(k.r(-96, -15, 192, 30, k.white, k.gold, 9, 1.8) + k.t(0, 6, s, { s: 14, h: 0 }), { x: 180, y: 202 }) : '');
  } });

  add('legacy', { draw: function (t, k, o) {
    var i = Math.round(t), b = sky(i === 2 ? '#e9b785' : k.sky) + ground(k, 174, SAND);
    if (i === 0) { b += k.p('M96 174Q180 54 264 174Z', k.earth); for (var n = 0; n < 8; n++) b += k.p('M' + (28 + n * 42) + ' 182l14-24l14 24z', k.white); }
    else if (i === 1) { b += k.p('M174 174h12l-3-102h-6z', k.wood) + k.l(94, 78, 266, 78, '#8f6a24', 6) + k.p('M66 124H122Q110 138 94 138Q78 138 66 124Z', k.gold) + k.p('M238 124H294Q282 138 266 138Q250 138 238 124Z', k.gold) + lamp(k, 94, 102, .72, 1) + lamp(k, 266, 102, .72, 1); }
    else if (i === 2) { b += masjid(k, 180, 174, 1.25, true); }
    else { b += k.r(56, 154, 248, 12, k.wood, 0, 3) + k.r(94, 114, 74, 40, '#2f6b55', 0, 5) + k.r(102, 120, 58, 28, 'none', k.gold, 3, 1.8) + lamp(k, 232, 118, 1.05, 1) + k.t(131, 188, W('Qurʾān', 'القرآن'), { s: 14, h: SAND }) + k.t(232, 188, W('Sunnah', 'السنة'), { s: 14, h: SAND }); }
    var s = o.l && o.l[i]; return b + (s && i < 3 ? k.t(180, 204, s, { s: 15, h: SAND }) : '');
  } });

  add('measure', { draw: function (t, k) {
    var a = k.key(t, [0, -6, 14, 14]), ca = Math.cos(a * D), sa = Math.sin(a * D), lx = 180 - 98 * ca, ly = 64 - 98 * sa, rx = 180 + 98 * ca, ry = 64 + 98 * sa;
    var b = k.bg(k.sky) + ground(k, 186, '#d9c79c') + k.p('M174 186h12l-3-122h-6z', k.wood) + k.r(140, 180, 80, 10, k.wood, 0, 3) + k.l(lx, ly, rx, ry, '#8f6a24', 6) + k.l(lx, ly, lx - 28, ly + 52, k.ink, 1.6) + k.l(lx, ly, lx + 28, ly + 52, k.ink, 1.6) + k.l(rx, ry, rx - 28, ry + 52, k.ink, 1.6) + k.l(rx, ry, rx + 28, ry + 52, k.ink, 1.6);
    b += k.p('M' + (lx - 36) + ' ' + (ly + 52) + 'H' + (lx + 36) + 'Q' + (lx + 24) + ' ' + (ly + 66) + ' ' + lx + ' ' + (ly + 66) + 'Q' + (lx - 24) + ' ' + (ly + 66) + ' ' + (lx - 36) + ' ' + (ly + 52) + 'Z', k.gold) + k.p('M' + (rx - 36) + ' ' + (ry + 52) + 'H' + (rx + 36) + 'Q' + (rx + 24) + ' ' + (ry + 66) + ' ' + rx + ' ' + (ry + 66) + 'Q' + (rx - 24) + ' ' + (ry + 66) + ' ' + (rx - 36) + ' ' + (ry + 52) + 'Z', k.gold);
    b += k.g(k.p('M-16 0Q-20-26 0-28Q20-26 16 0Z', '#b0653f') + k.c(0, -14, 7, k.gold), { x: lx, y: ly + 52 }) + k.g(lamp(k, rx, ry + 32, .85, 1), { o: k.on(t, 2) });
    return b + k.t(lx, 208, W('wealth', 'المال'), { s: 14, h: '#d9c79c' }) + k.t(rx, 208, W('character', 'الأخلاق'), { s: 14, h: '#d9c79c' });
  } });

  add('tawhid', { draw: function (t, k) {
    var i = Math.round(t), b = k.bg();
    if (i === 0) b = k.bg(k.sky) + k.cloud(140, 44, 1.4) + k.cloud(224, 42, 1.3) + [120, 152, 184, 216, 248].map(function (x) { return k.drop(x, 86 + (x % 3) * 14, 6); }).join('') + ground(k, 166, k.grass) + k.plant(110, 168, .9, { h: 52 }) + k.plant(180, 168, 1, { h: 64 }) + k.plant(250, 168, .85, { h: 50 });
    else if (i === 1) b = sky(DARK, 174) + stars(k, .9) + crescent(k, 180, 74, 24) + ground(k, 174, '#364947');
    else if (i === 2) b = k.bg('#efe3c8') + ground(k, 174, '#cdb183') + kaabah(k, 180, 118, .75) + mat(k, 180, 164, 44, 60, '#2f6b55');
    else { [W('Lord', 'الرب'), W('King', 'الملك'), W('God', 'الإله')].forEach(function (q, n) { var x = 70 + n * 110; b += k.r(x - 46, 56, 92, 92, '#fff5db', k.gold, 12, 2) + k.t(x, 108, q, { s: 17, h: 0 }); }); }
    return b + k.g(k.r(-128, -15, 256, 30, k.white, k.gold, 9, 1.8) + k.t(0, 6, [W('Lord: creates and provides', 'الرب: الخالق الرازق'), W('King: perfect names', 'الملك: الأسماء والصفات'), W('God: worshipped alone', 'الإله: المعبود وحده'), W('Tawḥīd: all three together', 'التوحيد: الثلاثة معًا')][i], { s: 14, h: 0 }), { x: 180, y: 200 });
  } });

  add('dawud', { draw: function (t, k) {
    var i = Math.round(t), b = k.bg(k.sky) + ground(k, 170, k.grass);
    if (i < 2) { var u = k.f(t, .4, 1.2); b += k.p('M244 170V62Q278 52 312 62V170Z', '#6c777c') + k.r(254, 76, 48, 82, '#869298', 0, 4) + k.e(72, 178, 36, 10, '#7fbdd3', 0) + k.c(k.lerp(72, 240, u), k.lerp(168, 96, u) - Math.sin(u * Math.PI) * 54, 7, k.stone); }
    else if (i === 2) { b += k.r(56, 152, 248, 14, k.wood, 0, 3) + k.p('M96 150L106 116L124 134L142 112L160 134L178 116L188 150Z', k.gold) + mat(k, 254, 134, 40, 56, '#2f6b55'); }
    else { b = k.bg(); for (var d = 0; d < 6; d++) b += k.r(34 + d * 50, 74, 42, 54, d % 2 === 0 ? '#cfe0b4' : k.white, k.gold, 8, 1.8) + (d % 2 === 0 ? crescent(k, 55 + d * 50, 100, 9, k.gold) : k.sunny(55 + d * 50, 100, 8)); b += k.t(180, 168, W('fasting every other day', 'يصوم يومًا ويفطر يومًا'), { s: 15 }); }
    return b;
  } });

  add('mihrab', { draw: function (t, k) {
    var i = Math.round(t), b = wall('#efe3c8') + ground(k, 174, '#cdb183');
    if (i === 0) b += k.p('M108 174V84Q108 30 180 26Q252 30 252 84V174Z', '#dfd1b2') + lamp(k, 180, 76, 1, 1) + k.p('M146 154H214L204 174H156Z', k.clay) + date(k, 168, 150, .85) + date(k, 192, 150, .85);
    else if (i === 1) b = k.bg(k.sky) + ground(k, 168, SAND) + palm(k, 132, 172, 1.15) + k.p('M186 168Q234 176 286 168T360 174V224H176Z', '#7fbdd3', 0);
    else b += k.r(68, 52, 224, 108, '#f5ecd2', k.gold, 10, 2) + k.t(180, 98, W('ʿĪsā, peace be upon him', 'عيسى عليه السلام'), { s: 16, h: 0 }) + k.t(180, 128, W('a prophet and servant of Allah', 'نبيّ وعبد لله'), { s: 14, h: 0 });
    return b;
  } });

  add('seal', { draw: function (t, k) {
    var ar = A.ar(), X = function (x) { return ar ? 360 - x : x; }, n = 5, all = k.on(t, 2), b = sky(DARK, 176) + stars(k, .75) + ground(k, 176, '#4f4438');
    for (var i = 0; i < n; i++) { var x = X(54 + i * 63), on = i < 4 ? k.on(t, i < 2 ? 0 : 1) : k.on(t, 2); b += k.p('M' + (x - 20) + ' 176V110Q' + x + ' 82 ' + (x + 20) + ' 110V176Z', i === 4 ? '#f2d085' : '#857763', 0) + lamp(k, x, 136, .75, on); }
    return b + (all > .2 ? k.g(k.c(X(306), 124, 62, k.sun, 0), { o: .22 * all }) + k.t(180, 42, W('one message, for everyone', 'رسالة واحدة للناس كافّة'), { s: 15, f: '#fff4d2', h: DARK }) : '');
  } });

  add('six', { draw: function (t, k, o) {
    var N = o.n, ar = A.ar(), b = k.bg('#e9e0ca');
    N.forEach(function (lbl, i) { var col = i % 3, row = Math.floor(i / 3), x = (ar ? 2 - col : col) * 114 + 66, y = row * 94 + 62, on = i === 0 ? 1 : k.on(t, i); b += k.r(x - 48, y - 38, 96, 76, on > .5 ? '#fff6dc' : '#e0d6be', on > .5 ? k.gold : k.stone, 12, 2) + k.c(x, y - 20, 9, on > .5 ? k.sun : '#c8c0ac', 0) + k.t(x, y + 14, lbl, { s: 13.5, h: 0, o: .55 + .45 * on }); });
    return b;
  } });

  add('unseen', { draw: function (t, k) {
    var i = Math.round(t), b = sky(k.mix('#365269', '#5a839e', i * .35), 224) + k.g(k.p('M144 0H216L264 224H96Z', '#fff2c4', 0), { o: .34 });
    if (i === 0) b += k.t(180, 114, W('created from light, unseen', 'خُلقت من نور ولا نراها'), { s: 16, f: '#fff7dd', h: '#365269' });
    else if (i === 1) b += k.r(122, 126, 116, 62, '#2f6b55', 0, 6) + k.r(132, 134, 96, 46, 'none', k.gold, 3, 2) + k.t(180, 96, W('revelation', 'الوحي'), { s: 16, f: '#fff7dd', h: '#365269' });
    else b += k.r(104, 88, 152, 98, k.white, k.gold, 8, 2) + [0, 1, 2].map(function (n) { return k.l(124, 114 + n * 22, 224, 114 + n * 22, k.stone, 3) + tick(k, 236, 114 + n * 22, .62); }).join('');
    return b;
  } });

  add('books', { draw: function (t, k, o) {
    var ar = A.ar(), N = o.n, b = wall('#efe3c8') + ground(k, 176, '#cdb183');
    N.forEach(function (q, i) { var x = (ar ? 3 - i : i) * 82 + 57, on = i === 0 ? 1 : k.on(t, i), last = i === 3; b += k.g((last && t > 2.4 ? k.g(k.c(x, 122, 42, k.sun, 0), { o: .38 }) : '') + k.r(x - 28, 86, 56, 74, last ? '#2f6b55' : ['#8fb3c9', '#c9825a', '#7d6bb0'][i], last ? k.gold : 0, 6, last ? 2.4 : 0) + k.t(x, 126, q[0], { s: 12.5, f: k.white, h: 0 }) + k.t(x, 198, q[1], { s: 12, h: '#cdb183' }), { o: .35 + .65 * on }); });
    return b;
  } });

  add('horizon', { draw: function (t, k) {
    var i = Math.round(t);
    if (i === 0) return sky('#e8aa72', 160) + k.sunny(180, 148, 18) + ground(k, 156, '#c8b482') + k.p('M146 224L174 156H186L214 224Z', '#e8d7ad', 0);
    if (i === 1) return k.bg('#efe3c8') + ground(k, 176, '#cdb183') + k.p('M174 176h12l-3-102h-6z', k.wood) + k.l(94, 80, 266, 80, '#8f6a24', 6) + k.p('M66 126H122Q110 140 94 140Q78 140 66 126Z', k.gold) + k.p('M238 126H294Q282 140 266 140Q250 140 238 126Z', k.gold) + k.c(94, 118, 8, k.leaf) + k.c(266, 118, 8, k.gold);
    return sky('#f0d49c', 174) + ground(k, 174, k.grass) + k.p('M112 174V96Q112 42 180 38Q248 42 248 96V174Z', '#fff7e0', k.gold, 2.4) + k.t(180, 202, W('Allah is just and merciful', 'الله عدل رحيم'), { s: 15 });
  } });

  add('blossom', { draw: function (t, k) {
    var pr = k.on(t, 1), bl = k.f(t, 1.5, 2.3), b = wall('#efe3c8') + k.p('M86 224V86Q86 28 180 24Q274 28 274 86V224Z', '#e2d5b7', 0);
    b += k.p('M44 166Q126 146 184 120Q238 98 302 92', 'none', k.earth, 8) + k.p('M162 128Q184 96 208 76M218 106Q248 122 276 132', 'none', k.earth, 5);
    if (pr > .02) b += k.g(k.c(180, 108, 66, k.sun, 0), { o: .22 * pr });
    if (bl > .02) [[118, 146], [164, 118], [208, 76], [248, 96], [276, 132], [298, 90]].forEach(function (p, i) { b += k.g(k.e(-9, 0, 10, 5, k.leaf) + k.c(0, -6, 7, '#f5c6c0') + k.c(0, -6, 2.5, k.sun, 0), { x: p[0], y: p[1], s: Math.max(0, Math.min(1, bl * 2 - i * .15)) }); });
    return b;
  } });

  add('tajwid', { draw: function (t, k) {
    var i = Math.round(t), b = k.bg();
    if (i === 0) [86, 180, 274].forEach(function (x, n) { b += k.r(x - 38, 66, 76, 86, '#fff7e0', k.gold, 12, 2) + k.t(x, 116, ['نْ', 'مّ', 'ق'][n], { s: 28, h: 0 }) + k.t(x, 178, [W('clear', 'واضح'), W('held', 'غنّة'), W('crisp', 'مخرج')][n], { s: 13 }); });
    else if (i === 1) b += k.r(44, 86, 272, 44, '#cfe0b4', k.leaf, 14, 2) + k.a(72, 108, 288, 108, k.leaf, 4) + k.t(180, 166, W('give each letter its length and right', 'أعطِ كل حرف مخرجه ومدّه'), { s: 14 });
    else b += k.r(44, 114, 84, 54, '#8fb3c9', 0, 12) + k.r(232, 114, 84, 54, '#d9a889', 0, 12) + [0, 1, 2].map(function (n) { return '<path d="M' + (146 + n * 24) + ' 116Q' + (156 + n * 24) + ' 138 ' + (146 + n * 24) + ' 160" fill="none" stroke="' + k.gold + '" stroke-width="3.6" stroke-linecap="round"/>'; }).join('') + k.t(86, 192, W('reciter', 'مقرئ'), { s: 14 }) + k.t(274, 192, W('learner', 'متعلّم'), { s: 14 });
    return b;
  } });

  add('weigh', { draw: function (t, k) {
    var ar = A.ar(), b = k.bg('#efe7d4'), s1 = k.on(t, 1), s2 = k.on(t, 2), N = [W('Ḥanafī', 'الحنفي'), W('Mālikī', 'المالكي'), W('Shāfiʿī', 'الشافعي'), W('Ḥanbalī', 'الحنبلي')];
    b += k.r(92, 18, 176, 44, '#2f6b55', k.gold, 10, 2) + k.t(180, 46, W('Qurʾān and Sunnah', 'القرآن والسنة'), { s: 15, f: k.white, h: 0 });
    N.forEach(function (nm, i) { var x = (ar ? 3 - i : i) * 84 + 54; b += k.g(k.l(180, 62, x, 118, k.gold, 2.4) + k.r(x - 36, 118, 72, 42, k.white, k.gold, 8, 1.8) + k.t(x, 144, nm, { s: 13, h: 0 }), { o: .35 + .65 * s1 }); });
    return b + (s2 > .05 ? k.g(k.r(74, 174, 212, 34, '#fff2c4', k.gold, 9, 2) + k.t(180, 196, W('authentic evidence comes first', 'الدليل الصحيح هو المقدّم'), { s: 13.5, h: 0 }), { o: s2 }) : '');
  } });

  add('fortygrid', { draw: function (t, k) {
    var ar = A.ar(), X = function (x) { return ar ? 360 - x : x; }, n = Math.round(k.key(t, [1, 8, 24, 40])), b = k.bg(), i;
    for (i = 0; i < 40; i++) { var x = X(40 + (i % 8) * 38), y = 34 + Math.floor(i / 8) * 32, on = i < n; b += k.r(x - 14, y - 12, 28, 24, on ? '#cfe0b4' : k.white, on ? k.leaf : k.stone, 5, 1.5); }
    return b + k.t(180, 206, W('one hadith a week, understood and lived', 'حديث كل أسبوع: فهم وعمل'), { s: 14 });
  } });

  add('twoframes', { draw: function (t, k) {
    var b = k.bg(), s1 = k.on(t, 1), s2 = k.on(t, 2);
    b += k.r(22, 34, 148, 128, '#e3eff2', k.blue, 12, 2) + k.c(96, 86, 22, k.white, k.blue, 3) + k.l(112, 102, 130, 120, k.blue, 5) + k.plant(96, 102, .65, { h: 32, nofl: 1 }) + k.t(96, 146, W('biology: nature', 'الأحياء: الطبيعة'), { s: 13, h: 0 });
    b += k.g(k.r(190, 34, 148, 128, '#f6ebd2', k.gold, 12, 2) + k.r(234, 66, 60, 44, '#2f6b55', k.gold, 5, 1.8) + k.t(264, 146, W('revelation: Creator', 'الوحي: الخالق'), { s: 13, h: 0 }), { o: .35 + .65 * s1 });
    return b + (s2 > .05 ? k.g(k.r(44, 174, 272, 34, k.white, k.gold, 9, 1.8) + k.t(180, 196, W('explaining in an exam is not believing', 'الشرح في الاختبار ليس إيمانًا'), { s: 13, h: 0 }), { o: s2 }) : '');
  } });

  add('aqsa', { draw: function (t, k) {
    var i = Math.round(t), b = k.bg(k.sky) + ground(k, 172, SAND);
    if (i === 0) { b += kaabah(k, 72, 172, .68) + masjid(k, 180, 172, .72, false) + k.g(k.r(-36, -34, 72, 34, '#e6dcc2') + k.p('M-24-34Q-26-66 0-74Q26-66 24-34Z', k.gold) + k.l(0, -74, 0, -84, k.gold, 2.4), { x: 288, y: 172 }); b += k.t(72, 198, W('Makkah', 'مكّة'), { s: 12, h: SAND }) + k.t(180, 198, W('Madinah', 'المدينة'), { s: 12, h: SAND }) + k.t(288, 198, W('Al-Aqṣā', 'الأقصى'), { s: 12, h: SAND }); }
    else if (i === 1) { b += k.r(38, 122, 284, 50, '#dfd2b2', 0, 2) + k.p('M150 172Q156 126 152 96H168Q166 126 174 172Z', k.earth) + k.c(160, 80, 38, k.leaf) + k.c(132, 92, 24, '#6e944c') + k.c(190, 92, 24, '#6e944c'); }
    else if (i === 2) { b += PLACE.balance(k, 1) + k.t(180, 202, W('justice, never harming the innocent', 'العدل ولا أذى للأبرياء'), { s: 14, h: SAND }); }
    else { [W('duʿāʾ', 'الدعاء'), W('giving', 'الصدقة'), W('learning', 'التعلّم'), W('truth', 'الصدق')].forEach(function (q, n) { var x = 54 + n * 84; b += lamp(k, x, 108, .9, 1) + k.t(x, 196, q, { s: 13, h: SAND }); }); }
    return b;
  } });

  add('usul', { draw: function (t, k) {
    var s1 = k.on(t, 1), s2 = k.on(t, 2), b = k.bg(k.sky) + ground(k, 162, k.soil);
    b += k.p('M180 162Q138 184 90 194M180 162V206M180 162Q222 184 270 194', 'none', '#c49a63', 6) + k.t(180, 212, W('roots: Qurʾān and Sunnah', 'الأصول: الكتاب والسنة'), { s: 13.5, f: '#fff4d2', h: k.soil });
    b += k.g(k.r(156, 86, 48, 78, k.earth, 0, 6) + k.t(180, 130, W('method', 'القواعد'), { s: 12.5, f: k.white, h: 0 }), { o: .35 + .65 * s1 });
    b += k.g(k.c(180, 56, 42, k.leaf) + k.c(132, 72, 28, '#749c4b') + k.c(228, 72, 28, '#749c4b') + k.t(180, 58, W('rulings', 'الأحكام'), { s: 14, f: k.white, h: 0 }), { o: s2 });
    return b;
  } });

  add('nisab', { draw: function (t, k) {
    var fl = k.key(t, [.25, .82, .82, .74]), yr = k.on(t, 2), gv = k.f(t, 2.2, 3), b = k.bg() + ground(k, 184, k.wood);
    b += k.r(68, 182 - 110 * fl, 84, 110 * fl, k.gold, 0, 6) + k.glass('M66 56H154V182H66Z') + k.l(52, 112, 168, 112, k.red, 2.4, '5 4') + k.t(110, 46, W('niṣāb', 'النصاب'), { s: 13, f: k.red });
    for (var m = 0; m < 12; m++) { var a = (m / 12 * 360 - 90) * D; b += k.g(k.c(258 + Math.cos(a) * 34, 82 + Math.sin(a) * 34, 5, k.gold), { o: yr }); }
    b += k.g(k.t(258, 86, W('1 year', 'حول'), { s: 13 }), { o: yr });
    b += k.p('M216 156H300Q292 184 258 184Q224 184 216 156Z', k.clay) + (gv > .02 ? k.c(k.lerp(144, 258, gv), k.lerp(100, 152, gv) - Math.sin(gv * Math.PI) * 36, 9, k.gold) : '') + k.t(258, 206, W('2.5% zakāh', '٢٫٥٪ زكاة'), { s: 14, h: k.wood });
    return b;
  } });

  add('homebase', { draw: function (t, k) {
    var S = [W('mercy', 'الرحمة'), W('honest talk', 'الصدق'), W('shared worship', 'العبادة معًا')], b = k.bg(k.sky) + ground(k, 174, k.grass);
    b += house(k, 180, 150, 1.45, WALL, t > 1.2, t > 2.2);
    S.forEach(function (q, i) { var on = i === 0 ? 1 : k.on(t, i), x = 74 + i * 106; b += k.g(k.r(x - 46, 154, 92, 34, on > .5 ? '#f2d99b' : k.stone, 0, 6) + k.t(x, 176, q, { s: 12.5, h: 0 }), { o: .45 + .55 * on }); });
    return b;
  } });

  add('surahmap', { draw: function (t, k, o) {
    var ar = A.ar(), S = o.s, n = S.length, w = 288 / n, cur = Math.round(t), b = k.bg('#efe3c8') + k.r(28, 48, 304, 110, '#f8f0dd', k.gold, 10, 2);
    S.forEach(function (q, i) { var x = ar ? 324 - (i + 1) * w : 36 + i * w, on = i <= cur; b += k.r(x + 3, 62, w - 6, 82, on ? q[1] : '#ebe3cf', 0, 7) + k.t(x + w / 2, 108, q[0], { s: 12, h: 0, o: on ? 1 : .5 }); });
    return b + k.t(180, 34, o.top, { s: 15 }) + (cur === n - 1 ? lamp(k, 180, 190, .65, 1) : '');
  } });

  add('council', { draw: function (t, k) {
    var q = k.on(t, 1), r = k.on(t, 2), b = wall('#efe3c8') + ground(k, 176, '#cdb183') + k.e(180, 128, 102, 46, k.wood);
    [[116, 112], [244, 112], [116, 144], [244, 144]].forEach(function (p) { b += k.r(p[0] - 18, p[1] - 11, 36, 22, '#2f6b55', k.gold, 3, 1.4); });
    b += k.g(k.r(132, 34, 96, 34, '#fff3cf', k.gold, 9, 1.8) + k.t(180, 56, W('new question', 'مسألة جديدة'), { s: 13, h: 0 }), { o: q });
    return b + (r > .05 ? k.g(k.a(180, 68, 180, 104, k.gold, 3.6) + k.r(110, 176, 140, 32, k.white, k.leaf, 8, 1.8) + k.t(180, 197, W('reasoned guidance', 'بيان بالأدلة'), { s: 13.5, h: 0 }), { o: r }) : '');
  } });

  add('fatiha', { draw: function (t, k) {
    var i = Math.round(t), b = k.bg();
    if (i === 0) { for (var n = 0; n < 17; n++) b += mat(k, 38 + (n % 9) * 35, 76 + Math.floor(n / 9) * 56, 22, 32, ['#2f6b55', '#a94f45', '#6d8fa5'][n % 3]); b += k.t(180, 192, W('17 times every day', 'سبع عشرة مرة كل يوم'), { s: 15 }); }
    else if (i === 1) b = sky('#2b4754', 224) + lamp(k, 180, 98, 1.35, 1) + k.t(180, 186, W('praising Allah', 'حمد الله'), { s: 16, f: '#fff4d2', h: '#2b4754' });
    else if (i === 2) b = k.bg('#efe3c8') + k.g(k.c(180, 98, 52, k.sun, 0), { o: .3 }) + lamp(k, 180, 98, 1.1, 1) + k.t(180, 186, W('asking His help', 'الاستعانة به'), { s: 16 });
    else b = k.bg(k.sky) + ground(k, 96, k.grass) + k.p('M146 224L174 96H186L214 224Z', '#f0dfa8', 0) + k.sunny(180, 56, 15) + k.t(180, 196, W('the straight path', 'الصراط المستقيم'), { s: 16, h: k.grass });
    return b;
  } });

  add('hourglass', { draw: function (t, k) {
    var s = k.key(t, [.15, .5, .8, .92]), b = k.bg('#efe3c8') + ground(k, 186, '#cdb183');
    b += k.r(52, 38, 76, 10, k.wood, 0, 3) + k.r(52, 174, 76, 10, k.wood, 0, 3);
    b += k.p('M' + (62 + s * 22) + ' ' + (56 + s * 46) + 'H' + (118 - s * 22) + 'L90 110Z', '#d9a95c', 0) + k.p('M62 172H118L90 ' + (172 - s * 48) + 'Z', '#d9a95c', 0) + k.glass('M60 48H120L96 110L120 174H60L84 110Z', 3);
    var A4 = [W('faith', 'الإيمان'), W('good deeds', 'العمل الصالح'), W('truth', 'الحق'), W('patience', 'الصبر')];
    A4.forEach(function (q, i) { var on = k.on(t, i < 2 ? 1 : 2), x = 236, y = 48 + i * 36; b += k.g(k.r(x - 76, y - 14, 152, 28, '#fff5db', k.gold, 8, 1.8) + k.t(x, y + 5, q, { s: 13.5, h: 0 }), { o: .35 + .65 * on }); });
    return b;
  } });

  add('seedgrow', { draw: function (t, k) {
    var wt = k.on(t, 1), gr = k.f(t, 1.2, 2.5), b = k.bg(k.sky) + ground(k, 168, k.soil);
    b += k.e(180, 174, 12, 7, '#a8743f') + (gr > .05 ? k.plant(180, 170, gr, { h: 108 }) : '');
    if (wt > .05 && t < 2.3) b += k.g([166, 180, 194].map(function (x, i) { return k.drop(x, 86 + i * 16, 7); }).join(''), { o: wt * (1 - k.f(t, 1.8, 2.3)) });
    return b + k.t(180, 204, [W('memorising is the start', 'الحفظ بداية'), W('learn the meaning', 'تعلّم المعنى'), W('live by it', 'اعمل به')][Math.round(t)], { s: 15, f: '#fff4d2', h: k.soil });
  } });

  add('arcstory', { draw: function (t, k) {
    var ar = A.ar(), X = function (x) { return ar ? 360 - x : x; }, P = [[56, 156, W('well', 'البئر')], [138, 92, W('prison', 'السجن')], [222, 92, W('stores', 'الخزائن')], [304, 156, W('reunion', 'اللقاء')]];
    var b = k.bg('#efe7d4') + k.p('M' + X(56) + ' 156Q180 34 ' + X(304) + ' 156', 'none', k.gold, 5, ' stroke-dasharray="6 5"'), cur = Math.round(t);
    P.forEach(function (p, i) { var on = i <= cur; b += k.c(X(p[0]), p[1], on ? 14 : 9, on ? '#2f6b55' : k.white, k.gold, 2.4) + k.t(X(p[0]), p[1] + 34, p[2], { s: 13.5, o: on ? 1 : .5 }); });
    return b + k.t(180, 206, W('patience and planning meet Allah’s plan', 'يلتقي الصبر والتدبير بتدبير الله'), { s: 13.5 });
  } });

  add('bridge', { draw: function (t, k) {
    var br = k.f(t, 1.2, 2.4), op = k.on(t, 2), b = k.bg(k.sky) + ground(k, 166, k.grass) + k.r(124, 164, 112, 60, k.deep, 0) + house(k, 58, 166, .95, WALL, true, true) + house(k, 302, 166, .95, '#d8dfe4', op > .5, op > .5);
    if (t > .4 && t < 1.5) b += k.g(k.r(174, 96, 12, 70, k.red, 0, 3) + cross(k, 180, 76, 1.1), { o: k.at(t, 1) });
    if (br > .05) b += k.g(k.p('M116 168Q180 128 244 168L244 176Q180 142 116 176Z', k.wood) + lamp(k, 180, 114, .85, br), { o: br });
    return b + k.t(180, 206, [W('two neighbours', 'جاران'), W('anger builds a wall', 'الغضب يبني جدارًا'), W('wisdom and character build a bridge', 'الحكمة والخلق يبنيان جسرًا')][Math.round(t)], { s: 13.5, f: k.white, h: k.deep });
  } });

  add('daypillars', { draw: function (t, k) {
    var ar = A.ar(), X = function (x) { return ar ? 360 - x : x; }, i = Math.round(t), b = k.bg('#efe7d4');
    if (i === 0) { b += k.r(24, 96, 312, 46, '#e2d2b0', 0, 8) + k.p('M36 136Q96 42 152 136T288 138', 'none', k.red, 4.5) + k.t(180, 184, W('all-or-nothing leads to burnout', 'الاندفاع المفرط ينقطع'), { s: 14.5 }); }
    else { [48, 114, 180, 246, 312].forEach(function (x) { b += k.r(X(x) - 8, 56, 16, 98, k.gold, 0, 3); });
      [[81, '#8fb3c9', W('study', 'دراسة')], [147, '#8fae62', W('work', 'عمل')], [213, '#d9a889', W('family', 'أسرة')], [279, '#7d6bb0', W('service', 'خدمة')]].forEach(function (q, n) { var on = i >= 2 || n < 2; b += k.g(k.r(X(q[0]) - 22, 82, 44, 52, q[1], 0, 6) + k.t(X(q[0]), 112, q[2], { s: 11, f: k.white, h: 0 }), { o: on ? 1 : .25 }); });
      b += k.t(180, 188, W('five steady pillars hold the whole day', 'خمسة أعمدة ثابتة تنظّم اليوم كلّه'), { s: 14 }); }
    return b;
  } });

  window.Scene.deen = { SALAM: SALAM, BISM: BISM, HAMD: HAMD };
})();
