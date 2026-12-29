/* Family sync with no server: one device saves a family file to storage the family owns, the other merges it in.
   Nothing is overwritten. Evidence is an event log, so two devices' histories join cleanly and memory is replayed from the joined log. */
(function () {
  'use strict';
  var A = window.A, M = window.M, $ = A.$, L = A.L, esc = A.esc, T = A.Track;
  var Sync = A.Sync = {};
  Sync.parse = A.Record.parse;
  Sync.NEWER = ['That file was made by a newer Miftāḥ. Update this device first.', 'هذا الملف من إصدار أحدث من مفتاح. حدّث هذا الجهاز أولًا.'];
  Sync.PARTLY = ['Some of this file is damaged. Those parts will be left out.', 'في هذا الملف أجزاء تالفة، وستُترك.'];
  Sync.id = function () {
    return Array.from(crypto.getRandomValues(new Uint8Array(12)), function (n) { return n.toString(16).padStart(2, '0'); }).join('');
  };
  Sync.workId = function (work) { return work.id || 'title:' + work.title; };
  function revision(a, b, field) {
    var at = +a[field] || 0, bt = +b[field] || 0;
    return at !== bt ? (at > bt ? a : b) : (JSON.stringify(a) >= JSON.stringify(b) ? a : b);
  }
  /* An essay has three things that change by themselves, each with its own time: the writing (t), whether it is shared (sharedAt) and what a parent
     wrote back (markAt). So a parent's reply never opens an essay its writer has made private, and never replaces newer writing. */
  function mergeWork(a, b) {
    // A tied legacy timestamp is possible on the first transfer. Keep privacy if either copy is private.
    var w = revision(a, b, 't'), other = w === a ? b : a;
    var idea = function (v) { return JSON.stringify([v.t, v.text, v.plan || '']); };
    var versions = unionBy(w.versions, other.versions, idea);
    if ((other.text && other.text !== w.text) || (other.plan && other.plan !== w.plan)) {
      var left = { t: other.t || 0, text: other.text || '' }; if (other.plan) left.plan = other.plan;
      if (!versions.some(function (v) { return idea(v) === idea(left); })) versions.push(left);
    }
    var result = Object.assign({}, w);
    var newer = function (at) { return a[at] && b[at] && a[at] === b[at] ? null : (+a[at] || 0) > (+b[at] || 0) ? a : b; };
    if (a.sharedAt || b.sharedAt) {
      var s = newer('sharedAt'); result.sharedAt = Math.max(a.sharedAt || 0, b.sharedAt || 0); result.shared = s ? !!s.shared : !!(a.shared && b.shared);
    }
    if (a.markAt || b.markAt) {
      var m = newer('markAt') || (String(a.mark || '') >= String(b.mark || '') ? a : b); result.markAt = Math.max(a.markAt || 0, b.markAt || 0); result.mark = m.mark || '';
    } else if (!w.mark && other.mark) result.mark = other.mark;
    if (versions.length) result.versions = versions.sort(function (x, y) { return x.t - y.t || (x.text < y.text ? -1 : x.text > y.text ? 1 : 0) || (idea(x) < idea(y) ? -1 : 1); }).slice(-6);
    if (!a.sharedAt && !b.sharedAt && (a.t || 0) === (b.t || 0) && (!a.shared || !b.shared)) result.shared = false;
    return result;
  }
  function size(ink) { return JSON.stringify(ink || {}).length; }
  function richer(a, b) {
    return size(a) !== size(b) ? (size(a) > size(b) ? a : b) : (JSON.stringify(a || {}) >= JSON.stringify(b || {}) ? a : b);
  }
  /* Writing on a sheet is joined stroke by stroke: what either device has, less what either has rubbed out (sheet.rub, by the stroke's own name).
     So nothing written on one device is lost to the other, and what a child rubbed out stays rubbed out. */
  Sync.strokeId = function (st) { return st && st.i ? String(st.i) : T.key(JSON.stringify(st)); };
  function joinInk(a, b, rub) {
    var first = richer(a, b), second = first === a ? b : a, o = {};
    Object.keys(first || {}).concat(Object.keys(second || {})).forEach(function (page) {
      if (o[page]) return; var seen = Object.create(null), old = [], dated = [];
      [first, second].forEach(function (x) {
        var l = x && x[page]; if (!Array.isArray(l)) return;
        l.forEach(function (st) { if (!st) return; var id = Sync.strokeId(st); if (seen[id] || rub && rub[id]) return; seen[id] = 1; (st.i ? dated : old).push(st); });
      });
      dated.sort(function (x, y) { return x.i < y.i ? -1 : x.i > y.i ? 1 : 0; });
      o[page] = old.concat(dated);
    });
    return o;
  }
  function mergeSheet(a, b) {
    var marked = a.marked && b.marked ? revision(a, b, 'marked') : a.marked ? a : b.marked ? b : null;
    var w = marked || revision(a, b, 't');
    var o = Object.assign({}, w, { n: Math.max(a.n || 1, b.n || 1), t: Math.max(a.t || 0, b.t || 0) });
    if (!marked) { o.done = a.done || b.done; o.skip = o.done ? undefined : Math.max(a.skip || 0, b.skip || 0) || undefined; if (o.skip < o.t) o.skip = undefined; }   /* printed again after it was put away: it is wanted again */
    if (a.madeAt || b.madeAt) o.madeAt = Math.min(a.madeAt || Infinity, b.madeAt || Infinity);
    if (!(a.scr || b.scr)) return o;
    o.scr = Math.max(a.scr || 0, b.scr || 0);
    var rub = a.rub || b.rub ? maxMap(a.rub, b.rub) : undefined; if (rub) o.rub = rub;
    var again = Math.max(a.againT || 0, b.againT || 0);
    var as = (a.sub || 0) > again ? a.sub : 0, bs = (b.sub || 0) > again ? b.sub : 0;
    var sameMark = a.marked && a.marked === b.marked && a.right === b.right && a.markId === b.markId;
    if (marked) {
      // Allow a replica of the same mark to supply missing ink, with the original submission intact.
      if (sameMark) { o.ink = joinInk(a.ink, b.ink, rub); o.mk = joinInk(a.mk, b.mk, rub); }
      else if (!o.ink && (!a.marked || !b.marked) && (a.sub || 0) === (b.sub || 0)) o.ink = richer(a.ink, b.ink);
      return o;
    }
    o.ink = as !== bs ? (as > bs ? a : b).ink : (a.againT || 0) !== (b.againT || 0) ? ((a.againT || 0) > (b.againT || 0) ? a : b).ink : joinInk(a.ink, b.ink, rub);
    o.mk = joinInk(a.mk, b.mk, rub);
    o.again = Math.max(a.again || 0, b.again || 0) || undefined;
    o.againT = again || undefined;
    o.sub = Math.max(as, bs) || undefined;
    if (!o.sub) delete o.done;
    return o;
  }
  function unionBy(a, b, keyOf, pick) { var m = Object.create(null), order = []; (a || []).concat(b || []).forEach(function (x) { var k = String(keyOf(x)); if (m[k] === undefined) { m[k] = x; order.push(k); } else if (pick) m[k] = pick(m[k], x); }); return order.map(function (k) { return m[k]; }); }
  /* A page can be read or unchecked on either device. Preserve the latest
     decision per page, independently of the bookmark, pace and playhead. */
  function mergeReading(a, b) {
    if (!a || !b) return a || b;
    var out = {};
    ['pages', 'marks'].forEach(function (key) {
      var left = a[key] || {}, right = b[key] || {};
      out[key] = Object.assign({}, left);
      Object.keys(right).forEach(function (p) {
        if (/^[1-9]\d{0,2}$/.test(p) && +p <= 604 && right[p])
          out[key][p] = left[p] ? revision(left[p], right[p], 't') : right[p];
      });
    });
    ['drills', 'hearing', 'routine'].forEach(function (key) {
      var left = a[key] || {}, right = b[key] || {};
      out[key] = Object.assign({}, left);
      Object.keys(right).forEach(function (id) {
        if (/^(?:[0-9]{1,3}:[0-9]{1,3}|[0-9]+-[a-z0-9]+|wake|sleep|out|eat)$/.test(id) && right[id])
          out[key][id] = left[id] ? revision(left[id], right[id], 't') : right[id];
      });
    });
    ['place', 'pace', 'sound', 'plan'].forEach(function (k) {
      out[k] = a[k] && b[k] ? revision(a[k], b[k], 't') : a[k] || b[k];
    });
    return out;
  }
  function maxMap(a, b) { var o = Object.assign({}, a || {}); Object.keys(b || {}).forEach(function (k) { o[k] = Math.max(+o[k] || 0, +b[k] || 0); }); return o; }
  function fill(a, b) { return Object.assign({}, b || {}, a || {}); }
  function activityDay(data, field, day) {
    var entry = (data.activity && data.activity[field] || {})[day] || {};
    var devices = entry.devices || {};
    var represented = (+entry.base || 0) + Object.values(devices).reduce(function (total, n) { return total + (+n || 0); }, 0);
    // Upgraded peers preserve increments by installation. Old records only have a cumulative total.
    return { base: (+entry.base || 0) + Math.max(0, (+((data[field] || {})[day]) || 0) - represented), devices: devices };
  }
  function activityTotal(entry) {
    return entry.base + Object.values(entry.devices).reduce(function (total, n) { return total + n; }, 0);
  }
  /* this device's own mark, on what it adds to a total and on the pages written here. It never leaves in a family file */
  Sync.device = function () { return A.S.activityDevice || (A.S.activityDevice = Sync.id()); };
  Sync.track = function (d, field, amount) {
    var day = A.day();
    var id = Sync.device(), entry = activityDay(d, field, day);
    entry.devices[id] = (+entry.devices[id] || 0) + amount;
    d.activity = d.activity || {};
    (d.activity[field] || (d.activity[field] = {}))[day] = entry;
    d[field][day] = activityTotal(entry);
  };
  function mergeActivity(a, b, result) {
    var active = {};
    ['time', 'screen'].forEach(function (field) {
      var av = (a.activity || {})[field], bv = (b.activity || {})[field];
      var days = Object.keys(fill(av, bv));
      if (!days.length) return;
      active[field] = {};
      days.forEach(function (day) {
        var x = activityDay(a, field, day), y = activityDay(b, field, day);
        var entry = { base: Math.max(x.base, y.base), devices: maxMap(x.devices, y.devices) };
        active[field][day] = entry;
        result[field][day] = activityTotal(entry);
      });
    });
    if (Object.keys(active).length) result.activity = active;
  }
  function mergeUnits(a, b) {
    var o = Object.assign({}, b || {}, a || {});
    Object.keys(b || {}).forEach(function (k) {
      var x = (a || {})[k], y = b[k];
      if (x && y && !x.t && y.t) o[k] = y;
      else if (x && y && x.t && y.t) o[k] = y.t < x.t ? y : x;
    });
    return o;
  }
  /* recitation: each āyah keeps the newer review's (h, last) pair so a newer lapse is never undone, and (surah, āyah) advance as a pair */
  function mergeHifz(a, b) {
    if (!b || !b.u) return a || {}; if (!a || !a.u) return b;
    var u = Object.assign({}, a.u);
    Object.keys(b.u).forEach(function (k) {
      var x = u[k], y = b.u[k]; if (!x) { u[k] = y; return; }
      var xl = x.last || 0, yl = y.last || 0;
      var recent = yl > xl ? y : xl > yl ? x : ((y.h != null ? y.h : Infinity) < (x.h != null ? x.h : Infinity) ? y : x);
      var o = Object.assign({}, x, y);
      Object.keys(o).forEach(function (f) {
        if (f === 'h' || f === 'last') return;
        if (typeof x[f] === 'number' && typeof y[f] === 'number') o[f] = f === 't' ? Math.min(x[f], y[f]) : Math.max(x[f], y[f]);
      });
      if (recent.h !== undefined) o.h = recent.h;
      if (recent.last !== undefined) o.last = recent.last;
      u[k] = o;
    });
    var ai = a.i || 0, bi = b.i || 0, ni = bi > ai ? bi : ai;
    var na = bi > ai ? (b.a || 1) : ai > bi ? (a.a || 1) : Math.max(a.a || 1, b.a || 1);
    return Object.assign({}, a, { u: u, i: ni, a: na, log: unionBy(a.log, b.log, JSON.stringify), finished: unionBy(a.finished, b.finished, String) });
  }
  function mergeKeys(led, ka, kb, discarded) {
    var out = Object.create(null), bySkill = Object.create(null);
    led.forEach(function (e) { if (e && e.s) (bySkill[e.s] = bySkill[e.s] || []).push(e); });
    Object.keys(fill(ka, kb)).concat(Object.keys(bySkill)).forEach(function (s) {
      if (out[s]) return; var x = (ka || {})[s], y = (kb || {})[s];
      if (!discarded[s] && (!x || !y)) { var only = x || y; if (only) { out[s] = JSON.parse(JSON.stringify(only)); return; } }
      var k = M.blank(); (bySkill[s] || []).forEach(function (e) { M.apply(k, e); });
      [x, y].forEach(function (o) { if (!o) return; ['forged', 'proven', 'deep', 'first', 'guided', 'retrieved'].forEach(function (f) { if (o[f]) k[f] = k[f] ? Math.min(k[f], o[f]) : o[f]; }); if (!discarded[s]) ['lastOk', 'h'].forEach(function (f) { k[f] = Math.max(k[f] || 0, o[f] || 0); }); });
      out[s] = k;
    });
    return Object.assign({}, out);
  }
  function mergeChild(a, b, localId, remoteId) {
    a = a || {}; b = b || {};
    var sheets = unionBy(a.sheets, b.sheets, function (x) { return x.id; }, mergeSheet)
      .sort(function (x, y) { return x.t - y.t || (x.id < y.id ? -1 : x.id > y.id ? 1 : 0); });
    var chosen = Object.create(null), discarded = Object.create(null);
    sheets.forEach(function (sheet) { if (sheet.markId) chosen[sheet.id] = sheet.markId; });
    var led = unionBy(a.led, b.led, function (e) { return e.i + '|' + e.s + '|' + e.k + '|' + (e.markId || ''); })
      .filter(function (e) {
        if (!e.markId || !chosen[e.sheet] || chosen[e.sheet] === e.markId) return true;
        discarded[e.s] = true;
        return false;
      }).sort(function (x, y) { return x.t - y.t || (x.i < y.i ? -1 : x.i > y.i ? 1 : 0); });
    if (led.length > 20000) led = led.slice(led.length - 20000);
    var deletedWork = maxMap(a.deletedWork, b.deletedWork), LS = T.LISTS.child, set = T.sets(a.set, b.set) || {};
    var o = Object.assign({}, b, a, {
      led: led, keys: mergeKeys(led, a.keys, b.keys, discarded), hifz: mergeHifz(a.hifz, b.hifz), path: a.path || null, resume: a.resume || null,
      reading: mergeReading(a.reading, b.reading),
      time: maxMap(a.time, b.time), screen: maxMap(a.screen, b.screen), extra: maxMap(a.extra, b.extra), recs: maxMap(a.recs, b.recs),
      investigations: unionBy(Array.isArray(a.investigations)?a.investigations:[], Array.isArray(b.investigations)?b.investigations:[], function (r) { return r.id; })
        .sort(function (x,y) { return x.t-y.t || String(x.id).localeCompare(String(y.id)); }).slice(-120),
      lab: maxMap(a.lab, b.lab), read: maxMap(a.read, b.read), rounds: maxMap(a.rounds, b.rounds), watched: maxMap(a.watched, b.watched),
      placed: T.map(a.placed, b.placed, set.placed), notyet: T.map(a.notyet, b.notyet, set.notyet, function (p, q) { return revision(p, q, 't'); }), units: mergeUnits(a.units, b.units), obs: unionBy(a.obs, b.obs, JSON.stringify),
      pending: T.list(LS.pending, a.pending, b.pending, set.pending, function (p, q) { return revision(p, q, 't'); }).filter(function (claim) {
        return String(claim.id).indexOf('transfer:')!==0 || !(a.obs||[]).concat(b.obs||[]).some(function(x){return x.id===claim.id;});
      }), pin: T.list(LS.pin, a.pin, b.pin, set.pin),
      hist: unionBy(a.hist, b.hist, JSON.stringify),
      sheets: Print.limitSheets(sheets),
      exams: unionBy(a.exams, b.exams, function (x) { return x.r + x.y + x.t; }), papers: unionBy(a.papers, b.papers, function (x) { return x.r + x.t; }),
      certs: unionBy(a.certs, b.certs, function (x) { return x.r + x.y; }, function (p, q) { return q.p > p.p ? q : p; }),
      cards: T.list(LS.cards, a.cards, b.cards, set.cards, function (p, q) { return p.u || q.u ? T.last(p, q) : (q.next || 0) > (p.next || 0) ? q : p; }),
      books: T.list(LS.books, a.books, b.books, set.books, function (p, q) { return p.u || q.u ? T.last(p, q) : (q.at || 0) > (p.at || 0) ? q : p; }),
      work: T.list(LS.work, a.work, b.work, set.work, mergeWork).filter(function (w) { var id = Sync.workId(w); return !deletedWork[id] || (set.work || {})[T.key(id)] > deletedWork[id]; }),
      deletedWork: Object.keys(deletedWork).length ? deletedWork : undefined
    });
    ['hist', 'sheets', 'exams', 'papers', 'certs', 'cards', 'books', 'work', 'obs', 'pending', 'pin'].forEach(function (k) { if (!a[k] && !b[k]) delete o[k]; });
    if (!a.pin && !b.pin) o.pin = undefined;
    if (Object.keys(set).length) o.set = set; else delete o.set;
    /* the week's goal and how it went are written together, so the later writing stands whole */
    if (a.weekly && b.weekly) o.weekly = revision(a.weekly, b.weekly, 't');
    if (a.seenWeek || b.seenWeek) o.seenWeek = Math.max(a.seenWeek || 0, b.seenWeek || 0);
    mergeActivity(a, b, o);
    if (a.wb || b.wb) o.wb = Book.merge(a.wb, b.wb);
    if (a.labNotes || b.labNotes) o.labNotes = window.LAB && LAB.merge ? LAB.merge(a.labNotes, b.labNotes) : Object.assign({}, b.labNotes || {}, a.labNotes || {});
    if (a.mexam || b.mexam) o.mexam = window.ExamMath ? ExamMath.merge(a.mexam, b.mexam) : a.mexam || b.mexam;
    /* the tutor's notes: this device's mode and week stand; what was put away, dismissed or reported on either is kept */
    if (a.tut || b.tut) {
      var ta = a.tut || {}, tb = b.tut || {};
      o.tut = Object.assign({}, tb, ta, { hide: maxMap(ta.hide, tb.hide), rest: maxMap(ta.rest, tb.rest), ways: maxMap(ta.ways, tb.ways), seen: maxMap(ta.seen, tb.seen),
        flags: unionBy(ta.flags, tb.flags, function (f) { return f.id + '|' + f.s; }, function (p, q) { return q.done && !p.done ? q : p; }).slice(-40) });
      /* the newer choice of how the days are chosen wins whole, its week with it */
      var tn = (tb.at || 0) > (ta.at || 0) ? tb : ta; ['mode', 'at', 'week'].forEach(function (k) { if (tn[k] != null) o.tut[k] = tn[k]; else delete o.tut[k]; });
    }
    var sources = {}, takes = {};
    Object.keys(o.recs).forEach(function (verse) {
      if (!/^\d{1,3}:\d{1,3}$/.test(verse)) return;
      var at = a.recs && +a.recs[verse] === +o.recs[verse] && Voice.recordingTake(a, verse);
      var bt = b.recs && +b.recs[verse] === +o.recs[verse] && Voice.recordingTake(b, verse);
      if (at || bt) { takes[verse] = at && bt ? revision(at, bt, 't') : at || bt; return; }
      var ids = [];
      if (a.recs && +a.recs[verse] === +o.recs[verse]) ids = Voice.recSources(a, verse, localId);
      if (b.recs && +b.recs[verse] === +o.recs[verse]) ids = ids.concat(Voice.recSources(b, verse, remoteId));
      ids = Array.from(new Set(ids));
      // The file keeps the source profile ID, even if the two learner records were joined under a different ID.
      if (ids.length > 1 || (ids.length === 1 && ids[0] !== localId)) sources[verse] = { t: +o.recs[verse], ids: ids };
    });
    if (Object.keys(takes).length) o.recTakes = takes;
    else delete o.recTakes;
    if (Object.keys(sources).length) o.recSources = sources;
    else delete o.recSources;
    return o;
  }
  /* pure: two states in, the joined state and what changed out */
  Sync.merge = function (mine, theirs, withFiles) {
    var S = JSON.parse(JSON.stringify(mine)), report = [], data = theirs.data || {};
    var deleted = maxMap(S.deletedProfiles, theirs.deletedProfiles), kept = maxMap(S.keptProfiles, theirs.keptProfiles), alive = function (id) { return T.alive(id, deleted, kept); };
    var links = Object.assign(Object.create(null), theirs.profileLinks || {}, S.profileLinks || {});
    function canonical(id) {
      var seen = new Set();
      while (typeof links[id] === 'string' && links[id] !== id) {
        if (seen.has(id)) return Array.from(seen).sort()[0];
        seen.add(id); id = links[id];
      }
      return id;
    }
    if (Object.keys(links).length) S.profileLinks = links;
    if (Object.keys(deleted).length) S.deletedProfiles = deleted;
    if (Object.keys(kept).length) S.keptProfiles = kept;
    theirs = JSON.parse(JSON.stringify(theirs)); data = theirs.data || {};   /* what is joined is never shared with the file it came from */
    S.profiles = S.profiles.filter(function (p) {
      var keep = alive(p.id) && alive(canonical(p.id));
      if (!keep) delete S.data[p.id];
      return keep;
    });
    function mergeProfile(tp, source, summarize) {
      var id = canonical(tp.id);
      if (!id || !alive(tp.id) || !alive(id)) return;
      var lp = S.profiles.find(function (p) { return p.id === id; });
      var fresh = !lp;
      if (fresh) { lp = JSON.parse(JSON.stringify(tp)); lp.id = id; S.profiles.push(lp); }
      else {
        /* the first version kept only an Arabic book, as arBook */
        [lp, tp].forEach(function (p) { if (p.arBook) { p.courses = Object.assign({ arabic: p.arBook }, p.courses); delete p.arBook; } });
        /* two profiles a parent has joined into one: the one they kept is right about its own name and settings */
        T.person(lp, tp, tp.id !== id);
        var sets = T.sets(lp.set, tp.set) || {}, PL = T.LISTS.person; if (Object.keys(sets).length) lp.set = sets;
        if (lp.exams || tp.exams) lp.exams = T.list(PL.exams, lp.exams, tp.exams, sets.exams);
        if (lp.promises || tp.promises) lp.promises = T.list(PL.promises, lp.promises, tp.promises, sets.promises, function (p, q) { var o = Object.assign({}, q, p); ['fired', 'shown', 'kept'].forEach(function (f) { if (p[f] || q[f]) o[f] = Math.min(p[f] || Infinity, q[f] || Infinity); }); return o; });
      }
      var a = S.data[lp.id], b = source[tp.id], before = a ? Object.keys(a.keys || {}).filter(function (k) { return a.keys[k].forged; }).length : 0, beforeA = a && a.hifz && a.hifz.u ? Object.keys(a.hifz.u).length : 0, ledA = a && a.led ? a.led.length : 0;
      if (b) S.data[lp.id] = mergeChild(a, b, lp.id, tp.id);
      var d = S.data[lp.id] || {}, after = Object.keys(d.keys || {}).filter(function (k) { return d.keys[k].forged; }).length;
      if (summarize) report.push({ id: lp.id, name: lp.name, fresh: fresh, lessons: after - before, ayat: (d.hifz && d.hifz.u ? Object.keys(d.hifz.u).length : 0) - beforeA, events: (d.led || []).length - ledA });
    }
    S.profiles.slice().forEach(function (p) {
      var id = canonical(p.id);
      if (id === p.id) return;
      mergeProfile(p, S.data, false);
      S.profiles = S.profiles.filter(function (other) { return other !== p; });
      delete S.data[p.id];
    });
    S.cur = canonical(S.cur);
    if (!S.profiles.some(function (p) { return p.id === S.cur; })) S.cur = S.profiles.length ? S.profiles[0].id : null;
    (theirs.profiles || []).forEach(function (p) { mergeProfile(p, data, true); });
    /* links always travel; files travel only inside a family file that carries them */
    var FL = T.LISTS.family, fs = T.sets(S.set, theirs.set) || {}; if (Object.keys(fs).length) S.set = fs;
    S.media = T.list(FL.media, S.media, (theirs.media || []).filter(function (m) { return withFiles || m.kind === 'youtube'; }), fs.media, function (p, q) { return p.u || q.u ? T.last(p, q) : p; });
    /* the parent's own name, and the family's days off */
    T.shared(S, theirs);
    /* a challenge from the group: one try for each learner, whichever device they took it on */
    if (S.challenges || theirs.challenges) S.challenges = T.list(FL.challenges, S.challenges, theirs.challenges, fs.challenges, function (p, q) {
      var res = Object.assign({}, q.res, p.res); Object.keys(q.res || {}).forEach(function (id) { var x = (p.res || {})[id], y = q.res[id]; if (x && y) res[id] = !x.incomplete !== !y.incomplete ? (x.incomplete ? y : x) : (y.t || 0) < (x.t || 0) ? y : x; });
      return Object.assign({}, q, p, { res: res });
    }).slice(-30);
    /* courses (Arabic books and others) travel with the family: a book entered on one device is there on the other, lesson by lesson, the fuller one kept */
    var off = function (b) { return (fs.books || {})[T.key(b.id)] < 0; };
    if (Array.isArray(S.books)) S.books = S.books.filter(function (b) { return !off(b); });
    if (Array.isArray(theirs.books)) {
      if (!Array.isArray(S.books)) S.books = [];
      theirs.books.forEach(function (tb) {
        if (off(tb)) return;
        var lb = S.books.filter(function (b) { return b.id === tb.id; })[0];
        if (!lb) { S.books.push(JSON.parse(JSON.stringify(tb))); return; }
        (tb.lessons || []).forEach(function (tl) {
          var ll = (lb.lessons || []).filter(function (x) { return x.n === tl.n; })[0], size = function (x) { return x ? (x.words || []).length + (x.sents || []).length + (x.grammar || []).length + (x.qs || []).length : 0; };
          if (!ll) lb.lessons.push(JSON.parse(JSON.stringify(tl))); else if ((tl.modifiedAt || ll.modifiedAt) ? revision(tl, ll, "modifiedAt") === tl : size(tl) > size(ll)) Object.assign(ll, JSON.parse(JSON.stringify(tl)));
        });
        lb.lessons.sort(function (x, y) { return x.n - y.n; });
        /* its name, subject and year: the later change */
        if ((tb.u || 0) > (lb.u || 0)) Object.keys(tb).forEach(function (k) { if (k !== 'lessons') lb[k] = tb[k]; });
        if (!lb.room && tb.room) lb.room = tb.room; if (lb.y == null && tb.y != null) lb.y = tb.y;
      });
    }
    S.lastSync = A.now().getTime();
    return { S: S, report: report };
  };
  /* ---------- the phone and the family's computer, on the home Wi-Fi (Android with Miftāḥ for Windows) ---------- */
  var B = function () { return window.AndroidBridge && window.AndroidBridge.lanInfo ? window.AndroidBridge : null; };
  Sync.lan = function () { var b = B(); if (!b) return null; try { return JSON.parse(b.lanInfo()); } catch (e) { return null; } };
  /* a record from outside: checked whole before anything here is touched. info.why and info.faults say what was wrong */
  Sync.readFamily = function (txt, info) {
    info = info || {}; info.faults = [];
    var state = Sync.parse(txt);
    if (!state || !Array.isArray(state.profiles) || state.profiles.some(function (p) {
      return !p || typeof p.id !== 'string' || !/^[a-z0-9_-]{1,96}$/i.test(p.id) || typeof p.name !== 'string' || !p.name.trim();
    }) || new Set(state.profiles.map(function (p) { return p.id; })).size !== state.profiles.length ||
        (state.data != null && (typeof state.data !== 'object' || Array.isArray(state.data)))) {
      throw new Error('Invalid family record');
    }
    var got = A.Record.check(state); info.why = got.fatal; info.faults = got.faults;
    if (got.fatal) throw new Error('Unreadable family record: ' + got.fatal);
    return got.state;
  };
  var restoreKey = 'miftah.before-restore';
  Sync.saveRestorePoint = function () {
    var text = JSON.stringify(Sync.recordOut());
    if (A.N.has()) return A.N.call('saveRestorePoint', text) === true;
    try { localStorage.setItem(restoreKey, text); return localStorage.getItem(restoreKey) === text; } catch (e) { return false; }
  };
  Sync.loadRestorePoint = function () {
    if (A.N.has()) return A.N.call('loadRestorePoint');
    try { return localStorage.getItem(restoreKey); } catch (e) { return null; }
  };
  Sync.recordOut = function () { if (A.flushDraft) A.flushDraft(); T.stamp(); var c = Object.assign({}, A.S); delete c.pin; delete c.gate; delete c.upd; delete c.activityDevice; delete c.recordNote; c.recordFormat = A.Record.FORMAT; return c; };
  Sync.stateOut = function () { return JSON.stringify(Object.assign(Sync.recordOut(), { familyFile: 1 })); };
  Sync.lanNow = function (quiet) { var b = B(), i = Sync.lan(); if (!b || !i || !i.paired || Sync.busy || Files.busy() || pendingLan || !Sync.canJoin()) return false; Sync.busy = true; b.lanSync(Sync.stateOut(), !!quiet); return true; };
  var WHY = {
    away: ['Could not find your computer. Make sure Miftāḥ is open on it and both devices are on the same Wi-Fi.', 'لم يُعثر على حاسوبك. هل مفتاح مفتوح عليه، على الشبكة نفسها؟'],
    forgotten: ['Your computer no longer recognises this phone. Pair them again.', 'لم يعد الحاسوب يعرف هذا الهاتف. اقرنهما من جديد.'],
    code: ['That code is wrong or expired. Create a new one on your computer.', 'الرمز غير صحيح أو انتهى. أنشئ رمزًا جديدًا على الحاسوب.'],
    locked: ['Too many attempts. Create a new code on your computer.', 'محاولات كثيرة. أنشئ رمزًا جديدًا على الحاسوب.'],
    home: ['Only computers on your home Wi-Fi network can be paired.', 'لا يُقرن إلا حاسوب على شبكة بيتك.'],
    fail: ['Something went wrong. Please try again in a moment.', 'لم ينجح ذلك. حاول بعد لحظة.']
  };
  Sync.why = function (w) { return L(WHY[w] || WHY.fail); };
  var pendingLan = null, ignoreLan = false;
  Sync.resetPending = function () { pendingLan = null; ignoreLan = Sync.busy; };
  Sync.canJoin = function (navigating) {
    return /^(?:|home|who|welcome|rooms|parent|parent\/settings|desk\/link|desk\/pc)$/.test(A.route()) &&
      !$('[role="dialog"][aria-modal="true"]:not([inert])') && (navigating || !(document.activeElement && document.activeElement.matches('input, textarea, select, [contenteditable="true"]')));
  };
  function applyLan(payload, render) {
    try {
      if (A.flushDraft) A.flushDraft();
      T.stamp(); var o = Sync.readFamily(payload.merged), r = Sync.merge(A.S, o, true); A.adopt(r.S);
      Files.changed();
      if (render) A.rerender();
      var gotL = r.report.reduce(function (n, x) { return n + Math.max(0, x.lessons) + Math.max(0, x.ayat); }, 0);
      A.saveNow(function (ok) {
      if (!ok) { A.toast(L(['Joined with', 'دُمج مع']) + ' ' + payload.name + '. ' + L(['Not saved on this device yet.', 'لكنه لم يُحفظ على هذا الجهاز بعد.']), 'bad'); return; }
      if (!payload.quiet || gotL) A.toast(L(['Synced with', 'تم الدمج مع']) + ' ' + payload.name +
        (gotL ? ' · +' + A.num(gotL) : ''));
      /* the record is safe: now the photos and recordings it uses, each one confirmed */
      Files.copy(!!payload.quiet);
      });
    } catch (e) { if (!payload.quiet) A.toast(L(WHY.fail), 'bad'); }
  }
  Sync.applyPending = function (navigating) {
    if (!Sync.canJoin(navigating)) return;
    if (navigating) setTimeout(quiet, 500);
    if (!pendingLan) return;
    var payload = pendingLan;
    pendingLan = null;
    applyLan(payload, false);
  };
  window.__native.onLanSynced = function (ok, merged, name, got, sent, quiet) {
    Sync.busy = false;
    if (ignoreLan) { ignoreLan = false; return; }
    if (!ok) { if (!quiet || name === 'forgotten') A.toast(L(WHY[name] || WHY.fail), 'bad'); return; }
    var payload = { merged: merged, name: name, got: got, quiet: quiet };
    if (Sync.canJoin()) applyLan(payload, true);
    else pendingLan = payload;
  };
  window.__native.onLanPaired = function (ok, name, err) {
    var st = $('#sy-st'); if (st) st.textContent = '';
    if (!ok) { A.toast(L(WHY[err] || WHY.fail), 'bad'); var go = $('#sy-pair'); if (go) go.disabled = false; return; }
    A.closeSheet(); A.toast(L(['Paired with', 'اقترن مع']) + ' ' + name, 'ok'); setTimeout(function () { Sync.lanNow(false); }, 300);
  };
  window.__native.onLanFound = function (list) {
    var box = $('#sy-found'); if (!box) return;
    var st = $('#sy-st'); if (st) st.textContent = list.length ? '' : L(['No computer found. Make sure Miftāḥ is open on your PC with “Let my phone find this computer” turned on.', 'لم يُعثر على شيء. هل مفتاح مفتوح على الحاسوب، مع تفعيل «دع هاتفي يجد هذا الحاسوب»؟']);
    box.innerHTML = list.map(function (c, i) { return '<button class="li sy-pc" data-i="' + i + '">' + A.icon('grown', 22) + '<span class="grow"><b>' + esc(c.name) + '</b><small>' + esc(c.ip) + (c.pairing ? ' · ' + esc(L(['showing a code', 'يعرض رمزًا'])) : '') + '</small></span>' + A.icon('next', 18) + '</button>'; }).join('');
    A.$$('.sy-pc', box).forEach(function (b) { b.onclick = function () { askCode(list[+b.dataset.i]); }; });
  };
  function askCode(pc) {
    var box = $('#sy-lan'); if (!box) return;
    box.innerHTML = '<p class="sy-p">' + esc(L(['Enter the pairing code shown on', 'أدخل رمز الاقتران الظاهر على'])) + ' <b>' + esc(pc.name) + '</b></p><input class="tin sy-code" id="sy-code" autocomplete="off" spellcheck="false" autocapitalize="off" maxlength="48" dir="ltr" aria-label="' + esc(L(['Pairing code', 'رمز الاقتران'])) + '"><button class="btn pri wide" id="sy-pair" style="margin-top:10px">' + esc(L(['Pair', 'اقرن'])) + '</button><small class="sy-st" id="sy-st"></small>';
    var i = $('#sy-code', box), go = $('#sy-pair', box); i.focus();
    var send = function () { var c = i.value.toLowerCase().replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }).replace(/[\s-]/g, ''); if (!/^[a-f0-9]{32}$/.test(c)) { A.need(i, L(['That code is not complete yet', 'الرمز غير مكتمل بعد'])); return; } go.disabled = true; $('#sy-st', box).textContent = L(['Pairing…', 'جارٍ الاقتران…']); B().lanPair(pc.ip, pc.port || 47731, pc.id, c); };
    go.onclick = send; i.onkeydown = function (e) { if (e.key === 'Enter') send(); };
  }
  function lanBlock() {
    var i = Sync.lan(); if (!i) return '';
    if (i.paired) return '<div class="sy-lan" id="sy-lan"><div class="li sy-pc on">' + A.icon('grown', 22) + '<span class="grow"><b>' + esc(i.name) + '</b><small>' + esc(L(['Syncs automatically on home Wi-Fi', 'يندمج وحده في البيت'])) + (i.last ? ' · ' + esc(new Date(i.last).toLocaleString(A.ar() ? 'ar-u-nu-arab' : 'en', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' })) : '') + '</small></span></div><button class="btn pri wide" id="sy-now">' + esc(L(['Sync with my computer now', 'ادمج مع حاسوبي الآن'])) + '</button><button class="btn ghost sm" id="sy-forget">' + esc(L(['Forget this computer', 'انسَ هذا الحاسوب'])) + '</button></div>';
    return '<div class="sy-lan" id="sy-lan"><button class="btn pri wide" id="sy-find">' + esc(L(['Find my computer', 'ابحث عن حاسوبي'])) + '</button><small class="sy-st" id="sy-st">' + esc(L(['Miftāḥ for Windows, on the same Wi-Fi', 'مفتاح لويندوز على الشبكة نفسها'])) + '</small><div id="sy-found"></div><button class="sy-manual" id="sy-man">' + esc(L(['Enter IP address manually', 'اكتب عنوانه بدلًا من ذلك'])) + '</button></div>';
  }
  function bindLan(sh) {
    var f = $('#sy-find', sh); if (f) f.onclick = function () { f.disabled = true; $('#sy-st', sh).textContent = L(['Searching your Wi-Fi…', 'يبحث في شبكتك…']); B().lanFind(); setTimeout(function () { f.disabled = false; }, 2600); };
    var m = $('#sy-man', sh); if (m) m.onclick = function () {
      var box = $('#sy-lan', sh);
      box.innerHTML = '<p class="sy-p">' + esc(L(['You can find the IP address and code on your PC under Phone and computer.', 'العنوان والرمز على الحاسوب في «الهاتف والحاسوب».'])) + '</p><input class="tin" id="sy-ip" inputmode="decimal" placeholder="192.168.1.20" dir="ltr"><button class="btn ghost wide" id="sy-ipgo" style="margin-top:8px">' + esc(L(['Continue', 'متابعة'])) + '</button><small class="sy-st" id="sy-st"></small><div id="sy-found"></div>';
      $('#sy-ipgo', box).onclick = function () { var ip = $('#sy-ip', box).value.trim(); if (!/^\d{1,3}(\.\d{1,3}){3}$/.test(ip)) { A.need($('#sy-ip', box), L(['Type the address as your computer shows it, like 192.168.1.20', 'اكتب العنوان كما يظهر على حاسوبك، مثل 192.168.1.20'])); return; } $('#sy-st', box).textContent = L(['Connecting to that computer…', 'يسأل ذلك الحاسوب…']); B().lanProbe(ip); };
    };
    var n = $('#sy-now', sh); if (n) n.onclick = function () { A.closeSheet(); if (Sync.lanNow(false)) A.toast(L(['Syncing…', 'جارٍ الدمج…']), 'busy'); };
    var g = $('#sy-forget', sh); if (g) g.onclick = function () { B().lanForget(); A.closeSheet(); A.toast(L(['Forgotten', 'نُسي']), 'ok'); };
  }
  /* at home, a paired phone joins quietly when Miftāḥ opens or comes back, at most every ten minutes */
  var lastQuietAttempt = 0;
  function quiet() {
    var i = Sync.lan(), now = Date.now();
    if (i && i.paired && now - Math.max(i.last || 0, lastQuietAttempt) > 10 * 60000 && A.S && A.S.profiles.length &&
        Sync.lanNow(true)) lastQuietAttempt = now;
  }
  setTimeout(quiet, 4000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) setTimeout(quiet, 1500); });

  /* ---------- the sheet ---------- */
  Sync.open = function () {
    var last = A.S.lastSync, when = last ? new Date(last).toLocaleDateString(A.ar() ? 'ar-u-nu-arab' : 'en', { day: 'numeric', month: 'short' }) : '';
    A.sheet(L(['Sync with another device', 'جهازك الآخر']), '<div class="sy">' + (B() ? '<h4 class="sy-h">' + esc(L(['My computer', 'حاسوبي'])) + '</h4>' + lanBlock() + Files.card(true) + '<h4 class="sy-h">' + esc(L(['Or share a file', 'أو بملف'])) + '</h4>' : '') + '<button class="btn pri wide" id="sy-out">' + esc(L(['Export to another device', 'أرسل إلى جهازي الآخر'])) + '</button><ol class="sy-how"><li>' + esc(L(['Send using Quick Share, Bluetooth, or WhatsApp', 'اختر المشاركة السريعة أو البلوتوث أو واتساب'])) + '</li><li>' + esc(L(['Open the file with Miftāḥ on the other device', 'في الجهاز الآخر افتح الملف بتطبيق مفتاح'])) + '</li></ol><button class="btn ghost wide" id="sy-in">' + esc(L(['Import a family file', 'افتح ملفًا لدي'])) + '</button>' + '<p class="sy-p">' + esc(L(['Everything your family has done and chosen is shared. Language, look, sounds and the parent PIN stay separate on each device.', 'يُشارَك كل ما أنجزته الأسرة واختارته. أما اللغة والمظهر والأصوات ورمز وليّ الأمر فلكل جهاز إعداداته.'])) + '</p>' + (when ? '<small class="sy-last">' + esc(L(['Last synced', 'آخر دمج'])) + ' · ' + esc(when) + '</small>' : '') + '</div>', function (sh) {
      bindLan(sh); Files.bind(sh);
      $('#sy-out', sh).onclick = function () {
        A.closeSheet(); if (A.N.has()) { Files.send('share'); return; }
        var json = Sync.stateOut(); { var u = URL.createObjectURL(new Blob([json], { type: 'application/json' })), a = document.createElement('a'); a.href = u; a.download = 'miftah-family.json'; a.click(); setTimeout(function () { URL.revokeObjectURL(u); }, 10000); }
      };
      $('#sy-in', sh).onclick = function () {
        A.closeSheet(); A.__syncIn = true;
        if (A.N.has()) { A.__syncIn = false; A.N.call('importFile', 'merge'); return; }
        var f = document.createElement('input'); f.type = 'file'; f.accept = 'application/json';
        f.oncancel = function () { A.__syncIn = false; };
        f.onchange = function () { if (!f.files || !f.files[0]) { A.__syncIn = false; return; } var r = new FileReader(); r.onload = function () { window.__native.onImport(r.result); }; r.readAsText(f.files[0]); }; f.click();
      };
    });
  };
  var import0 = window.__native.onImport;
  window.__native.onImport = function (txt, withFiles, shared, token, files) {
    if (!A.__syncIn && !shared && !token) return import0(txt);
    A.__syncIn = false;
    var discard = function () { if (token) A.N.call('finishImport', token, false); };
    function preview() {
      var o, info = {};
      try { o = Sync.readFamily(txt, info); } catch (e) { discard(); A.toast(L(info.why === 'newer' ? Sync.NEWER : ['That file could not be read', 'تعذرت قراءة الملف']), 'bad'); return; }
      var names = o.profiles.map(function (p) { return p.name; }).join(' · ');
      var attachments = withFiles ?
        L([A.num(files || 0) + ' new attachment(s) ready to copy', A.num(files || 0) + ' من المرفقات الجديدة جاهزة للنسخ']) :
        L(['This file contains learning records only.', 'يحتوي هذا الملف على سجلات التعلّم فقط.']);
      A.sheet(L(['Merge family records?', 'هل تدمج سجلات الأسرة؟']), '<p>' + esc(names) + '</p><p>' + esc(attachments) + '</p>' + (info.faults.length ? '<p><b>' + esc(L(Sync.PARTLY)) + '</b></p>' : '') +
        '<button class="btn pri wide" id="family-join-confirm">' + esc(L(['Merge records', 'ادمج السجلات'])) + '</button>', function (sheet) {
        $('#family-join-confirm', sheet).onclick = function () {
          if (!A.grownOpen()) { A.closeSheet(); return; }
          try {
            if (A.flushDraft) A.flushDraft();
            T.stamp();
            var result = Sync.merge(A.S, o, withFiles);
            if (token && A.N.call('finishImport', token, true) !== true) throw new Error('Attachment copy failed');
            token = 0;
            A.adopt(result.S);
            if (withFiles) Files.changed();
            A.closeSheet();
            A.saveNow(function (ok) {
              if (!ok) { A.toast(A.T('Not saved'), 'bad'); return; }
              A.toast(L(['Family records merged.', 'دُمجت سجلات الأسرة.']), 'ok');
            });
            A.go('parent', {replace:true});
          } catch (e) { A.closeSheet(); A.toast(L(['Could not merge that file.', 'تعذّر دمج الملف']), 'bad'); }
        };
      }, { onClose: discard });
    }
    if (!A.grownOpen()) A.askGrown(preview);
    else preview();
  };
})();
