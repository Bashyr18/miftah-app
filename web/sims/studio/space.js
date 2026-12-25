/* Software 3D. Perspective projection and depth-sorted primitives, drawn only on input.
   The linked readings and controls are independent of the camera. */
Studio.modules.space=function(view,tools,draw,label){
  const {sin,cos,PI}=Math, tau=2*PI;
  view.innerHTML='<canvas width="1000" height="680" role="img" dir="ltr"></canvas>';
  const canvas=view.firstChild,g=canvas.getContext('2d');
  canvas.setAttribute('aria-label',label);
  let angle=.35, tilt=.16, size=1, saved, origin, list;
  function project([x,y,z]){
    const a=x*cos(angle)+z*sin(angle), b=z*cos(angle)-x*sin(angle);
    const depth=b*cos(tilt)+y*sin(tilt), k=150*size/(1-depth/12);
    return [500+a*k,350-(y*cos(tilt)-b*sin(tilt))*k,depth,k];
  }
  function shape(points,color,width=0,opacity=1){
    const p=points.map(project), depth=p.reduce((s,v)=>s+v[2],0)/p.length;
    list.push([depth,()=>{
      g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));
      g.globalAlpha=opacity;
      if(width){g.strokeStyle=color;g.lineCap='round';g.lineWidth=Math.max(1,width*p[0][3]);g.stroke();}
      else{g.closePath();g.fillStyle=color;g.fill();}
      g.globalAlpha=1;
    }]);
  }
  function bead(center,r,color){
    const [x,y,z,k]=project(center),a=r*k;
    list.push([z,()=>{
      const fill=g.createRadialGradient(x-a*.3,y-a*.5,0,x,y,a);
      fill.addColorStop(0,'#fff7d8');fill.addColorStop(.32,color);fill.addColorStop(1,'#153e42');
      g.beginPath();g.arc(x,y,a,0,tau);g.fillStyle=fill;g.fill();
    }]);
  }
  function ring(y,r,color,w=.025,x=0,z=0){
    for(let j=0;j<40;j++){
      const at=i=>[x+r*cos(i*tau/40),y,z+r*sin(i*tau/40)];
      shape([at(j),at(j+1)],color,w);
    }
  }
  function paint(values,reading){
    saved=[values,reading];
    if(!g)return;
    list=[];g.clearRect(0,0,1000,680);
    draw({shape,bead,ring,project},values,reading);
    list.sort((a,b)=>a[0]-b[0]).forEach(x=>x[1]());
    list=[];
  }
  function move(delta=0,zoom=1){
    angle+=delta;size=Math.min(1.65,Math.max(.6,size*zoom));paint(...saved);
  }
  function control(en,ar,fn){
    const b=document.createElement('button');b.type='button';b.textContent=A.L([en,ar]);
    if(en==='＋'||en==='−')b.setAttribute('aria-label',A.L(en==='＋'?['Zoom in','تكبير']:['Zoom out','تصغير']));
    b.onclick=fn;tools.append(b);
  }
  control('↶ 30°','↶ ٣٠°',()=>move(-PI/6));control('↷ 30°','↷ ٣٠°',()=>move(PI/6));
  control('Top view','من أعلى',()=>{tilt=tilt>.5?.16:1.48;move();});
  control('＋','＋',()=>move(0,1.22));control('−','−',()=>move(0,.82));
  control('Home view','المنظر الأول',()=>{angle=.35;tilt=.16;size=1;move();});
  let pending=0;
  canvas.onpointerdown=e=>{origin=[e.clientX,angle];canvas.setPointerCapture(e.pointerId);};
  canvas.onpointermove=e=>{if(!origin)return;angle=origin[1]+(e.clientX-origin[0])*.015;if(!pending)pending=requestAnimationFrame(()=>{pending=0;move();});};
  canvas.onlostpointercapture=()=>{origin=null;};
  if(!g){view.textContent=label;tools.hidden=true;}
  return {paint,stop(){cancelAnimationFrame(pending);canvas.onpointermove=canvas.onpointerdown=canvas.onlostpointercapture=null;}};
};
