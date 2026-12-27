/* Run via tools/cdp.js in an empty, isolated build. No student records are exported. */
const fs = require('fs');
const path = require('path');

function inventory() {
  if (!['localhost','127.0.0.1'].includes(location.hostname) || A.N.has() || A.S.profiles.length)
    throw Error('Use a fresh local test profile');
  A.now = () => new Date(2026,10,12,10);
  A.S.profiles=[3,6,9,13,16].map((age,band)=>({id:'test'+band,name:'Test',by:2026-age,bm:1,bk:1,hue:'teal',since:'2026-09-01'}));
  Object.assign(A.S,{lang:'en',cur:'test2',data:{},motion:'off'});
  A.S.profiles.forEach(p=>A.placeDefault(p));
  const skills=C.order.flatMap(id=>C.rooms[id].units.flatMap(u=>u.skills));
  const rows=[];
  for (const s of skills) {
    if(C.skill(s.id)!==s || !C.units[s.unit].skills.includes(s)) throw Error('Shadowed '+s.id);
    A.S.cur='test'+s.band;
    const draws=[15,71,911].map(seed=>Player.compose(s,A.rng(seed)));
    if(draws.some(steps=>!steps.length)) throw Error('Empty '+s.id);
    const first=draws[0], counts=draws.map(steps=>steps.filter(x=>x.ph==='solo').length);
    const all=draws.flatMap(steps=>steps.filter(x=>x.ph==='solo'));
    const kinds=Array.from(new Set(all.map(x=>x.k))).sort().join(' ');
    const make=first.filter(x=>x.ph==='make').map(x=>x.k).join(' ');
    const reading=first.some(x=>typeof x.html==='string' && x.html.includes('class="passage"'));
    const flag=counts.every(n=>n<3) && s.band>=2 && !make && kinds==='choice';
    rows.push({id:s.id,subject:s.room,year:s.y,band:s.band,title:s.title[0],title_ar:s.title[1]||'',
      prerequisites:s.needs.join(' '),concept:Workshop.foundation(s)?.id||'',guided:!!s.guided,
      model:!!Workshop.find(s.id),reader:reading,make,solo_types:kinds,solo_seed15:counts[0],
      solo_seed71:counts[1],solo_seed911:counts[2],review_priority:flag});
  }
  return rows;
}

module.exports = async function (page) {
  if(process.env.CDP_ATTACH) throw Error('Use a fresh process');
  await page.open('#/welcome');
  const rows=await page.eval('('+inventory.toString()+')()');
  const out=process.argv[3], fields=Object.keys(rows[0]);
  function cell(value) {
    const s=String(value??'').replace(/[\n\r]+/g,' ');
    return '"'+(/^[=+@-]/.test(s)?"'":'')+s.replace(/"/g,'""')+'"';
  }
  fs.writeFileSync(path.join(out,'curriculum.csv'),'\ufeff'+fields.join(',')+'\n'+
    rows.map(r=>fields.map(k=>cell(r[k])).join(',')).join('\n')+'\n');
  const count=f=>rows.filter(f).length;
  console.log(JSON.stringify({total:rows.length,models:count(r=>r.model),readers:count(r=>r.reader),
    few:count(r=>r.solo_seed15<3), flagged:count(r=>r.review_priority),
    byStage:[1,2,3,4].map(b=>({band:b,total:count(r=>r.band===b),
      few:count(r=>r.band===b&&r.solo_seed15<3),withMake:count(r=>r.band===b&&r.solo_seed15<3&&r.make),
      flagged:count(r=>r.band===b&&r.review_priority)}))}));
};
