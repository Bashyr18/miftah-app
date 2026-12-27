/* Exercise actual lesson UI in a clean loopback browser. Never touch family profiles. */
async function profileView(lang,theme,id,child){
  if(A.N.has()||!['127.0.0.1','localhost'].includes(location.hostname))throw Error('loopback only');
  if(!window.ageQA){
    if(A.S.profiles.length)throw Error('fresh profile only');
    A.now=()=>new Date(2026,10,12,10);
    A.S.profiles=[3,6,9,13,16].map((age,i)=>({id:'kid'+i,name:'Test',by:2026-age,bm:1,bk:1,hue:'teal',since:'2026-09-01'}));
    Object.assign(A.S,{data:{},motion:'off',sound:false});
    A.S.profiles.forEach(p=>A.placeDefault(p));
    const host=window.ageQA=document.createElement('section');
    host.style.cssText='position:fixed;inset:0;z-index:35;background:var(--bg);overflow:auto';
    document.body.append(host);
  }
  const host=window.ageQA, sk=C.skill(id),stage=sk?sk.band:0;
  if(window.nurseryQA){window.nurseryQA.unmount();window.nurseryQA=null;}
  Player.stop();
  Object.assign(A.S,{cur:'kid'+stage,lang,theme});A.applyTheme();
  const before=JSON.stringify(A.D().led);
  if(!stage){
    const today=Plan.today;
    Plan.today=()=>({stops:[{id,t:'nursery'}]});
    try{
      const view=window.nurseryQA=A.V.nursery([0]);
      host.innerHTML=view.html;view.mount(host);
      if(child){host.querySelector('#nur-go').click();host.querySelector('#nur-t').click();}
    }finally{Plan.today=today;}
  }else{
    const steps=Player.compose(sk,A.rng(15));
    const open=s=>['meet','try'].includes(s.ph);
    let i=steps.findIndex(s=>open(s)&&!['work','sim','predict','look','scene'].includes(s.k));
    if(i<0)i=steps.findIndex(s=>s.ph==='meet'&&s.k==='scene');
    Player.start(host,{steps,skill:id,hue:C.rooms[sk.room].hue,rng:A.rng(15),mode:'lesson',at:{i}});
    if(!host.querySelector('.studio-open'))throw Error('no lesson link '+id);
  }
  await Promise.all(Array.from(host.querySelectorAll('img')).filter(i=>i.src.includes('sims/studio')).map(i=>i.decode()));
  const errors=[];
  for(const el of host.querySelectorAll('.pl,.pl-body,.pl-head,.step,.step-in,.studio-open,.nur-child,.nur-card,.nur-big,.st-cover,.pl-foot,.nur-sec,.pl-ph')){
    if(el.matches('.st-cover'))continue;
    if(el.clientWidth&&el.scrollWidth>el.clientWidth+2)errors.push([el.className,'width',el.scrollWidth,el.clientWidth]);
  }
  if(before!==JSON.stringify(A.D().led))throw Error('progress mutation '+id);
  if(child&&stage){
    const open=host.querySelector('.studio-open');
    open.click();
    const pause=ms=>new Promise(r=>setTimeout(r,ms));
    for(let i=0;i<100&&!document.querySelector('.studio .st-check');i++)await pause(35);
    const root=document.querySelector('.studio');
    const find=sel=>root.querySelector(sel);
    if(!root||!find('.st-check'))throw Error(id+' failed to load');
    await Promise.all(Array.from(root.querySelectorAll('img')).map(i=>i.decode()));
    if(stage===1){
      if(find('[data-control]')||find('.st-chapters'))throw Error('early complexity');
      for(const k of [2,1,0])find('[data-pin="'+k+'"]').click();
      if(root.querySelectorAll('[data-pin][aria-pressed=true]').length!==3)throw Error('trace incomplete');
    }
    if(id==='s6.photo'&&find('.st-chapters').options.length!==4)throw Error('seeker level');
    if(id==='b8.plants'&&find('.st-chapters').options.length!==10)throw Error('builder level');
    if(id==='a13e.gear'){
      if(!find('.st-investigate'))throw Error('scholar task missing');
      const input=find('.st-check input');
      if(input.inputMode==='text'){
        input.value='1/0';find('.st-check form button').click();if(input.disabled)throw Error('accepted 1/0');
        input.value=lang==='ar'?'١٣٣٫٣٣':'400/3';find('.st-check form button').click();
        const rows=Studio.history(A.S.cur,id);
        if(!rows[rows.length-1].right)throw Error('fraction or decimal');
      }
    }
    if(before!==JSON.stringify(A.D().led))throw Error('altered mastery');
    await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
  }
  return errors;
}
module.exports=async page=>{
  await page.open('#/welcome');
  await page.eval('window.profileView='+profileView.toString()+';true');
  const failures=[];
  for(const [width,height] of [[360,740],[1280,820],[320,568],[568,320],[430,932],[768,1024],[1024,768],[1920,1080]]){
    await page.size(width,height,1);
    for(const lang of ['en','ar'])for(const theme of ['light','dark']){
      const capture=(lang==='en')===(theme==='light')&&[360,1280,568,768].includes(width);
      for(const id of ['n.leaves','n.garden','n.water','n.ice','n.sky','n.ar1','n.ar2','n.smell','n.ar6','s.plant','s6.photo','a4.root','b8.plants','a13e.gear','y13a.roots']){
        const result=await page.eval('profileView('+[lang,theme,id,id.startsWith('n.')&&id!=='n.garden'].map(x=>JSON.stringify(x)).join(',')+')');
        if(result.length)failures.push({width,lang,theme,id,result});
        if(capture&&(!id.startsWith('n.')||width===360||id==='n.leaves')){await page.wait(100);await page.shot(id+'-'+width+'-'+lang);}
        if(capture&&!id.startsWith('n.')){
          await page.eval('profileView('+[lang,theme,id,true].map(x=>JSON.stringify(x)).join(',')+')');
          await page.wait(200);await page.shot('opened-'+id+'-'+width+'-'+lang);
          await page.eval('A.closeSheet()');
          for(let i=0;i<40&&await page.eval("!!document.querySelector('.studio')");i++)await page.wait(50); /* the next one must not find this one */
        }
      }
    }
    console.log(width,height,60,'screens',failures.length,'failures');
  }
  if(failures.length)throw Error(JSON.stringify(failures.slice(0,10)));
};
