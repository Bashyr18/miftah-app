/* Offline experiment illustrations, shared by the shelf and spotlight. */
(function () {
  'use strict';
  var LAB_UNIQUE_PHOTO = {
    moon: 'img/look/moon.webp',
    shadow: 'img/look/sun.webp',
    season: 'img/look/earth.webp',
    orbit: 'img/look/saturn.webp',
    photo: 'img/look/leaf.webp',
    predator: 'img/look/sunflower.webp',
    punnett: 'img/look/pomegranate.webp',
    enzyme: 'img/look/bacteria.webp',
    diffusion: 'img/look/drop.webp',
    osmosis: 'img/look/blood.webp',
    halflife: 'img/look/rocks.webp',
    force: 'img/look/magnet.webp',
    refraction: 'img/look/prism.webp',
    heat: 'img/look/lamp.webp',
    ohm: 'img/look/circuit.webp',
    gears: 'img/look/gears.webp',
    lever: 'img/look/aqueduct.webp',
    beam: 'img/look/truss.webp',
    girih: 'img/look/startile.webp',
    particles: 'img/look/snow.webp',
    rate: 'img/look/salt.webp',
    letters: 'img/rooms/arabic-s.webp'
  };

  /* Crisp museum-ink & brass SVG scientific apparatus diagrams for experiments that previously shared photos */
    var ink = 'currentColor', acc = '#006357', gold = '#9a6e22';
    var S = {
      pendulum:
        '<line x1="16" y1="14" x2="64" y2="14" stroke="' + ink + '" stroke-width="2.6" stroke-linecap="round"/>' +
        '<path d="M24 56 A34 34 0 0 0 58 52" fill="none" stroke="' + gold + '" stroke-width="1.6" stroke-dasharray="3 3"/>' +
        '<line x1="40" y1="14" x2="54" y2="52" stroke="' + ink + '" stroke-width="2"/>' +
        '<circle cx="54" cy="54" r="8" fill="' + gold + '" stroke="' + ink + '" stroke-width="1.8"/>' +
        '<circle cx="40" cy="14" r="2.5" fill="' + acc + '"/>',
      density:
        '<path d="M20 18 v42 a6 6 0 0 0 6 6 h28 a6 6 0 0 0 6 -6 v-42" fill="none" stroke="' + ink + '" stroke-width="2.2" stroke-linejoin="round"/>' +
        '<path d="M21 38 h38 v22 a5 5 0 0 1 -5 5 h-28 a5 5 0 0 1 -5 -5 z" fill="' + acc + '" fill-opacity=".2"/>' +
        '<line x1="21" y1="38" x2="59" y2="38" stroke="' + acc + '" stroke-width="2"/>' +
        '<rect x="30" y="31" width="18" height="14" rx="2" fill="' + gold + '" stroke="' + ink + '" stroke-width="1.6"/>',
      ramp:
        '<polygon points="14,62 66,62 66,26" fill="' + gold + '" fill-opacity=".18" stroke="' + ink + '" stroke-width="2.2" stroke-linejoin="round"/>' +
        '<circle cx="44" cy="36" r="7" fill="' + acc + '" stroke="' + ink + '" stroke-width="1.8"/>' +
        '<path d="M35 45 l-10 7 m0 -5 l0 5 l5 0" fill="none" stroke="' + gold + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
      spring:
        '<line x1="22" y1="12" x2="58" y2="12" stroke="' + ink + '" stroke-width="2.6" stroke-linecap="round"/>' +
        '<path d="M40 12 v6 l-9 5 18 6 -18 6 18 6 -9 5 v4" fill="none" stroke="' + ink + '" stroke-width="2" stroke-linejoin="round"/>' +
        '<rect x="30" y="50" width="20" height="16" rx="3" fill="' + gold + '" stroke="' + ink + '" stroke-width="1.8"/>' +
        '<line x1="63" y1="22" x2="63" y2="58" stroke="' + acc + '" stroke-width="1.6" stroke-dasharray="2 3"/>',
      projectile:
        '<line x1="12" y1="64" x2="68" y2="64" stroke="' + ink + '" stroke-width="2"/>' +
        '<path d="M16 62 Q40 8 64 62" fill="none" stroke="' + acc + '" stroke-width="2.4" stroke-dasharray="4 3"/>' +
        '<circle cx="40" cy="35" r="5.5" fill="' + gold + '" stroke="' + ink + '" stroke-width="1.6"/>' +
        '<circle cx="16" cy="61" r="3" fill="' + ink + '"/>',
      wave:
        '<line x1="10" y1="40" x2="70" y2="40" stroke="' + ink + '" stroke-opacity=".3" stroke-width="1.4"/>' +
        '<path d="M10 40 Q20 14 30 40 T50 40 T70 40" fill="none" stroke="' + acc + '" stroke-width="2.8" stroke-linecap="round"/>' +
        '<line x1="20" y1="40" x2="20" y2="27" stroke="' + gold + '" stroke-width="2" stroke-dasharray="2 2"/>' +
        '<circle cx="20" cy="27" r="3" fill="' + gold + '"/>',
      lens:
        '<line x1="10" y1="40" x2="70" y2="40" stroke="' + ink + '" stroke-opacity=".28" stroke-width="1.3"/>' +
        '<path d="M40 14 Q50 40 40 66 Q30 40 40 14 Z" fill="' + acc + '" fill-opacity=".2" stroke="' + acc + '" stroke-width="2"/>' +
        '<path d="M12 28 H40 L64 40 M12 52 H40 L64 40" fill="none" stroke="' + gold + '" stroke-width="2"/>' +
        '<circle cx="64" cy="40" r="3" fill="' + gold + '"/>',
      charge:
        '<circle cx="26" cy="40" r="9" fill="' + acc + '" fill-opacity=".22" stroke="' + acc + '" stroke-width="2"/>' +
        '<path d="M22 40h8M26 36v8" stroke="' + acc + '" stroke-width="2" stroke-linecap="round"/>' +
        '<circle cx="54" cy="40" r="9" fill="' + gold + '" fill-opacity=".22" stroke="' + gold + '" stroke-width="2"/>' +
        '<path d="M50 40h8" stroke="' + gold + '" stroke-width="2" stroke-linecap="round"/>' +
        '<path d="M35 33 Q40 24 45 33 M35 47 Q40 56 45 47" fill="none" stroke="' + ink + '" stroke-opacity=".45" stroke-width="1.4" stroke-dasharray="2 2"/>',
      gas:
        '<rect x="16" y="18" width="48" height="46" rx="4" fill="none" stroke="' + ink + '" stroke-width="2.2"/>' +
        '<line x1="16" y1="30" x2="64" y2="30" stroke="' + gold + '" stroke-width="3"/>' +
        '<circle cx="28" cy="44" r="3.2" fill="' + acc + '"/><circle cx="44" cy="54" r="3.2" fill="' + acc + '"/><circle cx="54" cy="42" r="3.2" fill="' + gold + '"/><circle cx="34" cy="56" r="3.2" fill="' + ink + '"/>',
      atom:
        '<ellipse cx="40" cy="40" rx="26" ry="11" fill="none" stroke="' + acc + '" stroke-width="1.7" transform="rotate(30 40 40)"/>' +
        '<ellipse cx="40" cy="40" rx="26" ry="11" fill="none" stroke="' + acc + '" stroke-width="1.7" transform="rotate(-30 40 40)"/>' +
        '<ellipse cx="40" cy="40" rx="26" ry="11" fill="none" stroke="' + ink + '" stroke-opacity=".4" stroke-width="1.5" transform="rotate(90 40 40)"/>' +
        '<circle cx="40" cy="40" r="6" fill="' + gold + '" stroke="' + ink + '" stroke-width="1.6"/>' +
        '<circle cx="62" cy="28" r="2.8" fill="' + acc + '"/><circle cx="18" cy="52" r="2.8" fill="' + acc + '"/>',
      titration:
        '<rect x="36" y="10" width="8" height="24" rx="2" fill="none" stroke="' + ink + '" stroke-width="1.8"/>' +
        '<line x1="40" y1="34" x2="40" y2="42" stroke="' + gold + '" stroke-width="2" stroke-dasharray="2 2"/>' +
        '<path d="M33 44 h14 l10 20 a4 4 0 0 1 -3.6 5.8 h-26.8 a4 4 0 0 1 -3.6 -5.8 z" fill="' + acc + '" fill-opacity=".22" stroke="' + ink + '" stroke-width="2"/>',
      fraction:
        '<rect x="12" y="18" width="56" height="12" rx="3" fill="' + acc + '" fill-opacity=".2" stroke="' + ink + '" stroke-width="1.8"/>' +
        '<rect x="12" y="18" width="28" height="12" rx="3" fill="' + acc + '"/>' +
        '<rect x="12" y="36" width="56" height="12" rx="3" fill="' + gold + '" fill-opacity=".18" stroke="' + ink + '" stroke-width="1.8"/>' +
        '<rect x="12" y="36" width="37" height="12" rx="3" fill="' + gold + '"/>' +
        '<line x1="31" y1="36" x2="31" y2="48" stroke="' + ink + '" stroke-width="1.4"/><line x1="49" y1="36" x2="49" y2="48" stroke="' + ink + '" stroke-width="1.4"/>' +
        '<rect x="12" y="54" width="56" height="10" rx="3" fill="none" stroke="' + ink + '" stroke-opacity=".45" stroke-width="1.5"/>',
      area:
        '<rect x="14" y="16" width="52" height="44" rx="3" fill="' + acc + '" fill-opacity=".14" stroke="' + ink + '" stroke-width="2"/>' +
        '<rect x="14" y="16" width="34" height="28" fill="' + gold + '" fill-opacity=".35"/>' +
        '<path d="M14 30h52M14 44h52M31 16v44M48 16v44" stroke="' + ink + '" stroke-opacity=".55" stroke-width="1.4"/>',
      numberline:
        '<line x1="10" y1="46" x2="70" y2="46" stroke="' + ink + '" stroke-width="2.2" stroke-linecap="round"/>' +
        '<path d="M22 41v10M34 41v10M46 41v10M58 41v10" stroke="' + ink + '" stroke-width="1.8"/>' +
        '<path d="M22 44 Q40 18 58 42" fill="none" stroke="' + acc + '" stroke-width="2.4"/>' +
        '<circle cx="22" cy="46" r="4" fill="' + gold + '"/><circle cx="58" cy="46" r="4" fill="' + acc + '"/>',
      chance:
        '<rect x="14" y="22" width="24" height="24" rx="5" fill="#fffaf0" stroke="' + ink + '" stroke-width="2"/>' +
        '<circle cx="21" cy="29" r="2.2" fill="' + ink + '"/><circle cx="31" cy="39" r="2.2" fill="' + ink + '"/><circle cx="26" cy="34" r="2.2" fill="' + gold + '"/>' +
        '<rect x="42" y="34" width="24" height="24" rx="5" fill="#fffaf0" stroke="' + acc + '" stroke-width="2"/>' +
        '<circle cx="49" cy="41" r="2.2" fill="' + acc + '"/><circle cx="59" cy="41" r="2.2" fill="' + acc + '"/><circle cx="49" cy="51" r="2.2" fill="' + acc + '"/><circle cx="59" cy="51" r="2.2" fill="' + acc + '"/>',
      triangle:
        '<polygon points="40,14 14,62 66,62" fill="' + acc + '" fill-opacity=".14" stroke="' + ink + '" stroke-width="2.2" stroke-linejoin="round"/>' +
        '<path d="M24 62 A12 12 0 0 0 20 51" fill="none" stroke="' + gold + '" stroke-width="2"/>' +
        '<path d="M56 62 A12 12 0 0 1 60 51" fill="none" stroke="' + gold + '" stroke-width="2"/>' +
        '<circle cx="40" cy="14" r="3.5" fill="' + acc + '"/>',
      pythag:
        '<polygon points="28,54 58,54 28,28" fill="' + acc + '" fill-opacity=".2" stroke="' + ink + '" stroke-width="2"/>' +
        '<rect x="14" y="28" width="14" height="26" fill="' + gold + '" fill-opacity=".32" stroke="' + gold + '" stroke-width="1.6"/>' +
        '<rect x="28" y="54" width="30" height="12" fill="' + acc + '" fill-opacity=".28" stroke="' + acc + '" stroke-width="1.6"/>' +
        '<rect x="28" y="46" width="8" height="8" fill="none" stroke="' + ink + '" stroke-width="1.5"/>',
      binary:
        '<rect x="11" y="26" width="13" height="28" rx="3" fill="' + acc + '"/><rect x="27" y="26" width="13" height="28" rx="3" fill="none" stroke="' + ink + '" stroke-width="1.8"/>' +
        '<rect x="43" y="26" width="13" height="28" rx="3" fill="' + gold + '"/><rect x="59" y="26" width="10" height="28" rx="3" fill="' + acc + '"/>',
      gates:
        '<line x1="10" y1="31" x2="26" y2="31" stroke="' + ink + '" stroke-width="2"/><line x1="10" y1="49" x2="26" y2="49" stroke="' + ink + '" stroke-width="2"/>' +
        '<path d="M26 22 h16 a18 18 0 0 1 0 36 h-16 z" fill="' + acc + '" fill-opacity=".2" stroke="' + ink + '" stroke-width="2.2"/>' +
        '<line x1="60" y1="40" x2="70" y2="40" stroke="' + gold + '" stroke-width="2.4"/>',
      sort:
        '<rect x="14" y="46" width="9" height="18" rx="2" fill="' + ink + '" fill-opacity=".35"/>' +
        '<rect x="27" y="34" width="9" height="30" rx="2" fill="' + acc + '" fill-opacity=".6"/>' +
        '<rect x="40" y="24" width="9" height="40" rx="2" fill="' + gold + '"/>' +
        '<rect x="53" y="14" width="9" height="50" rx="2" fill="' + acc + '"/>',
      path:
        '<path d="M18 56 L36 24 L60 32 L54 60 Z M18 56 L60 32" fill="none" stroke="' + ink + '" stroke-opacity=".35" stroke-width="1.6"/>' +
        '<path d="M18 56 L36 24 L60 32" fill="none" stroke="' + acc + '" stroke-width="2.8"/>' +
        '<circle cx="18" cy="56" r="5" fill="' + gold + '"/><circle cx="36" cy="24" r="4.5" fill="' + acc + '"/><circle cx="60" cy="32" r="5" fill="' + acc + '"/><circle cx="54" cy="60" r="4" fill="' + ink + '"/>',
      line:
        '<path d="M14 64 V14 M14 64 H68" fill="none" stroke="' + ink + '" stroke-opacity=".45" stroke-width="1.6"/>' +
        '<line x1="18" y1="54" x2="64" y2="20" stroke="' + acc + '" stroke-width="2.6" stroke-linecap="round"/>' +
        '<circle cx="28" cy="46.5" r="3.5" fill="' + gold + '"/><circle cx="54" cy="27.5" r="3.5" fill="' + gold + '"/>',
      polynomial:
        '<path d="M14 64 V14 M14 64 H68" fill="none" stroke="' + ink + '" stroke-opacity=".4" stroke-width="1.5"/>' +
        '<path d="M16 58 C28 10, 44 70, 64 18" fill="none" stroke="' + acc + '" stroke-width="2.6" stroke-linecap="round"/>' +
        '<circle cx="31" cy="33" r="3.5" fill="' + gold + '"/><circle cx="50" cy="48" r="3.5" fill="' + gold + '"/>',
      unitcircle:
        '<path d="M12 40 H68 M40 12 V68" stroke="' + ink + '" stroke-opacity=".3" stroke-width="1.4"/>' +
        '<circle cx="40" cy="40" r="24" fill="none" stroke="' + ink + '" stroke-width="2"/>' +
        '<path d="M40 40 L57 23 V40 Z" fill="' + gold + '" fill-opacity=".3" stroke="' + acc + '" stroke-width="2"/>' +
        '<circle cx="57" cy="23" r="3.5" fill="' + acc + '"/>',
      riemann:
        '<path d="M12 62 H68 M12 62 V14" stroke="' + ink + '" stroke-opacity=".4" stroke-width="1.5"/>' +
        '<rect x="18" y="42" width="10" height="20" fill="' + acc + '" fill-opacity=".3" stroke="' + acc + '" stroke-width="1.4"/>' +
        '<rect x="28" y="32" width="10" height="30" fill="' + acc + '" fill-opacity=".4" stroke="' + acc + '" stroke-width="1.4"/>' +
        '<rect x="38" y="24" width="10" height="38" fill="' + gold + '" fill-opacity=".4" stroke="' + gold + '" stroke-width="1.4"/>' +
        '<rect x="48" y="28" width="10" height="34" fill="' + acc + '" fill-opacity=".3" stroke="' + acc + '" stroke-width="1.4"/>' +
        '<path d="M14 52 Q38 10 64 34" fill="none" stroke="' + ink + '" stroke-width="2"/>',
      pid:
        '<line x1="12" y1="32" x2="68" y2="32" stroke="' + gold + '" stroke-width="1.6" stroke-dasharray="3 3"/>' +
        '<path d="M12 62 C22 14, 30 44, 40 28 C48 36, 56 31, 68 32" fill="none" stroke="' + acc + '" stroke-width="2.6" stroke-linecap="round"/>',
      neuron:
        '<path d="M18 22 L40 40 M18 40 L40 40 M18 58 L40 40 M40 40 L64 40" stroke="' + ink + '" stroke-opacity=".45" stroke-width="2"/>' +
        '<circle cx="18" cy="22" r="4" fill="' + gold + '"/><circle cx="18" cy="40" r="4" fill="' + gold + '"/><circle cx="18" cy="58" r="4" fill="' + gold + '"/>' +
        '<circle cx="40" cy="40" r="9" fill="' + acc + '"/><circle cx="64" cy="40" r="5" fill="' + ink + '"/>'
    };
  function labSvg(id) {
    var body = S[id];
    if (!body) {
      /* Distinct fallback geometric bench icon by hash so no two remaining sims ever look identical */
      var h = 0;
      for (var i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % 360;
      body = '<circle cx="40" cy="40" r="22" fill="none" stroke="' + acc + '" stroke-width="2" stroke-dasharray="5 3"/>' +
        '<polygon points="40,20 58,52 22,52" fill="' + gold + '" fill-opacity=".28" stroke="' + ink + '" stroke-width="2" transform="rotate(' + (h % 90) + ' 40 40)"/>';
    }
    return '<svg class="lab-svg" viewBox="0 0 80 80" width="80" height="80" aria-hidden="true">' + body + '</svg>';
  }

  A.labArt = function (id, hero, fallback) {
    var photo = LAB_UNIQUE_PHOTO[id] || (id.indexOf('h-') === 0 ? fallback : '');
    return '<span class="' + (hero ? 'lab-hero-img' : 'lab-thumb') + (photo ? '' : ' lab-diagram') + '">' +
      (photo ? '<img src="' + A.esc(photo) + '" alt=""' + (hero ? '' : ' loading="lazy"') + '>' : labSvg(id)) + '</span>';
  };
})();
