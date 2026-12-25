/* The bench every simulation stands on: controls, readings, a repeatable measurement, and one set of drawn materials
   (wood, steel, brass, glass, paper) lit from the same window, so the whole Lab looks like one room. */
'use strict';
window.onerror=function(m,f,l){document.title='ERR '+m+' @'+l};
var q=location.hash.slice(1).split('|'),ID=q[0],AR=q[1]==='ar',DARK=q[2]!=='light',STAGE=q[3]===undefined||q[3]===''?3:+q[3],CALM=q[4]==='calm'||matchMedia('(prefers-reduced-motion: reduce)').matches,BENCH=q[5]==='bench';
document.documentElement.lang=AR?'ar':'en';if(!DARK)document.documentElement.className='light';if(AR)document.documentElement.dir='rtl';document.documentElement.dataset.stage=STAGE;if(BENCH)document.documentElement.classList.add('in-bench');
var css=function(n){return getComputedStyle(document.documentElement).getPropertyValue(n).trim()},C1,C2,C3,C4,T1,T2,LN,BG;
function cols(){C1=css('--acc');C2=css('--a2');C3=css('--a3');C4=css('--a4');T1=css('--t1');T2=css('--t2');LN=css('--line');BG=css('--s1')}cols();
var L=function(x){return Array.isArray(x)?(AR?x[1]:x[0]):x},$=function(i){return document.getElementById(i)};
var N=function(x){return LAB.num(x,AR)},U=function(u){return LAB.unit(u,AR)},NU=function(v,u){return N(v)+(u?(u==='°'||u==='%'?'':' ')+U(u):'')};
var escTxt=function(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var f0=function(x){return String(Math.round(x))},f1=function(x){return (Math.round(x*10)/10).toString()},f2=function(x){return (Math.round(x*100)/100).toString()},minus=function(x){return String(x).replace(/^-/,'\u2212')};
var PI=Math.PI,RAD=PI/180,WIDE=false,S={};
function clamp(n,a,b){return Math.max(a,Math.min(b,n))}

/* ---------- time: the loop rests when nobody has touched the bench for a while ---------- */
var redraw=null,redT=0,minFont=12,lastTouch=0,ticker=null;
function run(fn){
  if(CALM){redraw=function(){redT+=.25;fn(redT,.25)};fn(0,0);btn(['A moment later','بعد لحظة'],function(){});return}
  var t=0,was=0,asleep=false,note=null;lastTouch=performance.now();
  function f(now){
    if(!was)was=now;var dt=Math.min(.05,(now-was)/1000);was=now;t+=dt;fn(t,dt);
    if(now-lastTouch>90000){asleep=true;note=document.createElement('button');note.type='button';note.className='rest';note.textContent=L(['Paused. Tap to go on','توقّف. انقر للمتابعة']);note.onclick=wake;$('stage').appendChild(note);return}
    requestAnimationFrame(f);
  }
  function wake(){lastTouch=performance.now();if(!asleep)return;asleep=false;was=0;if(note)note.remove();requestAnimationFrame(f)}
  ['pointerdown','keydown','pointermove','input'].forEach(function(e){addEventListener(e,wake,{passive:true,capture:true})});
  requestAnimationFrame(f);
}

/* ---------- the stage: two sizes of drawing, narrow and wide, sharp on any screen ---------- */
function canvas(h,draw,hw){
  var stage=$('stage'),c=document.createElement('canvas'),g=c.getContext('2d');
  WIDE=stage.clientWidth>=520;var W=WIDE?680:440,H=WIDE?(hw||Math.round(h*1.25)):h,width=0;
  c.style.aspectRatio=W+' / '+H;c.setAttribute('aria-describedby','task');c.setAttribute('role','img');stage.appendChild(c);
  var cv={c:c,g:g,W:W,H:H,k:1,clear:function(){g.clearRect(0,0,W,H)}};
  function fit(w){if(!w||w===width)return false;width=w;minFont=12.5*W/w;cv.k=w/W*Math.min(devicePixelRatio||1,2.5);c.width=Math.round(W*cv.k);c.height=Math.round(H*cv.k);g.setTransform(cv.k,0,0,cv.k,0,0);g.lineCap='round';g.lineJoin='round';cv.bg=null;return true}
  fit(c.clientWidth||stage.clientWidth);
  new ResizeObserver(function(){if(fit(c.clientWidth)){if(draw)draw();else if(redraw){redT-=.25;redraw()}}}).observe(c);
  return cv;
}

/* ---------- controls and readings ---------- */
var ST=window.ST={v:{},o:{},b:{},h:{},sel:null,si:0,m:{},takes:0};
function EN(x){return Array.isArray(x)?x[0]:String(x)}
function slider(lb,min,max,v,step,cb,fmt,dock){
  var key=EN(lb),l=document.createElement('div'),b=document.createElement('b'),s=document.createElement('input'),n=document.createElement('span'),less=document.createElement('button'),more=document.createElement('button');
  l.className='sl';ST.v[key]=v;ST.h[key]=[v];s.type='range';s.min=min;s.max=max;s.step=step||1;s.value=v;s.setAttribute('aria-label',L(lb));
  fmt=fmt||function(x){return N(minus(x))};n.className='nm';n.textContent=L(lb);b.textContent=fmt(v);s.setAttribute('aria-valuetext',fmt(v));
  less.type=more.type='button';less.className=more.className='st';less.textContent='\u2212';more.textContent='+';less.setAttribute('aria-label',L(lb)+' \u2212');more.setAttribute('aria-label',L(lb)+' +');
  l.append(n,b,less,s,more);
  s.setValue=function(n){
    s.value=n;n=+s.value;b.textContent=fmt(n);s.setAttribute('aria-valuetext',fmt(n));s.style.setProperty('--p',(n-s.min)/((s.max-s.min)||1)*100+'%');
    ST.v[key]=n;ST.h[key].push(n);if(ST.h[key].length>400)ST.h[key].splice(0,200);cb(n);if(redraw)redraw();if(ST.moved)ST.moved();
  };
  var nudge=function(d){return function(){s.setValue(+(+s.value+d*(step||1)).toFixed(6))}};less.onclick=nudge(-1);more.onclick=nudge(1);
  s.oninput=function(){s.setValue(+s.value)};s.style.setProperty('--p',(v-min)/((max-min)||1)*100+'%');
  (dock||$('ctl')).appendChild(l);return s;
}
/* readings: [name, text, note]. Digits turn Arabic here; what the guide checks stays plain. */
function outs(o){
  var e=$('out'),h='';
  o.forEach(function(x){if(x[1]===''&&!x[0])return;ST.o[EN(x[0])]=String(x[1]);var u=x[3]?' <i>'+escTxt(U(x[3]))+'</i>':'';
    h+='<div'+(x[2]?' class="relation"':'')+'><span>'+escTxt(L(x[0]))+'</span><b><bdi>'+escTxt(N(minus(x[1])))+u+'</bdi></b>'+(x[2]?'<small>'+escTxt(L(x[2]))+'</small>':'')+'</div>';});
  if(e.readings!==h){e.innerHTML=h;e.readings=h;notifyHost(false)}
}
/* what an instrument would read just now: name → [true value, how much a reading wanders, its smallest mark] */
function measure(o){for(var k in o)ST.m[k]=o[k]}
function btn(lb,cb,on,cls){var b=document.createElement('button');b.type='button';b.textContent=L(lb);b.className=(on?'on':'')+(cls?' '+cls:'');b.onclick=function(){ST.b[EN(lb)]=(ST.b[EN(lb)]||0)+1;cb(b);if(redraw)redraw();if(ST.moved)ST.moved()};$('btns').appendChild(b);return b}
function radio(list,cb,at){
  at=at||0;var box=document.createElement('div');box.className='seg';box.setAttribute('role','group');$('btns').appendChild(box);
  var bs=list.map(function(x,i){var b=btn(x,function(){bs.forEach(function(y,j){y.className=j===i?'on':'';y.setAttribute('aria-pressed',j===i)});ST.sel=EN(x);ST.si=i;cb(i)},i===at);b.setAttribute('aria-pressed',i===at);box.appendChild(b);return b});
  ST.sel=EN(list[at]);ST.si=at;return bs;
}
function point(cv,e){var b=cv.c.getBoundingClientRect();return{x:(e.clientX-b.left)*cv.W/b.width,y:(e.clientY-b.top)*cv.H/b.height}}
var arrows={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};
function keyboard(cv,label,draw,handle){var c=cv.c;c.classList.add('interactive');c.tabIndex=0;c.setAttribute('role','application');c.setAttribute('aria-label',L(label));c.onfocus=c.onblur=draw;c.onkeydown=function(e){if(handle(e)){e.preventDefault();draw();if(ST.moved)ST.moved()}}}
function drag(cv,pts,draw,r){
  var pointer=null,active=0,c=cv.c;
  function move(x,y){pts[active].x=clamp(x,10,cv.W-10);pts[active].y=clamp(y,10,cv.H-10);ST.b.drag=(ST.b.drag||0)+1}
  keyboard(cv,pts.length>1?['Use arrow keys to move a corner. Press Enter to select the next corner.','حرّك الركن بمفاتيح الأسهم. اضغط Enter لاختيار الركن التالي.']:['Use arrow keys to move the corner.','حرّك الركن بمفاتيح الأسهم.'],draw,function(e){
    var d=arrows[e.key];if(d){move(pts[active].x+d[0]*4,pts[active].y+d[1]*4);return true}
    if(e.key==='Enter'&&pts.length>1){active=(active+1)%pts.length;return true}return false});
  c.onpointerdown=function(e){if(pointer!==null||e.button!==0)return;var p=point(cv,e),best=-1,bd=(r||44)*(r||44);pts.forEach(function(q,i){var d=(q.x-p.x)*(q.x-p.x)+(q.y-p.y)*(q.y-p.y);if(d<bd){bd=d;best=i}});if(best>=0){active=best;pointer=e.pointerId;c.setPointerCapture(pointer);draw()}};
  c.onpointermove=function(e){if(e.pointerId===pointer){var p=point(cv,e);move(p.x,p.y);draw()}};c.onlostpointercapture=function(){pointer=null;if(ST.moved)ST.moved()};
  return function(){if(c.matches(':focus-visible')){var p=pts[active],g=cv.g;g.strokeStyle=T1;g.lineWidth=2.5;g.beginPath();g.arc(p.x,p.y,19,0,PI*2);g.stroke()}};
}
function gridCursor(cv,cols,rows,label,draw,act,box){
  var x=Math.floor(cols/2),y=Math.floor(rows/2);box=box||{x:0,y:0,w:cv.W,h:cv.H};var w=box.w/cols,h=box.h/rows;
  keyboard(cv,label,draw,function(e){var d=arrows[e.key];if(d){x=clamp(x+d[0],0,cols-1);y=clamp(y+d[1],0,rows-1);return true}if(e.key==='Enter'||e.key===' '){act(x,y);return true}return false});
  return{select:function(c,r){x=c;y=r},paint:function(){if(!cv.c.matches(':focus-visible'))return;var g=cv.g;g.lineWidth=3;g.strokeStyle=T1;g.strokeRect(box.x+x*w+2,box.y+y*h+2,w-4,h-4)}};
}

/* ---------- drawing ---------- */
function rounded(g,x,y,w,h,r,fill,stroke,lw){if(w<=0||h<=0)return;g.beginPath();g.roundRect(x,y,w,h,Math.min(r,w/2,h/2));if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=lw||1;g.stroke()}}
function dot(g,x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,Math.max(0,r),0,7);g.fill()}
function line(g,a,b,c,d,col,w){g.strokeStyle=col;g.lineWidth=w||1.5;g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.stroke()}
function path(g,p,close){g.beginPath();p.forEach(function(q,i){i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])});if(close)g.closePath()}
function text(g,s,x,y,col,sz,al,wt){s=N(String(s));g.fillStyle=col||T1;g.font=(wt||600)+' '+Math.max(sz||13,minFont)+'px system-ui,"Segoe UI",Roboto,sans-serif';g.textAlign=al||'center';g.direction=/[\u0621-\u064a]/.test(s)?'rtl':'ltr';g.fillText(s,x,y)}
/* a small card with words on it, always inside the picture */
function tag(g,s,x,y,o){
  o=o||{};s=N(String(s));var z=Math.max(o.s||12.5,minFont),W=o.W||g.canvas.width/(g.getTransform().a||1);g.font='650 '+z+'px system-ui,"Segoe UI",Roboto,sans-serif';var w=g.measureText(s).width+z*1.1,h=z*1.75;
  x=clamp(x-w/2,5,Math.max(5,W-w-5));rounded(g,x,y-h/2,w,h,h/2,o.f||(DARK?'rgba(10,15,18,.82)':'rgba(255,253,247,.93)'),o.b||(DARK?'rgba(255,240,210,.22)':'rgba(70,45,20,.18)'));
  g.fillStyle=o.c||T1;g.textAlign='center';g.direction=/[\u0621-\u064a]/.test(s)?'rtl':'ltr';g.fillText(s,x+w/2,y+z*.36);
}
function arrow(g,a,b,c,d,col,w){var t=Math.atan2(d-b,c-a),k=w*2.7,l=Math.hypot(c-a,d-b);if(l<2)return;k=Math.min(k,l);g.lineCap='butt';line(g,a,b,c-Math.cos(t)*k*.8,d-Math.sin(t)*k*.8,col,w);g.lineCap='round';g.fillStyle=col;path(g,[[c,d],[c-k*Math.cos(t-.42),d-k*Math.sin(t-.42)],[c-k*Math.cos(t+.42),d-k*Math.sin(t+.42)]],true);g.fill()}
function seeded(n){return function(){n=(n*16807)%2147483647;return n/2147483647}}

/* light, middle, dark, deepest */
var MAT={steel:['#f3f6f7','#a9b4ba','#66747c','#39434a'],brass:['#fff0bd','#d6a84f','#8d6322','#50350f'],copper:['#ffd9bd','#cf7f4e','#85431f','#4a2210'],alu:['#ffffff','#c9d0d4','#8b969c','#59636a'],iron:['#aab2b6','#5f696f','#363f45','#1c2226'],
  wood:['#c98f5c','#8f5830','#5b2f16','#361a0a'],pine:['#f6dcae','#dcb377','#b08347','#7a5527'],ivory:['#fffaf0','#f0e3c8','#cdb98f','#97815a'],rubber:['#6b7175','#33393d','#1c2023','#0c0e10'],
  red:['#ffb3a0','#c8432f','#8a2418','#541109'],teal:['#a8efe2','#1f8f84','#0f5b55','#073431'],blue:['#c4d6ff','#3f68c9','#22408c','#122457'],gold:['#fff1c2','#e7b64a','#a37420','#5d3f0d'],green:['#c8f0bd','#4f9b4a','#2b6430','#153619'],stone:['#e6e1d7','#a9a297','#726c63','#46423c'],brick:['#e9ae8d','#b1603f','#7a3a23','#4b2011']};
function across(g,x,y,x2,y2,m,flip){var a=g.createLinearGradient(x,y,x2,y2),s=[[0,2],[.18,1],[.34,0],[.58,1],[.86,2],[1,3]];s.forEach(function(p){a.addColorStop(flip?1-p[0]:p[0],m[p[1]])});return a}
function M(m){return typeof m==='string'?MAT[m]:m}
/* a rod between two points, round and polished */
function rod(g,x1,y1,x2,y2,w,m){m=M(m);var t=Math.atan2(y2-y1,x2-x1),l=Math.hypot(x2-x1,y2-y1);g.save();g.translate(x1,y1);g.rotate(t);rounded(g,0,-w/2,l,w,w/2,across(g,0,-w/2,0,w/2,m));g.restore()}
/* a cylinder standing up */
function cyl(g,x,y,w,h,m,o){m=M(m);o=o||{};var e=o.e==null?w*.14:o.e;g.fillStyle=across(g,x,0,x+w,0,m);g.beginPath();g.moveTo(x,y);g.lineTo(x,y+h);g.ellipse(x+w/2,y+h,w/2,e,0,PI,0,true);g.lineTo(x+w,y);g.closePath();g.fill();g.beginPath();g.ellipse(x+w/2,y,w/2,e,0,0,7);var a=g.createLinearGradient(x,y,x+w,y);a.addColorStop(0,m[0]);a.addColorStop(1,m[1]);g.fillStyle=a;g.fill()}
/* a solid block seen a little from above */
function block(g,x,y,w,h,m,o){
  m=M(m);o=o||{};var d=o.d==null?Math.min(16,h*.3,w*.3):o.d,a=g.createLinearGradient(x,y,x+w*.4,y+h);a.addColorStop(0,m[0]);a.addColorStop(.25,m[1]);a.addColorStop(1,m[2]);
  g.fillStyle=m[0];path(g,[[x,y],[x+d,y-d*.6],[x+w+d,y-d*.6],[x+w,y]],true);g.fill();g.fillStyle=m[3];path(g,[[x+w,y],[x+w+d,y-d*.6],[x+w+d,y+h-d*.6],[x+w,y+h]],true);g.fill();
  rounded(g,x,y,w,h,1.5,a);if(o.grain){g.save();g.beginPath();g.rect(x,y,w,h);g.clip();grain(g,x,y,w,h,o.grain,m[2]);g.restore()}
}
function grain(g,x,y,w,h,seed,col){var r=seeded(seed||7);g.strokeStyle=col;g.lineWidth=.9;for(var i=0,n=Math.round(h/3.2);i<n;i++){var yy=y+r()*h,a=r()*3,b=r()*.02+.006,p=r()*6;g.globalAlpha=.1+r()*.26;g.beginPath();for(var k=0;k<=w;k+=12){var v=yy+Math.sin(k*b+p)*a;k?g.lineTo(x+k,v):g.moveTo(x+k,v)}g.stroke()}g.globalAlpha=1}
function ball(g,x,y,r,m,o){m=M(m);o=o||{};var a=g.createRadialGradient(x-r*.38,y-r*.42,r*.05,x,y,r);a.addColorStop(0,'#fff');a.addColorStop(.14,m[0]);a.addColorStop(.5,m[1]);a.addColorStop(.88,m[2]);a.addColorStop(1,m[3]);g.fillStyle=a;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
function shade(g,x,y,rx,ry,a){g.save();g.translate(x,y);g.scale(1,ry/rx);var s=g.createRadialGradient(0,0,0,0,0,rx);s.addColorStop(0,'rgba(20,8,0,'+(a||.4)+')');s.addColorStop(.55,'rgba(20,8,0,'+(a||.4)*.5+')');s.addColorStop(1,'rgba(20,8,0,0)');g.fillStyle=s;g.beginPath();g.arc(0,0,rx,0,7);g.fill();g.restore()}
/* glassware: an open-topped vessel, with its liquid */
function vessel(g,x,y,w,h,o){
  o=o||{};var r=o.r==null?Math.min(16,w*.16):o.r,lv=o.level==null?0:clamp(o.level,0,1),ly=y+h-6-(h-14)*lv,e=o.e==null?w*.07:o.e;
  g.save();g.beginPath();g.roundRect(x+3,y-e,w-6,h+e-3,[0,0,r,r]);g.clip();
  if(lv>0){var a=g.createLinearGradient(x,0,x+w,0),c=o.c||'rgba(120,180,215,';a.addColorStop(0,c+(o.a2||.62)+')');a.addColorStop(.3,c+(o.a||.36)+')');a.addColorStop(.75,c+(o.a||.4)+')');a.addColorStop(1,c+(o.a2||.68)+')');g.fillStyle=a;g.fillRect(x,ly,w,y+h-ly);g.fillStyle=c+(o.top||.5)+')';g.beginPath();g.ellipse(x+w/2,ly,w/2-3,e,0,0,7);g.fill();g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=1.2;g.stroke()}
  g.restore();if(o.inside)o.inside(ly);
  var k=DARK?'rgba(225,240,245,':'rgba(80,105,115,';g.strokeStyle=k+'.75)';g.lineWidth=2.4;g.beginPath();g.moveTo(x,y);g.lineTo(x,y+h-r);g.quadraticCurveTo(x,y+h,x+r,y+h);g.lineTo(x+w-r,y+h);g.quadraticCurveTo(x+w,y+h,x+w,y+h-r);g.lineTo(x+w,y);g.stroke();
  g.lineWidth=1.8;g.beginPath();g.ellipse(x+w/2,y,w/2,e,0,0,7);g.stroke();var s=g.createLinearGradient(x+w*.08,0,x+w*.24,0);s.addColorStop(0,'rgba(255,255,255,0)');s.addColorStop(.5,'rgba(255,255,255,.5)');s.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=s;g.fillRect(x+w*.08,y+8,w*.16,h-22);return ly;
}
/* a digital meter */
function lcd(g,x,y,w,h,s,u,o){o=o||{};block(g,x,y,w,h,o.m||'iron',{d:7});var p=h*.15;rounded(g,x+p,y+p,w-2*p,h-2*p,4,'#c3d2bd','#2a332c',1.5);var z=Math.max(o.s||h*.4,minFont*1.05);g.fillStyle='#16201a';g.font='700 '+z+'px ui-monospace,Consolas,"Segoe UI",monospace';g.textAlign='center';var t=NU(s,u);g.direction=/[\u0621-\u064a]/.test(t)?'rtl':'ltr';while(g.measureText(t).width>w-2.4*p&&z>7){z-=.6;g.font='700 '+z+'px ui-monospace,Consolas,"Segoe UI",monospace'}g.fillText(t,x+w/2,y+h/2+z*.36);if(o.t)text(g,o.t,x+w/2,y-10,T2,11)}
/* a needle on a dial, 0 to max */
function dial(g,x,y,r,v,max,u,o){
  o=o||{};shade(g,x+4,y+r*.98,r*1.1,r*.2,.32);dot(g,x,y,r,across(g,x-r,y-r,x+r,y+r,M(o.m||'brass')));dot(g,x,y,r*.87,'#241a10');var a=g.createRadialGradient(x-r*.3,y-r*.4,0,x,y,r*.84);a.addColorStop(0,'#fffdf4');a.addColorStop(1,'#eadfc4');dot(g,x,y,r*.83,a);
  var A=function(k){return PI*(.8+1.4*k)};for(var i=0;i<=20;i++){var t=A(i/20),q=i%4?r*.7:r*.62;line(g,x+Math.cos(t)*q,y+Math.sin(t)*q,x+Math.cos(t)*r*.77,y+Math.sin(t)*r*.77,'#3a2d1c',i%4?1:2)}
  for(i=0;i<=5;i+=r>44?1:5){t=A(i/5);g.save();var z=minFont;minFont=Math.min(minFont,r*.21);text(g,LAB.trim(max*i/5),x+Math.cos(t)*r*.46,y+Math.sin(t)*r*.46+4,'#3a2d1c',r*.19);minFont=z;g.restore()}
  z=minFont;minFont=Math.min(minFont,r*.3);text(g,U(u),x,y+r*.56,'#7a5a24',r*.24,'center',700);minFont=z;t=A(clamp(v/max,-.03,1.04));g.save();g.shadowColor='rgba(0,0,0,.35)';g.shadowBlur=3;g.shadowOffsetY=2;line(g,x-Math.cos(t)*r*.14,y-Math.sin(t)*r*.14,x+Math.cos(t)*r*.7,y+Math.sin(t)*r*.7,'#a32c1b',Math.max(2,r*.045));g.restore();ball(g,x,y,r*.09,'brass');
  g.fillStyle='rgba(255,255,255,.22)';g.beginPath();g.ellipse(x-r*.24,y-r*.42,r*.42,r*.2,-.5,0,7);g.fill();
}
/* a wooden or steel rule with its marks: px a unit, from 0 */
function rule(g,x,y,len,max,o){
  o=o||{};var w=o.w||20,step=o.step||1,big=o.big||5,up=o.up,m=M(o.m||'pine');g.save();g.translate(x,y);if(up)g.rotate(-PI/2);g.fillStyle=across(g,0,0,0,w*1.5,m);rounded(g,-6,0,len+12,w,2,g.fillStyle);g.strokeStyle='#3b2610';
  for(var i=0,n=Math.round(max/step);i<=n;i++){var X=i/n*len,b=i%big===0;line(g,X,0,X,b?w*.55:w*.32,'#3b2610',b?1.5:.9)}g.restore();
  for(i=0;i<=n;i+=o.lab||big){X=i/n*len;var s=LAB.trim(i*step);if(up)text(g,s,x+w+5,y-X+4,T2,o.s||11,'left');else text(g,s,x+X,y+w+Math.max(12,minFont),T2,o.s||11)}
}
/* a flame, a lamp's glow */
function glow(g,x,y,r,c,a){var s=g.createRadialGradient(x,y,0,x,y,r);s.addColorStop(0,'rgba('+c+','+a+')');s.addColorStop(.35,'rgba('+c+','+a*.4+')');s.addColorStop(1,'rgba('+c+',0)');g.fillStyle=s;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
/* a steel stand with a heavy foot */
function stand(g,x,y0,y1,side){shade(g,x+20*side,y1+5,66,9,.36);block(g,x-(side>0?16:58),y1-11,74,12,'iron',{d:12});rod(g,x,y1-14,x,y0,8,'steel');}

/* ---------- places ---------- */
function backdrop(cv,key,paint){
  if(!cv.bg||cv.bg.key!==key){var o=document.createElement('canvas');o.width=cv.c.width;o.height=cv.c.height;var b=o.getContext('2d');b.setTransform(cv.k,0,0,cv.k,0,0);b.lineCap='round';b.lineJoin='round';paint(b);o.key=key;cv.bg=o}
  cv.g.drawImage(cv.bg,0,0,cv.W,cv.H);
}
/* the lab itself: a plaster wall in window light, and a bench of old rosewood */
function room(cv,y,key,more){
  y=y==null?cv.H-56:y;
  backdrop(cv,'room'+y+(key||''),function(g){
    var W=cv.W,H=cv.H,a=g.createLinearGradient(0,0,0,y);if(DARK){a.addColorStop(0,'#1d2c31');a.addColorStop(1,'#101b1f')}else{a.addColorStop(0,'#f4ead7');a.addColorStop(1,'#e2d0b1')}g.fillStyle=a;g.fillRect(0,0,W,y);
    a=g.createRadialGradient(W*.26,-H*.1,0,W*.3,H*.1,W*.8);a.addColorStop(0,DARK?'rgba(255,205,130,.32)':'rgba(255,255,246,.95)');a.addColorStop(1,'rgba(255,240,210,0)');g.fillStyle=a;g.fillRect(0,0,W,y);
    var r=seeded(11);g.fillStyle=DARK?'#fff':'#7a5a30';for(var i=0;i<W*y/420;i++){g.globalAlpha=r()*.035;g.fillRect(r()*W,r()*y,1+r()*2.4,1+r()*2.4)}g.globalAlpha=1;
    wood(g,0,y,W,H-y,DARK?['#6b3a1f','#3d1c0c']:['#a5683c','#6d3a1c'],5);
    a=g.createLinearGradient(0,y,0,y+16);a.addColorStop(0,'rgba(255,236,200,'+(DARK?.2:.5)+')');a.addColorStop(1,'rgba(255,236,200,0)');g.fillStyle=a;g.fillRect(0,y,W,16);a=g.createLinearGradient(0,y-22,0,y);a.addColorStop(0,'rgba(40,18,4,0)');a.addColorStop(1,'rgba(40,18,4,.2)');g.fillStyle=a;g.fillRect(0,y-22,W,22);
    a=g.createRadialGradient(W/2,H*.4,W*.3,W/2,H*.5,W*.8);a.addColorStop(0,'rgba(20,8,0,0)');a.addColorStop(1,'rgba(20,8,0,'+(DARK?.5:.2)+')');g.fillStyle=a;g.fillRect(0,0,W,H);if(more)more(g);
  });
}
function wood(g,x,y,w,h,c,seed){var a=g.createLinearGradient(x,y,x,y+h);a.addColorStop(0,c[0]);a.addColorStop(1,c[1]);g.fillStyle=a;g.fillRect(x,y,w,h);g.save();g.beginPath();g.rect(x,y,w,h);g.clip();grain(g,x,y,w,h,seed,'#1d0a02');g.restore()}
/* squared paper on the desk, for anything drawn or plotted */
function paper(cv,o){
  o=o||{};var m=o.m==null?10:o.m;
  backdrop(cv,'paper'+JSON.stringify(o),function(g){
    var W=cv.W,H=cv.H;wood(g,0,0,W,H,DARK?['#4a2713','#2c1509']:['#9a6038','#7a4522'],9);g.save();g.shadowColor='rgba(20,6,0,.55)';g.shadowBlur=14;g.shadowOffsetY=5;g.fillStyle=PAPER;g.fillRect(m,m,W-2*m,H-2*m);g.restore();
    if(!o.plain){g.strokeStyle=DARK?'rgba(130,180,190,.13)':'rgba(60,110,125,.13)';g.lineWidth=1;var s=o.s||20;for(var x=m+s;x<W-m;x+=s)line(g,x,m,x,H-m,g.strokeStyle,1);for(var y=m+s;y<H-m;y+=s)line(g,m,y,W-m,y,g.strokeStyle,1)}
    var a=g.createRadialGradient(W*.25,0,0,W*.3,H*.2,W*.9);a.addColorStop(0,'rgba(255,255,245,'+(DARK?.07:.5)+')');a.addColorStop(1,'rgba(90,50,10,'+(DARK?.12:.07)+')');g.fillStyle=a;g.fillRect(m,m,W-2*m,H-2*m);
  });
}
var PAPER=DARK?'#1a2529':'#fdf9ee',INK=DARK?'#e9e2d2':'#2a3a40';
/* real axes with marks and names. b: where on the paper; returns places for numbers */
function axes(cv,x0,x1,y0,y1,o){
  o=o||{};var g=cv.g,b=o.b||{x:22,y:20,w:cv.W-44,h:cv.H-40},X=function(x){return b.x+(x-x0)/(x1-x0)*b.w},Y=function(y){return b.y+b.h-(y-y0)/(y1-y0)*b.h},sx=LAB.nice((x1-x0)/(WIDE?8:6)),sy=LAB.nice((y1-y0)/6),i,ax=clamp(0,x0,x1),ay=clamp(0,y0,y1),z=Math.max(11,minFont);
  if(!o.keep)paper(cv,{plain:1,m:o.m});g.lineWidth=1;for(i=Math.ceil(x0/sx-1e-9)*sx;i<=x1+1e-9;i+=sx)line(g,X(i),b.y,X(i),b.y+b.h,DARK?'rgba(150,195,200,.15)':'rgba(50,100,115,.16)',1);for(i=Math.ceil(y0/sy-1e-9)*sy;i<=y1+1e-9;i+=sy)line(g,b.x,Y(i),b.x+b.w,Y(i),DARK?'rgba(150,195,200,.15)':'rgba(50,100,115,.16)',1);
  line(g,X(ax),b.y,X(ax),b.y+b.h,INK,1.8);line(g,b.x,Y(ay),b.x+b.w,Y(ay),INK,1.8);
  if(o.num!==false){var c=T2,near=Y(ay)>b.y+b.h-6;for(i=Math.ceil(x0/sx-1e-9)*sx;i<=x1+1e-9;i+=sx)if(Math.abs(i)>1e-9||near)text(g,minus(LAB.trim(i)),clamp(X(i),b.x+4,b.x+b.w-6),Math.min(Y(ay)+z+3,cv.H-13),c,11);for(i=Math.ceil(y0/sy-1e-9)*sy;i<=y1+1e-9;i+=sy)if(Math.abs(i)>1e-9)text(g,minus(LAB.trim(i)),X(ax)+(X(ax)>b.x+30?-6:6)*(X(ax)>b.x+30?1:1),Y(i)+4,c,11,X(ax)>b.x+30?'right':'left')}
  if(o.x)tag(g,L(o.x),b.x+b.w-40,b.y+b.h-(o.xup||24),{s:12,W:cv.W});if(o.y)tag(g,L(o.y),X(ax)+50,b.y+12,{s:12,W:cv.W});
  return{X:X,Y:Y,b:b,ix:function(p){return x0+(p-b.x)/b.w*(x1-x0)},iy:function(p){return y0+(b.y+b.h-p)/b.h*(y1-y0)},plot:function(f,col,w,a,z){g.save();g.beginPath();g.rect(b.x,b.y,b.w,b.h);g.clip();g.strokeStyle=col;g.lineWidth=w||3;g.beginPath();var on=false;for(var p=0;p<=b.w;p+=1.5){var x=x0+p/b.w*(x1-x0);if(a!=null&&(x<a||x>z))continue;var y=f(x);if(!isFinite(y)||Math.abs(y)>1e5){on=false;continue}var q=clamp(Y(y),-4e3,4e3);if(on)g.lineTo(b.x+p,q);else g.moveTo(b.x+p,q);on=true}g.stroke();g.restore()}};
}
function pin(g,x,y,m,r){shade(g,x+2,y+(r||8)*.9,(r||8)*1.2,(r||8)*.4,.4);ball(g,x,y,r||8,m||'red')}

/* ---------- host bridge: live state, realistic instrument sampling, and map data ---------- */
function readSpecVal(d, side) {
  var k = d[0];
  if (side === 'c') {
    if (ST.read) { var rv = ST.read(k); if (rv !== undefined) return rv; }
    if (k === '@sel') return ST.si || 0;
    if (k in ST.v) return ST.v[k];
    return 0;
  }
  var m = ST.m[k];
  if (m && m.length) {
    if (m[0] == null || !isFinite(m[0])) return null;
    var val = m[0], spread = m[1], step = m[2] != null ? m[2] : (d[3] || .01);
    if (spread === 'poisson') val = LAW.poisson(Math.max(0, val));
    else if (spread) val = val + LAW.gauss() * spread;
    if (step) val = Math.round(val / step) * step;
    return +val.toFixed(LAB.dp(step));
  }
  var raw = String(ST.o[k] || '').replace(/\u2212/g, '-');
  if (d[4]) {
    var idx = d[4].findIndex(function (x) { return L(x) === raw || (Array.isArray(x) && (x[0] === raw || x[1] === raw)); });
    return idx >= 0 ? idx : null;
  }
  var ms = raw.match(/-?\d+(\.\d+)?/);
  return ms ? +ms[0] : null;
}
function snapState() {
  return { v: Object.assign({}, ST.v), o: Object.assign({}, ST.o), b: Object.assign({}, ST.b), h: ST.h, sel: ST.sel, si: ST.si, block: ST.block ? L(ST.block) : null, note: ST.note ? L(ST.note) : null };
}
var postTimer = 0;
function notifyHost(force) {
  if (!window.parent || window.parent === window) return;
  if (force) { clearTimeout(postTimer); postTimer = 0; try { parent.postMessage({ miftahLab: ID, state: snapState() }, '*'); } catch (e) {} return; }
  if (postTimer) return;
  postTimer = setTimeout(function () { postTimer = 0; try { parent.postMessage({ miftahLab: ID, state: snapState() }, '*'); } catch (e) {} }, 120);
}
ST.moved = function () { notifyHost(false); };
ST.ready = function () { notifyHost(true); };
window.addEventListener('message', function (e) {
  var d = e.data; if (!d || typeof d !== 'object') return;
  if (d.miftahLabCmd === 'land' && Array.isArray(d.land)) { ST.land = d.land; if (ST.onland) ST.onland(); return; }
  if (d.miftahLabCmd === 'state') { notifyHost(true); return; }
  if (d.miftahLabCmd === 'sample') {
    if (ST.need) ST.need();
    if (ST.block) { try { parent.postMessage({ miftahLab: ID, blocked: L(ST.block) }, '*'); } catch (err) {} return; }
    var sp = LAB.spec(ID); if (!sp) return;
    var c = sp.c.map(function (x) { return readSpecVal(x, 'c'); });
    var r = sp.r.map(function (x) { return readSpecVal(x, 'r'); });
    ST.takes++; if (ST.took) ST.took(r);
    try { parent.postMessage({ miftahLab: ID, trial: { c: c, r: r }, state: snapState() }, '*'); } catch (err) {}
  }
});
