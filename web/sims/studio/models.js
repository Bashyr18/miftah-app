Studio.modules.models=function({id,t,num,stage}){
  const svg=(body,h=260)=>'<svg viewBox="0 0 480 '+h+'" aria-hidden="true">'+body+'</svg>';
  if(id==='gear')return {
    question:['Can you slow the output and keep its direction?','هل يمكنك إبطاء الخرج مع الحفاظ على اتجاه الدوران؟'],
    controls:[[['Driver teeth','أسنان القائد'],12,36,2,18],[['Output teeth','أسنان التابع'],12,40,2,30],[['Input · rpm','الدخل · دورة/دقيقة'],10,120,5,80],[['Idler gear','الترس الوسيط'],0,1,1,0,[['Without','بدونه'],['Add 12 teeth','أضف ١٢ سنًّا']]],[['Turn driver · °','أدر القائد · °'],0,720,5,0]],
    mount:Studio.modules.gears,
    investigate:stage>=4?[
      ['Two wheels must fit within a total of 54 teeth. Design two pairs that reduce 80 rpm to 48 rpm. Compare ideal torque and explain the effect of an idler.','يجب ألّا يتجاوز مجموع أسنان ترسين ٥٤ سنًّا. صمّم زوجين يخفضان ٨٠ إلى ٤٨ دورة في الدقيقة. قارن العزم المثالي وبيّن أثر الوسيط.'],
      ['12 to 20 and 18 to 30 both give a speed ratio of 3/5. Each multiplies ideal torque by 5/3. A separate idler reverses the output direction relative to the direct pair.','١٢ إلى ٢٠ و١٨ إلى ٣٠ يعطيان نسبة سرعة ٣/٥. يتضاعف العزم المثالي بمعامل ٥/٣. يغيّر الوسيط اتجاه الخرج مقارنة بالزوج المباشر.']
    ]:stage===3?[
      ['Hold input speed steady. Swap 18 and 30 teeth. Why does the output speed change even though the same two wheels are used?','ثبّت سرعة الدخل وبدّل موضعي ترسي ١٨ و٣٠ سنًّا. لماذا تتغيّر سرعة الخرج مع بقاء الترسين نفسيهما؟'],
      ['Each turn of the larger driver now moves 30 teeth past the contact point. The smaller output needs only 18 teeth for a full turn.','تمرّ الآن ٣٠ سنًّا عند نقطة التماس في دورة القائد الكبير. ويحتاج التابع الصغير إلى ١٨ سنًّا فقط لدورة كاملة.']
    ]:null,
    read:(a,b,r,i)=>{
      return {
        result:num(a*r/b)+' rpm · '+(i?t('Same direction','الاتجاه نفسه'):t('Opposite direction','اتجاه معاكس'))+' · '+t('Ideal torque × ','العزم المثالي × ')+num(b/a),
        why:(a===b?t('Equal teeth give equal speed.','تساوي عدد الأسنان يعني تساوي السرعتين.'):a<b?t('More teeth on the output slow it down.','زيادة أسنان التابع تبطّئ دورانه.'):t('The smaller output turns faster.','التابع الأصغر أسرع.'))+' '+(i?t('The idler changes direction, not the speed ratio.','يغيّر الوسيط الاتجاه دون نسبة السرعتين.'):t('Turn the driver and follow the two white marks.','أدر القائد وراقب العلامتين البيضاوين.')),
        hint:t('Count teeth passing the contact point each minute. Divide by the output tooth count. Assume no losses.','احسب الأسنان المارّة بنقطة التلامس في الدقيقة واقسمها على عدد أسنان التابع. افترض عدم وجود فواقد.')};
    },
    test:n=>{
      if(stage<=2)return {key:'gears-turn',q:t('A small gear turns a bigger one directly. Which makes more turns?','ترس صغير يدير ترسًا أكبر مباشرة. أيّهما يدور دورات أكثر؟'),
        options:[['Smaller gear','الترس الأصغر'],['Bigger gear','الترس الأكبر']],a:0,why:t('The small gear needs fewer teeth to go all the way around.','يحتاج الترس الصغير إلى أسنان أقلّ لإتمام دورة.')};
      if(stage>=4&&n%3===1)return {key:'gear-reverse',repeat:true,fractions:true,tolerance:.005,
        q:t('Swap the pair. A 30-tooth driver turns at 80 rpm and drives 18 teeth. Give the output rpm as a fraction or to two decimal places.','بدّل الترسين. يدور قائد له ٣٠ سنًّا بسرعة ٨٠ دورة في الدقيقة ويدير ١٨ سنًّا. اكتب سرعة الخرج ككسر أو إلى منزلتين عشريتين.'),
        a:400/3,why:'<bdi dir="ltr">80 × 30 ÷ 18 = 400/3 ≈ 133.33 rpm</bdi>',
        diagnose:x=>x===48?t('You used the old driver. Which wheel is supplying the turns now?','استعملت القائد السابق. أيّ الترسين يقود الآن؟'):''};
      const [a,b,r]=[[16,40,75],[24,16,60],[20,32,80],[30,20,50],[12,36,90],[32,24,60]][(n-1)%6];
      return {key:'gear'+a,repeat:true,q:t('A '+a+'-tooth gear drives '+b+' teeth at an input of '+r+' rpm. Predict the output rpm.','ترس قائد أسنانه '+a+' يدير تابعًا أسنانه '+b+' بسرعة دخل '+r+' دورة في الدقيقة. احسب سرعة الخرج.'),
        a:a*r/b,why:a+' × '+r+' ÷ '+b+' = '+a*r/b+' rpm',diagnose:x=>x===r?t('Do both gears have the same number of teeth?','هل للترسين عدد الأسنان نفسه؟'):Math.abs(x-b*r/a)<.1?t('Check which gear is the driver.','تأكّد من الترس القائد.') : ''};
    }};
  if(id==='vector')return {question:['What changes when one component changes sign?','ماذا يتغيّر عند تغيير إشارة مركّبة واحدة؟'],
    investigate:stage>=4?[
      ['Construct two non-parallel vectors of length five. Can their dot product be zero?','كوّن متجهين غير متوازيين طول كلّ منهما خمسة. هل يمكن أن يكون حاصل ضربهما القياسي صفرًا؟'],
      ['Try (3, 4, 0) and (−4, 3, 0). The squared lengths both equal 25. The products −12 and 12 cancel.','جرّب (٣، ٤، ٠) و(−٤، ٣، ٠). مربّع كل طول ٢٥ ومجموع حاصلَي الضرب −١٢ و١٢ صفر.']
    ]:null,
    controls:['x','y','z'].map((x,i)=>[[x,x],-5,5,1,[3,4,0][i]]),
    mount:(view,tools)=>Studio.modules.space(view,tools,({shape,bead},[x,y,z])=>{
      const p=[x*.24,y*.24,z*.24];
      for(let j=-5;j<=5;j++)for(const flip of [0,1]){
        const pts=[-1.2,1.2].map(k=>flip?[k,0,j*.24]:[j*.24,0,k]);
        shape(pts,'#859fa4',.009,.6);
      }
      for(let j=0;j<3;j++){const q=[0,0,0]; q[j]=1.6;shape([[0,0,0],q],['#de8267','#4ab998','#669dd8'][j],.026);}
      shape([[0,0,0],[p[0],0,0],[p[0],p[1],0],p],'#c8a65c',.02);
      shape([[0,0,0],p],'#daae57',.049);bead(p,.092,'#e0ae39');
    },t('Vector and projections','متجه ومساقطه')),
    read:(x,y,z)=>({result:'<bdi dir="ltr">('+[x,y,z].join(', ')+') · |v| = √'+(x*x+y*y+z*z)+' ≈ '+num(Math.hypot(x,y,z))+'</bdi>',why:t('Red x, green y, blue z. Flip just one sign and compare lengths.','الأحمر x والأخضر y والأزرق z. اعكس إشارة واحدة وقارن الطولين.')}),
    hint:['A negative component has a positive square.','مربّع المركّبة السالبة موجب.'],
    test:n=>{const a=n%5+1;return {key:'v'+a,q:t('Find the length of ','أوجد طول ')+ '<bdi dir="ltr">('+[-a,2*a,2*a].join(', ')+')</bdi>',a:3*a,repeat:true,why:'√('+9*a*a+') = '+3*a};}};
  if(id==='power')return {question:['How can the same cell give a smaller current?','كيف نحصل على تيار أقلّ من الخلية نفسها؟'],
    investigate:stage>=3?[
      ['Design two circuits that draw the same current but use different power. Keep the switch closed.','صمّم دائرتين لهما التيار نفسه وقدرتان مختلفتان. أبق المفتاح مغلقًا.'],
      ['3 V through 3 Ω and 6 V through 6 Ω both give 1 A. Power equals voltage times current, so the second uses twice the power.','٣ فولت مع ٣ أوم و٦ فولت مع ٦ أوم تعطيان أمبيرًا واحدًا. القدرة حاصل ضرب الجهد في التيار، فتكون قدرة الثانية ضعف الأولى.']
    ]:null,
    controls:[[['Voltage · V','الجهد · V'],1,12,1,6],[['Resistance · Ω','المقاومة · Ω'],1,24,1,6],[['Switch','المفتاح'],0,1,1,1,[['Open','مفتوح'],['Closed','مغلق']]]],
    read:(v,r,s)=>({art:svg('<g stroke="currentColor" fill="none" stroke-width="5"><path d="M68 120V60H205L267 '+(s?60:20)+'M267 60H418V203H68V146M39 120H97M51 146H85"/><rect x="174" y="180" width="134" height="46" fill="var(--s2)"/></g><text x="103" y="139">'+v+' V</text><text x="218" y="210">'+r+' Ω</text><circle cx="418" cy="130" r="'+(9+Math.min(20,s*v/r*7))+'" fill="'+(s?'#daa345':'#738789')+'"/>'),
      result:num(v/r*s)+' A · '+num(v*v/r*s)+' W',why:s?t('Ideal circuit. At fixed voltage, double the resistance and compare.','دائرة مثالية. ثبّت الجهد وضاعف المقاومة وقارن.'):t('An open switch interrupts the path.','المفتاح المفتوح يقطع المسار.')}),
    hint:['In a closed loop, I = V ÷ R.','في دائرة مغلقة، I = V ÷ R.'],
    test:n=>{const r=[2,3,4,6,12][n%5];return {key:'R'+r,q:t('Current in amperes for a closed 12 V circuit with ','شدة التيار بالأمبير لدائرة مغلقة جهدها ١٢ فولت ومقاومتها ')+r+' Ω?',a:12/r,repeat:true,why:'12 ÷ '+r+' = '+12/r+' A'};}};
  if(id==='budget')return {question:['Can you keep a reserve of 100?','هل يمكنك الاحتفاظ بمئة للطوارئ؟'],
    controls:[[['Income','الدخل'],500,1500,50,1000],[['Fixed costs','نفقات ثابتة'],300,900,50,600],[['Food','الطعام'],100,500,25,250],[['Travel','النقل'],0,300,25,100]],
    read:(income,a,b,c)=>{const balance=income-a-b-c,w=420/Math.max(income,a+b+c);return {
      art:svg('<rect x="20" y="35" width="'+income*w+'" height="38" fill="#56ad98"/>'+[a,b,c].map((v,i)=>'<rect x="'+(20+[0,a,a+b][i]*w)+'" y="91" width="'+v*w+'" height="38" fill="'+['#d89b58','#ce7367','#5b95ba'][i]+'"/>').join(''),165),
      result:t('Remaining ','المتبقّي ')+num(balance),why:t('Top bar shows income. Below it are fixed costs, food and travel. ','الشريط الأعلى للدخل وتحته النفقات الثابتة والطعام والنقل. ')+(balance>=100?t('The reserve holds. Now test a drop in income.','الاحتياطي كافٍ. جرّب انخفاض الدخل.'):t('What can change while protecting essentials?','ما الذي يمكن تغييره مع حفظ الضروريات؟'))};},
    hint:['Subtract all costs first, then compare with 100.','اطرح النفقات كلها ثم قارن الباقي بمئة.'],
    test:n=>{const c=50+25*(n%6);return {key:'b'+c,repeat:true,q:t('Income 900, fixed costs 500, food 200, travel '+c+'. How much remains?','الدخل ٩٠٠ والثوابت ٥٠٠ والطعام ٢٠٠ والنقل '+c+'. كم يتبقى؟'),a:200-c,why:'900 − 500 − 200 − '+c+' = '+(200-c)};}};
  return {question:['Can a rule fit the examples and still fail on new data?','هل تنجح قاعدة في أمثلة التدريب وتخفق في بيانات جديدة؟'],
    controls:[[['Boundary','الحدّ الفاصل'],1,9,1,4],[['Show test points','أظهر بيانات الاختبار'],0,1,1,0,[['Hidden','مخفية'],['Reveal','إظهار']]]],
    read:(b,show)=>{
      const train=[[1,0],[2,0],[3,0],[7,1],[8,1],[9,1]],test=[[4,0],[5,0],[6,1]];
      const score=pts=>pts.filter(([x,y])=>+(x>b)===y).length;
      return {art:svg('<rect x="'+b*48+'" width="'+(480-b*48)+'" height="190" fill="#609cdc" opacity=".25"/><path d="M'+b*48+' 0v190" stroke="currentColor" stroke-width="3"/>'+train.concat(show?test:[]).map(([x,y],i)=>'<text x="'+x*48+'" y="'+(i<6?60:130)+'" style="font-size:25px" text-anchor="middle">'+(y?'◆':'○')+'</text><text x="'+x*48+'" y="178" text-anchor="middle">'+x+'</text>').join(''),194),
        result:t('Training ','التدريب ')+score(train)+'/6'+(show?t(' · Test ',' · الاختبار ')+score(test)+'/3':''),
        why:t('Predict a diamond strictly above the boundary and a circle otherwise. Find two boundaries with perfect training scores. Reveal the lower row once.','توقّع معيّنًا للقيم الأكبر من الحدّ ودائرة لما عداها. ابحث عن حدّين يصيبان كل أمثلة التدريب ثم اكشف الصفّ السفلي مرّة واحدة.')};
    },hint:['Try boundaries 3 and 5. After tuning on the test set, it can no longer give an independent evaluation.','جرّب الحدّين ٣ و٥. بعد الضبط على الاختبار يفقد الاختبار استقلاله.'],
    test:()=>({key:'held',q:t('After adjusting the rule using test results, how can we evaluate it independently?','بعد تعديل القاعدة وفق نتائج الاختبار، كيف نقيّمها باستقلال؟'),options:[['Repeat training','أعد التدريب'],['Use fresh examples','استعمل أمثلة جديدة']],a:1,why:t('The original test influenced the rule.','أثّر الاختبار الأول في القاعدة.')})};
};
