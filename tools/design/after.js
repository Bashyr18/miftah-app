/* The review layer of the design-review file (tools/design/build.py): a panel in its own shadow, outside the app's design, that moves between learners, languages,
   light, text sizes, pages and device sizes; and the "design" page, which shows the system with the app's own styles. MiftahReview does the same from a script. */
(function () {
  'use strict';
  var D = window.__design, O = D.o, A = window.A, T = JSON.parse(document.getElementById('miftah-design').textContent), html = document.documentElement;
  var esc = A.esc, $$ = function (s, e) { return Array.prototype.slice.call((e || document).querySelectorAll(s)); };

  /* ---------- moving about ---------- */
  var pass = !!location.hash;   /* a page opened from the panel, a script or an address goes past the grown-up's sum; one reached by tapping does not */
  function sum() {
    var g = document.querySelector('#app .gate, .sheet .gate'), m = g && g.textContent.replace(/[٠-٩]/g, function (c) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(c); }).match(/(\d+)\s*\+\s*(\d+)/); if (!m) return false;
    return $$('.numopt', g).some(function (b) { if (+b.dataset.v === +m[1] + +m[2]) { b.click(); return true; } });
  }
  function settle(n) { if (!pass) return; if (sum() || n > 20) { pass = false; return; } if (/^(parent|desk|marking|place)/.test(A.route()) && document.querySelector('#app .gate')) setTimeout(function () { settle(n + 1); }, 50); else if (n < 6) setTimeout(function () { settle(n + 1); }, 60); else pass = false; }
  function go(route, o) { route = String(route || 'home').replace(/^#?\/?/, ''); pass = !(o && o.gate); while (A.closeSheet && document.body.classList.contains('sheet-open') && A.closeSheet()) { } if (A.route() === route) A.rerender(); else A.go(route); settle(0); }
  function who(k, route) {
    var was = O.who; O.who = k; A.clock = D.CLOCK;
    if (k === 'new' || was === 'new') { A.adopt(JSON.parse(D.make())); A.saveNow(); }
    else if (D.KIDS[k]) { A.S.cur = D.KIDS[k]; A.saveNow(); }
    go(route || (k === 'new' ? 'welcome' : 'home'));
  }
  function set(k, v) {
    O[k] = v;
    if (k === 'lang') A.S.lang = v; if (k === 'theme') A.S.theme = v; if (k === 'motion') A.S.motion = v; if (k === 'text') { O.text = +v; A.form.setText(+v); }
    if (k === 'edition') { D.keep(A.route()); location.reload(); return; }
    A.applyTheme(); A.saveNow(); A.rerender();
  }
  function restart() { D.forget(); D.mem['miftah.v1'] = ''; A.adopt(JSON.parse(D.make())); A.saveNow(); go(O.who === 'new' ? 'welcome' : 'home'); }
  function door() { var was = A.S.motion; A.S.motion = 'full'; A.S.doorDay = ''; if (A.P() && A.stage() === 0) who('maryam'); setTimeout(function () { Fx.door(A.V && window.C.rooms.math.hue, 'room/math'); setTimeout(function () { A.S.motion = was; A.saveNow(); }, 2600); }, 700); }
  /* the app's frame is chosen when it starts: a window that has become a computer's, or stopped being one, starts it again in the same place */
  var rz = 0; addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(function () { if (!D.framed && !stage && D.wants() !== D.edition) { D.keep(A.route()); location.reload(); } }, 350); });
  addEventListener('pagehide', function () { D.keep(A.route()); });
  addEventListener('hashchange', function () { if (D.framed) tell(); else paint(); });

  /* ---------- a frame showing one device ---------- */
  var KINDS = {}; T.devices.forEach(function (d) { KINDS[d[0]] = d; });
  function tell() { try { parent.postMessage({ miftahReview: 'at', route: A.route(), id: O.dp }, '*'); } catch (e) { } }
  addEventListener('message', function (e) {
    var d = e.data; if (!d || typeof d !== 'object') return;
    if (D.framed && d.miftahReview === 'do' && e.source === parent) { if (d.f === 'go') go(d.a, d.b); if (d.f === 'who') who(d.a, d.b); if (d.f === 'set') set(d.a, d.b); if (d.f === 'door') door(); }
    if (!D.framed && d.miftahReview === 'at' && stage) { var f = $$('iframe', sh).filter(function (x) { return x.contentWindow === e.source; })[0]; if (f) { f.dataset.up = 1; f.parentNode.classList.add('up'); } }
  });
  function screenOf(d) {   /* what the Android app is told by the phone: the glass in dp, and where the hinge is (core/form.js) */
    var w = d[2], h = d[3], half = d[5] === 'book' ? { state: 2, vertical: true, l: w / 2 - 1, r: w / 2 + 1, t: 0, b: h } : d[5] === 'table' ? { state: 2, vertical: false, l: 0, r: w, t: h / 2 - 1, b: h / 2 + 1 } : null;
    __native.onScreen(w, h, half);
  }
  function scaleOf(d) { var s = Math.min(d[2], d[3]); return d[4] === 'windows' || s < 600 ? 1 : Math.max(1, Math.min(1.3, Math.round(s / 640 * 20) / 20)); }
  if (D.framed && KINDS[O.dp] && D.edition === 'android') screenOf(KINDS[O.dp]);
  if (!D.framed && D.edition === 'android') { var glass = function () { var w = screen.width, h = screen.height; if (matchMedia('(pointer:coarse)').matches && Math.min(w, h) >= 600 && !(window.viewport && viewport.segments && viewport.segments.length > 1)) { var wide = matchMedia('(orientation:landscape)').matches; __native.onScreen(wide ? Math.max(w, h) : Math.min(w, h), wide ? Math.min(w, h) : Math.max(w, h), null); } }; glass(); addEventListener('orientationchange', function () { setTimeout(glass, 200); }); }

  /* ---------- the panel ---------- */
  var host = null, sh = null, open = false, stage = null, note = 0;
  var btn = function (f, a, t, on, extra) { return '<button data-f="' + f + '" data-v="' + esc(a) + '"' + (on ? ' class="on" aria-pressed="true"' : on === false ? ' aria-pressed="false"' : '') + (extra || '') + '>' + t + '</button>'; };
  var NAMES = [['safa', 'Safa, 3'], ['yusuf', 'Yusuf, 6'], ['maryam', 'Maryam, 9'], ['bilal', 'Bilal, 13'], ['huda', 'Huda, 16'], ['new', 'First opening']];
  function panel() {
    var S = A.S, cur = O.who === 'new' && !S.profiles.length ? 'new' : (Object.keys(D.KIDS).filter(function (k) { return D.KIDS[k] === S.cur; })[0] || ''), r = A.route();
    var pick = function (f, list, v) { return '<div class="seg">' + list.map(function (x) { return btn(f, x[0], x[1], String(x[0]) === String(v)); }).join('') + '</div>'; };
    return '<header><b>Design review</b><span>Not part of the app</span>' + btn('shut', '', 'Close') + '</header><div class="body">' +
      '<div class="lead">' + btn('go', 'design', 'The design system') + btn('go', 'design/pages', 'Every page') + btn('go', 'design/limits', 'What a browser can’t show') + '</div>' +
      '<h4>Learner</h4>' + pick('who', NAMES, cur) + '<h4>Language</h4>' + pick('lang', [['en', 'English'], ['ar', 'العربية']], S.lang) + '<h4>Light</h4>' + pick('theme', [['light', 'Day'], ['dark', 'Night']], html.dataset.theme) +
      '<h4>Text size set on the device</h4>' + pick('text', [[1, '100%'], [1.3, '130%'], [1.6, '160%'], [2, '200%']], O.text) + '<h4>Movement</h4>' + pick('motion', [['calm', 'Calm'], ['full', 'Full'], ['off', 'Off']], S.motion) +
      '<h4>Devices, at their true layout</h4><div class="seg">' + T.devices.map(function (d) { return btn('dev', d[0], d[1] + ' <i>' + d[2] + '×' + d[3] + '</i>', stage === d[0]); }).join('') + btn('dev', 'three', 'Phone, foldable and tablet together', stage === 'three') + (stage ? btn('dev', '', 'Back to this window') : '') + '</div>' +
      (stage ? '' : '<h4>This window shows the</h4>' + pick('edition', [['auto', 'App that fits it'], ['android', 'Android app'], ['windows', 'Windows app']], O.edition)) +
      '<h4>Try</h4><div class="seg">' + btn('door', '', 'Open the door') + btn('gate', '', 'The grown-up’s check') + btn('restart', '', 'Start the sample again') + '</div>' +
      '<h4>Pages</h4><input type="search" placeholder="Find a page" aria-label="Find a page"><div class="pages">' + T.screens.map(function (g) { return '<section><h5>' + esc(g[0]) + '</h5>' + g[1].map(function (p) { return btn('page', p[2] + '|' + p[0], esc(p[1]), p[0] === r && (!p[2] || p[2] === cur) || undefined); }).join('') + '</section>'; }).join('') + '</div></div>';
  }
  function paint() { if (!sh) return; var p = sh.querySelector('.panel'), y = p.querySelector('.body'); y = y ? y.scrollTop : 0; if (open) { p.innerHTML = panel(); p.querySelector('.body').scrollTop = y; } p.hidden = !open; sh.querySelector('.tab').hidden = open; sh.querySelector('.tab').setAttribute('aria-expanded', String(open)); }
  function send(f, a, b) { if (stage) { $$('iframe', sh).forEach(function (x) { x.contentWindow.postMessage({ miftahReview: 'do', f: f, a: a, b: b }, '*'); }); } }
  function act(f, v) {
    if (f === 'shut') { open = false; paint(); sh.querySelector('.tab').focus(); return; }
    if (f === 'who') { who(v); send('who', v); } if (/^(lang|theme|text|motion|edition)$/.test(f)) { set(f, v); send('set', f, v); } if (f === 'go') { go(v); send('go', v); }
    if (f === 'page') { var x = v.split('|'); if (x[0] && x[0] !== O.who || x[0] && D.KIDS[x[0]] !== A.S.cur) { who(x[0], x[1]); send('who', x[0], x[1]); } else if (O.who === 'new' && x[0] !== 'new') { who('maryam', x[1]); send('who', 'maryam', x[1]); } else { go(x[1]); send('go', x[1]); } if (/^desk\//.test(x[1]) && D.edition !== 'windows') D.note('This page is only in the Windows app. Choose “Windows app”, or a Windows device, to see it.'); }
    if (f === 'door') { if (stage) send('door'); else door(); } if (f === 'gate') { go('home'); send('go', 'home'); setTimeout(function () { go('parent', { gate: 1 }); send('go', 'parent', { gate: 1 }); }, 400); } if (f === 'restart') restart(); if (f === 'dev') device(v);
    if (innerWidth < 760 && f !== 'text' && f !== 'motion' && f !== 'lang' && f !== 'theme') open = false; paint();
  }

  /* ---------- devices ---------- */
  function device(id) {
    var box = sh.querySelector('.stage'); stage = id || null; document.body.style.visibility = id ? 'hidden' : ''; box.hidden = !id; box.innerHTML = ''; if (!id) return;
    var list = id === 'three' ? ['phone', 'fold', 'tablet'] : [id], base = location.href.split('#')[0].split('?')[0], cur = Object.keys(D.KIDS).filter(function (k) { return D.KIDS[k] === A.S.cur; })[0];
    box.innerHTML = list.map(function (k) {
      var d = KINDS[k], s = scaleOf(d), w = Math.round(d[2] / s), h = Math.round(d[3] / s), q = { frame: 1, dp: k, edition: d[4], who: A.S.profiles.length ? cur : 'new', lang: A.S.lang, theme: html.dataset.theme, text: O.text, motion: A.S.motion, go: A.route() };
      return '<figure data-w="' + d[2] + '" data-h="' + d[3] + '" class="' + d[4] + '"><div class="glass"><iframe title="' + esc(d[1]) + '" src="' + esc(base + '?' + Object.keys(q).map(function (n) { return n + '=' + encodeURIComponent(q[n]); }).join('&')) + '" style="width:' + w + 'px;height:' + h + 'px" data-s="' + s + '"></iframe><p>Opening…</p></div><figcaption><b>' + esc(d[1]) + '</b> ' + d[2] + ' × ' + d[3] + (s > 1 ? ', laid out at ' + w + ' and shown ' + s + ' times larger.' : '.') + '<span></span></figcaption></figure>';
    }).join('') + '<div class="off">This page cannot open itself inside a frame here. Save the file and open it from the computer, or make the window the size you want.</div>';
    fit(); clearTimeout(device.t); device.t = setTimeout(function () { if (stage && !box.querySelector('.up')) box.classList.add('no'); }, 15000);
  }
  function fit() {
    var box = sh && sh.querySelector('.stage'); if (!box || !stage) return; var f = $$('figure', box), W = innerWidth - (open && innerWidth > 900 ? 380 : 0) - 32, H = innerHeight - 70, tw = 0, th = 0;
    f.forEach(function (x) { tw += +x.dataset.w + 24; th = Math.max(th, +x.dataset.h); }); var k = Math.min(1, W / tw, H / th); box.style.paddingInlineEnd = open && innerWidth > 900 ? '380px' : '';
    f.forEach(function (x) { var g = x.querySelector('.glass'), i = x.querySelector('iframe'); g.style.width = x.dataset.w * k + 'px'; g.style.height = x.dataset.h * k + 'px'; i.style.transform = 'scale(' + i.dataset.s * k + ')'; x.querySelector('span').textContent = k < .995 ? ' Shown at ' + Math.round(k * 100) + '%.' : ''; x.style.width = Math.max(150, x.dataset.w * k) + 'px'; });
  }
  addEventListener('resize', fit);

  var CSS = ':host{all:initial}*{box-sizing:border-box;font:500 13px/1.4 system-ui,sans-serif;letter-spacing:0}[hidden]{display:none!important}button,input{color:inherit;background:none;border:0;cursor:pointer}button:focus-visible,input:focus-visible{outline:2px solid #2458e6;outline-offset:1px}' +
    '.tab{position:fixed;z-index:2147483001;right:0;top:38%;writing-mode:vertical-rl;padding:12px 5px;border-radius:7px 0 0 7px;background:#26282e;color:#fff;font-size:12px;opacity:.82}.tab:hover,.tab:focus-visible{opacity:1}' +
    '.panel{position:fixed;z-index:2147483002;right:0;top:0;bottom:0;width:360px;max-width:92vw;background:#f7f7f8;color:#1c1d21;box-shadow:-10px 0 40px rgba(0,0,0,.28);display:flex;flex-direction:column}header{display:flex;align-items:center;gap:8px;padding:10px 14px;border-bottom:1px solid #dcdde1}header b{font-weight:700;font-size:15px}header span{flex:1;color:#5d606a;font-size:12px}' +
    '.body{overflow:auto;padding:12px 14px 30px;overscroll-behavior:contain}h4{margin:16px 0 6px;font-weight:700;font-size:12px;color:#494c55}h5{margin:12px 0 3px;font-weight:600;font-size:12px;color:#5d606a}.seg{display:flex;flex-wrap:wrap;gap:5px}.panel button{min-height:32px;padding:5px 10px;border-radius:7px;background:#fff;border:1px solid #d4d5da;text-align:start}.panel button:hover{border-color:#80838d}.panel button.on{background:#26282e;color:#fff;border-color:#26282e}.panel button i{font-style:normal;opacity:.65;font-size:12px}' +
    '.lead{display:grid;gap:5px}.lead button{font-weight:600}.pages section{display:grid}.pages button{border:0;background:none;min-height:28px;padding:3px 8px}.pages button:hover{background:#e8e9ec}input{width:100%;min-height:34px;padding:0 10px;border:1px solid #d4d5da;border-radius:7px;background:#fff;cursor:text}' +
    '.stage{position:fixed;inset:0;z-index:2147483000;background:#d5d6da;display:flex;gap:24px;align-items:flex-start;justify-content:center;padding:16px;overflow:auto}figure{margin:0;flex:none}.glass{position:relative;overflow:hidden;background:#fff;border-radius:22px;box-shadow:0 0 0 1px #9b9da6,0 18px 40px -18px rgba(0,0,0,.45)}.windows .glass{border-radius:8px}iframe{border:0;display:block;transform-origin:0 0}.glass p{position:absolute;inset:auto 0 45%;margin:0;text-align:center;color:#5d606a}.up p{display:none}figcaption{padding:9px 4px;color:#3b3d45}figcaption b{font-weight:700}.off{display:none;position:fixed;inset:auto 16px 16px;padding:12px;background:#fff;border-radius:8px}.no .off{display:block}' +
    '.note{position:fixed;z-index:2147483003;left:50%;bottom:14px;transform:translateX(-50%);max-width:min(460px,92vw);padding:9px 14px;border-radius:8px;background:#26282e;color:#fff}@media print{:host{display:none!important}}';
  D.note = function (t) { if (!sh) return; var n = sh.querySelector('.note'); n.textContent = t; n.hidden = false; clearTimeout(note); note = setTimeout(function () { n.hidden = true; }, 5200); };
  function build() {
    host = document.createElement('div'); host.id = 'design-review'; host.lang = 'en'; host.dir = 'ltr'; sh = host.attachShadow({ mode: 'open' });
    sh.innerHTML = '<style>' + CSS + '</style>' + (D.framed || !O.bar ? '' : '<div class="stage" hidden></div><button class="tab" aria-expanded="false">Design review</button><aside class="panel" aria-label="Design review" hidden></aside>') + '<div class="note" role="status" hidden></div>'; html.appendChild(host);
    if (D.framed || !O.bar) { paint = function () { }; return; }
    sh.querySelector('.tab').onclick = function () { open = true; paint(); fit(); sh.querySelector('[data-f=shut]').focus(); };
    sh.addEventListener('click', function (e) { var b = e.target.closest('[data-f]'); if (b) { act(b.dataset.f, b.dataset.v); fit(); } });
    sh.addEventListener('input', function (e) { var q = e.target.value.toLowerCase(); $$('.pages section', sh).forEach(function (s) { var n = 0; $$('button', s).forEach(function (b) { var ok = b.textContent.toLowerCase().indexOf(q) >= 0; b.hidden = !ok; if (ok) n++; }); s.hidden = !n; }); });
    ['keydown', 'keyup', 'keypress'].forEach(function (k) { host.addEventListener(k, function (e) { if (k === 'keydown' && e.key === 'Escape') { open = false; paint(); fit(); } e.stopPropagation(); }); });
  }

  /* ---------- the design system, drawn with the app's own styles ---------- */
  function tokens(theme) { var was = html.dataset.theme, o = {}; html.dataset.theme = theme; var c = getComputedStyle(html); T.tokens.colour.forEach(function (t) { o[t[0]] = c.getPropertyValue(t[0]).trim(); }); html.dataset.theme = was; return o; }
  var sec = function (id, h, p, body) { return '<section class="ds-s" id="ds-' + id + '"><h2>' + h + '</h2>' + (p ? '<p class="ds-p">' + p + '</p>' : '') + body + '</section>'; }, list = function (a) { return '<ul class="ds-l">' + a.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'; };
  var rows = function (head, a) { return '<div class="ds-t"><table><thead><tr>' + head.map(function (h) { return '<th>' + esc(h) + '</th>'; }).join('') + '</tr></thead><tbody>' + a.map(function (r) { return '<tr>' + r.map(function (c, i) { return i ? '<td>' + esc(c) + '</td>' : '<th>' + esc(c) + '</th>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>'; };
  function colours() {
    return ['light', 'dark'].map(function (t) { var v = tokens(t); return '<div class="ds-c" style="background:' + v['--bg'] + ';color:' + v['--t1'] + '"><h3>' + (t === 'light' ? 'Day' : 'Night') + '</h3><div class="ds-cg">' + T.tokens.colour.map(function (k) { return '<div><i style="background:' + v[k[0]] + '"></i><b>' + esc(k[1]) + '</b><small style="color:' + v['--t2'] + '">' + k[0] + '<br>' + esc(v[k[0]]) + '</small></div>'; }).join('') + '</div></div>'; }).join('');
  }
  function parts() {
    var L = A.L, pid = A.P() ? A.P().id : 'kid2', C = window.C, ic = ['path', 'rooms', 'book', 'gear', 'check', 'next', 'lock', 'print', 'mic', 'globe', 'star', 'hand', 'target'].map(function (n) { return '<span>' + A.icon(n, 24) + '</span>'; }).join('');
    var one = function (h, x, why) { return '<div class="ds-one"><h3>' + h + '</h3><div class="ds-x">' + x + '</div>' + (why ? '<p>' + why + '</p>' : '') + '</div>'; }, ch = '';
    try { ch = Chart.journey(A.P() || A.profile('kid2')); } catch (e) { }
    return one('Buttons', '<button class="btn pri">Start</button> <button class="btn sec">Print</button> <button class="btn ghost">Not now</button>', 'One filled button on a page. The rest are quieter.') +
      one('Choices', '<div class="segs"><button class="seg on">Day</button><button class="seg">Night</button><button class="seg">Follows the sun</button></div>', 'What is chosen is tinted and outlined, never by colour alone.') +
      one('A card', '<div class="card"><h3>Your family’s data</h3><p>Everything stays on this device.</p></div>', 'Only where something is held together. Lists use a thin line instead.') +
      one('A row', '<div class="lst"><div class="li">' + A.icon('book', 22) + '<span class="grow"><b>My workbook</b><small>Every lesson has pages to write on</small></span>' + A.icon('next', 18) + '</div></div>') +
      one('Icons', '<div class="ds-ic">' + ic + '</div>', 'One drawn set, one line weight. Icons label an action; they never stand in for a picture of the subject.') +
      one('Pictures of things', '<div class="ds-ic big">' + ['key', 'apple', 'book', 'plant', 'masjid'].map(function (n) { return '<span>' + A.art(n, 72) + '</span>'; }).join('') + '</div>', 'Photographs cut out on their own shadow.') +
      (ch ? one('Progress', ch, 'A doorway that fills with light: remembered, fading, learned.') : '');
  }
  function photos() {
    var room = Object.keys(window.C.rooms).map(function (r) { return '<figure><img src="' + A.asset('img/rooms/' + r + '-s.webp') + '" alt="" decoding="sync"><figcaption>' + esc(window.C.rooms[r].name[0]) + ' <small>' + esc(window.C.rooms[r].hue) + '</small></figcaption></figure>'; }).join('');
    var look = ['pomegranate', 'startile', 'moon', 'idrisi', 'honeycomb', 'circuit'].map(function (n) { return '<figure><img src="' + A.asset('img/look/' + n + '.webp') + '" alt="" decoding="sync"></figure>'; }).join('');
    return '<h3>The rooms, and the colour each one carries</h3><div class="ds-ph">' + room + '</div><h3>Things to look at closely</h3><div class="ds-ph">' + look + '</div>';
  }
  var DS = '.ds{max-width:1120px;margin:0 auto;padding:28px 20px 120px;user-select:text;-webkit-user-select:text}.ds h1{font-size:34px;line-height:1.15}.ds-ar{font:400 30px/1.7 Amiri;color:var(--gold2);text-align:left}.ds h2{font-size:25px;margin:0 0 6px}.ds h3{font-size:17px;margin:18px 0 8px}.ds-p{color:var(--t2);font-size:16.5px;line-height:1.55;max-width:70ch;margin:8px 0 0}.ds-s{padding:34px 0 0;margin-top:34px;border-top:1px solid var(--line2)}.ds-l{margin:8px 0 0;padding-inline-start:20px;display:grid;gap:7px;line-height:1.5;font-weight:500;max-width:76ch}' +
    '.ds-nav{display:flex;flex-wrap:wrap;gap:6px 16px;margin-top:18px}.ds-nav button{color:var(--accent);font-weight:700;min-height:40px}.ds-2{display:grid;gap:0 40px}.ds-t{overflow-x:auto;margin-top:10px}.ds table{border-collapse:collapse;width:100%;font-size:14.5px;line-height:1.45}.ds th,.ds td{text-align:start;vertical-align:top;padding:9px 14px 9px 0;border-bottom:1px solid var(--line);font-weight:500}.ds th{font-weight:700}.ds thead th{color:var(--t2);font-size:13.5px}' +
    '.ds-c{border-radius:18px;padding:4px 20px 20px;margin-top:14px;box-shadow:0 0 0 1px var(--line2)}.ds-cg{display:grid;grid-template-columns:repeat(auto-fill,minmax(132px,1fr));gap:16px 12px}.ds-cg i{display:block;height:52px;border-radius:11px;box-shadow:inset 0 0 0 1px rgba(128,128,128,.35)}.ds-cg b{display:block;font-size:14px;margin-top:7px}.ds-cg small{font-size:12px;line-height:1.4;display:block;font-weight:500;overflow-wrap:anywhere}' +
    '.ds-f{padding:14px 0;border-bottom:1px solid var(--line)}.ds-f small{color:var(--t2);font-weight:500}.ds-m{display:flex;flex-wrap:wrap;gap:18px;align-items:flex-end;margin-top:12px}.ds-m div{font-size:13px;color:var(--t2)}.ds-m i{display:block;background:var(--accent);margin-bottom:6px}.ds-m .r i{width:74px;height:54px;background:var(--s3);border:1px solid var(--line2)}' +
    '.ds-one{padding:6px 0 16px}.ds-one>p{color:var(--t2);font-size:14.5px;font-weight:500;margin-top:8px;max-width:64ch}.ds-x{max-width:640px}.ds-ic{display:flex;flex-wrap:wrap;gap:16px;align-items:center}.ds-ph{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:14px}.ds-ph figure{margin:0}.ds-ph img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:14px;display:block}.ds-ph figcaption{font-size:14px;margin-top:6px}.ds-ph small{color:var(--t2);font-weight:500}' +
    '.ds-go{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:0 28px}.ds-go button{text-align:start;min-height:40px;border-bottom:1px solid var(--line);color:var(--accent);font-weight:700;font-size:15px}.ds-door{height:min(60vh,520px);border-radius:20px;overflow:hidden;background:#1c0d06 url(' + D.file('img/door/leaves-s.webp') + ') 50% 30%/cover;margin-top:14px}@media(min-width:860px){.ds-2{grid-template-columns:1fr 1fr}.ds-door{background-position:50% 26%}}';
  A.V.design = function (args) {
    var t = T.tokens, G = T.about, pages = '<div>' + T.screens.map(function (g) { return '<h3>' + esc(g[0]) + '</h3><div class="ds-go">' + g[1].map(function (p) { return '<button data-ds="' + esc(p[2] + '|' + p[0]) + '">' + esc(p[1]) + '</button>'; }).join('') + '</div>'; }).join('') + '</div>';
    var h = '<style>' + DS + '</style><div class="ds" lang="en" dir="ltr"><h1>Miftāḥ</h1><p class="ds-ar" dir="rtl" lang="ar">مِفْتَاح</p><p class="ds-p">' + esc(G.what) + '</p><p class="ds-p">' + esc(G.idea) + '</p><nav class="ds-nav">' + [['idea', 'The idea'], ['keep', 'What must stay'], ['ask', 'How to review'], ['ages', 'Ages'], ['colour', 'Colour'], ['type', 'Type'], ['space', 'Space and corners'], ['parts', 'Parts'], ['photos', 'Pictures'], ['layout', 'Layout'], ['motion', 'Movement'], ['code', 'Style sheets'], ['pages', 'Every page'], ['limits', 'What a browser can’t show']].map(function (x) { return '<button data-to="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</nav><div class="ds-door" role="img" aria-label="The carved doors"></div>' +
      sec('idea', 'The idea', '', list(G.feel)) + sec('keep', 'What must stay', 'These come from the faith, the children’s safety, or a decision the family who owns Miftāḥ has made. A suggestion that breaks one cannot be used.', '<div class="ds-2">' + T.keep.map(function (k) { return '<div><h3>' + esc(k[0]) + '</h3>' + list(k[1]) + '</div>'; }).join('') + '</div>') + sec('ask', 'How to review', '', list(T.ask)) +
      sec('ages', 'One app, five ages', 'Age changes how a page looks. How far a child has got in a subject changes what is on it.', rows(['Stage', 'Ages', 'What they see', 'Smallest touch', 'A day'], T.ages.map(function (x) { return x.slice(0, 5); }))) +
      sec('colour', 'Colour', 'Read from the style sheet as you look. Each subject also has a colour of its own, used for its marker, its book’s spine and its charts, never for a whole page.', colours() + '<h3>Subject colours</h3>' + rows(['Name', 'By day', 'By night'], t.hues)) +
      sec('type', 'Type', 'Three families, all inside the app. Arabic has its own type, not a fallback.', '<div class="ds-f"><small>Quicksand: names, headings, lessons in English</small><p style="font:700 34px/1.2 Quicksand">Subtracting in columns</p><p style="font:500 17px/1.55 Quicksand">Subtract the ones first. If the top digit is too small, exchange a ten.</p></div><div class="ds-f" dir="rtl" lang="ar" style="font-family:\'Plex Arabic\'"><small dir="ltr" style="display:block;text-align:left;font-family:Quicksand">Plex Arabic: the Arabic interface</small><p style="font:700 32px/1.5 \'Plex Arabic\'">الطرح في أعمدة</p><p style="font:400 17px/1.8 \'Plex Arabic\'">' + esc(t.arabic) + '</p></div><div class="ds-f"><small>Amiri: Arabic being learned, with its vowel marks. Amiri Quran: the Qurʾān only</small><p dir="rtl" lang="ar" style="font:400 40px/1.9 Amiri;text-align:right">كِتَابٌ · قَلَمٌ · بَيْتٌ</p></div><h3>Sizes in use</h3><p class="ds-p">' + esc(t.sizes) + '</p>') +
      sec('space', 'Space and corners', '', '<div class="ds-m">' + t.space.map(function (s) { return '<div><i style="width:' + s[1] + ';height:' + s[1] + '"></i>' + s[0] + '<br>' + s[1] + '</div>'; }).join('') + '</div><div class="ds-m">' + t.radii.map(function (s) { return '<div class="r"><i style="border-radius:' + s[1] + '"></i>' + s[0] + '<br>' + s[1] + '</div>'; }).join('') + '</div>') +
      sec('parts', 'Parts', 'The real ones, at the present learner’s size.', parts()) + sec('photos', 'Pictures', '', photos()) + sec('layout', 'Layout', 'Sizes are in the page’s own pixels.', rows(['Shape', 'Width', 'What changes'], T.layout) + '<h3>Larger text</h3><p class="ds-p">Android lets people double the size of text. Every size grows with it; drawings and printed paper keep theirs. Try 160% and 200% in the review panel.</p>') +
      sec('motion', 'Movement', '', rows(['What', 'How long', 'Why'], T.motion)) + sec('code', 'Style sheets', 'Later files have the last word. The names here help a suggestion reach the right place.', rows(['File', 'What it holds'], T.files)) + sec('pages', 'Every page', 'Each opens for the learner it suits.', pages) + sec('limits', 'What a browser can’t show', 'The app does these. Their absence here is not a fault.', rows(['What', 'Where it lives'], T.cannot.map(function (x) { return [x[0], { both: 'Both apps', Android: 'Android app', Windows: 'Windows app' }[x[1]] || 'This file only']; }))) + '</div>';
    return { bare: true, html: h, mount: function (v) {
      var to = function (id) { var s = v.querySelector('#ds-' + id); if (s) s.scrollIntoView(); }; $$('[data-to]', v).forEach(function (b) { b.onclick = function () { to(b.dataset.to); }; }); if (args && args[0]) setTimeout(function () { to(args[0]); }, 60);
      $$('[data-ds]', v).forEach(function (b) { b.onclick = function () { act2(b.dataset.ds); }; });
    } };
  };
  function act2(v) { var x = v.split('|'); if (x[0] && (x[0] !== O.who || D.KIDS[x[0]] !== A.S.cur)) who(x[0], x[1]); else go(x[1]); }

  window.SPEECH = null;   /* the recorded words are not in this file: the browser's own voice speaks */
  if (O.who === 'new' && !A.S.profiles.length) { A.S.lang = O.lang; A.S.theme = O.theme; A.S.motion = O.motion; if (O.lang !== 'en' || O.theme !== html.dataset.theme) { A.applyTheme(); A.rerender(); } }
  if (/^#?\/?home$/.test(D.first || '') && A.route() === 'who') go('home');   /* the app opens on "Who is learning?"; a link that asks for one child's home gets it */
  build(); A.applyTheme(); if (/^design/.test(A.route())) A.rerender(); settle(0); if (D.framed) tell();
  if (D.edition !== 'windows' && /^desk\//.test(A.route())) A.go('home');
  window.MiftahReview = { go: go, who: who, lang: function (v) { set('lang', v); }, theme: function (v) { set('theme', v); }, text: function (v) { set('text', v); }, motion: function (v) { set('motion', v); }, edition: function (v) { set('edition', v); }, device: function (id) { device(id); paint(); }, door: door, screens: T.screens, devices: T.devices, design: T };
})();
