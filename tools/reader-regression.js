const assert = require('node:assert/strict');

module.exports = async (p) => {
  await p.size(390, 844, 1);
  await p.open('#/home');
  await p.eval(`A.S.profiles = [{id: 'reader', name: 'Reader', by: new Date().getFullYear() - 9, bm: 1, bk: 1, stage: 2}];
    A.S.cur = 'reader'; A.S.lang = 'ar'; A.S.motion = 'off'; A.saveNow(); 1`);
  await p.open('#/surah/2');
  assert.equal(await p.eval('A.route()'), 'surah/2', 'a younger learner can open a deferred sūrah from a cold start');
  await p.eval('document.querySelector("#surah-open-index").click()');
  assert.equal(await p.eval('document.querySelectorAll(".surah-index-link").length'), 114);
  assert.equal(await p.eval(`(() => {
    const query = document.querySelector('#surah-search');
    query.value = '٢'; query.dispatchEvent(new Event('input'));
    return [...document.querySelectorAll('.surah-index-link:not([hidden])')].map(el => el.dataset.surah).join(',');
  })()`), '2');
  await p.eval('document.querySelector("#surah-open-index").click()');
  assert.equal(await p.eval("getComputedStyle(document.querySelector('#surah-jump').parentElement).display !== 'none'"), true);
  await p.eval(`(() => {
    const jump = document.querySelector('#surah-jump');
    jump.value = '255'; jump.dispatchEvent(new Event('change'));
  })()`);
  await p.wait(200);
  assert.equal(await p.eval(`(() => {
    const top = document.querySelector('[data-a2="255"]').getBoundingClientRect().top;
    return top >= -1 && top < innerHeight;
  })()`), true, 'the phone reader jumps to the requested āyah');
  await p.size(1440, 900, 1);
  assert.equal(await p.eval("getComputedStyle(document.querySelector('.surah-index')).display !== 'none'"), true);
  console.log('PASS cold sūrah link, mobile RTL search and jump, wide index');
};
