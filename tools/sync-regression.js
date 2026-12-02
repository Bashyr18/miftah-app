const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');

const app = { now: () => new Date(2000) };
const context = vm.createContext({ window: { A: app, __native: {} }, document: { addEventListener() {} }, setTimeout() {} });
for (const name of ['print', 'sync']) {
  const source = path.join(__dirname, '../web/js/core/' + name + '.js');
  vm.runInContext(fs.readFileSync(source, 'utf8'), context, { filename: source });
  context.Print = context.window.Print;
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
