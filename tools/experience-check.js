/* Browser regression probe. Load only in a disposable, empty browser profile on loopback.
   Run with the project's CDP runner on an empty profile. For an interactive test, load this file
   and call checkExperience('en','light'), then checkExperience('en','light',true) and checkPanels().
   Returns layout failures per route, plus synchronous render and layout times. */
async function checkExperience(lang, theme, extended = false) {
  if (A.N.has() || !['localhost','127.0.0.1'].includes(location.hostname) ||
      (A.S.profiles.length && !window.__designFixture)) throw Error('Use an empty local browser profile');
  if (!window.__designFixture) {
    A.now = () => new Date(2026,10,12,10);
    const people = [
      ['u9','Yusuf',9,'teal'], ['t16','Maryam',16,'rose'], ['k3','Zayd',3,'emerald'],
      ['k6','Amina',6,'amber'], ['t13','عبدالرحمن عبدالله الحسن',13,'violet']
    ];
    A.S.profiles = people.map(([id,name,age,hue])=>({id,name,by:2026-age,bm:1,bk:1,g:'m',hue,since:'2026-09-01'}));
    Object.assign(A.S,{data:{},theme:'light',lang:'en',cur:'u9',motion:'off'});
    A.S.profiles.forEach(p=>A.placeDefault(p));
    A.applyTheme(); A.go('home',{replace:true});
    window.__designFixture = true;
  }
  A.S.lang = lang; A.S.theme = theme; A.applyTheme();
  const reports = [], times = [], redirects = [];
  const child = 'who home rooms room/math room/arabic keys quran surah/1 hifz lab sheets rest';
  const teen = 'home rooms room/math keys study flash lab quran';
  const family = 'parent ' + 'week settings voices me add about updates media books'.split(' ').map(t=>'parent/'+t).join(' ')+' '+
    'today log plan make hear rooms talk record set'.split(' ').map(t=>'parent/u9/'+t).join(' ');
  const standard = [['u9', child], ['k3','home'], ['k6','home rooms'], ['t16',teen], ['t13','home'], ['u9',family]];
  if (extended && !window.inkID) {
    A.S.cur='u9';
    // A missing local file exercises the player shell only.
    A.S.media = [{id:'sample',title:'A family lesson',kind:'video',ref:'sample.mp4',
      attach:{type:'room',id:'math'},ages:[2],when:'shelf'}];
    A.S.challenges = [{room:'math',y:1,seed:4242,res:{u9:{ok:4,n:5}}}];
    A.D('t16').work = [{title:'A family journal',text:'What I learnt today',shared:true}];
    C.rooms.math.units.filter(u=>u.y===1).forEach(u=>u.skills.forEach(s=>M.forge(s.id,'t16')));
    window.inkID = Print.toScreen(Print.make('practice-math','u9',4242),'u9').id;
  }
  const extra = [
    ['u9','welcome lesson/m4.area stop/1 cards/u9/cards-en lab/fraction watch/sample challenge/4242 sheet/'+window.inkID+'/list'],
    ['k3','nursery/0'],
    ['t16','write write/0 exam/math/1 paper/math'],
    ['u9','parent parent/u9/sheet/practice-math/1000 marking/t16 place/u9/math']
  ];
  if (window.Desk) extra.push(['u9','parent desk/pc desk/link desk/print']);
  for (const [id, routes] of extended ? extra : standard) {
    A.S.cur = id;
    for (const route of routes.split(' ')) {
      // Chromium throttles history updates during large batches. Pace the probe, not the timed render.
      const delay = 68 - (performance.now() - (window.__routeStart || 0));
      if (delay > 0) await new Promise(resolve=>setTimeout(resolve,delay));
      const start = window.__routeStart = performance.now();
      A.go(route,{replace:true});
      if (route === 'parent' && !A.grownOpen()) {
        const sum = document.querySelector('#gp-q').textContent.replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c))
          .match(/(\d+)\s*\+\s*(\d+)/);
        document.querySelector('.numopt[data-v="'+(+sum[1]+ +sum[2])+'"]').click();
        if (!A.grownOpen()) throw Error('Gate unavailable');
      }
      const root = document.documentElement;
      void root.scrollWidth;
      times.push(performance.now()-start);
      await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
      const issues = [], w = root.clientWidth;
      if (A.route()!==route) redirects.push([route,A.route()]);
      if (document.querySelector('.errbox')) issues.push('render failed');
      if (root.scrollWidth>w) issues.push('page +'+(root.scrollWidth-w));
      for(const el of document.querySelectorAll('#app :is(button,input,textarea,select,a,h1,h2,h3,b,p,small,label,.dates,span)')) {
        if(el.closest('svg,.hscroll,.ryears,.pl-tr,.shelf-r,.map-scroll')) continue;
        const r=el.getBoundingClientRect();
        if(!r.width||!r.height) continue;
        const c=getComputedStyle(el);
        if(c.visibility==='hidden'||c.opacity==='0')continue;
        const tag=el.tagName+'.'+el.className;
        if (r.right>w+1 || r.left< -1) issues.push('edge '+tag);
        if (el.scrollWidth>el.clientWidth+2 && el.clientWidth && c.overflowX==='hidden' && c.textOverflow!=='ellipsis' && !el.matches('input')) issues.push('clip '+tag);
      }
      if(issues.length)reports.push([id,route,...new Set(issues)]);
    }
  }
  times.sort((a,b)=>a-b);
  return {width:innerWidth,n:times.length,median:times[times.length>>1],p95:times[Math.floor(times.length*.95)],reports,redirects};
}

async function checkPanels() {
  if (!window.__designFixture) throw Error('Use the disposable fixture');
  const get = s => document.querySelector(s), ensure = (pass, why) => {if(!pass) throw Error(why)};
  const frame = () => new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
  A.go('rooms',{replace:true});
  await frame();
  const origin = [...document.querySelectorAll('.nav a,#rail a')].find(a=>a.offsetWidth);
  origin.focus({preventScroll:true});
  A.toast('Saved');
  const n = get('.notice'), pin = get('.notice-pin'), more = get('.notice-text');
  const initial = pin.getAttribute('aria-pressed') === 'true';
  if (!initial) pin.click();
  const top = n.getBoundingClientRect().top;
  ensure(Math.abs(top - 12) < 1, 'pin top');
  for(const label of ['A very long message '.repeat(50), 'Done', 'درس '.repeat(120)]) {
    A.toast(label);
    more.click(); scrollTo(0,document.body.scrollHeight); await frame();
    let r = n.getBoundingClientRect();
    ensure(r.top===top && r.bottom<=innerHeight && r.left>=0 && r.right<=innerWidth, 'expanded position');
    more.click(); scrollTo(0,0); await frame();
    ensure(n.getBoundingClientRect().top===top,'collapsed position');
  }
  if (!initial) pin.click();
  more.focus(); get('.notice-close').click();
  ensure(n.hidden && document.activeElement===origin,'dismiss focus');
  A.sheet('Test', '<button id="opener">Open</button>');
  await frame();
  const opener=get('#opener'); opener.focus();
  A.sheet('Nested', '<input id="nested">', null, {stack:true});
  await frame();
  ensure(get('#app').inert && opener.closest('.sheet').inert, 'background inert');
  const esc = () => document.activeElement.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true,cancelable:true}));
  esc();
  ensure(document.activeElement===opener && document.querySelectorAll('.sheet[aria-modal]').length===1,'only one layer closed');
  esc();
  ensure(!get('#app').inert && document.activeElement===origin, 'opener restored');
  return 'pass';
}

async function checkTeaching(lang) {
  if(!window.__designFixture || A.N.has()) throw Error("Use a disposable profile");
  A.S.lang=lang; A.S.theme=lang==='en'?'light':'dark';A.applyTheme();
  const bad=[], seen=new Set(), get=q=>document.querySelector(q);
  let steps=0, mapped=0;
  for(const s of Object.values(C.skills)) {
    const spec=Workshop.find(s.id); if(!spec)continue;
    mapped++;
    if(seen.has(spec))continue;
    seen.add(spec);
    A.S.cur=s.band===1?'k6':s.band===2?'u9':'t16';
    const before=A.D().led.length;
    A.acts['ws-open']({dataset:{id:s.id}});
    const sh=Array.from(document.querySelectorAll('.sheet[aria-modal]')).pop();
    const path=[[spec.start,[]]], visited=new Set();
    let solution;
    for(const [x,list] of path) {
      if(visited.has(x))continue;
      visited.add(x);
      if(spec.solved(x)){solution=list;break}
      spec.choices.forEach((_,i)=>path.push([spec.move(x,i),list.concat(i)]));
      if(path.length>400)break;
    }
    if(!solution) bad.push([s.id,'no solution']);
    else for(const i of solution){
      sh.querySelector('[data-move="'+i+'"]').click(); steps++;
      for(const el of sh.querySelectorAll('.ws,.ws-figure,.ws-options,button,.ws-response,.ws-stack,.ws-word')){
        if(el.scrollWidth>el.clientWidth+1) bad.push([s.id,el.className,el.scrollWidth-el.clientWidth]);
      }
    }
    if(!sh.querySelector('.ws-response.solved')||before!==A.D().led.length)bad.push([s.id,'response/credit']);
    A.closeSheet();
  }
  return [mapped,seen.size,steps,bad];
}

async function checkLessons(lang) {
  if(!window.__designFixture || A.N.has()) throw Error('Use an empty local fixture');
  A.go('home',{replace:true});
  A.S.lang=lang; A.S.theme=lang==='en'?'light':'dark'; A.applyTheme();
  const host=document.createElement('section');
  host.style.cssText='position:fixed;inset:0;z-index:35;background:var(--bg)';
  document.body.appendChild(host);
  const failures=[], find=q=>host.querySelector(q);
  let models=0, readers=0;
  try {
    for(const s of Object.values(C.skills)){
      const hasBoard=!!Workshop.find(s.id);
      const passage=Array.isArray(s.meet) && s.meet.find(s=>typeof s.html==='string'&&s.html.includes('class="passage"'));
      if (!hasBoard&&!passage)continue;
      A.S.cur=s.band===1?'k6':s.band===2?'u9':'t16';
      const steps=Player.compose(s,A.rng(7));
      const index=steps.findIndex(step=>passage ? step.speak===passage.speak : (step.ph==='meet'||step.ph==='try')&&!/^(sim|predict|work)$/.test(step.k));
      if(index<0){failures.push([s.id,'missing entry']);continue}
      Player.start(host,{steps,skill:s.id,mode:'lesson',at:{i:index}});
      if(hasBoard) {
        models++;
        if(!find('.ws,.ws-open'))failures.push([s.id,'missing activity']);
      }
      if(passage){
        readers++;
        const mode=find('.reader-mode');
        if(!mode){failures.push([s.id,'missing reader']);continue}
        if (find('.reader-next').hidden) mode.click();
        if(!find('.reader-nav').hidden && find('.reader-nav').scrollWidth>find('.reader-nav').clientWidth+1)failures.push([s.id,'reader-nav']);
        mode.click();
        if(find('.passage').textContent!==passage.speak)failures.push([s.id,'text changed']);
      }
      for(const el of host.querySelectorAll('.pl,.pl-body,.step,.reader-page,.ws,.ws-figure,.ws-options,.tch,.pl-foot')) {
        if(el.scrollWidth>el.clientWidth+2)failures.push([s.id,el.className,el.scrollWidth-el.clientWidth]);
      }
      Player.stop();
    }
  }finally{Player.stop();host.remove()}
  return {models,readers,failures};
}

if (typeof module !== 'undefined') module.exports = async function (page) {
  if (process.env.CDP_ATTACH) throw Error('Use a fresh browser process for fixture data');
  await page.open('#/welcome');
  await page.eval('window.checkExperience = '+checkExperience.toString()+';window.checkPanels = '+checkPanels.toString()+';window.checkTeaching = '+checkTeaching.toString()+';window.checkLessons = '+checkLessons.toString()+';true');
  for (const w of [320,360,375,390,414,430,768,844,1024,1280]) {
    await page.size(w,w===768 ? 1024 : w===844 ? 390 : 800,1);
    for (const [lang,theme] of [['en','light'],['ar','dark']]) {
      for (const extra of [false,true]) {
        const r = await page.eval(`checkExperience('${lang}','${theme}',${extra})`);
        if (r.width!==w || r.reports.length || r.redirects.length)
          throw Error(JSON.stringify({w,lang,theme,extra,r}));
        console.log(w,lang,r.n,'screens, median',r.median.toFixed(1),'ms');
      }
      await page.eval('checkPanels()');
      const models=await page.eval(`checkTeaching('${lang}')`);
      if(models[0]<64 || models[3].length) throw Error(JSON.stringify(models));
      if(w===320 || w===1280) {
        const lessons=await page.eval(`checkLessons('${lang}')`);
        if(lessons.models<64 || lessons.readers<63 || lessons.failures.length) throw Error(JSON.stringify(lessons));
      }
    }
  }
};

