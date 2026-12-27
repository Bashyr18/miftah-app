/* What the app says about itself is true, and the pages that say it work: node tools/plain-check.js */
const fs = require('fs'), path = require('path');
const { boot, tally } = require('./tutor-kit'), T = tally('plain'), ok = T.ok;
const root = path.join(__dirname, '..'), read = f => fs.readFileSync(path.join(root, f), 'utf8'), wait = ms => new Promise(r => setTimeout(r, ms));
const kid = o => Object.assign({ id: 'c1', name: 'Amina', by: 2015, bm: 1, bk: 1, g: 'f', hue: 'teal', since: '2026-10-03' }, o);
const D = '٠١٢٣٤٥٦٧٨٩';
function open(more, stored) {
  const x = boot(stored === null ? null : Object.assign({ v: 2, lang: 'en', cur: 'c1', motion: 'off', profiles: [kid()], data: {} }, more), '2026-12-23T09:00:00');
  x.d = x.w.document; x.$ = s => x.d.querySelector(s); x.$$ = s => Array.from(x.d.querySelectorAll(s)); x.text = () => x.$('#app').textContent;
  x.w.Element.prototype.getClientRects = function () { return this.isConnected && !this.closest('[hidden]') ? [{}] : []; };
  return x;
}
function gate(x) { const p = x.$('.gate p'); if (!p) return; const n = p.textContent.split('+').map(v => parseInt(v.replace(/[٠-٩]/g, c => D.indexOf(c)).replace(/^\D+/, ''))); x.$$('.numopt').filter(b => +b.dataset.v === n[0] + n[1])[0].click(); }
(async () => {
  /* ---- the opening ---- */
  let x = open(null, null); x.go('welcome');
  ok(!/complete/i.test(x.$('.thr-s').textContent) && /Lessons work without the internet/.test(x.$('.thr-s').textContent), 'the opening promises what the app does');
  x.$('[data-src]').click(); await wait(20); const sh = x.$('.sheet'), H = x.w.HAD['muslim:2699'];
  ok(sh && sh.textContent.includes(H.ref) && sh.textContent.includes(H.g) && sh.textContent.includes(H.ar), 'the narration opens its reference, grade and text, straight from the source list');
  let went = ''; x.w.open = u => { went = u; }; x.$('#thr-read').click(); ok(went === H.url, 'and its primary link'); x.A.closeSheet();

  /* ---- the three pages, in both languages ---- */
  for (const lang of ['en', 'ar']) {
    x = open({ lang, profiles: [kid(), kid({ id: 'c2', name: 'Bilal', by: 2010, g: 'm' })] }); x.go('parent'); gate(x);
    x.go('parent/settings'); ok(['offline', 'years', 'privacy'].every(h => x.$('#set-plain a[href="#/parent/' + h + '"]')), lang + ': Settings leads to all three');
    for (const r of ['parent/offline', 'parent/years', 'parent/years/1', 'parent/years/14', 'parent/years/99', 'parent/privacy']) { x.go(r); ok(x.$('#app h1') && !x.$('.errbox') && !/undefined|NaN|\[object/.test(x.text()), lang + ': ' + r); }
    ok(!x.errors.length, lang + ': no errors ' + x.errors.slice(0, 1));
  }
  /* what each year covers is counted, not claimed */
  x = open(); const C = x.w.C, P = x.A.Plain; let sum = 0, real = 0;
  for (let y = 1; y <= 14; y++) sum += P.year(y).n; C.order.forEach(r => C.rooms[r].units.forEach(u => { real += u.skills.length; }));
  ok(sum === real && real > 1500, 'the year lists add up to every lesson there is (' + sum + ' of ' + real + ')');
  x.go('parent'); gate(x); x.go('parent/years/5'); ok(x.$$('.pf-sub li small').map(e => e.textContent.split(' · ').length).reduce((a, b) => a + b) >= P.year(5).n, 'and every lesson of a year is named');
  /* behind the gate like the rest of the parent's side */
  x = open(); x.go('parent/privacy'); ok(x.$('.gate') && !x.$('.pf-p'), 'a child is asked the sum first');

  /* ---- without the internet, inside the app ---- */
  x = open(); const calls = []; let counts = {};
  x.A.N.has = () => true; const call0 = x.A.N.call; x.A.N.call = (f, ...a) => { calls.push([f, a]); return f === 'audioStats' ? JSON.stringify({ files: 1, bytes: 9, counts }) : f === 'speakLangs' ? 'en,ar' : ''; };
  x.w.Voice.refreshLangs(); x.go('parent'); gate(x); x.go('parent/offline');
  ok(P && x.A.Plain.todo().length === 1 && x.$('#pf-get'), 'a sūrah whose single words are not here yet is offered for download');
  x.$('#pf-get').click(); const keep = calls.filter(c => c[0] === 'audioKeep').pop(); ok(keep && JSON.parse(keep[1][0]).every(f => /^w\/001_/.test(f)), 'only what is missing is asked for');
  const n = JSON.parse(keep[1][0]).length; counts = { w: { 1: n } }; x.w.__native.onAudioKeep(n, n, 0); await wait(1400);
  ok(!x.$('#pf-get') && x.$('.pf-top.ok') && /Ready to use without the internet/.test(x.text()), 'and when it has arrived the page says ready');
  ok(!x.$('.pf-r.part'), 'nothing is left half here'); x.A.N.call = call0;

  /* ---- privacy: the places named are the places the app can reach ---- */
  const all = P.privacy().map(s => s[2].map(t => t[0]).join(' ')).join(' '), java = read('android/src/com/miftah/app/MainActivity.java'), rust = read('windows/app/src/store.rs'), policy = read('docs/privacy/index.html'), man = read('android/AndroidManifest.xml');
  ok(/everyayah\.com/.test(all) && /quran\.com/.test(all) && /everyayah\.com/.test(java) && /everyayah\.com/.test(rust), 'recitations');
  ok(/simulation you add/.test(all) && /cdn\.jsdelivr\.net/.test(java) && /jsDelivr/.test(policy), 'an imported simulation’s libraries');
  ok(/home Wi-Fi/.test(all) && /Google account/.test(all) && /thirty days/.test(all) && /thirty days/.test(policy), 'the home network, the phone’s backup, and removed recordings');
  ok(!/audio and the Quran are all bundled/.test(man) && /Recitations|recitations/.test(man), 'the manifest says the same');
  const excluded = ['voice/', 'media/', 'audio/']; ok([read('android/res/xml/backup_rules.xml'), read('android/res/xml/data_extraction_rules.xml')].every(f => excluded.every(e => f.includes(e))), 'and the phone’s backup leaves out what the page says it leaves out');
  x = open(); x.w.MIFTAH_DESKTOP = true; ok(!/Google/.test(x.A.Plain.privacy().map(s => s[2].map(t => t[0]).join(' ')).join(' ')), 'a computer is not told about a phone’s backup');

  /* ---- keys mean what the page says ---- */
  x = open(); const d = x.A.D('c1'), t = x.A.now().getTime(); d.keys[x.w.C.rooms.math.units[0].skills[0].id] = Object.assign(x.w.M.blank(), { first: t, forged: t, lastOk: t }); x.go('keys');
  ok(/two weeks/.test(x.$('.kstats').textContent) && !/months/.test(x.$('.kstats').textContent) && /gap >= 14/.test(read('web/js/core/engine.js')), 'a deep key is two weeks, on the page and in the engine');

  /* ---- Family: what waits comes first ---- */
  x = open(); const A = x.A; A.D('c1').pending = [{ id: 'm1', t: A.now().getTime(), skill: null, title: ['Swept the yard', 'كنس الفناء'] }]; x.go('parent'); gate(x);
  const first = x.$('.gu-hero a.gu-first, .gu-hero a, .gu-hero button'), g = x.$('.gu-first');
  ok(g && /^#\/parent\/c1/.test(g.getAttribute('href')) && /Amina/.test(g.textContent), 'the first thing waiting can be opened from the top');
  ok(g.compareDocumentPosition(x.$('.gp')) & 4 && !x.$('.gu-hero [data-a="fam-off"]') && x.$('.family-actions [data-a="fam-off"]'), 'before the setup buttons; the day’s own choices sit with the day');
  A.D('c1').pending = []; A.rerender(); ok(!x.$('.gu-first'), 'nothing waiting, nothing shown'); ok(first, 'the page still has its buttons');

  /* ---- the workbook and its tabs ---- */
  x = open(); x.go('book'); ok(x.$('.bk-next') && x.$('.bk-next').getAttribute('href') === x.$('.bk-first').getAttribute('href'), 'the page standing open is the first of the pages to start with');
  const two = Object.keys(C.skills).filter(id => x.w.Book.pages(id).length > 2)[0]; x.go('book/' + two); await wait(60);
  let tabs = x.$$('[role=tab]'); ok(tabs.length > 2 && tabs.filter(b => b.tabIndex === 0).length === 1, 'one tab stop for the whole bar');
  const key = k => x.d.activeElement.dispatchEvent(new x.w.KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true }));
  tabs[0].focus(); key('ArrowRight'); ok(x.d.activeElement === x.$$('[role=tab]')[1] && x.$$('[role=tab]')[1].getAttribute('aria-selected') === 'true', 'the arrows move along the tabs and open them');
  key('End'); ok(x.d.activeElement === x.$$('[role=tab]').pop(), 'End goes to the last'); key('ArrowRight'); ok(x.d.activeElement === x.$$('[role=tab]')[0], 'and round again');

  /* ---- the lesson photograph ---- */
  x = open(); const host = x.d.createElement('div'); x.$('#app').innerHTML = ''; x.$('#app').appendChild(host);
  const start = () => x.w.Player.start(host, { steps: [{ k: 'say', ph: 'meet', p: ['Look.', 'انظر.'], t: ['One', 'واحد'] }], skill: x.w.C.rooms.math.units[0].skills[0].id, mode: 'lesson', hue: 'gold' });
  start(); const pl = () => x.$('.pl'); ok(!pl().classList.contains('np') && x.$('.lx-hide'), 'the photograph starts in place');
  x.$('.lx-hide').click(); ok(pl().classList.contains('np') && pl().classList.contains('lx-away') && x.d.activeElement === x.$('.pl-pic'), 'it can be put away, and the way back has the focus');
  start(); ok(pl().classList.contains('lx-away'), 'it stays away in the next lesson'); x.$('.pl-pic').click(); ok(!pl().classList.contains('np') && !x.A.S.lxAway, 'and comes back when asked');

  /* ---- one colour for doing, gold for what is earned ---- */
  const css = fs.readdirSync(path.join(root, 'web/css')).map(f => read('web/css/' + f)).join('\n');
  ok(/\n\.btn\.pri\{background:var\(--accent\);color:var\(--on-accent\)/.test(css) && !/\.btn\.pri[^{}]*\{color:#1a1206\}/.test(css), 'the main button is ink-teal with lettering that can be read');

  /* ---- the Progress page: what is short stays open, what is folded is really shut ---- */
  x = open(); x.go('parent/c1/log'); gate(x); await wait(60); x.w.__tidyNow();
  const cards = x.$$('#app .card'), subj = cards.filter(c => /(^| )h-/.test(c.className)), rest = cards.filter(c => !/(^| )h-/.test(c.className));
  ok(subj.length > 3 && subj.every(c => c.classList.contains('shut') && c.querySelector('.acc-t[aria-expanded="false"]')), 'each subject is folded');
  ok(rest.length && rest.every(c => !c.classList.contains('acc')), 'this week is not');
  ok(!read('web/css/20-grown.css').includes('.gu-tab .card .lst,html') && read('web/css/20-grown.css').includes('.gu-tab .card:not(.shut) .lst'), 'and no style opens a folded card');
  T.done(); process.exit(process.exitCode || 0);
})().catch(e => { console.error(e); process.exit(1); });
