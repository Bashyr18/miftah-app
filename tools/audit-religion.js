const assert=require('node:assert/strict');
global.window=global;
require('../web/js/data/prayer-review.js');
require('../web/quran-rest.js');
const {items,refs}=PRAYER_REVIEW;
assert.equal(new Set(items.map(row=>row[0])).size,31);
assert.equal(items.length,31);
const rulings=[];
for(const [id,,question,options,why,ref] of items){
  for(const pair of [question,...options,why])assert.ok(pair.length===2&&pair.every(Boolean),id);
  if(!ref){rulings.push(id);continue;}
  const h=refs[ref];
  assert.ok(h.ar&&h.en,id);
  if(ref==='quran:4:103'){
    const [,ar,en]=QURAN_REST.q[4].v[102];
    assert.equal(ar.replace(/\u06ed/g,''),h.ar);assert.equal(en,h.en);
  }else{
    assert.match(ref,/^(bukhari|muslim|ibnmajah|abudawud):\d+$/);
    assert.match(h.g,/^Ṣaḥīḥ/);
  }
}
assert.deepEqual(rulings,['s8','s10','s11','p6']);
console.log('27 sourced prayer questions. Scholarly review required for',rulings.join(', '));
