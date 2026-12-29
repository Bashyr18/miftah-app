/* Every check that needs no browser, side by side, with one honest answer at the end: node tools/checks.js [name ...]
   MIFTAH_JOBS sets how many run at once. The process fails if any check fails, so a build cannot go on past one. */
const { spawn } = require('child_process'), path = require('path'), os = require('os');
const ALL = {
  prayer: ['tools/audit-religion.js'],
  reflections: ['tools/reflections-check.js'],
  mushaf: ['tools/mushaf-check.js'], test: ['tools/test.js'], smoke: ['tools/smoke.js'], sync: ['--test', 'tools/sync-regression.js'], teach: ['tools/teach-check.js'], code: ['tools/code-check.js'], pack: ['tools/pack-check.js'], people: ['tools/people-check.js'], reach: ['tools/reach-check.js'], keys: ['tools/keys-check.js'], plain: ['tools/plain-check.js'], strings: ['tools/strings.js'],
  bridge: ['tools/bridge-check.js'], charts: ['tools/chart-check.js'], lab: ['tools/lab-check.js'], tutor: ['tools/tutor-check.js'], 'tutor-view': ['tools/tutor-view-check.js'], look: ['tools/look-check.js'], full: ['tools/full-check.js'],
  review: ['tools/review-check.js'], join: ['tools/join-check.js'], keep: ['tools/keep-check.js'], 'exam-math': ['tools/exam-math-check.js'], 'book-1': ['tools/book-check.js', '1/3'], 'book-2': ['tools/book-check.js', '2/3'], 'book-3': ['tools/book-check.js', '3/3'],
  'record-1': ['tools/record-check.js', '1/3'], 'record-2': ['tools/record-check.js', '2/3'], 'record-3': ['tools/record-check.js', '3/3'],
};
const asked = process.argv.slice(2), bad = asked.filter(n => !ALL[n]);
if (bad.length) { console.error('No such check: ' + bad.join(', ') + '. There are: ' + Object.keys(ALL).join(', ')); process.exit(2); }
const names = asked.length ? asked : Object.keys(ALL), jobs = Math.max(1, +process.env.MIFTAH_JOBS || Math.min(6, Math.ceil(os.cpus().length / 3)));
const queue = names.slice(), failed = [], start = Date.now(); let live = 0;
function next() {
  while (live < jobs && queue.length) run(queue.shift());
  if (!live && !queue.length) { console.log((failed.length ? 'FAILED: ' + failed.join(', ') : 'all ' + names.length + ' checks passed') + ', ' + Math.round((Date.now() - start) / 1000) + ' s'); process.exit(failed.length ? 1 : 0); }
}
function run(name) {
  live++; const t = Date.now(), p = spawn(process.execPath, ALL[name], { cwd: path.join(__dirname, '..') }); let out = '';
  p.stdout.on('data', d => out += d); p.stderr.on('data', d => out += d);
  p.on('error', e => { out += e.message; });
  p.on('close', code => {
    live--; const lines = out.trim().split(/\r?\n/), last = name === 'sync' ? lines.filter(l => /(pass|fail) \d/.test(l)).join(' ') : name === 'strings' ? lines[0] : lines[lines.length - 1];
    /* strings.js reports a gap without failing, so read its answer too */
    const good = code === 0 && !(name === 'strings' && !/ 0 missing/.test(out));
    console.log((good ? 'ok   ' : 'FAIL ') + name.padEnd(11) + ((Date.now() - t) / 1000).toFixed(1).padStart(6) + ' s  ' + last);
    if (!good) { failed.push(name); const why = lines.filter(l => /FAIL|not ok|Error|ERROR|missing/.test(l)); console.log('       exit code ' + code); console.log((why.length > 1 ? why : lines.slice(-12)).slice(0, 25).map(l => '       ' + l.slice(0, 260)).join('\n')); }
    next();
  });
}
next();
