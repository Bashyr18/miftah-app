/* The door. One real pair of doors: Cairo, about 1325, rosewood and carved ivory (credits in tools/door_prep.py and the family's sources page).
   It stands closed on the first screen, ajar on the home page with the light of the next room behind it, and swings open on the way in.
   The same drawing does all three, so what was tapped is what opens, and the page being entered is what is seen between the leaves.
   Door.play(hue, full, {route, sound, done, from})   the way in; a tap skips it
   Door.still(host, {hue, open, live})                a door standing in the page; returns {off, set}
   No picture card, no motion or an older device: the two leaves turn as plain pictures instead, or the page simply changes. */
(function () {
  'use strict';
  var A = window.A, Door = window.Door = {};
  var GLOW = { gold: [1, .80, .50], emerald: [.60, .95, .74], rose: [1, .70, .74], teal: [.56, .93, .94], sapphire: [.62, .80, 1], violet: [.80, .72, 1], amber: [1, .72, .42] };
  /* what is behind the door is the light outside at this hour: first light, day, the low sun before Maghrib, a lamp at night.
     [hour, colour of the light in the gap, colour and strength of the light on the carving, light in the wood] */
  var OUT = [[0, [1, .66, .32], [1, .74, .46], .72, .045], [4.6, [.72, .74, 1], [.84, .84, 1], .85, .06], [6.2, [1, .76, .66], [1, .86, .80], 1.5, .11], [8.5, [1, .95, .84], [1, .965, .90], 2.6, .21], [12.5, [1, .985, .94], [1, .975, .93], 2.85, .24], [15.5, [1, .90, .68], [1, .93, .80], 2.6, .21], [17.4, [1, .62, .30], [1, .78, .52], 1.55, .10], [18.8, [.80, .58, .86], [1, .76, .60], .95, .06], [20.5, [1, .66, .32], [1, .74, .46], .72, .045], [24, [1, .66, .32], [1, .74, .46], .72, .045]];
  function outside() {
    var d = A.now ? A.now() : new Date(), h = d.getHours() + d.getMinutes() / 60, i = 1; while (OUT[i][0] < h) i++;
    var a = OUT[i - 1], b = OUT[i], x = (h - a[0]) / (b[0] - a[0]), m = function (p, q) { return p + (q - p) * x; }, m3 = function (n) { return a[n].map(function (v, j) { return m(v, b[n][j]); }); };
    return { c: m3(1), on: m3(2), key: m(a[3], b[3]), amb: m(a[4], b[4]) };
  }
  Door.outside = outside;
  function glow(hue) { var g = GLOW[hue] || GLOW.gold, o = outside().c; return g.map(function (v, i) { return v * .38 + o[i] * .62; }); }
  var TALL = 2.207, SEAM = .5028, STAR = .441;            /* height over width; where the leaves meet; the upper star */
  var cv = null, gl = null, pr = null, dust = null, img = null, dead = false, waiting = [], loading = false, playing = false;
  function url(s) { return A.asset('img/door/leaves' + (s ? '-s' : '') + '.webp'); }
  Door.url = url;

  var VS = 'attribute vec2 p;varying vec2 v;varying vec3 w;uniform mat4 m;uniform vec4 l;uniform vec3 g;' +
    'void main(){v=p;float s=p.x*g.x;float x=l.x+l.y*s*l.z;w=vec3(x,(p.y-.5)*g.y,-s*l.w);gl_Position=m*vec4(w,1.);}';
  var FS = 'precision highp float;varying vec2 v;varying vec3 w;uniform sampler2D t;uniform vec4 l;uniform vec3 g;uniform vec2 px;uniform vec3 key;uniform vec3 eye;uniform vec3 glow;uniform vec3 on;uniform vec4 k;uniform vec4 vp;uniform float vg;' +
    'float L(vec2 q){return dot(texture2D(t,q).rgb,vec3(.34,.5,.16));}' +
    'void main(){vec2 q=vec2(g.z+l.y*v.x*g.x,1.-v.y);vec3 c=texture2D(t,q).rgb;float h0=L(q),dx=L(q+vec2(px.x,0.))-L(q-vec2(px.x,0.)),dy=L(q+vec2(0.,px.y))-L(q-vec2(0.,px.y));' +
    'vec3 T=vec3(l.z,0.,-l.w*l.y),N=vec3(l.w*l.y,0.,l.z);vec3 n=normalize(N*1.-T*dx*2.4+vec3(0.,1.,0.)*dy*2.4);' +
    'float sat=max(c.r,max(c.g,c.b))-min(c.r,min(c.g,c.b)),iv=smoothstep(.45,.75,h0)*(1.-smoothstep(.30,.52,sat));' +
    'vec3 al=pow(c,vec3(2.1));vec3 d=key-w;float r=length(d);d/=r;float df=max(dot(n,d),0.),at=1./(1.+r*r*.85);vec3 e=normalize(eye-w),h=normalize(e+d);' +
    'float sp=pow(max(dot(n,h),0.),mix(26.,58.,iv))*mix(.16,.55,iv);' +
    'vec3 o=al*(k.x+df*at*k.y)*on+on*vec3(1.,.97,.91)*sp*at*k.y*.42;' +
    /* the light of the room: along the seam while closed, over the faces as they turn into it */
    'float s=v.x;float sm=exp(-(1.-s)*(1.-s)*90.)*k.z;o+=glow*al*sm*2.6+glow*sm*.05;o+=glow*al*l.w*k.w*(.35+.9*s)*(.55+.45*max(dot(n,normalize(vec3(-l.y*.4,.2,-.2))),0.));' +
    'o*=1.-.42*l.w*(1.-s);vec2 q2=(gl_FragCoord.xy-vp.xy)/vp.zw-vec2(.5,.56);o*=1.-vg*smoothstep(.12,.78,length(q2*vec2(1.05,.95)));o=o/(o+vec3(.62))*1.62;gl_FragColor=vec4(pow(max(o,0.),vec3(.476)),1.);}';
  var LV = 'attribute vec2 p;varying vec2 v;void main(){v=p*2.-1.;gl_Position=vec4(v,0.,1.);}';
  /* the light standing in the opening: it hides the page until the leaves part, then thins to nothing */
  var LF = 'precision highp float;varying vec2 v;uniform vec3 glow;uniform vec4 k;void main(){vec2 q=vec2(v.x*k.z,v.y-.1);float r=length(q);float b=exp(-r*r*1.5);vec3 c=mix(glow*glow*.42,mix(glow,vec3(1.,.985,.95),.74),b);c=mix(vec3(1.,.992,.975),c,smoothstep(.15,.95,k.x));float a=k.x*mix(1.,.72+.28*b,1.-k.x);gl_FragColor=vec4(c*a,a);}';
  var DV = 'attribute vec4 p;uniform mat4 m;uniform vec4 k;varying float a;void main(){float z=p.z-k.x*.05*p.w;vec3 q=vec3(p.x+sin(k.x*.6*p.w+p.y*9.)*.05,p.y+sin(k.x*.4+p.w*20.)*.03+k.x*.012,z);gl_Position=m*vec4(q,1.);a=smoothstep(.02,.4,gl_Position.w)*(.35+.65*p.w);gl_PointSize=clamp(k.y*(.0022+.0034*p.w)/max(gl_Position.w,.12),1.,k.y*.018);}';
  var DF = 'precision highp float;varying float a;uniform vec3 glow;uniform vec4 k;void main(){float r=length(gl_PointCoord-.5)*2.;float f=max(0.,1.-r);f=f*f*a*k.z;gl_FragColor=vec4(mix(glow,vec3(1.),.45)*f,0.);}';

  /* getting the door ready never holds the page: the drawing program is made by the picture card while the page goes on, the photograph is unpacked
     away from the page's own thread, and each step waits for a quiet moment. Until it is ready the plain photograph stands in its place. */
  var idle = window.requestIdleCallback ? function (f) { requestIdleCallback(f, { timeout: 700 }); } : function (f) { setTimeout(f, 40); };
  var ready = false;
  function fail(e) { Door.why = String(e && e.message || e); gl = null; pr = null; dead = true; ready = false; tell(); }
  function tell() { loading = false; waiting.splice(0).forEach(function (f) { f(); }); }
  function begin(vs, fs) {
    var P = gl.createProgram(), ss = [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]].map(function (x) { var s = gl.createShader(x[0]); gl.shaderSource(s, x[1]); gl.compileShader(s); gl.attachShader(P, s); return s; });
    gl.bindAttribLocation(P, 0, 'p'); gl.linkProgram(P); return { p: P, ss: ss, u: {} };
  }
  function finish(o) {
    var P = o.p; if (!gl.getProgramParameter(P, gl.LINK_STATUS)) throw new Error(gl.getShaderInfoLog(o.ss[1]) || gl.getShaderInfoLog(o.ss[0]) || 'link');
    var n = gl.getProgramParameter(P, gl.ACTIVE_UNIFORMS); for (var i = 0; i < n; i++) { var a = gl.getActiveUniform(P, i); o.u[a.name] = gl.getUniformLocation(P, a.name); }
  }
  function setup() {
    var two = true, par, tries = 0;
    try {
      cv = document.createElement('canvas'); cv.width = cv.height = 4;
      var want = { alpha: true, premultipliedAlpha: true, antialias: true, preserveDrawingBuffer: true }; gl = cv.getContext('webgl2', want); if (!gl) { two = false; gl = cv.getContext('webgl', want); }
      if (!gl || !gl.createProgram || typeof gl.getParameter(gl.MAX_TEXTURE_SIZE) !== 'number') throw new Error('no picture card');
      cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); gl = null; pr = null; dead = true; ready = false; });
      par = gl.getExtension('KHR_parallel_shader_compile'); pr = { d: begin(VS, FS), l: begin(LV, LF), m: begin(DV, DF) };
    } catch (e) { fail(e); return; }
    var max = gl.getParameter(gl.MAX_TEXTURE_SIZE), f = Math.min(1, max / img.naturalHeight), w = Math.floor(img.naturalWidth * f), h = Math.floor(img.naturalHeight * f);
    function small() { if (f === 1) return img; var c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(img, 0, 0, w, h); return c; }
    var src = window.createImageBitmap ? createImageBitmap(img, f < 1 ? { resizeWidth: w, resizeHeight: h } : {}).catch(small) : Promise.resolve().then(small);
    src.then(function (pic) { idle(function () {
      try {
        if (!gl) return tell();
        var t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, pic); if (pic.close) pic.close();
        [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, two ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]].forEach(function (x) { gl.texParameteri(gl.TEXTURE_2D, x[0], x[1]); });
        if (two) gl.generateMipmap(gl.TEXTURE_2D); pr.size = [w, h];
        pr.q = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, pr.q); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
        dust = []; var r = 7; var rnd = function () { r = (r * 16807) % 2147483647; return r / 2147483647; }; for (var i = 0; i < 90; i++) dust.push((rnd() - .5) * .9, (rnd() - .5) * 2, -.5 + rnd() * 1.1, rnd());
        pr.dn = 90; pr.dq = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, pr.dq); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(dust), gl.STATIC_DRAW);
        gl.enableVertexAttribArray(0); gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND);
      } catch (e) { fail(e); return; }
      (function wait() {
        if (!gl) return tell();
        if (par && tries++ < 120 && ![pr.d, pr.l, pr.m].every(function (o) { return gl.getProgramParameter(o.p, par.COMPLETION_STATUS_KHR); })) { setTimeout(wait, 25); return; }
        try { [pr.d, pr.l, pr.m].forEach(finish); ready = true; tell(); } catch (e) { fail(e); }
      })();
    }); }, fail);
  }
  Door.prepare = function (then) {
    if (then) { if (ready || dead) { then(); return; } waiting.push(then); } if (ready || dead || loading) return; loading = true;
    var im = new Image(), ok = function () { img = im; idle(setup); }; im.src = url();
    if (im.decode) im.decode().then(ok, function () { dead = true; tell(); }); else { im.onload = ok; im.onerror = function () { dead = true; tell(); }; }
  };
  Door.ready = function () { return ready; };

  /* where to stand: the door always fills the view. A phone is the shape of the pair itself; a wide window looks into the star. */
  function view(W, H, walk) {
    var a = W / H, vw = Math.min(1, TALL * a) * .985, vh = vw / a, far = 1.12 * Math.max(vw, vh), y = vh > 1.5 ? 0 : Math.max(-1, Math.min(STAR, TALL / 2 - vh / 2)), z = far + (.16 - far) * walk, f = far / (vh / 2);
    var n = .02, m = new Float32Array([f / a, 0, 0, 0, 0, f, 0, 0, 0, 0, -1.01, -1, 0, -y * f, 1.01 * z - 2 * n, z]);
    return { m: m, eye: [0, y, z], vh: vh, vw: vw, y: y };
  }
  /* s: {w, h in real pixels, x, y, open 0 to 1, walk 0 to 1, lamp [x, y, z] in half views, key, amb, seam, room, haze, dust, t, hue} */
  function draw(s) {
    var V = view(s.w, s.h, s.walk || 0), G = s.glow || glow(s.hue), th = (s.open || 0) * 1.82, st = Math.sin(th), ct = Math.cos(th);
    gl.viewport(s.x || 0, s.y || 0, s.w, s.h); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.bindBuffer(gl.ARRAY_BUFFER, pr.q); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    if (s.haze > .002) { gl.useProgram(pr.l.p); gl.uniform3fv(pr.l.u.glow, G); gl.uniform4f(pr.l.u.k, s.haze, 0, s.w / s.h, 0); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
    var u = pr.d.u; gl.useProgram(pr.d.p); gl.uniformMatrix4fv(u.m, false, V.m); gl.uniform2f(u.px, 1.1 / pr.size[0], 1.1 / pr.size[1]);
    gl.uniform3f(u.key, s.lamp[0] * V.vw, V.y + s.lamp[1] * V.vh * .5, s.lamp[2]); gl.uniform3fv(u.eye, V.eye); gl.uniform3fv(u.glow, G); gl.uniform3fv(u.on, s.on || [1, .955, .88]); gl.uniform4f(u.k, s.amb, s.key, s.seam, s.room); gl.uniform4f(u.vp, s.x || 0, s.y || 0, s.w, s.h); gl.uniform1f(u.vg, s.dim || 0);
    [[-.5, 1, SEAM, 0], [.5, -1, 1 - SEAM, 1]].forEach(function (f) { gl.uniform4f(u.l, f[0], f[1], ct, st); gl.uniform3f(u.g, f[2], TALL, f[3]); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); });
    if (s.dust > .01) { gl.blendFunc(gl.ONE, gl.ONE); gl.bindBuffer(gl.ARRAY_BUFFER, pr.dq); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0); gl.useProgram(pr.m.p); gl.uniformMatrix4fv(pr.m.u.m, false, V.m); gl.uniform4f(pr.m.u.k, s.t || 0, s.h, s.dust, 0); gl.uniform3fv(pr.m.u.glow, G); gl.drawArrays(gl.POINTS, 0, pr.dn); }
  }
  function rest(hue, open) { var o = outside(); return { hue: hue, glow: glow(hue), on: o.on, open: open, walk: 0, lamp: [-.42, .62, .62], key: o.key, amb: o.amb, seam: open > 0 ? 1.15 : .28, room: 1.5, haze: 1, dust: open > 0 ? .35 : 0, t: 0 }; }
  function dpr(w, h) { return Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(2.1e6 / (w * h))); }

  /* ---------- a door standing in the page ---------- */
  var met = false;
  Door.still = function (host, o) {
    var c = document.createElement('canvas'), g = null, off = false, st = rest(o.hue || 'gold', o.open || 0), ro = null, raf = 0; c.className = 'door-c'; c.setAttribute('aria-hidden', 'true');
    host.classList.add('door-h'); host.insertBefore(c, host.firstChild); host.style.backgroundImage = 'url("' + url(true) + '")';
    function paint() {
      raf = 0; if (off || playing || !ready || !gl) return; var w = host.clientWidth, h = host.clientHeight; if (!w || !h) return; var k = dpr(w, h); st.w = Math.round(w * k); st.h = Math.round(h * k); st.x = st.y = 0;
      if (cv.width !== st.w || cv.height !== st.h) { cv.width = st.w; cv.height = st.h; } gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); draw(st); if (c.width !== st.w || c.height !== st.h) { c.width = st.w; c.height = st.h; }
      g = g || c.getContext('2d'); if (!g) return; g.clearRect(0, 0, st.w, st.h); g.drawImage(cv, 0, 0); host.classList.add('on');
    }
    function ask() { if (!raf) raf = requestAnimationFrame(paint); }
    /* the light follows the hand or the pointer, and otherwise stands still */
    function move(e) { var r = host.getBoundingClientRect(); st.lamp[0] = ((e.clientX - r.left) / r.width - .5) * 1.5; st.lamp[1] = -((e.clientY - r.top) / r.height - .5) * 1.7; ask(); }
    Door.prepare(function () {
      if (off || !ready) return; paint(); if (window.ResizeObserver) { ro = new ResizeObserver(ask); ro.observe(host); }
      if (!A.reduced() && o.live !== false) {
        host.addEventListener('pointermove', move, { passive: true });
        /* the first time a door is met, a lamp is carried once across the carving and the leaves settle; after that it simply stands there */
        if (met) return; met = true; var t0 = 0, to = st.open, D = 900; (function step(t) { if (off || playing) return; t0 = t0 || t; var x = Math.min(1, (t - t0) / D), e = 1 - Math.pow(1 - x, 3); st.lamp[0] = .55 - e * .97; st.lamp[1] = .1 + e * .52; st.open = to * e; paint(); if (x < 1) requestAnimationFrame(step); })(performance.now());
      }
    });
    return host.__door = { off: function () { off = true; if (ro) ro.disconnect(); host.removeEventListener('pointermove', move); }, set: function (k) { Object.assign(st, k); if (k.hue && !k.glow) st.glow = glow(k.hue); ask(); }, state: function () { return st; } };
  };

  /* the door under the finger is the one that opens */
  var tap = null; document.addEventListener('click', function (e) { var h = e.target.closest && e.target.closest('[data-door]'); tap = h ? { el: h.querySelector('.door-h'), t: Date.now() } : null; }, true);
  function under() { if (!tap || !tap.el || Date.now() - tap.t > 900 || !tap.el.isConnected || !tap.el.classList.contains('on')) return null; var r = tap.el.getBoundingClientRect(); return r.width > 40 && r.bottom > 40 && r.top < window.innerHeight - 40 ? { r: r, s: tap.el.__door.state() } : null; }

  /* ---------- the way in ---------- */
  var ease = function (x) { return x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x); }, out3 = function (x) { x = Math.max(0, Math.min(1, x)); return 1 - Math.pow(1 - x, 3); }, mix = function (a, b, x) { return a + (b - a) * x; };
  /* a leaf of rosewood takes a moment to get going, and a moment to stop */
  var heavy = function (x) { x = Math.max(0, Math.min(1, x)); return x < .4 ? 2.6 * x * x * (1 - x * .25) / 1 * .97 : 1 - Math.pow((1 - x) / .6, 2.4) * (1 - 2.6 * .16 * .9 * .97); };
  Door.play = function (hue, full, hooks) {
    if (A.reduced() || playing) return false; if (dead && img) return plain(hooks); if (!ready) { Door.prepare(); return false; }   /* never a wait for the door itself */
    var d = document.createElement('div'), W = window.innerWidth, H = window.innerHeight, k = dpr(W, H), at = under(), from = at && at.r, s = rest(hue, at ? at.s.open : 0), open0 = s.open, L0 = at ? at.s.lamp.slice() : [.5, .1, .62], over = false, routed = false, free = false, t0 = 0, held = 0;
    d.className = 'dr'; d.appendChild(cv); cv.className = 'dr-c'; cv.width = Math.round(W * k); cv.height = Math.round(H * k); document.body.appendChild(d); playing = true;
    var FW = cv.width, FH = cv.height, IN = from ? (full ? 240 : 150) : full ? 220 : 110, HOLD = full ? 60 : 0, SW = full ? 760 : 420, seen = hooks.sound || function () { };
    function go() { if (!routed) { routed = true; hooks.route(); } }
    function end() { if (over) return; over = true; go(); playing = false; cv.className = ''; if (d.parentNode) d.remove(); if (hooks.done) hooks.done(); }
    d.onclick = end; var guard = setTimeout(end, 5000); void guard;
    function frame(now) {
      if (over) return; if (!gl) { end(); return; } t0 = t0 || now; var t = now - t0; s.t = t / 1000;
      var a = out3(t / IN), x = 0, y = 0, w = FW, h = FH;
      if (from && a < 1) { x = Math.round(mix(from.left * k, 0, a)); w = Math.round(mix(from.width * k, FW, a)); h = Math.round(mix(from.height * k, FH, a)); y = Math.round(mix(FH - (from.top + from.height) * k, 0, a)); }
      gl.enable(gl.SCISSOR_TEST); gl.scissor(0, 0, FW, FH); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.scissor(x, y, w, h);
      if (!from) d.style.opacity = a;
      /* the page changes behind the closed leaves; the swing waits until it has been drawn */
      if (a >= 1 && !routed) { go(); seen('latch'); held = 0; requestAnimationFrame(function () { requestAnimationFrame(function (n) { held = n; }); }); }
      var b = held ? (now - held - HOLD) / SW : 0, sw = b <= 0 ? 0 : heavy(b * 1.06), wk = ease((b - .26) / .74), lit = held ? ease((now - held) / Math.max(120, HOLD)) : 0;
      s.x = x; s.y = y; s.w = w; s.h = h; s.lamp = [mix(L0[0], -.42, a), mix(L0[1], .62, a), mix(.62, .9, wk)]; s.open = mix(open0, 1, sw); s.walk = wk * .93; s.seam = mix(open0 ? 1.15 : .28, 1.7, lit) * (1 - .6 * sw); s.room = 1.5 + .5 * sw; s.dim = .62 * (1 - .5 * sw); s.haze = 1 - ease((b - .18) / .46); s.dust = .35 * lit * (1 - ease((b - .55) / .4));
      draw(s); gl.disable(gl.SCISSOR_TEST); if (b > .7) d.style.opacity = 1 - ease((b - .7) / .3); if (b > .3 && !free) { free = true; d.style.pointerEvents = 'none'; }   /* the page behind can be used as soon as it can be seen */
      if (b >= 1) { clearTimeout(guard); end(); return; } requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame); return true;
  };
  /* two pictures on hinges, for a device that cannot draw the real thing */
  function plain(hooks) {
    var d = document.createElement('div'), over = false; d.className = 'dr dr-plain'; d.innerHTML = '<i style="background-image:url(' + url() + ')"></i><i style="background-image:url(' + url() + ')"></i>'; document.body.appendChild(d); playing = true;
    function end() { if (over) return; over = true; playing = false; hooks.done && hooks.done(); d.remove(); }
    d.onclick = end; if (d.animate) d.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 160 }); setTimeout(function () { hooks.route(); if (hooks.sound) hooks.sound('latch'); d.classList.add('go'); setTimeout(end, 480); }, 120); return true;
  }
  Door.busy = function () { return playing; };
})();
