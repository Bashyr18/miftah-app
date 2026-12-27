/* Look closely: one real photograph, and time with it. Notice first, then the parts, then find them again without the labels,
   then a question worth thinking about. Nothing here is marked: looking is the lesson. Pictures are in js/data/look.js. */
(function () {
  'use strict';
  var A = window.A, C = window.C, M = window.M, Look = window.Look, I = window.I, Voice = window.Voice, Fx = window.Fx;
  var $ = A.$, $$ = A.$$, esc = A.esc, L = A.L, N = A.num;
  var say = function (en, ar) { return esc(L([en, ar])); };
  Look.small = function (id) { return A.asset ? A.asset('img/look-s/' + id + '.webp') : 'img/look-s/' + id + '.webp'; };
  Look.src = function (id) { return A.asset ? A.asset('img/look/' + id + '.webp') : 'img/look/' + id + '.webp'; };
  Look.get = function (id) { return Look.BY[id]; };
  /* a small picture keeps its first part in view */
  function at(p) { return 'object-position:' + Math.round(p.parts[0][0]) + '% ' + Math.round(p.parts[0][1]) + '%'; }
  Look.at = at;
  /* the pictures that belong to a lesson, and its "further" part too */
  Look.forSkill = function (id) { var b = String(id).replace(/\.p2$/, ''); return Look.LIST.filter(function (p) { return p.s.indexOf(b) >= 0; }); };
  Look.mine = function (pid) { var st = A.stage(A.profile(pid)); return Look.LIST.filter(function (p) { return p.b <= Math.max(1, st); }); };
  function seen(pid) { var t = Tutor.box(pid); return t.seen || (t.seen = {}); }
  Look.seen = function (id, pid) { return !!seen(pid)[id]; };
  Look.mark = function (id, pid) { var s = seen(pid); if (!s[id]) { s[id] = A.dayNum(); A.save(); } };
  /* a picture for what they have just learned, not one they have already met */
  Look.fresh = function (pid, n) {
    var d = A.D(pid), out = [], used = {}, had = seen(pid), st = A.stage(A.profile(pid));
    Object.keys(d.keys).map(function (s) { return [s, d.keys[s].forged || 0]; }).filter(function (x) { return x[1] && C.skill(x[0]); }).sort(function (a, b) { return b[1] - a[1] || (a[0] < b[0] ? -1 : 1); }).slice(0, 40).forEach(function (x) {
      Look.forSkill(x[0]).forEach(function (p) { if (!used[p.id] && !had[p.id] && p.b <= st && out.length < (n || 3)) { used[p.id] = 1; out.push({ s: x[0], pic: p }); } });
    });
    return out;
  };

  Look.mount = function (el, id, o) {
    var p = Look.get(id), meta = (window.LOOKSRC || {})[id] || { w: 4, h: 3 }, st = o.stage == null ? A.stage() : o.stage, beat = 0, met = {}, rng = A.rng(id.length * 131 + A.dayNum()), alive = true;
    el.innerHTML = '<div class="lk"><div class="lk-pic"><div class="lk-frame" style="--ar:' + (meta.w / meta.h).toFixed(4) + '"><img src="' + Look.src(id) + '" width="' + meta.w + '" height="' + meta.h + '" alt="' + esc(L(p.alt)) + '" draggable="false"><div class="lk-dots"></div><div class="lk-lens" hidden></div></div>' +
      '<button type="button" class="lk-mag" aria-pressed="false">' + A.icon('eye', 20) + '<span>' + say('Magnifier', 'عدسة') + '</span></button></div><div class="lk-side" aria-live="polite"></div></div>';
    var side = $('.lk-side', el), dots = $('.lk-dots', el), frame = $('.lk-frame', el), lens = $('.lk-lens', el), mag = $('.lk-mag', el), img = $('img', frame);
    var talk = function (t) { if (st <= 1 && Voice) Voice.say(L(t), { lang: A.ar() ? 'ar' : 'en' }); };
    var btn = function (t) { return '<button type="button" class="btn pri wide lk-go">' + t + '</button>'; };
    /* the glass: twice as near, under the finger or the pointer */
    var on = false;
    function glass(e) {
      if (!on) return; var b = img.getBoundingClientRect(), x = (e.clientX - b.left) / b.width, y = (e.clientY - b.top) / b.height; if (x < 0 || y < 0 || x > 1 || y > 1) return;
      var Z = 2.6, d = lens.offsetWidth || 150; lens.hidden = false; lens.style.left = x * 100 + '%'; lens.style.top = (e.pointerType === 'touch' ? y * b.height - d * .62 : y * b.height) + 'px';
      lens.style.backgroundImage = 'url("' + Look.src(id) + '")'; lens.style.backgroundSize = b.width * Z + 'px ' + b.height * Z + 'px'; lens.style.backgroundPosition = -(x * b.width * Z - d / 2) + 'px ' + -(y * b.height * Z - d / 2) + 'px';
    }
    mag.onclick = function () { on = !on; mag.setAttribute('aria-pressed', on); frame.classList.toggle('mag', on); lens.hidden = true; };
    frame.addEventListener('pointerdown', function (e) { if (on) { try { frame.setPointerCapture(e.pointerId); } catch (x) { } glass(e); } }); frame.addEventListener('pointermove', glass);
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (k) { frame.addEventListener(k, function () { lens.hidden = true; }); });
    function put(mode) {
      dots.innerHTML = p.parts.map(function (x, i) { return '<button type="button" class="lk-dot' + (mode === 'find' ? ' q' : '') + '" style="left:' + x[0] + '%;top:' + x[1] + '%" data-i="' + i + '" aria-label="' + (mode === 'find' ? say('Point ' + (i + 1), 'نقطة ' + N(i + 1)) : esc(L(x[2]))) + '">' + (mode === 'find' ? '' : N(i + 1)) + '</button>'; }).join('');
    }
    function notice() { dots.innerHTML = ''; side.innerHTML = '<p class="lk-ask">' + esc(L(p.ask)) + '</p>' + btn(say('Show me the parts', 'أرني الأجزاء')); talk(p.ask); $('.lk-go', side).onclick = parts; }
    function parts() {
      beat = 1; put();
      side.innerHTML = '<p class="lk-hint">' + say('Tap each number to explore.', 'المس كل رقم لتستكشفه.') + '</p><div class="lk-part"></div>' + btn(st === 0 ? say('Done', 'تم') : say('Hide the labels', 'أخفِ التسميات'));
      var show = function (i) { met[i] = 1; $$('.lk-dot', dots).forEach(function (b) { b.classList.toggle('on', +b.dataset.i === i); if (met[b.dataset.i]) b.classList.add('met'); }); var x = p.parts[i]; $('.lk-part', side).innerHTML = '<b>' + esc(L(x[2])) + '</b><p>' + esc(L(x[3])) + '</p>'; $('.lk-hint', side).textContent = Object.keys(met).length < p.parts.length ? L(['Tap each number to explore.', 'المس كل رقم لتستكشفه.']) : L(['You have explored every part.', 'لقد استكشفت جميع الأجزاء.']); talk(x[2]); };
      $$('.lk-dot', dots).forEach(function (b) { b.onclick = function () { show(+b.dataset.i); }; });
      $('.lk-go', side).onclick = st === 0 ? finish : find;
    }
    function find() {
      beat = 2; put('find'); var list = rng.shuffle(p.parts.map(function (x, i) { return i; })).slice(0, st <= 1 ? 2 : 3), at = 0;
      side.innerHTML = '<p class="lk-ask"></p><p class="lk-hint"></p>' + btn(say('Continue', 'تابع')); var go = $('.lk-go', side); go.classList.add('sec'); go.onclick = think;
      var ask = function () { var x = p.parts[list[at]]; $('.lk-ask', side).textContent = L(['Find and tap: ', 'ابحث والمس: ']) + L(x[2]); talk(x[2]); };
      ask();
      $$('.lk-dot', dots).forEach(function (b) { b.onclick = function () {
        var i = +b.dataset.i, h = $('.lk-hint', side); if (at >= list.length) return;
        if (i === list[at]) { b.classList.add('right'); Fx.ok(); h.textContent = L(p.parts[i][3]); at++; if (at < list.length) setTimeout(function () { if (alive && beat === 2) ask(); }, st <= 1 ? 1500 : 900); else { $('.lk-ask', side).textContent = L(['You found them all.', 'وجدتها كلها.']); go.classList.remove('sec'); } }
        else { Fx.soft(); h.textContent = L(['That is “' + p.parts[i][2][0] + '”. Take another look.', 'هذا «' + p.parts[i][2][1] + '». ألقِ نظرة أخرى.']); }
      }; });
    }
    function think() {
      beat = 3; dots.innerHTML = '';
      side.innerHTML = '<p class="lk-ask">' + esc(L(p.q)) + '</p><p class="lk-hint">' + (st <= 1 ? say('Tell a grown-up what you notice.', 'أخبر الكبير بما تلاحظه.') : say('Think of your answer first, or write it down.', 'فكّر في إجابتك أولًا، أو اكتبها.')) + '</p>' + btn(say('See one good answer', 'شاهد إجابة جيدة')); talk(p.q);
      $('.lk-go', side).onclick = function () { side.innerHTML = '<p class="lk-ask">' + esc(L(p.q)) + '</p><p class="lk-a">' + esc(L(p.a)) + '</p><p class="lk-near"><b>' + say('Look around you', 'انظر حولك') + '</b> ' + esc(L(p.go)) + '</p>' + (o.end ? btn(o.end) : ''); talk(p.a); var g = $('.lk-go', side); if (g) g.onclick = o.leave; finish(); };
    }
    function finish() { if (!alive) return; Look.mark(id); $('.lk', el).classList.add('fin'); if (o.done) o.done(); if (st === 0 && o.leave) o.leave(); }
    notice();
    return function () { alive = false; };
  };
  /* inside a lesson: it opens the way on at once, so nobody is held at a picture */
  I.look = function (c) { var off = Look.mount(c.el, c.step.pic, { done: function () { c.done(); } }); c.setCleanup(off); c.done(); };
  Look.pick = function (id) { return /\.p2$/.test(id) ? null : Look.forSkill(id).filter(function (p) { return !Look.seen(p.id); })[0] || null; };
  Look.step = function (p) { return { k: 'look', pic: p.id, p: p.t, silent: true, lab: ['Look closely', 'انظر عن قرب'] }; };
  /* beside a lesson */
  Look.sheet = function (id) { var p = Look.get(id), off; if (!p) return; A.sheet(L(p.t), '<div class="lk-in"></div>', function (sh) { sh.classList.add('lk-sheet'); off = Look.mount($('.lk-in', sh), id, { end: say('Back to the lesson', 'العودة إلى الدرس'), leave: function () { A.closeSheet(); } }); }, { stack: true, onClose: function () { if (off) off(); } }); };

  /* ---------- a page for one picture, and the cabinet that holds them ---------- */
  A.V.look = function (args) {
    var p = Look.get(args[0]), off; if (!A.P() || !p) return { redirect: 'cabinet' };
    var here = Look.mine().map(function (x) { return x.id; }), nx = here[(here.indexOf(p.id) + 1) % here.length], ls = p.s.filter(function (s) { return C.skill(s) && C.skill(s).band <= A.stage(); }).slice(0, 3);
    return {
      html: '<div class="lk-page"><header><a class="abtn" href="#/cabinet" aria-label="' + say('Picture cabinet', 'خزانة الصور') + '">' + A.icon('back', 20) + '</a><h1>' + esc(L(p.t)) + '</h1></header><div class="lk-in"></div>' +
        (ls.length ? '<div class="lk-more"><h2>' + say('Related lessons', 'دروس ذات صلة') + '</h2>' + ls.map(function (s) { return '<button class="tu-opt h-' + C.rooms[C.skill(s).room].hue + '" data-a="room-open" data-id="' + esc(s) + '">' + A.icon(M.met(s) ? 'check' : 'book', 20) + '<span class="grow"><b>' + esc(L(C.skill(s).title)) + '</b><small>' + esc(L(C.rooms[C.skill(s).room].name)) + '</small></span>' + A.icon('next', 18) + '</button>'; }).join('') + '</div>' : '') + '</div>',
      mount: function (v) { off = Look.mount($('.lk-in', v), p.id, { end: say('Next photograph', 'الصورة التالية'), leave: function () { A.go('look/' + nx); } }); },
      unmount: function () { if (off) off(); Voice.stop(); },
      onBack: function () { A.go('cabinet'); return 'handled'; }
    };
  };
  A.V.cabinet = function () {
    if (!A.P()) return { redirect: 'home' };
    var mine = Look.mine(), n = mine.filter(function (p) { return Look.seen(p.id); }).length;
    return {
      html: '<div class="ph pg"><a class="backp" href="#/' + (A.stage() ? 'rooms' : 'home') + '">' + A.icon('back', 18) + '<span>' + say('Back', 'رجوع') + '</span></a><h1>' + say('Picture cabinet', 'خزانة الصور') + '</h1><p>' + say('Real photographs to explore closely.', 'صور حقيقية لتتأمّلها عن قرب.') + ' ' + N(n) + ' / ' + N(mine.length) + '</p></div><div class="wrap lk-cab">' +
        Look.GROUPS.map(function (g) { var ps = mine.filter(function (p) { return p.g === g[0]; }); return ps.length ? '<h2>' + esc(L(g[1])) + '</h2><div class="lk-grid">' + ps.map(function (p) { return '<a href="#/look/' + p.id + '"' + (Look.seen(p.id) ? ' class="seen"' : '') + '><img src="' + Look.small(p.id) + '" style="' + at(p) + '" alt="" loading="lazy" decoding="async"><b>' + esc(L(p.t)) + '</b>' + (Look.seen(p.id) ? '<i>' + A.icon('check', 14) + '</i>' : '') + '</a>'; }).join('') + '</div>' : ''; }).join('') + '</div>'
    };
  };
  Look.door = function () { if (!Look.mine().length) return ''; var ps = Look.GROUPS.map(function (g) { return Look.mine().filter(function (p) { return p.g === g[0]; }).sort(function (a, b) { return Look.seen(a.id) - Look.seen(b.id); })[0]; }).filter(Boolean).slice(0, 4); return '<a class="lk-door" href="#/cabinet"><span class="lk-door-p">' + ps.map(function (p) { return '<img src="' + Look.small(p.id) + '" style="' + at(p) + '" alt="" loading="lazy" decoding="async">'; }).join('') + '</span><span class="grow"><b>' + say('Picture cabinet', 'خزانة الصور') + '</b><small>' + say('Real photographs to explore closely', 'صور حقيقية لتتأمّلها عن قرب') + '</small></span>' + A.icon('next', 20) + '</a>'; };
})();
