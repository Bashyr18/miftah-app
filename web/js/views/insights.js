/* A local seven-day window into the evidence ledger, plus shared precision
   telemetry rings and crisp subject marks. No inferred grades or generated activity. */
(function(){
  'use strict';
  var A=window.A, L=A.L, N=A.num, esc=A.esc;

  // Crisp architectural subject emblems. Clean single stroke; no conflicting dashed overlay.
  var symbols={
    quran:'M14 64 Q31 53 48 67 Q65 53 82 64 V26 Q65 16 48 29 Q31 16 14 26Z M48 29 V67 M22 72 L48 79 74 72',
    arabic:'M20 60 L29 40 65 12 80 27 52 63 33 72Z M20 60 L43 50 M29 40 L52 63 M22 80 H77 M58 18 L74 34',
    deen:'M18 74 V46 Q18 30 48 14 Q78 30 78 46 V74Z M31 74 V48 Q31 39 48 29 Q65 39 65 48 V74 M42 51 L48 45 54 51 48 57Z',
    math:'M15 72 L78 72 78 14Z M65 72 V59 H78 M31 57 Q40 62 40 72 M47 31 L57 42',
    english:'M20 16 H62 L77 31 V78 H20Z M62 16 V31 H77 M32 39 H56 M32 51 H65 M32 63 H48',
    science:'M37 14 H59 M42 14 V40 L21 70 Q18 77 25 77 H71 Q78 77 75 70 L54 40 V14 M32 53 Q44 48 52 55 T66 58 M42 65 H43 M53 33 H48 M53 23 H48',
    think:'M48 12 L62 27 48 42 34 27Z M18 63 V51 H78 V63 M48 42 V63 M10 63 H26 V79 H10Z M40 63 H56 V79 H40Z M70 63 H86 V79 H70Z',
    world:'M48 13 A33 33 0 1 0 48 79 A33 33 0 1 0 48 13 M48 13 C21 23 21 69 48 79 C75 69 75 23 48 13 M15 46 H81 M22 26 Q48 36 74 26 M22 66 Q48 56 74 66',
    computing:'M34 25 L13 46 34 67 M62 25 L83 46 62 67 M56 15 L40 77',
    life:'M48 12 A34 34 0 1 0 48 80 A34 34 0 1 0 48 12 M48 21 V46 L64 57 M21 46 H24 M72 46 H75 M48 70 V73',
    engineering:'M48 10 L80 28 V64 L48 82 16 64 V28Z M16 28 L48 46 80 28 M48 46 V82 M32 19 L64 37 V55'
  };
  A.subjectMark=function(id,cls){
    if(!Object.hasOwnProperty.call(symbols,id))return '';
    return '<svg class="subject-mark'+(cls?' '+cls:'')+'" viewBox="0 0 96 92" fill="none" aria-hidden="true"><path d="'+symbols[id]+'" stroke="currentColor" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round"/></svg>';
  };

  // Precision ticked radial dial for KPI metric cards (harmonises with brass dial & dot-matrix telemetry).
  A.metricRing=function(pct,size,label,tone){
    var s=size||58, ticks=24, p=Math.max(0,Math.min(100,Math.round(pct||0))), lit=Math.round(ticks*p/100), out='';
    for(var i=0;i<ticks;i++){
      out+='<line x1="50" y1="7" x2="50" y2="'+(i%6?13:16)+'" class="'+(i<lit?'lit':'dim')+'"'+(i<lit?' style="--ti:'+i+'"':'')+' transform="rotate('+(i*360/ticks)+' 50 50)"/>';
    }
    return '<span class="m-dial'+(tone?' tone-'+tone:'')+'" style="width:'+s+'px;height:'+s+'px"><svg viewBox="0 0 100 100" shape-rendering="geometricPrecision" aria-hidden="true">'+out+'<circle cx="50" cy="50" r="31" class="m-dial-in"/></svg><b>'+esc(label)+'</b></span>';
  };

  function empty(){return {solo:0,help:0,retry:0,total:0,skills:new Set(),revisit:new Set()};}
  function count(bucket,event) {
    bucket.total++;bucket.skills.add(event.s);
    if (!event.ok)bucket.retry++;
    else if(event.a)bucket.help++;
    else bucket.solo++;
    if(!event.ok||event.a)bucket.revisit.add(event.s);
  }
  function week(pid){
    var from=A.dayNum()-6, all=empty(), days=Array.from({length:7},empty);
    (A.D(pid).led||[]).forEach(function(e){
      if(!e||e.by==='system'||!['recall','recognition','production','observed'].includes(e.k)||!C.skill(e.s))return;
      var d=days[A.dayNum(new Date(e.t))-from];
      if(d){count(d,e);count(all,e);}
    });
    return {all:all,days:days};
  }
  function face(n,of) {
    var arc='', cnt=48, lit=Math.round(cnt*n/of);
    for(var i=0;i<cnt;i++){
      arc+='<path class="'+(i<lit?'wf-lit':'wf-dim')+'"'+(i<lit?' style="--ti:'+i+'"':'')+' d="M75 7v'+(i%6?6:10)+'" stroke="'+(i<lit?'#f4d698':'rgba(140,226,204,.22)')+'" stroke-linecap="round" stroke-width="3" transform="rotate('+(i*360/cnt)+' 75 75)"/>';
    }
    return '<div class="week-face"><svg aria-hidden="true" viewBox="0 0 150 150" shape-rendering="geometricPrecision">'+arc+
      '<circle cx="75" cy="75" r="52" stroke="#8ce2cc" stroke-opacity=".35" stroke-dasharray="1 4" fill="none"/></svg><strong>'+N(n)+'<em> / '+N(of)+'</em></strong><small>'+esc(L(['days active','أيام نشاط']))+'</small></div>';
  }
  function shortDate(i,long){
    var d=A.now();d=new Date(d.getFullYear(),d.getMonth(),d.getDate()-6+i);
    return d.toLocaleDateString(A.ar()?'ar':'en-GB',long?{weekday:'long',day:'numeric',month:'short'}:{weekday:'short'});
  }
  function row(v,labels,color){
    return '<span style="--tone:'+color+'"><b>'+N(v)+'</b> '+esc(L(labels))+'</span>';
  }
  function practiceTopics(b,canOpen) {
    if(!b.revisit.size)return '';
    var ids=Array.from(b.revisit);
    return '<details class="review-list"><summary>'+esc(L(['Topics with help or a miss','موضوعات احتاجت مساعدة أو مراجعة']))+' · '+N(ids.length)+'</summary>'+
      '<ul>'+ids.map(function(id){
        var sk=C.skill(id), R=C.rooms[sk.room];
        if(canOpen)return '<li><button type="button" class="rev-go" data-a="room-open" data-id="'+esc(id)+'"><small>'+esc(L(R.name))+'</small><bdi>'+esc(L(sk.title))+'</bdi></button></li>';
        return '<li><small>'+esc(L(R.name))+'</small><bdi>'+esc(L(sk.title))+'</bdi></li>';
      }).join('')+'</ul></details>';
  }
  function detail(b,title,canOpen,isParent){
    return '<strong>'+esc(title)+'</strong><div>'+row(b.solo,isParent?['Unaided','دون مساعدة']:['On my own','بمفردي'],'#8ce2cc')+
      row(b.help,['With help','بمساعدة'],'#f4d698')+row(b.retry,['Incorrect','غير صحيح'],'#f08a78')+'</div>'+practiceTopics(b,canOpen);
  }
  function summary(b){return L([b.total+(b.total===1?' attempt':' attempts')+' across '+b.skills.size+(b.skills.size===1?' topic':' topics'),N(b.total)+' محاولة في '+N(b.skills.size)+' من المواضيع']);}

  A.practiceWeek=function(pid,opts){
    var data=week(pid), all=data.all, days=data.days, active=days.filter(function(d){return d.total;}).length;
    var label=L(['Last seven days','آخر سبعة أيام']), title=L(['Practice log','تدريب الأيام السبعة']);
    var isParent=opts&&opts.parent, canOpen=!isParent&&pid===A.S.cur;
    var max=Math.max(1,Math.max.apply(null,days.map(function(b){return b.total;})));
    var bars=days.map(function(b,i) {
      var height=b.total?Math.max(12,Math.round(100*b.total/max)):0;
      var desc=shortDate(i,true)+' · '+summary(b);
      return '<button type="button" data-a="practice-day" data-i="'+i+'" aria-pressed="false" aria-label="'+esc(desc)+'">'+
        '<b>'+(b.total?N(b.total):'·')+'</b><i><span '+(b.total?'':'data-zero')+' style="height:'+height+'%;--delay:'+(i*45)+'ms"></span></i><small>'+esc(shortDate(i))+'</small></button>';
    }).join('');
    var foot=active
      ? detail(all,summary(all),canOpen,isParent)
      : '<strong>'+esc(L(['No practice recorded this week yet','لا توجد محاولات مسجّلة هذا الأسبوع بعد']))+'</strong><div class="week-zero-cta">'+(canOpen?'<a class="btn sm pri" href="#/home">'+esc(L(['Start today’s session','ابدأ جلسة اليوم']))+'</a>':'<small>'+esc(L(['Bars light up after the first practice answer.','تضيء الأعمدة بعد أول إجابة تدريبية.']))+'</small>')+'</div>';
    return '<section class="week-panel'+(active?'':' week-empty')+'" data-profile="'+esc(pid)+'" data-parent="'+(isParent?'1':'0')+'"><div class="week-body"><div class="week-info"><h2>'+esc(title)+'</h2>'+face(active,7)+
      '<button type="button" data-a="practice-day" data-i="-1" aria-pressed="true">'+esc(label)+'</button></div><div class="week-plot">'+bars+'</div></div>'+
      '<div class="week-detail" aria-live="polite" aria-atomic="true">'+foot+'</div></section>';
  };
  A.acts['practice-day']=function(b){
    var host=b.closest('.week-panel'), pid=host.dataset.profile;
    if(!A.profile(pid)||(pid!==A.S.cur&&!A.grownOpen()))return;
    var data=week(pid), i=Number(b.dataset.i), bucket=i===-1?data.all:data.days[i];if(!bucket)return;
    var isParent=host.dataset.parent==='1', canOpen=!isParent&&pid===A.S.cur;
    host.querySelectorAll('.week-info button,.week-plot button').forEach(function(t){t.setAttribute('aria-pressed',String(t===b));});
    var det=host.querySelector('.week-detail');
    det.innerHTML=detail(bucket,(i<0?'':shortDate(i,true)+' · ')+summary(bucket),canOpen,isParent);
    det.classList.remove('wd-swap');void det.offsetWidth;det.classList.add('wd-swap');
  };
})();
