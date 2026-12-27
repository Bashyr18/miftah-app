/* Recordings, photos and family files, proved between the phone's own code and the computer's own code.
   It starts the computer's side of the link (windows/app/src/link.rs, as a test program with its own empty folder and its own port) and the phone's
   classes (Link.java and FamilyFiles.java, on this computer's Java), then sends real files both ways, cuts the connection, fills the disk, damages files,
   and puts an older app at either end. Nothing of this computer's own Miftah is touched. Needs cargo, java and javac: node tools/files-check.js */
const { spawn, spawnSync } = require('child_process'), fs = require('fs'), path = require('path'), os = require('os'), net = require('net'), crypto = require('crypto');
const R = path.join(__dirname, '..'), T = fs.mkdtempSync(path.join(os.tmpdir(), 'miftah-files-'));
const PC = path.join(T, 'pc'), PH = path.join(T, 'phone'), PORT = 47741, MB = 1048576;
[PC, PH].forEach(d => fs.mkdirSync(d));
let passed = 0, failed = 0;
const ok = (good, what, more) => { if (good) passed++; else { failed++; console.log('FAIL ' + what + (more === undefined ? '' : ' ' + JSON.stringify(more).slice(0, 400))); } };
const wait = ms => new Promise(r => setTimeout(r, ms));
const run = (cmd, args, opts) => { const r = spawnSync(cmd, args, Object.assign({ encoding: 'utf8', maxBuffer: 64 * MB }, opts)); if (r.status !== 0) throw new Error(cmd + ' ' + args[0] + ': ' + (r.stderr || r.error || r.stdout)); return r.stdout; };
const sha = f => { const h = crypto.createHash('sha256'), fd = fs.openSync(f, 'r'), b = Buffer.alloc(4 * MB); for (let n; (n = fs.readSync(fd, b, 0, b.length)) > 0;) h.update(b.subarray(0, n)); fs.closeSync(fd); return h.digest('hex'); };
function big(file, mb) { const fd = fs.openSync(file, 'w'), b = crypto.randomBytes(MB); for (let i = 0; i < mb; i++) { b.writeUInt32BE(i, 0); fs.writeSync(fd, b); } fs.writeSync(fd, Buffer.from('odd end')); fs.closeSync(fd); }
const put = (root, kind, name, data) => fs.writeFileSync(path.join(root, kind, name), data);
const has = (root, kind, name) => fs.existsSync(path.join(root, kind, name));
const J = JSON.stringify, W = (media, voice) => J({ media, voice });

/* the phone: one line asked, one line answered */
function phone(classes, heap) {
  const p = spawn('java', ['-Xmx' + heap + 'm', '-Dfile.encoding=UTF-8', '-cp', classes, 'com.miftah.app.Phone', PH], { stdio: ['pipe', 'pipe', 'inherit'] });
  const waiting = []; let buf = '';
  p.stdout.setEncoding('utf8'); p.stdout.on('data', d => { buf += d; for (let i; (i = buf.indexOf('\n')) >= 0;) { const l = buf.slice(0, i); buf = buf.slice(i + 1); waiting.shift()(JSON.parse(l)); } });
  return { ask: q => new Promise(r => { waiting.push(r); p.stdin.write(J(q) + '\n'); }), end: () => p.stdin.end() };
}
/* a wire that can be cut: the phone talks to it, it talks to the computer */
function wire(port, cutAfter) {
  let seen = 0; const s = net.createServer(a => { const b = net.connect(PORT, '127.0.0.1'); const end = () => { a.destroy(); b.destroy(); };
    a.on('data', d => { seen += d.length; if (cutAfter.on && seen > cutAfter.bytes) { end(); return; } b.write(d) || a.pause(); }); b.on('drain', () => a.resume());
    b.on('data', d => { a.write(d) || b.pause(); }); a.on('drain', () => b.resume()); a.on('error', end); b.on('error', end); a.on('close', end); b.on('close', end); });
  return new Promise(r => s.listen(port, '127.0.0.1', () => r({ close: () => s.close(), reset: () => { seen = 0; } })));
}

(async () => {
  const stopAll = [];
  try {
    /* ---- build the two sides from the source as it is now ---- */
    const classes = path.join(T, 'classes'); fs.mkdirSync(classes);
    const java = []; (function walk(d) { fs.readdirSync(d, { withFileTypes: true }).forEach(e => e.isDirectory() ? walk(path.join(d, e.name)) : java.push(path.join(d, e.name))); })(path.join(R, 'tools/phone'));
    ['Link.java', 'FamilyFiles.java'].forEach(f => java.push(path.join(R, 'android/src/com/miftah/app', f)));
    /* android.util.Base64 is never used: the phone's Java has its own from Android 8, the oldest this app runs on */
    run('javac', ['-nowarn', '-Xlint:-options', '-encoding', 'UTF-8', '--release', '8', '-d', classes].concat(java));
    const built = run('cargo', ['test', '--release', '--no-run', '--message-format=json'], { cwd: path.join(R, 'windows/app'), stdio: ['ignore', 'pipe', 'ignore'] });
    const exe = built.split('\n').filter(Boolean).map(l => { try { return JSON.parse(l); } catch (e) { return {}; } }).filter(m => m.executable && m.target && m.target.name === 'Miftah').pop().executable;
    const env = Object.assign({}, process.env, { MIFTAH_DATA: PC, MIFTAH_LINK_LOCAL: '1' });
    const pc = spawn(exe, ['--ignored', '--exact', 'link::tests::stand_for_the_computer', '--nocapture'], { env, stdio: 'ignore' });
    stopAll.push(() => { fs.writeFileSync(path.join(PC, 'stop.txt'), '1'); });
    for (let i = 0; i < 200 && !fs.existsSync(path.join(PC, 'code.txt')); i++) await wait(50);
    await wait(100); const [id, code] = fs.readFileSync(path.join(PC, 'code.txt'), 'utf8').split(' ');
    /* the page on the computer says what is in use */
    const live = async want => { fs.rmSync(path.join(PC, 'live-ok.txt'), { force: true }); fs.writeFileSync(path.join(PC, 'live-tmp.json'), want); fs.renameSync(path.join(PC, 'live-tmp.json'), path.join(PC, 'live-new.json')); for (let i = 0; i < 100 && !fs.existsSync(path.join(PC, 'live-ok.txt')); i++) await wait(30); };
    /* 64 MB of memory: a 230 MB video held whole would not fit */
    const ph = phone(classes, 64); stopAll.push(ph.end);

    /* ---- the limits are the same everywhere ---- */
    const L = await ph.ask({ do: 'limits' }), rs = fs.readFileSync(path.join(R, 'windows/app/src/files.rs'), 'utf8'), js = fs.readFileSync(path.join(R, 'web/js/core/files.js'), 'utf8');
    const num = (src, re) => { const m = src.match(re); return m ? Function('return ' + m[1].replace(/_/g, '').replace(/;$/, ''))() : null; };
    [['record', 'MAX_RECORD', 'record'], ['file', 'MAX_FILE', 'file'], ['files', 'MAX_FILES', 'files'], ['family', 'MAX_FAMILY', 'family'], ['aside', 'ASIDE_MS', 'aside']].forEach(([k, r, j]) => {
      const a = num(rs, new RegExp('pub const ' + r + ': \\w+ = ([\\d_ *]+);')), b = num(js, new RegExp('\\b' + j + ': ([\\d_ *]+)[,\\s}]'));
      ok(a === L[k] && b === L[k], 'the limit "' + k + '" is one number on the phone, the computer and the page', [L[k], a, b]); });

    /* ---- pairing, and a record both ways ---- */
    ok((await ph.ask({ do: 'files', want: W([], []) })).error === 'unpaired', 'nothing is sent before pairing');
    ok(/code/.test((await ph.ask({ do: 'pair', port: PORT, id, code: 'f'.repeat(32) })).error), 'a wrong code is refused');
    ok((await ph.ask({ do: 'pair', port: PORT, id, code })).name, 'the right code pairs');
    const state = J({ profiles: [{ id: 'a', name: 'يوسف "Y" \\' }], pad: 'x'.repeat(3 * MB) });
    ok((await ph.ask({ do: 'sync', state })).state === state, 'a record goes over and comes back exactly');

    /* ---- files: only what is in use, whichever way it goes ---- */
    const take = c => 'take_' + c.repeat(24) + '.m4a';
    for (const n of ['stale', 'live']) { put(PH, 'voice', 'x.tmp', 'half'); put(PH, 'voice', take(n === 'live' ? 'a' : 'b'), 'phone ' + n); put(PC, 'voice', take(n === 'live' ? 'c' : 'd'), 'pc ' + n); }
    put(PH, 'voice', 'ar_ph.m4a', 'parent on phone'); put(PC, 'voice', 'ar_pc.m4a', 'parent on pc');
    put(PC, 'media', 'mpc.png', crypto.randomBytes(65536 * 2 - 16)); put(PH, 'media', 'mempty.png', ''); put(PH, 'media', 'mold.png', 'not used any more');
    big(path.join(PH, 'media', 'mbig.mp4'), 230);
    /* the joined record is the same on both sides, so the computer already knows the names of files that are still to come */
    const JOINED = [take('a'), take('c'), 'ar_pc.m4a', 'ar_ph.m4a'];
    await live(W(['mpc.png', 'mbig.mp4', 'mempty.png'], JOINED));
    ok(!has(PC, 'voice', take('d')) && fs.readdirSync(path.join(PC, 'aside')).some(n => n.endsWith(take('d'))), 'the computer puts aside what is not in use');
    const want = W(['mbig.mp4', 'mempty.png', 'mpc.png'], [take('a'), take('c'), 'ar_ph.m4a']);
    const t0 = Date.now(), r1 = await ph.ask({ do: 'files', want });
    ok(r1.sent === 4 && r1.got === 3 && !r1.left.length, 'everything in use arrives, both ways, a 230 MB video in 64 MB of memory', r1);
    ok(sha(path.join(PC, 'media', 'mbig.mp4')) === sha(path.join(PH, 'media', 'mbig.mp4')), 'the big video is the same, byte for byte');
    ok(['mpc.png'].every(n => sha(path.join(PC, 'media', n)) === sha(path.join(PH, 'media', n))) && fs.statSync(path.join(PC, 'media', 'mempty.png')).size === 0, 'so are an exact-block picture and an empty one');
    ok(!has(PC, 'voice', take('b')) && !has(PC, 'media', 'mold.png') && !has(PH, 'voice', take('d')), 'a recording made again, or a photo removed, does not travel');
    ok(has(PH, 'voice', 'ar_pc.m4a') && has(PC, 'voice', 'ar_ph.m4a'), 'a parent’s voice travels though no record names it');
    const again = await ph.ask({ do: 'files', want }); ok(!again.sent && !again.got && !again.left.length, 'asked again, nothing is sent twice', again);
    console.log('  230 MB each way of the wire in ' + ((Date.now() - t0) / 1000).toFixed(1) + ' s');

    /* ---- cut in the middle, then carried on without joining the records again ---- */
    for (const n of ['m1.mp4', 'm2.mp4', 'm3.mp4']) big(path.join(PH, 'media', n), 3);
    big(path.join(PC, 'media', 'm4.mp4'), 3); await live(W(['mpc.png', 'mbig.mp4', 'mempty.png', 'm1.mp4', 'm2.mp4', 'm3.mp4', 'm4.mp4'], JOINED));
    const cut = { on: true, bytes: 5 * MB }, w = await wire(47751, cut); stopAll.push(w.close);
    /* the phone believes the computer lives at the wire */
    const wantAll = W(['mbig.mp4', 'mempty.png', 'mpc.png', 'm1.mp4', 'm2.mp4', 'm3.mp4', 'm4.mp4'], [take('a'), take('c'), 'ar_ph.m4a']);
    const moved = await ph.ask({ do: 'move', port: 47751 });
    ok(moved.ok, 'the test can put a wire between them', moved);
    const r2 = await ph.ask({ do: 'files', want: wantAll });
    ok(r2.left && r2.left.length >= 2 && r2.left.every(x => x.w === 'away' && /^m\d\.mp4$/.test(x.n)), 'what did not arrive is named', r2);
    const names = fs.readdirSync(path.join(PC, 'media')).concat(fs.readdirSync(path.join(PH, 'media')));
    await wait(200); ok(!fs.readdirSync(path.join(PC, 'media')).some(n => n.endsWith('.tmp')) && !fs.readdirSync(path.join(PH, 'media')).some(n => n.endsWith('.tmp')), 'no half file is left on either side', names);
    cut.on = false; const r3 = await ph.ask({ do: 'files', want: wantAll });
    ok(r3.left && !r3.left.length && r2.sent + r3.sent === 3 && r2.got + r3.got === 1, 'asked again, only the rest is sent', [r2.sent, r2.got, r3]);
    ok(['m1.mp4', 'm2.mp4', 'm3.mp4', 'm4.mp4'].every(n => sha(path.join(PC, 'media', n)) === sha(path.join(PH, 'media', n))), 'and all are whole');
    await ph.ask({ do: 'move', port: PORT });

    /* ---- refused kinds and names ---- */
    put(PH, 'media', 'mx.heic', 'x'); const r4 = await ph.ask({ do: 'files', want: W(['mx.heic'], []) });
    ok(r4.left.length === 1 && r4.left[0].w === 'kind', 'a kind the computer cannot use is named with its reason', r4);
    fs.rmSync(path.join(PH, 'media', 'mx.heic'));

    /* ---- an older phone, from the version families have now ---- */
    const oldDir = path.join(T, 'old'), oldSrc = path.join(T, 'oldsrc/com/miftah/app'); fs.mkdirSync(oldDir); fs.mkdirSync(oldSrc, { recursive: true });
    let old = spawnSync('git', ['show', 'v2.10.0:android/src/com/miftah/app/Link.java'], { cwd: R, encoding: 'utf8' });
    if (old.status !== 0) old = spawnSync('git', ['show', 'd7799b9:android/src/com/miftah/app/Link.java'], { cwd: R, encoding: 'utf8' });
    if (old.status === 0) {
      fs.writeFileSync(path.join(oldSrc, 'Link.java'), old.stdout);
      fs.mkdirSync(path.join(T, 'oldsrc/android/util'), { recursive: true });
      fs.writeFileSync(path.join(T, 'oldsrc/android/util/Base64.java'), 'package android.util; public class Base64 { public static final int DEFAULT = 0; public static byte[] decode(String s, int f) { return java.util.Base64.getDecoder().decode(s); } }');
      fs.writeFileSync(path.join(oldSrc, 'Old.java'), `package com.miftah.app; import java.io.File;
public class Old { public static void main(String[] a) throws Exception { final File r = new File(a[0]); Link l = new Link(new android.content.Context());
  l.pair("127.0.0.1", ${PORT}, a[1], a[2], "Old phone");
  Link.Result s = l.sync("{\\"profiles\\":[]}", "Old phone", new Link.Files() { public File media() { return new File(r, "media"); } public File voice() { return new File(r, "voice"); } });
  System.out.println(s.got + " " + s.sent + " " + s.state); } }`);
      run('javac', ['-nowarn', '-Xlint:-options', '-encoding', 'UTF-8', '--release', '8', '-d', oldDir].concat(java.filter(f => /org.json|android.content/.test(f)), [path.join(oldSrc, 'Link.java'), path.join(oldSrc, 'Old.java'), path.join(T, 'oldsrc/android/util/Base64.java')]));
      const OP = path.join(T, 'oldphone'); ['media', 'voice'].forEach(k => fs.mkdirSync(path.join(OP, k), { recursive: true })); put(OP, 'voice', take('e'), 'from an older phone');
      fs.writeFileSync(path.join(PC, 'new-code.txt'), '1'); for (let i = 0; i < 100 && fs.existsSync(path.join(PC, 'new-code.txt')); i++) await wait(30);
      const out = run('java', ['-cp', oldDir, 'com.miftah.app.Old', OP, id, fs.readFileSync(path.join(PC, 'code.txt'), 'utf8').split(' ')[1]]).trim();
      ok(/^\d+ 1 \{"profiles":\[\]\}$/.test(out), 'an older phone still joins', out);
      ok(fs.readFileSync(path.join(PC, 'voice', take('e')), 'utf8') === 'from an older phone' && has(OP, 'voice', take('c')) && has(OP, 'media', 'mpc.png'), 'its files arrive, and it gets those in use');
      ok(!has(OP, 'media', 'mbig.mp4') && !has(OP, 'voice', take('d')), 'it is not offered what it cannot take, nor what was removed');
    } else ok(false, 'the released version could not be read from git');

    /* ---- the computer goes away ---- */
    fs.writeFileSync(path.join(PC, 'stop.txt'), '1'); await new Promise(r => pc.on('exit', r));
    ok((await ph.ask({ do: 'files', want: wantAll })).error === 'away', 'a computer that is not there is said to be away');

    /* ---- an older computer: it lists everything it has, and answers "ok" even when it could not keep the file ---- */
    const oldPc = await olderComputer(ph, take);
    ok(oldPc.r.got === 1 && oldPc.r.sent === 1 && J(oldPc.r.left.map(x => [x.n, x.w]).sort()) === J([['mbig.mp4', 'old'], [take('f'), 'fail']].sort()), 'an older computer: proved by asking again, and what it cannot take is named', oldPc.r);
    ok(!has(PH, 'voice', take('d')) && has(PH, 'voice', 'ar_oldpc.m4a'), 'its removed recordings are not fetched, its parent’s voice is');

    /* ---- put aside, back, erased: the same on the phone ---- */
    const D = 864e5, now = 100 * D, keep = (want, at) => ph.ask({ do: 'keep', want, now: at });
    const k1 = await keep(W(['mpc.png', 'mbig.mp4'], [take('a')]), now);
    ok(k1.moved >= 5 && !has(PH, 'voice', take('b')) && !has(PH, 'media', 'mold.png') && has(PH, 'voice', 'ar_ph.m4a') && has(PH, 'voice', take('a')), 'the phone puts aside what is not in use, never a parent’s voice', k1);
    const k2 = await keep(W(['mpc.png', 'mbig.mp4'], [take('a'), take('b')]), now + 29 * D);
    ok(k2.back === 1 && k2.erased === 0 && fs.readFileSync(path.join(PH, 'voice', take('b')), 'utf8') === 'phone stale', 'an earlier record put back within thirty days finds its recording', k2);
    const k3 = await keep(W(['mpc.png', 'mbig.mp4'], [take('a'), take('b')]), now + 30 * D + 1);
    ok(k3.files === 0 && k3.erased === k1.moved - 1, 'after thirty days it is erased', k3);
    await keep(W([], [take('a')]), now); ok((await ph.ask({ do: 'erase' })).ok && !fs.readdirSync(path.join(PH, 'aside')).length, 'or at once, when the parent asks');

    /* ---- the family file: what was asked for, read back whole, and opened by the computer's own reader ---- */
    put(PH, 'media', 'mp.png', crypto.randomBytes(300000)); put(PH, 'voice', take('9'), 'removed');
    const zip = path.join(T, 'f.zip'), json = J({ profiles: [], data: {}, familyFile: 1 }), p1 = await ph.ask({ do: 'pack', to: zip, json, want: W(['mp.png'], [take('a')]) });
    ok(p1.files === 2 && p1.bytes === 300000 + 'phone live'.length, 'a family file is made and checked', p1);
    const list = run('python', ['-I', '-c', 'import sys,zipfile;z=zipfile.ZipFile(sys.argv[1]);assert z.testzip() is None;print("|".join(sorted(z.namelist())))', zip]).trim();
    ok(list === ['family.json', 'media/mp.png', 'voice/' + take('a')].join('|'), 'it holds what is in use and nothing else', list);
    const lens = { 'media/mp.png': 300000, ['voice/' + take('a')]: 10 }, whole = () => ph.ask({ do: 'whole', file: zip, json, lens: J(lens), names: Object.keys(lens).join('|') });
    ok(!(await whole()).error, 'the check passes on a good file');
    const b = fs.readFileSync(zip); b[b.length >> 1] ^= 1; fs.writeFileSync(zip, b); ok((await whole()).error === 'check', 'one changed byte is found');
    fs.writeFileSync(zip, b.subarray(0, b.length - 200)); ok((await whole()).error === 'check', 'so is a file cut short');
    const zip2 = path.join(T, 'g.zip');
    ok((await ph.ask({ do: 'pack', to: zip2, json, want: W(['gone.png'], []) })).error === 'missing' && !fs.existsSync(zip2), 'a missing file stops it, and no broken family file is left');
    const wide = phone(classes, 700); stopAll.push(wide.end);
    ok((await wide.ask({ do: 'pack', to: zip2, json: 'ع', times: 30000001, want: W([], []) })).error === 'record', 'the record is measured in bytes, not letters');

    /* ---- tidying ---- */
    fs.mkdirSync(path.join(PH, 'cache/share'), { recursive: true }); ['cache/share/Miftah-family.zip', 'cache/share/Miftah-update.apk', 'cache/family-export-1.zip'].forEach(n => fs.writeFileSync(path.join(PH, n), 'x'));
    await ph.ask({ do: 'tidy', now: Date.now() }); ok(fs.existsSync(path.join(PH, 'cache/share/Miftah-family.zip')) && has(PH, 'voice', 'x.tmp'), 'a family file just handed over is still there for the other app');
    await ph.ask({ do: 'tidy', now: Date.now() + 2 * D }); ok(!fs.existsSync(path.join(PH, 'cache/share/Miftah-family.zip')) && !fs.existsSync(path.join(PH, 'cache/family-export-1.zip')) && !has(PH, 'voice', 'x.tmp') && fs.existsSync(path.join(PH, 'cache/share/Miftah-update.apk')), 'the next day it is gone, and only it');
  } catch (e) { failed++; console.log('FAIL ' + (e.stack || e)); }
  stopAll.forEach(f => { try { f(); } catch (e) { } }); await wait(600);
  try { fs.rmSync(T, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch (e) { console.log('  left behind: ' + T); }
  console.log(passed + ' passed, ' + failed + ' failed');
  process.exit(failed ? 1 : 0);

  /* played by hand here, from the wire as v2.10 speaks it: no "v" in its greeting, "ok" as its only answer */
  async function olderComputer(ph, take) {
    const key = crypto.randomBytes(32), id = '0123456789abcdef', kept = { media: {}, voice: { [take('d')]: 'removed long ago', 'ar_oldpc.m4a': 'parent' } };
    const sub = (k, ...p) => { const m = crypto.createHmac('sha256', k); p.forEach(x => m.update(x)); return m.digest(); };
    const close = (k, plain) => { const iv = crypto.randomBytes(16), c = crypto.createCipheriv('aes-256-cbc', sub(k, 'miftah-enc'), iv), body = Buffer.concat([iv, c.update(plain), c.final()]); return Buffer.concat([body, sub(sub(k, 'miftah-mac'), body)]); };
    const open = (k, b) => { const d = crypto.createDecipheriv('aes-256-cbc', sub(k, 'miftah-enc'), b.subarray(0, 16)); return Buffer.concat([d.update(b.subarray(16, -32)), d.final()]); };
    const s = net.createServer(async c => {
      c.on('error', () => { }); const it = c[Symbol.asyncIterator](); let got = Buffer.alloc(0);
      const read = async n => { while (got.length < n) { const x = await it.next(); if (x.done) throw new Error('end'); got = Buffer.concat([got, x.value]); } const v = got.subarray(0, n); got = got.subarray(n); return v; };
      try {
        let h = Buffer.from(await read(6)); h = Buffer.concat([h, await read(h[5] + 32)]); const nonce = crypto.randomBytes(32), rq = sub(key, 'miftah-v2/request', nonce, h), rs = sub(key, 'miftah-v2/response', nonce, h);
        c.write(Buffer.concat([Buffer.from([0]), nonce, sub(rs, 'challenge')])); const n = (await read(4)).readUInt32BE(); await read(32); const plain = open(rq, await read(n));
        let a = Buffer.from('ok');
        if (h[4] === 2) a = Buffer.from(J({ id, name: 'Old', media: Object.keys(kept.media), voice: Object.keys(kept.voice) }));
        if (h[4] === 3) a = Buffer.from(kept[JSON.parse(plain).kind][JSON.parse(plain).name]);
        if (h[4] === 4) { const hl = plain.readUInt32BE(), q = JSON.parse(plain.subarray(4, 4 + hl)); if (q.name !== take('f')) kept[q.kind][q.name] = plain.subarray(4 + hl); }   /* a full disk, answered "ok" */
        const body = close(rs, a), len = Buffer.alloc(4); len.writeUInt32BE(body.length); c.end(Buffer.concat([Buffer.from([0]), len, sub(rs, 'length', len), body]));
      } catch (e) { c.destroy(); }
    });
    await new Promise(r => s.listen(47752, '127.0.0.1', r)); await ph.ask({ do: 'move', port: 47752, key: key.toString('base64'), id });
    put(PH, 'voice', take('f'), 'will not be kept');
    const r = await ph.ask({ do: 'files', want: W(['mbig.mp4', 'mpc.png'], [take('f')]) }); s.close(); return { r };
  }
})();
