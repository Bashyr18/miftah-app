/* node tools/cdp.js tools/mushaf-reader-check.js build/reader-qa 9553
   FILE points at the self-contained sample-family build. No family data is read. */
const path = require('path'), { pathToFileURL } = require('url');
const assert = require('node:assert/strict');
module.exports = async function (p) {
  const url = pathToFileURL(path.resolve(process.env.FILE || 'build/design/Miftah-design-review.html')).href;
  await p.size(390,844,1);
  await p.send('Page.navigate',{url:url+'?who=maryam&go=quran&edition=android&bar=0&motion=off'});
  async function until(expr) {
    for(let i=0;i<100;i++) {
      if(await p.eval(expr).catch(()=>false)) return;
      await p.wait(120);
    }
    throw new Error('Not ready: '+expr+' '+await p.eval('document.body.innerText.slice(0,150)'));
  }
  const act = s=>p.eval(s+';1');
  const check = async s=>assert.ok(await p.eval(s),s);
  await until("document.querySelectorAll('[data-qs]').length===114");
  await act("window.el=id=>document.getElementById('m-'+id);window.hit=id=>el(id).click();window.pick=(id,n)=>{el(id).value=n;el(id).onchange()};window.h0=JSON.stringify(A.D().hifz);document.querySelector('.m-door').click()");
  await until("!!document.querySelector('.q-open .q-e')");
  await check("el('page').options.length===604&&el('surah').options.length===114&&el('juz').options.length===30");
  await p.shot('opening');
  await act("hit('index');pick('pace',3);pick('surah',112)");
  await until("!!document.querySelector('.q-pg[data-p=\"604\"] .q-e')");
  await act("hit('mark');hit('read');hit('after')");
  await check("A.D().reading.pages[604].on&&A.D().reading.marks[604].on&&A.D().reading.place.a===2&&A.D().reading.pace.goal===3");
  await act("hit('read');hit('index');pick('juz',1)");
  await until("!!document.querySelector('.q-open')");
  await act("hit('index');pick('saved',604)");
  await until("el('page').value==='604'&&!el('read').disabled");
  await check("!A.D().reading.pages[604].on&&A.D().reading.place.a===1&&el('surah').value==='112'");
  await act("hit('index');hit('hide');document.querySelector('.q-e[data-verse=\"2\"]').click()");
  await check("!!document.querySelector('.cover .see[data-verse=\"2\"]')");
  await act("hit('index');hit('hide');hit('options');pick('repeat',2);pick('from',1);pick('to',2)");
  // Resolve each recording manually. A late completion must not restart playback after leaving.
  await act("window.calls=[];Voice.ayah=(s,a,o)=>new Promise(done=>{calls.push([s,a]);window.finishAudio=done});hit('loop')");
  for(let i=1;i<=4;i++){await act("finishAudio(true)");await until('calls.length==='+ (i+1));}
  await check("calls.map(x=>x.join(':')).join(',')==='112:1,112:1,112:2,112:2,112:1'");
  await check("JSON.stringify(A.D().hifz)===h0");
  await act("MiftahReview.who('yusuf','mushaf')");
  await until("!!document.querySelector('.q-open')");
  await act('finishAudio(true)'); await p.wait(140);
  await check("calls.length===5&&!A.D().reading.marks[604]&&A.D().reading.place.p===1");
  await act("MiftahReview.who('maryam','mushaf')");
  await until("el('page').value==='604'&&!el('read').disabled");
  await check('A.D().reading.marks[604].on');
  await act("hit('index');pick('page',302)");
  await until("el('page').value==='302'&&!el('read').disabled");
  await p.shot('middle');
  await act("hit('index')");await p.wait(200);await p.shot('controls');
  await check("el('page').offsetWidth>0&&el('page').value==='302'&&el('from').value==='75'");
  await act("hit('close');hit('focus')");await p.wait(200);
  await check("document.querySelector('.m-foot').offsetHeight===0");
  await act("hit('focus')");
  await p.size(1366,768,1);await until("document.querySelectorAll('.q-pg').length===2");
  await act("window.el=id=>document.getElementById('m-'+id);window.hit=id=>el(id).click();window.pick=(id,n)=>{el(id).value=n;el(id).onchange()}");
  await p.shot('spread');
  await check("el('forward').offsetWidth>=44 && document.querySelector('.m-foot').offsetHeight<90");
  await act("hit('forward')");
  await until("el('page').value==='303'&&!el('read').disabled");
  await act("document.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight'}))");
  await until("el('page').value==='301'&&!el('read').disabled");
  await act("window.lastPosition=A.D().reading.place.t;window.bookmarkOption=el('saved').firstChild;hit('size')");
  await check("A.D().reading.place.t===lastPosition&&el('saved').firstChild===bookmarkOption");
  await p.wait(350);
  await check("document.querySelector('.m-stage').scrollHeight>document.querySelector('.m-stage').clientHeight");
  await act("hit('index');hit('dismiss')");
  await check("el('tools').hidden");
  await act("hit('index');__native.onBack()");
  await check("el('tools').hidden&&document.querySelector('.m-stage.larger')");
  await act("__native.onBack()");
  await check("!document.querySelector('.m-stage.larger')");
  for(const [width,height] of [[320,640],[844,390],[768,1024],[1024,768],[1440,900],[1920,1080]]){
    await p.size(width,height,1);await p.wait(420);
    await until("!!document.querySelector('#m-read:not(:disabled)')");
    const bounds=await p.eval(`JSON.stringify([document.documentElement.scrollWidth,document.querySelectorAll('.q-pg').length,...Array.from(document.querySelectorAll('.q-pg,.m-foot,.m-head'),e=>{let r=e.getBoundingClientRect();return [r.left,r.top,r.right,r.bottom]})])`);
    const [sw,count,...boxes]=JSON.parse(bounds);
    console.log(width,sw,count,boxes[0]);
    assert.ok(sw<=width+1 && count===(width>height?2:1));
    assert.ok(boxes.every(([l,t,r,b])=>l>=-1&&t>=-1&&r<=width+1&&b<=height+1),bounds);
    if(width===320||width===1024)await p.shot('size-'+width);
  }
  console.log('Reader navigation, all 114 surahs, pace, bookmarks, undo, recall cover, loop ordering, late audio cancellation, separate profiles, focus and spread passed');
};
