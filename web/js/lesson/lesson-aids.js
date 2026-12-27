/* What sits beside a child's work: look back at the lesson, a place to do working, a calculator, worked examples that unfold a step at a time, and an honest reason when an answer was wrong. */
(function () {
  'use strict';
  var A = window.A, $ = A.$, $$ = A.$$, esc = A.esc, L = A.L, I = window.I, C = window.C;
  var Aids = window.Aids = {};
  var GENERIC = /^Think back to what you just read/;
  Aids.generic = function (h) { return !h || GENERIC.test(h[0] || h); };
  function pagesOf(meet, rng) {
    var m = typeof meet === 'function' ? meet(rng || A.rng(1)) : meet; if (!m) return [];
    return (Array.isArray(m) ? m : [m]).filter(function (s) { return s && (s.k === 'say' || s.k === 'work') && s.p; });
  }
  /* the teaching behind this question: from this run, or from the lesson the question belongs to */
  Aids.pages = function (run) {
    var id = (run.step && run.step.skill) || run.o.skill;
    // In mixed practice and prerequisite recall the current page may belong to another topic.
    var here = run.o.steps.filter(function (s) { return !s.rehearsal && (s.skill || run.o.skill) === id && (s.k === 'say' || s.k === 'work') && s.p; });
    if (here.length) return here;
    var sk = C.skill(id);
    var pages = sk ? pagesOf(sk.meet) : [], activity = Casework.get(id);
    if (activity && activity.pairs) pages.push(Casework.page(activity));
    return pages;
  };
  function clean(p) { return L(p).replace(/^Worked:\s*/, '').replace(/^مثال محلول:\s*/, ''); }
  var ICON = {
    book: '<svg class="ic" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A2.5 2.5 0 0 1 6.500 3H20v15H6.500A2.500 2.500 0 0 0 4 20.500z"/><path d="M4 20.500A2.500 2.500 0 0 0 6.500 21H20v-3"/></svg>',
    pen: '<svg class="ic" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20l1-4L16 5l3 3L8 19z"/><path d="M14 7l3 3"/></svg>',
    calc: '<svg class="ic" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3" width="14" height="18" rx="2.500"/><path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/></svg>'
  };
  function lookBack(run) {
    if (run.o.exam || run.step.noHelp) return;
    var s = run.step, pages = Aids.pages(run);
    /* looking back is allowed, and honest: this question will not count as unaided */
    Player.assist(run);
    var hint = s && !Aids.generic(s.hint) ? '<div class="lb-hint">' + esc(L(s.hint)) + '</div>' : '';
    A.sheet(L(['Look back', 'راجع الدرس']), '<div class="lb">' + Workshop.link(s.skill || run.o.skill) + hint + (pages.map(function (p) { if (typeof p.speak === 'string' && typeof p.html === 'string' && p.html.indexOf('class="passage"') >= 0) {
      return '<div class="passage" ' + (p.lang === 'ar' ? 'lang="ar" dir="rtl"' : 'lang="en" dir="ltr"') + '>' + esc(p.speak) + '</div>';
    }
    return (p.k === 'work' ? '<p class="lb-q">' : '<p>') + esc(clean(p.p)) + '</p>' + (p.k === 'work' && p.show ? '<div class="pad-eq wl-eq" dir="ltr">' + Teach.math(p.show) + '</div>' : '') + (p.k === 'work' ? Teach.lines(p.s) : (p.dia || '')); }).join('') || '<p>' + esc(L(['There is no page to look back at for this one.', 'لا توجد صفحة لهذا السؤال.'])) + '</p>') + '</div>');
  }
  /* Coordinates are relative to the paper, so both views can replay each stroke at their own size. */
  function paperHtml(inline) {
    var label = esc(L(['Working', 'مساحة الحل']));
    return '<section class="' + (inline ? 'pl-work' : 'wk-sheet') + '" aria-label="' + label + '">' +
      '<div class="wk-tools">' + (inline ? '<strong>' + label + '</strong>' : '') +
      '<button type="button" class="btn sec sm" data-wk="undo">' + esc(L(['Undo', 'تراجع'])) + '</button>' +
      '<button type="button" class="btn sec sm"' + (inline ? '' : ' id="wk-x"') + ' data-wk="clear">' + esc(L(['Clear', 'مسح'])) + '</button></div>' +
      '<canvas class="wk-pad"' + (inline ? '' : ' id="wk-c"') + ' aria-label="' + label + '"></canvas></section>';
  }
  function bindPaper(run, host) {
    var model = run.paper || (run.paper = { strokes: [], views: new Set() });
    var c = $('.wk-pad', host), g = c.getContext('2d'), pointer = null, stroke = null, frame = 0;
    var undo = $('[data-wk="undo"]', host), clear = $('[data-wk="clear"]', host);
    function paint() {
      frame = 0;
      undo.disabled = clear.disabled = !model.strokes.length;
      var w = c.clientWidth, h = c.clientHeight;
      if (!w || !h) return;
      var dpr = Math.min(3, window.devicePixelRatio || 1), bw = Math.round(w * dpr), bh = Math.round(h * dpr);
      if (c.width !== bw || c.height !== bh) { c.width = bw; c.height = bh; }
      g.setTransform(bw / w, 0, 0, bh / h, 0, 0);
      g.clearRect(0, 0, w, h);
      g.strokeStyle = g.fillStyle = getComputedStyle(c).color;
      g.lineWidth = 2.4; g.lineCap = 'round'; g.lineJoin = 'round';
      model.strokes.forEach(function (line) {
        var x = line[0][0] * w, y = line[0][1] * h;
        g.beginPath();
        if (line.length === 1) { g.arc(x, y, 1.2, 0, Math.PI * 2); g.fill(); return; }
        g.moveTo(x, y);
        for (var i = 1; i < line.length; i++) g.lineTo(line[i][0] * w, line[i][1] * h);
        g.stroke();
      });
    }
    function queue() { if (!frame) frame = requestAnimationFrame(paint); }
    function update() { model.views.forEach(function (view) { view.queue(); }); }
    function at(e) {
      var b = c.getBoundingClientRect();
      return [Math.min(1, Math.max(0, (e.clientX - b.left) / b.width)), Math.min(1, Math.max(0, (e.clientY - b.top) / b.height))];
    }
    c.onpointerdown = function (e) {
      if (e.button !== 0 || pointer !== null) return;
      pointer = e.pointerId; c.setPointerCapture(pointer);
      stroke = [at(e)]; model.strokes.push(stroke); update();
    };
    c.onpointermove = function (e) {
      if (e.pointerId !== pointer || !stroke || !model.strokes.includes(stroke)) return;
      stroke.push(at(e)); update();
    };
    c.onlostpointercapture = function () { pointer = null; stroke = null; };
    undo.onclick = function () { model.strokes.pop(); update(); };
    clear.onclick = function () { model.strokes.length = 0; update(); };
    var view = { queue: queue, dispose: dispose };
    var resize = window.ResizeObserver && new ResizeObserver(queue);
    var changes = new MutationObserver(function () { if (c.isConnected) queue(); else dispose(); });
    function dispose() {
      model.views.delete(view);
      if (resize) resize.disconnect();
      changes.disconnect();
      cancelAnimationFrame(frame);
      c.onpointerdown = c.onpointermove = c.onlostpointercapture = undo.onclick = clear.onclick = null;
      undo.disabled = clear.disabled = true;
    }
    model.views.add(view);
    changes.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    if ($('#wk-c', host)) changes.observe(document.body, { childList: true });
    if (resize) resize.observe(c);
    queue();
  }
  Aids.paper = function (run, host) {
    host.insertAdjacentHTML('beforeend', paperHtml(true));
    bindPaper(run, $('.pl-work', host));
  };
  Aids.release = function (run) {
    if (Aids.run === run) Aids.run = null;
    if (!run.paper) return;
    run.paper.views.forEach(function (view) { view.dispose(); });
    run.paper = null;
  };
  function working() {
    var run = Aids.run;
    if (run) A.sheet(L(['Working', 'مساحة الحل']), paperHtml(false), function (sh) { bindPaper(run, sh); });
  }
  /* a scientific calculator (trig in degrees, powers, roots) */
  function calc() {
    var keys = ['sin', 'cos', 'tan', 'π', 'sin⁻¹', 'cos⁻¹', 'tan⁻¹', '⌫', '7', '8', '9', '÷', '4', '5', '6', '×', '1', '2', '3', '−', '0', '.', '=', '+', 'C', '√', 'x²', '±'];
    A.sheet(L(['Calculator', 'الآلة الحاسبة']), '<div class="clc" dir="ltr"><output id="cl-o">0</output><div class="clc-k">' + keys.map(function (k) { return '<button data-c="' + k + '"' + (k === '=' ? ' class="on"' : /^(sin|cos|tan|π)/.test(k) ? ' class="fn"' : '') + '>' + k + '</button>'; }).join('') + '</div></div>', function (sh) {
      var o = $('#cl-o', sh), cur = '0', mem = null, op = null, fresh = true;
      var DEG = Math.PI / 180;
      var fmt = function (v) { return !isFinite(v) ? 'Error' : String(+v.toFixed(10)); };
      var show = function () { o.textContent = cur; };
      var calcNow = function () { if (op == null || mem == null) return; var a = mem, b = parseFloat(cur), v = op === '+' ? a + b : op === '−' ? a - b : op === '×' ? a * b : b === 0 ? NaN : a / b; cur = fmt(v); mem = null; op = null; };
      $$('[data-c]', sh).forEach(function (b) { b.onclick = function () {
        var k = b.dataset.c, x = parseFloat(cur);
        if (/^\d$/.test(k)) { cur = fresh || cur === '0' || cur === 'Error' ? k : cur + k; fresh = false; }
        else if (k === '.') { if (fresh || cur === 'Error') { cur = '0.'; fresh = false; } else if (cur.indexOf('.') < 0) cur += '.'; }
        else if (k === '⌫') { if (fresh || cur === 'Error' || cur.length <= 1) { cur = '0'; fresh = true; } else cur = cur.slice(0, -1); }
        else if (k === 'C') { cur = '0'; mem = null; op = null; fresh = true; }
        else if (k === 'π') { cur = fmt(Math.PI); fresh = true; }
        else if (k === '±') cur = cur === 'Error' ? '0' : String(-x || 0);
        else if (k === '√') { cur = x < 0 ? 'Error' : fmt(Math.sqrt(x)); fresh = true; }
        else if (k === 'x²') { cur = fmt(Math.pow(x, 2)); fresh = true; }
        else if (k === 'sin') { cur = fmt(Math.sin(x * DEG)); fresh = true; }
        else if (k === 'cos') { cur = fmt(Math.cos(x * DEG)); fresh = true; }
        else if (k === 'tan') { cur = Math.abs(Math.cos(x * DEG)) < 1e-12 ? 'Error' : fmt(Math.tan(x * DEG)); fresh = true; }
        else if (k === 'sin⁻¹') { cur = x < -1 || x > 1 ? 'Error' : fmt(Math.asin(x) / DEG); fresh = true; }
        else if (k === 'cos⁻¹') { cur = x < -1 || x > 1 ? 'Error' : fmt(Math.acos(x) / DEG); fresh = true; }
        else if (k === 'tan⁻¹') { cur = fmt(Math.atan(x) / DEG); fresh = true; }
        else if (k === '=') { calcNow(); fresh = true; }
        else { calcNow(); mem = parseFloat(cur); op = k; fresh = true; }
        show();
      }; });
    });
  }
  A.acts['aid-back'] = function () { var r = Aids.run; if (r) lookBack(r); };
  A.acts['aid-work'] = function () { working(); };
  A.acts['aid-calc'] = function () { calc(); };

  function usesNumbers(run) {
    var s = run.step, sk = C.skill((s && s.skill) || run.o.skill); if (!sk) return false;
    return /^(math|science|engineering)$/.test(sk.room) && (sk.y || 0) >= 7;
  }
  /* the row of aids under a question, from eight years old */
  Aids.after = function (run, foot) {
    Aids.run = run;
    var s = run.step, st = run.st;
    if (st < 2 || !s || s.k === 'say' || s.k === 'look' || s.k === 'scene' || s.k === 'work' || s.k === 'sim' || s.k === 'mission' || s.k === 'body' || s.k === 'watch' || s.k === 'write') return;
    var tb = function (a, ic, t) { return '<button class="aid" data-a="' + a + '" aria-label="' + esc(L(t)) + '">' + ICON[ic] + '<span>' + esc(L(t)) + '</span></button>'; };
    var h = (run.o.exam || s.noHelp ? '' : tb('aid-back', 'book', ['Look back', 'راجع'])) + (s.k === 'pad' || s.k === 'expr' ? tb('aid-work', 'pen', ['Working', 'الحل']) : '') + (usesNumbers(run) && !s.noCalc && (s.k === 'pad' || s.k === 'expr') ? tb('aid-calc', 'calc', ['Calculator', 'الحاسبة']) : '');
    if (h) foot.insertAdjacentHTML('afterbegin', '<div class="aids">' + h + '</div>');
  };
  /* when the answer has been shown: why, from the lesson itself */
  Aids.why = function (run) {
    var ps = Aids.pages(run).filter(function (x) { return x.k === 'say'; }); if (!ps.length || run.st < 2) return '';
    var p = ps[ps.length - 1];
    return '<div class="pl-why"><small>' + esc(L(['From the lesson', 'من الدرس'])) + '</small>' + esc(clean(p.p)) + '</div>';
  };

  /* Teaching pages from age 8 up. Text is structure, not a paragraph: the first sentence is the idea, an equation
     stands on its own plate, and a worked example unfolds one line at a time so the child thinks before reading on. */
  var WORKED = /^(Worked:|مثال محلول:)\s*/;
  var EQ = /^[A-Za-z0-9²³ⁿ⁰¹⁴-⁹₀-₉°ΩπθλμρσωαβγδεφΔΣ½¼¾()\[\]\/×÷·+\-−√∫∑′., ]{1,30}(=|≈|∝)[A-Za-z0-9²³ⁿ⁰¹⁴-⁹₀-₉°ΩπθλμρσωαβγδεφΔΣ½¼¾()\[\]\/×÷·+\-−√∫∑′.,% ]{1,40}\.?$/;
  /* sentences, without being fooled by e.g. or 0.5 */
  function sentences(t) {
    var parts = t.replace(/([.!?؟])\s+/g, '$1\n').split('\n'), out = [];
    parts.forEach(function (p) {
      if (out.length && /(^|\s)(e\.g\.|i\.e\.|etc\.|vs\.)$/.test(out[out.length - 1])) out[out.length - 1] += ' ' + p;
      else if (p) out.push(p);
    });
    return out;
  }
  function line(l, cls) {
    var f = l.replace(/\.$/, '').trim(), key = window.FKEYS && window.FKEYS[f];
    /* a formula, and under it what each letter stands for, where that is certain */
    if (EQ.test(l) || key) return '<div class="tch-f"><p class="tch-eq" dir="ltr">' + esc(f) + '</p>' + (key ? '<dl class="tch-sym">' + key.map(function (k) { return '<div><dt dir="ltr">' + esc(k[0]) + '</dt><dd>' + esc(L([k[1], k[2]])) + '</dd></div>'; }).join('') + '</dl>' : '') + '</div>';
    return '<p class="' + cls + '">' + esc(l) + '</p>';
  }
  /* formulas that stand together (the three equations of motion) share one key of letters, after the last of them */
  function group(ls) {
    var out = '', run = [];
    function flush() {
      if (!run.length) return;
      var seen = {}, rows = [];
      run.forEach(function (f) { (window.FKEYS[f] || []).forEach(function (k) { if (!seen[k[0]]) { seen[k[0]] = 1; rows.push(k); } }); });
      out += '<div class="tch-f">' + run.map(function (f) { return '<p class="tch-eq" dir="ltr">' + esc(f) + '</p>'; }).join('') + (rows.length ? '<dl class="tch-sym">' + rows.map(function (k) { return '<div><dt dir="ltr">' + esc(k[0]) + '</dt><dd>' + esc(L([k[1], k[2]])) + '</dd></div>'; }).join('') + '</dl>' : '') + '</div>';
      run = [];
    }
    ls.forEach(function (l, i) {
      var f = l.replace(/\.$/, '').trim();
      if (window.FKEYS && window.FKEYS[f]) { run.push(f); return; }
      flush(); out += line(l, i ? 'tch-l' : 'tch-key');
    });
    flush();
    return out;
  }
  function titleOf(c) { var sk = c.skillId && C.skill(c.skillId); return sk && sk.title ? L(sk.title) : ''; }

  var say0 = I.say;
  I.say = function (c) {
    var s = c.step, t = s.p && L(s.p);
    if (typeof s.speak === 'string' && typeof s.html === 'string' && s.html.indexOf('class="passage"') >= 0 && c.stage >= 1) {
      Workshop.read(c);
      return;
    }
    if (c.stage < 2 || !t || s.html || s.arts || s.bigAr || s.t || s.mount || s.from || s.noPrompt) return say0(c);
    var host = c.el.closest('.pl'), pr = host && $('.pl-p', host);
    var worked = WORKED.test(t), lines = sentences(t.replace(WORKED, ''));
    if (worked && lines.length >= 2) {
      if (pr) pr.textContent = L(['Worked example', 'مثال محلول']);
      c.el.innerHTML = '<div class="wkx">' + (s.code ? A.codeHtml(s.code) : '') + lines.map(function (l, i) { return '<p class="wkx-l" data-i="' + i + '"' + (i ? ' hidden' : '') + '><i>' + A.num(i + 1) + '</i><span' + (EQ.test(l) ? ' dir="ltr"' : '') + '>' + esc(l) + '</span></p>'; }).join('') + '</div>';
      var shown = 1, b = document.createElement('button'); b.className = 'btn sec wkx-go'; b.textContent = L(['Next step', 'الخطوة التالية']);
      c.foot.appendChild(b);
      b.onclick = function () { var n = $('.wkx-l[data-i="' + shown + '"]', c.el); if (n) { n.hidden = false; shown++; } if (shown >= lines.length) { b.remove(); c.done(); } };
      return;
    }
    var title = titleOf(c);
    if (pr) { if (title) pr.textContent = title; else pr.remove(); }
    var split = I.splitFormulas || function (x) { return [x]; };
    var parts = [].concat.apply([], lines.map(split));
    var extraKey = '';
    if (A.ar() && window.FKEYS && Array.isArray(s.p) && s.p[0]) {
      var hasKey = parts.some(function (l) { return !!window.FKEYS[l.replace(/\.$/, '').trim()]; });
      if (!hasKey) {
        var enParts = [].concat.apply([], sentences(s.p[0].replace(WORKED, '')).map(split));
        var seen = {}, rows = [];
        enParts.concat(s.big ? [s.big] : []).forEach(function (l) {
          var f = String(l).replace(/\.$/, '').trim();
          (window.FKEYS[f] || []).forEach(function (k) { if (!seen[k[0]]) { seen[k[0]] = 1; rows.push(k); } });
        });
        if (rows.length) extraKey = '<div class="tch-f"><dl class="tch-sym">' + rows.map(function (k) { return '<div><dt dir="ltr">' + esc(k[0]) + '</dt><dd>' + esc(L([k[1], k[2]])) + '</dd></div>'; }).join('') + '</dl></div>';
      }
    }
    c.el.innerHTML = '<div class="tch">' + (s.tag ? '<small class="tch-tag">' + esc(L(s.tag)) + '</small>' : '') + (s.art ? '<div class="tch-art">' + A.art(s.art, 84) + '</div>' : '') + (s.dia ? '<div class="dia-w">' + s.dia + '</div>' : '') + (s.code ? A.codeHtml(s.code) : '') + (s.big ? '<p class="tch-eq" dir="ltr">' + esc(s.big) + '</p>' : '') +
      group(parts) + extraKey +
      (I.simButton && I.simFor ? I.simButton(I.simFor(c.skillId)) : '') + '</div>';
    c.done();
  };
  /* a sound the app cannot play yet: a grown-up becomes the voice, and the screen says so */
  Aids.silent = function (s) {
    if (!s || s.k !== 'say' || !s.sound || !window.Voice) return false;
    var kw = C.KEYW && C.KEYW[s.sound];
    return !(Voice.hasVoice('ph_' + s.sound) || (kw && Voice.can(kw[0], { lang: 'en' })));
  };
})();
