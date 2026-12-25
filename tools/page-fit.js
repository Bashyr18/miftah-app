/* Workbook pages keep their words inside the paper, in both languages.
   node tools/cdp.js tools/page-fit.js <outdir> <port>   LANG2=en or ar checks one language, PART=1/2 one half of the lessons, so parts can run side by side.
   Expects the dev server on 5191. Draws every page made for a lesson and reports text that leaves the page or is too tall for its box. */
module.exports = async p => {
  const langs = process.env.LANG2 ? [process.env.LANG2] : ['en', 'ar'], part = (process.env.PART || '1/1').split('/').map(Number);
  await p.size(1000, 800, 1); await p.open('#/home');
  const r = JSON.parse(await p.eval(`(async function(){
    await document.fonts.ready; var out=[],n=0,part=${JSON.stringify(part)},langs=${JSON.stringify(langs)};
    var host=document.createElement('div');host.style.cssText='position:fixed;left:0;top:0;width:500px;z-index:-1;font:700 13px/1.35 Quicksand,Plex Arabic,sans-serif';document.body.appendChild(host);
    var ids=Object.keys(C.skills).filter(function(x,i){return i%part[1]===part[0]-1});
    for (var L of langs) { A.S.lang=L; document.documentElement.dir=L==='ar'?'rtl':'ltr'; for (var id of ids) {
      var pages=Book.pages(id).filter(function(x){return /^own/.test(x.id)}); if(!pages.length)continue;
      pages.forEach(function(g){ n++; host.innerHTML='<svg viewBox="0 0 1000 '+g.h+'" style="width:500px;display:block">'+g.bg(11,{})+(g.key?g.key(11):'')+'</svg>'; var s=host.firstChild,o=s.getBoundingClientRect(),k=1000/o.width;
        s.querySelectorAll('text,foreignObject > *').forEach(function(e){ if(!e.textContent.trim()||e.closest('[transform*="rotate"]'))return; var b=e.getBoundingClientRect(),t=e.textContent.trim().slice(0,50);
          if(b.left<o.left-1||b.right>o.right+1)out.push([L,id,g.id,'edge',t]);
          if(e.tagName!=='text'){var f=e.parentNode.getBoundingClientRect().height*k; if(e.scrollHeight>f+3)out.push([L,id,g.id,'tall '+e.scrollHeight+' in '+Math.round(f),t]);} }); });
    } await new Promise(function(z){setTimeout(z)}); }
    return JSON.stringify({n:n,out:out});})()`, true));
  r.out.forEach(x => console.log(x.join(' | '))); console.log('page-fit: ' + r.n + ' pages measured, ' + r.out.length + ' do not fit'); if (r.out.length) process.exitCode = 1;
};
