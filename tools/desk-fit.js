/* The Windows app's pages, looked at as a careful person would: node tools/cdp.js tools/desk-fit.js <outdir> <port>
   The other browser checks open the phone's pages, so a broken desktop layout once passed them all. This one turns desktop mode on and, on every page, checks that
     nothing runs off the side; every page starts and ends on the same two lines; no word is broken in half and no column is too thin to read;
     nothing in the sidebar is squashed; a page is on the screen quickly after a tap, and so is the room behind the door.
   FIT=<n> picks one window (0 to 5), so the six can run side by side. Without it they run one after another. SPEED=0 leaves out the timing on a busy computer. */
const fs = require('fs'), path = require('path');
const STUB = `(function(){var h={version:'9.9.9',os:'Windows 11',portable:false,dataDir:'C:/Data',width:innerWidth,height:innerHeight};
 window.MIFTAH_DESKTOP=true;var on=function(){document.documentElement&&document.documentElement.classList.add('is-desk')};on();new MutationObserver(on).observe(document,{childList:true,subtree:false});document.addEventListener('DOMContentLoaded',on)})();`;
const WINDOWS = [[1600, 950, 'en', 'light', 0], [1280, 720, 'en', 'light', 0], [1920, 1040, 'ar', 'dark', 0], [1366, 768, 'ar', 'light', 0], [900, 760, 'en', 'light', 1], [2560, 1400, 'en', 'dark', 0]];
const PAGES = ('0|home 0|lab 0|keys 1|home 1|rooms 1|room/math 1|room/quran 1|room/deen 1|keys 1|lab 1|cabinet 1|book 1|surah/112 2|home 2|rooms 2|room/science 2|keys 3|home 3|rooms 3|study 3|room/arabic 3|keys 3|flash 3|write ' +
  '4|home 4|room/math 4|study 4|keys 4|lab 1|parent 1|parent/kid1/today 1|parent/kid1/plan 1|parent/kid1/progress 1|parent/kid1/make 1|parent/settings 1|desk/print 1|desk/link 1|desk/pc').split(' ');
const LOOK = `(function(){
  var W=innerWidth,out=[],view=document.querySelector('#app .view'),rtl=document.documentElement.dir==='rtl',rail=document.querySelector('#rail'),R=rail&&rail.offsetWidth||0;
  var vis=function(e){var s=getComputedStyle(e),r=e.getBoundingClientRect();return s.visibility!=='hidden'&&s.display!=='none'&&+s.opacity>0&&r.width>1&&r.height>1&&!e.closest('.xm-sr,[hidden],svg')};
  var name=function(e){return e.tagName.toLowerCase()+(e.className&&e.className.split?'.'+e.className.trim().split(/\\s+/).slice(0,2).join('.'):'')+' "'+(e.textContent||'').trim().slice(0,28)+'"'};
  if(document.documentElement.scrollWidth>W+1)out.push('runs off the side by '+(document.documentElement.scrollWidth-W)+'px');
  /* the two lines */
  var pr=getComputedStyle(document.body),fx=document.createElement('i');fx.style.cssText='position:absolute;height:0;width:var(--fx)';document.querySelector('#app').appendChild(fx);fx.style.position='relative';fx.style.display='block';
  var app=document.querySelector('#app').getBoundingClientRect(),side=fx.getBoundingClientRect().width;fx.remove();var L0=app.left+side,R0=app.right-side;
  if(document.body.classList.contains('has-rail'))[].forEach.call(view.querySelectorAll('.wrap,.dwrap,.tw,.lab-wrap,.pathbox,.dk'),function(box){if(box.parentElement.closest('.wrap,.dwrap,.tw,.lab-wrap,.pathbox,.dk'))return;
    var lo=1e9,hi=-1e9;[].forEach.call(box.children,function(c){if(!vis(c)||c.classList.contains('dk-h')||getComputedStyle(c).position==='fixed')return;var r=c.getBoundingClientRect();lo=Math.min(lo,r.left);hi=Math.max(hi,r.right)});
    if(lo<1e9&&(Math.abs((rtl?R0-hi:lo-L0))>2))out.push('starts off the line by '+Math.round(rtl?R0-hi:lo-L0)+'px: '+name(box));if(hi>-1e9&&(rtl?L0-lo:hi-R0)>2)out.push('ends past the line by '+Math.round(rtl?L0-lo:hi-R0)+'px: '+name(box))});
  /* words and columns */
  [].forEach.call(document.querySelectorAll('#app .view *,#rail *'),function(e){var t=[].filter.call(e.childNodes,function(n){return n.nodeType===3&&n.data.trim()});if(!t.length||!vis(e))return;var b=e.getBoundingClientRect(),fs=parseFloat(getComputedStyle(e).fontSize);
    if(b.right<R||b.bottom<0)return;
    t.forEach(function(n){var m,re=/[^\\s\\u200b/·:،,.\\-–—]{3,}/g;while((m=re.exec(n.data))){var g=document.createRange();g.setStart(n,m.index);g.setEnd(n,m.index+m[0].length);var ys={};[].forEach.call(g.getClientRects(),function(q){if(q.width>1)ys[Math.round(q.top/(fs*.6))]=1});if(Object.keys(ys).length>1){out.push('word broken in half: '+name(e));return}}});
    var words=e.textContent.trim().split(/\\s+/).length;if(words>5&&b.width<84&&b.height>fs*1.3*4)out.push('column too thin: '+name(e)+' '+Math.round(b.width)+'px');
    if(getComputedStyle(e).overflowX==='hidden'&&getComputedStyle(e).textOverflow!=='ellipsis'&&e.scrollWidth>e.clientWidth+3&&!e.closest('.lsp,.art,[class*=ph-portal]'))out.push('text cut off: '+name(e))});
  var arch=[].filter.call(view.querySelectorAll('.rlist .mapm'),vis).map(function(e){return e.getBoundingClientRect()});for(var i=1;i<arch.length;i++)if(Math.abs(arch[i].top-arch[i-1].top)<20&&Math.max(arch[i].left-arch[i-1].right,arch[i-1].left-arch[i].right)<12){out.push('lesson pictures touch each other');break}
  if(rail)[].forEach.call(rail.querySelectorAll('.rl-search,.rl-me,.rl-i,.rl-top'),function(e){if(vis(e)&&e.offsetHeight<34)out.push('squashed in the sidebar: '+name(e)+' '+e.offsetHeight+'px')});
  return JSON.stringify(out.slice(0,8))})()`;
const TIME = (go, want) => `new Promise(function(ok){var old=document.querySelector('#app .view'),t0=performance.now();${go};(function f(){requestAnimationFrame(function(){var v=document.querySelector('#app .view'),d=document.querySelector('.dr'),t=performance.now()-t0;
  if(v&&v!==old&&A.route()==='${want}'&&(!d||getComputedStyle(d).pointerEvents==='none')){requestAnimationFrame(function(){var c=new MessageChannel();c.port1.onmessage=function(){ok(Math.round(performance.now()-t0))};c.port2.postMessage(0)});return}if(t>5000)return ok(5000);f()})})()})`;

module.exports = async p => {
  let bad = 0, seen = 0; const slow = [];
  await p.send('Page.addScriptToEvaluateOnNewDocument', { source: STUB });
  const seed = fs.readFileSync(path.join(__dirname, 'school-seed.js'), 'utf8'), pick = process.env.FIT != null && process.env.FIT !== '' ? [WINDOWS[+process.env.FIT]] : WINDOWS;
  for (const [w, h, lang, theme, mini] of pick) {
    await p.size(w, h, 1); await p.open('#/home');
    await p.eval(seed + `;seedSchool();A.S.lang='${lang}';A.S.theme='${theme}';A.S.motion='off';localStorage.setItem('miftah.rail','${mini ? 'mini' : 'wide'}');A.saveNow();1`); await p.open('#/home');
    for (const row of PAGES) {
      const [kid, route] = row.split('|');
      await p.eval(`A.S.cur='kid${kid}';A.saveNow();if(location.hash==='#/${route}')A.rerender();else location.hash='#/${route}';1`); await p.wait(180);
      await p.eval(`(function(){var q=document.querySelector('.gate');if(!q)return 0;var d=function(s){return +s.replace(/[٠-٩]/g,function(c){return '٠١٢٣٤٥٦٧٨٩'.indexOf(c)})},m=/([\\d٠-٩]+)\\s*\\+\\s*([\\d٠-٩]+)/.exec(q.textContent);if(!m)return 0;[].forEach.call(q.querySelectorAll('button'),function(b){if(d(b.textContent.trim())===d(m[1])+d(m[2]))b.click()});return 1})()`) && await p.wait(180);
      const got = await p.eval('A.route()'), found = JSON.parse(await p.eval(LOOK)); seen++;
      if (got !== route) found.push('went to ' + got + ' instead');
      if (found.length) { bad += found.length; console.log(`${w}x${h} ${lang} ${theme}  kid${kid} ${route}`); found.forEach(x => console.log('   ' + x)); await p.shot(`fit-${w}-${kid}-${route.replace(/\//g, '_')}`); }
    }
    if (process.env.SPEED !== '0') {
      await p.eval("A.S.cur='kid1';A.S.motion='full';A.saveNow();location.hash='#/home';1"); await p.wait(1500);
      for (const r of ['rooms', 'home', 'keys', 'room/math', 'parent', 'lab', 'rooms', 'home', 'keys', 'room/math', 'parent', 'lab']) { slow.push([r, await p.eval(TIME(`location.hash='#/${r}'`, r)), 400]); await p.wait(250); }
      if (process.env.CDP_GPU) for (let i = 0; i < 2; i++) { const r = i ? 'room/arabic' : 'room/math'; slow.push(['door to ' + r, await p.eval(TIME(`Fx.door('gold','${r}')`, r)), i ? 700 : 1500]); await p.wait(1500); }
    }
  }
  const late = slow.filter(x => x[1] > x[2]); late.forEach(x => console.log('slow: ' + x[0] + ' ' + x[1] + ' ms, the limit is ' + x[2]));
  if (slow.length) { const by = {}; slow.forEach(x => (by[x[0]] = by[x[0]] || []).push(x[1])); console.log('from tap to page, ms: ' + Object.entries(by).map(([k, v]) => k + ' ' + v.join('/')).join(', ')); }
  console.log(`desk-fit: ${seen} pages, ${bad + late.length} to put right`); if (bad + late.length) process.exitCode = 1;
};
