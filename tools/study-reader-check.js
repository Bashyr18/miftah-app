/* node tools/cdp.js tools/study-reader-check.js build/reader-qa 9553
   FILE points at the self-contained sample-family build. No family data is read. */
const path = require('path'), { pathToFileURL } = require('url');
const assert = require('node:assert/strict');
module.exports = async function (p) {
  const url = pathToFileURL(path.resolve(process.env.FILE || 'build/design/Miftah-design-review.html')).href;
  await p.size(390,844,1);
  await p.send('Page.navigate',{url:url+'?who=maryam&go=quran&bar=0&motion=off'});
  async function until(expr) {
    for(let i=0;i<100;i++) {
      if(await p.eval(expr).catch(()=>false)) return;
      await p.wait(120);
    }
    throw new Error('Not ready: '+expr+' '+await p.eval('document.body.innerText.slice(0,150)'));
  }
  const act = s=>p.eval(s+';1');
  const check = async s=>assert.ok(await p.eval(s),s);
  await until("document.querySelectorAll('[data-qs]').length===114");
  await act(`window.studyClick=k=>document.querySelector('[data-study="'+k+'"]').click();window.input=k=>document.querySelector('.study [name="'+k+'"]');window.owner=A.P().id;window.oldH=JSON.stringify(Hifz.state());document.querySelector('a[href="#/qstudy"]').click()`);
  await until("!!input('minutes')");
  async function reflections(){
    const result=await p.eval(`(()=>{
      const select=input('explore'), panel=document.querySelector('#study-lesson');
      const before=JSON.stringify(A.D().reading);
      const errors=[];
      for(const [s,a,word,meaning,spelling,en,ar] of QURAN_REFLECTIONS){
        select.value=s;select.dispatchEvent(new Event('change'));
        const urls=Array.from(panel.querySelectorAll('a'),x=>x.hash);
        const page=A.mushafIndex.pageOf(s,a);
        if(!page||panel.querySelector('.study-word').textContent!==word||
           !panel.textContent.includes(A.ar()?ar:en)||!panel.textContent.includes(A.ar()?spelling:meaning)||
           !urls.includes('#/surah/'+s+'/'+a)||!urls.includes('#/coach/'+s+'/'+a)||
           !urls.includes('#/mushaf/'+page+'/'+s+'/'+a)||panel.scrollWidth>panel.clientWidth+1) errors.push([s,panel.scrollWidth,panel.clientWidth,panel.innerText.slice(0,120),urls]);
      }
      return JSON.stringify([select.options.length,errors.slice(0,1),before===JSON.stringify(A.D().reading)]);
    })()`);
    assert.deepEqual(JSON.parse(result),[114,[],true]);
  }
  await p.shot('plan');
  await reflections();
  await act("input('minutes').value=30;input('finish').value=A.day();studyClick('plan')");
  await check("A.studyPlan(A.P()).goal===604-A.studyPlan(A.P()).read+A.studyPlan(A.P()).today");
  await act("studyClick('flex');studyClick('done-wake')");
  await check("A.D().reading.routine.wake.on&&!A.D().reading.plan.finish");
  await act("input('explore').value=18;input('explore').dispatchEvent(new Event('change'))");
  await check("!!document.querySelector('#study-lesson a[href=\"#/lesson/de9.kahf\"]')");
  await act("document.querySelector('#study-lesson a[href^=\"#/mushaf/\"]').click()");
  await until("!!document.querySelector('.q-pg')");
  await act("document.querySelector('.m-head a').click()");
  await until("!!input('explore')");
  await check("input('explore').value==='18'");
  await act("Voice.ayah=()=>Promise.resolve(true);A.go('coach/1/1')");
  await until("!!document.querySelector('#guided')");
  await act("studyClick('listen')");
  await p.wait(100);
  await act("studyClick('next');studyClick('next');studyClick('rate0')");
  await check("A.D().reading.drills['1:1'].span===1&&JSON.stringify(Hifz.state())===oldH");
  await act("MiftahReview.go('parent/'+owner+'/hear')");
  await until("!!input('chapter')");
  await act("input('chapter').value=2;input('chapter').dispatchEvent(new Event('change',{bubbles:true}));input('verse').value=255;input('issue').value=2;document.querySelector('[data-a=study-heard]').click()");
  await check("A.studyQueue(owner).includes('2:255')");
  await act("MiftahReview.who('yusuf','qstudy')");
  await until("!!input('minutes')");
  await check("!A.D().reading.routine&&!A.D().reading.hearing");
  await act("MiftahReview.lang('ar');MiftahReview.theme('dark')");
  await p.size(320,760,1);await p.wait(600);
  await check("A.ar()&&document.documentElement.scrollWidth<=320");
  await p.shot('arabic');
  await act("document.querySelectorAll('details.study-young, .study-young details.card').forEach(el=>el.open=true)");
  await reflections();
  await act("document.querySelector('#study-lesson').scrollIntoView({block:'center'})");
  await p.wait(400);
  await p.shot('reflection-ar');
  await act("window.MIFTAH_WEB_AUDIO=false;A.N.has=()=>true;Voice.stats=()=>({});window.bridge=A.N.call;A.N.call=(n,...args)=>{if(n==='audioKeep'){window.files=JSON.parse(args[0]);return;}return bridge.call(A.N,n,...args)};A.rerender()");
  await until("!!input('range')");
  await act("input('range').value=0;input('reciter').value='a';input('range').onchange();studyClick('download')");
  await check("!window.files");
  await act("studyClick('download')");
  await check("files.length===6236&&files[0]==='a/001001.mp3'&&files[6235]==='a/114006.mp3'");
  await act("__native.onAudioKeep(6236,6236,1);input('reciter').value='h';input('range').value=1;input('range').onchange()");
  await check("!Voice.studyBatch&&document.querySelector('[data-study=download]').disabled");
  console.log('Plan, khatmah, routine, lesson, guided practice, adult observations, profile isolation and RTL passed');
};
