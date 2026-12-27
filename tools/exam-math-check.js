/* The mathematics papers, checked without trusting them.
     node tools/exam-math-check.js          everything, about a minute: the data here, the page in English and Arabic in two helpers
     node tools/exam-math-check.js --data   only the questions, answers and rules, in a second
   Every numeric answer is worked out again below from the numbers printed in the question, by a different route from the scheme.
   Nothing is written to the project. */
const fs = require('fs'), path = require('path'), { spawn } = require('child_process');
const WEB = path.join(__dirname, '..', 'web'), DATA = 'js/curriculum/exam-math-data.js', VIEW = 'js/views/v-exam-math.js';
const T0 = Date.now(), mode = process.argv[2];
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; if (fail < 60) console.log('FAIL ' + m); } return !!c; };
const EAST = '٠١٢٣٤٥٦٧٨٩', west = s => String(s).replace(/[٠-٩]/g, d => EAST.indexOf(d));

/* ================= the data ================= */
function dataChecks() {
  let ar = false;
  global.window = { A: { ar: () => ar, num: x => ar ? String(x).replace(/[0-9]/g, d => EAST[d]) : String(x), esc: s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;') } };
  require(path.join(WEB, DATA));
  const E = window.ExamMath, all = ['D', 'A', 'B'].flatMap(k => E.parts(k)), part = id => all.find(p => p.id === id), qOf = id => E.forms[id[0]].qs[part(id).qn - 1];

  /* numbers in a text, in order: 5, 0.75, 3/8 and 2 1/4 each count once */
  const val = t => { const m = /^(?:(\d+) )?(\d+)\/(\d+)$/.exec(t); return m ? (+(m[1] || 0)) + m[2] / m[3] : +t; };
  const nums = t => (t.replace(/−/g, '-').match(/\d+ \d+\/\d+|\d+\/\d+|\d+(?:\.\d+)?/g) || []).map(val);
  const text = id => ((qOf(id).stem || [''])[0] + ' | ' + part(id).q[0]);
  const N = id => nums(part(id).q[0]), S = id => nums(qOf(id).stem[0]);
  const roots = (f, lo = -50, hi = 50) => { const r = []; for (let k = lo * 100; k <= hi * 100; k++) if (Math.abs(f(k / 100)) < 1e-7) r.push(k / 100); return r; };
  const search = (f, lo, hi, step) => { for (let k = Math.round(lo / step); k <= hi / step; k++) if (Math.abs(f(k * step)) < 1e-6) return k * step; };
  const G = (a, b) => b ? G(b, a % b) : a, frac = (n, d) => n / G(n, d) + '/' + d / G(n, d);
  const labels = id => { const q = qOf(id), d = (part(id).dia || q.dia)(); return (d.match(/<text[^>]*>[^<]*/g) || []).map(t => t.replace(/^.*>/, '').replace('−', '-')); };
  const bars = id => (qOf(id).dia().match(/<rect[^>]*height="([\d.]+)"/g) || []).map(t => Math.round(/height="([\d.]+)"/.exec(t)[1] / 17));
  const row = (id, i) => part(id).tab[i].slice(1).map(Number);
  /* the curve as it is drawn, read back through its own axis labels */
  const drawn = id => { const s = (part(id).dia || qOf(id).dia)(), tx = [...s.matchAll(/<text x="([\d.]+)" y="([\d.]+)" text-anchor="(\w+)"[^>]*>([^<]*)/g)].map(m => [+m[1], +m[2], m[3], +m[4].replace('−', '-')]).filter(t => !isNaN(t[3])), X = tx.filter(t => t[2] === 'middle'), Y = tx.filter(t => t[2] === 'end' && t[3] !== 0); const kx = (X[1][0] - X[0][0]) / (X[1][3] - X[0][3]), ky = (Y[1][1] - Y[0][1]) / (Y[1][3] - Y[0][3]); const d = /<path d="([^"]*)" class="xm-dc"/.exec(s)[1]; return [...d.matchAll(/[ML]([\d.]+) ([\d.]+)/g)].map(m => [X[0][3] + (m[1] - X[0][0]) / kx, Y[0][3] + (+m[2] + 4 - Y[0][1]) / ky]); };
  const D2R = Math.PI / 180;

  const SOLVE = {
    D1: () => { const [a, b] = part('D1').q[0].match(/\d+\/\d+/g).map(t => t.split('/').map(Number)); return { v: frac(a[0] * b[1] - b[0] * a[1], a[1] * b[1]) }; },
    D2: () => ({ v: String(+N('D2')[0].toPrecision(N('D2')[1])) }),
    D3: () => { const [a, b, c, d] = N('D3'); return { v: search(x => a * (x - b) - (c * x + d), -50, 50, .5) }; },
    D4: () => { const [, b, c] = N('D4'); return { v: roots(x => x * x + b * x - c) }; },
    D5: () => { const [t, a, b] = N('D5'); let x = 0, y = 0; while (x + y < t) { x += a; y += b; } return { v: Math.max(x, y) }; },
    D6: () => { const [a, b] = N('D6'); return { v: search(p => a + a * p / 100 - b, 0, 100, 1) }; },
    D7: () => { const l = labels('D7').map(t => parseInt(t)).filter(x => x), h = Math.max(...l), s = Math.min(...l); return { v: search(x => x * x + s * s - h * h, 0, 50, 1) }; },
    D8: () => { const r = N('D8')[0]; let s = 0; const n = 200000; for (let i = 0; i < n; i++) s += Math.sqrt(r * r - ((i + .5) * r / n) ** 2) * r / n; return { v: (4 * s).toFixed(1) }; },
    D9: () => { const p = drawn('D9'), a = p[0], b = p[p.length - 1]; return { v: Math.round((b[1] - a[1]) / (b[0] - a[0]) * 100) / 100 }; },
    D10: () => { const x = -2, k = N('D10')[1]; return { v: x * (x - k) }; },
    D11: () => { const v = row('D11', 0), f = row('D11', 1), l = v.flatMap((x, i) => Array(f[i]).fill(x)); ok(l.length === N('D11')[0], 'D11 total matches the words'); return { v: l.reduce((a, b) => a + b) / l.length }; },
    D12: () => { let n = 0, g = 0; for (const s of N('D12').slice(0, 5)) for (const c of ['red', 'blue']) { n++; if (s % 2 && c === 'red') g++; } return { v: frac(g, n) }; },
    A1a: () => { let [flour, one] = N('A1a'), n = 0; while (flour > one - 1e-9) { flour -= one; n++; } return { v: n }; },
    A1b: () => { const [m, e] = N('A1b')[0].toExponential().split('e'); return { v: [+m, +e] }; },
    A2a: () => { const f = x => 3 * (2 * x - 5) - 2 * (x - 4); ok(part('A2a').eq === '3(2x − 5) − 2(x − 4)', 'A2a is the sum solved here'); const c = f(0), a = f(1) - c; return { v: `${a}x${c < 0 ? c : '+' + c}` }; },
    A2b: () => { const [, b, c] = nums(part('A2b').eq.replace('x^2', 'x^2')); const r = roots(x => x * x - b * x - c); return { v: r.map(x => `(x${x > 0 ? '-' + x : '+' + -x})`).join('') }; },
    A3a: () => { const [a, b, t] = N('A3a'); return { v: search(y => y + y * a / b - t, 0, 100, 1) }; },
    A3b: () => { const [p, now] = N('A3b'); return { v: search(x => x - x * p / 100 - now, 0, 1000, 1) }; },
    A4: () => { const [L, near, w] = S('A4'); const lo = L - near / 2, hi = w + .5; let n = 0; while ((n + 1) * hi <= lo) n++; ok(Math.floor(L / w) !== n, 'A4 the careless answer differs'); return { v: n }; },
    A5a: () => ({ v: S('A5a')[0] }),
    A5c: () => { /* from the coordinates that make the two given angles */ const [p, r] = S('A5c'), Q = [-1 / Math.tan(p * D2R), -1], R = [1 / Math.tan(r * D2R), -1]; return { v: Math.round(Math.acos((Q[0] * R[0] + Q[1] * R[1]) / Math.hypot(...Q) / Math.hypot(...R)) / D2R * 1e6) / 1e6 }; },
    A6: () => { ok(/^Two large crates and three small crates weigh 46 kg together. Four large crates and one small crate weigh 52 kg/.test(text('A6')), 'A6 words'); const r = []; for (let l = 1; l < 60; l++) for (let s = 1; s < 60; s++) if (2 * l + 3 * s === 46 && 4 * l + s === 52) r.push([l, s]); ok(r.length === 1, 'A6 one answer'); return { l: r[0][0], s: r[0][1] }; },
    A7a: () => { const p = drawn('A7a'); return { v: Math.round(p[p.length - 1][0] * 50) / 50 }; },
    A7b: () => ({ v: Math.round(Math.max(...drawn('A7b').map(p => p[1])) * 20) / 20 }),
    A7c: () => { const m = N('A7c')[0], r = drawn('A7c').reduce((a, p) => Math.abs(p[1] - m * p[0]) < Math.abs(a[1] - m * a[0]) ? p : a), x = Math.round(r[0] * 4) / 4; ok(Math.abs(3 + x - x * x / 4 - m * x) < 1e-9, 'A7c the read point is exact'); return { v: x }; },
    A8: () => { const [s, post, a] = S('A8'); /* climb the string in a million steps */ let h = 0; const t = Math.tan(a * D2R), dx = 1e-4; let x = 0; while (Math.hypot(x, x * t) < s) x += dx; h = x * t + post; return { v: h.toFixed(1) }; },
    A9a: () => { const f = bars('A9a'); ok(f.reduce((a, b) => a + b) === S('A9a')[0], 'A9 the bars add to the class'); return { v: f.indexOf(Math.max(...f)) }; },
    A9b: () => { const l = bars('A9b').flatMap((n, k) => Array(n).fill(k)); return { v: (l[l.length / 2 - 1] + l[l.length / 2]) / 2 }; },
    A9c: () => { const l = bars('A9c').flatMap((n, k) => Array(n).fill(k)); let g = 0, n = 0; l.forEach((a, i) => l.forEach((b, j) => { if (i !== j) { n++; if (!a && !b) g++; } })); return { v: frac(g, n) }; },
    B1a: () => { const [full, used] = N('B1a'); const cells = 300, water = cells * full, left = Math.round(water - water * used); return { v: frac(left, cells) }; },
    B1b: () => { const [m, , e] = nums(part('B1b').q[0]); let s = String(m).replace('.', ''); return { v: '0.' + '0'.repeat(e - 1) + s }; },
    B2a: () => { ok(part('B2a').eq === '(2x − 1)(x + 4)', 'B2a is the sum solved here'); const f = x => (2 * x - 1) * (x + 4), c = f(0), a = (f(1) + f(-1)) / 2 - c, b = (f(1) - f(-1)) / 2; return { v: `${a}x^2+${b}x${c}` }; },
    B2b: () => { ok(part('B2b').eq === '5x^2 − 45', 'B2b is the sum solved here'); const r = roots(x => 5 * x * x - 45); return { v: 5 + r.map(x => `(x${x > 0 ? '-' + x : '+' + -x})`).join('') }; },
    B3a: () => { const [, s, cm] = N('B3a'); return { v: Math.round(s * cm / 100) / 1000 }; },
    B3b: () => { let [v, a, b] = N('B3b'); v -= v * a / 100; v -= v * b / 100; return { v }; },
    B4: () => { const [a, b, roll] = S('B4'); let n = 0; while (n * roll < 2 * (a + .5) + 2 * (b + .5)) n++; ok(Math.ceil(2 * (a + b) / roll) !== n, 'B4 the careless answer differs'); return { v: n }; },
    B5a: () => { const P = k => [Math.cos((90 + 72 - 72 * k) * D2R), Math.sin((90 + 72 - 72 * k) * D2R)], an = (a, b, c) => { const u = [a[0] - b[0], a[1] - b[1]], w = [c[0] - b[0], c[1] - b[1]]; return Math.round(Math.acos((u[0] * w[0] + u[1] * w[1]) / Math.hypot(...u) / Math.hypot(...w)) / D2R * 1e6) / 1e6; }; SOLVE.pent = { ABC: an(P(0), P(1), P(2)), BAC: an(P(1), P(0), P(2)), CAE: an(P(2), P(0), P(4)), AED: an(P(0), P(4), P(3)) }; return { v: SOLVE.pent.ABC }; },
    B5b: () => { ok(SOLVE.pent.CAE === 72 && SOLVE.pent.AED === 108, 'B5d the angles in the proof'); return { v: SOLVE.pent.BAC }; },
    B6: () => { let [p, out, q, inn] = S('B6'), t = 0; while (p > q) { p -= out; q += inn; t++; } ok(p === q, 'B6 meets on a whole minute'); return { t, w: p }; },
    B7a: () => ({ v: drawnRoots('B7a', x => 0) }),
    B7b: () => ({ v: Math.round(Math.min(...drawn('B7b').map(p => p[1])) * 20) / 20 }),
    B7c: () => ({ v: drawnRoots('B7c', x => x + 1) }),
    B8: () => { const [w, h, s] = S('B8'); let area = 0; const n = 400000; const r = search(k => 0, 0, 0, 1) || 0; let ht = 0; while (ht * ht + (w / 2) ** 2 < s * s) ht += 1e-5; for (let i = 0; i < n; i++) { const x = (i + .5) * w / n; area += (h + ht * (1 - Math.abs(x - w / 2) / (w / 2))) * w / n; } return { v: (area + r).toFixed(1) }; },
    B9a: () => ({ v: plots()[0][2] }),
    B9b: () => ({ v: plots()[1][3] - plots()[1][1] }),
    B9c: () => { const [p, q] = N('B9c').map(x => Math.round(x * 10)); let g = 0; for (let i = 0; i < 10; i++) for (let j = 0; j < 10; j++) if ((i < p) !== (j < q)) g++; return { v: g / 100 }; }
  };
  function drawnRoots(id, line) { const p = drawn(id), r = []; const f = q => q[1] - line(q[0]); for (let i = 0; i < p.length; i++) { const a = Math.abs(f(p[i])); if (a < .12 && (!i || Math.abs(f(p[i - 1])) >= a) && (i === p.length - 1 || Math.abs(f(p[i + 1])) >= a)) r.push(Math.round(p[i][0] * 4) / 4); } const u = [...new Set(r)]; u.forEach(x => ok(Math.abs(x * x - 2 * x - 3 - line(x)) < 1e-9, id + ' the read point is exact ' + x)); return u; }
  function plots() { const s = qOf('B9a').dia(), X = m => 34 + (m - 20) * 6.6, inv = x => Math.round((x - 34) / 6.6 + 20), b = [...s.matchAll(/<rect x="([\d.]+)" y="[\d.]+" width="([\d.]+)"/g)].map(m => [inv(+m[1]), inv(+m[1] + +m[2])]), med = [...s.matchAll(/<line x1="([\d.]+)"[^>]*class="xm-dw"/g)].map(m => inv(+m[1])); const t = [...s.matchAll(/<text x="([\d.]+)"[^>]*>(\d+)</g)]; t.forEach(m => ok(Math.abs(X(+m[2]) - m[1]) < .2, 'B9 the scale is labelled right')); const lab = nums(s.match(/aria-label="([^"]*)"/)[1].replace(/^.*?minutes\./, '')); ok(lab.join() === '22,30,34,44,58,28,32,36,40,46', 'B9 the description'); return b.map((q, i) => [0, q[0], med[i], q[1]]); }

  let numeric = 0;
  for (const p of all) {
    if (!p.f.length) { ok(p.why && p.m.every(m => m.by === 'hand'), p.id + ' has no field, so a person marks it'); continue; }
    if (!ok(SOLVE[p.id], p.id + ' has its own solver')) continue;
    const mine = SOLVE[p.id](), ans = {};
    p.f.forEach(f => { const v = mine[f.id], sl = E.slots(f); numeric++; ok(v != null, p.id + ' solved'); sl.forEach((s, i) => { ans[p.id + '.' + s] = String(sl.length > 1 ? v[i] : v); }); if (f.k === 'set') ok(v.length === f.a.length, p.id + ' finds ' + f.a.length + ' values, got ' + v); });
    const r = E.markPart(p, ans); ok(r.length && r.every(x => x.got && x.why === 'ok'), p.id + ' solved again as ' + JSON.stringify(ans) + ' → ' + JSON.stringify(r));
  }

  /* sums written in schemes and solutions must be true */
  const calc = t => { t = t.replace(/(\d+) (\d+)\/(\d+)/g, '($1+$2/$3)').replace(/(\d+)\/(\d+)/g, '($1/$2)').replace(/sin (\d+)°/g, (m, a) => 'Math.sin(' + a * D2R + ')').replace(/√\(/g, 'Math.sqrt(').replace(/√(\d+)/g, 'Math.sqrt($1)').replace(/π/g, 'Math.PI').replace(/(\d)Math/g, '$1*Math').replace(/(\d+(?:\.\d+)?)%/g, '($1/100)').replace(/…/g, '').replace(/−/g, '-').replace(/×/g, '*').replace(/÷/g, '/').replace(/\^/g, '**').replace(/\((-\d+)\)\*\*/g, '($1)**').replace(/°/g, ''); return /^[\d.+\-*/() ]|^Math/.test(t) && !/[a-z]/i.test(t.replace(/Math\.(sin|sqrt|PI)/g, '')) ? Function('return (' + t + ')')() : null; };
  const poly = t => { const s = t.replace(/−/g, '-').replace(/(\d)([a-z(])/gi, '$1*$2').replace(/\)\(/g, ')*(').replace(/\^/g, '**').replace(/×/g, '*').replace(/÷/g, '/'); if (/[A-Z?→√…%°]/.test(s) || (s.match(/[a-z]/g) || []).some(c => c !== (s.match(/[a-z]/) || [])[0])) return null; const v = (s.match(/[a-z]/) || ['x'])[0]; try { const f = Function(v, 'return (' + s + ')'); return [1.3, 2.7, -3.1, 7].map(f); } catch (e) { return null; } };
  let sums = 0;
  for (const p of all) for (const l of p.sol.concat(p.m.map(m => m.t), [p.slip.w, p.slip.fix], p.ok ? [p.ok] : [])) for (const m of (l[0].match(/\{[^}]*\}/g) || [])) {
    const sides = m.slice(1, -1).split('='); if (sides.length < 2 || /\?/.test(m)) continue; const v = sides.map(s => { try { return calc(s.trim()); } catch (e) { return null; } });
    if (v.every(x => typeof x === 'number' && isFinite(x))) { sums++; const loose = /…/.test(m) ? 1e-2 : 1e-9; ok(v.every(x => Math.abs(x - v[0]) <= loose * Math.max(1, Math.abs(v[0]))), p.id + ' sum ' + m + ' → ' + v); }
  }
  for (const [a, b] of [['3(2x − 5) − 2(x − 4)', '6x − 15 − 2x + 8'], ['6x − 15 − 2x + 8', '4x − 7'], ['(x − 6)(x + 3)', 'x^2 − 3x − 18'], ['(2x − 1)(x + 4)', '2x^2 + 8x − x − 4'], ['2x^2 + 8x − x − 4', '2x^2 + 7x − 4'], ['5(x − 3)(x + 3)', '5x^2 − 45'], ['5(x^2 − 9)', '5x^2 − 45'], ['n + (n + 1) + (n + 2) + (n + 3)', '4(n + 1) + 2'], ['4n + 6', '4(n + 1) + 2'], ['(n + 1)^2 − n^2', '2n + 1'], ['n^2 + 2n + 1 − n^2', '2n + 1'], ['(x + 7)(x − 5)', 'x^2 + 2x − 35'], ['(x + 1)(x − 4)', 'x^2 − 3x − 4']]) { const x = poly(a), y = poly(b); ok(x && y && x.every((v, i) => Math.abs(v - y[i]) < 1e-9), 'identity ' + a + ' = ' + b); }

  /* totals, and the two papers against one blueprint */
  const cells = {};
  for (const k of ['A', 'B']) {
    const ps = E.parts(k), t = {}; let app = 0, hand = 0;
    ps.forEach(p => { ok(p.n === p.m.length && p.n > 0, p.id + ' marks'); ok(!p.f.length || p.m.some(m => m.by === 'app'), p.id + ' a typed answer earns something'); p.f.forEach(f => ok(p.m.some(m => (m.f || []).includes(f.id)), p.id + '.' + f.id + ' is marked')); t[p.t] = t[p.t] || { R: 0, U: 0, X: 0 }; t[p.t][p.d] += p.n; p.m.forEach(m => m.by === 'app' ? app++ : hand++); ok(p.m.every(m => m.by === 'app' ? m.k === 'A' : m.k !== 'A'), p.id + ' method and reason marks go to a person'); });
    ok(app + hand === 40 && E.forms[k].marks === 40 && app === E.MARKS.app && hand === E.MARKS.hand, k + ' totals ' + app + '+' + hand);
    Object.keys(E.BLUEPRINT).forEach(x => ok(t[x] && [t[x].R, t[x].U, t[x].X].join() === E.BLUEPRINT[x].join(), k + ' ' + x + ' ' + JSON.stringify(t[x])));
    cells[k] = ps.map(p => [p.t, p.d, p.m.filter(m => m.by === 'app').length, p.m.filter(m => m.by === 'hand').length].join(':')).sort().join(' ');
    ok(E.forms[k].qs.length === 10 && E.forms[k].qs.filter(q => q.dia).length >= 4, k + ' has ten questions and at least four drawings');
  }
  ok(cells.A === cells.B, 'the same marks, topic, demand and marker in both papers');
  ok(E.forms.D.qs.length === 12 && Object.keys(E.TOPICS).every(t => E.parts('D').filter(p => p.t === t).length === 2), 'the check has two questions a topic');
  const shape = p => ((qOf(p.id).stem || [''])[0] + p.q[0]).replace(/\{[^}]*\}|\d+/g, '#').toLowerCase(); E.parts('A').forEach(a => E.parts('B').forEach(b => { if (!/^(expand|factorise)/i.test(a.q[0])) ok(shape(a) !== shape(b), a.id + ' and ' + b.id + ' are different questions'); }));
  ok(new Set(all.map(p => p.id)).size === all.length, 'every part has its own name');

  /* both languages say the same mathematics */
  const pure = t => !t.replace(/\{[^}]*\}/g, '').replace(/[\s.,…°%0-9×·]/g, '').length, seenText = []; let pairs = 0;
  const walk = (o, at) => { if (typeof o === 'function') { ar = false; const e = o(); ar = true; const a = o(); ar = false; if (typeof e === 'string') { ok(/aria-label="[^"]*[a-z]{3}/.test(e) && /aria-label="[^"]*[ء-ي]{3}/.test(a), at + ' drawing described in both'); ok(!/undefined|NaN/.test(e + a), at + ' drawing'); ok(e.replace(/<text[^>]*>[^<]*|aria-label="[^"]*"/g, '') === a.replace(/<text[^>]*>[^<]*|aria-label="[^"]*"/g, ''), at + ' the same drawing'); ok(!/[0-9]/.test((a.match(/<text[^>]*>[^<]*/g) || []).map(t => t.replace(/^.*>/, '')).join('')), at + ' Arabic digits'); } return; }
    if (Array.isArray(o)) { if (o.length === 2 && o.every(x => typeof x === 'string') && /[a-z{]/i.test(o[0]) && !/\.a$/.test(at) && !/\.ux$/.test(at)) { pairs++; seenText.push(o); const [e, a] = o;
        ok(a && e, at + ' has both'); ok(pure(e) ? pure(a) : /[ء-ي]/.test(a) || a === '٪', at + ' Arabic: ' + a); ok(!/[a-z]{4}/i.test(a.replace(/\{[^}]*\}/g, '')), at + ' no English left: ' + a);
        const br = t => (t.match(/\{[^}]*\}/g) || []).slice().sort().join(' '); ok(br(e) === br(a), at + ' same maths: ' + br(e) + ' | ' + br(a));
        const loose = t => nums(t.replace(/\{[^}]*\}/g, ' ').replace(/^10 /, '10 ')).sort((x, y) => x - y).join(); /* a number written as a word on one side only is not a difference */ if (!/^1 |halv|decimal place|significant|10th|7 parts|each 1|2 m short|up: /i.test(e)) ok(loose(e) === loose(a), at + ' same numbers: ' + e + ' | ' + a);
        return; } o.forEach((x, i) => walk(x, at + '.' + i)); return; }
    if (o && typeof o === 'object') Object.keys(o).forEach(k => { if (!/^(ux|a|id|k|v|s|by|rule|form|t0|go)$/.test(k)) walk(o[k], at + '.' + k); }); };
  walk({ forms: E.forms, topics: E.TOPICS, demand: E.DEMAND }, 'E');
  ok(!/IGCSE|GCSE|Cambridge|Edexcel|AQA|OCR|WAEC|NECO|SAT\b|past paper/i.test(fs.readFileSync(path.join(WEB, DATA), 'utf8') + fs.readFileSync(path.join(WEB, VIEW), 'utf8')), 'no board is named');

  /* rules: equal forms in, near misses out */
  const mark = (id, o) => { const a = {}; Object.keys(o).forEach(k => a[k.includes('.') ? k : id + '.' + k] = o[k]); return E.markPart(part(id), a); };
  const YES = { D1: ['1/12', '2/24', ' 1 / 12 ', '١/١٢', '-1/-12' && '3/36'], D2: ['0.049', '.049', '٠٫٠٤٩', '0.0490'], D3: ['10.5', '21/2', '10 1/2', 'x = 10.5', '10½'], D6: ['15', '15%', '١٥٪'], D8: ['113.1', '113.1 cm²', '113.10'], D12: ['3/10', '0.3', '30%', '6/20'], A1a: ['6', '6.0', '6 loaves', '12/2'], A2a: ['4x-7', '4x − 7', '-7+4x', '٤x−٧', '4X-7'], A2b: ['(x-6)(x+3)', '(x+3)(x−6)', '(3+x)(x-6)', '(x - 6) × (x + 3)', '-(6-x)(x+3)'], A3b: ['240', '240 riyals', '٢٤٠'], A5a: ['52', '52°'], A8: ['24.4', '24.4 m', '24.40'], A9b: ['1.5', '3/2', '1 1/2'], A9c: ['3/190', '6/380'], B1a: ['1/3', '10/30'], B1b: ['0.000095', '.000095', '٠٫٠٠٠٠٩٥'], B2a: ['2x^2+7x-4', '2x²+7x−4', '7x - 4 + 2x²'], B2b: ['5(x-3)(x+3)', '5(x+3)(x−3)', '(x-3)(x+3)5', '5*(x+3)*(x-3)'], B3a: ['1.6', '1.6 km', '8/5'], B7b: ['-4', '−4', '-٤'], B8: ['22.9', '22.9 m²', '22.9m2'], B9c: ['0.26', '13/50', '26%', '26/100'] };
  const NO = { D1: ['0.083', '1/13', '2/2'], D2: ['0.05', '0.0486', '0.04863'], D3: ['10', '-10.5'], D6: ['0.15', '13'], D8: ['113', '113.09', '113.0', '37.7'], D12: ['0.33', '3/5', '30'], A1a: ['27/32', '7', '5.9'], A2a: ['4x-23', '3(2x-5)-2(x-4)', '6x-15-2x+8', '4x', '-7', '4x-7=0'], A2b: ['(x+6)(x-3)', 'x^2-3x-18', 'x(x-3)-18', '(x-6)(x-3)'], A3b: ['234.6', '239', '173.4'], A4: ['6', '5.94'], A8: ['24.44', '24.45', '22.9', '24', '34.3'], A9b: ['2', '1'], A9c: ['0.0158', '9/400', '3/19'], B1a: ['0.33', '7/30', '1/2'], B1b: ['0.0000095', '95/1000000', '0.00095'], B2a: ['2x^2-4', '(2x-1)(x+4)', '2x^2+8x-x-4'], B2b: ['5(x^2-9)', '(5x-15)(x+3)', '5x^2-45', '5(x-9)(x+1)', '5(x-3)^2'], B3a: ['16', '0.16', '1600'], B4: ['15', '15.2'], B7b: ['4', '1'], B8: ['22.94', '27', '23'], B9c: ['0.3', '0.28', '26'] };
  Object.keys(YES).forEach(id => YES[id].forEach(v => ok(mark(id, { v })[0].got === 1, id + ' accepts ' + v + ' ' + JSON.stringify(mark(id, { v })))));
  Object.keys(NO).forEach(id => NO[id].forEach(v => ok(mark(id, { v })[0].got === 0, id + ' refuses ' + v)));
  ['', '  '].forEach(v => all.filter(p => p.f.length === 1 && p.f[0].k === 'num').forEach(p => ok(mark(p.id, { v })[0].why === 'blank', p.id + ' blank')));
  ['six', '1/0', '--2', '2..5', '3 4', '1,5', '<b>6</b>', 'x', '2/3/4', '9'.repeat(39)].forEach(v => ok(mark('A1a', { v })[0].why === 'unread', 'cannot read ' + v + ' ' + mark('A1a', { v })[0].why));
  ['(x-6', 'x^9', 'y-6', '2x^-1', '((((', 'alert(1)', 'x/2'].forEach(v => ok(mark('A2b', { v })[0].why === 'unread', 'cannot read ' + v + ' ' + mark('A2b', { v })[0].why));
  const why = (id, o, w) => ok(mark(id, o)[0].why === w, id + ' ' + JSON.stringify(o) + ' says ' + w + ', got ' + mark(id, o)[0].why);
  why('A8', { v: '24.44' }, 'round'); why('A8', { v: '24.45' }, 'wrong'); why('B2b', { v: '5(x^2-9)' }, 'form'); why('A2a', { v: '6x-15-2x+8' }, 'form'); why('B1a', { v: '0.33' }, 'exact'); why('A1b', { v0: '42', v1: '-5' }, 'form'); why('A1b', { v0: '4.2', v1: '4' }, 'wrong'); why('B1b', { v: '95/1000000' }, 'form');
  why('B7a', { v0: '3', v1: '-1' }, 'ok'); why('B7a', { v0: '3', v1: '3' }, 'half'); why('B7c', { v0: '4' }, 'half'); why('D4', { v0: '-5', v1: '7' }, 'wrong'); why('D4', { v0: '-7', v1: '5' }, 'ok'); why('A1b', { v0: '٤٫٢', v1: '−٤' }, 'ok');
  /* follow-through: kept for work that follows, not for a lucky number, and never when the first answer was missing */
  const w = r => r.map(x => x.why).join();
  ok(w(mark('A6', { l: '10', s: '12' })) === 'wrong,ft' && w(mark('A6', { l: '12', s: '4 kg' })) === 'wrong,ft' && w(mark('A6', { l: '10', s: '9' })) === 'wrong,wrong' && w(mark('A6', { s: '12' })) === 'blank,wrong', 'A6 follow-through');
  ok(w(mark('B6', { t: '10 min', w: '110' })) === 'wrong,ft' && w(mark('B6', { t: '10', w: '75' })) === 'wrong,ft' && w(mark('B6', { t: '10', w: '100' })) === 'wrong,wrong', 'B6 follow-through');
  ok(w(mark('B5b', { v: '30', 'B5a.v': '120°' })) === 'ft' && w(mark('B5b', { v: '30', 'B5a.v': '108' })) === 'wrong' && w(mark('B5b', { v: '30' })) === 'wrong', 'B5b follow-through');

  /* two devices */
  const run = (id, o) => Object.assign({ id, f: 'A', t0: 100, u: 100, a: {}, w: {}, fl: {}, m: {}, dis: {}, done: 0 }, o), J = x => JSON.stringify(x), mm = (a, b) => E.merge({ runs: a, peek: {} }, { runs: b, peek: { A: 5 } });
  const one = mm({ r1: run('r1', { u: 200, a: { 'A1a.v': '6' } }) }, { r1: run('r1', { u: 150 }), r2: run('r2', { f: 'B' }) });
  ok(one.runs.r1.a['A1a.v'] === '6' && one.runs.r2 && one.peek.A === 5, 'both devices’ papers are kept, the newer writing wins');
  ok(mm({ r1: run('r1', { u: 900 }) }, { r1: run('r1', { u: 300, done: 300 }) }).runs.r1.done === 300, 'a paper handed in stays handed in');
  const X = { runs: { r1: run('r1', { u: 5, a: { q: '1' } }), r3: run('r3', { t0: 7 }) }, peek: { B: 9 } }, Y = { runs: { r1: run('r1', { u: 5, a: { q: '2' } }) }, peek: { B: 4 } };
  ok(Object.keys(E.merge(X, Y).runs).sort().join() === Object.keys(E.merge(Y, X).runs).sort().join() && J(E.merge(X, Y).runs.r1) === J(E.merge(Y, X).runs.r1) && E.merge(X, Y).peek.B === 4 && J(E.merge(E.merge(X, Y), Y).runs.r1) === J(E.merge(X, Y).runs.r1), 'the same result whichever device joins first');
  ok(J(E.clean('junk')) === '{"runs":{},"peek":{}}' && J(E.clean({ runs: { a: 1, b: { f: 'Z', t0: 1 }, c: null } }).runs) === '{}', 'broken records are dropped'); { const many = {}; for (let i = 0; i < 60; i++) many['k' + i] = run('k' + i, { t0: i }); ok(Object.keys(E.clean({ runs: many }).runs).length === E.KEEP && E.clean({ runs: many }).runs.k59, 'the newest ' + E.KEEP + ' are kept'); }
  console.log(`exam maths data: ${pass} passed, ${fail} failed · ${numeric} answers solved again, ${sums} written sums worked out, ${pairs} pairs of English and Arabic`);
}

/* ================= the page, in one language ================= */
async function pageChecks(lang) {
  const kit = require('./tutor-kit.js'), index = fs.readFileSync(path.join(WEB, 'index.html'), 'utf8'), wired = index.includes(DATA) && index.includes(VIEW);
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const open = st => { const b = kit.boot(st); if (!wired) [DATA, VIEW].forEach(f => b.w.eval(fs.readFileSync(path.join(WEB, f), 'utf8'))); b.w.confirm = b.w.alert = () => { throw new Error('a browser dialog was used'); }; b.go('mathexam'); return b; };
  const st0 = { profiles: [{ id: 'c1', name: 'Test', by: new Date().getFullYear() - 15, bm: 1, bk: 1, g: 'f', hue: 'emerald', since: '2026-09-01' }], cur: 'c1', lang, motion: 'off', sound: false };
  let b = open(st0), { w, A } = b, E = w.ExamMath, d = w.document; const ar = lang === 'ar', tag = ' (' + lang + ')';
  let $ = s => d.querySelector(s), $$ = s => [...d.querySelectorAll(s)], at = () => w.location.hash.replace('#/', '');
  const norm = s => String(s).replace(/[\u200e\u200f]/g, '').replace(/\s+/g, ' ').trim(), plain = t => { const x = d.createElement('i'); x.innerHTML = w.A.xmRich(t); return norm(x.textContent); };
  const type = (el, v) => { el.value = v; el.dispatchEvent(new w.Event('input', { bubbles: true })); if (el.oninput == null) throw new Error('no handler'); el.onchange && el.onchange(); };
  const move = () => wait(5), run = () => { const r = A.D().mexam.runs; return Object.values(r).filter(x => !x.x).sort((x, y) => y.t0 - x.t0)[0]; };
  const LEAK = f => { const out = []; E.parts(f).forEach(p => { const q = plain(p.q) + ' ' + plain(E.forms[f].qs[p.qn - 1].stem || ['', '']) + ' ' + norm(p.eq || ''); p.sol.concat(p.m.map(m => m.t), [p.slip.w, p.slip.fix], p.ok ? [p.ok] : []).forEach(t => { const x = plain(t); if (x.length > 5 && !q.includes(x)) out.push([p.id, x]); }); }); return out; };
  const clean = (f, where) => { const t = norm(d.body.textContent), h = d.body.innerHTML, bad = LEAK(f).filter(x => t.includes(x[1])); ok(!bad.length && !/xm-sol|xm-slip|xm-mk/.test(h), where + ' shows nothing of the solutions' + tag + ' ' + JSON.stringify(bad.slice(0, 2))); };

  /* an inline piece that begins with a direction mark can be drawn with no width: x² then reads as x. Nothing these pages write may do that. */
  const all = ['D', 'A', 'B'].flatMap(f => E.forms[f].qs.flatMap(q => [q.stem].concat(q.parts.flatMap(p => [p.q, p.eq && [p.eq, p.eq], p.ok, p.slip.w, p.slip.fix].concat(p.sol, p.m.map(m => m.t)))))).filter(Boolean).map(t => w.A.xmRich(t)), raised = all.join('').match(/<sup>[^<]*<\/sup>/g) || [];
  ok(raised.length > 30 && raised.every(x => /^<sup>[^\u200e\u200f]/.test(x) && !/<sup>\s*<\/sup>/.test(x)), 'every power has a number that can be seen: ' + raised.length + tag);
  ok(!all.some(x => /<[a-z][^>]*>[\u200e\u200f]/.test(x)), 'no piece of maths begins with a direction mark' + tag);
  if (ar) console.log('  Arabic powers looked at: ' + raised.length);
  if (!ar) { const ids = [...new Set(['D', 'A', 'B'].flatMap(f => E.parts(f)).map(p => p.slip.s))]; ids.forEach(id => ok(w.C.skill(id), 'the lesson ' + id + ' is in the app')); console.log('  lessons linked: ' + ids.length); }
  ok($$('.xm-pick').length === 3 && $$('.xm-prints button').length === 4, 'the first page' + tag);
  if (ar) ok(!/[A-Za-z]{4}/.test($('.xm').textContent) && !/[0-9]/.test($('.xm').textContent), 'the first page is Arabic throughout');
  const led = JSON.stringify(A.D().led) + JSON.stringify(A.D().keys);

  /* form A, timed */
  const F = ar ? 'B' : 'A'; b.go('mathexam/start/' + F); $('input[value="2700"]').checked = true; $('.xm-start').click(); await move();
  ok(/^mathexam\/run\//.test(at()) && run().lim === 2700 && !run().seen, 'a timed paper opens' + tag + ' ' + at());
  ok($('#xm-clock').textContent.length > 3, 'the clock shows' + tag);
  const answers = {}, exp = (p, f) => f.k === 'set' ? f.a.slice().reverse() : f.k === 'std' ? f.a : [f.a];
  E.parts(F).forEach(p => p.f.forEach(f => E.slots(f).forEach((s, i) => { answers[p.id + '.' + s] = exp(p, f)[i]; })));
  for (let i = 0; i < 10; i++) {
    clean(F, F + ' question ' + (i + 1)); const q = E.forms[F].qs[i];
    ok($$('.xm-part').length === q.parts.length && $$('.xm-part small').length === q.parts.length, 'question ' + (i + 1) + ' shows its parts and marks' + tag);
    $$('.xm-in').forEach(x => { ok(x.getAttribute('aria-label'), 'a named box ' + x.dataset.id); type(x, answers[x.dataset.id]); ok(!$$('.xm-say.bad').length, 'the right answer can be read: ' + x.dataset.id); });
    $$('textarea').forEach(t => type(t, 'my working ' + t.dataset.w));
    if (i === 2) { $('[data-m="flag"]').click(); ok(/fl/.test($('.xm-n[data-q="2"]').className) && $('[data-m="flag"]').getAttribute('aria-pressed') === 'true', 'a flag is set' + tag); }
    if (ar) ok(!/[0-9]/.test([...$$('.xm-q,.xm-stem,.xm-m,.xm-dt')].map(x => x.textContent).join('')), 'question ' + (i + 1) + ' uses Arabic digits');
    if (i < 9) $('[data-m="next"]').click();
  }
  type($('textarea'), 'last words'); $('.xm-n[data-q="0"]').click(); const box = $('.xm-in'); type(box, 'abc'); ok($('.xm-say.bad') && !/right|wrong|صحيح|خطأ/.test($('.xm-say.bad').textContent), 'an unreadable answer is said to be unreadable, not wrong' + tag); $('.xm-keys [data-k="−"]').click(); ok(run().a[box.dataset.id].includes('−'), 'the keys type and are saved' + tag); type(box, answers[box.dataset.id]);

  /* leaving, coming back, and starting the whole app again */
  A.saveNow(); const id = run().id; b.go('mathexam'); ok($('a[href="#/mathexam/run/' + id + '"]'), 'the first page offers to carry on' + tag);
  const kept = JSON.parse(w.localStorage.getItem('miftah.v1')); ok(kept.data.c1.mexam.runs[id].w[F + '10'] === 'last words', 'the last words were saved' + tag);
  kept.data.c1.mexam.runs[id].at -= 60000; kept.data.c1.mexam.runs[id].used = 300;
  if (!ar) { w.close(); b = open(kept); w = b.w; A = b.A; E = w.ExamMath; d = w.document; $ = s => d.querySelector(s); $$ = s => [...d.querySelectorAll(s)]; at = () => w.location.hash.replace('#/', ''); }
  else { w.localStorage.setItem('miftah.v1', JSON.stringify(kept)); A.load(); }
  b.go('mathexam/run/' + id); let r = run(); ok(Object.keys(answers).every(k => r.a[k] === answers[k]) && r.fl[3], (ar ? 'a reload' : 'a full restart') + ' keeps every answer and flag' + tag); ok(r.gaps === 1 && r.away >= 59, 'the break is recorded' + tag + ' ' + r.gaps);
  $('.xm-n[data-q="0"]').click(); ok($('.xm-in').value === answers[$('.xm-in').dataset.id], 'and shows it in the box' + tag); clean(F, 'after a restart');

  /* handing in asks on the page */
  $('.xm-n[data-q="end"]').click(); ok($('#xm-yes') && $('#xm-no') && !run().done, 'handing in asks first' + tag); clean(F, 'the hand-in page'); $('#xm-no').click(); ok($('.xm-part'), 'and can be put off' + tag); $('.xm-n[data-q="end"]').click(); $('#xm-yes').click(); await move();
  ok(at() === 'mathexam/review/' + id && run().done, 'handed in' + tag); b.go('mathexam/run/' + id); await move(); ok(at() === 'mathexam/review/' + id, 'a finished paper cannot be reopened' + tag);
  b.go('mathexam/review/' + id);
  const tot = () => $$('.xm-tot>div').map(x => west(norm(x.querySelector('.xm-big').textContent)));
  ok(tot()[0] === '18 / 18' && !/\d/.test(tot()[1]), 'all right answers: the app gives 18 of 18 and nothing else' + tag + ' ' + tot()); ok($$('.xm-give').length === 22 && $$('.xm-sol').length === 23, 'every scheme and solution is open now' + tag); ok(!/ 40\b|\/ 40/.test(west($('#xm-tot').textContent)), 'no joined total' + tag);
  const give = $$('.xm-give'); give[0].querySelector('[data-v="1"]').click(); give[1].querySelector('[data-v="1"]').click(); give[2].querySelector('[data-v="0"]').click();
  ok(tot()[0] === '18 / 18' && tot()[1] === '2 / 22', 'marks by hand are counted apart' + tag + ' ' + tot()); const s = A.MathExam.score(run()); ok(s.app.got === 18 && s.hand.got === 2 && s.hand.me === 2 && s.hand.grown === 0 && s.hand.left === 19, 'and say who gave them' + tag);
  give[0].querySelector('[data-v="1"]').click(); ok(A.MathExam.score(run()).hand.got === 1, 'a mark can be taken back' + tag);
  $$('a.xm-go').forEach(a => ok(w.C.skill(a.getAttribute('href').replace('#/lesson/', '')), 'a real lesson link')); ok($$('.xm-how li').length >= 5, 'how it was done is written down' + tag); ok(new RegExp(ar ? 'توقف ثم عاد' : 'Stopped and came back').test($('.xm-how').textContent), 'with the break' + tag);
  if (ar) { const t = [...$$('.xm-w *')].filter(e => !e.children.length && !e.closest('svg,bdi,.xm-wtext')).map(e => e.textContent).join(' '); ok(!/[A-Za-z]{4}/.test(t), 'the review is Arabic throughout: ' + (t.match(/.{0,20}[A-Za-z]{4}.{0,20}/) || [''])[0]); }

  /* wrong and unreadable answers, and a second look */
  run().a[F + '4.v'] = ar ? '15' : '6'; run().a[F + '8.v'] = 'about 20'; A.rerender(); ok(tot()[0] === '16 / 18', 'two wrong answers cost two marks' + tag + ' ' + tot()); const li = $('[data-key="' + F + '4.2"]'); li.querySelector('[data-dis]').click(); ok(run().dis[F + '4.2'] && tot()[0] === '16 / 18', 'a second look is noted and changes nothing by itself' + tag);

  /* seen before, starting again, and the quick check */
  b.go('mathexam/start/' + F); ok($('.xm-note b'), 'a second go says it was seen' + tag); $('.xm-start').click(); await move(); ok(run().seen === 1 && !run().lim, 'and is recorded' + tag); const second = run().id;
  b.go('mathexam'); $('[data-again]').click(); ok($('.xm-ask [data-y]') && !run().x, 'starting again asks first' + tag); $('.xm-ask [data-y]').click(); await move(); ok(A.D().mexam.runs[second].x === 1 && at() === 'mathexam/start/' + F, 'then puts it away' + tag);
  b.go('mathexam'); $('[data-go="D"]').click(); await move(); ok(run().f === 'D', 'the quick check opens' + tag); clean('D', 'the check'); const dr = run(); E.parts('D').forEach(p => p.f.forEach(f => E.slots(f).forEach((x, i) => { dr.a[p.id + '.' + x] = p.t === 'graphs' ? '99' : p.id === 'D1' ? '1' : exp(p, f)[i]; })));
  $('.xm-n[data-q="end"]').click(); $('#xm-yes').click(); await move(); const ds = A.MathExam.score(dr); ok(ds.app.got === 9 && ds.hand.of === 0 && ds.topics.graphs.app === 0 && ds.topics.number.app === 1, 'the check by topic' + tag + ' ' + ds.app.got); b.go('mathexam/review/' + dr.id); ok($$('#xm-top .xm-sec').length === 3 && $$('#xm-top .xm-go').length === 3, 'three groups, and a lesson for each miss' + tag + ' ' + $$('#xm-top .xm-go').length);

  /* on paper */
  const text = h => { const x = d.createElement('div'); x.innerHTML = h; x.querySelectorAll('style').forEach(s => s.remove()); return norm(x.textContent); };
  ['A', 'B'].forEach(k => { const p = A.MathExam.paperOf(k), t = text(p.html), bad = LEAK(k).filter(x => t.includes(x[1])); ok(p.n > 1 && !bad.length, 'the printed paper ' + k + ' has no solutions' + tag + ' ' + JSON.stringify(bad.slice(0, 2))); ok(LEAK(k).every(x => text(A.MathExam.schemeOf(k).html).includes(x[1])), 'the printed scheme ' + k + ' has all of them' + tag); });
  ok(JSON.stringify(A.D().led) + JSON.stringify(A.D().keys) === led, 'nothing here changed the learning record' + tag);
  /* joining two devices goes through the app's own sync once it is wired */
  const mine = JSON.parse(JSON.stringify(A.S)), theirs = JSON.parse(JSON.stringify(A.S)); theirs.data.c1.mexam.runs.zz = { id: 'zz', f: 'B', t0: 1, u: 1, a: { 'B1a.v': '1/3' }, w: {}, fl: {}, m: {}, dis: {} }; const joined = !!A.Sync.merge(mine, theirs).S.data.c1.mexam.runs.zz;
  if (wired) ok(joined, 'sync.js joins the papers of two devices' + tag); else if (!ar) console.log('  not wired yet: index.html does not list the exam files' + (joined ? '' : ', and sync.js does not join d.mexam'));
  ok(!b.errors.length, 'no page errors' + tag + ' ' + b.errors.slice(0, 2).join(' | ').slice(0, 300));
  w.close(); console.log(`exam maths page ${lang}: ${pass} passed, ${fail} failed`);
}

(async () => {
  if (mode === '--page') { try { await pageChecks(process.argv[3]); } catch (e) { fail++; console.log('FAIL stopped: ' + (e.stack || e).toString().split('\n').slice(0, 4).join('\n')); } process.exit(fail ? 1 : 0); }
  const kids = mode === '--data' ? [] : ['en', 'ar'].map(l => new Promise(r => { let out = ''; const c = spawn(process.execPath, [__filename, '--page', l]); c.stdout.on('data', x => out += x); c.stderr.on('data', x => out += x); c.on('close', code => { process.stdout.write(out); r(code); }); }));
  try { dataChecks(); } catch (e) { fail++; console.log('FAIL stopped: ' + (e.stack || e).toString().split('\n').slice(0, 4).join('\n')); }
  const codes = await Promise.all(kids); codes.forEach((c, i) => { if (c !== 0) { fail++; console.log('FAIL the ' + ['English', 'Arabic'][i] + ' pages stopped with exit code ' + c); } }); console.log(`exam maths: ${fail || codes.some(Boolean) ? 'FAILED' : 'ok'} in ${Math.round((Date.now() - T0) / 1000)} s`);
  process.exitCode = fail || codes.some(Boolean) ? 1 : 0;
})();
