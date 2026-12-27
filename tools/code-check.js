/* Every program a lesson shows is run, and what it gives is compared with the answer the lesson marks as right.
   Python runs as it is shown. Pseudocode (1..4, repeat 3 times) is turned into Python by the rule its note states. node tools/code-check.js */
const { boot, tally } = require('./tutor-kit.js'), { spawnSync } = require('child_process');
const T = tally('code-check'), ok = T.ok;
const b = boot({ lang: 'en', cur: 'c1', profiles: [{ id: 'c1', name: 'A', by: 2010, bm: 1, bk: 1, hue: 'teal' }] }, '2026-12-24T09:00:00');
const { A, C, Full, BookOwn } = b.w, runs = [], seen = {};
const un = h => { const d = b.w.document.createElement('div'); d.innerHTML = h; d.querySelectorAll('small').forEach(x => x.remove()); return [...d.querySelectorAll('pre.pad-code')].map(x => x.textContent); };
const python = t => t.replace(/\b(\w+)\.\.(\w+)/g, 'range($1, $2 + 1)').replace(/^(\s*)repeat (\d+) times:/gm, '$1for _ in range($2):').replace(/\bin (\d+) items\b/g, 'in range($1)');
/* the small machines: a stack, a queue and an accumulator */
function machine(t) {
  if (/^push /.test(t)) { const s = []; let out; t.split(/,\s*/).forEach(x => /^push/.test(x) ? s.push(+x.slice(5)) : out = s.pop()); return out; }
  if (/^add \d/.test(t)) { const s = []; let out; t.split(/,\s*/).forEach(x => /^add/.test(x) ? s.push(+x.slice(4)) : out = s.shift()); return out; }
  if (/^LOAD/.test(t)) { let a = 0; t.split('\n').forEach(x => { const [op, n] = x.trim().split(/\s+/); if (op === 'LOAD') a = +n; else if (op === 'ADD') a += +n; else if (op === 'SUB') a -= +n; else if (op === 'MUL') a *= +n; else if (op !== 'STORE') a = NaN; }); return a; }
}
function take(id, text, want, p) {
  const key = text + '|' + want; if (seen[key]) return; seen[key] = 1;
  ok(!/[−×÷“”‘’]/.test(text), id + ' uses signs a keyboard has: ' + text); ok(!/\t/.test(text), id + ' has no tabs');
  ok(text.split('\n').every(l => l.length <= 44), id + ' fits a phone: ' + text);
  const m = machine(text); if (m !== undefined) return void ok(m === want, id + ' gives ' + want + ', machine says ' + m + ': ' + text);
  if (/=>|function/.test(text)) { try { new (require('vm').Script)(text); ok(true); } catch (e) { ok(false, id + ' is JavaScript that parses: ' + e.message); } return; }
  let py = python(text), mode = 'print';
  /* SQL is given the tables its lesson draws, empty */
  if (/^SELECT /.test(text)) { py = 'import sqlite3\nd = sqlite3.connect(":memory:")\nd.executescript("create table loans(book, member_id); create table members(id, name);")\nd.execute(' + JSON.stringify(text) + ')'; mode = 'last'; want = null; }
  else
    if (/inner line/.test(p)) mode = 'count'; else if (/q’s balance/.test(p)) py += '\nprint(q.balance)'; else if (!/print\(/.test(text)) mode = 'parse';
  if (/for x in items/.test(py)) { py = 'items = [4, 0, 5]\n' + py; if (!/print\(/.test(py)) { const r = /print|return/.test(py); if (!r) mode = 'last'; } }
  runs.push({ id, py, want: want == null ? null : String(want), mode });
}
const steps = x => [].concat(x || []);
Object.values(C.skills).forEach(sk0 => {
  const sk = Full.lesson(sk0);
  [sk0, sk].forEach(k => ['meet', 'guided', 'solo', 'review'].forEach(fn => {
    if (!k[fn]) return;
    for (let s = 1; s <= 10; s++) for (let i = 0; i < 5; i++) {
      let q; try { q = typeof k[fn] === 'function' ? k[fn](A.rng(s * 7 + i), i) : k[fn]; } catch (e) { continue; }
      steps(q).forEach(x => {
        if (!x) return; const p = x.p ? x.p[0] : '';
        if (x.eq != null && A.eqKind(x.eq).code) take(sk.id, A.codeLines(x.eq), x.a, p);
        if (x.code) { const n = x.p[0].match(/(?:prints? |So )(\d+(?:\.\d+)?)(?= is printed|\.(?:\s|$))/) || x.p[0].match(/total is .*= (\d+\.\d+)/); take(sk.id, A.codeLines(x.code), n ? n[1] : null, p); if (!/1\.\.4/.test(x.code)) ok(n, sk.id + ' worked example says what it prints'); }
        ['html', 'qHtml'].forEach(h => { if (typeof x[h] === 'string' && x[h].indexOf('pad-code') > 0) un(x[h]).forEach(t => take(sk.id, t, x.a, p)); });
        if (x.k === 'scene' && x.o && x.o.src) { const last = x.o.steps && x.o.steps[x.o.steps.length - 1]; take(sk.id, x.o.src.join('\n'), last && last.out && last.out.length ? last.out.join('\n') : null, p); }
      });
      if (typeof k[fn] !== 'function') return;
    }
  }));
});
ok(runs.length > 60, 'programs were found: ' + runs.length);
/* the trace pages of the workbook must at least run */
require('fs').readFileSync(require('path').join(__dirname, '../web/js/lesson/book-own-senior.js'), 'utf8').replace(/code: (\[(?:'(?:[^'\\]|\\.)*',?\s*)+\])/g, (m, a) => { runs.push({ id: 'workbook', py: eval(a).join('\n'), want: null, mode: 'print' }); });
ok(runs.filter(r => r.id === 'workbook').length >= 2, 'workbook programs were found');
const RUN = `
import sys, json, io, contextlib
for r in json.load(sys.stdin):
    out, why = io.StringIO(), ''
    try:
        g = {}
        code = compile(r['py'], r['id'], 'exec')
        if r['mode'] != 'parse':
            with contextlib.redirect_stdout(out): exec(code, g)
    except Exception as e: why = type(e).__name__ + ': ' + str(e)
    print(json.dumps({'out': out.getvalue().strip(), 'why': why}))
`;
const py = process.platform === 'win32' ? 'python' : 'python3';
const res = spawnSync(py, ['-I', '-c', RUN], { input: JSON.stringify(runs), encoding: 'utf8', timeout: 30000, env: { ...process.env, PYTHONIOENCODING: 'utf8', PYTHONUTF8: '1' } });
if (!ok(res.status === 0, 'python ran: ' + (res.error || res.stderr))) { T.done(); process.exit(1); }
const got = res.stdout.trim().split(/\r?\n/).map(x => JSON.parse(x));
runs.forEach((r, i) => {
  const g = got[i]; if (!ok(!g.why, r.id + ' runs (' + g.why + '):\n' + r.py)) return;
  if (r.want == null || r.mode === 'parse' || r.mode === 'last') return;
  const out = r.mode === 'count' ? String(g.out.split('\n').length) : g.out;
  ok(out === r.want || (Number(out) === Number(r.want) && r.want !== ''), r.id + ' prints ' + out + ', the lesson says ' + r.want + ':\n' + r.py);
});
if (process.argv[2] === 'list') { const s = {}; runs.forEach(r => { const k = r.id + r.py.replace(/\d+/g, '#'); if (!s[k]) { s[k] = 1; console.log('--- ' + r.id + ' [' + r.mode + '] = ' + r.want + '\n' + r.py); } }); }
ok(!b.errors.length, 'no script errors: ' + b.errors[0]);
T.done(); process.exit(process.exitCode || 0);
