/* Run via tools/cdp.js on loopback in an empty QA profile. No remote playback. */
const fs=require('fs');
async function checkResources(lang,full) {
  if(!window.__designFixture||A.N.has())throw Error('Use a disposable fixture');
  const ok=(v,msg)=>{if(!v)throw Error(msg);}, get=q=>document.querySelector(q);
  const go=h=>A.go(h,{replace:true}), sh=()=>[...document.querySelectorAll('.sheet[aria-modal=true]')].at(-1);
  const width=where=>{
    ok(document.documentElement.scrollWidth<=innerWidth,where+' page');
    for(const el of document.querySelectorAll('.sheet[aria-modal=true] :is(.sheet-b,.lib-list,.reel-stage,.reel-controls,.lib-results,.lib-row),.week-panel,.week-plot,.week-detail,.subject-index,.student-record')){
      ok(el.scrollWidth<=el.clientWidth+1,where+' '+el.className+' '+el.scrollWidth+' / '+el.clientWidth);
    }
  };
  const live=A.now;
  A.S.cur='u9';A.S.lang=lang;A.S.theme=lang==='en'?'light':'dark';A.applyTheme();
  let slides=0;
  if(full){
    for(const v of Library.catalogue){
      ok(C.order.includes(v.room)&&(!v.id||C.skill(v.id)?.room===v.room),v.id);
      ok(v.video?Media.parse(v.url)?.ref===v.url:v.url.startsWith('https://'),v.title[0]);
    }
    ok(C.order.every(id=>Library.catalogue.some(v=>v.video&&v.room===id)),'coverage');
    for(const s of C.list){
      const f=Library.frames(s);slides+=f.length;
      ok(f.length>=2&&!/\[object Object\]|undefined<|<iframe/.test(f.join('')),s.id);
    }
  }
  go('parent/media');
  if(!A.grownOpen()){(()=>{if(A.route().startsWith('parent')&&!A.grownOpen()){let s=document.querySelector('#gp-q').textContent.replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c)).match(/(\d+)\s*\+\s*(\d+)/);document.querySelector('.numopt[data-v="'+(+s[1]+ +s[2])+'"]').click()}})();true}
  ok(A.grownOpen(),'gate');get('[data-a="lib-sources"]').click();
  const pick=sh().querySelector('select');
  ok(pick,'missing filter');
  for(const rid of C.order){
    pick.value=rid;pick.dispatchEvent(new Event('change'));width('catalogue '+rid);
    ok(sh().querySelector('[data-add-video]'),'no video '+rid);
  }
  if(full&&lang==='en'){
    for(const id of ['quran','computing']){
      pick.value=id;pick.dispatchEvent(new Event('change'));
      const n=Media.list().length;
      const btn=sh().querySelector('[data-add-video]');
      btn.click();btn.click();
      ok(Media.list().length===n+1&&btn.disabled,'approve once');
      const item=Media.list().at(-1);
      ok(!Media.visible(item,'k3'),'under-age permission');
      if(id==='computing')ok(!Media.visible(item,'u9'),'young viewer');
      else ok(Media.visible(item,'k6'),'permitted learner');
    }
  }
  A.closeSheet();go('rooms');A.acts['lib-sources']({dataset:{}});ok(!sh(),'adult sources escaped gate');
  for(const rid of C.order){
    A.S.cur=rid==='life'?'t16':'u9';
    go(rid==='quran'?'quran':'room/'+rid);
    ok(get('[data-a="lib-room"]'),'missing room '+rid);
    get('[data-a="lib-room"]').click();
    width('room '+rid);
    ok(sh().querySelector(rid==='quran'?'[data-a="lib-surah"]':'[data-a="lib-reel"]'),'empty room '+rid);
    if(rid!=='quran'){
      const before=A.D().led.length, row=sh().querySelector('[data-a="lib-reel"]'), id=row.dataset.id;
      row.click();width(id);
      const act=x=>sh().querySelector('[data-film="'+x+'"]');
      act('play').click();act('play').click();act('next').click();act('back').click();
      for(let guard=0;!act('next').disabled&&guard<150;guard++){act('next').click();width(id);}
      ok(A.D().watched['reel:'+id]&&A.D().watched['end:'+id]&&before===A.D().led.length,'replay credit or no record '+id);
      ok(!A.D('k3').watched?.['reel:'+id],'profile leak');
      A.closeSheet();
    }
    A.closeSheet();
  }
  A.S.cur='u9';A.acts['lib-reel']({dataset:{id:'fm13.prob'}});ok(!sh(),'locked film');
  go('room/math');get('[data-a="lib-room"]').click();
  const input=sh().querySelector('input');input.value='unlikely phrase';input.dispatchEvent(new Event('input'));
  ok(!sh().querySelector('[data-a="lib-reel"]'),'search');
  A.closeSheet();
  for(const pid of ['u9','t16']){
    A.S.cur=pid;
    if(!window.__ledgerDone){
      const base=live();
      for(const offset of [-7,-6,0]){
        A.now=()=>new Date(base.getFullYear(),base.getMonth(),base.getDate()+offset,12);
        M.log('m.count5',{k:'recall',ok:true});
        M.log('m.count5',{k:'recognition',ok:true,a:true});
        M.log('m.count5',{k:'recall',ok:false});
        M.log('m.count5',{k:'exposure',ok:true});
        M.forge('m.count5');
      }
      A.now=live;
    }
    go('keys');width('progress');
    const totals=()=>[...document.querySelectorAll('.week-detail span b')].map(t=>t.textContent).join('');
    ok(totals()===A.num(222),'week '+totals());
    get('.week-plot button:last-child').click();
    ok(totals()===A.num(111),'day '+totals());get('.review-list summary').click();width('detail');
    get('.week-plot button:nth-child(3)').click();ok(totals()===A.num('000')&&!get('.review-list'),'empty day');
    get('.week-info button').click();ok(totals()===A.num(222),'reset');
  }
  window.__ledgerDone=true;
  if(full){
    const holder=document.createElement('div');
    holder.className='pl';holder.style.cssText='position:fixed;inset:0;z-index:400';
    document.body.appendChild(holder);let passed=0;
    const setup=(k,s)=>{
      holder.innerHTML='<div class="step st-'+k+'"><div class="step-in" style="width:280px"></div></div>';
      I[k]({el:holder.querySelector('.step-in'),step:s,onReveal(){},ok(){passed++;},bad(){throw Error('wrong '+k);}});
    };
    setup('array',{max:10,r:3,c:5});
    holder.querySelectorAll('select').forEach((el,i)=>{ok(el.offsetHeight>=44,'size array');el.value=i?'5':'3';el.dispatchEvent(new Event('change'));});
    holder.querySelector('.tf-go button').click();
    setup('line',{max:10,from:3,to:4});
    const target=holder.querySelector('.nl-picks [data-v="4"]');
    ok(target.offsetHeight>=44,'size line');target.click();
    await new Promise(resolve=>setTimeout(resolve,410));holder.remove();
    ok(passed===2,'large maths control result '+passed);
  }
  return {width:innerWidth,lang,slides,rooms:C.order.length,links:Library.catalogue.length};
}
module.exports=async page=>{
  if(process.env.CDP_ATTACH)throw Error('Use a fresh QA browser');
  await page.open('#/welcome');
  const fixture=fs.readFileSync(require.resolve('./experience-check.js'),'utf8').split("if (typeof module")[0];
  await page.eval(fixture+';window.setupExperience=checkExperience;window.checkRes='+checkResources.toString()+';true');
  await page.eval("setupExperience('en','light')");
  for(const width of [320,360,375,390,414,430,768,844,1024,1280]){
    await page.size(width,width===844?390:800,1);
    for(const lang of ['en','ar']){
      const out=await page.eval("checkRes('"+lang+"',"+(width===320)+")");
      if(out.width!==width)throw Error('unexpected width');
      console.log(JSON.stringify(out));
    }
  }
};
