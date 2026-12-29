/* Verify every page against the source manifest and every verse ending against
   the existing Miftah text pack. Run from the project root. */
const fs = require('node:fs'), assert = require('node:assert/strict'), vm = require('node:vm');
const { createHash } = require('node:crypto');
const manifest = require('./mushaf-fonts.json');
const app = {}, context = vm.createContext({window:{A:app},navigator:{}});
for (const f of ['js/data/gen','quran-rest','js/data/mushaf-layout','js/core/mushaf-page'])
  vm.runInContext(fs.readFileSync('web/'+f+'.js','utf8'), context, { filename:f });
const {QURAN, QURAN_REST, MUSHAF_LAYOUT:layout} = context.window;
const text = {...QURAN.q,...QURAN_REST.q};
assert.equal(Object.keys(text).length,114);
assert.equal(layout.j.length,30);
assert.equal(layout.p.length,604);
// Pin the line data and verbatim page renderer independently of the surrounding reader.
const source=fs.readFileSync('web/js/core/mushaf-page.js','utf8').replace(/\r\n/g,'\n');
const pageRenderer=source.slice(source.indexOf('  var LINE1'),source.indexOf('  window.A.mushafPage = M;'));
assert.equal(createHash('sha256').update(pageRenderer).digest('hex'),'d11f84db0820bd84eea89a9ab98c36b27662a2fa62d34d6868d24f5b15ee1755');
assert.equal(createHash('sha256').update(layout.l.join('|')).digest('hex'),'e6669c80fd2ec5e71d449bf9d3676eace9b3f40951d63f54f9aea6f01f68c7d9');
let count=0;
for (let p=1;p<=604;p++) {
  const font = fs.readFileSync('web/quran/p'+p+'.woff2');
  assert.equal(createHash('sha256').update(font).digest('hex'),manifest[p][1],'page '+p);
  const lines=app.mushafPage.parse(p);
  for (const line of lines) for (const entry of line.items || []) {
    if (entry.t!=='e') continue;
    const {s,a}=entry;
    assert.equal(text[s].v[a-1][0],a);
    assert.equal(app.mushafIndex.pageOf(s,a),p,s+':'+a);
    count++;
  }
}
assert.equal(count,6236);
for (let s=1;s<=114;s++) assert.equal(text[s].v.length,layout.s[s-1][3]);
console.log('604 font hashes, 30 juz, 114 surahs and 6236 verse endings verified');
