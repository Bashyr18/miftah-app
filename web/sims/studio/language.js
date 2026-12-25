Studio.modules.language=function({id,skill,t,value,stage}){
  const arabic=x=>'<bdi lang="ar" dir="rtl">'+x+'</bdi>';
  const card=content=>'<div class="st-text">'+content+'</div>';
  const pair=(q,a,b,why)=>n=>({q:value(q),a:n%2,options:n%2?[b,a]:[a,b],key:q[0],why:value(why)});
  if(id==='root'){
    const words=[
      ['كتب','كَتَبَ','كَاتِب','مَكْتُوب',['wrote','كَتَبَ'],['writer','مَن يكتب'],['written','ما كُتب']],
      ['فتح','فَتَحَ','فَاتِح','مَفْتُوح',['opened','فَتَحَ'],['opener','مَن يفتح'],['open','ما فُتح']],
      ['حفظ','حَفِظَ','حَافِظ','مَحْفُوظ',['preserved','حَفِظَ'],['guardian','مَن يحفظ'],['protected','ما حُفظ']],
      ['رسم','رَسَمَ','رَاسِم','مَرْسُوم',['drew','رَسَمَ'],['one who draws','مَن يرسم'],['drawn','ما رُسم']],
      ['حمل','حَمَلَ','حَامِل','مَحْمُول',['carried','حَمَلَ'],['carrier','مَن يحمل'],['carried object','ما حُمل']],
      ['صنع','صَنَعَ','صَانِع','مَصْنُوع',['made','صَنَعَ'],['maker','مَن يصنع'],['made object','ما صُنع']],
      ['جمع','جَمَعَ','جَامِع','مَجْمُوع',['gathered','جَمَعَ'],['collector','مَن يجمع'],['gathered together','ما جُمع']],
      ['علم','عَلِمَ','عَالِم','مَعْلُوم',['knew','عَلِمَ'],['one who knows','مَن يعلم'],['known','ما عُلم']]
    ];
    return {question:['Which letters stay as the meaning changes?','أيّ الحروف يبقى عند تغيّر المعنى؟'],
      investigate:stage>=3?[
        ['Explain why the first letter of مَكْتُوب is not where you start in a dictionary arranged by roots. Find another member of this family in a sentence.','علّل لماذا لا تبدأ بحرف الميم عند البحث عن مَكْتُوب في معجم جذري. استعمل كلمة أخرى من العائلة في جملة.'],
        ['Compare كَتَبَ and كَاتِب. The recurring letters are ك ت ب. The initial م belongs to the pattern مَفْعُول. One example is هَذَا كِتَابٌ.','قارن كَتَبَ وكَاتِب. الحروف المشتركة ك ت ب. الميم من صيغة مَفْعُول. ومن الأمثلة هَذَا كِتَابٌ.']
      ]:null,
      controls:[[['Word family','عائلة الكلمة'],1,words.length,1,1,words.map(w=>w[0].split('').join(' '))],[['Form','الصيغة'],1,3,1,2,[['Verb','فعل'],['Doer','فاعل'],['Object','مفعول']]],[['Vowels','الحركات'],0,1,1,1,[['Hide','إخفاء'],['Show','إظهار']]]],
      read:(i,j,v)=>{
        const family=words[i-1],w=family[j];
        const pattern=j===1?(w.includes('ِ')?'فَعِلَ':'فَعَلَ'):j===2?'فَاعِل':'مَفْعُول';
        const script=x=>arabic(v?x:x.replace(/[ً-ْ]/g,''));
        return {art:'<div class="st-folio"><div><div class="st-radicals" dir="rtl" lang="ar">'+family[0].split('').map(c=>'<span>'+c+'</span>').join('')+'</div>'+
          '<div class="st-word">'+script(w)+'</div><strong>'+value(family[j+3])+'</strong></div></div>',
          result:value([['Past verb','فعل ماضٍ'],['Active participle','اسم فاعل'],['Passive participle','اسم مفعول']][j-1])+' · '+script(pattern),
          why:t('Switch forms, then hide the vowels. Name the three root letters in order. Use them to look up the family in a root dictionary.','بدّل الصيغة ثم أخفِ الحركات. اذكر حروف الجذر بالترتيب وابحث عنها في معجم مرتّب بالجذور.')};
      },hint:['Compare the doer with the thing acted upon. Which letters belong to the pattern?','قارن اسم الفاعل باسم المفعول. أيّ الحروف من الزيادة؟'],
      test:n=>{
        const [w,root]=[['مَسْمُوع','سمع'],['مَنْصُور','نصر'],['مَزْرُوع','زرع'],['مَشْرُوب','شرب'],['مَفْهُوم','فهم']][(n-1)%5];
        return {key:w,repeat:true,letters:root,q:t('Build the dictionary root of ','كوّن الجذر المعجمي لكلمة ')+arabic(w),why:arabic(root.split('').join(' · '))+t('Compare with the pattern مَفْعُول.','قارن بوزن مَفْعُول.')};
      }};
  }
  if(id==='parse')return {question:['What changes when the pupil becomes the object?','ماذا يتغيّر حين يصير الطالب مفعولًا به؟'],
    controls:[[['Reverse roles','بدّل الدورين'],0,1,1,0,[['Pupil asks','يسأل الطالب'],['Teacher asks','يسأل المعلّم']]],[['Show endings','اعرض العلامات'],0,1,1,1,[['Hide','إخفاء'],['Show','إظهار']]]],
    read:(swap,v)=>({art:card(arabic('سَأَلَ '+(swap?'الْمُعَلِّم'+(v?'ُ':'')+' الطَّالِب'+(v?'َ':''):'الطَّالِب'+(v?'ُ':'')+' الْمُعَلِّم'+(v?'َ':'')))),
      result:swap?t('Pupil · object','الطالب · مفعول به'):t('Pupil · subject','الطالب · فاعل'),
      why:t('Find who asked and who was asked. The subject here takes ḍamma and the object takes fatḥa.','حدّد السائل والمسؤول. هنا يُرفع الفاعل بالضمة ويُنصب المفعول به بالفتحة.')}),
    hint:['Look at the last letter of each noun here.','انظر إلى آخر حرف من كل اسم هنا.'],
    test:pair(['Complete قَرَأَ الطَّالِبُ …','أكمل قَرَأَ الطَّالِبُ …'],['الدَّرْسَ','الدَّرْسَ'],['الدَّرْسُ','الدَّرْسُ'],['The lesson is the object of reading.','الدرس مفعول به منصوب.'])};
  if(id==='source'){
    const records=Object.values(window.HAD).filter(h=>h.ar&&h.ref), hit=C.skill(skill).meet;
    const key=Array.isArray(hit)&&hit.find(s=>s.had);
    const i=key?records.indexOf(window.HAD[key.had]):0;
    return {question:['Where can you verify the text?','أين تتحقّق من النص؟'],controls:[[['Record','السجلّ'],1,records.length,1,Math.max(1,i+1)]],
      read:j=>({art:I.evidenceHtml(records[j-1]),result:A.esc(I.sourceLabel(records[j-1])),
        why:t('Locate the collection and reference number. Ask your teacher which details are given and which would need a separate source.','حدّد الكتاب ورقم الحديث. اسأل معلّمك عمّا يورده المرجع وما يحتاج إلى مصدر آخر.')}),
      hint:['Keep the wording separate from its translation and explanation.','ميّز النص عن ترجمته وشرحه.'],
      test:pair(['Which detail helps someone locate this narration?','ما الذي يعين على العثور على الرواية؟'],['Collection and reference number','الكتاب ورقم الحديث'],['Length of the translation','طول الترجمة'],['Verify against the stated source with your teacher.','راجِع المصدر المذكور مع معلّمك.'])};
  }
  if(id==='logic'){
    const orders=['ABC','ACB','BAC','BCA','CAB','CBA'];
    return {question:['B comes before C. A is not first. Is there only one solution?','يسبق B الحرف C ولا يأتي A أولًا. هل الحلّ وحيد؟'],
      controls:[[['Choose an order','اختر ترتيبًا'],1,6,1,1,orders],[['Extra clue · C is last','قرينة إضافية · C أخيرًا'],0,1,1,0,[['Off','بدونها'],['Apply','تطبيق']]]],
      read:(i,extra)=>{
        const s=orders[i-1],checks=[s.indexOf('B')<s.indexOf('C'),!s.startsWith('A')];if(extra)checks.push(s.endsWith('C'));
        return {art:card('<bdi dir="ltr">'+s.split('').join(' → ')+'</bdi>'),result:checks.map((x,k)=>k+1+' '+(x?'✓':'×')).join(' · '),why:t('Record two orders that work. Add the extra clue, then test both again.','سجّل ترتيبين صحيحين. أضف القرينة الجديدة واختبرهما من جديد.')};
      },hint:['Place B first and try both possibilities.','ضع B أولًا وجرّب الاحتمالين.'],
      test:pair(['C precedes A and A precedes B. Who must be second?','يسبق C الحرف A ويسبق A الحرف B. من الثاني؟'],['A','A'],['B','B'],['Only C → A → B fits.','الترتيب الوحيد هو C ثم A ثم B.'])};
  }
  return {question:['Did the new reading room cause the rise in visits?','هل كانت قاعة القراءة الجديدة سببًا في زيادة الزيارات؟'],
    controls:[[['Source','المصدر'],1,3,1,1,[['Register','السجلّ'],['Notice','الإعلان'],['Calendar','التقويم']]]],
    read:i=>({art:card(t('Fictional archive','أرشيف تخيّلي')+'<br><strong>'+value([
      ['Library register · 40 visits in May, 65 in June.','سجلّ المكتبة · ٤٠ زيارة في مايو و٦٥ في يونيو.'],
      ['Opening notice · the reading room opened on 1 June.','إعلان الافتتاح · افتتحت قاعة القراءة في أول يونيو.'],
      ['School calendar · class visits began on 3 June.','تقويم المدرسة · بدأت الزيارات الصفية في ٣ يونيو.']][i-1])+'</strong>'),
      result:value([['Count','عدد'],['Timing','توقيت'],['Alternative explanation','تفسير آخر']][i-1]),
      why:t('Name the strongest evidence for an increase. Then write one sentence that separates the observed change from its possible cause.','حدّد أقوى دليل على الزيادة. ثم اكتب جملة تميّز بين التغيّر الملحوظ وسببه المحتمل.')}),
    hint:['Two changes occurred in June. How could you separate their effects?','حدث تغيّران في يونيو. كيف تميّز بين أثريهما؟'],
    test:pair(['Which claim is supported by the register alone?','أيّ قول يؤيّده السجلّ وحده؟'],['Visits rose by 25','زادت الزيارات بمقدار ٢٥'],['The new room attracted 25 new people','جذبت القاعة ٢٥ شخصًا جديدًا'],['Visits and distinct visitors are different measurements.','عدد الزيارات يختلف عن عدد الزوّار المختلفين.'])};
};
