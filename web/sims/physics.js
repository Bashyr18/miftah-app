/* Physics on the bench. Every number comes from laws.js; what moves on the screen moves by the same law, in real time unless it says so. */
'use strict';
S.pendulum={t:['What decides how long one swing takes?','ما الذي يحدد زمن التأرجح الواحدة؟'],go:function(){
  var v=canvas(330,null,430),l=1,m=1,a0=20,th=a0*RAD,w=0,on=false,t0=0,clock=0,n=0,mine=null,side=1,now=0,by=v.H-54,top=34,cx=v.W*.5;
  function rest(){th=a0*RAD;w=0;on=false;mine=null;clock=0;n=0;side=1;b.textContent=L(['Start timing','ابدأ التوقيت']);b.className='pri'}
  function draw(t,dt){
    now=t;for(var i=0,k=CALM?40:4;i<k;i++){var h=dt/k,a=-LAW.G/l*Math.sin(th);var w1=w+a*h/2,t1=th+w*h/2;w+=-LAW.G/l*Math.sin(t1)*h;th+=w1*h}
    if(on){clock+=dt;if(th>0&&w<=0&&side<0){n++;side=1}if(th<0)side=-1}
    room(v,by);var g=v.g,px=(by-top-44)/2.2,R=l*px,r=9+Math.cbrt(m)*8,x=cx+Math.sin(th)*R,y=top+Math.cos(th)*R;
    stand(g,cx-v.W*.33,20,by,-1);rod(g,cx-v.W*.33,top-4,cx+14,top-4,8,'steel');block(g,cx-9,top-12,18,16,'brass',{d:5});
    g.strokeStyle=DARK?'rgba(255,240,210,.4)':'rgba(70,40,10,.35)';g.lineWidth=1.5;g.beginPath();g.arc(cx,top,46,PI/2-a0*RAD,PI/2+a0*RAD);g.stroke();g.setLineDash([3,5]);line(g,cx,top,cx,by-6,g.strokeStyle,1.2);g.setLineDash([]);
    shade(g,cx+Math.sin(th)*R,by+12,r*1.7,6,.36);line(g,cx,top,x,y,DARK?'#e8dcc0':'#5b4023',1.8);ball(g,x,y+r*.7,r,'brass');block(g,x-3,y-3,6,6,'steel',{d:2});
    text(g,NU(f1(l),'m'),cx+Math.sin(th)*R*.5+(th>0?-26:26),top+Math.cos(th)*R*.5,T2,12);
    var X=v.W*(WIDE?.72:.66),bw=WIDE?150:126;lcd(g,X,by-70,bw,58,clock.toFixed(2),'s',{t:L(['stopwatch','ساعة توقيت'])});
    tag(g,L(['swings: ','التأرجحات: '])+n,X+bw/2,by-104,{W:v.W});
    outs([[['time','الزمن'],clock.toFixed(1),'','s'],[['swings','التأرجحات'],n],[['your period','الدورة بقياسك'],mine?mine.toFixed(2):'–','',mine?'s':'']]);
  }
  slider(['length','الطول'],.2,2.2,l,.1,function(x){l=x;set()},function(x){return NU(f1(x),'m')});slider(['mass','الكتلة'],.5,5,m,.5,function(x){m=x;set()},function(x){return NU(f1(x),'kg')});slider(['start angle','زاوية البدء'],5,60,a0,5,function(x){a0=x;set()},function(x){return NU(x,'°')});
  var b=btn(['Start timing','ابدأ التوقيت'],function(){if(!on){rest();on=true;b.textContent=L(['Stop','أوقف']);b.className='pri on';if(CALM){clock=10*LAW.pendulum(l,a0);n=10}}else{on=false;b.textContent=L(['Time it again','وقّت من جديد']);b.className='pri';var c=Math.max(1,Math.round(clock/LAW.pendulum(l,a0)));n=c;mine=clock/c;measure({period:[mine,0,.01]});if(ST.ready)ST.ready()}},false,'pri');
  function set(){rest();measure({period:[LAW.pendulum(l,a0),.012,.01]})}set();ST.note=['Time ten swings, then stop the watch: your period is the time divided by ten. If you do not time it, a light gate reads one swing.','وقّت عشر تأرجحات ثم أوقف الساعة: الدورة هي الزمن مقسومًا على عشرة. وإن لم توقّت قرأت البوابة الضوئية تأرجحة واحدة.'];
  run(draw)}};

function field(v,gy){backdrop(v,'field'+gy,function(g){var W=v.W,H=v.H,a=g.createLinearGradient(0,0,0,gy);if(DARK){a.addColorStop(0,'#0c1c33');a.addColorStop(1,'#4b5468')}else{a.addColorStop(0,'#7fb2d6');a.addColorStop(1,'#f3ead2')}g.fillStyle=a;g.fillRect(0,0,W,gy);glow(g,W*.8,gy*.3,W*.4,'255,232,180',DARK?.22:.6);
  var r=seeded(5);[[.2,DARK?'#2a3a48':'#a9bdc0',38],[.1,DARK?'#22343a':'#86a48f',22]].forEach(function(h,j){g.fillStyle=h[1];g.beginPath();g.moveTo(0,gy);for(var x=0;x<=W;x+=8)g.lineTo(x,gy-h[2]*(1+.6*Math.sin(x/(70+j*30)+j*2)+.3*Math.sin(x/31+j)));g.lineTo(W,gy);g.fill()});
  a=g.createLinearGradient(0,gy,0,H);a.addColorStop(0,DARK?'#3b4a2c':'#9eae63');a.addColorStop(1,DARK?'#1c2816':'#66783a');g.fillStyle=a;g.fillRect(0,gy,W,H-gy);g.strokeStyle=DARK?'rgba(190,210,130,.2)':'rgba(50,70,20,.24)';g.lineWidth=1.1;for(var i=0;i<W*.7;i++){var x=r()*W,y=gy+2+r()*(H-gy);line(g,x,y,x+r()*4-2,y-3-r()*4*(y-gy)/20,g.strokeStyle,1)}})}
S.projectile={t:['At what angle does a throw land furthest away?','بأي زاوية يصل الرمي إلى أبعد نقطة؟'],go:function(){
  var v=canvas(310,null,400),a=35,u=20,g0=9.8,air=0,P,at=0,flying=false,done=false,marks=[],sc=0,gy=v.H-64;
  function plan(){P=LAW.fly(u,a,g0,air);done=false;flying=false;at=0;measure({range:[P.range,Math.max(.15,P.range*.006),.1],time:[P.time,.02,.01],height:[P.height,.15,.1]})}
  function draw(t,dt){
    if(flying){at+=dt*Math.max(1,P.time/5);if(CALM||at>=P.time){at=P.time;flying=false;done=true;marks=marks.concat([[P.range,a]]).slice(-5);if(ST.ready)ST.ready()}}
    var far=Math.max.apply(0,marks.map(function(m){return m[0]}).concat([P.range,30])),want=Math.min((v.W-74)/far,(gy-40)/Math.max(P.height,8));sc=sc?sc+(want-sc)*Math.min(1,CALM?1:dt*6):want;
    field(v,gy);var g=v.g,X=function(x){return 40+x*sc},Y=function(y){return gy-y*sc},s=LAB.nice(far/5);
    for(var i=0;i*s*sc<v.W-50;i++){line(g,X(i*s),gy,X(i*s),gy+10,DARK?'#f6ead0':'#3b2a14',2);text(g,i*s,X(i*s),gy+28,DARK?'#f6ead0':'#2f2412',11.5)}text(g,U('m'),v.W-14,gy+46,DARK?'#f6ead0':'#2f2412',11.5);
    marks.forEach(function(m,j){var x=X(m[0]);g.globalAlpha=.45+.55*(j+1)/marks.length;line(g,x,gy+2,x,gy-26,'#7a4a1e',2.5);g.fillStyle=j===marks.length-1?'#c8432f':'#e7b64a';path(g,[[x,gy-27],[x+17,gy-21],[x,gy-14]],true);g.fill();g.globalAlpha=1});
    if(at>0||done){g.strokeStyle=DARK?'rgba(255,240,210,.8)':'rgba(255,255,255,.95)';g.lineWidth=2.5;g.setLineDash([2,7]);g.beginPath();var end=[0,0];P.p.forEach(function(p,k){if(p[2]>at)return;end=p;if(k%8===0||p[2]===at)k?g.lineTo(X(p[0]),Y(p[1])):g.moveTo(X(p[0]),Y(p[1]))});g.stroke();g.setLineDash([]);shade(g,X(end[0]),gy+3,10,3,.4);ball(g,X(end[0]),Y(end[1])-3,7,'red')}
    g.save();g.translate(40,gy-10);shade(g,0,14,30,6,.45);g.rotate(-a*RAD);var c=across(g,0,-9,0,9,MAT.iron);rounded(g,-14,-10,46,20,7,c);rounded(g,28,-11,7,22,3,across(g,0,-11,0,11,MAT.brass));g.restore();ball(g,36,gy-7,11,'wood');dot(g,36,gy-7,3,'#1c1008');
    tag(g,NU(a,'°'),58,gy-58,{W:v.W});
    outs([[['range','المدى'],done?P.range.toFixed(1):'–','',done?'m':''],[['height','الارتفاع'],done?P.height.toFixed(1):'–','',done?'m':''],[['time','الزمن'],done?P.time.toFixed(2):'–','',done?'s':'']]);
  }
  slider(['angle','الزاوية'],5,85,a,1,function(n){a=n;plan()},function(x){return NU(x,'°')});slider(['speed','السرعة'],5,30,u,1,function(n){u=n;plan()},function(x){return NU(x,'m/s')});slider(['gravity','الجاذبية'],1.6,25,g0,.1,function(n){g0=n;marks=[];plan()},function(x){return NU(f1(x),'m/s²')});
  btn(['Launch','أطلق'],function(){at=0;done=false;flying=true},false,'pri');radio([['No air','بلا هواء'],['Through air','في الهواء']],function(i){air=i?.0065:0;marks=[];plan()});plan();ST.need=function(){if(!done){flying=false;at=P.time;done=true;marks=marks.concat([[P.range,a]]).slice(-5)}};run(draw)}};

S.force={t:['How do the push and the mass set the acceleration?','كيف تحدد قوة الدفع والكتلة التسارع؟'],go:function(){
  var v=canvas(320,null,390),F=10,m=2,mu=0,x=0,u=0,tt=0,hist=[],by=v.H-66;
  function reset(){x=0;u=0;tt=0;hist=[];var p=LAW.push(F,m,mu);measure({acceleration:[p.a,p.a?Math.max(.03,p.a*.015):0,.01]})}
  function draw(t,dt){
    var p=LAW.push(F,m,mu,u>0),a=p.a;if(u+a*dt<=0&&a<=0){u=0;a=0}else u+=a*dt;x+=u*dt;tt+=dt;if(tt<=6)hist.push([tt,u]);else if(u===0||tt>7.5){x=0;u=0;tt=0;hist=[]}
    room(v,by);var g=v.g,cx=v.W*.36,s=34;
    block(g,-20,by-10,v.W+40,12,'alu',{d:9});for(var i=Math.floor(x*2)-8;i<x*2+24;i++){var X=cx+(i/2-x)*s*2;if(X<-10||X>v.W+10)continue;line(g,X,by-9,X,by-(i%2?5:1),'#4d575c',i%2?1:2);if(i>=0&&i%2===0)text(g,i/2,X,by+20,DARK?'#ecdcbc':'#fff3dc',11)}
    var w=64,n=Math.ceil(m/4),f=Math.min(110,8+F*2),f2x=Math.min(110,p.f*2);shade(g,cx,by-6,w*.8,6,.5);block(g,cx-w/2,by-38,w,17,'teal',{d:9});[-20,20].forEach(function(d){var q=x/0.13;ball(g,cx+d,by-18,8,'rubber');line(g,cx+d,by-18,cx+d+Math.cos(q)*6,by-18+Math.sin(q)*6,'#c9d0d4',2)});
    for(i=0;i<n;i++)block(g,cx-20,by-38-(i+1)*12,40,11,'brass',{d:7});text(g,NU(m,'kg'),cx,by-46-n*12,T1,12.5);
    if(F)arrow(g,cx-w/2-f-6,by-29,cx-w/2-5,by-29,DARK?'#f08a78':'#b53d2a',6);if(p.f)arrow(g,cx+w/2+12+f2x,by-22,cx+w/2+12,by-22,DARK?'#8fa8ff':'#3552b5',6);if(F)tag(g,NU(F,'N'),cx-w/2-f/2-6,by-52,{W:v.W,c:DARK?'#ffb3a0':'#a5331f'});if(p.f)tag(g,NU(f1(p.f),'N'),cx+w/2+30+f2x/2,by-46,{W:v.W,c:DARK?'#c4d6ff':'#2a449c'});
    var b={x:v.W*.5,y:26,w:v.W*.46,h:by*.36};rounded(g,b.x-10,b.y-14,b.w+18,b.h+40,6,PAPER,DARK?'rgba(255,255,255,.12)':'rgba(70,40,10,.2)');var top=Math.max(4,LAW.push(F,m,mu,true).a*6);line(g,b.x+8,b.y,b.x+8,b.y+b.h,INK,1.6);line(g,b.x+8,b.y+b.h,b.x+b.w,b.y+b.h,INK,1.6);
    if(hist.length>1){path(g,hist.map(function(h){return[b.x+8+h[0]/6*(b.w-12),b.y+b.h-h[1]/top*b.h]}));g.strokeStyle=C2;g.lineWidth=3;g.stroke()}text(g,L(['speed','السرعة'])+' ('+U('m/s')+')',b.x+16,b.y+8,T2,11,'left');text(g,L(['time','الزمن'])+' ('+U('s')+')',b.x+b.w-2,b.y+b.h+19,T2,11,'right');
    outs([[['acceleration','التسارع'],p.a.toFixed(2),'','m/s²'],[['speed','السرعة'],u.toFixed(1),'','m/s'],[['resultant force','القوة المحصلة'],f1(u>0||p.a?F-p.f:0),'','N']]);
  }
  slider(['force','القوة'],0,50,F,1,function(n){F=n;reset()},function(x){return NU(x,'N')});slider(['mass','الكتلة'],1,20,m,1,function(n){m=n;reset()},function(x){return NU(x,'kg')});slider(['friction','الاحتكاك'],0,1,mu,.05,function(n){mu=n;reset()},function(x){return N(f2(x))});btn(['Reset','إعادة'],reset);reset();run(draw)}};

S.ramp={t:['How does the time to roll down depend on how far it rolls?','كيف يعتمد زمن التدحرج على المسافة؟'],go:function(){
  var v=canvas(310,null,380),d=1,a=5,r,at=-1,done=false,by=v.H-58;
  function set(){r=LAW.ramp(a,d);at=-1;done=false;measure({time:[r.t,.012,.01],speed:[r.v,r.v*.012,.01]})}
  function draw(t,dt){
    if(at>=0&&!done){at+=dt;if(CALM||at>=r.t){at=r.t;done=true;if(ST.ready)ST.ready()}}
    room(v,by);var g=v.g,L0=v.W-96,A=Math.min(a,24)*RAD*1.25,x0=44,x1=x0+L0*Math.cos(A),y1=by-16,y0=y1-L0*Math.sin(A),P=function(s,h){var k=(s+.12)/2.24;return[x0+(x1-x0)*k+Math.sin(A)*(h||0),y0+(y1-y0)*k-Math.cos(A)*(h||0)]};
    var n=Math.max(1,Math.round((by-y0-10)/17));for(var i=0;i<n;i++)block(g,x0-14,by-17*(i+1),62,16,i%2?'red':'teal',{d:11});shade(g,(x0+x1)/2,by+6,L0*.5,8,.35);
    rod(g,x0-12,y0+3,x1+12,y1+3,13,'pine');rod(g,x0-12,y0-3,x1+12,y1-3,3,'wood');for(i=0;i<=20;i++){var p=P(i/10),q=P(i/10,-(i%5?7:12));line(g,p[0],p[1]+3,q[0],q[1]+3,'#3b2610',i%5?1:2)}
    [0,1,2].forEach(function(k){var p=P(k,-26);text(g,NU(k,'m'),p[0],p[1]+3,T1,11.5)});
    var gate=function(s,c){var p=P(s,0),q=P(s,44);line(g,p[0]-3,p[1],q[0]-3,q[1],DARK?'#aab2b6':'#363f45',4);dot(g,q[0]-3,q[1],5,c);g.strokeStyle='rgba(220,60,40,.7)';g.lineWidth=1.3;g.setLineDash([3,3]);line(g,q[0]-3,q[1],p[0]-3,p[1],g.strokeStyle,1.3);g.setLineDash([])};gate(0,'#4f9b4a');gate(d,'#c8432f');
    var s=at<0?0:Math.min(d,.5*r.a*at*at),c=P(s,14);ball(g,c[0],c[1],11,'steel');var sp=s/.03;dot(g,c[0]+Math.cos(sp)*5,c[1]+Math.sin(sp)*5,2,'rgba(40,55,62,.6)');
    lcd(g,v.W-(WIDE?176:138),28,WIDE?148:112,50,at<0?'0.00':at.toFixed(2),'s');tag(g,NU(a,'°'),x1-30,by+26,{W:v.W});
    outs([[['time','الزمن'],done?r.t.toFixed(2):'–','',done?'s':''],[['speed at the end','السرعة في النهاية'],done?r.v.toFixed(2):'–','',done?'m/s':'']]);
  }
  slider(['distance','المسافة'],.2,2,d,.1,function(n){d=n;set()},function(x){return NU(f1(x),'m')});slider(['slope','الميل'],1,15,a,1,function(n){a=n;set()},function(x){return NU(x,'°')});btn(['Let go','أفلت الكرة'],function(){at=0;done=false},false,'pri');ST.need=function(){at=r.t;done=true};set();run(draw)}};

S.density={t:['What makes a thing float?','ما الذي يجعل الشيء يطفو؟'],go:function(){
  var v=canvas(330,draw,400),m=600,V=500,L0=1;
  function draw(){
    var g=v.g,by=v.H-54,d=LAW.density(m,V),k=v.H/330,s=Math.cbrt(V)*9.5*k,fl=Math.min(1,d/L0),tw=WIDE?300:222,tx=v.W-tw-26,th=v.H-120,ty=by-th;room(v,by);
    var bal=WIDE?120:84;shade(g,bal,by+5,70,9,.4);block(g,bal-54,by-34,108,34,'iron',{d:12});rounded(g,bal-36,by-27,72,21,3,'#c3d2bd','#2a332c');text(g,NU(m,'g'),bal,by-11,'#16201a',13,'center',700);rod(g,bal-50,by-46,bal+58,by-46,8,'steel');
    var mt=d<.75?'pine':d<1.3?'wood':d<2.2?'stone':d<5?'alu':'iron',q=s*.72;block(g,bal-q/2,by-50-q,q,q,mt,{grain:/pine|wood/.test(mt)?4:0});tag(g,NU(V,'cm³'),bal,by-72-q,{W:v.W});
    shade(g,tx+tw/2,by+6,tw*.6,10,.4);var col=L0<.95?'rgba(236,196,92,':L0<1.12?'rgba(96,170,210,':'rgba(70,170,150,';
    vessel(g,tx,ty,tw,th,{level:.7,c:col,r:10,e:9,inside:function(ly){var cx=tx+tw/2,y=d<L0?ly-s*(1-fl):d===L0?ly+(th*.7-s)/2:by-8-s;if(d>=L0)shade(g,cx,by-9,s*.7,5,.35);block(g,cx-s/2,y,s,s,mt,{grain:/pine|wood/.test(mt)?4:0});g.fillStyle=col+'.3)';g.fillRect(tx+4,Math.max(ly,y-8),tw-8,by-8-Math.max(ly,y-8));
      if(d<L0){g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=1.4;line(g,tx+8,ly,tx+tw-8,ly,g.strokeStyle,1.4)}var up=Math.min(V*fl,V)*L0/1000*LAW.G,dn=m/1000*LAW.G,z=4.6*k;arrow(g,cx,y+s/2,cx,y+s/2+dn*z+8,'#c8432f',4.5);arrow(g,cx,y+s/2,cx,y+s/2-up*z-8,'#fff',4.5)}});
    var up=Math.min(V,m/L0)*L0/1000*LAW.G;
    outs([[['density','الكثافة'],f2(d),'','g/cm³'],[['upthrust','الدفع'],f1(up),'','N'],[['weight','الوزن'],f1(m/1000*LAW.G),'','N'],[['result','النتيجة'],L(d<L0?['floats','يطفو']:d>L0?['sinks','يغوص']:['hovers','يبقى معلقًا'])]]);
    measure({density:[d,d*.004,.01],under:[Math.round(fl*100),.8,1]});
  }
  slider(['mass (g)','الكتلة (غ)'],50,1500,m,10,function(n){m=n;draw()});slider(['volume (cm³)','الحجم (سم³)'],100,1000,V,10,function(n){V=n;draw()});slider(['liquid density','كثافة السائل'],.6,2,L0,.05,function(n){L0=n;draw()},function(x){return NU(f2(x),'g/cm³')});draw()}};

S.spring={t:['What does a spring do when you hang a weight on it?','كيف يستجيب النابض للحمل؟'],go:function(){
  var v=canvas(350,null,440),F=3,k=30,way=0,x=0,u=0,W0=['one','side','end'],by=v.H-46;
  function aim(){return LAW.spring(F,k,2,W0[way]).x}
  function set(){var s=LAW.spring(F,k,2,W0[way]);measure({extension:[s.x*100,F?.12:0,.1]})}
  function coil(g,cx,y,len,n,c){var P=[],w=9;for(var i=0;i<=n*16;i++){var q=i/16*2*PI;P.push([cx+Math.sin(q)*w,y+8+i/(n*16)*(len-16)+Math.cos(q)*2.2])}line(g,cx,y,cx,y+9,'#66747c',2.6);line(g,cx,y+len-9,cx,y+len,'#66747c',2.6);[['#39434a',4.6],['#a9b4ba',2.8],['#f3f6f7',1]].forEach(function(s,j){g.strokeStyle=s[0];g.lineWidth=s[1];path(g,P.map(function(p){return[p[0]-j*.5,p[1]-j*.5]}));g.stroke()})}
  function draw(t,dt){
    var to=aim();if(CALM)x=to;else for(var i=0;i<6;i++){u+=((to-x)*190-u*7)*dt/6;x+=u*dt/6}
    var g=v.g,cx=v.W*(WIDE?.44:.48),top=36,px=(by-top-66)/76,l0=(way===2?16:9)*px,rx=cx+(WIDE?92:78);
    return paint(g,cx,top,px,l0,rx);
  }
  function rulerDown(g,x,y,px){var w=24;g.fillStyle=across(g,x,0,x+w*1.5,0,MAT.pine);rounded(g,x,y-6,w,70*px+12,2,g.fillStyle);for(var i=0;i<=70;i++){var Y=y+i*px,b=i%5===0;if(!WIDE&&!b&&px<3.4)continue;line(g,x,Y,x+(b?13:7),Y,'#3b2610',b?1.4:.8);if(i%10===0)text(g,i,x+w+6,Y+4,T2,11,'left')}text(g,U('cm'),x+w+6,y-12,T2,11,'left')}
  function paint(g,cx,top,px,l0,rx){
    room(v,by);stand(g,cx-(WIDE?130:104),18,by,-1);rod(g,cx-(WIDE?130:104),top-8,cx+42,top-8,9,'steel');rulerDown(g,rx,top+l0+10,px);
    var len=l0+x*100*px,yb=top+len;if(way===1){coil(g,cx-15,top-3,len,9);coil(g,cx+15,top-3,len,9);rod(g,cx-22,yb,cx+22,yb,6,'brass')}else if(way===2){coil(g,cx,top-3,len/2+2,9);coil(g,cx,top+len/2,len/2,9)}else coil(g,cx,top-3,len,9);
    line(g,cx,yb+10,rx+12,yb+10,'#c8432f',2.4);line(g,cx,yb-2,cx,yb+14,'#39434a',2.4);if(F){for(var i=0;i<Math.ceil(F);i++)cyl(g,cx-15,yb+13+i*7,30,5.5,'brass',{e:3});shade(g,cx,by+10,26,6,.4);text(g,NU(f1(F),'N'),cx-26,yb+22,T1,12.5,'right')}
    outs([[['load','الحمل'],f1(F),'','N'],[['extension','الاستطالة'],CALM||Math.abs(u)<.004?(aim()*100).toFixed(1):'…','','cm'],[['energy stored','الطاقة المخزّنة'],f2(LAW.spring(F,k,2,W0[way]).E),'','J']]);
  }
  slider(['load','الحمل'],0,8,F,.5,function(n){F=n;set()},function(x){return NU(f1(x),'N')});slider(['stiffness','الصلابة'],25,80,k,5,function(n){k=n;set()},function(x){return NU(x,'N/m')});radio([['One spring','نابض واحد'],['Side by side','جنبًا إلى جنب'],['End to end','متصلان طرفًا بطرف']],function(i){way=i;set()});set();run(draw)}};

S.refraction={t:['How far does light bend when it changes from one material to another?','كم ينحرف الضوء حين ينتقل من مادة إلى أخرى؟'],go:function(){
  var v=canvas(340,draw,430),a=40,n=1.5,out=0;
  function draw(){
    var g=v.g,cx=v.W/2,cy=v.H*.5,R=Math.min(v.W*.3,v.H*.4);
    backdrop(v,'optic',function(b){wood(b,0,0,v.W,v.H,DARK?['#2c1a10','#1a0e07']:['#4a2b18','#331c0e'],3);b.fillStyle=DARK?'#f0ead8':'#fffdf4';b.globalAlpha=DARK?.9:1;b.beginPath();b.arc(cx,cy,R*1.46,0,7);b.fill();b.globalAlpha=1;for(var i=0;i<72;i++){var q=i*5*RAD,l=i%6?R*1.38:R*1.33;line(b,cx+Math.cos(q)*l,cy+Math.sin(q)*l,cx+Math.cos(q)*R*1.44,cy+Math.sin(q)*R*1.44,'#5a4a30',i%6?.9:1.8)}for(i=0;i<12;i++){var d=i*30,z=d%180;q=(d-90)*RAD;var s=z>90?180-z:z;var mf=minFont;minFont=Math.min(minFont,R*.12);text(b,s,cx+Math.cos(q)*R*1.23,cy+Math.sin(q)*R*1.23+4,'#5a4a30',R*.105);minFont=mf}});
    var s=g.createLinearGradient(0,cy,0,cy+R);s.addColorStop(0,'rgba(150,205,225,.62)');s.addColorStop(1,'rgba(95,165,195,.5)');g.fillStyle=s;g.beginPath();g.arc(cx,cy,R,0,PI);g.closePath();g.fill();g.strokeStyle='rgba(40,90,110,.8)';g.lineWidth=2;g.stroke();g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=3;g.beginPath();g.arc(cx,cy,R-7,.2,1);g.stroke();
    g.setLineDash([5,6]);line(g,cx,cy-R*1.28,cx,cy+R*1.28,'rgba(60,50,30,.6)',1.4);g.setLineDash([]);
    var n1=out?n:1,n2=out?1:n,b=LAW.snell(a,n1,n2),F=LAW.fresnel(a,n1,n2),sg=out?1:-1,q=a*RAD,l=R*1.36,ray=function(dx,dy,al,back){if(al<.02)return;var x=cx+dx*l,y=cy+dy*l;[[7,.18],[3.4,.95]].forEach(function(p){g.strokeStyle='rgba(226,52,32,'+al*p[1]+')';g.lineWidth=p[0];g.beginPath();g.moveTo(cx,cy);g.lineTo(x,y);g.stroke()});if(!back){var m=.58;arrow(g,cx+dx*l*(m-.06),cy+dy*l*(m-.06),cx+dx*l*m,cy+dy*l*m,'rgba(226,52,32,'+al+')',4.4)}};
    ray(-Math.sin(q),sg*Math.cos(q),1,true);arrow(g,cx-Math.sin(q)*l*.62,cy+sg*Math.cos(q)*l*.62,cx-Math.sin(q)*l*.54,cy+sg*Math.cos(q)*l*.54,'#e23420',4.4);ray(Math.sin(q),sg*Math.cos(q),Math.max(.12,Math.sqrt(F)));if(b!=null)ray(Math.sin(b*RAD),-sg*Math.cos(b*RAD),Math.max(.25,Math.sqrt(1-F)));
    g.save();g.translate(cx-Math.sin(q)*l*1.05,cy+sg*Math.cos(q)*l*1.05);g.rotate(Math.atan2(-sg*Math.cos(q),Math.sin(q)));block(g,-30,-11,32,22,'iron',{d:0});rounded(g,0,-4,5,8,1,'#e7b64a');g.restore();
    tag(g,L(out?['air','هواء']:['air','هواء']),cx-R*1.0,cy-14,{W:v.W,c:'#33424a',f:'rgba(255,253,244,.9)'});tag(g,L(['glass','زجاج']),cx-R*.98+(out?0:0),cy+18,{W:v.W,c:'#154a5c',f:'rgba(255,253,244,.9)'});
    var c=LAW.critical(n1,n2);if(b==null)tag(g,L(['No light gets out: total internal reflection','لا يخرج أي ضوء: انعكاس داخلي كلي']),cx,18,{W:v.W});
    outs([[['in','الدخول'],a,'','°'],[['refracted','الانكسار'],b==null?'–':b.toFixed(1),'',b==null?'':'°'],[['speed in medium','السرعة فيه'],f2(1/n)+' c'],[out?['critical angle','الزاوية الحرجة']:['reflected','المنعكس'],out?(c?c.toFixed(1):'–'):Math.round(F*100),'',out?(c?'°':''):'%']]);
    measure({refracted:b==null?[null]:[b,.35,.5],'sin r':b==null?[null]:[Math.sin(b*RAD),.004,.001]});
  }
  slider(['angle','الزاوية'],0,85,a,1,function(x){a=x;draw()},function(x){return NU(x,'°')});slider(['refractive index','معامل الانكسار'],1,2.4,n,.05,function(x){n=x;draw()},function(x){return N(f2(x))});radio([['Air into glass','من الهواء إلى الزجاج'],['Glass into air','من الزجاج إلى الهواء']],function(i){out=i;draw()});draw()}};

S.lens={t:['Where does a lens make a sharp picture?','أين تكوّن العدسة صورة واضحة؟'],go:function(){
  var v=canvas(340,draw,410),f=10,u=30,s=30;
  function flame(g,x,y,h,al,bl){g.save();g.globalAlpha=al;g.translate(x,y);if(bl>.5&&'filter' in g)g.filter='blur('+Math.min(24,bl)*v.k*.5+'px)';var up=h<0?-1:1;h=Math.abs(h);g.scale(1,up);glow(g,0,-h*.6,h*1.1,'255,190,90',.5);var a=g.createLinearGradient(0,0,0,-h);a.addColorStop(0,'#3b6fd8');a.addColorStop(.18,'#ff9b2e');a.addColorStop(.6,'#ffd75e');a.addColorStop(1,'#fff6cf');g.fillStyle=a;g.beginPath();g.moveTo(0,0);g.bezierCurveTo(h*.42,-h*.12,h*.22,-h*.6,0,-h);g.bezierCurveTo(-h*.22,-h*.6,-h*.42,-h*.12,0,0);g.fill();g.restore()}
  function draw(){
    var g=v.g,by=v.H-52,ax=by-70,px=(v.W-50)/142,lx=22+62*px,X=function(c){return lx+c*px},r=LAW.lens(f,u),h=34;room(v,by);
    block(g,8,by-12,v.W-26,13,'alu',{d:9});for(var c=-60;c<=80;c+=5){line(g,X(c),by-11,X(c),by-(c%20?6:2),'#39434a',c%20?1:1.8);if(c%20===0)text(g,Math.abs(c),X(c),by+21,DARK?'#ecdcbc':'#fff3dc',11)}
    g.setLineDash([4,5]);line(g,14,ax,v.W-12,ax,DARK?'rgba(255,240,210,.35)':'rgba(70,40,10,.35)',1.2);g.setLineDash([]);[-f,f].forEach(function(c){line(g,X(c),ax-6,X(c),ax+6,C1,2.6)});text(g,'F',X(-f),ax+22,C1,12,'center',700);text(g,'F',X(f),ax+22,C1,12,'center',700);
    var ox=X(-u),sx=X(s),R=54,ray=function(yl){var yo=ax-h;g.strokeStyle='rgba(255,176,46,.85)';g.lineWidth=1.8;g.beginPath();g.moveTo(ox,yo);g.lineTo(lx,yl);var m=r.v===Infinity?(ax-yo)/(-u*px)*-1:0,yi=r.v===Infinity?null:ax+h*r.m,end=yi==null?yl+(ax-yo)/(u*px)*(sx-lx):yl+(yi-yl)*(s/r.v);g.lineTo(sx,end);g.stroke();return end};
    g.save();g.beginPath();g.rect(0,0,v.W,by-10);g.clip();ray(ax-h);ray(ax);ray(ax+Math.min(R-4,h*.9));g.restore();
    rod(g,ox,by-12,ox,ax+8,6,'steel');cyl(g,ox-6,ax-2,12,16,'ivory',{e:2});flame(g,ox,ax-2,h,1,0);
    rod(g,lx,by-12,lx,ax+R,7,'steel');g.fillStyle='rgba(150,210,230,.5)';g.strokeStyle='rgba(60,120,140,.9)';g.lineWidth=1.8;var b=3+90/f;g.beginPath();g.moveTo(lx,ax-R);g.quadraticCurveTo(lx+b*1.6,ax,lx,ax+R);g.quadraticCurveTo(lx-b*1.6,ax,lx,ax-R);g.fill();g.stroke();
    rod(g,sx,by-12,sx,ax+44,6,'steel');block(g,sx-2,ax-62,5,112,'ivory',{d:7});
    var blur=r.real?Math.abs(s-r.v)/r.v*26:30,sharp=r.real&&Math.abs(s-r.v)<=Math.max(.5,r.v*.012),bx=WIDE?v.W-150:v.W-118,bw=WIDE?134:106;rounded(g,bx,14,bw,bw*.82,6,'#fbf6e8','rgba(60,35,10,.4)',1.5);g.save();g.beginPath();g.rect(bx+2,16,bw-4,bw*.82-4);g.clip();if(r.real)flame(g,bx+bw/2,14+bw*.41-Math.min(1.5,r.m)*12,-Math.min(34,18*r.m+6),Math.max(.16,1-blur/30),blur);else glow(g,bx+bw/2,14+bw*.4,bw*.6,'255,190,90',.4);g.restore();text(g,L(['on the screen','على الشاشة']),bx+bw/2,14+bw*.82+16,T2,11);
    if(sharp)tag(g,L(['Sharp','واضحة']),bx+bw/2,14+bw*.82+38,{W:v.W,c:C2});
    outs([[['object distance','بعد الجسم'],u,'','cm'],[['screen distance','بعد الشاشة'],f1(s),'','cm'],[['picture','الصورة'],L(sharp?['sharp','واضحة']:r.real?['blurred','ضبابية']:['none forms here','لا تتكوّن هنا'])],[['size','الحجم'],sharp?'× '+f2(r.m):'–']]);
    measure({'image distance':sharp?[s,0,.5]:[null],size:sharp?[r.m,.01,.01]:[null]});ST.block=sharp?null:['The picture is not sharp yet. Slide the screen until it is, then record.','الصورة ليست واضحة بعد. حرّك الشاشة حتى تتضح ثم سجّل.'];
  }
  slider(['object distance','بعد الجسم'],6,60,u,1,function(x){u=x;draw()},function(x){return NU(x,'cm')});slider(['screen distance','بعد الشاشة'],8,80,s,.5,function(x){s=x;draw()},function(x){return NU(f1(x),'cm')});slider(['focal length','البعد البؤري'],5,20,f,1,function(x){f=x;draw()},function(x){return NU(x,'cm')});draw()}};

S.wave={t:['What sets the speed of a wave?','ما الذي يحدد سرعة الموجة؟'],go:function(){
  var v=canvas(320,null,380),f=1,l=120,A=45,st=0,ph=0,by=v.H-58;
  function set(){measure({speed:[f*l,f*l*.012,1]})}
  function draw(t,dt){
    ph+=f*dt;room(v,by);var g=v.g,cy=(by+10)/2+8,sc=(v.W-90)/(WIDE?560:360),x0=58,y=function(x){var k=2*PI*x/l,q=2*PI*ph;return st?A*(Math.sin(q-k)+Math.sin(q+k))/1.0*.5:A*Math.sin(q-k)};
    rule(g,x0,by-30,v.W-76,WIDE?560:360,{step:20,big:5,lab:5,w:18});text(g,U('cm'),v.W-14,by-38,T2,11,'right');
    line(g,x0,cy,v.W-12,cy,DARK?'rgba(255,240,210,.25)':'rgba(70,40,10,.22)',1.2);var P=[];for(var x=0;x<=(v.W-x0-12)/sc;x+=3)P.push([x0+x*sc,cy-y(x)*sc*(WIDE?1.15:1.25)]);
    g.save();g.shadowColor='rgba(30,10,0,.35)';g.shadowBlur=5;g.shadowOffsetY=7;path(g,P);g.strokeStyle='#7a3a18';g.lineWidth=7;g.stroke();g.restore();path(g,P);g.strokeStyle='#d99a54';g.lineWidth=4;g.stroke();path(g,P.map(function(p){return[p[0],p[1]-1.3]}));g.strokeStyle='rgba(255,236,200,.75)';g.lineWidth=1.2;g.stroke();
    var i=Math.round(P.length*.55),h=P[0][1];ball(g,P[i][0],P[i][1],9,'red');g.setLineDash([2,4]);line(g,P[i][0],cy-A*sc*1.2,P[i][0],cy+A*sc*1.2,'rgba(200,67,47,.6)',1.4);g.setLineDash([]);
    block(g,12,cy-70,28,by-cy+60,'iron',{d:9});rod(g,28,h,x0+3,h,8,'steel');ball(g,x0,h,7,'brass');
    if(!st){var c=((ph%1)*l+l*.75)%l,a=x0+c*sc,b=a+l*sc;if(b<v.W-14){var yy=cy-A*sc*1.25-16;line(g,a,yy,b,yy,C2,2.4);line(g,a,yy-6,a,yy+6,C2,2.4);line(g,b,yy-6,b,yy+6,C2,2.4);tag(g,NU(l,'cm'),(a+b)/2,yy-14,{W:v.W,c:C2})}}
    else for(var k=0;l/2*(k+.0)*sc<v.W-x0-20;k++)dot(g,x0+(k+.5)*l/2*sc-0*sc,cy,k%1?0:3.4,C2);
    outs([[['frequency','التردد'],f1(f),'','Hz'],[['wavelength','الطول الموجي'],l,'','cm'],[['speed','السرعة'],Math.round(f*l),'','cm/s'],[['one wave takes','زمن الموجة'],f2(1/f),'','s']]);
  }
  slider(['frequency','التردد'],.2,4,f,.1,function(n){f=n;set()},function(x){return NU(f1(x),'Hz')});slider(['wavelength','الطول الموجي'],40,260,l,5,function(n){l=n;set()},function(x){return NU(x,'cm')});slider(['size','السعة'],5,70,A,1,function(n){A=n},function(x){return NU(x,'cm')});radio([['A travelling wave','موجة مسافرة'],['It meets its echo','تلتقي بصداها']],function(i){st=i});set();run(draw)}};

/* the Earth as a ball: sea, land when the app has sent its map, and the line between day and night */
function earth(g,cx,cy,r,lon,lat,sun){
  var a=g.createRadialGradient(cx-r*.35,cy-r*.35,r*.1,cx,cy,r);a.addColorStop(0,'#5fa6d8');a.addColorStop(.7,'#1f5f9c');a.addColorStop(1,'#123a66');glow(g,cx,cy,r*1.16,'120,180,255',.35);dot(g,cx,cy,r,a);g.save();g.beginPath();g.arc(cx,cy,r,0,7);g.clip();
  var sl=Math.sin(lat*RAD),cl=Math.cos(lat*RAD),P=function(la,lo){var p=la*RAD,q=(lo-lon)*RAD;return[cx+r*Math.cos(p)*Math.sin(q),cy-r*(cl*Math.sin(p)-sl*Math.cos(p)*Math.cos(q)),sl*Math.sin(p)+cl*Math.cos(p)*Math.cos(q)]};
  if(ST.land){g.fillStyle='#7d9a55';ST.land.forEach(function(ring){g.beginPath();var n=0;for(var i=0;i<ring.length;i+=2){var p=P(ring[i+1],ring[i]);if(p[2]<0){var d=Math.hypot(p[0]-cx,p[1]-cy)||1;p[0]=cx+(p[0]-cx)/d*r;p[1]=cy+(p[1]-cy)/d*r}else n++;i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])}if(n){g.closePath();g.fill()}});g.fillStyle='rgba(245,250,255,.85)';[90,-90].forEach(function(la){g.beginPath();var n=0;for(var lo=0;lo<=360;lo+=12){var p=P(la>0?76:-70,lo);if(p[2]<0){var d=Math.hypot(p[0]-cx,p[1]-cy)||1;p[0]=cx+(p[0]-cx)/d*r;p[1]=cy+(p[1]-cy)/d*r}else n++;lo?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])}if(n)g.fill()})}
  g.restore();if(sun){g.save();g.beginPath();g.arc(cx,cy,r+.5,0,7);g.clip();g.translate(cx,cy);g.rotate(sun);var n=g.createLinearGradient(-r*.12,0,r*.14,0);n.addColorStop(0,'rgba(3,8,20,.8)');n.addColorStop(1,'rgba(3,8,20,0)');g.fillStyle=n;g.fillRect(-r-2,-r-2,2*r+4,2*r+4);g.restore()}
  return P;
}
function night(v,key){backdrop(v,'night'+key,function(g){var a=g.createRadialGradient(v.W*.3,0,0,v.W*.5,v.H*.5,v.W);a.addColorStop(0,'#1b2847');a.addColorStop(1,'#060911');g.fillStyle=a;g.fillRect(0,0,v.W,v.H);var r=seeded(21);for(var i=0;i<v.W*v.H/900;i++){var b=r();g.globalAlpha=.25+b*.7;dot(g,r()*v.W,r()*v.H,.4+b*b*1.3,b>.8?'#ffe9c4':'#dfe9ff')}g.globalAlpha=1})}
S.orbit={t:['How fast must a satellite go to stay up?','بأي سرعة يبقى القمر الصناعي في مداره؟'],go:function(){
  var v=canvas(340,null,430),k=1,R0=10000,o,x,y,vx,vy,tr,state,sc=0,T,lap=1500;
  function reset(){o=LAW.orbit(R0,k);x=R0;y=0;vx=0;vy=o.v;tr=[];T=0;state='go';measure({period:o.bound&&!o.hits?[o.T/3600,o.T/3600*.002,.01]:[null]});ST.block=o.bound&&!o.hits?null:['This one never comes round, so it has no period to measure.','هذا لا يكمل دورة، فلا زمن دوري له.']}
  function draw(t,dt){
    if(state==='go'){var n=60,h=dt*lap/n;for(var i=0;i<n;i++){var r=Math.hypot(x,y),a=-LAW.GM/(r*r*r);vx+=a*x*h/2;vy+=a*y*h/2;x+=vx*h;y+=vy*h;r=Math.hypot(x,y);a=-LAW.GM/(r*r*r);vx+=a*x*h/2;vy+=a*y*h/2;T+=h;if(r<LAW.EARTH){state='down';break}}tr.push([x,y]);if(tr.length>900)tr.shift();if(!o.bound&&Math.hypot(x,y)>R0*5)state='gone'}
    var r=Math.hypot(x,y),span=o.bound?Math.max(R0,o.hits?R0:o.far):Math.min(R0*5,Math.max(R0,r)),want=Math.min((v.H/2-26)/Math.max(R0*1.05,Math.min(span,R0*1.6)*1.05),(v.W-50)/(R0*1.1+span*1.05));sc=sc?sc+(want-sc)*Math.min(1,CALM?1:dt*3):want;
    var g=v.g,cx=v.W/2+(o.bound&&!o.hits&&k>1?(o.far-R0)/2*sc:!o.bound?v.W*.12:0),cy=v.H/2+(o.bound?0:v.H*.22);night(v,'');
    if(o.bound&&!o.hits){g.setLineDash([3,6]);g.strokeStyle='rgba(255,226,164,.4)';g.lineWidth=1.4;g.beginPath();g.ellipse(cx-(k>=1?1:-1)*o.a*o.e*sc,cy,o.a*sc,o.a*Math.sqrt(1-o.e*o.e)*sc,0,0,7);g.stroke();g.setLineDash([])}
    earth(g,cx,cy,LAW.EARTH*sc,30+T/240,18,PI);
    if(tr.length>1)for(i=Math.max(1,tr.length-500);i<tr.length;i++)line(g,cx+tr[i-1][0]*sc,cy-tr[i-1][1]*sc,cx+tr[i][0]*sc,cy-tr[i][1]*sc,'rgba(140,226,204,'+(.15+.8*(i-tr.length+500)/500)+')',2);
    var X=cx+x*sc,Y=cy-y*sc;if(state==='down')glow(g,X,Y,22,'255,150,60',.95);else{g.save();g.translate(X,Y);g.rotate(-Math.atan2(vy,vx));g.fillStyle='#4a78d6';g.fillRect(-4,-15,8,10);g.fillRect(-4,5,8,10);g.fillStyle='#fff';g.fillRect(-4,-4,8,8);g.restore();var s=Math.hypot(vx,vy);arrow(g,X,Y,X+vx*5,Y-vy*5,'#ffd98a',2.6)}
    tag(g,L(['1 second here is 25 minutes there','الثانية هنا ٢٥ دقيقة هناك']),v.W/2,v.H-16,{W:v.W,c:'#f6ead0',f:'rgba(8,12,24,.7)',b:'rgba(255,240,210,.2)'});
    outs([[['distance','البعد'],Math.round(r),'','km'],[['speed','السرعة'],Math.hypot(vx,vy).toFixed(2),'','km/s'],[['once round','زمن الدورة'],o.bound&&!o.hits?(o.T/3600).toFixed(2):'–','',o.bound&&!o.hits?'h':''],[['state','الحالة'],L(state==='down'?['crashed','اصطدم']:!o.bound?['escaping','يفلت']:['in orbit','في المدار'])]]);
  }
  slider(['launch speed','سرعة الإطلاق'],.3,1.6,k,.02,function(n){k=n;reset()},function(x){return NU((x*LAW.orbit(R0,1).vc).toFixed(2),'km/s')});slider(['start distance','بعد الإطلاق'],7000,20000,R0,500,function(n){R0=n;reset()},function(x){return NU(x,'km')});btn(['Launch again','أطلق من جديد'],reset);reset();run(draw)}};

function cable(g,p,c){g.save();g.shadowColor='rgba(20,5,0,.5)';g.shadowBlur=4;g.shadowOffsetY=4;path(g,p);g.strokeStyle=c[1];g.lineWidth=6;g.stroke();g.restore();path(g,p);g.strokeStyle=c[0];g.lineWidth=3;g.stroke()}
function flowDots(g,p,ph,gap,c){var L0=0,seg=[];p.forEach(function(q,i){if(i){var l=Math.hypot(q[0]-p[i-1][0],q[1]-p[i-1][1]);seg.push([p[i-1],q,L0,l]);L0+=l}});for(var s=((ph%gap)+gap)%gap;s<L0;s+=gap)for(var i=0;i<seg.length;i++)if(s<=seg[i][2]+seg[i][3]){var k=(s-seg[i][2])/seg[i][3];dot(g,seg[i][0][0]+(seg[i][1][0]-seg[i][0][0])*k,seg[i][0][1]+(seg[i][1][1]-seg[i][0][1])*k,2.6,c);break}}
function cell(g,x,y,w,h){rounded(g,x,y,w,h,5,across(g,0,y,0,y+h,MAT.iron));rounded(g,x+w*.72,y,w*.28,h,5,across(g,0,y,0,y+h,MAT.brass));rounded(g,x+w,y+h*.3,6,h*.4,2,across(g,0,y+h*.3,0,y+h*.7,MAT.steel));text(g,'+',x+w*.86,y+h*.64,'#3a2408',15,'center',800);text(g,'\u2212',x+w*.12,y+h*.64,'#e8e6df',15,'center',800)}
function resistor(g,x,y,w,R){line(g,x-16,y,x+w+16,y,'#c9d0d4',3);rounded(g,x,y-9,w,18,8,across(g,0,y-9,0,y+9,['#f7e6c4','#d9b98a','#a8824f','#6d5029']));['#7b4b2a','#1c2023','#c8432f','#e7b64a'].forEach(function(c,i){g.fillStyle=c;g.globalAlpha=.88;g.fillRect(x+w*(.18+i*.18),y-9,w*.075,18)});g.globalAlpha=1}
S.ohm={t:['What decides how much current flows?','ما الذي يحدد شدة التيار؟'],go:function(){
  var v=canvas(350,null,420),Vv=6,R=3,two=0,ph=0,W0=['one','series','parallel'];
  function now(){if(two===3){var q=LAW.lamp(Vv);return{R:q.R,I:q.I,P:q.I*Vv,T:q.T}}return LAW.circuit(Vv,R,W0[two])}
  function set(){var c=now();measure({current:[c.I,Math.max(.01,c.I*.01),.01],voltage:[Vv,.03,.1]})}
  function draw(t,dt){
    var c=now(),g=v.g,W=v.W,H=v.H,x0=W*.1,x1=W*.9,yt=H*.36,yb=H-42,mx=W/2;ph+=c.I*16*dt;
    backdrop(v,'board',function(b){wood(b,0,0,W,H,DARK?['#5a3018','#2c1509']:['#a5683c','#6d3a1c'],5);b.save();b.shadowColor='rgba(20,5,0,.6)';b.shadowBlur=16;b.shadowOffsetY=7;rounded(b,12,12,W-24,H-24,12,DARK?'#e2d5b8':'#f3e8cf');b.restore();for(var x=30;x<W-20;x+=22)for(var y=30;y<H-20;y+=22)dot(b,x,y,1.7,'rgba(90,60,20,.28)')});
    var red=['#e0604a','#7d2114'],blk=['#5a646a','#14181a'];
    var rr=Math.min(52,H*.15),ax=x1-rr*.7,ay=yt+(yb-yt)*.42;
    var top=[[mx-52,yb],[x0,yb],[x0,yt],[mx-(two===1?80:46),yt]],rt=[[mx+(two===1?80:46),yt],[ax,yt],[ax,ay-rr*.8]],dn=[[ax,ay+rr*.8],[ax,yb],[mx+58,yb]];cable(g,top,blk);cable(g,rt,red);cable(g,dn,red);
    var e='#ffe36b';flowDots(g,top,ph,24,e);flowDots(g,rt,ph,24,e);flowDots(g,dn,ph,24,e);
    if(two===1){resistor(g,mx-70,yt,54,R);resistor(g,mx+16,yt,54,R);line(g,mx-14,yt,mx+14,yt,'#c9d0d4',3)}else if(two===2){[-22,22].forEach(function(d){cable(g,[[mx-46,yt],[mx-46,yt+d],[mx-28,yt+d]],blk);cable(g,[[mx+46,yt],[mx+46,yt+d],[mx+28,yt+d]],red);resistor(g,mx-28,yt+d,56,R)})}
    else if(two===0)resistor(g,mx-34,yt,68,R);else{var br=clamp((c.T-900)/1900,0,1);glow(g,mx,yt-14,30+br*80,'255,214,120',.15+br*.8);rounded(g,mx-12,yt+2,24,20,3,across(g,mx-12,0,mx+12,0,MAT.brass));g.fillStyle='rgba(255,250,225,'+(.35+br*.5)+')';g.strokeStyle='rgba(90,80,60,.7)';g.lineWidth=1.6;g.beginPath();g.arc(mx,yt-16,21,0,7);g.fill();g.stroke();path(g,[[mx-6,yt+2],[mx-8,yt-14],[mx-4,yt-20],[mx,yt-14],[mx+4,yt-20],[mx+8,yt-14],[mx+6,yt+2]]);g.strokeStyle=br>.05?'rgb(255,'+Math.round(140+br*110)+','+Math.round(60+br*150)+')':'#5a5046';g.lineWidth=2.2;g.stroke()}
    if(two<3)tag(g,(two?'2 × ':'')+NU(R,'Ω'),mx,yt-(two===2?48:28),{W:W,c:'#4a2a10',f:'rgba(255,253,244,.92)'});
    [-46,-10,26].forEach(function(d){cell(g,mx+d-2,yb-14,32,28)});tag(g,NU(Vv,'V'),mx+8,yb-30,{W:W,c:'#4a2a10',f:'rgba(255,253,244,.92)'});
    var mxI=c.I<=1?1:c.I<=5?5:c.I<=10?10:c.I<=25?25:50;dial(g,ax-rr*.1,ay,rr,c.I,mxI,'A');dial(g,x0+rr*1.35,ay,rr,Vv,30,'V');
    outs([[['current','التيار'],c.I.toFixed(2),'','A'],[['total resistance','المقاومة الكلية'],f2(c.R),'','Ω'],[['power','القدرة'],f1(c.P),'','W']]);
  }
  slider(['voltage','الجهد'],1,24,Vv,1,function(n){Vv=n;set()},function(x){return NU(x,'V')});slider(['resistance','المقاومة'],1,20,R,1,function(n){R=n;set()},function(x){return NU(x,'Ω')});radio([['One resistor','مقاومة'],['Two in series','توالٍ'],['Two in parallel','توازٍ'],['A lamp','مصباح']],function(i){two=i;set()});set();run(draw)}};

S.charge={t:['How does a capacitor empty through a resistor?','كيف يفرغ المكثف شحنته عبر مقاومة؟'],go:function(){
  var v=canvas(350,null,420),R=10,C=470,V0=12,t0=0,on=false,hist=[];
  function tau(){return R*1e3*C*1e-6}function V(){return on?LAW.rc(V0,1,tau(),t0):V0}
  function set(){on=false;t0=0;hist=[];ST.v.time=0;m()}function m(){measure({voltage:[V(),.03,.01]})}
  function draw(t,dt){
    if(on&&t0<tau()*6){t0+=dt;hist.push([t0,V()])}ST.v.time=+t0.toFixed(1);m();
    var g=v.g,W=v.W,H=v.H,q=V()/V0,yb=H-30;room(v,H-118);var b={x:52,y:22,w:W-76,h:H-190};rounded(g,14,8,W-28,H-138,6,PAPER,'rgba(60,35,10,.25)');
    var T=Math.max(5,LAB.nice(tau()*5/5)*5),st=LAB.nice(T/5);for(var i=0;i<=T/st+.01;i++){var x=b.x+i*st/T*b.w;line(g,x,b.y,x,b.y+b.h,DARK?'rgba(150,195,200,.15)':'rgba(50,100,115,.16)',1);text(g,LAB.trim(i*st),x,b.y+b.h+16,T2,11)}for(i=0;i<=4;i++){var y=b.y+b.h-i/4*b.h;line(g,b.x,y,b.x+b.w,y,DARK?'rgba(150,195,200,.15)':'rgba(50,100,115,.16)',1);text(g,i*3,b.x-7,y+4,T2,11,'right')}
    line(g,b.x,b.y,b.x,b.y+b.h,INK,2);line(g,b.x,b.y+b.h,b.x+b.w,b.y+b.h,INK,2);text(g,U('V'),b.x+8,b.y+10,T1,12,'left');text(g,U('s'),b.x+b.w,b.y+b.h-8,T1,12,'right');
    if(hist.length>1){path(g,hist.map(function(p){return[b.x+Math.min(1,p[0]/T)*b.w,b.y+b.h-p[1]/V0*b.h]}));g.strokeStyle=C3;g.lineWidth=3.2;g.stroke()}
    var by=H-52,cx=W*.2;shade(g,cx,by+22,40,7,.4);cyl(g,cx-20,by-38,40,58,'blue');g.fillStyle='rgba(255,255,255,.75)';g.fillRect(cx+8,by-30,6,46);text(g,NU(C,'µF'),cx,by+40,DARK?'#f6ead0':'#fff3dc',11.5);
    cable(g,[[cx+20,by-20],[W*.38,by-20],[W*.38,by],[W*.44,by]],['#e0604a','#7d2114']);resistor(g,W*.47,by,W*.13,R);text(g,NU(R,'kΩ'),W*.535,by+34,DARK?'#f6ead0':'#fff3dc',11.5);cable(g,[[W*.64,by],[W*.72,by]],['#5a646a','#14181a']);dial(g,W*.84,by-12,Math.min(48,H*.13),V(),12,'V');
    if(on&&q>.02)for(i=0;i<6;i++){var z=((t*60*q+i*22)%130)/130;dot(g,cx+24+z*(W*.44-cx-24),z*(W*.44-cx-24)+cx+24<W*.38?by-20:by,2.6,'#ffe36b')}
    outs([[['time','الزمن'],t0.toFixed(1),'','s'],[['voltage','الجهد'],V().toFixed(2),'','V'],[['time constant RC','ثابت الزمن RC'],f2(tau()),'','s'],[['charge left','الشحنة الباقية'],f2(V()*C/1000),'','mC']]);
  }
  slider(['resistance','المقاومة'],2,50,R,1,function(n){R=n;set()},function(x){return NU(x,'kΩ')});slider(['capacitance','السعة'],100,1000,C,10,function(n){C=n;set()},function(x){return NU(x,'µF')});btn(['Start emptying','ابدأ التفريغ'],function(){set();on=true;if(CALM)t0=tau()},false,'pri');btn(['Charge it again','اشحنه من جديد'],set);set();run(draw)}};

S.heat={t:['Why does some metal warm faster than other metal?','لماذا يسخن معدن أسرع من آخر؟'],go:function(){
  var v=canvas(340,draw,410),P=50,m=1,mn=5,k=0,wrap=1,MT=[['alu',902],['copper',385],['iron',450],['water',4186]];
  function draw(){
    var g=v.g,by=v.H-56,T=Math.min(100,LAW.heat(P,m,MT[k][1],wrap?0:1.6,mn*60)),cx=v.W*(WIDE?.42:.4),s=Math.cbrt(m*1000/({alu:2.7,copper:8.96,iron:7.87,water:1})[MT[k][0]])*(WIDE?13:11),w=Math.max(70,s*1.15),h=Math.max(66,s);room(v,by);
    shade(g,cx,by+6,w*.8,10,.45);block(g,cx-w*.8,by-9,w*1.6,10,'wood',{d:16});var y=by-9-h;if(k===3)vessel(g,cx-w/2,y-14,w,h+14,{level:.88,c:'rgba(96,170,210,'});else{block(g,cx-w/2,y,w,h,MT[k][0],{d:18});if(wrap){g.globalAlpha=.55;rounded(g,cx-w/2-7,y-2,w+8,h+2,6,'#d8c39a','#a58a55');g.globalAlpha=1;for(var i=0;i<5;i++)line(g,cx-w/2-5,y+8+i*h/5,cx+w/2-1,y+14+i*h/5,'rgba(120,90,40,.35)',1.4)}}
    if(P>0&&mn>0)glow(g,cx-w*.18,y+h*.5,w*.7,'255,120,50',Math.min(.6,(T-20)/110));rod(g,cx-w*.18,y-44,cx-w*.18,y+h*.35,9,'steel');cable(g,[[cx-w*.18,y-44],[cx-w*.18-16,y-62],[34,y-62],[34,by-60]],['#e0604a','#7d2114']);
    var tx=cx+w*.22,th=h*.55+96;rounded(g,tx-5,y+h*.55-th,10,th,5,'rgba(235,245,248,.85)','rgba(80,105,115,.7)');var lv=clamp((T+0)/100,0,1)*(th-34);rounded(g,tx-1.8,y+h*.55-14-lv,3.6,lv+8,1.6,'#c8432f');ball(g,tx,y+h*.55-5,5.5,'red');
    var X=v.W-(WIDE?176:136),bw=WIDE?146:114;lcd(g,X,26,bw,48,T.toFixed(1),'°C',{t:''});lcd(g,X,92,bw,48,f1(P*mn*60/1000),'kJ');lcd(g,X,158,bw,48,String(mn),'min');
    outs([[['temperature','الحرارة'],T.toFixed(1),'','°C'],[['energy in','الطاقة الداخلة'],f1(P*mn*.06),'','kJ'],[['warmed by','ارتفعت'],(T-20).toFixed(1),'','°C']]);
    measure({'temperature':[T,mn?.25:.1,.1],rise:[T-20,mn?.25:.1,.1]});
  }
  slider(['time','الزمن'],0,20,mn,1,function(n){mn=n;draw()},function(x){return NU(x,'min')});slider(['heater power','قدرة السخّان'],0,100,P,5,function(n){P=n;draw()},function(x){return NU(x,'W')});slider(['mass','الكتلة'],.5,2,m,.1,function(n){m=n;draw()},function(x){return NU(f1(x),'kg')});
  radio([['Aluminium','ألومنيوم'],['Copper','نحاس'],['Iron','حديد'],['Water','ماء']],function(i){k=i;draw()});var b=btn(['Take the wrapping off','انزع الغلاف'],function(){wrap=1-wrap;b.textContent=L(wrap?['Take the wrapping off','انزع الغلاف']:['Wrap it','لفّه بالغلاف']);draw()});draw()}};

S.gas={t:['What happens to the pressure when you squeeze a gas or heat it?','ماذا يحدث للضغط حين تضغط الغاز أو تسخّنه؟'],go:function(){
  var v=canvas(340,null,410),V=50,C=20,n=2,P=[],rn=seeded(4);for(var i=0;i<78;i++)P.push([rn(),rn(),rn()*6.28]);
  function kPa(){return LAW.gas(n/1000,C,V*1e-6)/1000}function set(){measure({pressure:[kPa(),kPa()*.008,1]})}
  function draw(t,dt){
    var by=v.H-56,g=v.g,p=kPa(),cy=by-66,x0=WIDE?186:132,px=(v.W-x0-70)/66,w=V*px,h=76,sp=Math.sqrt((C+273)/293)*150;room(v,by);
    [x0+8,x0+62*px].forEach(function(x){block(g,x-10,by-24,20,25,'iron',{d:9})});shade(g,x0+w/2,by+5,v.W*.36,9,.4);
    var hot=clamp((C+20)/140,0,1),a=g.createLinearGradient(0,cy-h/2,0,cy+h/2);a.addColorStop(0,'rgba(225,240,245,.55)');a.addColorStop(.5,'rgba(210,230,238,.22)');a.addColorStop(1,'rgba(150,180,190,.5)');rounded(g,x0,cy-h/2,64*px,h,8,a,DARK?'rgba(225,240,245,.7)':'rgba(70,95,105,.75)',2.2);
    g.save();g.beginPath();g.rect(x0+3,cy-h/2+3,w-6,h-6);g.clip();if(C>30)glow(g,x0+w/2,cy,w*.6,'255,140,60',hot*.4);P.slice(0,n*26).forEach(function(q){var W0=Math.max(8,w-14),H0=h-14;q[0]+=Math.cos(q[2])*sp*dt/W0;q[1]+=Math.sin(q[2])*sp*dt/H0;if(q[0]<0||q[0]>1){q[2]=PI-q[2];q[0]=clamp(q[0],0,1)}if(q[1]<0||q[1]>1){q[2]=-q[2];q[1]=clamp(q[1],0,1)}ball(g,x0+7+q[0]*W0,cy-H0/2+q[1]*H0,3.8,hot>.6?'red':hot<.2?'blue':'teal')});g.restore();
    rounded(g,x0+w,cy-h/2+3,13,h-6,2,across(g,0,cy-h/2,0,cy+h/2,MAT.rubber));rod(g,x0+w+13,cy,Math.min(v.W-14,x0+w+13+58*px),cy,16,'steel');block(g,Math.min(v.W-26,x0+w+10+58*px),cy-26,12,52,'iron',{d:5});
    for(i=0;i<=6;i++){line(g,x0+i*10*px,cy+h/2,x0+i*10*px,cy+h/2+7,T1,1.8);text(g,i*10,x0+i*10*px,cy+h/2+22,T1,11.5)}text(g,U('cm³'),x0+64*px,cy-h/2-9,T2,11.5,'right');
    rod(g,x0-26,cy,x0+2,cy,10,'brass');var r=WIDE?62:48;dial(g,x0-26-r+8,cy-r*.55,r,p,p<=200?200:600,'kPa');rod(g,x0-26-r+8,cy+r*.4,x0-26-r+8,cy+r*.4+3,8,'brass');
    if(C>30){for(i=0;i<3;i++)glow(g,x0+w*.25+i*w*.25,cy+h/2+15,16,'255,140,50',hot*.8)}
    outs([[['pressure','الضغط'],Math.round(p),'','kPa'],[['volume','الحجم'],V,'','cm³'],[['pressure × volume','الضغط × الحجم'],Math.round(p*V)]]);
  }
  slider(['volume','الحجم'],10,60,V,2,function(x){V=x;set()},function(x){return NU(x,'cm³')});slider(['temperature','الحرارة'],-20,120,C,5,function(x){C=x;set()},function(x){return NU(minus(x),'°C')});slider(['amount of gas','كمية الغاز'],1,3,n,.5,function(x){n=x;set()},function(x){return N(f1(x))+' × ١٠⁻³ mol'.replace('١٠',AR?'١٠':'10')});set();run(draw)}};

S.halflife={t:['Can you predict decay when no one atom can be predicted?','هل يمكن توقّع التحلل ولا يمكن توقّع ذرة واحدة؟'],go:function(){
  var v=canvas(340,null,410),T=70,t0=0,src=0,NN=400,U0,H=[70,110,35],flash=0;
  function seedAll(){U0=[];for(var i=0;i<NN;i++)U0.push(-Math.log(1-Math.random())/Math.LN2)}
  function set(){T=H[src];measure({count:[LAW.decay(600,T,t0)+5,'poisson',1]})}
  function draw(t,dt){
    var g=v.g,by=v.H-50;room(v,by);var n=WIDE?25:20,rows=NN/n,s=Math.min((v.W*(WIDE?.6:.62)-20)/n,(by-40)/rows),left=0,x0=18,y0=20;block(g,x0-6,y0-4,n*s+12,rows*s+10,'iron',{d:10});rounded(g,x0-2,y0,n*s+4,rows*s+2,3,DARK?'#0f171b':'#20303a');
    U0.forEach(function(u,i){var live=u>t0/T,x=x0+(i%n+.5)*s,y=y0+(Math.floor(i/n)+.5)*s;if(live){left++;ball(g,x,y,s*.36,'gold')}else dot(g,x,y,s*.27,'#46565e')});
    if(left&&!CALM){flash+=dt*Math.max(.4,left/40);if(flash>1)flash=0;var k=Math.floor(t*7*left/NN)%NN;if(U0[k]>t0/T)glow(g,x0+(k%n+.5)*s,y0+(Math.floor(k/n)+.5)*s,s*1.6,'140,255,200',.8)}
    var X=x0+n*s+30,bw=v.W-X-20;rod(g,X+10,by-28,X+bw-6,by-28,24,'steel');rounded(g,X-2,by-38,12,20,3,'#1c2023');shade(g,X+bw/2,by+4,bw*.6,7,.4);lcd(g,X,60,bw-10,52,ST.last==null?'–':String(ST.last),'',{t:L(['counts in 10 s','عدّات في ١٠ ث'])});dial(g,X+bw/2-4,180,Math.min(44,bw*.4),LAW.decay(60,T,t0),60,'/s');
    outs([[['time','الزمن'],t0,'','s'],[['atoms left','الذرات الباقية'],left],[['expected','المتوقع'],Math.round(LAW.decay(NN,T,t0))]]);
  }
  slider(['time','الزمن'],0,400,t0,10,function(x){t0=x;set()},function(x){return NU(x,'s')});radio([['Protactinium','بروتكتينيوم'],['Unknown A','مجهول أ'],['Unknown B','مجهول ب']],function(i){src=i;seedAll();set()});btn(['New sample','عيّنة جديدة'],function(){seedAll()});ST.took=function(r){ST.last=r[0]};seedAll();set();run(draw)}};

S.moon={t:['Why does the Moon seem to change its shape?','لماذا يبدو القمر كأنه يغيّر شكله؟'],go:function(){
  var v=canvas(330,draw,400),d=7,img=null,R=0;
  var MARIA=[[-.18,.42,.3],[-.45,.18,.36],[.28,.3,.2],[.42,.1,.2],[.5,-.08,.17],[.62,.32,.1],[-.35,-.32,.22],[-.62,-.05,.2],[.12,.05,.12]],TYCHO=[-.12,-.68];
  function face(){
    R=Math.round(Math.min(v.H*.38,v.W*.29));var s=2,n=Math.round(R*s),c=document.createElement('canvas');c.width=c.height=2*n;var g=c.getContext('2d'),D=g&&g.createImageData?g.createImageData(2*n,2*n):null;if(!D||!D.data){img=c;return}var a=2*PI*d/29.530588,sx=Math.sin(a),sz=-Math.cos(a),r=seeded(9),CR=[];for(var i=0;i<90;i++){var q=r()*6.28,w=Math.sqrt(r())*.95;CR.push([Math.cos(q)*w,Math.sin(q)*w,.012+r()*r()*.06])}
    var alb=new Float32Array(4*n*n);for(var y=-n;y<n;y++)for(var x=-n;x<n;x++){var X=x/n,Y=-y/n,z2=1-X*X-Y*Y,j=(y+n)*2*n+x+n;if(z2<=0)continue;var h=.86;MARIA.forEach(function(m){var e=((X-m[0])*(X-m[0])+(Y-m[1])*(Y-m[1]))/(m[2]*m[2]);if(e<1.3)h-=.3*Math.max(0,1-e*.77)});var tq=Math.hypot(X-TYCHO[0],Y-TYCHO[1]),ta=Math.atan2(Y-TYCHO[1],X-TYCHO[0]);h+=.16*Math.exp(-tq*3)*(Math.pow(Math.abs(Math.sin(ta*6.5)),6)+(tq<.05?1:0));h+=.05*Math.sin(X*23+Y*9)*Math.sin(Y*31-X*13);alb[j]=h}
    CR.forEach(function(k){for(var y=Math.floor((-k[1]-k[2]*1.3)*n);y<(-k[1]+k[2]*1.3)*n;y++)for(var x=Math.floor((k[0]-k[2]*1.3)*n);x<(k[0]+k[2]*1.3)*n;x++){if(x<-n||x>=n||y<-n||y>=n)continue;var e=Math.hypot(x/n-k[0],-y/n-k[1])/k[2],j=(y+n)*2*n+x+n;if(alb[j]&&e<1.3)alb[j]+=e<.8?-.07:.1*(1-Math.abs(e-1)/.3)}});
    for(y=-n;y<n;y++)for(x=-n;x<n;x++){X=x/n;Y=-y/n;z2=1-X*X-Y*Y;j=(y+n)*2*n+x+n;if(z2<=0)continue;var li=X*sx+Math.sqrt(z2)*sz,b=li>0?Math.pow(li,.55)*alb[j]:0,e2=.045*alb[j];b=Math.min(1,b*1.12+e2);D.data[j*4]=255*b;D.data[j*4+1]=247*b;D.data[j*4+2]=230*b;D.data[j*4+3]=255*Math.min(1,z2*n*.6)}g.putImageData(D,0,0);img=c}
  function draw(){
    face();var g=v.g,lit=LAW.moonLit(d),cx=v.W*(WIDE?.33:.35),cy=v.H*.47;night(v,'m');glow(g,cx,cy,R*1.7,'255,246,220',.1+lit*.22);g.drawImage(img,cx-R,cy-R,2*R,2*R);
    var X=v.W*(WIDE?.77:.79),Y=v.H*.48,r=Math.min(v.W*.16,v.H*.29),a=2*PI*d/29.530588;for(var i=0;i<5;i++){var yy=Y-r+i*r*.5;arrow(g,v.W-4,yy,v.W-24,yy,'rgba(255,217,138,.8)',2)}g.strokeStyle='rgba(255,240,210,.35)';g.lineWidth=1.3;g.setLineDash([3,5]);g.beginPath();g.arc(X,Y,r,0,7);g.stroke();g.setLineDash([]);
    var half=function(x,y,q,c,k){dot(g,x,y,q,k);g.fillStyle=c;g.beginPath();g.arc(x,y,q,-PI/2,PI/2);g.fill()};half(X,Y,11,'#6fb0e0','#16304c');var mx=X+Math.cos(a)*r,my=Y-Math.sin(a)*r;half(mx,my,8,'#fff6df','#3a3d46');line(g,X,Y,mx+(X-mx)*.2,my+(Y-my)*.2,'rgba(140,226,204,.7)',1.4);
    text(g,L(['Earth','الأرض']),X,Y+28,'#dfe9ff',11.5);text(g,L(['sunlight','ضوء الشمس']),v.W-8,Y-r-14,'#ffd98a',11.5,'right');text(g,L(['seen from Earth','كما يُرى من الأرض']),cx,v.H-16,'#e6dcc4',12);text(g,L(['seen from above','من أعلى']),X,v.H-16,'#e6dcc4',12);
    var k=lit;outs([[['Hijri day','اليوم الهجري'],d],[['lit','المضاء'],Math.round(k*100),'','%'],[['name','الاسم'],L(d<2?['new moon','محاق']:d<7?['crescent','هلال']:d<9?['first half','تربيع أول']:d<14?['growing','أحدب متزايد']:d<17?['full','بدر']:d<21?['shrinking','أحدب متناقص']:d<24?['last half','تربيع أخير']:['old crescent','هلال أخير'])]]);measure({lit:[k*100,.8,1]});
  }
  slider(['day of the month','يوم الشهر'],1,29,d,1,function(n){d=n;draw()});draw()}};

S.shadow={t:['How does a stick’s shadow change through the day?','كيف يتغير ظل العصا خلال اليوم؟'],go:function(){
  var v=canvas(340,draw,420),h=10,pl=0,mo=0,LAT=[21.42,30.05,51.5,-6.2],DAY=[80,172,355];
  function draw(){
    var g=v.g,lat=LAT[pl],n=DAY[mo],W=v.W,gy=v.H*.68,cx=W*.5,R=Math.min(W*.44,gy-34),alt=LAW.sunHigh(lat,n,h),az=LAW.sunAz(lat,n,h),V3=function(al,z){return[Math.cos(al*RAD)*Math.sin(z*RAD),Math.cos(al*RAD)*Math.cos(z*RAD),Math.sin(al*RAD)]},s=V3(alt,az),up=alt>0,Q=function(p){return[cx-p[0]*R,gy-p[2]*R-(-p[1])*R*.16]};
    var k=clamp(alt/18,0,1),mix=function(a,b){return a.map(function(x,i){return Math.round(x+(b[i]-x)*k)}).join(',')},a=g.createLinearGradient(0,0,0,gy);a.addColorStop(0,'rgb('+mix([28,38,74],[92,160,212])+')');a.addColorStop(1,'rgb('+mix([236,150,92],[240,232,208])+')');g.fillStyle=a;g.fillRect(0,0,W,gy);
    a=g.createLinearGradient(0,gy,0,v.H);a.addColorStop(0,'rgb('+mix([128,96,70],[222,200,158])+')');a.addColorStop(1,'rgb('+mix([86,60,42],[186,156,108])+')');g.fillStyle=a;g.fillRect(0,gy,W,v.H-gy);
    g.strokeStyle='rgba(90,60,25,.22)';g.lineWidth=1;for(var i=-9;i<=9;i++)line(g,cx+i*26,gy,cx+i*74,v.H,g.strokeStyle,1);for(i=1;i<5;i++)line(g,0,gy+i*i*6.5,W,gy+i*i*6.5,g.strokeStyle,1);
    g.setLineDash([2,6]);g.strokeStyle=k>.4?'rgba(255,255,255,.75)':'rgba(255,226,164,.6)';g.lineWidth=1.8;g.beginPath();var on=0;for(var q=4;q<=20;q+=.2){var al=LAW.sunHigh(lat,n,q);if(al<0)continue;var p=Q(V3(al,LAW.sunAz(lat,n,q)));on++?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])}g.stroke();g.setLineDash([]);
    var st=v.H*.2,by=gy+26,len=LAW.shade(lat,n,h),noon=LAW.shade(lat,n,12);if(up){p=Q(s);glow(g,p[0],p[1],70,'255,236,170',.85);dot(g,p[0],p[1],14,'#fff6d2')}
    if(up){var ex=s[0]/s[2]*st,ey=-s[1]/s[2]*st*.36,q2=Math.min(1,W*1.2/(Math.hypot(ex,ey)||1));g.save();g.beginPath();g.rect(0,gy,W,v.H-gy);g.clip();g.strokeStyle='rgba(50,28,8,.5)';g.lineWidth=9;g.beginPath();g.moveTo(cx,by);g.lineTo(cx+ex*q2,by+ey*q2);g.stroke();g.restore()}
    shade(g,cx,by+2,16,5,.5);rod(g,cx,by+1,cx,by-st,9,'wood');ball(g,cx,by-st,6,'brass');text(g,L(['east','الشرق']),W-10,gy-8,'#3b2a14',11.5,'right');text(g,L(['west','الغرب']),10,gy-8,'#3b2a14',11.5,'left');
    var ex2=up?len-noon:NaN,nm=!up?['the sun is down','الشمس غائبة']:h<11.95?['morning','الضحى']:h<12.05?['the sun is at its highest','الشمس في أعلى موضع']:ex2<1?['afternoon: the shadow is growing','بعد الزوال: الظل يطول']:ex2<2?['one stick beyond midday','زاد بمقدار طول العصا']:['two sticks beyond midday','زاد بمقدار مثلي العصا'];
    outs([[['time','الوقت'],Math.floor(h+1e-6)+':'+('0'+Math.round(((h+1e-6)%1)*60)).slice(-2)],[['shadow ÷ stick','الظل ÷ العصا'],up&&len<50?len.toFixed(2):'–'],[['beyond midday','زيادة على ظل الزوال'],up&&h>=12&&len<50?Math.max(0,ex2).toFixed(2):'–'],[['the sky','السماء'],L(nm)]]);
    measure({shadow:up&&len<20?[len*100,1.2,1]:[null],'sun height':up?[alt,.5,1]:[null]});ST.block=up&&len<20?null:['The shadow is too long to measure now. Choose a time nearer midday.','الظل أطول من أن يُقاس الآن. اختر وقتًا أقرب إلى الظهر.'];
  }
  slider(['time of day','وقت اليوم'],6.2,17.9,h,.1,function(n){h=n;draw()},function(x){return N(Math.floor(x+1e-6)+':'+('0'+Math.round(((x+1e-6)%1)*60)).slice(-2))});radio([['Makkah','مكة'],['Cairo','القاهرة'],['London','لندن'],['Jakarta','جاكرتا']],function(i){pl=i;draw()});var keep=ST.sel;radio([['21 March','٢١ مارس'],['21 June','٢١ يونيو'],['21 December','٢١ ديسمبر']],function(i){mo=i;draw()});ST.note=['The time here is by the sun: 12:00 is when it is highest where you are.','الوقت هنا بحسب الشمس: الساعة ١٢ هي حين تبلغ أعلى موضع في مكانك.'];ST.read=function(k){return k==='@place'?pl:k==='@date'?mo:undefined};draw()}};

S.season={t:['Why are the days longer in summer?','لماذا يطول النهار في الصيف؟'],go:function(){
  var v=canvas(340,draw,410),lat=30,n=172,MN=[['January','يناير'],['February','فبراير'],['March','مارس'],['April','أبريل'],['May','مايو'],['June','يونيو'],['July','يوليو'],['August','أغسطس'],['September','سبتمبر'],['October','أكتوبر'],['November','نوفمبر'],['December','ديسمبر']],ML=[31,28,31,30,31,30,31,31,30,31,30,31];
  function date(d){for(var m=0;m<11&&d>ML[m];m++)d-=ML[m];return N(d)+' '+L(MN[m])}
  function draw(){
    var g=v.g,D=LAW.tilt(n),dl=LAW.dayLong(lat,n),hi=90-Math.abs(lat-D),cx=v.W*(WIDE?.36:.37),cy=v.H*.47,R=Math.min(v.W*.29,v.H*.36);night(v,'s');
    for(var i=-3;i<=3;i++)arrow(g,v.W-6,cy+i*R*.32,v.W-40,cy+i*R*.32,'rgba(255,217,138,.75)',2.4);
    /* seen from the side of the sunlight: the axis leans towards or away from the sun by its declination */
    g.save();g.translate(cx,cy);g.rotate(D*RAD);g.translate(-cx,-cy);line(g,cx,cy-R*1.22,cx,cy+R*1.22,'rgba(255,240,210,.8)',2);earth(g,cx,cy,R,lat>0?40:120,0,0);g.restore();
    g.save();g.beginPath();g.arc(cx,cy,R+.5,0,7);g.clip();var q=g.createLinearGradient(cx-R*.1,0,cx+R*.1,0);q.addColorStop(0,'rgba(2,6,16,.82)');q.addColorStop(1,'rgba(2,6,16,0)');g.fillStyle=q;g.fillRect(cx-R-2,cy-R-2,2*R+4,2*R+4);g.restore();
    var a=D*RAD,y=-Math.sin(lat*RAD)*R,w=Math.cos(lat*RAD)*R,T=function(x,y){return[cx+x*Math.cos(a)-y*Math.sin(a),cy+x*Math.sin(a)+y*Math.cos(a)]},p=T(-w,y),z=T(w,y),xm=-y*Math.tan(-a)*-1,c=clamp(y*Math.tan(a),-w,w),m=T(c,y);line(g,p[0],p[1],m[0],m[1],'#7f95c9',4);line(g,m[0],m[1],z[0],z[1],'#ffd15e',5);ball(g,z[0],z[1],6,'red');
    text(g,L(['night','ليل']),cx-R*.62,cy+R*1.24,'#a9b8e0',12);text(g,L(['day','نهار']),cx+R*.62,cy+R*1.24,'#ffd98a',12);
    var X=v.W*(WIDE?.8:.82),r=Math.min(v.W*.13,62),Y=v.H*.72;dot(g,X,Y,r+3,'#6b3a1f');dot(g,X,Y,r,'#17203a');g.fillStyle='#ffd98a';g.beginPath();g.moveTo(X,Y);g.arc(X,Y,r,-PI/2-dl/24*PI,-PI/2+dl/24*PI);g.closePath();g.fill();for(i=0;i<24;i++){var t=i/12*PI;line(g,X+Math.cos(t)*r*.88,Y+Math.sin(t)*r*.88,X+Math.cos(t)*r,Y+Math.sin(t)*r,i%6?'rgba(255,255,255,.4)':'#fff',i%6?1:2)}tag(g,NU(f1(dl),'h'),X,Y+r+18,{W:v.W,c:'#f6ead0',f:'rgba(8,12,24,.7)',b:'rgba(255,240,210,.2)'});
    var hm=function(t){t=((t%24)+24)%24;var h=Math.floor(t),mi=Math.round((t-h)*60);if(mi===60){h++;mi=0}return h+':'+('0'+mi).slice(-2)};
    outs([[['daylight','طول النهار'],f1(dl),'','h'],[['sunrise by the sun','الشروق بحسب الشمس'],dl>0&&dl<24?hm(12-dl/2):'–'],[['sun at noon','ارتفاع الشمس ظهرًا'],f1(hi),'','°']]);measure({daylight:[dl,.05,.1],'noon sun':[hi,.5,1]});
  }
  slider(['day of the year','يوم السنة'],1,365,n,1,function(x){n=x;draw()},date);slider(['latitude','خط العرض'],-65,65,lat,1,function(x){lat=x;draw()},function(x){return N(Math.abs(x))+'° '+L(x>0?['north','شمالًا']:x<0?['south','جنوبًا']:['the equator','خط الاستواء'])});ST.onland=draw;draw()}};
