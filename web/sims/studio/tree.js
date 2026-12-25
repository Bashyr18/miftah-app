/* Conceptual classroom models. Relative scales are illustrative, not measured physiology. */
Studio.modules.tree=function({skill,stage,t,num}){
  const {sin,cos,PI}=Math, tau=2*PI;
  function tree({shape,bead,ring},[light,water]){
    const at=(a,r,h)=>[r*cos(a),h,r*sin(a)];
    const extend=(p,a,r,h)=>[p[0]+r*cos(a),p[1]+h,p[2]+r*sin(a)];
    function limb(from,to,width,c){
      const mid=from.map((v,k)=>(v+to[k])/2);
      shape([from,mid],c,width);
      shape([mid,to],c,width*.74);
    }
    // The same branching structure is used in every view so a twig remains traceable.
    ring(-.8,1.65,'#be9b5e',.014);
    ring(-.81,1.61,'#906f47',.008);
    for(let j=0;j<13;j++){
      const a=j*2.4, base=at(a,.09,-.48),heel=at(a,.35,-.89);
      const mid=at(a+.25,.74,-1.08-j%4*.1),end=at(a,1.34+j%3*.12,-1.36-j%4*.1);
      limb(base,heel,.14,'#99603c');limb(heel,mid,.078,'#b8784c');limb(mid,end,.035,'#c48b51');
      for(const side of [-1,1]){
        const tip=extend(mid,a+side*.78,.48,-.32);
        limb(mid,tip,.026,'#c78d55');
        limb(tip,extend(tip,a+side,.22,-.14),.012,'#e8bc83');
      }
      if(j<water*.13)bead(end,.053,'#4cddff');
    }
    for(let j=0;j<24;j++){
      const a=j*tau/24;
      const path=[[-.84,.25,0],[-.53,.18,-.03],[-.05,.13,.04],[.38,.09,0],[.92,.045,-.09]].map(([h,r,x])=>[x+r*cos(a),h,r*sin(a)]);
      for(let i=0;i<4;i++)shape(path.slice(i,i+2),['#885538','#73462b','#b37e47','#ba8652','#844930'][j%5],.069-i*.014);
    }
    for(let j=0;j<23;j++){
      const a=j*2.4,h=j*.043-.14,r=1.31-.0022*j*j;
      const fork=at(a+.22,r*.46,h+.29),tip=at(a,r,h+.39+.18*cos(j*2));
      limb([0,h,0],fork,.103-j*.002,'#94613b');limb(fork,tip,.056,'#a17640');
      for(let k=0;k<5;k++){
        const bend=a+k*2.4;
        const sprig=extend(tip,bend,.16+k*.05,.22+.13*sin(j+k));
        limb(tip,sprig,.026,'#997046');
        // Small, folded leaf facets rather than a flat canopy billboard.
        for(let i=0;i<10;i++){
          const yaw=bend+i*2.4,base=extend(sprig,yaw,.04,.1*cos(i));
          const end=extend(base,yaw,.21+.065*sin(i*3),water*.002-.01+.11*cos(i*4));
          const center=extend(base,yaw,.12,.065);
          const hue=78+16*sin(k*27+j*5+i),lum=16+light*.135+17*(.5+.5*cos(3*i+k*7))+7*h;
          for(const side of [-1,1])shape([base,extend(center,yaw+side*PI/2,.102,0),end,center],
            'hsl('+hue+',52%,'+(lum+side*5)+'%)');
        }
      }
    }
  }
  function stem({shape,ring,bead},[cut],sugar=false){
    for(let j=0;j<48;j++){
      const point=(i,y,r)=>[cos(tau*i/48)*r,y,sin(tau*i/48)*r];
      if(j<cut)continue;
      for(const [r,c] of [[1.04,'#935c38'],[.89,'#e8ac53'],[.69,'#459eb3'],[.34,'#ebce8e']]){
        shape([point(j,-1.3,r),point(j+1,-1.3,r),point(j+1,1.3,r),point(j,1.3,r)],c);
        shape([point(j,1.3,r),point(j+1,1.3,r),point(j+1,1.3,r-.14),point(j,1.3,r-.14)],'#f1cd88');
      }
    }
    for(let j=0;j<7;j++){
      const y=-1.2+j*.39;
      bead([0,y,.58],.085,'#67deff');
      if(sugar)bead([.38,y,.72],.08,'#ffac2f');
    }
  }
  function slice({shape,bead},[cut]){
    for(let i=0;i<8;i++)for(let j=0;j<5;j++){
      const x=(i-3.5)*.46,z=(j-2)*.45;
      if(j<cut)shape([[x-.23,.94,z-.23],[x+.23,.94,z-.23],[x+.23,.94,z+.23],[x-.23,.94,z+.23]],'#6caa55');
      if(j<cut+1)shape([[x,.7,z],[x,.02,z]],i%2?'#46a260':'#248563',.37);
      if((i+j)%3)bead([x,-.46+.15*cos(i*3+j),z],.17,'#7fbe7b');
      if(i!==4||j!==4)shape([[x,-.9,z],[x,-.86,z]],'#a5cd80',.42);
    }
    shape([[-2,-.15,0],[2,-.15,0]],'#58c6de',.16);
    shape([[-2,-.32,0],[2,-.32,0]],'#edb555',.13);
  }
  function plastid({ring,shape},[n]){
    for(let j=-7;j<=7;j++){
      const r=Math.sqrt(1-(j/8)**2);
      const pts=Array.from({length:45},(_,i)=>[2*r*cos(i*.143),j/8,1.2*r*sin(i*.143)]);
      shape(pts,'#72c580',.017,.65);
    }
    for(let i=-1;i<=1;i++)for(let j=0;j<n;j++)ring(j*.115-.4,.34,j%2?'#8bce66':'#38985b',.09,i*.89);
  }
  const choices=(q,yes,no,why)=>seed=>({q:t(...q),a:seed%2,key:q[0],options:seed%2?[no,yes]:[yes,no],why:t(...why)});
  const light=[['Light · %','الضوء ٪'],0,100,5,65],water=[['Available water · %','الماء المتاح ٪'],0,100,5,80];
  const pic=fn=>(view,tools)=>Studio.modules.space(view,tools,fn,t('Rotate and read the findings below.','أدر النموذج واقرأ النتائج أدناه.'));
  // Pin locations are percentages of the original 3:2 illustrations, independent of UI direction.
  const plate=(asset,draw,pins,alt)=>(view,tools,update,api)=>{
    let space,selected=-1,values,reading;
    const mode=document.createElement('button'),camera=document.createElement('div');
    camera.className='st-camera';tools.append(mode,camera);
    const detail=document.createElement('div');detail.className='st-detail';detail.setAttribute('role','status');
    tools.after(detail);
    function inspect(k){
      selected=k;
      view.querySelectorAll('[data-pin]').forEach((b,j)=>b.setAttribute('aria-pressed',String(k===j)));
      const [, ,name,body,target]=pins[k];
      detail.innerHTML='<strong>'+t(...name)+'</strong> · '+t(...body)+
        (api.available(target)?'<button type="button">'+t('Explore','استكشف')+' '+A.icon('next',16)+'</button>':'');
      const b=detail.querySelector('button');if(b)b.onclick=()=>api.go(target);
    }
    function showPlate(){
      if(asset==='oak'&&values)view.style.setProperty('--daylight',.42+values[0]*.007);
      if(space)space.stop();
      camera.replaceChildren();space=null;
      mode.innerHTML=t('Rotate in 3D','تدوير ثلاثي الأبعاد');
      view.innerHTML='<div class="st-plate"><img width="1536" height="1024" src="sims/studio/'+asset+'.webp" alt="'+t(...alt)+'">'+
        pins.map(([x,y,label],k)=>'<button type="button" data-pin="'+k+'" style="left:'+x+'%;top:'+y+'%"><span>'+t(...label)+'</span></button>').join('')+'</div>';
      view.querySelectorAll('[data-pin]').forEach((b,k)=>b.onclick=()=>inspect(k));
      view.querySelector('img').onerror=()=>{if(view.isConnected&&!space){rotate();mode.hidden=true;}};
      if(selected>=0)inspect(selected);
    }
    function rotate(){
      camera.hidden=false;
      detail.replaceChildren();
      mode.innerHTML=t('Illustration','الرسم التوضيحي');
      space=pic(draw)(view,camera);space.paint(values,reading);
    }
    mode.onclick=()=>space?showPlate():rotate();
    showPlate();
    return {paint(v,r){
      const moved=values&&values[0]!==v[0];
      values=v.slice();reading=r;
      if(asset==='leaf'&&moved&&!space)rotate();
      else if(space)space.paint(v,r);
      if(asset==='oak'&&!space)view.style.setProperty('--daylight',.42+v[0]*.007);
    },stop(){if(space)space.stop();}};
  };
  const oak=plate('oak',tree,[
    [68,21,['Leaves','الأوراق'],['Carbon dioxide enters through tiny pores. Light supplies the energy to build sugars.','يدخل ثاني أكسيد الكربون عبر الثغور ويوفّر الضوء طاقة صنع السكريات.'],3],
    [48,50,['Trunk','الجذع'],['Xylem carries water upwards. Phloem delivers sugars to growing or storing tissues.','ينقل الخشب الماء إلى أعلى ويوصل اللحاء السكريات إلى أنسجة النمو أو التخزين.'],2],
    [31,79,['Roots','الجذور'],['Fine roots absorb water and minerals. Follow the water into a root hair.','تمتصّ الجذور الدقيقة الماء والمعادن. تتبّع الماء إلى داخل الشعيرة الجذرية.'],1]
  ],['Oak in sunlight with its branching roots exposed below the soil.','شجرة بلوط في الشمس تظهر تفرّعات جذورها تحت التربة.']);
  const leafPlate=plate('leaf',slice,[
    [30,17,['Surface','السطح'],['A waxy cuticle slows water loss.','تبطئ الطبقة الشمعية فقد الماء.'],4],
    [67,43,['Palisade','العمادية'],['These columns contain many chloroplasts that absorb light.','تحتوي هذه الأعمدة على بلاستيدات كثيرة تمتصّ الضوء.'],6],
    [21,69,['Air space','فراغ هوائي'],['Carbon dioxide moves through these spaces to reach moist cell walls.','ينتقل ثاني أكسيد الكربون عبر هذه الفراغات إلى جدران الخلايا الرطبة.'],4],
    [72,75,['Vein','العِرق'],['Look for the water and sugar pathways inside the vein.','ابحث عن مساري الماء والسكر داخل العرق.'],2]
  ],['Illustrated leaf section with columnar cells above air spaces and a vascular bundle.','مقطع توضيحي لورقة تظهر فيه الخلايا العمادية فوق الفراغات الهوائية وحزمة وعائية.']);
  const bar=(a,b)=>'<svg viewBox="0 0 400 160"><rect x="30" y="35" width="'+(3.3*a)+'" height="26" rx="8" fill="#58b8de"/><rect x="30" y="94" width="'+(3.3*b)+'" height="26" rx="8" fill="#d9a253"/><text x="8" y="54">A</text><text x="8" y="113">B</text></svg>';
  const chapters=[
    {name:['A growing tree','شجرة تنمو'], question:['Where does the carbon in wood come from?','من أين يأتي الكربون في الخشب؟'],controls:[light,water],mount:oak,
      read:(l,w)=>({result:stage===1?t('Tap a leaf, the trunk or a root.','المس الأوراق أو الجذع أو الجذور.'):t('Growth potential · simplified index','إمكان النمو · مؤشّر مبسّط')+' <bdi dir="ltr">'+num(Math.min(l,w))+' / '+num(100)+'</bdi>',
        why:!l?t('Without light the tree cannot photosynthesise.','لا يحدث البناء الضوئي دون ضوء.'):!w?t('Without water the plant cannot keep making food.','لا يستطيع النبات مواصلة صنع غذائه دون ماء.'):stage>1&&l>w?t('Water is now the smaller supply. In this simplified model, extra light alone cannot raise the index. Change only water.','الماء هو المورد الأقل الآن. في هذا النموذج المبسّط لن يرفع الضوء وحده المؤشّر. غيّر الماء فقط.'):t('Follow a leaf. It takes in carbon dioxide from the air. The carbon becomes part of new growth.','تتبّع ورقة. تأخذ ثاني أكسيد الكربون من الهواء ويدخل الكربون في النمو الجديد.')}),
      hint:['Light brings energy. Look for a gas that brings carbon.','الضوء مصدر طاقة. ابحث عن غاز يزوّد النبات بالكربون.'],
      test:choices(['A seedling grows in a nutrient solution without soil. What supplies carbon for new sugars?','تنمو نبتة في محلول مغذٍّ بلا تربة. ما مصدر الكربون للسكريات الجديدة؟'],['Carbon dioxide','ثاني أكسيد الكربون'],['Sunlight','ضوء الشمس'],['The gas supplies carbon atoms.','يقدّم الغاز ذرّات الكربون.'])},
    {name:['Water and roots','الماء والجذور'],question:['Which way will water move across the membrane?','في أي اتجاه يتحرّك الماء عبر الغشاء؟'],
      controls:[[['Soil A · kPa','التربة أ · kPa'],-900,0,50,-200],[['Root hair B · kPa','الشعيرة ب · kPa'],-900,0,50,-500]],
      read:(a,b)=>({art:bar(-a/10,-b/10),result:a===b?t('No net movement','لا حركة صافية'):a>b?'A → B':'B → A',why:t('Water moves from higher to lower water potential. Bars show the magnitude of the negative values.','ينتقل الماء من جهد مائي أعلى إلى جهد أدنى. يبيّن الشريطان مقدار القيم السالبة.')}),
      hint:['Compare the signed numbers. −200 is higher than −500.','قارن العددين بإشارتيهما. −٢٠٠ أكبر من −٥٠٠.'],
      test:choices(['Soil −700, root −400 kPa. Predict net movement.','التربة −٧٠٠ والجذر −٤٠٠. توقّع الاتجاه الصافي.'],['Towards soil','نحو التربة'],['Into root','إلى الجذر'],['−400 is higher than −700.','−٤٠٠ أعلى من −٧٠٠.'])},
    {name:['Inside the stem','داخل الساق'],question:['Which tissue lifts water?','أي نسيج ينقل الماء إلى أعلى؟'],controls:[[['Open the stem','افتح الساق'],0,32,1,18]],mount:pic(stem),
      read:()=>({result:t('Blue · xylem   /   Amber · phloem','الأزرق · الخشب   /   الذهبي · اللحاء'),why:t('Water evaporating from leaves pulls a connected column of water through xylem. Turn the cut face towards you.','تبخّر الماء من الأوراق يسحب عمودًا متصلًا من الماء عبر الخشب. أدر المقطع نحوك.')}),
      hint:['Trace the water from the root.','تتبّع الماء من الجذر.'],test:choices(['A cut flower stands in coloured water. Which tissue stains first?','وضعت زهرة مقطوفة في ماء ملوّن. أي نسيج يتلوّن أولًا؟'],['Xylem','الخشب'],['Phloem','اللحاء'],['The dye travels with water.','تنتقل الصبغة مع الماء.'])},
    {name:['Leaf section','مقطع الورقة'],question:['Why are there gaps inside the leaf?','لماذا توجد فراغات داخل الورقة؟'],controls:[[['Cut depth · rows retained in 3D','عمق القطع · صفوف باقية في المجسّم'],0,5,1,2]],mount:leafPlate,
      read:()=>({result:t('Palisade cells above · air spaces below','خلايا عمادية أعلى وفراغات هوائية أسفل'),why:t('The tall cells receive light. Gaps around spongy cells allow gases to diffuse between the pores and cells.','تستقبل الخلايا العمادية الضوء. تتيح الفراغات حول الخلايا الإسفنجية انتشار الغازات بين الثغور والخلايا.')}),
      hint:['Follow carbon dioxide after it passes a pore.','تتبّع ثاني أكسيد الكربون بعد مروره بالثغر.'],test:choices(['Which change would hinder gas diffusion?','أيّ تغيّر يعيق انتشار الغازات؟'],['Filling air spaces with water','ملء الفراغات الهوائية بالماء'],['Opening a pore','فتح ثغر'],['Gas diffusion in water is slower.','انتشار الغازات في الماء أبطأ.'])},
    {name:['Stomata','الثغور'],question:['What is the cost of closing pores?','ما أثر إغلاق الثغور؟'],controls:[[['Humidity · %','الرطوبة ٪'],0,100,5,40],[['Pore opening · %','انفتاح الثغر ٪'],0,100,5,75]],
      read:(h,o)=>({art:'<svg viewBox="0 0 400 220">'+[-1,1].map(i=>'<path d="M200 35 q'+i*(85+o)+' 75 0 150 q'+i*o+' -75 0 -150" fill="#67ac70" stroke="#285f48" stroke-width="3"/>').join('')+'</svg>',
        result:t('Water loss index','مؤشّر فقد الماء')+' '+num((100-h)*o/100),why:t('Illustrative model at constant temperature. Closing pores limits water loss and also restricts carbon dioxide entry.','نموذج تقريبي عند حرارة ثابتة. إغلاق الثغور يحدّ من فقد الماء ومن دخول ثاني أكسيد الكربون.')}),
      hint:['Hold pore opening constant and compare humidity.','ثبّت فتحة الثغر وقارن الرطوبة.'],test:choices(['With the same opening, which air increases water loss?','عند ثبات الفتحة، أيّ هواء يزيد فقد الماء؟'],['Drier air','الهواء الأجفّ'],['More humid air','الهواء الأرطب'],['The water vapour gradient is steeper.','يزداد فرق تركيز بخار الماء.'])},
    {name:['Measure uptake','قياس الامتصاص'],question:['How quickly does the shoot take up water?','ما سرعة امتصاص الفرع للماء؟'],controls:[[['Travel · mm','المسافة · مم'],5,80,5,30],[['Time · min','الزمن · دقيقة'],1,8,1,3],[['Bore area · mm²','مساحة المقطع · مم²'],1,5,1,2]],
      read:(d,m,a)=>({art:'<svg viewBox="0 0 400 150"><rect x="27" y="49" width="346" height="30" rx="14" fill="#4eacca"/><circle cx="'+(40+d*4)+'" cy="64" r="12" fill="white"/>'+Array.from({length:9},(_,i)=>'<text x="'+(32+i*40)+'" y="112">'+i*10+'</text>').join('')+'</svg>',result:num(d*a/m)+' mm³/min',why:t('Area × distance ÷ time. Uptake only estimates transpiration. Some water stays in the plant.','المساحة × المسافة ÷ الزمن. الامتصاص تقدير للنتح فقط، فبعض الماء يبقى في النبات.')}),
      hint:['Calculate volume first.','احسب الحجم أولًا.'],test:n=>{const d=10+5*(n%7);return {q:t('Area 3 mm², travel '+d+' mm in 5 min. Uptake in mm³/min?','مساحة ٣ مم² ومسافة '+d+' مم في ٥ دقائق. ما معدل الامتصاص بالملم³ في الدقيقة؟'),a:d*3/5,why:'3 × '+d+' ÷ 5 = '+d*3/5,key:'vol'+d,repeat:true};}},
    {name:['Chloroplast','البلاستيدة الخضراء'],question:['Where does captured energy go?','أين تُستعمل الطاقة الملتقطة؟'],controls:[[['Show discs per stack','عدد الأقراص الظاهرة'],2,9,1,6]],mount:pic(plastid),
      read:()=>({result:t('Thylakoid membranes → stroma','أغشية الثايلاكويد ثم الحشوة'),why:t('Light reactions at the membranes provide ATP and NADPH. In the stroma the Calvin cycle uses these to form G3P from carbon dioxide. Oxygen is released from water.','توفر التفاعلات الضوئية في الأغشية ATP وNADPH. تستخدمهما دورة كالفن في الحشوة لتكوين G3P من ثاني أكسيد الكربون. يأتي الأكسجين المنطلق من الماء.')}),
      hint:['Separate the source of carbon from the source of oxygen gas.','ميّز مصدر الكربون عن مصدر غاز الأكسجين.'],test:choices(['Where would labelled carbon from the air enter an organic compound?','أين يدخل الكربون الموسوم من الهواء في مركّب عضوي؟'],['Stroma','الحشوة'],['Xylem','الخشب'],['Carbon fixation takes place in the stroma.','يثبّت الكربون في الحشوة.'])},
    {name:['Limiting factors','العوامل المحدّدة'],question:['When does more light stop helping?','متى لا تعود زيادة الضوء مفيدة؟'],controls:[light,[['CO₂ supply · %','إمداد CO₂ ٪'],10,100,5,45]],
      read:(l,c)=>({art:'<svg viewBox="0 0 400 205"><path d="M32 15V175H374" fill="none" stroke="currentColor"/><path d="M32 175L'+(32+c*3.3)+' '+(175-c*1.45)+'H362" fill="none" stroke="#42b997" stroke-width="5"/><circle cx="'+(32+l*3.3)+'" cy="'+(175-Math.min(l,c)*1.45)+'" r="8" fill="#e8ad56"/><text x="185" y="199">'+t('Light','الضوء')+'</text><text x="38" y="20">'+t('Rate','المعدل')+'</text></svg>',result:t('Relative rate','المعدل النسبي')+' '+num(Math.min(l,c)),why:l>=c?t('CO₂ caps this simplified curve. Raise it and compare at the same light.','يحدّ CO₂ من المعدل في هذا النموذج المبسّط. زِده وقارن عند الضوء نفسه.'):t('Light limits this model. Hold CO₂ steady and increase light.','الضوء يحدّ المعدل هنا. ثبّت CO₂ وزد الضوء.')}),
      hint:['The model uses the smaller supply index.','يستعمل النموذج مؤشّر الإمداد الأصغر.'],test:choices(['At a plateau, have we proved that CO₂ is limiting a real plant?','هل يثبت ثبات المعدل أن CO₂ هو العامل المحدّد في نبات حقيقي؟'],['No, test one factor','لا، اختبر عاملًا واحدًا'],['Yes, always','نعم، دائمًا'],['Temperature or another factor could also limit the rate.','قد تحدّ الحرارة أو عوامل أخرى من المعدل.'])},
    {name:['Sugar transport','نقل السكّر'],question:['Must sugars travel downwards?','هل ينتقل السكر إلى أسفل دائمًا؟'],controls:[[['Sink','المصبّ'],0,1,1,0,[['Storage root','جذر تخزين'],['Growing bud','برعم نامٍ']]]],mount:pic((g,v)=>stem(g,[21],true)),
      read:s=>({result:s?t('Source leaf → growing bud ↑','ورقة مصدر ← برعم نامٍ ↑'):t('Source leaf → storage root ↓','ورقة مصدر ← جذر للتخزين ↓'),why:t('Phloem carries sucrose from sources to sinks by pressure-driven flow. Different tubes can carry it in different directions.','ينقل اللحاء السكروز من المصدر إلى المصبّ بتدفّق يدفعه فرق الضغط. وقد تختلف الاتجاهات في أنابيب مختلفة.')}),
      hint:['Which organ needs the sugar now?','أيّ عضو يحتاج السكر الآن؟'],test:choices(['A new fruit receives sugars. Which role does it play?','تستقبل ثمرة جديدة السكريات. ما دورها؟'],['Sink','مصبّ'],['Source','مصدر'],['It imports sugars for growth.','تستورد السكر للنمو.'])},
    {name:['Greenhouse','البيت الزجاجي'],question:['Which comparison is fair?','أيّ مقارنة عادلة؟'],controls:[[['Fourth reading','القراءة الرابعة'],0,1,1,0,[['Conceal','إخفاء'],['Reveal','كشف']]]],
      read:x=>({art:'<table><tr><th>CO₂</th><th>'+t('Dim','ضوء خافت')+'</th><th>'+t('Bright','ضوء ساطع')+'</th></tr><tr><th>'+t('Low','قليل')+'</th><td>A · 3</td><td>B · 4</td></tr><tr><th>'+t('High','كثير')+'</th><td>C · 3</td><td>D · '+(x?'8':'?')+'</td></tr></table>',result:t('Relative rates · fixed temperature','معدلات نسبية · حرارة ثابتة'),why:x?t('Compare each column. Does extra CO₂ have the same effect in both?','قارن كل عمود. هل تتساوى فائدة زيادة CO₂ في الحالتين؟'):t('Predict a direction for D and explain it before revealing the reading.','توقّع اتجاه التغيّر في D وعلّله قبل كشف القراءة.')}),
      hint:['Change CO₂ alone.','غيّر CO₂ وحده.'],test:choices(['Which pair isolates CO₂ under bright light?','أي زوج يعزل أثر CO₂ في الضوء الساطع؟'],['B + D','B + D'],['A + D','A + D'],['Both are in the bright column.','كلاهما في عمود الضوء الساطع.'])}
  ];
  if(stage===1){
    const simple=[
      ['The leaves catch light. They make food for the tree.','تلتقط الأوراق الضوء وتصنع غذاء الشجرة.'],
      ['Water travels up the trunk. Trace it with your finger.','يصعد الماء في الجذع. تتبّع مساره بإصبعك.'],
      ['Roots take up water from the soil. Find the trunk next.','تمتصّ الجذور الماء من التربة. ابحث عن الجذع الآن.']
    ];
    Object.assign(chapters[0],{
      question:['Can you take a drop of water up the tree?','هل تستطيع إيصال قطرة ماء إلى أعلى الشجرة؟'],
      controls:[],
      mount(view,tools){
        const pins=[[68,21,['Leaves','الأوراق']],[48,50,['Trunk','الجذع']],[31,79,['Roots','الجذور']]];
        view.innerHTML='<div class="st-plate st-trace"><img width="1536" height="1024" src="sims/studio/oak.webp" srcset="sims/studio/canopy.webp 480w, sims/studio/oak.webp 1536w" sizes="(max-width: 500px) 92vw, 620px" alt="'+t('An oak above and below ground','شجرة بلوط فوق الأرض وتحتها')+'">'+
          '<svg viewBox="0 0 300 200" aria-hidden="true"><path d="M93 158 Q145 140 144 100" /><path d="M144 100 Q145 65 204 42"/></svg>'+
          pins.map(([x,y,name],i)=>'<button data-pin="'+i+'" style="left:'+x+'%;top:'+y+'%" aria-pressed="false"><span>'+t(...name)+'</span></button>').join('')+'</div>';
        tools.innerHTML='<div role="status" class="st-story"></div>';
        const image=view.querySelector('img');
        image.onerror=()=>{image.removeAttribute('srcset');image.onerror=null;image.src='sims/studio/canopy.webp';};
        const note=tools.firstChild,buttons=Array.from(view.querySelectorAll('[data-pin]')),segments=view.querySelectorAll('path');
        let next=2;
        buttons.forEach((b,k)=>b.onclick=()=>{
          if(k===2){next=2;buttons.forEach(x=>x.setAttribute('aria-pressed','false'));segments.forEach(x=>x.style.opacity=0);}
          if(k===next){
            b.setAttribute('aria-pressed','true');
            if(k<2)segments[1-k].style.opacity=1;
            next--;
          }
          const cue=next<0?t('Tell someone the journey in your own words.','احكِ الرحلة بكلماتك.'):t('Find the ','ابحث عن ')+t(...pins[next][2])+'.';
          note.innerHTML=t(...simple[k])+' '+cue;
          view.nextElementSibling.textContent=next<0?A.L(['Roots → trunk → leaves','الجذور ← الجذع ← الأوراق']):cue;
          Voice.say(note.textContent,{lang:A.ar()?'ar':'en'});
        });
        return {paint(){},stop(){Voice.stop();}};
      },
      read:()=>({result:t('Start in the soil. Tap the roots.','ابدأ في التربة. المس الجذور.'),why:t('Find a real plant together. Point to where you would water it.','ابحثا عن نبتة حقيقية. أشر إلى المكان الذي ستسقيه.')}),
      hint:['Start at the bottom and move upwards.','ابدأ من الأسفل واتجه إلى أعلى.'],
      test:choices(['Where does the plant take in water from the soil?','من أين تأخذ النبتة الماء من التربة؟'],['Roots','الجذور'],['Leaves','الأوراق'],['Follow the water up from the roots.','تتبّع الماء من الجذور إلى أعلى.'])
    });
  }
  if(stage===2){
    chapters[0].question=['Can extra light help a plant with too little water?','هل يفيد المزيد من الضوء نبتة ينقصها الماء؟'];
    chapters[0].hint=['Keep the water at 40. Compare light at 30 and 90.','ثبّت الماء عند ٤٠ وقارن الضوء عند ٣٠ و٩٠.'];
  }
  if(stage>=4){
    chapters[5].investigate=[
      ['A wider tube has twice the bore area. How far should its bubble travel for the same volume in the same time? Record a pair of trials.','مساحة مقطع أنبوب آخر ضعف الأولى. ما مسافة الفقاعة اللازمة للحجم نفسه في الزمن نفسه؟ سجّل تجربتين.'],
      ['Halve the displacement. For example, 30 mm × 2 mm² and 15 mm × 4 mm² each represent 60 mm³. Uptake need not equal water loss.','نصّف المسافة. فكلّ من ٣٠ مم × ٢ مم² و١٥ مم × ٤ مم² يعطي ٦٠ مم³. قد يختلف الامتصاص عن الفقد.']
    ];
    chapters[9].investigate=[
      ['Design a follow-up to distinguish the effect of extra carbon dioxide from a warmer lamp. What will you hold constant and what will you repeat?','صمّم تجربة تفصل أثر زيادة ثاني أكسيد الكربون عن حرارة المصباح. ما الذي ستثبّته وماذا ستكرّر؟'],
      ['Keep leaf temperature, water and light fixed. Compare replicated plants at each gas level and measure variation. Four readings alone cannot estimate variability within a treatment.','ثبّت حرارة الأوراق والماء والضوء. قارن عدّة نباتات لكلّ تركيز وقِس التباين. لا تكفي أربع قراءات لتقدير التباين داخل كل معاملة.']
    ];
  }
  chapters.forEach((d,i)=>d.number=i);
  const start=({'b8.diff':1,'b8.plants':2,'b8.plants.p2':5,'x8s.photo':3,'x8s.photo.p2':6,'sci10.photo2':7,'sci10.photo2.p2':9})[skill]||0;
  return {chapters:stage===1?chapters.slice(0,1):stage===2?[chapters[0],chapters[2],chapters[4],chapters[7]]:chapters,start:stage<3?0:start};
};
