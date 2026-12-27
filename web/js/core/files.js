/* The family's photos, videos, simulations and recordings, as files on this device.
   The record says which are in use. This page tells the app (FamilyFiles.java, files.rs), which puts the rest aside for thirty days and then erases it.
   A family file, and the phone and computer at home, carry only what is in use. What is missing is named, never passed over. */
(function () {
  'use strict';
  var A = window.A, C = window.C, L = A.L, T = A.T, esc = A.esc, $ = A.$;
  var Files = window.Files = {};
  /* the same limits as the phone and the computer (tools/files-check.js compares them). `part` is what one family file may hold and still open on a phone
     with an older Miftāḥ, which takes 500 MB */
  var MAX = Files.MAX = { record: 60000000, file: 1024 * 1024 * 1024, files: 5000, family: 2 * 1024 * 1024 * 1024, aside: 30 * 86400000, part: 480 * 1024 * 1024 };
  var bridge = function (f) { return !!(window.AndroidBridge && window.AndroidBridge[f]); };
  var childs = Files.childs = function (key) { return /^(take|rec)_/i.test(key); };
  var goodName = function (n) { return typeof n === 'string' && /^[^\/\\]{1,120}$/.test(n) && n.indexOf('..') < 0; };

  /* ---------- what the record uses ---------- */
  /* every photo and every child's recording, with the words a parent knows it by */
  Files.refs = function (S) {
    S = S || A.S; var out = [], seen = {};
    var add = function (kind, name, label, extra) { var k = kind + '/' + name; if (seen[k] || !goodName(name)) return; seen[k] = 1; out.push(Object.assign({ kind: kind, name: name, label: label }, extra)); };
    (S.media || []).forEach(function (m) { if (m && m.kind !== 'youtube' && m.ref) add('media', m.ref, m.title || ''); });
    (S.profiles || []).forEach(function (p) {
      Voice.recKeys(p.id, S).forEach(function (r) { add('voice', r.key + '.m4a', p.name + ' · ' + A.surahName(+r.verse.split(':')[0]) + ' ' + A.num(r.verse.split(':')[1]), { also: r.also }); });
    });
    return out;
  };
  /* chosen a moment ago and not yet in the record: a photo whose page is still open, a recitation still being written */
  var picked = {};
  Files.picked = function (ref) { picked[ref] = 1; cache = null; };
  Files.unpicked = function (ref) { delete picked[ref]; };
  function inUse(hold) {
    var o = { media: [], voice: [] };
    Files.refs().forEach(function (r) { o[r.kind].push(r.name); (r.also || []).forEach(function (k) { if (o.voice.indexOf(k + '.m4a') < 0) o.voice.push(k + '.m4a'); }); });
    Voice.keys().forEach(function (k) { if (!childs(k)) o.voice.push(k + '.m4a'); });
    if (hold) { o.media = o.media.concat(Object.keys(picked).filter(goodName)); o.voice = o.voice.concat(Voice.unfinished().map(function (k) { return k + '.m4a'; })); }
    o.media.sort(); o.voice.sort(); return o;
  }

  /* ---------- what is on this device ---------- */
  var cache = null, cacheAt = 0;
  Files.here = function () {
    if (cache && Date.now() - cacheAt < 4000) return cache;
    var o = null; if (bridge('fileList')) try { o = JSON.parse(A.N.call('fileList')); } catch (e) { }
    cache = o; cacheAt = Date.now(); return o;
  };
  Files.changed = function () { cache = null; if (window.Voice) Voice.refreshVoices(); };
  Files.has = function (kind, name) { var h = Files.here(); return !h || Object.prototype.hasOwnProperty.call(h[kind] || {}, name); };
  /* in the record, but not on this device: on the one where it was made, or still on its way */
  Files.missing = function () {
    var h = Files.here(); if (!h) return [];
    return Files.refs().filter(function (r) { return !Files.has(r.kind, r.name) && !(r.also || []).some(function (n) { return Files.has(r.kind, n + '.m4a'); }); });
  };

  /* Said after every save that changed what is in use, and once at each start. Never from a record that could not be opened, and never from an empty one:
     a family whose record was lost must find its recordings when it is put back. */
  var told = null, toldAt = 0, note = null, tellT = null;
  Files.tell = function () {
    if (!bridge('keepFiles') || A.recordHold || A.unsaved || !A.S) return null;
    if (!A.S.profiles.length && !Object.keys(A.S.deletedProfiles || {}).length) return null;
    var want = JSON.stringify(inUse(true));
    if (want === told && Date.now() - toldAt < 6 * 3600000) return note;
    var o = null; try { o = JSON.parse(A.N.call('keepFiles', want)); } catch (e) { }
    if (!o) return null;
    told = want; toldAt = Date.now(); note = o; cache = null;
    if (o.moved || o.back) Voice.refreshVoices();
    return o;
  };
  A.onKept = function () { if (!bridge('keepFiles')) return; clearTimeout(tellT); tellT = setTimeout(Files.tell, 1200); };
  Files.aside = function () { var h = Files.here(); return h && h.aside && h.aside.files ? h.aside : null; };
  Files.eraseAside = function () { var ok = A.N.call('eraseAside') === true; cache = note = told = null; return ok; };

  /* ---------- words ---------- */
  var size = Files.size = function (n) { return n >= 1048576000 ? A.num(Math.round(n / 107374182.4) / 10) + ' GB' : n >= 1048576 ? A.num(Math.round(n / 1048576)) + ' MB' : A.num(Math.max(1, Math.round(n / 1024))) + ' KB'; };
  var files = function (n) { return A.count(n, 'file', 'files', ['ملف واحد', 'ملفان', 'ملفات', 'ملفًا']); };
  var day = function (t) { return new Date(t).toLocaleDateString(A.ar() ? 'ar-u-nu-arab' : 'en', { day: 'numeric', month: 'long' }); };
  var FAILED = {
    read: ['That file could not be read.', 'تعذّرت قراءة هذا الملف.'],
    size: ['That file is too large to open on this device.', 'هذا الملف أكبر من أن يُفتح على هذا الجهاز.'],
    space: ['There is not enough free space on this device.', 'لا توجد مساحة كافية على هذا الجهاز.'],
    zip: ['That is a family file. Open it from Devices, and it joins with the record here.', 'هذا ملف عائلة. افتحه من «الأجهزة» ليندمج مع السجل هنا.'],
    kind: ['Miftāḥ cannot use that kind of file. Try a JPG or PNG photo, an MP4 video or an MP3 sound.', 'لا يستعمل مفتاح هذا النوع من الملفات. جرّب صورة JPG أو PNG، أو مقطع MP4، أو صوت MP3.'],
    big: ['That file is larger than 1 GB. Choose a shorter video.', 'هذا الملف أكبر من ١ غيغابايت. اختر مقطعًا أقصر.'],
    copy: ['That file could not be copied. Please try again.', 'تعذّر نسخ هذا الملف. حاول مجددًا.'],
    record: ['The learning record is too large for a family file.', 'سجلّ التعلّم أكبر من أن يسعه ملف العائلة.'],
    missing: ['One of the files changed while it was being copied. Please try again.', 'تغيّر أحد الملفات أثناء النسخ. حاول مجددًا.'],
    write: ['The file could not be written there. Try another place.', 'تعذّرت الكتابة في ذلك المكان. جرّب مكانًا آخر.'],
    check: ['The saved file did not read back correctly, so it was not kept. Try again, or choose another place.', 'لم يُقرأ الملف المحفوظ سليمًا فلم يُحتفظ به. حاول مجددًا أو اختر مكانًا آخر.'],
    noapp: ['There is no app on this device to do that.', 'لا يوجد تطبيق على هذا الجهاز يقوم بذلك.']
  };
  window.__native.onImportFailed = function (why) { A.toast(L(FAILED[why] || FAILED.read), 'bad'); };
  window.__native.onExporting = function () { A.toast(L(['Saving…', 'جارٍ الحفظ…']), 'busy'); };

  /* ---------- the family file ---------- */
  /* Everything in use, shared out so that each file opens on any device of the family. Every part carries the whole record, so they can be opened in any
     order, and an older Miftāḥ opens them too. */
  Files.plan = function () {
    var h = Files.here() || { media: {}, voice: {} }, all = [], big = [], parts = [], use = inUse(false);
    ['media', 'voice'].forEach(function (k) { use[k].forEach(function (n) { if (!Files.has(k, n) || !h[k]) return; var b = h[k][n]; (b > MAX.family - MAX.part ? big : all).push({ kind: k, name: n, bytes: b }); }); });
    all.sort(function (a, b) { return b.bytes - a.bytes; });
    all.forEach(function (f) {
      var p = parts.filter(function (x) { return x.bytes + f.bytes <= MAX.part && x.n < MAX.files - 100; })[0];
      if (!p) parts.push(p = { media: [], voice: [], bytes: 0, n: 0 });
      p[f.kind].push(f.name); p.bytes += f.bytes; p.n++;
    });
    if (!parts.length) parts.push({ media: [], voice: [], bytes: 0, n: 0 });
    return { parts: parts, big: big, bytes: all.reduce(function (s, f) { return s + f.bytes; }, 0) };
  };
  var going = null;   /* the family file being made: { how, parts, done:{}, now } */
  function make(i) {
    var g = going, many = g.parts.length > 1, p = g.parts[i], want = JSON.stringify({ media: p.media, voice: p.voice });
    var name = 'Miftah-family-' + A.day() + (many ? '-' + (i + 1) + 'of' + g.parts.length : '') + '.zip';
    g.now = i; Files.tell();
    if (g.how === 'share') A.N.call('shareFamily', A.Sync.stateOut(), want, name); else A.N.call('exportFamily', name, A.Sync.stateOut(), want);
  }
  Files.send = function (how) {
    cache = null; var p = Files.plan(); going = { how: how, parts: p.parts, done: {}, now: 0 };
    if (p.parts.length === 1 && !p.big.length) { make(0); return; }
    draw(p);
  };
  function draw(p) {
    var g = going, n = g.parts.length, share = g.how === 'share', open = share ? L(['Send', 'أرسل']) : L(['Save', 'احفظ']);
    A.sheet(L(['The family file, in parts', 'ملف العائلة على أجزاء']), '<div class="fl"><p>' + esc(L(['Your photos, videos and recordings come to ' + size(p.bytes) + '. That is more than some phones can open at once, so there will be ' + files(n) + '. On the other device, open them in any order.', 'يبلغ حجم الصور والمقاطع والتسجيلات ' + size(p.bytes) + '، وهو أكثر مما تفتحه بعض الهواتف دفعة واحدة، فستكون أجزاءً عددها ' + A.num(n) + '. افتحها على الجهاز الآخر بأي ترتيب.'])) + '</p><div class="lst">' +
      g.parts.map(function (x, i) { return '<div class="li fl-p" data-part="' + i + '"><span class="grow"><b>' + esc(L(['File ' + (i + 1) + ' of ' + n, 'الملف ' + A.num(i + 1) + ' من ' + A.num(n)])) + '</b><small>' + size(x.bytes) + '</small></span><button class="btn sec sm">' + esc(open) + '</button></div>'; }).join('') + '</div>' +
      (p.big.length ? '<p class="ref">' + esc(L(['Too large to send, so it stays on this device: ', 'أكبر من أن يُرسل، فيبقى على هذا الجهاز: ']) + p.big.map(function (b) { var r = Files.refs().filter(function (x) { return x.name === b.name; })[0]; return r && r.label || b.name; }).join(L([', ', '، ']))) + '</p>' : '') +
      '<button class="btn ghost wide" id="fl-rec">' + esc(L(['Only the learning record', 'سجلّ التعلّم فقط'])) + '</button><p class="ref">' + esc(L(['Without photos, videos or recordings. The other device will show which are missing.', 'بلا صور ولا مقاطع ولا تسجيلات. سيبيّن الجهاز الآخر ما ينقصه.'])) + '</p></div>', function (sh) {
      A.$$('[data-part]', sh).forEach(function (row) { $('button', row).onclick = function () { make(+row.dataset.part); }; });
      $('#fl-rec', sh).onclick = function () { A.closeSheet(); going = { how: g.how, only: 1, parts: [{ media: [], voice: [] }], done: {}, now: 0 }; make(0); };
    });
  }
  Files.exported = function (ok, info) {
    var g = going || { parts: [1], done: {}, now: 0 };
    if (!ok) { if (info.why !== 'no') A.toast(L(FAILED[info.why] || FAILED.write), 'bad'); return; }
    g.done[g.now] = 1;
    var row = $('.fl-p[data-part="' + g.now + '"]'), all = Object.keys(g.done).length === g.parts.length;
    if (row) { row.classList.add('on'); var s = $('small', row); if (s) s.textContent = info.shared ? L(['Handed to the app you chose', 'سُلّم إلى التطبيق الذي اخترته']) : L(['Saved and checked', 'حُفظ وفُحص']); }
    if (info.shared) return;   /* whether it arrives is up to the app the parent chose */
    if (all && !g.only) { A.S.lastBackup = A.now().getTime(); A.saveNow(); }
    if (g.parts.length === 1) A.toast(L(['Family file saved', 'حُفظ ملف العائلة']) + (info.files ? ' · ' + files(info.files) : ''), 'ok');
    else if (all) A.toast(L(['All ' + g.parts.length + ' files are saved', 'حُفظت الملفات كلها، وعددها ' + A.num(g.parts.length)]), 'ok');
  };

  /* ---------- the phone and the computer: the files of the joined record, one by one ---------- */
  var KEY = 'miftah.left', WHY = {
    old: ['Miftāḥ on the computer needs an update to take a file this large', 'يحتاج مفتاح على الحاسوب إلى تحديث ليستقبل ملفًا بهذا الحجم'],
    big: ['Larger than 1 GB', 'أكبر من ١ غيغابايت'], full: ['The computer is full', 'لا مساحة على الحاسوب'], space: ['This phone is full', 'لا مساحة على هذا الهاتف'],
    kind: ['The computer cannot use this kind of file', 'لا يستعمل الحاسوب هذا النوع من الملفات'], away: ['The connection was lost', 'انقطع الاتصال'], fail: ['It did not arrive whole', 'لم يصل كاملًا']
  };
  /* what did not arrive last time, kept on this device only: { t, list:[{k,n,to,w}] } */
  Files.left = function () {
    var o = null; try { o = JSON.parse(localStorage.getItem(KEY)); } catch (e) { }
    var use = {}; Files.refs().forEach(function (r) { use[r.kind + '/' + r.name] = r; });
    return (o && Array.isArray(o.list) ? o.list : []).filter(function (x) { return x && (use[x.k + '/' + x.n] || x.k === 'voice' && !childs(x.n)) && (x.to ? Files.has(x.k, x.n) : !Files.has(x.k, x.n)); })
      .map(function (x) { var r = use[x.k + '/' + x.n]; return Object.assign({ label: r && r.label || L(['A sound you recorded', 'صوت سجّلته']) }, x); });
  };
  var copying = 0;
  Files.busy = function () { return Date.now() - copying < 1800000; };
  Files.copy = function (quiet) {
    var i = A.Sync.lan(); if (!i || !i.paired || Files.busy() || !bridge('lanFiles')) return false;
    copying = Date.now(); A.N.call('lanFiles', JSON.stringify(inUse(false)), !!quiet); return true;
  };
  window.__native.onLanFile = function (done, of) {
    copying = Date.now(); var el = $('#fl-at');
    if (el && of) el.textContent = L(['Copying ', 'جارٍ النسخ ']) + A.num(Math.min(done + 1, of)) + ' / ' + A.num(of);
  };
  window.__native.onLanFiles = function (o, quiet) {
    copying = 0; Files.changed();
    if (o.why) { if (!quiet) A.toast(A.Sync.why(o.why), 'bad'); }
    else {
      try { if (o.left.length) localStorage.setItem(KEY, JSON.stringify({ t: Date.now(), list: o.left })); else localStorage.removeItem(KEY); } catch (e) { }
      var n = o.got + o.sent, left = Files.left().length;
      if (left && !quiet) A.toast((n ? files(n) + ' ' + L(['copied. ', 'نُسخت. ']) : '') + L([files(left) + (left === 1 ? ' is' : ' are') + ' still to come.', 'بقي ' + files(left) + '.']), 'hint');
      else if (n) A.toast(L(['Copied ', 'نُسخ ']) + files(n), 'ok');
    }
    refresh();
  };
  function refresh() { if (/^(parent|desk\/)/.test(A.route()) && !$('[role="dialog"][aria-modal="true"]:not([inert])') && !(document.activeElement && document.activeElement.matches('input, textarea, select'))) A.rerender(); }
  Files.refresh = refresh;

  /* ---------- the card: what is missing, what is still to be copied, what is put aside ---------- */
  function named(list, sub) {
    return '<ul class="fl-l">' + list.slice(0, 6).map(function (x) { var s = sub && sub(x); return '<li><b dir="auto">' + esc(x.label || L(['Untitled', 'بلا عنوان'])) + '</b>' + (s ? '<small>' + esc(s) + '</small>' : '') + '</li>'; }).join('') + '</ul>' +
      (list.length > 6 ? '<p class="ref">' + esc(L(['and ' + (list.length - 6) + ' more', 'و' + A.num(list.length - 6) + ' غيرها'])) + '</p>' : '');
  }
  Files.card = function (brief) {
    if (!bridge('fileList')) return '';
    var miss = Files.missing(), left = Files.left().filter(function (x) { return x.to; }), aside = Files.aside(), lan = A.Sync.lan(), can = !!(lan && lan.paired), why = {}, h = '';
    try { (JSON.parse(localStorage.getItem(KEY)) || { list: [] }).list.forEach(function (x) { why[x.k + '/' + x.n] = x.w; }); } catch (e) { }
    var reason = function (w) { return WHY[w] && w !== 'away' ? L(WHY[w]) : ''; };
    if (miss.length) h += '<p>' + esc(L([(miss.length === 1 ? 'One item is' : miss.length + ' items are') + ' not on this device yet.', 'لم يصل إلى هذا الجهاز بعد: ' + A.count(miss.length, '', '', ['عنصر واحد', 'عنصران', 'عناصر', 'عنصرًا']) + '.'])) + '</p>' + named(miss, function (r) { return reason(why[r.kind + '/' + r.name]); }) +
      (can ? '' : '<p class="ref">' + esc(window.MIFTAH_DESKTOP ? L(['They come over when Miftāḥ is opened on the phone at home.', 'تصل حين يُفتح مفتاح على الهاتف في البيت.']) : L(['They are on the device where they were made. Send its family file here to bring them over.', 'هي على الجهاز الذي صُنعت عليه. أرسل ملف العائلة منه إلى هنا لتصل.'])) + '</p>');
    if (left.length) h += '<p>' + esc(L([(left.length === 1 ? 'One item is' : left.length + ' items are') + ' still to be copied to the computer.', 'لم يُنسخ إلى الحاسوب بعد: ' + A.count(left.length, '', '', ['عنصر واحد', 'عنصران', 'عناصر', 'عنصرًا']) + '.'])) + '</p>' + named(left, function (x) { return reason(x.w); });
    if (h && can) h += '<button class="btn sec sm" id="fl-now">' + esc(L(['Copy them now', 'انسخها الآن'])) + '</button><p class="ref" id="fl-at" aria-live="polite"></p>';
    if (aside && !brief) h += '<p' + (h ? ' class="fl-as"' : '') + '>' + esc(L([(aside.files === 1 ? 'One removed or replaced recording or photo is' : aside.files + ' removed or replaced recordings and photos are') + ' kept on this device until ' + day(aside.first + MAX.aside) + ', in case you need ' + (aside.files === 1 ? 'it' : 'them') + ' back. ' + (aside.files === 1 ? 'It is' : 'They are') + ' never sent anywhere.', 'تسجيلات أو صور حُذفت أو استُبدلت، وعددها ' + A.num(aside.files) + ': تبقى على هذا الجهاز حتى ' + day(aside.first + MAX.aside) + ' لعلك تحتاج إليها، ولا تُرسل إلى أي مكان.'])) + '</p><button class="btn ghost sm" id="fl-erase">' + esc(L(['Erase now', 'امحها الآن'])) + '</button>';
    return h ? '<div class="card fl" id="fl-card"><h3>' + esc(L(['Photos and recordings', 'الصور والتسجيلات'])) + '</h3>' + h + '</div>' : '';
  };
  Files.bind = function (v) {
    var n = $('#fl-now', v); if (n) n.onclick = function () { if (Files.copy(false)) { n.disabled = true; $('#fl-at', v).textContent = L(['Looking for your computer…', 'يبحث عن حاسوبك…']); } };
    var e = $('#fl-erase', v); if (e) e.onclick = function () { eraser(e, function () { A.rerender(); }); };
  };
  function eraser(b, then) {
    if (b.dataset.arm !== '1') { b.dataset.arm = '1'; b.textContent = L(['Tap again to erase for good', 'انقر مجددًا للمحو نهائيًا']); return; }
    Files.tell(); var ok = Files.eraseAside(); A.toast(ok ? L(['Erased from this device', 'مُحيت من هذا الجهاز']) : L(['Some could not be erased. Please try again.', 'تعذّر محو بعضها. حاول مجددًا.']), ok ? 'ok' : 'bad'); then();
  }
  /* a child was removed: what happens to their voice is said there and then */
  Files.afterRemoval = function (name) {
    var before = Files.aside(); told = null; Files.tell(); var a = Files.aside(), n = a ? a.files - (before ? before.files : 0) : 0;
    if (n <= 0) return false;
    A.sheet(L([name + ' was removed', 'أُزيل ' + name]), '<div class="fl"><p>' + esc(L([(n === 1 ? 'Their recording is' : 'Their ' + n + ' recordings are') + ' put aside on this device until ' + day(A.now().getTime() + MAX.aside) + ', in case this was a mistake, and then erased. Nothing of theirs is sent to another device any more.', 'وُضعت التسجيلات (' + A.num(n) + ') جانبًا على هذا الجهاز حتى ' + day(A.now().getTime() + MAX.aside) + '، فقد يكون الحذف خطأً، ثم تُمحى. ولم تعد تُرسل إلى أي جهاز.'])) + '</p><p class="ref">' + esc(L(['Family files you saved earlier still hold their own copies. Another device removes its copies the next time it joins with this one.', 'ملفات العائلة التي حفظتها من قبل تبقى فيها نسخها. ويزيل الجهاز الآخر نسخه عند دمجه التالي مع هذا الجهاز.'])) + '</p><div class="fl-b"><button class="btn sec" id="fl-ok">' + esc(L(['Keep until then', 'احتفظ بها حتى ذلك الحين'])) + '</button><button class="btn ghost" id="fl-gone">' + esc(before ? L(['Erase all ' + a.files + ' put aside', 'امحُ كل ما وُضع جانبًا (' + A.num(a.files) + ')']) : L(['Erase now', 'امحها الآن'])) + '</button></div></div>', function (sh) {
      $('#fl-ok', sh).onclick = A.closeSheet; $('#fl-gone', sh).onclick = function () { eraser(this, A.closeSheet); };
    });
    return true;
  };

  setTimeout(Files.tell, 3000);
})();
