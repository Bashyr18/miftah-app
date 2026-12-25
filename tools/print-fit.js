/* Every printable, for a child of every age, fits its paper.
   node tools/cdp.js tools/print-fit.js <outdir> <port>   LANG2=en|ar  KIDS=0,1,2,3,4 (ages 3, 6, 9, 13, 16)  PDF=1 also writes a PDF per child.
   Expects the dev server on 5191. Reports a sheet whose words or boxes leave the page, and a page count that differs from the one the app shows. */
const fs = require('fs'), path = require('path');
module.exports = async p => {
  const langs = process.env.LANG2 ? [process.env.LANG2] : ['en', 'ar'], kids = (process.env.KIDS || '0,1,2,3,4').split(','), out = process.argv[3]; fs.mkdirSync(out, { recursive: true });
  const seed = fs.readFileSync(path.join(__dirname, 'school-seed.js'), 'utf8'); let bad = 0, n = 0;
  await p.size(900, 1200, 1); await p.open('#/home'); await p.eval(seed + ';seedSchool();window.print=function(){};1');
  for (const L of langs) for (const k of kids) {
    const r = JSON.parse(await p.eval(`(async function(){ A.S.lang='${L}'; document.documentElement.dir='${L}'==='ar'?'rtl':'ltr'; A.S.cur='kid${k}'; var out=[],all='',n=0,kinds=Print.available('kid${k}').map(function(x){return x.id||x}); var wait=function(ms){return new Promise(function(z){setTimeout(z,ms)})};
      var ids=Print.kinds?Print.kinds('kid${k}'):kinds;
      for (var i=0;i<ids.length;i++){ var res; try{res=Print.make(ids[i],'kid${k}',4242+i)}catch(e){out.push([ids[i],'error '+e.message]);continue} if(!res)continue; n++; all+='<div data-kind="'+ids[i]+'">'+res.html+'</div>'; }
      var st=A.stage(A.profile('kid${k}')),sk=Object.keys(C.skills).filter(function(id){var f=Book.first(id);return f&&C.skills[id].band===st}).slice(0,6); all+=Book.CSS+sk.map(function(id){n++;return '<div data-kind="book '+id+'">'+Book.sheet({skill:id,page:Book.first(id).id,d:{sd:7}},'kid${k}',{})+'</div>'}).join('');
      Print.send(all,'check'); await wait(700);
      document.querySelectorAll('#printroot .pp').forEach(function(s){ var o=s.getBoundingClientRect(),kd=s.parentNode.dataset.kind||s.closest('[data-kind]').dataset.kind; if(s.scrollHeight>s.clientHeight+3)out.push([kd,'page '+(s.scrollHeight-s.clientHeight)+' px too tall']);
        var w=null,f=s.querySelector('.pp-f'),fy=f?f.getBoundingClientRect().top:o.bottom; s.querySelectorAll('.pp-b *, .bkp-b *, .pp-h *').forEach(function(e){ if(w)return; var b=e.getBoundingClientRect(); if(!b.width||!b.height||e.closest('defs,clipPath'))return; if(b.right>o.right+2||b.left<o.left-2)w='sideways '+Math.round(Math.max(b.right-o.right,o.left-b.left))+' px '+e.tagName+' '+(e.textContent||'').trim().slice(0,30); else if(b.top<fy-1&&b.bottom>fy+4&&!e.closest('svg'))w='over the foot '+Math.round(b.bottom-fy)+' px '+e.tagName+'.'+(e.getAttribute('class')||'')+' '+(e.textContent||'').trim().slice(0,30); }); if(w)out.push([kd,w]); });
      return JSON.stringify({n:n,pages:document.querySelectorAll('#printroot .pp').length,out:out}); })()`, true));
    n += r.n; r.out.forEach(x => { bad++; console.log(L + ' | kid ' + k + ' | ' + x.join(' | ')); });
    /* read back in pieces: a long set is too big for one message */
    const pdf = await p.send('Page.printToPDF', { preferCSSPageSize: true, printBackground: true, transferMode: 'ReturnAsStream' }), parts = [];
    for (let c = { eof: false }; !c.eof;) { c = (await p.send('IO.read', { handle: pdf.result.stream, size: 500000 })).result; parts.push(Buffer.from(c.data, c.base64Encoded ? 'base64' : 'latin1')); }
    const buf = Buffer.concat(parts), count = (buf.toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
    if (count !== r.pages) { bad++; console.log(L + ' | kid ' + k + ' | ' + r.pages + ' sheets came out as ' + count + ' pages'); }
    if (process.env.PDF) fs.writeFileSync(path.join(out, 'print-' + L + k + '.pdf'), buf);
    await p.wait(450); await p.eval('Print.leave();1');
  }
  console.log('print-fit: ' + n + ' printables, ' + bad + ' faults'); if (bad) process.exitCode = 1;
};
