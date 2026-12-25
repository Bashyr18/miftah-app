/* The laws behind the Lab, apart from any drawing, so each can be tested in code (tools/lab-check.js).
   Units are SI unless a name says otherwise. Every number a simulation shows comes from here. */
var LAW = {};
(function (W) {
  'use strict';
  var PI = Math.PI, RAD = PI / 180, ln = Math.log, exp = Math.exp, sqrt = Math.sqrt, sin = Math.sin, cos = Math.cos;
  W.G = 9.81; W.R = 8.314462618; W.GM = 398600.4418; W.EARTH = 6371;
  function root(f, a, b) { var fa = f(a); for (var i = 0; i < 80; i++) { var m = (a + b) / 2, v = f(m); if ((v > 0) === (fa > 0)) { a = m; fa = v; } else b = m; } return (a + b) / 2; }
  W.root = root;

  /* ---------- motion ---------- */
  /* the exact period of a simple pendulum, whatever the angle: arithmetic-geometric mean */
  W.pendulum = function (L, deg, g) { var a = 1, b = cos((deg || 0) * RAD / 2), t; for (var i = 0; i < 30 && Math.abs(a - b) > 1e-14; i++) { t = (a + b) / 2; b = sqrt(a * b); a = t; } return 2 * PI * sqrt(L / (g || W.G)) / a; };
  W.projectile = function (u, deg, g) { var a = deg * RAD; return { range: u * u * sin(2 * a) / g, height: Math.pow(u * sin(a), 2) / (2 * g), time: 2 * u * sin(a) / g }; };
  /* the same throw through real air: drag grows with the square of the speed. k is drag per kilogram (1/m); 0 is no air */
  W.fly = function (u, deg, g, k) { var a = deg * RAD, x = 0, y = 0, vx = u * cos(a), vy = u * sin(a), dt = Math.max(.002, 2 * vy / g / 1200), p = [[0, 0, 0]], top = 0, t = 0; for (var i = 0; i < 6000; i++) { var f = function (vx, vy) { var s = sqrt(vx * vx + vy * vy); return [-k * s * vx, -g - k * s * vy]; }, a1 = f(vx, vy), a2 = f(vx + a1[0] * dt / 2, vy + a1[1] * dt / 2), nx = x + (vx + a1[0] * dt / 2) * dt, ny = y + (vy + a1[1] * dt / 2) * dt; vx += a2[0] * dt; vy += a2[1] * dt; if (ny < 0) { var q = y / (y - ny); t += dt * q; p.push([x + (nx - x) * q, 0, t]); return { p: p, range: x + (nx - x) * q, height: top, time: t }; } x = nx; y = ny; t += dt; top = Math.max(top, y); p.push([x, y, t]); } return { p: p, range: x, height: top, time: t }; };
  /* a push on level ground: friction holds still until it is beaten, then drags at the same size */
  W.push = function (F, m, mu, moving) { var f = mu * m * W.G; if (!moving && F <= f) return { a: 0, f: F }; return { a: (F - f) / m, f: f }; };
  /* a ball rolling without slipping down a slope: part of the fall goes into spin */
  W.ramp = function (deg, s) { var a = 5 / 7 * W.G * sin(deg * RAD); return { a: a, t: sqrt(2 * s / a), v: sqrt(2 * a * s) }; };
  /* an orbit from its launch: k is the launch speed as a share of the circular speed at r0 (km, km/s, s) */
  W.orbit = function (r0, k) { var vc = sqrt(W.GM / r0), v = k * vc, E = v * v / 2 - W.GM / r0, a = -W.GM / (2 * E), e = Math.abs(k * k - 1), o = { vc: vc, v: v, a: a, e: e, bound: k * k < 2 }; if (o.bound) { o.T = 2 * PI * sqrt(a * a * a / W.GM); o.near = a * (1 - e); o.far = a * (1 + e); } o.hits = o.bound && o.near < W.EARTH; return o; };
  W.moment = function (F, d) { return F * d; };
  W.spring = function (F, k, n, way) { var K = way === 'side' ? k * n : way === 'end' ? k / n : k; return { K: K, x: F / K, E: F * F / (2 * K) }; };
  /* middle load on a plank resting at both ends; mm, N, GPa in, mm out */
  W.I = function (b, d) { return b * d * d * d / 12; };
  W.sag = function (F, Lmm, E, b, d) { return F * Math.pow(Lmm, 3) / (48 * E * 1000 * W.I(b, d)); };
  W.bend = function (F, Lmm, b, d) { return F * Lmm / 4 * (d / 2) / W.I(b, d); };
  W.gear = function (a, b, rpm) { return { rpm: rpm * a / b, torque: b / a }; };
  /* a controller holding a machine that has inertia and drag: y'' = u − 0.6 y' − 0.2 y */
  W.pid = function (kp, ki, kd, n, dt) { var y = 0, v = 0, I = 0, o = [], pe = 1; for (var i = 0; i < n; i++) { var e = 1 - y; I += e * dt; var D = i ? (e - pe) / dt : 0; pe = e; v += (kp * e + ki * I + kd * D - .6 * v - .2 * y) * dt; y += v * dt; o.push(y); } return o; };

  /* ---------- waves and light ---------- */
  W.wave = function (f, l) { return f * l; };
  /* null when no ray gets through: total internal reflection */
  W.snell = function (deg, n1, n2) { var s = n1 * sin(deg * RAD) / n2; return s > 1 ? null : Math.asin(s) / RAD; };
  W.critical = function (n1, n2) { return n1 > n2 ? Math.asin(n2 / n1) / RAD : null; };
  W.fresnel = function (deg, n1, n2) { var t = W.snell(deg, n1, n2); if (t == null) return 1; var a = cos(deg * RAD), b = cos(t * RAD), s = (n1 * a - n2 * b) / (n1 * a + n2 * b), p = (n1 * b - n2 * a) / (n1 * b + n2 * a); return (s * s + p * p) / 2; };
  W.lens = function (f, u) { var v = u === f ? Infinity : f * u / (u - f); return { v: v, m: v === Infinity ? Infinity : v / u, real: v > 0 && v !== Infinity }; };

  /* ---------- electricity ---------- */
  W.circuit = function (V, R, way) { var Rt = way === 'series' ? 2 * R : way === 'parallel' ? R / 2 : R; return { R: Rt, I: V / Rt, P: V * V / Rt }; };
  /* a filament lamp (12 V, 24 W): it heats until it shines away what it is given, and hot tungsten resists more */
  W.lamp = function (V) { if (!V) return { I: 0, R: .43, T: 293 }; var c = 24 / (Math.pow(2700, 4) - Math.pow(293, 4)), R = function (T) { return 6 * Math.pow(T / 2700, 1.2); }, T = root(function (T) { return c * (Math.pow(T, 4) - Math.pow(293, 4)) - V * V / R(T); }, 293, 5000); return { I: V / R(T), R: R(T), T: T }; };
  W.rc = function (V0, R, C, t) { return V0 * exp(-t / (R * C)); };

  /* ---------- heat, gases, atoms ---------- */
  W.density = function (m, V) { return m / V; };
  /* temperature of a block with a heater inside, losing heat to the room as it warms */
  W.heat = function (P, m, c, h, t, T0) { T0 = T0 == null ? 20 : T0; return h ? T0 + P / h * (1 - exp(-h * t / (m * c))) : T0 + P * t / (m * c); };
  W.gas = function (n, C, V) { return n * W.R * (C + 273.15) / V; };                            /* Pa, V in m³ */
  W.decay = function (N0, half, t) { return N0 * Math.pow(.5, t / half); };
  W.poisson = function (m, rnd) { rnd = rnd || Math.random; if (m > 60) return Math.max(0, Math.round(m + sqrt(m) * W.gauss(rnd))); var l = exp(-m), k = 0, p = 1; do { k++; p *= rnd(); } while (p > l); return k - 1; };
  W.gauss = function (rnd) { rnd = rnd || Math.random; return sqrt(-2 * ln(1 - rnd())) * cos(2 * PI * rnd()); };
  /* the share of collisions with enough energy, and how many there are, against the starting warmth */
  W.boltz = function (Ea, K) { return exp(-Ea / (W.R * K)); };
  W.EL = [['H', 'Hydrogen', 'هيدروجين', 0], ['He', 'Helium', 'هيليوم', 2], ['Li', 'Lithium', 'ليثيوم', 4], ['Be', 'Beryllium', 'بيريليوم', 5], ['B', 'Boron', 'بورون', 6], ['C', 'Carbon', 'كربون', 6], ['N', 'Nitrogen', 'نيتروجين', 7], ['O', 'Oxygen', 'أكسجين', 8], ['F', 'Fluorine', 'فلور', 10], ['Ne', 'Neon', 'نيون', 10], ['Na', 'Sodium', 'صوديوم', 12], ['Mg', 'Magnesium', 'مغنيسيوم', 12], ['Al', 'Aluminium', 'ألومنيوم', 14], ['Si', 'Silicon', 'سيليكون', 14], ['P', 'Phosphorus', 'فوسفور', 16], ['S', 'Sulfur', 'كبريت', 16], ['Cl', 'Chlorine', 'كلور', 18], ['Ar', 'Argon', 'أرغون', 22], ['K', 'Potassium', 'بوتاسيوم', 20], ['Ca', 'Calcium', 'كالسيوم', 20]];
  W.shells = function (z) { var o = []; [2, 8, 8, 2].forEach(function (c) { if (z > 0) { o.push(Math.min(z, c)); z -= c; } }); return o; };

  /* ---------- acids ---------- */
  /* pH from the balance of charges, with water's own ions; ka null for a strong acid. Volumes in the same unit. */
  W.ph = function (Ca, Va, Cb, Vb, ka) { var A0 = Ca * Va / (Va + Vb), B0 = Cb * Vb / (Va + Vb); return root(function (p) { var h = Math.pow(10, -p); return h + B0 - 1e-14 / h - (ka == null ? A0 : A0 * ka / (ka + h)); }, 0, 14); };

  /* ---------- living things ---------- */
  /* an enzyme speeds up with warmth, and unfolds past its best: both by the same Boltzmann rule. 1 at its best. */
  function enz(C) { var K = C + 273.15; return exp(-48000 / W.R * (1 / K - 1 / 310.15)) / (1 + exp(300000 / W.R * (1 / 317.15 - 1 / K))); }
  var best = 0, bestAt = 0; for (var q = 0; q < 80; q += .1) if (enz(q) > best) { best = enz(q); bestAt = q; }
  W.ENZ = Math.round(bestAt * 10) / 10;
  W.enzyme = function (C, ph) { var p = ph == null ? 1 : (1 + 2 * Math.pow(10, -2)) / (1 + Math.pow(10, 5 - ph) + Math.pow(10, ph - 9)); return enz(C) / best * p; };
  W.folded = function (C) { return 1 / (1 + exp(300000 / W.R * (1 / 317.15 - 1 / (C + 273.15)))); };
  /* the wolves and the sheep, by fourth-order Runge-Kutta */
  W.prey = function (a, b, c, d, n, dt, x, y) { x = x || 10; y = y || 5; var X = [x], Y = [y], f = function (x, y) { return [a * x - b * x * y, d * x * y - c * y]; }; for (var i = 1; i < n; i++) { var k1 = f(x, y), k2 = f(x + k1[0] * dt / 2, y + k1[1] * dt / 2), k3 = f(x + k2[0] * dt / 2, y + k2[1] * dt / 2), k4 = f(x + k3[0] * dt, y + k3[1] * dt); x += dt / 6 * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]); y += dt / 6 * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]); X.push(x); Y.push(y); } return { x: X, y: Y }; };
  W.cross = function (A, B) { var o = { BB: 0, Bb: 0, bb: 0 }; A.split('').forEach(function (p) { B.split('').forEach(function (q) { o[p + q === 'bB' ? 'Bb' : p + q] += .25; }); }); return o; };
  /* potato in sugar water: cells swell until the wall pushes back as hard as the water pulls (van 't Hoff, elastic wall).
     cell sap 0.3 mol per litre, wall 8 MPa, two fifths of the cell takes no part; then how far it has got in t minutes */
  W.osmosis = function (C, min) { var RT = W.R * 293.15 / 1000, C0 = .3, b = .4, E = 8, v = root(function (v) { return -RT * C0 * (1 - b) / (v - b) + E * Math.max(0, v - 1) + RT * C; }, b + .01, 1.5); return (v - 1) * 100 * (min == null ? 1 : 1 - exp(-min / 25)); };
  /* light falls with the square of the distance; the leaf uses it up to a limit set by carbon dioxide */
  W.light = function (cm) { return 40000 / (cm * cm); };                                         /* 100 at 20 cm */
  W.leaf = function (I, co2) { return 60 * I / (I + 60) * co2 / (co2 + .06); };                  /* bubbles a minute; co2 in % */

  /* ---------- sky ---------- */
  W.moonLit = function (day) { return (1 - cos(2 * PI * day / 29.530588)) / 2; };
  W.tilt = function (n) { return 23.44 * sin(2 * PI * (284 + n) / 365); };                        /* the sun's declination on day n */
  W.sunHigh = function (lat, n, hour) { var d = W.tilt(n) * RAD, p = lat * RAD; return Math.asin(sin(p) * sin(d) + cos(p) * cos(d) * cos((hour - 12) * 15 * RAD)) / RAD; };
  W.sunAz = function (lat, n, hour) { var d = W.tilt(n) * RAD, p = lat * RAD, H = (hour - 12) * 15 * RAD; return (Math.atan2(sin(H), cos(H) * sin(p) - Math.tan(d) * cos(p)) / RAD + 180) % 360; };
  W.shade = function (lat, n, hour) { var a = W.sunHigh(lat, n, hour); return a <= 0 ? Infinity : 1 / Math.tan(a * RAD); };
  /* hours from the sun's edge rising to its edge setting, with the air's bending: 0.833° */
  W.dayLong = function (lat, n) { var d = W.tilt(n) * RAD, p = lat * RAD, c = (sin(-.833 * RAD) - sin(p) * sin(d)) / (cos(p) * cos(d)); return c >= 1 ? 0 : c <= -1 ? 24 : 2 * Math.acos(c) / RAD / 15; };

  /* ---------- number and chance ---------- */
  W.triAngles = function (a, b, c) { var cl = function (x) { return Math.max(-1, Math.min(1, x)); }, A = Math.acos(cl((b * b + c * c - a * a) / (2 * b * c))) / RAD, B = Math.acos(cl((a * a + c * c - b * b) / (2 * a * c))) / RAD, C = 180 - A - B, s = (a + b + c) / 2; return { A: A, B: B, C: C, area: sqrt(Math.max(0, s * (s - a) * (s - b) * (s - c))) }; };
  W.poly = function (a, b, c, d, x) { return ((a * x + b) * x + c) * x + d; };
  W.quad = function (a, b, c) { var D = b * b - 4 * a * c; if (D < 0) return { D: D, roots: [] }; if (D === 0) return { D: 0, roots: [-b / (2 * a)] }; var r = sqrt(D); return { D: D, roots: [(-b - r) / (2 * a), (-b + r) / (2 * a)] }; };
  W.det2 = function (a, b, c, d) { return a * d - b * c; };
  W.gate = function (kind, a, b) { a = a ? 1 : 0; b = b ? 1 : 0; return kind === 'AND' ? (a & b) : kind === 'OR' ? (a | b) : kind === 'XOR' ? (a ^ b) : kind === 'NAND' ? (1 - (a & b)) : (1 - a); };
  W.sigmoid = function (z) { return 1 / (1 + exp(-z)); };
  W.bayes = function (per1000, acc) { var i = per1000 / 1000, a = acc / 100, t = i * a, f = (1 - i) * (1 - a); return { t: t * 1000, f: f * 1000, p: t / (t + f) }; };
  W.mean = function (v) { return v.reduce(function (s, x) { return s + x; }, 0) / v.length; };
  W.sd = function (v) { var m = W.mean(v); return v.length < 2 ? 0 : sqrt(v.reduce(function (s, x) { return s + (x - m) * (x - m); }, 0) / (v.length - 1)); };
  W.fit = function (p) { var n = p.length, mx = 0, my = 0, xy = 0, xx = 0, yy = 0; p.forEach(function (q) { mx += q[0] / n; my += q[1] / n; }); p.forEach(function (q) { xy += (q[0] - mx) * (q[1] - my); xx += (q[0] - mx) * (q[0] - mx); yy += (q[1] - my) * (q[1] - my); }); return n < 2 || !xx ? null : { m: xy / xx, c: my - xy / xx * mx, r: yy ? xy / sqrt(xx * yy) : 0 }; };
  W.simpson = function (f, a, b, n) { n = n || 200; var h = (b - a) / n, s = f(a) + f(b); for (var i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2); return s * h / 3; };
  /* fewest weighings that can always find one heavy coin among n */
  W.weigh = function (n) { var k = 0, m = 1; while (m < n) { m *= 3; k++; } return k; };
  /* what an amount will buy after prices rise p% a year for n years, and what it needs to grow to */
  W.prices = function (now, p, n) { return now * Math.pow(1 + p / 100, n); };

  /* ---------- words ---------- */
  W.words = function (t) { return String(t).normalize('NFC').match(/[\p{L}\p{M}]+(?:[’'\-][\p{L}\p{M}]+)*/gu) || []; };
  W.sentences = function (t) { return String(t).split(/[.!?؟…]+(?=\s|$|["”’])/).filter(function (s) { return W.words(s).length; }); };
  W.syll = function (w) { w = w.toLowerCase().replace(/[^a-z]/g, ''); if (!w) return 0; if (w.length <= 3) return 1; w = w.replace(/(?:[^laeiouy]es|[^laeiouytd]ed|[^laeiouy]e)$/, function (m) { return m[0]; }).replace(/^y/, ''); var m = w.match(/eau|[aeiouy]{1,2}/g); return Math.max(1, m ? m.length : 1); };
  W.flesch = function (words, sents, sylls) { return 206.835 - 1.015 * words / sents - 84.6 * sylls / words; };
  /* the letters counted, and a message shifted round the alphabet */
  W.ABC = { en: 'abcdefghijklmnopqrstuvwxyz', ar: 'ابتثجحخدذرزسشصضطظعغفقكلمنهوي' };
  W.plain = function (t, ar) { return ar ? String(t).replace(/[\u064b-\u0652\u0670ـ]/g, '').replace(/[أإآٱء]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي') : String(t).toLowerCase(); };
  W.shift = function (t, k, ar) { var A = W.ABC[ar ? 'ar' : 'en'], n = A.length; return W.plain(t, ar).split('').map(function (c) { var i = A.indexOf(c); return i < 0 ? c : A[((i + k) % n + n) % n]; }).join(''); };
  W.count = function (t, ar) { var A = W.ABC[ar ? 'ar' : 'en'], o = A.split('').map(function () { return 0; }), n = 0; W.plain(t, ar).split('').forEach(function (c) { var i = A.indexOf(c); if (i >= 0) { o[i]++; n++; } }); return { n: n, c: o }; };
})(LAW);
if (typeof module !== 'undefined') module.exports = LAW;
