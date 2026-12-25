/* The Lab automated verification suite (no browser required):
   1. Every physical, chemical, biological, astronomical, and mathematical law in web/sims/laws.js tested against analytical values.
   2. All 54 simulations in C.SIMS verified for existence, jsdom boot, bilingual guides, kitchen-table guides, LAB specs, and untouched-default guard.
   3. Lab notebook persistence, fair-test evaluation, SVG graph, Pen sketch validation, two-device merge, print sheet HTML, and route integrity. */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), { JSDOM } = require('jsdom');
const root = path.join(__dirname, '..');
const LAW = require(path.join(root, 'web/sims/laws.js'));
const { boot } = require(path.join(root, 'tools/tutor-kit.js'));

let pass = 0, fail = 0;
function ok(cond, msg) {
  if (cond) pass++;
  else { fail++; console.log('FAIL: ' + msg); }
}
function near(a, b, tol, msg) {
  const diff = Math.abs(a - b);
  ok(isFinite(a) && diff <= tol, msg + ' (got ' + a + ', expected ' + b + ' ± ' + tol + ')');
}

/* ---------- 1. Analytical verification of EVERY formula in web/sims/laws.js ---------- */
// Pendulum: small-angle T = 2*pi*sqrt(L/g); large-angle > small-angle
near(LAW.pendulum(1, 0.01, 9.81), 2 * Math.PI * Math.sqrt(1 / 9.81), 1e-4, 'pendulum small angle L=1');
near(LAW.pendulum(4, 0.01, 9.81), 2 * LAW.pendulum(1, 0.01, 9.81), 1e-4, 'pendulum T scales with sqrt(L)');
ok(LAW.pendulum(1, 60, 9.81) > LAW.pendulum(1, 5, 9.81) * 1.06, 'pendulum large-angle AGM correction');

// Projectile & air drag
const p45 = LAW.projectile(20, 45, 10);
near(p45.range, 40, 1e-6, 'projectile 45 deg range');
near(p45.height, 10, 1e-6, 'projectile 45 deg peak height');
near(p45.time, 2 * Math.SQRT2, 1e-6, 'projectile 45 deg flight time');
near(LAW.projectile(20, 30, 9.81).range, LAW.projectile(20, 60, 9.81).range, 1e-6, 'projectile complementary angles equal range');
const fly0 = LAW.fly(20, 45, 10, 0), flyAir = LAW.fly(20, 45, 10, 0.01);
near(fly0.range, 40, 0.05, 'fly without drag matches analytical range');
ok(flyAir.range < fly0.range * 0.9, 'air drag shortens range');

// Force & friction
const stHeld = LAW.push(10, 4, 0.5, false);
ok(stHeld.a === 0 && stHeld.f === 10, 'static friction holds block when F <= mu*m*g');
const stGo = LAW.push(30, 4, 0.5, false);
near(stGo.a, (30 - 0.5 * 4 * 9.81) / 4, 1e-6, 'resultant force acceleration with friction');

// Ramp rolling solid sphere: a = (5/7) g sin(theta)
const rm = LAW.ramp(30, 2);
near(rm.a, (5 / 7) * 9.81 * 0.5, 1e-6, 'ramp rolling sphere acceleration');
near(rm.t, Math.sqrt(4 / rm.a), 1e-6, 'ramp roll time');
near(rm.v, Math.sqrt(2 * rm.a * 2), 1e-6, 'ramp end speed');

// Orbit: circular k=1, escape k=sqrt(2)
const o1 = LAW.orbit(10000, 1);
near(o1.vc, Math.sqrt(LAW.GM / 10000), 1e-6, 'circular orbit speed');
near(o1.e, 0, 1e-9, 'circular orbit eccentricity 0');
ok(o1.bound && !o1.hits, 'circular orbit bound and clears Earth');
ok(!LAW.orbit(10000, 1.45).bound, 'speed > sqrt(2)*vc escapes');
ok(LAW.orbit(10000, 0.4).hits, 'slow launch crashes into Earth');

// Moment, spring, beam, gear, PID
near(LAW.moment(20, 4), 80, 1e-9, 'moment F*d');
near(LAW.spring(6, 30, 2, 'one').x, 0.2, 1e-9, 'Hooke single spring');
near(LAW.spring(6, 30, 2, 'side').x, 0.1, 1e-9, 'Hooke parallel springs halve stretch');
near(LAW.spring(6, 30, 2, 'end').x, 0.4, 1e-9, 'Hooke series springs double stretch');
near(LAW.I(10, 20), 10 * 8000 / 12, 1e-6, 'second moment of area b*d^3/12');
near(LAW.sag(100, 1000, 10, 10, 40), LAW.sag(100, 1000, 10, 10, 20) / 8, 1e-6, 'beam sag inverse cube of depth');
near(LAW.bend(100, 1000, 10, 20), 100 * 1000 / 4 * 10 / LAW.I(10, 20), 1e-6, 'beam bending stress');
near(LAW.gear(12, 36, 60).rpm, 20, 1e-9, 'gear speed reduction');
near(LAW.gear(12, 36, 60).torque, 3, 1e-9, 'gear torque multiplication');
const pidOut = LAW.pid(2, 0.5, 1, 500, 0.02);
ok(pidOut.length === 500 && Math.abs(pidOut[499] - 1) < 0.15, 'PID settles near target 1');

// Waves, refraction, critical angle, Fresnel, lens
near(LAW.wave(2, 120), 240, 1e-9, 'wave speed v = f*lambda');
near(LAW.snell(30, 1, 1.5), Math.asin(0.5 / 1.5) * 180 / Math.PI, 1e-6, 'Snell law air to glass');
ok(LAW.snell(50, 1.5, 1) === null, 'total internal reflection returns null');
near(LAW.critical(1.5, 1), Math.asin(1 / 1.5) * 180 / Math.PI, 1e-6, 'critical angle glass to air');
near(LAW.fresnel(0, 1, 1.5), Math.pow((1 - 1.5) / (1 + 1.5), 2), 1e-6, 'Fresnel normal incidence reflection 4%');
near(LAW.fresnel(50, 1.5, 1), 1, 1e-9, 'Fresnel TIR reflectance = 1');
near(LAW.lens(10, 20).v, 20, 1e-9, 'thin lens at 2F gives v = 2F');
near(LAW.lens(10, 20).m, 1, 1e-9, 'thin lens at 2F magnification = 1');
ok(!LAW.lens(10, 5).real, 'object inside focal length gives virtual image');

// Electricity: Ohm, filament lamp, RC capacitor
near(LAW.circuit(12, 3, 'one').I, 4, 1e-9, 'Ohm single resistor');
near(LAW.circuit(12, 3, 'series').I, 2, 1e-9, 'Ohm series halves current');
near(LAW.circuit(12, 3, 'parallel').I, 8, 1e-9, 'Ohm parallel doubles current');
near(LAW.lamp(12).I, 2, 0.05, '12V 24W filament lamp draws ~2A at 12V');
ok(LAW.lamp(12).R > LAW.lamp(2).R, 'hot tungsten filament has higher resistance');
near(LAW.rc(12, 10000, 0.0005, 5), 12 / Math.E, 1e-6, 'RC voltage at t = tau is V0/e');

// Heat, gas, decay, Poisson/Gauss, Boltzmann, shells
near(LAW.density(400, 500), 0.8, 1e-9, 'density m/V');
near(LAW.heat(100, 1, 1000, 0, 10, 20), 21, 1e-9, 'insulated block temperature rise');
near(LAW.gas(1, 0, 0.022414), 101325, 100, 'ideal gas STP pressure ~101.3 kPa');
near(LAW.decay(400, 70, 140), 100, 1e-9, 'half-life 2 periods leaves 1/4');
ok(LAW.poisson(20, () => 0.5) >= 0, 'poisson returns non-negative integer');
ok(LAW.boltz(18000, 350) > LAW.boltz(18000, 300), 'Boltzmann factor grows with temperature');
ok(LAW.EL.length === 20 && LAW.shells(11).join(',') === '2,8,1', 'atomic shells for sodium (Z=11)');

// Acids & living things
near(LAW.ph(0.1, 25, 0.1, 0, null), 1.0, 0.01, '0.1M strong acid pH = 1');
near(LAW.ph(0.1, 25, 0.1, 25, null), 7.0, 0.01, 'strong acid + strong base equivalence pH = 7');
ok(LAW.ph(0.1, 25, 0.1, 25, 1.8e-5) > 8, 'weak acid + strong base equivalence pH > 8');
near(LAW.enzyme(LAW.ENZ, 7), 1.0, 0.01, 'enzyme peaks at optimal temperature');
ok(LAW.enzyme(65, 7) < 0.05 && LAW.folded(65) < 0.05, 'enzyme denatures at 65 C');
const pr = LAW.prey(1, 0.1, 1.5, 0.075, 400, 0.02, 10, 5);
ok(pr.x.length === 400 && pr.x.every(v => isFinite(v) && v > 0), 'Lotka-Volterra RK4 stays positive and finite');
const cr = LAW.cross('Bb', 'Bb');
near(cr.BB, 0.25, 1e-9, 'Punnett Bb x Bb BB=25%');
near(cr.Bb, 0.5, 1e-9, 'Punnett Bb x Bb Bb=50%');
near(cr.bb, 0.25, 1e-9, 'Punnett Bb x Bb bb=25%');
ok(LAW.osmosis(0, 60) > 0 && LAW.osmosis(0.8, 60) < 0, 'osmosis swells in pure water and shrinks in strong sugar');
near(LAW.osmosis(0.3, 60), 0, 0.6, 'osmosis isotonic near 0.3 mol/L');
near(LAW.light(20), 100, 1e-9, 'light inverse square 100 at 20 cm');
near(LAW.light(40), 25, 1e-9, 'light drops to 1/4 at double distance');
ok(LAW.leaf(200, 0.15) > LAW.leaf(200, 0.04), 'CO2 raises photosynthesis rate at high light');

// Sky
near(LAW.moonLit(0), 0, 1e-6, 'new moon 0% lit');
near(LAW.moonLit(29.530588 / 2), 1, 1e-6, 'full moon 100% lit');
near(LAW.dayLong(0, 172), 12.1, 0.15, 'equator daylight ~12h');
ok(LAW.dayLong(55, 172) > 17 && LAW.dayLong(55, 355) < 8, 'northern summer long day, winter short day');
ok(LAW.sunHigh(21.42, 172, 12) > 85, 'Makkah summer noon sun near zenith');
ok(LAW.shade(21.42, 80, 12) < LAW.shade(21.42, 80, 16), 'shadow lengthens after noon');

// Number, chance, and words
near(LAW.bayes(1, 99).p, 0.0901, 0.002, 'Bayes rare disease 1/1000 @ 99% accuracy ~ 9%');
near(LAW.mean([2, 4, 6]), 4, 1e-9, 'mean');
near(LAW.sd([2, 4, 6]), 2, 1e-9, 'sample sd');
const fl = LAW.fit([[0, 1], [1, 3], [2, 5]]);
near(fl.m, 2, 1e-9, 'linear fit slope');
near(fl.c, 1, 1e-9, 'linear fit intercept');
near(LAW.simpson(x => 0.25 * x * x + 0.5, 0, 4, 200), 22 / 3, 1e-6, 'Simpson integral = 22/3');
ok(LAW.weigh(9) === 2 && LAW.weigh(27) === 3, 'balance weighing log3');
near(LAW.prices(100, 10, 2), 121, 1e-9, 'compound prices');
near(LAW.triAngles(3, 4, 5).area, 6, 1e-6, '3-4-5 triangle area = 6');
near(LAW.det2(2, 1, 1, 3), 5, 1e-9, '2x2 determinant');
ok(LAW.quad(1, -5, 6).roots.join(',') === '2,3', 'quadratic roots 2 and 3');
ok(LAW.gate('AND', 1, 1) === 1 && LAW.gate('XOR', 1, 1) === 0 && LAW.gate('NOT', 1, 0) === 0, 'logic gates');
near(LAW.sigmoid(0), 0.5, 1e-9, 'sigmoid(0) = 0.5');
ok(LAW.shift('abc', 2, false) === 'cde', 'Caesar shift');
ok(LAW.words('Hello, world.').length === 2 && LAW.sentences('One. Two?').length === 2, 'words & sentences');

/* ---------- 2. Verify all simulations in C.SIMS, web/sims/, GUIDE, LAB specs, and untouched-default guard ---------- */
const T = boot({ profiles: [{ id: 'k1', name: 'Amina', by: new Date().getFullYear() - 14, bm: 3, g: 'f', hue: 'teal', since: '2026-10-01' }], cur: 'k1' }, '2026-12-25T10:00:00');
const { A, w } = T, { C, GUIDE, LAB, Studio, Pen, LabView } = w;

ok(C.SIMS.length === 54, 'C.SIMS registers all 54 simulations (got ' + C.SIMS.length + ')');
ok(C.SIMS.every(s => s.skills.length > 0 && s.skills.every(k => !!C.skills[k])), 'every simulation links only to valid skills in C.skills');
ok(Studio.catalogue.length === 11, 'all 11 interactive studios registered');

const simHtml = fs.readFileSync(path.join(root, 'web/sims/index.html'), 'utf8');
const simScripts = ['laws.js', 'guide.js', 'kit.js', 'physics.js', 'chem-bio.js', 'math-comp.js'].map(f => fs.readFileSync(path.join(root, 'web/sims', f), 'utf8'));

function stubCanvas() {
  const grad = { addColorStop() {} };
  return new Proxy({}, {
    get(_, k) {
      if (k === 'measureText') return () => ({ width: 32 });
      if (k === 'getTransform') return () => ({ a: 1 });
      if (k === 'createImageData') return (w0, h0) => ({ data: new Uint8ClampedArray(Math.max(4, w0 * h0 * 4)) });
      if (k === 'canvas') return { width: 440, height: 320 };
      if (String(k).indexOf('Gradient') >= 0) return () => grad;
      return () => {};
    }
  });
}

let bootedCount = 0;
let autoPassed = [];
for (const sm of C.SIMS) {
  const g = GUIDE[sm.id];
  ok(!!g, 'GUIDE entry exists for ' + sm.id);
  ok(g && Array.isArray(g.idea) && g.idea[0] && g.idea[1], sm.id + ' bilingual idea');
  ok(g && Array.isArray(g.real) && g.real[0] && g.real[1], sm.id + ' bilingual real-world note');
  ok(g && Array.isArray(g.home) && g.home[0] && g.home[1], sm.id + ' bilingual kitchen-table guide');
  ok(g && g.lab && Array.isArray(g.lab.c) && g.lab.c.length >= 1 && Array.isArray(g.lab.r) && g.lab.r.length >= 1, sm.id + ' LAB spec valid');
  ok(g && Array.isArray(g.steps) && g.steps.length >= 1, sm.id + ' has guided steps');
  ok(!/—/.test(JSON.stringify(g)), sm.id + ' guide has no em dash');
  ok(fs.existsSync(path.join(root, 'web', LabView.photoFor(sm.id))), sm.id + ' photo file exists: ' + LabView.photoFor(sm.id));

  /* Boot each simulation inside jsdom and confirm zero runtime errors + untouched default does NOT pass step 1 */
  const dom = new JSDOM(simHtml, { runScripts: 'outside-only', url: 'https://miftah.local/sims/index.html#' + sm.id + '|en|light|3|calm' });
  const sw = dom.window;
  let tick = null;
  sw.matchMedia = () => ({ matches: true });
  sw.ResizeObserver = class { observe() {} };
  sw.requestAnimationFrame = () => 1;
  sw.HTMLCanvasElement.prototype.getContext = stubCanvas;
  sw.setInterval = fn => { tick = fn; return 1; };
  sw.clearInterval = () => {};
  try {
    const run = code => new vm.Script(code).runInContext(dom.getInternalVMContext()); // as the page runs them: one shared scope
    for (const code of simScripts) run(code);
    run([...sw.document.scripts].at(-1).textContent);
    ok(!!sw.S[sm.id], sm.id + ' simulation constructor exists in S');
    ok(sw.document.title.indexOf('ERR ') !== 0, sm.id + ' boots with zero errors (' + sw.document.title + ')');
    /* pick a prediction without touching any control, run timer once -> must NOT advance */
    const pickBtn = sw.document.querySelector('#gd [data-k="1"]');
    if (pickBtn) {
      pickBtn.click();
      if (tick) tick();
      if (sw.document.getElementById('gd-next')) autoPassed.push(sm.id);
    }
    bootedCount++;
  } catch (e) {
    fail++;
    console.log('FAIL: sim boot ' + sm.id + ': ' + e.message);
  } finally {
    sw.close();
  }
}
ok(bootedCount === 54, 'all 54 simulations booted cleanly in jsdom (' + bootedCount + '/54)');
ok(autoPassed.length === 0, 'zero simulations auto-pass step 1 without user input (autoPassed: ' + autoPassed.join(', ') + ')');

/* ---------- 3. Notebook persistence, Fair-test, Graph, Pen sketch, Merge, Print & Routes ---------- */
const spPend = LAB.spec('pendulum');
const tr1 = LAB.valid(spPend, { c: [0.5, 1, 20], r: [1.43] });
const tr2 = LAB.valid(spPend, { c: [1.0, 1, 20], r: [2.02] });
const tr3 = LAB.valid(spPend, { c: [2.0, 2, 20], r: [2.85] });
const trBad = LAB.valid(spPend, { c: [1.0, 1], r: [2.0] });
ok(!!tr1 && !!tr2 && !!tr3 && trBad === null, 'LAB.valid validates trial shapes and rejects malformed trials');
ok(LAB.fair(spPend, [tr1, tr2], false).k === 'fair', 'LAB.fair recognises single-variable fair comparison');
ok(LAB.fair(spPend, [tr2, tr3], false).k === 'two', 'LAB.fair flags changing two variables at once');
ok(LAB.fair(spPend, [tr2, tr2], false).k === 'same', 'LAB.fair recognises repeated trial spread');
ok(LAB.compare(spPend, tr1, tr2, false).some(s => s.indexOf('× 2') >= 0), 'LAB.compare computes exact ratio');

const gSvg = LAB.graph(spPend, [
  Object.assign({ i: 'a', t: 1 }, tr1),
  Object.assign({ i: 'b', t: 2 }, tr2),
  Object.assign({ i: 'c', t: 3 }, { c: [1.0, 1, 20], r: [2.04] })
], { ar: false, x: 0, y: 0, fit: true });
ok(gSvg.svg.indexOf('<svg') === 0 && gSvg.n === 2 && gSvg.fit && isFinite(gSvg.fit.m), 'LAB.graph renders SVG with repeat spread & best-fit');
ok(!/NaN|undefined/.test(gSvg.svg), 'LAB.graph contains no NaN or undefined');

/* Two-device lossless notebook merge (trials + tombstones + predictions + Pen strokes) */
const strokeA = Pen.pack({ t: 'p', c: 'b', w: 5, pr: false, p: [[100, 100], [300, 220], [500, 180]] });
const strokeB = Pen.pack({ t: 'p', c: 'r', w: 5, pr: false, p: [[200, 300], [420, 360]] });
ok(Pen.valid(strokeA) && Pen.valid(strokeB), 'Pen.pack produces valid sketch strokes');
const devA = { pendulum: { t: 1000, hy: { x: 'Longer string swings slower.', t: 1000 }, say: { x: 'Period grew with length.', t: 1000 }, tr: [Object.assign({ i: 't1', t: 100 }, tr1)], rm: {}, q: { 0: [1, 1] }, s: [strokeA], x: [] } };
const devB = { pendulum: { t: 2000, hy: { x: 'Heavy mass might be slower.', t: 2000 }, say: { x: 'Mass did not matter.', t: 2000 }, tr: [Object.assign({ i: 't2', t: 200 }, tr2)], rm: {}, q: { 1: [0, 1] }, s: [strokeB], x: [] } };
const merged = LAB.merge(devA, devB);
ok(merged.pendulum.tr.length === 2, 'LAB.merge keeps trials from both devices');
ok(merged.pendulum.hy.x === 'Heavy mass might be slower.' && merged.pendulum.hy.alt.includes('Longer string swings slower.'), 'LAB.merge keeps newer prediction and preserves earlier device text');
ok(merged.pendulum.s.includes(strokeB) && merged.pendulum.altS.includes(strokeA), 'LAB.merge preserves sketch strokes from both devices');

/* Notebook persistence & printable A4 Lab Sheet */
const note = LabView.note('pendulum', 'k1');
note.hy = { x: 'Longer length increases the swing time.', t: 1700000000000 };
note.say = { x: 'Four times the length doubled the period.', t: 1700000005000 };
note.tr = [Object.assign({ i: 't1', t: 1 }, tr1), Object.assign({ i: 't2', t: 2 }, tr2)];
note.s = [strokeA];
note.t = 1700000005000;
const printHtml = LabView.printHtml('pendulum', 'k1');
ok(printHtml.includes('Amina') && printHtml.includes('The pendulum') && printHtml.includes('<svg') && printHtml.includes('<table'), 'Print sheet renders complete A4 lab report');
ok(!/NaN|undefined/.test(printHtml), 'Print sheet contains zero NaN or undefined');

/* Routes render cleanly without runtime errors */
for (const route of ['lab', 'lab/pendulum', 'lab/titration', 'lab/enzyme', 'lab/osmosis', 'lab/photo', 'lab/girih']) {
  T.go(route);
  ok(T.errors.length === 0, 'Route #/' + route + ' renders cleanly (' + (T.errors[0] || '') + ')');
}
ok(!!A.$('#lab-bench iframe.simf'), 'Experiment bench mounts sandboxed iframe');
ok(A.$('#lab-bench iframe.simf').getAttribute('sandbox') === 'allow-scripts', 'Experiment bench iframe uses sandbox="allow-scripts"');

/* Arabic render check */
A.S.lang = 'ar';
T.go('lab');
ok(T.errors.length === 0 && !!A.$('.lab-banner'), 'Arabic gallery renders cleanly');
T.go('lab/refraction');
ok(T.errors.length === 0 && !!A.$('#lab-bench'), 'Arabic experiment bench renders cleanly');

console.log('lab-check: ' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
