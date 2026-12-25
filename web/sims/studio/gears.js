/* Spur gears. One pitch is 2π × 2.35, so pitch circles meet for every pair.
   The profile uses sampled involute flanks and a simplified clearance fillet. */
Studio.modules.gears=function(view,tools,update,api){
  const {sin,cos,PI,acos,tan}=Math, tau=2*PI;
  const label=(en,ar)=>A.esc(A.L([en,ar]));
  const circle=(r,fill,stroke='none',w=1)=>'<circle r="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'"/>';
  const gradients=[
    ['brass','#995326','#ffdf8a','#c98539','#ffe5a3','#92501c'],
    ['steel','#445f70','#dae8e9','#728b98','#c4d6dc','#526c7a'],
    ['jade','#1e6a68','#a1f6da','#458f87','#9ce4ca','#266560'],
    ['shaft','#596879','#f2f4e6','#96a9ae','#e4efe9','#52656a']
  ].map(([id,...colors])=>'<linearGradient id="mill-'+id+'" x2="70%" y2="100%">'+colors.map((c,i)=>'<stop offset="'+i/4+'" stop-color="'+c+'"/>').join('')+'</linearGradient>').join('');
  function profile(n){
    const r=n*2.35,base=r*cos(PI/9),root=r-5.85,tip=r+4.7;
    const point=(radius,frac)=>[(radius*cos(tau*frac/n)).toFixed(2),(radius*sin(tau*frac/n)).toFixed(2)].join(' ');
    const side=[];
    for(let j=0;j<=6;j++){
      const d=Math.max(base,root+.55)+(tip-Math.max(base,root+.55))*j/6,theta=acos(Math.min(1,base/d));
      side.push([d,.25+(tan(PI/9)-PI/9-tan(theta)+theta)*n/tau]);
    }
    const back=side.slice().reverse();
    let path='M'+point(root,-.5);
    for(let j=0;j<n;j++){
      path+=' L'+point(root,j-.405)+' Q'+point(root,j-side[0][1])+' '+point(root+.55,j-side[0][1]);
      for(const [d,a] of side)path+=' L'+point(d,j-a);
      path+=' L'+point(tip,j);
      for(const [d,a] of back)path+=' L'+point(d,j+a);
      path+=' L'+point(root+.55,j+side[0][1])+' Q'+point(root,j+side[0][1])+' '+point(root,j+.405);
    }
    return path+'Z';
  }
  function wheel(x,n,metal){
    const r=n*2.35,coat='url(#mill-'+metal+')',rim=r-8,hub=7+r*.1;
    let spokes='',ticks='';
    const count=n<18?5:n<30?6:8;
    for(let i=0;i<count;i++){
      const h=(rim+hub)/2,cut=Math.min((rim-hub)*.34,h*sin(PI/count)*.71);
      spokes+='<g transform="rotate('+i*360/count+') translate('+h+' 0)">'+circle(cut+.95,'#28414b','#ffffff8a',.65)+
        circle(cut,'#0a1a24','#132a36',.8)+'<path d="M-'+cut+' 0a'+cut+' '+cut+' 0 0 1 '+2*cut+' 0" fill="#030c15"/></g>';
    }
    for(let j=0;j<n;j++)ticks+='<path transform="rotate('+360*j/n+')" d="M'+(rim-2)+' 0h'+(j%3?1.8:3.5)+'" stroke="#132328" opacity=".65" stroke-width=".65"/>';
    const path=profile(n);
    return '<g transform="translate('+x+' 0)"><g data-wheel="'+metal+'">'+
      '<path d="'+path+'" transform="translate(0 2.5)" fill="#030d12" stroke="#030d12" stroke-width="1.2"/>'+
      '<path d="'+path+'" fill="'+coat+'" stroke="#fff5cb" stroke-width=".45"/>'+
      circle(rim,'none','#28343a',.8)+circle(rim-1,'none','#fff4ce',.5)+ticks+spokes+
      circle(hub,coat,'#192d36',1.1)+circle(hub-1.8,'none','#fffce1',.5)+
      '<path d="M0 -'+(r-12)+'v-11" stroke="#0a2a35" stroke-width="4"/><path d="M0 -'+(r-12)+'v-11" stroke="white" stroke-width="2.4" stroke-linecap="round"/>'+
      circle(6.2,'#142933')+circle(4.8,'url(#mill-shaft)')+'<path d="M-2.5 -1.4L0 -2.9 2.5 -1.4V1.4L0 2.9 -2.5 1.4Z" fill="#192b37"/></g></g>';
  }
  let last='',wheels,values,phase=0,direction=1,frame=0,time;
  view.classList.add('st-machine');
  tools.innerHTML='<button data-run></button><button data-step>'+label('One tooth','سنّ واحدة')+'</button><button data-reverse aria-pressed="false">'+label('Reverse','عكس الدوران')+'</button>';
  const run=tools.querySelector('[data-run]');
  function draw(){
    const [a,b,,idler,offset]=values,angle=phase+offset;
    const angles=[angle,...(idler?[180/12-angle*a/12]:[]),(idler?1:-1)*angle*a/b+(idler?0:180/b)];
    wheels.forEach((el,j)=>el.setAttribute('transform','rotate('+angles[j]+')'));
  }
  function paint(v){
    const [a,b,,idler]=v,key=[a,b,idler,direction].join('/');
    values=v.slice();
    if(key!==last){
      const l=-(b+12*idler)*2.35,r=(a+12*idler)*2.35,k=Math.min(214/((a+b+12*idler)*2.35+7),111/(Math.max(a,b)*2.35+7));
      const badge=(x,n,sign,ink)=>'<g transform="translate('+x+' 270)"><rect x="-34" y="-16" width="68" height="30" rx="15" fill="#0e1f2a" stroke="'+ink+'"/><text text-anchor="middle" y="6" style="fill:'+ink+';font-size:18px">'+A.num(String(n))+(sign>0?' ↻':' ↺')+'</text></g>';
      view.innerHTML='<svg viewBox="0 0 480 300" role="img" aria-label="'+label('Brass driver and steel output. White lines mark the rotation.','قائد نحاسي وتابع فولاذي. تشير الخطوط البيضاء إلى الدوران.')+'"><defs>'+gradients+
        '<pattern id="mill-grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#aadcea" opacity=".14"/></pattern></defs>'+
        '<rect width="480" height="300" fill="url(#mill-grid)"/><path d="M12 128H468" stroke="#85c9d7" opacity=".5" stroke-dasharray="8 4 2 4"/>'+
        '<g transform="translate(240 128) scale('+k+')">'+wheel(l,a,'brass')+(idler?wheel(l+(a+12)*2.35,12,'jade'):'')+wheel(r,b,'steel')+'</g>'+
        badge(240+l*k,a,direction,'#ffda87')+badge(240+r*k,b,direction*(idler?1:-1),'#d5e6ee')+'</svg>';
      wheels=view.querySelectorAll('[data-wheel]');last=key;
    }
    draw();
  }
  function pause(){
    cancelAnimationFrame(frame);frame=0;time=null;
    run.innerHTML=label('▶ Run','▶ تشغيل');
  }
  function advance(now){
    if(!api.active()||document.hidden||!view.isConnected){pause();return;}
    if(time!=null)phase+=direction*(now-time)*values[2]*.006;
    time=now;draw();frame=requestAnimationFrame(advance);
  }
  pause();
  run.onclick=()=>{
    if(frame){pause();return;}
    run.innerHTML=label('Ⅱ Pause','Ⅱ إيقاف مؤقت');frame=requestAnimationFrame(advance);
  };
  tools.querySelector('[data-step]').onclick=()=>{pause();phase+=direction*360/values[0];draw();};
  tools.querySelector('[data-reverse]').onclick=e=>{direction*=-1;e.currentTarget.setAttribute('aria-pressed',String(direction<0));paint(values);};
  document.addEventListener('visibilitychange',pause);
  return {paint,stop(){pause();document.removeEventListener('visibilitychange',pause);}};
};
