/* Local disposable Edge profile only, exercised through tools/cdp.js. */
module.exports=async page=>{
  await page.open('#/welcome');
  await page.eval(`(()=>{
    if(!['localhost','127.0.0.1'].includes(location.hostname)||A.S.profiles.length||A.N.has())throw Error('isolated QA profile required');
    A.now=()=>new Date(2026,10,12,10);
    A.S.profiles=[{id:'qa',name:'Test',by:2010,bm:1,bk:1,hue:'teal',since:'2026-09-01'}];
    Object.assign(A.S,{cur:'qa',data:{},motion:'off',sound:false});
    A.placeDefault(A.P());
  })()`);
  for(const [width,height,lang] of [[1280,900,'en'],[320,650,'ar'],[768,1024,'ar'],[390,844,'en']]){
    await page.size(width,height,1);
    await page.go('/home',300);
    await page.eval("A.S.lang='"+lang+"';A.S.theme='"+(lang==='ar'?'dark':'light')+"';true");
    await page.go('/lab',620);
    const state=await page.eval(`(async()=>{
      const cards=[...document.querySelectorAll('.st-card')];
      if(cards.length!==11)throw Error('gallery size '+cards.length);
      /* the studios that belong to each subject of The Lab */
      const OWN={physics:['power','vector'],biology:['tree'],math:['vector','logic','budget'],tech:['gear','learn'],arabic:['root','parse']};
      const chips=[...document.querySelectorAll('[data-lab-filter]')];
      for(const c of chips){
        c.click();
        const id=c.dataset.labFilter;
        for(const b of cards)if(!!b.offsetWidth!==(id==='all'||(OWN[id]||[]).includes(b.dataset.model)))throw Error(id+' filter');
      }
      chips[0].click();
      for(const img of document.querySelectorAll('.st-cover img')){img.loading='eager';await img.decode();}
      if(cards.some(b=>b.scrollWidth>b.clientWidth+2))throw Error('clipped card');
      return [chips.length,cards.length];
    })()`);
    console.log(width,lang,state);
    await page.shot('gallery-'+width);
    await page.eval("document.querySelector('.st-card[data-model=tree]').click();true");
    await page.wait(500);
    await page.eval("document.querySelector('.st-nav .pk').click();true");
    await page.wait(250);
    await page.eval("document.querySelectorAll('.pk-row')[3].click();true");
    await page.wait(350);
    if(!await page.eval("document.querySelector('.st-chapters').value==='3'"))throw Error('chapter picker');
    await page.eval("document.querySelector('[data-pin]').focus();true");
    console.log(await page.eval("document.activeElement.outerHTML.slice(0,130)"));
    await page.send('Input.dispatchKeyEvent',{type:'keyDown',key:'Enter',code:'Enter',text:'\r',windowsVirtualKeyCode:13});
    await page.send('Input.dispatchKeyEvent',{type:'keyUp',key:'Enter',code:'Enter',windowsVirtualKeyCode:13});
    if(!await page.eval("!!document.querySelector('.st-detail strong')"))throw Error('keyboard');
    await page.eval('A.closeSheet()');
  }
};
