/* The Lab: photographic gallery, real scientific inquiry bench, live trials & SVG graph, Pen sketch notebook, kitchen-table guide, and A4 printable report. */
(function () {
  'use strict';
  var A = window.A, C = window.C, M = window.M, Flow = window.Flow, Media = window.Media;
  var $ = A.$, $$ = A.$$, esc = A.esc, L = A.L, N = function (x) { return A.num(x); };

  var isLight = function () { return /^#f/i.test(getComputedStyle(document.documentElement).getPropertyValue('--bg').trim()); };
  function simSrc(id, bench) {
    var st = A.P() ? A.stage(A.P()) : 3;
    var calm = (A.motion && A.motion() === 'off') ? 'calm' : '';
    return 'sims/index.html#' + id + '|' + (A.ar() ? 'ar' : 'en') + '|' + (isLight() ? 'light' : 'dark') + '|' + st + '|' + calm + (bench ? '|bench' : '');
  }
  A.simSrc = function (id) { return simSrc(id, false); };

  /* ---------- defensive Lab notebook storage (D.lab holds completion timestamps; D.labNotes holds rich inquiry notebooks) ---------- */
  function labDoneMap(pid) {
    var d = A.D(pid);
    if (!d.lab || typeof d.lab !== 'object') d.lab = {};
    return d.lab;
  }
  function labNotesMap(pid) {
    var d = A.D(pid);
    if (!d.labNotes || typeof d.labNotes !== 'object') d.labNotes = {};
    /* defensively read any note previously stored under d.lab.notes */
    if (d.lab && d.lab.notes && typeof d.lab.notes === 'object') {
      Object.keys(d.lab.notes).forEach(function (k) {
        if (!d.labNotes[k]) d.labNotes[k] = d.lab.notes[k];
      });
    }
    return d.labNotes;
  }
  function getNote(id, pid) {
    var map = labNotesMap(pid), n = map[id];
    if (!n || typeof n !== 'object') {
      n = { t: 0, hy: { x: '', t: 0 }, say: { x: '', t: 0 }, tr: [], rm: {}, q: {}, s: [], x: [] };
      map[id] = n;
    }
    if (!Array.isArray(n.tr)) n.tr = [];
    if (!n.rm || typeof n.rm !== 'object') n.rm = {};
    if (!n.q || typeof n.q !== 'object') n.q = {};
    if (!n.hy || typeof n.hy !== 'object') n.hy = { x: String(n.hy || ''), t: 0 };
    if (!n.say || typeof n.say !== 'object') n.say = { x: String(n.say || ''), t: 0 };
    if (!Array.isArray(n.s)) n.s = [];
    if (!Array.isArray(n.x)) n.x = [];
    return n;
  }
  function hasActivity(n) {
    return !!n && ((n.tr && n.tr.length > 0) || (n.hy && n.hy.x && n.hy.x.trim().length > 0) || (n.say && n.say.x && n.say.x.trim().length > 0) || (n.s && n.s.length > 0) || (n.x && n.x.length > 0));
  }

  /* ---------- subject benches & verified photographs ---------- */
  var BENCHES = [
    { id: 'physics', name: ['Physics', 'الفيزياء'], room: 'science', img: 'img/look/prism.webp', st: ['power', 'vector'], ids: ['pendulum', 'projectile', 'force', 'ramp', 'density', 'spring', 'refraction', 'lens', 'wave', 'ohm', 'charge', 'heat', 'gas', 'halflife'] },
    { id: 'chemistry', name: ['Chemistry', 'الكيمياء'], room: 'science', img: 'img/look/salt.webp', ids: ['particles', 'titration', 'rate', 'atom'] },
    { id: 'biology', name: ['Biology', 'الأحياء'], room: 'science', img: 'img/look/leaf.webp', st: ['tree'], ids: ['enzyme', 'diffusion', 'osmosis', 'photo', 'predator', 'punnett'] },
    { id: 'sky', name: ['Earth & Sky', 'الأرض والسماء'], room: 'science', img: 'img/look/moon.webp', ids: ['moon', 'shadow', 'season', 'orbit'] },
    { id: 'math', name: ['Maths & Logic', 'الرياضيات والمنطق'], room: 'math', img: 'img/look/startile.webp', st: ['vector', 'logic', 'budget'], ids: ['fraction', 'area', 'numberline', 'chance', 'girih', 'triangle', 'pythag', 'line', 'polynomial', 'steps', 'unitcircle', 'tangent', 'riemann', 'matrix', 'bayes'] },
    { id: 'tech', name: ['Computing & Engineering', 'الحوسبة والهندسة'], room: 'engineering', img: 'img/look/gears.webp', st: ['gear', 'learn'], ids: ['binary', 'gates', 'sort', 'path', 'descent', 'neuron', 'lever', 'gears', 'beam', 'pid'] },
    { id: 'arabic', name: ['Arabic', 'العربية'], room: 'arabic', img: 'img/rooms/arabic-s.webp', st: ['root', 'parse'], ids: ['letters'] }
  ];
  var BENCH_OF = {};
  BENCHES.forEach(function (b) { b.ids.forEach(function (id) { BENCH_OF[id] = b; }); });

  var SIM_PHOTO = {
    refraction: 'img/look/prism.webp', lens: 'img/look/prism.webp', wave: 'img/look/drop.webp',
    ohm: 'img/look/circuit.webp', charge: 'img/look/circuit.webp', heat: 'img/look/lamp.webp',
    gas: 'img/look/drop.webp', density: 'img/look/caliper.webp', spring: 'img/look/caliper.webp',
    pendulum: 'img/look/caliper.webp', ramp: 'img/look/caliper.webp', force: 'img/look/magnet.webp',
    projectile: 'img/look/earth.webp', halflife: 'img/look/rocks.webp',
    moon: 'img/look/moon.webp', shadow: 'img/look/sun.webp', season: 'img/look/earth.webp', orbit: 'img/look/earth.webp',
    particles: 'img/look/snow.webp', titration: 'img/look/drop.webp', rate: 'img/look/salt.webp', atom: 'img/look/salt.webp',
    enzyme: 'img/look/leaf.webp', diffusion: 'img/look/drop.webp', osmosis: 'img/look/leaf.webp',
    photo: 'img/look/leaf.webp', predator: 'img/look/sunflower.webp', punnett: 'img/look/pomegranate.webp',
    girih: 'img/look/startile.webp', triangle: 'img/look/truss.webp', pythag: 'img/look/truss.webp',
    gears: 'img/look/gears.webp', beam: 'img/look/truss.webp', lever: 'img/look/aqueduct.webp', pid: 'img/look/circuit.webp',
    binary: 'img/look/circuit.webp', gates: 'img/look/circuit.webp', letters: 'img/rooms/arabic-s.webp'
  };
  function photoFor(id) {
    if (SIM_PHOTO[id]) return SIM_PHOTO[id];
    var b = BENCH_OF[id]; return b ? b.img : 'img/rooms/science-s.webp';
  }
  function firstSentence(t) {
    var s = String(t || '').trim(), m = s.match(/^.*?[.!?؟](\s|$)/);
    return m ? m[0].trim() : s;
  }

  /* ---------- recommendation engine: match learner's current/upcoming lessons ---------- */
  function pickRecommended(mine, done) {
    var nextByRoom = {};
    C.order.forEach(function (rid) { var nx = C.next && C.next(rid); if (nx) nextByRoom[nx.id] = nx; });
    for (var i = 0; i < mine.length; i++) {
      var sm = mine[i]; if (done[sm.id]) continue;
      for (var j = 0; j < sm.skills.length; j++) {
        var sk = nextByRoom[sm.skills[j]];
        if (sk) {
          var rn = C.rooms[sk.room] ? L(C.rooms[sk.room].name) : '';
          return { sim: sm, reason: L(['Goes with your next ' + rn + ' lesson: ' + L(sk.title) + '.', 'يرتبط بدرسك القادم في ' + rn + ': ' + L(sk.title) + '.']) };
        }
      }
    }
    var yr = Flow.yearOf(A.P());
    var fresh = mine.filter(function (s) { return !done[s.id]; }).sort(function (a, b) { return Math.abs(a.y - yr) - Math.abs(b.y - yr); });
    var best = fresh[0] || mine[0];
    if (!best) return null;
    var sk0 = best.skills.map(C.skill).filter(Boolean)[0];
    return {
      sim: best,
      reason: sk0
        ? L(['Goes with this lesson: ' + L(sk0.title) + '.', 'مناسب لمرحلتك، ويرتبط بدرس ' + L(sk0.title) + '.'])
        : L(['Ready for you to try and measure.', 'تجربة واضحة وجاهزة لأولى قياساتك.'])
    };
  }
  function pickContinue(mine, notes) {
    var best = null;
    mine.forEach(function (s) {
      var n = notes[s.id];
      if (hasActivity(n) && (!best || (n.t || 0) > (best.note.t || 0))) best = { sim: s, note: n };
    });
    return best;
  }

  /* ---------- printable A4 Lab Sheet ---------- */
  function buildPrintHtml(id, pid) {
    var sm = C.SIMBY && C.SIMBY[id], G = window.GUIDE && GUIDE[id], sp = window.LAB && LAB.spec(id);
    if (!sm || !G) return '';
    var ar = A.ar(), p = A.profile(pid) || A.P() || { name: '' }, note = getNote(id, pid);
    var bench = BENCH_OF[id], dt = new Date(note.t || A.now().getTime()).toLocaleDateString(ar ? 'ar-u-nu-arab' : 'en', { day: 'numeric', month: 'short', year: 'numeric' });
    var trials = (note.tr || []).filter(function (t) { return !sp || LAB.valid(sp, t); });
    var tableHtml = sp && trials.length
      ? LAB.table(sp, trials, { ar: ar })
      : '<p class="lp-muted">' + esc(L(['No results yet. If you try this at home, write them in the table.', 'لم تُسجّل تجارب بعد. يمكنك تسجيل قياساتك هنا عند التجربة.'])) + '</p>';
    var graphHtml = sp && trials.length >= 2
      ? LAB.graph(sp, trials, { ar: ar, x: sp.x || 0, y: sp.y || 0, fit: true, w: 540, h: 250, ink: '#1b1610', dim: '#5f5442', grid: '#e0d6c2', pt: '#b53d2a', ln: '#0f756c' }).svg
      : '';
    var validStrokes = (note.s || []).filter(function (s) { return window.Pen && Pen.valid(s); });
    var validTexts = (note.x || []).filter(function (x) { return window.Pen && Pen.validText(x); });
    var sketchHtml = (validStrokes.length || validTexts.length)
      ? '<div class="lp-sec"><h3>' + esc(L(['My drawing', 'رسمي التخطيطي'])) + '</h3><svg class="lp-sk" viewBox="0 0 1000 620" direction="ltr">' +
        '<rect width="1000" height="620" fill="#fffdf8" stroke="#c9bda3" stroke-width="2"/>' +
        Pen.svg(validStrokes) + Pen.words(validTexts, 620) + '</svg></div>'
      : '';
    var hyText = (note.hy && note.hy.x && note.hy.x.trim()) ? esc(note.hy.x.trim()) : '<span class="lp-line"></span>';
    var sayText = (note.say && note.say.x && note.say.x.trim()) ? esc(note.say.x.trim()) : '<span class="lp-line"></span>';
    var css = '<style>.lp-sec{margin-bottom:4mm;break-inside:avoid}.lp-sec h3{font-size:11pt;color:#8a6420;margin:0 0 1.6mm;text-transform:uppercase;letter-spacing:.04em}.lp-box{border:.9pt solid #c9bda3;border-radius:4px;padding:2.5mm 3.5mm;min-height:13mm;font-size:11.5pt;line-height:1.45;background:#fffdf8}.lp-line{display:block;height:8mm;border-bottom:.7pt dashed #c9bda3}.lp-muted{font-size:10.5pt;color:#6b5f4c;margin:0}.lp-sec table.lab-t{width:100%;border-collapse:collapse;font-size:10pt}.lp-sec table.lab-t th,.lp-sec table.lab-t td{border:.7pt solid #b8ab92;padding:1.5mm 2mm;text-align:center}.lp-sec table.lab-t th{background:#f6efe0;color:#1b1610}.lp-sec svg.lab-g{width:100%;max-height:56mm;display:block;border:.7pt solid #d9cfb8;border-radius:4px;background:#fff}.lp-sk{width:100%;max-height:52mm;display:block}.lp-home{background:#fbf6ea;border-inline-start:2.5pt solid #8a6420;padding:2.5mm 3.5mm;font-size:10.5pt;line-height:1.45;color:#2b2318}</style>';
    return css +
      '<section class="pp" dir="' + (ar ? 'rtl' : 'ltr') + '">' +
      '<header class="pp-h"><div class="pp-ti"><small>' + esc(L(['The Lab', 'المختبر'])) + (bench ? ' · ' + esc(L(bench.name)) : '') + '</small><b>' + esc(L(sm.t)) + '</b></div>' +
      '<div class="pp-who"><span>' + esc(L(['Name', 'الاسم'])) + '<u>' + esc(p.name) + '</u></span><span>' + esc(L(['Date', 'التاريخ'])) + '<u>' + esc(dt) + '</u></span></div></header>' +
      '<div class="pp-n">' + esc(L(G.idea)) + '</div>' +
      '<div class="pp-b">' +
      '<div class="lp-sec"><h3>' + esc(L(['My prediction', 'توقّعي'])) + '</h3><div class="lp-box">' + hyText + '</div></div>' +
      '<div class="lp-sec"><h3>' + esc(L(['Recorded trials', 'التجارب المسجّلة'])) + '</h3>' + tableHtml + '</div>' +
      (graphHtml ? '<div class="lp-sec"><h3>' + esc(L(['My graph', 'الرسم البياني'])) + '</h3>' + graphHtml + '</div>' : '') +
      '<div class="lp-sec"><h3>' + esc(L(['What I found', 'ما توصّلت إليه'])) + '</h3><div class="lp-box">' + sayText + '</div></div>' +
      sketchHtml +
      (G.home ? '<div class="lp-sec"><h3>' + esc(L(['Try it at home', 'جرّبها على طاولة البيت'])) + '</h3><div class="lp-home">' + esc(L(G.home)) + '</div></div>' : '') +
      '</div><footer class="pp-f"><span>' + esc(L(['Miftāḥ Lab Notebook', 'دفتر مختبر مفتاح'])) + '</span><span>' + esc(id) + '</span><span>' + esc(dt) + '</span></footer></section>';
  }

  /* ---------- Gallery view (#/lab) ---------- */
  function renderGallery() {
    var p = A.P(), yr = Flow.yearOf(p), st = A.stage(p), ar = A.ar();
    var done = labDoneMap(), notes = labNotesMap();
    var mine = (C.SIMS || []).filter(function (s) { return yr + 2 >= s.y; });
    var ownH = Media.list().filter(function (m) { return m.kind === 'html' && Media.visible(m); });
    var rec = pickRecommended(mine, done), cont = pickContinue(mine, notes);
    var completed = mine.filter(function (s) { return done[s.id]; }).length;
    var backTo = st >= 3 ? '#/study' : '#/rooms', backLbl = st >= 3 ? ['Study', 'الدراسة'] : ['Rooms', 'الغرف'];
    var subtitle = st <= 2
      ? L(['Say what you think will happen. Change one thing. Watch closely.', 'توقّع ما سيحدث، وغيّر شيئًا واحدًا، وراقب بعينيك.'])
      : L(['Say what you think will happen. Change one thing at a time and measure it. Your results draw the graph.', 'قل ما تتوقّع أن يحدث. غيّر شيئًا واحدًا في كل مرة وقِسه، وستَرسم نتائجك المنحنى.']);

    function simCard(sm) {
      var g = window.GUIDE && GUIDE[sm.id], isDone = !!done[sm.id], note = notes[sm.id], trN = note && Array.isArray(note.tr) ? note.tr.length : 0;
      var bench = BENCH_OF[sm.id], img = photoFor(sm.id), idea = g ? firstSentence(L(g.idea)) : '';
      var searchText = (L(sm.t) + ' ' + idea + ' ' + sm.id).toLowerCase();
      return '<a class="lab-card' + (isDone ? ' done' : '') + '" href="#/lab/' + sm.id + '" data-search="' + esc(searchText) + '">' +
        '<span class="lab-thumb"><img src="' + esc(img) + '" alt="" loading="lazy"></span>' +
        '<span class="lab-card-b"><b>' + esc(L(sm.t)) + '</b>' +
        (idea ? '<small>' + esc(idea) + '</small>' : '') +
        '<span class="lab-meta">' +
        (isDone ? '<em class="ok">' + A.icon('check', 14) + ' ' + esc(L(['Investigated', 'مُنجزة'])) + '</em>' : (g ? '<em>' + esc(A.count(g.steps.length, 'step', 'steps', ['خطوة واحدة', 'خطوتان', 'خطوات', 'خطوة'])) + '</em>' : '')) +
        (trN ? '<em class="tr">' + esc(A.count(trN, 'trial', 'trials', ['قياس واحد', 'قياسان', 'قياسات', 'قياسًا'])) + '</em>' : '') +
        '</span></span></a>';
    }

    var groups = {};
    mine.forEach(function (s) {
      var b = BENCH_OF[s.id] || BENCHES[0];
      (groups[b.id] = groups[b.id] || []).push(s);
    });
    var activeBenches = BENCHES.filter(function (b) { return groups[b.id] && groups[b.id].length; });

    function chip(id, label) {
      return '<button type="button" class="lab-chip" data-a="lab-filter" data-lab-filter="' + id + '" aria-pressed="' + (id === 'all') + '">' + esc(L(label)) + '</button>';
    }
    var filters = chip('all', ['All', 'الكل']) + activeBenches.map(function (b) { return chip(b.id, b.name); }).join('') + (ownH.length ? chip('family', ['From your family', 'من أسرتك']) : '');

    var spotlight = '';
    if (cont || rec) {
      spotlight = '<div class="lab-spot">' +
        (cont ? '<a class="lab-hero-card cont" href="#/lab/' + cont.sim.id + '"><span class="lab-hero-img"><img src="' + esc(photoFor(cont.sim.id)) + '" alt=""></span><span class="lab-hero-body"><small>' + esc(L(['Continue where you left off', 'تابع من حيث توقّفت'])) + '</small><b>' + esc(L(cont.sim.t)) + '</b><p>' + esc(cont.note.tr.length ? L(['Your notebook has ', 'في دفترك ']) + A.count(cont.note.tr.length, 'trial', 'trials', ['قياس واحد', 'قياسان', 'قياسات', 'قياسًا']) + L([' so far.', ' حتى الآن.']) : L(['Your notes are where you left them.', 'ملاحظاتك محفوظة وتنتظرك على المنضدة.'])) + '</p><span class="lab-go">' + esc(L(['Open bench', 'افتح المنضدة'])) + ' ' + A.icon('next', 16).replace('class="ic"', 'class="ic ic-flip"') + '</span></span></a>' : '') +
        (rec ? '<a class="lab-hero-card rec" href="#/lab/' + rec.sim.id + '"><span class="lab-hero-img"><img src="' + esc(photoFor(rec.sim.id)) + '" alt=""></span><span class="lab-hero-body"><small>' + esc(L(['Try this next', 'التجربة المقترحة تاليًا'])) + '</small><b>' + esc(L(rec.sim.t)) + '</b><p>' + esc(rec.reason) + '</p><span class="lab-go">' + esc(L(['Start experiment', 'ابدأ التجربة'])) + ' ' + A.icon('next', 16).replace('class="ic"', 'class="ic ic-flip"') + '</span></span></a>' : '') +
        '</div>';
    }

    var benchesHtml = activeBenches.map(function (b) {
      return '<section class="lab-group" data-lab-group="' + b.id + '" aria-labelledby="lab-' + b.id + '">' +
        '<div class="lab-group-h"><h2 id="lab-' + b.id + '">' + esc(L(b.name)) + '</h2><span>' + esc(N(groups[b.id].length)) + '</span></div>' +
        '<div class="lab-grid">' + groups[b.id].map(simCard).join('') + '</div></section>';
    }).join('');
    if (ownH.length) {
      benchesHtml += '<section class="lab-group" data-lab-group="family" aria-labelledby="lab-family"><div class="lab-group-h"><h2 id="lab-family">' + esc(L(['From your family', 'من أسرتك'])) + '</h2><span>' + esc(N(ownH.length)) + '</span></div><div class="lab-grid">' +
        ownH.map(function (m) { return '<a class="lab-card" href="#/lab/h-' + m.id + '" data-search="' + esc(m.title.toLowerCase()) + '"><span class="lab-card-b"><b>' + esc(m.title) + '</b><small>' + esc(L(['Shared by your family', 'من مكتبة أسرتك'])) + '</small></span></a>'; }).join('') +
        '</div></section>';
    }

    var studiosHtml = window.Studio ? Studio.gallery() : '';
    var html = '<div class="lab-page">' +
      '<header class="lab-banner">' +
      '<span class="lab-banner-bg" aria-hidden="true"><img src="img/rooms/science.webp" alt=""></span>' +
      '<div class="lab-banner-in">' +
      '<a class="backp" href="' + backTo + '">' + A.icon('back', 18) + '<span>' + esc(L(backLbl)) + '</span></a>' +
      '<div class="lab-banner-row"><div class="grow"><h1>' + esc(L(['The Lab', 'المختبر'])) + '</h1><p>' + esc(subtitle) + '</p></div>' +
      (mine.length ? '<div class="lab-stat"><b>' + esc(N(completed)) + ' / ' + esc(N(mine.length)) + '</b><small>' + esc(L(['tried', 'تجربة مكتملة'])) + '</small></div>' : '') +
      '</div></div></header>' +
      '<div class="lab-wrap lab-gallery">' +
      spotlight +
      '<div class="lab-toolbar">' +
      '<div class="lab-filters" role="group" aria-label="' + esc(L(['Choose a subject', 'تصفية حسب القسم'])) + '">' + filters + '</div>' +
      '<label class="lab-search"><span class="xm-sr">' + esc(L(['Search experiments', 'ابحث في التجارب'])) + '</span><input type="search" id="lab-q" autocomplete="off" placeholder="' + esc(L(['Search experiments or ideas…', 'ابحث عن تجربة أو فكرة…'])) + '"></label>' +
      '</div>' +
      (activeBenches.length > 1 && activeBenches.every(function (b) { return groups[b.id].length < 3; }) ? '<div class="lab-few">' + benchesHtml + '</div>' : benchesHtml) +
      studiosHtml +
      '<p class="lab-empty" id="lab-empty" hidden>' + esc(L(['No experiments match that search.', 'لا توجد تجارب تطابق هذا البحث.'])) + '</p>' +
      '</div></div>';

    return {
      html: html,
      mount: function (v) {
        var inp = $('#lab-q', v);
        if (inp) inp.oninput = function () { applyGalleryFilter(v); };
      }
    };
  }

  function applyGalleryFilter(root) {
    var gal = root.querySelector('.lab-gallery') || root;
    var activeBtn = gal.querySelector('.lab-chip[aria-pressed="true"]');
    var filt = activeBtn ? activeBtn.dataset.labFilter : 'all';
    var q = (($('#lab-q', gal) || {}).value || '').trim().toLowerCase();
    var anyVisible = false;
    $$('[data-lab-group]', gal).forEach(function (sec) {
      var groupMatch = filt === 'all' || filt === sec.dataset.labGroup;
      var shownInGroup = 0;
      $$('.lab-card', sec).forEach(function (card) {
        var textMatch = !q || (card.dataset.search || '').indexOf(q) >= 0;
        card.hidden = !(groupMatch && textMatch);
        if (!card.hidden) shownInGroup++;
      });
      sec.hidden = !shownInGroup;
      if (shownInGroup) anyVisible = true;
    });
    var studios = gal.querySelector('.st-gallery');
    if (studios) {
      var b = BENCHES.filter(function (x) { return x.id === filt; })[0];
      var mineSt = b && b.st || [];
      var shownSt = 0;
      $$('.st-card', studios).forEach(function (card) {
        var rMatch = filt === 'all' || mineSt.indexOf(card.dataset.model) >= 0;
        var tMatch = !q || (card.textContent || '').toLowerCase().indexOf(q) >= 0;
        card.hidden = !(rMatch && tMatch);
        if (!card.hidden) shownSt++;
      });
      studios.hidden = !shownSt;
      if (shownSt) anyVisible = true;
    }
    var em = $('#lab-empty', gal);
    if (em) em.hidden = anyVisible;
  }

  A.acts['lab-filter'] = function (btn) {
    var gal = btn.closest('.lab-gallery'); if (!gal) return;
    $$('[data-lab-filter]', gal).forEach(function (c) { c.setAttribute('aria-pressed', String(c === btn)); });
    applyGalleryFilter(gal);
  };

  /* ---------- Experiment Bench view (#/lab/<simId>) ---------- */
  function renderBench(id) {
    var sm = C.SIMBY[id], G = window.GUIDE && GUIDE[id], sp = window.LAB && LAB.spec(id);
    var ar = A.ar(), st = A.stage(A.P()), bench = BENCH_OF[id], note = getNote(id);
    var src = simSrc(id, true);

    var state = {
      tab: 'investigate',
      live: { v: {}, o: {}, b: {}, h: {}, sel: null, si: 0 },
      stepIdx: 0,
      pick: -1,
      stepDone: false,
      baseB: {},
      baseH: {},
      baseSel: null,
      xIdx: sp ? (sp.x || 0) : 0,
      yIdx: sp ? (sp.y || 0) : 0,
      xf: 'x',
      yf: 'x',
      fit: false,
      cmp: [],
      tip: '',
      blocked: ''
    };
    var pen = null, msgHandler = null, hostEl = null;

    function snapBaseline() {
      state.baseH = {}; Object.keys(state.live.h || {}).forEach(function (k) { state.baseH[k] = (state.live.h[k] || []).length; });
      state.baseB = {}; Object.keys(state.live.b || {}).forEach(function (k) { state.baseB[k] = state.live.b[k] || 0; });
      state.baseSel = state.live.sel;
    }
    function hasMoved() {
      if (state.live.sel !== state.baseSel) return true;
      if (Object.keys(state.live.h || {}).some(function (k) { return (state.live.h[k] || []).length > (state.baseH[k] || 0); })) return true;
      return Object.keys(state.live.b || {}).some(function (k) { return (state.live.b[k] || 0) > (state.baseB[k] || 0); });
    }
    function makeApi() {
      var lv = state.live;
      var api = {
        v: function (k) { return (lv.v || {})[k]; },
        t: function (k) { return (lv.o || {})[k] || ''; },
        ns: function (k) { return (String((lv.o || {})[k] || '').replace(/\u2212/g, '-').match(/-?\d+(\.\d+)?/g) || []).map(Number); },
        o: function (k) { var n = api.ns(k); return n.length ? n[0] : NaN; },
        b: function (k) { return Math.max(0, ((lv.b || {})[k] || 0) - (state.baseB[k] || 0)); },
        seen: function (k, f) { return ((lv.h || {})[k] || []).slice(state.baseH[k] || 0).some(f); }
      };
      Object.defineProperty(api, 'sel', { get: function () { return lv.sel; } });
      return api;
    }
    function stepOrder(idx, n) {
      var a = []; for (var k = 0; k < n; k++) a.push(k);
      for (k = n - 1; k > 0; k--) { var j = (id.length * 7 + idx * 13 + k * 5) % (k + 1), t = a[k]; a[k] = a[j]; a[j] = t; }
      return a;
    }
    function checkGuided() {
      if (!G || state.pick < 0 || state.stepDone || state.stepIdx >= G.steps.length) return;
      var step = G.steps[state.stepIdx];
      if (!step.observe && !hasMoved()) return;
      var ok = false; try { ok = !!step.ok(makeApi()); } catch (e) {}
      if (ok) {
        state.stepDone = true;
        note.q[state.stepIdx] = [state.pick === 0 ? 1 : 0, 1];
        note.t = A.now().getTime();
        A.save();
        renderPanel();
      }
    }

    function sendToSim(payload) {
      if (!hostEl) return;
      var ifr = $('iframe.simf', hostEl);
      if (ifr && ifr.contentWindow) { try { ifr.contentWindow.postMessage(payload, '*'); } catch (e) {} }
    }

    function renderInvestigate() {
      if (!G) return '<p class="lab-muted">' + esc(L(['Try the controls and see what changes.', 'استكشف أدوات المنضدة بحرية.'])) + '</p>';
      var steps = G.steps || [];
      /* the idea gives the answers away, so it waits until every step has been guessed and tried */
      var h = state.stepIdx < steps.length ? '' : '<div class="lab-idea"><small>' + esc(L(['The big idea', 'الفكرة الأساسية'])) + '</small><p>' + esc(L(G.idea)) + '</p></div>';
      var prog = '<div class="lab-prog" role="progressbar" aria-valuemin="0" aria-valuenow="' + (state.stepIdx + (state.stepDone && state.stepIdx < steps.length ? 1 : 0)) + '" aria-valuemax="' + steps.length + '">' +
        steps.map(function (x, k) { return '<i class="' + (k < state.stepIdx || (k === state.stepIdx && state.stepDone) ? 'on' : '') + '"></i>'; }).join('') + '</div>';
      if (state.stepIdx >= steps.length) {
        h += '<div class="lab-card-g">' + prog +
          '<h3>' + esc(L(['You have tested every step.', 'اختبرت كل الخطوات.'])) + '</h3>' +
          '<p>' + esc(L(G.real)) + '</p>' +
          '<div class="lab-g-acts">' +
          '<button type="button" class="btn sec sm" data-lb="g-again">' + esc(L(['Do the steps again', 'أعد الخطوات'])) + '</button>' +
          '<button type="button" class="btn pri sm" data-lb="tab" data-tab="measure">' + esc(L(['Measure and draw your own graph', 'قِس وارسم بياناتك'])) + '</button>' +
          '</div></div>';
        return h;
      }
      var cur = steps[state.stepIdx], ord = stepOrder(state.stepIdx, cur.o.length);
      h += '<div class="lab-card-g">' + prog +
        '<span class="lab-step-n">' + esc(L(['Step ', 'الخطوة '])) + esc(N(state.stepIdx + 1)) + ' / ' + esc(N(steps.length)) + '</span>' +
        '<h3>' + esc(L(cur.q)) + '</h3>';
      if (state.pick < 0) {
        h += '<div class="lab-opts">' + ord.map(function (k) { return '<button type="button" data-lb="g-pick" data-k="' + k + '">' + esc(L(cur.o[k])) + '</button>'; }).join('') + '</div>' +
          '<p class="lab-muted">' + esc(L(['Choose what you think first. Then test it.', 'اختر توقّعك أولًا، ثم اختبره على المنضدة.'])) + '</p>';
      } else {
        h += '<div class="lab-opts"><button type="button" class="picked" disabled>' + esc(L(cur.o[state.pick])) + '</button></div>';
        if (state.stepDone) {
          h += '<div class="lab-why"><b class="' + (state.pick === 0 ? 'ok' : 'miss') + '">' +
            esc(L(state.pick === 0 ? ['You were right.', 'توقّعك طابق نتيجة التجربة.'] : ['Not what you expected. That is why we test.', 'مختلف عمّا توقّعت، ولهذا نجرّب.'])) +
            '</b><p>' + esc(L(cur.why)) + '</p></div>' +
            '<div class="lab-g-acts"><button type="button" class="btn pri sm" data-lb="g-next">' + esc(L(state.stepIdx + 1 < steps.length ? ['Next step', 'الخطوة التالية'] : ['Finish investigation', 'إنهاء التحقيق'])) + '</button></div>';
        } else {
          h += '<div class="lab-do"><span class="lab-pulse" aria-hidden="true"></span><span>' + esc(L(cur.go)) + '</span></div>';
        }
      }
      h += '</div>';
      return h;
    }

    function renderMeasure() {
      var trials = note.tr || [];
      var fair = sp ? LAB.fair(sp, trials, ar) : null;
      var h = '<div class="lab-field"><label for="lab-hy">' + esc(L(['What do you think will happen?', 'سؤالك وتوقّعك'])) + '</label>' +
        '<textarea id="lab-hy" rows="2" placeholder="' + esc(L(['Write what you expect to happen before you measure…', 'اكتب ما تتوقّع حدوثه قبل القياس…'])) + '">' + esc(note.hy.x || '') + '</textarea></div>';

      h += '<div class="lab-sample-row">' +
        '<button type="button" class="btn pri" data-lb="sample">' + A.icon('target', 18) + '<span>' + esc(L(['Save result', 'سجّل قياسًا'])) + '</span></button>' +
        (trials.length ? '<button type="button" class="btn ghost sm" data-lb="clear-tr">' + esc(L(['Clear trials', 'مسح القياسات'])) + '</button>' : '') +
        '</div>';
      if (state.blocked) h += '<div class="lab-nudge two" role="status">' + esc(state.blocked) + '</div>';
      if (fair) h += '<div class="lab-nudge ' + fair.k + '" role="status">' + esc(fair.t) + '</div>';

      if (sp && trials.length) {
        h += '<div class="lab-tbl-wrap">' + LAB.table(sp, trials, {
          ar: ar,
          row: function (t) { return state.cmp.indexOf(t.i) >= 0 ? ' class="sel"' : ''; },
          act: function (t) {
            var on = state.cmp.indexOf(t.i) >= 0;
            return '<span class="lab-ract"><button type="button" class="lab-rbtn' + (on ? ' on' : '') + '" data-lb="cmp" data-i="' + esc(t.i) + '" aria-pressed="' + on + '" title="' + esc(L(['Compare', 'قارن'])) + '">' + esc(L(['Compare', 'قارن'])) + '</button>' +
              '<button type="button" class="lab-rbtn del" data-lb="del-tr" data-i="' + esc(t.i) + '" aria-label="' + esc(L(['Delete trial', 'احذف القياس'])) + '">×</button></span>';
          }
        }) + '</div>';
        if (state.cmp.length === 2) {
          var ta = trials.filter(function (x) { return x.i === state.cmp[0]; })[0];
          var tb = trials.filter(function (x) { return x.i === state.cmp[1]; })[0];
          if (ta && tb) {
            h += '<div class="lab-cmp"><b>' + esc(L(['Comparing two results', 'مقارنة قياسين'])) + '</b><ul>' +
              LAB.compare(sp, ta, tb, ar).map(function (line) { return '<li>' + esc(line) + '</li>'; }).join('') + '</ul></div>';
          }
        } else if (trials.length >= 2) {
          h += '<p class="lab-hint">' + esc(L(['Tap Compare on two rows to see how much changed.', 'انقر «قارن» على أي صفّين لحساب مقدار التغيّر.'])) + '</p>';
        }
      } else {
        h += '<p class="lab-empty-tr">' + esc(L(['Change one setting, then press Save result to keep your first measurement.', 'اضبط عاملًا واحدًا على المنضدة، ثم اضغط «سجّل قياسًا» لجمع أول قراءة.'])) + '</p>';
      }

      if (sp) {
        var light = isLight();
        var gr = LAB.graph(sp, trials, {
          ar: ar, x: state.xIdx, y: state.yIdx, xf: state.xf, yf: state.yf, fit: state.fit,
          ink: light ? '#1d2b30' : '#f2ead8', dim: light ? '#566468' : '#a9babd',
          grid: light ? '#e2d8c3' : 'rgba(240,228,206,.14)', pt: light ? '#b53d2a' : '#f08a78', ln: light ? '#0f756c' : '#6fd3c4'
        });
        h += '<div class="lab-graph-box"><div class="lab-g-head"><b>' + esc(L(['Live graph', 'الرسم البياني الحي'])) + '</b>' +
          '<button type="button" class="lab-mini' + (state.fit ? ' on' : '') + '" data-lb="fit" aria-pressed="' + state.fit + '">' + esc(L(['Best-fit line', 'خط المواءمة'])) + '</button></div>';
        if (sp.c.length > 1 || sp.r.length > 1 || st >= 3) {
          h += '<div class="lab-g-axes">';
          if (sp.c.length > 1) {
            h += '<div class="lab-axis-row"><span>X:</span>' + sp.c.map(function (d, idx) {
              return '<button type="button" class="lab-mini' + (state.xIdx === idx ? ' on' : '') + '" data-lb="ax-x" data-k="' + idx + '">' + esc(L(d[1])) + '</button>';
            }).join('') + '</div>';
          }
          if (sp.r.length > 1) {
            h += '<div class="lab-axis-row"><span>Y:</span>' + sp.r.map(function (d, idx) {
              return '<button type="button" class="lab-mini' + (state.yIdx === idx ? ' on' : '') + '" data-lb="ax-y" data-k="' + idx + '">' + esc(L(d[1])) + '</button>';
            }).join('') + '</div>';
          }
          if (st >= 3 && !sp.c[state.xIdx][4]) {
            h += '<div class="lab-axis-row"><span>' + esc(L(['Scale X:', 'مقياس X:'])) + '</span>' +
              [['x', 'x'], ['x2', 'x²'], ['inv', '1/x'], ['rt', '√x']].map(function (tf) {
                return '<button type="button" class="lab-mini' + (state.xf === tf[0] ? ' on' : '') + '" data-lb="tf-x" data-k="' + tf[0] + '">' + tf[1] + '</button>';
              }).join('') + '</div>';
          }
          h += '</div>';
        }
        h += '<div class="lab-svg-wrap">' + gr.svg + '</div>';
        if (state.tip) h += '<p class="lab-tip">' + esc(state.tip) + '</p>';
        if (state.fit && gr.fit && gr.n >= 2) h += '<p class="lab-fit-eq" dir="ltr">' + esc(LAB.fitLine(gr.fit, ar)) + '</p>';
        h += '</div>';
      }
      return h;
    }

    function renderNotebook() {
      var skills = (sm.skills || []).map(C.skill).filter(Boolean);
      var h = '<div class="lab-field"><label for="lab-say">' + esc(L(['What I found (in your own words)', 'ما توصّلت إليه (بكلماتك الخاصة)'])) + '</label>' +
        '<textarea id="lab-say" rows="3" placeholder="' + esc(L(['What pattern did you see? Was it what you expected?', 'اشرح النمط الذي أظهرته تجاربك وهل طابق توقّعك…'])) + '">' + esc(note.say.x || '') + '</textarea></div>';

      h += '<div class="lab-sketch-sec"><div class="lab-g-head"><b>' + esc(L(['My drawing', 'رسم تخطيطي للمختبر'])) + '</b>' +
        '<button type="button" class="lab-mini" data-lb="clear-sk">' + esc(L(['Clear sketch', 'مسح الرسم'])) + '</button></div>' +
        '<div id="lab-pen-host" class="lab-pen-host"></div></div>';

      if (G && G.home) {
        h += '<div class="lab-home-card"><small>' + esc(L(['Try it at home', 'جرّبها على طاولة البيت'])) + '</small><p>' + esc(L(G.home)) + '</p>' +
          (G.real ? '<p class="lab-real-note">' + esc(L(G.real)) + '</p>' : '') + '</div>';
      }

      if (skills.length) {
        h += '<div class="lab-lessons"><b>' + esc(L(['Connected lessons', 'الدروس المرتبطة'])) + '</b><div class="lab-less-list">' +
          skills.map(function (sk) {
            var rm = C.rooms[sk.room], met = M.met(sk.id);
            return '<a class="lab-less-i' + (met ? ' met' : '') + '" href="#/room/' + sk.room + '">' +
              '<span class="grow"><b>' + esc(L(sk.title)) + '</b><small>' + esc(rm ? L(rm.name) : '') + '</small></span>' +
              '<span class="lab-less-st">' + (met ? A.icon('check', 15) + ' ' + esc(L(['Mastered', 'مُتقن'])) : esc(L(['Open room', 'افتح الغرفة']))) + '</span></a>';
          }).join('') + '</div></div>';
      }
      return h;
    }

    function mountSketch() {
      if (pen) { pen.off(); pen = null; }
      var ph = hostEl && $('#lab-pen-host', hostEl);
      if (!ph || !window.Pen) return;
      var gridLines = '';
      for (var x = 40; x < 1000; x += 40) gridLines += '<path d="M' + x + ' 0V620" stroke="#c8d6d6" stroke-width="1"/>';
      for (var y = 40; y < 620; y += 40) gridLines += '<path d="M0 ' + y + 'H1000" stroke="#c8d6d6" stroke-width="1"/>';
      var bg = '<rect width="1000" height="620" fill="#fffdf7"/>' + gridLines;
      pen = Pen.mount(ph, {
        h: 620,
        bg: bg,
        data: note,
        edit: true,
        tight: true,
        size: 34,
        label: L(['My drawing', 'رسم تخطيطي للمختبر']),
        change: function () { note.t = A.now().getTime(); A.save(); }
      });
    }

    function renderPanel() {
      if (!hostEl) return;
      if (pen) { pen.off(); pen = null; }
      var body = $('#lab-pbody', hostEl); if (!body) return;
      $$('.lab-tab', hostEl).forEach(function (t) {
        var on = t.dataset.tab === state.tab;
        t.classList.toggle('on', on);
        t.setAttribute('aria-selected', String(on));
      });
      var trBadge = $('.lab-tab[data-tab="measure"] em', hostEl);
      if (trBadge) trBadge.textContent = note.tr.length ? N(note.tr.length) : '';

      body.innerHTML = state.tab === 'investigate' ? renderInvestigate() : state.tab === 'measure' ? renderMeasure() : renderNotebook();

      var hy = $('#lab-hy', body);
      if (hy) hy.oninput = function () { note.hy = { x: hy.value, t: A.now().getTime() }; note.t = note.hy.t; A.save(); };
      var sy = $('#lab-say', body);
      if (sy) sy.oninput = function () { note.say = { x: sy.value, t: A.now().getTime() }; note.t = note.say.t; A.save(); };
      $$('.lab-pt', body).forEach(function (pt) {
        pt.onclick = function () { state.tip = L(['Selected point: ', 'النقطة المختارة: ']) + pt.dataset.tip; renderPanel(); };
      });
      if (state.tab === 'notebook') mountSketch();
    }

    var html = '<div class="lab-bench-view" id="lab-bench" data-sim="' + esc(id) + '">' +
      '<header class="lab-bar">' +
      '<a class="simback" href="#/lab" aria-label="' + esc(L(['Back to Lab', 'العودة إلى المختبر'])) + '">' + A.icon('back', 20) + '</a>' +
      '<div class="lab-bar-t"><small>' + esc(bench ? L(bench.name) : L(['The Lab', 'المختبر'])) + '</small><b>' + esc(L(sm.t)) + '</b></div>' +
      '<button type="button" class="lab-bar-btn" data-lb="reload" aria-label="' + esc(L(['Reset bench', 'إعادة المنضدة'])) + '">' + A.icon('refresh', 18) + '<span>' + esc(L(['Reset', 'إعادة'])) + '</span></button>' +
      '<button type="button" class="lab-bar-btn pri" data-lb="print">' + A.icon('print', 18) + '<span>' + esc(L(['Print lab sheet', 'اطبع ورقة المختبر'])) + '</span></button>' +
      '</header>' +
      '<div class="lab-split">' +
      '<div class="lab-app"><iframe class="simf" src="' + esc(src) + '" title="' + esc(L(sm.t)) + '" sandbox="allow-scripts" referrerpolicy="no-referrer"></iframe></div>' +
      '<aside class="lab-panel" aria-label="' + esc(L(['Inquiry notebook', 'دفتر التحقيق'])) + '">' +
      '<div class="lab-tabs" role="tablist">' +
      '<button type="button" role="tab" class="lab-tab on" data-lb="tab" data-tab="investigate" aria-selected="true">' + esc(L(['Investigate', 'تحقّق'])) + '</button>' +
      '<button type="button" role="tab" class="lab-tab" data-lb="tab" data-tab="measure" aria-selected="false">' + esc(L(['Measure and graph', 'القياس والرسم'])) + ' <em>' + (note.tr.length ? esc(N(note.tr.length)) : '') + '</em></button>' +
      '<button type="button" role="tab" class="lab-tab" data-lb="tab" data-tab="notebook" aria-selected="false">' + esc(L(['Notebook', 'الدفتر'])) + '</button>' +
      '</div>' +
      '<div class="lab-pbody" id="lab-pbody"></div>' +
      '</aside></div></div>';

    return {
      bare: true,
      html: html,
      mount: function (v) {
        hostEl = v;
        renderPanel();
        v.onclick = function (e) {
          var b = e.target.closest('[data-lb]'); if (!b || !v.contains(b)) return;
          var act = b.dataset.lb;
          if (act === 'tab') { state.tab = b.dataset.tab; renderPanel(); }
          else if (act === 'g-pick') { state.pick = +b.dataset.k; snapBaseline(); renderPanel(); }
          else if (act === 'g-next') {
            state.stepIdx++; state.pick = -1; state.stepDone = false; snapBaseline();
            if (G && state.stepIdx >= G.steps.length) {
              var dm = labDoneMap();
              if (!dm[id]) { dm[id] = A.now().getTime(); A.saveNow(); }
            }
            renderPanel();
          }
          else if (act === 'g-again') { state.stepIdx = 0; state.pick = -1; state.stepDone = false; snapBaseline(); renderPanel(); }
          else if (act === 'sample') { state.blocked = ''; sendToSim({ miftahLabCmd: 'sample' }); }
          else if (act === 'del-tr') {
            var tid = b.dataset.i;
            note.tr = note.tr.filter(function (x) { return x.i !== tid; });
            note.rm[tid] = A.now().getTime();
            state.cmp = state.cmp.filter(function (x) { return x !== tid; });
            note.t = A.now().getTime(); A.save(); renderPanel();
          }
          else if (act === 'clear-tr') {
            note.tr.forEach(function (x) { note.rm[x.i] = A.now().getTime(); });
            note.tr = []; state.cmp = []; state.tip = ''; note.t = A.now().getTime(); A.save(); renderPanel();
          }
          else if (act === 'cmp') {
            var cid = b.dataset.i, idx = state.cmp.indexOf(cid);
            if (idx >= 0) state.cmp.splice(idx, 1);
            else { state.cmp.push(cid); if (state.cmp.length > 2) state.cmp.shift(); }
            renderPanel();
          }
          else if (act === 'fit') { state.fit = !state.fit; renderPanel(); }
          else if (act === 'ax-x') { state.xIdx = +b.dataset.k; state.xf = 'x'; state.tip = ''; renderPanel(); }
          else if (act === 'ax-y') { state.yIdx = +b.dataset.k; state.tip = ''; renderPanel(); }
          else if (act === 'tf-x') { state.xf = b.dataset.k; state.tip = ''; renderPanel(); }
          else if (act === 'clear-sk') { if (pen) pen.clear(); note.s = []; note.x = []; note.t = A.now().getTime(); A.save(); }
          else if (act === 'reload') {
            var ifr = $('iframe.simf', v);
            if (ifr) { var u = ifr.src; ifr.src = 'about:blank'; setTimeout(function () { ifr.src = u; }, 40); }
          }
          else if (act === 'print') {
            var out = buildPrintHtml(id, A.P().id);
            if (window.Print && Print.send && out) Print.send(out, 'Miftah-lab-' + id);
          }
        };

        msgHandler = function (e) {
          var d = e.data; if (!d || typeof d !== 'object' || d.miftahLab !== id) return;
          var ifr = $('iframe.simf', v); if (!ifr || ifr.contentWindow !== e.source) return;
          if (d.state) {
            state.live = d.state;
            if ((id === 'orbit' || id === 'season') && window.LAND && !state.sentLand) {
              state.sentLand = true;
              sendToSim({ miftahLabCmd: 'land', land: window.LAND });
            }
            checkGuided();
          }
          if (d.blocked) { state.blocked = d.blocked; renderPanel(); return; }
          if (d.trial && sp) {
            var clean = LAB.valid(sp, d.trial);
            if (clean) {
              clean.i = 't' + A.now().getTime().toString(36) + Math.random().toString(36).slice(2, 5);
              clean.t = A.now().getTime();
              note.tr.push(clean);
              if (note.tr.length > LAB.CAP) note.tr = note.tr.slice(-LAB.CAP);
              note.t = clean.t; state.blocked = '';
              A.saveNow();
              renderPanel();
            }
          }
        };
        window.addEventListener('message', msgHandler);
      },
      unmount: function () {
        if (pen) { pen.off(); pen = null; }
        if (msgHandler) { window.removeEventListener('message', msgHandler); msgHandler = null; }
        hostEl = null;
      }
    };
  }

  /* ---------- family HTML aid stage (preserves smoke.js contract) ---------- */
  function familyStage(title, src) {
    return '<div class="simstage" id="simstage"><div class="simtop">' +
      '<button class="simback" data-a="c-back" aria-label="' + esc(L(['Back', 'رجوع'])) + '">' + A.icon('back', 20) + '</button>' +
      '<b>' + esc(title) + '</b>' +
      '<button class="simback" data-a="c-reload" aria-label="' + esc(L(['Start again', 'من جديد'])) + '">' + A.icon('refresh', 20) + '</button>' +
      '</div><iframe class="simf" src="' + esc(src) + '" title="' + esc(title || '') + '" sandbox="allow-scripts" referrerpolicy="no-referrer"></iframe></div>';
  }

  /* ---------- route handler (#/lab, #/lab/<id>, #/lab/h-<mediaId>) ---------- */
  A.V.lab = function (args) {
    if (!A.P()) return { redirect: 'home' };
    var id = args && args[0];
    if (id && C.SIMBY && C.SIMBY[id]) return renderBench(id);
    if (id && id.indexOf('h-') === 0) {
      var mm = Media.get(id.slice(2));
      if (mm && mm.kind === 'html' && (Media.takePreview(mm) || Media.visible(mm))) {
        return { bare: true, html: familyStage(mm.title, 'media/' + encodeURIComponent(mm.ref)) };
      }
      return { redirect: 'lab' };
    }
    return renderGallery();
  };

  /* expose clean API for tests and print helpers */
  window.LabView = {
    benches: BENCHES,
    note: getNote,
    printHtml: buildPrintHtml,
    photoFor: photoFor
  };
})();
