/* Headless check of the first investigation's acceptance condition, not a graphics test.
   Click a prediction. Leave controls untouched. Run the guide's polling callback once. */
const {JSDOM}=require('jsdom')
const fs=require('node:fs')
const html=fs.readFileSync('web/sims/index.html','utf8')
const guide=fs.readFileSync('web/sims/guide.js','utf8')
const ids=Object.keys(Function('window',guide+'\nreturn GUIDE')({}))
for (const lang of ['en','ar']) {
  const accepted=[],failed=[], completed=[]
  const targets={area:[0,12],numberline:[0,3],bayes:[0,1],girih:[0,8],projectile:[0,45],density:[0,400],atom:[0,6],punnett:[0,1],gears:[1,36],shadow:[0,12]}
  for (const id of ids) {
    const {window:w}=new JSDOM(html,{runScripts:'outside-only',url:'https://appassets.androidplatform.net/sims/index.html#'+id+'|'+lang+'|light'})
    try {
      w.matchMedia=()=>({matches:true})
      w.ResizeObserver=class {observe(){}}
      w.HTMLCanvasElement.prototype.getContext=()=>new Proxy({}, {get:(_,k)=>k==='measureText'?()=>({width:30}):k.toString().endsWith('Gradient')?()=>({addColorStop(){}}):()=>{}})
      let tick
      w.setInterval=fn=>{tick=fn;return 1}
      w.eval(guide)
      w.eval([...w.document.scripts].at(-1).textContent)
      w.document.querySelector('#gd [data-k="1"]').click()
      tick()
      if(w.document.getElementById('gd-next'))accepted.push(id)
      const range=w.document.querySelectorAll('input[type=range]')
      if(targets[id]){
        const [k,v]=targets[id]
        range[k].setValue(v)
        tick()
        if(!w.document.getElementById('gd-next'))throw Error('target did not pass')
        completed.push(id)
      }
      if(id==='unitcircle'){
        for(const v of [90,150,90]){
          range[0].setValue(v)
          tick()
          if(!w.document.getElementById('gd-next'))throw Error('angle '+v)
          w.document.getElementById('gd-next').click()
          w.document.querySelector('#gd [data-k="1"]')?.click()
        }
      }
    } catch(e){ failed.push([id,e.message]) }
    finally { w.close() }
  }
  console.log(lang,ids.length,'accepted with no experiment input',accepted,'errors',failed)
  console.log('Reached revised targets',completed.length)
  if(accepted.length||failed.length||ids.length!==44||completed.length!==10)process.exitCode=1
}

