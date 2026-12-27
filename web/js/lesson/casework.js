/* Extensions are composed at lesson start. The original question bank stays intact for saved lessons. */
(function () {
  'use strict';
  var A = window.A, L = A.L, esc = A.esc, bank = Object.create(null);
  var Casework = window.Casework = {};
  Casework.get = function (id) { return bank[id]; };
  Casework.ids = function () { return Object.keys(bank); };
  Casework.add = function (id, pairs, prompt, answers, why, task) {
    if (bank[id]) throw Error('Duplicate activity ' + id);
    bank[id] = {pairs: pairs, prompt: prompt, answers: answers, why: why, task: task};
  };
  Casework.practice = function (id, en, ar) {
    Casework.add(id, null, null, null, null, [en, ar]);
  };
  function label(v) { return '<bdi dir="auto">' + esc(L(v)) + '</bdi>'; }
  function diagram(pairs) {
    return '<dl class="case-map">' + pairs.map(function (p) {
      return '<div><dt>' + label(p[0]) + '</dt><dd>' + label(p[1]) + '</dd></div>';
    }).join('') + '</dl>';
  }
  Casework.page = function (spec) {
    var html = diagram(spec.pairs);
    return {k:'say', p:['Explain each link. Can you remember the second part?', 'اشرح كلّ علاقة. هل تتذكّر الجزء الثاني؟'],
      html:html, dia:html, mount:function (c) {
        var map=c.el.querySelector('.case-map'), button=document.createElement('button');
        button.type='button';
        button.className='btn sec case-toggle';
        function display(visible) {
          map.classList.toggle('covered',!visible);
          button.setAttribute('aria-expanded',String(visible));
          button.textContent=L(visible ? ['Hide answers','أخفِ الإجابات'] : ['Show answers','أظهر الإجابات']);
        }
        button.onclick=function () { display(map.classList.contains('covered')); };
        display(true);
        map.after(button);
      }};
  };
  Casework.question = function (spec, exam) {
    return {k:'choice', p:spec.prompt, cols:1, err:'understanding',
      o:spec.answers.map(function (t,i) { return {t:t, ok:i===0}; }),
      after:exam ? null : spec.why, show:exam ? null : spec.why};
  };
  Casework.check = function (spec) {
    return {k:'connections', ev:'recognition', pairs:spec.pairs,
      p:['Which goes with this clue?', 'ما الذي يرتبط بهذه الدلالة؟'],
      show:['Read the pairs again. Explain one link in your own words.', 'اقرأ الأزواج مجدّدًا واشرح علاقة واحدة بأسلوبك.']};
  };
  Casework.mission = function (sk,spec) {
    return {k:'mission', art:sk.art, t:spec.task,
      title:['Show what you learned', 'أرِنا ما تعلّمت'],
      adult:['Let them try first. Ask how they know, then check together.', 'دعهم يجرّبون أوّلًا. اسأل كيف عرفوا ثم راجعوا معًا.']};
  };
  // Two-question placement and leap probes must never ask the original twice here.
  Casework.probe = function (sk,rng,index) {
    if (window.Full && Full.get(sk.id)) return Full.ask(sk.id, index == null ? 0 : index, true);
    var spec=bank[sk.id];
    return index && spec && spec.pairs ? Casework.question(spec,true) : sk.review(rng);
  };
  Casework.review = function (sk,rng,exam) {
    if (window.Full && Full.get(sk.id)) return Full.ask(sk.id, rng.int(0, Full.get(sk.id).qs.length - 1), exam);
    var spec=bank[sk.id];
    if (!spec || !spec.pairs || rng.bool()) return sk.review(rng);
    return !exam && rng.bool() ? Casework.check(spec) : Casework.question(spec,exam);
  };

  // All three options remain in play at each turn. Only the entire set earns one mark.
  // Reuse choice feedback, the player's cumulative miss count and its assisted evidence rules.
  window.I.connections = function (c) {
    var pairs=c.step.pairs, order=c.rng.shuffle([0,1,2]), at=0;
    c.el.innerHTML='<div class="case-round"><div class="case-cue" role="status" tabindex="-1"></div><div class="case-options"></div></div>';
    var cue=c.el.firstChild.firstChild, options=cue.nextSibling;
    c.onReveal(function () { c.el.innerHTML=diagram(pairs); });
    function turn() {
      var n=order[at];
      cue.innerHTML='<small dir="ltr">'+A.num(at+1)+' / '+A.num(order.length)+'</small>'+label(pairs[n][0]);
      I.choice(Object.assign({},c,{
        el:options, step:{cols:1,err:'understanding',o:pairs.map(function (p,i) {
          return {html:label(p[1]),ok:i===n,why:['Check what the clue describes. Try another link.', 'تأمّل ما تصفه العبارة وجرّب علاقة أخرى.']};
        })},
        onReveal:function () {},
        ok:function (button) {
          if (++at===order.length) return c.ok(button);
          var msg=c.el.closest('.pl');
          if (msg && msg.querySelector('.pl-msg')) msg.querySelector('.pl-msg').textContent='';
          turn();
          cue.focus();
        }
      }));
    }
    turn();
  };
})();
