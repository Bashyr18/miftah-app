/* Little Steps sessions and the parent area. The parent sees evidence, not vanity: what was learned, what is proven, what to talk about.
   Skills are never averaged into one number. Anything without evidence simply says so. */
(function () {
  'use strict';
  var A = window.A, $ = A.$, $$ = A.$$, esc = A.esc, L = A.L, T = A.T, C = window.C, M = window.M, Plan = window.Plan, Hifz = window.Hifz, I = window.I, Chart = window.Chart;
  var SEC = function (b, t) { return t ? '<div class="nur-sec"><b>' + esc(T(b)) + '</b><p>' + esc(L(t)) + '</p></div>' : ''; };

  /* ===== Little Steps: adult card, then one big thing, then a word from the adult ===== */
  A.V.nursery = function (args) {
    var i = +args[0], st = Plan.today().stops[i], n = st && C.nursery[st.id];
    if (!n) return { redirect: 'home' };
    var cleanup = null, timer;
    // Keep the spoken cue and the observation pathway independent of the artwork.
    var scenes = {
      'n.leaves':[0,'Two leaves of different sizes','ورقتان مختلفتا الحجم'],
      'n.sky':[1,'A cloud above green hills','سحابة فوق تلال خضراء'],
      'n.garden':[2,'A seedling and a watering can','نبتة ومرشّة ماء'],
      'n.water':[3,'A folded boat floating on water','قارب ورقي يطفو على الماء'],
      'n.ice':[4,'Ice melting on a blue plate','ثلج يذوب على طبق أزرق'],
      'n.ar1':[5,'A crescent above rooftops','هلال فوق البيوت'],
      'n.ar2':[6,'A glass of water','كوب ماء'],
      'n.smell':[7,'A lemon on a tree','ليمونة على الشجرة'],
      'n.ar6':[8,'Rain making circles in a puddle','المطر يرسم دوائر في بركة صغيرة']
    };
    var scene=scenes[n.id];
    function picture() {
      if(!scene)return '';
      return '<span class="nur-scene" style="--col:'+scene[0]%3+';--row:'+Math.floor(scene[0]/3)+'"><img src="sims/studio/notice.webp" alt="'+esc(L(scene.slice(1)))+'"></span>';
    }
    function stopActivity() {
      clearTimeout(timer);
      if (cleanup) { cleanup(); cleanup = null; }
      Voice.stop();
    }
    function adult(v) {
      v.innerHTML = '<div class="ph h-' + n.hue + '"><a class="backp" href="#/home">' + A.icon('back', 18) + '<span>' + esc(T('Today')) + '</span></a><h1>' + esc(L(n.title)) + '</h1><p>' + esc(L(C.experience(n.x))) + '</p></div><div class="wrap"><div class="nur-card h-' + n.hue + '">' + '<div class="nur-intro">'+picture()+SEC('Before you start', n.adult.prep)+'</div>' + SEC('Say', n.adult.say) + SEC('Show them', n.adult.model) + SEC('Stay safe', n.adult.safety) + SEC('Notice', n.adult.notice) + '</div><button class="btn pri big wide" id="nur-go" style="margin-top:16px">' + esc(T('Start together')) + '</button></div>';
      $('#nur-go', v).onclick = function () { child(v); };
    }
    function child(v) {
      var ch = n.child, html = '';
      v.innerHTML = '<div class="nur-child h-' + n.hue + '"><div id="nur-c" style="display:grid;place-items:center;gap:14px;width:100%"></div><button class="btn sec" id="nur-back">' + A.icon('grown', 20) + '<span>' + esc(T('Grown-up: finish')) + '</span></button></div>';
      if (ch.kind === 'dua') {
        var d = Object.values(window.DUA).find(function (x) { return x.id === ch.id; });
        if (d) $('#nur-back',v).insertAdjacentHTML('beforebegin','<small class="ref">'+esc(I.sourceLabel(d))+'</small>');
      }
      var c = $('#nur-c', v), speak = function () { if (ch.speakAr) Voice.say(ch.speakAr, { lang: 'ar' }); else if (ch.cue) Voice.say(L(ch.cue), { lang: A.ar() ? 'ar' : 'en' }); };
      if (ch.kind === 'greet') {
        c.innerHTML = A.art(ch.art, 180) + '<p class="sc-t">' + esc(L(ch.cue)) + '</p>';
      } else if (ch.kind === 'recite') {
        c.innerHTML = '<button class="nur-big" id="nur-t" aria-label="' + esc(T('Listen')) + '">' + A.art('book', 260, 'float') + '</button>';
        var su = window.QURAN.q[ch.s], a = 0, on = true, runId = 0;
        var startRecite = function () {
          runId++; var my = runId; a = 0; on = true; Voice.stop();
          (function go() { if (!on || my !== runId || a >= su.v.length) return; a++; Voice.ayah(ch.s, a).then(function (ok) { if (ok && on && my === runId) setTimeout(go, 300); }); })();
        };
        $('#nur-t', c).onclick = startRecite;
        startRecite();
        cleanup = function () { on = false; runId++; Voice.stop(); };
      } else if (ch.kind === 'dua') {
        c.innerHTML = '<button class="nur-big" id="nur-t" aria-label="' + esc(T('Listen')) + '">' + A.art(ch.art, 260, 'float') + '</button>';
        var play = function () { Voice.dua(ch.id); }; $('#nur-t', c).onclick = play; timer = setTimeout(play, 400);
      } else if (ch.kind === 'count') {
        var cnt = 0; var r = A.rng(5);
        c.innerHTML = '<div class="plate"><div class="plate-dish"></div>' + Array.apply(null, Array(ch.n)).map(function (_, j) { var q = ch.n <= 3 ? [[25, 50], [50, 50], [75, 50]][j] : [[28, 30], [72, 30], [50, 52], [28, 72], [72, 72]][j]; return '<button class="pl-obj" aria-label="' + esc(L(['Count object ','عدّ العنصر '])) + A.num(j + 1) + '" aria-pressed="false" style="left:' + q[0] + '%;top:' + q[1] + '%">' + A.art(ch.art, 84) + '<b></b></button>'; }).join('') + '</div>';
        $$('.pl-obj', c).forEach(function (b) { b.onclick = function () { if (b.classList.contains('on')) return; cnt++; b.classList.add('on'); b.setAttribute('aria-pressed', 'true'); $('b', b).textContent = A.num(cnt); Fx.pop(b); Fx.tap(); Voice.say(A.ar() ? A.num(cnt) : String(cnt), { lang: A.ar() ? 'ar' : 'en' }); if (cnt === ch.n) Fx.bloomAt(c, null, true); }; });
      } else if (ch.kind === 'choose') {
        c.innerHTML = '<div class="nur-pair"><button id="nb" class="float" aria-label="' + esc(L(['Big','كبير'])) + '">' + A.art(ch.a, 210) + '</button><button id="ns" aria-label="' + esc(L(['Small','صغير'])) + '">' + A.art(ch.a, 96) + '</button></div>';
        timer = setTimeout(speak, 350);
        $('#nb', c).onclick = function () { Fx.bloomAt($('#nb', c), null, true); Fx.ok(); Voice.say(A.ar() ? 'كبير' : 'Big!', { lang: A.ar() ? 'ar' : 'en' }); };
        $('#ns', c).onclick = function () { Fx.pop($('#ns', c)); Fx.tap(); Voice.say(A.ar() ? 'صغير' : 'Small', { lang: A.ar() ? 'ar' : 'en' }); };
      } else if (ch.kind === 'trace') {
        c.innerHTML = '<canvas id="nurc" style="width:100%;height:min(62vh,100dvh - 120px);max-width:680px;background:var(--s1);border-radius:30px;touch-action:none"></canvas>';
        var cv = $('#nurc', c), g = cv.getContext('2d'), dpr = Math.min(devicePixelRatio || 1, 2); cv.width = cv.clientWidth * dpr; cv.height = cv.clientHeight * dpr; g.scale(dpr, dpr); g.lineCap = g.lineJoin = 'round'; g.lineWidth = 18; var dn = false, hue = 0;
        cv.onpointerdown = function (e) { dn = true; cv.setPointerCapture(e.pointerId); g.beginPath(); var r0 = cv.getBoundingClientRect(); g.moveTo((e.clientX-r0.left)*cv.width/dpr/r0.width, (e.clientY-r0.top)*cv.height/dpr/r0.height); };
        cv.onpointermove = function (e) { if (!dn) return; var r0 = cv.getBoundingClientRect(); hue = (hue + 2) % 360; g.strokeStyle = 'hsl(' + (35 + Math.sin(hue / 30) * 30) + ',85%,60%)'; g.lineTo((e.clientX-r0.left)*cv.width/dpr/r0.width, (e.clientY-r0.top)*cv.height/dpr/r0.height); g.stroke(); g.beginPath(); g.moveTo((e.clientX-r0.left)*cv.width/dpr/r0.width, (e.clientY-r0.top)*cv.height/dpr/r0.height); };
        cv.onpointerup = cv.onpointercancel = function () { dn = false; };
        timer = setTimeout(speak, 350);
      } else {
        c.innerHTML = '<button class="nur-big" id="nur-t" aria-label="' + esc(T('Listen')) + '">' + A.art(ch.art, 260, 'float') + '</button>';
        if(scene){
          var tap=$('#nur-t',c);
          tap.classList.add('nur-illustrated');
          tap.setAttribute('aria-label',L(scene.slice(1))+' · '+T('Listen'));
          tap.innerHTML=picture()+'<span class="nur-cue">'+A.icon('speak',24)+'<bdi'+(ch.speakAr?' lang="ar" dir="rtl"':'')+'>'+esc(ch.speakAr||L(ch.cue))+'</bdi></span>';
          $('img',tap).onerror=function(){tap.innerHTML=A.art(ch.art,220);};
        }
        $('#nur-t', c).onclick = function () { speak(); Fx.bloomAt($('#nur-t', c), null, true); Fx.tap(); };
        timer = setTimeout(speak, 350);
      }
      $('#nur-back', v).onclick = function () { stopActivity(); observe(v); };
    }
    function observe(v) {
      v.innerHTML = '<div class="wrap" style="padding-top:calc(var(--sat) + 40px)"><div class="ph-t" style="display:grid;gap:8px;justify-items:center;text-align:center"><h1 style="font-size:calc(26px*min(var(--tz,1),1.4))">' + esc(T('What did you see?')) + '</h1><p style="color:var(--t2)">' + esc(L(n.title)) + '</p></div><div class="obs" style="margin-top:20px">' + C.OBS.map(function (o, k) { return '<button data-o="' + k + '">' + esc(L(o)) + '</button>'; }).join('') + '</div><p class="ref" style="margin-top:16px">' + esc(T('This is for your notes. It is not a mark.')) + '</p></div>';
      $$('[data-o]', v).forEach(function (b) {
        b.onclick = function () {
          var d = A.D(); d.obs.push({ t: A.now().getTime(), kind: 'nursery', id: n.id, title: L(n.title), value: L(C.OBS[+b.dataset.o]) }); M.tally(d, 240000);
          Plan.complete(i); Fx.tap(); A.afterStop();
        };
      });
    }
    return { bare: true, hue: n.hue, html: '<div id="nur"></div>', mount: function (el) { adult($('#nur', el)); }, unmount: stopActivity };
  };

  /* ===== the gate: quick for a grown-up, slow for a toddler ===== */
  var unlocked = 0;
  var pinBusy = false;
  var pinRecord = /^v1\$([a-f0-9]{32})\$([a-f0-9]{64})\$([a-f0-9]{64})$/;
  function hex(bytes) { return Array.from(new Uint8Array(bytes), function (b) { return b.toString(16).padStart(2, '0'); }).join(''); }
  function randomCode() { return hex(crypto.getRandomValues(new Uint8Array(16))); }
  function bytes(s) { return new TextEncoder().encode(s); }
  async function pinHash(pin, salt) {
    var key = await crypto.subtle.importKey('raw', bytes(pin), 'PBKDF2', false, ['deriveBits']);
    return hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: bytes('miftah-pin:' + salt), iterations: 600000, hash: 'SHA-256' }, key, 256));
  }
  async function recoveryHash(code, salt) { return hex(await crypto.subtle.digest('SHA-256', bytes('miftah-recovery:' + salt + ':' + code))); }
  async function makePin(pin) {
    var salt = randomCode(), code = randomCode();
    return { record: ['v1', salt, await pinHash(pin, salt), await recoveryHash(code, salt)].join('$'), code: code };
  }
  function showRecovery(code) {
    A.sheet(L(['Save your recovery code', 'احفظ رمز الاسترداد']), '<p>' + esc(L(['Keep this code somewhere private. You can use it to clear a forgotten PIN.', 'احتفظ بهذا الرمز في مكان خاص. يمكنك استخدامه لإلغاء رمز والدين منسي.'])) + '</p><p id="gp-recovery-code" dir="ltr" style="overflow-wrap:anywhere;user-select:text"><code>' + esc(code.match(/.{8}/g).join(' ')) + '</code></p>');
  }
  function pinError() { A.toast(L(['A PIN cannot be used here', 'حماية رمز الوالدين غير متاحة هنا']), 'bad'); }
  A.pinSet = async function (input) {
    var pin = input.value.trim(), state = A.S;
    if (pinBusy || !open()) return;
    if (!/^\d{4,6}$/.test(pin)) { A.toast(L(['Use 4 to 6 digits', 'استعمل ٤ إلى ٦ أرقام']), 'hint'); return; }
    pinBusy = true;
    try {
      var next = await makePin(pin);
      if (!input.isConnected || state !== A.S || !open()) return;
      state.pin = next.record; state.gate = { a: 0 }; A.saveNow(); A.rerender();
      showRecovery(next.code);
    } catch (e) { pinError(); } finally { pinBusy = false; }
  };
  A.pinClear = function () {
    if (pinBusy || !open() || !A.S.pin) return;
    A.S.pin = ''; A.S.gate = { a: 0 }; A.saveNow(); A.rerender(); A.toast(T('Saved'), 'ok');
  };
  function pinLockLeft() { var g = A.S.gate || {}; return g.until && g.until > Date.now() ? Math.ceil((g.until - Date.now()) / 1000) : 0; }
  async function checkPin(val, recovery, input) {
    var left = pinLockLeft();
    if (left > 0) { A.toast(L(['Wait ' + left + 's before trying again', 'انتظر ' + A.num(left) + ' ثانية قبل المحاولة']), 'hint'); return null; }
    var state = A.S, stored = state.pin, record = pinRecord.exec(stored), route = A.route(), match = false, next = null;
    if (recovery) {
      val = val.toLowerCase().replace(/[\s-]/g, '');
      match = record && /^[a-f0-9]{32}$/.test(val) && await recoveryHash(val, record[1]) === record[3];
    } else if (/^\d{4,6}$/.test(val)) {
      match = record ? await pinHash(val, record[1]) === record[2] : val === stored;
      if (match && !record) next = await makePin(val);
    }
    var sheet = input.closest('.sheet');
    if (!input.isConnected || (sheet && !sheetStack.some(function (s) { return s[1] === sheet; })) || route !== A.route() || state !== A.S || state.pin !== stored) return null;
    if (match) {
      if (recovery || next) state.pin = next ? next.record : '';
      state.gate = { a: 0 }; A.saveNow();
      return { code: next && next.code };
    }
    var g = state.gate = state.gate || { a: 0 };
    g.a = (g.a || 0) + 1;
    if (g.a >= 5) g.until = Date.now() + Math.min(A.PIN_WAIT_MAX, 30000 * Math.pow(2, Math.min(3, g.a - 5)));
    A.saveNow();
    return null;
  }
  function pinFields(prefix) {
    return '<input class="tin" id="' + prefix + '-pin" type="password" inputmode="numeric" maxlength="6" autocomplete="off" dir="ltr" aria-label="' + esc(L(['Parent PIN', 'رمز الوالدين'])) + '" placeholder="' + esc(L(['Parent PIN', 'رمز الوالدين'])) + '"><button class="btn pri wide" id="' + prefix + '-go">' + esc(L(['Open', 'فتح'])) + '</button>' + (pinRecord.test(A.S.pin) ? '<button class="btn ghost wide" id="' + prefix + '-recover">' + esc(L(['Use recovery code', 'استخدم رمز الاسترداد'])) + '</button>' : '');
  }
  function bindPin(el, prefix, accept) {
    var i = $('#' + prefix + '-pin', el), go = $('#' + prefix + '-go', el), recover = $('#' + prefix + '-recover', el);
    var usingRecovery = false;
    go.onclick = async function () {
      if (pinBusy) return;
      pinBusy = go.disabled = true;
      try {
        var result = await checkPin(i.value.trim(), usingRecovery, i);
        if (result) { accept(); if (result.code) showRecovery(result.code); }
        else if (i.isConnected) { Fx.shake(i); i.value = ''; }
      } catch (e) { pinError(); } finally { pinBusy = go.disabled = false; }
    };
    i.onkeydown = function (e) { if (e.key === 'Enter') go.click(); };
    if (recover) recover.onclick = function () {
      if (pinBusy) return;
      usingRecovery = !usingRecovery;
      i.value = ''; i.maxLength = usingRecovery ? 48 : 6; i.inputMode = usingRecovery ? 'text' : 'numeric';
      i.placeholder = usingRecovery ? L(['Recovery code', 'رمز الاسترداد']) : L(['Parent PIN', 'رمز الوالدين']);
      i.setAttribute('aria-label', i.placeholder);
      recover.textContent = usingRecovery ? L(['Use parent PIN', 'استخدم رمز الوالدين']) : L(['Use recovery code', 'استخدم رمز الاسترداد']);
      i.focus();
    };
  }
  function mathSum() {
    var r = A.rng(A.seed() ^ (Date.now() & 0xffff)), a = r.int(27, 68), b = r.int(14, 39), ans = a + b;
    var sets = [[10, -10], [10, 20], [-10, -20], [9, -11], [11, -9]], d = r.pick(sets);
    return { a: a, b: b, ans: ans, opts: r.shuffle([ans, ans + d[0], ans + d[1]]) };
  }
  function gate() {
    if (A.S.pin) return {
      bare: true,
      html: '<div class="ph h-gold"><a class="backp" href="#/home">' + A.icon('back', 18) + '<span>' + esc(T('Today')) + '</span></a></div><div class="gate wrap">' + A.art('lock', 90) + '<h1 style="font-size:calc(24px*min(var(--tz,1),1.4))">' + esc(T('For grown-ups')) + '</h1><div style="width:100%;max-width:270px;display:grid;gap:8px">' + pinFields('gp') + '</div></div>',
      mount: function (v) { bindPin(v, 'gp', function () { unlocked = Date.now(); A.rerender(); }); }
    };
    var q = mathSum();
    return {
      bare: true,
      html: '<div class="ph h-gold"><a class="backp" href="#/home">' + A.icon('back', 18) + '<span>' + esc(T('Today')) + '</span></a></div><div class="gate wrap">' + A.art('lock', 90) + '<h1 style="font-size:calc(24px*min(var(--tz,1),1.4))">' + esc(T('For grown-ups')) + '</h1><p id="gp-q" dir="ltr" style="color:var(--t2)">' + A.num(q.a) + ' + ' + A.num(q.b) + ' = ?</p><div class="numrow" id="gp-opts" style="width:100%;max-width:340px">' + q.opts.map(function (o) { return '<button class="numopt" data-v="' + o + '">' + A.num(o) + '</button>'; }).join('') + '</div></div>',
      mount: function (v) {
        function bind(cur) {
          $$('.numopt', v).forEach(function (b) {
            b.onclick = function () {
              if (+b.dataset.v === cur.ans) { unlocked = Date.now(); A.rerender(); return; }
              Fx.shake(b);
              var nq = mathSum();
              $('#gp-q', v).textContent = A.num(nq.a) + ' + ' + A.num(nq.b) + ' = ?';
              $('#gp-opts', v).innerHTML = nq.opts.map(function (o) { return '<button class="numopt" data-v="' + o + '">' + A.num(o) + '</button>'; }).join('');
              bind(nq);
            };
          });
        }
        bind(q);
      }
    };
  }
  function parentRoute() { return !!A.recordHold || /^(parent|place|desk|marking)(\/|$)/.test(A.route()); }
  function open() {
    if (!parentRoute()) unlocked = 0;
    return unlocked !== 0 && Date.now() - unlocked < 20 * 60000;
  }
  A.grownOpen = open;
  A.grownGate = gate;
  /* leaving the parent area locks it again: a child should not walk back in behind you */
  window.addEventListener('hashchange', open);
  function dayMs(d, k) { return Math.max(d.time[k] || 0, (d.screen || {})[k] || 0); }
  /* a quick check before something only a grown-up may decide; does not leave the parent area unlocked when called from a child screen */
  A.askGrown = function (done) {
    if (open()) { done(); return; }
    var route = A.route();
    function accept() {
      A.closeSheet();
      if (A.route() !== route) return;
      if (parentRoute()) unlocked = Date.now();
      done();
    }
    if (A.S.pin) {
      A.sheet(L(['For grown-ups', 'للكبار']), pinFields('g'), function (el) { bindPin(el, 'g', accept); });
      return;
    }
    var q = mathSum();
    A.sheet(T('For grown-ups'), '<p id="g-q" dir="ltr" style="color:var(--t2);text-align:center;font-size:calc(20px*var(--tz,1))">' + A.num(q.a) + ' + ' + A.num(q.b) + ' = ?</p><div class="numrow" id="g-opts" style="margin-top:12px">' + q.opts.map(function (o) { return '<button class="numopt" data-v="' + o + '">' + A.num(o) + '</button>'; }).join('') + '</div>', function (el) {
      function bind(cur) {
        $$('.numopt', el).forEach(function (x) {
          x.onclick = function () {
            if (+x.dataset.v === cur.ans) { accept(); return; }
            Fx.shake(x);
            var nq = mathSum();
            $('#g-q', el).textContent = A.num(nq.a) + ' + ' + A.num(nq.b) + ' = ?';
            $('#g-opts', el).innerHTML = nq.opts.map(function (o) { return '<button class="numopt" data-v="' + o + '">' + A.num(o) + '</button>'; }).join('');
            bind(nq);
          };
        });
      }
      bind(q);
    });
  };

  A.V.parent = function (args) {
    if (!open()) return gate();
    if (args[0] === 'settings') return settings();
    if (args[0] === 'week') return A.teachingWeek();
    if (args[0] === 'me') return mePage();
    if (args[0] === 'updates') return updatesPage();
    if (args[0] === 'voices') return voices();
    if (args[0] === 'add') return addChild();
    if (args[0] === 'about') return about();
    if (args[0] === 'media') return A.mediaLib();
    if (args[0] && args[1] === 'sheet') return sheetView(args[0], args[2], args[3]);
    if (args[0] && args[1] === 'mark') return markView(args[0], args[2]);
    if (args[0]) return child(args[0], args[1] || 'today');
    return A.family();
  };
  function head(title, sub, back, label, right) { return '<div class="ph h-gold">' + A.woodHead() + '<a class="backp" href="#/' + back + '" aria-label="' + esc(label) + '">' + A.icon('back', 18) + '</a><h1>' + esc(title) + '</h1>' + (right || '') + '</div>' + (sub ? '<p class="page-intro">' + esc(sub) + '</p>' : ''); }
  function hrs(ms) { var m = Math.round(ms / 60000); if (m < 60) return A.num(m) + ' ' + T('min'); return A.num(Math.floor(m / 60)) + ' ' + T('h') + ' ' + A.num(m % 60) + ' ' + T('min'); }

  function addChild() {
    return { html: '<div class="ph h-gold">' + A.woodHead() + '<a class="backp" href="#/parent">' + A.icon('back', 18) + '<span>' + esc(T('Parents')) + '</span></a></div><div class="wrap" id="af" style="display:grid;gap:14px;justify-items:center;padding-top:10px"></div>', mount: function (v) { A.V.__form($('#af', v), null, function (p) { A.placeDefault(p); A.saveNow(); A.go('parent'); }); } };
  }
  /* an older child need not start with the alphabet of maths: they are placed, and the parent can move it */
  A.placeDefault = function (p) {
    if (A.stage(p) < 2) return;
    var d = A.D(p.id);
    ['math', 'english'].forEach(function (r) { C.rooms[r].units.forEach(function (u) { if (u.band === 1) u.skills.forEach(function (s) { d.placed[s.id] = 1; }); }); });
  };

  /* ===== one child ===== */
  var TABS = [['today', ['Today', 'اليوم']], ['plan', ['Plan', 'الخطة']], ['log', ['Progress', 'التقدّم']], ['make', ['Print', 'طباعة']], ['hear', ['Qurʾān', 'القرآن']], ['rooms', ['Subjects', 'المواد']], ['talk', ['Discuss', 'نقاش']], ['record', ['Record', 'السجل']], ['set', ['Setup', 'الإعداد']]];
  function child(pid, tab) {
    var p = A.profile(pid); if (!p) return { redirect: 'parent' };
    var html = { today: tToday, log: function (q) { return A.tLog(q); }, plan: tPlan, make: tMake, hear: tHear, rooms: tRooms, talk: tTalk, record: tRecord, set: tSet }[tab] || tToday;
    var r = html(p);
        var on = TABS.filter(function (t) { return t[0] === tab; })[0] || TABS[0], extra = TABS.indexOf(on) > 3;
    /* four tabs and More on a phone, all nine where there is room: the stylesheet chooses, so turning the phone never hides one */
    var tabs = '<nav class="tabs" data-ui="1" aria-label="' + esc(p.name) + '">' + TABS.map(function (t, i) { return '<a class="tab ' + (t === on ? 'on' : '') + (i > 3 ? ' tab-x' : '') + '"' + (t === on ? ' aria-current="page"' : '') + ' href="#/parent/' + pid + '/' + t[0] + '">' + esc(L(t[1])) + '</a>'; }).join('') +
      '<button type="button" class="tab tab-more' + (extra ? ' on' : '') + '" aria-haspopup="dialog"><span class="tab-l">' + esc(extra ? L(on[1]) : L(['More', 'المزيد'])) + '</span><svg class="pk-chev" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button></nav>';
    return {
      html: '<header class="ph h-gold gu-bar">' + (A.woodHead ? A.woodHead() : '') + '<a class="backp" href="#/parent" aria-label="' + esc(T('Parents')) + '">' + A.icon('back', 18) + '</a><div class="gu-bar-t"><h1>' + esc(p.name) + '</h1><small>' + esc((A.stage(p) === 0 ? L(['Early years', 'الطفولة المبكرة']) : L(C.yearName(Flow.yearOf(p)))) + ' · ' + L(['age ', 'العمر ']) + A.num(A.age(p))) + '</small></div>' + (tab === 'set' ? '' : '<a class="abtn" href="#/parent/' + pid + '/set" aria-label="' + esc(T('Setup')) + '" title="' + esc(T('Setup')) + '">' + A.icon('gear', 20) + '</a>') + '</header>' + tabs + '<div class="wrap gu-tab gu-' + on[0] + '">' + (on[0] === 'today' ? r.html : '<div class="gu-sheet">' + r.html + '</div>') + '</div>',
      mount: function (v) {
        var more = $('.tab-more', v); if (more) more.onclick = function () { A.picker(L(['More', 'المزيد']), TABS.slice(4).map(function (t) { return { v: t[0], t: L(t[1]) }; }), extra ? on[0] : '', function (k) { A.go('parent/' + pid + '/' + k); }); };
        if (r.mount) return r.mount(v);
      },
      unmount: r.unmount
    };
  }
  function stopLabel(s) {
    if (s.t === 'practice') return L(['Practice', 'تدريب']) + ' · ' + L(C.rooms[s.room].name);
    if (s.t === 'read') return L(['Reading', 'القراءة']);
    if (s.t === 'review') return L(['Review', 'مراجعة']) + ' · ' + A.num(s.items.length);
    if (s.t === 'hifz') return T('Qurʾān');
    if (s.t === 'mission') return T('A real deed');
    if (s.t === 'move') return T('Move your body');
    if (s.t === 'check') return T('Show what you know') + ' · ' + L(C.units[s.unit].title);
    if (s.t === 'nursery') return L(C.nursery[s.id].title);
    return L(C.skill(s.s).title);
  }
  /* the page itself is drawn in v-dash.js; here is only what its buttons do */
  function tToday(p) {
    return {
      html: A.tDash(p, stopLabel),
      mount: function (v) {
        $$('[data-conf]', v).forEach(function (b) { b.onclick = function () { M.confirm(b.dataset.id, b.dataset.conf === '1', p.id); A.rerender(); }; });
        $$('[data-sdone]', v).forEach(function (b) { b.onclick = function () { Print.done(b.dataset.sdone, true, p.id); A.saveSay(T('Saved')); A.rerender(); }; });
        $$('[data-sskip]', v).forEach(function (b) { b.onclick = function () { Print.done(b.dataset.sskip, false, p.id); A.rerender(); }; });
        $$('[data-kept]', v).forEach(function (b) { b.onclick = function () { var x = (p.promises || []).filter(function (q) { return q.id === b.dataset.kept; })[0]; if (x) { x.kept = A.now().getTime(); A.saveNow(); A.rerender(); } }; });
        $$('[data-skip]', v).forEach(function (b) { b.onclick = function () { var x = Plan.today(p.id).stops[+b.dataset.skip]; if (x) { x.done = true; x.skipped = true; A.saveNow(); A.rerender(); } }; });
      }
    };
  }
  /* ===== the plan: what the engine expects, and why ===== */
  function tPlan(p) {
    if (A.stage(p) === 0) return { html: '<div class="card"><p style="color:var(--t2);line-height:1.5">' + esc(L(['Little Steps has no timetable. Just two short activities a day, led by you, and mostly real play.', 'لا تتبع «الخطوات الأولى» جدولًا ثابتًا: نشاطان قصيران يوميًا بقيادتك، وأغلبهما لعب عملي حقيقي.'])) + '</p></div><div class="card teacher-guide"><h3>' + esc(L(['Show, wait, take turns','اعرض وانتظر وتبادل الأدوار'])) + '</h3><p>' + esc(L(['Touch one thing and say one word. Wait for a look, a point or a sound. Then let them show you.','المس شيئًا وقل كلمة واحدة. انتظر نظرة أو إشارة أو صوتًا. اتبع اهتمام الطفل ثم دعه يريك.'])) + '</p><p>' + esc(L(['Next time, use a different thing. See what they do before you help. Stop when they look away.','في المرة القادمة جرّب شيئًا آخر. لاحظ ما يفعله الطفل قبل التلميح وتوقّف حين ينصرف.'])) + '</p></div>' };
    var days = Flow.preview(p.id, 7), pr = Flow.prep(p.id), lang = A.ar() ? 'ar-u-nu-arab' : 'en', pace = Flow.pace(p.id);
    var rows = days.map(function (d) { return '<div class="li"><span class="pl-day">' + esc(d.date.toLocaleDateString(lang, { weekday: 'short' })) + '</span><span class="grow">' + (d.kind === 'rest' ? '<small>' + esc(L(['Rest day: Qurʾān and offline activities', 'راحة: القرآن وأنشطة واقعية'])) + '</small>' : d.kind === 'light' ? '<small>' + esc(L(['Review and making things, no new lessons', 'مراجعة ومشاريع عملية، بلا دروس جديدة'])) + '</small>' : d.lessons.length ? d.lessons.map(function (s) { return '<button class="plan-guide h-' + C.rooms[s.room].hue + '" data-a="ws-guide" data-p="' + esc(p.id) + '" data-s="' + esc(s.id) + '"><i class="rdot"></i><span>' + esc(L(s.title)) + '</span>' + A.icon('book',18) + '</button>'; }).join('') : '<small>' + esc(L(['Every open lesson is finished', 'أنجز كل الدروس المتاحة'])) + '</small>') + '</span></div>'; }).join('');
    var need = pr.need.length ? '<div class="card"><h3>' + esc(L(['Have ready for tomorrow', 'جهّز للغد'])) + '</h3><div class="lst">' + pr.need.map(function (x) { return '<div class="li">' + A.art(x.m.art, 34) + '<span class="grow"><b>' + esc(L(x.m.materials)) + '</b><small>' + esc(L(x.m.t)) + '</small></span></div>'; }).join('') + '</div></div>' : '';
    return { html: '<div class="gu-col">' + need + '<div class="card"><h3>' + esc(T('The week ahead')) + '</h3><p class="ref">' + esc(L(['Tap any lesson to open its teaching guide.', 'اختر أي درس لعرض دليل التدريس الخاص به.'])) + '</p><div class="lst">' + rows + '</div><p class="ref" style="margin-top:8px;text-align:start">' + esc(L(['This is only a guess, and it changes as they learn. To bring a lesson forward, open it in Subjects and choose Teach this next.', 'هذه نظرة مبدئية تتغيّر حسب التقدّم. لتقديم درس معيّن، افتحه من «المواد» واختر «علّم هذا تاليًا».'])) + '</p></div>' + '</div><div class="gu-col">' + (A.tutorPlan ? A.tutorPlan(p) : '') + '<div class="card"><h3>' + esc(L(['How the daily plan works', 'كيف تُبنى الخطة اليومية'])) + '</h3><p style="color:var(--t2);line-height:1.5;font-size:calc(14.5px*var(--tz,1))">' + esc(L(['Every morning, the plan is made from what they remember. Review comes first, then the Qurʾān, then new lessons in the subjects that need them most. If they are finding it hard, there are fewer new lessons. If they are remembering well, there are more.', 'كل صباح تتجدد الخطة حسب ما يتذكّره الطفل. تبدأ بالمراجعة، ثم القرآن، ثم دروس جديدة من المواد التي تحتاج اهتمامًا أكثر. الصعوبة تُبطئ الوتيرة، والحفظ الثابت يُسرّعها.'])) + '</p><p class="ref why">' + esc(L(['New lessons a day', 'الدروس الجديدة يوميًا'])) + ': ' + A.num(pace.news) + (pace.why.length ? '. ' + pace.why.map(function (w) { return esc(L(w)); }).join(' ') : '') + '</p></div></div><div class="card card-wide"><h3>' + esc(L(['Progress across subjects', 'التقدّم في المواد'])) + '</h3>' + Chart.journey(p) + '</div>' };
  }
  /* ===== make: paper that knows the child ===== */
  function tMake(p) {
    var list = Print.available(p.id), sug = Print.suggest(p.id), byG = {};
    list.forEach(function (k) { (byG[k.group] = byG[k.group] || []).push(k); });
    var row = function (k) { return '<a class="li" href="#/parent/' + p.id + '/sheet/' + k.id + '"><span class="grow"><b>' + esc(L(k.title)) + '</b><small>' + esc(L(k.desc)) + '</small></span>' + A.icon('next', 20).replace('class="ic"', 'class="ic ic-flip"') + '</a>'; };
    var sugH = sug.length ? '<section class="gu-good-now"><h2>' + esc(T('Good for today')) + '</h2><div class="gu-minis">' + sug.map(function (id) { var k = Print.KINDS[id]; return '<a class="gu-mini" href="#/parent/' + p.id + '/sheet/' + id + '"><span class="gu-mini-p" data-mini="' + id + '" aria-hidden="true"></span><span class="gu-mini-t"><b>' + esc(L(k.title)) + '</b><small>' + esc(L(k.desc)) + '</small></span></a>'; }).join('') + '</div></section>' : '';
    var first = Print.GROUPS.filter(function (g) { return byG[g[0]]; })[0], log = (A.D(p.id).sheets || []).slice(-8).reverse();
    var dupL = {}; log.forEach(function (x) { var k = Print.titleOf(x); dupL[k] = (dupL[k] || 0) + 1; });
    var logH = log.length ? '<div class="card"><h3>' + esc(L(['Printed', 'ما طُبع'])) + '</h3><div class="lst">' + log.map(function (x) {
      var wait = Print.waiting(x), href = x.q && wait ? '#/parent/' + p.id + '/mark/' + x.id : Print.KINDS[x.kind] && x.seed ? '#/parent/' + p.id + '/sheet/' + x.kind + '/' + x.seed : '';
      return (href ? '<a class="li" href="' + href + '">' : '<div class="li">') + A.icon('print', 20) + '<span class="grow"><b>' + esc(Print.titleOf(x)) + '</b><small>' + esc(new Date(x.t).toLocaleDateString(A.ar() ? 'ar-u-nu-arab' : 'en-GB', { day: 'numeric', month: 'short' })) + (dupL[Print.titleOf(x)] > 1 ? ' · ' + esc(x.id) : '') + (x.n > 1 ? ' · ' + A.num(x.n) + '×' : '') + '</small></span><span class="sh-st' + (wait ? ' on' : '') + '">' + esc(Print.status(x)) + '</span>' + (href ? '</a>' : '</div>');
    }).join('') + '</div><p class="ref" style="margin-top:8px;text-align:start">' + esc(L(['Tap a sheet to reprint the same version or enter marks.', 'اختر أي ورقة لإعادة طباعة النسخة نفسها أو لإدخال التصحيح.'])) + '</p></div>' : '';
    return {
      html: '<!--door-->' + sugH + '<p class="gu-say">' + esc(L(['Each sheet is made fresh from what this child is learning now. Mark a practice sheet here afterwards, and it counts in their record.', 'تُنشأ كل ورقة طباعة خصيصًا مما يتعلّمه طفلك الآن. ويمكن تصحيح أوراق التدريب هنا بعد إنجازها لتُحتسب في تقدّمه.'])) + '</p>' + Print.GROUPS.map(function (g) { return byG[g[0]] ? '<details class="card gu-grp"' + (innerWidth >= 900 || g === first ? ' open' : '') + '><summary><h3>' + esc(T(g[1])) + '</h3><small>' + A.num(byG[g[0]].length) + '</small></summary><div class="lst">' + byG[g[0]].map(row).join('') + '</div></details>' : ''; }).join('') + logH,
      /* the suggestions are shown as the sheets themselves, made now from this child's record */
      mount: function (v) {
        if (!sug.length) return;
        var css = document.createElement('style'); css.textContent = Print.CSS.replace('@page{size:A4;margin:11mm}', ''); $('.gu-minis', v).appendChild(css);
        $$('[data-mini]', v).forEach(function (m) {
          var res = null, box = document.createElement('div');
          try { res = Print.make(m.dataset.mini, p.id, A.seed(), {}); } catch (e) { console.error(e); }
          if (res) box.innerHTML = res.html;
          var pg = $('.pp', box); if (!pg) { m.closest('.gu-mini').classList.add('none'); return; }
          m.innerHTML = '<span class="ppz"></span>'; var z = m.firstChild; z.appendChild(pg); z.style.transform = 'scale(' + (m.clientWidth || 160) / 794 + ')';
        });
      }
    };
  }
  function sheetView(pid, kindId, again) {
    var p = A.profile(pid), k = Print.KINDS[kindId]; if (!p || !k) return { redirect: 'parent' };
    /* a seed in the address is a sheet printed before: the same version, with its own code, and its language choice */
    var old = again ? (A.D(pid).sheets || []).filter(function (x) { return x.kind === kindId && String(x.seed) === String(again); })[0] : null;
    var res = null, seed = again ? +again : A.seed(), opts = old && old.opts ? Object.assign({}, old.opts) : {};
    function build(v) {
      res = Print.make(kindId, pid, seed, opts); if (res) res.opts = Object.assign({}, opts);
      var box = $('#ppv', v);
      if (!res) { box.innerHTML = '<div class="card"><p style="color:var(--t2)">' + esc(L(['Nothing to print yet. After a few lessons, sheets from their own work appear here.', 'لا توجد أوراق جاهزة للطباعة بعد. بعد بضعة دروس ستظهر هنا أوراق مخصّصة لعمله.'])) + '</p></div>'; box.classList.add('none'); box.style.height = 'auto'; $('#pp-go', v).disabled = true; return; }
      box.classList.remove('none'); $('#pp-go', v).disabled = false;
      box.innerHTML = '<style>' + Print.CSS.replace('@page{size:A4;margin:11mm}', '') + '</style><div class="ppz">' + res.html + '</div>';
      /* the paper is A4 wide; the preview shows it true to shape, scaled to the phone */
      var z = $('.ppz', box), w = box.clientWidth || 340, sc = w / 810; z.style.transform = 'scale(' + sc + ')'; box.style.height = (z.scrollHeight * sc + 8) + 'px';
    }
    return {
      html: '<div class="ph h-gold">' + A.woodHead() + '<a class="backp" href="#/parent/' + pid + '/make">' + A.icon('back', 18) + '<span>' + esc(T('Make')) + '</span></a><h1>' + esc(L(k.title)) + '</h1><p>' + esc(L(k.desc)) + '</p></div><div class="wrap" style="margin-top:12px"><div class="pp-acts"><button class="btn pri" id="pp-go">' + A.icon('print', 20) + '<span>' + esc(T('Print or save as PDF')) + '</span></button>' + (Print.canScreen && Print.canScreen(kindId) ? '<button class="btn sec" id="pp-scr">' + A.icon('pen', 18) + '<span>' + esc(L(['Do it on screen', 'أنجزها على الشاشة'])) + '</span></button>' : '') + '<button class="btn sec" id="pp-new">' + esc(T('A new version')) + '</button>' + (kindId === 'floor' || kindId === 'bingo' ? '<button class="btn sec" id="pp-lang">' + esc(T('Arabic or English')) + '</button>' : '') + (k.screen ? '<a class="btn sec" href="#/cards/' + pid + '/' + kindId + '">' + esc(T('Use on screen')) + '</a>' : '') + '</div><div class="ppv" id="ppv"></div></div>',
      mount: function (v) {
        build(v);
        $('#pp-new', v).onclick = function () { seed = A.seed(); build(v); };
        var lg = $('#pp-lang', v); if (lg) lg.onclick = function () { opts.pool = opts.pool === 'en' ? 'ar' : 'en'; build(v); };
        var sc = $('#pp-scr', v); if (sc) sc.onclick = function () {
          if (!res) return; var sh = Print.toScreen(res, pid); if (!sh) return; var made = res; res = null; seed = A.seed(); build(v);
          var step = function (ic, t) { return '<li><span>' + A.icon(ic, 18) + '</span>' + esc(L(t)) + '</li>'; };
          A.sheet(L(['On ' + p.name + '’s home', 'على صفحة ' + p.name]), '<ol class="ink-sent">' + step('pen', ['Written on screen, saved as they go', 'تُكتب على الشاشة وتُحفظ أولًا بأول']) + step('check', ['Finished, then back to you to mark', 'بعد «انتهيت» تعود إليك للتصحيح']) + step('swap', ['On their phone too, once joined', 'وعلى هاتفه أيضًا بعد الربط']) + '</ol><div class="ink-sent-b"><button class="btn pri big wide" id="scr-now">' + A.icon('pen', 20) + '<span>' + esc(L(['Open it now, here', 'افتحها الآن هنا'])) + '</span></button><button class="btn ghost wide" id="scr-later">' + esc(L(['Later', 'لاحقًا'])) + '</button></div>', function (box) {
            $('#scr-now', box).onclick = function () { A.closeSheet(); A.S.cur = pid; A.saveNow(); A.go('sheet/' + sh.id); };
            $('#scr-later', box).onclick = function () { A.closeSheet(); A.go('parent/' + pid + '/today'); };
          });
        };
        $('#pp-go', v).onclick = function () { if (!res) return; Print.keep(res, pid); Print.send(res.html, 'Miftah ' + res.title); if (res.q || res.use === 'do') A.toast(L(['It is on Today, for when it is finished. If you did not print it, choose Not used there.', 'تجدها في «اليوم» لحين إنجازها. وإن لم تطبعها فاختر هناك «لم تُستعمل».']), 'hint'); };
      }
    };
  }
  /* marking a sheet: one tap per question, with the answers in front of you; completed on-screen sheets stay open for PDF export */
  function markView(pid, code) {
    var d = A.D(pid), sh = (d.sheets || []).filter(function (x) { return x.id === code; })[0]; if (!sh) return { redirect: 'parent/' + pid };
    var onScreen = !!(sh.scr && (sh.sub || sh.marked || sh.done) && window.Ink), readOnly = !!(sh.marked || sh.done), stop = null;
    var inkH = onScreen ? '<div class="card mk-ink"><h3>' + esc(L(['Their page', 'صفحته'])) + '<small>' + esc(readOnly ? L(['Saved with your marks. Print or save as PDF any time.', 'محفوظة مع تصحيحك. اطبعها أو احفظها PDF في أي وقت.']) : L(['Add notes in red if you like. They will see your marks on their page.', 'أضف ملاحظات بالأحمر إن شئت، وسيرى تصحيحك على صفحته.'])) + '</small></h3><div id="mk-ink" class="ink-host in-card"></div></div>' : '';
    /* a worksheet done on screen: done well, or another go with their writing kept */
    if (!sh.q) {
      if (!onScreen) return { redirect: 'parent/' + pid + '/today' };
      return {
        html: '<div class="ph h-gold">' + A.woodHead() + '<a class="backp" href="#/parent/' + pid + '/' + (readOnly ? 'record' : 'today') + '">' + A.icon('back', 18) + '<span>' + esc(readOnly ? T('Record') : T('Today')) + '</span></a><h1>' + esc(Print.titleOf(sh)) + '</h1><p>' + esc(readOnly ? L(['Checked on screen.', 'تمت مراجعتها على الشاشة.']) : L(['Finished on screen. Look it over together.', 'أُنجزت على الشاشة. راجعاها معًا.'])) + ' · ' + esc(code) + '</p></div><div class="wrap mk-wrap">' + inkH + '<div class="mk-acts">' +
          (readOnly ? '<button class="btn pri big" id="mk-print">' + A.icon('print', 18) + '<span>' + esc(L(['Print or save as PDF', 'اطبع أو احفظ PDF'])) + '</span></button><a class="btn sec big" href="#/parent/' + pid + '/today">' + esc(L(['Back to Today', 'العودة إلى اليوم'])) + '</a>'
            : '<button class="btn pri big" id="mk-done">' + esc(L(['Done well', 'أُنجزت جيدًا'])) + '</button><button class="btn sec big" id="mk-again">' + esc(L(['Another go', 'محاولة أخرى'])) + '</button><button class="btn ghost big" id="mk-print">' + A.icon('print', 18) + '<span>' + esc(L(['Print or PDF', 'طباعة أو PDF'])) + '</span></button>') + '</div></div>',
        mount: function (v) {
          stop = Ink.mount($('#mk-ink', v), sh, pid, readOnly ? 'view' : 'parent');
          var dn = $('#mk-done', v); if (dn) dn.onclick = function () { Print.done(code, true, pid); A.saveSay(T('Saved')); A.rerender(); };
          var ag = $('#mk-again', v); if (ag) ag.onclick = function () { Print.again(code, pid); A.toast(L(['Returned to their home screen with their writing saved', 'أُعيدت إلى صفحته الرئيسية مع حفظ كتابته']), 'ok'); A.go('parent/' + pid + '/today'); };
          var pr = $('#mk-print', v); if (pr) pr.onclick = function () { Ink.print(sh, pid); };
        },
        unmount: function () { if (stop) stop(); }
      };
    }
    if (readOnly) {
      return {
        html: '<div class="ph h-gold">' + A.woodHead() + '<a class="backp" href="#/parent/' + pid + '/record">' + A.icon('back', 18) + '<span>' + esc(T('Record')) + '</span></a><h1>' + esc(Print.titleOf(sh)) + '</h1><p>' + esc(L(['Marked', 'صُحّحت'])) + ' · ' + A.num(sh.right) + ' / ' + A.num(sh.q.length) + ' · ' + esc(code) + '</p></div><div class="wrap mk-wrap' + (onScreen ? ' has-ink' : '') + '" style="margin-top:12px">' + inkH + '<div class="mk-side"><div class="card"><h3>' + esc(L(['Saved score', 'النتيجة المحفوظة'])) + '</h3><p style="font-size:calc(22px*min(var(--tz,1),1.4));font-weight:800;margin:4px 0 8px">' + A.num(sh.right) + ' / ' + A.num(sh.q.length) + '</p><p style="color:var(--t2);font-size:calc(13.5px*var(--tz,1));line-height:1.45">' + esc(L(['This marking is already saved.', 'هذا التصحيح محفوظ بالفعل في سجل تعلّمه.'])) + '</p></div>' + (onScreen ? '<button class="btn pri big wide" id="mk-print" style="margin-top:12px">' + A.icon('print', 18) + '<span>' + esc(L(['Print or save as PDF', 'اطبع أو احفظ PDF'])) + '</span></button>' : '') + '<a class="btn sec wide" href="#/parent/' + pid + '/today" style="margin-top:8px">' + esc(L(['Back to Today', 'العودة إلى اليوم'])) + '</a></div></div>',
        mount: function (v) {
          if (onScreen) stop = Ink.mount($('#mk-ink', v), sh, pid, 'view');
          var pr = $('#mk-print', v); if (pr) pr.onclick = function () { Ink.print(sh, pid); };
        },
        unmount: function () { if (stop) stop(); }
      };
    }
    var right = sh.q.map(function () { return true; });
    return {
      html: '<div class="ph h-gold">' + A.woodHead() + '<a class="backp" href="#/parent/' + pid + '/today">' + A.icon('back', 18) + '<span>' + esc(T('Today')) + '</span></a><h1>' + esc(Print.titleOf(sh)) + '</h1><p>' + esc(L(['Tap the ones they got wrong. Mark honestly, so the right things come back.', 'انقر على الأسئلة التي أخطأ فيها. التصحيح الدقيق يساعد التطبيق على اختيار ما يعود للمراجعة.'])) + ' · ' + esc(code) + '</p></div><div class="wrap mk-wrap' + (onScreen ? ' has-ink' : '') + '" style="margin-top:12px">' + inkH + '<div class="mk-side"><div class="card"><span class="vh" id="mk-say">' + esc(L(['Ticked means right', 'المحدّد يعني أن الإجابة صحيحة'])) + '</span><div class="lst" role="group" aria-label="' + esc(L(['Answers they got right', 'الإجابات الصحيحة'])) + '">' + sh.q.map(function (q, i) { return '<button class="li mk" role="checkbox" aria-checked="true" aria-describedby="mk-say" data-i="' + i + '"><span class="mk-c on">' + A.icon('check', 18) + '</span><span class="grow"><small class="mk-q">' + A.num(i + 1) + '. ' + esc(A.powText(String(q.h)).replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim().slice(0, 70)) + '</small><b>' + esc(q.a) + '</b></span></button>'; }).join('') + '</div></div><button class="btn pri big wide" id="mk-go" style="margin-top:12px">' + esc(T('Save the marking')) + '</button>' + (onScreen ? '<button class="btn sec wide" id="mk-print" style="margin-top:8px">' + A.icon('print', 18) + '<span>' + esc(L(['Print or save as PDF', 'اطبع أو احفظ PDF'])) + '</span></button><button class="btn ghost wide" id="mk-again" style="margin-top:6px">' + esc(L(['Send back for another try', 'أعدها لمحاولة أخرى'])) + '</button>' : '') + '</div></div>',
      mount: function (v) {
        if (onScreen) stop = Ink.mount($('#mk-ink', v), sh, pid, 'parent');
        $$('.mk', v).forEach(function (b) { b.onclick = function () { var i = +b.dataset.i; right[i] = !right[i]; b.setAttribute('aria-checked', right[i] ? 'true' : 'false'); var c = $('.mk-c', b); c.classList.toggle('on', right[i]); c.innerHTML = A.icon(right[i] ? 'check' : 'close', 18); Fx.tap(); }; });
        $('#mk-go', v).onclick = function () { Print.mark(code, right, pid); A.saveSay(T('Saved')); if (onScreen) A.rerender(); else A.go('parent/' + pid + '/today'); };
        var pr = $('#mk-print', v); if (pr) pr.onclick = function () { Ink.print(sh, pid); };
        var ag = $('#mk-again', v); if (ag) ag.onclick = function () { Print.again(code, pid); A.toast(L(['Returned to their home screen with their writing saved', 'أُعيدت إلى صفحته الرئيسية مع حفظ كتابته']), 'ok'); A.go('parent/' + pid + '/today'); };
      },
      unmount: function () { if (stop) stop(); }
    };
  }
  /* ===== the family's media ===== */
  function attachOptions(cur) {
    var h = ''; C.order.forEach(function (rid) {
      var r = C.rooms[rid]; h += '<optgroup label="' + esc(L(r.name)) + '"><option value="room:' + rid + '"' + (cur === 'room:' + rid ? ' selected' : '') + '>' + esc(L(r.name)) + ' · ' + esc(T('whole subject')) + '</option>';
      r.units.forEach(function (u) { h += '<option value="unit:' + u.id + '"' + (cur === 'unit:' + u.id ? ' selected' : '') + '>' + esc(L(u.title)) + '</option>'; u.skills.forEach(function (s) { h += '<option value="skill:' + s.id + '"' + (cur === 'skill:' + s.id ? ' selected' : '') + '>   ' + esc(L(s.title)) + '</option>'; }); });
      h += '</optgroup>';
    }); return h;
  }
  function attachName(a) { if (a.type === 'room') return L(C.rooms[a.id].name); if (a.type === 'unit') return C.units[a.id] ? L(C.units[a.id].title) : ''; var s = C.skill(a.id); return s ? L(s.title) : ''; }
  /* a person hears the āyāt: the only grading that is not the child's own */
  function tHear(p) {
    if (A.stage(p) === 0) return { html: '<div class="card"><p style="color:var(--t2);line-height:1.5">' + esc(T('At this age they listen. Memorising and hearing start with Explorers.')) + '</p></div>' };
    Voice.refreshVoices();
    var h = Hifz.state(p.id), d = A.D(p.id), list = Hifz.toHear(p.id, 8), Q = window.QURAN, recsMap = d.recs || {};
    var self = 0, heard = 0; (h.log || []).forEach(function (x) { if (x.by === 'parent') heard++; else self++; });
    function recCtl(sn, an) {
      var k = sn + ':' + an; if (!recsMap[k]) return '';
      var rk = Voice.savedRecKey(p.id, sn, an);
      if (rk) return '<button class="btn pri sm" data-a="play-rec" data-k="' + esc(rk) + '">' + A.icon('play', 16) + '<span>' + esc(L(['Play child’s recording', 'استمع إلى تسجيل الطفل'])) + '</span></button>';
      return '<span class="hear-na">' + esc(L(['Recording unavailable on this device', 'التسجيل غير متاح على هذا الجهاز'])) + '</span>';
    }
    var allRecs = Object.keys(recsMap).filter(function (k) { var q = k.split(':'); return Q.q[+q[0]] && Q.q[+q[0]].v[+q[1] - 1]; }).sort(function (x, y) { return recsMap[y] - recsMap[x]; });
    var savedBlock = allRecs.length ? '<div class="card' + (allRecs.some(function (k) { var u = h.u[k]; return !u || !u.heard || u.heard < recsMap[k]; }) ? ' pending' : '') + '"><h3>' + esc(L(['Saved recordings', 'التسجيلات المحفوظة'])) + '</h3><p style="color:var(--t2);font-size:calc(13.5px*var(--tz,1));line-height:1.45;margin-bottom:8px">' + esc(L(['The latest recording saved for each āyah. Listen, follow along, and mark it yourself.', 'آخر تسجيل محفوظ لكل آية. استمع وتابع وقيّمه بنفسك.'])) + '</p>' +
      allRecs.slice(0, 16).map(function (k) {
        var q = k.split(':'), sn = +q[0], an = +q[1], u = h.u[k], waiting = !u || !u.heard || u.heard < recsMap[k];
        var dt = new Date(recsMap[k]).toLocaleDateString(A.ar() ? 'ar-u-nu-arab' : 'en-GB', { day: 'numeric', month: 'short' });
        return '<div class="hear-rec"><div class="hear-rec-h"><span class="grow"><b>' + esc(A.surahName(sn)) + ' · ' + A.num(an) + '</b><small>' + esc(dt) + ' · ' + esc(waiting ? L(['Waiting for your check', 'بانتظار استماعك']) : L(['Heard', 'تم الاستماع'])) + '</small></span></div><div class="hear-acts">' + recCtl(sn, an) + '<button class="btn sec sm" data-play-a="' + k + '">' + A.icon('speak', 16) + '<span>' + esc(L(['Reference', 'القارئ'])) + '</span></button></div>' + (waiting ? '<div class="grades"><button class="grade" data-hg="2" data-k="' + k + '">' + esc(T('Smooth')) + '</button><button class="grade" data-hg="1" data-k="' + k + '">' + esc(T('Small slips')) + '</button><button class="grade" data-hg="0" data-k="' + k + '">' + esc(T('Not yet')) + '</button></div>' : '') + '</div>';
      }).join('') + '</div>' : '';
    var curS = Q.order[h.i];
    var activeSurahs = Q.order.filter(function (s) { return s === curS || Hifz.known(s, p.id).n > 0; }).slice(0, 12);
    var ayatCard = activeSurahs.length ? '<div class="card card-wide h-emerald"><h3>' + esc(L(['Sūrahs in progress', 'السور قيد الحفظ'])) + '</h3><div class="hear-ayats">' + activeSurahs.map(function (s) { var k = Hifz.known(s, p.id); return '<div class="hear-ay"><div class="hear-ay-h"><b>' + esc(A.surahName(s)) + '</b><small>' + A.num(k.n) + ' / ' + A.num(k.of) + '</small></div>' + Chart.ayat(s, p.id) + '</div>'; }).join('') + '</div>' + Chart.ayatKey() + '</div>' : '';
    return {
      html: (A.studyReport ? A.studyReport(p) : "") + savedBlock + '<div class="card card-wide"><h3>' + esc(T('Listen to them recite')) + '</h3><p style="color:var(--t2);line-height:1.5">' + esc(L(['Sit together and listen to each āyah by heart. Your ear counts for more than their own check. No machine ever scores their recitation.', 'اجلس معه واستمع لكل آية من حفظه. تسميعك أوثق من مراجعته لنفسه، ولا يقيّم الحاسوب التلاوة أبدًا.'])) + '</p><p class="ref" style="margin-top:6px;text-align:start">' + esc(T('Heard by you')) + ': ' + A.num(heard) + ' · ' + esc(T('Checked by themselves')) + ': ' + A.num(self) + '</p></div>' +
        ayatCard +
        (list.length ? list.map(function (k) { var q = k.split(':'), sn = +q[0], an = +q[1], su = Q.q[sn]; return '<div class="card hear"><div class="hear-h"><b>' + esc(A.surahName(sn)) + ' · ' + A.num(an) + '</b><button class="btn sec sm" data-play-a="' + k + '" aria-label="' + esc(L(['Reference', 'القارئ'])) + '">' + A.icon('speak', 16) + '<span>' + esc(L(['Reference', 'القارئ'])) + '</span></button></div>' + (recsMap[k] ? '<div class="hear-acts">' + recCtl(sn, an) + '</div>' : '') + '<div class="quran hear-v" lang="ar" dir="rtl">' + su.v[an - 1][1] + '</div><div class="grades"><button class="grade" data-hg="2" data-k="' + k + '">' + esc(T('Smooth')) + '</button><button class="grade" data-hg="1" data-k="' + k + '">' + esc(T('Small slips')) + '</button><button class="grade" data-hg="0" data-k="' + k + '">' + esc(T('Not yet')) + '</button></div></div>'; }).join('') : '<div class="card"><p style="color:var(--t2)">' + esc(L(['Nothing to hear right now. Each āyah appears here once it is memorised, then again every two weeks.', 'لا توجد آيات تنتظر التسميع الآن. تظهر الآيات هنا مع حفظها وتعود كل أسبوعين للمراجعة.'])) + '</p></div>') + '<div class="card"><h3>' + esc(T('Already memorised')) + '</h3><p style="color:var(--t2);line-height:1.45;font-size:calc(14.5px*var(--tz,1));margin-bottom:8px">' + esc(L(['Do they already know a sūrah by heart? Mark it here and it will come up for revision.', 'هل حفظ سورة قبل استخدام مفتاح؟ علّمها هنا لإدخالها في جدول المراجعة المنتظمة.'])) + '</p><div style="display:flex;gap:8px"><select class="input" id="hk-s" style="font-size:calc(15px*var(--tz,1));flex:1"><option value="">…</option>' + Q.order.filter(function (s) { return (h.finished || []).indexOf(s) < 0; }).map(function (s) { return '<option value="' + s + '">' + esc(A.surahName(s)) + '</option>'; }).join('') + '</select><button class="btn sec" id="hk-go">' + esc(T('Mark')) + '</button></div></div>',
      mount: function (v) {
        var kb = $('#hk-go', v); if (kb) kb.onclick = function () { var sv = +$('#hk-s', v).value; if (!sv) { A.need($('#hk-s', v).nextElementSibling || $('#hk-s', v), L(['Choose a sūrah first', 'اختر سورة أولًا'])); return; } Hifz.markKnown(sv, p.id); A.toast(T('Saved'), 'ok'); A.rerender(); };
        $$('[data-play-a]', v).forEach(function (b) { b.onclick = function () { var q = b.dataset.playA.split(':'); Voice.ayah(+q[0], +q[1]); }; });
        $$('[data-hg]', v).forEach(function (b) { b.onclick = function () { var q = b.dataset.k.split(':'); Voice.stop(); Hifz.mark(+q[0], +q[1], +b.dataset.hg, 'parent', p.id); A.saveNow(); A.rerender(); }; });
      }
    };
  }
  var openRoom = '';
  function tRooms(p) {
    var st = A.stage(p), h = '';
    if (st === 0) {
      return { html: '<div class="card"><h3>' + esc(T('Little Steps is not scored')) + '</h3><p style="color:var(--t2);line-height:1.5">' + esc(L(['Your notes from each activity are saved in Record. Keep sessions short and follow their lead with real play.', 'ملاحظاتك من كل نشاط محفوظة في السجل. اجعل الجلسات قصيرة واتبع اهتمام الطفل في اللعب الحقيقي.'])) + '</p></div>' };
    }
    C.order.forEach(function (rid) {
      var r = C.rooms[rid]; if (!r.units.length) return;
      var ret = M.retention(p.id, 30, rid), nxt = C.next(rid, p.id);
      var roomMark = rid !== 'quran' ? Chart.room(rid, p.id, { label: true }) : '';
      h += '<div class="card h-' + r.hue + '"><div class="rm-card-h"><h3 style="color:var(--h)">' + esc(L(r.name)) + '</h3>' + (rid !== 'quran' ? '<a class="btn sec sm" href="#/place/' + p.id + '/' + rid + '">' + esc(L(['Set level', 'حدّد المستوى'])) + '</a>' : '') + '</div><p class="rm-now">' + esc(T('Next')) + ': <b>' + esc(nxt ? L(nxt.title) : L(['Every lesson is open', 'كل الدروس متاحة'])) + '</b><br>' + esc(L(['Remembered on review', 'تذكّره عند المراجعة'])) + ': <b>' + (ret.of ? A.num(ret.ok) + ' / ' + A.num(ret.of) : esc(T('Nothing to show yet'))) + '</b></p>' + (roomMark ? '<div class="rm-room">' + roomMark + '</div>' : '');
      var un = r.units.filter(function (u) { return u.band <= st; }), n1 = 0, n0 = 0; un.forEach(function (u) { u.skills.forEach(function (s) { n0++; if (M.met(s.id, p.id)) n1++; }); });
      if (n0) h += '<details class="gu-more gu-units"' + (openRoom === p.id + rid ? ' open' : '') + ' data-rid="' + rid + '"><summary>' + esc(L(['Every unit', 'كل الوحدات'])) + ' · ' + A.num(n1) + ' / ' + A.num(n0) + '</summary>';
      un.forEach(function (u) {
        if (!u.skills.length) return; var met = 0; u.skills.forEach(function (s) { if (M.met(s.id, p.id)) met++; });
        h += '<div class="strand"><div class="strand-h"><span class="grow">' + esc(L(u.title)) + '</span><span class="strand-r"><small>' + A.num(met) + ' / ' + A.num(u.skills.length) + '</small>' + (met < u.skills.length ? '<button class="linkb kn" data-unit-known="' + u.id + '" data-p="' + p.id + '">' + esc(T('Already knows these')) + '</button>' : '') + '</span></div>' + Chart.lessons(p.id, u.skills, { next: nxt && nxt.id }) + '</div>';
      });
      h += (n0 ? '</details>' : '') + '</div>';
    });
    var ua = M.unaided(p.id, 14), pc = function (o) { var n = o.ind + o.help; return n ? Math.round(o.ind / n * 100) : null; }, a0 = pc(ua.now), b0 = pc(ua.before);
    h = '<div class="card card-wide"><h3>' + esc(T('Working without help')) + '</h3><p style="color:var(--t2);line-height:1.5">' + esc(T('Last two weeks')) + ': <b style="color:var(--t1)">' + (a0 == null ? esc(T('Nothing to show yet')) : A.num(ua.now.ind) + ' ' + esc(T('alone')) + ' · ' + A.num(ua.now.help) + ' ' + esc(T('with a hint'))) + '</b>' + (b0 != null && a0 != null ? '<br>' + esc(T('Two weeks before')) + ': ' + A.num(ua.before.ind) + ' ' + esc(T('alone')) + ' · ' + A.num(ua.before.help) + ' ' + esc(T('with a hint')) : '') + '</p></div>' + h;
    h += '<div class="card card-wide rm-key">' + Chart.key() + '</div>';
    return { html: h, mount: function (v) { $$('.gu-units', v).forEach(function (x) { x.ontoggle = function () { if (x.open) openRoom = p.id + x.dataset.rid; else if (openRoom === p.id + x.dataset.rid) openRoom = ''; }; }); $$('[data-unit-known]', v).forEach(function (b) { b.onclick = function () { if (b.dataset.arm !== '1') { b.dataset.arm = '1'; b.textContent = T('Tap again to confirm'); return; } var d = A.D(p.id); C.units[b.dataset.unitKnown].skills.forEach(function (s) { if (!M.met(s.id, p.id)) d.placed[s.id] = 1; }); d.path = null; A.saveNow(); A.rerender(); }; }); } };
  }
  A.acts['sk-sheet'] = function (t) { skillSheet(t.dataset.p, t.dataset.s); };
  function skillSheet(pid, sid) {
    if (!A.grownOpen() || !A.profile(pid) || !C.skill(sid)) return;
    var sk = C.skill(sid), k = M.key(sid, pid), d = A.D(pid);
    var n = k ? k.n : { recognition: 0, recall: 0, production: 0, observed: 0 }, placed = !!d.placed[sid];
    var last = k && k.lastOk ? new Date(k.lastOk).toLocaleDateString(A.ar() ? 'ar-u-nu-arab' : 'en') : T('Not yet');
    var why = [];
    if (k && k.forged && !k.proven) { if (k.okInd < 3) why.push(L(['Needs three right answers without help','يحتاج إلى ثلاث إجابات صحيحة دون مساعدة في المجموع']));
      if (!k.delayed) why.push(T('Needs to remember it a day or more later'));
      if (k.delayed < 2 && n.production + n.observed < 1) why.push(L(['Use it in real life, or remember it twice after a break','طبّقها عمليًا أو استرجعها مرتين بعد فاصل زمني'])); }
    A.sheet(L(sk.title), '<p style="color:var(--t2);margin-bottom:10px">' + esc(A.stateText(sid, true, pid)) + '</p><button class="btn sec wide" data-a="ws-guide" data-s="' + esc(sid) + '" data-p="' + esc(pid) + '">' + A.icon('book',20) + esc(L(['Teaching guide','دليل التدريس'])) + '</button><button class="btn sec wide" data-a="bk-board" data-s="' + esc(sid) + '">' + A.icon('pen', 20) + esc(L(['Teach on the board', 'اشرح على السبورة'])) + '</button><div class="lst"><div class="li"><span class="grow"><b>' + esc(T('Recognised')) + '</b></span>' + A.num(n.recognition) + '</div><div class="li"><span class="grow"><b>' + esc(T('Recalled')) + '</b></span>' + A.num(n.recall) + '</div><div class="li"><span class="grow"><b>' + esc(T('Produced')) + '</b></span>' + A.num(n.production) + '</div><div class="li"><span class="grow"><b>' + esc(T('Seen in real life')) + '</b></span>' + A.num(n.observed) + '</div><div class="li"><span class="grow"><b>' + esc(T('Remembered after a break')) + '</b></span>' + A.num(k ? k.delayed : 0) + '</div><div class="li"><span class="grow"><b>' + esc(T('Last success')) + '</b></span>' + esc(last) + '</div></div>' + (why.length ? '<p class="ref" style="margin:10px 0;text-align:start">' + esc(why.join(' · ')) + '</p>' : '') + timelineHtml(sid, pid) + '<div style="display:grid;gap:8px;margin-top:12px"><button class="btn pri" id="sk-next">' + esc((d.pin || []).indexOf(sid) >= 0 ? T('Coming up next') : T('Teach this next')) + '</button><button class="btn sec" id="sk-teach">' + esc(T('Open this lesson')) + '</button><button class="btn ghost" id="sk-place">' + esc(placed ? T('Remove “already knows this”') : T('Mark: already knows this')) + '</button></div>', function (el) {
      $('#sk-next', el).onclick = function () { d.pin = d.pin || []; if (d.pin.indexOf(sid) < 0) d.pin.push(sid); d.path = null; A.saveNow(); A.closeSheet(); A.toast(T('It will come up next'), 'ok'); };
      $('#sk-teach', el).onclick = function () { A.closeSheet(); A.S.cur = pid; A.go('lesson/' + sid); };
      $('#sk-place', el).onclick = function () { if (placed) delete d.placed[sid]; else d.placed[sid] = 1; A.saveNow(); A.closeSheet(); A.rerender(); };
    });
  }
  function timelineHtml(sid, pid) {
    var rows = M.timeline(sid, pid).slice(0, 12); if (!rows.length) return '';
    return '<h3 style="font-size:calc(15px*var(--tz,1));margin:14px 0 6px">' + esc(T('When')) + '</h3><div class="evl">' + rows.map(function (x) {
      var bits = []; if (x.forge) bits.push(L(['Lesson mastered', 'أتقن الدرس'])); if (x.seen) bits.push(T('Seen in real life')); if (x.ok) bits.push(A.num(x.ok) + ' ' + T('alone')); if (x.help) bits.push(A.num(x.help) + ' ' + T('with a hint')); if (x.miss) bits.push(A.num(x.miss) + ' ' + T('not yet')); if (x.rv) bits.push(T('Came back'));
      return '<div class="evl-r"><i></i><b>' + esc(new Date(x.day + 'T12:00:00').toLocaleDateString(A.ar() ? 'ar-u-nu-arab' : 'en-GB', { day: 'numeric', month: 'short' })) + '</b><span>' + esc(bits.join(' · ')) + '</span></div>';
    }).join('') + '</div>';
  }
  function tTalk(p) {
    var d = A.D(p.id), since = A.now().getTime() - 14 * 864e5, tally = {};
    d.led.forEach(function (e) { if (e.t >= since && e.e && !e.ok) tally[e.e] = (tally[e.e] || 0) + 1; });
    var ks = Object.keys(tally).sort(function (a, b) { return tally[b] - tally[a]; }).slice(0, 6);
    var stuck = M.stuck(p.id);
    var dues = M.due(p.id).slice(0, 5);
    return {
      html: (stuck.length ? '<div class="card"><h3>' + esc(L(['Needs your help', 'يحتاج مساعدتك'])) + '</h3><div class="lst">' + stuck.map(function (s) { var x = C.skill(s), nd = (x.needs || []).map(C.skill).filter(Boolean)[0]; return '<div class="li"><span class="grow"><b>' + esc(L(x.title)) + '</b><small>' + esc(L(['Missed twice, so it is resting while we go over the step before it', A.arHe(p, 'تعثّر فيه مرتين', 'تعثّرت فيه مرتين') + '، فأُوقف مؤقتًا لتقوية المهارة السابقة التي يُبنى عليها'])) + (nd ? ': ' + esc(L(nd.title)) : '') + '. ' + esc(L(['Sit with them for this one.', A.arHe(p, 'اجلس معه في هذا الدرس.', 'اجلس معها في هذا الدرس.')])) + '</small></span><button class="btn sm sec" data-a="sk-sheet" data-p="' + p.id + '" data-s="' + s + '">' + esc(T('See')) + '</button></div>'; }).join('') + '</div></div>' : '') + '<div class="card"><h3>' + esc(T('Worth talking about this week')) + '</h3>' + (ks.length ? '<div class="lst">' + ks.map(function (k) { var E = M.ERR[k] || M.ERR.understanding; return '<div class="li"><span class="grow"><b>' + esc(L(E.t)) + ' · ' + A.num(tally[k]) + '</b><small>' + esc(L(E.fix)) + '</small></span></div>'; }).join('') + '</div>' : '<p style="color:var(--t2)">' + esc(L(['Nothing to show yet. After a few more lessons, you will see the mistakes they make often.', 'لا توجد أنماط بعد. بعد إنجاز مزيد من الدروس ستظهر هنا الأخطاء المتكررة لمناقشتها.'])) + '</p>') + '</div>' +
        '<div class="card"><h3>' + esc(L(['Due for review soon', 'تحتاج مراجعة قريبًا'])) + '</h3>' + (dues.length ? '<div class="lst">' + dues.map(function (x) { var s = C.skill(x.s); return '<div class="li">' + A.keyIcon(x.s, 26) + '<span class="grow"><b>' + esc(L(s.title)) + '</b></span></div>'; }).join('') + '</div><p class="ref" style="margin-top:6px;text-align:start">' + esc(L(['These come back into the daily plan by themselves. Everyone forgets a little. Going over it again is how it stays.', 'تعود هذه الموضوعات إلى الخطة اليومية تلقائيًا للمراجعة، وهو جزء طبيعي من تثبيت التعلّم.'])) + '</p>' : '<p style="color:var(--t2)">' + esc(L(['They still remember everything so far.', 'كل ما تعلّمه ثابت الآن.'])) + '</p>') + '</div>'
    };
  }
  function tRecord(p) {
    Voice.refreshVoices();
    var d = A.D(p.id), st = A.stage(p), all0 = Object.assign({}, d.time, d.screen || {}), days = Object.keys(all0).filter(function (k) { return dayMs(d, k) > 0; }), tot = days.reduce(function (a, k) { return a + dayMs(d, k); }, 0), ob = d.obs.slice(-40).reverse();
    var recs = d.recs ? Object.keys(d.recs).sort(function (x, y) { return d.recs[y] - d.recs[x]; }) : [];
    var doneSheets = (d.sheets || []).filter(function (x) { return x.scr && (x.marked || x.done); }).slice().reverse();
    var sheetRow = function (sh) { var dt = new Date(sh.marked || sh.done || sh.t).toLocaleDateString(A.ar() ? 'ar-u-nu-arab' : 'en-GB', { day: 'numeric', month: 'short' }); return '<a class="li" href="#/parent/' + esc(p.id) + '/mark/' + esc(sh.id) + '">' + A.icon('print', 20) + '<span class="grow"><b>' + esc(Print.titleOf(sh)) + '</b><small>' + esc(sh.marked && sh.q ? L(['Marked', 'صُحّحت']) + ' · ' + A.num(sh.right) + ' / ' + A.num(sh.q.length) : L(['Checked', 'تمت المراجعة'])) + ' · ' + esc(dt) + '</small></span>' + A.icon('next', 16) + '</a>'; };
    var doneCard = doneSheets.length ? '<div class="card"><h3>' + esc(L(['Completed sheets', 'الأوراق المُنجَزة'])) + '</h3><div class="lst">' + doneSheets.slice(0, 10).map(sheetRow).join('') + '</div>' + (doneSheets.length > 10 ? '<details class="logu" style="margin-top:8px"><summary><span class="grow">' + esc(L(['Older completed sheets', 'أوراق منجزة أقدم'])) + '</span><b>' + A.num(doneSheets.length - 10) + '</b></summary><div class="lst">' + doneSheets.slice(10).map(sheetRow).join('') + '</div></details>' : '') + '</div>' : '';
    var exams = A.ofRooms(d.exams).filter(function (x) { return x && isFinite(x.p) && C.rooms[x.r]; });
    var examCard = exams.length >= 2 ? '<div class="card card-wide"><h3>' + esc(L(['Year exam results', 'نتائج اختبارات السنة'])) + '</h3>' + Chart.trend(exams.map(function (x) { return { t: x.t, p: x.p, name: L(C.rooms[x.r].name) + ' · ' + L(C.yearName(x.y)) }; })) + '</div>' : '';
    var lamps = st > 0 ? Flow.lanterns(p.id) : [], litCount = lamps.filter(function (x) { return x.lit; }).length;
    var lampCard = litCount ? '<div class="card"><h3>' + esc(L(['Units completed', 'الوحدات المكتملة'])) + '</h3><p style="color:var(--t2);line-height:1.5;margin-bottom:10px">' + esc(Chart.of(litCount, lamps.length)) + '</p>' + Chart.lamps(lamps.map(function (x) { return { unit: x.id, lit: x.lit, pid: p.id }; })) + '</div>' : '';
    return {
      html: '<div class="card card-wide"><h3>' + esc(T('Attendance')) + '</h3><p style="color:var(--t2);line-height:1.5;margin-bottom:10px">' + esc(T('Days')) + ': ' + A.num(days.length) + ' · ' + esc(T('Total')) + ': ' + hrs(tot) + '</p>' + Chart.days(p.id) + '<div style="display:flex;gap:8px;margin-top:14px;flex-wrap:wrap"><button class="btn sec sm" data-a="print-rep" data-p="' + p.id + '">' + A.icon('print', 18) + '<span>' + esc(T('Print a report')) + '</span></button></div></div>' +
        examCard + lampCard + doneCard +
        (recs.length ? '<div class="card"><h3>' + esc(T('Recitations to hear')) + '</h3><div class="lst">' + recs.map(function (k) { var pa = k.split(':'), rk = Voice.savedRecKey(p.id, pa[0], pa[1]), dt = new Date(d.recs[k]).toLocaleDateString(A.ar() ? 'ar-u-nu-arab' : 'en'); return rk ? '<button class="li" data-a="play-rec" data-k="' + esc(rk) + '">' + A.icon('play', 20) + '<span class="grow"><b>' + esc(A.surahName(pa[0])) + ' ' + A.num(pa[1]) + '</b><small>' + esc(dt) + '</small></span></button>' : '<div class="li"><span class="grow"><b>' + esc(A.surahName(pa[0])) + ' ' + A.num(pa[1]) + '</b><small>' + esc(dt) + ' · ' + esc(L(['Recording unavailable on this device', 'التسجيل غير متاح على هذا الجهاز'])) + '</small></span></div>'; }).join('') + '</div></div>' : '') +
        '<div class="card"><h3>' + esc(T('Observations and deeds')) + '</h3>' + (ob.length ? '<div class="lst">' + ob.map(function (o) { return '<div class="li"><span class="grow"><b>' + esc(o.title) + '</b><small>' + esc(new Date(o.t).toLocaleDateString(A.ar() ? 'ar-u-nu-arab' : 'en')) + (o.value ? ' · ' + esc(o.value) : '') + '</small></span></div>'; }).join('') + '</div>' : '<p style="color:var(--t2)">' + esc(T('Nothing yet.')) + '</p>') + '</div>'
    };
  }
  A.acts['play-rec'] = function (t) { if (A.grownOpen()) Voice.play('voice/' + t.dataset.k + '.m4a'); };
  A.acts['print-rep'] = function (t) { var p = A.profile(t.dataset.p); reportWindow(p); };
  function reportWindow(p) {
    var d = A.D(p.id), loc = A.ar() ? 'ar-u-nu-arab' : 'en-GB', dir = A.ar() ? 'rtl' : 'ltr', rows = [];
    var stNames = { started: ['Started', A.arHe(p, 'بدأ', 'بدأت')], forged: ['Mastered', A.arHe(p, 'أتقنه', 'أتقنته')], proven: ['Proven', 'ثابت'], deep: ['Deeply known', 'راسخ'] };
    C.order.forEach(function (rid) {
      var r = C.rooms[rid];
      r.units.forEach(function (u) {
        u.skills.forEach(function (s) {
          var st = M.state(s.id, p.id); if (st === 'new') return;
          var k = M.key(s.id, p.id), dt = k && k.lastOk ? new Date(k.lastOk).toLocaleDateString(loc, { day: 'numeric', month: 'short', year: 'numeric' }) : '';
          rows.push('<tr><td>' + esc(L(r.name)) + '</td><td>' + esc(L(s.title)) + '</td><td>' + esc(L(stNames[st] || stNames.started)) + '</td><td>' + esc(dt) + '</td></tr>');
        });
      });
    });
    var all1 = Object.assign({}, d.time, d.screen || {}), days = Object.keys(all1).filter(function (k) { return dayMs(d, k) > 0; }), tot = days.reduce(function (a, k) { return a + dayMs(d, k); }, 0);
    var hz = Hifz.state(p.id), fin = (hz.finished || []).map(function (s) { return A.surahName(s); });
    var todayStr = A.now().toLocaleDateString(loc, { day: 'numeric', month: 'short', year: 'numeric' });
    var stageStr = (A.stage(p) === 0 ? L(['Early years', 'الطفولة المبكرة']) : L(C.yearName(Flow.yearOf(p)))) + ' · ' + L(['Age ', 'العمر ']) + A.num(A.age(p));
    var g = A.grown && A.grown();
    var summary = '<div class="rep-sum"><div><b>' + A.num(days.length) + '</b><small>' + esc(L(['Days active', 'أيام الدراسة'])) + '</small></div><div><b>' + esc(hrs(tot)) + '</b><small>' + esc(L(['Total learning time', 'إجمالي وقت التعلم'])) + '</small></div><div><b>' + A.num(rows.length) + '</b><small>' + esc(L(['Lessons recorded', 'دروس مسجّلة'])) + '</small></div></div>' +
      (fin.length ? '<p class="rep-q"><b>' + esc(T('Finished sūrahs')) + ':</b> ' + esc(fin.join(L([', ', '، ']))) + '</p>' : '') +
      (rows.length ? '<p class="rep-q">' + esc(L(['Mastered: completed without help. Proven: remembered at least a day later. Deeply known: still remembered after two weeks.', A.arHe(p, 'أتقنه: أنجزه دون مساعدة.', 'أتقنته: أنجزته دون مساعدة.') + ' ثابت: بقي في الذاكرة بعد يوم على الأقل. راسخ: بقي في الذاكرة بعد أسبوعين.'])) + '</p>' : '');
    var obs = (d.obs || []).slice().reverse(), obsRows = obs.map(function (o) {
      return '<tr><td>' + esc(new Date(o.t).toLocaleDateString(loc, { day: 'numeric', month: 'short', year: 'numeric' })) + '</td><td>' + esc(o.title || '') + '</td><td>' + esc(o.value || '') + '</td></tr>';
    });
    var chunks = [], isObs = !rows.length && obsRows.length > 0, src = isObs ? obsRows : rows;
    /* a page is filled by height, not by count: a row whose words run to a second line takes nearly two */
    var room = fin.length ? 19 : 21.5, used = 0, cur = []; chunks.push(cur);
    src.forEach(function (h) {
      var long = Math.max.apply(null, h.split('</td>').map(function (c, i) { return c.replace(/<[^>]+>/g, '').length / [15, isObs ? 34 : 38, isObs ? 24 : 99, 99, 99][i]; })), w = long > 1 ? .4 + .62 * Math.ceil(long) : 1;
      if (cur.length && used + w > room) { cur = []; chunks.push(cur); used = 0; room = 28; } cur.push(h); used += w;
    });
    var headRow = isObs
      ? '<tr><th style="width:22%">' + esc(T('Date')) + '</th><th style="width:46%">' + esc(L(['Activity or deed', 'النشاط أو العمل'])) + '</th><th style="width:32%">' + esc(L(['Notes', 'ملاحظات'])) + '</th></tr>'
      : '<tr><th style="width:21%">' + esc(L(['Subject', 'المادة'])) + '</th><th style="width:43%">' + esc(L(['Lesson', 'الدرس'])) + '</th><th style="width:17%">' + esc(T('State')) + '</th><th style="width:19%">' + esc(L(['Last practiced', 'آخر تدريب'])) + '</th></tr>';
    var totalPages = chunks.length;
    var pages = chunks.map(function (part, pi) {
      var body = (pi === 0 ? summary : '') + (part.length ? '<table class="rep-tbl">' + headRow + part.join('') + '</table>' : '<p class="rep-q">' + esc(L(['No lessons or observations recorded yet.', 'لا توجد دروس أو ملاحظات مسجّلة بعد.'])) + '</p>') + (pi === totalPages - 1 && part.length <= 10 ? '<div class="box fill" style="margin-top:5mm"><b>' + esc(L(['Parent notes', 'ملاحظات وليّ الأمر'])) + '</b><div class="lines"></div></div>' : '');
      return '<section class="pp" dir="' + dir + '"><header class="pp-h"><div class="pp-ti"><small>' + esc(L(['Miftāḥ', 'مفتاح']) + ' · ' + T('Learning record')) + '</small><b>' + esc(p.name) + '</b></div><div class="pp-who"><span>' + esc(L(['Level', 'المستوى'])) + '<u>' + esc(stageStr) + '</u></span><span>' + esc(T('Date')) + '<u>' + esc(todayStr) + '</u></span></div></header><div class="pp-b">' + body + '</div><footer class="pp-f"><span>' + esc(L(['Miftāḥ', 'مفتاح']) + (g ? ' · ' + g.name : '')) + '</span><span>' + esc(T('Learning record')) + '</span><span>' + A.num(pi + 1) + ' / ' + A.num(totalPages) + '</span></footer></section>';
    }).join('');
    Print.send(pages, 'Miftah ' + p.name);
  }
  function tSet(p) {
    var st = A.stage(p), own = p.stage != null && p.stage >= 0, off = p.off || {};
    return {
      html: '<div class="card"><div id="set-form" style="display:grid;gap:12px"></div></div><div class="card"><h3>' + esc(T('Stage')) + '</h3><div class="segs st-pick"><button class="seg ' + (own ? '' : 'on') + '" aria-pressed="' + !own + '" data-st="">' + esc(L(['By age', 'حسب العمر'])) + '</button>' + A.STAGES.map(function (s) { var on = own && s.id === st; return '<button class="seg ' + (on ? 'on' : '') + '" aria-pressed="' + on + '" data-st="' + s.id + '">' + esc(L(s.name)) + '</button>'; }).join('') + '</div><p class="ref" style="margin-top:8px;text-align:start">' + (own ? '' : esc(L(['Now in ' + A.STAGES[st].name[0] + '. This changes as they grow.', 'المرحلة الآن: «' + A.STAGES[st].name[1] + '»، وتتغير مع العمر.'])) + ' ') + esc(L(['The stage changes how the screen looks and how long a session is. Each subject still has its own level.', 'تضبط المرحلة شكل الشاشة ومدة الجلسة، بينما تتقدّم كل مادة بحسب مستواها الخاص.'])) + '</p></div><div class="card"><h3>' + esc(T('Screen time each day')) + '</h3><div class="segs">' + [10, 15, 20, 30, 40, 60].map(function (m) { var on = Plan.limit(p) === m; return '<button class="seg ' + (on ? 'on' : '') + '" data-lim="' + m + '">' + A.num(m) + '</button>'; }).join('') + '</div><p class="ref" style="margin-top:8px;text-align:start">' + esc(L(['Minutes of screen time each day. The plan is made to fit, and a lesson is never cut off in the middle.', 'وقت الشاشة اليومي بالدقائق. تُضبط الجلسات لتناسبه، ولا يُقطع درس في منتصفه أبدًا.'])) + '</p></div>' + (st > 0 ? setupPlan(p) : '') + '<div class="card" data-fold="1"><h3>' + esc(L(['Subjects', 'المواد'])) + '</h3><div class="lst">' + C.order.map(function (r) { return '<button class="li" data-room="' + r + '"><span class="grow"><b>' + esc(L(C.rooms[r].name)) + '</b></span><span class="switch ' + (off[r] ? '' : 'on') + '"></span></button>'; }).join('') + '</div></div><button class="btn ghost wide" id="del-c" style="color:var(--bad);margin-top:8px">' + esc(T('Remove this child')) + '</button>',
      mount: function (v) {
        A.V.__form($('#set-form', v), p, function () { A.saveSay(T('Saved')); A.rerender(); });
        $$('[data-st]', v).forEach(function (b) { b.onclick = function () { if (b.dataset.st === '') delete p.stage; else p.stage = +b.dataset.st; A.D(p.id).path = null; A.placeDefault(p); A.saveNow(); A.rerender(); }; });
        bindPlan(p, v);
        $$('[data-lim]', v).forEach(function (b) { b.onclick = function () { p.limit = +b.dataset.lim; A.D(p.id).path = null; A.saveNow(); A.rerender(); }; });
        $$('[data-room]', v).forEach(function (b) { b.onclick = function () { p.off = p.off || {}; p.off[b.dataset.room] = !p.off[b.dataset.room]; A.D(p.id).path = null; A.saveNow(); var sw = $('.switch', b); if (sw) sw.classList.toggle('on', !p.off[b.dataset.room]); else A.rerender(); }; });
        $('#del-c', v).onclick = function () {
          var el = this; if (el.dataset.arm !== '1') { el.dataset.arm = '1'; el.textContent = T('Tap again to remove for good'); return; }
          A.Track.removed(A.S, p.id);
          A.S.profiles = A.S.profiles.filter(function (x) { return x.id !== p.id; }); delete A.S.data[p.id]; if (A.S.cur === p.id) A.S.cur = A.S.profiles[0] ? A.S.profiles[0].id : null;
          var was = p.name; A.saveNow(function (ok) { if (ok) setTimeout(function () { Files.afterRemoval(was); }, 350); }); A.go('parent');
        };
      }
    };
  }

  var WD = [0, 1, 2, 3, 4, 5, 6];
  function wdName(i) { return new Date(2023, 0, 1 + i).toLocaleDateString(A.ar() ? 'ar-u-nu-arab' : 'en', { weekday: 'short' }); }
  function setupPlan(p) {
    var days = p.days || Flow.WEEK, light = p.light == null ? 5 : p.light, pace = p.pace || 'steady', focus = p.focus || {};
    return '<div class="card"><h3>' + esc(T('School days')) + '</h3><div class="wk7">' + WD.map(function (i) { return '<button class="seg ' + (days.indexOf(i) >= 0 ? 'on' : '') + '" data-day="' + i + '">' + esc(wdName(i)) + '</button>'; }).join('') + '</div><p class="ref" style="margin:8px 0;text-align:start">' + esc(L(['On days off, only Qurʾān and offline activities appear.', 'في أيام الراحة يظهر القرآن والأنشطة الواقعية فقط.'])) + '</p><h3 style="margin-top:10px">' + esc(T('The remembering day')) + '</h3><div class="wk7">' + WD.map(function (i) { return '<button class="seg ' + (light === i ? 'on' : '') + '" data-light="' + i + '">' + esc(wdName(i)) + '</button>'; }).join('') + '</div><p class="ref" style="margin-top:8px;text-align:start">' + esc(L(['No new lessons on this day. Only review, making things and moving, so the week can sink in.', 'لا دروس جديدة في هذا اليوم: مراجعة ومشاريع عملية وحركة لتثبيت ما تعلّمه.'])) + '</p></div>' +
      '<div class="card"><h3>' + esc(T('Pace')) + '</h3><div class="segs">' + [['gentle', 'Gentle'], ['steady', 'Steady'], ['strong', 'Strong']].map(function (x) { return '<button class="seg ' + (pace === x[0] ? 'on' : '') + '" data-pace="' + x[0] + '">' + esc(T(x[1])) + '</button>'; }).join('') + '</div><p class="ref" style="margin-top:8px;text-align:start">' + esc(L(['The pace also changes by itself, depending on how well they remember.', 'وتتكيّف الوتيرة تلقائيًا أيضًا بحسب ثبات تذكّره للدروس الأخيرة.'])) + '</p></div>' +
      '<div class="card" data-fold="1"><h3>' + esc(T('More or less of a subject')) + '</h3><div class="lst">' + C.order.filter(function (r) { return r !== 'quran'; }).map(function (r) { var f = focus[r] || 1; return '<div class="li"><span class="grow"><b>' + esc(L(C.rooms[r].name)) + '</b></span><div class="segs mini">' + [[.5, 'Less'], [1, 'Normal'], [1.5, 'More']].map(function (x) { return '<button class="seg ' + (f === x[0] ? 'on' : '') + '" data-focus="' + r + '" data-v="' + x[0] + '">' + esc(T(x[1])) + '</button>'; }).join('') + '</div></div>'; }).join('') + '</div></div>' +
      '<div class="card" data-fold="1"><h3>' + esc(T('Family promises')) + '</h3><p style="color:var(--t2);line-height:1.45;font-size:calc(14.5px*var(--tz,1));margin-bottom:8px">' + esc(T('A real reward from you, earned by real progress: a trip to the park, a new book. Never a score, never a streak.')) + '</p>' + ((p.promises || []).length ? '<div class="lst" style="margin-bottom:8px">' + p.promises.map(function (x) { var now = Math.min(Flow.progressOf(x.kind, p.id), x.n); return '<div class="li"><span class="grow"><b>' + esc(x.what) + '</b><small>' + A.num(now) + ' / ' + A.num(x.n) + ' ' + esc(T({ unit: 'lanterns', proven: 'proven keys', surah: 'sūrahs', forged: 'keys' }[x.kind])) + (x.kept ? ' · ' + esc(T('Kept it')) : x.fired ? ' · ' + esc(T('Earned')) : '') + '</small></span><button class="round off" style="width:40px;height:40px" data-pdel="' + x.id + '" aria-label="' + esc(T('Remove')) + '">' + A.icon('close', 18) + '</button></div>'; }).join('') + '</div>' : '') + '<div class="field" style="max-width:none"><label for="pr-w">' + esc(T('We will')) + '</label><input class="input" id="pr-w" maxlength="60" autocomplete="off" style="font-size:calc(15px*var(--tz,1))"></div><div style="display:grid;grid-template-columns:90px 1fr;gap:8px;margin-top:8px"><input class="input" id="pr-n" type="number" min="1" max="200" value="5" style="font-size:calc(15px*var(--tz,1))"><select class="input" id="pr-k" style="font-size:calc(15px*var(--tz,1))"><option value="forged">' + esc(L(['lessons mastered', 'درسًا أُتقن'])) + '</option><option value="proven">' + esc(L(['lessons remembered', 'درسًا ثبت'])) + '</option><option value="unit">' + esc(T('lanterns')) + '</option><option value="surah">' + esc(T('sūrahs')) + '</option></select></div><button class="btn sec wide" id="pr-add" style="margin-top:8px">' + esc(T('Add the promise')) + '</button></div>';
  }
  function bindPlan(p, v) {
    var re = function () { A.D(p.id).path = null; A.saveNow(); A.rerender(); };
    $$('[data-day]', v).forEach(function (b) { b.onclick = function () { var i = +b.dataset.day, d = (p.days || Flow.WEEK).slice(), at = d.indexOf(i); if (at >= 0) { if (d.length > 1) d.splice(at, 1); } else d.push(i); p.days = d; re(); }; });
    $$('[data-light]', v).forEach(function (b) { b.onclick = function () { p.light = +b.dataset.light; re(); }; });
    $$('[data-pace]', v).forEach(function (b) { b.onclick = function () { p.pace = b.dataset.pace; re(); }; });
    $$('[data-focus]', v).forEach(function (b) { b.onclick = function () { p.focus = p.focus || {}; p.focus[b.dataset.focus] = +b.dataset.v; re(); }; });
    $$('[data-pdel]', v).forEach(function (b) { b.onclick = function () { p.promises = p.promises.filter(function (x) { return x.id !== b.dataset.pdel; }); A.saveNow(); A.rerender(); }; });
    var add = $('#pr-add', v); if (add) add.onclick = function () { var w = $('#pr-w', v).value.trim(), n = Math.max(1, +$('#pr-n', v).value || 1); if (!w) { A.need($('#pr-w', v), L(['Write the promise first', 'اكتب الوعد أولًا'])); return; } p.promises = p.promises || []; p.promises.push({ id: 'p' + Date.now().toString(36), what: w, n: n, kind: $('#pr-k', v).value }); Flow.checkPromises(p.id); A.saveNow(); A.rerender(); };
  }

  /* ===== the grown-up: a parent, a teacher or a tutor, with a name the app can use ===== */
  A.ROLES = { parent: ['Parent', 'وليّ أمر'], teacher: ['Teacher', 'معلّم'], tutor: ['Tutor', 'مدرّس خاص'] };
  A.grown = function () { var g = A.S.grown; return g && typeof g === 'object' && g.name ? g : null; };
  A.grownAvatar = function (size) {
    var g = A.grown(), t = g ? g.name.trim().charAt(0).toUpperCase() : '';
    return '<span class="gp-av" style="width:' + size + 'px;height:' + size + 'px;font-size:' + Math.round(size * .42) + 'px">' + (t ? esc(t) : A.icon('grown', Math.round(size * .5))) + '</span>';
  };
  function mePage() {
    var g = A.S.grown && typeof A.S.grown === 'object' ? A.S.grown : {}, role = g.role || 'parent';
    var roles = Object.keys(A.ROLES).map(function (k) { return '<button class="seg' + (role === k ? ' on' : '') + '" data-role="' + k + '">' + esc(L(A.ROLES[k])) + '</button>'; }).join('');
    return {
      html: head(L(['Your profile', 'ملفّك']), L(['Saved only on your family’s devices. Used on printed reports and sheets.', 'يُحفظ على أجهزة أسرتك فقط، ويظهر في التقارير والأوراق المطبوعة.']), 'parent', T('Parents')) +
        '<div class="wrap" style="margin-top:14px"><div class="card me-card">' + A.grownAvatar(64) +
        '<label class="fld"><span>' + esc(L(['Your name', 'اسمك'])) + '</span><input class="input" id="me-n" dir="auto" maxlength="40" value="' + esc(g.name || '') + '" placeholder="' + esc(L(['For example, Umm Yusuf', 'مثلًا: أم يوسف'])) + '"></label>' +
        '<div class="fld"><span>' + esc(L(['You are', 'أنت'])) + '</span><div class="segs">' + roles + '</div></div>' +
        '<label class="fld" id="me-org-f"' + (role === 'parent' ? ' hidden' : '') + '><span>' + esc(L(['School, class or circle (optional)', 'المدرسة أو الصف أو الحلقة (اختياري)'])) + '</span><input class="input" id="me-o" dir="auto" maxlength="50" value="' + esc(g.org || '') + '"></label>' +
        '<button class="btn pri wide" id="me-save">' + esc(L(['Save', 'احفظ'])) + '</button></div>' +
        '<div class="card"><div class="lst"><a class="li" href="#/parent/settings"><span class="grow"><b>' + esc(T('Settings')) + '</b><small>' + esc(L(['Language, theme, sounds, PIN, backup', 'اللغة والمظهر والأصوات والرمز والنسخ الاحتياطي'])) + '</small></span>' + A.icon('next', 18) + '</a></div></div></div>',
      mount: function (v) {
        var cur = role;
        $$('[data-role]', v).forEach(function (b) { b.onclick = function () { cur = b.dataset.role; $$('[data-role]', v).forEach(function (x) { x.classList.toggle('on', x === b); }); $('#me-org-f', v).hidden = cur === 'parent'; }; });
        $('#me-save', v).onclick = function () {
          var n = $('#me-n', v).value.trim(); if (!n) { A.need($('#me-n', v), L(['Write your name first', 'اكتب اسمك أولًا'])); return; }
          A.S.grown = { name: n, role: cur, org: cur === 'parent' ? '' : $('#me-o', v).value.trim(), at: A.now().getTime() };
          A.saveSay(T('Saved')); A.go('parent');
        };
      }
    };
  }
  /* ===== updates: the version on this device, and the check, on a page of their own ===== */
  function updatesPage() {
    var can = window.Upd && Upd.can();
    return {
      html: head(L(['Updates', 'التحديثات']), L(['Miftāḥ checks only when you ask, or once a week if you turn that on. Your family’s record is never touched by an update.', 'لا يتحقق مفتاح إلا حين تطلب، أو مرة في الأسبوع إن فعّلت ذلك. التحديث لا يمسّ سجل أسرتك.']), 'parent', T('Parents')) +
        '<div class="wrap" style="margin-top:14px">' + (can ? Upd.card('updates') : '<div class="card"><p>' + esc(L([A.N.has() ? 'This copy came from an app store, which keeps it up to date.' : 'In a web browser Miftāḥ is always the newest version.', A.N.has() ? 'جاءت هذه النسخة من متجر تطبيقات، وهو يحدّثها.' : 'في المتصفح يكون مفتاح دائمًا بأحدث إصدار.'])) + '</p></div>') + '</div>',
      mount: function () { if (can) Upd.bind(); }
    };
  }

  /* ===== settings ===== */
  var pendingBackup = false;
  function settings() {
    var S = A.S, isDesk = !!window.MIFTAH_DESKTOP, seg = function (k, opts) { return '<div class="segs">' + opts.map(function (o) { return '<button class="seg ' + (S[k] === o[0] ? 'on' : '') + '" aria-pressed="' + (S[k] === o[0]) + '" data-k="' + k + '" data-v="' + o[0] + '">' + esc(o[1]) + '</button>'; }).join('') + '</div>'; };
    var au = A.N.has() && window.Voice && Voice.stats ? Voice.stats() : {};
    var auSize = au.bytes > 1048576 ? A.num(Math.round(au.bytes / 104857.6) / 10) + ' MB' : au.files ? A.num(Math.max(1, Math.round((au.bytes || 0) / 1024))) + ' KB' : '';
    return {
      html: head(T('Settings'), '', 'parent', T('Parents')) + '<div class="wrap" style="margin-top:14px">' +
        '<div class="card"><h3>' + esc(T('Language')) + '</h3>' + seg('lang', [['en', 'English'], ['ar', 'العربية']]) + '</div>' +
        '<div class="card" id="set-look"><h3>' + esc(T('Look')) + '</h3>' + seg('theme', [['auto', T('Follows the sun')], ['light', T('Day')], ['dark', T('Night')]]) + '</div>' +
        '<div class="card" data-fold="1"><h3>' + esc(T('Reciter for memorising')) + '</h3>' + seg('reciter', [['h', T('Al-Ḥuṣarī, teaching pace')], ['a', T('Al-ʿAfāsī, flowing')]]) + '</div>' +
        '<div class="card"><div class="lst"><button class="li" id="s-sound"><span class="grow"><b>' + esc(T('Touch sounds')) + '</b><small>' + esc(T('Soft clicks only. Never music.')) + '</small></span><span class="switch ' + (S.sound ? 'on' : '') + '"></span></button>' +
        (A.N.has() ? '<button class="li" id="s-rem"><span class="grow"><b>' + esc(T('School-time reminder')) + '</b><small>' + esc(T(S.remind.on ? 'Quiet, once a day' : 'Off')) + (isDesk && S.remind.on ? ' · ' + esc(L(['Keep Miftāḥ open or in the tray', 'أبقِ مفتاح مفتوحًا أو في شريط المهام'])) : '') + '</small></span><span class="switch ' + (S.remind.on ? 'on' : '') + '"></span></button>' + (S.remind.on ? '<div class="li"><span class="grow"><b>' + esc(T('At')) + '</b></span><input type="time" id="s-time" class="input" style="width:130px;height:46px;font-size:calc(16px*var(--tz,1))" value="' + ('0' + S.remind.h).slice(-2) + ':' + ('0' + S.remind.m).slice(-2) + '"></div>' : '') + (!isDesk ? '<button class="li" id="s-wid"><span class="grow"><b>' + esc(T('Add to the home screen')) + '</b><small>' + esc(T('Today’s path as a widget')) + '</small></span></button>' : '') : '') + '</div></div>' +
        '<div class="card"><div class="lst"><a class="li" href="#/parent/me">' + A.grownAvatar(36) + '<span class="grow"><b>' + esc(A.grown() ? A.grown().name : L(['Your profile', 'ملفّك'])) + '</b><small>' + esc(A.grown() ? L(A.ROLES[A.grown().role] || A.ROLES.parent) : L(['Your name and role, parent or teacher', 'اسمك ودورك: وليّ أمر أو معلّم'])) + '</small></span>' + A.icon('next', 18) + '</a></div></div>' +
        (A.N.has() ? '<div class="card" data-fold="1"><h3>' + esc(L(['Downloaded Qurʾān audio', 'صوت القرآن المحمّل'])) + '</h3><p style="color:var(--t2);font-size:calc(13.5px*var(--tz,1));line-height:1.45;margin-bottom:8px">' + esc(au.files ? L(['Saved on this device: ', 'محفوظ على هذا الجهاز: ']) + auSize + ' (' + A.count(au.files, 'file', 'files', ['ملف واحد', 'ملفان', 'ملفات', 'ملفًا']) + '). ' + L(['The sūrahs that came with the app, and your family’s recordings, are never removed.', 'لا تُحذف السور المدمجة ولا تسجيلات الأسرة أبدًا.']) : L(['Nothing extra is downloaded right now.', 'لا توجد تحميلات إضافية الآن.'])) + '</p>' + (au.files ? '<button class="btn ghost sm" id="s-au-clr">' + esc(L(['Clear downloaded audio', 'مسح الصوت المحمّل'])) + '</button>' : '') + '</div>' : '') +
        Files.card() +
        '<div class="card" data-fold="1"><h3>' + esc(T('Your family’s data')) + '</h3><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn sec sm" id="s-exp">' + esc(T('Back up')) + '</button>' + (A.N.has() ? '<button class="btn sec sm" id="s-all">' + esc(L(['Back up with photos and recordings', 'نسخة مع الصور والتسجيلات'])) + '</button>' : '') + '<button class="btn sec sm" id="s-imp">' + esc(T('Restore')) + '</button><button class="btn sec sm" id="s-recovery">' + esc(L(['Undo the last restore', 'تراجع عن الاستعادة الأخيرة'])) + '</button><button class="btn sec sm" data-a="s-sync">' + esc(L(['Devices', 'الأجهزة'])) + '</button>' + (isDesk ? '<a class="btn sec sm" href="#/desk/pc">' + esc(L(['This computer', 'هذا الحاسوب'])) + '</a>' : '') + '</div></div>' +
        (window.Upd && Upd.can() ? Upd.card('settings') : '') + '</div>',
      mount: function (v) {
        /* a choice changes in place; only a new language redraws the page, since every word on it changes */
        $$('[data-k]', v).forEach(function (b) { b.onclick = function () {
          var k = b.dataset.k; if (S[k] === b.dataset.v) return;
          S[k] = b.dataset.v; A.applyTheme(); A.saveNow();
          if (k === 'lang') { A.rerender(); return; }
          $$('[data-k="' + k + '"]', v).forEach(function (x) { x.classList.toggle('on', x === b); });
        }; });
        var flip = function (btn, on, sub) { var sw = $('.switch', btn); if (sw) sw.classList.toggle('on', on); var sm = $('small', btn); if (sm && sub) sm.textContent = sub; };
        $('#s-sound', v).onclick = function () { S.sound = !S.sound; A.saveNow(); flip(this, S.sound); };
        if (window.Upd) Upd.bind();
        
        var rem = $('#s-rem', v); if (rem) rem.onclick = function () { S.remind.on = !S.remind.on; if (S.remind.on) A.N.call('requestNotifications'); A.saveNow(); A.rerender(); };
        var tm = $('#s-time', v); if (tm) tm.onchange = function () { var q = this.value.split(':'); S.remind.h = +q[0]; S.remind.m = +q[1]; A.saveSay(T('Saved')); };
        var wd = $('#s-wid', v); if (wd) wd.onclick = function () { if (!A.N.call('pinWidget')) A.toast(T('Add it from your home screen’s widget list'), 'hint'); };
        var ac = $('#s-au-clr', v); if (ac) ac.onclick = function () { if (ac.dataset.arm !== '1') { ac.dataset.arm = '1'; ac.textContent = L(['Tap again to clear', 'انقر مجددًا للمسح']); return; } Voice.clearAudio(); A.toast(L(['Cleared', 'تم المسح']), 'ok'); A.rerender(); };
        $('#s-exp', v).onclick = function () {
          var json = JSON.stringify(A.Sync.recordOut()), name = 'miftah-backup-' + A.day() + '.json';
          if (A.N.has()) { pendingBackup = true; A.N.call('exportFile', name, json); }
          else { A.S.lastBackup = A.now().getTime(); A.saveNow(); var u = URL.createObjectURL(new Blob([json], { type: 'application/json' })), a = document.createElement('a'); a.href = u; a.download = name; a.click(); setTimeout(function () { URL.revokeObjectURL(u); }, 60000); }
        };
        var all = $('#s-all', v); if (all) all.onclick = function () { Files.send('save'); };
        Files.bind(v);
        $('#s-recovery', v).onclick = function () {
          var backup = A.Sync.loadRestorePoint();
          if (backup) window.__native.onImport(backup);
          else A.toast(L(['No restore point has been saved.', 'لم تُحفظ نقطة استعادة.']), 'hint');
        };
        $('#s-imp', v).onclick = function () {
          A.__syncIn = false;
          if (A.N.has()) { A.N.call('importFile', 'restore'); return; }
          var f = document.createElement('input'); f.type = 'file'; f.accept = 'application/json'; f.onchange = function () { var r = new FileReader(); r.onload = function () { window.__native.onImport(r.result); }; r.readAsText(f.files[0]); }; f.click();
        };
      }
    };
  }
  window.__native.onImport = function (txt) {
    if (!A.grownOpen()) return;
    var o;
    var info = {};
    try { o = A.Sync.readFamily(txt, info); } catch (e) { A.toast(info.why === 'newer' ? L(A.Sync.NEWER) : T('That file could not be read'), 'bad'); return; }
    var date = typeof o.savedAt === 'number' && o.savedAt > 0 && Number.isFinite(new Date(o.savedAt).getTime()) ?
      new Date(o.savedAt).toLocaleDateString(A.ar() ? 'ar' : 'en') : '';
    var names = o.profiles.map(function (p) { return p.name; }).join(' · ');
    var summary = (date ? date + ' · ' : '') + (names || L(['No learner profiles', 'لا توجد ملفات متعلّمين']));
    A.sheet(L(['Restore this backup?', 'هل تستعيد هذه النسخة؟']), '<p>' + esc(summary) + '</p>' + (info.faults.length ? '<p><b>' + esc(L(A.Sync.PARTLY)) + '</b></p>' : '') + '<p>' +
      esc(L(['This puts the backup in place of today’s learning record. Today’s record is saved first. Recordings and pictures are not part of this backup.', 'تستبدل هذه النسخة سجل التعلّم. يُحفظ سجل اليوم أولًا. لا يتضمّن ملف السجل الصوت أو المرفقات الأخرى.'])) +
      '</p><button class="btn pri wide" id="restore-confirm">' + esc(T('Restore')) + '</button>', function (sheet) {
      $('#restore-confirm', sheet).onclick = function () {
        if (!A.grownOpen()) { A.closeSheet(); return; }
        if (!A.recordHold && !A.Sync.saveRestorePoint()) {
          A.toast(L(['Could not save today’s record first.', 'تعذّر حفظ سجل اليوم أولًا.']), 'bad');
          return;
        }
        var old = A.S;
        Object.assign(o, { pin: old.pin, gate: old.gate, upd: old.upd, remind: old.remind, activityDevice: old.activityDevice, savedAt: old.savedAt });
        A.Sync.resetPending();
        A.adopt(A.Track.restored(old, A.shape(o)));
        A.recordHold = null;
        A.closeSheet();
        A.saveNow(function (ok) { A.toast(T(ok ? 'Restored' : 'Not saved'), ok ? 'ok' : 'bad'); });
        A.go('parent', {replace:true});
      };
    });
  };
  window.__native.onExported = function (ok, info) { if (info && info.family) { Files.exported(ok, info); return; } if (ok && pendingBackup) { A.S.lastBackup = A.now().getTime(); A.saveNow(); } pendingBackup = false; A.toast(T(ok ? 'Saved' : 'Not saved'), ok ? 'ok' : 'bad'); };

  /* ===== your voice ===== */
  A.acts['voice-settings'] = function () { A.N.call('openVoiceSettings'); };
  function voices() {
    Voice.refreshVoices();
    var rows = function (items) { return items.map(function (x) { return '<div class="li"><span class="tile' + (x.en ? ' en' : '') + '" style="height:50px;min-width:50px;font-size:' + (x.en ? 22 : 28) + 'px" ' + (x.en ? '' : 'lang="ar"') + '>' + esc(x.t) + '</span><span class="grow"><small>' + esc(heard(x)) + '</small></span><button class="round off" style="width:46px;height:46px" data-play="' + x.k + '" data-say="' + esc(x.say) + '" data-l="' + (x.en ? 'en' : 'ar') + '" aria-label="' + esc(T('Listen')) + '">' + A.icon('play', 20) + '</button><button class="round" style="width:46px;height:46px" data-rec="' + x.k + '" aria-label="' + esc(T('Record')) + '">' + A.icon('mic', 20) + '</button></div>'; }).join(''); };
    var AL = C.LETTERS.map(function (l) { return { t: l.ch, k: 'ar_' + l.ch, say: l.name }; });
    var EN = Object.keys(I.SND).map(function (g) { return { t: g, k: 'ph_' + g, say: I.SND[g], en: 1 }; });
    /* what a child will actually hear for each: yours, a real recording, the device's own voice, or nothing yet */
    function heard(x) {
      if (Voice.hasVoice(x.k)) return T('Your voice');
      if (Voice.real(x.k.slice(3)) || Voice.real(x.say)) return L(['A real voice', 'صوت حقيقي']);
      if (Voice.deviceFor(x.say, { key: x.k })) return T('Device voice');
      return L(['Silent until you record it', 'صامت حتى تسجّله']);
    }
    var gap = AL.filter(function (x) { return !Voice.hasVoice(x.k) && !Voice.real(x.t) && !Voice.real(x.say); });
    var note = !gap.length ? '' : '<div class="card"><p style="line-height:1.5;margin:0 0 10px">' + esc(Voice.deviceHas('ar')
      ? L(['This device’s own Arabic voice says the ' + gap.length + ' letter names that have no real recording yet. Record your own over any of them.', 'صوت الجهاز العربي ينطق أسماء الحروف التي ليس لها تسجيل حقيقي بعد، وعددها ' + A.num(gap.length) + '. سجّل صوتك فوق أي منها.'])
      : L([gap.length + ' letter names have no recording yet. Add an Arabic voice to this device and Miftāḥ will use it for them, or record them yourself.', 'لـ' + A.num(gap.length) + ' من أسماء الحروف لا تسجيل بعد. أضف صوتًا عربيًا إلى الجهاز ليستعمله مفتاح لها، أو سجّلها بصوتك.'])) +
      '</p><p lang="ar" style="font-size:calc(24px*min(var(--tz,1),1.4));margin:0 0 10px;letter-spacing:4px">' + esc(gap.map(function (x) { return x.t; }).join(' ')) + '</p>' +
      (Voice.deviceHas('ar') || !A.N.has() ? '' : '<button class="btn sm sec" data-a="voice-settings">' + esc(L(['Add an Arabic voice', 'أضف صوتًا عربيًا'])) + '</button>') + '</div>';
    return {
      html: head(T('Your voice'), T('A child learns best from a voice they love. Record over any sound. Qurʾān always stays with the reciters.'), 'parent', T('Parents')) + '<div class="wrap" style="margin-top:14px">' + (A.N.has() ? '' : '<p class="ref">' + esc(T('Recording works in the phone app.')) + '</p>') + note + '<div class="card"><h3>' + esc(T('Arabic letters')) + '</h3><div class="lst">' + rows(AL) + '</div></div><div class="card"><h3>' + esc(T('English sounds')) + '</h3><div class="lst">' + rows(EN) + '</div></div></div>',
      /* back from the device's voice settings: a newly added Arabic voice shows at once */
      resume: function () { Voice.refreshLangs(); A.rerender(); },
      mount: function (v) {
        var cur = null;
        $$('[data-play]', v).forEach(function (b) { b.onclick = function () { Voice.say(b.dataset.say, { lang: b.dataset.l, key: b.dataset.play }); }; });
        $$('[data-rec]', v).forEach(function (b) {
          b.onclick = function () {
            if (!A.N.has()) { A.toast(T('Recording works in the phone app.'), 'hint'); return; }
            if (cur && cur !== b) return;
            if (!cur) { if (A.N.call('recStart', b.dataset.rec)) { cur = b; b.classList.add('rec'); } else A.micHelp(); }
            else {
              b.classList.remove('rec'); b.disabled = true;
              Voice.finishRecording(b.dataset.rec, function (ok) {
                cur = null; b.disabled = false; A.toast(T(ok ? 'Saved' : 'Not saved'), ok ? 'ok' : 'bad');
                if (b.isConnected) A.rerender();
              });
            }
          };
        });
      }
    };
  }

  /* credits are owed and kept, but they are not the page: one quiet row, and a sheet with names and licences, the sources as links */
  function photoCredits() {
    return '<button class="card li crow" data-a="credits"><span class="grow"><b>' + esc(L(['Credits and licences', 'الشكر والتراخيص'])) + '</b><small>' + esc(L(['Photos, recordings, pictures and icons', 'الصور والتسجيلات والرسوم والأيقونات'])) + '</small></span>' + A.icon('next', 18) + '</button>';
  }
  function people() {
    var seen = {}, out = [];
    (window.SPEECH_CREDITS || []).forEach(function (c) {
      var m = String(c).match(/Speaker:\s*(.+?)\s+Recorder:/), n = (m ? m[1] : String(c).replace(/\s*\(.*$/, '')).trim();
      if (n && !seen[n.toLowerCase()]) { seen[n.toLowerCase()] = 1; out.push(n); }
    });
    return out.sort(function (a, b) { return a.localeCompare(b); });
  }
  A.acts.credits = function () {
    var P0 = window.PHOTOS || {}, ks = Object.keys(P0), ppl = people();
    var html = '<div class="crd">' +
      (ks.length ? '<h3>' + esc(L(['Photos', 'الصور'])) + '</h3><ul class="crd-l">' + ks.map(function (k) { var x = P0[k]; return '<li><a href="#" data-url="' + esc(x.page) + '">' + esc(L(x.cap)) + '</a><small>' + esc(x.by) + ' · ' + esc(x.lic) + '</small></li>'; }).join('') + '</ul>' : '') +
      '<h3>' + esc(L(['The door and the rooms', 'الباب والغرف'])) + '</h3><ul class="crd-l">' + Object.keys(window.ROOMSRC || {}).map(function (k) { var x = ROOMSRC[k]; return '<li><a href="#" data-url="' + esc(x.page) + '">' + esc(x.title) + '</a><small>' + esc(x.by) + ' · ' + esc(x.lic) + '</small></li>'; }).join('') + '</ul>' +
      '<h3>' + esc(L(['Pictures to look at closely', 'صور للنظر عن قرب'])) + '</h3><ul class="crd-l">' + Look.LIST.map(function (p) { var x = window.LOOKSRC[p.id]; return x ? '<li><a href="#" data-url="' + esc(x.page) + '">' + esc(L(p.t)) + '</a><small>' + esc(x.by) + ' · ' + esc(x.lic) + '</small></li>' : ''; }).join('') + '</ul>' +
      (ppl.length ? '<h3>' + esc(L(['Word recordings', 'تسجيلات الكلمات'])) + '</h3><p>' + esc(L(['Real people, recorded for Lingua Libre on Wikimedia Commons under free licences (CC0, CC BY, CC BY-SA). With thanks to', 'أناس حقيقيون سجّلوا لـ Lingua Libre على ويكيميديا كومنز بتراخيص حرة. شكرًا لـ'])) + ' ' + esc(ppl.join(', ')) + '.</p>' : '') +
      '<h3>' + esc(L(['Maps', 'الخرائط'])) + '</h3><ul class="crd-l"><li><a href="#" data-url="https://www.naturalearthdata.com/">Natural Earth</a><small>' + esc(L(['Coastlines and land · Public domain', 'خطوط السواحل واليابسة · ملكية عامة'])) + '</small></li></ul>' +
      '<h3>' + esc(L(['Pictures and icons', 'الرسوم والأيقونات'])) + '</h3><p>' + esc(L(['3D objects: Microsoft Fluent Emoji. Icons: Phosphor Icons. Both MIT licence.', 'الأشكال المجسمة: Microsoft Fluent Emoji. الأيقونات: Phosphor Icons. كلاهما برخصة MIT.'])) + '</p></div>';
    A.sheet(L(['Credits and licences', 'الشكر والتراخيص']), html, function (sh) {
      Array.prototype.forEach.call(sh.querySelectorAll('[data-url]'), function (a) { a.onclick = function (e) { e.preventDefault(); var u = a.dataset.url; if (A.N.has()) A.N.call('openUrl', u); else window.open(u, '_blank', 'noopener'); }; });
    });
  };
  function about() {
    var P = [
      [['One calm rhythm in every lesson', 'إيقاع واحد لكل درس'], ['Every lesson follows the same calm flow: review, explore the idea, practise together, try on your own, and apply it. Your child focuses on learning, not figuring out the screen.', 'تسير الدروس كلها على نسق هادئ واحد: مراجعة، ثم اكتشاف الفكرة، ثم تدريب معًا، ثم محاولة وحده، ثم تطبيق. فينشغل الطفل بالتعلّم لا بفهم الشاشة.']],
      [['How keys are earned and proven', 'المفتاح يُكتسب ثم يَثبت'], ['Forged means completed without help. Proven means recalled at least a day later. Deep means still remembered after two weeks. Hints are always welcome and are recorded honestly as assisted practice.', 'يُصاغ المفتاح حين يُتم الدرس دون مساعدة، ويثبت حين يتذكره بعد يوم على الأقل، ويرسخ حين يبقى بعد أسبوعين. والتلميح متاح دائمًا، ويُسجَّل بأمانة على أنه تدريب بمساعدة.']],
      [['Why keys dim over time', 'تخفت المفاتيح عن قصد'], ['Memory fades naturally. A key’s glow reflects how fresh a skill is, and the daily plan brings it back just before it slips. Recalling something right as it starts to fade is what makes it stick.', 'من الطبيعي أن ننسى. يدلّ ضوء المفتاح على مدى حضور الدرس في الذاكرة، وتعيده الخطة اليومية قبل أن يُنسى. واستحضار الشيء وهو يوشك أن يغيب هو ما يرسّخه.']],
      [['Age stage is separate from level', 'المرحلة غير المستوى'], ['Age stage shapes the layout and session length, while subject level is earned independently. A child can be years ahead in maths and just starting Arabic.', 'تحدد المرحلة الشكل والمدة، ويُكتسب المستوى غرفة غرفة. فقد يتقدم الطفل في الرياضيات وهو مبتدئ في العربية.']],
      [['Real things before symbols', 'الأشياء الحقيقية أولًا'], ['Hands-on objects come first, then pictures, then symbols. In science, learners make a prediction before seeing the result. Real-world missions take children off the screen, and only a person can confirm them.', 'نبدأ بأشياء تُلمس، ثم الصور، ثم الرموز. وفي العلوم يتوقع المتعلّم قبل أن يرى النتيجة. وفي المهام عمل حقيقي بعيد عن الشاشة، ولا يؤكد إتمامه إلا إنسان.']],
      [['Movement is part of learning', 'الجسم يتعلم أيضًا'], ['Young children stand up and move every few minutes. Lessons invite them to act out, build, or look for ideas around the house. One day each week focuses on review and making things, with no new lessons.', 'يقف الصغار كل بضع دقائق. وتطلب الدروس تمثيل الفكرة أو المشي عليها أو بناءها أو البحث عنها في البيت. وفي يوم التذكر كل أسبوع لا أبواب جديدة.']],
      [['The plan adapts every morning', 'الخطة تتكيف'], ['Each morning, the plan rebuilds from what your child remembers. Review comes first. When several skills need refreshing, fewer new lessons appear; when memory is strong, the pace picks up. A lesson missed twice pauses for a day while its building blocks are reinforced.', 'تُبنى الخطة كل صباح على ما يتذكره طفلك. المراجعة أولًا، فإن كثر ما يحتاج إلى مراجعة قلّت الدروس الجديدة، وإن قويت الذاكرة زادت. والدرس الذي يتعثر فيه مرتين يتوقف يومًا ريثما يُقوّى ما يقوم عليه.']],
      [['Real rewards, never streaks', 'الجوائز حقيقية'], ['No points, no streaks, and no leaderboards. A key is the skill itself. A lantern lights up when a whole unit is mastered, and family promises are real-life rewards you choose and keep.', 'لا نقاط ولا سلاسل ولا ترتيب. المفتاح هو المهارة نفسها. ويضيء الفانوس حين تُظهر وحدة كاملة، والوعد الذي تضعه تفي به في الحياة الحقيقية.']],
      [['Special care for the Qurʾān', 'للقرآن معاملة خاصة'], ['No games, no sound effects, and no scrambled verses. Memorisation follows the classic sabaq, sabqī, and manzil rhythm. A parent or teacher listens, or the child checks honestly. No machine ever scores recitation.', 'لا ألعاب ولا مؤثرات ولا خلط للآيات. يقوم الحفظ على السبق والسبقي والمنزل. يسمع شخص أو يراجع الطفل نفسه بصدق. ولا تقيّم الآلة التلاوة أبدًا.']],
      [['Verified sources', 'المصادر'], ['Qurʾān text: Tanzil Uthmani 1.1. Translation: The Clear Quran. Hadith: authentic narrations with references. Duʿāʾ: Ḥiṣn al-Muslim. Recitations: al-Ḥuṣarī and al-ʿAfāsī, with word recordings from Quran.com. Stories and adab lessons are our own retelling, each referenced, and should be read with a parent or teacher.', 'نص القرآن: تنزيل بالرسم العثماني. الحديث: روايات صحيحة بمراجعها. الدعاء: حصن المسلم. التلاوة: الحصري والعفاسي، وتسجيلات الكلمات من موقع Quran.com. والقصص ومواقف الأدب من صياغتنا مع مراجعها، وتُقرأ مع معلم.']],
      [['Private by design', 'الخصوصية'], ['No account, no ads and no tracking. The record stays on your own devices, and lessons need no internet. The Privacy page lists every time the app does go online, and what your phone’s own backup may copy.', 'لا حساب ولا إعلانات ولا تتبّع. يبقى السجل على أجهزتكم، ولا تحتاج الدروس إلى إنترنت. وتذكر صفحة الخصوصية كل مرة يتصل فيها التطبيق، وما قد ينسخه هاتفك في نسخته الاحتياطية.'], 'privacy']
    ];
    return { html: head(T('How Miftāḥ teaches'), '', 'parent', T('Parents')) + '<div class="wrap" style="margin-top:14px">' + P.map(function (x) {
      return '<div class="card"><h3>' + esc(L(x[0])) + '</h3><p class="keep" style="color:var(--t2);line-height:1.55;font-weight:500">' + esc(L(x[1])) + '</p>' + (x[2] ? '<a class="gu-link" href="#/parent/' + x[2] + '">' + esc(L(['Open the Privacy page', 'افتح صفحة الخصوصية'])) + A.icon('next', 16) + '</a>' : '') + '</div>';
    }).join('') + '<div class="card"><h3>' + esc(L(['Maps', 'الخرائط'])) + '</h3><p style="color:var(--t2);line-height:1.55;font-weight:500">' + esc(L(['Coastlines and land from Natural Earth, public domain.', 'خطوط السواحل واليابسة من Natural Earth، ملكية عامة.'])) + '</p></div>' + photoCredits() + '</div>' };
  }

  /* sheet stack: pickers and confirmations layer cleanly above an open form sheet without discarding it */
  var sheetStack = [], sheetKey = null, sheetSeq = 0;
  var FOCUSABLE = 'button:not([disabled]),a[href],input:not([disabled]):not([type="hidden"]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';
  function sheetFocusables(sh) {
    return Array.prototype.slice.call(sh.querySelectorAll(FOCUSABLE)).filter(function (el) { return !el.hidden && el.offsetParent !== null; });
  }
  function bindSheetKey() {
    if (sheetKey) return;
    sheetKey = function (e) {
      if (!sheetStack.length || e.defaultPrevented) return;
      var sh = sheetStack[sheetStack.length - 1][1];
      if (e.key === 'Escape') { e.preventDefault(); A.closeSheet(); return; }
      if (e.key !== 'Tab') return;
      var list = sheetFocusables(sh);
      if (!list.length) { e.preventDefault(); sh.focus(); return; }
      var first = list[0], last = list[list.length - 1];
      if (e.shiftKey) { if (document.activeElement === first || !sh.contains(document.activeElement)) { e.preventDefault(); last.focus(); } }
      else { if (document.activeElement === last || !sh.contains(document.activeElement)) { e.preventDefault(); first.focus(); } }
    };
    document.addEventListener('keydown', sheetKey);
  }
  A.sheet = function (title, html, mount, opts) {
    var stack = !!(opts && opts.stack && sheetStack.length);
    var prev = document.activeElement;
    if (!stack && sheetStack.length) {
      prev = sheetStack[0][2];
      while (sheetStack.length) A.closeSheet();
    }
    var depth = sheetStack.length, tid = 'sheet-title-' + (++sheetSeq);
    var bg = document.createElement('div'); bg.className = 'sheetbg'; bg.style.zIndex = String(50 + depth * 2);
    var sh = document.createElement('div'); sh.className = 'sheet'; sh.style.zIndex = String(51 + depth * 2);
    /* a header that stays, with a way to close; the content scrolls under it */
    sh.setAttribute('role', 'dialog'); sh.setAttribute('aria-modal', 'true'); sh.setAttribute('aria-labelledby', tid); sh.tabIndex = -1;
    sh.innerHTML = '<div class="sheet-h"><h2 id="' + tid + '">' + esc(title) + '</h2><button class="sheet-x" type="button" aria-label="' + esc(A.L(['Close', 'إغلاق'])) + '">' + A.icon('close', 20) + '</button></div><div class="sheet-b">' + html + '</div>';
    sh.querySelector('.sheet-x').onclick = function () { A.closeSheet(); };
    document.body.appendChild(bg); document.body.appendChild(sh);
    if (depth) sheetStack[depth - 1][1].inert = true;
    else {
      document.body.classList.add('sheet-open');
      [$('#app'), $('#rail')].forEach(function (node) { if (node) node.inert = true; });
    }
    sheetStack.push([bg, sh, prev, opts && opts.onClose, A.place(prev)]); bg.onclick = function () { A.closeSheet(); };
    bindSheetKey();
    requestAnimationFrame(function () { if (sh.hasAttribute('aria-modal')) { bg.classList.add('on'); sh.classList.add('on'); } });
    if (mount) mount(sh);
    var bodyEl = sh.querySelector('.sheet-b'), firstInBody = bodyEl && sheetFocusables(bodyEl)[0];
    var target = firstInBody || sh.querySelector('.sheet-x') || sh;
    try { target.focus({ preventScroll: true }); } catch (e) { try { target.focus(); } catch (e2) { } }
  };
  A.closeSheet = function () {
    if (!sheetStack.length) return false;
    var s = sheetStack.pop(), prev = s[2];
    if (!sheetStack.length && sheetKey) { document.removeEventListener('keydown', sheetKey); sheetKey = null; }
    s[0].classList.remove('on'); s[1].classList.remove('on'); s[1].inert = true; s[1].removeAttribute('aria-modal');
    if (sheetStack.length) sheetStack[sheetStack.length - 1][1].inert = false;
    else {
      document.body.classList.remove('sheet-open');
      [$('#app'), $('#rail')].forEach(function (node) { if (node) node.inert = false; });
    }
    var depth = sheetStack.length;
    if (s[3]) s[3]();
    setTimeout(function () { s[0].remove(); s[1].remove(); }, 300);
    /* the page behind may have been drawn again while this was open: the same button is then a new one */
    if (prev && !prev.isConnected) prev = A.placed(s[4]);
    if (sheetStack.length === depth && prev && prev.isConnected && typeof prev.focus === 'function') { try { prev.focus({ preventScroll: true }); } catch (e) { try { prev.focus(); } catch (e2) { } } }
    return true;
  };
})();
