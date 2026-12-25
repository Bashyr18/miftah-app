/* Mathematics, ages about 14 to 16: a short check and two practice papers of Miftāḥ's own, with their mark schemes.
   Every question, context, diagram and scheme here was written for this app. No examining board is named, copied or implied, and no
   outside examiner has checked the marks. docs/school-roadmap/EXAM-MATH.md holds the blueprint and says how to add a form.

   Text is [en, ar]. Maths goes inside {braces}: it is set left to right in both languages, with the reader's own digits.
   A part:  { id, t: topic, d: demand, q, eq?, f: [fields], m: [marks], sol: [lines], ok?: what else is accepted, slip: {w, fix, s: lesson} }
   A field: { id, k: 'num' | 'set' | 'expr' | 'std', a: answer, ...rule }     read and judged by ExamMath.read and ExamMath.judge
   A mark:  { k: 'M' method | 'A' answer | 'R' reason, by: 'app' | 'hand', t: what earns it, f?: field ids, ft?: follow-through rule } */
(function () {
  'use strict';
  var E = window.ExamMath = { VER: 1 };
  var say = function (x) { return window.A && window.A.ar() ? x[1] : x[0]; };

  E.TOPICS = {
    number: ['Number', 'الأعداد'], algebra: ['Algebra', 'الجبر'], ratio: ['Ratio and percentages', 'النسبة والنسب المئوية'],
    geometry: ['Shapes and measures', 'الأشكال والقياس'], graphs: ['Graphs and functions', 'الرسوم البيانية والدوال'], data: ['Data and chance', 'البيانات والاحتمال']
  };
  E.DEMAND = { R: ['Routine', 'مألوف'], U: ['Use it', 'تطبيق'], X: ['Reason about it', 'تعليل'] };
  /* topic → [routine, use, reason] marks. Both papers must match it cell by cell. */
  E.BLUEPRINT = { number: [3, 3, 0], algebra: [4, 4, 2], ratio: [2, 2, 2], geometry: [3, 3, 2], graphs: [2, 2, 1], data: [2, 2, 1] };
  E.MARKS = { total: 40, app: 18, hand: 22 };

  /* ---------- drawings: plain lines, coloured by the theme on screen and black on paper ---------- */
  var n1 = function (v) { return Math.round(v * 10) / 10; };
  var num = function (x) { return window.A ? window.A.num(x) : String(x); };
  function svg(w, h, label, body) { return '<svg class="xm-d" viewBox="0 0 ' + w + ' ' + h + '" role="img" dir="ltr" aria-label="' + window.A.esc(num(say(label))) + '">' + body + '</svg>'; }
  function ln(a, b, c, d, cl) { return '<line x1="' + n1(a) + '" y1="' + n1(b) + '" x2="' + n1(c) + '" y2="' + n1(d) + '" class="' + (cl || 'xm-ds') + '"/>'; }
  function tx(x, y, t, a, cl) { return '<text x="' + n1(x) + '" y="' + n1(y) + '" text-anchor="' + (a || 'middle') + '" class="xm-dt' + (cl ? ' ' + cl : '') + '">' + lrm(window.A.esc(num(Array.isArray(t) ? say(t) : t))) + '</text>'; }
  /* a bare Arabic number, such as a negative on an axis, is held left to right; one with a unit keeps the order of Arabic */
  function lrm(t) { return /[٠-٩]/.test(t) && !/[ء-ي]/.test(t) ? '\u200E' + t.replace(/([٠-٩.]+)/g, '\u200E$1\u200E') : t; }
  function box(x, y, w, h, cl) { return '<rect x="' + n1(x) + '" y="' + n1(y) + '" width="' + n1(w) + '" height="' + n1(h) + '" class="' + (cl || 'xm-df') + '"/>'; }
  function path(d, cl) { return '<path d="' + d + '" class="' + (cl || 'xm-ds') + '"/>'; }
  function dot(x, y) { return '<circle cx="' + n1(x) + '" cy="' + n1(y) + '" r="3" class="xm-dk"/>'; }
  /* an arc from angle a0 to a1, in degrees, anticlockwise from the right */
  function arc(x, y, r, a0, a1) { var p = function (a) { a *= Math.PI / 180; return n1(x + r * Math.cos(a)) + ' ' + n1(y - r * Math.sin(a)); }; return path('M' + p(a0) + 'A' + r + ' ' + r + ' 0 ' + (a1 - a0 > 180 ? 1 : 0) + ' 0 ' + p(a1), 'xm-da'); }
  var CM = ['cm', 'سم'], ME = ['m', 'م'], KG = ['kg', 'كغ'];
  var unit = function (v, u) { return num(v) + ' ' + say(u); };
  /* a graph on squared paper. o: x and y ranges, fn, names of the axes */
  function graph(o, label) {
    var W = 320, H = o.h || 270, l = 34, rt = 16, t = 20, b = 30, X = o.x, Y = o.y, s = '', v;
    var sx = function (q) { return l + (q - X[0]) / (X[1] - X[0]) * (W - l - rt); }, sy = function (q) { return H - b - (q - Y[0]) / (Y[1] - Y[0]) * (H - t - b); };
    for (v = X[0]; v <= X[1] + 1e-9; v += o.sx || 1) s += ln(sx(v), sy(Y[0]), sx(v), sy(Y[1]), 'xm-dg');
    for (v = Y[0]; v <= Y[1] + 1e-9; v += o.sy || 1) s += ln(sx(X[0]), sy(v), sx(X[1]), sy(v), 'xm-dg');
    var y0 = sy(Math.max(0, Y[0])), x0 = sx(Math.max(0, X[0])), lab = '';
    s += ln(sx(X[0]), y0, sx(X[1]), y0) + ln(x0, sy(Y[0]), x0, sy(Y[1]));
    for (v = X[0]; v <= X[1]; v++) if (v) lab += tx(sx(v), y0 + 15, String(v).replace('-', '−'), 'middle', 'xm-dh');
    for (v = Y[0]; v <= Y[1]; v++) if (v) lab += tx(x0 - 6, sy(v) + 4, String(v).replace('-', '−'), 'end', 'xm-dh');
    lab += tx(x0 - 6, y0 + 15, '0', 'end', 'xm-dh');
    var d = '', i, x, y; for (i = 0; i <= 120; i++) { x = o.from + (o.to - o.from) * i / 120; y = o.fn(x); d += (i ? 'L' : 'M') + n1(sx(x)) + ' ' + n1(sy(y)); }
    s += path(d, 'xm-dc') + lab + tx(sx(X[1]) + 2, y0 - 7, 'x', 'end') + tx(x0 + 9, sy(Y[1]) - 7, 'y');
    return svg(W, H, label, s);
  }

  /* ---------- the short check: two questions a topic ---------- */
  var D = {
    id: 'D', name: ['Quick check', 'فحص سريع'], about: ['12 short questions, two on each topic. No clock.', '12 سؤالًا قصيرًا، سؤالان في كل موضوع، بلا وقت محدد.'],
    qs: [
      { t: 'number', parts: [{ id: 'D1', q: ['Work out {5/6 − 3/4}. Give a fraction.', 'احسب {5/6 − 3/4}. اكتب الجواب كسرًا.'], f: [{ id: 'v', k: 'num', a: '1/12' }],
        sol: [['{10/12 − 9/12 = 1/12}', '{10/12 − 9/12 = 1/12}']], slip: { w: ['Taking away the tops and the bottoms separately.', 'طرح البسطين معًا والمقامين معًا.'], fix: ['Write both fractions with the same bottom number first.', 'اكتب الكسرين بمقام واحد أولًا.'], s: 'm8.fracop' } }] },
      { t: 'number', parts: [{ id: 'D2', q: ['Round {0.04863} to 2 significant figures.', 'قرّب {0.04863} إلى رقمين معنويين.'], f: [{ id: 'v', k: 'num', a: '0.049', rule: 'round', full: 0.04863 }],
        sol: [['The first significant figure is the 4, the next is the 8. The 6 after it rounds the 8 up: {0.049}.', 'الرقم المعنوي الأول هو 4 والثاني 8، والرقم 6 بعدهما يرفع 8 إلى 9: {0.049}.']], slip: { w: ['Counting the zeros at the front as significant figures.', 'عدّ الأصفار التي في البداية أرقامًا معنوية.'], fix: ['Start counting at the first digit that is not zero.', 'ابدأ العدّ من أول رقم ليس صفرًا.'], s: 'm8.sf' } }] },
      { t: 'algebra', parts: [{ id: 'D3', q: ['Solve {4(x − 3) = 2x + 9}.', 'حل المعادلة {4(x − 3) = 2x + 9}.'], f: [{ id: 'v', k: 'num', a: '10.5', lab: ['{x =}', '{x =}'] }],
        sol: [['{4x − 12 = 2x + 9}', '{4x − 12 = 2x + 9}'], ['{2x = 21}, so {x = 10.5}', '{2x = 21}، إذن {x = 10.5}']], slip: { w: ['Multiplying only the first term in the bracket.', 'ضرب الحد الأول في القوس وحده.'], fix: ['The 4 multiplies everything inside: {4x − 12}.', 'العدد 4 يُضرب في كل ما داخل القوس: {4x − 12}.'], s: 'd8.brackeq' } }] },
      { t: 'algebra', parts: [{ id: 'D4', q: ['Solve {x^2 + 2x − 35 = 0}. Give both answers.', 'حل المعادلة {x^2 + 2x − 35 = 0}. اكتب الحلين.'], f: [{ id: 'v', k: 'set', a: ['5', '-7'], lab: ['{x =}', '{x =}'] }],
        sol: [['{(x + 7)(x − 5) = 0}', '{(x + 7)(x − 5) = 0}'], ['{x = −7} or {x = 5}', '{x = −7} أو {x = 5}']], slip: { w: ['Reading the answers straight from the brackets, with the signs unchanged.', 'أخذ الحلين من القوسين مباشرة دون تغيير الإشارة.'], fix: ['Ask what makes each bracket equal to zero.', 'اسأل: ما القيمة التي تجعل كل قوس صفرًا؟'], s: 'm9.solveq' } }] },
      { t: 'ratio', parts: [{ id: 'D5', q: ['84 dates are shared between two plates in the ratio {2 : 5}. How many are on the fuller plate?', 'وُزّعت 84 تمرة على طبقين بنسبة {2 : 5}. كم تمرة في الطبق الأكثر؟'], f: [{ id: 'v', k: 'num', a: '60' }],
        sol: [['{84 ÷ 7 = 12} in each part', '{84 ÷ 7 = 12} في كل جزء'], ['{5 × 12 = 60}', '{5 × 12 = 60}']], slip: { w: ['Dividing by 5, or by 2, instead of by all 7 parts.', 'القسمة على 5 أو على 2 بدل الأجزاء السبعة كلها.'], fix: ['Add the parts first, then find one part.', 'اجمع الأجزاء أولًا ثم أوجد قيمة الجزء الواحد.'], s: 'm6.share' } }] },
      { t: 'ratio', parts: [{ id: 'D6', q: ['A price goes up from 80 to 92. What is the percentage increase?', 'ارتفع سعر من 80 إلى 92. ما النسبة المئوية للزيادة؟'], f: [{ id: 'v', k: 'num', a: '15', u: ['%', '٪'], ux: ['%'] }],
        sol: [['The rise is {92 − 80 = 12}', 'مقدار الزيادة {92 − 80 = 12}'], ['{12 ÷ 80 = 0.15}, which is 15%', '{12 ÷ 80 = 0.15} أي 15٪']], slip: { w: ['Dividing the rise by the new price.', 'قسمة الزيادة على السعر الجديد.'], fix: ['Compare the change with where it started, 80.', 'قارن التغير بالسعر الأول وهو 80.'], s: 'd8.pctchange' } }] },
      { t: 'geometry', parts: [{ id: 'D7', q: ['Find the length {x}.', 'أوجد الطول {x}.'], dia: function () {
        return svg(320, 160, ['A right-angled triangle. The longest side is 17 cm, one short side is 8 cm and the other is x.', 'مثلث قائم الزاوية. أطول أضلاعه 17 سم، وأحد الضلعين القصيرين 8 سم والآخر x.'],
          path('M60 130H240V34Z', 'xm-df') + path('M228 130V118H240', 'xm-ds') + tx(150, 150, 'x') + tx(248, 88, unit(8, CM), 'start') + tx(138, 74, unit(17, CM), 'end')); },
        f: [{ id: 'v', k: 'num', a: '15', u: CM, ux: ['cm', 'سم'] }],
        sol: [['{x^2 = 17^2 − 8^2 = 289 − 64 = 225}', '{x^2 = 17^2 − 8^2 = 289 − 64 = 225}'], ['{x = 15}', '{x = 15}']], slip: { w: ['Adding the squares when the missing side is a short one.', 'جمع المربعين مع أن الضلع المجهول ضلع قصير.'], fix: ['The side opposite the right angle is the longest. To find a short side, take away.', 'الضلع المقابل للزاوية القائمة هو الأطول. لإيجاد ضلع قصير اطرح.'], s: 'm8.pyth' } }] },
      { t: 'geometry', parts: [{ id: 'D8', q: ['A round plate has a radius of 6 cm. Find its area, to 1 decimal place. Use the {π} key on a calculator.', 'طبق مستدير نصف قطره 6 سم. أوجد مساحته مقرّبة إلى منزلة عشرية واحدة. استعمل مفتاح {π} في الآلة الحاسبة.'], f: [{ id: 'v', k: 'num', a: '113.1', rule: 'round', full: 36 * Math.PI, u: ['cm²', 'سم²'], ux: ['cm²', 'cm2', 'سم²', 'سم2'] }],
        sol: [['{π × 6^2 = 36π}', '{π × 6^2 = 36π}'], ['{113.097…}, which rounds to {113.1}', '{113.097…} وتُقرّب إلى {113.1}']], slip: { w: ['Using {2 × π × 6}, which is the distance round the edge.', 'استعمال {2 × π × 6} وهو طول المحيط.'], fix: ['Area is measured in squares, so the radius is squared.', 'المساحة تُقاس بالمربعات، لذلك يُربّع نصف القطر.'], s: 'm8.circ' } }] },
      { t: 'graphs', parts: [{ id: 'D9', q: ['What is the gradient of this line?', 'ما ميل هذا المستقيم؟'], dia: function () { return graph({ x: [-2, 4], y: [-3, 5], from: -1, to: 3, h: 280, fn: function (x) { return 2 * x - 1; } }, ['A straight line on a grid. It passes through (0, −1) and (2, 3).', 'مستقيم على شبكة يمر بالنقطتين (0, −1) و(2, 3).']); },
        f: [{ id: 'v', k: 'num', a: '2' }],
        sol: [['From {(0, −1)} to {(2, 3)} the line goes 2 across and 4 up.', 'من {(0, −1)} إلى {(2, 3)} يتحرك المستقيم 2 أفقيًا و4 إلى أعلى.'], ['{4 ÷ 2 = 2}', '{4 ÷ 2 = 2}']], slip: { w: ['Dividing across by up.', 'قسمة التغير الأفقي على الرأسي.'], fix: ['Gradient is how far up for each 1 across.', 'الميل هو مقدار الصعود مقابل كل وحدة أفقية.'], s: 'm8.slope' } }] },
      { t: 'graphs', parts: [{ id: 'D10', q: ['{f(x) = x^2 − 4x}. Work out {f(−2)}.', '{f(x) = x^2 − 4x}. احسب {f(−2)}.'], f: [{ id: 'v', k: 'num', a: '12' }],
        sol: [['{(−2)^2 − 4 × (−2) = 4 + 8 = 12}', '{(−2)^2 − 4 × (−2) = 4 + 8 = 12}']], slip: { w: ['Losing a minus sign: {−4 × (−2)} is {+8}.', 'ضياع إشارة السالب: {−4 × (−2)} يساوي {+8}.'], fix: ['Put the number in brackets each time you write it in.', 'ضع العدد بين قوسين كلما عوّضت به.'], s: 'm10.funcs' } }] },
      { t: 'data', parts: [{ id: 'D11', q: ['20 families were asked how many bicycles they own. Find the mean.', 'سُئلت 20 أسرة عن عدد الدراجات لديها. أوجد المتوسط الحسابي.'],
        tab: [[['Bicycles', 'الدراجات'], '0', '1', '2', '3'], [['Families', 'الأسر'], '4', '6', '5', '5']], f: [{ id: 'v', k: 'num', a: '1.55' }],
        sol: [['{0 × 4 + 1 × 6 + 2 × 5 + 3 × 5 = 31} bicycles', '{0 × 4 + 1 × 6 + 2 × 5 + 3 × 5 = 31} دراجة'], ['{31 ÷ 20 = 1.55}', '{31 ÷ 20 = 1.55}']], slip: { w: ['Dividing by 4, the number of columns.', 'القسمة على 4 وهو عدد الأعمدة.'], fix: ['Divide by how many families were asked, 20.', 'اقسم على عدد الأسر التي سُئلت وهو 20.'], s: 'x8m.freq' } }] },
      { t: 'data', parts: [{ id: 'D12', q: ['A fair spinner shows 1, 2, 3, 4 or 5. A fair counter lands red or blue. Both are used once. What is the probability of an odd number and red?', 'قرص دوّار عادل يقف على 1 أو 2 أو 3 أو 4 أو 5، وقطعة عادلة تقع على الأحمر أو الأزرق. استُعملا مرة واحدة. ما احتمال ظهور عدد فردي مع اللون الأحمر؟'], f: [{ id: 'v', k: 'num', a: '3/10', prob: true }],
        sol: [['{3/5 × 1/2 = 3/10}', '{3/5 × 1/2 = 3/10}']], slip: { w: ['Adding the two chances.', 'جمع الاحتمالين.'], fix: ['For this and that together, multiply when one does not affect the other.', 'لوقوع الأمرين معًا اضرب إذا كان أحدهما لا يؤثر في الآخر.'], s: 'm8.prob' } }] }
    ]
  };
  D.qs.forEach(function (q) { q.parts[0].t = q.t; q.parts[0].d = 'R'; q.parts[0].m = [{ k: 'A', by: 'app', f: ['v'], t: ['Right answer', 'الجواب الصحيح'] }]; });

  /* ---------- Form A ---------- */
  var M = function (en, ar) { return { k: 'M', by: 'hand', t: [en, ar] }; };
  var R = function (en, ar) { return { k: 'R', by: 'hand', t: [en, ar] }; };
  var Ans = function (f, en, ar, ft) { var o = { k: 'A', by: 'app', f: [].concat(f), t: [en, ar] }; if (ft) o.ft = ft; return o; };
  var SHOW = ['Show your working.', 'اكتب خطوات الحل.'];

  var A = {
    id: 'A', name: ['Form A', 'النموذج أ'], minutes: 45, marks: 40,
    qs: [
      { parts: [
        { id: 'A1a', t: 'number', d: 'R', q: ['A baker has {2 1/4} kg of flour. One loaf needs {3/8} kg. How many loaves can be made?', 'لدى خبّاز {2 1/4} كيلوغرام من الدقيق، ويحتاج الرغيف الواحد إلى {3/8} كيلوغرام. كم رغيفًا يمكن أن يُخبز؟'],
          f: [{ id: 'v', k: 'num', a: '6', lab: ['Loaves', 'عدد الأرغفة'], ux: ['loaves', 'أرغفة', 'ارغفة'] }],
          m: [M('Starts a division that would work, such as {9/4 × 8/3}, {18/8 ÷ 3/8} or {2.25 ÷ 0.375}', 'يبدأ قسمة صحيحة مثل {9/4 × 8/3} أو {18/8 ÷ 3/8} أو {2.25 ÷ 0.375}'), Ans('v', '6 loaves', '6 أرغفة')],
          sol: [['{2 1/4 ÷ 3/8 = 9/4 × 8/3}', '{2 1/4 ÷ 3/8 = 9/4 × 8/3}'], ['{72/12 = 6}', '{72/12 = 6}']],
          slip: { w: ['Multiplying {2 1/4} by {3/8}. That finds a part of the flour, not how many loaves.', 'ضرب {2 1/4} في {3/8}. هذا يعطي جزءًا من الدقيق لا عدد الأرغفة.'], fix: ['Ask how many lots of {3/8} fit into {2 1/4}. That is a division.', 'اسأل: كم مرة يوجد {3/8} في {2 1/4}؟ هذه قسمة.'], s: 'm8.fracop' } },
        { id: 'A1b', t: 'number', d: 'R', q: ['A grain of dust has a mass of {0.00042} grams. Write this number in standard form.', 'كتلة ذرة غبار {0.00042} غرام. اكتب هذا العدد بالصيغة القياسية.'],
          f: [{ id: 'v', k: 'std', a: ['4.2', '-4'] }],
          m: [Ans('v', '{4.2 × 10^−4}', '{4.2 × 10^−4}')],
          sol: [['Move the point 4 places to get a number between 1 and 10: {4.2}', 'حرّك الفاصلة 4 منازل لتحصل على عدد بين 1 و10: {4.2}'], ['The number is small, so the power is negative: {4.2 × 10^−4}', 'العدد صغير، فالأس سالب: {4.2 × 10^−4}']],
          ok: ['A number that is equal but not in standard form, such as {42 × 10^−5}, does not earn the mark.', 'العدد المساوي الذي ليس بالصيغة القياسية، مثل {42 × 10^−5}، لا ينال الدرجة.'],
          slip: { w: ['Writing a positive power for a number smaller than 1.', 'كتابة أس موجب لعدد أصغر من 1.'], fix: ['Check by going back: {4.2 × 10^4} would be 42000.', 'تحقق بالعودة: {4.2 × 10^4} يساوي 42000.'], s: 'm8.std' } }] },
      { parts: [
        { id: 'A2a', t: 'algebra', d: 'R', q: ['Expand and simplify.', 'فُكّ الأقواس وبسّط.'], eq: '3(2x − 5) − 2(x − 4)',
          f: [{ id: 'v', k: 'expr', v: 'x', a: '4x-7', form: 'simple', terms: 2 }],
          m: [M('Both brackets opened correctly: {6x − 15} and {−2x + 8}', 'فكّ القوسين فكًّا صحيحًا: {6x − 15} و{−2x + 8}'), Ans('v', '{4x − 7}', '{4x − 7}')],
          sol: [['{6x − 15 − 2x + 8}', '{6x − 15 − 2x + 8}'], ['{4x − 7}', '{4x − 7}']],
          ok: ['The terms may be in either order, such as {−7 + 4x}. It must be fully simplified.', 'يجوز ترتيب الحدين بأي شكل مثل {−7 + 4x}، ويجب أن يكون الجواب في أبسط صورة.'],
          slip: { w: ['Writing {−8} instead of {+8}.', 'كتابة {−8} بدل {+8}.'], fix: ['The {−2} multiplies the {−4} as well, and two negatives make a positive.', 'يُضرب {−2} في {−4} أيضًا، وحاصل ضرب سالبين موجب.'], s: 'd8.neginb' } },
        { id: 'A2b', t: 'algebra', d: 'R', q: ['Factorise.', 'حلّل إلى عوامل.'], eq: 'x^2 − 3x − 18',
          f: [{ id: 'v', k: 'expr', v: 'x', a: '(x-6)(x+3)', form: 'factor' }],
          m: [M('Finds two numbers that multiply to {−18} and add to {−3}, or two brackets that give two of the three terms', 'يجد عددين حاصل ضربهما {−18} ومجموعهما {−3}، أو قوسين يعطيان حدّين من الحدود الثلاثة'), Ans('v', '{(x − 6)(x + 3)}', '{(x − 6)(x + 3)}')],
          sol: [['{−6 × 3 = −18} and {−6 + 3 = −3}', '{−6 × 3 = −18} و{−6 + 3 = −3}'], ['{(x − 6)(x + 3)}', '{(x − 6)(x + 3)}']],
          ok: ['The brackets may be in either order.', 'يجوز كتابة القوسين بأي ترتيب.'],
          slip: { w: ['Writing {(x + 6)(x − 3)}, which gives {+3x} in the middle.', 'كتابة {(x + 6)(x − 3)}، وهذا يعطي {+3x} في الوسط.'], fix: ['Multiply your brackets out again. It takes ten seconds and finds this every time.', 'اضرب القوسين من جديد. لا يستغرق ذلك سوى ثوانٍ ويكشف الخطأ دائمًا.'], s: 'm9.fquad' } }] },
      { parts: [
        { id: 'A3a', t: 'ratio', d: 'R', q: ['Orange paint is made from red and yellow paint. The ratio of red to yellow is 3 to 5. How many litres of yellow paint are needed for 56 litres of orange paint?', 'يُصنع الدهان البرتقالي من الأحمر والأصفر، ونسبة الأحمر إلى الأصفر هي 3 إلى 5. كم لترًا من الأصفر يلزم لصنع 56 لترًا من البرتقالي؟'],
          f: [{ id: 'v', k: 'num', a: '35', u: ['litres', 'لتر'], ux: ['litres', 'litre', 'l', 'لتر', 'لترا', 'لترًا'] }],
          m: [M('Finds one part: {56 ÷ 8 = 7}', 'يجد قيمة الجزء الواحد: {56 ÷ 8 = 7}'), Ans('v', '35 litres', '35 لترًا')],
          sol: [['{3 + 5 = 8} parts, and {56 ÷ 8 = 7}', '{3 + 5 = 8} أجزاء، و{56 ÷ 8 = 7}'], ['{5 × 7 = 35}', '{5 × 7 = 35}']],
          slip: { w: ['Finding the red paint, 21 litres, by mistake.', 'إيجاد كمية الأحمر، وهي 21 لترًا، سهوًا.'], fix: ['The order of the ratio follows the order of the words: red, then yellow.', 'ترتيب النسبة يتبع ترتيب الكلمات: الأحمر ثم الأصفر.'], s: 'm6.share' } },
        { id: 'A3b', t: 'ratio', d: 'U', q: ['In a sale every price is cut by 15%. A bicycle now costs 204 riyals. What did it cost before the sale?', 'خُفّضت كل الأسعار في موسم التخفيضات بنسبة 15٪. ثمن دراجة الآن 204 ريالات. كم كان ثمنها قبل التخفيض؟'],
          f: [{ id: 'v', k: 'num', a: '240', u: ['riyals', 'ريال'], ux: ['riyals', 'riyal', 'ريال', 'ريالا', 'ريالًا'] }],
          m: [M('Sees that 204 is 85% of the old price: {204 ÷ 0.85}, or 1% is {2.4}', 'يدرك أن 204 تمثل 85٪ من الثمن القديم: {204 ÷ 0.85}، أو أن 1٪ يساوي {2.4}'), Ans('v', '240 riyals', '240 ريالًا')],
          sol: [['{100% − 15% = 85%}, so {0.85 × ? = 204}', '{100% − 15% = 85%}، إذن {0.85 × ? = 204}'], ['{204 ÷ 0.85 = 240}', '{204 ÷ 0.85 = 240}']],
          slip: { w: ['Adding 15% of 204, which gives {234.6}.', 'إضافة 15٪ من 204، وهذا يعطي {234.6}.'], fix: ['The 15% was taken from the old price, not from 204. Divide by {0.85}.', 'أُخذت 15٪ من الثمن القديم لا من 204. اقسم على {0.85}.'], s: 'm7.rev' } },
        { id: 'A3c', t: 'ratio', d: 'X', q: ['Another shop cuts a price by 20% and later raises the new price by 20%. Omar says, “Now it costs what it did at the start.” Is he right? Show how you know.', 'خفّض متجر آخر سعرًا بنسبة 20٪، ثم رفع السعر الجديد بنسبة 20٪. قال عمر: «عاد السعر إلى ما كان عليه». هل هو على صواب؟ بيّن كيف عرفت.'], f: [], why: true,
          m: [M('Works through both changes: {0.8 × 1.2 = 0.96}, or an example such as {100 → 80 → 96}', 'يحسب التغيرين معًا: {0.8 × 1.2 = 0.96}، أو يعطي مثالًا مثل {100 → 80 → 96}'), R('Says he is wrong because the final price is lower: 96% of the start, or 4% less', 'يقول إنه مخطئ لأن السعر الأخير أقل: 96٪ من السعر الأول، أي أقل بنسبة 4٪')],
          sol: [['Start with 100. After the cut it is 80.', 'لنبدأ بسعر 100. بعد التخفيض يصبح 80.'], ['20% of 80 is only 16, so it rises to 96.', '20٪ من 80 هي 16 فقط، فيرتفع السعر إلى 96.'], ['He is not right. The price is 4% lower than at the start.', 'ليس على صواب. السعر أقل من البداية بنسبة 4٪.']],
          slip: { w: ['Treating {−20%} and {+20%} as if they cancel.', 'اعتبار {−20%} و{+20%} يلغي أحدهما الآخر.'], fix: ['Each percentage is taken from a different amount. Multiply the two multipliers.', 'كل نسبة مأخوذة من مقدار مختلف. اضرب المُعاملين أحدهما في الآخر.'], s: 'm8.reppct' } }] },
      { stem: ['A shelf is 240 cm long, correct to the nearest 10 cm. Each box is 39 cm wide, correct to the nearest centimetre. The boxes stand side by side.', 'طول رف 240 سم مقرّبًا إلى أقرب 10 سم. عرض كل صندوق 39 سم مقرّبًا إلى أقرب سنتيمتر. تُوضع الصناديق متجاورة.'],
        dia: function () { var s = ln(20, 92, 300, 92) + ln(20, 97, 300, 97) + ln(20, 92, 20, 97) + ln(300, 92, 300, 97), i; for (i = 0; i < 3; i++) s += box(20 + i * 45.5, 46, 45.5, 46); return svg(320, 134, ['A shelf 240 cm long with three boxes on it, each 39 cm wide, and empty space after them.', 'رف طوله 240 سم عليه ثلاثة صناديق عرض كل منها 39 سم، وبعدها مكان فارغ.'], s + tx(43, 36, unit(39, CM)) + ln(20, 41, 65.5, 41, 'xm-da') + ln(20, 110, 300, 110, 'xm-da') + ln(20, 105, 20, 115, 'xm-da') + ln(300, 105, 300, 115, 'xm-da') + tx(160, 128, unit(240, CM)) + tx(212, 74, '…')); },
        parts: [{ id: 'A4', t: 'number', d: 'U', q: ['What is the greatest number of boxes that is sure to fit?', 'ما أكبر عدد من الصناديق يتسع له الرف بالتأكيد؟'],
          f: [{ id: 'v', k: 'num', a: '5', lab: ['Boxes', 'عدد الصناديق'], ux: ['boxes', 'صناديق'] }],
          m: [M('Finds the shortest the shelf can be, 235 cm, and the widest a box can be, {39.5} cm', 'يجد أقصر طول ممكن للرف وهو 235 سم، وأكبر عرض ممكن للصندوق وهو {39.5} سم'), M('Divides the shortest shelf by the widest box: {235 ÷ 39.5}', 'يقسم أقصر طول على أكبر عرض: {235 ÷ 39.5}'), Ans('v', '5 boxes', '5 صناديق')],
          sol: [['The shelf could be as short as 235 cm. A box could be as wide as {39.5} cm.', 'قد يكون طول الرف 235 سم فقط، وقد يبلغ عرض الصندوق {39.5} سم.'], ['{235 ÷ 39.5 = 5.94…}, so 5 boxes are sure to fit.', '{235 ÷ 39.5 = 5.94…}، إذن يتسع الرف لـ5 صناديق بالتأكيد.']],
          slip: { w: ['Using {240 ÷ 39 = 6.15…} and answering 6. If the shelf is a little short, the sixth box falls off.', 'استعمال {240 ÷ 39 = 6.15…} والإجابة بـ6. إذا كان الرف أقصر قليلًا فلن يتسع للصندوق السادس.'], fix: ['For “sure to fit”, take the worst case: shortest shelf, widest box.', 'عند عبارة «بالتأكيد» خذ أسوأ حالة: أقصر رف وأعرض صندوق.'], s: 'd10.bound2' } }] },
      { stem: ['{AB} is parallel to {CD}. {P} lies on {AB}, and {Q} and {R} lie on {CD}. Angle {APQ} is 52° and angle {BPR} is 67°.', 'المستقيم {AB} يوازي {CD}. النقطة {P} تقع على {AB}، والنقطتان {Q} و{R} تقعان على {CD}. الزاوية {APQ} قياسها 52° والزاوية {BPR} قياسها 67°.'],
        dia: function () { var P = [160, 46], Q = [74, 156], S = [206.7, 156]; return svg(320, 190, ['Two parallel lines, AB above CD. From P on AB, lines go down to Q and R on CD, making triangle PQR. Angle APQ is 52 degrees and angle BPR is 67 degrees.', 'مستقيمان متوازيان، AB فوق CD. من النقطة P على AB ينزل مستقيمان إلى Q وR على CD فيتكوّن المثلث PQR. الزاوية APQ قياسها 52 درجة والزاوية BPR قياسها 67 درجة.'],
          ln(20, 46, 300, 46) + ln(20, 156, 300, 156) + ln(P[0], P[1], Q[0], Q[1]) + ln(P[0], P[1], S[0], S[1]) + path('M262 41l8 5-8 5', 'xm-ds') + path('M262 151l8 5-8 5', 'xm-ds') + arc(160, 46, 26, 180, 232) + arc(160, 46, 32, 293, 360) + tx(118, 68, '52°') + tx(206, 72, '67°') + tx(14, 38, 'A') + tx(306, 38, 'B') + tx(14, 176, 'C') + tx(306, 176, 'D') + tx(160, 36, 'P') + tx(74, 176, 'Q') + tx(207, 176, 'R')); },
        parts: [
          { id: 'A5a', t: 'geometry', d: 'R', q: ['Write down the size of angle {PQR}.', 'اكتب قياس الزاوية {PQR}.'], f: [{ id: 'v', k: 'num', a: '52', u: ['°', '°'], ux: ['°'] }], m: [Ans('v', '52°', '52°')],
            sol: [['Angle {PQR} equals angle {APQ}, 52°.', 'الزاوية {PQR} تساوي الزاوية {APQ} أي 52°.']], slip: { w: ['Matching {PQR} with the 67° angle.', 'ربط الزاوية {PQR} بالزاوية 67°.'], fix: ['Follow the line {PQ}. The two equal angles sit at its two ends, on opposite sides of it.', 'تتبّع المستقيم {PQ}. الزاويتان المتساويتان عند طرفيه وعلى جانبين مختلفين منه.'], s: 'm7.parallel' } },
          { id: 'A5b', t: 'geometry', d: 'R', q: ['Give the reason for your answer.', 'اذكر سبب إجابتك.'], f: [], why: true, m: [R('Says they are alternate angles and {AB} is parallel to {CD}', 'يذكر أنهما متبادلتان وأن {AB} يوازي {CD}')],
            sol: [['They are alternate angles between parallel lines, so they are equal.', 'هما زاويتان متبادلتان بين مستقيمين متوازيين، فهما متساويتان.']], ok: ['“Z angles” shows the right idea, but the word to learn is “alternate”.', 'وصفهما بزاويتي حرف Z يدل على الفكرة، لكن المصطلح المطلوب هو «متبادلتان».'], slip: { w: ['Saying only “parallel lines”.', 'الاكتفاء بقول «مستقيمان متوازيان».'], fix: ['Name the pair of angles too: alternate, corresponding or co-interior.', 'سمِّ الزاويتين أيضًا: متبادلتان أو متناظرتان أو متحالفتان.'], s: 'x8m.parallel' } },
          { id: 'A5c', t: 'geometry', d: 'R', q: ['Work out angle {QPR}.', 'احسب قياس الزاوية {QPR}.'], f: [{ id: 'v', k: 'num', a: '61', u: ['°', '°'], ux: ['°'] }], m: [Ans('v', '61°', '61°')],
            sol: [['The angles at {P} on the line {AB} add to 180°: {180 − 52 − 67 = 61}', 'مجموع الزوايا عند {P} على المستقيم {AB} يساوي 180°: {180 − 52 − 67 = 61}']], slip: { w: ['Halving 180 or guessing that the triangle has two equal angles.', 'قسمة 180 على 2 أو افتراض أن في المثلث زاويتين متساويتين.'], fix: ['Use only what is given. Three angles make the straight line at {P}.', 'استعمل المعطيات فقط. ثلاث زوايا تكوّن المستقيم عند {P}.'], s: 'm7.line' } },
          { id: 'A5d', t: 'geometry', d: 'X', q: ['Now call angle {APQ} {a} and angle {BPR} {b}, whatever their sizes. Use the diagram to show that the angles of triangle {PQR} add up to 180°.', 'سمِّ الآن الزاوية {APQ} بالحرف {a} والزاوية {BPR} بالحرف {b} مهما كان قياسهما. استعمل الشكل لتبيّن أن مجموع زوايا المثلث {PQR} يساوي 180°.'], f: [], why: true,
            m: [M('Uses alternate angles twice: angle {PQR = a} and angle {PRQ = b}', 'يستعمل الزوايا المتبادلة مرتين: الزاوية {PQR = a} والزاوية {PRQ = b}'), R('Says that {a}, angle {QPR} and {b} make a straight line at {P}, so they add to 180°, and these are the three angles of the triangle', 'يقول إن {a} والزاوية {QPR} و{b} تكوّن مستقيمًا عند {P}، فمجموعها 180°، وهي نفسها زوايا المثلث الثلاث')],
            sol: [['Alternate angles: angle {PQR = a} and angle {PRQ = b}.', 'بالتبادل: الزاوية {PQR = a} والزاوية {PRQ = b}.'], ['At {P}, the line {AB} is straight, so {a}, angle {QPR} and {b} add to 180°.', 'عند {P} يكون {AB} مستقيمًا، فمجموع {a} والزاوية {QPR} و{b} يساوي 180°.'], ['Those are the three angles of the triangle, so they add to 180°.', 'وهذه هي زوايا المثلث الثلاث، فمجموعها 180°.']],
            slip: { w: ['Adding {52 + 61 + 67}. That checks one triangle, not every triangle.', 'جمع {52 + 61 + 67}. هذا يتحقق من مثلث واحد لا من كل مثلث.'], fix: ['A proof has to work for any sizes, so keep the letters.', 'يجب أن يصلح البرهان لأي قياس، فأبقِ الحروف.'], s: 'm9.proof' } }] },
      { stem: ['Two large crates and three small crates weigh 46 kg together. Four large crates and one small crate weigh 52 kg together. Crates of the same size weigh the same.', 'صندوقان كبيران وثلاثة صناديق صغيرة وزنها معًا 46 كغ. وأربعة صناديق كبيرة وصندوق صغير وزنها معًا 52 كغ. الصناديق المتساوية في الحجم متساوية في الوزن.'],
        dia: function () { var row = function (y, L0, S0, w) { var s = '', x = 14, i; for (i = 0; i < L0; i++) { s += box(x, y - 34, 34, 34); x += 38; } for (i = 0; i < S0; i++) { s += box(x, y - 20, 20, 20, 'xm-df2'); x += 24; } return s + ln(10, y, 206, y) + tx(224, y - 10, unit(w, KG), 'start'); };
          return svg(320, 112, ['Two rows. The first has 2 large and 3 small crates, 46 kg. The second has 4 large crates and 1 small crate, 52 kg.', 'صفّان. في الأول صندوقان كبيران و3 صغيرة، 46 كغ. وفي الثاني 4 صناديق كبيرة وصندوق صغير، 52 كغ.'], row(46, 2, 3, 46) + row(102, 4, 1, 52)); },
        parts: [{ id: 'A6', t: 'algebra', d: 'U', q: ['Find the weight of one large crate and of one small crate.', 'أوجد وزن الصندوق الكبير الواحد ووزن الصندوق الصغير الواحد.'],
          f: [{ id: 'l', k: 'num', a: '11', lab: ['Large', 'الكبير'], u: KG, ux: ['kg', 'كغ', 'كجم'] }, { id: 's', k: 'num', a: '8', lab: ['Small', 'الصغير'], u: KG, ux: ['kg', 'كغ', 'كجم'] }],
          m: [M('Writes both equations, such as {2x + 3y = 46} and {4x + y = 52}, or the same thing in words or pictures', 'يكتب المعادلتين مثل {2x + 3y = 46} و{4x + y = 52}، أو يعبّر عنهما بالكلام أو الرسم'), M('Removes one unknown correctly, such as {5y = 40} or {10x = 110}', 'يحذف أحد المجهولين حذفًا صحيحًا مثل {5y = 40} أو {10x = 110}'), Ans('l', 'Large crate 11 kg', 'الصندوق الكبير 11 كغ'),
            Ans('s', 'Small crate 8 kg', 'الصندوق الصغير 8 كغ', { f: 'l', go: function (g) { return [52 - 4 * g.l, (46 - 2 * g.l) / 3]; }, t: ['If the large crate is wrong, this mark is kept when the small one fits it in either sentence.', 'إذا كان وزن الكبير خطأً تُحفظ هذه الدرجة متى وافقه وزن الصغير في إحدى الجملتين.'] })],
          sol: [['{2x + 3y = 46} and {4x + y = 52}', '{2x + 3y = 46} و{4x + y = 52}'], ['Double the first: {4x + 6y = 92}. Take away the second: {5y = 40}, so {y = 8}.', 'ضاعف الأولى: {4x + 6y = 92}، ثم اطرح الثانية: {5y = 40}، إذن {y = 8}.'], ['{4x = 52 − 8 = 44}, so {x = 11}', '{4x = 52 − 8 = 44}، إذن {x = 11}'], ['Check: {2 × 11 + 3 × 8 = 46}', 'تحقق: {2 × 11 + 3 × 8 = 46}']],
          slip: { w: ['Taking the equations away before either letter matches.', 'طرح المعادلتين قبل أن يتساوى معامل أحد المجهولين.'], fix: ['Multiply one whole equation first, both sides, so that one letter has the same number in front.', 'اضرب معادلة كاملة بطرفيها أولًا حتى يتساوى معامل أحد الحرفين.'], s: 'd10.simul2' } }] },
      { stem: ['Water leaves a hose fixed at the top of a wall. The curve is {y = 3 + x − x^2/4}, where {x} is the distance from the wall and {y} is the height above the ground, both in metres.', 'يخرج الماء من خرطوم مثبّت أعلى جدار. معادلة المنحنى {y = 3 + x − x^2/4}، حيث {x} البعد عن الجدار و{y} الارتفاع عن الأرض، وكلاهما بالمتر.'],
        dia: function () { return graph({ x: [0, 7], y: [0, 5], sx: .5, sy: .5, from: 0, to: 6, h: 250, fn: function (x) { return 3 + x - x * x / 4; } }, ['A curve on squared paper. It starts at height 3 on the wall, rises to a highest point at (2, 4) and comes down to the ground at x = 6.', 'منحنى على ورق مربعات. يبدأ من ارتفاع 3 عند الجدار، ويصعد إلى أعلى نقطة (2, 4)، ثم ينزل إلى الأرض عند x = 6.']); },
        parts: [
          { id: 'A7a', t: 'graphs', d: 'R', q: ['How far from the wall does the water reach the ground?', 'على أي بعد من الجدار يصل الماء إلى الأرض؟'], f: [{ id: 'v', k: 'num', a: '6', u: ME, ux: ['m', 'م'] }], m: [Ans('v', '6 m', '6 م')], sol: [['The curve meets the ground, {y = 0}, at {x = 6}.', 'يلتقي المنحنى بالأرض، {y = 0}، عند {x = 6}.']], slip: { w: ['Reading where the curve starts, 3.', 'قراءة نقطة بداية المنحنى وهي 3.'], fix: ['On the ground the height is zero, so look along the {x}-axis.', 'على الأرض يكون الارتفاع صفرًا، فانظر على محور {x}.'], s: 'd8.solveg' } },
          { id: 'A7b', t: 'graphs', d: 'R', q: ['What is the greatest height of the water?', 'ما أقصى ارتفاع يبلغه الماء؟'], f: [{ id: 'v', k: 'num', a: '4', u: ME, ux: ['m', 'م'] }], m: [Ans('v', '4 m', '4 م')], sol: [['The highest point is {(2, 4)}, so the height is 4 m.', 'أعلى نقطة هي {(2, 4)}، فالارتفاع 4 م.']], slip: { w: ['Giving 2, the distance instead of the height.', 'الإجابة بـ2، وهو البعد لا الارتفاع.'], fix: ['Height is read on the {y}-axis.', 'يُقرأ الارتفاع على محور {y}.'], s: 'm10.complete' } },
          { id: 'A7c', t: 'graphs', d: 'U', q: ['In another garden, with the same wall and hose, the ground is a slope. It rises from the foot of the wall along the line {y = 0.75x}. How far across from the wall does the water hit the slope?', 'في حديقة أخرى، بالجدار والخرطوم نفسيهما، الأرض منحدرة ترتفع من أسفل الجدار على المستقيم {y = 0.75x}. على أي بعد أفقي من الجدار يصيب الماء المنحدر؟'], f: [{ id: 'v', k: 'num', a: '4', u: ME, ux: ['m', 'م'] }],
            m: [M('Draws the line through {(0, 0)} and {(4, 3)}, or puts {3 + x − x^2/4} equal to {0.75x}', 'يرسم المستقيم المار بالنقطتين {(0, 0)} و{(4, 3)}، أو يساوي {3 + x − x^2/4} بـ{0.75x}'), Ans('v', '4 m', '4 م')], sol: [['The line {y = 0.75x} passes through {(0, 0)} and {(4, 3)}.', 'يمر المستقيم {y = 0.75x} بالنقطتين {(0, 0)} و{(4, 3)}.'], ['The curve also passes through {(4, 3)}, because {3 + 4 − 4 = 3}. They meet 4 m from the wall.', 'ويمر المنحنى أيضًا بالنقطة {(4, 3)} لأن {3 + 4 − 4 = 3}. فيلتقيان على بعد 4 م من الجدار.']],
            slip: { w: ['Giving 3, the height where they meet.', 'الإجابة بـ3، وهو ارتفاع نقطة الالتقاء.'], fix: ['Mark the point where the line and the curve cross, then read the number the question asks for.', 'علّم نقطة تقاطع المستقيم والمنحنى، ثم اقرأ العدد الذي يطلبه السؤال.'], s: 'm10.simq' } },
          { id: 'A7d', t: 'graphs', d: 'X', q: ['Is the water ever 5 m above the foot of the wall? Say how the graph tells you.', 'هل يبلغ الماء ارتفاع 5 م فوق أسفل الجدار في أي لحظة؟ بيّن كيف يدل الرسم على ذلك.'], f: [], why: true, m: [R('Says no, because the highest point is at 4, or because the line {y = 5} never meets the curve', 'يجيب بلا، لأن أعلى نقطة عند 4، أو لأن المستقيم {y = 5} لا يلتقي بالمنحنى')], sol: [['No. The highest point of the curve is at height 4, so the line {y = 5} passes above it without touching.', 'لا. أعلى نقطة في المنحنى عند ارتفاع 4، فيمر المستقيم {y = 5} فوقه دون أن يلمسه.']], slip: { w: ['Answering “no” without a reason.', 'الإجابة بـ«لا» دون سبب.'], fix: ['Point to something you can see: the highest point, or a line that misses the curve.', 'أشر إلى شيء تراه: أعلى نقطة، أو مستقيم لا يلمس المنحنى.'], s: 'd8.solveg' } }] },
      { stem: ['A kite flies on a straight, tight string 40 m long. The string is tied to the top of a post {1.5} m tall and makes an angle of 35° with the horizontal.', 'تحلّق طائرة ورقية بخيط مشدود مستقيم طوله 40 م. الخيط مربوط بأعلى عمود ارتفاعه {1.5} م ويصنع مع الأفقي زاوية قياسها 35°.'],
        dia: function () { var x = 50, y = 164, X = x + 236 * Math.cos(35 * Math.PI / 180), Y = y - 236 * Math.sin(35 * Math.PI / 180); return svg(320, 200, ['A post 1.5 m tall with a string 40 m long going up from its top to a kite. The string is 35 degrees above the horizontal. The height h goes from the ground to the kite.', 'عمود ارتفاعه 1.5 م يخرج من أعلاه خيط طوله 40 م إلى طائرة ورقية. يرتفع الخيط عن الأفقي بزاوية 35 درجة. والارتفاع h من الأرض إلى الطائرة.'],
          ln(16, 184, 304, 184) + ln(x, y, x, 184, 'xm-dw') + ln(x, y, X, Y) + ln(x, y, X, y, 'xm-dd') + ln(X, Y, X, 184, 'xm-dd') + path('M' + n1(X) + ' ' + n1(Y) + 'l3 -14 13 -3 -3 14z', 'xm-df2') + arc(x, y, 40, 0, 35) + tx(x + 60, y - 12, '35°') + tx(x + 84, y - 78, unit(40, ME), 'end') + tx(x - 6, y + 14, unit('1.5', ME), 'end') + tx(X + 9, 112, 'h', 'start')); },
        parts: [{ id: 'A8', t: 'geometry', d: 'U', q: ['Find the height of the kite above the ground, {h}, to 1 decimal place.', 'أوجد ارتفاع الطائرة عن الأرض {h} مقرّبًا إلى منزلة عشرية واحدة.'],
          f: [{ id: 'v', k: 'num', a: '24.4', rule: 'round', full: 40 * Math.sin(35 * Math.PI / 180) + 1.5, u: ME, ux: ['m', 'م'] }],
          m: [M('Uses sine: {40 × sin 35°}', 'يستعمل الجيب: {40 × sin 35°}'), M('Adds the height of the post: {22.94… + 1.5}', 'يضيف ارتفاع العمود: {22.94… + 1.5}'), Ans('v', '{24.4} m', '{24.4} م')],
          sol: [['{40 × sin 35° = 22.94…}', '{40 × sin 35° = 22.94…}'], ['{22.94… + 1.5 = 24.44…}, which rounds to {24.4} m', '{22.94… + 1.5 = 24.44…}، وتُقرّب إلى {24.4} م']],
          slip: { w: ['Using cosine, or forgetting the post and stopping at {22.9}.', 'استعمال جيب التمام، أو نسيان العمود والتوقف عند {22.9}.'], fix: ['The height is opposite the angle, so use sine. Then look back at the drawing for what is left to add.', 'الارتفاع مقابل للزاوية، فاستعمل الجيب. ثم عد إلى الرسم لترى ما بقي أن تضيفه.'], s: 'm9.trigcalc' } }] },
      { stem: ['The bar chart shows how many books each of the 20 students in a class read last month.', 'يبيّن التمثيل بالأعمدة عدد الكتب التي قرأها كل طالب من طلاب صف عددهم 20 في الشهر الماضي.'],
        dia: function () { var v = [3, 7, 4, 4, 2], s = '', i, y = function (q) { return 160 - q * 17; }; for (i = 0; i <= 8; i++) s += ln(44, y(i), 304, y(i), 'xm-dg') + (i % 2 ? '' : tx(38, y(i) + 4, i, 'end')); v.forEach(function (q, k) { s += box(58 + k * 50, y(q), 32, q * 17) + tx(74 + k * 50, 177, k); }); return svg(320, 204, ['Bar chart. No books: 3 students. One book: 7. Two books: 4. Three books: 4. Four books: 2.', 'تمثيل بالأعمدة. لا كتب: 3 طلاب. كتاب واحد: 7. كتابان: 4. ثلاثة كتب: 4. أربعة كتب: 2.'], s + ln(44, 160, 304, 160) + ln(44, 160, 44, 20) + tx(174, 198, ['Books read', 'عدد الكتب']) + tx(44, 13, ['Students', 'عدد الطلاب'])); },
        parts: [
          { id: 'A9a', t: 'data', d: 'R', q: ['Write down the mode.', 'اكتب المنوال.'], f: [{ id: 'v', k: 'num', a: '1' }], m: [Ans('v', '1 book', 'كتاب واحد')], sol: [['The tallest bar stands on 1.', 'أطول عمود يقف على العدد 1.']], slip: { w: ['Giving 7, the height of the bar.', 'الإجابة بـ7، وهو ارتفاع العمود.'], fix: ['The mode is the value that happens most, not how often it happens.', 'المنوال هو القيمة الأكثر تكرارًا، لا عدد مرات تكرارها.'], s: 'm6.median' } },
          { id: 'A9b', t: 'data', d: 'R', q: ['Find the median.', 'أوجد الوسيط.'], f: [{ id: 'v', k: 'num', a: '1.5' }], m: [Ans('v', '{1.5} books', '{1.5} كتاب')], sol: [['With 20 students, the middle is between the 10th and the 11th.', 'مع 20 طالبًا يقع الوسط بين العاشر والحادي عشر.'], ['{3 + 7 = 10}, so the 10th read 1 and the 11th read 2. The median is {1.5}.', '{3 + 7 = 10}، فالعاشر قرأ كتابًا والحادي عشر قرأ كتابين. الوسيط {1.5}.']], slip: { w: ['Taking 2, the middle number on the axis.', 'أخذ 2 لأنه العدد الأوسط على المحور.'], fix: ['Line up the students, not the labels. Count along the bars.', 'رتّب الطلاب لا الأعداد المكتوبة. عدّ على الأعمدة.'], s: 'x8m.freq' } },
          { id: 'A9c', t: 'data', d: 'U', q: ['Two different students are chosen at random. What is the probability that neither of them read a book?', 'اختير طالبان مختلفان عشوائيًا. ما احتمال ألّا يكون أي منهما قد قرأ كتابًا؟'], f: [{ id: 'v', k: 'num', a: '3/190', prob: true }],
            m: [M('Multiplies with the second chance changed: {3/20 × 2/19}', 'يضرب مع تغيير الاحتمال الثاني: {3/20 × 2/19}'), Ans('v', '{3/190}', '{3/190}')], sol: [['First student: {3/20}. Then 2 of the 19 left: {2/19}.', 'الطالب الأول: {3/20}. ثم 2 من 19 باقين: {2/19}.'], ['{3/20 × 2/19 = 6/380 = 3/190}', '{3/20 × 2/19 = 6/380 = 3/190}']], ok: ['Any equal fraction, such as {6/380}. A rounded decimal is not exact, so it does not earn the mark.', 'يُقبل أي كسر مكافئ مثل {6/380}. العدد العشري المقرّب ليس دقيقًا فلا ينال الدرجة.'],
            slip: { w: ['Using {3/20} twice, as if the same student could be chosen again.', 'استعمال {3/20} مرتين كأن الطالب نفسه يمكن أن يُختار مرة أخرى.'], fix: ['After the first choice there is one student fewer, in both numbers.', 'بعد الاختيار الأول ينقص طالب واحد من العددين.'], s: 'x9m.indep' } },
          { id: 'A9d', t: 'data', d: 'X', q: ['There was a mistake: one of the students shown with 4 books really read 14. Does the median change? Does the mean change? Give a reason for each.', 'وقع خطأ: أحد الطالبين المسجّل لهما 4 كتب قرأ في الحقيقة 14 كتابًا. هل يتغير الوسيط؟ وهل يتغير المتوسط الحسابي؟ اذكر سببًا لكل منهما.'], f: [], why: true, m: [R('Both parts: the median stays, because the middle two students are the same; the mean rises, because the total goes up by 10', 'الأمران معًا: الوسيط لا يتغير لأن الطالبين الأوسطين لم يتغيرا، والمتوسط يرتفع لأن المجموع زاد 10')], sol: [['The median stays {1.5}. The 10th and 11th students have not changed.', 'يبقى الوسيط {1.5}، فالطالبان العاشر والحادي عشر لم يتغيرا.'], ['The mean rises from {35 ÷ 20 = 1.75} to {45 ÷ 20 = 2.25}, because every value counts in it.', 'يرتفع المتوسط من {35 ÷ 20 = 1.75} إلى {45 ÷ 20 = 2.25} لأن كل قيمة تدخل في حسابه.']], slip: { w: ['Saying that both change because a number changed.', 'القول إن كليهما يتغير لأن عددًا تغيّر.'], fix: ['Ask what each average looks at. The median sees only the middle. The mean sees every value.', 'اسأل: إلى ماذا ينظر كل مقياس؟ الوسيط يرى الوسط فقط، والمتوسط يرى كل القيم.'], s: 'd10.statcomp' } }] },
      { parts: [{ id: 'A10', t: 'algebra', d: 'X', q: ['Four whole numbers in a row are added together, such as {5 + 6 + 7 + 8}. Use algebra to show that the total is never a multiple of 4.', 'جُمعت أربعة أعداد صحيحة متتالية مثل {5 + 6 + 7 + 8}. استعمل الجبر لتبيّن أن المجموع لا يكون أبدًا من مضاعفات العدد 4.'], f: [], why: true,
        m: [M('Writes the four numbers with one letter and adds them: {4n + 6}, or the same from another start', 'يكتب الأعداد الأربعة بحرف واحد ويجمعها: {4n + 6}، أو ما يكافئه من بداية أخرى'), R('Explains why: {4n + 6 = 4(n + 1) + 2}, always 2 more than a multiple of 4', 'يعلّل: {4n + 6 = 4(n + 1) + 2}، فالمجموع يزيد دائمًا 2 على أحد مضاعفات 4')],
        sol: [['{n + (n + 1) + (n + 2) + (n + 3) = 4n + 6}', '{n + (n + 1) + (n + 2) + (n + 3) = 4n + 6}'], ['{4n + 6 = 4(n + 1) + 2}', '{4n + 6 = 4(n + 1) + 2}'], ['The first part is a multiple of 4, so dividing by 4 always leaves 2.', 'الجزء الأول من مضاعفات 4، فالقسمة على 4 تترك دائمًا باقيًا هو 2.']],
        slip: { w: ['Testing several examples and stopping there.', 'تجربة عدة أمثلة والتوقف عندها.'], fix: ['Examples can never cover “never”. A letter stands for every start at once.', 'الأمثلة لا تكفي لإثبات «أبدًا». أما الحرف فيمثل كل البدايات معًا.'], s: 'x10m.proof' } }] }
    ]
  };

  /* ---------- Form B ---------- */
  var B = {
    id: 'B', name: ['Form B', 'النموذج ب'], minutes: 45, marks: 40,
    qs: [
      { parts: [
        { id: 'B1a', t: 'number', d: 'R', q: ['A water tank is {5/6} full. {3/5} of the water in it is used. What fraction of the whole tank still has water in it?', 'خزان ماء ممتلئ إلى {5/6} منه. استُهلك {3/5} من الماء الذي فيه. ما الكسر الذي يمثل الجزء الباقي ممتلئًا من الخزان كله؟'],
          f: [{ id: 'v', k: 'num', a: '1/3' }],
          m: [M('Takes a fraction of the water: {5/6 × 2/5}, or {5/6 − 5/6 × 3/5}', 'يأخذ كسرًا من الماء: {5/6 × 2/5} أو {5/6 − 5/6 × 3/5}'), Ans('v', '{1/3}', '{1/3}')],
          sol: [['{2/5} of the water is left.', 'بقي {2/5} من الماء.'], ['{5/6 × 2/5 = 10/30 = 1/3}', '{5/6 × 2/5 = 10/30 = 1/3}']], ok: ['Any equal fraction, such as {10/30}. {0.33} is not exact.', 'يُقبل أي كسر مكافئ مثل {10/30}. أما {0.33} فليس دقيقًا.'],
          slip: { w: ['Working out {5/6 − 3/5}, as if {3/5} of the whole tank had been used.', 'حساب {5/6 − 3/5} كأن المستهلك {3/5} من الخزان كله.'], fix: ['Read “{3/5} of the water”. “Of” tells you what to multiply.', 'اقرأ: «{3/5} من الماء». كلمة «من» تدلك على ما تضرب فيه.'], s: 'm8.fracop' } },
        { id: 'B1b', t: 'number', d: 'R', q: ['A sheet of paper is {9.5 × 10^−5} metres thick. Write this as an ordinary number.', 'سُمك ورقة {9.5 × 10^−5} متر. اكتبه عددًا عشريًا عاديًا.'],
          f: [{ id: 'v', k: 'num', a: '0.000095', rule: 'plain', u: ME, ux: ['m', 'م'] }], m: [Ans('v', '{0.000095}', '{0.000095}')],
          sol: [['The power {−5} moves the point 5 places to make the number smaller.', 'الأس {−5} يحرّك الفاصلة 5 منازل ليصغر العدد.'], ['{9.5 × 10^−5 = 0.000095}', '{9.5 × 10^−5 = 0.000095}']],
          slip: { w: ['Writing five zeros after the point, which moves it one place too far.', 'كتابة خمسة أصفار بعد الفاصلة، وهذا يحرّكها منزلة زائدة.'], fix: ['Count the moves of the point, not the zeros.', 'عُدّ حركات الفاصلة لا الأصفار.'], s: 'm8.std' } }] },
      { parts: [
        { id: 'B2a', t: 'algebra', d: 'R', q: ['Expand and simplify.', 'فُكّ الأقواس وبسّط.'], eq: '(2x − 1)(x + 4)', f: [{ id: 'v', k: 'expr', v: 'x', a: '2x^2+7x-4', form: 'simple', terms: 3 }],
          m: [M('At least three of these four terms are right: {2x^2}, {8x}, {−x}, {−4}', 'ثلاثة على الأقل من هذه الحدود الأربعة صحيحة: {2x^2} و{8x} و{−x} و{−4}'), Ans('v', '{2x^2 + 7x − 4}', '{2x^2 + 7x − 4}')], sol: [['{2x^2 + 8x − x − 4}', '{2x^2 + 8x − x − 4}'], ['{2x^2 + 7x − 4}', '{2x^2 + 7x − 4}']], ok: ['The terms may be in any order. It must be fully simplified.', 'يجوز ترتيب الحدود بأي شكل، ويجب أن يكون الجواب في أبسط صورة.'],
          slip: { w: ['Multiplying only the first terms and the last terms: {2x^2 − 4}.', 'ضرب الحدين الأولين والأخيرين فقط: {2x^2 − 4}.'], fix: ['Every term in one bracket meets every term in the other. Look for four products.', 'كل حد في قوس يُضرب في كل حد في الآخر. ابحث عن أربعة نواتج.'], s: 'm9.expand' } },
        { id: 'B2b', t: 'algebra', d: 'R', q: ['Factorise fully.', 'حلّل تحليلًا كاملًا.'], eq: '5x^2 − 45', f: [{ id: 'v', k: 'expr', v: 'x', a: '5(x-3)(x+3)', form: 'factor' }],
          m: [M('Takes out the 5: {5(x^2 − 9)}', 'يُخرج العامل 5: {5(x^2 − 9)}'), Ans('v', '{5(x − 3)(x + 3)}', '{5(x − 3)(x + 3)}')], sol: [['{5(x^2 − 9)}', '{5(x^2 − 9)}'], ['{x^2 − 9} is a difference of two squares: {5(x − 3)(x + 3)}', '{x^2 − 9} فرق بين مربعين: {5(x − 3)(x + 3)}']], ok: ['The factors may be in any order. It must be fully factorised.', 'يجوز ترتيب العوامل بأي شكل، ويجب أن يكون التحليل كاملًا.'],
          slip: { w: ['Stopping at {5(x^2 − 9)}.', 'التوقف عند {5(x^2 − 9)}.'], fix: ['“Fully” means look again at what is left in the bracket.', 'كلمة «كاملًا» تعني أن تنظر من جديد فيما بقي داخل القوس.'], s: 'd9.diff2' } }] },
      { parts: [
        { id: 'B3a', t: 'ratio', d: 'R', q: ['A map has a scale of {1 : 25000}. A path is {6.4} cm long on the map. How long is the real path, in kilometres?', 'خريطة مقياس رسمها {1 : 25000}. طول ممر على الخريطة {6.4} سم. ما طول الممر الحقيقي بالكيلومترات؟'], f: [{ id: 'v', k: 'num', a: '1.6', u: ['km', 'كم'], ux: ['km', 'كم'] }],
          m: [M('Multiplies by the scale: {6.4 × 25000 = 160000} cm', 'يضرب في مقياس الرسم: {6.4 × 25000 = 160000} سم'), Ans('v', '{1.6} km', '{1.6} كم')], sol: [['{6.4 × 25000 = 160000} cm', '{6.4 × 25000 = 160000} سم'], ['{160000 ÷ 100 = 1600} m, and {1600 ÷ 1000 = 1.6} km', '{160000 ÷ 100 = 1600} م، و{1600 ÷ 1000 = 1.6} كم']],
          slip: { w: ['Giving 16 km or {0.16} km by changing the units wrongly.', 'الإجابة بـ16 كم أو {0.16} كم بسبب خطأ في تحويل الوحدات.'], fix: ['Go through metres: 100 cm in a metre, then 1000 m in a kilometre.', 'مرّ بالمتر: المتر 100 سم، والكيلومتر 1000 م.'], s: 'm6.scale' } },
        { id: 'B3b', t: 'ratio', d: 'U', q: ['A laptop costs 900 riyals. In its first year it loses 20% of its value. In its second year it loses 10% of what it is worth by then. What is it worth after two years?', 'ثمن حاسوب محمول 900 ريال. يفقد في سنته الأولى 20٪ من قيمته، وفي سنته الثانية 10٪ من القيمة التي وصل إليها. كم تصبح قيمته بعد سنتين؟'], f: [{ id: 'v', k: 'num', a: '648', u: ['riyals', 'ريال'], ux: ['riyals', 'riyal', 'ريال', 'ريالا', 'ريالًا'] }],
          m: [M('Takes the second percentage from the new value: {900 × 0.8 × 0.9}, or 720 and then 10% of 720', 'يأخذ النسبة الثانية من القيمة الجديدة: {900 × 0.8 × 0.9}، أو 720 ثم 10٪ من 720'), Ans('v', '648 riyals', '648 ريالًا')], sol: [['After one year: {900 × 0.8 = 720}', 'بعد سنة: {900 × 0.8 = 720}'], ['After two years: {720 × 0.9 = 648}', 'بعد سنتين: {720 × 0.9 = 648}']],
          slip: { w: ['Taking 30% from 900, which gives 630.', 'خصم 30٪ من 900، وهذا يعطي 630.'], fix: ['The 10% is taken from a smaller amount. Do one year at a time.', 'تُؤخذ نسبة 10٪ من مقدار أصغر. احسب سنة بعد سنة.'], s: 'd10.interest' } },
        { id: 'B3c', t: 'ratio', d: 'X', q: ['The table shows how long it takes to empty a pool with different numbers of the same pump. Is the time inversely proportional to the number of pumps? Use all three columns to show how you know.', 'يبيّن الجدول الزمن اللازم لتفريغ بركة بأعداد مختلفة من المضخة نفسها. هل يتناسب الزمن عكسيًا مع عدد المضخات؟ استعمل الأعمدة الثلاثة لتبيّن كيف عرفت.'], tab: [[['Pumps', 'المضخات'], '2', '3', '4'], [['Hours', 'الساعات'], '9', '6', '4.5']], f: [], why: true,
          m: [M('Multiplies pumps by hours in all three columns and gets 18 each time', 'يضرب عدد المضخات في الساعات في الأعمدة الثلاثة ويحصل على 18 كل مرة'), R('Says yes, because the product is always the same', 'يجيب بنعم لأن حاصل الضرب ثابت')], sol: [['{2 × 9 = 18}, {3 × 6 = 18} and {4 × 4.5 = 18}', '{2 × 9 = 18} و{3 × 6 = 18} و{4 × 4.5 = 18}'], ['The product is always 18, so yes, the time is inversely proportional to the number of pumps.', 'حاصل الضرب 18 دائمًا، إذن نعم، يتناسب الزمن عكسيًا مع عدد المضخات.']],
          slip: { w: ['Saying “one goes up and the other goes down”. That is true of many tables that are not inverse proportion.', 'القول «أحدهما يزيد والآخر ينقص». هذا يصدق على جداول كثيرة ليس فيها تناسب عكسي.'], fix: ['Test it: the two numbers multiplied together must stay the same.', 'اختبر ذلك: حاصل ضرب العددين يجب أن يبقى ثابتًا.'], s: 'm10.var' } }] },
      { stem: ['A rectangular field measures 46 m by 29 m, each correct to the nearest metre. Fencing is sold in rolls of exactly 10 m.', 'حقل مستطيل بُعداه 46 م و29 م، وكل منهما مقرّب إلى أقرب متر. يُباع السياج في لفّات طول كل منها 10 م بالضبط.'],
        dia: function () { var s = box(70, 26, 180, 113), i; for (i = 0; i <= 9; i++) s += ln(70 + i * 20, 22, 70 + i * 20, 30) + ln(70 + i * 20, 135, 70 + i * 20, 143); for (i = 1; i < 6; i++) s += ln(66, 26 + i * 18.8, 74, 26 + i * 18.8) + ln(246, 26 + i * 18.8, 254, 26 + i * 18.8); return svg(320, 168, ['A rectangle with a fence round it, 46 m long and 29 m wide.', 'مستطيل حوله سياج، طوله 46 م وعرضه 29 م.'], s + tx(160, 162, unit(46, ME)) + tx(262, 87, unit(29, ME), 'start')); },
        parts: [{ id: 'B4', t: 'number', d: 'U', q: ['What is the smallest number of rolls that is sure to go all the way round?', 'ما أقل عدد من اللفّات يكفي بالتأكيد لإحاطة الحقل كله؟'], f: [{ id: 'v', k: 'num', a: '16', lab: ['Rolls', 'عدد اللفّات'], ux: ['rolls', 'لفة', 'لفّة'] }],
          m: [M('Finds the longest each side can be: {46.5} m and {29.5} m', 'يجد أكبر طول ممكن لكل ضلع: {46.5} م و{29.5} م'), M('Finds the longest distance round: {2 × (46.5 + 29.5) = 152} m', 'يجد أكبر محيط ممكن: {2 × (46.5 + 29.5) = 152} م'), Ans('v', '16 rolls', '16 لفّة')], sol: [['The sides could be as long as {46.5} m and {29.5} m.', 'قد يبلغ طول الضلعين {46.5} م و{29.5} م.'], ['{2 × (46.5 + 29.5) = 152} m round the edge', '{2 × (46.5 + 29.5) = 152} م حول الحقل'], ['15 rolls give only 150 m, so 16 rolls are needed.', '15 لفّة تعطي 150 م فقط، فيلزم 16 لفّة.']],
          slip: { w: ['Using 46 and 29, which gives 150 m and 15 rolls. That could be 2 m short.', 'استعمال 46 و29، وهذا يعطي 150 م و15 لفّة، وقد ينقص متران.'], fix: ['For “sure to go round”, take the longest the sides could be, then round the rolls up.', 'عند عبارة «يكفي بالتأكيد» خذ أكبر طول ممكن للضلعين، ثم قرّب عدد اللفّات إلى أعلى.'], s: 'd10.bound2' } }] },
      { stem: ['{ABCDE} is a regular pentagon. The line {AC} is drawn.', 'الشكل {ABCDE} خماسي منتظم، ورُسم فيه القطر {AC}.'],
        dia: function () { var p = [], i, a; for (i = 0; i < 5; i++) { a = (90 + 72 - 72 * i) * Math.PI / 180; p.push([160 + 84 * Math.cos(a), 108 - 84 * Math.sin(a)]); } /* A left, B top, C right, D and E at the foot */ var lab = ['A', 'B', 'C', 'D', 'E'], off = [[-12, 0], [0, -8], [12, 0], [10, 14], [-10, 14]];
          return svg(320, 206, ['A regular pentagon with B at the top, C to the right, D and E at the foot and A to the left. A line joins A and C.', 'خماسي منتظم رأسه العلوي B، وC إلى اليمين، وD وE في الأسفل، وA إلى اليسار. يصل مستقيم بين A وC.'], path('M' + p.map(function (q) { return n1(q[0]) + ' ' + n1(q[1]); }).join('L') + 'Z', 'xm-df') + ln(p[0][0], p[0][1], p[2][0], p[2][1], 'xm-dc') + p.map(function (q, k) { return tx(q[0] + off[k][0], q[1] + off[k][1], lab[k]); }).join('')); },
        parts: [
          { id: 'B5a', t: 'geometry', d: 'R', q: ['Work out angle {ABC}.', 'احسب قياس الزاوية {ABC}.'], f: [{ id: 'v', k: 'num', a: '108', u: ['°', '°'], ux: ['°'] }], m: [Ans('v', '108°', '108°')], sol: [['The angles inside a pentagon add to {3 × 180 = 540}, in degrees.', 'مجموع زوايا الخماسي الداخلية بالدرجات {3 × 180 = 540}.'], ['{540 ÷ 5 = 108}', '{540 ÷ 5 = 108}']], slip: { w: ['Giving 72°, the outside angle.', 'الإجابة بـ72°، وهي الزاوية الخارجية.'], fix: ['The outside and inside angles make a straight line: {180 − 72 = 108}.', 'الزاويتان الخارجية والداخلية تكوّنان مستقيمًا: {180 − 72 = 108}.'], s: 'x8m.poly' } },
          { id: 'B5b', t: 'geometry', d: 'R', q: ['Work out angle {BAC}.', 'احسب قياس الزاوية {BAC}.'], f: [{ id: 'v', k: 'num', a: '36', u: ['°', '°'], ux: ['°'] }], m: [Ans('v', '36°', '36°', { f: 'B5a.v', go: function (g) { var a = g['B5a.v']; return a > 0 && a < 180 ? [(180 - a) / 2] : []; }, t: ['If the last answer was wrong, this mark is kept for taking it from 180 and halving.', 'إذا كان الجواب السابق خطأً تُحفظ هذه الدرجة عند طرحه من 180 ثم القسمة على 2.'] })], sol: [['{180 − 108 = 72}, shared equally between two angles', '{180 − 108 = 72} موزّعة بالتساوي على زاويتين'], ['{72 ÷ 2 = 36}', '{72 ÷ 2 = 36}']], slip: { w: ['Forgetting to halve, and giving 72°.', 'نسيان القسمة على 2 والإجابة بـ72°.'], fix: ['Two angles share what is left in the triangle.', 'تتقاسم زاويتان ما بقي في المثلث.'], s: 'm6.tri180' } },
          { id: 'B5c', t: 'geometry', d: 'R', q: ['Give the reason why angles {BAC} and {BCA} are equal.', 'اذكر سبب تساوي الزاويتين {BAC} و{BCA}.'], f: [], why: true, m: [R('Says that {AB = BC}, so triangle {ABC} is isosceles', 'يذكر أن {AB = BC}، فالمثلث {ABC} متساوي الساقين')], sol: [['{AB = BC} because the pentagon is regular, so triangle {ABC} is isosceles and the angles at its base are equal.', '{AB = BC} لأن الخماسي منتظم، فالمثلث {ABC} متساوي الساقين وزاويتا قاعدته متساويتان.']], slip: { w: ['Saying “because they look the same”.', 'القول «لأنهما تبدوان متساويتين».'], fix: ['Name the equal sides. Equal sides face equal angles.', 'سمِّ الضلعين المتساويين. الضلعان المتساويان تقابلهما زاويتان متساويتان.'], s: 'm6.tri180' } },
          { id: 'B5d', t: 'geometry', d: 'X', q: ['Show that {AC} is parallel to {ED}.', 'أثبت أن {AC} يوازي {ED}.'], f: [], why: true, m: [M('Finds angle {CAE}: {108 − 36 = 72}', 'يجد الزاوية {CAE}: {108 − 36 = 72}'), R('Says that angles {CAE} and {AED} add to 180° ({72 + 108}), so they are co-interior angles between parallel lines', 'يذكر أن مجموع الزاويتين {CAE} و{AED} يساوي 180° ({72 + 108})، فهما متحالفتان والمستقيمان متوازيان')], sol: [['Angle {CAE}, in degrees: {108 − 36 = 72}', 'الزاوية {CAE} بالدرجات: {108 − 36 = 72}'], ['Angle {AED} is another angle of the pentagon, 108°.', 'الزاوية {AED} زاوية أخرى من زوايا الخماسي، وقياسها 108°.'], ['{72 + 108 = 180}. Co-interior angles that add to 180° mean the lines are parallel.', '{72 + 108 = 180}. إذا كان مجموع الزاويتين المتحالفتين 180° فالمستقيمان متوازيان.']], ok: ['Any full argument, such as one that uses the line of symmetry through {B}.', 'تُقبل أي حجة كاملة، مثل استعمال محور التماثل المار بالنقطة {B}.'], slip: { w: ['Saying the lines are parallel because the drawing looks that way.', 'القول إن المستقيمين متوازيان لأن الرسم يبدو كذلك.'], fix: ['Find two angles that only parallel lines could make.', 'ابحث عن زاويتين لا تتكوّنان هكذا إلا مع التوازي.'], s: 'x8m.parallel' } }] },
      { stem: ['Tank {P} holds 150 litres and loses 4 litres every minute. Tank {Q} holds 45 litres and gains 3 litres every minute. Both start changing at the same moment.', 'في الخزان {P} 150 لترًا وينقص 4 لترات كل دقيقة. وفي الخزان {Q} 45 لترًا ويزيد 3 لترات كل دقيقة. يبدأ التغير فيهما في اللحظة نفسها.'],
        dia: function () { var t = function (x, h, nm, l, ch, up) { return box(x, 122 - h, 70, h, 'xm-df2') + path('M' + x + ' 22V122H' + (x + 70) + 'V22', 'xm-ds') + tx(x + 35, 142, nm) + tx(x + 35, 116, l) + path(up ? 'M' + (x + 88) + ' 84v-34m-6 8l6-8 6 8' : 'M' + (x + 88) + ' 50v34m-6 -8l6 8 6-8', 'xm-da') + tx(x + 100, 72, ch, 'start'); }; return svg(320, 152, ['Two tanks. P is nearly full with 150 litres and going down by 4 a minute. Q has 45 litres and is going up by 3 a minute.', 'خزانان. في P 150 لترًا وينقص 4 لترات في الدقيقة. وفي Q 45 لترًا ويزيد 3 لترات في الدقيقة.'], t(26, 90, 'P', '150', '4', false) + t(186, 27, 'Q', '45', '3', true)); },
        parts: [{ id: 'B6', t: 'algebra', d: 'U', q: ['After how many minutes do the tanks hold the same amount, and how much is that?', 'بعد كم دقيقة تتساوى الكميتان في الخزانين؟ وكم تكون الكمية حينئذ؟'], f: [{ id: 't', k: 'num', a: '15', lab: ['Time', 'الزمن'], u: ['minutes', 'دقيقة'], ux: ['minutes', 'min', 'دقيقة', 'د'] }, { id: 'w', k: 'num', a: '90', lab: ['Amount', 'الكمية'], u: ['litres', 'لتر'], ux: ['litres', 'l', 'لتر', 'لترا', 'لترًا'] }],
          m: [M('Writes both amounts with one letter: {150 − 4x} and {45 + 3x}, or lists them minute by minute', 'يكتب الكميتين بحرف واحد: {150 − 4x} و{45 + 3x}، أو يتتبعهما دقيقة بدقيقة'), M('Puts them equal and collects: {7x = 105}', 'يساوي بينهما ويجمع الحدود: {7x = 105}'), Ans('t', '15 minutes', '15 دقيقة'), Ans('w', '90 litres', '90 لترًا', { f: 't', go: function (g) { return g.t > 0 ? [150 - 4 * g.t, 45 + 3 * g.t] : []; }, t: ['If the time is wrong, this mark is kept when the amount fits that time in either tank.', 'إذا كان الزمن خطأً تُحفظ هذه الدرجة متى وافقته الكمية في أحد الخزانين.'] })],
          sol: [['{150 − 4x = 45 + 3x}', '{150 − 4x = 45 + 3x}'], ['{105 = 7x}, so {x = 15}', '{105 = 7x}، إذن {x = 15}'], ['{150 − 4 × 15 = 90}, and {45 + 3 × 15 = 90} agrees.', '{150 − 4 × 15 = 90}، و{45 + 3 × 15 = 90} يؤكد ذلك.']],
          slip: { w: ['Dividing 105 by 1, the difference between the two rates.', 'قسمة 105 على 1، وهو الفرق بين المعدلين.'], fix: ['One goes down while the other goes up, so the gap closes by {4 + 3 = 7} litres each minute.', 'أحدهما ينقص والآخر يزيد، فيضيق الفرق {4 + 3 = 7} لترات كل دقيقة.'], s: 'm7.both' } }] },
      { stem: ['The graph shows the curve {y = x^2 − 2x − 3}.', 'يبيّن الرسم المنحنى {y = x^2 − 2x − 3}.'],
        dia: function () { return graph({ x: [-3, 5], y: [-5, 6], from: -2.1, to: 4.1, h: 330, fn: function (x) { return x * x - 2 * x - 3; } }, ['A curve like a bowl. It crosses the x-axis at −1 and 3, crosses the y-axis at −3, and has its lowest point at (1, −4).', 'منحنى على شكل وعاء. يقطع محور x عند −1 و3، ويقطع محور y عند −3، وأدنى نقطة فيه (1, −4).']); },
        parts: [
          { id: 'B7a', t: 'graphs', d: 'R', q: ['Write down the two values of {x} where {y = 0}.', 'اكتب قيمتي {x} اللتين تكون عندهما {y = 0}.'], f: [{ id: 'v', k: 'set', a: ['-1', '3'], lab: ['{x =}', '{x =}'] }], m: [Ans('v', '{−1} and 3', '{−1} و3')], sol: [['The curve crosses the {x}-axis at {−1} and at 3.', 'يقطع المنحنى محور {x} عند {−1} وعند 3.']], slip: { w: ['Giving {−3}, where the curve crosses the other axis.', 'الإجابة بـ{−3}، حيث يقطع المنحنى المحور الآخر.'], fix: ['{y = 0} is the {x}-axis itself. Find where the curve crosses it.', '{y = 0} هو محور {x} نفسه. ابحث أين يقطعه المنحنى.'], s: 'd8.solveg' } },
          { id: 'B7b', t: 'graphs', d: 'R', q: ['What is the least value of {y}?', 'ما أصغر قيمة لـ{y}؟'], f: [{ id: 'v', k: 'num', a: '-4' }], m: [Ans('v', '{−4}', '{−4}')], sol: [['The lowest point is {(1, −4)}, so the least value of {y} is {−4}.', 'أدنى نقطة هي {(1, −4)}، فأصغر قيمة لـ{y} هي {−4}.']], slip: { w: ['Giving 1, the value of {x} at the lowest point.', 'الإجابة بـ1، وهي قيمة {x} عند أدنى نقطة.'], fix: ['Read across to the {y}-axis for a value of {y}.', 'لقراءة قيمة {y} انتقل أفقيًا إلى محور {y}.'], s: 'm10.complete' } },
          { id: 'B7c', t: 'graphs', d: 'U', q: ['Use a straight line on the graph to solve {x^2 − 2x − 3 = x + 1}.', 'استعمل مستقيمًا على الرسم لحل المعادلة {x^2 − 2x − 3 = x + 1}.'], f: [{ id: 'v', k: 'set', a: ['-1', '4'], lab: ['{x =}', '{x =}'] }], m: [M('Uses the line {y = x + 1}, which passes through {(0, 1)} and {(1, 2)}, or gets {x^2 − 3x − 4 = 0}', 'يستعمل المستقيم {y = x + 1} المار بالنقطتين {(0, 1)} و{(1, 2)}، أو يصل إلى {x^2 − 3x − 4 = 0}'), Ans('v', '{−1} and 4', '{−1} و4')], sol: [['Draw {y = x + 1}. It passes through {(0, 1)} and {(1, 2)}.', 'ارسم {y = x + 1}. يمر بالنقطتين {(0, 1)} و{(1, 2)}.'], ['It meets the curve at {(−1, 0)} and {(4, 5)}, so {x = −1} or {x = 4}.', 'يلتقي بالمنحنى عند {(−1, 0)} و{(4, 5)}، إذن {x = −1} أو {x = 4}.']], slip: { w: ['Giving where the curve is zero again, or finding only one crossing.', 'تكرار قيمتي الصفر، أو إيجاد نقطة تقاطع واحدة فقط.'], fix: ['Each side of the equation is its own graph. Look for every place they meet.', 'كل طرف من المعادلة له رسم خاص به. ابحث عن كل نقاط التقائهما.'], s: 'm10.simq' } },
          { id: 'B7d', t: 'graphs', d: 'X', q: ['The line {y = k} meets the curve at only one point. What is {k}? Say how you know.', 'المستقيم {y = k} يلتقي بالمنحنى في نقطة واحدة فقط. ما قيمة {k}؟ بيّن كيف عرفت.'], f: [], why: true, m: [R('Says {k = −4} because a flat line through the lowest point only touches the curve there', 'يقول إن {k = −4} لأن المستقيم الأفقي المار بأدنى نقطة يمس المنحنى عندها فقط')], sol: [['{k = −4}. A flat line higher up crosses the curve twice, and a lower one misses it. Only the line through the lowest point meets it once.', '{k = −4}. المستقيم الأفقي الأعلى يقطع المنحنى مرتين، والأدنى لا يلتقي به. وحده المار بأدنى نقطة يلتقي به مرة واحدة.']], slip: { w: ['Giving {k = −3} because the curve crosses the {y}-axis there.', 'الإجابة بأن {k = −3} لأن المنحنى يقطع محور {y} هناك.'], fix: ['Slide a flat ruler down the graph and count how many times it meets the curve.', 'حرّك مسطرة أفقية إلى أسفل على الرسم وعُدّ نقاط التقائها بالمنحنى.'], s: 'd8.solveg' } }] },
      { stem: ['The end wall of a shed is a rectangle with a triangle on top. The rectangle is 6 m wide and {2.5} m tall. Each sloping edge of the roof is 4 m long.', 'الجدار الأمامي لمخزن مستطيل فوقه مثلث. عرض المستطيل 6 م وارتفاعه {2.5} م، وطول كل حافة مائلة من السقف 4 م.'],
        dia: function () { var u = 34, x = 58, w = 6 * u, y = 178, h = 2.5 * u, r = Math.sqrt(7) * u; return svg(320, 204, ['A rectangle 6 m wide and 2.5 m tall with a triangle on top. Both sloping sides are 4 m.', 'مستطيل عرضه 6 م وارتفاعه 2.5 م فوقه مثلث، وطول كل ضلع مائل 4 م.'], path('M' + x + ' ' + y + 'V' + n1(y - h) + 'L' + (x + w / 2) + ' ' + n1(y - h - r) + 'L' + (x + w) + ' ' + n1(y - h) + 'V' + y + 'Z', 'xm-df') + ln(x, y - h, x + w, y - h, 'xm-dd') + tx(x + w / 2, y + 18, unit(6, ME)) + tx(x + w + 6, y - h / 2 + 4, unit('2.5', ME), 'start') + tx(x + w * .22, y - h - r * .62, unit(4, ME), 'end') + tx(x + w * .78, y - h - r * .62, unit(4, ME), 'start')); },
        parts: [{ id: 'B8', t: 'geometry', d: 'U', q: ['Find the area of the wall, to 1 decimal place.', 'أوجد مساحة الجدار مقرّبة إلى منزلة عشرية واحدة.'], f: [{ id: 'v', k: 'num', a: '22.9', rule: 'round', full: 15 + 3 * Math.sqrt(7), u: ['m²', 'م²'], ux: ['m²', 'm2', 'م²', 'م2'] }],
          m: [M('Finds the height of the triangle: {√(4^2 − 3^2) = 2.645…}', 'يجد ارتفاع المثلث: {√(4^2 − 3^2) = 2.645…}'), M('Adds the two areas: {6 × 2.5 + 1/2 × 6 × 2.645…}', 'يجمع المساحتين: {6 × 2.5 + 1/2 × 6 × 2.645…}'), Ans('v', '{22.9} m²', '{22.9} م²')], sol: [['Half of 6 is 3. The height of the triangle is {√(4^2 − 3^2) = √7 = 2.645…}', 'نصف 6 هو 3. ارتفاع المثلث {√(4^2 − 3^2) = √7 = 2.645…}'], ['Triangle: {1/2 × 6 × 2.645… = 7.937…}', 'المثلث: {1/2 × 6 × 2.645… = 7.937…}'], ['{15 + 7.937… = 22.937…}, which rounds to {22.9} m²', '{15 + 7.937… = 22.937…}، وتُقرّب إلى {22.9} م²']],
          slip: { w: ['Using the sloping 4 m as the height of the triangle, which gives 27.', 'استعمال الضلع المائل 4 م ارتفاعًا للمثلث، وهذا يعطي 27.'], fix: ['Height goes straight up. Split the triangle in half and use Pythagoras.', 'الارتفاع عمودي. اقسم المثلث نصفين واستعمل نظرية فيثاغورس.'], s: 'm8.pyth' } }] },
      { stem: ['The box plots show how long two bus routes to a college take, in minutes, over one term.', 'يبيّن مخططا الصندوق الزمن بالدقائق الذي يستغرقه خطّا حافلة إلى الكلية خلال فصل دراسي.'],
        dia: function () { var X = function (m) { return 34 + (m - 20) * 6.6; }, s = '', m; for (m = 20; m <= 60; m += 2) s += ln(X(m), 22, X(m), 142, m % 10 ? 'xm-dg' : 'xm-dg2'); for (m = 20; m <= 60; m += 10) s += tx(X(m), 158, m); var bp = function (y, v, n) { return ln(X(v[0]), y, X(v[1]), y) + ln(X(v[3]), y, X(v[4]), y) + ln(X(v[0]), y - 8, X(v[0]), y + 8) + ln(X(v[4]), y - 8, X(v[4]), y + 8) + box(X(v[1]), y - 14, X(v[3]) - X(v[1]), 28) + ln(X(v[2]), y - 14, X(v[2]), y + 14, 'xm-dw') + tx(18, y + 5, n); };
          return svg(320, 184, ['Two box plots from 20 to 60 minutes. Route P: 22, 30, 34, 44, 58. Route Q: 28, 32, 36, 40, 46.', 'مخططا صندوق من 20 إلى 60 دقيقة. الخط P: 22، 30، 34، 44، 58. الخط Q: 28، 32، 36، 40، 46.'], s + ln(X(20), 142, X(60), 142) + bp(52, [22, 30, 34, 44, 58], 'P') + bp(108, [28, 32, 36, 40, 46], 'Q') + tx(X(40), 178, ['Minutes', 'الدقائق'])); },
        parts: [
          { id: 'B9a', t: 'data', d: 'R', q: ['Write down the median time for Route {P}.', 'اكتب وسيط الزمن للخط {P}.'], f: [{ id: 'v', k: 'num', a: '34', u: ['minutes', 'دقيقة'], ux: ['minutes', 'min', 'دقيقة', 'د'] }], m: [Ans('v', '34 minutes', '34 دقيقة')], sol: [['The line inside the box for {P} is at 34.', 'الخط داخل صندوق {P} عند 34.']], slip: { w: ['Taking the middle of the whole plot, 40.', 'أخذ منتصف المخطط كله وهو 40.'], fix: ['The median is the line inside the box. It need not be in the middle.', 'الوسيط هو الخط داخل الصندوق، ولا يلزم أن يكون في المنتصف.'], s: 'm10.hist' } },
          { id: 'B9b', t: 'data', d: 'R', q: ['Find the interquartile range for Route {Q}.', 'أوجد المدى الربيعي للخط {Q}.'], f: [{ id: 'v', k: 'num', a: '8', u: ['minutes', 'دقيقة'], ux: ['minutes', 'min', 'دقائق', 'دقيقة', 'د'] }], m: [Ans('v', '8 minutes', '8 دقائق')], sol: [['The box for {Q} runs from 32 to 40: {40 − 32 = 8}', 'يمتد صندوق {Q} من 32 إلى 40: {40 − 32 = 8}']], slip: { w: ['Giving 18, the whole range from end to end.', 'الإجابة بـ18، وهو المدى كله من الطرف إلى الطرف.'], fix: ['Interquartile range is the width of the box only.', 'المدى الربيعي هو عرض الصندوق وحده.'], s: 'm10.hist' } },
          { id: 'B9c', t: 'data', d: 'U', q: ['Mariam goes by Route {P} and comes home by Route {Q}. The probability that {P} is late is {0.2}. The probability that {Q} is late is {0.1}. One does not affect the other. What is the probability that exactly one of them is late?', 'تذهب مريم بالخط {P} وتعود بالخط {Q}. احتمال تأخر {P} هو {0.2} واحتمال تأخر {Q} هو {0.1}، ولا يؤثر أحدهما في الآخر. ما احتمال أن يتأخر واحد منهما فقط؟'], f: [{ id: 'v', k: 'num', a: '0.26', prob: true }], m: [M('Finds both ways and adds them: {0.2 × 0.9 + 0.8 × 0.1}', 'يجد الحالتين ويجمعهما: {0.2 × 0.9 + 0.8 × 0.1}'), Ans('v', '{0.26}', '{0.26}')], sol: [['{P} late and {Q} on time: {0.2 × 0.9 = 0.18}', '{P} متأخر و{Q} في موعده: {0.2 × 0.9 = 0.18}'], ['{P} on time and {Q} late: {0.8 × 0.1 = 0.08}', '{P} في موعده و{Q} متأخر: {0.8 × 0.1 = 0.08}'], ['{0.18 + 0.08 = 0.26}', '{0.18 + 0.08 = 0.26}']], ok: ['Equal forms, such as {13/50} or 26%.', 'تُقبل الصور المكافئة مثل {13/50} أو 26٪.'],
            slip: { w: ['Adding {0.2 + 0.1}. That counts the days when both are late twice.', 'جمع {0.2 + 0.1}. هذا يحسب الأيام التي يتأخر فيها الخطان مرتين.'], fix: ['Write each way it can happen, with “late” and “on time” for both buses.', 'اكتب كل حالة ممكنة، مع «متأخر» أو «في موعده» لكل حافلة.'], s: 'm9.tree' } },
          { id: 'B9d', t: 'data', d: 'X', q: ['Route {P} has the lower median. Give one reason, from the box plots, why Mariam might still choose Route {Q}.', 'وسيط الخط {P} أقل. اذكر سببًا واحدًا من المخططين قد يجعل مريم تختار الخط {Q} مع ذلك.'], f: [], why: true, m: [R('Compares the spread with figures: the interquartile range is 8 against 14, or the longest time is 46 against 58, so {Q} is easier to rely on', 'يقارن التشتت بالأعداد: المدى الربيعي 8 مقابل 14، أو أطول زمن 46 مقابل 58، فالاعتماد على {Q} أسهل')], sol: [['The times for {Q} are closer together. Its interquartile range is 8 minutes, and {P} has 14. Its longest journey is 46 minutes, and {P} can take 58.', 'أزمنة {Q} أقرب بعضها إلى بعض. مداه الربيعي 8 دقائق، والمدى الربيعي للخط {P} هو 14 دقيقة. وأطول رحلة له 46 دقيقة، وقد تبلغ الرحلة 58 دقيقة في الخط {P}.']], slip: { w: ['Saying “{Q} is better” with no figures.', 'القول «{Q} أفضل» دون أعداد.'], fix: ['Compare one number from each plot, then say what it means for the journey.', 'قارن عددًا من كل مخطط، ثم قل ماذا يعني ذلك للرحلة.'], s: 'd10.statcomp' } }] },
      { parts: [{ id: 'B10', t: 'algebra', d: 'X', q: ['Two whole numbers in a row are squared, and the smaller square is taken from the larger, such as {8^2 − 7^2}. Use algebra to show that the answer is always odd.', 'رُبّع عددان صحيحان متتاليان ثم طُرح المربع الأصغر من الأكبر، مثل {8^2 − 7^2}. استعمل الجبر لتبيّن أن الناتج فردي دائمًا.'], f: [], why: true,
        m: [M('Writes the difference with one letter and simplifies it: {(n + 1)^2 − n^2 = 2n + 1}', 'يكتب الفرق بحرف واحد ويبسّطه: {(n + 1)^2 − n^2 = 2n + 1}'), R('Explains why it is odd: {2n} is even, so {2n + 1} is one more than an even number', 'يعلّل كونه فرديًا: {2n} عدد زوجي، إذن {2n + 1} يزيد واحدًا على عدد زوجي')],
        sol: [['{(n + 1)^2 − n^2 = n^2 + 2n + 1 − n^2 = 2n + 1}', '{(n + 1)^2 − n^2 = n^2 + 2n + 1 − n^2 = 2n + 1}'], ['{2n} is always even, so {2n + 1} is always odd.', '{2n} زوجي دائمًا، إذن {2n + 1} فردي دائمًا.']],
        slip: { w: ['Writing {(n + 1)^2} as {n^2 + 1}.', 'كتابة {(n + 1)^2} على صورة {n^2 + 1}.'], fix: ['Write the bracket twice and multiply every pair: {n^2 + 2n + 1}.', 'اكتب القوس مرتين واضرب كل حدّين: {n^2 + 2n + 1}.'], s: 'x10m.proof' } }] }
    ]
  };
  E.forms = { D: D, A: A, B: B };
  E.SHOW = SHOW;
  ['D', 'A', 'B'].forEach(function (k) { E.forms[k].qs.forEach(function (q, i) { q.n = i + 1; q.parts.forEach(function (p, j) { p.qn = i + 1; p.pn = j; p.n = p.m.length; }); q.n0 = q.parts.reduce(function (a, p) { return a + p.n; }, 0); }); });
  E.parts = function (form) { return E.forms[form].qs.reduce(function (a, q) { return a.concat(q.parts); }, []); };

  /* ---------- reading what a student typed ---------- */
  var EAST = '٠١٢٣٤٥٦٧٨٩', FARS = '۰۱۲۳۴۵۶۷۸۹', VULG = { '½': '1/2', '⅓': '1/3', '⅔': '2/3', '¼': '1/4', '¾': '3/4', '⅕': '1/5', '⅛': '1/8', '⅜': '3/8' };
  function plain(s) {
    return String(s == null ? '' : s).replace(/[٠-٩]/g, function (c) { return EAST.indexOf(c); }).replace(/[۰-۹]/g, function (c) { return FARS.indexOf(c); })
      .replace(/٫/g, '.').replace(/٬/g, ',').replace(/٪/g, '%').replace(/[−–—‐‑]/g, '-').replace(/[⁄∕]/g, '/').replace(/[\u200e\u200f\u2066-\u2069\u061c]/g, '').replace(/[\u00a0\u2009\u202f]/g, ' ')
      .replace(/[½⅓⅔¼¾⅕⅛⅜]/g, function (c) { return ' ' + VULG[c]; }).trim();
  }
  E.plain = plain;
  function ratOf(s) { /* '-1.25' → [-125, 100], digit by digit, so nothing is lost to rounding */ var m = /^([+-]?)(\d*)(?:\.(\d+))?$/.exec(s); if (!m || (!m[2] && !m[3])) return null; var f = m[3] || '', n = parseInt((m[2] || '0') + f, 10); return [m[1] === '-' ? -n : n, Math.pow(10, f.length)]; }
  /* a number as typed: whole, decimal, fraction, mixed number or percentage. Returns {n, d, v, as} or null when it cannot be read. */
  E.readNum = function (raw, f) {
    f = f || {}; var s = plain(raw).toLowerCase(), pct = false, as = 'dec', m;
    s = s.replace(/^[a-z]\s*=\s*/, '');
    (f.ux || []).slice().sort(function (a, b) { return b.length - a.length; }).some(function (u) { u = plain(u).toLowerCase(); if (s.length > u.length && s.slice(-u.length) === u) { s = s.slice(0, -u.length).trim(); return true; } return false; });
    if (f.prob && /%$/.test(s)) { pct = true; s = s.slice(0, -1).trim(); }
    if (/^[+-]?\d{1,3}([, ]\d{3})+(\.\d+)?$/.test(s)) s = s.replace(/[, ]/g, '');
    s = s.replace(/\s*\/\s*/g, '/').replace(/^([+-])\s+/, '$1');
    var r;
    if ((m = /^([+-]?)(\d+)\/(\d+)$/.exec(s))) { if (!+m[3]) return null; r = [(m[1] === '-' ? -1 : 1) * m[2], +m[3]]; as = 'frac'; }
    else if ((m = /^([+-]?)(\d+)\s+(\d+)\/(\d+)$/.exec(s))) { if (!+m[4]) return null; r = [(m[1] === '-' ? -1 : 1) * (m[2] * m[4] + +m[3]), +m[4]]; as = 'mixed'; }
    else r = ratOf(s);
    if (!r || Math.abs(r[0]) > 1e12) return null;
    if (pct) { r = [r[0], r[1] * 100]; as = 'pct'; }
    return { n: r[0], d: r[1], v: r[0] / r[1], as: as };
  };
  var same = function (a, b) { return a.n * b.d === b.n * a.d; };

  /* one letter, whole-number powers, brackets. The shape is kept, so "simplified" and "factorised" can be asked for. */
  function trim(p) { while (p.length > 1 && !p[p.length - 1]) p.pop(); return p; }
  var padd = function (a, b, k) { var o = [], i; for (i = 0; i < Math.max(a.length, b.length); i++) o[i] = (a[i] || 0) + k * (b[i] || 0); return trim(o); };
  var pmul = function (a, b) { var o = [], i, j; for (i = 0; i < a.length + b.length - 1; i++) o[i] = 0; for (i = 0; i < a.length; i++) for (j = 0; j < b.length; j++) o[i + j] += a[i] * b[j]; return trim(o); };
  E.readExpr = function (raw, v) {
    var s = plain(raw).toLowerCase().replace(/²/g, '^2').replace(/³/g, '^3').replace(/[×·∙⋅]/g, '*').replace(/\s+/g, ''), i = 0;
    s = s.replace(/^y=/, '');
    if (!s || s.length > 60 || /[^0-9.()+\-*^a-z]/.test(s) || s.replace(new RegExp(v, 'g'), '').match(/[a-z]/)) return null;
    function atom() {
      var c = s[i], m, p, fs;
      if (c === '(') { i++; var e = sum(); if (s[i] !== ')') throw 0; i++; p = e.p; fs = e.terms === 1 ? e.fs : [e.p]; }
      else if (c === v) { i++; p = [0, 1]; fs = [p]; }
      else if ((m = /^(\d+(\.\d+)?|\.\d+)/.exec(s.slice(i)))) { i += m[0].length; p = [+m[0]]; fs = [p]; }
      else throw 0;
      if (s[i] === '^') { m = /^\^(\d)/.exec(s.slice(i)); if (!m || +m[1] > 4) throw 0; i += 2; var q = [1], f2 = [], k; for (k = 0; k < +m[1]; k++) { q = pmul(q, p); f2 = f2.concat(fs); } p = q; fs = f2.length ? f2 : [[1]]; }
      return { p: p, fs: fs };
    }
    function product() { var neg = 1; while (s[i] === '-' || s[i] === '+') { if (s[i] === '-') neg = -neg; i++; } var a = atom(), fs = a.fs, p = a.p; while (i < s.length && s[i] !== ')' && s[i] !== '+' && s[i] !== '-') { if (s[i] === '*') i++; var b = atom(); p = pmul(p, b.p); fs = fs.concat(b.fs); } return neg < 0 ? { p: pmul(p, [-1]), fs: fs.concat([[-1]]) } : { p: p, fs: fs }; }
    function sum() { var a = product(), p = a.p, n = 1, fs = a.fs; while (s[i] === '+' || s[i] === '-') { var k = s[i++] === '-' ? -1 : 1, b = product(); p = padd(p, b.p, k); n++; } return { p: p, terms: n, fs: fs }; }
    try { var r = sum(); if (i < s.length) return null; return { p: r.p, terms: r.terms, fs: r.fs, brackets: /[(]/.test(s), star: /\*/.test(s) }; } catch (e) { return null; }
  };
  var peq = function (a, b) { return a.length === b.length && a.every(function (x, i) { return Math.abs(x - b[i]) < 1e-9; }); };
  var gcd = function (a, b) { a = Math.abs(a); b = Math.abs(b); return b ? gcd(b, a % b) : a; };

  /* one field judged. why: blank, unread, wrong, round (right before rounding), exact (a rounded decimal of an exact answer), form (equal, but not in the form asked for) */
  E.judge = function (f, get) {
    var bad = function (why) { return { ok: false, why: why }; }, raw, r;
    if (f.k === 'num') {
      raw = get(f.id); if (!plain(raw)) return bad('blank');
      r = E.readNum(raw, f); if (!r) return bad('unread');
      var a = E.readNum(f.a);
      if (same(r, a)) return f.rule === 'plain' && r.as !== 'dec' ? bad('form') : { ok: true };
      if (f.rule === 'round' && r.as === 'dec' && (r.n === Math.round(f.full * r.d) || r.n === Math.floor(f.full * r.d))) return bad('round');
      if (f.a.indexOf('/') > 0 && r.as !== 'frac' && r.as !== 'mixed' && r.v && Math.abs(r.v - a.v) <= .51 / r.d) return bad('exact');
      return bad('wrong');
    }
    if (f.k === 'set') {
      var gs = f.a.map(function (x, i) { return get(f.id + i); });
      if (gs.every(function (g) { return !plain(g); })) return bad('blank');
      var rs = gs.map(function (g) { return plain(g) ? E.readNum(g, f) : undefined; });
      if (rs.some(function (x) { return x === null; })) return bad('unread');
      var left = f.a.map(function (x) { return E.readNum(x); });
      rs.forEach(function (x) { if (!x) return; for (var i = 0; i < left.length; i++) if (same(left[i], x)) { left.splice(i, 1); break; } });
      return left.length ? bad(left.length < f.a.length ? 'half' : 'wrong') : { ok: true };
    }
    if (f.k === 'std') {
      var m0 = get(f.id + 0), p0 = get(f.id + 1); if (!plain(m0) && !plain(p0)) return bad('blank');
      var m = E.readNum(m0), p = E.readNum(p0); if (!m || !p) return bad(plain(m0) && plain(p0) ? 'unread' : 'half');
      if (m.v === +f.a[0] && p.v === +f.a[1]) return { ok: true };
      var full = +f.a[0] * Math.pow(10, +f.a[1]); return bad(Math.abs(p.v) < 30 && Math.abs(m.v * Math.pow(10, p.v) / full - 1) < 1e-9 ? 'form' : 'wrong');
    }
    if (f.k === 'expr') {
      raw = get(f.id); if (!plain(raw)) return bad('blank');
      r = E.readExpr(raw, f.v); if (!r) return bad('unread');
      if (!peq(r.p, E.readExpr(f.a, f.v).p)) return bad('wrong');
      if (f.form === 'simple') return r.brackets || r.star || r.terms > f.terms ? bad('form') : { ok: true };
      var letters = r.fs.filter(function (q) { return q.length > 1; });
      var full2 = r.terms === 1 && letters.length > 1 && r.fs.every(function (q) { return q.length <= 2 && (q.length < 2 || !q.every(function (c) { return c === Math.round(c); }) || gcd(q[0], q[1]) === 1); }) && r.fs.every(function (q) { return q.every(function (c) { return c === Math.round(c); }); });
      return full2 ? { ok: true } : bad('form');
    }
    return bad('wrong');
  };
  E.slots = function (f) { return f.k === 'set' ? f.a.map(function (x, i) { return f.id + i; }) : f.k === 'std' ? [f.id + 0, f.id + 1] : [f.id]; };
  /* every machine mark of one part. answers: { 'A6.l': '11', ... }. Hand marks are not touched here. */
  E.markPart = function (p, answers) {
    var get = function (id) { return answers[p.id + '.' + id]; }, seen = {};
    p.f.forEach(function (f) { seen[f.id] = E.judge(f, get); });
    var out = [];
    p.m.forEach(function (m, i) {
      if (m.by !== 'app') return;
      var wrong = m.f.map(function (id) { return seen[id]; }).filter(function (r) { return !r.ok; })[0], res = { i: i, got: wrong ? 0 : 1, why: wrong ? wrong.why : 'ok' };
      if (wrong && wrong.why === 'wrong' && m.ft) {
        var from = m.ft.f.indexOf('.') > 0 ? m.ft.f : p.id + '.' + m.ft.f, field = p.f.filter(function (f) { return f.id === m.f[0]; })[0], base = E.readNum(answers[from], field), mine = E.readNum(get(m.f[0]), field), g = {};
        if (!base) base = E.readNum(String(answers[from] == null ? '' : plain(answers[from])).replace(/[^\d.\/ -]/g, '').trim());
        if (base && mine) { g[m.ft.f] = base.v; if (m.ft.go(g).some(function (x) { return isFinite(x) && x > 0 && Math.abs(x - mine.v) < 1e-9; })) { res.got = 1; res.why = 'ft'; } }
      }
      out.push(res);
    });
    return out;
  };

  /* ---------- the saved record: d.mexam = { runs: { id: run }, peek: { A: time } } ----------
     Two devices: every run is kept. One paper changed on both: the one handed in stands, then the newer. */
  E.KEEP = 40;
  E.clean = function (x) {
    var o = { runs: {}, peek: {} }, ok = function (v) { return v && typeof v === 'object' && !Array.isArray(v); };
    if (!ok(x)) return o;
    if (ok(x.runs)) Object.keys(x.runs).forEach(function (k) { var r = x.runs[k]; if (!ok(r) || !E.forms[r.f] || !isFinite(r.t0)) return; r.id = k; ['a', 'w', 'fl', 'm', 'dis'].forEach(function (g) { if (!ok(r[g])) r[g] = {}; }); r.u = +r.u || +r.t0; r.t0 = +r.t0; ['used', 'gaps', 'away', 'q', 'lim', 'done'].forEach(function (g) { r[g] = isFinite(r[g]) ? +r[g] || 0 : 0; }); o.runs[k] = r; });
    if (ok(x.peek)) Object.keys(E.forms).forEach(function (f) { if (isFinite(x.peek[f]) && x.peek[f]) o.peek[f] = +x.peek[f]; });
    var ids = Object.keys(o.runs).sort(function (a, b) { return o.runs[b].t0 - o.runs[a].t0 || (a < b ? -1 : 1); });
    ids.slice(E.KEEP).forEach(function (k) { delete o.runs[k]; });
    return o;
  };
  E.merge = function (a, b) {
    var x = E.clean(JSON.parse(JSON.stringify(a || {}))), y = E.clean(JSON.parse(JSON.stringify(b || {})));
    Object.keys(y.runs).forEach(function (k) {
      var p = x.runs[k], q = y.runs[k]; if (!p) { x.runs[k] = q; return; }
      var pick = !!p.done !== !!q.done ? (p.done ? p : q) : p.u !== q.u ? (p.u > q.u ? p : q) : JSON.stringify(p) >= JSON.stringify(q) ? p : q;
      x.runs[k] = pick;
    });
    Object.keys(y.peek).forEach(function (f) { x.peek[f] = x.peek[f] ? Math.min(x.peek[f], y.peek[f]) : y.peek[f]; });
    return E.clean(x);
  };
})();
