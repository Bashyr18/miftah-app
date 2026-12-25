/* Labels stay inside their boxes, in both languages.  node tools/cdp.js tools/scene-fit.js <outdir> <port>   LANG2=en or ar checks one language, so two can run side by side. Expects the dev server on 5191.
   Draws every stop of every lesson picture and measures each label against the smallest box behind its middle, and against the edge of the picture. */
module.exports = async p => {
  const only = process.env.ONLY || '', langs = process.env.LANG2 ? [process.env.LANG2] : ['en', 'ar'];
  /* these labels are drawn over the picture on purpose, with an outline round the letters */
  const over = /^(robot|dn-bridge|oxygen)$/;
  await p.size(1000, 800, 1); await p.open('#/home');
  const r = await p.eval(`(async function(){
    await document.fonts.ready; var out=[],n=0,only=${JSON.stringify(only)};
    var host=document.createElement('div');host.style.cssText='position:fixed;left:0;top:0;width:720px;z-index:-1';document.body.appendChild(host);
    for (var L of ${JSON.stringify(langs)}) { A.S.lang=L; for (var id of Full.ids()) { var f=Full.get(id); if(only&&!(id+' '+f.scene).match(new RegExp(only)))continue; for (var t=0;t<f.caps.length;t++) {
      host.innerHTML=Scene.frame(f.scene,t,f.o,1); var svg=host.firstChild,k=360/svg.getBoundingClientRect().width,o=svg.getBoundingClientRect();n++;
      var box=function(e){var b=e.getBoundingClientRect();return {l:(b.left-o.left)*k,r:(b.right-o.left)*k,t:(b.top-o.top)*k,b:(b.bottom-o.top)*k}};
      var solid=function(e){for(var q=e;q&&q!==svg;q=q.parentElement)if(+(q.getAttribute('opacity')||1)<.35)return false;return true};
      var rs=[].filter.call(svg.querySelectorAll('rect'),function(e){return solid(e)&&e.getAttribute('fill')!=='none'}).map(box);
      [].forEach.call(svg.querySelectorAll('text'),function(e){ if(!e.textContent.trim()||!solid(e)||e.closest('[transform*="rotate"]'))return; var b=box(e),cx=(b.l+b.r)/2,cy=(b.t+b.b)/2,w=b.r-b.l;
        if(b.l<-1||b.r>361)out.push([L,id,f.scene,t,'edge',Math.round(Math.max(-b.l,b.r-360)),Math.round(w),e.textContent.trim()]);
        var c=rs.filter(function(q){return q.l<=cx&&q.r>=cx&&q.t<=cy&&q.b>=cy&&q.r-q.l<340&&q.r-q.l>24&&q.b-q.t>9}).sort(function(a,z){return (a.r-a.l)*(a.b-a.t)-(z.r-z.l)*(z.b-z.t)})[0];
        if(c&&(b.l<c.l-1||b.r>c.r+1)){var over=Math.max(c.l-b.l,b.r-c.r);out.push([L,id,f.scene,t,'box',Math.round(over),Math.round(c.r-c.l),e.textContent.trim()])}
      }); } } await new Promise(function(z){setTimeout(z)}); }
    return JSON.stringify({n:n,out:out});})()`, true);
  const d = JSON.parse(r), seen = {}; let bad = 0;
  d.out.forEach(x => { if (x[4] === 'box' && over.test(x[2])) return; const key = x[0] + x[2] + x[4] + x[7]; if (seen[key]) return; seen[key] = 1; bad++; console.log(x.join(' | ')); });
  console.log('scene-fit: ' + d.n + ' pictures measured, ' + bad + ' labels do not fit'); if (bad) process.exitCode = 1;
};
