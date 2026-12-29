/* Reading, coached practice and adult observations are independent of Hifz grades. */
(function () {
  'use strict';
  const K=A.mushafIndex, Q=window.MUSHAF_LAYOUT, N=A.num, esc=A.esc;
  const t=(en,ar)=>A.L([en,ar]);
  const dayNumber=d=>new Date(d+'T00:00:00Z').getTime()/86400000;
  const date=n=>new Date(n*86400000).toISOString().slice(0,10);
  const link=(href,label,kind='sec')=>'<a class="btn '+kind+'" href="#/'+href+'">'+esc(label)+'</a>';
  const btn=(name,label,kind='sec')=>'<button type="button" class="btn '+kind+'" data-study="'+name+'">'+esc(label)+'</button>';
  const field=(name,label,opts,current)=>'<label>'+label+'<select data-ui="native" name="'+name+'">'+opts.map(([v,l])=>'<option value="'+v+'"'+(String(v)===String(current)?' selected':'')+'>'+esc(l)+'</option>').join('')+'</select></label>';
  const surahs=()=>Q.s.map((_,i)=>[i+1,N(i+1)+' · '+K.name(i+1)]);
  const verses=s=>Array.from({length:Q.s[s-1][3]},(_,i)=>[i+1,N(i+1)]);
  const describe=k=>K.name(+k.split(':')[0])+' · '+N(+k.split(':')[1]);
  const practice=k=>'coach/'+k.replace(':','/');
  const paper=(s,a)=>'mushaf/'+K.pageOf(s,a)+'/'+s+'/'+a;
  function save(){
    A.saveNow(ok=>A.toast(ok?t('Saved','تم الحفظ'):t('Could not save','تعذّر الحفظ'),ok?'ok':'bad'));
  }
  function record(r,group,key,value){
    const map=r[group]||(r[group]={});
    map[key]=Object.assign(value,{day:A.day(),t:Math.max(Date.now(),((map[key]||{}).t||0)+1)});
  }
  function plan(p){
    const r=A.readingState(p.id), pref=r.plan||{}, now=dayNumber(A.day()), age=A.age(p);
    const minutes=pref.minutes||(age<8?5:age<12?10:20), recent={};
    let read=0,next=0;
    for(let i=1;i<=604;i++){
      const x=r.pages[i];
      if(!x||!x.on){if(!next)next=i;continue;}
      read++;
      const gap=now-dayNumber(x.day);
      if(gap>=0&&gap<7)recent[x.day]=(recent[x.day]||0)+1;
    }
    const today=recent[A.day()]||0, history=Object.values(recent);
    const capacity=Math.max(1,Math.floor(minutes/(age<8?10:age<12?6:4)));
    const pace=(r.pace||{}).goal||Math.min(capacity,history.length?Math.ceil(history.reduce((a,b)=>a+b,0)/history.length)+1:capacity);
    const left=604-read, days=dayNumber(pref.finish)-now+1;
    const needed=days>0?Math.ceil((left+today)/days):0;
    const goal=Math.min(left+today,needed||pace);
    const finish=left?date(now+Math.ceil(Math.max(0,left-Math.max(0,goal-today))/Math.max(1,goal))):A.day();
    return {minutes,capacity,today,read,next,goal,finish,days};
  }
  function queue(pid){
    const r=A.readingState(pid), due=Hifz.today(pid), keys=new Set(due.sabqi.concat(due.manzil));
    const now=dayNumber(A.day()), score={};
    const latest={};
    Object.values(r.hearing||{}).forEach(x=>{if(!latest[x.k]||x.t>latest[x.k].t)latest[x.k]=x;});
    Object.keys(latest).concat(Object.keys(r.drills||{})).forEach(k=>keys.add(k));
    keys.forEach(k=>{
      const d=(r.drills||{})[k], h=latest[k];
      if(h&&(!d||h.t>d.t)&&(h.ease<2||h.conf<2||h.issue))score[k]=100+now-dayNumber(h.day);
      else if(d){
        const late=now-dayNumber(d.due);
        if(late>=0)score[k]=late+(d.span===1?50:1);
      }else if(due.sabqi.includes(k)||due.manzil.includes(k))score[k]=10;
    });
    return Object.keys(score).filter(k=>{
      const [s,a]=k.split(':').map(Number);
      return Q.s[s-1]&&a>0&&a<=Q.s[s-1][3];
    }).sort((a,b)=>score[b]-score[a]);
  }
  A.studyPlan=plan;
  A.studyQueue=queue;
  const labels=()=>[t('Needs help','بحاجة لمساعدة'),t('Developing','يتقدّم'),t('Steady','متقن')];
  const issues=()=>[t('None','لا شيء'),t('Pauses','الوقف'),t('Pronunciation','النطق'),t('Missed words','كلمات متروكة'),t('Sequence','الترتيب')];
  const choices=list=>list.map((l,i)=>[i,l]);
  A.studyReport=function(p){
    const r=A.readingState(p.id), x=plan(p), due=queue(p.id), h=Hifz.state(p.id);
    const rows=Object.values(r.hearing||{}).sort((a,b)=>b.t-a.t), counts={};
    rows.forEach(y=>{if(y.issue)counts[y.issue]=(counts[y.issue]||0)+1;});
    const k=due[0]||(r.place?r.place.s+':'+r.place.a:'1:1'), [s,a]=k.split(':').map(Number);
    return '<section class="card card-wide study"><h2>'+t('Reading & fluency','القراءة والطلاقة')+'</h2><p>'+
      t('Pages read','الصفحات المقروءة')+' '+N(x.read)+' / '+N(604)+' · '+t('Today','اليوم')+' '+N(x.today)+' / '+N(x.goal)+
      '</p><progress max="604" value="'+x.read+'"></progress><p>'+t('Memorised sūrahs','السور المحفوظة')+' '+N((h.finished||[]).length)+' · '+
      t('Guided reviews due','مراجعات موجّهة مستحقة')+' '+N(due.length)+'</p><p>'+due.slice(0,5).map(describe).map(esc).join(' · ')+'</p>'+
      '<p>'+Object.keys(counts).filter(i=>counts[i]>1).map(i=>issues()[i]+' × '+N(counts[i])).join(' · ')+'</p>'+
      '<details><summary>'+t('Record a reading','سجّل قراءة')+'</summary><div class="study-fields">'+
      field('chapter',t('Sūrah','السورة'),surahs(),s)+field('verse',t('Āyah','الآية'),verses(s),a)+
      field('ease',t('Fluency','الطلاقة'),choices(labels()),1)+field('conf',t('Confidence','الثقة'),choices(labels()),1)+
      field('issue',t('Focus','التركيز'),choices(issues()),0)+field('role',t('Heard by','المستمع'),choices([t('Parent','ولي الأمر'),t('Teacher','المعلّم')]),0)+
      '</div><button class="btn pri" data-a="study-heard" data-p="'+esc(p.id)+'">'+t('Save observation','حفظ الملاحظة')+'</button></details>'+
      (rows.length?'<details open><summary>'+t('Reading history','سجل القراءة')+'</summary>'+rows.map(y=>'<p>'+esc(y.day)+' · '+esc(describe(y.k))+' · '+(y.role?t('Teacher','المعلّم'):t('Parent','ولي الأمر'))+
        '<br>'+t('Fluency','الطلاقة')+' · '+labels()[y.ease]+' / '+t('Confidence','الثقة')+' · '+labels()[y.conf]+' / '+issues()[y.issue]+'</p>').join('')+'</details>':'')+'</section>';
  };
  document.addEventListener('change',e=>{
    if(!e.target.matches('.study [name=chapter]'))return;
    const old=e.target.closest('.study').querySelector('[name=verse]');
    old.parentElement.outerHTML=field('verse',t('Āyah','الآية'),verses(+e.target.value),1);
  });
  A.acts['study-heard']=b=>{
    const r=A.readingState(b.dataset.p), get=k=>+b.closest('.study').querySelector('[name='+k+']').value;
    const k=get('chapter')+':'+get('verse');
    record(r,'hearing',Date.now()+'-'+Math.random().toString(36).slice(2),{k,ease:get('ease'),conf:get('conf'),issue:get('issue'),role:get('role')});
    A.rerender(); save();
  };
  const lessons={2:'baqarah',12:'yusuf',18:'kahf',55:'rahman',67:'mulk'};
  function connected(s){
    const [,a,word,meaning,spelling,en,ar]=window.QURAN_REFLECTIONS[s-1];
    const skill=lessons[s] && C.skill('de9.'+lessons[s]);
    return '<h3>'+esc(K.name(s))+' · '+t('Āyah ','الآية ')+N(a)+'</h3>'+
      '<p class="study-word" dir="rtl" lang="ar">'+esc(word)+'</p><p><b>'+esc(t(meaning,spelling))+'</b></p>'+
      '<p>'+esc(t(en,ar))+'</p>'+
      link('surah/'+s+'/'+a,t('Explore the verse','استكشف الآية'),'pri')+
      link(paper(s,a),t('Open Muṣḥaf','افتح المصحف'))+
      link('coach/'+s+'/'+a,t('Practise this āyah','تدرّب على الآية'))+
      (skill?link('lesson/'+skill.id,A.L(skill.title)):link('room/deen',t('Islamic studies','الدراسات الإسلامية')))+
      link('room/arabic',t('Arabic','العربية'));
  }
  function companion(r){
    return ['wake','eat','out','sleep'].map(k=>{
      const d=window.DUA[k], y=(r.routine||{})[k], on=y&&y.day===A.day()&&y.on;
      return '<details><summary>'+(on?'✓ ':'')+esc(A.L(d.when))+'</summary><p class="study-word" dir="rtl" lang="ar">'+esc(d.ar)+'</p>'+
        (A.ar()?'':'<p>Translation · '+esc(d.en)+'</p>')+'<small>'+esc(d.ref)+'</small><div>'+btn('say-'+k,t('Listen','استمع'))+btn('done-'+k,on?t('Undo','تراجع'):t('Practised today','تدرّبت اليوم'))+'</div></details>';
    }).join('');
  }
  function library(){
    if(!A.N.has()||window.MIFTAH_WEB_AUDIO)return '<p>'+t('Manage downloads in the installed app.','إدارة التنزيلات في التطبيق المثبّت.')+'</p>';
    return field('reciter',t('Reciter','القارئ'),[['h',t('Al-Ḥuṣarī','الحصري')],['a',t('Alafasy','العفاسي')]],A.S.reciter||'h')+
      field('range',t('Verse recordings','تلاوات الآيات'),[[0,t('Entire Qurʾān','القرآن كاملًا')]].concat(surahs()),1)+
      '<p role="status" id="study-cache"></p>'+btn('download',t('Download missing audio','تنزيل التلاوات الناقصة'),'pri')+
      '<button class="btn ghost" data-a="hf-offline">'+t('Manage storage','إدارة التخزين')+'</button>';
  }
  function audioPanel(v){
    const info=v.querySelector('#study-cache');
    if(!info)return ()=>{};
    const start=v.querySelector('[data-study=download]'), rec=v.querySelector('[name=reciter]'), range=v.querySelector('[name=range]');
    let files=[],armed=false;
    function update(){
      const st=Voice.stats(), r=rec.value;
      let total=0, ready=0;
      files=[];armed=false;
      Q.s.forEach((su,i)=>{
        const s=i+1;
        if(+range.value&&+range.value!==s)return;
        total+=su[3];
        const have=Voice.isBundled(s,r)?su[3]:Math.min(su[3],((st.counts||{})[r]||{})[s]||0);
        ready+=have;
        if(have<su[3])for(let j=1;j<=su[3];j++)files.push(r+'/'+String(s).padStart(3,'0')+String(j).padStart(3,'0')+'.mp3');
      });
      info.textContent=N(ready)+' / '+N(total)+' · '+t('Device cache','ذاكرة الجهاز')+' '+N(Math.round((st.bytes||0)/1048576))+' MB';
      start.disabled=!files.length||!!Voice.studyBatch;
      start.textContent=Voice.studyBatch?t('Downloading…','جارٍ التنزيل…'):files.length?t('Download missing audio','تنزيل التلاوات الناقصة'):t('Available offline','متاح دون إنترنت');
    }
    range.onchange=rec.onchange=update;
    start.onclick=()=>{
      if(!armed){armed=true;start.textContent=t('Confirm download','تأكيد التنزيل');info.textContent+=t(' · Use Wi-Fi. A complete reciter can require several GB.',' · استخدم واي فاي. قد يتطلب القارئ الكامل عدة غيغابايت.');return;}
      if(Voice.studyBatch||!files.length)return;
      Voice.studyBatch=files.length;
      start.disabled=true;
      start.textContent=t('Downloading…','جارٍ التنزيل…');
      A.N.call('audioKeep',JSON.stringify(files));
    };
    update();
    return Voice.onKeep((done,total,bad,tag)=>{
      if(tag!=='study')return;
      if(done===total){update();if(bad)info.textContent+=' · '+t('Missing files, retry','ملفات ناقصة، حاول مجددًا')+' '+N(bad);}
      else info.textContent=N(done)+' / '+N(total);
    });
  }
  const explored=new Map();
  A.V.qstudy=function(args,route){
    const p=A.P();if(!p)return {redirect:'home'};
    const r=A.readingState(p.id), x=plan(p), due=queue(p.id), pref=r.plan||{}, little=A.age(p)<8;
    const portion=Hifz.today(p.id).sabaq;
    const k=due[0]||(portion?portion.s+':'+portion.from:'1:1');
    const title=little?t('Read together','نقرأ معًا'):t('My Qurʾān journey','رحلتي مع القرآن');
    const previous=route&&route.again&&explored.get(p.id);
    const initial=previous?previous.s:Q.s[(r.place||{}).s-1]?r.place.s:1;
    let off;
    return {hue:'emerald',html:'<main class="wrap study'+(little?' study-young':'')+'">'+link('room/quran',t('Qurʾān','القرآن'),'ghost')+
      '<h1>'+title+'</h1><section class="card"><h2>'+(!x.next?t('Khatmah complete','اكتملت الختمة'):x.today>=x.goal?t('Today’s reading complete','اكتملت قراءة اليوم'):t('Today','اليوم')+' · '+N(x.today)+' / '+N(x.goal)+' '+t(x.goal===1?'page':'pages','صفحات'))+
      '</h2><progress max="604" value="'+x.read+'"></progress><p>'+N(x.read)+' / '+N(604)+' · '+t('Projected finish','الختم المتوقع')+' '+x.finish+'</p>'+
      (x.next?link('mushaf/'+x.next,t('Read page ','اقرأ صفحة ')+N(x.next),'pri'):'')+link(practice(k),t('Guided recitation','تلاوة موجّهة')+' · '+describe(k))+
      '<details><summary>'+t('Reading plan & khatmah','خطة القراءة والختمة')+'</summary><p>'+t('Suggested pages from age, available time and recent reading','صفحات مقترحة بحسب العمر والوقت والقراءة الأخيرة')+' · '+N(x.capacity)+'</p>'+
      field('minutes',t('Minutes available','الدقائق المتاحة'),[5,10,15,20,30,45,60].map(i=>[i,N(i)]),x.minutes)+
      field('pace',t('Daily pages','صفحات يومية'),[[0,t('Suggest a pace','اقتراح وتيرة')]].concat([1,2,3,5,10,20].map(i=>[i,N(i)])),(r.pace||{}).goal||0)+
      '<label>'+t('Optional finish date overrides pace','تاريخ الختم الاختياري يتقدم على الوتيرة')+'<input type="date" name="finish" min="'+A.day()+'" value="'+esc(pref.finish||'')+'"></label>'+
      btn('plan',t('Save plan','حفظ الخطة'),'pri')+btn('flex',t('Remove deadline','إلغاء الموعد'))+'</details>'+
      (x.days<=0&&x.next?'<p>'+t('Your date has passed. Choose another or keep your own pace.','مضى الموعد. اختر موعدًا آخر أو تابع على مهلك.')+'</p>':'')+
      (x.goal>x.capacity?'<p>'+t('This target may need more time. You can extend your plan.','قد تحتاج وقتًا أطول. يمكنك تمديد الخطة.')+'</p>':'')+'</section>'+
      (little?'<details class="card"><summary>'+t('More activities with a grown-up','أنشطة أخرى مع أحد الكبار')+'</summary>':'')+
      '<section class="card"><h2>'+t('Revision','المراجعة')+' · '+N(due.length)+'</h2>'+
      (due.length?due.map(key=>link(practice(key),describe(key))).join(''):'<p>'+t('No reviews due today','لا مراجعة مستحقة اليوم')+'</p>')+
      (portion?link('hifz',t('Memorisation','الحفظ')+' · '+K.name(portion.s)+' '+N(portion.from)+'–'+N(portion.to),'ghost'):'')+'</section>'+
      '<section class="card"><h2>'+t('Daily duʿāʾ','دعاء اليوم')+'</h2>'+companion(r)+link('lesson/d.du.wake',t('Waking and sleeping','الاستيقاظ والنوم'),'ghost')+'</section>'+
      '<section class="card"><h2>'+t('Words & reflection','كلمات وتدبّر')+'</h2>'+field('explore',t('Sūrah','السورة'),surahs(),initial)+'<div id="study-lesson" aria-live="polite">'+connected(initial)+'</div></section>'+
      '<details class="card"><summary>'+t('Offline audio library','مكتبة التلاوات دون إنترنت')+'</summary>'+library()+'</details>'+(little?'</details>':'')+'</main>',
      mount(v){
        off=audioPanel(v);
        const get=n=>v.querySelector('[name='+n+']');
        if(previous&&previous.open&&little)get('explore').closest('details').open=true;
        get('explore').onchange=e=>{
          explored.set(p.id,{s:+e.target.value,open:true});v.querySelector('#study-lesson').innerHTML=connected(+e.target.value);};
        v.querySelector('.study').onclick=e=>{
          if(e.target.closest('#study-lesson a'))explored.set(p.id,{s:+get('explore').value,open:true});
          const b=e.target.closest('[data-study]');if(!b)return;
          const [action,id]=b.dataset.study.split('-');
          if(action==='plan'||action==='flex'){
            if(action==='plan'&&!get('finish').reportValidity())return;
            r.plan={minutes:+get('minutes').value,finish:action==='flex'?'':get('finish').value,t:Date.now()};
            r.pace={goal:+get('pace').value,t:Date.now()};
            A.rerender();save();
          }else if(action==='say'){
            Voice.dua(window.DUA[id].id).then(ok=>{if(!ok&&v.isConnected)A.toast(t('Audio unavailable','التلاوة غير متاحة'),'bad');});
          }else if(action==='done'){
            const old=(r.routine||{})[id];
            record(r,'routine',id,{on:!(old&&old.day===A.day()&&old.on)});
            b.closest('section').querySelectorAll('details').forEach((el,i)=>{if(el.contains(b)){const temp=document.createElement('div');temp.innerHTML=companion(r);const fresh=temp.children[i];fresh.open=true;el.replaceWith(fresh);fresh.querySelector('[data-study^=done]').focus();}});
            save();
          }
        };
      },unmount(){if(off)off();Voice.stop();}
    };
  };
  A.V.coach=function(args){
    const s=+args[0], a=+args[1], p=A.P(), k=s+':'+a;
    if(!p||!Number.isInteger(a)||!Q.s[s-1]||a<1||a>Q.s[s-1][3])return {redirect:'qstudy'};
    const su=window.QURAN.q[s];
    if(!su)return {html:'<div class="wrap">'+link('qstudy',t('Back','رجوع'))+btn('retry',t('Load verses','تحميل الآيات'))+'</div>',mount(v){
      const retry=()=>A.quranAll(ok=>{if(v.isConnected&&ok)A.rerender();});
      v.querySelector('[data-study]').onclick=retry;retry();
    }};
    const r=A.readingState(p.id), young=A.age(p)<8, verse=su.v[a-1];
    let token=0;
    return {hue:'emerald',html:'<div class="wrap study'+(young?' study-young':'')+'">'+(/^mushaf(\/|$)/.test(A.previousRoute())?link(paper(s,a),t('Back to Muṣḥaf','العودة للمصحف'),'ghost'):'')+link('qstudy',t('My plan','خطتي'),'ghost')+
      '<h1>'+esc(describe(k))+'</h1><section class="card" id="guided"></section>'+link(paper(s,a),t('Read in the Muṣḥaf','اقرأ في المصحف'),'ghost')+'</div>',
      mount(v){
        const panel=v.querySelector('#guided');
        const prompts=[t('Listen carefully','استمع جيدًا'),t('Repeat aloud','ردّد بصوتك'),t('Recite from memory','اقرأ من الذاكرة'),t('Check your reading','راجع قراءتك')];
        let stage=0;
        function render(){
          token++;Voice.stop();
          panel.innerHTML='<small>'+N(stage+1)+' / '+N(4)+'</small><h2>'+prompts[stage]+'</h2>'+
            (stage===2?'<p>'+t('Try without looking. Reveal the verse when ready.','حاول دون النظر ثم أظهر الآية.')+'</p>':'<p dir="rtl" lang="ar" class="study-word">'+esc(verse[1])+'</p>')+
            (stage===3?[t('Try tomorrow','غدًا'),t('With help','بمساعدة'),t('Independently','بنفسي')].map((l,i)=>btn('rate'+i,l,i===2?'pri':'sec')).join(''):
              (stage!==2?btn('listen',t('Listen','استمع'),'pri'):'')+btn('next',stage===2?t('Reveal','أظهر الآية'):t('Next','التالي')))+
            '<p role="status"></p>';
        }
        render();
        panel.onclick=e=>{
          const b=e.target.closest('[data-study]');if(!b)return;
          const action=b.dataset.study;
          if(action==='listen'){
            const id=++token;b.disabled=true;
            panel.querySelector('p[role]').textContent=t('Listening…','استمع…');
            Voice.ayah(s,a,{r:(r.sound||{}).voice||A.S.reciter||'h'}).then(ok=>{
              if(id!==token)return;
              b.disabled=false;
              if(ok&&stage===0){stage++;render();}
              else panel.querySelector('p[role]').textContent=ok?t('Your turn','دورك'):t('Audio unavailable. Try again or read together.','الصوت غير متاح. أعد المحاولة أو اقرأ مع أحد أفراد الأسرة.');
            });
          }else if(action==='next'){stage++;render();}
          else if(stage===3){
            const old=(r.drills||{})[k]||{}, grade=+action.slice(-1);
            const span=grade===0?1:grade===1?2:Math.min(30,Math.max(3,(old.span||1)*(old.day===A.day()?1:2)));
            const due=date(dayNumber(A.day())+span);
            record(r,'drills',k,{grade,span,due});
            const next=queue(p.id)[0];
            panel.innerHTML='<h2>'+t('Next review','المراجعة القادمة')+' · '+due+'</h2>'+link('qstudy',t('My plan','خطتي'),'pri')+
              (next?link(practice(next),describe(next)):a<su.v.length?link('coach/'+s+'/'+(a+1),t('Next āyah','الآية التالية')):'');
            save();
          }
        };
      },unmount(){token++;Voice.stop();}
    };
  };
})();
