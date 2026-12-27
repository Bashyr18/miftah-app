/* Plain facts for a grown-up: what works without the internet, what each year really covers, and where information goes.
   Everything here is read from the app as it is (the recordings on this device, the lessons in the curriculum), so it cannot promise more than there is. */
(function () {
  'use strict';
  var A = window.A, L = A.L, T = A.T, esc = A.esc, C = window.C, $ = A.$, N = function (n) { return A.num(n); };
  var Plain = A.Plain = {};
  function head(title, sub) { return '<div class="ph h-gold">' + A.woodHead() + '<a class="backp" href="#/parent/settings" aria-label="' + esc(T('Settings')) + '">' + A.icon('back', 18) + '</a><h1>' + esc(L(title)) + '</h1></div><p class="page-intro">' + esc(L(sub)) + '</p>'; }
  function row(state, icon, title, text, act) {
    var word = { on: ['On this device', 'على هذا الجهاز'], part: ['Partly here', 'بعضه هنا'], net: ['Needs internet', 'يحتاج إنترنت'] }[state];
    return '<li class="pf-r ' + state + '"><span class="pf-i">' + A.icon(icon, 24) + '</span><span class="grow"><b>' + esc(L(title)) + '</b><small>' + esc(L(text)) + '</small>' + (act || '') + '</span><span class="pf-s">' + A.icon(state === 'on' ? 'check' : state === 'net' ? 'globe' : 'download', 16) + esc(L(word)) + '</span></li>';
  }

  /* ---------- without the internet ---------- */
  /* the sūrahs the children are on now, and how much of each is kept here */
  Plain.surahs = function () {
    var stats = A.N.has() && Voice.stats ? Voice.stats() : {}, seen = {}, out = [];
    A.S.profiles.forEach(function (p) {
      if ((p.off || {}).quran || !window.QURAN || !window.QURAN.order) return;
      var h = Hifz.state(p.id), s = window.QURAN.order[h.i]; if (!s || !window.QURAN.q[s]) return;
      if (seen[s]) { seen[s].who.push(p.name); return; }
      out.push(seen[s] = { s: s, who: [p.name], cov: Voice.surahCoverage(s, stats) });
    });
    return out;
  };
  Plain.todo = function () { return Plain.surahs().filter(function (x) { return x.cov.state !== 'bundled' && x.cov.state !== 'saved'; }); };
  function offline() {
    var list = Plain.surahs(), todo = Plain.todo(), app = A.N.has(), arabic = Voice.deviceHas && Voice.deviceHas('ar');
    var top = todo.length && app ? '<div class="card pf-top"><h3>' + esc(L([todo.length === 1 ? '1 sūrah to download before you go offline' : todo.length + ' sūrahs to download before you go offline', 'قبل انقطاع الإنترنت: ' + A.arCount(todo.length, ['سورة واحدة للتنزيل', 'سورتان للتنزيل', 'سور للتنزيل', 'سورة للتنزيل'])])) + '</h3><p>' + esc(L(['Do this once while you are connected. After that the recordings stay on this device.', 'نزّلها مرة واحدة وأنت متصل، ثم تبقى التسجيلات على هذا الجهاز.'])) + '</p><button class="btn pri" id="pf-get">' + A.icon('download', 18) + '<span>' + esc(L(['Download now', 'نزّلها الآن'])) + '</span></button><p class="pf-prog" id="qa-prog" role="status" aria-live="polite" hidden></p></div>'
      : '<div class="card pf-top ok"><h3>' + A.icon('check', 20) + esc(L(app ? ['Ready to use without the internet', 'جاهز للعمل دون إنترنت'] : ['Lessons are ready without the internet', 'الدروس جاهزة دون إنترنت'])) + '</h3><p>' + esc(L(app ? ['Everything your children need for their lessons now is on this device.', 'كل ما يحتاجه أولادك الآن لدروسهم موجود على هذا الجهاز.'] : ['This copy runs in a web browser, which plays most Qurʾān recordings over the internet. The Android and Windows apps can keep them.', 'تعمل هذه النسخة في متصفح، وهو يشغّل معظم تلاوات القرآن عبر الإنترنت. أما تطبيقا أندرويد وويندوز فيحفظانها.'])) + '</p></div>';
    var suras = list.map(function (x) {
      var c = x.cov, ready = c.state === 'bundled' || c.state === 'saved', st = ready ? 'on' : c.state === 'online' ? 'net' : 'part', nm = A.surahName(x.s), who = x.who.join(A.ar() ? '، ' : ', ');
      return row(st, 'play', ['Sūrat ' + nm + ', for ' + who, 'سورة ' + nm + '، لـ' + who], ready ? ['Verses and single words both play.', 'الآيات والكلمات المفردة كلها مسموعة.'] : ['Verses here: ' + c.verses + ' of ' + c.totalVerses + '. Single words: ' + c.words + ' of ' + c.totalWords + '.', 'الآيات الموجودة: ' + N(c.verses) + ' من ' + N(c.totalVerses) + '. والكلمات المفردة: ' + N(c.words) + ' من ' + N(c.totalWords) + '.']);
    }).join('');
    return {
      html: head(['Without the internet', 'دون إنترنت'], ['What is already on this device, and what to download first.', 'ما هو موجود على هذا الجهاز، وما يحسن تنزيله أولًا.']) + '<div class="wrap pf" style="margin-top:14px">' + top +
        '<div class="card card-wide"><ul class="pf-l">' +
        row('on', 'book', ['Lessons, reviews and year papers', 'الدروس والمراجعات واختبارات السنوات'], ['Every subject and every year.', 'كل المواد وكل السنوات.']) +
        row('on', 'pen', ['Workbook, worksheets and The Lab', 'الدفتر وأوراق العمل والمختبر'], ['Printing needs only your printer.', 'ولا تحتاج الطباعة إلا إلى طابعتك.']) +
        row('on', 'rooms', ['The Qurʾān’s text and the duʿāʾ recordings', 'نص القرآن وتسجيلات الأدعية'], ['All 114 sūrahs to read.', 'السور كلها للقراءة: ١١٤ سورة.']) +
        row('on', 'speak', ['Al-Fātiḥah and Juzʾ ʿAmma, recited by al-Ḥuṣarī', 'الفاتحة وجزء عمّ بصوت الحصري'], ['Whole verses. Hearing one word at a time is a separate download.', 'الآيات كاملة. أما سماع كل كلمة وحدها فتنزيل مستقل.']) + suras +
        row(arabic ? 'on' : 'part', 'mic', ['Arabic letter names and sounds', 'أسماء الحروف وأصواتها'], arabic ? ['Your own recordings come first. This device also has an Arabic voice for the rest.', 'تسجيلاتك أولًا، وفي هذا الجهاز صوت عربي لما سواها.'] : ['We found no Arabic voice on this device. You can record the letters yourself, or add an Arabic voice in the device’s settings.', 'لم نجد صوتًا عربيًا في هذا الجهاز. سجّل الحروف بصوتك، أو أضف صوتًا عربيًا من إعدادات الجهاز.'], arabic ? '' : '<a class="gu-link" href="#/parent/voices">' + esc(L(['Record the letters', 'سجّل الحروف'])) + A.icon('next', 16) + '</a>') +
        row('net', 'video', ['YouTube videos', 'مقاطع يوتيوب'], ['Only the ones you add. Videos saved from your own device play without it.', 'ما تضيفه أنت فقط. والمقاطع المحفوظة من جهازك تعمل دونه.']) +
        '</ul></div></div>',
      mount: function (v) {
        var b = $('#pf-get', v), off = null; if (!b) return;
        b.onclick = function () {
          b.disabled = true; var n = Voice.keepMany(Plain.todo().map(function (x) { return x.s; })), p = $('#qa-prog', v); p.hidden = false; p.textContent = L(n ? ['Downloading…', 'جارٍ التنزيل…'] : ['The download could not start.', 'تعذّر بدء التنزيل.']); if (!n) b.disabled = false;
        };
        if (Voice.onKeep) off = Voice.onKeep(function (done, total) { if (done >= total && v.isConnected) setTimeout(function () { if (v.isConnected) A.rerender(); }, 1200); });
        this.unmount = function () { if (off) off(); };
      }
    };
  }

  /* ---------- what each year covers ---------- */
  Plain.year = function (y) {
    var rooms = [], all = 0, away = {};
    Object.keys(C.missions).forEach(function (k) { if (C.missions[k].skill) away[C.missions[k].skill] = 1; });
    C.order.forEach(function (r) {
      var units = C.rooms[r].units.filter(function (u) { return u.y === y && u.skills.length; }), n = 0, m = 0; if (!units.length) return;
      units.forEach(function (u) { n += u.skills.length; u.skills.forEach(function (s) { if (away[s.id]) m++; }); }); all += n;
      rooms.push({ r: r, units: units, n: n, away: m });
    });
    return { rooms: rooms, n: all };
  };
  var HELP = [
    [2, ['A grown-up sits beside them for most of it. Reading, handwriting and anything with water, heat or scissors need you.', 'يجلس كبير بجانبه معظم الوقت. والقراءة والكتابة وكل ما فيه ماء أو حرارة أو مقص يحتاج إليك.']],
    [7, ['They can follow the daily plan alone. Stay near for practical work, listen to their Qurʾān, and look at their written pages.', 'يتبع خطة اليوم وحده. ابقَ قريبًا وقت العمل اليدوي، واستمع إلى تلاوته، واطّلع على صفحاته المكتوبة.']],
    [10, ['They run their own day. They still need someone to read long writing, watch experiments, and talk ideas through.', 'يدير يومه بنفسه، ويبقى محتاجًا إلى من يقرأ كتاباته ويشرف على التجارب ويناقشه في الأفكار.']],
    [14, ['Mostly independent. For public exams, plan the official syllabus, past papers and coursework with a teacher.', 'يعتمد على نفسه غالبًا. وللاختبارات الرسمية رتّب مع معلّم المقرر المعتمد والاختبارات السابقة والأعمال المطلوبة.']]
  ];
  function years(at) {
    var kid = A.P(), y = Math.max(1, Math.min(14, +at || (kid ? Flow.yearOf(kid) : 1) || 1)), Y = Plain.year(y), help = HELP.filter(function (h) { return y <= h[0]; })[0][1];
    var less = function (n) { return L([n === 1 ? '1 lesson' : n + ' lessons', A.arCount(n, ['درس واحد', 'درسان', 'دروس', 'درسًا'])]); };
    return {
      html: head(['What each year covers', 'ماذا تغطي كل سنة'], ['The real list, so you can see what is here and what to add from elsewhere.', 'القائمة كما هي، لترى ما هو موجود وما تضيفه من مصادر أخرى.']) + '<div class="wrap pf" style="margin-top:14px"><nav class="segs pf-y" aria-label="' + esc(L(['Year', 'السنة'])) + '">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map(function (n) { return '<a class="seg' + (n === y ? ' on' : '') + '"' + (n === y ? ' aria-current="page"' : '') + ' href="#/parent/years/' + n + '" aria-label="' + esc(L(C.yearName(n))) + '">' + N(n) + '</a>'; }).join('') + '</nav>' +
        '<div class="card pf-sum"><h2>' + esc(L(C.yearName(y))) + '</h2><p>' + esc(L([less(Y.n) + ' in ' + Y.rooms.length + ' subjects.', less(Y.n) + ' في ' + A.arCount(Y.rooms.length, ['مادة واحدة', 'مادتين', 'مواد', 'مادة']) + '.'])) + ' ' + esc(L(['Each lesson is short, so this is the taught core of a year and not the whole of it. Reading, practice, play and real projects matter as much, and need time of their own.', 'الدروس قصيرة، فهذا أساس السنة لا كلّها. والقراءة والتدريب واللعب والمشاريع الحقيقية لا تقل أهمية، ولها وقتها.'])) + '</p></div>' +
        '<div class="card pf-q"><h3>' + esc(L(['How much help they need', 'كم يحتاج من مساعدتك'])) + '</h3><p>' + esc(L(help)) + '</p></div>' +
        '<div class="card pf-q"><h3>' + esc(L(['What the results mean', 'ماذا تعني النتائج'])) + '</h3><p>' + esc(L(['A key shows they answered this lesson’s questions without help. A year paper is Miftāḥ’s own practice test. Neither is an official exam or a school report, and neither can judge speaking, handwriting, experiments or long writing. A person has to.', 'يعني المفتاح أنه أجاب عن أسئلة الدرس دون مساعدة، واختبار السنة تدريب من إعداد مفتاح. وليس أي منهما اختبارًا رسميًا ولا شهادة مدرسية، ولا يحكمان على الكلام والخط والتجارب والكتابة الطويلة، فهذه يقدّرها إنسان.'])) + '</p></div>' +
        '<section class="card-wide pf-subs">' + Y.rooms.map(function (x) {
          return '<details class="pf-sub h-' + C.rooms[x.r].hue + '"><summary><b>' + esc(L(C.rooms[x.r].name)) + '</b><span>' + esc(less(x.n)) + '</span></summary>' + (x.away ? '<p>' + esc(L([x.away === 1 ? '1 of them has a task away from the screen.' : x.away + ' of them have a task away from the screen.', 'منها ' + A.arCount(x.away, ['درس واحد له', 'درسان لهما', 'دروس لها', 'درسًا لها']) + ' عمل بعيد عن الشاشة.'])) + '</p>' : '') + '<ul>' + x.units.map(function (u) { return '<li><b>' + esc(L(u.title)) + '</b><small>' + u.skills.map(function (s) { return esc(L(s.title)); }).join(' · ') + '</small></li>'; }).join('') + '</ul></details>';
        }).join('') + '</section></div>'
    };
  }

  /* ---------- where information goes ---------- */
  Plain.privacy = function () {
    var desk = !!window.MIFTAH_DESKTOP, own = window.Upd && Upd.can();
    var out = [
      ['lock', ['What stays with you', 'ما يبقى عندكم'], [['Names, birth months, lessons, marks, workbook pages, recordings and photos are kept on this device. There is no account, no advertising and no tracking, and nothing is sent to us.', 'الأسماء وأشهر الميلاد والدروس والدرجات وصفحات الدفتر والتسجيلات والصور كلها على هذا الجهاز. لا حساب ولا إعلانات ولا تتبّع، ولا يُرسل إلينا شيء.']]],
      ['globe', ['When Miftāḥ uses the internet', 'متى يستعمل مفتاح الإنترنت'], [
        ['Qurʾān recordings: fetched from everyayah.com and quran.com for the sūrah being learned and the one after it, then kept. Opening the Qurʾān room or a memorising session can start this by itself.', 'تلاوات القرآن: تُجلب من everyayah.com وquran.com للسورة التي تُحفظ الآن والتي تليها، ثم تبقى. وقد يبدأ ذلك تلقائيًا عند فتح غرفة القرآن أو جلسة الحفظ.'],
        ['Videos: only the YouTube videos you add, in YouTube’s privacy-enhanced player. YouTube’s own policy applies while one plays.', 'المقاطع: مقاطع يوتيوب التي تضيفها أنت فقط، في مشغّله المعزّز للخصوصية، وتسري سياسة يوتيوب وقت التشغيل.'],
        ['Pages you import: a simulation you add yourself may load its parts from a few public code and font libraries. The ones that come with Miftāḥ load nothing.', 'الصفحات التي تستوردها: قد تجلب محاكاة أضفتها بنفسك أجزاءها من مكتبات برمجية وخطوط عامة. أما ما يأتي مع مفتاح فلا يجلب شيئًا.'],
        ['Links you open: sources and credits open in your browser.', 'الروابط التي تفتحها: تُفتح المصادر والشكر في متصفحك.']
      ].concat(own ? [['Updates: GitHub is asked for the newest version when you press Check, or once a week if you turn that on. It is off until you do.', 'التحديثات: يُسأل GitHub عن أحدث إصدار حين تطلب، أو مرة في الأسبوع إن فعّلت ذلك، وهو متوقف حتى تفعّله.']] : [])
        .concat([['Those sites see an ordinary request, including your internet address. They are told nothing about your family.', 'ترى تلك المواقع طلبًا عاديًا وفيه عنوان اتصالك، ولا تُخبر بشيء عن أسرتك.']])],
      ['swap', ['Between your own devices', 'بين أجهزتكم'], [['A paired phone and computer pass the record directly over your home Wi-Fi. It does not go through us or the internet. Pairing is off until you set it up, and you can end it in Devices.', 'ينتقل السجل بين الهاتف والحاسوب المقترنين مباشرة عبر شبكة البيت، ولا يمرّ بنا ولا بالإنترنت. والاقتران متوقف حتى تعدّه، وتنهيه من صفحة الأجهزة.'], ['A family file goes only where you send it. Anyone who has the file can read it, so share it with care.', 'ملف الأسرة يذهب حيث ترسله أنت فقط، ومن يملكه يستطيع قراءته، فانتبه لمن ترسله.']]],
      ['note', ['Backups', 'النسخ الاحتياطي'], desk ? [['A copy is kept on this computer each day. If the folder is inside a cloud drive you use, that service copies it too.', 'تُحفظ نسخة كل يوم على هذا الحاسوب. وإن كان المجلد داخل خدمة سحابية تستعملها فستنسخه أيضًا.']] :
        [['If Android’s own backup is on, it may save the learning record and settings to your Google account. Recordings, photos, downloaded audio and pairing keys are left out. You can turn this off in the phone’s settings, under Backup.', 'إن كان النسخ الاحتياطي في أندرويد مفعّلًا فقد يحفظ سجل التعلّم والإعدادات في حسابك لدى Google، دون التسجيلات والصور والتلاوات المنزّلة ومفاتيح الاقتران. وتوقفه من إعدادات الهاتف في قسم النسخ الاحتياطي.']]],
      ['mic', ['The microphone', 'الميكروفون'], [['It is used only while you record your voice or a child records a recitation, and only after the device asks you. Recordings you remove are put aside for thirty days in case it was a mistake, then erased. Settings can erase them at once.', 'لا يُستعمل إلا وأنت تسجّل صوتك أو يسجّل الطفل تلاوته، وبعد أن يستأذنك الجهاز. وما تحذفه من تسجيلات يُحفظ جانبًا ثلاثين يومًا تحسّبًا للخطأ ثم يُمحى، ويمكنك محوه فورًا من الإعدادات.']]]
    ];
    return out;
  };
  function privacy() {
    return { html: head(['Privacy', 'الخصوصية'], ['Where your family’s information is, and every time the app goes online.', 'أين معلومات أسرتك، وكل مرة يتصل فيها التطبيق بالإنترنت.']) + '<div class="wrap pf" style="margin-top:14px">' + Plain.privacy().map(function (x) {
      return '<section class="card pf-p"><h3>' + A.icon(x[0], 22) + '<span>' + esc(L(x[1])) + '</span></h3>' + (x[2].length > 1 ? '<ul>' + x[2].map(function (t) { return '<li>' + esc(L(t)) + '</li>'; }).join('') + '</ul>' : '<p>' + esc(L(x[2][0])) + '</p>') + '</section>';
    }).join('') + '</div>' };
  }

  /* the three pages, and one card in Settings that leads to them */
  var par0 = A.V.parent, PAGES = { offline: offline, years: years, privacy: privacy };
  A.V.parent = function (args, r) {
    if (args && Object.prototype.hasOwnProperty.call(PAGES, args[0]) && A.grownOpen()) return PAGES[args[0]](args[1]);
    var v = par0(args, r);
    if (v && v.html && args && args[0] === 'settings' && A.grownOpen()) {
      var n = A.N.has() ? Plain.todo().length : 0, li = function (h, ic, t, s) { return '<a class="li" href="#/parent/' + h + '">' + A.icon(ic, 22) + '<span class="grow"><b>' + esc(L(t)) + '</b><small>' + esc(L(s)) + '</small></span>' + A.icon('next', 18) + '</a>'; };
      var card = '<div class="card" id="set-plain"><h3>' + esc(L(['Good to know', 'معلومات تهمّك'])) + '</h3><div class="lst">' +
        li('offline', 'wifioff', ['Without the internet', 'دون إنترنت'], n ? [n === 1 ? '1 sūrah to download first' : n + ' sūrahs to download first', A.arCount(n, ['سورة واحدة للتنزيل أولًا', 'سورتان للتنزيل أولًا', 'سور للتنزيل أولًا', 'سورة للتنزيل أولًا'])] : ['What is on this device', 'ما هو موجود على هذا الجهاز']) +
        li('years', 'list', ['What each year covers', 'ماذا تغطي كل سنة'], ['Lessons, your part, and what results mean', 'الدروس ودورك ومعنى النتائج']) +
        li('privacy', 'lock', ['Privacy', 'الخصوصية'], ['Where information goes', 'أين تذهب المعلومات']) + '</div></div>';
      var at = v.html.lastIndexOf('</div>'); v.html = v.html.slice(0, at) + card + v.html.slice(at);
    }
    return v;
  };
})();
