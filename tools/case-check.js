/* node tools/cdp.js tools/case-check.js build/caseqa/screens. Disposable loopback profile only. */
function exerciseCases(lang, sample, index) {
  if (!['localhost','127.0.0.1'].includes(location.hostname) || A.N.has() ||
      (!window.__caseHost && A.S.profiles.length)) throw Error('Use a clean local profile');
  if (!window.__caseHost) {
    A.now = () => new Date(2026,10,12,10);
    A.S.profiles = [3,6,9,13,16].map((age,i) => ({id:'kid'+i,name:'Test',by:2026-age,bm:1,bk:1,hue:'teal',since:'2026-09-01'}));
    Object.assign(A.S,{data:{},motion:'off',sound:false});
    A.S.profiles.forEach(p => A.placeDefault(p));
    const host = window.__caseHost = document.createElement('section');
    host.style.cssText='position:fixed;inset:0;z-index:35;background:var(--bg)';
    document.body.appendChild(host);
  }
  const host = window.__caseHost, find = q => host.querySelector(q);
  A.S.lang = lang;
  A.S.theme = lang === 'en' ? 'light' : 'dark';
  const errors = [];
  let cases = 0, practical = 0;
  for (const sk of C.list) {
    const spec = Casework.get(sk.id);
    if (!spec || (sample && sk.id !== sample)) continue;
    A.S.cur='kid'+sk.band;
    A.applyTheme();
    const steps = Player.compose(sk,A.rng(15));
    const show = i => {
      Player.stop();
      Player.start(host, {steps, skill:sk.id, hue:C.rooms[sk.room].hue, rng:A.rng(15), mode:'lesson',at:{i}});
    };
    function inspect(label) {
      for (const el of host.querySelectorAll('.pl,.pl-body,.pl-prompt,.step,.step-in,.case-map,.case-round,.opt,.pl-msg,.ms,.pl-foot')) {
        if (el.clientWidth && el.scrollWidth > el.clientWidth + 2)
          errors.push([sk.id,label,el.className,'overflow',el.scrollWidth-el.clientWidth]);
        if (el.matches('.opt') && el.getBoundingClientRect().height < 40)
          errors.push([sk.id,label,'small answer']);
      }
      if (/undefined|NaN|\[object Object\]/.test(host.textContent)) errors.push([sk.id,label,'bad value']);
    }
    const practice = steps.findIndex(x => x.k === 'mission' && x.t === spec.task);
    const links = steps.findIndex(x => x.k === 'connections');
    const model = steps.findIndex(x => x.dia && String(x.dia).includes('case-map'));
    if (sample) { show([model,links,links+1,practice][index]); return sk.id; }
    show(practice);
    if (!find('[data-m=did]') || !find('[data-m=later]')) throw Error(sk.id+' missing demonstration');
    inspect('practical'); practical++;
    if (!spec.pairs) continue;
    show(model); inspect('model');
    if (host.querySelectorAll('.case-map dt').length !== 3) throw Error(sk.id+' missing model');
    const toggle = find('.case-toggle');
    toggle.click();
    if (getComputedStyle(find('.case-map dd bdi')).visibility !== 'hidden') throw Error(sk.id+' answer visible');
    toggle.click();
    if (getComputedStyle(find('.case-map dd bdi')).visibility !== 'visible') throw Error(sk.id+' answer hidden');
    show(links);
    for (let i=0;i<3;i++) {
      inspect('match '+i);
      const key = find('.case-cue bdi').textContent;
      const row = spec.pairs.find(p => A.L(p[0]) === key);
      const btn = [...host.querySelectorAll('.opt')].find(b => b.textContent === A.L(row[1]));
      btn.focus(); btn.click();
      if (i<2 && document.activeElement !== find('.case-cue')) throw Error(sk.id+' lost focus');
    }
    if (!find('.right')) throw Error(sk.id+' incorrect final match');
    show(links+1); inspect('situation');
    const answer = [...host.querySelectorAll('.opt')].find(b => b.textContent === A.L(spec.answers[0]));
    answer.click();
    if (find('.pl-note')?.textContent !== A.L(spec.why) || !find('.pl-next')) throw Error(sk.id+' missing feedback');
    inspect('feedback'); cases++;
  }
  Player.stop();
  return {cases,practical,errors:errors.slice(0,20)};
}
module.exports = async page => {
  if (process.env.CDP_ATTACH) throw Error('No attached profiles');
  await page.open('#/welcome');
  await page.eval('window.exerciseCases='+exerciseCases.toString()+';true');
  for (const w of [320,360,800,1280]) {
    await page.size(w,800,1);
    for (const lang of ['en','ar']) {
      const result=await page.eval("exerciseCases('"+lang+"')");
      console.log(w,lang,JSON.stringify(result));
      if (result.cases!==72 || result.practical!==130 || result.errors.length) throw Error('Casework regression');
      for (const [id,i] of [['s6.cells',0],['m14.khwarizmi',1],['w6.fair',2],['a.nominal',3]]) {
        await page.eval("exerciseCases('"+lang+"','"+id+"',"+i+")");
        await page.wait(150);
        await page.shot(w+'-'+lang+'-'+id);
      }
    }
  }
};
