/* Trials and checks are separate from the key ledger. No network calls or shared lesson RNG. */
Studio.modules.shell=function(host,context){
  'use strict';
  const {skill,id,pid,active,teacher,stage}=context, {L,esc}=A;
  const $=sel=>host.querySelector(sel);
  const t=(en,ar)=>esc(L([en,ar]));
  const value=x=>esc(Array.isArray(x)?L(x):String(x));
  const num=n=>A.num(String(Math.round(n*100)/100));
  const record=(fields)=>{
    if(!active()||teacher)return;
    const d=A.D(pid);
    d.investigations=(Array.isArray(d.investigations)?d.investigations:[]).concat({
      id:A.Sync.id(),v:1,t:A.now().getTime(),skill,model:id,...fields
    }).slice(-120);
    A.saveNow();
  };
  const model=(Studio.modules.tree && id==='tree'?Studio.modules.tree:
    ['root','parse','logic','evidence','source'].includes(id)?Studio.modules.language:Studio.modules.models)
    ({...context,t,value,num});
  host.dataset.studio=id;
  if(id==='parse'||id==='root')host.style.setProperty('--folio','url("sims/studio/qalam.webp")');
  const chapters=model.chapters||[model];
  const byChapter=n=>chapters.find((d,k)=>(d.number??k)===n);
  const states=new Map();
  function control([name,min,max,step,start,options],j){
    const input='<input dir="ltr" type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+inputs[j]+'" data-control="'+j+'"';
    if(!options)return '<label><span>'+value(name)+' <output></output></span>'+input+'></label>';
    return '<fieldset><legend>'+value(name)+'</legend>'+input+' hidden><div class="st-options">'+
      options.map((o,k)=>'<button type="button" data-set="'+j+'" data-option="'+(min+k*step)+'">'+(id==='root'&&j===0?value(o).split(' ').map(c=>'<span lang="ar">'+c+'</span>').join(''):value(o))+'</button>').join('')+'</div></fieldset>';
  }
  function jump(i){
    if(i<0||i>=chapters.length)return;
    states.set(chapter,{inputs,trials,attempt,help});
    reset(i,states.get(i));
    requestAnimationFrame(()=>{if(active())($('.st-nav .pk')||$('.st-chapters')).focus({preventScroll:true});});
    host.closest('.sheet-b').scrollTop=0;
  }
  let chapter=model.start||0, stop, help=false, current, trials=[], attempt, inputs, def;
  function release(){if(stop)stop(); stop=null;}
  function reset(i,snapshot){
    release();
    chapter=i; def=chapters[i]; inputs=def.controls.map(c=>c[4]); trials=[]; attempt=0; help=false;
    if(snapshot)({inputs,trials,attempt,help}=snapshot);
    const number=def.number??i;
    host.innerHTML=(teacher?'<div class="st-tag">'+t('Teacher rehearsal · progress stays unchanged','تدريب المعلّم · لا يتغيّر سجلّ التقدّم')+'</div>':'')+
      (chapters.length>1?'<div class="st-nav"><button data-prev aria-label="'+t('Previous chapter','الفصل السابق')+'" '+(!i?'disabled':'')+'>'+A.icon('back',19)+'</button><select class="st-chapters"  aria-label="'+t('Chapter','الفصل')+'">'+chapters.map((c,j)=>'<option value="'+j+'" '+(i===j?'selected':'')+'>'+num(j+1)+' · '+value(c.name)+'</option>').join('')+'</select><button data-next aria-label="'+t('Next chapter','الفصل التالي')+'" '+(i+1===chapters.length?'disabled':'')+'>'+A.icon('next',19)+'</button></div><div class="st-progress" aria-hidden="true"><i style="width:'+100*(i+1)/chapters.length+'%"></i></div>':'')+
      '<h3>'+value(def.question)+'</h3><div class="st-grid"><section><div class="st-visual"></div><div class="st-reading" aria-live="polite"></div><div class="st-tools"></div></section><section><div class="st-inputs">'+def.controls.map(control).join('')+
      '</div><div class="st-mentor"></div><div class="st-actions">'+(inputs.length?'<button data-save>'+t('Record trial','سجّل التجربة')+'</button>':'')+
      '<button data-hint>'+t('Give me a clue','أعطني تلميحًا')+'</button><button data-reset>'+t('Reset','إعادة')+'</button></div><div class="st-clue" role="status"></div><div class="st-trials"></div></section></div>'+
      '<div class="st-check"></div><details class="st-log"><summary>'+t('Notebook','دفتر التجارب')+'</summary><div></div></details>'+
      (i+1<chapters.length?'<button class="btn pri" data-forward>'+t('Next chapter','الفصل التالي')+'</button>':'');
    if($('.st-chapters')){
      $('.st-chapters').onchange=e=>jump(+e.target.value);
      $('[data-prev]').onclick=()=>jump(i-1);
      $('[data-next]').onclick=()=>jump(i+1);
    }
    if($('[data-forward]'))$('[data-forward]').onclick=()=>jump(i+1);
    const view=$('.st-visual');
    const renderer=def.mount&&def.mount(view,$('.st-tools'),update,{
      go:n=>jump(chapters.indexOf(byChapter(n))),available:n=>!!byChapter(n),active,
      set(j,v){const el=$('[data-control="'+j+'"]');el.value=v;el.oninput();}
    });
    stop=renderer&&renderer.stop;
    function update(){
      current=def.read(...inputs);
      if(renderer)renderer.paint(inputs,current);
      else view.innerHTML=current.art;
      $('.st-reading').innerHTML=current.result;
      $('.st-mentor').innerHTML=current.why;
      host.querySelectorAll('[data-set]').forEach(b=>b.setAttribute('aria-pressed',String(inputs[b.dataset.set]===+b.dataset.option)));
      host.querySelectorAll('.st-inputs label').forEach(el=>{
        const slider=el.querySelector('input'),n=inputs[slider.dataset.control];
        el.querySelector('output').textContent=num(n);
        slider.style.setProperty('--portion',100*(n-slider.min)/(slider.max-slider.min)+'%');
      });
      if(!help)$('.st-clue').textContent='';
      if(help)$('.st-clue').innerHTML=current.hint||value(def.hint);
    }
    host.querySelectorAll('[data-control]').forEach(el=>el.oninput=()=>{inputs[+el.dataset.control]=+el.value;update();});
    host.querySelectorAll('[data-set]').forEach(b=>b.onclick=()=>{
      const el=$('[data-control="'+b.dataset.set+'"]');el.value=b.dataset.option;el.oninput();
    });
    $('[data-hint]').onclick=()=>{help=true;update();};
    $('[data-reset]').onclick=()=>{reset(i);$('[data-reset]').focus();};
    if($('[data-save]'))$('[data-save]').onclick=()=>{
      const last=trials[trials.length-1];
      if(last&&inputs.every((v,k)=>v===last.inputs[k])){$('.st-clue').innerHTML=t('Change a setting before the next trial.','غيّر أحد الإعدادات قبل التجربة التالية.');return;}
      const row={inputs:inputs.slice(),result:$('.st-reading').textContent};
      trials=trials.concat(row).slice(-2);
      showTrials();
      record({kind:'trial',chapter:number,help,...row});history();
    };
    function showTrials(){
      const changed=trials.length===2?trials[1].inputs.filter((v,k)=>v!==trials[0].inputs[k]).length:0;
      $('.st-trials').innerHTML=trials.map(x=>'<div>'+describe(x,def)+'</div>').join('')+
        (changed?'<p>'+ (changed===1?t('One setting changed. What did it affect?','تغيّر عامل واحد. ما أثره؟'):t('Several settings changed. Can you isolate just one?','تغيّر أكثر من عامل. هل يمكنك عزل عامل واحد؟'))+'</p>':'');
    }
    function describe(x,d){
      return x.inputs.map((n,j)=>value(d.controls[j][0])+' '+(d.controls[j][5]?value(d.controls[j][5][(n-d.controls[j][1])/d.controls[j][3]]??String(n)):num(n))).join(' · ')+' → <bdi>'+esc(x.result)+'</bdi>';
    }
    function history(){
      const rows=Studio.history(pid,skill).filter(r=>r.model===id).slice(-8).reverse();
      $('.st-log div').innerHTML=rows.map(r=>'<p>'+new Date(r.t).toLocaleDateString(A.ar()?'ar':'en')+' · '+
        (r.kind==='trial'&&byChapter(r.chapter)&&Array.isArray(r.inputs)&&r.inputs.length===byChapter(r.chapter).controls.length?
          describe(r,byChapter(r.chapter)):esc(r.result))+'</p>').join('')||t('Your recorded trials will appear here.','ستظهر تجاربك المسجّلة هنا.');
    }
    const check=$('.st-check');
    if(def.investigate){
      const [q,a]=def.investigate;
      const challenge=document.createElement('section');
      challenge.className='st-investigate';
      challenge.innerHTML='<h4>'+t('Design challenge','تحدّي التصميم')+'</h4><p>'+value(q)+'</p>'+
        '<details><summary>'+t('Compare your reasoning','قارن استدلالك')+'</summary><p>'+value(a)+'</p></details>';
      challenge.querySelector('details').ontoggle=e=>{if(e.target.open)help=true;};
      check.after(challenge);
    }
    function ask(){
      const past=Studio.history(pid,skill).filter(r=>r.kind==='check'&&r.chapter===number);
      const last=past[past.length-1], count=last&&Number.isSafeInteger(last.sequence)?last.sequence:past.length;
      const seed=teacher?++attempt:count+1;
      const task=def.test(seed);
      const options=task.options;
      let answered=false;
      check.innerHTML='<h4>'+t('Try a new example','جرّب مثالًا جديدًا')+'</h4><p>'+task.q+'</p>'+
        (options?'<div class="st-actions">'+options.map((o,k)=>'<button data-pick="'+k+'">'+value(o)+'</button>').join('')+'</div>':
        '<form><input required autocomplete="off" maxlength="22" inputmode="'+(task.fractions?'text':'decimal')+'"  aria-label="'+t('Your prediction','توقّعك')+'"><button>'+t('Check','تحقّق')+'</button></form>')+
        '<div role="status" class="st-result"></div>';
      function submit(answer){
        if(!active()||answered)return;
        let n=String(answer).replace(/[٠-٩]/g,x=>String(x.charCodeAt(0)-1632)).replace(/[٫,]/g,'.').replace(/−/g,'-').trim();
        const fraction=task.fractions&&n.match(/^(-?\d+)\s*\/\s*(\d+)$/);
        if(fraction&&Number(fraction[2]))n=String(Number(fraction[1])/Number(fraction[2]));
        if(!task.letters&&!/^-?(\d+\.?\d*|\.\d+)$/.test(n)){$('.st-result').innerHTML=t('Enter a number.','أدخل عددًا.');return;}
        answered=true;
        const right=task.letters?n===task.letters:Math.abs(+n-task.a)<(task.tolerance||0.00001);
        const helped=help||!!$('.st-investigate details[open]')||past.some(r=>r.variant===task.key);
        const result=(right?L(['Correct','صحيح']):L(['Revisit','راجِع']))+' · '+(options?L(options[+n]):n);
        record({kind:'check',chapter:number,sequence:seed,variant:task.key,help:helped,result,right,answer:task.letters?n:+n});
        check.querySelectorAll('button,input').forEach(b=>b.disabled=true);
        $('.st-result').innerHTML='<strong>'+esc(result)+'</strong> · '+(!right&&task.diagnose&&task.diagnose(+n)?task.diagnose(+n)+' ':'')+task.why+
          (task.repeat?'<br><button data-new>'+t('Another example','مثال آخر')+'</button>':'');
        if($('[data-new]'))$('[data-new]').onclick=()=>{ask();check.querySelector('input,button').focus();};
        history();
      }
      if(task.letters){
        const form=check.querySelector('form'), field=form.querySelector('input');
        field.readOnly=true; field.dir='rtl';field.style.direction='rtl';
        const row=document.createElement('div');row.className='st-actions';row.dir='rtl';
        form.before(row);
        const letters=[...new Set((task.letters+'وم').split(''))].sort();
        for(const ch of letters.concat('⌫')){
          const b=document.createElement('button');b.textContent=ch;
          if(ch==='⌫')b.setAttribute('aria-label',L(['Remove last letter','امسح الحرف الأخير']));
          b.onclick=()=>{field.value=ch==='⌫'?field.value.slice(0,-1):(field.value+ch).slice(0,3);};
          row.appendChild(b);
        }
        form.onsubmit=e=>{e.preventDefault();if(field.value.length===3)submit(field.value);else $('.st-result').innerHTML=t('Choose three letters in order.','اختر ثلاثة أحرف بالترتيب.');};
      }else if(options)check.querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>submit(+b.dataset.pick));
      else check.querySelector('form').onsubmit=e=>{e.preventDefault();submit(check.querySelector('input').value);};
    }
    update();showTrials();history();ask();
  }
  reset(chapter);
  return release;
};
