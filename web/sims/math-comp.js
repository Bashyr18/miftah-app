/* Maths, computing, engineering, and Arabic on the same bench and squared paper. */
'use strict';

/* ---------- maths ---------- */
S.triangle={t:['Drag any corner. What happens to the sides and the angles?','اسحب أي ركن وانظر كيف تستجيب الأضلاع والزوايا.'],go:function(){
  var v=canvas(320,draw,390),p=[{x:v.W*.22,y:v.H*.78},{x:v.W*.78,y:v.H*.8},{x:v.W*.5,y:v.H*.18}];
  function dist(a,b){return Math.hypot(a.x-b.x,a.y-b.y)/16}
  function draw(){
    paper(v);var g=v.g;
    g.fillStyle=DARK?'rgba(217,178,111,.18)':'rgba(158,115,40,.14)';g.strokeStyle=C1;g.lineWidth=2.8;
    path(g,p.map(function(q){return[q.x,q.y]}),true);g.fill();g.stroke();
    var a=dist(p[1],p[2]),b=dist(p[0],p[2]),c=dist(p[0],p[1]),tr=LAW.triAngles(a,b,c),m=Math.max(tr.A,tr.B,tr.C);
    [0,1,2].forEach(function(i){pin(g,p[i].x,p[i].y,['teal','red','blue'][i],9)});
    mark();
    tag(g,Math.round(tr.A)+'°',p[0].x,p[0].y-20,{W:v.W});tag(g,Math.round(tr.B)+'°',p[1].x,p[1].y-20,{W:v.W});tag(g,Math.round(tr.C)+'°',p[2].x,p[2].y-20,{W:v.W});
    outs([[['side a','الضلع a'],f1(a)],[['side b','الضلع b'],f1(b)],[['side c','الضلع c'],f1(c)],[['angles','الزوايا'],Math.round(tr.A)+'° '+Math.round(tr.B)+'° '+Math.round(tr.C)+'°'],[['sum','المجموع'],'180°'],[['area','المساحة'],f1(tr.area)],[['type','النوع'],L(m>91?['obtuse','منفرج']:m>89?['right','قائم']:['acute','حاد'])]]);
    ST.v.a=+f1(a);ST.v.b=+f1(b);measure({area:[tr.area,0,.1],largest:[m,0,1]});
  }
  var mark=drag(v,p,draw,40);draw()}};

S.polynomial={t:['Move the sliders and watch how the roots shift.','حرّك المؤشرات وراقب كيف تتحرك الجذور.'],go:function(){
  var v=canvas(310,draw,380),a=.3,b=-.5,c=-1.5,d=1;
  function f(x){return LAW.poly(a,b,c,d,x)}
  function draw(){
    var ax=axes(v,-5,5,-8,8,{x:'x',y:'f(x)'});ax.plot(f,C1,3);
    var rs=[],pv=f(-5);
    for(var x=-5+.02;x<=5;x+=.02){var y=f(x);if(pv*y<=0){rs.push(f1(x));pin(v.g,ax.X(x),ax.Y(0),'red',6)}pv=y}
    pin(v.g,ax.X(0),ax.Y(clamp(d,-8,8)),'teal',6);
    outs([[['y-intercept','تقاطع y'],f2(d)],[['real roots','الجذور'],rs.length?rs.join(', '):L(['none','لا يوجد'])],[['f(x)','f(x)'],f1(a)+'x³ + '+f1(b)+'x² + '+f1(c)+'x + '+f1(d)]]);
    measure({'y-intercept':[d,0,.1],roots:[rs.length,0,1]});
  }
  [['x³',-2,2,a,function(n){a=n}],['x²',-3,3,b,function(n){b=n}],['x',-5,5,c,function(n){c=n}],['1',-6,6,d,function(n){d=n}]].forEach(function(s){slider(s[0],s[1],s[2],s[3],.1,function(n){s[4](n);draw()},function(x){return N(minus(f1(x)))})});draw()}};

S.line={t:['In y = mx + c, what does each number change?','في y = mx + c، ماذا يغيّر كل عدد؟'],go:function(){
  var v=canvas(310,draw,380),m0=1,c=0;
  function draw(){
    var ax=axes(v,-10,10,-10,10,{x:'x',y:'y'});ax.plot(function(x){return m0*x+c},C2,3);
    pin(v.g,ax.X(0),ax.Y(c),'red',7);if(m0)pin(v.g,ax.X(clamp(-c/m0,-10,10)),ax.Y(0),'blue',7);
    outs([[['slope','الميل'],f2(m0)],[['crosses y at','يقطع y عند'],f2(c)],[['crosses x at','يقطع x عند'],m0?f2(-c/m0):'–']]);
    measure({'x-intercept':m0?[-c/m0,0,.01]:[null]});
  }
  slider('m',-5,5,m0,.25,function(n){m0=n;draw()},function(x){return N(minus(f2(x)))});
  slider('c',-8,8,c,.5,function(n){c=n;draw()},function(x){return N(minus(f1(x)))});draw()}};

S.pythag={t:['Drag the corner and compare the three squares.','اسحب الركن وقارن المربعات الثلاثة.'],go:function(){
  var v=canvas(320,draw,390),o={x:v.W*.26,y:v.H*.74},p=[{x:v.W*.64,y:v.H*.3}];
  function draw(){
    paper(v);var g=v.g,a=Math.max(16,p[0].x-o.x),b=Math.max(16,o.y-p[0].y);p[0].x=o.x+a;p[0].y=o.y-b;
    /* squares on legs a and b */
    g.fillStyle=DARK?'rgba(94,200,192,.14)':'rgba(18,122,113,.13)';g.strokeStyle=C2;g.lineWidth=1.5;g.fillRect(o.x,o.y,a,Math.min(a,v.H-o.y-12));g.strokeRect(o.x,o.y,a,Math.min(a,v.H-o.y-12));
    g.fillStyle=DARK?'rgba(143,168,255,.14)':'rgba(53,82,181,.12)';g.strokeStyle=C4;g.fillRect(p[0].x,p[0].y,Math.min(b,v.W-p[0].x-12),b);g.strokeRect(p[0].x,p[0].y,Math.min(b,v.W-p[0].x-12),b);
    /* triangle */
    g.fillStyle=DARK?'rgba(217,178,111,.24)':'rgba(158,115,40,.18)';g.strokeStyle=C1;g.lineWidth=2.8;
    path(g,[[o.x,o.y],[p[0].x,o.y],[p[0].x,p[0].y]],true);g.fill();g.stroke();
    g.strokeRect(p[0].x-14,o.y-14,14,14);
    pin(g,p[0].x,p[0].y,'red',9);mark();
    var A=a/22,B=b/22,Cc=Math.hypot(A,B);
    tag(g,'a = '+f1(A),o.x+a/2,o.y+22,{W:v.W});tag(g,'b = '+f1(B),p[0].x+36,o.y-b/2,{W:v.W});tag(g,'c = '+f2(Cc),(o.x+p[0].x)/2-24,(o.y+p[0].y)/2-12,{W:v.W});
    outs([['a',f1(A)],['b',f1(B)],['a² + b²',f1(A*A+B*B)],['c',f2(Cc)],['c²',f1(Cc*Cc)]]);
    ST.v.a=+f1(A);ST.v.b=+f1(B);measure({c:[Cc,0,.01],a:[A,0,.1],b:[B,0,.1]});
  }
  var mark=drag(v,p,draw,40);draw()}};

S.fraction={t:['Shade two bars to compare fractions and find equal amounts.','ظلّل شريطين لمقارنة الكسور وإيجاد الكسور المتكافئة.'],go:function(){
  var v=canvas(240,draw,280),left=26,w=v.W-52,pointer=null,active=null;
  var bars=[{n:1,d:2,y:58,title:['Bar 1','الشريط ١'],top:['top 1','بسط ١'],bottom:['bottom 1','مقام ١']},{n:2,d:3,y:152,title:['Bar 2','الشريط ٢'],top:['top 2','بسط ٢'],bottom:['bottom 2','مقام ٢']}];
  function draw(){
    paper(v,{plain:1});var g=v.g;
    bars.forEach(function(b,i){
      var col=i?C2:C1,f=b.n/b.d,x=left+f*w;
      text(g,L(b.title)+': '+b.n+'/'+b.d,AR?v.W-left:left,b.y-12,T1,15,AR?'right':'left',700);
      text(g,f2(f)+' · '+f1(f*100)+'%',AR?left:v.W-left,b.y-12,T2,13,AR?'left':'right');
      rounded(g,left,b.y,w,40,10,DARK?'rgba(255,255,255,.06)':'rgba(90,60,20,.08)',col,1.5);
      if(f>0)rounded(g,left,b.y,f*w,40,Math.min(10,f*w/2),col);
      for(var j=1;j<b.d;j++)line(g,left+j*w/b.d,b.y+2,left+j*w/b.d,b.y+38,j<b.n?PAPER:col,1.5);
      line(g,x,b.y+40,x,b.y+54,col,2.2);dot(g,x,b.y+54,4,col);
    });
    var a=bars[0],b=bars[1],diff=a.n*b.d-b.n*a.d;
    outs([[['first','الأول'],a.n+'/'+a.d+' = '+f2(a.n/a.d)],[['second','الثاني'],b.n+'/'+b.d+' = '+f2(b.n/b.d)],[['compare','المقارنة'],diff===0?'=':diff>0?'>':'<',diff===0?['Equal','متساويان']:diff>0?['Bar 1 is greater','الشريط ١ أكبر']:['Bar 2 is greater','الشريط ٢ أكبر']]]);
    measure({first:[a.n/a.d,0,.01],second:[b.n/b.d,0,.01]});
  }
  bars.forEach(function(b){
    var group=document.createElement('fieldset'),legend=document.createElement('legend');legend.textContent=L(b.title);group.appendChild(legend);$('ctl').appendChild(group);
    b.slider=slider(b.top,0,b.d,b.n,1,function(n){b.n=n;draw()},null,group);
    slider(b.bottom,1,12,b.d,1,function(n){b.d=n;b.slider.max=n;if(b.n>n)b.slider.setValue(n);else draw()},null,group);
  });
  function shadeBar(p){var n=clamp(Math.round((p.x-left)/w*active.d),0,active.d);if(n!==active.n)active.slider.setValue(n)}
  v.c.classList.add('interactive');v.c.onpointerdown=function(e){if(pointer!==null||e.button!==0)return;var p=point(v,e);active=bars.find(function(b){return p.y>=b.y-6&&p.y<=b.y+46});if(!active)return;pointer=e.pointerId;v.c.setPointerCapture(pointer);shadeBar(p)};
  v.c.onpointermove=function(e){if(e.pointerId===pointer)shadeBar(point(v,e))};v.c.onlostpointercapture=function(){pointer=null;active=null};draw()}};

S.area={t:['Split a rectangle into tens and ones to see how multiplication works.','قسّم المستطيل إلى عشرات وآحاد لترى كيف يعمل الضرب.'],go:function(){
  var v=canvas(290,draw,340),a=10,b=7;
  function draw(){
    paper(v,{plain:1});var g=v.g,m=28,u=Math.min((v.W-2*m)/Math.max(a,18),(v.H-2*m-16)/Math.max(b,10)),t=Math.floor(a/10)*10,o=a-t;
    rounded(g,m,m,t*u,b*u,4,DARK?'rgba(217,178,111,.42)':'rgba(184,136,52,.35)');
    rounded(g,m+t*u,m,o*u,b*u,4,DARK?'rgba(94,200,192,.42)':'rgba(18,122,113,.32)');
    g.strokeStyle=DARK?'rgba(255,245,220,.28)':'rgba(60,40,15,.28)';g.lineWidth=.8;
    for(var i=0;i<=a;i++)line(g,m+i*u,m,m+i*u,m+b*u,g.strokeStyle,i===t?2.4:.8);
    for(i=0;i<=b;i++)line(g,m,m+i*u,m+a*u,m+i*u,g.strokeStyle,.8);
    if(t)tag(g,t+'×'+b+' = '+(t*b),m+t*u/2,m+b*u/2,{W:v.W});
    if(o)tag(g,o+'×'+b+' = '+(o*b),m+t*u+o*u/2,m+b*u/2,{W:v.W});
    outs([[['tens part','جزء العشرات'],t+' × '+b+' = '+t*b],[['ones part','جزء الآحاد'],o+' × '+b+' = '+o*b],[['total','المجموع'],a*b]]);
    measure({total:[a*b,0,1]});
  }
  slider('a',1,30,a,1,function(n){a=n;draw()});slider('b',1,20,b,1,function(n){b=n;draw()});draw()}};

S.numberline={t:['Walk along the number line with positive and negative steps.','امشِ على خط الأعداد بخطوات موجبة وسالبة.'],go:function(){
  var v=canvas(190,draw,220),a=0,b=-5;
  function draw(){
    paper(v,{plain:1});var g=v.g,cy=v.H*.62,X=function(n){return v.W/2+n*(v.W-56)/44};
    line(g,20,cy,v.W-20,cy,INK,2.2);
    for(var i=-20;i<=20;i++){var big=i%5===0;line(g,X(i),cy-(big?10:5),X(i),cy+(big?10:5),INK,big?1.8:1);if(big)text(g,minus(i),X(i),cy+28,T2,11.5)}
    var midY=cy-46;g.strokeStyle=C2;g.lineWidth=3.2;g.beginPath();g.moveTo(X(a),cy-12);g.quadraticCurveTo((X(a)+X(a+b))/2,midY,X(a+b),cy-12);g.stroke();
    pin(g,X(a),cy,'gold',8);pin(g,X(a+b),cy,'red',9);
    tag(g,(b>=0?'+':'')+minus(b),(X(a)+X(a+b))/2,midY+4,{W:v.W,c:C2});
    outs([[['sum','المجموع'],a+' + ('+minus(b)+') = '+minus(a+b)],[['same as','يساوي'],a+' − ('+minus(-b)+')']]);
    measure({result:[a+b,0,1]});
  }
  slider(['start','البداية'],-15,15,a,1,function(n){a=n;draw()});slider(['add','أضف'],-15,15,b,1,function(n){b=n;draw()});draw()}};

S.unitcircle={t:['Turn the angle and watch sine and cosine trace a wave.','أدر الزاوية وراقب الجيب وجيب التمام يرسمان موجة.'],go:function(){
  var v=canvas(310,draw,370),d=40;
  function draw(){
    paper(v);var g=v.g,cx=v.W*(WIDE?.24:.27),cy=v.H*.5,R=Math.min(v.H*.36,v.W*.2),t=d*RAD;
    g.strokeStyle=INK;g.lineWidth=1.8;g.beginPath();g.arc(cx,cy,R,0,7);g.stroke();
    line(g,cx-R-10,cy,cx+R+10,cy,T2,1);line(g,cx,cy-R-10,cx,cy+R+10,T2,1);
    var x=cx+R*Math.cos(t),y=cy-R*Math.sin(t);
    line(g,cx,cy,x,y,C1,2.8);line(g,x,cy,x,y,C3,3.5);line(g,cx,cy,x,cy,C2,3.5);pin(g,x,y,'gold',7);
    var X0=cx+R+34,Ww=v.W-X0-22;line(g,X0,cy,X0+Ww,cy,T2,1.2);line(g,X0,cy-R,X0,cy+R,T2,1.2);
    g.strokeStyle=C3;g.lineWidth=2.6;g.beginPath();for(var i=0;i<=Ww;i++){var an=i/Ww*2*PI,Yy=cy-R*Math.sin(an);i?g.lineTo(X0+i,Yy):g.moveTo(X0+i,Yy)}g.stroke();
    var wx=X0+(((d%360)+360)%360)/360*Ww;g.setLineDash([3,4]);line(g,x,y,wx,y,C3,1.3);g.setLineDash([]);pin(g,wx,y,'red',6);
    outs([['sin',f2(Math.sin(t))],['cos',f2(Math.cos(t))],['tan',Math.abs(Math.cos(t))<.01?L(['undefined','غير معرّف']):f2(Math.tan(t))]]);
    measure({sin:[Math.sin(t),0,.01],cos:[Math.cos(t),0,.01]});
  }
  slider(['angle','الزاوية'],0,360,d,1,function(n){d=n;draw()},function(x){return NU(x,'°')});draw()}};

S.tangent={t:['Slide along the curve to see its slope at a single point.','تحرّك على المنحنى لترى ميله عند نقطة واحدة.'],go:function(){
  var v=canvas(310,draw,380),x0=1,fn=0,F=[function(x){return x*x/2-1},function(x){return Math.sin(x)*2},function(x){return x*x*x/6-x}],Dd=[function(x){return x},function(x){return Math.cos(x)*2},function(x){return x*x/2-1}];
  function draw(){
    var ax=axes(v,-4,4,-4,4,{x:'x',y:'y'});ax.plot(Dd[fn],C2+'88',2);ax.plot(F[fn],C1,3);
    var y=F[fn](x0),m=Dd[fn](x0);line(v.g,ax.X(x0-1.6),ax.Y(y-1.6*m),ax.X(x0+1.6),ax.Y(y+1.6*m),C3,3);pin(v.g,ax.X(x0),ax.Y(y),'red',7);
    outs([['x',f2(x0)],['f(x)',f2(y)],["f'(x)",f2(m)],[['direction','الاتجاه'],L(m>.02?['rising','صاعد']:m<-.02?['falling','هابط']:['flat','مستوٍ'])]]);
    measure({slope:[m,0,.01]});
  }
  radio(['x²/2 − 1','2 sin x','x³/6 − x'],function(i){fn=i;draw()});slider('x',-3.5,3.5,x0,.05,function(n){x0=n;draw()},function(x){return N(minus(f2(x)))});draw()}};

S.riemann={t:['Use thinner and thinner rectangles to get closer to the area under the curve.','زد المستطيلات الرفيعة لتقترب من المساحة الحقيقية تحت المنحنى.'],go:function(){
  var v=canvas(310,draw,370),n=6,f=function(x){return .25*x*x+.5},trueA=LAW.simpson(f,0,4,200);
  function draw(){
    var ax=axes(v,-.3,4.3,-.3,5.2,{x:'x',y:'f(x)'}),g=v.g,w=4/n,s=0;
    for(var i=0;i<n;i++){var h=f(i*w);s+=h*w;g.fillStyle=DARK?'rgba(217,178,111,.34)':'rgba(158,115,40,.28)';g.strokeStyle=C1;g.lineWidth=n>40?.5:1.2;g.fillRect(ax.X(i*w),ax.Y(h),ax.X(w)-ax.X(0),ax.Y(0)-ax.Y(h));g.strokeRect(ax.X(i*w),ax.Y(h),ax.X(w)-ax.X(0),ax.Y(0)-ax.Y(h))}
    ax.plot(f,C2,3);
    outs([[['rectangles','المستطيلات'],n],[['estimate','التقدير'],f2(s)],[['true area','المساحة'],f2(trueA)]]);
    measure({estimate:[s,0,.01],error:[Math.abs(trueA-s),0,.01]});
  }
  slider('n',1,100,n,1,function(x){n=x;draw()});draw()}};

S.matrix={t:['Change the matrix entries and see how space stretches or folds.','غيّر عناصر المصفوفة وانظر كيف يتمدد الفضاء أو ينطوي.'],go:function(){
  var v=canvas(310,draw,380),a=1,b=.5,c=0,d=1;
  function draw(){
    var ax=axes(v,-4,4,-3.2,3.2,{x:'x',y:'y'}),g=v.g,P=[[0,0],[1,0],[1,1],[0,1]],T=function(p){return[a*p[0]+b*p[1],c*p[0]+d*p[1]]},det=LAW.det2(a,b,c,d);
    g.strokeStyle=T2;g.lineWidth=1.5;g.setLineDash([4,4]);path(g,P.map(function(p){return[ax.X(p[0]),ax.Y(p[1])]}),true);g.stroke();g.setLineDash([]);
    g.fillStyle=DARK?'rgba(217,178,111,.35)':'rgba(158,115,40,.28)';g.strokeStyle=C1;g.lineWidth=2.6;
    path(g,P.map(T).map(function(p){return[ax.X(p[0]),ax.Y(p[1])]}),true);g.fill();g.stroke();
    arrow(g,ax.X(0),ax.Y(0),ax.X(a),ax.Y(c),C3,3);arrow(g,ax.X(0),ax.Y(0),ax.X(b),ax.Y(d),C2,3);
    outs([[['determinant','المحدد'],f2(det)],[['area','المساحة'],f2(Math.abs(det))]]);
    measure({determinant:[det,0,.01],area:[Math.abs(det),0,.01]});
  }
  [['a',a,function(n){a=n}],['b',b,function(n){b=n}],['c',c,function(n){c=n}],['d',d,function(n){d=n}]].forEach(function(s){slider(s[0],-3,3,s[1],.1,function(n){s[2](n);draw()},function(x){return N(minus(f1(x)))})});draw()}};

S.chance={t:['Roll the die many times and watch the bars settle.','ارمِ النرد مرارًا وراقب كيف تستقر الأعمدة.'],go:function(){
  var v=canvas(280,draw,340),c=[0,0,0,0,0,0],n=0;
  function draw(){
    paper(v,{plain:1});var g=v.g,mx=Math.max.apply(0,c.concat([1])),m=30,w=(v.W-2*m)/6,H=v.H-82;
    c.forEach(function(k,i){
      var h=k/mx*H,x=m+i*w+6,bw=w-12;
      rounded(g,x,v.H-42-h,bw,h,6,across(g,x,0,x+bw,0,MAT.gold));
      text(g,String(i+1),x+bw/2,v.H-20,T1,13,'center',700);
      if(n)text(g,Math.round(k/n*100)+'%',x+bw/2,v.H-48-h,T1,12);
    });
    if(n){var yE=v.H-42-(n/6)/mx*H;g.setLineDash([4,5]);line(g,m,yE,v.W-m,yE,C3,2);g.setLineDash([])}
    outs([[['rolls','الرميات'],n],[['each should be','يُتوقع لكل'],'16.7%']]);
    ST.v.rolls=n;measure({rolls:[n,0,1],sixPct:[n?c[5]/n*100:0,0,.1]});
  }
  function roll(k){for(var i=0;i<k;i++){c[Math.floor(Math.random()*6)]++;n++}draw()}
  btn('+1',function(){roll(1)});btn('+10',function(){roll(10)});btn('+100',function(){roll(100)});btn('+1000',function(){roll(1000)});
  btn(['Reset','إعادة'],function(){c=[0,0,0,0,0,0];n=0;draw()});draw()}};

S.bayes={t:['When an illness is rare, can you trust a positive test?','عندما يكون المرض نادرًا، ما مدى دقة الفحص الإيجابي؟'],go:function(){
  var v=canvas(240,draw,280),r=10,s=99;
  function draw(){
    paper(v,{plain:1});var g=v.g,res=LAW.bayes(r,s),w=v.W-52,all=res.t+res.f||1,x0=26,y0=72;
    text(g,L(['Everyone who tested positive (out of 1000)','كل من كانت نتيجته إيجابية (من ١٠٠٠)']),v.W/2,44,T1,14,'center',700);
    rounded(g,x0,y0,w,64,12,LN);g.save();g.beginPath();g.roundRect(x0,y0,w,64,12);g.clip();
    g.fillStyle=C3;g.fillRect(x0,y0,w*res.t/all,64);
    g.fillStyle=C4;g.fillRect(x0+w*res.t/all,y0,w*res.f/all,64);
    g.restore();
    tag(g,L(['Truly ill: ','مرضى حقًا: '])+f1(res.t),x0+Math.max(54,w*res.t/all/2),y0+90,{W:v.W,c:C3});
    tag(g,L(['False alarms: ','إنذارات كاذبة: '])+f1(res.f),x0+Math.min(w-64,w*res.t/all+w*res.f/all/2),y0+90,{W:v.W,c:C4});
    outs([[['truly ill','مرضى حقًا'],f1(res.t)],[['false alarms','إنذار كاذب'],f1(res.f)],[['chance you are ill','احتمال مرضك'],Math.round(res.p*100),'','%']]);
    measure({chance:[res.p*100,0,.1]});
  }
  slider(['ill per 1000','المرضى لكل ١٠٠٠'],1,200,r,1,function(n){r=n;draw()});
  slider(['test accuracy %','دقة الفحص٪'],50,100,s,1,function(n){s=n;draw()},function(x){return NU(x,'%')});draw()}};

S.girih={t:['Change the points and the step to make an Islamic star.','غيّر عدد الرؤوس والخطوة لتنسج النجوم الهندسية الإسلامية.'],go:function(){
  var v=canvas(320,draw,380),n=7,k=3,z=4,sk;
  function syncK(){if(!sk)return;sk.value=k;ST.v.step=k;if(sk.previousSibling&&sk.previousSibling.previousSibling)sk.previousSibling.previousSibling.textContent=N(k)}
  function star(g,cx,cy,R){
    g.beginPath();for(var i=0;i<n;i++){var a=i/n*2*PI,b=(i+k)/n*2*PI;g.moveTo(cx+R*Math.cos(a),cy+R*Math.sin(a));g.lineTo(cx+R*Math.cos(b),cy+R*Math.sin(b))}g.stroke();
    dot(g,cx,cy,3,'#f1d59e');
  }
  function draw(){
    backdrop(v,'cedar',function(b){wood(b,0,0,v.W,v.H,['#3b1f10','#1f0e06'],13)});
    var g=v.g,s=v.W/z;g.strokeStyle='#e8c070';g.lineWidth=1.8;
    for(var i=0;i<=z;i++)for(var j=0;j<=Math.ceil(v.H/s);j++)star(g,i*s,j*s,s/2);
    outs([[['points','الرؤوس'],n],[['each point turns','زاوية الدوران'],f1(360/n),'','°'],[['step','الخطوة'],k]]);
    measure({'turn angle':[360/n,0,.1]});
  }
  slider(['points','الرؤوس'],5,16,n,1,function(x){n=x;var mk=Math.floor(n/2);if(k>mk){k=mk;syncK()}draw()});
  sk=slider(['step','الخطوة'],2,6,k,1,function(x){var mk=Math.floor(n/2);k=Math.min(x,mk);if(k!==x)syncK();draw()});
  slider(['tiles across','عدد الوحدات'],1,6,z,1,function(x){z=x;draw()});draw()}};

S.steps={t:['Walk through the quadratic formula one step at a time.','تتبّع حل المعادلة التربيعية خطوة بعد خطوة.'],go:function(){
  var a=1,b=-5,c=6,e=document.createElement('div'),n=0;e.className='steps-box';$('stage').append(e);
  function list(){
    var q=LAW.quad(a,b,c),D=q.D,r=Math.sqrt(Math.max(0,D));
    return ['ax² + bx + c = 0  →  '+a+'x² + ('+minus(b)+')x + ('+minus(c)+') = 0',
      L(['Find the discriminant: ','احسب المميز: '])+'b² − 4ac = '+minus(D),
      D<0?L(['Negative discriminant: no real roots.','المميز سالب: لا جذور حقيقية.']):'√'+D+' = '+f2(r),
      D<0?'':'x = ('+minus(-b)+' ± '+f2(r)+') ÷ '+(2*a),
      D<0?'':q.roots.length===1?'x = '+minus(f2(q.roots[0])):'x = '+minus(f2(q.roots[1]))+L(['  or  x = ','  أو  x = '])+minus(f2(q.roots[0]))
    ].filter(Boolean);
  }
  function show(){
    var L0=list(),q=LAW.quad(a,b,c);
    e.innerHTML=L0.slice(0,n).map(function(s,idx){return '<div class="step-row" dir="ltr"><span>'+N(idx+1)+'</span><b>'+escTxt(s)+'</b></div>'}).join('')||'<div class="step-empty">'+escTxt(L(['Press Next step to begin the worked solution.','اضغط الخطوة التالية لبدء الحل المفصّل.']))+'</div>';
    outs([[['steps shown','الخطوات'],Math.min(n,L0.length)+' / '+L0.length],[['discriminant','المميز'],minus(q.D)]]);
    measure({discriminant:[q.D,0,1],roots:[q.roots.length,0,1]});
  }
  slider('a',1,5,a,1,function(x){a=x;n=0;show()});slider('b',-12,12,b,1,function(x){b=x;n=0;show()});slider('c',-12,12,c,1,function(x){c=x;n=0;show()});
  btn(['Next step','الخطوة التالية'],function(){n++;show()},true,'pri');btn(['Start again','من جديد'],function(){n=0;show()});show()}};

/* ---------- computing and AI ---------- */
S.binary={t:['Flip the switches to build any number from powers of two.','بدّل المفاتيح لبناء أي عدد من قوى الاثنين.'],go:function(){
  var v=canvas(190,draw,220),B=[0,0,0,0,1,0,1,1];
  function draw(){
    var g=v.g,W=v.W,H=v.H;
    backdrop(v,'binboard',function(b){wood(b,0,0,W,H,DARK?['#3f2414','#221108']:['#8d5731','#5c3217'],6);rounded(b,12,12,W-24,H-24,10,DARK?'#18252b':'#f4ead5','rgba(217,178,111,.35)',1.5)});
    var m=24,w=(W-2*m)/8,s=0;
    B.forEach(function(bit,i){
      var val=Math.pow(2,7-i),x=m+i*w+4,bw=w-8;s+=bit*val;
      if(bit)glow(g,x+bw/2,58,28,'255,216,120',.55);
      ball(g,x+bw/2,58,10,bit?'gold':'iron');
      rounded(g,x,84,bw,54,8,bit?across(g,x,84,x,138,MAT.brass):across(g,x,84,x,138,MAT.iron));
      text(g,String(bit),x+bw/2,118,bit?'#2a1608':'#d9e2e6',20,'center',800);
      text(g,String(val),x+bw/2,32,T2,11.5);
    });
    cursor.paint();
    outs([[['decimal','عشري'],s],[['hex','ست عشري'],s.toString(16).toUpperCase()],[['character','الحرف'],s>31&&s<127?String.fromCharCode(s):'–']]);
    ST.v.bitsOn=B.reduce(function(p,q){return p+q},0);measure({decimal:[s,0,1]});
  }
  function toggle(i){B[i]=1-B[i];ST.b.flip=(ST.b.flip||0)+1}
  var cursor=gridCursor(v,8,1,['Move between bits with arrow keys. Press Enter or Space to flip.','تنقّل بين الخانات بالأسهم واضغط Enter أو المسافة للتبديل.'],draw,toggle,{x:24,y:84,w:v.W-48,h:54});
  v.c.onclick=function(e){var p=point(v,e),i=clamp(Math.floor((p.x-24)/(v.W-48)*8),0,7);cursor.select(i,0);toggle(i);draw();if(ST.moved)ST.moved()};draw()}};

S.gates={t:['Switch the inputs on and off. How does each gate decide?','غيّر المدخلات لتختبر كيف تقرر البوابات المنطقية.'],go:function(){
  var v=canvas(210,draw,250),a=1,b=0,m=0,N0=['AND','OR','XOR','NAND','NOT'];
  function draw(){
    var g=v.g,W=v.W,H=v.H,o=LAW.gate(N0[m],a,b),cy=H*.5;
    backdrop(v,'gateboard',function(b0){wood(b0,0,0,W,H,DARK?['#3f2414','#221108']:['#8d5731','#5c3217'],8);rounded(b0,12,12,W-24,H-24,10,DARK?'#18252b':'#f4ead5','rgba(217,178,111,.35)',1.5)});
    var gx=W/2-54,gy=cy-36;
    cable(g,[[68,cy-22],[gx,cy-22]],a?['#ffd56b','#8f6318']:['#66747c','#2a343a']);
    if(m!==4)cable(g,[[68,cy+22],[gx,cy+22]],b?['#ffd56b','#8f6318']:['#66747c','#2a343a']);
    cable(g,[[gx+108,cy],[W-66,cy]],o?['#8ce2cc','#0f5b55']:['#66747c','#2a343a']);
    ball(g,52,cy-22,16,a?'gold':'iron');text(g,'A='+a,52,cy-46,T1,13,'center',700);
    if(m!==4){ball(g,52,cy+22,16,b?'gold':'iron');text(g,'B='+b,52,cy+56,T1,13,'center',700)}
    block(g,gx,gy,108,72,'steel',{d:8});text(g,N0[m],W/2,cy+7,'#162026',20,'center',800);
    if(o)glow(g,W-54,cy,38,'140,226,204',.65);
    ball(g,W-54,cy,20,o?'teal':'iron');text(g,String(o),W-54,cy+7,o?'#073431':'#d9e2e6',18,'center',800);
    outs([[['output','المخرج'],o],[['half adder: sum, carry','الجامع النصفي'],(a^b)+', '+(a&b)]]);
    ST.v.A=a;ST.v.B=b;measure({output:[o,0,1]});
  }
  btn('A',function(){a=1-a;draw()});btn('B',function(){b=1-b;draw()});radio(N0,function(i){m=i;draw()});draw()}};

S.sort={t:['Race two sorting methods and count every comparison.','سابق بين خوارزميتي ترتيب وعدّ كل مقارنة.'],go:function(){
  var v=canvas(280,null,340),A0=[],steps=[],n=0,mode=0,by=v.H-38;
  function shuffle(){A0=[];for(var i=0;i<40;i++)A0.push(12+Math.random()*(by-34));build();n=0}
  function build(){
    var a=A0.slice();steps=[];var c=0;
    if(mode===0){for(var i=0;i<a.length;i++)for(var j=0;j<a.length-1-i;j++){c++;if(a[j]>a[j+1]){var t=a[j];a[j]=a[j+1];a[j+1]=t}steps.push({a:a.slice(),j:j,c:c})}}
    else{(function ms(l,r){if(r-l<2)return;var m=(l+r)>>1;ms(l,m);ms(m,r);var o=[],i=l,j=m;while(i<m&&j<r){c++;o.push(a[i]<=a[j]?a[i++]:a[j++])}while(i<m)o.push(a[i++]);while(j<r)o.push(a[j++]);o.forEach(function(x,k){a[l+k]=x;steps.push({a:a.slice(),j:l+k,c:c})})})(0,a.length)}
  }
  function draw(){
    room(v,by);var g=v.g,s=steps[Math.min(n,steps.length-1)]||{a:A0,j:-1,c:0},w=(v.W-36)/40;
    s.a.forEach(function(h,i){rounded(g,18+i*w+1,by-h,w-2,h,3,i===s.j?'#c8432f':across(g,0,by-h,0,by,MAT.gold))});
    n+=CALM?steps.length:(mode?2:6);
    var pct=Math.min(100,Math.round(n/Math.max(1,steps.length)*100));
    outs([[['comparisons','المقارنات'],s.c],[['done','اكتمل'],pct,'','%']]);
    measure({comparisons:[s.c,0,1]});
  }
  radio([['Bubble sort','الفقاعي'],['Merge sort','الدمج']],function(i){mode=i;build();n=0});
  btn(['Shuffle','خلط'],shuffle);shuffle();run(draw)}};

S.path={t:['Draw walls and watch the computer find the shortest way through.','ارسم جدرانًا وراقب البحث بالعرض يجد أقصر طريق.'],go:function(){
  var v=canvas(320,draw,380),cols=18,rows=14,m=14,cw=(v.W-2*m)/cols,ch=(v.H-2*m)/rows,W0={};
  function key(x,y){return x+','+y}
  function solve(){
    var q=[[0,0]],seen={'0,0':null},seenN=0;
    while(q.length){var c=q.shift();seenN++;if(c[0]===cols-1&&c[1]===rows-1)break;[[1,0],[0,1],[-1,0],[0,-1]].forEach(function(d){var n=[c[0]+d[0],c[1]+d[1]],k=key(n[0],n[1]);if(n[0]<0||n[1]<0||n[0]>=cols||n[1]>=rows||W0[k]||k in seen)return;seen[k]=key(c[0],c[1]);q.push(n)})}
    var P=[],t=key(cols-1,rows-1);if(t in seen){while(t){P.push(t);t=seen[t]}}return{seen:seen,P:P,n:seenN};
  }
  function draw(){
    paper(v,{plain:1,m:10});var g=v.g,s=solve();
    Object.keys(s.seen).forEach(function(k){var q=k.split(',');g.fillStyle=DARK?'rgba(143,168,255,.24)':'rgba(53,82,181,.16)';g.fillRect(m+q[0]*cw,m+q[1]*ch,cw,ch)});
    s.P.forEach(function(k){var q=k.split(',');rounded(g,m+q[0]*cw+2,m+q[1]*ch+2,cw-4,ch-4,4,C1)});
    Object.keys(W0).forEach(function(k){if(!W0[k])return;var q=k.split(',');rounded(g,m+q[0]*cw+1,m+q[1]*ch+1,cw-2,ch-2,3,DARK?'#5f696f':'#3b2a14')});
    ball(g,m+cw/2,m+ch/2,7,'teal');ball(g,m+(cols-.5)*cw,m+(rows-.5)*ch,7,'red');cursor.paint();
    outs([[['path length','طول الطريق'],s.P.length?s.P.length-1:L(['no route','لا طريق'])],[['cells searched','الخلايا المبحوثة'],s.n]]);
    ST.v.walls=Object.keys(W0).filter(function(k){return W0[k]}).length;measure({'path length':s.P.length?[s.P.length-1,0,1]:[null],searched:[s.n,0,1]});
  }
  var pointer=null,mk=true;function wall(x,y,mark){if((x||y)&&!(x===cols-1&&y===rows-1)){W0[key(x,y)]=mark;ST.b.wall=(ST.b.wall||0)+1}}
  var cursor=gridCursor(v,cols,rows,['Move with arrow keys. Press Enter or Space to toggle a wall.','تحرّك بالأسهم واضغط Enter أو المسافة لإضافة جدار أو إزالته.'],draw,function(x,y){wall(x,y,!W0[key(x,y)])},{x:m,y:m,w:v.W-2*m,h:v.H-2*m});
  function at(e){var p=point(v,e);return[clamp(Math.floor((p.x-m)/cw),0,cols-1),clamp(Math.floor((p.y-m)/ch),0,rows-1)]}
  v.c.onpointerdown=function(e){if(pointer!==null||e.button!==0)return;var a=at(e);pointer=e.pointerId;v.c.setPointerCapture(pointer);cursor.select(a[0],a[1]);mk=!W0[key(a[0],a[1])];wall(a[0],a[1],mk);draw()};
  v.c.onpointermove=function(e){if(e.pointerId!==pointer)return;var a=at(e);wall(a[0],a[1],mk);draw()};v.c.onlostpointercapture=function(){pointer=null;if(ST.moved)ST.moved()};
  btn(['Clear','مسح'],function(){W0={};draw()});draw()}};

S.descent={t:['Feel the slope and step downhill. What happens if the step is too large?','تحسّس الميل واخطُ نزولًا. ماذا يحدث إذا كانت الخطوة كبيرة جدًا؟'],go:function(){
  var v=canvas(300,draw,360),x=3.6,lr=.1,n=0,trail=[3.6],f=function(x){return .22*x*x+.9*Math.sin(1.6*x)+1.4},d=function(x){return .44*x+1.44*Math.cos(1.6*x)};
  function draw(){
    var ax=axes(v,-5,5,-.5,8,{x:'parameter','y':['loss','الخطأ']});ax.plot(f,C1,3);
    trail.slice(-14).forEach(function(tx,i){dot(v.g,ax.X(tx),ax.Y(f(tx)),3.5,'rgba(181,61,42,'+(.15+i/16)+')')});
    pin(v.g,ax.X(x),ax.Y(f(x)),'red',8);
    outs([[['steps','الخطوات'],n],[['loss','الخطأ'],f2(f(x))],[['slope','الميل'],f2(d(x))]]);
    measure({loss:[f(x),0,.01],steps:[n,0,1]});
  }
  slider(['learning rate','معدل التعلم'],.01,2.5,lr,.01,function(n0){lr=n0},function(x){return N(f2(x))});
  btn(['Step','خطوة'],function(){x=clamp(x-lr*d(x),-5,5);n++;trail.push(x);draw()},true,'pri');
  btn(['×10','×١٠'],function(){for(var i=0;i<10;i++){x=clamp(x-lr*d(x),-5,5);n++;trail.push(x)}draw()});
  btn(['New start','بداية جديدة'],function(){x=Math.random()*9-4.5;n=0;trail=[x];draw()});draw()}};

S.neuron={t:['Add points and train a single neuron to separate the two groups.','أضف نقاطًا ودرّب عصبونًا واحدًا ليفصل بين المجموعتين.'],go:function(){
  var v=canvas(310,draw,370),P=[],w=[.1,-.1,0],k=1,ep=0,rn=seeded(71);
  for(var i=0;i<16;i++){var c=i%2;P.push({x:(c?.66:.32)+(rn()-.5)*.32,y:(c?.66:.32)+(rn()-.5)*.32,c:c})}
  var pr=function(p){return LAW.sigmoid(w[0]*p.x+w[1]*p.y+w[2])};
  function draw(){
    paper(v,{plain:1});var g=v.g,m=14,W=v.W-2*m,H=v.H-2*m,step=14;
    for(var y=0;y<H;y+=step)for(var x=0;x<W;x+=step){var o=pr({x:x/W,y:y/H});g.fillStyle=o>.5?(DARK?'rgba(94,200,192,.2)':'rgba(18,122,113,.15)'):(DARK?'rgba(233,138,122,.2)':'rgba(181,61,42,.15)');g.fillRect(m+x,m+y,step,step)}
    var ok=0;P.forEach(function(p){pin(g,m+p.x*W,m+p.y*H,p.c?'teal':'red',7);if((pr(p)>.5)===!!p.c)ok++});cursor.paint();
    var acc=Math.round(ok/(P.length||1)*100);
    outs([[['epochs','دورات'],ep],[['accuracy','الدقة'],acc,'','%'],[['weights','الأوزان'],f1(w[0])+', '+f1(w[1])+', '+f1(w[2])]]);
    ST.v.epochs=ep;ST.v.points=P.length;measure({accuracy:[acc,0,1],epochs:[ep,0,1]});
  }
  function train(n){for(var e=0;e<n;e++){ep++;P.forEach(function(p){var o=pr(p),er=p.c-o;w[0]+=.5*er*p.x;w[1]+=.5*er*p.y;w[2]+=.5*er})}draw()}
  function add(x,y){P.push({x:x,y:y,c:k});ST.b.point=(ST.b.point||0)+1}
  var cursor=gridCursor(v,21,15,['Move with arrow keys. Press Enter or Space to add a point.','تحرّك بالأسهم واضغط Enter أو المسافة لإضافة نقطة.'],draw,function(x,y){add((x+.5)/21,(y+.5)/15)},{x:14,y:14,w:v.W-28,h:v.H-28});
  v.c.onclick=function(e){var p=point(v,e);add(clamp((p.x-14)/(v.W-28),0,1),clamp((p.y-14)/(v.H-28),0,1));draw();if(ST.moved)ST.moved()};
  radio([['Add green','أضف أخضر'],['Add red','أضف أحمر']],function(i){k=1-i});
  btn(['Train 10','درّب ١٠'],function(){train(10)});btn(['Train 100','درّب ١٠٠'],function(){train(100)},false,'pri');btn(['Forget','انسَ'],function(){w=[.1,-.1,0];ep=0;draw()});draw()}};

/* ---------- engineering ---------- */
S.gears={t:['Join two gears. When one turns slower, what does it gain?','عشّق ترسين وراقب كيف تتبادل السرعة مع قوة الدوران.'],go:function(){
  var v=canvas(320,null,380),a=12,b=24,rpm=60,by=v.H-48;
  function set(){var q=LAW.gear(a,b,rpm);measure({speed:[q.rpm,0,.1],torque:[q.torque,0,.01]})}
  function gear(g,x,y,n,rot,m,sc){
    var R=n*2.5*sc;shade(g,x+4,y+R+6,R*.9,6,.3);
    g.fillStyle=across(g,x-R,y-R,x+R,y+R,M(m));g.beginPath();
    for(var i=0;i<n*2;i++){var q=i/(n*2)*2*PI+rot,r=i%2?R:R+6*sc;g.lineTo(x+r*Math.cos(q),y+r*Math.sin(q))}
    g.closePath();g.fill();dot(g,x,y,R*.56,DARK?'#1d262b':'#e6dcc4');dot(g,x,y,R*.24,across(g,x-8,y-8,x+8,y+8,MAT.steel));
    for(var k=0;k<4;k++){var an=rot+k*PI/2;line(g,x+Math.cos(an)*R*.24,y+Math.sin(an)*R*.24,x+Math.cos(an)*R*.62,y+Math.sin(an)*R*.62,M(m)[2],3.5*sc)}
    dot(g,x+Math.cos(rot)*R*.76,y+Math.sin(rot)*R*.76,3.5*sc,'#c8432f');
  }
  function draw(t){
    room(v,by);var g=v.g,q=LAW.gear(a,b,rpm),w=rpm/60*2*PI*t*.22,Ra0=a*2.5,Rb0=b*2.5,span=2*(Ra0+Rb0)+24,sc=Math.min(1,(v.W-36)/span,(by-48)/(2*Math.max(Ra0,Rb0)+20)),Ra=Ra0*sc,Rb=Rb0*sc,xa=v.W/2-Rb-2*sc,xb=xa+Ra+Rb+4*sc,cy=(by+10)/2;
    gear(g,xa,cy,a,w,'brass',sc);gear(g,xb,cy,b,-w*a/b+PI/b,'steel',sc);
    outs([[['ratio','النسبة'],a+' : '+b],[['output speed','سرعة الخرج'],Math.round(q.rpm),'','rpm'],[['turning force','قوة الدوران'],'× '+f2(q.torque)]]);
  }
  slider(['driver teeth','أسنان الدافع'],6,36,a,1,function(n){a=n;set()});
  slider(['driven teeth','أسنان المدفوع'],6,42,b,1,function(n){b=n;set()});
  slider(['input rpm','السرعة'],10,120,rpm,5,function(n){rpm=n;set()},function(x){return NU(x,'rpm')});set();run(draw)}};

S.lever={t:['Balance the beam by matching force × distance on both sides.','وازن الذراع بمطابقة القوة × البعد على الجانبين.'],go:function(){
  var v=canvas(310,draw,370),f1_=20,d1=4,f2_=10,d2=6,by=v.H-54;
  function draw(){
    room(v,by);var g=v.g,M1=LAW.moment(f1_,d1),M2=LAW.moment(f2_,d2),tilt=clamp((M2-M1)/380,-.3, .3),cx=v.W/2,cy=by-54,u=(v.W/2-34)/10,X=function(d){return cx+d*u*Math.cos(tilt)},Y=function(d){return cy+d*u*Math.sin(tilt)};
    shade(g,cx,by+5,44,8,.4);g.fillStyle=across(g,cx-22,cy,cx+22,by,MAT.iron);path(g,[[cx-24,by],[cx+24,by],[cx,cy]],true);g.fill();
    rod(g,X(-10.4),Y(-10.4),X(10.4),Y(10.4),12,'pine');ball(g,cx,cy,6,'brass');
    for(var i=-10;i<=10;i+=2)if(i)dot(g,X(i),Y(i),2.2,'#3b2610');
    var s1=14+Math.sqrt(f1_)*3.6,s2=14+Math.sqrt(f2_)*3.6;
    block(g,X(-d1)-s1/2,Y(-d1)-s1-5,s1,s1,'red',{d:6});text(g,NU(f1_,'N'),X(-d1),Y(-d1)-s1-12,T1,11.5);
    block(g,X(d2)-s2/2,Y(d2)-s2-5,s2,s2,'teal',{d:6});text(g,NU(f2_,'N'),X(d2),Y(d2)-s2-12,T1,11.5);
    outs([[['left moment','عزم اليسار'],M1,'','N m'],[['right moment','عزم اليمين'],M2,'','N m'],[['state','الحالة'],L(M1===M2?['balanced','متوازن']:M1>M2?['tips left','يميل يسارًا']:['tips right','يميل يمينًا'])]]);
    measure({'left moment':[M1,0,1],'right moment':[M2,0,1]});
  }
  slider(['left force','قوة اليسار'],5,60,f1_,5,function(n){f1_=n;draw()},function(x){return NU(x,'N')});
  slider(['left distance','بعد اليسار'],1,10,d1,1,function(n){d1=n;draw()},function(x){return NU(x,'m')});
  slider(['right force','قوة اليمين'],5,60,f2_,5,function(n){f2_=n;draw()},function(x){return NU(x,'N')});
  slider(['right distance','بعد اليمين'],1,10,d2,1,function(n){d2=n;draw()},function(x){return NU(x,'m')});draw()}};

S.beam={t:['Put a load on a beam. What makes it bend least?','حمّل العارضة وقارن كيف يقاوم العمق والعرض والطول الانحناء.'],go:function(){
  var v=canvas(310,draw,370),F=50,L0=8,dpt=20,wd=10,by=v.H-54;
  function draw(){
    room(v,by);var g=v.g,I_=LAW.I(wd,dpt),sag=LAW.sag(F,L0*100,12,wd,dpt)*8,x0=36,x1=v.W-36,yt=by-104;
    [x0-10,x1-14].forEach(function(px){shade(g,px+12,by+5,22,6,.36);block(g,px,yt+4,24,by-yt-4,'stone',{d:8})});
    g.strokeStyle=across(g,0,yt,0,yt+dpt,MAT.wood);g.lineWidth=Math.max(5,dpt*.55);g.beginPath();
    for(var i=0;i<=40;i++){var t=i/40,y=yt+Math.min(82,sag)*(4*t*(1-t));i?g.lineTo(x0+(x1-x0)*t,y):g.moveTo(x0,y)}g.stroke();
    var cy=yt+Math.min(82,sag);arrow(g,v.W/2,20,v.W/2,cy-Math.max(6,dpt*.32),'#c8432f',5);tag(g,NU(F,'N'),v.W/2+42,40,{W:v.W,c:C3});
    outs([[['bending','الانحناء'],f1(sag),'','mm'],[['stiffness','الصلابة'],Math.round(I_)],[['status','الحالة'],L(sag>60?['overloaded','حمل زائد']:['safe','آمن'])]]);
    measure({bending:[sag,.1,.1],stiffness:[I_,0,1]});
  }
  slider(['load','الحمل'],0,200,F,5,function(n){F=n;draw()},function(x){return NU(x,'N')});
  slider(['span','الطول'],2,16,L0,1,function(n){L0=n;draw()},function(x){return NU(x,'m')});
  slider(['depth','العمق'],5,50,dpt,1,function(n){dpt=n;draw()},function(x){return NU(x,'mm')});
  slider(['width','العرض'],5,50,wd,1,function(n){wd=n;draw()},function(x){return NU(x,'mm')});draw()}};

S.pid={t:['Change Kp, Ki and Kd until it reaches the target without going past it.','اضبط Kp وKi وKd للوصول إلى الهدف بسلاسة دون تجاوز.'],go:function(){
  var v=canvas(310,draw,370),kp=1,ki=0,kd=0;
  function draw(){
    var g0=LAW.pid(kp,ki,kd,1000,.02),ax=axes(v,0,20,-.2,2,{x:['time (s)','الزمن (ث)'],y:['output','المخرج']});
    g0.length&&line(v.g,ax.b.x,ax.Y(1),ax.b.x+ax.b.w,ax.Y(1),C3,1.6);
    ax.plot(function(x){return g0[Math.min(999,Math.max(0,Math.floor(x/.02)))]},C2,3);
    var mx=Math.max.apply(0,g0),over=Math.round(Math.max(0,mx-1)*100),fin=g0[999];
    outs([[['overshoot','التجاوز'],over,'','%'],[['final','النهائي'],f2(fin)]]);
    measure({overshoot:[over,0,1],'final':[fin,0,.01]});
  }
  slider('Kp',0,6,kp,.1,function(n){kp=n;draw()},function(x){return N(f1(x))});
  slider('Ki',0,2,ki,.05,function(n){ki=n;draw()},function(x){return N(f2(x))});
  slider('Kd',0,3,kd,.05,function(n){kd=n;draw()},function(x){return N(f2(x))});draw()}};

/* ---------- Arabic ---------- */
S.letters={t:['Type an Arabic word and see how each letter changes shape as it joins.','اكتب كلمة عربية وانظر كيف يتغير شكل كل حرف عند الوصل.'],go:function(){
  var wrap=document.createElement('div'),e=document.createElement('div'),tiles=document.createElement('div'),inp=document.createElement('input');
  wrap.className='ar-bench';e.className='ar-word';e.dir='rtl';tiles.className='ar-tiles';tiles.dir='rtl';
  inp.type='text';inp.dir='rtl';inp.value='كتب';inp.setAttribute('aria-label',L(['Arabic word','كلمة عربية']));
  wrap.append(e,tiles,inp);$('stage').append(wrap);
  var NON='ادذرزوآأإؤةى';
  function up(){
    var s=inp.value;e.textContent=s;
    var chs=s.split('').filter(function(c){return c.trim()});
    tiles.innerHTML=chs.map(function(c,idx){
      var prev=idx>0&&NON.indexOf(chs[idx-1])<0,next=idx<chs.length-1&&NON.indexOf(c)<0;
      var form=prev&&next?['middle','وسط']:prev?['end','آخر']:next?['start','أول']:['alone','منفرد'];
      return '<span class="ar-tile"><b>'+escTxt(c)+'</b><small>'+escTxt(L(form))+'</small></span>';
    }).join('');
    outs([[['letters alone','منفصلة'],chs.join(' ')],[['letters','عدد الحروف'],chs.length]]);
    var brk=chs.filter(function(c,idx){return idx<chs.length-1&&NON.indexOf(c)>=0}).length;ST.v.letters=chs.length;measure({pieces:[brk+1,0,1],letters:[chs.length,0,1]});
  }
  inp.oninput=up;up();
  ['كتب','مسجد','قلب','الله','سلام','علم'].forEach(function(w){btn(w,function(){inp.value=w;up()})});
}};
