/* Pictures that move under the child's hand. Each scene is one function of a slider position, so a child can stop anywhere between
   two moments, go back, and see what changed. Drawn here, nothing downloaded: a printed plate, the same by day and by night.
   No faces and no people. The slider is an ordinary range control, so a keyboard, a switch or a screen reader can use it. */
(function () {
  'use strict';
  var A = window.A, L = A.L, esc = A.esc, D2R = Math.PI / 180;
  var Scene = window.Scene = {}, bank = Object.create(null);
  var K = Scene.K = { ink: '#24434b', paper: '#f8f0dd', sea: '#a9d0da', deep: '#4f93ad', land: '#e4cf9c', grass: '#8fae62', leaf: '#5f8f3e', earth: '#8c6544', soil: '#6b4a33', sky: '#cfe7ee', night: '#16303d', sun: '#f4b942', gold: '#c8963c', red: '#c4513a', clay: '#c9825a', stone: '#9a9c98', white: '#fffdf6', blue: '#3f7fb0', wood: '#c49a63', steel: '#b9c4c7', violet: '#7d6bb0' };
  var r1 = function (v) { return Math.round(v * 10) / 10; };
  function st(s, w, x) { return s === 0 ? '' : ' stroke="' + (s || K.ink) + '" stroke-width="' + (w || 2) + '" stroke-linejoin="round" stroke-linecap="round"' + (x || ''); }
  /* What things are made of. A shape given a colour is lit from the upper left, edged in a deeper tone of itself and rests on a soft shadow,
     so every picture reads as solid things under one lamp and not as outlined drawings. The colour is the only thing a scene has to say:
     the light is worked out from it, and named in the fill itself (url(#mp-c9825a)), so a picture carries what it needs wherever it is
     shown, printed or folded into a page. Scene.dress() adds those definitions once the picture is drawn. */
  var hx = function (c) { return /^#[0-9a-f]{6}$/i.test(c) ? c.slice(1).toLowerCase() : /^#[0-9a-f]{3}$/i.test(c) ? c.slice(1).replace(/./g, '$&$&').toLowerCase() : ''; };
  var lum = function (h) { return (parseInt(h.substr(0, 2), 16) * .3 + parseInt(h.substr(2, 2), 16) * .59 + parseInt(h.substr(4, 2), 16) * .11) / 255; };
  function mat(f, kind) { var h = f && hx(f); return h ? 'url(#m' + kind + '-' + h + ')' : f || 'none'; }
  /* the grain of it: wood, soil, grass and stone are known by their colour. big: a band across the whole picture */
  function kind(f, big) {
    var h = f && hx(f); if (!h) return ''; var r = parseInt(h.substr(0, 2), 16), g = parseInt(h.substr(2, 2), 16), b = parseInt(h.substr(4, 2), 16), y = lum(h), c = '#' + h;
    if (c === K.soil || c === K.earth) return 'soil'; if (c === K.stone || c === K.clay) return 'stone';
    if (Math.max(r, g, b) - Math.min(r, g, b) < 16) return y > .3 && y < .75 ? 'stone' : '';
    if (g > r && g > b + 20) return big && y < .8 ? 'grass' : '';
    if (r >= g && g > b && b / r > .36 && g / r > .6 && y < (big ? .84 : .74)) return big && y < .36 ? 'soil' : big && y > .74 ? 'stone' : 'wood';
    return '';
  }
  function grain(f, draw, big) { var k = window.GRAIN && !K.flat && kind(f, big); return k ? draw + ' fill="url(#grain-' + k + ') none"/>' : ''; }
  /* the four tiles live once in the page. Where they are missing, a picture simply has no grain */
  function tiles() {
    if (!window.GRAIN || !document.body || !document.createElementNS || document.getElementById('grain-wood')) return; var e = document.createElement('div'); e.setAttribute('aria-hidden', 'true'); e.className = 'sn-grain';
    e.innerHTML = '<svg width="0" height="0" style="position:absolute" focusable="false"><defs>' + Object.keys(GRAIN).map(function (k) { return '<pattern id="grain-' + k + '" width="112" height="112" patternUnits="userSpaceOnUse"><image width="112.4" height="112.4" preserveAspectRatio="none" href="data:image/webp;base64,' + GRAIN[k] + '"/></pattern>'; }).join('') + '</defs></svg>';
    document.body.appendChild(e);
  }
  /* the edge: a deeper tone of the thing itself, unless the scene asked for a colour of its own */
  function edge(f, s, w, x) { var h = f && hx(f); return s === 0 || !h || (s && s !== K.ink) ? st(s, w, x) : st(K.mix('#' + h, '#2b1a1c', lum(h) > .8 ? .38 : .5), Math.max(.7, (w || 2) * .5), x); }
  function rest(f, s, draw) { return s === 0 || !f || !hx(f) || K.flat ? '' : '<g class="sn-sh" transform="translate(1.4 2.6)" fill="#1d1016" stroke="#1d1016" stroke-width="2" stroke-linejoin="round" opacity=".13">' + draw + '</g>'; }
  function def(k, h) {
    var c = '#' + h, y = lum(h), lamp = '#fff3d6', dusk = '#24161f', up = function (u) { return K.mix(c, lamp, u); }, dn = function (u) { return K.mix(c, dusk, u); }, stop = function (o, v) { return '<stop offset="' + o + '" stop-color="' + v + '"/>'; }, id = ' id="m' + k + '-' + h + '"';
    if (k === 'b') return '<radialGradient' + id + ' cx=".34" cy=".28" r=".82">' + stop(0, up(y > .8 ? .8 : .5)) + stop(.42, c) + stop(1, dn(y > .8 ? .2 : .36)) + '</radialGradient>';
    if (k === 's') return '<linearGradient' + id + ' x1="0" y1="0" x2="0" y2="1">' + stop(0, y > .3 ? K.mix(c, '#5b93b4', .3) : dn(.4)) + stop(.62, c) + stop(1, y > .3 ? up(.5) : K.mix(c, '#5d7a8c', .28)) + '</linearGradient>';
    if (k === 'g') return '<linearGradient' + id + ' x1="0" y1="0" x2="0" y2="1">' + stop(0, up(.26)) + stop(.35, c) + stop(1, dn(y > .4 ? .16 : .3)) + '</linearGradient>';
    if (k === 'w') return '<radialGradient' + id + ' cx=".42" cy=".34" r=".8">' + stop(0, up(.5)) + stop(.55, c) + stop(1, dn(.12)) + '</radialGradient>';
    return '<linearGradient' + id + ' x1=".12" y1="0" x2=".6" y2="1">' + stop(0, up(y > .8 ? .55 : .3)) + stop(.45, c) + stop(1, dn(y > .8 ? .1 : .22)) + '</linearGradient>';
  }
  /* a crowded picture (scales, bricks, a hundred drops) keeps its light and gives up its shadows and grain, so an old phone keeps up */
  function lighten(html) { if (html.split('class="sn-sh"').length > 90) html = html.replace(/<g class="sn-sh".*?<\/g>/g, ''); if (html.split('url(#grain-').length > 24) html = html.replace(/<(?:path|rect) [^>]*fill="url\(#grain-[a-z]+\) none"\/>/g, ''); return html; }
  Scene.dress = function (html) { tiles(); html = lighten(html); var seen = {}, d = ''; html.replace(/url\(#m([a-z])-([0-9a-f]{6})\)/g, function (_, k, h) { if (!seen[k + h]) { seen[k + h] = 1; d += def(k, h); } }); return d ? '<defs>' + d + '</defs>' + html : html; };
  /* a band right across the picture is sky, water or ground */
  function band(f) { var h = f && hx(f); if (!h) return f || 'none'; var r = parseInt(h.substr(0, 2), 16), b = parseInt(h.substr(4, 2), 16); return mat(f, b > r + 8 ? 's' : lum(h) > .82 ? 'w' : 'g'); }
  K.p = function (d, f, s, w, x) { return (x ? '' : rest(f, s, '<path d="' + d + '"/>')) + '<path d="' + d + '" fill="' + mat(f, 'p') + '"' + edge(f, s, w, x) + '/>' + (x ? '' : grain(f, '<path d="' + d + '"')); };
  /* clear glass: the outline d of a jar, a beaker, a pane. Draw what is inside it first */
  K.glass = function (d, w) { return '<path d="' + d + '" fill="#dff1f4" fill-opacity=".22" stroke="#5f8794" stroke-opacity=".75" stroke-width="' + (w || 3.4) + '" stroke-linejoin="round" stroke-linecap="round"/><path d="' + d + '" fill="none" stroke="#fff" stroke-opacity=".85" stroke-width="' + r1((w || 3.4) * .36) + '" stroke-linejoin="round" stroke-linecap="round" transform="translate(-.7 -.5)"/>'; };
  K.c = function (x, y, r, f, s, w) { var g = '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(Math.max(0, r)) + '"'; return (r > 3 ? rest(f, s, g + '/>') : '') + g + ' fill="' + (r < 3 ? f || 'none' : mat(f, 'b')) + '"' + edge(f, s, w) + '/>'; };
  K.e = function (x, y, a, b, f, s, w) { var g = '<ellipse cx="' + r1(x) + '" cy="' + r1(y) + '" rx="' + r1(Math.max(0, a)) + '" ry="' + r1(Math.max(0, b)) + '"'; return rest(f, s, g + '/>') + g + ' fill="' + mat(f, Math.min(a, b) * 2.2 > Math.max(a, b) ? 'b' : 'p') + '"' + edge(f, s, w) + '/>'; };
  K.r = function (x, y, w, h, f, s, rx, sw) { var g = '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(Math.max(0, w)) + '" height="' + r1(Math.max(0, h)) + '" rx="' + (rx || 0) + '"', wide = w >= 340; return (wide ? '' : rest(f, s, g + '/>')) + g + ' fill="' + (wide ? band(f) : mat(f, 'p')) + '"' + edge(f, s, sw) + '/>' + (w * h > 500 ? grain(f, g, wide) : ''); };
  K.l = function (a, b, c, d, s, w, dash) { if (b === d && Math.abs(c - a) >= 340 && (!s || s === K.ink)) return '<rect x="' + r1(Math.min(a, c)) + '" y="' + r1(b - 1) + '" width="' + r1(Math.abs(c - a)) + '" height="5" fill="#24161f" opacity=".12"/>'; return '<line x1="' + r1(a) + '" y1="' + r1(b) + '" x2="' + r1(c) + '" y2="' + r1(d) + '"' + st(s, w, dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'; };
  /* words in the child's language, with a pale edge so they read over any colour */
  K.t = function (x, y, t, o) {
    o = o || {}; var s = A.num ? A.num(A.eq ? A.eq(L(t)) : String(L(t))) : L(t); if (K.blank && /[^\W\d_]{2}|[\u0621-\u064a]{2}/.test(s)) return K.blank(r1(x), r1(y), s, o);
    return '<text x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (o.a === 'l' ? (A.ar() ? 'end' : 'start') : o.a === 'r' ? (A.ar() ? 'start' : 'end') : 'middle') + '" font-size="' + (o.s || 13) + '" font-weight="700" fill="' + (o.f || K.ink) + '"' + (o.o != null ? ' opacity="' + r1(o.o) + '"' : '') + (o.h === 0 ? '' : ' stroke="' + (o.h || K.paper) + '" stroke-width="3.5" stroke-linejoin="round" paint-order="stroke"') + ' direction="' + (A.ar() ? 'rtl' : 'ltr') + '" unicode-bidi="plaintext">' + esc(s) + '</text>';
  };
  K.a = function (x1, y1, x2, y2, s, w) {
    var an = Math.atan2(y2 - y1, x2 - x1), h = 5 + (w || 3) * 1.6, d = Math.hypot(x2 - x1, y2 - y1); if (d < 3) return '';
    var bx = x2 - Math.cos(an) * h * .8, by = y2 - Math.sin(an) * h * .8, q = function (g) { return r1(x2 - Math.cos(an + g) * h) + ' ' + r1(y2 - Math.sin(an + g) * h); };
    return K.l(x1, y1, bx, by, s, w || 3) + '<path d="M' + r1(x2) + ' ' + r1(y2) + 'L' + q(.5) + 'L' + q(-.5) + 'Z" fill="' + (s || K.ink) + '"/>';
  };
  K.g = function (inner, o) {
    o = o || {}; var tr = (o.x != null || o.y != null ? 'translate(' + r1(o.x || 0) + ' ' + r1(o.y || 0) + ')' : '') + (o.r ? 'rotate(' + r1(o.r) + ')' : '') + (o.s != null ? 'scale(' + Math.round(o.s * 1000) / 1000 + ')' : '') + (o.sx != null ? 'scale(' + o.sx + ' ' + (o.sy == null ? 1 : o.sy) + ')' : '');
    return '<g' + (tr ? ' transform="' + tr + '"' : '') + (o.o != null ? ' opacity="' + Math.round(Math.max(0, Math.min(1, o.o)) * 100) / 100 + '"' : '') + (o.clip ? ' clip-path="url(#' + o.clip + ')"' : '') + '>' + inner + '</g>';
  };
  K.lerp = function (a, b, u) { return a + (b - a) * u; };
  /* smooth progress between two slider positions */
  K.f = function (t, a, b) { var u = Math.max(0, Math.min(1, (t - a) / (b - a))); return u * u * (3 - 2 * u); };
  K.on = function (t, i) { return K.f(t, i - .8, i - .1); };
  K.at = function (t, i) { return Math.max(0, 1 - Math.abs(t - i) * 1.4); };
  /* a value that is given at each stop, and moves smoothly between them */
  K.key = function (t, v) { var i = Math.max(0, Math.min(v.length - 1, Math.floor(t))), j = Math.min(v.length - 1, i + 1); return K.lerp(v[i], v[j], K.f(t, i, i + 1)); };
  K.mix = function (a, b, u) { var h = function (c, i) { return parseInt(c.substr(1 + i * 2, 2), 16); }, o = '#'; for (var i = 0; i < 3; i++) o += ('0' + Math.round(K.lerp(h(a, i), h(b, i), Math.max(0, Math.min(1, u)))).toString(16)).slice(-2); return o; };
  K.bg = function (c, h) { return '<rect width="360" height="' + (h || 220) + '" fill="' + band(c || K.paper) + '"/>' + (kind(c, true) === 'stone' ? '' : grain(c, '<rect width="360" height="' + (h || 220) + '"', true)); };
  K.tag = function (x, y, t, o) { o = o || {}; return K.g(K.t(x, y, t, Object.assign({ s: 13 }, o)), { o: o.v == null ? 1 : o.v }); };
  K.sunny = function (x, y, r) { var b = ''; for (var i = 0; i < 12; i++) { var a = i * 30 * D2R; b += K.l(x + Math.cos(a) * r * 1.28, y + Math.sin(a) * r * 1.28, x + Math.cos(a) * r * 1.6, y + Math.sin(a) * r * 1.6, K.gold, 2.5); } return b + K.c(x, y, r, K.sun, K.gold, 2); };
  K.drop = function (x, y, s, f) { return K.p('M' + r1(x) + ' ' + r1(y - s) + 'C' + r1(x + s * .5) + ' ' + r1(y - s * .3) + ' ' + r1(x + s * .75) + ' ' + r1(y + s * .1) + ' ' + r1(x + s * .75) + ' ' + r1(y + s * .35) + 'A' + r1(s * .75) + ' ' + r1(s * .75) + ' 0 1 1 ' + r1(x - s * .75) + ' ' + r1(y + s * .35) + 'C' + r1(x - s * .75) + ' ' + r1(y + s * .1) + ' ' + r1(x - s * .5) + ' ' + r1(y - s * .3) + ' ' + r1(x) + ' ' + r1(y - s) + 'Z', f || K.deep, K.ink, 1.6); };
  K.cloud = function (x, y, s, f) { return K.g(K.p('M-34 14A15 15 0 0 1-30-14A20 20 0 0 1 6-24A17 17 0 0 1 32-8A13 13 0 0 1 32 14Z', f || K.white, K.ink, 2), { x: x, y: y, s: s || 1 }); };
  /* a plant that grows (g), wilts (w) and pales (p) */
  K.plant = function (x, y, g, o) {
    o = o || {}; var H = (o.h || 92) * g, w = o.w || 0, tx = x + w * 34, ty = y - H * (1 - .4 * w), cx = x - w * 6, cy = y - H * 1.02, col = K.mix(K.mix(K.leaf, '#c9b154', o.p || 0), '#9a7b3f', w * .8), b = '';
    var q = function (u) { var v = 1 - u; return [v * v * x + 2 * v * u * cx + u * u * tx, v * v * y + 2 * v * u * cy + u * u * ty]; };
    if (g > .02) b += K.p('M' + r1(x) + ' ' + r1(y) + 'Q' + r1(cx) + ' ' + r1(cy) + ' ' + r1(tx) + ' ' + r1(ty), 'none', K.mix(K.leaf, K.soil, .35), 4);
    [.3, .5, .68, .84].forEach(function (u, i) { var big = Math.min(1, Math.max(0, (g - u * .75) * 3.2)); if (big <= .02) return; var c = q(u), s = 26 * big * (1 - i * .1), a = (i % 2 ? -28 : -152) + (i % 2 ? 1 : -1) * w * 80; b += K.g(K.p('M0 0Q' + r1(s * .4) + ' ' + r1(-s * .42) + ' ' + r1(s) + ' 0Q' + r1(s * .4) + ' ' + r1(s * .42) + ' 0 0Z', col, K.ink, 1.6) + K.l(2, 0, s * .8, 0, K.ink, .8), { x: c[0], y: c[1], r: a }); });
    var fl = Math.max(0, (g - .86) / .14) * (o.nofl ? 0 : 1); if (fl > .02) { var pet = ''; for (var i = 0; i < 8; i++) pet += '<g transform="rotate(' + i * 45 + ')">' + K.e(0, -9, 4, 7, K.sun, K.ink, 1.2) + '</g>'; b += K.g(pet + K.c(0, 0, 5.5, K.soil, K.ink, 1.4), { x: tx, y: ty - 2, s: fl }); }
    return b;
  };
  K.pot = function (x, y, f, s) { return K.p('M' + (x - 26) + ' ' + y + 'H' + (x + 26) + 'L' + (x + 19) + ' ' + (y + 38) + 'H' + (x - 19) + 'Z', f || K.clay, K.ink, 2) + K.r(x - 30, y - 8, 60, 11, f || K.clay, K.ink, 3) + K.e(x, y - 6, 24, 3, s || K.soil, 0); };
  K.box = function (x, y, w, h, f) { return K.r(x, y, w, h, f || K.wood, K.ink, 3) + K.l(x, y, x + w, y + h, K.ink, 1) + K.l(x + w, y, x, y + h, K.ink, 1); };
  K.frame = function (x, y, w, h, f) { return K.r(x, y, w, h, f || K.white, K.ink, 10, 2); };

  /* ---------- the Earth ---------- */
  var RINGS = null;
  function rings() {
    if (RINGS) return RINGS; RINGS = [];
    var q = window.LAND.q; Object.keys(LAND.land).forEach(function (c) { LAND.land[c].forEach(function (s) { RINGS.push({ c: c, p: unpack(s, q) }); }); });
    return RINGS;
  }
  function unpack(s, q) { var v = s.split(' '), x = +v[0], y = +v[1], o = [[x / q, y / q]]; for (var i = 2; i < v.length; i += 2) { x += +v[i]; y += +v[i + 1]; o.push([x / q, y / q]); } return o; }
  /* seen from space: the land turned to a longitude and a latitude */
  K.see = function (lon, lat, lon0, lat0) { var a = (lon - lon0) * D2R, p = lat * D2R, q = lat0 * D2R, cp = Math.cos(p); return [cp * Math.sin(a), Math.cos(q) * Math.sin(p) - Math.sin(q) * cp * Math.cos(a), Math.sin(q) * Math.sin(p) + Math.cos(q) * cp * Math.cos(a)]; };
  K.globe = function (cx, cy, R, lon0, lat0, o) {
    o = o || {}; var d = '';
    rings().forEach(function (r) {
      var step = r.p.length > 60 ? 2 : 1, out = [], any = false;
      for (var i = 0; i < r.p.length; i += step) { var v = K.see(r.p[i][0], r.p[i][1], lon0, lat0), x = v[0], y = v[1]; if (v[2] < 0) { var m = Math.hypot(x, y) || 1; x /= m; y /= m; } else any = true; out.push(r1(cx + x * R) + ' ' + r1(cy - y * R)); }
      if (any && r.p.length > 5) d += 'M' + out.join('L') + 'Z';
    });
    return K.c(cx, cy, R, K.deep, 0) + '<path d="' + d + '" fill="' + (o.f || '#93ac5e') + '"/>' + K.c(cx, cy, R, 'none', K.ink, 2);
  };
  K.half = function (cx, cy, R, dir, o) { var a = (dir || 0) * D2R, x = Math.sin(a) * R, y = Math.cos(a) * R; return '<path d="M' + r1(cx - x) + ' ' + r1(cy + y) + 'A' + R + ' ' + R + ' 0 0 0 ' + r1(cx + x) + ' ' + r1(cy - y) + 'Z" fill="#0b1d27" opacity="' + (o || .62) + '"/>'; };
  /* two ways to lay the world flat: whole (areas kept true), or a region */
  function equal(lon, lat) { var M = Math.sqrt(3) / 2, l = Math.asin(M * Math.sin(lat * D2R)), l2 = l * l, l6 = l2 * l2 * l2; return [lon * D2R * Math.cos(l) / (M * (1.340264 + 3 * -.081106 * l2 + l6 * (7 * .000893 + 9 * .003796 * l2))), l * (1.340264 + -.081106 * l2 + l6 * (.000893 + .003796 * l2))]; }
  Scene.project = function (view, H) {
    if (view === 'world') { var s = 352 / (2 * equal(180, 0)[0]); return function (lon, lat) { var e = equal(lon, lat); return [180 + e[0] * s, H / 2 - e[1] * s]; }; }
    var mid = (view[2] + view[3]) / 2, c = Math.cos(mid * D2R), sc = Math.min(360 / ((view[1] - view[0]) * c), H / (view[3] - view[2])), mx = (view[0] + view[1]) / 2;
    return function (lon, lat) { return [180 + (lon - mx) * c * sc, H / 2 - (lat - mid) * sc]; };
  };
  function smooth(pts) { if (pts.length < 3) return 'M' + pts.map(function (p) { return r1(p[0]) + ' ' + r1(p[1]); }).join('L'); var d = 'M' + r1(pts[0][0]) + ' ' + r1(pts[0][1]); for (var i = 1; i < pts.length - 1; i++) { var e = i === pts.length - 2 ? pts[i + 1] : [(pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2]; d += 'Q' + r1(pts[i][0]) + ' ' + r1(pts[i][1]) + ' ' + r1(e[0]) + ' ' + r1(e[1]); } return d; }
  /* the way across a sphere: the shortest path between two places, bent on a flat map */
  Scene.arc = function (a, b, n) { var v = function (p) { var x = p[0] * D2R, y = p[1] * D2R; return [Math.cos(y) * Math.cos(x), Math.cos(y) * Math.sin(x), Math.sin(y)]; }, p = v(a), q = v(b), w = Math.acos(p[0] * q[0] + p[1] * q[1] + p[2] * q[2]), out = []; for (var i = 0; i <= n; i++) { var u = i / n, s0 = Math.sin((1 - u) * w) / Math.sin(w), s1 = Math.sin(u * w) / Math.sin(w), x = s0 * p[0] + s1 * q[0], y = s0 * p[1] + s1 * q[1], z = s0 * p[2] + s1 * q[2]; out.push([Math.atan2(y, x) / D2R, Math.asin(z) / D2R]); } return out; };
  /* a map from a list: marks [lon, lat, name, first stop, side], routes {p, from, to}, continents to light, rivers */
  Scene.add = function (id, spec) { if (bank[id]) throw Error('Scene twice: ' + id); bank[id] = spec; };
  Scene.get = function (id) { return bank[id]; };
  Scene.ids = function () { return Object.keys(bank); };
  Scene.add('map', {
    h: function (o) { return o.h || (o.view === 'world' || !o.view ? 184 : 220); },
    base: function (k, o) {
      var H = this.h(o), pr = Scene.project(o.view || 'world', H), by = {}, b = K.bg(K.sea, H);
      if ((o.view || 'world') === 'world') { var ed = []; for (var y = -90; y <= 90; y += 6) ed.push(pr(-180, y)); for (y = 90; y >= -90; y -= 6) ed.push(pr(180, y)); b = K.bg(K.paper, H) + '<path d="M' + ed.map(function (p) { return r1(p[0]) + ' ' + r1(p[1]); }).join('L') + 'Z" fill="' + K.sea + '"/>'; }
      rings().forEach(function (r) { by[r.c] = (by[r.c] || '') + 'M' + r.p.map(function (p) { var q = pr(p[0], p[1]); return r1(q[0]) + ' ' + r1(q[1]); }).join('L') + 'Z'; });
      /* the coast first, then the land over it, so where two continents meet there is no line that could be taken for a border */
      var near = o.view && o.view !== 'world'; Object.keys(by).forEach(function (c) { b += '<path d="' + by[c] + '" fill="none" stroke="#a98f5a" stroke-width="' + (near ? 3.4 : 1.7) + '" stroke-linejoin="round"/>'; });
      Object.keys(by).forEach(function (c) { b += '<path data-c="' + c + '" d="' + by[c] + '" fill="' + (c === 'an' ? K.white : K.land) + '" stroke="' + (c === 'an' ? K.white : K.land) + '" stroke-width="' + (near ? .9 : .4) + '" stroke-linejoin="round"/>'; });
      (o.rivers || []).forEach(function (n) { (LAND.rivers[n] || []).forEach(function (s) { b += '<path d="M' + unpack(s, LAND.q).map(function (p) { var q = pr(p[0], p[1]); return r1(q[0]) + ' ' + r1(q[1]); }).join('L') + '" fill="none" stroke="' + K.blue + '" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>'; }); });
      return b;
    },
    draw: function (t, k, o) {
      var H = this.h(o), pr = Scene.project(o.view || 'world', H), b = '';
      if (o.under) b += o.under(t, k, pr, H);
      (o.routes || []).forEach(function (r) { var u = K.f(t, r.from, r.to); if (u <= 0) return; var pts = (r.arc ? Scene.arc(r.p[0], r.p[1], 24) : r.p).map(function (p) { return pr(p[0], p[1]); }); b += '<path d="' + smooth(pts) + '" pathLength="100" fill="none" stroke="' + (r.c || K.red) + '" stroke-width="' + (r.w || 3) + '" stroke-linecap="round" stroke-dasharray="' + (r.dash ? '1.6 2.6' : r1(u * 100) + ' 200') + '"' + (r.dash ? ' opacity="' + r1(u) + '"' : '') + '/>'; });
      (o.marks || []).forEach(function (m) {
        var v = m[3] ? K.on(t, m[3]) : 1; if (v < .02) return; var p = pr(m[0], m[1]), sd = m[4] || 'e', dx = sd === 'e' ? 8 : sd === 'w' ? -8 : 0, dy = sd === 'n' ? -9 : sd === 's' ? 19 : 4.5;
        b += K.g(K.c(p[0], p[1], m[5] || 4, m[6] || K.red, K.white, 1.5) + (m[2] ? K.t(p[0] + dx, p[1] + dy, m[2], { a: sd === 'e' ? 'l' : sd === 'w' ? 'r' : '', s: o.fs || 12.5, h: K.white }) : ''), { o: v });
      });
      if (o.over) b += o.over(t, k, pr, H);
      return b;
    },
    light: function (svg, t, o) { if (!o.hi) return; var on = o.hi[Math.round(t)] || ''; Array.prototype.forEach.call(svg.querySelectorAll('[data-c]'), function (p) { var c = p.dataset.c; var f = on.split(' ').indexOf(c) >= 0 ? K.gold : c === 'an' ? K.white : K.land; p.setAttribute('fill', f); p.setAttribute('stroke', f); }); }
  });

  /* ---------- on the page ---------- */
  var calm = function () { return A.reduced && A.reduced(); };
  Scene.height = function (id, o) { var s = bank[id]; return typeof s.h === 'function' ? s.h(o || {}) : s.h || 220; };
  /* one still frame: for tests, printing and covers */
  Scene.frame = function (id, t, o, clock) { var s = bank[id], h = Scene.height(id, o); return '<svg viewBox="0 0 360 ' + h + '" aria-hidden="true" focusable="false" direction="ltr">' + Scene.dress((s.base ? s.base(K, o || {}) : '') + s.draw(t, K, o || {}, clock || 0)) + '</svg>'; };
  Scene.mount = function (el, c) {
    /* c: {id, o, caps, done, alt} */
    var s = bank[c.id], o = c.o || {}, n = c.caps.length, t = 0, seen = 0, shown = -1, raf = 0, born = Date.now(), dead = false, h = Scene.height(c.id, o), clip = 'sn' + Math.random().toString(36).slice(2, 8);
    el.innerHTML = '<div class="sn"><div class="sn-plate" style="--r:' + 360 / h + '"><svg viewBox="0 0 360 ' + h + '" direction="ltr" aria-hidden="true" focusable="false"><defs><clipPath id="' + clip + '"><rect width="360" height="' + h + '"/></clipPath></defs><g clip-path="url(#' + clip + ')"><g class="sn-b"></g><g class="sn-d"></g></g></svg></div>' +
      '<p class="sn-cap" aria-live="polite"></p>' +
      (n > 1 ? '<div class="sn-ctl"><button type="button" class="sn-s" data-d="-1" aria-label="' + esc(L(['Step back', 'خطوة إلى الوراء'])) + '">' + A.icon('back', 24) + '</button><span class="sn-track"><span class="sn-dots" aria-hidden="true">' + c.caps.map(function (_, i) { return '<i style="inset-inline-start:' + i / (n - 1) * 100 + '%"></i>'; }).join('') + '</span><input type="range" min="0" max="' + (n - 1) + '" step="0.01" value="0" aria-label="' + esc(L(c.alt || ['Move the picture', 'حرّك الصورة'])) + '"></span><button type="button" class="sn-s go" data-d="1" aria-label="' + esc(L(['Step on', 'خطوة إلى الأمام'])) + '">' + A.icon('next', 24) + '</button></div>' : '') + '</div>';
    var svg = el.querySelector('svg'), bs = el.querySelector('.sn-b'), dy = el.querySelector('.sn-d'), cap = el.querySelector('.sn-cap'), rg = el.querySelector('input'), dots = el.querySelectorAll('.sn-dots i'), box = el.firstChild;
    if (s.base) bs.innerHTML = Scene.dress(s.base(K, o));
    function paint() {
      dy.innerHTML = Scene.dress(s.draw(t, K, o, calm() ? 0 : (Date.now() - born) / 1000));
      var i = Math.round(t); if (rg) { rg.value = t; rg.style.setProperty('--v', t / (n - 1) * 100 + '%'); }
      if (i !== shown) {
        shown = i; seen = Math.max(seen, i); cap.textContent = L(c.caps[i]); if (A.arWrap) A.arWrap(cap); if (rg) rg.setAttribute('aria-valuetext', L(c.caps[i]));
        Array.prototype.forEach.call(dots, function (d, j) { d.classList.toggle('on', j <= seen); }); if (s.light) s.light(svg, t, o);
        Array.prototype.forEach.call(el.querySelectorAll('.sn-s'), function (b) { b.disabled = b.dataset.d === '1' ? i === n - 1 : i === 0; });
        if (seen === n - 1) { box.classList.add('all'); if (c.done) { var f = c.done; c.done = null; f(); } }
      }
    }
    function stop() { cancelAnimationFrame(raf); raf = 0; }
    function idle() { stop(); if (!s.live || calm() || dead) return; var last = 0; (function tick(now) { if (dead || !el.isConnected) return; if (!document.hidden && now - last > 40) { last = now; dy.innerHTML = Scene.dress(s.draw(t, K, o, (Date.now() - born) / 1000)); } raf = requestAnimationFrame(tick); })(0); }
    function to(v, quick) {
      v = Math.max(0, Math.min(n - 1, v)); stop(); if (calm() || Math.abs(v - t) < .005) { t = v; paint(); idle(); return; }
      var from = t, t0 = 0, ms = quick ? 220 : 900 * Math.min(1.6, Math.max(.6, Math.abs(v - from)));
      (function tick(now) { if (dead) return; if (!t0) t0 = now || performance.now(); var u = Math.min(1, ((now || t0) - t0) / ms); t = from + (v - from) * (u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2); paint(); if (u < 1) raf = requestAnimationFrame(tick); else { t = v; paint(); idle(); } })(0);
    }
    Array.prototype.forEach.call(el.querySelectorAll('.sn-s'), function (b) { b.onclick = function () { if (window.Fx) Fx.tap(); to(Math.round(t) + +b.dataset.d); }; });
    el.querySelector('.sn-plate').onclick = function () { if (n > 1 && Math.round(t) < n - 1) to(Math.round(t) + 1); };
    if (rg) {
      rg.oninput = function () { stop(); t = +rg.value; paint(); };
      rg.onchange = function () { to(Math.round(t), true); };
      rg.onkeydown = function (e) { var rtl = A.ar(), d = { ArrowRight: rtl ? -1 : 1, ArrowUp: 1, ArrowLeft: rtl ? 1 : -1, ArrowDown: -1 }[e.key]; if (!d && e.key !== 'Home' && e.key !== 'End') return; e.preventDefault(); to(e.key === 'Home' ? 0 : e.key === 'End' ? n - 1 : Math.round(t) + d); };
    }
    paint(); idle();
    return { reading: function () { return L(c.caps[Math.round(t)]); }, to: to, off: function () { dead = true; stop(); } };
  };
  /* as a step in a lesson. It never blocks the way on: the lesson's own Next is there from the start */
  window.I.scene = function (c) {
    var m = Scene.mount(c.el, { id: c.step.scene, o: c.step.o, caps: c.step.caps, alt: c.step.p, done: function () { var pl = c.el.closest('.pl'); if (pl) pl.classList.remove('sn-open'); } }), pl = c.el.closest('.pl');
    if (pl && c.step.caps.length > 1) pl.classList.add('sn-open');
    c.reading = function () { return L(c.step.p) + ' ' + m.reading(); };
    c.setCleanup(function () { m.off(); if (pl) pl.classList.remove('sn-open'); });
    c.done();
  };
})();
