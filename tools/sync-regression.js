const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');

const app = { now: () => new Date(2000) };
const context = vm.createContext({ window: { A: app, __native: {} }, document: { addEventListener() {} }, setTimeout() {} });
for (const name of ['record', 'track', 'print', 'sync']) {
  const source = path.join(__dirname, '../web/js/core/' + name + '.js');
  vm.runInContext(fs.readFileSync(source, 'utf8'), context, { filename: source });
  context.Print = context.window.Print;
}
{
  const source = path.join(__dirname, '../web/sims/guide.js');
  vm.runInContext(fs.readFileSync(source, 'utf8'), context, { filename: source });
  context.LAB = context.window.LAB;
}

const learner = { id: 'learner', name: 'Amina', by: 2012, bm: 3 };
const essay = { id: 'essay-1', title: 'Field notes', text: 'First observation', t: 100 };

function family(data = {}) {
  return { profiles: [learner], cur: learner.id, data: { [learner.id]: data } };
}

function join(local, remote) {
  return structuredClone(app.Sync.merge(local, remote, true).S);
}

test('a stale family copy cannot restore a deleted learner or their data', () => {
  const deleted = { profiles: [], cur: null, data: {}, deletedProfiles: { [learner.id]: 200 } };
  const stale = family({ work: [essay] });

  for (const result of [join(deleted, stale), join(stale, deleted)]) {
    assert.equal(result.profiles.some(p => p.id === learner.id), false);
    assert.equal(Object.hasOwn(result.data, learner.id), false);
    assert.notEqual(result.cur, learner.id);
    assert.equal(join(result, stale).profiles.some(p => p.id === learner.id), false);
  }
});

test('a stale family copy cannot restore a deleted essay', () => {
  const deleted = family({ work: [], deletedWork: { [essay.id]: 200 } });
  const stale = family({ work: [essay] });

  for (const result of [join(deleted, stale), join(stale, deleted)]) {
    assert.deepEqual(result.data[learner.id].work || [], []);
    assert.deepEqual(join(result, stale).data[learner.id].work || [], []);
  }
});

test('two learners with the same name and birth year keep separate work', () => {
  const other = { ...learner, id: 'other-learner', bm: 10 };
  const local = family({ work: [essay] });
  const remoteEssay = { ...essay, id: 'essay-2', text: 'Different observation' };
  const remote = { profiles: [other], cur: other.id, data: { [other.id]: { work: [remoteEssay] } } };

  for (const result of [join(local, remote), join(remote, local)]) {
    assert.deepEqual(result.profiles.map(p => p.id).sort(), [learner.id, other.id].sort());
    assert.deepEqual(result.data[learner.id].work.map(w => w.text), [essay.text]);
    assert.deepEqual(result.data[other.id].work.map(w => w.text), [remoteEssay.text]);
  }
});

test('worksheet grades and red marks move together in both merge orders', () => {
  const submitted = { id: 'worksheet', t: 100, use: 'mark', scr: 100, sub: 110 };
  const first = { ...submitted, marked: 130, right: 1, mk: { 1: [[[10, 20], [15, 25]]] } };
  const second = { ...submitted, marked: 140, right: 0, mk: { 1: [[[100, 120], [150, 125], [160, 135]]] } };
  const local = family({ sheets: [first] });
  const remote = family({ sheets: [second] });
  const marking = ({ marked, right, mk }) => ({ marked, right, mk });
  const localFirst = marking(join(local, remote).data[learner.id].sheets[0]);
  const remoteFirst = marking(join(remote, local).data[learner.id].sheets[0]);

  assert.deepEqual(localFirst, remoteFirst);
  const selected = localFirst.marked === first.marked ? first : second;
  assert.deepEqual(localFirst, marking(selected));
});

test('merging a 121st worksheet archives reviewed work before a pending submission', () => {
  const pending = { id: 'pending', t: 100, use: 'mark', scr: 100, sub: 110, ink: { 1: [[[10, 20], [15, 25]]] } };
  const reviewed = Array.from({ length: 119 }, (_, i) => (
    { id: 'reviewed-' + i, t: 200 + i, use: 'mark', marked: 500 + i, right: 1 }
  ));
  const local = family({ sheets: [pending, ...reviewed] });
  const remote = family({ sheets: [{ id: 'new', t: 700, use: 'mark', scr: 700, sub: 710 }] });
  const sheets = join(local, remote).data[learner.id].sheets;

  assert.equal(sheets.length, 120);
  assert.deepEqual(sheets.find(sheet => sheet.id === pending.id)?.ink, pending.ink);
  assert.equal(sheets.some(sheet => sheet.id === 'new'), true);
});

test('a newer course correction syncs even when the lesson item count is unchanged', () => {
  const oldLesson = { n: 1, title: 'Lesson', words: [['one', 'old']], modifiedAt: 100 };
  const revised = { ...oldLesson, words: [['one', 'corrected']], modifiedAt: 200 };
  const course = lesson => ({ ...family(), books: [{ id: 'language-course', lessons: [lesson] }] });

  assert.deepEqual(join(course(oldLesson), course(revised)).books[0].lessons[0].words, revised.words);
  assert.deepEqual(join(course(revised), course(oldLesson)).books[0].lessons[0].words, revised.words);
});

test('joining the same older essay repeatedly keeps one history entry', () => {
  const older = family({ work: [essay] });
  let joined = family({ work: [{ ...essay, text: 'Revised observation', t: 200 }] });
  for (let i = 0; i < 8; i++) joined = join(joined, older);
  const current = joined.data[learner.id].work[0];

  assert.equal(current.text, 'Revised observation');
  assert.deepEqual(current.versions, [{ t: essay.t, text: essay.text }]);
});

test('device increments add once and preserve a shared legacy baseline', () => {
  const day = '2026-12-02';
  const left = family({time:{[day]:17}, activity:{time:{[day]:{base:5, devices:{left:12}}}}});
  const right = family({time:{[day]:13}, activity:{time:{[day]:{base:5, devices:{right:8}}}}});
  for (const result of [join(left, right), join(right, left)]) {
    assert.equal(result.data[learner.id].time[day], 25);
    assert.equal(join(result, right).data[learner.id].time[day], 25);
  }
});

test('an adult-confirmed profile link converges in both merge orders', () => {
  const source = { ...learner, id: 'other-learner' };
  const left = {...family({work:[essay]}), profileLinks:{[source.id]:learner.id}};
  const right = {profiles:[source], cur:source.id, data:{[source.id]:{work:[{...essay, id:'other-work'}]}}};
  for (const result of [join(left, right), join(right, left)]) {
    assert.deepEqual(result.profiles.map(p=>p.id), [learner.id]);
    assert.equal(result.cur, learner.id);
    assert.deepEqual(result.data[learner.id].work.map(w=>w.id).sort(), [essay.id,'other-work'].sort());
  }
});

test('studio observations survive repeat sync and confirmed transfers stay closed',()=>{
  const a={id:'a',t:10,model:'tree',kind:'trial'}, b={id:'b',t:11,model:'gear',kind:'check'};
  const left=family({investigations:[a],pending:[{id:'transfer:d.h1'}]});
  const right=family({investigations:[b],obs:[{id:'transfer:d.h1'}]});
  for(const combined of [join(left,right),join(right,left),join(join(left,right),left)]){
    const data=combined.data[learner.id];
    assert.deepEqual(data.investigations,[a,b]);
    assert.equal(data.pending.length,0);
  }
});

test('what the tutor holds joins from two devices, in either order', () => {
  const phone = family({ tut: { mode: 'week', at: 50, week: { k: 1, items: [] }, hide: { a: 5, b: 9 }, rest: { 'm5.sim': 3 }, ways: { 'm5.sim': 2 }, seen: { moon: 10, snow: 4 }, flags: [{ id: 'f1', s: 'm5.sim', w: 'hard', t: 1 }] } });
  const tablet = family({ tut: { mode: 'plan', at: 90, hide: { a: 8 }, seen: { moon: 12, sun: 6 }, flags: [{ id: 'f2', s: 's.moon', w: 'hard', t: 2 }] } });
  for (const result of [join(phone, tablet), join(tablet, phone)]) {
    const t = result.data[learner.id].tut;
    assert.equal(t.mode, 'plan');
    assert.equal(t.week, undefined);
    assert.deepEqual(t.seen, { moon: 12, snow: 4, sun: 6 });
    assert.deepEqual(t.hide, { a: 8, b: 9 });
    assert.deepEqual(t.rest, { 'm5.sim': 3 });
    assert.deepEqual(t.flags.map(f => f.id).sort(), ['f1', 'f2']);
  }
});

test('lab notebooks merge trials, predictions, and strokes without loss in either order', () => {
  const trA = { i: 'a1', t: 100, c: [0.5, 1, 20], r: [1.43] };
  const trB = { i: 'b1', t: 200, c: [1.0, 1, 20], r: [2.02] };
  const devA = family({ lab: { pendulum: 100 }, labNotes: { pendulum: { t: 1000, hy: { x: 'Longer string swings slower.', t: 1000 }, say: { x: 'Period grew with length.', t: 1000 }, tr: [trA], rm: {}, q: { 0: [1, 1] }, s: ['S1'], x: [] } } });
  const devB = family({ lab: { pendulum: 200 }, labNotes: { pendulum: { t: 2000, hy: { x: 'More mass slows it down.', t: 2000 }, say: { x: 'Mass did not change period.', t: 2000 }, tr: [trB], rm: {}, q: { 1: [0, 1] }, s: ['S2'], x: [] } } });
  for (const result of [join(devA, devB), join(devB, devA)]) {
    const n = result.data[learner.id].labNotes.pendulum;
    assert.equal(result.data[learner.id].lab.pendulum, 200);
    assert.deepEqual(n.tr.map(x => x.i).sort(), ['a1', 'b1']);
    assert.equal(n.hy.x, 'More mass slows it down.');
    assert.ok(n.hy.alt.includes('Longer string swings slower.'));
    assert.ok(n.s.includes('S2') && n.altS.includes('S1'));
  }
});

test('reading, bookmarks and pace merge independently, including undo', () => {
  const a = family({ reading: { pages: { 1: { on: true, t: 10 } }, marks: { 8: { on: true, t: 9 } }, pace: { goal: 2, t: 12 } } });
  const b = family({ reading: { pages: { 1: { on: false, t: 11 }, 604: { on: true, t: 8 } }, marks: { 8: { on: false, t: 13 } }, place: { p: 604, t: 10 } } });
  for (const result of [join(a,b),join(b,a)]) {
    const r = result.data.learner.reading;
    assert.equal(r.pages[1].on, false);
    assert.equal(r.pages[604].on, true);
    assert.equal(r.marks[8].on, false);
    assert.equal(r.pace.goal, 2);
    assert.equal(r.place.p, 604);
  }
});

test('reading plan, adult observations and guided practice reconcile per learner', () => {
  const a=family({reading:{plan:{minutes:10,t:5},drills:{'2:255':{span:3,t:8}},hearing:{'12-abc':{issue:1,t:12}}}});
  const b=family({reading:{plan:{minutes:20,t:7},drills:{'2:255':{span:1,t:9}},routine:{wake:{on:true,t:11}},hearing:{'13-def':{issue:2,t:13}}}});
  for(const result of [join(a,b),join(b,a)]){
    const r=result.data.learner.reading;
    assert.equal(r.plan.minutes,20);
    assert.equal(r.drills['2:255'].span,1);
    assert.equal(r.routine.wake.on,true);
    assert.equal(Object.keys(r.hearing).length,2);
  }
});
