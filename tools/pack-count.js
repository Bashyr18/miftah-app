/* What a finished bundle holds, found by running it: node tools/pack-count.js <bundle dir>. Used by tools/bundle.py. */
const fs = require('fs'), path = require('path'), { boot } = require('./tutor-kit.js'), dir = path.resolve(process.argv[2]);
const b = boot(null, null, dir), A = b.w.A, said = [];
b.w.console.error = e => said.push(String(e && e.stack || e));
b.w.eval(fs.readFileSync(path.join(dir, 'lessons.js'), 'utf8'));
const bad = b.errors.concat(said).filter(x => !/^lessons: short$/.test(x));   /* the count is not in yet, so "short" is expected here */
if (bad.length || A.packFailed !== 'short') { console.error(bad.join('\n') || 'the second file was not taken: ' + A.packFailed); process.exit(1); }
console.log(JSON.stringify(A.packCount())); process.exit(0);
