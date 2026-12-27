/* What every press gets back, in one place, so no screen has to remember to do it.
     1. the touch       a soft wash over whatever was pressed, gone in a quarter of a second
     2. the work        a button that needs time shows that it is busy, and cannot be pressed twice (A.busy)
     3. the answer      a press that changed the family's record says "Saved" with a tick, right beside the finger, once the lasting copy is written;
                        if it could not be written it says so instead. A press that already gives its own message is left alone.
   Lessons and exercises answer in their own way (right, not yet), so they are not ticked as well. Nothing here makes a sound or keeps a score. */
(function () {
  'use strict';
  var A = window.A, L = A.L;
  var CONTROL = 'button,[role=button],[role=switch],[role=radio],[role=tab],a.btn,a.li,a.card,[data-a],summary';
  /* screens where a press is part of the learning itself */
  var OWN = { lesson: 1, stop: 1, nursery: 1, prove: 1, place: 1, exam: 1, mathexam: 1, sheet: 1, welcome: 1, sky: 1 };
  var OK = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path pathLength="1" d="M5 12.8l4.6 4.6L19.2 7.4"/></svg>';
  var live = null, late = null, down = null, chip = null, wash = null, chipT = 0;
  A.presses = 0;

  function boxOf(el, e) {
    var r = el.getBoundingClientRect();
    /* a tall card: beside the finger, not at its far edge */
    if (r.height > 120 && e && e.clientY) return { left: e.clientX - 1, right: e.clientX + 1, width: 2, top: e.clientY - 14, bottom: e.clientY + 14, height: 28 };
    return { left: r.left, right: r.right, width: r.width, top: r.top, bottom: r.bottom, height: r.height };
  }
  function layer(cls) { var d = document.createElement('div'); d.className = cls; d.setAttribute('aria-hidden', 'true'); document.body.appendChild(d); return d; }

  /* ---------- the touch ---------- */
  function press(el) {
    if (A.reduced() || el.disabled || el.closest('.pl,.ink,.wel,.notice,canvas')) return;
    var r = el.getBoundingClientRect(); if (r.width < 8 || r.height > 220 || r.width > 900) return;
    if (!wash) wash = layer('fb-wash');
    var s = wash.style; s.left = r.left + 'px'; s.top = r.top + 'px'; s.width = r.width + 'px'; s.height = r.height + 'px'; s.borderRadius = getComputedStyle(el).borderRadius;
    wash.classList.remove('go'); void wash.offsetWidth; wash.classList.add('go');
  }

  /* ---------- the answer ---------- */
  A.tick = function (box, text) {
    if (!chip) chip = layer('fb-say');
    clearTimeout(chipT);
    chip.innerHTML = OK + '<span>' + A.esc(text || A.T('Saved')) + '</span>'; chip.classList.remove('on');
    var w = chip.offsetWidth, h = chip.offsetHeight, x = box.left + box.width / 2 - w / 2, y = box.top - h - 8;
    if (y < 10) y = box.bottom + 8;
    if (document.documentElement.clientHeight - y < h + 8) y = document.documentElement.clientHeight - h - 12;
    chip.style.left = Math.max(10, Math.min(document.documentElement.clientWidth - w - 10, x)) + 'px'; chip.style.top = Math.max(10, y) + 'px';
    void chip.offsetWidth; chip.classList.add('on');
    if (A.announce) A.announce(text || A.T('Saved'));
    chipT = setTimeout(function () { chip.classList.remove('on'); chipT = setTimeout(function () { chip.textContent = ''; }, 260); }, 1400);
  };
  /* a moment later, so that a press with a message of its own has given it */
  function answer(p, ok) { setTimeout(function () { reply(p, ok); }, 0); }
  function reply(p, ok) {
    if (p.said) return;
    if (!ok) { p.said = true; A.toast(A.T('Not saved'), 'bad'); return; }
    /* a new page is its own answer, and so is a whole screen turning light or dark */
    if (p.theme || p.route !== A.route() || OWN[document.body.dataset.view]) return;
    var open = document.body.classList.contains('sheet-open');
    if (open && !p.sheet) return;
    /* the panel it was pressed in has closed, so there is nothing left to stand beside */
    if (p.sheet && !open) { A.toast(A.T('Saved'), 'ok'); return; }
    p.said = true; A.tick(p.box);
  }
  addEventListener('pointerdown', function (e) {
    var el = e.target.closest && e.target.closest(CONTROL); down = null;
    if (el && e.button === 0) { down = el; press(el); }
  }, { capture: true, passive: true });
  addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest(CONTROL); if (!el || el.closest('.notice')) return;
    A.presses++;
    if (down !== el) press(el);   /* from the keyboard */
    down = null;
    var p = live = { box: boxOf(el, e), route: A.route(), sheet: document.body.classList.contains('sheet-open'), theme: !!el.closest('.dn,.pk-row,[data-quiet]'), said: false };
    /* what it did is one act, however many times it saves */
    setTimeout(function () { if (live === p) live = null; }, 0);
  }, true);
  var toast = A.toast;
  A.toast = function (msg, kind, act) { if (live) live.said = true; if (late) late.said = true; toast_(msg, kind, act); };
  /* the first call builds the message and replaces A.toast; keep this one in front of it */
  function toast_(msg, kind, act) { var front = A.toast; toast(msg, kind, act); if (A.toast !== front) { toast = A.toast; A.toast = front; } }
  var saveNow = A.saveNow, save = A.save;
  A.saveNow = function (done) {
    var p = live || late; late = null;
    if (!p) return saveNow(done);
    return saveNow(function (ok) { if (typeof done === 'function') { var was = live; live = p; try { done(ok); } finally { live = was; } } answer(p, ok); });
  };
  A.save = function () { if (live) late = live; return save(); };

  /* ---------- the work ----------
     var end = A.busy(button); … end();   the ring stays long enough to be seen, and never for ever */
  A.busy = function (el, max) {
    if (!el) return function () { };
    var t0 = Date.now(), over = false, t;
    el.style.setProperty('--fb-ink', getComputedStyle(el).color);
    el.classList.add('is-busy'); el.setAttribute('aria-busy', 'true');
    var end = function () {
      if (over) return; over = true; clearTimeout(t);
      setTimeout(function () { el.classList.remove('is-busy'); el.removeAttribute('aria-busy'); }, Math.max(0, 450 - (Date.now() - t0)));
    };
    t = setTimeout(end, max || 20000);
    return end;
  };
  addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('.is-busy'); if (b) { e.preventDefault(); e.stopImmediatePropagation(); } }, true);

  /* a field that still needs something: it is shown, and the message says what */
  A.need = function (el, msg) { if (el) { if (window.Fx && Fx.shake) Fx.shake(el); if (el.focus) el.focus(); } if (msg) A.toast(msg, 'hint'); };
})();
