/* Everyone can use it: where the keyboard and a screen reader are after every move, a worksheet as words, and larger text.
   node tools/reach-check.js */
const fs = require('fs'), path = require('path');
const { boot, tally } = require('./tutor-kit'), T = tally('reach'), ok = T.ok;
const kid = o => Object.assign({ id: 'c1', name: 'Amina', by: 2015, bm: 1, bk: 1, g: 'f', hue: 'teal', since: '2026-10-03' }, o);
const wait = ms => new Promise(r => setTimeout(r, ms));
function open(o, more) {
  const x = boot(Object.assign({ v: 2, lang: 'en', cur: 'c1', motion: 'off', profiles: [kid(o)], data: {} }, more), '2026-12-23T09:00:00'), d = x.w.document;
  x.w.Element.prototype.getClientRects = function () { return this.isConnected && !this.closest('[hidden]') ? [{}] : []; };   /* jsdom lays nothing out */
  x.d = d; x.at = () => d.activeElement; x.on = s => d.activeElement && d.activeElement.matches(s); x.$ = s => d.querySelector(s);
  return x;
}
const D = '٠١٢٣٤٥٦٧٨٩';
function gate(x) { const p = x.$('.gate p'); if (!p) return; const n = p.textContent.split('+').map(v => parseInt(v.replace(/[٠-٩]/g, c => D.indexOf(c)).replace(/^\D+/, ''))); [...x.d.querySelectorAll('.numopt')].filter(b => +b.dataset.v === n[0] + n[1])[0].click(); }
(async () => {
  /* ---- moving between pages ---- */
  let x = open(); x.go('home');
  for (const r of ['rooms', 'keys', 'room/math', 'book', 'lab', 'home', 'settings']) {
    const a = x.$('#app a'); if (a) a.focus(); x.go(r); const h = x.at();
    ok(h !== x.d.body && /^H[12]$/.test(h.tagName) && h.tabIndex === -1, r + ': a new page starts at its heading, not at nothing (' + h.tagName + ')');
  }
  x.go('rooms'); const cards = [...x.d.querySelectorAll('#app a[href^="#/room/"]')], card = cards[3], to = card.getAttribute('href'); card.focus(); x.w.location.hash = to; x.A.rerender(); ok(x.on('h1,h2'), 'a room opens at its heading');
  const sib = x.$('#app button') || x.$('#app a'); sib.focus(); const name = x.A.place(sib); x.A.rerender(); ok(x.at() !== x.d.body && x.A.placed(name) === x.at(), 'the same page drawn again keeps the control that was in use');
  x.at().blur(); x.A.rerender(); ok(x.at() === x.d.body, 'and does not take the focus when nothing had it');
  /* a dialog */
  x.go('home'); const b = x.$('#app .hs-go') || x.$('#app button'); b.focus(); x.A.sheet('Test', '<button class="in">x</button>'); await wait(30); ok(x.$('.sheet').contains(x.at()), 'a dialog takes the focus'); x.A.rerender(); ok(x.$('.sheet').contains(x.at()), 'the page behind does not take it back');
  x.A.closeSheet(); await wait(400); ok(x.at() !== x.d.body && x.at().className === (x.$('#app .hs-go') || x.$('#app button')).className, 'closing it returns to the button that opened it, though the page was redrawn');
  /* the parent's tabs */
  x.go('parent'); gate(x); x.go('parent/c1/today'); gate(x); const tab = [...x.d.querySelectorAll('.tabs a')][1]; tab.focus(); x.w.location.hash = tab.getAttribute('href'); x.A.rerender(); ok(x.at().closest && x.at().closest('.tabs') && x.at().getAttribute('href') === tab.getAttribute('href'), 'a tab keeps the focus on the tab');

  /* ---- a lesson with the keyboard alone ---- */
  for (const lang of ['en', 'ar']) {
    x = open({}, { lang }); const { A, w } = x, P = w.Player; let steps = 0, heads = 0, nexts = 0, answered = 0, ended = false;
    const host = x.d.createElement('div'); x.$('#app').innerHTML = ''; x.$('#app').appendChild(host);
    const S = [
      { k: 'say', ph: 'meet', p: ['Look at this.', 'انظر.'], t: ['One', 'واحد'] },
      { k: 'choice', ph: 'solo', p: ['Which is two?', 'أيها اثنان؟'], shuffle: false, o: [{ t: ['1', '1'] }, { t: ['2', '2'], ok: true }, { t: ['3', '3'] }], show: ['Two.', 'اثنان.'] },
      { k: 'choice', ph: 'solo', p: ['Which is three?', 'أيها ثلاثة؟'], after: ['Well read.', 'أحسنت.'], shuffle: false, o: [{ t: ['1', '1'] }, { t: ['3', '3'], ok: true }] },
    ];
    P.start(host, { steps: S, mode: 'lesson', hue: 'gold', onDone: (r, h) => { ended = true; h.innerHTML = '<div><h2>Done</h2><button>Home</button></div>'; } });
    const q = () => x.at() && x.at().getAttribute('role') === 'heading' && host.contains(x.at());
    ok(q(), lang + ': a lesson opens at its question'); steps++;
    let n = x.$('.pl-next'); ok(!!n, lang + ': a page to read has Next'); n.focus(); n.click(); ok(q() && /two|اثنان/.test(x.at().textContent), lang + ': the next step starts at its question');
    const opt = i => [...host.querySelectorAll('.opt')].filter(o => +o.dataset.i === i)[0];
    opt(0).focus(); opt(0).click(); await wait(90); ok(x.on('.opt') && !x.at().disabled, lang + ': a wrong choice that is spent hands the focus to the next one');
    opt(2).focus(); opt(2).click(); await wait(90); ok(x.on('.opt') && x.at().dataset.i === '1', lang + ': and again');
    opt(1).focus(); opt(1).click(); await wait(1000); ok(q() && /three|ثلاثة/.test(x.at().textContent), lang + ': a right answer goes on to the next question');
    opt(1).focus(); opt(1).click(); ok(!x.on('.pl-next'), lang + ': the key that answered is not taken for Next'); await wait(120); ok(x.on('.pl-next'), lang + ': with something to read after it, Next is waiting');
    const held = new w.KeyboardEvent('keydown', { key: 'Enter', repeat: true, bubbles: true, cancelable: true }); x.at().dispatchEvent(held); ok(held.defaultPrevented, lang + ': a key held down does not run on');
    x.at().click(); await wait(120); ok(ended && x.on('h2'), lang + ': the end starts at its heading');
    ok(!x.errors.length, lang + ': no errors ' + x.errors.slice(0, 1));
  }

  /* ---- a worksheet as words, through its own buttons ---- */
  for (const lang of ['en', 'ar']) {
    x = open({}, { lang }); const { w, A } = x, id = ['g1.balance', 'm2.cols', 's2.parts'].filter(s => w.Book.pages(s).length)[0] || w.C.order.flatMap(r => w.C.rooms[r].units.flatMap(u => u.skills)).filter(s => w.Book.pages(s.id).length)[0].id;
    const host = x.d.createElement('div'); x.$('#app').innerHTML = ''; x.$('#app').appendChild(host); let m = w.Book.mount(host, { skill: id, pid: 'c1', mode: 'child' });
    const btn = () => host.querySelector('[data-k="words"]'); ok(btn() && btn().getAttribute('aria-pressed') === 'false' && btn().getAttribute('aria-label'), lang + ': the button is there and says what it does');
    btn().focus(); btn().click(); ok(host.querySelector('.bt') && btn().getAttribute('aria-pressed') === 'true' && x.at() === btn(), lang + ': pressing it shows the page as words, and keeps the place');
    const f = host.querySelector('.bt input, .bt textarea'); ok(!!f && (f.labels && f.labels.length || f.getAttribute('aria-label') || f.getAttribute('aria-labelledby')), lang + ': every answer has a name'); ok(A.P().typed === 1, lang + ': the choice is remembered for this child');
    f.value = '42'; f.dispatchEvent(new w.Event('input', { bubbles: true })); f.dispatchEvent(new w.Event('change', { bubbles: true }));
    btn().click(); const page = Object.values(A.D('c1').wb || {})[0]; ok(page && page.x && page.x.some(t => t.f && /42/.test(t.t || t.s || JSON.stringify(t))), lang + ': what was typed is kept when the page is turned back'); ok(!host.querySelector('.bt') && !A.P().typed, lang + ': and it is a page to write on again');
    btn().click(); const g = host.querySelector('.bt input, .bt textarea'); ok(g && g.value === '42', lang + ': coming back finds the answer'); m.off(); ok(!x.errors.length, lang + ': no errors ' + x.errors.slice(0, 1));
  }

  /* ---- larger text ---- */
  x = open(); const F = x.A.form, root = x.d.documentElement; ok(F.text === 1 && !root.classList.contains('big-t'), 'ordinary text: nothing is changed');
  /* the rules as a browser gives them: jsdom does not keep a calc() */
  const rule = (v, imp) => ({ style: { fontSize: v, imp: imp || '', getPropertyPriority() { return this.imp; }, setProperty(k, n, i) { this.fontSize = n; this.now = i; } } });
  const R = { px: rule('16px'), em: rule('1.5em'), rem: rule('1.2rem'), pc: rule('50%'), clamp: rule('clamp(20px, 5vw, 30px)', 'important'), cap: rule('calc(20px / var(--tz))'), none: rule('') }, inner = rule('12px'), media = { type: 4, cssRules: [inner] };
  F.grow([...Object.values(R), media]); F.setText(2); ok(F.text === 2 && root.classList.contains('huge-t') && root.style.getPropertyValue('--tz') === '2', 'twice the size');
  ok(R.px.style.fontSize === 'calc((16px)*var(--tz))' && inner.style.fontSize === 'calc((12px)*var(--tz))', 'a plain size grows, also inside a screen-size rule'); ok(/^calc\(\(clamp/.test(R.clamp.style.fontSize) && R.clamp.style.now === 'important', 'a size between two limits grows, and keeps its rank');
  ok(R.em.style.fontSize === '1.5em' && R.rem.style.fontSize === '1.2rem' && R.pc.style.fontSize === '50%' && R.none.style.fontSize === '', 'a size that follows its parent is left to follow it'); ok(R.cap.style.fontSize === 'calc((calc(20px / var(--tz)))*var(--tz))', 'a size fixed on the screen stays fixed');
  F.setText(1.3); ok(F.text === 1.3 && root.classList.contains('big-t') && !root.classList.contains('huge-t'), 'and can change again'); F.setText(5); ok(F.text === 2, 'never past twice'); F.setText(1); ok(F.text === 1 && !root.classList.contains('big-t'), 'back to ordinary');
  const sheet = fs.readFileSync(path.join(__dirname, '../web/css/25-text-size.css'), 'utf8'), java = fs.readFileSync(path.join(__dirname, '../android/src/com/miftah/app/MainActivity.java'), 'utf8');
  ok(/svg,[^{]*\.pp[^{]*#printroot[^{]*\{--tz:1\}/.test(sheet), 'drawings and paper keep their own size'); ok(/setTextZoom\(100\)/.test(java) && /__textScale=/.test(java), 'the phone leaves the enlarging to the page, and says how much');
  ok(!/\.hs-now\{[^}]*position:absolute/.test(fs.readFileSync(path.join(__dirname, '../web/css/18-house.css'), 'utf8')), 'the door on Home grows with its words');
  T.done(); process.exit(process.exitCode || 0);
})().catch(e => { console.error(e); process.exit(1); });
