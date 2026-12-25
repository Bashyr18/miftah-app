/* Chemistry and biology on the bench. Every model draws from laws.js and shares the materials of kit.js. */
'use strict';

/* ---------- chemistry ---------- */
S.particles={t:['How does heating change the way particles move?','كيف يغيّر التسخين حركة الجسيمات؟'],go:function(){
  var v=canvas(340,null,410),T=20,P=[],rn=seeded(17),by=v.H-56;
  var cols=7,rows=7;
  for(var i=0;i<cols*rows;i++)P.push({r:Math.floor(i/cols),c:i%cols,x:.15+(i%cols)/cols*.7,y:.52+Math.floor(i/cols)/rows*.44,vx:(rn()-.5)*2,vy:(rn()-.5)*2});
  function set(){var st=T<0?0:T<100?1:2;measure({temperature:[T,.2,.5],energy:[Math.max(.01,(T+273.15)/293.15),.01,.01]});ST.read=function(k){return k==='@state'?st:undefined}}
  function draw(t,dt){
    room(v,by);var g=v.g,W=v.W,st=T<0?0:T<100?1:2,tw=WIDE?290:218,th=by-70,tx=WIDE?W*.26:W*.2,ty=by-th-18;
    /* laboratory stand & burner or ice bath under the beaker */
    shade(g,tx+tw/2,by+6,tw*.55,9,.4);
    if(T>25){var h0=clamp((T-25)/135,0,1);block(g,tx+tw*.25,by-18,tw*.5,18,'iron',{d:8});glow(g,tx+tw/2,by-24,22+h0*34,'255,150,55',.35+h0*.55);var fh=14+h0*24;g.fillStyle='rgba(255,196,86,.9)';g.beginPath();g.moveTo(tx+tw/2,by-18);g.quadraticCurveTo(tx+tw/2+10,by-18-fh*.4,tx+tw/2,by-18-fh);g.quadraticCurveTo(tx+tw/2-10,by-18-fh*.4,tx+tw/2,by-18);g.fill()}
    else if(T<0){block(g,tx-8,by-24,tw+16,24,'blue',{d:8});tag(g,L(['ice bath','حمام ثلج']),tx+tw/2,by-10,{W:W,c:'#fff'})}
    else block(g,tx+tw*.2,by-16,tw*.6,16,'iron',{d:8});
    var gx=tx+10,gy=ty+16,gw=tw-20,gh=th-26,sp=st===0?0:.18+Math.sqrt(Math.max(10,T+273.15)/293)*.75;
    vessel(g,tx,ty,tw,th,{level:st===2?0:st===1?.56:0,c:'rgba(96,170,210,',a:.18,a2:.32,r:12,inside:function(){
      var dx=gw/(cols+1),dy=(gh*.48)/(rows+1);
      P.forEach(function(p){
        if(st===0){var j=(1+(T+50)/22)*1.1,hx=gx+dx*(p.c+1),hy=gy+gh*.5+dy*(p.r+1);p.px=hx+(Math.sin(t*14+p.r*3+p.c)*j);p.py=hy+(Math.cos(t*13+p.c*5+p.r)*j)}
        else{
          p.vx+=(Math.sin(t*7+p.r*11)-.0)*(0);p.vx+=(rn()-.5)*.9*dt*20;p.vy+=(rn()-.5)*.9*dt*20+(st===1?1.8*dt:0);
          var q=Math.hypot(p.vx,p.vy)||1;p.vx=p.vx/q*sp;p.vy=p.vy/q*sp;
          p.x+=p.vx*dt;p.y+=p.vy*dt;
          var topY=st===1?.48:.06;
          if(p.x<.06){p.x=.06;p.vx=Math.abs(p.vx)}if(p.x>.94){p.x=.94;p.vx=-Math.abs(p.vx)}
          if(p.y<topY){p.y=topY;p.vy=Math.abs(p.vy)}if(p.y>.94){p.y=.94;p.vy=-Math.abs(p.vy)}
          p.px=gx+p.x*gw;p.py=gy+p.y*gh;
        }
        ball(g,p.px,p.py,st===0?7.2:6.5,st===0?'blue':st===1?'teal':'red');
      });
    }});
    /* glass thermometer on the right */
    var mx=tx+tw+44,my=ty+14,mh=th-10;
    rounded(g,mx-6,my,12,mh,6,'rgba(240,248,250,.85)','rgba(70,95,105,.7)',1.5);
    var lv=clamp((T+40)/200,0,1)*(mh-28);
    rounded(g,mx-2.2,my+mh-14-lv,4.4,lv+8,2,'#c8432f');ball(g,mx,my+mh-6,7,'red');
    [0,100].forEach(function(mk){var y=my+mh-14-(mk+40)/200*(mh-28);line(g,mx+7,y,mx+14,y,T2,1.5);text(g,NU(mk,'°C'),mx+18,y+4,T2,11,'left')});
    var bx=WIDE?W-176:W-132,bw=WIDE?150:114;
    lcd(g,bx,34,bw,50,String(T),'°C',{t:L(['thermometer','ميزان الحرارة'])});
    var stName=[['solid (ice)','صلب (جليد)'],['liquid (water)','سائل (ماء)'],['gas (steam)','غاز (بخار)']][st];
    tag(g,L(stName),bx+bw/2,116,{W:W,c:st===0?C4:st===1?C2:C3});
    outs([[['temperature','الحرارة'],T,'','°C'],[['state of water','حالة الماء'],L(stName)],[['relative speed','السرعة النسبية'],f2(Math.sqrt((T+273.15)/293.15))+' ×']]);
  }
  slider(['temperature','الحرارة'],-40,160,T,1,function(n){T=n;set()},function(x){return NU(minus(x),'°C')});set();run(draw)}};

S.titration={t:['Where does the pH jump when alkali meets acid?','أين يقفز الرقم الهيدروجيني حين يلتقي القلوي بالحمض؟'],go:function(){
  var v=canvas(340,draw,420),vol=0,weak=0;
  function phAt(x){return LAW.ph(.1,25,.1,x,weak?1.8e-5:null)}
  function indCol(p){return p<4.5?'rgba(214,68,54,':p<6.4?'rgba(232,146,56,':p<7.6?'rgba(74,168,94,':p<9.5?'rgba(56,144,186,':'rgba(78,76,176,'}
  function draw(){
    var g=v.g,W=v.W,H=v.H,by=H-52,p=phAt(vol);
    room(v,by);
    /* left: burette on a steel stand over a conical beaker */
    var fx=WIDE?128:92,fw=WIDE?112:88,fh=82,fy=by-fh-6;
    stand(g,fx-fw*.65,16,by,-1);rod(g,fx-fw*.65,56,fx,56,6,'steel');
    /* burette tube */
    var bt=24,bh=fy-bt-24;
    vessel(g,fx-10,bt,20,bh,{level:clamp(1-vol/50,.04,1),c:'rgba(145,198,225,',a:.3,a2:.55,r:4,e:3});
    for(var i=0;i<=5;i++)line(g,fx-9,bt+8+i*(bh-16)/5,fx-(i%5?2:0),bt+8+i*(bh-16)/5,'#39434a',1);
    rounded(g,fx-14,bt+bh-2,28,7,3,across(g,fx-14,0,fx+14,0,MAT.brass));
    if(vol>0&&vol<50)ball(g,fx,bt+bh+12,3.2,'teal');
    shade(g,fx,by+4,fw*.55,8,.4);
    vessel(g,fx-fw/2,fy,fw,fh,{level:.32+vol/50*.45,c:indCol(p),a:.48,a2:.74,r:16});
    /* right: pH titration curve on squared paper */
    var gx=WIDE?240:182,gw=W-gx-18,gh=by-34;
    rounded(g,gx-10,14,gw+20,gh+28,8,PAPER,DARK?'rgba(255,255,255,.15)':'rgba(70,40,10,.22)');
    var ax=axes(v,0,50,0,14,{keep:1,b:{x:gx+26,y:26,w:gw-36,h:gh-26},x:['alkali (mL)','القلوي (مل)'],y:['pH','pH'],xup:22});
    ax.plot(phAt,C2,2.8);
    line(g,ax.X(0),ax.Y(7),ax.X(50),ax.Y(7),DARK?'rgba(255,240,210,.22)':'rgba(60,40,10,.22)',1.2);
    pin(g,ax.X(vol),ax.Y(p),'red',7);
    lcd(g,fx-fw/2+6,by-fh-44,fw-12,34,p.toFixed(2),'pH');
    var ind=p<6.5?['red: acid','أحمر: حمض']:p>7.5?['blue: alkali','أزرق: قلوي']:['green: neutral','أخضر: متعادل'];
    outs([[['alkali added','القلوي المضاف'],f1(vol),'','mL'],['pH',p.toFixed(2)],[['indicator','الكاشف'],L(ind)]]);
    measure({pH:[p,.04,.01]});
  }
  slider(['add alkali','أضف القلوي'],0,50,vol,.5,function(n){vol=n;draw()},function(x){return NU(f1(x),'mL')});
  radio([['Strong acid (HCl)','حمض قوي'],['Weak acid (ethanoic)','حمض ضعيف']],function(i){weak=i;draw()});draw()}};

S.rate={t:['What makes a reaction faster: more particles, or more heat?','كيف يغيّر عدد الجسيمات والحرارة سرعة التفاعل؟'],go:function(){
  var v=canvas(330,null,400),Nn=30,T=5,P=[],rn=seeded(29),flashes=[],by=v.H-56;
  function make(){P=[];for(var i=0;i<Nn;i++)P.push({x:rn(),y:rn(),a:rn()*6.283,k:i%2})}
  function trueRate(){if(T<3)return 0;var K=273.15+T*12;return Math.round(Nn*Nn/900*36*LAW.boltz(18000,K)/LAW.boltz(18000,333.15))}
  function set(){measure({rate:[trueRate(),'poisson',1]})}
  function draw(t,dt){
    room(v,by);var g=v.g,W=v.W,vx=24,vy=20,vw=WIDE?W*.62:W*.6,vh=by-38;
    shade(g,vx+vw/2,by+5,vw*.5,8,.38);
    vessel(g,vx,vy,vw,vh,{level:0,r:14,inside:function(){
      var sp=(.18+T*.12)*dt;
      for(var i=0;i<P.length;i++){var p=P[i];p.x+=Math.cos(p.a)*sp;p.y+=Math.sin(p.a)*sp;if(p.x<.04||p.x>.96){p.a=PI-p.a;p.x=clamp(p.x,.04,.96)}if(p.y<.06||p.y>.94){p.a=-p.a;p.y=clamp(p.y,.06,.94)}}
      if(T>=3)for(i=0;i<P.length;i++)for(var j=i+1;j<P.length;j++){
        if(P[i].k===P[j].k)continue;
        var dx=(P[i].x-P[j].x)*vw,dy=(P[i].y-P[j].y)*vh;
        if(dx*dx+dy*dy<130){flashes.push({x:vx+(P[i].x+P[j].x)*vw/2,y:vy+(P[i].y+P[j].y)*vh/2,a:1});P[i].a=rn()*6.283;P[j].a=rn()*6.283}
      }
      flashes=flashes.filter(function(f){f.a-=dt*3;if(f.a>0)glow(g,f.x,f.y,18,'255,216,120',f.a*.9);return f.a>0});
      P.forEach(function(p){ball(g,vx+p.x*vw,vy+p.y*vh,5.5,p.k?'teal':'red')});
    }});
    var rx=vx+vw+26,rw=W-rx-18,rt=trueRate();
    lcd(g,rx,26,rw,52,String(rt),'/s',{t:L(['effective collisions','تصادمات فعّالة'])});
    dial(g,rx+rw/2,162,Math.min(48,rw*.44),rt,120,'/s');
    if(T<3)tag(g,L(['Too cool to react','أبرد من طاقة التفاعل']),vx+vw/2,vy+vh/2,{W:W});
    outs([[['collisions per second','تصادمات في الثانية'],rt,'','/s'],[['particles','الجسيمات'],Nn],[['temperature level','مستوى الحرارة'],T]]);
  }
  slider(['particles','الجسيمات'],6,80,Nn,2,function(n){Nn=n;make();set()});
  slider(['temperature','الحرارة'],1,10,T,1,function(n){T=n;set()});make();set();run(draw)}};

S.atom={t:['Add protons and electrons. Which element have you built?','أضف البروتونات والإلكترونات: أي عنصر بنيت؟'],go:function(){
  var v=canvas(340,null,410),Z=3;
  function set(){var sh=LAW.shells(Z),outer=sh[sh.length-1]||0;measure({outer:[outer,0,1],shells:[sh.length,0,1]})}
  function draw(t){
    var g=v.g,W=v.W,H=v.H,cx=W*(WIDE?.42:.5),cy=H*.5,el=LAW.EL[Z-1],sh=LAW.shells(Z),outer=sh[sh.length-1]||0;
    backdrop(v,'atom',function(b){var a=b.createRadialGradient(cx,cy,10,cx,cy,W*.7);a.addColorStop(0,DARK?'#1d2f3a':'#f6eedb');a.addColorStop(1,DARK?'#0b141a':'#e3d3b4');b.fillStyle=a;b.fillRect(0,0,W,H)});
    sh.forEach(function(n,k){
      var R=38+k*(WIDE?34:28);
      g.strokeStyle=DARK?'rgba(140,226,204,.28)':'rgba(25,90,92,.28)';g.lineWidth=1.6;g.beginPath();g.arc(cx,cy,R,0,7);g.stroke();
      for(var i=0;i<n;i++){var a=i/n*2*PI+(CALM?0:t*(.55-k*.09));glow(g,cx+Math.cos(a)*R,cy+Math.sin(a)*R,12,'140,226,204',.45);ball(g,cx+Math.cos(a)*R,cy+Math.sin(a)*R,5.2,'teal')}
    });
    /* nucleus cluster */
    var nucR=12+Math.sqrt(Z)*3;glow(g,cx,cy,nucR*2.1,'232,120,86',.35);
    var rn=seeded(Z*31);for(var j=0;j<Math.min(20,Z+el[3]);j++){var r=Math.sqrt(rn())*(nucR-5),an=rn()*6.283;ball(g,cx+Math.cos(an)*r,cy+Math.sin(an)*r,4.6,j<Z?'red':'steel')}
    if(WIDE){
      var px=W-176;block(g,px,32,148,156,'ivory',{d:8});
      text(g,String(Z),px+22,60,'#5b2f16',18,'left',700);
      text(g,el[0],px+74,116,'#1b2a30',46,'center',800);
      text(g,AR?el[2]:el[1],px+74,150,'#5b2f16',15,'center',700);
      text(g,sh.join(' · '),px+74,174,'#6d5a42',13,'center',600);
    } else tag(g,el[0]+' · '+(AR?el[2]:el[1]),cx,24,{W:W});
    var full=(Z===2||Z===10||Z===18);
    outs([[['element','العنصر'],el[0]+' ('+(AR?el[2]:el[1])+')'],[['protons','البروتونات'],Z],[['outer electrons','إلكترونات خارجية'],outer],[['shells','المدارات'],sh.length],[['stability','الاستقرار'],L(full?['full outer shell','مدار خارجي ممتلئ']:['reactive','تفاعلي'])]]);
  }
  slider(['protons','البروتونات'],1,20,Z,1,function(n){Z=n;set()});set();run(draw)}};

/* ---------- biology ---------- */
S.enzyme={t:['How do heat and acid change how fast an enzyme works?','كيف تغيّر الحرارة والرقم الهيدروجيني سرعة الإنزيم؟'],go:function(){
  var v=canvas(340,draw,410),T=25,ph=7;
  function draw(){
    var g=v.g,W=v.W,H=v.H,by=H-52,r=LAW.enzyme(T,ph),fold=LAW.folded(T);
    room(v,by);
    /* left: water bath beaker with test tube and active-site state */
    var bx=22,bw=WIDE?186:146,bh=by-56,by0=by-bh;
    shade(g,bx+bw/2,by+5,bw*.52,8,.38);
    var col=T>50?'rgba(224,118,86,':T<15?'rgba(104,168,224,':'rgba(110,188,200,';
    vessel(g,bx,by0,bw,bh,{level:.74,c:col,a:.32,a2:.52,r:14,inside:function(ly){
      var tx=bx+bw/2-18;
      vessel(g,tx,by0-18,36,bh-16,{level:.62,c:'rgba(240,210,130,',a:.42,a2:.65,r:16,e:4});
      /* bubbles proportional to reaction rate */
      var nb=Math.round(r*12),rn=seeded(Math.round(T*10+ph));
      for(var i=0;i<nb;i++)dot(g,tx+8+rn()*20,ly+10+rn()*(bh*.42),2.4+rn()*2.2,'rgba(255,255,255,.85)');
    }});
    tag(g,L(fold<.45?['Active site lost shape','فقد الموقع النشط شكله']:['Active site fits','الموقع النشط ملائم']),bx+bw/2,by0+bh+22,{W:W,c:fold<.45?C3:C2});
    /* right: exact Boltzmann enzyme curve on squared paper */
    var gx=bx+bw+24,gw=W-gx-16,gh=by-34;
    rounded(g,gx-8,14,gw+16,gh+26,8,PAPER,DARK?'rgba(255,255,255,.15)':'rgba(70,40,10,.22)');
    var ax=axes(v,0,80,0,110,{keep:1,b:{x:gx+28,y:26,w:gw-38,h:gh-26},x:['temperature (°C)','الحرارة (°م)'],y:['rate (%)','السرعة (٪)'],xup:22});
    ax.plot(function(x){return LAW.enzyme(x,ph)*100},C2,3);
    pin(g,ax.X(T),ax.Y(r*100),'red',7);
    outs([[['temperature','الحرارة'],T,'','°C'],[['pH','pH'],f1(ph)],[['reaction rate','سرعة التفاعل'],Math.round(r*100),'','%'],[['enzyme','الإنزيم'],L(fold<.45?['denatured','متلف']:['active','نشط'])]]);
    measure({rate:[r*100,r>.02?.8:0,1]});
  }
  slider(['temperature','الحرارة'],0,80,T,1,function(n){T=n;draw()},function(x){return NU(x,'°C')});
  slider(['pH','pH'],3,11,ph,.5,function(n){ph=n;draw()},function(x){return N(f1(x))});draw()}};

S.diffusion={t:['Remove the divider. Where do the particles settle?','أزل الحاجز. أين تستقر الجسيمات؟'],go:function(){
  var v=canvas(320,null,390),P=[],wall=true,by=v.H-56,rn=seeded(41),t0=0;
  function reset(){P=[];for(var i=0;i<120;i++)P.push({x:.04+rn()*.42,y:.08+rn()*.84});wall=true;t0=0;if(wb)wb.textContent=L(['Remove the wall','أزل الحاجز'])}
  function draw(t,dt){
    var g=v.g,W=v.W,tx=24,ty=22,tw=W-48,th=by-36,left=0;
    if(!wall)t0+=dt;ST.v.time=+t0.toFixed(1);
    room(v,by);shade(g,W/2,by+5,tw*.5,9,.38);
    vessel(g,tx,ty,tw,th,{level:.9,c:'rgba(116,184,210,',a:.16,a2:.28,r:12,inside:function(){
      var steps=CALM?18:1,sp=.036;
      for(var s=0;s<steps;s++)P.forEach(function(p){
        p.x+=(rn()-.5)*sp;p.y+=(rn()-.5)*sp;
        p.y=clamp(p.y,.06,.94);p.x=clamp(p.x,.03,.97);
        if(wall&&p.x>.485)p.x=.485;
      });
      P.forEach(function(p){if(p.x<.5)left++;ball(g,tx+p.x*tw,ty+p.y*th,4.3,'teal')});
      if(wall)block(g,tx+tw/2-4,ty-6,8,th+4,'brass',{d:4});
    }});
    tag(g,L(['left: ','يسار: '])+left,tx+tw*.25,by+24,{W:W});
    tag(g,L(['right: ','يمين: '])+(120-left),tx+tw*.75,by+24,{W:W});
    outs([[['left','يسار'],left],[['right','يمين'],120-left],[['difference','الفرق'],Math.abs(left-(120-left))]]);
    measure({right:[120-left,0,1],left:[left,0,1]});
  }
  var wb=btn(['Remove the wall','أزل الحاجز'],function(b){wall=!wall;b.textContent=L(wall?['Remove the wall','أزل الحاجز']:['Put it back','أعده'])},false,'pri');
  btn(['Reset','إعادة'],reset);reset();run(draw)}};

S.predator={t:['Why do sheep and wolves rise and fall in cycles?','لماذا يعلو عدد الغنم والذئاب ويهبط في دورات؟'],go:function(){
  var v=canvas(330,draw,400),a=1,b=.1,c=1.5,d=.075;
  function draw(){
    var r=LAW.prey(a,b,c,d,1200,.025,10,5),mx=Math.max(10,Math.max.apply(0,r.x.concat(r.y)))*1.12;
    var ax=axes(v,0,30,0,mx,{x:['time','الزمن'],y:['population','العدد']}),g=v.g;
    var plotArr=function(arr,col){g.save();g.beginPath();g.rect(ax.b.x,ax.b.y,ax.b.w,ax.b.h);g.clip();g.strokeStyle=col;g.lineWidth=3;g.beginPath();for(var i=0;i<arr.length;i+=2){var X=ax.X(i*.025),Y=ax.Y(arr[i]);i?g.lineTo(X,Y):g.moveTo(X,Y)}g.stroke();g.restore()};
    plotArr(r.x,C2);plotArr(r.y,C3);
    tag(g,L(['Prey (green)','الفريسة (أخضر)']),ax.b.x+90,ax.b.y+28,{W:v.W,c:C2});
    tag(g,L(['Predators (red)','المفترس (أحمر)']),ax.b.x+240,ax.b.y+28,{W:v.W,c:C3});
    var px=Math.round(Math.max.apply(0,r.x)),py=Math.round(Math.max.apply(0,r.y));
    outs([[['prey (green)','الفريسة'],L(['peak ','ذروة '])+px],[['predators (red)','المفترس'],L(['peak ','ذروة '])+py]]);
    measure({'prey peak':[px,0,1],'predator peak':[py,0,1]});
  }
  slider(['prey births','مواليد الفريسة'],.2,2,a,.1,function(n){a=n;draw()},function(x){return N(f1(x))});
  slider(['hunting','الصيد'],.02,.3,b,.01,function(n){b=n;draw()},function(x){return N(f2(x))});
  slider(['predator deaths','موت المفترس'],.3,3,c,.1,function(n){c=n;draw()},function(x){return N(f1(x))});draw()}};

S.punnett={t:['How do parents’ genes set the chances for their children?','كيف تحدد جينات الوالدين احتمالات الأبناء؟'],go:function(){
  var v=canvas(310,draw,370),P=['BB','Bb','bb'],a=0,b=1;
  function draw(){
    paper(v,{plain:1});var g=v.g,A=P[a],B=P[b],cr=LAW.cross(A,B),dom=Math.round((cr.BB+cr.Bb)*100),rec=Math.round(cr.bb*100);
    var s=WIDE?96:78,x0=v.W/2-s,y0=64;
    for(var i=0;i<2;i++){
      block(g,x0+i*s+s*.2,y0-42,s*.6,30,'gold',{d:5});text(g,A[i],x0+i*s+s/2,y0-21,'#3a2408',18,'center',800);
      block(g,x0-50,y0+i*s+s*.22,38,s*.56,'teal',{d:5});text(g,B[i],x0-31,y0+i*s+s/2+6,'#fff',18,'center',800);
      for(var j=0;j<2;j++){
        var o=(A[i]+B[j])==='bB'?'Bb':A[i]+B[j],isD=o.indexOf('B')>=0;
        rounded(g,x0+i*s+4,y0+j*s+4,s-8,s-8,12,isD?(DARK?'rgba(217,178,111,.26)':'rgba(184,136,52,.22)'):(DARK?'rgba(143,168,255,.22)':'rgba(53,82,181,.16)'),isD?C1:C4,2);
        text(g,o,x0+i*s+s/2,y0+j*s+s/2+8,T1,24,'center',800);
      }
    }
    var bx=x0-24,bw=s*2+48,by=y0+s*2+24;
    rounded(g,bx,by,bw,20,10,C4+'55');if(dom)rounded(g,bx,by,bw*dom/100,20,10,C1);
    text(g,L(['Dominant: ','السائد: '])+dom+'%   ·   '+L(['Recessive: ','المتنحي: '])+rec+'%',v.W/2,by+40,T1,13);
    outs([[['show dominant','يظهر السائد'],dom,'','%'],[['show recessive','يظهر المتنحي'],rec,'','%'],[['carriers (Bb)','حاملون (Bb)'],Math.round(cr.Bb*100),'','%']]);
    measure({dominant:[dom,0,1],recessive:[rec,0,1]});
  }
  slider(['parent 1: 0 BB, 1 Bb, 2 bb','الوالد ١'],0,2,a,1,function(n){a=n;draw()},function(x){return P[x]});
  slider(['parent 2: 0 BB, 1 Bb, 2 bb','الوالد ٢'],0,2,b,1,function(n){b=n;draw()},function(x){return P[x]});draw()}};

S.osmosis={t:['What happens to a potato strip in sugar water?','ماذا يحدث لشريحة بطاطس في ماء سكري؟'],go:function(){
  var v=canvas(340,draw,410),C=0,mn=30;
  function draw(){
    var g=v.g,W=v.W,H=v.H,by=H-54,pct=LAW.osmosis(C,mn),m0=5,m1=m0*(1+pct/100);
    room(v,by);
    /* beaker of sucrose solution with potato cylinder */
    var tx=WIDE?62:34,tw=WIDE?180:146,th=by-78,ty=by-th;
    shade(g,tx+tw/2,by+5,tw*.55,9,.4);
    var sc=1+pct/100*.8,pw=28*sc,ph=78*sc;
    vessel(g,tx,ty,tw,th,{level:.74,c:'rgba(148,200,220,',a:.28+C*.2,a2:.48+C*.22,r:14,inside:function(){
      cyl(g,tx+tw/2-pw/2,by-ph-14,pw,ph,'pine',{e:5});
      if(Math.abs(pct)>.5){
        var inward=pct>0,ax0=tx+tw/2-pw/2-34,ax1=tx+tw/2-pw/2-8;
        arrow(g,inward?ax0:ax1,by-ph*.55-10,inward?ax1:ax0,by-ph*.55-10,C2,3.4);
        var bx0=tx+tw/2+pw/2+34,bx1=tx+tw/2+pw/2+8;
        arrow(g,inward?bx0:bx1,by-ph*.55-10,inward?bx1:bx0,by-ph*.55-10,C2,3.4);
      }
    }});
    tag(g,NU(f2(C),'mol/L'),tx+tw/2,ty-14,{W:W});
    /* right: digital balance + cell turgor view */
    var rx=tx+tw+44,rw=W-rx-24;
    lcd(g,rx,30,rw,54,m1.toFixed(2),'g',{t:L(['mass after soaking','الكتلة بعد النقع'])});
    /* schematic plant cell showing turgid vs plasmolysed vacuole */
    var cx=rx+rw/2,cy=by-76,cw=Math.min(120,rw*.85),ch=86;
    rounded(g,cx-cw/2,cy-ch/2,cw,ch,14,'rgba(116,168,94,.26)','#4f9b4a',4);
    var vc=clamp(.78+pct/45,.32,.92);
    rounded(g,cx-cw*vc/2,cy-ch*vc/2,cw*vc,ch*vc,10,'rgba(104,186,214,.55)','#1f8f84',2);
    text(g,L(pct>1.5?['Turgid (water entered)','ممتلئة (دخل الماء)']:pct<-1.5?['Flaccid (water left)','ذائبة (خرج الماء)']:['Balanced','متوازنة']),cx,cy+ch/2+20,T1,12);
    outs([[['sugar concentration','تركيز السكر'],f2(C),'','mol/L'],[['mass change','تغيّر الكتلة'],(pct>=0?'+':'')+pct.toFixed(1),'','%'],[['final mass','الكتلة النهائية'],m1.toFixed(2),'','g']]);
    measure({'mass change':[pct,.35,.1]});
  }
  slider(['sugar concentration','تركيز السكر'],0,1,C,.05,function(n){C=n;draw()},function(x){return NU(f2(x),'mol/L')});
  slider(['time in water','زمن النقع'],5,60,mn,5,function(n){mn=n;draw()},function(x){return NU(x,'min')});draw()}};

S.photo={t:['What makes the leaf bubble faster: a closer lamp, or more carbon dioxide?','كيف يحدد بُعد المصباح وثاني أكسيد الكربون سرعة فقاعات الأكسجين؟'],go:function(){
  var v=canvas(340,null,410),cm=30,co2=.04,bubs=[],rn=seeded(53),by=v.H-56;
  for(var i=0;i<14;i++)bubs.push({y:rn(),x:(rn()-.5)*10});
  function calc(){var I=LAW.light(cm),r=LAW.leaf(I,co2);return{I:I,r:r}}
  function set(){var q=calc();measure({bubbles:[q.r,'poisson',1],light:[q.I,q.I*.01,1]})}
  function draw(t,dt){
    var g=v.g,W=v.W,q=calc();room(v,by);
    /* optical rail + rule */
    var x0=54,x1=W-70,px=(x1-x0)/60;
    rule(g,x0,by-20,x1-x0,60,{step:5,big:2,lab:2,w:18});text(g,U('cm'),x1+24,by-8,T2,11,'left');
    /* beaker with pondweed on left (at 0 cm) */
    var bx=x0-28,bw=96,bh=138,by0=by-bh-22;
    shade(g,bx+bw/2,by-18,52,7,.35);
    vessel(g,bx,by0,bw,bh,{level:.82,c:'rgba(116,192,208,',a:.3,a2:.5,r:10,inside:function(ly){
      /* green pondweed sprig */
      var sx=bx+bw/2;
      for(var k=0;k<6;k++){var yy=by-34-k*14;line(g,sx,yy,sx-18,yy-8,'#2b6430',3.4);line(g,sx,yy,sx+18,yy-8,'#4f9b4a',3.4)}
      line(g,sx,by-28,sx,by-112,'#153619',3);
      /* rising oxygen bubbles */
      var sp=q.r/28;
      bubs.forEach(function(b,idx){
        if(idx>Math.max(1,Math.round(q.r/4)))return;
        b.y-=(CALM?0:sp*dt);if(b.y<0)b.y=1;
        dot(g,sx+b.x,ly+10+b.y*(bh*.6),3.1,'rgba(255,255,255,.88)');
      });
    }});
    /* movable desk lamp at cm */
    var lx=x0+cm*px,ly=by-104;
    shade(g,lx,by-18,24,6,.36);block(g,lx-18,by-32,36,12,'iron',{d:6});rod(g,lx,by-32,lx,ly,7,'brass');
    glow(g,lx-22,ly,32+Math.min(130,q.I*.45),'255,232,140',clamp(.2+q.I/160,.2,.85));
    /* lamp shade facing left */
    g.fillStyle=across(g,lx-18,ly-22,lx-18,ly+22,MAT.brass);
    path(g,[[lx+6,ly-10],[lx-22,ly-24],[lx-22,ly+24],[lx+6,ly+10]],true);g.fill();
    lcd(g,W-(WIDE?168:132),20,WIDE?144:112,48,String(Math.round(q.r)),'/min',{t:L(['oxygen bubbles','فقاعات الأكسجين'])});
    outs([[['lamp distance','بُعد المصباح'],cm,'','cm'],[['light intensity','شدة الضوء'],Math.round(q.I)],[['CO₂ level','نسبة CO₂'],f2(co2),'','%'],[['bubbles per minute','فقاعات في الدقيقة'],Math.round(q.r),'','/min']]);
  }
  slider(['lamp distance','بُعد المصباح'],10,60,cm,2,function(n){cm=n;set()},function(x){return NU(x,'cm')});
  slider(['CO₂ level','نسبة CO₂'],.01,.2,co2,.01,function(n){co2=n;set()},function(x){return NU(f2(x),'%')});set();run(draw)}};
