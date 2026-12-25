/* A lesson written in full: one picture that moves, with a line of teaching at each stop, then at least three different questions.
   Every sentence is 'English|العربية'. The first version of a lesson stays where it is, so a place saved in it still opens there.
   Full.add(id, prompt, scene, sceneOptions, [captions], [questions], {keep: 1 = keep the lesson's own experiment too}) */
(function () {
  'use strict';
  var Full = window.Full = {}, bank = Object.create(null), made = Object.create(null);
  function two(s) { var i = s.indexOf('|'); if (i < 0) throw Error('One language only: ' + s); return [s.slice(0, i).trim(), s.slice(i + 1).trim()]; }
  /* 'words|كلمات @art' gives an item a drawing */
  function item(s) { var m = /^(.*?)\s*@([a-z0-9-]+)$/.exec(s); return m ? { t: two(m[1]), art: m[2] } : { t: two(s) }; }
  /* a wrong answer may carry the reason it is wrong: 'answer|جواب >> why|لماذا' */
  function wrong(s) { var p = s.split('>>'), o = item(p[0].trim()); o.ok = false; if (p[1]) o.why = two(p[1].trim()); return o; }
  function finish(q, after, stop) { q.err = 'understanding'; if (after) { q.after = two(after); q.show = q.after; } q.stop = stop || 0; return q; }
  Full.choice = function (p, right, wrongs, after, stop) { var r = item(right); r.ok = true; return finish({ k: 'choice', p: two(p), cols: 1, o: [r].concat(wrongs.map(wrong)) }, after, stop); };
  Full.sort = function (p, a, inA, b, inB, after, stop) {
    var put = function (n) { return function (s) { return Object.assign(item(s), { b: n }); }; }, bin = function (s) { return item(s); };
    return finish({ k: 'sort', p: two(p), bins: [bin(a), bin(b)], items: inA.map(put(0)).concat(inB.map(put(1))) }, after, stop);
  };
  Full.order = function (p, items, after, stop) { return finish({ k: 'order', p: two(p), items: items.map(item), err: 'sequence' }, after, stop); };
  Full.match = function (p, pairs, after, stop) { return finish({ k: 'match', p: two(p), pairs: pairs.map(function (x) { return [item(x[0]), item(x[1])]; }) }, after, stop); };
  Full.add = function (id, prompt, scene, opts, caps, qs, o) {
    if (bank[id]) throw Error('Written twice: ' + id);
    bank[id] = Object.assign({ p: two(prompt), scene: scene, o: opts || {}, caps: caps.map(two), qs: qs }, o || {});
    /* when a child asks for help, the picture comes back at the moment that answers the question */
    qs.forEach(function (q) { q.hint = bank[id].caps[q.stop]; q.hintScene = { id: scene, o: bank[id].o, t: q.stop }; });
  };
  /* only the picture, at the front of a lesson whose own pages and questions are already good */
  var front = Object.create(null);
  Full.show = function (id, prompt, scene, opts, caps) { if (bank[id] || front[id]) throw Error('Written twice: ' + id); front[id] = { p: two(prompt), scene: scene, o: opts || {}, caps: caps.map(two) }; };
  Full.shown = function () { return Object.keys(front); };
  Full.get = function (id) { return bank[id]; };
  Full.ids = function () { return Object.keys(bank); };
  Full.step = function (id) { var f = bank[id] || front[id]; return { k: 'scene', scene: f.scene, o: f.o, p: f.p, caps: f.caps }; };
  /* the lesson as it is taught now */
  Full.lesson = function (sk) {
    var f = sk && bank[sk.id]; if (!sk || sk.full || (!f && !front[sk.id])) return sk;
    if (made[sk.id]) return made[sk.id];
    var list = function (m, r) { return !m ? [] : [].concat(typeof m === 'function' ? m(r) : m); };
    if (!f) return made[sk.id] = Object.assign({}, sk, { full: true, meet: function (r) { return [Full.step(sk.id)].concat(list(sk.meet, r)); } });
    return made[sk.id] = Object.assign({}, sk, {
      full: true, teach: true, guided: f.keep ? sk.guided : null, soloN: Math.min(4, f.qs.length),
      meet: function (r) { return [Full.step(sk.id)].concat(f.keep ? list(sk.meet, r) : []); },
      solo: function (r, i) { return Full.ask(sk.id, i); },
      review: function (r) { return Full.ask(sk.id, r.int(0, f.qs.length - 1)); }
    });
  };
  /* one question, clean for a test: no hint and no reason given away */
  Full.ask = function (id, i, exam) {
    var f = bank[id], q = f.qs[i % f.qs.length];
    if (!exam) return Object.assign({}, q);
    q = Object.assign({}, q, { hint: null, hintScene: null, after: null, show: null }); if (q.o) q.o = q.o.map(function (x) { return Object.assign({}, x, { why: null }); }); return q;
  };
})();
