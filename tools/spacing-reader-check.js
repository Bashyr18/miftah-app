/* node tools/cdp.js tools/spacing-reader-check.js build/reader-qa 9553
   FILE points at the self-contained sample-family build. No family data is read. */
const path = require('path'), { pathToFileURL } = require('url');
const assert = require('node:assert/strict');
module.exports = async function (p) {
  const url = pathToFileURL(path.resolve(process.env.FILE || 'build/design/Miftah-design-review.html')).href;
  await p.size(390,844,1);
  await p.send('Page.navigate',{url:url+'?who=maryam&go=quran&edition=android&bar=0&motion=off'});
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
  await act("window.el=id=>document.getElementById('m-'+id);window.hit=id=>el(id).click();window.pick=(id,n)=>{el(id).value=n;el(id).onchange()};window.h0=JSON.stringify(A.D().hifz);document.querySelector('.m-door').click()");
  await until("!!document.querySelector('.q-open .q-e')");
  await check("el('page').options.length===604&&el('surah').options.length===114&&el('juz').options.length===30");
  await act("hit('index');pick('page',297)");
  await until("!!document.querySelector('.q-pg[data-p=\"297\"] .q-e')");
  await check("!el('return').hidden");
  await act("hit('return')");
  await until("el('page').value==='1'&&!el('read').disabled");
  await act("hit('section')");
  await check("document.activeElement===el('juz')");
  await act("pick('page',297)");
  await until("!el('read').disabled");
  await check(`Array.from(document.querySelectorAll('.q-w')).some(w=>{
    if(!w.style.marginInlineEnd.includes('-'))return false;
    w.click();return w.style.getPropertyValue('--gap')===w.style.marginInlineEnd;
  })`);
  await p.shot('spacing297');
  await p.size(1366,768,1);await p.wait(550);
  await act("hit('index');pick('page',5)");
  await until("!!document.querySelector('[data-mark=rub]')");
  await act("document.querySelector('[data-mark=rub]').click()");
  await check("document.activeElement===el('juz')");
  await act("pick('page',176)");
  await until("!!document.querySelector('[data-mark=bow]')");
  await act("document.querySelector('[data-mark=bow]').click()");
  await until(`!!document.querySelector('a[href="#/surah/7/206"]')`);
  await act("A.closeSheet();A.go('room/deen')");
  await until(`!!document.querySelector('a[href="#/prayerreview"]')`);
  await act(`document.querySelector('a[href="#/prayerreview"]').click()`);
  await until("!!document.querySelector('#pr-card')");
  for(const lang of ['en','ar']){
    await act("MiftahReview.lang('"+lang+"');A.rerender()");
    await p.wait(400);
    await check(`PRAYER_REVIEW.items.every((row,i)=>{
      document.querySelector('[data-answer="0"]').click();
      const ok=document.querySelector('#pr-result').textContent.includes(A.L(row[4]))&&!!document.querySelector('#pr-source')===!!row[5];
      if(i<30)document.querySelector('#pr-next').click();
      return ok;
    })`);
  }
  console.log('Jump return, juz, sajdah, negative gap and 31 prayer answers in both languages passed');
};
