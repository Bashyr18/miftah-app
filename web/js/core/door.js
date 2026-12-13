/* The door. Two carved wooden leaves in a stone arch with volumetric warm light pouring
   through the parting seam as you glide seamlessly into the destination room.
   GPU-composited transform & opacity only; snappy (~780ms quick / ~940ms full); tap skips. */
(function () {
  'use strict';
  var A = window.A;
  var Door = window.Door = {};
  var IMGS = ['door-left', 'door-right', 'door-frame', 'lock-hero', 'key-front'], kept = [];
  var GLOW = { gold: '255,218,152', emerald: '152,238,204', rose: '255,198,214', teal: '164,234,242', sapphire: '182,210,255', violet: '214,196,255', amber: '255,204,142' };
  Door.prepare = function () { IMGS.forEach(function (n) { if (!A.hasImg(n)) return; var im = new Image(); im.src = A.imgUrl(n); kept.push(im); if (im.decode) im.decode().catch(function () { }); }); };
  Door.ready = function () { return IMGS.every(function (n) { return A.hasImg(n); }); };

  /* the doorway cutout in the frame's own coordinates; everything outside it is shaded wall */
  var HOLE = 'M138 591C138 380 330 300 512 181C694 300 887 380 887 591L887 1466L138 1466Z';
  var wall = '<svg class="dr-wall" viewBox="-3000 -3000 7024 7536" aria-hidden="true"><defs><radialGradient id="drw" gradientUnits="userSpaceOnUse" cx="512" cy="800" r="1500"><stop offset="0" stop-color="#3a2a1a"/><stop offset=".55" stop-color="#1e150c"/><stop offset="1" stop-color="#0b0805"/></radialGradient></defs><path fill="url(#drw)" fill-rule="evenodd" d="M-3000 -3000H4024V4536H-3000Z' + HOLE + '"/><rect x="-3000" y="1466" width="7024" height="3070" fill="#100a05"/></svg>';

  Door.play = function (hue, full, hooks) {
    if (!Door.ready() || A.reduced()) return false;
    var d = document.createElement('div'); d.className = 'dr'; d.style.setProperty('--glow', GLOW[hue] || GLOW.gold);
    d.innerHTML = '<div class="dr-box">' + wall +
      '<div class="dr-rays" aria-hidden="true"></div>' +
      '<div class="dr-pers">' +
        '<div class="dr-leaf l"><img src="' + A.imgUrl('door-left') + '" alt="" draggable="false"><i></i></div>' +
        '<div class="dr-leaf r"><img src="' + A.imgUrl('door-right') + '" alt="" draggable="false"><i></i></div>' +
      '</div>' +
      '<div class="dr-gap" aria-hidden="true"></div>' +
      '<img class="dr-frame" src="' + A.imgUrl('door-frame') + '" alt="" draggable="false"></div>';
    document.body.appendChild(d);
    var Q = function (s) { return A.$(s, d); }, L = Q('.dr-leaf.l'), R = Q('.dr-leaf.r'), B = Q('.dr-box'), G = Q('.dr-gap'), RY = Q('.dr-rays');
    [['l', 'door-left'], ['r', 'door-right']].forEach(function (x) {
      var i = Q('.dr-leaf.' + x[0] + ' i'), u = 'url("' + A.imgUrl(x[1]) + '")';
      i.style.webkitMaskImage = u; i.style.maskImage = u;
    });
    var over = false, routed = false, anims = [];
    function go() { if (!routed) { routed = true; hooks.route(); } }
    function an(el, kf, o) { var a = el.animate(kf, Object.assign({ fill: 'forwards' }, o)); anims.push(a); return a; }
    function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
    function end() { if (over) return; over = true; go(); anims.forEach(function (a) { try { a.cancel(); } catch (e) { } }); if (d.parentNode) d.remove(); if (hooks.done) hooks.done(); }
    d.onclick = end; setTimeout(end, 4000);
    var snd = function (k, x) { if (hooks.sound) hooks.sound(k, x); };

    /* 1. Crisp arrival (140ms) with subtle scale settle */
    an(B, [{ transform: 'translate(-50%,-50%) scale(.96)' }, { transform: 'translate(-50%,-50%) scale(1)' }], { duration: 150, easing: 'cubic-bezier(.16,1,.3,1)' });
    an(d, [{ opacity: 0 }, { opacity: 1 }], { duration: 140, easing: 'ease-out' }).finished.then(function () {
      if (over) return;
      /* Route settles invisibly behind the closed leaves */
      go();
      /* 2. Warm latch pulse at the seam (75ms) */
      snd('latch');
      an(G, [{ opacity: 0, transform: 'scaleX(.6)' }, { opacity: .95, transform: 'scaleX(1.6)' }], { duration: 110, easing: 'ease-out' });
      return wait(full ? 120 : 75);
    }).then(function () {
      if (over) return;
      /* 3. Weighty, fluid 3D double-leaf swing + volumetric golden courtyard light wash */
      var dur = full ? 720 : 580;
      snd('swing', dur / 1000);
      var swing = { duration: dur, easing: 'cubic-bezier(.22,1,.36,1)' };
      an(L, [{ transform: 'rotateY(0deg)' }, { transform: 'rotateY(88deg)' }], swing);
      an(R, [{ transform: 'rotateY(0deg)' }, { transform: 'rotateY(-88deg)' }], swing);
      an(Q('.dr-leaf.l i'), [{ opacity: 0 }, { opacity: .56 }], swing);
      an(Q('.dr-leaf.r i'), [{ opacity: 0 }, { opacity: .56 }], swing);
      an(G, [{ opacity: .95, transform: 'scaleX(1.6)' }, { opacity: 0, transform: 'scaleX(3.2)' }], { duration: dur * .5, easing: 'ease-out' });
      an(RY, [
        { opacity: 0, transform: 'scale(.14,.86)' },
        { opacity: .88, offset: .38, transform: 'scale(1.08,1.02)' },
        { opacity: 0, transform: 'scale(1.65,1.18)' }
      ], { duration: dur * .95, easing: 'cubic-bezier(.2,.8,.2,1)' });

      /* 4. Seamless forward walk-through into the newly lit room */
      var walk = Math.round(dur * .74), delay = Math.round(dur * .26);
      an(B, [
        { transform: 'translate(-50%,-50%) scale(1)' },
        { transform: 'translate(-50%,-50%) scale(2.18)' }
      ], { duration: walk, delay: delay, easing: 'cubic-bezier(.42,0,.18,1)' });
      return an(d, [
        { opacity: 1 },
        { opacity: 1, offset: .42 },
        { opacity: 0 }
      ], { duration: walk, delay: delay, easing: 'cubic-bezier(.4,0,.2,1)' }).finished;
    }).then(end, end);
    return true;
  };
})();
