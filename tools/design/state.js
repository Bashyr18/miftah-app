/* Makes the sample family's record for the design-review file: node tools/cdp.js tools/design/state.js <outdir> <port>, with the dev server on localhost (CDP_ORIGIN).
   The record passes the app's own gate (core/record.js) before it is written to <outdir>/state.json. */
const fs = require('fs'), path = require('path');
module.exports = async p => {
  const read = f => fs.readFileSync(path.join(__dirname, f), 'utf8');
  await p.size(1000, 900, 1); await p.open('#/home');
  const txt = await p.eval(read('../school-seed.js') + ';' + read('family.js') + ';designFamily()');
  const got = JSON.parse(await p.eval(`JSON.stringify((function(){var g=A.Record.check(JSON.parse(${JSON.stringify(txt)}));return {faults:g.faults,fatal:g.fatal,kids:g.state.profiles.map(function(q){A.S.cur=q.id;var d=A.D(q.id);return q.name+': '+M.counts(q.id).forged+' keys, '+Object.keys(d.hifz.u||{}).length+' āyāt, '+Object.keys(d.time).length+' days, '+Object.keys(d.wb||{}).length+' pages, '+Flow.inbox(q.id).length+' waiting'})}})())`));
  if (got.fatal || got.faults.length) throw new Error('the sample record is not sound: ' + JSON.stringify(got));
  const out = path.join(process.argv[3], 'state.json'); fs.writeFileSync(out, txt); got.kids.forEach(k => console.log(k)); console.log('sample family: ' + Math.round(txt.length / 1024) + ' KB, ' + out);
};
