/* Exercise calendar boundaries, age, profile isolation and review timing without media. */
const assert = require('node:assert/strict');
const {boot} = require('./tutor-kit');
const profiles=[2010,2020].map((by,i)=>({id:'l'+i, name:'Sample', by, bm:1, bk:1, g:'f', hue:'teal', since:'2026-10-03'}));
const {A,w}=boot({v:2,lang:'en',cur:'l0',motion:'off',profiles,data:{}},'2026-12-29T10:00:00');
try {
  const p=A.profile('l0'), r=A.readingState('l0'), plan=()=>A.studyPlan(p);
  assert.ok(plan().goal>A.studyPlan(A.profile('l1')).goal);
  r.plan={minutes:30,finish:'2027-01-01'};
  assert.equal(plan().goal,151);
  A.clock=new Date('2026-12-30T10:00:00').getTime();
  assert.equal(plan().goal,202);
  for(let i=1;i<=603;i++)r.pages[i]={on:true,day:'2026-12-29'};
  assert.equal(plan().next,604);
  assert.equal(plan().goal,1);
  r.pages[604]={on:true,day:A.day()};
  assert.equal(plan().next,0);
  assert.equal(plan().today,1);
  assert.equal(A.studyPlan(A.profile('l1')).read,0);
  r.pages[21].on=false;
  assert.equal(plan().next,21);
  r.drills={'2:255':{span:1,due:'2026-12-31',t:10}};
  assert.ok(!A.studyQueue(p.id).includes('2:255'));
  A.clock+=86400000;
  assert.ok(A.studyQueue(p.id).includes('2:255'));
  r.hearing={'32-x':{day:A.day(),k:'1:1',issue:1,t:20}};
  assert.equal(A.studyQueue(p.id)[0],'1:1');
  r.drills['1:1']={span:3,due:'2027-01-03',t:30};
  assert.ok(!A.studyQueue(p.id).includes('1:1'));
  A.clock+=86400000*3;
  assert.ok(A.studyQueue(p.id).includes('1:1'));
  assert.equal(plan().goal,1);
  assert.ok(A.V.study!==A.V.qstudy);
  console.log('Calendar rollover, missed days, final page, undo, age, profile isolation and adaptive revision passed');
} finally { w.close(); }
