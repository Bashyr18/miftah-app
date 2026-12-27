/* What changed, and when: so two devices can agree. Nobody who writes a page has to remember any of this. At every save the family's shared choices
   and lists are compared with how they were at the save before, and each difference is dated:
     ed    a choice (a name, the stage, a subject switched off): the time it was made, or minus the time it was cleared
     set   a thing in a list (a card, a promise, a course): the time it was put there, or minus the time it was taken away
     u     on a thing that can be changed after it is made: the time it last changed
   When two copies meet, the later date wins, whichever device they meet on. What was never dated (made before this existed) stays with the device it is on.
   Kept on each device, on purpose: language, look, sounds, reciter, reminder, PIN, whose turn it is, and the teaching boards. */
(function () {
  'use strict';
  var A = window.A, T = A.Track = {};
  var plain = function (v) { return !!v && typeof v === 'object' && !Array.isArray(v); };
  var low = function (s) { return String(s == null ? '' : s).trim().toLowerCase(); };
  /* a long name for a thing (both sides of a card) becomes a short one that is the same on every device */
  function key(k) {
    k = String(k); if (k.length <= 40) return k;
    var a = 0x811c9dc5, b = 0x9747b28c; for (var i = 0; i < k.length; i++) { a = Math.imul(a ^ k.charCodeAt(i), 0x01000193); b = Math.imul(b ^ k.charCodeAt(i), 0x5bd1e995); b ^= b >>> 15; }
    return '#' + (a >>> 0).toString(36) + (b >>> 0).toString(36) + k.length.toString(36);
  }
  T.key = key;
  /* the same for a thing in a list, worked out once: a child may have a thousand cards, and this runs at every save */
  var names = new WeakMap();
  function nameOf(L, x) {
    if (!x || typeof x !== 'object') return key(L.id(x));
    var m = names.get(x), raw = L.raw ? L.raw(x) : L.id(x); if (m && m.raw === raw) return m.key;
    m = { raw: raw, key: key(L.raw ? L.id(x) : raw) }; names.set(x, m); return m.key;
  }

  /* the lists that are shared. id: what makes a thing the same thing on two devices. mark: it can change after it is made.
     map: kept as {id: value}. many: more than this at once is the app filling in a starting place, not a person choosing. */
  var CHILD = {
    cards: { id: function (x) { return low(x.f) + '\u0000' + low(x.b) + '\u0000' + low(x.deck); }, raw: function (x) { return x.f + '\u0000' + x.b + '\u0000' + x.deck; }, mark: true,
      sig: function (x) { return x.next + ',' + x.gap; } },   /* all of a card that ever changes */
    books: { id: function (x) { return x.title; }, mark: true },
    work: { id: function (x) { return x.id || 'title:' + x.title; } },
    pin: { id: String }, pending: { id: function (x) { return x.id; } },
    placed: { map: true, many: 60 }, notyet: { map: true }
  };
  var PERSON = { promises: { id: function (x) { return x.id; } }, exams: { id: function (x) { return x.title + '\u0000' + x.date; } } };
  var FAMILY = {
    books: { id: function (x) { return x.id; }, mark: true, sig: function (x) { var c = Object.assign({}, x); delete c.u; delete c.lessons; return JSON.stringify(c); } },
    media: { id: function (x) { return x.kind + x.ref; }, mark: true },
    challenges: { id: function (x) { return x.seed; } }
  };
  T.LISTS = { child: CHILD, person: PERSON, family: FAMILY };
  var SHARED = ['schoolBreak', 'grown'];
  var APART = { id: 1, ed: 1, set: 1, promises: 1, exams: 1, arBook: 1 };   /* of a learner: not choices, or dated as lists */

  /* ---------- how it is now ---------- */
  function sigOf(x) { if (!plain(x)) return ''; var c = Object.assign({}, x); delete c.u; return JSON.stringify(c); }
  function look(lists, from) {
    var o = {}; Object.keys(lists).forEach(function (n) {
      var L = lists[n], v = from && from[n], m = o[n] = new Map();
      if (L.map) { if (plain(v)) Object.keys(v).forEach(function (k) { m.set(key(k), ''); }); }
      else if (Array.isArray(v)) v.forEach(function (x) { if (x != null) m.set(nameOf(L, x), L.mark ? (L.sig || sigOf)(x) : ''); });
    }); return o;
  }
  /* a learner's choices, one line each: {limit: '30', 'off.math': 'true'} */
  function choices(p) {
    var o = new Map(); Object.keys(p).forEach(function (k) {
      if (APART[k] || p[k] == null) return;
      if (plain(p[k])) Object.keys(p[k]).forEach(function (j) { if (p[k][j] != null) o.set(k + '.' + j, JSON.stringify(p[k][j])); }); else o.set(k, JSON.stringify(p[k]));
    }); return o;
  }
  function snap(S) {
    var o = { of: S, shared: new Map(), family: look(FAMILY, S), people: {}, kids: {} };
    SHARED.forEach(function (k) { if (S[k] != null) o.shared.set(k, JSON.stringify(S[k])); });
    (S.profiles || []).forEach(function (p) { o.people[p.id] = { ed: choices(p), set: look(PERSON, p) }; o.kids[p.id] = look(CHILD, (S.data || {})[p.id]); });
    return o;
  }
  var base = null;
  T.begin = function () { base = A.S ? snap(A.S) : null; };

  /* ---------- what is different from last time, dated ---------- */
  function after(t, was) { return Math.max(t, Math.abs(was || 0) + 1); }   /* a clock that is behind can still make a later choice */
  function dateChoices(holder, now, was, t) {
    var ed = holder.ed || {}, any = false;
    now.forEach(function (v, k) { if (was.get(k) !== v) { ed[k] = after(t, ed[k]); any = true; } });
    was.forEach(function (v, k) { if (!now.has(k)) { ed[k] = -after(t, ed[k]); any = true; } });
    if (any) holder.ed = ed;
  }
  function dateLists(holder, lists, items, now, was, t) {
    Object.keys(lists).forEach(function (n) {
      var L = lists[n], a = now[n], b = was[n], set = holder.set && holder.set[n] || {}, any = false, fresh = [];
      a.forEach(function (v, k) { if (!b.has(k)) fresh.push(k); else if (L.mark && b.get(k) !== v) (items[n] || []).forEach(function (x) { if (nameOf(L, x) === k) x.u = after(t, x.u); }); });
      fresh.forEach(function (k) { if (L.many && fresh.length > L.many && !set[k]) return; set[k] = after(t, set[k]); any = true; });
      b.forEach(function (v, k) { if (!a.has(k)) { set[k] = -after(t, set[k]); any = true; } });
      if (!any) return;
      var ks = Object.keys(set); if (ks.length > 5000) ks.sort(function (x, y) { return Math.abs(set[x]) - Math.abs(set[y]); }).slice(0, ks.length - 5000).forEach(function (k) { delete set[k]; });
      holder.set = holder.set || {}; holder.set[n] = set;
    });
  }
  /* the year and month of birth mean nothing apart: changing one dates both, so two devices never end with the year of one and the month of the other */
  var BIRTH = ['by', 'bm', 'bk'];
  function dateBirth(p, now, was) {
    if (!BIRTH.some(function (k) { return now.get(k) !== was.get(k); })) return;
    var ed = p.ed, t = Math.max.apply(null, BIRTH.map(function (k) { return Math.abs(ed[k] || 0); })); BIRTH.forEach(function (k) { ed[k] = now.has(k) ? t : -t; });
  }
  T.stamp = function () {
    var S = A.S; if (!S) return;
    if (!base || base.of !== S) { T.begin(); return; }   /* a record that has just been opened or joined: nobody has changed anything yet */
    var t = A.now().getTime(), now = snap(S);
    dateChoices(S, now.shared, base.shared, t); dateLists(S, FAMILY, S, now.family, base.family, t);
    (S.profiles || []).forEach(function (p) {
      var was = base.people[p.id]; if (!was) return;     /* someone new */
      dateChoices(p, now.people[p.id].ed, was.ed, t); dateBirth(p, now.people[p.id].ed, was.ed); dateLists(p, PERSON, p, now.people[p.id].set, was.set, t);
      var d = S.data && S.data[p.id]; if (d) dateLists(d, CHILD, d, now.kids[p.id], base.kids[p.id], t);
    });
    base = now;
  };

  /* ---------- two copies meet ---------- */
  function later(a, b) { a = a || 0; b = b || 0; return Math.abs(b) > Math.abs(a) || (Math.abs(b) === Math.abs(a) && b > a) ? b : a; }
  function dates(a, b) { var o = Object.assign({}, a || {}); Object.keys(b || {}).forEach(function (k) { o[k] = later(o[k], b[k]); }); return o; }
  T.dates = dates;
  /* of two forms of one thing, the one changed last. On a tie, the same one whichever way round they came */
  T.last = function (a, b) { var x = +a.u || 0, y = +b.u || 0; return x !== y ? (y > x ? b : a) : JSON.stringify(a) >= JSON.stringify(b) ? a : b; };
  T.list = function (L, a, b, set, pick) {
    var at = new Map(), out = [];
    (Array.isArray(a) ? a : []).concat(Array.isArray(b) ? b : []).forEach(function (x) {
      if (x == null) return; var k = nameOf(L, x); if (set && set[k] < 0) return;
      if (!at.has(k)) { at.set(k, out.length); out.push(x); } else if (pick) out[at.get(k)] = pick(out[at.get(k)], x);
    }); return out;
  };
  T.map = function (a, b, set, pick) {
    var o = {}; a = plain(a) ? a : {}; b = plain(b) ? b : {};
    Object.keys(b).concat(Object.keys(a)).forEach(function (k) { if (set && set[key(k)] < 0) return; o[k] = k in a && k in b && pick ? pick(a[k], b[k]) : k in a ? a[k] : b[k]; }); return o;
  };
  /* all the dates of a holder's lists together */
  T.sets = function (a, b) { var o = {}; [a, b].forEach(function (x) { Object.keys(x || {}).forEach(function (n) { o[n] = dates(o[n], x[n]); }); }); return Object.keys(o).length ? o : undefined; };
  function value(p, k) { var i = k.indexOf('.'); if (i < 0) return p[k]; var o = p[k.slice(0, i)]; return plain(o) ? o[k.slice(i + 1)] : undefined; }
  function put(p, k, v) {
    var i = k.indexOf('.'); if (i < 0) { if (v === undefined) delete p[k]; else p[k] = v; return; }
    var f = k.slice(0, i), j = k.slice(i + 1); if (v === undefined) { if (plain(p[f])) delete p[f][j]; return; }
    if (!plain(p[f])) p[f] = {}; p[f][j] = v;
  }
  /* the choices of b joined into a. fillOnly: a keeps every choice it has made (two profiles becoming one) */
  function join(a, b, keys, fillOnly) {
    var ea = a.ed || {}, eb = b.ed || {};
    keys.forEach(function (k) {
      var x = value(a, k), y = value(b, k), s = ea[k] || 0, t = eb[k] || 0;
      if (x == null) x = undefined; if (y == null) y = undefined;
      if (fillOnly) { if (x === undefined && y !== undefined && !s) put(a, k, y); return; }
      if (Math.abs(t) > Math.abs(s)) { if (t < 0) put(a, k, undefined); else if (y !== undefined) put(a, k, y); return; }
      if (Math.abs(s) > Math.abs(t)) { if (s > 0 && x === undefined && y !== undefined) put(a, k, y); return; }
      if (x === undefined) { if (y !== undefined && (s >= 0 || t > 0)) put(a, k, y); }
      else if (s && y !== undefined && JSON.stringify(y) > JSON.stringify(x)) put(a, k, y);
    });
    if (!fillOnly && (a.ed || b.ed)) a.ed = dates(ea, eb);
  }
  T.person = function (a, b, fillOnly) {
    var ks = {}; [choices(a), choices(b)].forEach(function (m) { m.forEach(function (v, k) { ks[k] = 1; }); }); [a.ed, b.ed].forEach(function (e) { Object.keys(e || {}).forEach(function (k) { ks[k] = 1; }); });
    join(a, b, Object.keys(ks), fillOnly);
  };
  T.shared = function (a, b) {
    /* a parent's name carried its own date before the rest did */
    [a, b].forEach(function (x) { if (plain(x.grown) && x.grown.at && !(x.ed && x.ed.grown)) { x.ed = Object.assign({}, x.ed); x.ed.grown = x.grown.at; } });
    join(a, b, SHARED);
  };

  /* A parent puts an earlier copy back. What had been taken away since, and is in that copy, was asked for again, so it is dated now;
     otherwise the other device would take it away once more. The same for a choice that is different in that copy. */
  T.restored = function (old, S) {
    if (!old || !Array.isArray(old.profiles)) return S; var t = A.now().getTime();
    var was = snap(old), now = snap(S), gone = old.deletedProfiles || {}, kept = Object.assign({}, old.keptProfiles, S.keptProfiles);
    function lists(holder, from, defs, a) {
      var set = T.sets(from && from.set, holder.set) || {}, any = false;
      Object.keys(defs).forEach(function (n) { var s = set[n]; if (!s) return; a[n].forEach(function (v, k) { if (s[k] < 0) { s[k] = after(t, s[k]); any = true; } }); });
      if (any || Object.keys(set).length) holder.set = set;
    }
    function picks(holder, from, a, b) {
      holder.ed = dates(from && from.ed, holder.ed);
      /* on a device that never had this choice, the earlier copy is only an earlier copy */
      if (b) { var known = new Map(); a.forEach(function (v, k) { if (b.has(k) || holder.ed[k] < 0) known.set(k, v); }); dateChoices(holder, known, b, t); } if (!Object.keys(holder.ed).length) delete holder.ed; }
    lists(S, old, FAMILY, now.family); picks(S, old, now.shared, was.shared);
    S.deletedProfiles = Object.assign({}, S.deletedProfiles); Object.keys(gone).forEach(function (id) { S.deletedProfiles[id] = Math.max(S.deletedProfiles[id] || 0, gone[id]); });
    S.profiles.forEach(function (p) {
      if (S.deletedProfiles[p.id] >= (kept[p.id] || 0)) kept[p.id] = after(t, S.deletedProfiles[p.id]);
      var q = old.profiles.filter(function (x) { return x.id === p.id; })[0], d = S.data && S.data[p.id], e = old.data && old.data[p.id];
      lists(p, q, PERSON, now.people[p.id].set); picks(p, q, now.people[p.id].ed, q && was.people[p.id].ed);
      if (d) { lists(d, e, CHILD, now.kids[p.id]); if (e && e.deletedWork) d.deletedWork = Object.assign({}, e.deletedWork, d.deletedWork); }
    });
    if (Object.keys(kept).length) S.keptProfiles = kept; if (!Object.keys(S.deletedProfiles).length) delete S.deletedProfiles;
    return S;
  };
  /* a learner is taken away: later than any earlier removal, and later than the time they were put back, even if this device's clock is behind */
  T.removed = function (S, id) {
    S.deletedProfiles = S.deletedProfiles || {};
    S.deletedProfiles[id] = Math.max(after(A.now().getTime(), S.deletedProfiles[id]), ((S.keptProfiles || {})[id] || 0) + 1);
  };
  T.after = after;
  T.alive = function (id, deleted, kept) { return !(deleted && deleted[id]) || (kept && kept[id] || 0) > deleted[id]; };
})();
