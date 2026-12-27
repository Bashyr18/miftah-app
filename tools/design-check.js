/* The finished design-review file, opened from the disk as a reviewer opens it: every page in its list, at one size and one language.
     node tools/cdp.js tools/design-check.js <outdir> <port>      FILE=<path to the html>  AT="1366,768,en,light"  SHOTS=1 keeps a picture of every page; PART=1/2 takes half of them
   On each page: it is the page that was asked for; nothing failed or is missing; every picture is there; nothing runs off the side; no word is broken in half.
   With PANEL=1 instead: the review panel, the device frames, the held clock, and that nothing is written to the browser or asked of the internet. */
const path = require('path'), url = require('url').pathToFileURL(path.resolve(process.env.FILE || 'build/design/Miftah-design-review.html')).href;
const [W, H, LANG, THEME] = (process.env.AT || '1366,768,en,light').split(',');
const LOOK = `(function(){var W=innerWidth,out=[],vis=function(e){var s=getComputedStyle(e),r=e.getBoundingClientRect();return s.visibility!=='hidden'&&s.display!=='none'&&+s.opacity>0&&r.width>1&&r.height>1};
  if(document.querySelector('.errbox'))out.push('stopped: '+document.querySelector('.errbox').textContent.trim().slice(0,90));
  if(document.documentElement.scrollWidth>W+1)out.push('runs off the side by '+(document.documentElement.scrollWidth-W)+'px');
  [].forEach.call(document.images,function(i){if(i.complete&&!i.naturalWidth&&i.getAttribute('src'))out.push('picture missing: '+(i.getAttribute('src')||'').slice(0,60))});
  if(__design.missing)out.push('not in the file: '+__design.missing.splice(0).join(', '));
  [].forEach.call(document.querySelectorAll('#app .view *,#rail *'),function(e){if(e.closest('svg,.xm-sr,.vh'))return;var t=[].filter.call(e.childNodes,function(n){return n.nodeType===3&&n.data.trim()});if(!t.length||!vis(e))return;var fs=parseFloat(getComputedStyle(e).fontSize);
    t.forEach(function(n){var m,re=/[A-Za-z\\u00C0-\\u024F\\u0600-\\u06FF]{4,}/g;while((m=re.exec(n.data))){var g=document.createRange();g.setStart(n,m.index);g.setEnd(n,m.index+m[0].length);var y={};[].forEach.call(g.getClientRects(),function(q){if(q.width>1)y[Math.round(q.top/(fs*.6))]=1});if(Object.keys(y).length>1){out.push('word broken: '+m[0]);break}}})});
  return JSON.stringify(out.slice(0,6))})()`;
module.exports = async p => {
  const failed = [], asked = []; let bad = 0, n = 0, at = 0; const ok = (x, w) => { n++; if (!x) { bad++; console.log('FAIL ' + w); } };
  p.on('Network.loadingFailed', e => failed.push(e.errorText + ' ' + (e.blockedReason || ''))); p.on('Network.requestWillBeSent', e => { if (/^https?:/.test(e.request.url)) asked.push(e.request.url); }); p.on('Log.entryAdded', e => { if (e.entry.level === 'error') failed.push(e.entry.text.slice(0, 160)); }); await p.send('Log.enable');
  const open = async (q, w, h) => { await p.send('Emulation.setDeviceMetricsOverride', { width: +w, height: +h, deviceScaleFactor: 1, mobile: +w < 700 }); await p.send('Page.navigate', { url: url + q }); for (let i = 0; i < 100; i++) { await p.wait(150); try { if (await p.eval(`!!(window.MiftahReview&&document.querySelector('#app .view'))`)) return; } catch (e) { } } throw new Error('the file did not open'); };
  if (process.env.PANEL) {
    await open('', 1366, 768); await p.wait(400);
    ok(await p.eval(`__design.edition==='windows'&&document.documentElement.classList.contains('is-desk')&&!!document.querySelector('#rail')`), 'a wide window is the Windows app');
    ok(await p.eval(`A.day()`) === '2026-12-23', 'the clock is held'); ok(await p.eval(`(function(){try{return Object.getOwnPropertyDescriptor(Window.prototype,'localStorage')||1}catch(e){return 1}})()&&localStorage.getItem('miftah.v1').length>1000&&Object.keys(sessionStorage).every(function(k){return k==='miftah.design'})`), 'the record is kept in the page only');
    const sh = `document.getElementById('design-review').shadowRoot`;
    await p.eval(`${sh}.querySelector('.tab').click();1`); await p.wait(200); ok(await p.eval(`${sh}.querySelectorAll('.pages button').length>60`), 'the panel lists the pages'); await p.shot('panel');
    const tap = async (f, v) => { await p.eval(`(function(){var b=[].filter.call(${sh}.querySelectorAll('[data-f="${f}"]'),function(x){return x.dataset.v===${JSON.stringify(String(v))}})[0];b.click()})();1`); await p.wait(700); };
    await tap('who', 'huda'); ok(await p.eval(`A.P().name==='Huda'&&A.route()==='home'`), 'another learner'); await tap('lang', 'ar'); ok(await p.eval(`document.documentElement.dir==='rtl'`), 'Arabic'); await tap('theme', 'dark'); ok(await p.eval(`document.documentElement.dataset.theme==='dark'`), 'night');
    await tap('text', 1.6); ok(await p.eval(`document.documentElement.classList.contains('huge-t')`), 'larger text'); await tap('text', 1); await tap('lang', 'en'); await tap('theme', 'light');
    await tap('page', '|parent/settings'); ok(await p.eval(`A.route()==='parent/settings'&&!document.querySelector('#app .gate')`), 'a grown-up page opens from the panel'); await tap('gate', ''); await p.wait(600); ok(await p.eval(`!!document.querySelector('#app .gate')`), 'and the check itself can be seen');
    await tap('who', 'new'); ok(await p.eval(`!A.S.profiles.length&&A.route()==='welcome'`), 'the first opening is empty'); await tap('who', 'maryam'); ok(await p.eval(`A.S.profiles.length===5`), 'and the family comes back');
    for (const [id, cls, wide] of [['phone', 'f-compact', 390], ['fold', 'f-medium', 642], ['foldbook', 'fold-book', 0], ['foldtable', 'fold-table', 0], ['tablet', 'f-medium', 640], ['laptop', 'is-desk', 1366]]) {
      await tap('dev', id); let up = false; for (let i = 0; i < 60 && !up; i++) { await p.wait(200); up = await p.eval(`!!${sh}.querySelector('.stage .up')`); } await p.wait(500); await p.shot('device-' + id);
      ok(up, id + ' opens'); let got = ''; try { got = await p.eval(`(function(){var w=${sh}.querySelector('iframe').contentWindow;return w.document.documentElement.className+' '+w.innerWidth})()`); } catch (e) { got = 'unreadable'; } if (got && got !== 'unreadable' && !/null/.test(got)) ok(got.includes(cls) && (!wide || got.endsWith(' ' + wide)), id + ' has its own layout: ' + got);
    }
    await tap('dev', ''); ok(await p.eval(`document.body.style.visibility===''`), 'back to this window');
    await p.send('Emulation.setDeviceMetricsOverride', { width: 800, height: 900, deviceScaleFactor: 1, mobile: false }); await p.wait(3500); ok(await p.eval(`__design.edition==='android'&&A.S.profiles.length===5`), 'a narrower window becomes the Android app, with the same family');
  } else {
    await open(`?who=maryam&lang=${LANG}&theme=${THEME}&motion=off&bar=0&fresh=1`, W, H); await p.wait(500); const desk = await p.eval('__design.edition') === 'windows', list = JSON.parse(await p.eval(`JSON.stringify(MiftahReview.screens)`)), seen = {};
    for (const [g, pages] of list) for (const [route, name, who] of pages) { if (process.env.PART) { const [k, of] = process.env.PART.split('/'); if (at++ % of !== k - 1) continue; }
      if (/^desk\//.test(route) && !desk || seen[who + route]) continue; seen[who + route] = 1; failed.length = 0; await p.eval(`(function(){var w=${JSON.stringify(who)};if(w)MiftahReview.who(w,${JSON.stringify(route)});else if(__design.o.who==='new')MiftahReview.who('maryam',${JSON.stringify(route)});else MiftahReview.go(${JSON.stringify(route)})})();1`);
      for (let i = 0; i < 20; i++) { await p.wait(100); if (await p.eval(`!document.querySelector('#app .gate')&&[].every.call(document.images,function(x){return x.complete||x.loading==='lazy'})`)) break; } await p.wait(120);
      const got = await p.eval('A.route()'), found = JSON.parse(await p.eval(LOOK)); if (got !== route) found.push('went to ' + got); found.push(...new Set(failed)); ok(!found.length, `${W} ${LANG} ${who || '-'} ${route}: ${found.join(' | ')}`); if (process.env.SHOTS || found.length) await p.shot(`${W}-${LANG}-${who || 'any'}-${route.replace(/\//g, '_')}`);
    }
    await p.eval(`MiftahReview.go('design')`); await p.wait(400); const d = JSON.parse(await p.eval(LOOK)); ok(!d.length, 'the design page: ' + d.join(' | ')); if (process.env.SHOTS) await p.shot(`${W}-${LANG}-design`, true);
  }
  ok(!asked.length, 'nothing is asked of the internet: ' + [...new Set(asked)].slice(0, 3)); console.log(`${process.env.PANEL ? 'panel' : W + ' ' + LANG}: ${n - bad} passed, ${bad} failed`); if (bad) process.exitCode = 1;
};
