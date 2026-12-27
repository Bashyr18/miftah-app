/* How long My keys takes to open with a little, a lot and years of work in it, and what opening a folded subject costs.
   Serve web/ on 5191, then: node tools/cdp.js tools/keys-speed.js <outdir>
   Each size is opened seven times from Rooms. The middle time counts, to the frame after the page is on the screen. */
const fs = require('fs'), seed = fs.readFileSync(require('path').join(__dirname, 'school-seed.js'), 'utf8');
const KID = process.env.KID || 'kid2';
module.exports = async p => {
  const [w, h] = (process.env.SIZE || '390,844').split(',').map(Number), limit = +process.env.LIMIT || 400; let late = 0;
  await p.size(w, h, 1); await p.open('#/home');
  await p.eval(seed + `;seedSchool({cur:'${KID}'});A.S.motion='full';A.saveNow();1`); await p.wait(1500);
  for (const n of [50, 500, 1500]) {
    const made = await p.eval(`(function(n){var d=A.D('${KID}'),t=A.now().getTime(),all=[];C.order.forEach(function(r){C.rooms[r].units.forEach(function(u){u.skills.forEach(function(s){all.push(s.id)})})});d.keys={};
      all.slice(0,n).forEach(function(id,i){var f=t-(i%700)*864e5;d.keys[id]=Object.assign(M.blank(),{first:f,forged:f,h:1+i%200,lastOk:t-(i%90)*864e5,proven:i%3?f:0,deep:i%7?0:f});});A.saveNow();return Object.keys(d.keys).length+' of '+all.length})(${n})`);
    const times = [];
    for (let i = 0; i < 7; i++) { await p.eval("location.hash='#/rooms';1"); await p.wait(350); times.push(await p.eval(`new Promise(function(ok){var t=performance.now();location.hash='#/keys';(function see(){if(document.body.dataset.view==='keys'&&document.querySelector('#app .view h1'))requestAnimationFrame(function(){setTimeout(function(){ok(Math.round(performance.now()-t))},0)});else requestAnimationFrame(see)})()})`)); await p.wait(120); }
    const size = await p.eval("document.querySelectorAll('#app *').length"), folds = await p.eval("document.querySelectorAll('#app .view details').length");
    const open = await p.eval(`new Promise(function(ok){var l=[].slice.call(document.querySelectorAll('#app .view details')),d=l.sort(function(a,b){return parseInt(b.textContent.replace(/\\D/g,''))-parseInt(a.textContent.replace(/\\D/g,''))})[0];if(!d)return ok('-');var t=performance.now();d.querySelector('summary').click();requestAnimationFrame(function(){setTimeout(function(){ok(Math.round(performance.now()-t)+' ms, '+d.querySelectorAll('.keyt').length+' more')},0)})})`);
    times.sort((a, b) => a - b); if (times[3] > limit) late++;
    console.log(`${String(n).padStart(4)} learned (${made}): opens in ${times[3]} ms (${times[0]} to ${times[6]}), ${size} elements, ${folds} folded; the longest opens in ${open}`);
  }
  if (late) { console.log('over the limit of ' + limit + ' ms: ' + late); process.exitCode = 1; }
};
