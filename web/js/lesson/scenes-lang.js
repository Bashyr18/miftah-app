/* Moving pictures for the lang lessons. See scene.js.
   'words' moves language itself. Each stop is one line of small writing, and the picture finds its own way between two stops: a word that is
   in both glides to its new place, a word that is gone fades, a new one drops in.
     a space parts two tokens · _ is a space inside one token · / starts a new line · ~g ~b ~l ~r ~v colour it · ~x strikes it out ·
     + in front joins it to the one before · ~z makes it pale · ~s is a silent letter · g[some words] colours them all · ~o is an empty place · ^k gives it a name, so a changed word is known to be the same word
   o.m: 'tile' letters on tiles, with a dot under a one-letter sound and a bar under a team · 'strip' a sentence on a card · 'page' a paragraph */
(function () {
  'use strict';
  var A = window.A, Scene = window.Scene, K = Scene.K, L = A.L, esc = A.esc, add = Scene.add;
  var A5 = [28, 21, 40, 67, 57, 79, 69, 20, 37, 37, 33, 57, 22, 39, 20, 54, 60, 38, 56, 53, 55, 56, 54, 52, 54, 56, 22, 23, 52, 55, 53, 50, 97, 64, 65, 64, 72, 57, 56, 70, 72, 26, 57, 67, 54, 82, 73, 76, 60, 77, 68, 57, 61, 71, 67, 96, 62, 57, 64, 40, 54, 40, 55, 68, 24, 61, 61, 52, 61, 57, 39, 63, 57, 22, 27, 55, 24, 92, 58, 61, 61, 61, 40, 47, 36, 58, 54, 76, 48, 57, 48, 42, 22, 42, 49];
  var A7 = [28, 27, 43, 69, 60, 82, 71, 21, 36, 36, 36, 58, 28, 40, 25, 57, 62, 39, 57, 54, 59, 58, 55, 55, 55, 57, 27, 29, 52, 62, 53, 53, 96, 64, 66, 63, 72, 57, 56, 70, 72, 28, 55, 66, 56, 82, 74, 76, 60, 76, 69, 60, 63, 71, 68, 94, 66, 60, 65, 41, 57, 41, 62, 70, 26, 63, 63, 52, 63, 59, 44, 64, 59, 24, 28, 57, 27, 92, 60, 62, 63, 63, 44, 48, 41, 59, 56, 77, 49, 59, 48, 40, 25, 40, 54];
  var ODD = { '’': 28, '‘': 28, '“': 46, '”': 46, '—': 89, '–': 52, '…': 62, '·': 22 };
  var COL = { g: '#f6d98c', b: '#b5d6e6', l: '#c6dca6', r: '#f4c4b4', v: '#d6cbec' }, WOOD = '#a87b4f';
  var r1 = function (v) { return Math.round(v * 10) / 10; }, isAr = function () { return A.ar(); };
  function wide(s, fs, bold) { var w = 0, t = bold ? A7 : A5; for (var i = 0; i < s.length; i++) { var c = s.charCodeAt(i) - 32; w += t[c] || ODD[s[i]] || 60; } return w * fs / 100; }
  /* English words stay English in both languages, so they are set in the English font and never turned round */
  function en(x, y, s, fs, bold, o) { o = o || {}; return '<text x="' + r1(x) + '" y="' + r1(y) + '" font-family="Quicksand,sans-serif" font-size="' + r1(fs) + '" font-weight="' + (bold ? 700 : 500) + '" fill="' + (o.f || K.ink) + '"' + (o.a ? ' text-anchor="' + o.a + '"' : '') + (o.o != null && o.o < .995 ? ' opacity="' + Math.round(o.o * 100) / 100 + '"' : '') + ' direction="ltr" unicode-bidi="plaintext">' + esc(s) + '</text>'; }
  /* a drawing or a photograph of a thing, from the app's own shelf */
  var KEY = { key: 'key-forged-s', date: 'date-s', leaf: 'leaf-s', palm: 'palm-s', tree: 'tree-s', sheep: 'sheep-s', camel: 'camel-s', rehal: 'rehal-s' };
  function pic(n, x, y, s, op) {
    if (!n || (op != null && op < .02)) return ''; var u = A.objUrl && A.objUrl(n) || null, h = A.art(n, 100), m = !u && /<img[^>]*src="([^"]+)"/.exec(h); if (m) u = m[1];
    var a = op != null && op < .995 ? ' opacity="' + Math.round(op * 100) / 100 + '"' : '';
    if (u) return '<image href="' + u + '" x="' + r1(x - s / 2) + '" y="' + r1(y - s / 2) + '" width="' + r1(s) + '" height="' + r1(s) + '"' + a + '/>';
    return '<g' + a + '><svg x="' + r1(x - s / 2) + '" y="' + r1(y - s / 2) + '" width="' + r1(s) + '" height="' + r1(s) + '" viewBox="0 0 100 100">' + (A.ART[n] || '') + '</svg></g>';
  }
  /* a label in the child's language, set over as many lines as it needs */
  function lab(x, y, t, w, o) {
    o = Object.assign({ s: 12.5, h: 0 }, o || {}); var s = L(t), n = Math.max(4, Math.floor(w / (o.s * (isAr() ? .5 : .56)))), ls = [], c = '';
    s.split(' ').forEach(function (q) { if (c && (c + ' ' + q).length > n) { ls.push(c); c = q; } else c += (c ? ' ' : '') + q; }); ls.push(c);
    var lh = o.s * 1.28, y0 = y - (ls.length - 1) * lh / 2; return ls.map(function (q, i) { return K.t(x, y0 + i * lh, [q, q], o); }).join('');
  }
  Scene.langPic = pic;
  function paperBg(H) { return K.bg('#f3e8cf', H); }

  /* ---------- words ---------- */
  function parse(s, tile) {
    s = s.replace(/(^|\s|\+)([a-z])\[([^\]]+)\]/g, function (x, a, c, t) { return a + t.split(' ').map(function (w) { return w + '~' + c; }).join(' '); });
    return s.trim().split(/\s+\/(?=\s)/).map(function (ln) {
      return ln.trim() && ln.trim().split(/\s+/).map(function (q) {
        var m = /^(\+?)(.*?)(?:~([a-z]))?(?:\^(\S+))?$/.exec(q), t = m[2].replace(/_/g, ' ');
        return { t: t, j: !!m[1], c: m[3] || '', k: m[4] || (tile ? t : t.toLowerCase().replace(/[^a-z0-9’-]/g, '')) || t };
      }) || [];
    });
  }
  function gaps(l) { return l.filter(function (q, i) { return i && !q.j; }).length; }
  function build(o) {
    if (o._b) return o._b;
    var mode = o.m || 'strip', tile = mode === 'tile', page = mode === 'page', W = 360, tags = o.tags || {}, anyTag = Object.keys(tags).length, anyArt = (o.art || []).some(Boolean), maxH = 0;
    var st = o.s.map(function (src, n) {
      var ls = parse(src, tile), out = [], seen = {}, runs = [], y;
      if (page) {
        var fs = o.fs || 15, lh = fs * 1.62, x0 = 30, xr = 336, x = x0; y = 34;
        ls.forEach(function (l, li) { if (li) { y += lh; x = x0; } l.forEach(function (q, qi) { var w = wide(q.t, fs), nx = l[qi + 1], full = w + (nx && nx.j ? wide(nx.t, fs) : 0); if (q.j) x -= fs * .3; else if (x > x0 && x + full > xr) { x = x0; y += lh; } out.push(Object.assign(q, { x: x, y: y, w: w, fs: fs })); x += w + fs * .3; }); });
      } else if (tile) {
        var many = ls.length > 1, f = many ? 38 : 46, tw = ls.map(function (l) { return l.reduce(function (a, q) { return a + (q.c === 'p' ? wide(q.t, f, 1) + 6 : Math.max(f * .82, wide(q.t, f, 1) + f * .42) + 5); }, 0); }), sc = Math.min(1, 324 / Math.max.apply(null, tw)), yy = many ? 0 : (o.art || [])[n] ? 164 : anyArt ? 134 : 112; f *= sc;
        ls.forEach(function (l, li) { var x = (W - tw[li] * sc) / 2; y = many ? (anyArt ? 118 : 74) + li * 88 : yy; l.forEach(function (q) { var aw = wide(q.t, f, 1), w = q.c === 'p' ? aw + 6 * sc : Math.max(f * .82, aw + f * .42); out.push(Object.assign(q, { x: x + (w - aw) / 2, y: y, w: aw, tx: x, tw: w, fs: f })); x += w + 5 * sc; }); });
      } else {
        var g = o.fs || 27, wmax = Math.max.apply(null, ls.map(function (l) { return l.reduce(function (a, q) { return a + wide(q.t, g, 1); }, 0) + gaps(l) * g * .34; }));
        if (wmax > 316) g *= 316 / wmax; var gap = g * .34, lh2 = Math.max(34, g * 1.35) + (anyTag ? 19 : 0), top = (anyArt ? 118 : 46) + g * .3;
        ls.forEach(function (l, li) { var w = l.reduce(function (a, q) { return a + wide(q.t, g, 1); }, 0) + gaps(l) * gap, x = (W - w) / 2; y = top + li * lh2; l.forEach(function (q) { var aw = wide(q.t, g, 1); if (q.j) x -= gap; out.push(Object.assign(q, { x: x, y: y, w: aw, fs: g })); x += aw + gap; }); });
      }
      out.forEach(function (q) { var c = seen[q.k] = (seen[q.k] || 0) + 1; q.id = q.k + '#' + c; });
      /* neighbours of one colour share one band */
      out.forEach(function (q, i) { var p = out[i - 1], r = runs[runs.length - 1]; if (!q.c || q.c === 'z') return; if (p && p.c === q.c && p.y === q.y && q.c !== 'o' && r) r.w = q.x + q.w - r.x; else runs.push({ c: q.c, x: q.x, y: q.y, w: q.w, fs: q.fs }); });
      var used = []; runs.forEach(function (r) { if (tags[r.c] && used.indexOf(r.c) < 0) used.push(r.c); });
      maxH = Math.max(maxH, y + (tile ? (ls.length > 1 ? 40 : 58) : page ? 18 : anyTag ? 40 : 26));
      return { w: out, runs: runs, used: used, by: out.reduce(function (a, q) { a[q.id] = q; return a; }, {}) };
    });
    var legend = page && anyTag, H = Math.max(page ? 120 : anyArt || tile ? 150 : 112, Math.ceil(maxH + (legend ? 42 : 0) + (page ? 8 : 6)));
    /* kept beside the settings, but never copied or saved with them */
    Object.defineProperty(o, '_b', { value: { st: st, H: H, mode: mode, legend: legend, tags: tags }, configurable: true }); return o._b;
  }
  function bands(B, s, op) {
    if (op < .02) return ''; var page = B.mode === 'page', b = '';
    s.runs.forEach(function (r) {
      var f = r.fs, px = page ? 3 : 7, y = r.y - f * .92, h = f * 1.3;
      if (r.c === 'x') b += K.l(r.x - 2, r.y - f * .3, r.x + r.w + 2, r.y - f * .3, K.red, page ? 2 : 3.4);
      else if (r.c === 'o') b += K.r(r.x - px, y, r.w + px * 2, h, '#fffdf6', K.gold, 6, 1.6);
      else if (r.c === 'u') b += K.l(r.x, r.y + f * .22, r.x + r.w, r.y + f * .22, K.gold, page ? 2.4 : 3.6);
      else if (COL[r.c]) b += K.r(r.x - px, y, r.w + px * 2, h, COL[r.c], 0, page ? 5 : 9);
    });
    if (!page) { var tg = s.runs.filter(function (r) { return B.tags[r.c]; }).map(function (r) { var w = L(B.tags[r.c]).length * (isAr() ? 6 : 7) + 10; return { r: r, w: w, x: Math.max(18 + w / 2, Math.min(342 - w / 2, r.x + r.w / 2)) }; }); [0, 1].forEach(function (back) { (back ? tg.slice().reverse() : tg).forEach(function (q, i, a) { var p = a[i - 1]; if (!p || p.r.y !== q.r.y) return; var need = (p.w + q.w) / 2; if (!back && q.x - p.x < need) q.x = Math.min(342 - q.w / 2, p.x + need); if (back && p.x - q.x < need) q.x = p.x - need; }); });
      tg.forEach(function (q) { b += K.t(q.x, q.r.y + q.r.fs * .38 + 15, B.tags[q.r.c], { s: 13, h: 0, f: '#6b4a1f' }); }); }
    if (B.legend) { var n = s.used.length, wE = s.used.map(function (c) { return L(B.tags[c]).length * (isAr() ? 5.8 : 6.3) + 20; }), tot = wE.reduce(function (a, x) { return a + x; }, 0) + (n - 1) * 8, x = (360 - tot) / 2; s.used.map(function (c, i) { return i; }).sort(function (p, q) { return isAr() ? q - p : p - q; }).forEach(function (i) { var c = s.used[i]; b += K.r(x, B.H - 34, wE[i], 23, COL[c] || '#fbe6df', 0, 11.5) + K.t(x + wE[i] / 2, B.H - 18, B.tags[c], { s: 12.5, h: 0 }); x += wE[i] + 8; }); }
    return K.g(b, { o: op });
  }
  function tileAt(q, op, lift, dim) {
    if (q.c === 'p') return ''; var h = q.fs * 1.4, y = q.y - q.fs * 1.04 - lift, sil = q.c === 's', f = COL[q.c] || '#fffdf6';
    return K.g((sil ? '' : K.r(q.tx, y + 4, q.tw, h, WOOD, 0, 9)) + '<rect x="' + r1(q.tx) + '" y="' + r1(y) + '" width="' + r1(q.tw) + '" height="' + r1(h) + '" rx="9" fill="' + (sil ? '#efe6d0' : f) + '" stroke="' + (sil ? '#b7a98a' : WOOD) + '" stroke-width="1.6"' + (sil ? ' stroke-dasharray="4 4"' : '') + '/>', { o: op * (dim || 1) });
  }
  function sound(q, op) { if (q.c === 'p' || q.c === 's' || !/[a-z]/i.test(q.t)) return ''; var y = q.y + q.fs * .36 + 14, x = q.tx + q.tw / 2; return K.g(q.t.length > 1 ? K.l(q.tx + 9, y, q.tx + q.tw - 9, y, K.ink, 4) : K.c(x, y, 3.6, K.ink, 0), { o: op }); }
  add('words', {
    h: function (o) { return build(o).H; },
    base: function (k, o) {
      var B = build(o), b = paperBg(B.H), pre = (o.art || []).filter(function (x, i, a) { return x && a.indexOf(x) === i; }).map(function (x) { return pic(x, 10, 10, 8, .021); }).join('');
      if (B.mode === 'page') { b += K.r(13, 13, 338, B.H - 22, '#d9c9a4', 0, 8) + K.r(11, 9, 338, B.H - 22, '#fffdf6', '#d9c9a4', 8, 1) + K.l(23, 9, 23, B.H - 13, '#e9b7a8', 1.4); }
      if (B.mode === 'strip') { var t = (o.art || []).some(Boolean) ? 82 : 14, e = B.H - 14; b += K.r(12, t + 3, 336, e - t, '#d9c9a4', 0, 12) + K.r(12, t, 336, e - t, '#fffdf6', '#d9c9a4', 12, 1); }
      return pre + b;
    },
    draw: function (t, k, o) {
      var B = build(o), n = B.st.length, i = Math.min(n - 1, Math.floor(t + 1e-6)), j = Math.min(n - 1, i + 1), u = k.f(t, i + .06, i + .94), S = B.st[i], N = B.st[j], tile = B.mode === 'tile', page = B.mode === 'page', b = '';
      if (o.art) { var a = o.art[i], z = o.art[j], ay = tile ? 62 : 44, as = tile ? 92 : 66; b += a === z ? pic(a, 180, ay, as) : pic(a, 180, ay, as, 1 - u * 1.7) + pic(z, 180, ay, as, u * 1.7 - .7); }
      if (!tile) b += u < .001 ? bands(B, S, 1) : bands(B, S, 1 - u) + bands(B, N, u);
      /* a bead slides under the letters: that is the reading finger */
      var ri = Math.round(t), bead = -1, line = null; if (tile && o.run) o.run.forEach(function (q) { if (t > q - .92 && t < q + .5) { var R = B.st[q], ws = R.w, f = k.f(t, q - .85, q); line = [ws[0].tx + ws[0].tw / 2, ws[ws.length - 1].tx + ws[ws.length - 1].tw / 2, ws[0].y]; bead = k.lerp(line[0], line[1], f); } });
      var put = function (q, x, y, op, tx, tw, c2, v) {
        var lift = tile && bead >= 0 ? Math.max(0, 1 - Math.abs(tx + tw / 2 - bead) / 40) * 6 * (t % 1 ? 1 : 0) : 0, dim = q.c === 'z' ? .32 : 1, s = q.c === 's' ? .45 : 1; if (v != null && c2 != null) { dim = k.lerp(dim, c2 === 'z' ? .32 : 1, v); s = k.lerp(s, c2 === 's' ? .45 : 1, v); }
        return { x: x, y: y - lift, o: op * dim * s, lift: lift };
      };
      var under = '', over = '';
      S.w.forEach(function (q) {
        var m = u > .001 ? N.by[q.id] : q, x, y, p;
        if (m) {
          x = k.lerp(q.x, m.x, u); var hop = Math.sin(Math.PI * u) * (Math.abs(m.x - q.x) > 24 || Math.abs(m.y - q.y) > 8 ? 9 : 0); y = k.lerp(q.y, m.y, u) - hop; var fs = k.lerp(q.fs, m.fs, u);
          if (tile) { var g = { t: q.t, c: q.c, x: x, y: y, tx: k.lerp(q.tx, m.tx, u), tw: k.lerp(q.tw, m.tw, u), fs: fs }; p = put(q, x, y, 1, g.tx, g.tw, m.c, u); under += u < .001 || q.c === m.c ? tileAt(g, 1, p.lift) : tileAt(g, 1 - u, p.lift) + tileAt(Object.assign({}, g, { c: m.c }), u, p.lift); if (u < .001) over += sound(g, 1); else over += sound(Object.assign({}, g, { c: q.c }), 1 - u) + sound(Object.assign({}, g, { c: m.c }), u); }
          else p = put(q, x, y, 1, 0, 0, m.c, u);
          if (q.t === m.t) over += en(x, p.y, q.t, fs, !page, { o: p.o }); else over += en(x, p.y, q.t, fs, !page, { o: p.o * (1 - u) }) + en(x, p.y, m.t, fs, !page, { o: p.o * u });
        } else { p = put(q, q.x, q.y, Math.max(0, 1 - u * 1.8), q.tx, q.tw); y = p.y - u * 14; if (tile) { var g2 = Object.assign({}, q, { y: q.y - u * 14 }); under += tileAt(g2, Math.max(0, 1 - u * 1.8), p.lift); over += sound(g2, Math.max(0, 1 - u * 1.8)); } if (p.o > .02) over += en(q.x, y, q.t, q.fs, !page, { o: p.o }); }
      });
      if (u > .001) N.w.forEach(function (q) { if (S.by[q.id]) return; var a = Math.max(0, u * 1.8 - .8), y = q.y - (1 - u) * 22, p; if (a < .02) return; p = put(q, q.x, y, a, q.tx, q.tw); if (tile) { var g3 = Object.assign({}, q, { y: y }); under += tileAt(g3, a, p.lift); over += sound(g3, a); } over += en(q.x, p.y, q.t, q.fs, !page, { o: p.o }); });
      b += under + over;
      if (tile && o.back) [[S, 1 - u], [N, u]].forEach(function (z, n2) { if (n2 && u < .001 || z[1] < .02) return; var e = z[0].w.filter(function (q) { return q.c === 's' && q.t === 'e'; })[0], v = z[0].w.filter(function (q) { return q.c === 'g'; })[0]; if (!e || !v) return; var x1 = e.tx + e.tw / 2, x2 = v.tx + v.tw / 2, y1 = v.y - v.fs * 1.12; b += k.g(k.p('M' + r1(x1) + ' ' + r1(y1) + 'Q' + r1((x1 + x2) / 2) + ' ' + r1(y1 - 26) + ' ' + r1(x2 + 3) + ' ' + r1(y1 - 5), 'none', k.red, 3) + k.p('M' + r1(x2 + 1) + ' ' + r1(y1 - 1) + 'l3-10l7 6z', k.red, 0), { o: z[1] }); });
      if (bead >= 0 && line[1] > line[0]) { var by = line[2] + 45; b += k.l(line[0], by, line[1], by, '#e2cf9f', 5) + k.l(line[0], by, bead, by, K.gold, 5) + k.c(bead, by, 8, K.gold, '#8a6420', 2); }
      return b;
    }
  });

  /* ---------- one letter at a time: its picture, the way it is written, then all of them joined. o: {L: [[letter, word, art]], w: [letters], art} ---------- */
  add('sounds', { h: 220,
    base: function (k, o) { return o.L.map(function (q) { return pic(q[2], 10, 10, 8, .021); }).join('') + paperBg(220); },
    draw: function (t, k, o) {
      var n = o.L.length, b = '', join = k.f(t, n - .95, n - .15);
      o.L.forEach(function (q, i) {
        var v = Math.max(0, 1.12 - Math.abs(t - i) * 1.5); if (i === n - 1 && t > i) v = Math.max(0, 1 - (t - i) * 3); if (v < .02) return; var w = Math.max(0, Math.min(1, i === 0 ? 1 : k.f(t, i - .55, i))), s = '', st = (window.STROKES.en || {})[q[0]] || [];
        s += k.r(196, 24, 140, 150, '#d9c9a4', 0, 14) + k.r(194, 20, 140, 150, '#fffdf6', '#d9c9a4', 14, 1);
        st.forEach(function (p) { if (p.length > 1) s += k.p('M' + p.map(function (z) { return r1(204 + z[0] * 1.2) + ' ' + r1(35 + z[1] * 1.2); }).join('L'), 'none', '#ead9ae', 17); });
        var tot = st.length || 1; st.forEach(function (p, m) { var f = Math.max(0, Math.min(1, w * tot - m)), d = 'M' + p.map(function (z) { return r1(204 + z[0] * 1.2) + ' ' + r1(35 + z[1] * 1.2); }).join('L'); if (p.length < 2) { if (f > 0) s += k.c(204 + p[0][0] * 1.2, 35 + p[0][1] * 1.2, 8, k.ink, 0); return; } if (f > .01) s += '<path d="' + d + '" pathLength="100" fill="none" stroke="' + k.ink + '" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="' + r1(f * 100) + ' 220"/>'; if (m === 0) s += k.c(204 + p[0][0] * 1.2, 35 + p[0][1] * 1.2, 4.6, k.gold, k.white, 1.4); });
        s += pic(q[2], 100, 88, 128); var at = q[1].indexOf(q[0]), fs = 27, a = q[1].slice(0, at), c = q[1].slice(at + q[0].length), x = 100 - wide(q[1], fs, 1) / 2, wa = wide(a, fs, 1), wb = wide(q[0], fs, 1);
        s += k.r(x + wa - 4, 174, wb + 8, 34, COL.g, 0, 8) + en(x, 200, a, fs, 1) + en(x + wa, 200, q[0], fs, 1) + en(x + wa + wb, 200, c, fs, 1);
        b += k.g(s, { o: v, x: (i - t) * (isAr() ? -1 : 1) * 150 });
      });
      if (join > .01 && o.w) {
        var f = 54, gap = (1 - k.f(t, n + .05, n + .95)) * 26 + 4, ws = o.w.map(function (q) { return Math.max(f * .8, wide(q, f, 1) + f * .36); }), tot2 = ws.reduce(function (a, z) { return a + z; }, 0) + gap * (ws.length - 1), x2 = 180 - tot2 / 2, s2 = '', x0 = x2 + ws[0] / 2, x1 = x2 + tot2 - ws[ws.length - 1] / 2, bd = t > n + .02 ? k.f(t, n + .1, n + 1) : 0, bx = k.lerp(x0, x1, bd);
        o.w.forEach(function (q, i) { var li = t > n && t < n + 1 ? Math.max(0, 1 - Math.abs(x2 + ws[i] / 2 - bx) / 44) * 6 : 0; s2 += k.r(x2, 116 - li, ws[i], 70, WOOD, 0, 10) + k.r(x2, 111 - li, ws[i], 70, '#fffdf6', WOOD, 10, 1.6) + en(x2 + (ws[i] - wide(q, f, 1)) / 2, 163 - li, q, f, 1); x2 += ws[i] + gap; });
        s2 += k.l(x0, 204, x1, 204, '#e2cf9f', 5) + (t > n ? k.l(x0, 204, bx, 204, k.gold, 5) : '') + k.c(bx, 204, 8, k.gold, '#8a6420', 2) + (o.art ? pic(o.art, 180, 56, 92, k.f(t, n + .5, n + 1)) : '');
        b += k.g(s2, { o: join });
      }
      return b;
    }
  });

  /* ---------- the shape of a story: how hard things are, from left to right. o: {y: [0 to 1], n: [names], art, up, side} ---------- */
  add('arc', { h: 230,
    base: function (k, o) { return (o.art || []).map(function (x) { return pic(x, 10, 10, 8, .021); }).join('') + paperBg(230) + k.r(12, 10, 336, 210, '#fffdf6', '#d9c9a4', 12, 1) + k.l(30, 186, 336, 186, '#cdbb92', 2) + K.g(K.t(0, 0, o.up || ['how hard it is', 'مقدار الشدّة'], { s: 11.5, h: 0, f: '#8a7a5c' }), { x: 25, y: 110, r: -90 }); },
    draw: function (t, k, o) {
      var n = o.y.length, X = function (i) { return 62 + i * 236 / (n - 1); }, Y = function (v) { return 168 - v * 104; }, d = 'M' + r1(X(0)) + ' ' + r1(Y(o.y[0])), len = [0], tot = 0, i; for (i = 1; i < n; i++) { var h = (X(1) - X(0)) / 2; d += 'C' + r1(X(i - 1) + h) + ' ' + r1(Y(o.y[i - 1])) + ' ' + r1(X(i) - h) + ' ' + r1(Y(o.y[i])) + ' ' + r1(X(i)) + ' ' + r1(Y(o.y[i])); }
      /* the same curve cut into fine steps, so the marker sits exactly on it */
      var P = [], q; for (i = 0; i < n - 1; i++) for (q = 0; q < 20; q++) { var u = q / 20, v = 1 - u, hh = (X(1) - X(0)) / 2; P.push([v * v * v * X(i) + 3 * v * v * u * (X(i) + hh) + 3 * v * u * u * (X(i + 1) - hh) + u * u * u * X(i + 1), v * v * v * Y(o.y[i]) + 3 * v * v * u * Y(o.y[i]) + 3 * v * u * u * Y(o.y[i + 1]) + u * u * u * Y(o.y[i + 1])]); } P.push([X(n - 1), Y(o.y[n - 1])]);
      var tt = Math.min(n - 1, t), at = Math.min(P.length - 1, Math.round(tt * 20)), b = k.p(d, 'none', '#ead9ae', 9), path = P.slice(0, at + 1); if (path.length > 1) b += k.p('M' + path.map(function (p) { return r1(p[0]) + ' ' + r1(p[1]); }).join('L'), 'none', k.red, 5);
      for (i = 0; i < n; i++) { var on = i === 0 ? 1 : k.on(t, i), hot = Math.round(tt) === i; b += k.c(X(i), Y(o.y[i]), 5, on > .5 ? k.red : '#ead9ae', k.white, 1.6); if (on > .02) b += k.g(pic((o.art || [])[i], X(i), Math.max(34, Y(o.y[i]) - 30), hot ? 44 : 34) + lab(X(i), 201, o.n[i], 236 / (n - 1), { s: 11.5, f: hot ? k.red : k.ink }), { o: on * (hot ? 1 : .55) }); }
      var m = P[at]; return b + k.c(m[0], m[1], 8.5, k.gold, '#8a6420', 2.4) + (o.end ? k.g(k.l(X(0), Y(o.y[0]), X(n - 1), Y(o.y[0]), '#8a7a5c', 1.6, '4 5'), { o: k.on(t, n - 1) }) : '');
    }
  });

  /* ---------- two sides on a scale. o: {l, r: names, put: [[side 0 or 1, words, weight]], last} one more block at each stop ---------- */
  add('weigh', { h: 236, draw: function (t, k, o) {
    var w = [0, 0], n = [0, 0], b = paperBg(236), i, a; o.put.forEach(function (p, q) { w[p[0]] += k.on(t, q + 1) * p[2]; }); a = Math.max(-1, Math.min(1, (w[1] - w[0]) / 4)) * 11 * Math.PI / 180;
    var cx = 180, cy = 44, R = 92, ex = [cx - Math.cos(a) * R, cx + Math.cos(a) * R], ey = [cy - Math.sin(a) * R, cy + Math.sin(a) * R];
    b += k.p('M174 214h12l-3-168h-6z', k.wood, k.ink, 2) + k.r(132, 210, 96, 11, k.wood, k.ink, 4, 2) + k.l(ex[0], ey[0], ex[1], ey[1], k.ink, 6) + k.l(ex[0], ey[0], ex[1], ey[1], k.gold, 3) + k.c(cx, cy, 7, k.gold, k.ink, 2);
    for (i = 0; i < 2; i++) { var px = ex[i], py = ey[i] + 118; b += k.l(px, ey[i], px - 66, py, k.ink, 1.4) + k.l(px, ey[i], px + 66, py, k.ink, 1.4) + k.p('M' + r1(px - 74) + ' ' + r1(py) + 'H' + r1(px + 74) + 'Q' + r1(px + 60) + ' ' + r1(py + 17) + ' ' + r1(px) + ' ' + r1(py + 17) + 'Q' + r1(px - 60) + ' ' + r1(py + 17) + ' ' + r1(px - 74) + ' ' + r1(py) + 'Z', k.gold, k.ink, 2) + k.t(px, 24, i ? o.r : o.l, { s: 14, h: '#f3e8cf' }); }
    o.put.forEach(function (p, q) { var on = k.on(t, q + 1); if (p[3] && on > 0) on *= 1 - k.on(t, p[3]); var s = p[0], h = 31, y = ey[s] + 118 - h * (n[s] + 1) - 1; n[s] += p[3] ? (k.on(t, p[3]) > .5 ? 0 : 1) : 1; if (on < .02) return; b += k.g(k.r(ex[s] - 69, y - (1 - on) * 40, 138, h - 1, p[2] < .6 ? '#efe3c0' : COL[s ? 'b' : 'l'], k.ink, 5, 1.6) + lab(ex[s], y + 19 - (1 - on) * 40, p[1], 138, { s: 11 }), { o: on }); });
    return b;
  } });

  /* ---------- two texts, first side by side, then woven together. o: {a, b: names, rows: [[idea, what A does, what B does]], link: [words]} ---------- */
  add('weave', { h: 250, draw: function (t, k, o) {
    var n = o.rows.length, b = paperBg(250), v = k.f(t, 1.1, 1.95), id = k.on(t, 1), z = k.on(t, 3), h0 = n > 2 ? 27 : 32, h = k.lerp(40, h0, v), m = n > 2 ? 72 : 100;
    b += k.g(k.t(isAr() ? 268 : 92, 26, o.a, { s: 13.5, h: 0 }) + k.t(isAr() ? 92 : 268, 26, o.b, { s: 13.5, h: 0 }), { o: 1 - v });
    o.rows.forEach(function (r, i) {
      [0, 1].forEach(function (s) {
        var sx = (isAr() ? !s : s) ? 268 : 92, x = k.lerp(sx, 196, v), y = k.lerp(40 + i * 54, 18 + i * m + s * (h0 + 4), v), w = k.lerp(164, 296, v);
        if (isAr()) x = k.lerp(sx, 164, v); b += k.r(x - w / 2, y + 2, w, h, '#d9c9a4', 0, 6) + k.r(x - w / 2, y, w, h, COL[s ? 'b' : 'l'], k.ink, 6, 1.4) + (r[s + 1] ? lab(x, y + h / 2 + 4.5, r[s + 1], w - 8, { s: n > 2 || v < .5 ? 11.5 : 13 }) : '');
      });
      var gy = 18 + i * m; b += k.g(k.p(isAr() ? 'M330 ' + (gy + 4) + 'q8 0 8 8V' + (gy + 2 * h0 - 8) + 'q0 8-8 8' : 'M30 ' + (gy + 4) + 'q-8 0-8 8V' + (gy + 2 * h0 - 8) + 'q0 8 8 8', 'none', k.gold, 3), { o: k.f(t, 1.8, 2) });
      if (o.link && o.link[i]) b += k.g(k.r(isAr() ? 268 : 12, gy + h0 - 9, 80, 22, k.gold, '#8a6420', 11, 1.4) + en(isAr() ? 308 : 52, gy + h0 + 6.5, o.link[i], 12.5, 1, { a: 'middle' }), { o: z });
    });
    /* the ideas they share, before anything is moved */
    b += k.g(o.rows.map(function (r, i) { var y = 60 + i * 54; return k.l(173, y, 187, y, k.gold, 5); }).join(''), { o: id * (1 - v) });
    var fy = 40 + n * 54 + 14; return b + k.g(k.t(180, fy + 6, o.idea || ['They speak about the same things.', 'يتحدّثان عن الأشياء نفسها.'], { s: 13, h: 0, f: '#6b4a1f' }), { o: id * (1 - k.f(t, 1.05, 1.4)) });
  } });

  /* ---------- loose cards find their heading. o: {heads: [names], cards: [[words, heading]]}: one heading is filled at each stop ---------- */
  add('cards', { h: 240, draw: function (t, k, o) {
    var n = o.heads.length, cw = 336 / n, b = paperBg(240), cnt = {}, wd = cw - 14, X = function (i) { return 12 + ((isAr() ? n - 1 - i : i) + .5) * cw; };
    o.heads.forEach(function (q, i) { b += k.g(k.r(X(i) - cw / 2 + 4, 10, cw - 8, 220, i % 2 ? '#e9dcbb' : '#efe3c6', 0, 10) + k.r(X(i) - cw / 2 + 4, 10, cw - 8, 34, [COL.g, COL.b, COL.l, COL.v][i], 0, 10) + lab(X(i), 32, q, cw - 14, { s: 13 }), { o: .35 + .65 * k.f(t, i + .2, i + 1) }); });
    var lay = []; o.cards.forEach(function (c, i) { var j = c[1], q = c[2] ? 1 : cnt[j] = (cnt[j] || 0) + 1, u = c[2] ? 0 : k.f(t, j + .1 + q * .06, j + .82 + q * .06), a = i * 2.4, sx = 180 + Math.cos(a) * (62 + (i % 3) * 30), sy = 138 + Math.sin(a) * 56, x = k.lerp(sx, X(j), u), y = k.lerp(sy, 76 + (q - 1) * 58, u), r = k.lerp(((i * 37) % 24) - 12, 0, u), out = c[2] ? k.f(t, n + .1, n + .9) : 0; lay.push([u, k.g(k.r(-wd / 2, -23, wd, 52, '#cdbb92', 0, 6) + k.r(-wd / 2, -26, wd, 52, '#fffdf6', '#b7a57c', 6, 1.2) + lab(0, 4, c[0], wd - 4, { s: 11.5 }), { x: x, y: y + out * 140, r: r + out * 30, o: 1 - out })]); });
    /* a card that has found its place lies on top of the loose ones */
    return b + lay.sort(function (p, q) { return p[0] - q[0]; }).map(function (q) { return q[1]; }).join('');
  } });

  /* ---------- one word in the middle, and what it wakes up. o: {c: the words, sp: [[label, stop, colour]]} ---------- */
  add('web', { h: 236, draw: function (t, k, o) {
    var n = o.sp.length, b = paperBg(236), cw = Math.min(170, wide(o.c, 22, 1) + 30);
    o.sp.forEach(function (s, i) { var a = (i / n * 360 - 90 + (n % 2 ? 0 : 180 / n)) * Math.PI / 180, x = 180 + Math.cos(a) * 110, y = 118 + Math.sin(a) * 82, on = k.on(t, s[1]), hot = Math.round(t) === s[1]; if (isAr()) x = 360 - x; if (on < .02) return; b += k.g(k.l(180, 118, k.lerp(180, x, on), k.lerp(118, y, on), k.gold, hot ? 4 : 2.4) + k.e(x, y, 62, 31, COL[s[2] || 'g'], hot ? k.ink : '#b7a57c', hot ? 2 : 1.2) + lab(x, y + 4.5, s[0], 106, { s: 11.5 }), { o: on * (hot ? 1 : .72) }); });
    return b + k.r(180 - cw / 2, 97, cw, 46, '#d9c9a4', 0, 12) + k.r(180 - cw / 2, 94, cw, 46, '#fffdf6', k.ink, 12, 2) + en(180, 124, o.c, 22, 1, { a: 'middle' });
  } });

  /* ---------- a question and how much reading it asks for. o: {q: [the question], keep: [share of the books]} ---------- */
  add('narrow', { h: 236, draw: function (t, k, o) {
    var b = paperBg(236), R = k.key(t, o.keep), i, x, y, S = k.lerp; for (i = 0; i < 96; i++) { x = 24 + (i % 16) * 20.8; y = 112 + Math.floor(i / 16) * 19.5; var d = Math.hypot((x - 180) / 1.7, y - 161), on = k.f(R * 112 - d, -6, 6), hh = 13 + (i * 7) % 5; b += k.r(x - 5, y - hh / 2, 11, hh, on > .5 ? ['#3f7fb0', '#c4513a', '#5f8f3e', '#c8963c', '#7d6bb0'][(i * 3) % 5] : '#e2d5b4', 0, 2); }
    b += k.e(180, 161, Math.min(170, R * 112 * 1.7), Math.min(66, R * 112), 'none', k.gold, 3.4); i = Math.round(t); var v = 1 - Math.min(1, Math.abs(t - i) * 2.2); b += k.r(14, 13, 332, 74, '#d9c9a4', 0, 10) + k.r(14, 10, 332, 74, '#fffdf6', '#d9c9a4', 10, 1);
    var ws = o.q[i].split(' '), ls = [], c = ''; ws.forEach(function (w) { if (c && wide(c + ' ' + w, 16, 1) > 306) { ls.push(c); c = w; } else c += (c ? ' ' : '') + w; }); ls.push(c); return b + k.g(ls.map(function (q, m) { return en(180, 52 + (m - (ls.length - 1) / 2) * 22, q, 16, 1, { a: 'middle' }); }).join(''), { o: v });
  } });

  /* ---------- minutes on a clock, and what each part of them is for. o: {total, parts: [[name, minutes, colour]]} ---------- */
  add('minutes', { h: 220, draw: function (t, k, o) {
    var b = paperBg(220), at = 0, u = Math.min(o.parts.length, t), cx = 92, cy = 104, now = 0; o.parts.forEach(function (p, i) { now += p[1] * k.f(t, i + .05, i + .95); });
    var pt = function (m, r) { var a = m / 60 * 2 * Math.PI; return r1(cx + Math.sin(a) * r) + ' ' + r1(cy - Math.cos(a) * r); };
    b += k.c(cx, cy, 72, '#fffdf6', k.ink, 3); o.parts.forEach(function (p, i) { var e = Math.min(at + p[1], now); if (e > at) b += k.p('M' + cx + ' ' + cy + 'L' + pt(at, 64) + 'A64 64 0 ' + (e - at > 30 ? 1 : 0) + ' 1 ' + pt(e, 64) + 'Z', COL[p[2]], 0); at += p[1]; });
    for (var m = 0; m < 60; m += 5) { var a = m / 60 * 2 * Math.PI; b += k.l(cx + Math.sin(a) * 66, cy - Math.cos(a) * 66, cx + Math.sin(a) * 71, cy - Math.cos(a) * 71, k.ink, m % 15 ? 1.6 : 3); }
    var h = pt(now, 58).split(' '); b += k.l(cx, cy, +h[0], +h[1], k.red, 4) + k.c(cx, cy, 5, k.red, 0) + k.t(cx, 204, [Math.round(now) + ' min', Math.round(now) + ' د'], { s: 15, h: 0 }); at = 0;
    o.parts.forEach(function (p, i) { var H = 184 * p[1] / o.total, hh = Math.max(33, H * .6), y = 18 + at, on = i === 0 ? 1 : k.on(t, i), hot = Math.min(o.parts.length - 1, Math.max(0, Math.ceil(t - .5) - 1)) === i && t > .5; at += hh + 6; b += k.g(k.r(186, y, 160, hh, COL[p[2]], hot ? k.ink : '#b7a57c', 8, hot ? 2.4 : 1.2) + lab(266, y + hh / 2 + 4.5, p[0], 150, { s: 13 }), { o: hot || t < .5 ? 1 : .6 }); }); return b;
  } });
})();
