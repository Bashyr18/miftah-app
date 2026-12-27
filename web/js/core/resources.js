/* A catalogue, not a feed. Loading this file makes no requests. Only an adult
   can launch a source or attach a film. The learner uses the normal media rules. */
(function(){
  'use strict';
  var A=window.A, C=window.C, M=window.M, L=A.L, esc=A.esc, N=A.num;
  var Library=window.Library={}, catalogue=[];
  function add(subject,topic,band,url,source,title,ar,ask,askAr) {
    catalogue.push({room:subject,id:topic,band:band,url:url,source:source,title:[title,ar],ask:[ask,askAr],video:/^[\w-]{11}$/.test(url)});
  }
  add('quran','',1,'-240GV8e_ps','Al-Ḥuṣarī · Muʿallim','Al-Fātiḥah · repeat after the reciter','الفاتحة · ردّد بعد القارئ','Listen to one āyah. Pause, repeat and check with your teacher.','استمع لآية واحدة. توقّف وردّد وراجع مع معلّمك.');
  add('arabic','a.words',2,'2eepG3dhQyU','LQ Toronto · Asif Meherali','Madina Book 1 · introduction','كتاب المدينة الأول · مقدمة','Choose a familiar object. Ask your teacher how to name it in Arabic.','اختر شيئًا مألوفًا واسأل معلّمك عن اسمه بالعربية.');
  add('arabic','a.words',2,'https://www.lqtoronto.com/audiodvd.html','LQ Toronto','Madinah books · independent audio and video lessons','كتب المدينة · دروس صوتية ومرئية مستقلة','Start with Book 1. Repeat one exchange without the recording.','ابدأ بالكتاب الأول. أعد حوارًا واحدًا دون التسجيل.');
  add('arabic','',3,'https://iu.edu.sa/colleges/Institute/diplome/LinguisticPreparation-1','Islamic University of Madinah','Arabic preparation · official programme outline','الإعداد اللغوي · تعريف بالبرنامج الرسمي','For planning with a teacher. This page describes the diploma and does not enrol you.','للتخطيط مع المعلّم. هذه صفحة تعريف بالدبلوم وليست تسجيلًا.');
  add('deen','d.pillars',2,'PLIa9I0l_0s','Madani Channel English','Five pillars · a hadith lesson','الأركان الخمسة · درس حديث بالإنجليزية','Recall the five pillars. Check them with your teacher and the lesson text.','اذكر الأركان الخمسة وراجعها مع معلّمك ونصّ الدرس.');
  add('math','m5.sim',2,'eCFDvkKVDcM','Khan Academy India','Equivalent fractions','الكسور المتكافئة','Draw 2/3 and 4/6 on equal strips. Explain why the ends line up.','ارسم ٢/٣ و٤/٦ على شريطين متساويين. فسّر تطابق الطرفين.');
  add('math','m10.grad',3,'S-dcMvJlMJs','Khan Academy','Derivative as slope','المشتقة والميل','Draw a tangent at a turning point. Predict its slope.','ارسم مماسًا عند نقطة انقلاب اتجاه المنحنى وتوقّع ميله.');
  add('math','m12.diffuse',4,'https://ocw.mit.edu/courses/18-01-single-variable-calculus-fall-2006/resources/lecture-1-derivatives/','MIT OpenCourseWare','Rate of change · calculus lecture','معدّل التغيّر · محاضرة في التفاضل','Explain how a secant approaches a tangent. What are the units of velocity?','اشرح اقتراب القاطع من المماس. ما وحدات السرعة؟');
  add('english','e.p1',1,'vqvqMtSNswo','Oxford Owl','Blending sounds to read','دمج الأصوات للقراءة','Say s, a, t slowly. Slide the sounds together. Change the first sound.','انطق أصوات s وa وt ببطء ثم ادمجها وغيّر الصوت الأول.');
  add('science','s4.circuit',2,'Ij4dVhprZlw','FuseSchool','Simple circuits','الدوائر البسيطة','Draw a gap in a loop. Predict what the lamp does.','ارسم فجوة في الدائرة وتوقّع حال المصباح.');
  add('science','p9.ohm',4,'BvHqgbIVulc','Yale · R. Shankar','Resistance · Physics II','المقاومة · الفيزياء ٢','Keep the voltage fixed. What happens to current if resistance doubles?','ثبّت الجهد. ماذا يحدث للتيار عند مضاعفة المقاومة؟');
  add('science','p9.ohm',4,'https://oyc.yale.edu/physics/phys-201/lecture-7','Open Yale Courses','Resistance · lecture and transcript','المقاومة · المحاضرة ونصّها','Compare current in series with current in parallel. Sketch both.','قارن التيار في التوصيل على التوالي والتوازي وارسم الحالتين.');
  add('think','t.next',2,'D1KWce8Sbkg','Khan Academy','Patterns in shapes','أنماط الأشكال','Stop before the next shape. Draw it and explain your rule.','توقّف قبل الشكل التالي. ارسمه واشرح قاعدتك.');
  add('world','w2.dir',1,'OByx_Nva2pw','Compass Rose','Using the compass rose','استخدام وردة البوصلة','Draw a map with north at the top. Mark a place west of your desk.','ارسم خريطة شمالها للأعلى وحدّد مكانًا غرب مكتبك.');
  add('computing','k10.recur',3,'mz6tAJMVmfM','Harvard CS50','Recursion','الاستدعاء الذاتي','Trace a call with input 3. Point out the base case before you run it.','تتبّع استدعاءً مدخله ٣ وحدّد حالة التوقف قبل التشغيل.');
  add('computing','k10.recur',3,'https://cs50.harvard.edu/x/shorts/recursion/','Harvard CS50','Recursion · download and transcript','الاستدعاء الذاتي · الفيديو والنص','Explain which call returns first and why.','اشرح أيّ استدعاء يعود أولًا ولماذا.');
  add('computing','k9.lists',3,'T98PIp4omUA','Harvard CS50','Binary search','البحث الثنائي','Why must the list be sorted? Show a failure on an unsorted list.','لماذا نحتاج قائمة مرتّبة؟ أعطِ مثالًا للفشل دون ترتيب.');
  add('life','l8.study',3,'3WJYp98eys8','The Learning Scientists','Spaced practice','المراجعة المتباعدة','Make a plan for three short reviews on different days.','خطّط لثلاث مراجعات قصيرة في أيام مختلفة.');
  add('life','l11.revise',3,'https://lsc.cornell.edu/how-to-study/studying-for-and-taking-exams/effective-study-strategies/','Cornell · Learning Strategies Center','Effective study strategies','استراتيجيات المذاكرة','Turn a note into a question. Answer tomorrow with the book closed.','حوّل ملاحظة إلى سؤال وأجب غدًا والكتاب مغلق.');
  add('engineering','en6.gears',2,'-m3Er8Zcb_A','NG Science','Simple machines · gears','الآلات البسيطة · التروس','Draw two meshed gears. Add arrows to show how each turns.','ارسم ترسين متشابكين وحدّد اتجاه دوران كل منهما.');
  add('math','fm13.prob',4,'HZGCoVF3YvM','3Blue1Brown','Bayes’ theorem · a geometric view','مبرهنة بايز بالهندسة','Sketch two groups and shade only the flagged items. Which group is the new denominator?','ارسم مجموعتين وظلّل العناصر التي رُصدت فقط. ما المجموعة التي أصبحت المقام؟');
  add('world','w4.zones',2,'m6gnEcMQsZg','Time Zones for Kids','Time zones around the world','المناطق الزمنية في العالم','Choose a city three hours ahead. What happens to the date at 22:00 here?','اختر مدينة تسبقك بثلاث ساعات. كيف يتغيّر التاريخ عند الساعة ٢٢:٠٠ هنا؟');
  add('world','w5.sources',2,'TgU1BcDStK0','Minnesota Historical Society · English','Primary and secondary sources','المصادر الأولية والثانوية','Is a witness account different from a summary written later? Explain one difference.','ما الفرق بين رواية شاهد وملخّص كُتب لاحقًا؟');
  add('science','s6.particles',2,'xYU7RSoOZ0U','FuseSchool','Changes of state','تغيّر الحالة','Predict how particle spacing changes when a liquid becomes a gas.','توقّع تغيّر المسافات بين الجسيمات حين يتحوّل السائل إلى غاز.');
  add('arabic','a.words',2,'kH_eVVdtql4','Madinah Arabic Book 1 · independent lessons','Lesson one · simple sentences','الدرس الأول · جمل بسيطة','Point to a book. Ask and answer a question about it in Arabic.','أشِر إلى كتاب. اطرح سؤالًا عنه بالعربية وأجب عنه.');
  add('deen','d6.bukhari',4,'https://journals.iu.edu.sa/ils/Main/Article/14984','Islamic University of Madinah','For teachers · al-Bukhārī’s comments on hadith wording','للمعلّمين · تعليقات الإمام البخاري على ألفاظ الحديث','Read the study with a teacher. Distinguish a scholar’s comment from the words of the report.','اقرأ الدراسة مع معلّم وميّز بين تعليق العالِم ولفظ الحديث.');
  add('arabic','',4,'https://journals.iu.edu.sa/ALS/Main/Article/5835','Islamic University of Madinah','For teachers · student feedback on Arabic Book 2','للمعلّمين · آراء الطلاب في كتاب دروس اللغة العربية الثاني','Compare the topics learners found relevant with the vocabulary your learner uses at home.','قارن المواضيع التي تهمّ الدارسين بالمفردات المستخدمة في المنزل.');
  add('life','',4,'https://iu.edu.sa/media/%D8%B9%D9%85%D8%A7%D8%AF%D8%A9%20%D8%A7%D9%84%D8%AC%D9%88%D8%AF%D8%A9%20%D9%88%D8%A7%D9%84%D8%A7%D8%B9%D8%AA%D9%85%D8%A7%D8%AF%20%D8%A7%D9%84%D8%A3%D9%83%D8%A7%D8%AF%D9%8A%D9%85%D9%8A/%D8%AF%D9%84%D9%8A%D9%84%20%D8%A5%D8%B3%D8%AA%D8%B1%D8%A7%D8%AA%D9%8A%D8%AC%D9%8A%D8%A7%D8%AA%20%D8%A7%D9%84%D8%AA%D8%AF%D8%B1%D9%8A%D8%B3%20%D9%81%D9%8A%20%D8%A7%D9%84%D8%B5%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D9%86%D9%87%D8%A7%D8%A6%D9%8A%D8%A9%20-%20%D8%B1%D9%85%D8%B6%D8%A7%D9%86%201445%D9%87%D9%80.pdf','Islamic University of Madinah','For teachers · teaching strategies in Arabic (PDF)','للمعلّمين · دليل استراتيجيات التدريس (PDF)','Choose one strategy. Try it with a short lesson, then ask the learner for a fresh example.','اختر استراتيجية وجرّبها في درس قصير، ثم اطلب من المتعلّم مثالًا جديدًا.');
  Library.catalogue=catalogue;
  var txt=function(a,b){return esc(L([a,b]));};
  function available(rid){return !!A.P() && C.order.indexOf(rid)>=0 && !(A.P().off||{})[rid];}
  function unlocked(s) {
    return s && available(s.room) && s.band<=A.stage() && (M.met(s.id)||C.open(s));
  }
  function paper(title,small,attrs,icon,subject) {
    return '<button class="lib-row" '+attrs+'>'+(subject?A.subjectMark(subject):A.icon(icon||'play',21))+'<span><b dir="auto">'+esc(title)+'</b><small>'+esc(small)+'</small></span>'+A.icon('next',17)+'</button>';
  }
  Library.parents=function(){
    return paper(L(['Explore teaching resources','استكشف موارد التدريس']),L(['Videos and university courses for each subject','عاين المقاطع ومواد الجامعات حسب المادة']),'data-a="lib-sources"','book');
  };
  function exists(v) {
    return Media.list().some(function(m){return m && m.ref===v.url && m.attach && m.attach.id===(v.id||v.room);});
  }
  function minimum(v) {return [2,5,8,12,15][v.band];}
  function filter(label,items) {
    return '<label class="lib-filter">'+esc(label)+'<select class="tin">'+items.map(function(v){return '<option value="'+esc(v[0])+'">'+esc(v[1])+'</option>';}).join('')+'</select></label>';
  }
  A.acts['lib-sources']=function(b){
    if (!A.grownOpen()) return;
    var f=filter(L(['Subject','المادة']),[['',L(['All subjects','كل المواد'])]].concat(C.order.map(function(id){return [id,L(C.rooms[id].name)];})));
    A.sheet(L(['Teaching resources','موارد التدريس']),f+'<p class="lib-copy">'+txt('Look at each one in your browser first. Check what it says, its language, its adverts and whether it suits their age. Children see only the videos you approve.','افتح المصادر في المتصفح لمراجعة المحتوى واللغة والإعلانات وملاءمة العمر. لا يظهر للمتعلم إلا ما توافق عليه من مقاطع.')+'</p><div class="lib-list"></div>',function(sh){
      var sel=sh.querySelector('select'), list=sh.querySelector('.lib-list');
      sel.value=b.dataset.room||'';
      function tierOf(v) {
        if (/Madinah|Madina/i.test(v.source)) return ['madinah', L(['Madinah curriculum', 'منهج المدينة'])];
        if (/MIT|Yale|Harvard|Cornell/i.test(v.source)) return ['uni', L(['University · Open Courseware', 'جامعي · تعليم مفتوح'])];
        return ['', v.video ? L(['Guided video', 'مقطع تعليمي']) : L(['Study guide', 'مرجع تعليمي'])];
      }
      function draw() {
        list.innerHTML=catalogue.map(function(v,i){
          if(sel.value&&sel.value!==v.room)return '';
          var sk=C.skill(v.id), ti=tierOf(v);
          return '<article><span class="lib-tier'+(ti[0]?' '+ti[0]:'')+'">'+esc(ti[1])+'</span><small>'+esc(L(C.rooms[v.room].name))+' · '+(sk?esc(L(sk.title))+' · ':'')+esc(v.source)+'</small><h3>'+esc(L(v.title))+'</h3><p>'+esc(L(v.ask))+'</p><div class="lib-ops"><button class="btn sec" data-open="'+i+'">'+A.icon(v.video?'play':'link',16)+'<span>'+(v.video?'YouTube':txt('Visit source','افتح المصدر'))+'</span></button>'+
            (v.video?'<button class="btn pri" data-add-video="'+i+'" '+(exists(v)?'disabled':'')+'>'+(exists(v)?txt('In media','في الوسائط'):txt('Approve · ','اعتماد من عمر ')+N(minimum(v))+'+')+'</button>':'')+'</div></article>';
        }).join('');
      }
      sel.onchange=draw;draw();
      list.onclick=function(e){
        var btn=e.target.closest('button'); if(!btn||!A.grownOpen()||btn.disabled)return;
        var v=catalogue[btn.dataset.open||btn.dataset.addVideo];if(!v)return;
        if(btn.hasAttribute('data-open')){
          var url=v.video?'https://www.youtube.com/watch?v='+v.url:v.url;
          if(A.N.has())A.N.call('openUrl',url);else window.open(url,'_blank','noopener,noreferrer');
        } else if(v.video&&!exists(v)){
          Media.add({kind:'youtube',ref:v.url,title:L(v.title)+' · '+v.source,note:L(v.ask),
            exactBands:true,ages:[1,2,3,4].filter(function(n){return n>=v.band;}),when:'shelf',
            attach:{type:v.id?'skill':'room',id:v.id||v.room}});
          btn.disabled=true;btn.textContent=L(['In media','في الوسائط']); A.__mediaDirty=true;
          A.toast(L(['Saved to family media','حُفظ في وسائط العائلة']), 'ok');
        }
      };
    },{stack:true});
  };
  // Teaching pages only. No answer keys, placement items or resumed session RNG.
  // Use the lesson's own typesetting for maths and preserve full passages.
  Library.frames=function(sk) {
    var pages=[],rng=A.rng(1), spec=Workshop.find(sk.id);
    function frame(label,body,visual) {
      var value=L(body);
      if(typeof value!=='string')value='';
      if(!value&&!visual)return;
      pages.push('<small>'+esc(L(label))+'</small>'+(visual||'')+(value?'<p dir="auto">'+esc(value)+'</p>':''));
    }
    [sk.meet,sk.name].forEach(function(set){
      if(typeof set==='function')set=set(rng);
      (Array.isArray(set)?set:[set]).forEach(function(s){
        if(!s)return;
        var label=sk.title, term=s.big, p=s.p, detail='';
        if(s.k==='work'){
          var head=(s.dia?'<div class="dia-w">'+s.dia+'</div>':'')+(s.show?'<div dir="ltr">'+Teach.math(s.show)+'</div>':'');
          frame(['Predict','توقّع'],p,head);
          s.s.forEach(function(line,j){frame([ 'Step '+(j+1),'الخطوة '+N(j+1)],null,Teach.lines([line]));});
          return;
        }
        if(s.k==='letter'){term=s.d.ch+' · '+s.d.name;p=s.d.tip;}
        if(s.k==='blend'){term=s.letters.map(function(ch){return (s.marks||[['َ'],['ِ'],['ُ']]).map(function(mark){return ch+mark[0];}).join(' ');}).join('   ');p=['Read each sound aloud.','اقرأ كل صوت بصوت مسموع.'];}
        if(s.k==='story'){
          p=s.t;
          if(s.ayah)detail=I.ayahHtml(s.ayah[0],s.ayah[1],s.ayah[2]);
          if(s.had)detail+=I.evidenceHtml(window.HAD[s.had]);
          if(s.src)detail+='<small>'+esc(s.src)+'</small>';
        }
        if(s.k==='pose'||s.k==='text'){
          var words=s.dua?window.DUA[s.dua]:s.say?window.SAY[s.say]:window.HAD[s.had];
          p=s.title||p;if(words)detail=I.evidenceHtml(words);
        }
        if(s.k==='say' && s.t && s.from) {
          label=s.p||label; p=s.t; detail='<small>'+esc(L(s.from))+'</small>';
        }
        if(s.k==='explore')p=s.t;
        if(s.k==='sim')return; // the full simulation lives in the lesson
        if(s.speak && s.html && s.html.includes('class="passage"'))p=s.speak;
        if(term!=null && typeof L(term)!=='object')detail='<strong dir="auto">'+esc(L(term))+'</strong>';
        if(!detail && s.art)detail=A.art(s.art,96);
        frame(label,p,detail);
        if(s.k==='predict')frame(['Check','تحقّق'],s.why);
      });
    });
    if(!pages.length&&Array.isArray(sk.guided)){
      sk.guided.forEach(function(step){
        if(step.k==='sit'){frame(sk.title,step.p,A.art(step.art,92));frame(['Think it through','فكّر في الموقف'],step.why);}
      });
    }
    if(spec)frame(['Try it','جرّب'],spec.ask,'<div class="ws-figure" dir="ltr">'+spec.draw(spec.start)+'</div>');
    var activity=Casework.get(sk.id);
    if(activity && activity.pairs) {
      var map=Casework.page(activity);
      frame(sk.title,map.p,map.html);
    }
    var task=Array.isArray(sk.make)&&sk.make.find(function(x){return x.k==='mission';});
    var recall=A.stage()<=1?['Close your eyes. Show or say one thing you remember.','أغمض عينيك. أرِنا أو قل شيئًا تذكّرته.']:
      ['Cover the example and explain the idea. What would change in a new example?','غطِّ المثال واشرح الفكرة. ما الذي سيتغيّر في مثال جديد؟'];
    frame(['From memory','من الذاكرة'],activity?activity.task:task?task.t:spec?spec.next:recall);
    return pages;
  };
  function stamp(id) {
    var d=A.D();d.watched=d.watched||{};d.watched[id]=A.now().getTime();A.save();
  }
  function date(t) {return new Date(t).toLocaleDateString(A.ar()?'ar':'en-GB',{day:'numeric',month:'short'});}
  Library.history=function(pid){
    var log=A.D(pid).watched||{};
    var rows=Object.keys(log).filter(function(k){return !k.startsWith('end:');}).sort(function(a,b){return log[b]-log[a];})
      .map(function(k){
        var topic=k.startsWith('reel:')&&C.skill(k.slice(5)), m=!topic&&Media.get(k);
        if(!m&&!topic)return '';
        var last=topic&& log['end:'+topic.id]>=log[k];
        return '<li><span>'+esc(topic?L(topic.title):m.title)+'</span><small>'+ (last?txt('Last slide','آخر شريحة'):txt('Opened','فُتح'))+' · '+esc(date(last?log['end:'+topic.id]:log[k]))+'</small></li>';
      }).filter(Boolean).slice(0,8);
    return rows.length?'<section class="card"><h3>'+txt('Recent resources','الموارد الأخيرة')+'</h3><ul class="lib-history">'+rows.join('')+'</ul><small>'+txt('Opening a page does not count as learning it.','فتح المورد لا يدلّ على الإتقان.')+'</small></section>':'';
  };
  Library.entry=function(rid){
    if(!available(rid))return '';
    return paper(L(rid==='quran'?['Listen by sūrah','استمع حسب السورة']:['Lesson library','مكتبة الدروس']),
      L(rid==='quran'?['Recitation and family media','التلاوة ووسائط العائلة']:['Hear a lesson again, or watch family videos','راجع موضوعًا أو شاهد وسائط العائلة']),'data-a="lib-room" data-room="'+rid+'"','book',rid);
  };
  A.acts['lib-room']=function(b){
    var rid=b.dataset.room;if(!available(rid))return;
    if(Plan.over()){A.go('rest');return;}
    var r=C.rooms[rid], log=A.D().watched||{}, topics=[];
    var clips=Media.shelf(rid).map(function(m){
      return paper(m.title,(m.kind==='youtube'?'YouTube':L(['Family media','وسائط العائلة']))+(log[m.id]?' · '+L(['Opened ','فُتح '])+date(log[m.id]):''),'data-a="lib-watch" data-id="'+esc(m.id)+'"');
    }).join('');
    if(rid==='quran'){
      QURAN.order.forEach(function(n){
        var su=QURAN.q[n];topics.push([A.ar()?su.ar:su.name,su.ar+' '+su.name,N(n),'data-a="lib-surah" data-n="'+n+'"']);
      });
    }else {
      var next=C.next(rid);
      r.units.forEach(function(u){u.skills.forEach(function(sk){
        if(!unlocked(sk))return;
        var opened=log['reel:'+sk.id], last=log['end:'+sk.id];
        var row=[L(sk.title),[].concat(sk.title).join(' '),L(C.yearName(u.y))+' · '+(opened?(last>=opened?L(['Last slide','آخر شريحة']):L(['Opened','فُتح']))+' '+date(opened):L(['Offline replay','عرض دون اتصال'])),'data-a="lib-reel" data-id="'+esc(sk.id)+'"'];
        if(sk===next)topics.unshift(row);else topics.push(row);
      });});
    }
    var q=L(['Find a topic','ابحث عن موضوع']);
    A.sheet(L(r.name),clips+(topics.length>6?'<input type="search" class="tin" aria-label="'+esc(q)+'" placeholder="'+esc(q)+'">':'')+'<div class="lib-results"></div><button class="btn sec wide" data-more>'+txt('Show more','عرض المزيد')+'</button>',function(sh){
      var search=sh.querySelector('input'), results=sh.querySelector('.lib-results'), more=sh.querySelector('[data-more]'), matches;
      var clean=function(v){return v.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u064b-\u065f\u0670]/g,'');};
      function show(first){
        var rows=matches.slice(first,first+12);
        results.insertAdjacentHTML('beforeend',rows.map(function(t){return paper(t[0],t[2],t[3]);}).join(''));
        more.hidden=first+12>=matches.length;
        if(first&&results.children[first])results.children[first].focus();
      }
      function refresh(){
        var s = search?clean(search.value.trim()):'';
        matches=topics.filter(function(t){return !s||clean(t[1]).includes(s);});
        results.innerHTML=matches.length?'':'<p class="lib-copy">'+(s?txt('No open topic matches. Try another word.','لا نتائج في الدروس المفتوحة. جرّب كلمة أخرى.'):txt('Topics appear here as they open.','تظهر المواضيع هنا عندما تُفتح.'))+'</p>';show(0);
      }
      if(search)search.oninput=refresh;
      more.onclick=function(){show(results.children.length);};refresh();
    });
  };
  A.acts['lib-watch']=function(b){
    var m=Media.get(b.dataset.id);
    if(!Media.visible(m))return;
    A.closeSheet();A.go((m.kind==='html'?'lab/h-':'watch/')+encodeURIComponent(m.id));
  };
  A.acts['lib-surah']=function(b){
    var n=+b.dataset.n;if(!available('quran')||QURAN.order.indexOf(n)<0)return;
    A.closeSheet();A.go('surah/'+n);
  };
  A.acts['lib-reel']=function(b){
    var sk=C.skill(b.dataset.id);if(!unlocked(sk))return;
    if(Plan.over()){A.closeSheet();A.go('rest');return;}
    var pages=Library.frames(sk),n=0,timer,done=false, pid=A.P().id;
    function stop(){clearTimeout(timer);timer=null;}
    var button=function(name,icon,label){return '<button class="btn sec" data-film="'+name+'" aria-label="'+esc(L(label))+'">'+A.icon(icon,18)+'</button>';};
    A.sheet(L(sk.title),'<div class="reel"><div class="reel-controls">'+button('back','back',['Previous','السابق'])+'<button class="btn pri" data-film="play"></button>'+button('next','next',['Next','التالي'])+'</div><progress max="'+pages.length+'"></progress><div class="reel-stage" aria-live="polite"></div><div class="reel-end">'+Workshop.link(sk.id)+'<button class="btn sec wide" data-lesson>'+txt('Open lesson','افتح الدرس')+'</button></div></div>',function(sh){
      var stage=sh.querySelector('.reel-stage'), btn=sh.querySelectorAll('[data-film]'), host=sh.querySelector('.sheet-b');
      stamp('reel:'+sk.id);
      function pause(){stop();btn[1].textContent=L(n===pages.length-1?['Replay','أعد العرض']:['Play','تشغيل']);}
      function draw(auto){
        pause();
        var last=n===pages.length-1;
        btn[0].disabled=!n;btn[2].disabled=last;sh.querySelector('progress').value=n+1;
        stage.innerHTML='<div><bdi>'+N(n+1)+' / '+N(pages.length)+'</bdi>'+pages[n]+'</div>';
        host.scrollTop=0;
        if(last&&!done){stamp('end:'+sk.id);done=true;}
        if(auto&&!last){
          btn[1].textContent=L(['Pause','إيقاف']);
          timer=setTimeout(function(){
            if(document.hidden||!sh.hasAttribute('aria-modal')||!A.P()||A.P().id!==pid||host.scrollHeight>host.clientHeight+3)return pause();
            n++;draw(true);
          },Math.max(5200,stage.textContent.length*(A.stage()<=1?145:95)));
        }
      }
      btn[0].onclick=function(){if(n>0){n--;draw(false);}};
      btn[1].onclick=function(){if(timer)return pause();if(n===pages.length-1)n=0;draw(true);};
      btn[2].onclick=function(){if(n<pages.length-1){n++;draw(false);}};
      sh.querySelector('.reel-end').addEventListener('click',pause,true);
      sh.querySelector('[data-lesson]').onclick=function(){if(unlocked(sk)){A.closeSheet();A.closeSheet();A.acts['room-open'](b);}};
      draw(false);
    },{stack:true,onClose:stop});
  };
})();
