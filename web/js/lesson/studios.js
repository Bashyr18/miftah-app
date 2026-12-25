/* Local learning tools. Outside the lesson sequence and random stream. */
(function () {
  'use strict';
  const {A,C} = window, {L,esc} = A;
  const catalogue = [
    ['tree',1,'The living tree','الشجرة الحيّة','s.plant s2.plants s2.parts s6.photo b8.diff b8.plants x8s.photo sci10.photo2'],
    ['gear',2,'Build a gear train','ابنِ مجموعة تروس','en6.gears y11eng.gear a13e.gear'],
    ['root',2,'Arabic word families','عائلات الكلمات','a4.root x9a.root a10.dict y13a.roots'],
    ['parse',3,'Inside a sentence','داخل الجملة','a11.iraab a11.ajr'],
    ['power',2,'Circuit bench','منضدة الدوائر','s4.circuit s7.circuit p9.ohm p9.power'],
    ['vector',3,'Vectors in space','المتجهات في الفضاء','fm13.vector ai12.vec'],
    ['budget',3,'Balance a budget','وازن ميزانية','l10.budget a14l.budget l10.house'],
    ['logic',2,'Order from clues','الترتيب من القرائن','t.order t.two'],
    ['evidence',2,'Claim and evidence','الفكرة والدليل','e8.pee e8.bias e8.arg e9.cite e10.compare w11.source y13w.sources'],
    ['learn',3,'Train a classifier','درّب مصنّفًا','ai11.class ai12.nn ai13.loss'],
    ['source',2,'Read a hadith reference','اقرأ مرجع الحديث','d9.grades d9.forty d.h0 d.h1 d.h2 d.h3 d.h4']
  ];
  const modules = {}, pending = {};
  function load(id) {
    if (modules[id]) return Promise.resolve(modules[id]);
    if (pending[id]) return pending[id];
    const tag = document.createElement('script');
    tag.src = 'sims/studio/'+id+'.js';
    pending[id] = new Promise((resolve,reject)=>{
      const timer = setTimeout(fail,10000);
      function clear(){clearTimeout(timer); tag.onload=tag.onerror=null; tag.remove(); delete pending[id];}
      function fail(){clear(); reject(new Error(id));}
      tag.onerror=fail;
      tag.onload=()=>{if (!modules[id]) return fail(); clear(); resolve(modules[id]);};
      document.head.appendChild(tag);
    });
    return pending[id];
  }
  const title = m => L(m.slice(2,4));
  function find(skill){return skill&&catalogue.find(m=>m[4].split(' ').includes(skill.replace(/\.p2$/,'')));}
  function cover(id,skill){
    if(skill==='s.plant')return '<span class="nur-scene" aria-hidden="true" style="--col:2;--row:0"><img alt="" src="sims/studio/notice.webp"></span>';
    if(['x8s.photo','x8s.photo.p2'].includes(skill))return '<span class="st-cover"><img alt="" src="sims/studio/leaf.webp"></span>';
    const cell=['gear','root','power','vector','budget','logic','evidence','learn','source'].indexOf(id);
    const art=cell<0?(id==='tree'?'canopy':'qalam'):'gallery';
    const style=cell<0?'':' style="--col:'+cell%3+';--row:'+Math.floor(cell/3)+'"';
    return '<span class="st-cover '+art+'"'+style+' aria-hidden="true"><img alt="" src="sims/studio/'+art+'.webp">'+
      (id==='parse'?'<bdi dir="rtl" lang="ar">سَأَلَ الطَّالِبُ</bdi>':'')+'</span>';
  }
  const invitations={
    tree:['Follow water from the roots up to a leaf','تتبّع الماء من الجذور إلى الأوراق'],
    root:['Change the pattern and spot the three-letter root','غيّر الصيغة وجد الجذر'],
    parse:['Swap who acts and who receives the action','بدّل الفاعل والمفعول به'],
    gear:['Turn the gears tooth by tooth and watch the speed change','أدر التروس سنًّا سنًّا وراقب تغيّر السرعة'],
    power:['Close the switch and read the current on the meter','أغلق المفتاح واقرأ شدّة التيار'],
    vector:['Turn the axes and compare the vector lengths','أدر المحاور وقارن الأطوال'],
    budget:['Save some money first, then spend the rest','خصّص مبلغًا للطوارئ'],
    logic:['Find another order that fits every clue','جرّب ترتيبًا آخر يوافق القرائن'],
    evidence:['Check the claim against three separate sources','اختبر الفكرة بثلاثة مصادر'],
    learn:['Test your rule on fresh examples it has never seen','اختبر قاعدتك بأمثلة جديدة'],
    source:['Trace the hadith reference step by step with your teacher','حدّد المرجع مع معلّمك']
  };
  // The first teaching step carries one concrete action. Keep the teacher entry compact.
  const inquiry={
    's.plant':['Take a drop of water up a tree','رافق قطرة ماء إلى أعلى الشجرة'],
    's2.plants':['Show how a thirsty plant gets water','أرِنا كيف تحصل النبتة العطشى على الماء'],
    's2.parts':['Point to the roots, trunk and leaves','أشر إلى الجذور والجذع والأوراق'],
    's6.photo':['Which change helps a leaf make more sugar?','أيّ تغيير يساعد الورقة على صنع مزيد من السكر؟'],
    'b8.diff':['Say which way the water will move','توقّع اتجاه حركة الماء'],
    'b8.plants.p2':['Use the moving bubble to work out how much water the plant takes in','احسب امتصاص الماء من حركة الفقاعة'],
    'x8s.photo':['Find the air spaces in a leaf','حدّد الفراغات الهوائية في الورقة'],
    'x8s.photo.p2':['Look closely at the stacks inside a chloroplast','تفحّص أكوام الأقراص داخل البلاستيدة'],
    'sci10.photo2':['Find out what is holding the leaf back','اختبر عاملًا محدّدًا'],
    'sci10.photo2.p2':['Choose a fair test for the greenhouse','اختر مقارنة عادلة داخل البيت الزجاجي'],
    'y11eng.gear':['Guess the speed before you add a middle gear','توقّع السرعة قبل إضافة ترس وسيط'],
    'a13e.gear':['Give up speed for turning force, and work out how much you gain','بادل السرعة بالعزم واحسب مقدار الزيادة'],
    'y13a.roots':['Find the dictionary word when the vowels are missing','استخرج جذر الكلمة دون حركات'],
    'ai13.loss':['Test a rule on examples it has not seen','اختبر قاعدة بأمثلة محجوبة عن التدريب']
  };
  function button(m,skill,pid) {
    if(!m) return '';
    return '<button type="button" class="ws-open studio-open" data-a="studio-open" data-model="'+m[0]+'" data-skill="'+esc(skill)+'" data-pid="'+esc(pid||'')+'">' +cover(m[0],skill)+'<span class="studio-label"><small>'+esc(title(m))+'</small><b>'+esc(L(inquiry[skill]||invitations[m[0]]))+'</b></span>'+A.icon('next',18)+'</button>';
  }
  function available(){return catalogue.filter(m=>m[1]<=A.stage());}
  function subjects(m){return [...new Set(m[4].split(' ').map(k=>C.skill(k).room))];}
  function galleryCard(m){
    const id=m[0],skill=m[4].split(' ')[0],rooms=subjects(m);
    return '<button type="button" class="st-card" data-a="studio-open" data-model="'+id+'" data-skill="'+skill+'" data-rooms="'+rooms.join(' ')+'">'+
      cover(id)+
      '<span class="st-caption"><span><small>'+esc(L(C.rooms[rooms[0]].name))+'</small><b>'+esc(title(m))+'</b></span>'+A.icon('next',18)+'</span></button>';
  }
  let serial=0;
  const Studio=window.Studio={
    catalogue, modules,
    link:(skill,pid)=>button(find(skill),skill,pid),
    lesson(run,inner){
      const id=run.o.skill,model=find(id);
      if(!model)return;
      inner.insertAdjacentHTML('beforeend',button(model,id));
      if(!inner.closest)return;
      const action=inner.querySelector('.studio-open');
      const page=inner.closest('.pl');
      if(!action||!page)return;
      const hero=action.firstElementChild;
      const isOpening=run.step.ph==='meet'&&run.step.k!=='scene'&&!inner.querySelector('input,textarea,canvas,.ws,.ch');
      if(!isOpening)return;
      action.classList.add('studio-feature');
      if(run.st===1)inner.prepend(action);
      const art=inner.querySelector('.tch-art');
      if(art)art.hidden=true;
      // For large split layouts the lesson question and its illustration share a column.
      const prompt=page.querySelector('.pl-prompt');
      const aside=hero.cloneNode(true);
      aside.classList.add('studio-aside');
      prompt.appendChild(aside);
    },
    rooms:()=>available().flatMap(subjects),
    gallery:()=>available().length?'<section class="lab-group st-gallery"><h2>'+esc(L(['Interactive studios','ورش تفاعلية']))+'</h2><div class="lab-grid">'+available().map(galleryCard).join('')+'</div></section>':'',
    history:(pid,skill)=>(Array.isArray(A.D(pid).investigations)?A.D(pid).investigations:[]).filter(r=>r && r.skill===skill && r.v===1),
    summary(pid,skill){
      const rows=Studio.history(pid,skill).filter(r=>r.kind==='check'), last=rows[rows.length-1];
      if(!last)return '';
      return '<p class="studio-log">'+esc(L(['Last investigation','آخر تجربة']))+' · '+esc(last.result)+' · '+esc(L(last.help?['With a hint','بمساعدة']:['Without hints','دون تلميح']))+'</p>';
    }
  };
  A.acts['studio-open']=function(b) {
    const m=catalogue.find(x=>x[0]===b.dataset.model), skill=b.dataset.skill, teacher=!!b.dataset.pid;
    if(!m || find(skill)!==m || !C.skill(skill) || (teacher && !A.grownOpen()))return;
    const pid=b.dataset.pid||A.S.cur, who=A.S.cur, token=++serial;
    let dispose,alive=true;
    const active=()=>alive && token===serial && A.S.cur===who && (!teacher||A.grownOpen());
    A.sheet(title(m),'<div class="studio" aria-busy="true"></div>',sh=>{
      const host=sh.querySelector('.studio');
      const id=m[0], file=['root','parse','logic','evidence','source'].includes(id)?'language':id==='tree'?'tree':'models';
      async function open(){
        host.textContent=L(['Preparing the activity…','جارٍ تجهيز النشاط…']);
        try {
          const [mount] = await Promise.all([load('shell'),load(file),...(id==='gear'?[load('gears')]:[]),...(['tree','vector'].includes(id)?[load('space')]:[])]);
          if(!active())return;
          host.removeAttribute('aria-busy');
          dispose=mount(host,{id,skill,pid,teacher,stage:A.stage(A.profile(pid)),active});
        } catch(e) {
          if(!active())return;
          host.removeAttribute('aria-busy');
          host.innerHTML='<button type="button" class="btn sec">'+esc(L(['Could not open. Try again','تعذّر الفتح. حاول مجددًا']))+'</button>';
          host.firstChild.onclick=open;
        }
      }
      open();
    },{stack:true,onClose(){alive=false;if(dispose) dispose();}});
  };
})();
