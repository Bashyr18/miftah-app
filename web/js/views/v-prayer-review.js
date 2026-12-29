/* Unscored practice. The learner's formal assessment stays separate. */
(function(){
  'use strict';
  const {items,refs}=window.PRAYER_REVIEW, t=(en,ar)=>A.L([en,ar]), esc=A.esc;
  const title=()=>t('Prayer practice','تدريبات الصلاة');
  A.prayerDoor=()=>'<a class="m-door" href="#/prayerreview">'+A.icon('book',24)+'<span class="grow"><b>'+title()+'</b><small>'+t('31 situations · Review the evidence','٣١ موقفًا · راجع الأدلة')+'</small></span>'+A.icon('next',18)+'</a>';
  function evidence(ref){
    if(!ref)return '<p class="pr-grade">'+t('Scholarly ruling · Ḥanbalī fiqh','اجتهاد فقهي · المذهب الحنبلي')+'</p><p>'+t('Following the teaching of Ibn Bāz and Ibn ʿUthaymīn. Discuss with a qualified teacher.','وفق تعليم ابن باز وابن عثيمين. ناقش المسألة مع معلّم مؤهل.')+'</p>';
    const h=refs[ref], q=ref==='quran:4:103';
    const label=q?t('Qurʾān 4:103 · The Clear Quran','القرآن الكريم · النساء ١٠٣'):ref;
    return '<details open><summary><bdi>'+esc(label)+'</bdi></summary>'+
      (q?'':'<small class="pr-grade">'+esc(A.ar()?h.g.includes('Albānī')?'صحيح (الألباني)':'صحيح':h.g)+'</small>')+
      '<p class="pr-ar" dir="rtl" lang="ar">'+esc(h.ar)+'</p>'+
      (A.ar()?'':'<p>'+esc(h.en)+'</p>')+
      (q?'<a class="btn sec" href="#/surah/4/103">'+t('Read in context','اقرأ في السياق')+'</a>':'')+
      '<button class="btn ghost" id="pr-source">'+t('Open source ↗','فتح المصدر ↗')+'</button></details>';
  }
  A.V.prayerreview=function(){
    if(!A.P())return {redirect:'home'};
    return {hue:'teal',html:'<div class="wrap study"><a class="btn ghost" href="#/room/deen">'+t('Living Islam','الإسلام في حياتي')+'</a><h1>'+title()+'</h1><p>'+t('This practice follows the Ḥanbalī school.','هذه التدريبات وفق المذهب الحنبلي.')+'</p><section class="card" id="pr-card"></section></div>',
      mount(v){
        const panel=v.querySelector('#pr-card');
        let index=0;
        function show(){
          const [, ,question,answers,why,ref]=items[index];
          const order=answers.map((_,i)=>i);
          for(let i=order.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]];}
          panel.innerHTML='<small>'+A.num(index+1)+' / '+A.num(items.length)+'</small><h2 tabindex="-1">'+esc(A.L(question))+'</h2>'+
            order.map(i=>'<button class="btn sec wide" data-answer="'+i+'">'+esc(A.L(answers[i]))+'</button>').join('')+
            '<div id="pr-result"></div><div class="pr-nav"><button class="btn ghost" id="pr-prev" '+(!index?'disabled':'')+'>'+t('Previous','السابق')+'</button><button class="btn pri" id="pr-next">'+(index===items.length-1?t('Finish','إنهاء'):t('Next','التالي'))+'</button></div>';
          panel.querySelector('#pr-prev').onclick=()=>{index--;show();};
          panel.querySelector('#pr-next').onclick=()=>{if(++index===items.length)A.go('room/deen');else show();};
          panel.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>{
            panel.querySelectorAll('[data-answer]').forEach(x=>{x.disabled=true;});
            const result=panel.querySelector('#pr-result');
            result.innerHTML='<h3 tabindex="-1">'+(b.dataset.answer==='0'?t('Correct','صحيح'):t('Review the answer','راجع الإجابة'))+'</h3><p>'+esc(A.L(answers[0]))+'</p><p>'+esc(A.L(why))+'</p>'+evidence(ref);
            if(ref)result.querySelector('#pr-source').onclick=()=>{
              const url=ref==='quran:4:103'?'https://quran.com/4/103':'https://sunnah.com/'+ref;
              if(A.N.has())A.N.call('openUrl',url);else window.open(url,'_blank','noopener,noreferrer');
            };
            result.querySelector('h3').focus();
          });
          panel.querySelector('h2').focus();
        }
        show();
      }};
  };
})();
