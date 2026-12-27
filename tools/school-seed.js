/* A believable family for checks and screenshots: five ages, six weeks of history written through the real ledger functions.
   Loopback and fresh profiles only, so it can never touch a family's record. Pass its text to page.eval, then call seedSchool(). */
function seedSchool(opts) {
  opts = opts || {};
  if (A.N.has() || !['127.0.0.1', 'localhost'].includes(location.hostname)) throw Error('loopback only');
  const DAY = 864e5, end = new Date(2026, 11, 23, 10, 0).getTime();
  A.S.profiles = [['Safa', 3, 'rose'], ['Yusuf', 6, 'teal'], ['Maryam', 9, 'sapphire'], ['Bilal', 13, 'violet'], ['Huda', 16, 'emerald']].map((x, i) => ({ id: 'kid' + i, name: x[0], by: 2026 - x[1], bm: 1, bk: 1, hue: x[2], since: '2026-09-01' }));
  Object.assign(A.S, { data: {}, motion: 'off', sound: false, theme: opts.theme || 'light', lang: opts.lang || 'en', seen: { tour: 1 } });
  A.S.profiles.forEach(p => A.placeDefault && A.placeDefault(p));
  A.S.profiles.forEach((p, pi) => {
    if (!pi) return;
    A.S.cur = p.id;
    const rng = A.rng(41 + pi), rooms = ['math', 'science', 'english', 'arabic', 'deen', 'world', 'engineering', 'computing'];
    for (let back = 42; back > 0; back--) {
      A.clock = end - back * DAY;
      if (new Date(A.clock).getDay() === 6) continue;
      M.due(p.id).slice(0, 4).forEach(x => M.log(x.s, { k: rng.bool() ? 'recall' : 'recognition', ok: rng() < .84, rv: 1, e: 'understanding' }));
      for (let n = 0; n < 2; n++) {
        const sk = C.next(rooms[(back + n * 3) % rooms.length], p.id); if (!sk) continue;
        const ok = rng() < .86;
        for (let i = 0; i < 3; i++) M.log(sk.id, { k: ['recognition', 'recall', 'production'][i], ok: ok || i < 1, a: rng() < .15, e: 'understanding' });
        if (ok) { M.forge(sk.id); M.clearNotYet(sk.id); } else M.noteNotYet(sk.id);
        Flow.record(sk.id, ok, p.id, { clean: ok && rng.bool() });
      }
    }
  });
  A.clock = end; A.S.cur = opts.cur || 'kid2'; A.applyTheme(); A.saveNow();
  return A.S.profiles.map(p => p.name + ':' + M.counts(p.id).forged).join(' ');
}
if (typeof module !== 'undefined') module.exports = seedSchool.toString();
