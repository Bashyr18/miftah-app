/* What the page tells the app about photos and recordings: which are in use, which may travel, what is missing, and what is said to the parent.
   The app's side is played here by a small stand-in with files in memory; the real two sides are proved by tools/files-check.js.
   node tools/keep-check.js */
const { boot, tally } = require('./tutor-kit'), T = tally('keep'), ok = (c, m, x) => T.ok(c, m + (c || x === undefined ? '' : ' ' + JSON.stringify(x).slice(0, 500)));
const NOW = '2026-12-23T10:00:00', J = JSON.stringify, MB = 1048576, wait = ms => new Promise(r => setTimeout(r, ms));
const kid = (id, name, by) => ({ id, name, by, bm: 3, g: 'm', hue: 'emerald', since: '2026-01-01' });

function device() {
  const k = boot(null, NOW), { w, A } = k, app = { media: {}, voice: {}, aside: [], calls: [], save: true, last: null, info: { paired: true, name: 'HomePC', last: 0 } };
  const say = [];
  w.AndroidBridge = {
    saveState: (s, seq) => { app.saved = s; w.__native.onStateSaved(seq, app.save); }, loadState: () => null, voiceList: () => J(Object.keys(app.voice).map(n => n.replace(/\.m4a$/, ''))),
    fileList: () => J({ media: app.media, voice: app.voice, aside: { files: app.aside.length, bytes: app.aside.reduce((s, a) => s + a.b, 0), first: app.aside.length ? new Date(NOW).getTime() : 0 } }),
    keepFiles: t => {
      app.calls.push('keep'); const u = JSON.parse(t); app.last = u; let moved = 0, back = 0;
      for (const kind of ['media', 'voice']) {
        for (const n of Object.keys(app[kind])) if (!u[kind].includes(n) && (kind === 'media' || /^(take|rec)_/.test(n))) { app.aside.push({ kind, n, b: app[kind][n] }); delete app[kind][n]; moved++; }
        app.aside = app.aside.filter(a => { if (a.kind !== kind || !u[kind].includes(a.n) || app[kind][a.n]) return true; app[kind][a.n] = a.b; back++; return false; });
      }
      return J({ files: app.aside.length, bytes: 0, first: 1, moved, back, erased: 0 });
    },
    eraseAside: () => { app.aside = []; return true; }, recStart: () => true, recStop: () => undefined, speakLangs: () => '',
    exportFamily: (name, json, want) => app.calls.push({ name, json, want: JSON.parse(want) }), shareFamily: (json, want, name) => app.calls.push({ share: 1, name, json, want: JSON.parse(want) }),
    lanInfo: () => J(app.info), lanSync: () => app.calls.push('lanSync'), lanFiles: (want, quiet) => app.calls.push({ lan: JSON.parse(want), quiet }), mediaDelete: n => { app.calls.push('delete'); delete app.media[n]; }, finishImport: () => true
  };
  A.toast(' '); /* the first message builds its panel, and puts the real function in place */ const toast = A.toast; A.toast = t => { say.push(String(t)); toast(t); };
  A.adopt({ profiles: [kid('k1', 'Zayd', 2016), kid('k2', 'Maryam', 2018)], cur: 'k1', data: {} }); w.Voice.refreshVoices();
  return Object.assign(k, { app, say, $: s => w.document.querySelector(s) });
}
const take = c => 'take_' + c.repeat(24);
/* a child recites a verse, the way v-hifz.js records it */
function recite(d, pid, verse, c) { const x = d.A.D(pid), t = (x.recs[verse] || 1000) + 1; d.app.voice[take(c) + '.m4a'] = 1000; x.recs[verse] = t; x.recTakes = x.recTakes || {}; x.recTakes[verse] = { t, key: take(c) }; d.w.Files.changed(); }
const V = (d, c) => (take(c) + '.m4a') in d.app.voice;

/* the parent's gate: the sum is answered, as a parent would */
function grown(d) { d.go('parent'); const p = d.$('.gate p'); if (!p) return; const n = p.textContent.split('+').map(x => parseInt(x)); [...d.w.document.querySelectorAll('.numopt')].find(b => +b.dataset.v === n[0] + n[1]).click(); }
(async () => {
  let d = device(); const F = d.w.Files;
  /* ---- recited again, and an older recording from before each take had its own name ---- */
  d.app.voice['ar_x.m4a'] = 500; d.app.voice['rec_k1_112_1.m4a'] = 900; d.app.voice['rec_gone_112_2.m4a'] = 900; d.w.Voice.refreshVoices();
  recite(d, 'k1', '1:1', 'a'); recite(d, 'k1', '1:1', 'b'); recite(d, 'k2', '1:2', 'c'); d.A.D('k1').recs['112:1'] = 5;
  d.A.saveNow(); F.tell();
  ok(!V(d, 'a') && V(d, 'b') && V(d, 'c'), 'a verse recited again: the earlier recording is put aside'); ok('rec_k1_112_1.m4a' in d.app.voice, 'a recording under its older name is still in use');
  ok(!('rec_gone_112_2.m4a' in d.app.voice), 'one of a child who is not here is not'); ok('ar_x.m4a' in d.app.voice && d.app.last.voice.includes('ar_x.m4a'), 'a parent’s voice stays');
  F.send('save'); let x = d.app.calls.pop();
  ok(x && J(x.want.voice.slice().sort()) === J(['ar_x.m4a', 'rec_k1_112_1.m4a', take('b') + '.m4a', take('c') + '.m4a'].sort()) && /^Miftah-family-2026-12-23\.zip$/.test(x.name), 'the family file is asked for with what is in use, and only that', x && x.want);
  ok(!d.A.S.lastBackup, 'nothing is called saved before the app says so'); d.w.__native.onExported(true, { family: 1, files: 4, bytes: 9 });
  ok(d.A.S.lastBackup > 0 && /Family file saved · 4 files/.test(d.say.pop()), 'then it is');
  F.send('save'); d.app.calls.pop(); d.w.__native.onExported(false, { family: 1, why: 'check' }); ok(/did not read back/.test(d.say.pop()), 'a file that did not read back is said to be so');
  let n = d.say.length; d.w.__native.onExported(false, { family: 1, why: 'no' }); ok(d.say.length === n, 'closing the window says nothing');

  /* ---- a sibling's id that differs only in capitals, and a recording that came from another device ---- */
  d.A.D('k1').recs['113:1'] = 7; d.A.D('k1').recSources = { '113:1': { t: 7, ids: ['K2', 'phone'] } }; const keys = d.w.Voice.recKeys('k1').filter(r => r.verse === '113:1')[0];
  ok(keys.key === 'rec_phone_113_1' && !keys.also.length, 'a sibling’s recording is never taken for this child’s', keys);
  ok(F.missing().some(r => r.name === 'rec_phone_113_1.m4a' && /Zayd/.test(r.label)), 'what is not on this device is named, with the child and the verse');
  delete d.A.D('k1').recs['113:1']; delete d.A.D('k1').recSources;

  /* ---- a child removed: their voice stops travelling at once, and the parent is told what happens to it ---- */
  d.A.saveNow(); F.tell();
  grown(d); d.go('parent/k2/set'); let b = d.$('#del-c');
  if (ok(!!b, 'the remove button is on the child’s page')) {
    b.onclick(); ok(d.A.profile('k2') && V(d, 'c'), 'one tap removes nothing'); b.onclick(); await wait(500);
    ok(!d.A.profile('k2') && !V(d, 'c') && d.app.aside.some(a => a.n === take('c') + '.m4a'), 'a removed child’s recording is put aside');
    ok(/Maryam was removed/.test(d.w.document.body.textContent) && /January/.test(d.$('.fl').textContent) && /Family files you saved earlier/.test(d.$('.fl').textContent), 'and the parent reads until when, and what other copies there are');
    F.send('save'); x = d.app.calls.pop(); ok(!x.want.voice.includes(take('c') + '.m4a') && !/Maryam/.test(JSON.stringify(JSON.parse(x.json).profiles)), 'a family file made now does not hold their voice');
    const g = d.$('#fl-gone'); g.onclick(); ok(d.app.aside.length > 0, 'erasing asks once more'); g.onclick(); ok(!d.app.aside.length, 'then erases'); }

  /* ---- a child removed while their recitation is still being written ---- */
  d = device(); grown(d); d.A.saveNow(); d.w.Files.tell();
  let saved = null; d.w.Voice.finishRecording(take('d'), good => { saved = good; if (!d.A.profile('k2')) { d.w.Files.tell(); return; } });
  d.app.voice[take('d') + '.m4a'] = 1000; d.A.save(); d.A.saveNow(); d.A.S.grown = { name: 'x' }; d.w.Files.tell(); ok(V(d, 'd'), 'a recitation still being written is left alone');
  d.A.S.deletedProfiles = { k2: 5 }; d.A.S.profiles = d.A.S.profiles.filter(p => p.id !== 'k2'); delete d.A.S.data.k2; d.A.saveNow();
  d.w.__native.onRecordingSaved(take('d'), true); ok(saved === true && !V(d, 'd') && !d.A.S.data.k2, 'when it lands after the child was removed it belongs to nobody: put aside, and the child does not come back');

  /* ---- when nothing may be moved ---- */
  d = device(); recite(d, 'k1', '1:1', 'a'); d.app.voice[take('e') + '.m4a'] = 5; d.A.recordHold = 'lost'; d.app.calls = []; d.w.Files.tell(); ok(!d.app.calls.includes('keep') && V(d, 'e'), 'nothing is tidied while the record cannot be opened');
  d.A.recordHold = null; d.app.save = false; d.w.localStorage.setItem = () => { throw new Error('full'); }; Object.getPrototypeOf(d.w.localStorage).setItem = () => { throw new Error('full'); }; d.A.saveNow(); d.w.Files.tell(); ok(d.A.unsaved && !d.app.calls.includes('keep'), 'nor while the record could not be saved');
  d = device(); d.A.adopt({ profiles: [], data: {} }); d.app.voice[take('e') + '.m4a'] = 5; d.app.calls = []; d.w.Files.tell(); ok(!d.app.calls.includes('keep') && V(d, 'e'), 'nor for an empty record: a family that lost it will want its recordings');
  /* an earlier record put back finds what was put aside */
  d = device(); recite(d, 'k1', '1:1', 'a'); d.A.saveNow(); d.w.Files.tell(); const before = J(d.A.Sync.recordOut()); recite(d, 'k1', '1:1', 'b'); d.A.saveNow(); d.w.Files.tell(); ok(!V(d, 'a') && d.app.aside.length === 1, 'replaced');
  d.A.adopt(JSON.parse(before)); d.A.saveNow(); d.w.Files.tell(); ok(V(d, 'a') && d.w.Voice.savedRecKey('k1', 1, 1) === take('a'), 'a restore brings its recording back, ready to play');

  /* ---- a photo ---- */
  d = device(); d.app.media['m1.png'] = 10; d.w.__native.onMediaPicked('m1.png', 'image', 'Photo'); d.A.saveNow(); d.w.Files.tell(); ok('m1.png' in d.app.media, 'a photo just chosen is safe while its page is open');
  const m = d.w.Media.add({ kind: 'image', ref: 'm1.png', title: 'Our garden' }); d.A.saveNow(); d.w.Files.tell(); d.app.calls = []; d.w.Media.remove(m.id); ok(!d.app.calls.includes('delete'), 'removing a photo does not destroy it before the change is saved');
  d.w.Files.tell(); ok(!('m1.png' in d.app.media) && d.app.aside.length === 1, 'it is put aside');
  d.w.Media.add({ kind: 'video', ref: 'far.mp4', title: 'Seeds growing' }); d.w.Files.changed(); ok(/not on this device yet/.test(d.w.Media.playerHtml({ kind: 'video', ref: 'far.mp4' })) && !/<video/.test(d.w.Media.playerHtml({ kind: 'video', ref: 'far.mp4' })), 'a video that is not here says so, not an empty player');

  /* ---- a family too large for one file ---- */
  d = device(); grown(d); [180, 180, 180, 900, 1700].forEach((mb, i) => { d.app.media['m' + i + '.mp4'] = mb * MB; d.w.Media.add({ kind: 'video', ref: 'm' + i + '.mp4', title: 'Video ' + i }); }); recite(d, 'k1', '1:1', 'a');
  let p = d.w.Files.plan(); const M = d.w.Files.MAX, all = p.parts.flatMap(q => q.media.concat(q.voice)).sort();
  ok(p.parts.length === 3 && p.parts.every(q => q.bytes <= M.part || q.media.length === 1) && J(all) === J(['m0.mp4', 'm1.mp4', 'm2.mp4', 'm3.mp4', take('a') + '.m4a'].sort()) && p.big.length === 1 && p.big[0].name === 'm4.mp4', 'three 180 MB videos and a longer one are shared out, each once, and what is too large is named', p);
  d.go('parent'); d.w.Files.send('save'); let rows = [...d.w.document.querySelectorAll('.fl-p')]; ok(rows.length === 3 && /Video 4/.test(d.$('.fl').textContent) && /1\.4 GB/.test(d.$('.fl').textContent), 'the parent sees the parts, their size and what stays behind', d.$('.fl') && d.$('.fl').textContent);
  d.app.calls = []; rows.forEach((r, i) => { r.querySelector('button').onclick(); d.w.__native.onExported(true, { family: 1, files: 1, bytes: 1 }); ok(!!d.A.S.lastBackup === (i === 2), 'the backup counts when the last part is saved'); });
  x = d.app.calls.filter(c => c.name); ok(x.length === 3 && x.every(c => JSON.parse(c.json).profiles.length === 2) && x[1].name === 'Miftah-family-2026-12-23-2of3.zip', 'every part holds the whole record, and opens alone', x.map(c => c.name)); ok(rows.every(r => r.classList.contains('on')), 'each saved part is ticked');
  d.A.closeSheet(); await wait(500); d.w.Files.send('share'); d.$('#fl-rec').onclick(); x = d.app.calls.pop(); ok(x.share && !x.want.media.length && !x.want.voice.length, 'or the record alone');
  d = device(); recite(d, 'k1', '1:1', 'a'); d.app.media = {}; for (let i = 0; i < 5200; i++) { d.app.media['q' + i + '.png'] = 1; d.A.S.media = d.A.S.media || []; d.A.S.media.push({ id: 'q' + i, kind: 'image', ref: 'q' + i + '.png', title: '' }); } p = d.w.Files.plan(); ok(p.parts.length === 2 && p.parts.every(q => q.media.length + q.voice.length < M.files), 'too many files are shared out as well');

  /* ---- the phone and the computer ---- */
  d = device(); grown(d); recite(d, 'k1', '1:1', 'a'); d.A.saveNow(); d.go('home'); d.app.calls = [];
  const theirs = JSON.parse(J(d.A.Sync.recordOut())); theirs.data.k2 = { recs: { '1:2': 99 }, recTakes: { '1:2': { t: 99, key: take('f') } } }; theirs.media = [{ id: 'v9', kind: 'video', ref: 'm9.mp4', title: 'The Kaʿbah from above', ages: [1], attach: { type: 'room', id: 'math' }, u: 9 }];
  d.w.__native.onLanSynced(true, J(theirs), 'HomePC', 0, 0, false); x = d.app.calls.filter(c => c.lan)[0];
  ok(x && x.lan.voice.includes(take('f') + '.m4a') && x.lan.media.includes('m9.mp4') && /Synced with HomePC/.test(d.say.join('|')), 'once the joined record is saved, its files are asked for by name', x);
  ok(!d.A.Sync.lanNow(false), 'no second joining while files are being copied');
  d.app.voice[take('f') + '.m4a'] = 1; d.w.__native.onLanFiles({ name: 'HomePC', got: 1, sent: 2, left: [{ k: 'media', n: 'm9.mp4', to: 0, w: 'space' }] }, false);
  ok(/3 files copied\. 1 file is still to come/.test(d.say.pop()), 'a file that did not arrive is not passed over', d.say); grown(d); d.go('parent/settings'); let card = d.$('#fl-card');
  ok(card && /The Kaʿbah from above/.test(card.textContent) && /This phone is full/.test(card.textContent) && !/Maryam/.test(card.textContent), 'the parent page names it, with the reason', card && card.textContent);
  d.app.calls = []; d.$('#fl-now').onclick(); ok(d.app.calls.some(c => c.lan) && !d.app.calls.includes('lanSync'), 'copying it again does not join the records again');
  d.app.media['m9.mp4'] = 5; d.w.__native.onLanFiles({ name: 'HomePC', got: 1, sent: 0, left: [] }, false); d.go('parent/settings'); ok(!d.$('#fl-card') || !/Kaʿbah/.test(d.$('#fl-card').textContent), 'when it has arrived it is no longer listed');
  n = d.say.length; d.app.info.paired = true; d.w.__native.onLanFiles({ why: 'away' }, true); ok(d.say.length === n, 'a quiet try that finds no computer says nothing'); d.w.__native.onLanFiles({ why: 'away' }, false); ok(/Could not find your computer/.test(d.say.pop()), 'one the parent asked for does');
  d.app.calls = []; d.app.save = false; const proto = Object.getPrototypeOf(d.w.localStorage), set0 = proto.setItem; proto.setItem = () => { throw new Error('full'); }; d.go('home'); d.w.__native.onLanSynced(true, J(theirs), 'HomePC', 0, 0, false); proto.setItem = set0; ok(!d.app.calls.some(c => c.lan), 'nothing is copied for a joined record that could not be saved');

  /* ---- Arabic, and nothing unfinished in the words ---- */
  d = device(); grown(d); d.A.S.lang = 'ar'; recite(d, 'k1', '1:1', 'a'); recite(d, 'k1', '1:1', 'b'); d.A.saveNow(); d.w.Files.tell(); d.w.Media.add({ kind: 'video', ref: 'far.mp4', title: 'بذور' }); d.w.Files.changed(); card = d.w.Files.card();
  ok(/الصور والتسجيلات/.test(card) && /يناير/.test(card) && !/undefined|NaN|null/.test(card) && !/[A-Za-z]{4,}/.test(card.replace(/<[^>]*>/g, '')), 'the card reads whole in Arabic', card.replace(/<[^>]*>/g, ' '));
  ok(!d.errors.length, 'no errors on the way', d.errors.slice(0, 3));
  T.done(); process.exit(process.exitCode);
})().catch(e => { console.log('FAIL ' + e.stack); process.exit(1); });
