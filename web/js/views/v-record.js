/* What a family sees when their record is in trouble: a page when nothing safe could be opened, a card for the parent when a damaged copy was set aside,
   and a bar for as long as something is not saved. The deciding is done in core/record.js and core/core.js. */
(function () {
  'use strict';
  var A = window.A, L = A.L, esc = A.esc, $ = A.$;
  var when = function (t) { return new Date(t).toLocaleDateString(A.ar() ? 'ar-u-nu-arab' : 'en', { weekday: 'long', day: 'numeric', month: 'long' }); };
  function out(name, text) {
    if (A.N.has()) { A.N.call('exportFile', name, text); return; }
    var u = URL.createObjectURL(new Blob([text], { type: 'application/json' })), a = document.createElement('a'); a.href = u; a.download = name; a.click(); setTimeout(function () { URL.revokeObjectURL(u); }, 60000);
  }
  function damagedText() { var t = A.damaged; if (!t && A.N.has()) t = A.N.call('loadDamaged'); if (!t) { try { t = localStorage.getItem('miftah.v1.damaged'); } catch (e) { } } return t || ''; }

  /* ---------- nothing may be saved until someone has chosen ---------- */
  A.V.recover = function () {
    var why = A.recordHold; if (!why) return { redirect: 'home' };
    var say = {
      lost: [['Miftāḥ could not read your family’s record', 'تعذّرت على مفتاح قراءة سجل أسرتك'], ['The file on this device is damaged, and no earlier copy could be read. Nothing has been deleted or replaced. If you have a backup file, or a family file from your other device, open it here.', 'الملف على هذا الجهاز تالف، ولم تُقرأ نسخة أقدم منه. لم يُحذف شيء ولم يُستبدل. إن كان لديك ملف نسخة احتياطية، أو ملف الأسرة من جهازك الآخر، فافتحه هنا.']],
      newer: [['This record was made by a newer Miftāḥ', 'هذا السجل من إصدار أحدث من مفتاح'], ['Update the app on this device, then open it again. Your record is safe, and nothing has been changed.', 'حدّث التطبيق على هذا الجهاز ثم افتحه من جديد. سجلك محفوظ ولم يتغيّر فيه شيء.']],
      aside: [['There is no room to keep a damaged copy', 'لا توجد مساحة لحفظ النسخة التالفة'], ['Part of your record was damaged. Miftāḥ has a good copy to use, but first wants to put the damaged one aside in case it is needed. Free some space and try again, or save it somewhere else.', 'تلف جزء من سجلك. لدى مفتاح نسخة سليمة، لكنه يريد أولًا أن يضع التالفة جانبًا فقد تحتاج إليها. أفرغ بعض المساحة ثم أعد المحاولة، أو احفظها في مكان آخر.']]
    }[why];
    var row = function (id, cls, t) { return '<button class="btn ' + cls + ' wide" id="' + id + '">' + esc(L(t)) + '</button>'; };
    return {
      bare: true, cls: 'rcv',
      html: '<main class="rcv-in"><div class="rcv-door">' + (A.woodHead ? A.woodHead() : '') + '</div><h1>' + esc(L(say[0])) + '</h1><p>' + esc(L(say[1])) + '</p><div class="rcv-acts">' +
        (why === 'lost' ? row('rc-open', 'pri', ['Open a backup file', 'افتح ملف نسخة احتياطية']) : row('rc-again', 'pri', ['Try again', 'أعد المحاولة'])) +
        (damagedText() ? row('rc-save', 'sec', why === 'newer' ? ['Save a copy of the record', 'احفظ نسخة من السجل'] : ['Save the damaged copy', 'احفظ النسخة التالفة']) : '') +
        (why === 'lost' ? row('rc-new', 'ghost', ['Start a new record', 'ابدأ سجلًا جديدًا']) : why === 'aside' ? row('rc-go', 'ghost', ['Carry on without keeping it', 'تابع دون الاحتفاظ بها']) : '') + '</div></main>',
      mount: function (v) {
        var on = function (id, f) { var b = $('#' + id, v); if (b) b.onclick = f; };
        on('rc-again', function () { location.reload(); });
        on('rc-save', function () { out('miftah-' + (why === 'newer' ? 'record' : 'damaged') + '-' + A.day() + '.json', damagedText()); });
        on('rc-open', function () {
          A.askGrown(function () {
            A.__syncIn = false;
            if (A.N.has()) { A.N.call('importFile', 'restore'); return; }
            var f = document.createElement('input'); f.type = 'file'; f.accept = 'application/json';
            f.onchange = function () { var r = new FileReader(); r.onload = function () { window.__native.onImport(r.result); }; r.readAsText(f.files[0]); }; f.click();
          });
        });
        var twice = function (b, t, f) { if (b.dataset.arm !== '1') { b.dataset.arm = '1'; b.textContent = L(t); return; } f(); };
        on('rc-new', function () { twice(this, ['Tap again to start with an empty record', 'انقر مجددًا للبدء بسجل فارغ'], function () { A.recordHold = null; A.saveNow(); A.go('welcome', { replace: true }); }); });
        on('rc-go', function () { twice(this, ['Tap again to carry on', 'انقر مجددًا للمتابعة'], function () { A.recordHold = null; A.saveNow(); A.go('home', { replace: true }); }); });
      }
    };
  };

  /* ---------- for the parent, on the family page, until they have read it ---------- */
  A.recordCard = function () {
    var n = A.S.recordNote; if (!n || typeof n !== 'object') return '';
    var d = n.at ? when(n.at) : '';
    var t = n.k === 'older' ? L(['The latest copy could not be read, so Miftāḥ opened the one saved before it' + (d ? ', from ' + d : '') + '. The last few minutes of work may be missing.', 'تعذّرت قراءة أحدث نسخة، ففتح مفتاح النسخة التي قبلها' + (d ? '، وتاريخها ' + d : '') + '. قد ينقص عمل الدقائق الأخيرة.'])
      : n.k === 'joined' ? L(['Some of it could not be read. Miftāḥ filled the gaps from the daily copy' + (d ? ' of ' + d : '') + '.', 'تعذّرت قراءة جزء منه، فأكمله مفتاح من النسخة اليومية' + (d ? '، وتاريخها ' + d : '') + '.'])
      : n.k === 'spare' ? L(['It could not be read, so Miftāḥ opened the daily copy' + (d ? ' of ' + d : '') + '. Work done after that is missing.', 'تعذّرت قراءته، ففتح مفتاح النسخة اليومية' + (d ? '، وتاريخها ' + d : '') + '. ينقص ما أُنجز بعدها.'])
      : L(['Some of it could not be read and has been left out. Please check each child’s name and progress.', 'تعذّرت قراءة جزء منه فتُرك. راجع اسم كل طفل وتقدّمه.']);
    return '<section class="rcv-card" role="note"><h2>' + esc(L(['Part of the family’s record was damaged', 'تلف جزء من سجل الأسرة'])) + '</h2><p>' + esc(t) + ' ' + esc(L(['The damaged copy has been kept.', 'وحُفظت النسخة التالفة.'])) + '</p><div class="rcv-row"><button class="btn sec sm" data-a="rcv-save">' + esc(L(['Save the damaged copy', 'احفظ النسخة التالفة'])) + '</button><button class="btn ghost sm" data-a="rcv-ok">' + esc(L(['I have read this', 'قرأت هذا'])) + '</button></div></section>';
  };
  A.acts['rcv-save'] = function () { var t = damagedText(); if (t) out('miftah-damaged-' + A.day() + '.json', t); else A.toast(L(['The damaged copy is no longer on this device', 'لم تعد النسخة التالفة على هذا الجهاز']), 'bad'); };
  A.acts['rcv-ok'] = function () { if (!A.grownOpen()) return; delete A.S.recordNote; A.saveNow(); A.rerender(); };

  /* ---------- not saved: said once, and shown until it is ---------- */
  A.onSaved = function (ok) {
    var bar = $('#unsaved'); if (bar) bar.remove();
    document.body.classList.toggle('has-unsaved', !ok);
    if (ok) return;
    bar = document.createElement('div'); bar.id = 'unsaved'; bar.setAttribute('role', 'alert');
    bar.innerHTML = '<p><b>' + esc(L(['Not saved yet.', 'لم يُحفظ بعد.'])) + '</b> ' + esc(L(['Keep Miftāḥ open and free up some space on this device.', 'أبقِ مفتاح مفتوحًا وأفرغ بعض المساحة على هذا الجهاز.'])) + '</p><button class="btn sm pri" data-a="uns-again">' + esc(L(['Try again', 'أعد المحاولة'])) + '</button><button class="btn sm ghost" data-a="uns-copy">' + esc(L(['Save a copy', 'احفظ نسخة'])) + '</button>';
    document.body.appendChild(bar);
  };
  A.acts['uns-again'] = function (b) { b.disabled = true; A.saveNow(function (ok) { b.disabled = false; A.toast(ok ? A.T('Saved') : L(['Still not saved', 'لم يُحفظ بعد']), ok ? 'ok' : 'bad'); }); };
  A.acts['uns-copy'] = function () { A.askGrown(function () { out('miftah-backup-' + A.day() + '.json', JSON.stringify(A.Sync.recordOut())); }); };
})();
