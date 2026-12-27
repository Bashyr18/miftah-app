/* Presses every button on every page, as five children and as a parent, and asks of each: could the person see that it worked?
     PART=1/6 node tools/cdp.js tools/feedback-check.js <outdir> <port>          (dev server; the parts can run side by side)
   Two answers are wrong:
     nothing     the button did nothing that can be seen: no change, no message, no page, no dialog
     unsaid      it changed the family's record, and neither the button nor a message says so
   A button is pressed once for each kind of page it is on, always from the same record. What a button would do outside the app (a file, a printer, a browser) is
   stood in for, so nothing leaves the test. SHOW=1 lists every button pressed. */
const fs = require('fs'), path = require('path');
const [PART, OF] = (process.env.PART || '1/1').split('/').map(Number), SIZE = (process.env.AT || '1366,768').split(',').map(Number), LANG = process.env.LANG2 || 'en', DESK = SIZE[0] > 800;
const KID = ('home rooms room/math room/quran room/deen keys book lab look sheets cabinet quran surah/112 who').split(' '), TEEN = 'home rooms study write write/0 flash record keys room/science lab'.split(' ');
const GROWN = ('parent parent/settings parent/offline parent/years parent/privacy parent/media parent/books parent/you parent/new parent/add ' +
  ['today', 'plan', 'log', 'make', 'hear', 'rooms', 'talk', 'record', 'set', 'book'].map(t => 'parent/K/' + t).join(' ') + ' parent/K/sheet/practice-math parent/K/sheet/week marking/K desk/pc desk/link desk/print desk/backup mathexam').split(' ');
const STAND = `(function(){
  window.__out=0;window.open=function(){__out++;return null};window.print=function(){__out++};
  HTMLAnchorElement.prototype.click0=HTMLAnchorElement.prototype.click;HTMLAnchorElement.prototype.click=function(){if(this.download||/^(blob|data|https?|mailto):/.test(this.getAttribute('href')||'')){__out++;return}this.click0()};
  HTMLInputElement.prototype.click0=HTMLInputElement.prototype.click;HTMLInputElement.prototype.click=function(){if(this.type==='file'){__out++;return}this.click0()};
  document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(a&&/^(https?|mailto|blob):/.test(a.getAttribute('href'))){e.preventDefault();__out++}},true);
  addEventListener('beforeunload',function(){__out++});
})();`;
const TOOLS = `(function(){
  var seen=function(e){var r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>4&&r.height>4&&s.visibility!=='hidden'&&s.display!=='none'&&+s.opacity>.05&&!e.closest('[hidden],[inert]')};
  window.__name=function(e){return (e.getAttribute('aria-label')||e.innerText||e.title||'').replace(/\\s+/g,' ').trim().slice(0,46)||'<'+String(e.className).slice(0,30)+'>'};
  /* a kind of button: what it is called in the code, not which child or lesson it is for */
  window.__kind=function(e){var d=Object.keys(e.dataset).filter(function(k){return !/^(p|pid|id|s|i|w|v|n|room|book|k|q)$/.test(k)}).sort().map(function(k){return k+'='+(k==='a'||k==='updAct'?e.dataset[k]:'')}).join(',');return e.tagName+'#'+(e.id||'')+'.'+String(e.className&&e.className.baseVal===undefined?e.className:'').split(/\\s+/).filter(function(c){return !/^(on|h-|sel|wide|sm|big)/.test(c)}).join('.')+'['+d+']'+(d||e.id?'':__name(e).replace(/[0-9٠-٩]+/g,'#'))};
  window.__list=function(root){return [].filter.call((root||document).querySelectorAll('#app button,#app [role=button],#app [data-a],#rail button,#rail [data-a],.sheet button'),function(e){return seen(e)&&!e.disabled&&e.getAttribute('aria-disabled')!=='true'})};
  var pic=function(){return [].map.call(document.querySelectorAll('#app *,.sheet *,#rail *,#unsaved,.pr-back,#printroot,.dk-pal *'),function(e){if(e.tagName==='STYLE'||e.closest('svg')&&e.tagName!=='svg')return'';var t='';e.childNodes.forEach(function(n){if(n.nodeType===3)t+=n.data});
    return e.tagName+'|'+(e.className.baseVal!==undefined?'':e.className)+'|'+t+'|'+(e.hidden?1:0)+(e.disabled?1:0)+'|'+['aria-checked','aria-pressed','aria-expanded','aria-selected','style','src','open'].map(function(a){return e.getAttribute(a)||''}).join()+(e.value||'')+(e.checked||'')}).join('\\n')};
  var rec=function(){var c=JSON.parse(JSON.stringify(A.S));['savedAt','recordFormat','seen','ed','activityDevice'].forEach(function(k){delete c[k]});Object.keys(c.data).forEach(function(k){var d=c.data[k];['screen','time','activity','path','breakPath','set','resume'].forEach(function(f){delete d[f]})});return JSON.stringify(c)};
  window.__press=async function(e){
    var wait=function(ms){return new Promise(function(r){setTimeout(r,ms)})};
    if(A.dismissNotice)A.dismissNotice();var n0=document.querySelector('.notice');
    var was=e.classList.contains('on')||e.matches('[aria-checked=true][role=radio],[aria-pressed=true],[aria-selected=true]')||/\\bon\\b/.test(String(e.className)),sun=document.documentElement.dataset.theme,shut=!document.body.classList.contains('sheet-open'),a=pic(),h=location.hash,r=rec(),o=__out,f=document.activeElement,y=scrollY,said='',spoke=0,mo;
    var T0=A.toast;A.toast=function(m){spoke++;said=String(m);return T0.apply(this,arguments)};
    var sp=window.Voice&&Voice.play,ds=window.Voice&&Voice.device,heard=0;if(sp){Voice.play=function(){heard++;return Promise.resolve(false)};Voice.device=function(){heard++;return Promise.resolve(false)}}
    var ack=0,look=setInterval(function(){if(document.querySelector('.fb-on,.fb-say:not(:empty)'))ack=1},30),err='';
    try{e.click()}catch(x){err=String(x)}
    await wait(420);var b=pic(),n=document.querySelector('.notice');
    var res={err:err,shown:!!(n&&!n.hidden&&n.innerText.trim()),said:said,ack:ack,moved:location.hash!==h,changed:a!==b,out:__out>o,heard:heard>0,focus:document.activeElement!==f&&/INPUT|TEXTAREA/.test(document.activeElement.tagName),scrolled:Math.abs(scrollY-y)>4,rec:rec()!==r,own:shut&&document.body.classList.contains('sheet-open')?1:0,was:was};
    if(!res.changed&&!res.moved&&!res.shown&&!res.out&&!res.heard){await wait(500);res.changed=pic()!==a;res.moved=location.hash!==h;n=document.querySelector('.notice');res.shown=!!(n&&!n.hidden&&n.innerText.trim())}
    /* the whole page turning light or dark is its own answer */
    
    if(document.documentElement.dataset.theme!==sun)res.own=1;clearInterval(look);A.toast=T0;if(sp){Voice.play=sp;Voice.device=ds}return res;
  };
})();`;
module.exports = async p => {
  await p.send('Page.addScriptToEvaluateOnNewDocument', { source: STAND });
  if (DESK) await p.send('Page.addScriptToEvaluateOnNewDocument', { source: `window.MIFTAH_DESKTOP=false;(function(){var on=function(){document.documentElement&&document.documentElement.classList.add('is-desk')};on();document.addEventListener('DOMContentLoaded',on)})();` });
  await p.size(SIZE[0], SIZE[1], 1); await p.open('#/home');
  const seed = fs.readFileSync(path.join(__dirname, 'school-seed.js'), 'utf8'); await p.eval(seed + ';seedSchool();1');
  await p.eval(`A.S.lang='${LANG}';A.S.motion='off';A.S.pin='';A.D('kid4').work=[{id:'w1',title:'My town',text:'It is a small town by the river. '.repeat(6),plan:'one',t:5,versions:[{t:3,text:'It is small'}]}];A.D('kid4').cards=[{f:'q',b:'a',deck:'',next:0,gap:0},{f:'q2',b:'a2',deck:'',next:0,gap:0}];A.applyTheme();A.saveNow();window.__good=JSON.stringify(A.S);1`);
  await p.eval(TOOLS + '1');
  const open = `(async function(){location.hash='#/parent';await new Promise(r=>setTimeout(r,250));var g=document.querySelector('.gate p');if(!g)return 1;var d=s=>+s.replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c)).replace(/\\D/g,'');var n=g.textContent.split('+');var v=d(n[0])+d(n[1]);var b=[].find.call(document.querySelectorAll('.numopt'),x=>+x.dataset.v===v);if(b)b.click();await new Promise(r=>setTimeout(r,150));return 1})()`;
  const jobs = []; [['kid0', KID], ['kid1', KID], ['kid2', KID], ['kid3', TEEN], ['kid4', TEEN]].forEach(([k, l]) => l.forEach(r => jobs.push([k, r])));
  GROWN.forEach(r => jobs.push(['kid1', r.replace('/K', '/kid1'), 1])); ['parent/kid4/today', 'parent/kid4/make', 'marking/kid4', 'parent/kid0/today', 'parent/kid0/plan'].forEach(r => jobs.push(['kid4', r, 1]));
  const done = new Set(), bad = []; let pressed = 0; const kindOf = r => r.replace(/kid\d/, 'K').replace(/\d+/g, '#');
  const goto = async ([k, r, g]) => { await p.eval(`(function(){while(A.closeSheet&&document.body.classList.contains('sheet-open')&&A.closeSheet());if(window.Print)Print.leave();A.S=A.shape(JSON.parse(__good));A.S.cur='${k}';A.recordHold=null;A.Track.begin();if(A.dismissNotice)A.dismissNotice();return 1})()`); if (g) await p.eval(open); await p.eval(`(async function(){location.hash='#/${r}';A.rerender();await new Promise(r=>setTimeout(r,90));return 1})()`); };
  for (const [n, job] of jobs.entries()) {
    if (n % OF !== PART - 1) continue;
    await goto(job); if (!(await p.eval(`!!window.__list`))) await p.eval(TOOLS + '1');
    const kinds = JSON.parse(await p.eval(`JSON.stringify(__list().map(function(e){return [__kind(e),__name(e)]}))`)), where = kindOf(job[1]);
    for (const [kind, name] of kinds) {
      const id = where + ' ' + kind; if (done.has(id)) continue; done.add(id);
      if (/pl-exit|rl-focus|quit|data-lang|lang\b/.test(kind)) continue;
      await goto(job);
      let r; try { r = JSON.parse(await p.eval(`(async function(){var e=__list().find(function(x){return __kind(x)===${JSON.stringify(kind)}});if(!e)return 'null';return JSON.stringify(await __press(e))})()`) || 'null'); } catch (e) { r = null; }
      if (!r) continue; pressed++;
      const any = r.changed || r.moved || r.shown || r.out || r.heard || r.focus || r.scrolled || r.ack || r.was;
      const why = r.err ? 'error ' + r.err : !any ? 'nothing' : r.said && !r.shown && !r.out ? 'wiped: “' + r.said + '”' : r.rec && !r.shown && !r.ack && !r.own && !r.moved && !r.out ? 'unsaid' : '';
      if (process.env.SHOW || why) console.log((why || 'ok').padEnd(8) + ' ' + job[0] + ' ' + job[1] + ' · ' + name + ' · ' + kind.slice(0, 90)); if (why) bad.push(why);
    }
  }
  console.log(`feedback ${PART}/${OF}: ${pressed} buttons pressed, ${bad.length} to put right`); if (bad.length) process.exitCode = 1;
};
