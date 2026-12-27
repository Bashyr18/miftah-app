/* What the evidence ledger says, read for a parent, a teenager or a child: the day, the waiting list and the answers through time.
   No inferred grades or generated activity. */
(function(){
  'use strict';
  var A=window.A, L=A.L, N=A.num, esc=A.esc, C=window.C, Chart=window.Chart;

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

  /* ---------- a day, a week and a waiting list, read for a parent. Every line comes from the record; nothing is guessed. ---------- */
  var DAY=864e5;
  /* Arabic counts have four shapes, and a name has a gender when the family has said so */
  A.arCount=function(n,f){return n===1?f[0]:n===2?f[1]:N(n)+' '+(n%100>=3&&n%100<=10?f[2]:f[3]);};
  /* a counted thing in either language: one step, two steps; the Arabic forms are one, two, a few, many */
  A.count=function(n,one,many,ar){return A.ar()?A.arCount(n,ar):N(n)+' '+(n===1?one:many);};
  A.arHe=function(p,he,she){return p&&p.g==='f'?she:he;};
  /* minutes on a day: lesson time and screen time measure the same sitting, so the longer one counts, never both */
  A.dayMs=function(pid,key){var d=A.D(pid);return Math.max((d.time||{})[key]||0,(d.screen||{})[key]||0);};
  A.lastDays=function(pid,n){var now=A.now(),out=[];for(var i=(n||7)-1;i>=0;i--){var x=new Date(now.getFullYear(),now.getMonth(),now.getDate()-i);out.push({date:x,ms:A.dayMs(pid,A.day(x)),today:i===0});}return out;};
  function tallyOf(list){var o={ok:0,help:0,miss:0,n:0};list.forEach(function(e){o.n++;if(!e.ok)o.miss++;else if(e.a)o.help++;else o.ok++;});return o;}
  A.tallyText=function(o){
    var en=[],ar=[];
    if(o.ok){en.push(N(o.ok)+' on their own');ar.push(N(o.ok)+' دون مساعدة');}
    if(o.help){en.push(N(o.help)+' with help');ar.push(N(o.help)+' بمساعدة');}
    if(o.miss){en.push(N(o.miss)+' missed');ar.push(A.arCount(o.miss,['خطأ واحد','خطآن','أخطاء','خطأ']));}
    return L([en.join(', '),ar.join('، ')]);
  };
  /* today: every stop on the path with what really happened in it, then anything done that was not on the path */
  A.dayRead=function(pid){
    var p=A.profile(pid), d=A.D(pid), key=A.day(), pl=window.Plan.today(pid), by={}, forged={}, used={};
    (d.led||[]).forEach(function(e){
      if(!e||A.day(new Date(e.t))!==key||!C.skill(e.s))return;
      if(e.k==='forge'){forged[e.s]=1;return;}
      if(e.by==='system'||e.k==='exposure')return;
      (by[e.s]=by[e.s]||[]).push(e);
    });
    var done=pl.stops.filter(function(s){return s.done&&!s.skipped;}).length;
    var rows=pl.stops.map(function(s,i){
      var out={i:i,s:s,done:!!s.done,skipped:!!s.skipped,note:''}, ids=s.t==='lesson'?[s.s]:s.t==='review'?(s.items||[]):[];
      var ev=[];ids.forEach(function(id){used[id]=1;ev=ev.concat(by[id]||[]);});
      if(ev.length)out.note=A.tallyText(tallyOf(ev));
      if(s.t==='lesson'&&forged[s.s])out.won=true;
      if(s.t==='hifz'){
        var log=((d.hifz||{}).log||[]).filter(function(x){return A.day(new Date(x.t))===key;});
        if(log.length){var heard=log.filter(function(x){return x.by==='parent';}).length;out.note=L([log.length+(log.length===1?' āyah':' āyāt')+(heard?', '+heard+' heard by you':', checked alone'),A.arCount(log.length,['آية واحدة','آيتان','آيات','آية'])+(heard?'، سمعتَ منها '+N(heard):'، بمراجعة ذاتية')]);}
      }
      return out;
    });
    var also=Object.keys(by).concat(Object.keys(forged)).filter(function(id,i,all){return !used[id]&&all.indexOf(id)===i;}).map(function(id){return {id:id,won:!!forged[id],note:by[id]?A.tallyText(tallyOf(by[id])):''};});
    var last=null, days=Object.keys(Object.assign({},d.time,d.screen||{})).filter(function(k){return k<key&&A.dayMs(pid,k)>0;}).sort();
    if(days.length)last=days[days.length-1];
    return {p:p,rows:rows,also:also,done:done,skipped:pl.stops.filter(function(s){return s.skipped;}).length,total:pl.stops.length,ms:A.dayMs(pid,key),last:last,why:pl.why||[],
      off:window.Flow.inSchoolBreak()||window.Flow.isOff(pid)};
  };
  /* how much there is to judge by: answers in the last thirty days, and the days they fall on */
  A.evidence=function(pid){
    var since=A.now().getTime()-30*DAY, days={}, n=0;
    (A.D(pid).led||[]).forEach(function(e){if(!e||e.t<since||e.by==='system'||e.k==='forge'||e.k==='exposure'||!C.skill(e.s))return;n++;days[A.day(new Date(e.t))]=1;});
    return {n:n,days:Object.keys(days).length,few:n<10};
  };
  /* what waits for a grown-up, most pressing first. Each says what it is, whose lesson it belongs to, and the one place to deal with it. */
  A.needs=function(p){
    var pid=p.id, d=A.D(pid), st=A.stage(p), base='#/parent/'+pid, out=[], P=window.Print;
    if(window.Tutor&&Tutor.flags)Tutor.flags(pid).forEach(function(f){out.push({k:'flag',ic:'flag',id:f.id,skill:f.s,t:L(['Issue reported','بلاغ عن مشكلة']),sub:L(Tutor.FLAGS[f.w])+' · '+L(C.skill(f.s).title)+(f.q?' · “'+f.q+'”':''),href:base+'/today'});});
    if(st>0&&window.Book&&Book.waiting)Book.waiting(pid).forEach(function(x){out.push({k:'page',ic:'note',page:x,t:L(Book.returned(x.d)?['Corrected page to look at again','صفحة صُحّحت وتنتظر نظرة أخرى']:['Workbook page to review','صفحة تنتظر مراجعتك']),sub:Book.title(x.skill),href:base+'/book/'+x.skill+'/'+x.page});});
    var sheets=(d.sheets||[]).filter(function(x){return P?P.waiting(x):x.q&&x.q.length&&!x.marked;}).reverse();
    sheets.forEach(function(x){
      var mark=!!(x.q||(x.scr&&x.sub));
      out.push({k:'sheet',ic:mark?'pen':'print',sheet:x,mark:mark,t:mark?L(['Mark sheet','صحّح الورقة']):L(['Check sheet','راجع الورقة']),sub:P?P.titleOf(x):'',href:mark?base+'/mark/'+x.id:base+'/today'});
    });
    if(st>0){
      var hz=window.Hifz.state(pid), recs=Object.keys(d.recs||{}).filter(function(k){var u=hz.u[k];return !u||!u.heard||u.heard<d.recs[k];});
      if(recs.length)out.push({k:'hear',ic:'mic',n:recs.length,t:L(['Listen to them recite','استمع إلى التلاوة']),sub:L([recs.length===1?'1 recording waiting':recs.length+' recordings waiting',A.arCount(recs.length,['تسجيل واحد ينتظرك','تسجيلان ينتظرانك','تسجيلات تنتظرك','تسجيلًا ينتظرك'])]),href:base+'/hear'});
    }
    (d.pending||[]).forEach(function(x){out.push({k:'deed',ic:'check',id:x.id,deed:x,t:L(['Check a good deed','هل أُنجز هذا العمل؟']),sub:L(x.title),href:base+'/today'});});
    if(st>=3){
      var shared=(d.work||[]).filter(function(w){return w.shared&&!w.mark;});
      if(shared.length)out.push({k:'work',ic:'note',n:shared.length,t:L(['Read the work they shared','راجع العمل المُشارَك']),sub:shared[0].title+(shared.length>1?' +'+N(shared.length-1):''),href:'#/marking/'+encodeURIComponent(pid)});
    }
    (p.promises||[]).forEach(function(x){if(x.fired&&!x.kept)out.push({k:'promise',ic:'star',id:x.id,t:L(['A promise earned','وعد استحقه']),sub:x.what,href:base+'/today'});});
    var up=A.movedUp(p);
    if(up)out.push({k:'stage',ic:'next',up:up,t:L([p.name+' has moved up to '+A.STAGES[up.now].name[0],'انتقل الملف إلى مرحلة «'+A.STAGES[up.now].name[1]+'»: '+p.name]),sub:L(['Now '+A.age(p)+', so the screens and the daily plan have changed.','بلغ العمر '+N(A.age(p))+'، فتغيّر شكل الشاشات وخطة اليوم.']),href:base+'/set'});
    return out;
  };

  /* answers through time. The columns are drawn in charts.js; a grown-up and a teenager can also choose how far back, and one subject. */
  var SPAN=[['d',['7 days','٧ أيام'],['Last 7 days','آخر ٧ أيام']],['w',['4 weeks','٤ أسابيع'],['Last 4 weeks','آخر ٤ أسابيع']],['a',['All time','كل المدة'],['All months','كل الأشهر']]];
  function row(v,labels,cls){return '<span class="'+cls+'"><b>'+N(v)+'</b> '+esc(L(labels))+'</span>';}
  function practiceTopics(b,canOpen,isParent,pid) {
    if(!b.revisit.size)return '';
    var ids=Array.from(b.revisit);
    return '<details class="review-list"><summary>'+esc(L(['What needed more help','مواضيع احتاجت مساعدة أو مراجعة']))+' · '+N(ids.length)+'</summary>'+
      '<ul>'+ids.slice(0,40).map(function(id){
        var sk=C.skill(id), R=C.rooms[sk.room];
        if(canOpen||isParent)return '<li><button type="button" class="rev-go" data-a="'+(isParent?'sk-sheet':'room-open')+'" data-id="'+esc(id)+'" data-s="'+esc(id)+'" data-p="'+esc(pid)+'"><small>'+esc(L(R.name))+'</small><bdi>'+esc(L(sk.title))+'</bdi></button></li>';
        return '<li><small>'+esc(L(R.name))+'</small><bdi>'+esc(L(sk.title))+'</bdi></li>';
      }).join('')+'</ul></details>';
  }
  function detail(b,title,canOpen,isParent,pid,note){
    return '<strong>'+esc(title)+'</strong><div>'+row(b.solo,isParent?['On their own','دون مساعدة']:['On my own','بمفردي'],'wk-a')+
      row(b.help,['With help','بمساعدة'],'wk-b')+row(b.retry,isParent?['Missed','أخطأ فيها']:['Needs review','للمراجعة'],'wk-c')+'</div>'+(note?'<p class="ch-was">'+esc(note)+'</p>':'')+practiceTopics(b,canOpen,isParent,pid);
  }
  /* how it compares with the same learner's own time before, never with anyone else's */
  function was(data,span){
    if(!data.before.total)return '';
    var n=data.before.total;
    return span==='w'?L(['Previous 4 weeks: '+N(n)+(n===1?' answer.':' answers.'),'في الأسابيع الأربعة السابقة: '+A.arCount(n,['إجابة واحدة','إجابتان','إجابات','إجابة'])+'.']):L(['Previous week: '+N(n)+(n===1?' answer.':' answers.'),'في الأسبوع السابق: '+A.arCount(n,['إجابة واحدة','إجابتان','إجابات','إجابة'])+'.']);
  }
  function view(pid,isParent){
    var rich=isParent||A.stage(A.profile(pid))>=3, ch=rich?Chart.choice(pid):{}, span=SPAN.filter(function(x){return x[0]===ch.span;})[0]||SPAN[0];
    var data=Chart.answers(pid,span[0],ch.subject||'');
    if(ch.subject&&data.rooms.indexOf(ch.subject)<0){ch.subject='';data=Chart.answers(pid,span[0],'');}
    return {rich:rich,span:span,subject:ch.subject||'',data:data};
  }
  function weekInner(pid,isParent){
    var v=view(pid,isParent), data=v.data, all=data.all, canOpen=!isParent&&pid===A.S.cur, active=data.cols.filter(function(d){return d.total;}).length;
    var title=isParent?L(['Practice answers','إجابات التدريب']):v.rich?L(['Practice log','سجل التدريب']):L(['My practice','تدريبي']), any=active||data.rooms.length;
    var unit=v.span[0]==='d'?L([N(active)+' of 7 days',N(active)+' من ٧ أيام']):v.span[0]==='w'?L([N(active)+' of 4 weeks',N(active)+' من ٤ أسابيع']):'';
    var pick=v.rich&&any?'<div class="ch-pick"><div class="ch-lens" role="group" aria-label="'+esc(L(['Time range','المدة']))+'">'+SPAN.map(function(x){return '<button type="button" data-a="practice-span" data-v="'+x[0]+'" aria-pressed="'+(x===v.span)+'">'+esc(L(x[1]))+'</button>';}).join('')+'</div>'+
      (data.rooms.length>1?'<select class="input ch-sel" data-chart-subject aria-label="'+esc(L(['Subject','المادة']))+'"><option value="">'+esc(L(['All subjects','كل المواد']))+'</option>'+data.rooms.map(function(r){return '<option value="'+r+'"'+(r===v.subject?' selected':'')+'>'+esc(L(C.rooms[r].name))+'</option>';}).join('')+'</select>':'')+'</div>':'';
    var foot=active
      ? detail(all,Chart.answerText(all),canOpen,isParent,pid,v.rich?was(data,v.span[0]):'')
      : '<strong>'+esc(any?L(['No answers in this period','لا إجابات في هذه المدة']):L(['No practice yet','لا توجد محاولات مسجّلة بعد']))+'</strong><div class="week-zero-cta">'+(any?'<small>'+esc(L(['Try a different time or subject above.','جرّب مدة أو مادة أخرى أعلاه.']))+'</small>':canOpen?'<a class="btn sm pri" href="#/home">'+esc(L(['Start today’s session','ابدأ جلسة اليوم']))+'</a>':'<small>'+esc(L(['The chart starts with the first practice answer.','تمتلئ الأعمدة فور تسجيل أول إجابة تدريبية.']))+'</small>')+'</div>';
    return '<div class="week-body"><div class="week-info"><h2>'+esc(title)+(unit?'<small>'+esc(unit)+'</small>':'')+'</h2>'+
      '<button type="button" data-a="practice-day" data-i="-1" aria-pressed="true">'+esc(L(v.span[2]))+'</button></div>'+pick+Chart.answerColumns(data,'practice-day')+'</div>'+
      '<div class="week-detail" aria-live="polite" aria-atomic="true">'+foot+'</div>';
  }
  A.practiceWeek=function(pid,opts){
    var isParent=!!(opts&&opts.parent);
    return '<section class="week-panel ch-w'+(isParent?'':' night')+Chart.fresh('w'+pid)+'" data-profile="'+esc(pid)+'" data-p="'+esc(pid)+'" data-parent="'+(isParent?'1':'0')+'">'+weekInner(pid,isParent)+'</section>';
  };
  function mayRead(host){var pid=host&&host.dataset.profile;return A.profile(pid)&&(pid===A.S.cur||A.grownOpen())?pid:null;}
  function again(host,pid,sel){
    host.classList.remove('ch-in');host.innerHTML=weekInner(pid,host.dataset.parent==='1');
    var b=host.querySelector(sel);if(b)b.focus({preventScroll:true});
  }
  A.acts['practice-span']=function(b){var host=b.closest('.week-panel'),pid=mayRead(host);if(!pid)return;Chart.choose(pid,'span',b.dataset.v);again(host,pid,'[data-a="practice-span"][data-v="'+b.dataset.v+'"]');};
  document.addEventListener('change',function(e){
    var s=e.target;if(!s||!s.matches||!s.matches('[data-chart-subject]'))return;
    var host=s.closest('.week-panel'),pid=mayRead(host);if(!pid)return;
    Chart.choose(pid,'subject',s.value);again(host,pid,'.ch-pick .pk,.ch-pick select');
  });
  A.acts['practice-day']=function(b){
    var host=b.closest('.week-panel'), pid=mayRead(host);if(!pid)return;
    var isParent=host.dataset.parent==='1', v=view(pid,isParent), i=Number(b.dataset.i), bucket=i===-1?v.data.all:v.data.cols[i];if(!bucket)return;
    var canOpen=!isParent&&pid===A.S.cur;
    host.querySelectorAll('.week-info button,.week-plot button').forEach(function(t){t.setAttribute('aria-pressed',String(t===b));});
    var det=host.querySelector('.week-detail');
    det.innerHTML=detail(bucket,(i<0?'':bucket.long+' · ')+Chart.answerText(bucket),canOpen,isParent,pid,i<0&&v.rich?was(v.data,v.span[0]):'');
    det.classList.remove('wd-swap');void det.offsetWidth;det.classList.add('wd-swap');
  };
})();
