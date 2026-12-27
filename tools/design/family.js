/* The sample family inside the design-review file (tools/design/build.py): the five children of tools/school-seed.js, with six weeks of ordinary life round
   their lessons: time spent, Qurʾān, workbook pages, papers, a notebook from the Lab, essays, flashcards, promises and things waiting for a grown-up.
   Invented people. Made once by tools/design/state.js in a fresh page on localhost; never part of the app. */
function designFamily() {
  const DAY = 864e5, end = new Date(2026, 11, 23, 10, 0).getTime(), at = (back, h) => new Date(2026, 11, 23 - back, h || 10, 0).getTime();
  seedSchool({ cur: 'kid2' });
  Object.assign(A.S, { grown: { name: 'Amina', role: 'parent' }, motion: 'calm', theme: 'light', lang: 'en', savedAt: end, created: '2026-09-01', lastSync: at(0, 8), lastBackup: at(1, 20) });
  [0, 2, 4].forEach(i => { A.S.profiles[i].g = 'f'; });
  const rng = A.rng(7), kid = i => A.S.data['kid' + i], who = i => A.S.profiles[i];

  /* ---------- time, day by day, the way the app counts it ---------- */
  const mins = [14, 26, 44, 68, 92];
  for (let back = 42; back > 0; back--) {
    A.clock = at(back, 9); const wd = new Date(A.clock).getDay();
    A.S.profiles.forEach((p, i) => {
      if (wd === 6 && rng() < .7 || rng() < .08) return;
      const m = mins[i] * (wd === 5 ? .55 : 1) * (.7 + rng() * .55);
      A.Sync.track(A.D(p.id), 'time', Math.round(m * 6e4)); A.Sync.track(A.D(p.id), 'screen', Math.round(m * .8 * 6e4));
    });
  }

  /* ---------- the Qurʾān: marked by a person, one portion a day (Hifz.mark, Hifz.advance) ---------- */
  A.S.profiles.forEach((p, i) => {
    if (!i) return;
    A.S.cur = p.id; Hifz.state(p.id);
    const every = [0, 3, 2, 2, 1][i], stop = [0, 60, 90, 120, 160][i];
    for (let back = 40, done = 0; back > 0 && done < stop; back--) {
      A.clock = at(back, 8);
      const t = Hifz.today(p.id);
      t.sabqi.concat(t.manzil).forEach(k => { const [s, a] = k.split(':').map(Number); Hifz.mark(s, a, rng() < .82 ? 2 : 1, rng() < .5 ? 'parent' : 'self', p.id); });
      if (back % every || !t.sabaq) continue;
      for (let a = t.sabaq.from; a <= t.sabaq.to; a++) { Hifz.mark(t.sabaq.s, a, 2, 'parent', p.id); done++; }
      Hifz.advance(t.sabaq.to, p.id);
    }
  });

  /* ---------- handwriting: digits and a small drawing as pen strokes on the workbook's own page (1000 units wide) ---------- */
  const DIGIT = {
    0: [[[.5, 0], [.15, .2], [.05, .55], [.2, .92], [.5, 1], [.85, .85], [.95, .5], [.8, .12], [.5, 0]]], 1: [[[.35, .15], [.55, 0], [.55, 1]]],
    2: [[[.1, .22], [.35, 0], [.75, .05], [.85, .3], [.55, .65], [.08, 1], [.92, .97]]], 3: [[[.12, .08], [.6, 0], [.85, .22], [.42, .46], [.88, .68], [.65, .97], [.1, .95]]],
    4: [[[.6, 0], [.1, .65], [.92, .62]], [[.68, .35], [.64, 1]]], 5: [[[.8, .02], [.25, .02], [.2, .42], [.65, .4], [.9, .68], [.6, .98], [.1, .92]]],
    6: [[[.75, .02], [.3, .3], [.1, .7], [.4, 1], [.82, .85], [.75, .55], [.35, .52], [.14, .72]]], 7: [[[.08, .04], [.9, .02], [.4, 1]]],
    8: [[[.75, .15], [.4, 0], [.18, .22], [.75, .62], [.7, .95], [.3, .97], [.2, .7], [.72, .32], [.75, .15]]], 9: [[[.82, .25], [.45, .02], [.15, .25], [.4, .5], [.82, .28], [.72, 1]]]
  };
  const wob = n => (rng() - .5) * n;
  const pen = (pts, c, w, t) => { const p = []; pts.forEach((q, i) => { if (i) { const o = pts[i - 1]; for (let k = 1; k < 4; k++) p.push([o[0] + (q[0] - o[0]) * k / 4 + wob(1.2), o[1] + (q[1] - o[1]) * k / 4 + wob(1.2)]); } p.push(q); }); return Pen.pack({ t: t || 'p', c: c || 'b', w: w || 5, p }); };
  const digit = (n, x, y, c, s) => DIGIT[n].map(l => pen(l.map(q => [x - 11 + q[0] * 22 * (s || 1) + wob(2), y - 15 + q[1] * 30 * (s || 1) + wob(2)]), c, 4));
  const num = (txt, x, y, c) => [].concat(...String(txt).split('').map((n, i) => digit(n, x + i * 44, y, c)));
  const book = (i, id, d) => { const [skill, page] = id.split('~'), pg = page || (Book.pages(skill)[0] || {}).id; if (!pg) throw Error('no workbook page for ' + skill); A.D(who(i).id).wb = Object.assign(A.D(who(i).id).wb || {}, { [skill + '~' + pg]: d }); };
  const sums = [].concat(num(275, 247, 257), num(266, 753, 257), num(356, 247, 763));
  book(2, 'm.subCol', { t: at(0, 9), s: sums, x: [], sd: 1 });
  const oval = (cx, cy, rx, ry, n) => Array.from({ length: n + 1 }, (_, k) => [cx + Math.cos(k / n * 6.283) * rx + wob(5), cy + Math.sin(k / n * 6.283) * ry + wob(5)]);
  const plant = [pen([[500, 760], [496, 640], [506, 520], [498, 400]], 'g', 9), pen(oval(420, 520, 78, 34, 14), 'g', 6), pen(oval(585, 460, 80, 34, 14), 'g', 6), pen(oval(500, 350, 60, 60, 16), 'r', 7), pen(oval(500, 350, 22, 22, 10), 'o', 7),
    pen([[498, 765], [440, 830], [410, 880]], 'k', 5), pen([[500, 765], [505, 840], [498, 900]], 'k', 5), pen([[502, 765], [560, 825], [600, 870]], 'k', 5), pen([[200, 762], [380, 756], [620, 764], [810, 758]], 'k', 5)];
  book(2, 's3.moon~free', { t: at(2, 11), s: plant, x: [{ x: 110, y: 110, w: 780, s: 34, c: 'k', t: 'The plant on our kitchen window. The roots drink first.' }], ask: at(2, 11) });
  book(2, 'm4.area~free', { t: at(6), s: num(12, 300, 300).concat(num(24, 300, 380), [pen([[180, 220], [560, 214], [566, 520], [176, 526], [180, 220]], 'b', 6)]), x: [{ x: 110, y: 620, w: 780, s: 32, c: 'k', t: 'Our rug is 4 m by 6 m. Area = 24 square metres.' }], mt: at(5, 19), mk: [pen([[640, 330], [680, 380], [770, 250]], 'r', 9)], mx: [{ x: 600, y: 420, w: 330, s: 30, c: 'r', t: 'Lovely measuring!' }], ask: at(6, 11), seen: at(4) });
  book(1, 'm.count10~free', { t: at(1), s: [].concat(...[1, 2, 3, 4, 5].map((n, i) => digit(n, 220 + i * 130, 260, 'b', 2.4))).concat([1, 2, 3, 4, 5].map((n, i) => pen(oval(240 + i * 130, 480, 36, 36, 12), 'o', 7))), x: [], ask: at(1, 11) });
  book(3, 's7.speed~free', { t: at(3), s: [pen([[180, 780], [820, 780]], 'k', 5), pen([[180, 780], [180, 240]], 'k', 5), pen([[180, 780], [380, 610], [560, 470], [790, 280]], 'b', 6)], x: [{ x: 110, y: 100, w: 780, s: 32, c: 'k', t: 'Distance and time: Bilal cycling to the park, 3 km in 12 minutes.' }] });
  book(4, 'x10b.blood~free', { t: at(4), s: [], x: [{ x: 110, y: 120, w: 780, s: 30, c: 'k', t: 'Arteries: thick walls, high pressure, away from the heart. Veins: valves, low pressure, back to the heart. Capillaries: one cell thick, so oxygen can cross.' }], self: 2 });

  /* ---------- papers, year exams, certificates ---------- */
  const paper = (i, r, back, p, n) => (kid(i).papers = kid(i).papers || []).push({ r, t: at(back, 15), p, n: n || 10, s: 900 });
  [['math', 33, 62], ['science', 28, 70], ['math', 21, 71], ['english', 16, 74], ['math', 9, 83], ['science', 4, 81]].forEach(x => paper(3, ...x));
  [['math', 35, 58], ['science', 30, 66], ['english', 25, 72], ['math', 18, 69], ['computing', 12, 84], ['science', 8, 78], ['math', 3, 82]].forEach(x => paper(4, ...x));
  [['math', 14, 80], ['english', 7, 90]].forEach(x => paper(2, ...x));
  kid(2).exams = [{ r: 'math', y: 4, t: at(20), p: 85, n: 20, weak: [] }]; kid(2).certs = [{ r: 'math', y: 4, t: at(20), p: 85 }];
  kid(4).exams = [{ r: 'science', y: 9, t: at(24), p: 90, n: 20, weak: [] }]; kid(4).certs = [{ r: 'science', y: 9, t: at(24), p: 90 }];

  /* ---------- the older two: essays, cards, books, exams ahead ---------- */
  const essay = 'A quiet street teaches you to listen. On ours, the first sound of the morning is the baker lifting his shutters, and the second is my grandmother telling the cat to be patient.\n\nI used to think a place was its buildings. Now I think it is the order in which things happen there.';
  kid(4).work = [{ id: 'w1', title: 'The street where I live', text: essay, plan: 'Main point: a place is its habits.\n1. morning sounds\n2. who lives here\n3. what changed', t: at(1, 16), shared: true, versions: [{ t: at(6), text: 'Our street is quiet. There is a baker and a cat.' }], check: [true, true, false] },
    { id: 'w2', title: 'Should towns ban cars on one day a week?', text: 'Cleaner air is the usual reason, but the better one is time.', plan: '', t: at(9), versions: [] }];
  kid(3).work = [{ id: 'w3', title: 'How a bicycle stays up', text: 'When a bicycle leans, the rider steers a little into the lean. The wheels come back under the weight.', plan: 'steering, balance, speed', t: at(3, 17), versions: [] }];
  const card = (f, b, deck, next) => ({ f, b, deck, next: next == null ? 0 : at(-next), gap: next ? 3 : 0 });
  kid(4).cards = [card('Artery', 'Carries blood away from the heart', 'Biology'), card('Vein', 'Carries blood back to the heart', 'Biology'), card('Inflation', 'Prices rising across the whole economy', 'Economics'), card('kitāb', 'book', 'Arabic', 2), card('Mole', '6.02 × 10²³ particles', 'Chemistry', 4)];
  kid(3).cards = [card('Speed', 'Distance ÷ time', 'Physics'), card('Algorithm', 'Steps that solve a problem', 'Computing'), card('Semicolon', 'Joins two complete sentences', 'English', 3)];
  kid(4).books = [{ title: 'The Travels of Ibn Battuta', of: 320, at: 148 }, { title: 'A Short History of Nearly Everything', of: 540, at: 62 }]; kid(3).books = [{ title: 'Treasure Island', of: 240, at: 171 }];
  who(4).exams = [{ title: 'Maths paper 1', date: '2027-01-20' }, { title: 'Biology', date: '2027-02-03' }]; who(3).exams = [{ title: 'Science test', date: '2027-01-14' }];
  kid(4).weekly = { goal: 'Finish the essay and two maths papers', review: 'Maths went better than last week.', t: at(2) }; kid(3).weekly = { goal: 'Learn to solder safely', review: '', t: at(2) };

  /* ---------- the Lab: a notebook with real trials ---------- */
  const trials = [[.3, 1, 10, 1.1], [.6, 1, 10, 1.55], [1, 1, 10, 2.01], [1, 2, 10, 2.01], [1.5, 1, 10, 2.46]].map((x, n) => Object.assign({ i: 't' + n, t: at(5, 10) + n * 6e4 }, LAB.valid(LAB.spec('pendulum'), { c: x.slice(0, 3), r: x.slice(3) })));
  [2, 3].forEach(i => { kid(i).lab = { pendulum: at(5), moon: at(8) }; kid(i).labNotes = { pendulum: { t: at(5), hy: { x: 'I think a longer string will swing more slowly.', t: at(5, 9) }, say: { x: 'It did. Making the weight heavier changed nothing.', t: at(5, 11) }, tr: trials, rm: {}, q: {}, s: [], x: [] } }; });

  /* ---------- family life ---------- */
  who(1).promises = [{ id: 'p1', what: 'A trip to the park', kind: 'forged', n: 80 }]; who(2).promises = [{ id: 'p2', what: 'A new book', kind: 'proven', n: 40 }]; who(3).promises = [{ id: 'p3', what: 'A soldering kit', kind: 'forged', n: 60, fired: at(1), shown: at(1) }];
  const mission = Object.keys(C.missions).filter(k => C.missions[k].t);
  kid(1).pending.push({ id: mission[0], t: at(0, 8), skill: C.missions[mission[0]].skill || null, title: C.missions[mission[0]].t });
  kid(2).pending.push({ id: mission[2], t: at(1, 18), skill: C.missions[mission[2]].skill || null, title: C.missions[mission[2]].t });
  Object.values(C.nursery).slice(0, 9).forEach((n, k) => kid(0).obs.push({ t: at(20 - k * 2, 11), kind: 'nursery', id: n.id, title: A.L(n.title), value: A.L(C.OBS[k % C.OBS.length]) }));
  kid(2).obs.push({ t: at(4, 17), kind: 'mission', id: mission[4], title: C.missions[mission[4]].t, by: 'parent' });

  /* ---------- today: some of it done ---------- */
  A.clock = end;
  A.S.profiles.forEach((p, i) => { A.S.cur = p.id; const pl = Plan.today(p.id); for (let k = 0; k < [1, 2, 3, 2, 0][i] && k < pl.stops.length - 1; k++) pl.stops[k].done = true; if ([1, 2, 3, 2, 0][i]) { A.Sync.track(A.D(p.id), 'time', [6, 14, 22, 19, 0][i] * 6e4); A.Sync.track(A.D(p.id), 'screen', [6, 12, 18, 16, 0][i] * 6e4); } });
  const kinds = Print.available('kid2').slice(0, 3); kinds.forEach((k, n) => { const r = Print.make(k.id, 'kid2', 4242 + n); if (r) Print.keep(r, 'kid2'); });
  /* sheets sent to her screen: one to do, one done and waiting to be looked at, one marked */
  const send = (kind, seed, back) => { A.clock = at(back, 9); const r = Print.make(kind, 'kid2', seed); if (!r) throw Error('no sheet: ' + kind); return Print.toScreen(r, 'kid2'); };
  const flat = pts => { const p = []; pts.forEach((q, i) => { if (i) { const o = pts[i - 1]; for (let k = 1; k < 4; k++) p.push(Math.round(o[0] + (q[0] - o[0]) * k / 4), Math.round(o[1] + (q[1] - o[1]) * k / 4)); } p.push(Math.round(q[0]), Math.round(q[1])); }); return p; };
  const leaf = send('journal-nature', 91, 2), draw = (pts, c) => ({ c, w: 3, p: flat(pts.map(q => [q[0] * .6 + 200, q[1] * .6 + 220])) });
  leaf.ink = { 0: [draw([[500, 760], [496, 640], [506, 520], [498, 400]], 'g'), draw(oval(420, 520, 78, 34, 14), 'g'), draw(oval(585, 460, 80, 34, 14), 'g'), draw(oval(500, 350, 60, 60, 16), 'b'), draw(oval(500, 350, 22, 22, 10), 'k'), draw([[380, 762], [620, 764]], 'k')] }; leaf.sub = at(1, 16);
  const mixed = send('practice-mixed', 92, 4); mixed.sub = at(3, 16); A.clock = at(3, 18); Print.mark(mixed.id, mixed.q.map((q, n) => n !== 3), 'kid2'); mixed.seenMark = at(3, 19);
  send('practice-math', 93, 0);
  A.S.cur = 'kid2'; A.clock = end; A.S.motion = 'calm'; A.saveNow();
  return JSON.stringify(A.S);
}
