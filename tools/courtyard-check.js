/* Run with tools/cdp.js against a sample family review build supplied in FILE. */
const assert = require('node:assert/strict');
const { pathToFileURL } = require('node:url');
module.exports = async p => {
  const url = pathToFileURL(process.env.FILE).href;
  for (const [who,w,h,lang] of [['yusuf',390,844,'en'],['maryam',1366,850,'en'],['safa',320,720,'ar'],['huda',390,844,'en'],['maryam',844,390,'ar'],['maryam',1100,800,'en'],['maryam',1024,768,'ar']]) {
    await p.size(w,h,1);
    await p.send('Page.navigate',{url:url+'?who='+who+'&lang='+lang+'&go=home&bar=0&motion=calm&theme='+(w===1024?'dark':'light')+'&edition='+(w>1000?'windows':'android')});
    await p.wait(1600);
    for(let i=0;i<60&&!await p.eval("!!document.querySelector('.court-scene .sky-fg')");i++) await p.wait(100);
    assert.equal(await p.eval("document.querySelectorAll('.court-scene .sky-fg').length"),1);
    await p.shot(who+w);
    assert.equal(await p.eval('document.documentElement.scrollWidth'), w, who+w);
    if(who==='yusuf'){
      await p.eval("A.P().door='on';window.doorCalls=0;const playDoor=Door.play;Door.play=function(...args){doorCalls++;return playDoor.apply(this,args)};document.querySelector('.hs-go').click();1");
      await p.wait(2400);
      console.log(await p.eval('[window.doorCalls,location.hash]'));
      assert.equal(await p.eval('window.doorCalls'),1);
      assert.match(await p.eval('location.hash'),/^#\/stop\//);
    }
  }
  console.log('Courtyard and lesson entry passed');
};
