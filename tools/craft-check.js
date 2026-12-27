/* Run via tools/cdp.js with an isolated profile on loopback. */
async function checkCraft(lang, sample) {
  if (!['localhost','127.0.0.1'].includes(location.hostname) || A.N.has() ||
      (!window.craftHost && A.S.profiles.length)) throw Error('Requires an empty local browser');
  if (!window.craftHost) {
    const host=window.craftHost=document.createElement('section');
    host.style.cssText='position:fixed;inset:0;z-index:35;background:var(--bg)';
    document.body.appendChild(host);
    A.now=()=>new Date(2026,11,20,10);
    A.S.profiles=[{id:'p',name:'Test',by:2018,bm:1,bk:1,g:'m',hue:'teal',since:'2026-01-01'}];
    Object.assign(A.S,{data:{},cur:'p',sound:false,motion:'off'});
    A.placeDefault(A.P());
  }
  A.S.lang=lang; A.S.theme=lang==='ar'?'dark':'light'; A.applyTheme();
  const host=window.craftHost;
  await document.fonts.ready;
  const failures=[];
  let count=0;
  const ids=sample ? ['d.salah'] : C.list.filter(s=>s.room==='deen' && Array.isArray(s.meet)).map(s=>s.id);
  for(const id of ids) {
    const sk=C.skill(id);
    const steps=Player.compose(sk,A.rng(15));
    for(const [i,s] of steps.entries()) {
      if (!['text','pose','story'].includes(s.k) || sample && s.say!=='p-ruku') continue;
      Player.stop();
      Player.start(host,{skill:id,steps,at:{i},mode:'lesson',quiet:true,rng:A.rng(15),hue:'teal'});
      const d=s.dua?DUA[s.dua]:s.had?HAD[s.had]:SAY[s.say];
      if(d && !host.textContent.includes(I.sourceLabel(d))) failures.push([id,i,'missing source']);
      if(d && lang==='en' && !host.textContent.includes('Translation')) failures.push([id,i,'translation']);
      if(s.dua==='toilet-in' && host.querySelector('#tx-play')) failures.push([id,i,'mismatched clip']);
      for(const el of host.querySelectorAll('.pl,.pl-body,.step,.ref,.tx,.dua-ar,.ev-ar')) {
        if(el.clientWidth && el.scrollWidth>el.clientWidth+2) failures.push([id,i,el.className,el.scrollWidth-el.clientWidth]);
      }
      count++;
      if(sample) return count;
    }
  }
  Player.stop();
  return {count, failures:failures.slice(0,12)};
}
module.exports=async page=>{
  if(process.env.CDP_ATTACH)throw Error('Requires a new profile');
  await page.open('#/welcome');
  await page.eval('window.checkCraft='+checkCraft.toString()+';true');
  for(const width of [320,360,800,1280]) {
    await page.size(width,800,1);
    for(const lang of ['en','ar']) {
      const r=await page.eval("checkCraft('"+lang+"')");
      console.log(width,lang,JSON.stringify(r));
      if(!r.count || r.failures.length) throw Error('Check the cited lesson steps');
      await page.eval("checkCraft('"+lang+"',true)");
      await page.wait(180);
      await page.shot('prayer-'+lang+'-'+width);
    }
  }
};
