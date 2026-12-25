/* Standalone audit of the local web source. Run from the repo root with Node and jsdom.
   Outputs under build only. Synthetic profiles, no network, no real learner records. */
const fs = require('node:fs')
const { JSDOM, VirtualConsole } = require('jsdom')
const assert = require('node:assert/strict')
const out = 'build/second-pass'
fs.mkdirSync(out, {recursive:true})
const html = fs.readFileSync('web/index.html','utf8')
const errors = []
const vc = new VirtualConsole().on('jsdomError', e => errors.push(e.message))
const {window:w} = new JSDOM(html, {url:'https://appassets.androidplatform.net/index.html', runScripts:'outside-only', pretendToBeVisual:true, virtualConsole:vc})
w.HTMLCanvasElement.prototype.getContext = () => null
w.matchMedia = () => ({matches:true})
w.scrollTo = w.Element.prototype.scrollIntoView = () => {}
w.Element.prototype.animate = () => ({cancel(){}, finish(){}})
w.Audio = function(){return {pause(){}, play(){return Promise.resolve()}}}
w.TextEncoder = TextEncoder
for (const [,src] of html.matchAll(/<script src="([^"]+)"/g)) {
  w.eval(fs.readFileSync('web/'+src,'utf8'))
  if (src === 'js/core/core.js') w.A.quranAll = done => done && done()
}
const {A,C,Player,M} = w
A.now = () => new Date(2026,10,12,10)
A.S.profiles = [3,6,9,13,16].map((age,i)=>({id:'p'+i,name:'Test',by:2026-age,bm:1,hue:'teal',since:'2026-09-01'}))
Object.assign(A.S,{cur:'p2',data:{},motion:'off'})
A.S.profiles.forEach(p=>A.placeDefault(p))
const skills = C.order.flatMap(id=>C.rooms[id].units.flatMap(u=>u.skills))
const seeds = [15,71,911]
const rows = []
for (const s of skills) {
  A.S.cur = 'p'+s.band
  const draws = []
  for (const lang of ['en','ar']) {
    A.S.lang = lang
    for (const seed of seeds) draws.push(Player.compose(s,A.rng(seed)))
  }
  const solo = d => d.filter(x=>x.ph==='solo')
  const kinds = steps => [...new Set(steps.map(x=>x.k))].sort().join(' ')
  const soloKinds = kinds(draws.flatMap(solo))
  const make = kinds(draws.flatMap(d=>d.filter(x=>x.ph==='make')))
  const sim = draws[0].filter(x=>x.k==='sim').map(x=>x.sim).join(' ')
  const declared = C.SIMS.filter(m=>m.skills.includes(s.id)).map(m=>m.id).join(' ')
  const short = solo(draws[0]).length<3
  const options = soloKinds==='choice' && (!make || make==='mission')
  const flags = []
  if (draws.every(d=>!solo(d).length) && make==='mission') flags.push('guided-only')
  if (make==='write') flags.push('self-check')
  if (short) flags.push(s.band===1?'early-short':'short')
  if (options) flags.push('choice-screen')
  if (options && draws.every(d=>solo(d).length===1)) flags.push('one-choice')
  if (s.band>1 && draws.every(d=>!d.some(x=>x.ph==='try'))) flags.push('inspect-scaffolding')
  if (sim!==declared) flags.push('check-link')
  if (draws.slice(0,3).some((d,i)=>d.map(x=>x.ph+'/'+x.k).join()!==draws[i+3].map(x=>x.ph+'/'+x.k).join())) flags.push('language-difference')
  if(w.Studio.link(s.id)){
    for(const steps of draws){
      let links=0
      const inner={insertAdjacentHTML:(_,card)=>{if(card.includes('studio-open'))links++},querySelector:()=>null}
      for(const step of steps)w.Workshop.offer({step,o:{skill:s.id,mode:'lesson',steps},st:s.band},inner)
      assert.equal(links,1,'Studio teaching link '+s.id)
    }
  }
  const spec = w.Casework.get(s.id)
  rows.push({id:s.id,subject:s.room,year:s.y,band:s.band,title:s.title[0],title_ar:s.title[1],
    prerequisites:s.needs.join(' '),sim,workshop:!!w.Workshop.find(s.id),casework:spec?(spec.pairs?'paired':'practical'):'',
    solo_en:draws.slice(0,3).map(d=>solo(d).length).join(' '),solo_ar:draws.slice(3).map(d=>solo(d).length).join(' '),
    solo_types:soloKinds,make,review:!!s.review,flags:flags.join(' ')})
}
function csv(name,rs) {
  const quote = v => '"'+String(v??'').replace(/^[=+@-]/,"'$&").replace(/"/g,'""').replace(/[\r\n]+/g,' ')+'"'
  fs.writeFileSync(out+'/'+name+'.csv','\ufeff'+Object.keys(rs[0]).join(',')+'\n'+rs.map(r=>Object.values(r).map(quote).join(',')).join('\n')+'\n')
}
csv('skills',rows)
console.log('Studio links tested per composition',rows.filter(r=>w.Studio.link(r.id)).length)
const labs = C.SIMS.map(m=>({id:m.id,room:m.room,year:m.y,title:m.t[0],guided:w.GUIDE[m.id]?.steps.length,links:m.skills.join(' ')}))
csv('labs',labs)
console.log('Skills, labs, investigations',rows.length,labs.length,labs.reduce((n,x)=>n+x.guided,0))
for(const [label,rs] of Object.entries({all:rows,older:rows.filter(x=>x.band>1),olderShort:rows.filter(x=>x.band>1 && x.flags.split(' ').includes('short'))})){
  const stats = {}
  for (const x of rs) for(const key of x.flags.split(' ').filter(Boolean)) stats[key]=(stats[key]||0)+1
  console.log(label,rs.length,stats)
}
A.S.lang='en'
const host=w.document.createElement('div')
w.document.body.append(host)
function start(id,at){
  const s=C.skill(id)
  A.S.cur='p'+s.band
  const rng=A.rng(15)
  const steps=Player.compose(s,rng)
  let result
  Player.start(host,{skill:id,steps,rng,mode:'lesson',at:at && at(steps),onDone:r=>result=r})
  return ()=>result
}
const button=selector=>{const b=host.querySelector(selector);assert.ok(b,selector);b.click()}
const deed=start('d.a.salam')
console.log('first step',Player.cur().k)
for(const b of host.querySelectorAll('#sit-ch button')) if(!b.disabled)b.click()
A.acts['pl-next']()
if(Player.cur()?.k==='body') A.acts['pl-next']()
button('[data-m=later]')
console.log('Later',deed())
assert.equal(deed().passed,false)
assert.equal(deed().guided,true)
A.forgeScreen(host,C.skill('d.a.salam'),deed(),'gold',()=>{})
assert.ok(!M.key('d.a.salam').forged && M.met('d.a.salam'))
const expected=rows.filter(x=>x.band>1&&x.flags.includes('one-choice'))
assert.equal(expected.length,78)
for (const s of expected){
  const step=w.Revisit.step(s.id)
  assert.ok(step && step.k==='mission' && step.rubric.every(Boolean) && step.t.every(Boolean),s.id)
}
console.log('Bilingual delayed tasks with rubrics',expected.length)
for (const m of w.Studio.catalogue) for(const id of m[4].split(' '))assert.ok(C.skill(id),id)
console.log('Studio links',skills.filter(s=>w.Studio.link(s.id)).length)
const writing=start('ar10.r1',d=>({i:d.findIndex(s=>s.k==='write'),solo:3,soloOk:2}))
const ta=host.querySelector('textarea')
ta.value='test '.repeat(50)
button('#i-w-go')
ta.value=''
ta.dispatchEvent(new w.Event('input'))
host.querySelectorAll('.wcheck').forEach(b=>b.click())
button('#i-w-end')
assert.equal(writing(),undefined)
assert.equal((A.D().work||[]).length,0)
ta.value='I will explain this idea in my own words before I compare it with the example.'
ta.dispatchEvent(new w.Event('input'))
button('#i-w-go')
host.querySelectorAll('.wcheck').forEach(b=>b.click())
button('#i-w-end')
if(!writing()) A.acts['pl-next']()
assert.equal(writing().passed,false)
assert.equal(writing().solo,3)
assert.equal(A.D().work.length,1)
console.log('Blank rejected, completed reflection saved without increasing score',writing())
const key=M.blank()
for (const [day,k] of [[1,'recognition'],[1,'forge'],[2,'recognition'],[17,'recognition']]) M.apply(key,{t:day*86400000,k,ok:true,a:false})
console.log('recognition replay',key)
assert.ok(!key.proven && !key.deep)
// Exercise the same lazily loaded modules as the packaged app without a GPU.
// Use disposable data, a deterministic clock and both language choices.
for (const file of ['space','gears','tree','language','models','shell'])
  w.eval(fs.readFileSync('web/sims/studio/'+file+'.js','utf8'))
const modules=w.Studio.modules
let ratios=0, rehearsals=0
for(const lang of ['en','ar']){
  A.S.lang=lang
  const gear=modules.models({id:'gear',stage:4,num:String,t:(en,ar)=>lang==='ar'?ar:en})
  for(let driver=12;driver<=36;driver+=2)for(let output=12;output<=40;output+=2)for(let rpm=10;rpm<=120;rpm+=5){
    const a=gear.read(driver,output,rpm,0), b=gear.read(driver,output,rpm,1)
    assert.equal(parseFloat(a.result),driver*rpm/output)
    assert.equal(parseFloat(b.result),driver*rpm/output)
    assert.notEqual(a.result,b.result)
    ratios++
  }
  for(const stage of [1,2,3,4]){
    A.S.cur='p'+stage
    for(const [id,min,,,ids] of w.Studio.catalogue){
      if(stage<min)continue
      const skill=ids.split(' ')[0], el=w.document.createElement('div')
      const records=JSON.stringify(A.D().investigations||[])
      w.document.body.appendChild(el)
      const release=modules.shell(el,{skill,id,pid:A.S.cur,active:()=>true,teacher:true,stage})
      if(id==='tree')assert.equal(el.querySelector('.st-chapters')?.options.length||1,[0,1,4,10,10][stage])
      if(id==='gear'&&stage===4){
        const input=el.querySelector('.st-check input')
        input.value='1/0'
        el.querySelector('.st-check form button').click()
        assert.equal(input.disabled,false)
        input.value=lang==='ar'?'١٣٣٫٣٣':'400/3'
        el.querySelector('.st-check form button').click()
        assert.match(el.querySelector('.st-result').textContent,/Correct|صحيح/)
      }
      el.querySelector('[data-save]')?.click()
      el.querySelector('[data-hint]').click()
      el.querySelector('[data-pick]')?.click()
      release();el.remove()
      assert.equal(JSON.stringify(A.D().investigations||[]),records)
      rehearsals++
    }
  }
}
console.log('Gear combinations per language pair',ratios,'readings checked',ratios*2,'read-only rehearsals',rehearsals)
assert.deepEqual(errors,[])
console.log('jsdom errors',errors)
w.close()
