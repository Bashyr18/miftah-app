/* Run in a disposable CDP profile on the loopback test server. */
async function probe(lang,theme,sample){
  if (!['localhost','127.0.0.1'].includes(location.hostname)||A.N.has()) throw Error('local test only');
  if(!window.studioTest){
    if(A.S.profiles.length)throw Error('fresh profile required');
    window.studioTest=true;
    A.now=()=>new Date(2026,10,12,10);
    A.S.profiles=[{id:'qa',name:'Test',by:2010,bm:1,bk:1,hue:'teal',since:'2026-09-01'}];
    Object.assign(A.S,{cur:'qa',data:{},motion:'off',sound:false});
    A.placeDefault(A.P());
  }
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  A.S.lang=lang; A.S.theme=theme;
  Object.assign(document.documentElement,{lang,dir:lang==='ar'?'rtl':'ltr'});
  document.documentElement.dataset.theme=theme;
  const tmp=document.createElement('div');tmp.innerHTML=Studio.gallery();
  const errors=[];let tested=0;
  const before=JSON.stringify([A.D().led,A.D().resume]);
  for(const b of tmp.querySelectorAll('[data-model]')){
    const id=b.dataset.model;
    if(sample&&id!==sample)continue;
    A.acts['studio-open'](b);
    const sh=document.querySelector('.sheet[aria-modal=true]:not([inert])');
    for(let k=0;k<70&&!sh.querySelector('.st-check');k++)await wait(35);
    if(!sh.querySelector('.st-check'))throw Error(id+' '+sh.innerText);
    const $=q=>sh.querySelector(q),sel=$('.st-chapters');
    for(let i=0;i<(sel?sel.options.length:1);i++){
      if(i){const m=$('.st-chapters');m.value=String(i);m.onchange({target:m});}
      if(sample)return true;
      const issue=msg=>errors.push(id+' '+i+' '+msg);
      if($('.st-plate img')){
        await $('.st-plate img').decode();
        const pins=Array.from(sh.querySelectorAll('[data-pin]'));
        pins.forEach(b=>{b.click();if(!$('.st-detail strong'))issue('pin');});
        if(i===0){
          $('.st-plate [data-pin]').click();$('.st-detail button').click();
          if(+$('.st-chapters').value!==3)issue('leaf link');
          const m=$('.st-chapters');m.value='0';m.onchange({target:m});
        }
      }
      if(id==='gear'){
        const driver=()=>sh.querySelector('[data-wheel=brass]').getAttribute('transform');
        $('[data-step]').click();if(driver()!=='rotate(20)')issue('tooth advance');
        $('[data-reverse]').click();$('[data-step]').click();if(driver()!=='rotate(0)')issue('reverse');
        $('[data-set="3"][data-option="1"]').click();if(!$('[data-wheel=jade]'))issue('idler');
        const firstAngle=driver();
        $('[data-run]').click();
        const nextFrame=()=>new Promise(resolve=>requestAnimationFrame(resolve));
        const seen=await Promise.race([(async()=>{
          for(let j=0;j<8;j++){await nextFrame();if(driver()!==firstAngle)return true;}
          return false;
        })(),wait(5000)]);
        $('[data-run]').click();
        if(!seen)issue('no motion during playback');
        const paused=driver();
        await Promise.race([nextFrame().then(nextFrame),wait(1500)]);
        if(paused!==driver())issue('animation continued after pause');
      }
      if(id==='root'){
        $('[data-set="0"][data-option="8"]').click();$('[data-set="1"][data-option="3"]').click();
        $('[data-set="2"][data-option="0"]').click();if($('.st-word').textContent!=='معلوم')issue('form');
      }
      $('[data-save]').click();
      const input=$('[data-control]');input.value=+input.value===+input.max?input.min:input.max;input.oninput();
      $('[data-save]').click();$('[data-hint]').click();
      if(!$('.st-clue').textContent||$('.st-trials').children.length<2)errors.push(id+' interaction');
      if(id==='tree'&&i===0){
        $('[data-next]').click();$('[data-prev]').click();
        if($('.st-trials').children.length!==3||$('[data-control]').value!=='100')issue('trial retention');
        $('.st-tools button').click();
        if(!$('.st-visual canvas'))issue('3D view');
        $('.st-camera button').click();
        $('.st-tools button').click();
      }else if($('.st-tools button')&&id!=='gear')$('.st-tools button').click();
      for(const b of sh.querySelectorAll('.studio button')){
        if(b.clientWidth&&b.scrollWidth>b.clientWidth+2)issue('clipped '+b.textContent);
      }
      if($('.st-check form')){
        if(id==='root')Array.from(sh.querySelectorAll('.st-check .st-actions button')).slice(0,3).forEach(b=>b.click());
        else $('.st-check input').value=lang==='en'?'30':'٣٠';
        $('.st-check form button').click();
      }else $('[data-pick]').click();
      if(!$('.st-result').textContent||/NaN|undefined|\?\?\?/.test(sh.textContent))errors.push(id+' answer');
      if($('.sheet-b').scrollWidth>$('.sheet-b').clientWidth+1)errors.push(id+' overflow '+$('.sheet-b').scrollWidth);
      tested++;
    }
    A.closeSheet();
  }
  if(before!==JSON.stringify([A.D().led,A.D().resume]))errors.push('altered lesson');
  return {tested,errors};
}
module.exports=async page=>{
  await page.open('#/welcome');
  await page.eval('window.probe='+probe.toString()+';true');
  for(const [width,height] of [[320,640],[360,800],[430,932],[568,320],[844,390],[768,1024],[1024,768],[1280,820],[1920,1080]]){
    await page.size(width,height,width===430?2:1);
    for(const lang of ['en','ar'])for(const theme of ['light','dark']){
      const run=id=>page.eval('probe('+[lang,theme,id].map(x=>JSON.stringify(x)).join(',')+')');
      const r=await run('');console.log(width,lang,theme,JSON.stringify(r));
      if(r.tested!==20||r.errors.length)throw Error('studio failed');
      if([320,430,568,768,1280].includes(width)&&theme===(lang==='en'?'light':'dark')){
        for(const id of ['tree','gear','root']){
          await run(id);await page.eval("Promise.all(Array.from(document.querySelectorAll('.studio img'),i=>i.decode())).then(()=>true)");await page.wait(340);await page.shot(id+'-'+width+'-'+lang);
          if(id==='tree'){
            await page.eval("document.querySelector('.st-tools button').click();true");
            await page.shot('oak3d-'+width+'-'+lang);
            await page.eval("document.querySelector('.st-tools button').click(); document.querySelector('[data-pin]').click();document.querySelector('.st-detail button').click();true");
            await page.eval("document.querySelector('.studio img').decode().then(()=>true)");
            await page.wait(300);await page.shot('leaf-'+width+'-'+lang);
          }
          await page.eval('A.closeSheet()');
        }
      }
    }
  }
};
