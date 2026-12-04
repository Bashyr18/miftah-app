/* Closing upper-school STEM curriculum gaps (Years 11 to 14):
   - Year 11 Maths (GCSE Higher / Bridge to A-level): 16 dynamic problem-generating skills closing the Y11 dip.
   - Year 14 Maths (University Year 1 / Further Maths): 10 dynamic calculus, linear algebra, ODE, and probability skills.
   - Years 13 and 14 Science (Physics, Chemistry, Biology): 18 dynamic quantitative and analytical skills with worked examples.
   Every skill includes explanation, a step-by-step Worked example, and a Watch out misconception note. */
(function () {
  'use strict';
  var C = window.C, U = C.yunit, Topic = C.topic, P = C.padQ, X = C.exprQ;

  /* ================= YEAR 11 MATHS: GCSE HIGHER & BRIDGE ================= */
  U('math', 'y11m', ['Higher algebra, geometry and proof (Y11)', 'الجبر والهندسة والبرهان (السنة ١١)'], 4, 11, true);

  Topic('y11m.surds', ['Simplifying and rationalising surds', 'تبسيط الجذور وإنطاق المقام'], 'gem', [
    ['Split the number under √ into the largest square factor times the rest: √(a²b) = a√b. To rationalise 1/√b, multiply top and bottom by √b to get √b/b.', 'قسّم ما تحت الجذر إلى أكبر مربع كامل مضروبًا بالباقي: √(a²b) = a√b. ولإنطاق 1/√b نضرب البسط والمقام في √b.'],
    ['Worked: Simplify √72. Largest square factor of 72 is 36. √72 = √(36 × 2) = 6√2. Check: 6² × 2 = 72.', 'مثال محلول: بسّط √72. أكبر مربع عامل لـ٧٢ هو ٣٦. √72 = √(36 × 2) = 6√2. التحقق: 6² × 2 = 72.'],
    ['Watch out: √(a + b) is not √a + √b. You can only split multiplication and division under a square root.', 'انتبه: √(a + b) لا تساوي √a + √b، فالجذر يتوزع على الضرب والقسمة فقط.']
  ], [
    function (r) { var a = r.int(2, 9), b = r.pick([2, 3, 5, 7]); return P(['Write √' + (a * a * b) + ' as k√' + b + '. What is k?', 'اكتب √' + (a * a * b) + ' على صورة k√' + b + '. ما قيمة k؟'], '√' + (a * a * b) + ' = ?√' + b, a); },
    function (r) { var a = r.int(2, 7), b = r.int(2, 7), c = r.pick([2, 3, 5]); return P(['Combine like surds: ?√' + c, 'اجمع الجذور المتشابهة: ?√' + c], a + '√' + c + ' + ' + b + '√' + c, a + b); },
    function (r) { var a = r.int(2, 9), b = r.pick([2, 3, 5]); return P(['Multiply and simplify to a whole number.', 'اضرب وبسّط إلى عدد صحيح.'], a + '√' + b + ' × √' + b, a * b); }
  ]);

  Topic('y11m.quadineq', ['Quadratic inequalities', 'المتباينات التربيعية'], 'scale', [
    ['To solve x² < k², sketch the U-shaped parabola: it dips below zero between −k and +k, so −k < x < k. For x² > k², the solution splits into two tails: x < −k or x > k.', 'لحل x² < k² ارسم القطع المكافئ: يقع تحت الصفر بين −k و+k. أما x² > k² فحلها طرفان منفصلان.'],
    ['Worked: Solve x² < 25 for integers. Roots of x² = 25 are −5 and 5. Between them lie −4, −3, −2, −1, 0, 1, 2, 3, 4: nine integers.', 'مثال محلول: حل x² < 25 للأعداد الصحيحة. الجذران −٥ و٥، وبينهما ٩ أعداد صحيحة من −٤ إلى ٤.'],
    ['Watch out: never just take square roots and write x < ±5. Always sketch the curve to see whether you want the middle interval or the two outer tails.', 'انتبه: لا تأخذ الجذر مباشرة وتكتب x < ±5، بل ارسم المنحنى لتعرف هل المطلوب الفترة الوسطى أم الطرفان.']
  ], [
    function (r) { var k = r.int(2, 8); return P(['How many integers satisfy x² < ' + (k * k) + '?', 'كم عددًا صحيحًا يحقق x² < ' + (k * k) + '؟'], '−' + k + ' < x < ' + k, 2 * k - 1); },
    function (r) { var a = r.int(1, 5), b = a + r.int(2, 6); return P(['For (x − ' + a + ')(x − ' + b + ') < 0, what is the largest integer x?', 'في (x − ' + a + ')(x − ' + b + ') < 0، ما أكبر عدد صحيح لـ x؟'], a + ' < x < ' + b, b - 1); },
    [['For x² > 9, the solution is:', 'للمتباينة x² > 9 الحل هو:'], ['x < −3 or x > 3', 'x < −3 أو x > 3'], ['−3 < x < 3', '−3 < x < 3'], ['x > 3 only', 'x > 3 فقط']]
  ]);

  Topic('y11m.circle', ['Circle theorems', 'نظريات الدائرة'], 'compass', [
    ['Four key facts: angle at the centre is twice the angle at the circumference; angle in a semicircle is 90°; opposite angles of a cyclic quadrilateral add to 180°; a tangent meets a radius at 90°.', 'أربع حقائق: الزاوية المركزية ضعف المحيطية، والزاوية في نصف دائرة ٩٠°، والزوايا المتقابلة في الرباعي الدائري مجموعها ١٨٠°، والمماس عمودي على نصف القطر.'],
    ['Worked: A cyclic quadrilateral has one corner of 112°. Opposite angles sum to 180°, so the opposite corner is 180° − 112° = 68°.', 'مثال محلول: زاوية في رباعي دائري ١١٢°. الزاويتان المتقابلتان مجموعهما ١٨٠°، فالمقابلة = ١٨٠ − ١١٢ = ٦٨°.'],
    ['Watch out: a quadrilateral is cyclic only if all four vertices actually lie on the circle’s edge, not at the centre.', 'انتبه: يكون الرباعي دائريًا فقط إذا وقعت رؤوسه الأربعة على محيط الدائرة لا في مركزها.']
  ], [
    function (r) { var a = r.int(20, 75); return P(['Angle at the centre on the same arc (circumference angle ' + a + '°), in degrees.', 'الزاوية المركزية على القوس نفسه (المحيطية ' + a + '°) بالدرجات.'], '2 × ' + a + '°', 2 * a); },
    function (r) { var a = r.int(55, 145); return P(['Opposite angle in a cyclic quadrilateral (given ' + a + '°), in degrees.', 'الزاوية المقابلة في رباعي دائري (المعطاة ' + a + '°) بالدرجات.'], '180° − ' + a + '°', 180 - a); },
    function (r) { var a = r.int(18, 72); return P(['Triangle in a semicircle (angles 90° and ' + a + '°): find the third angle.', 'مثلث في نصف دائرة (الزاويتان ٩٠° و' + a + '°): أوجد الزاوية الثالثة.'], '90° − ' + a + '°', 90 - a); }
  ]);

  Topic('y11m.circeq', ['Circles and tangents on axes', 'معادلة الدائرة والمماس'], 'compass', [
    ['A circle centred at the origin with radius r has equation x² + y² = r². A tangent at point (a, b) is perpendicular to the radius of gradient b/a, so the tangent’s gradient is −a/b.', 'دائرة مركزها الأصل ونصف قطرها r معادلتها x² + y² = r². والمماس عند (a, b) عمودي على نصف القطر فميله −a/b.'],
    ['Worked: For x² + y² = 25, radius r = √25 = 5. At (3, 4), radius gradient is 4/3, so the tangent gradient is −3/4.', 'مثال محلول: في x² + y² = 25، نصف القطر r = √25 = 5. عند (3, 4) ميل نصف القطر 4/3 وميل المماس −3/4.'],
    ['Watch out: the right-hand side is r², not r. So x² + y² = 36 has radius 6, not 36.', 'انتبه: الطرف الأيمن هو r² لا r، فالدائرة x² + y² = 36 نصف قطرها ٦ لا ٣٦.']
  ], [
    function (r) { var rad = r.int(2, 12); return P(['What is the radius of this circle?', 'ما نصف قطر هذه الدائرة؟'], 'x² + y² = ' + (rad * rad), rad); },
    function (r) { var t = r.pick([[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17]]); return P(['Find r² for the circle through (' + t[0] + ', ' + t[1] + ').', 'أوجد r² للدائرة المارة بـ (' + t[0] + ', ' + t[1] + ').'], 'x² + y² = ?', t[2] * t[2]); },
    function (r) { var m = r.int(1, 8); return X(['Radius gradient is 1/' + m + '. What is the tangent gradient?', 'ميل نصف القطر 1/' + m + '. ما ميل المماس؟'], 'm₁ × m₂ = −1', -m); }
  ]);

  Topic('y11m.prop', ['Direct and inverse proportion', 'التناسب الطردي والعكسي'], 'scale', [
    ['If y is directly proportional to x², write y = kx². If y is inversely proportional to x, write y = k/x. Always find the constant k first from a given pair.', 'إذا تناسبت y طرديًا مع x² نكتب y = kx²، وعكسيًا مع x نكتب y = k/x. أوجد الثابت k أولًا من زوج معلوم.'],
    ['Worked: y ∝ x². When x = 2, y = 20, so k = 20 ÷ 4 = 5. When x = 3, y = 5 × 9 = 45.', 'مثال محلول: y ∝ x². عند x = 2 كانت y = 20 فـ k = 5. وعند x = 3 تكون y = 5 × 9 = 45.'],
    ['Watch out: with inverse proportion, doubling x halves y, never doubles it.', 'انتبه: في التناسب العكسي مضاعفة x تُنصّف y ولا تضاعفها.']
  ], [
    function (r) { var k = r.int(2, 6), x = r.int(3, 6); return P(['y = kx². When x = 2, y = ' + (4 * k) + '. Find y when x = ' + x + '.', 'y = kx². عند x = 2 تكون y = ' + (4 * k) + '. أوجد y عند x = ' + x + '.'], 'x = 2, y = ' + (4 * k), k * x * x); },
    function (r) { var k = r.pick([24, 36, 48, 60, 72]), x = r.pick([2, 3, 4, 6]); return P(['y is inversely proportional to x. Find y when x = ' + x + '.', 'تتناسب y عكسيًا مع x. أوجد y عند x = ' + x + '.'], 'xy = ' + k, k / x); },
    function (r) { var m = r.int(2, 5); return P(['If y ∝ x² and x is multiplied by ' + m + ', y is multiplied by?', 'إذا كانت y ∝ x² وضُربت x في ' + m + '، ففي كم تُضرب y؟'], m + '²', m * m); }
  ]);

  Topic('y11m.vt', ['Velocity-time graphs', 'منحنيات السرعة والزمن'], 'car', [
    ['On a velocity-time graph, the gradient is acceleration and the area under the graph is distance travelled. Split the area into triangles and rectangles (or a trapezium).', 'في منحنى السرعة والزمن، الميل هو التسارع والمساحة تحت المنحنى هي المسافة المقطوعة.'],
    ['Worked: A cyclist accelerates steadily from 0 to 12 m/s in 4 s. Acceleration = 12 ÷ 4 = 3 m/s². Distance = ½ × 4 × 12 = 24 m.', 'مثال محلول: دراج يتسارع من ٠ إلى ١٢ م/ث في ٤ ث. التسارع = ٣ م/ث²، والمسافة = ½ × ٤ × ١٢ = ٢٤ م.'],
    ['Watch out: a flat horizontal line on a velocity-time graph means steady speed, NOT stopped (unless v = 0).', 'انتبه: الخط الأفقي في منحنى السرعة والزمن يعني سرعة ثابتة لا توقفًا (إلا عند v = 0).']
  ], [
    function (r) { var a = r.pick([2, 4, 6]), t = r.int(2, 8); return P(['Distance covered from rest (0 to ' + (a * t) + ' m/s in ' + t + ' s), in m.', 'المسافة من السكون (من ٠ إلى ' + (a * t) + ' م/ث في ' + t + ' ث) بالمتر.'], '½ × ' + t + ' × ' + (a * t), a * t * t / 2); },
    function (r) { var u = r.int(2, 8), a = r.int(2, 5), t = r.int(2, 7); return P(['Acceleration from ' + u + ' to ' + (u + a * t) + ' m/s in ' + t + ' s, in m/s².', 'التسارع من ' + u + ' إلى ' + (u + a * t) + ' م/ث في ' + t + ' ث، بوحدة م/ث².'], '(' + (u + a * t) + ' − ' + u + ') ÷ ' + t, a); },
    function (r) { var v = r.int(4, 15), t = r.int(3, 10); return P(['Distance at steady velocity ' + v + ' m/s for ' + t + ' s, in m.', 'المسافة بسرعة ثابتة ' + v + ' م/ث لمدة ' + t + ' ث، بالمتر.'], v + ' × ' + t, v * t); }
  ]);

  Topic('y11m.hist', ['Histograms and frequency density', 'المدرج التكراري وكثافة التكرار'], 'notebook', [
    ['When bar widths are unequal, bar height is frequency density = frequency ÷ class width. The area of each bar equals the frequency: frequency = height × width.', 'عندما تختلف عروض الفئات يكون ارتفاع العمود هو كثافة التكرار = التكرار ÷ عرض الفئة، وتساوي مساحة العمود التكرار نفسه.'],
    ['Worked: A bar spans 10 to 25 (width 15) with frequency density 2.4. Frequency = 15 × 2.4 = 36 people.', 'مثال محلول: عمود من ١٠ إلى ٢٥ (عرض ١٥) بكثافة ٢٫٤. التكرار = ١٥ × ٢٫٤ = ٣٦.'],
    ['Watch out: never read the height of a histogram bar as the frequency when class widths differ. Always multiply height by width.', 'انتبه: لا تقرأ ارتفاع العمود على أنه التكرار عند اختلاف العروض، بل اضرب الارتفاع في العرض.']
  ], [
    function (r) { var w = r.pick([5, 10, 20]), fd = r.int(2, 9); return P(['Find the frequency (width ' + w + ', frequency density ' + fd + ').', 'أوجد التكرار (عرض الفئة ' + w + ' وكثافة التكرار ' + fd + ').'], w + ' × ' + fd, w * fd); },
    function (r) { var w = r.pick([5, 10, 20]), fd = r.int(2, 12); return P(['Find the frequency density (frequency ' + (w * fd) + ', width ' + w + ').', 'أوجد كثافة التكرار (التكرار ' + (w * fd) + ' وعرض الفئة ' + w + ').'], (w * fd) + ' ÷ ' + w, fd); },
    [['In a histogram with unequal widths, frequency is shown by:', 'في المدرج غير المتساوي العروض، يُمثَّل التكرار بـ:'], ['The area of the bar', 'مساحة العمود'], ['The height alone', 'الارتفاع وحده'], ['The width alone', 'العرض وحده']]
  ]);

  Topic('y11m.bounds', ['Bounds and error intervals', 'الحدود ومجالات الخطأ'], 'ruler', [
    ['A number rounded to the nearest unit has an error interval of ±0.5. To maximise a + b, add both upper bounds. To maximise a ÷ b, divide the upper bound of a by the lower bound of b.', 'العدد المقرّب لأقرب وحدة خطؤه ±٠٫٥. لتعظيم a ÷ b نقسم الحد الأعلى لـ a على الحد الأدنى لـ b.'],
    ['Worked: Length is 12 cm to the nearest cm. Error interval: 11.5 ≤ L < 12.5. Upper bound is 12.5 cm.', 'مثال محلول: طول ١٢ سم لأقرب سم. الحد الأدنى ١١٫٥ والأعلى ١٢٫٥ سم.'],
    ['Watch out: for subtraction (a − b), the maximum is upper(a) − lower(b), not upper − upper.', 'انتبه: أكبر قيمة للفرق (a − b) هي الحد الأعلى لـ a ناقص الحد الأدنى لـ b.']
  ], [
    function (r) { var n = r.int(4, 30) * 10; return P(['Upper bound of ' + n + ' when rounded to the nearest 10.', 'الحد الأعلى للعدد ' + n + ' المقرّب لأقرب ١٠.'], n + ' + 5', n + 5); },
    function (r) { var n = r.int(4, 30) * 10; return P(['Lower bound of ' + n + ' when rounded to the nearest 10.', 'الحد الأدنى للعدد ' + n + ' المقرّب لأقرب ١٠.'], n + ' − 5', n - 5); },
    function (r) { var a = r.int(10, 30), b = r.int(10, 30); return P(['Upper bound of a + b (each rounded to nearest 1).', 'الحد الأعلى لـ a + b (كل منهما لأقرب ١).'], 'a = ' + a + ', b = ' + b, a + b + 1); }
  ]);

  Topic('y11m.iter', ['Iteration and sequences', 'التكرار والتقارب'], 'wave', [
    ['When an equation cannot be solved directly, rearrange to x = g(x) and feed each output back in: x₁ = g(x₀), x₂ = g(x₁). If the numbers settle, they converge on the root.', 'عند تعذر الحل المباشر نعيد الترتيب إلى x = g(x) ونعوض كل ناتج في التالي حتى تتقارب القيم نحو الجذر.'],
    ['Worked: x_{n+1} = (x_n + 6) ÷ 2 starting at x₀ = 2. x₁ = 8 ÷ 2 = 4. x₂ = 10 ÷ 2 = 5. It approaches 6.', 'مثال محلول: x_{n+1} = (x_n + 6) ÷ 2 من x₀ = 2 تعطي x₁ = 4 ثم x₂ = 5 وتقترب من ٦.'],
    ['Watch out: keep full accuracy between steps; rounding too early makes the iteration drift.', 'انتبه: حافظ على الدقة بين الخطوات، فالتقريب المبكر يفسد التقارب.']
  ], [
    function (r) { var a = r.int(2, 4), b = r.int(1, 9), x0 = r.int(1, 5); return P(['Find x₁ from the iteration rule.', 'أوجد x₁ من قاعدة التكرار.'], 'x_{n+1} = ' + a + 'x_n + ' + b + ', x₀ = ' + x0, a * x0 + b); },
    function (r) { var a = r.int(2, 3), b = r.int(1, 5), x0 = r.int(1, 3), x1 = a * x0 + b; return P(['Find x₂ (apply the rule twice).', 'أوجد x₂ (طبّق القاعدة مرتين).'], 'x_{n+1} = ' + a + 'x_n + ' + b + ', x₀ = ' + x0, a * x1 + b); },
    function (r) { var c = r.int(2, 12); return P(['Fixed point: what x equals (x + ' + c + ') ÷ 2?', 'النقطة الثابتة: ما x التي تحقق x = (x + ' + c + ') ÷ 2؟'], 'x = (x + ' + c + ') ÷ 2', c); }
  ]);

  Topic('y11m.arith', ['Arithmetic series and sums', 'المتسلسلات الحسابية ومجموعها'], 'abacus', [
    ['In an arithmetic sequence a, a + d, a + 2d, ..., the nth term is a + (n − 1)d. Gauss’s sum pairs first and last: S_n = n/2 × (first + last).', 'في المتتالية الحسابية الحد النوني a + (n − 1)d، والمجموع S_n = n/2 × (الأول + الأخير).'],
    ['Worked: Sum of 1 + 2 + ... + 20. Pair ends: 21 × 10 = 210.', 'مثال محلول: مجموع ١ + ٢ + ... + ٢٠ يساوي ٢١ × ١٠ = ٢١٠.'],
    ['Watch out: the nth term uses (n − 1)d, not nd, because the first term already has zero jumps.', 'انتبه: الحد النوني يستعمل (n − 1)d لا nd لأن الحد الأول بلا قفزة.']
  ], [
    function (r) { var a = r.int(2, 12), d = r.int(2, 7), n = r.int(5, 12); return P(['Find term ' + n + ' of the arithmetic sequence (first ' + a + ', step +' + d + ').', 'أوجد الحد رقم ' + n + ' (الأول ' + a + ' والأساس +' + d + ').'], 'a = ' + a + ', d = ' + d + ', n = ' + n, a + (n - 1) * d); },
    function (r) { var n = r.pick([10, 12, 16, 20]); return P(['Sum of the first ' + n + ' positive integers.', 'مجموع أول ' + n + ' عددًا صحيحًا موجبًا.'], '1 + 2 + ... + ' + n, n * (n + 1) / 2); },
    function (r) { var a = r.int(2, 10), l = a + r.int(4, 16), n = r.pick([4, 6, 8, 10]); return P(['Sum S_n = n/2 × (first + last) for ' + n + ' terms from ' + a + ' to ' + l + '.', 'مجموع ' + n + ' حدود من ' + a + ' إلى ' + l + '.'], 'n = ' + n + ', a = ' + a + ', l = ' + l, n * (a + l) / 2); }
  ]);

  Topic('y11m.geom', ['Geometric sequences', 'المتتاليات الهندسية'], 'plant', [
    ['In a geometric sequence, each term multiplies by a constant ratio r: u_n = a × r^(n−1). Compound interest and cell division both follow this rule.', 'في المتتالية الهندسية يُضرب كل حد بنسبة ثابتة r: u_n = a × r^(n−1).'],
    ['Worked: 3, 6, 12, 24, ... has a = 3, r = 2. Fifth term = 3 × 2⁴ = 3 × 16 = 48.', 'مثال محلول: ٣، ٦، ١٢، ٢٤... فيها a = 3 وr = 2، فالحد الخامس ٣ × ١٦ = ٤٨.'],
    ['Watch out: check whether the step is adding (arithmetic) or multiplying (geometric) before choosing a formula.', 'انتبه: تحقق أولًا هل الانتقال بالجمع (حسابية) أم بالضرب (هندسية).']
  ], [
    function (r) { var a = r.int(2, 6), q = r.pick([2, 3]); return P(['Find the 4th term: a × r³ (a = ' + a + ', r = ' + q + ').', 'أوجد الحد الرابع: a × r³.'], 'a = ' + a + ', r = ' + q, a * q * q * q); },
    function (r) { var a = r.int(2, 9), q = r.int(2, 6); return P(['Find the common ratio r.', 'أوجد النسبة المشتركة r.'], a + ', ' + (a * q) + ', ' + (a * q * q), q); },
    function (r) { var a = r.int(1, 5); return P(['Sum of first 4 terms with ratio 2.', 'مجموع أول ٤ حدود بنسبة ٢.'], a + ' + ' + (2 * a) + ' + ' + (4 * a) + ' + ' + (8 * a), 15 * a); }
  ]);

  Topic('y11m.simq', ['Linear and quadratic simultaneous equations', 'معادلتان خطية وتربيعية معًا'], 'bridge', [
    ['Substitute the linear equation into the quadratic one to eliminate y, then solve the resulting quadratic. A straight line can cross a parabola twice, touch once (tangent), or miss completely.', 'عوّض المعادلة الخطية في التربيعية لحذف y ثم حلّ المعادلة التربيعية الناتجة.'],
    ['Worked: y = x² and y = 5x − 6. Set x² = 5x − 6, so x² − 5x + 6 = 0, giving (x − 2)(x − 3) = 0, so x = 2 or 3.', 'مثال محلول: y = x² وy = 5x − 6 تعطي x² − 5x + 6 = 0 فالحلان x = 2 أو 3.'],
    ['Watch out: always pair each x value with its own y value; two intersections mean two coordinate pairs.', 'انتبه: اربط كل قيمة لـ x بقيمة y المقابلة لها، فالتقاطع في نقطتين يعطي زوجين مرتبين.']
  ], [
    function (r) { var p = r.int(1, 4), q = p + r.int(2, 5); return P(['Find the larger x where y = x² meets y = ' + (p + q) + 'x − ' + (p * q) + '.', 'أوجد x الأكبر حيث يلتقي y = x² مع y = ' + (p + q) + 'x − ' + (p * q) + '.'], 'x² = ' + (p + q) + 'x − ' + (p * q), q); },
    function (r) { var p = r.int(1, 4), q = p + r.int(2, 5); return P(['Find the smaller x where they intersect.', 'أوجد x الأصغر لنقطة التقاطع.'], 'x² = ' + (p + q) + 'x − ' + (p * q), p); },
    [['If the resulting quadratic has discriminant 0, the line is:', 'إذا كان مميز التربيعية الناتجة صفرًا فالمستقيم:'], ['A tangent touching once', 'مماس يمس المنحنى مرة واحدة'], ['Crossing twice', 'يقطعه مرتين'], ['Missing completely', 'لا يمسه أبدًا']]
  ]);

  Topic('y11m.vec', ['Vector ratios and collinearity', 'نسب المتجهات والاستقامة الواحدة'], 'compass', [
    ['If vector AB = k × vector AC, then A, B, and C lie on one straight line (collinear) because the vectors are parallel and share point A. A midpoint M of AB has position ½(a + b).', 'إذا كان المتجه AB = k × AC فإن النقاط A وB وC على استقامة واحدة لتوازيهما واشتراكهما في A.'],
    ['Worked: OA = 4a, OB = 6b. AB = OB − OA = 6b − 4a. Halfway from A to B adds 3b − 2a.', 'مثال محلول: OA = 4a وOB = 6b، إذن AB = 6b − 4a.'],
    ['Watch out: always go from tail to tip: AB = b − a, never a − b.', 'انتبه: دائمًا النهاية ناقص البداية: AB = b − a لا a − b.']
  ], [
    function (r) { var k = r.int(2, 6), a = r.int(2, 8); return P(['Vector v is scaled by ' + k + '. Find the x-component.', 'يُضرب المتجه في ' + k + '. أوجد المركبة السينية.'], k + ' × (' + a + ', 3)', k * a); },
    function (r) { var a = r.int(1, 9) * 2, b = r.int(1, 9) * 2; return P(['Midpoint x-coordinate of A(' + a + ', 0) and B(' + b + ', 0).', 'إحداثي x لمنتصف القطعة.'], '½(' + a + ' + ' + b + ')', (a + b) / 2); },
    [['If PQ = 3 × PR, then P, Q and R are:', 'إذا كان PQ = 3 × PR فإن P وQ وR:'], ['On one straight line', 'على استقامة واحدة'], ['At right angles', 'متعامدة'], ['Unrelated', 'غير مرتبطة']]
  ]);

  Topic('y11m.condp', ['Conditional probability', 'الاحتمال الشرطي'], 'stone', [
    ['P(A | B) means the probability of A given that B has already happened: restrict the sample space to B, so P(A | B) = P(A and B) ÷ P(B).', 'P(A | B) تعني احتمال A بشرط وقوع B: نقتصر على فضاء B فيكون P(A | B) = P(A و B) ÷ P(B).'],
    ['Worked: Out of 10 cards (4 red, 6 blue), two are drawn without replacement. Given the first is red, 3 red remain out of 9: P(2nd red | 1st red) = 3/9 = 1/3.', 'مثال محلول: من ١٠ بطاقات (٤ حمراء و٦ زرقاء) بلا إرجاع، إذا كانت الأولى حمراء بقيت ٣ من ٩ فيكون الاحتمال ٣/٩.'],
    ['Watch out: P(A | B) is usually NOT equal to P(B | A). Always check which event is the given condition.', 'انتبه: P(A | B) لا تساوي P(B | A) غالبًا، فتحقق دائمًا أي الحدثين هو الشرط المعطى.']
  ], [
    function (r) { var red = r.int(3, 8), tot = red + r.int(3, 8); return P(['Out of ' + tot + ' balls (' + red + ' red), one red ball is taken without replacement. How many balls remain?', 'من بين ' + tot + ' كرة (' + red + ' حمراء) سُحبت كرة دون إرجاع. كم كرة بقيت؟'], tot + ' − 1', tot - 1); },
    function (r) { var b = r.int(4, 10) * 2, ab = r.int(1, b / 2); return P(['Given B has ' + b + ' outcomes and ' + ab + ' also satisfy A, P(A|B) = ?/' + b, 'في فضاء B البالغ ' + b + ' نتيجة، تحقق ' + ab + ' منها A. البسط هو؟'], 'P(A | B)', ab); },
    [['When A and B are independent, P(A | B) equals:', 'عندما يكون A وB مستقلين فإن P(A | B) تساوي:'], ['P(A)', 'P(A)'], ['0', '٠'], ['P(A) + P(B)', 'P(A) + P(B)']]
  ]);

  Topic('y11m.cosine', ['The cosine rule', 'قانون جيب التمام'], 'mountain', [
    ['In any triangle: a² = b² + c² − 2bc cos A. It extends Pythagoras to non-right triangles. When A = 90°, cos 90° = 0 and it reduces straight back to a² = b² + c².', 'في أي مثلث: a² = b² + c² − 2bc cos A. وهو تعميم لفيثاغورس على كل مثلث، وعند A = 90° يعود إليه تمامًا.'],
    ['Worked: Sides b = 5, c = 8, included angle 60° (cos 60° = ½). a² = 25 + 64 − 2(5)(8)(½) = 89 − 40 = 49, so a = 7.', 'مثال محلول: ضلعان ٥ و٨ والزاوية بينهما ٦٠° (cos 60° = ½). a² = 25 + 64 − 40 = 49 فـ a = 7.'],
    ['Watch out: apply BEDMAS on the last term! Never subtract 2bc before multiplying by cos A.', 'انتبه: لا تطرح 2bc قبل ضربها في cos A؛ اتبع ترتيب العمليات.']
  ], [
    function (r) { var t = r.pick([[5, 8, 7], [3, 8, 7], [7, 8, 7], [5, 3, 7]]); var b = t[0], c = t[1]; return P(['Use cos 60° = ½ to find a² = b² + c² − bc.', 'استعمل cos 60° = ½ لإيجاد a² = b² + c² − bc.'], 'b = ' + b + ', c = ' + c + ', A = 60°', b * b + c * c - b * c); },
    function (r) { var b = r.int(2, 7), c = r.int(2, 7); return P(['With A = 120° (cos 120° = −½), find a² = b² + c² + bc.', 'عند A = 120° (cos 120° = −½)، أوجد a² = b² + c² + bc.'], 'b = ' + b + ', c = ' + c + ', A = 120°', b * b + c * c + b * c); },
    [['When A = 90°, the cosine rule becomes:', 'عند A = 90° يصبح قانون جيب التمام:'], ['Pythagoras’ theorem', 'نظرية فيثاغورس'], ['Area = ½bh', 'المساحة = ½bh'], ['Zero', 'صفرًا']]
  ]);

  Topic('y11m.algf', ['Solving algebraic fraction equations', 'حل معادلات الكسور الجبرية'], 'ruler', [
    ['Multiply every term by the common denominator to clear fractions cleanly, then solve the linear or quadratic equation. Always check that no solution makes a denominator zero.', 'اضرب كل حد في المقام المشترك للتخلص من الكسور، ثم حل المعادلة وتحقق ألا يصفّر الحل أي مقام.'],
    ['Worked: 12/x + 1 = 4. Subtract 1: 12/x = 3. Multiply by x: 12 = 3x, so x = 4.', 'مثال محلول: 12/x + 1 = 4 تعطي 12/x = 3 إذن x = 4.'],
    ['Watch out: multiplying by x means multiplying EVERY term on both sides, not just the fraction.', 'انتبه: الضرب في x يشمل كل حد في الطرفين لا الكسر وحده.']
  ], [
    function (r) { var x = r.int(2, 9), k = r.int(2, 6), c = r.int(1, 5); return P(['Solve for x.', 'أوجد قيمة x.'], (x * k) + '/x + ' + c + ' = ' + (k + c), x); },
    function (r) { var a = r.pick([2, 3, 4, 5]), k = r.int(2, 6); return P(['Solve for x.', 'أوجد قيمة x.'], 'x/' + a + ' + x/' + a + ' = ' + (2 * k), a * k); },
    [['In 5/(x − 3) = 2, which value is forbidden for x?', 'في 5/(x − 3) = 2، أي قيمة ممنوعة لـ x؟'], ['x = 3 (zero denominator)', 'x = 3 (مقام صفر)'], ['x = 0', 'x = 0'], ['x = 5', 'x = 5']]
  ]);

  /* ================= YEAR 14 MATHS: UNIVERSITY YEAR 1 & FURTHER ================= */
  U('math', 'y14m', ['Calculus, matrices and probability (Y14)', 'التفاضل والمصفوفات والاحتمالات (السنة ١٤)'], 4, 14, true);

  Topic('y14m.pfrac', ['Partial fractions', 'الكسور الجزئية'], 'ruler', [
    ['Split a fraction with factored bottom into simpler fractions: C/((x − a)(x − b)) = A/(x − a) + B/(x − b). Multiply across and substitute x = a and x = b (the cover-up method).', 'فكّك الكسر ذي المقام المحلّل إلى كسور أبسط، واضرب في المقام ثم عوّض جذور المقام لإيجاد الثوابت بسرعة.'],
    ['Worked: 6/((x − 1)(x − 4)) = A/(x − 1) + B/(x − 4). Put x = 4: 6 = B(3), so B = 2. Put x = 1: 6 = A(−3), so A = −2.', 'مثال محلول: 6/((x − 1)(x − 4)). بتعويض x = 4 نجد B = 2، وبتعويض x = 1 نجد A = −2.'],
    ['Watch out: if the top degree is greater than or equal to the bottom degree, divide first before partial fractions.', 'انتبه: إذا كانت درجة البسط أكبر من درجة المقام أو تساويها فاقسم أولًا قبل الكسور الجزئية.']
  ], [
    function (r) { var d = r.int(2, 5), b = r.int(1, 5), top = b * d; return P(['Find B in ' + top + '/((x − 1)(x − ' + (1 + d) + ')) = A/(x − 1) + B/(x − ' + (1 + d) + ').', 'أوجد B في تفكيك الكسر الجزئي.'], 'x = ' + (1 + d), b); },
    function (r) { var d = r.int(2, 5), b = r.int(1, 5), top = b * d; return X(['Find A in ' + top + '/((x − 1)(x − ' + (1 + d) + ')) = A/(x − 1) + B/(x − ' + (1 + d) + ').', 'أوجد A في تفكيك الكسر الجزئي.'], 'x = 1', -b); },
    [['Why do we split into partial fractions before integrating?', 'لماذا نفكك إلى كسور جزئية قبل التكامل؟'], ['Each simple term integrates directly to a logarithm', 'لأن كل كسر بسيط يتكامل مباشرة إلى لوغاريتم'], ['It removes x completely', 'يزيل x تمامًا'], ['It makes the degree higher', 'يرفع الدرجة']]
  ]);

  Topic('y14m.subint', ['Integration by substitution', 'التكامل بالتعويض'], 'wave', [
    ['Reverse the chain rule: let u = g(x) so du = g′(x) dx. Convert the limits to u as well so you never have to substitute back.', 'اعكس قاعدة السلسلة: افرض u = g(x) فـ du = g′(x) dx، وحوّل حدود التكامل إلى u مباشرة.'],
    ['Worked: ∫₀² 2x(x² + 1) dx. Let u = x² + 1, du = 2x dx. Limits: u = 1 to 5. ∫₁⁵ u du = [½u²]₁⁵ = 12.5 − 0.5 = 12.', 'مثال محلول: ∫₀² 2x(x² + 1) dx بفرض u = x² + 1 يعطي ∫₁⁵ u du = ١٢.'],
    ['Watch out: when changing variables in a definite integral, update the limits to u-values (or switch back to x before plugging in).', 'انتبه: في التكامل المحدود بدّل الحدود إلى قيم u أو ارجع إلى x قبل التعويض.']
  ], [
    function (r) { var b = r.int(2, 5); return P(['Integrate ∫₀^' + b + ' 2x dx (or let u = x²).', 'احسب التكامل المحدود.'], '∫₀^' + b + ' 2x dx', b * b); },
    function (r) { var a = r.int(1, 4), b = a + r.int(2, 4); return P(['Evaluate [½u²] from u = ' + a + ' to ' + b + ', multiplied by 2.', 'احسب u² بين الحدين (ضعف [½u²]).'], b + '² − ' + a + '²', b * b - a * a); },
    [['For ∫ 2x cos(x²) dx, the best substitution is:', 'في ∫ 2x cos(x²) dx أنسب تعويض هو:'], ['u = x²', 'u = x²'], ['u = 2x', 'u = 2x'], ['u = cos x', 'u = cos x']]
  ]);

  Topic('y14m.parts', ['Integration by parts', 'التكامل بالتجزئة'], 'wave', [
    ['Reverse the product rule: ∫ u dv = uv − ∫ v du. Pick u as the factor that simplifies when differentiated (typically ln x, then polynomials xⁿ, then trig/exp).', 'اعكس قاعدة الضرب: ∫ u dv = uv − ∫ v du. اختر u العامل الذي يتبسط بالاشتقاق.'],
    ['Worked: ∫ x eˣ dx. Let u = x (du = dx) and dv = eˣ dx (v = eˣ). Result: x eˣ − ∫ eˣ dx = x eˣ − eˣ + C.', 'مثال محلول: ∫ x eˣ dx باختيار u = x وdv = eˣ dx يعطي x eˣ − eˣ + C.'],
    ['Watch out: for ∫ ln x dx, write it as ∫ (ln x) · 1 dx with u = ln x and dv = 1 dx.', 'انتبه: لتكامل ln x اكتبه (ln x) · 1 واختر u = ln x وdv = 1 dx.']
  ], [
    [['In ∫ x eˣ dx, which should you choose as u?', 'في ∫ x eˣ dx أيهما تختاره لـ u؟'], ['u = x', 'u = x'], ['u = eˣ', 'u = eˣ'], ['u = x eˣ', 'u = x eˣ']],
    [['In ∫ x² ln x dx, which should you choose as u?', 'في ∫ x² ln x dx أيهما تختاره لـ u؟'], ['u = ln x', 'u = ln x'], ['u = x²', 'u = x²'], ['u = 1', 'u = 1']],
    function (r) { var n = r.int(2, 6); return P(['How many times must you apply parts to ∫ x^' + n + ' eˣ dx?', 'كم مرة تطبّق التجزئة على ∫ x^' + n + ' eˣ dx؟'], 'n = ' + n, n); }
  ]);

  Topic('y14m.maclaurin', ['Maclaurin series', 'متسلسلة ماكلورين'], 'star', [
    ['Near x = 0, smooth functions expand as f(x) = f(0) + f′(0)x + f″(0)x²/2! + ... Thus eˣ = 1 + x + x²/2 + x³/6 + ... and cos x = 1 − x²/2 + x⁴/24 − ...', 'قرب الصفر تنفك الدوال الملساء: f(x) = f(0) + f′(0)x + f″(0)x²/2! + ...'],
    ['Worked: Coefficient of x³ in e^(2x) is 2³ ÷ 3! = 8 ÷ 6 = 4/3. For small x, sin x ≈ x and cos x ≈ 1 − x²/2.', 'مثال محلول: معامل x³ في e^(2x) هو 2³ ÷ 3! = 8/6 = 4/3.'],
    ['Watch out: sin x and cos x expansions require x in RADIANS, never degrees.', 'انتبه: متسلسلات sin x وcos x تتطلب x بالراديان لا بالدرجات.']
  ], [
    function (r) { var k = r.int(2, 9); return P(['Coefficient of x in the Maclaurin series of e^(' + k + 'x).', 'معامل x في مفكوك e^(' + k + 'x).'], '1 + ?x + ...', k); },
    function (r) { var k = r.pick([2, 4, 6]); return P(['Coefficient of x² in e^(' + k + 'x), which is k² ÷ 2.', 'معامل x² في e^(' + k + 'x)، أي k² ÷ 2.'], k + '² ÷ 2!', k * k / 2); },
    [['For small angles in radians, cos x is approximately:', 'للزوايا الصغيرة بالراديان، cos x تقارب:'], ['1 − x²/2', '1 − x²/2'], ['x', 'x'], ['1 + x', '1 + x']]
  ]);

  Topic('y14m.ode2', ['Second-order differential equations', 'المعادلات التفاضلية من الرتبة الثانية'], 'wave', [
    ['For a y″ + b y′ + c y = 0, solve the auxiliary quadratic a m² + b m + c = 0. Distinct real roots give A e^(m₁x) + B e^(m₂x); complex roots give damped oscillations.', 'في المعادلة a y″ + b y′ + c y = 0 نحل المعادلة المساعدة a m² + b m + c = 0. الجذور الحقيقية تعطي أسسًا والمركبة تعطي تذبذبًا.'],
    ['Worked: y″ − 5y′ + 6y = 0 gives m² − 5m + 6 = 0, roots m = 2 and 3, so y = A e^(2x) + B e^(3x).', 'مثال محلول: y″ − 5y′ + 6y = 0 تعطي جذرين ٢ و٣، فالحل A e^(2x) + B e^(3x).'],
    ['Watch out: a repeated root m gives (A + Bx)e^(mx), not just Ae^(mx), so you keep two independent solutions.', 'انتبه: الجذر المكرر m يعطي (A + Bx)e^(mx) للحفاظ على حلين مستقلين.']
  ], [
    function (r) { var m1 = r.int(1, 4), m2 = m1 + r.int(1, 4); return P(['Larger auxiliary root of y″ − ' + (m1 + m2) + 'y′ + ' + (m1 * m2) + 'y = 0.', 'الجذر المساعد الأكبر.'], 'm² − ' + (m1 + m2) + 'm + ' + (m1 * m2) + ' = 0', m2); },
    function (r) { var w = r.int(2, 9); return P(['In y″ + ' + (w * w) + 'y = 0, angular frequency ω is?', 'في y″ + ' + (w * w) + 'y = 0، ما التردد الزاوي ω؟'], 'ω² = ' + (w * w), w); },
    [['Complex roots of the auxiliary equation produce:', 'الجذور المركبة للمعادلة المساعدة تعطي:'], ['Oscillations (sine and cosine)', 'تذبذبًا (جيبًا وجيب تمام)'], ['Straight lines', 'خطوطًا مستقيمة'], ['No solution', 'لا حل']]
  ]);

  Topic('y14m.det', ['Determinants and matrix inverses', 'المحددات ومعكوس المصفوفة'], 'box', [
    ['For a 2×2 matrix [[a, b], [c, d]], the determinant is ad − bc, which equals the area scale factor of the transformation. An inverse exists if and only if det ≠ 0.', 'لمصفوفة ٢×٢ المحدد هو ad − bc وهو عامل تكبير المساحة، ويوجد معكوس فقط إذا كان المحدد ≠ ٠.'],
    ['Worked: [[5, 2], [3, 4]] has det = 5×4 − 2×3 = 20 − 6 = 14. Any shape’s area is multiplied by 14.', 'مثال محلول: محدد [[5, 2], [3, 4]] هو ٢٠ − ٦ = ١٤، فتُضرب أي مساحة في ١٤.'],
    ['Watch out: if det = 0, the matrix is singular: it squashes the 2D plane onto a line or point and cannot be reversed.', 'انتبه: إذا كان المحدد صفرًا فالمصفوفة شاذة تسحق المستوى إلى خط ولا تقبل المعكوس.']
  ], [
    function (r) { var a = r.int(2, 7), d = r.int(2, 7), b = r.int(1, 4), c = r.int(1, 4); return X(['Find the determinant ad − bc.', 'أوجد المحدد ad − bc.'], '[[' + a + ', ' + b + '], [' + c + ', ' + d + ']]', a * d - b * c); },
    function (r) { var a = r.int(2, 6), k = r.int(2, 4), b = r.int(1, 5); return P(['Find d so the matrix is singular (det = 0).', 'أوجد d لتكون المصفوفة شاذة (المحدد = ٠).'], '[[' + a + ', ' + b + '], [' + (a * k) + ', d]]', b * k); },
    function (r) { var area = r.int(2, 9), det = r.int(2, 8); return P(['A shape of area ' + area + ' is transformed by a matrix with det = ' + det + '. New area?', 'مساحة ' + area + ' تُحوَّل بمصفوفة محددها ' + det + '. المساحة الجديدة؟'], area + ' × ' + det, area * det); }
  ]);

  Topic('y14m.eigen', ['Eigenvalues and eigenvectors', 'القيم الذاتية والمتجهات الذاتية'], 'compass', [
    ['An eigenvector v keeps its direction under matrix A: Av = λv. The eigenvalues λ satisfy det(A − λI) = 0. Quick check: the sum of eigenvalues equals the trace (a + d), and their product equals det(A).', 'المتجه الذاتي يحافظ على اتجاهه: Av = λv. ومجموع القيم الذاتية يساوي الأثر (a + d) وحاصل ضربها يساوي المحدد.'],
    ['Worked: Diagonal matrix [[4, 0], [0, 7]] stretches x by 4 and y by 7: its eigenvalues are 4 and 7 (sum 11, product 28).', 'مثال محلول: المصفوفة القطرية [[4, 0], [0, 7]] قيمتاها الذاتيتان ٤ و٧ (المجموع ١١ والضرب ٢٨).'],
    ['Watch out: an eigenvector can never be the zero vector; scaling zero gives zero for every λ.', 'انتبه: لا يمكن أن يكون المتجه الذاتي هو المتجه الصفري أبدًا.']
  ], [
    function (r) { var a = r.int(1, 9), d = r.int(1, 9); return P(['Sum of eigenvalues (trace a + d).', 'مجموع القيم الذاتية (الأثر a + d).'], '[[' + a + ', 3], [2, ' + d + ']]', a + d); },
    function (r) { var a = r.int(2, 9), d = r.int(2, 9); return P(['Product of eigenvalues of a triangular matrix.', 'حاصل ضرب القيم الذاتية لمصفوفة مثلثية.'], '[[' + a + ', 5], [0, ' + d + ']]', a * d); },
    [['For A = [[3, 0], [0, 5]], what is A applied to (1, 0)?', 'للمصفوفة [[3, 0], [0, 5]] ما ناتج تطبيقها على (1, 0)؟'], ['(3, 0)', '(3, 0)'], ['(5, 0)', '(5, 0)'], ['(0, 3)', '(0, 3)']]
  ]);

  Topic('y14m.cross', ['Vector cross product', 'الضرب الاتجاهي للمتجهات'], 'box', [
    ['In 3D, a × b is a vector perpendicular to both a and b, with length |a||b| sin θ, which is the area of the parallelogram they span. Order flips the sign: b × a = −(a × b).', 'في ثلاثة أبعاد، a × b متجه عمودي على كليهما وطوله |a||b| sin θ أي مساحة متوازي الأضلاع، وعكس الترتيب يعكس الإشارة.'],
    ['Worked: (3, 0, 0) × (0, 4, 0) = (0, 0, 12). Length is 12, perpendicular to the xy-plane.', 'مثال محلول: (3, 0, 0) × (0, 4, 0) = (0, 0, 12) وطوله ١٢ عموديًا على المستوى.'],
    ['Watch out: a × a is always the zero vector (0, 0, 0), because sin 0° = 0.', 'انتبه: ضرب أي متجه في نفسه اتجاهيًا يساوي المتجه الصفري لأن sin 0° = 0.']
  ], [
    function (r) { var a = r.int(2, 9), b = r.int(2, 9); return P(['Magnitude of (a, 0, 0) × (0, b, 0).', 'طول (a, 0, 0) × (0, b, 0).'], 'a = ' + a + ', b = ' + b, a * b); },
    function (r) { var a = r.int(2, 8), b = r.int(2, 8); return P(['Area of the triangle spanned by (a, 0, 0) and (0, b, 0) (half the parallelogram).', 'مساحة المثلث المحصور بينهما (نصف متوازي الأضلاع).'], 'a = ' + (2 * a) + ', b = ' + b, a * b); },
    [['If a × b = (0, 0, 0) for non-zero vectors, they are:', 'إذا كان a × b = 0 لمتجهين غير صفريين فهما:'], ['Parallel', 'متوازيان'], ['Perpendicular', 'متعامدان'], ['Unit vectors', 'متجهي وحدة']]
  ]);

  Topic('y14m.bayes', ['Bayes’ theorem and PDFs', 'مبرهنة بايز وكثافة الاحتمال'], 'scale', [
    ['Bayes’ theorem updates belief with new evidence: P(A|B) = P(B|A)P(A) ÷ P(B). For a continuous probability density function f(x), the total area under f(x) must equal 1.', 'تُحدِّث مبرهنة بايز الاحتمال بالدليل الجديد. وفي دالة الكثافة الاحتمالية المستمرة يجب أن تساوي المساحة الكلية ١.'],
    ['Worked: If f(x) = k on [0, 5], area = 5k = 1 so k = 1/5 = 0.2. P(0 ≤ X ≤ 2) = 2 × 0.2 = 0.4.', 'مثال محلول: إذا كانت f(x) = k على [0, 5] فإن 5k = 1 فـ k = 0.2.'],
    ['Watch out: for a rare disease, even a 99% accurate test can produce many false positives; always include the base rate P(A).', 'انتبه: في الأمراض النادرة قد يعطي الاختبار الدقيق كثيرًا من النتائج الإيجابية الكاذبة إذا أغفلت النسبة الأساسية.']
  ], [
    function (r) { var w = r.pick([2, 4, 5, 8, 10]); return P(['Uniform PDF f(x) = 1/? on [0, ' + w + ']. What goes in the denominator?', 'دالة كثافة منتظمة على [0, ' + w + ']. ما المقام؟'], '∫₀^' + w + ' (1/?) dx = 1', w); },
    function (r) { var a = r.int(1, 4), b = r.int(1, 5); return P(['Out of ' + a + ' true positives and ' + b + ' false positives, P(true | positive) = ' + a + '/?', 'من بين ' + a + ' إيجابي حقيقي و' + b + ' كاذب، المقام هو؟'], a + ' + ' + b, a + b); },
    [['For a continuous random variable X, P(X = 3) exactly is:', 'لمتغير عشوائي مستمر X، احتمال P(X = 3) تمامًا هو:'], ['0 (only intervals have probability)', '٠ (الفترات وحدها لها احتمال)'], ['1', '١'], ['1/3', '١/٣']]
  ]);

  Topic('y14m.induct', ['Proof by mathematical induction', 'البرهان بالاستقراء الرياضي'], 'ladder', [
    ['Two steps knock down an infinite row of dominoes: (1) Base case: show the claim holds for n = 1. (2) Inductive step: assume it holds for n = k, and prove it must then hold for n = k + 1.', 'خطوتان تسقطان صف الدومينو كله: الأساس عند n = 1، وخطوة الاستقراء بإثبات صحتها عند k + 1 بافتراض صحتها عند k.'],
    ['Worked: Prove 1 + 3 + ... + (2n − 1) = n². Base n = 1: 1 = 1². Step: k² + (2k + 1) = (k + 1)². Proved for every n ≥ 1.', 'مثال محلول: مجموع أول n عددًا فرديًا = n². الأساس ١ = ١²، والخطوة k² + (2k + 1) = (k + 1)².'],
    ['Watch out: skipping the base case proves nothing: you can “prove” n = n + 1 in the inductive step alone, yet it is false for every n!', 'انتبه: إهمال حالة الأساس يبطل البرهان كله حتى لو صحت خطوة الاستقراء!']
  ], [
    function (r) { var n = r.int(3, 12); return P(['Sum of the first ' + n + ' odd numbers (n²).', 'مجموع أول ' + n + ' أعداد فردية (n²).'], '1 + 3 + ... + ' + (2 * n - 1), n * n); },
    function (r) { var k = r.int(2, 9); return P(['In the inductive step, k² + (2k + 1) equals (? )².', 'في خطوة الاستقراء: k² + (2k + 1) تساوي مربع أي عدد؟'], 'k = ' + k, k + 1); },
    [['Why is the base case essential in induction?', 'لماذا لا غنى عن حالة الأساس في الاستقراء؟'], ['Without knocking down the first domino, none fall', 'بدون إسقاط القطعة الأولى لا يسقط الصف أبدًا'], ['Only for neatness', 'للترتيب فقط'], ['To make it longer', 'لإطالة الحل']]
  ]);

  /* ================= YEARS 13 & 14 SCIENCE: PHYSICS, CHEMISTRY, BIOLOGY ================= */
  U('science', 'y13s', ['Advanced Physics, Chemistry and Biology (Y13)', 'الفيزياء والكيمياء والأحياء المتقدمة (السنة ١٣)'], 4, 13, true);

  Topic('y13s.faraday', ['Electromagnetic induction', 'الحث الكهرومغناطيسي'], 'magnet', [
    ['Faraday’s law: induced emf equals the rate of change of magnetic flux linkage, ε = N ΔΦ / Δt. Lenz’s law: the induced current always opposes the change that caused it (conservation of energy).', 'قانون فاراداي: القوة الدافعة المستحثة تساوي معدل تغير التدفق المغناطيسي ε = N ΔΦ / Δt. وقانون لنز يقاوم التغير حفظًا للطاقة.'],
    ['Worked: A coil of 200 turns sees flux change by 0.05 Wb in 2 s. ε = 200 × 0.05 ÷ 2 = 5 V.', 'مثال محلول: ملف من ٢٠٠ لفة يتغير تدفقه ٠٫٠٥ ويبر في ثانيتين: ε = 200 × 0.05 ÷ 2 = 5 فولت.'],
    ['Watch out: a strong steady magnetic field induces ZERO emf; the flux must be CHANGING.', 'انتبه: المجال المغناطيسي القوي الثابت لا يولّد أي قوة دافعة؛ لا بد من تغيّر التدفق.']
  ], [
    function (r) { var n = r.pick([100, 200, 300, 400]), f = r.int(2, 8), t = r.pick([2, 4, 5]); return P(['Induced emf in V: N × ΔΦ ÷ Δt.', 'القوة الدافعة المستحثة بالفولت.'], 'N = ' + n + ', ΔΦ = ' + (f * t / 100) + ' Wb, Δt = ' + t + ' s', (n / 100) * f); },
    [['Lenz’s law is a direct consequence of:', 'قانون لنز نتيجة مباشرة لـ:'], ['Conservation of energy', 'حفظ الطاقة'], ['Gravity', 'الجاذبية'], ['Friction alone', 'الاحتكاك وحده']],
    [['A magnet rests motionless inside a coil. The induced voltage is:', 'مغناطيس ساكن داخل ملف. الجهد المستحث هو:'], ['Zero', 'صفر'], ['Maximum', 'أقصى قيمة'], ['Alternating', 'متناوب']]
  ]);

  Topic('y13s.gas', ['Ideal gases and kinetic theory', 'الغاز المثالي والنظرية الحركية'], 'thermo', [
    ['pV = nRT links pressure, volume, moles, and KELVIN temperature. Average kinetic energy of gas particles depends only on kelvin temperature: double T (in K) and average kinetic energy doubles.', 'pV = nRT تربط الضغط والحجم والمولات والحرارة بالكلفن. ومتوسط الطاقة الحركية يعتمد فقط على الحرارة بالكلفن.'],
    ['Worked: A gas at 300 K and 100 kPa is heated at fixed volume to 600 K. Since T doubles, pressure doubles to 200 kPa.', 'مثال محلول: غاز عند ٣٠٠ كلفن وضغط ١٠٠ كيلو باسكال يُسخّن إلى ٦٠٠ كلفن بحجم ثابت فيتضاعف الضغط إلى ٢٠٠ كيلو باسكال.'],
    ['Watch out: ALWAYS convert °C to kelvin (+273) before using gas ratios. Going from 20°C to 40°C does NOT double the temperature!', 'انتبه: حوّل المئوي إلى كلفن (+٢٧٣) دائمًا قبل النسب، فالانتقال من ٢٠°م إلى ٤٠°م لا يضاعف الحرارة!']
  ], [
    function (r) { var p = r.int(2, 9) * 50; return P(['Volume halves at constant temperature (from ' + p + ' kPa). New pressure, kPa.', 'ينتصف الحجم بثبات الحرارة (من ' + p + ' كيلو باسكال). الضغط الجديد.'], p + ' × 2', p * 2); },
    function (r) { var p = r.int(2, 9) * 40, k = r.pick([2, 3]); return P(['Kelvin temperature × ' + k + ' at fixed volume (from ' + p + ' kPa). New pressure, kPa.', 'تتضاعف حرارة الكلفن ' + k + ' مرات بحجم ثابت (من ' + p + ' كيلو باسكال). الضغط الجديد.'], p + ' × ' + k, p * k); },
    function (r) { var c = r.int(7, 127); return P(['Convert to kelvin (add 273).', 'حوّل إلى كلفن (أضف ٢٧٣).'], c + ' °C', c + 273); }
  ]);

  Topic('y13s.photo', ['The photoelectric effect', 'الظاهرة الكهروضوئية'], 'bulb', [
    ['Light arrives in energy packets (photons) of energy E = hf. One photon frees one electron only if hf exceeds the metal’s work function Φ: E_k(max) = hf − Φ.', 'يصل الضوء في كمّات (فوتونات) طاقتها E = hf، ويحرر الفوتون إلكترونًا فقط إذا تجاوزت طاقته دالة الشغل Φ.'],
    ['Worked: Photon energy 5.2 eV hits a metal with work function 2.0 eV. Maximum kinetic energy = 5.2 − 2.0 = 3.2 eV.', 'مثال محلول: فوتون طاقته ٥٫٢ إلكترون فولت على فلز دالة شغله ٢٫٠: الطاقة الحركية القصوى ٣٫٢ إلكترون فولت.'],
    ['Watch out: raising light intensity increases the NUMBER of electrons per second, NOT the energy of each individual electron.', 'انتبه: زيادة شدة الضوء تزيد عدد الإلكترونات في الثانية لا طاقة كل إلكترون على حدة.']
  ], [
    function (r) { var w = r.int(2, 5), k = r.int(1, 6); return P(['Maximum kinetic energy (photon ' + (w + k) + ' eV, work function ' + w + ' eV), in eV.', 'أقصى طاقة حركية (فوتون ' + (w + k) + ' ودالة شغل ' + w + ' eV).'], 'hf = ' + (w + k) + ' eV, Φ = ' + w + ' eV', k); },
    [['Below the threshold frequency, brighter light releases:', 'دون تردد العتبة، الضوء الأشد يحرر:'], ['No electrons at all', 'لا إلكترونات أبدًا'], ['Faster electrons', 'إلكترونات أسرع'], ['More electrons', 'إلكترونات أكثر']],
    [['Doubling intensity above threshold doubles:', 'مضاعفة الشدة فوق العتبة تضاعف:'], ['The rate of electron emission', 'معدل انبعاث الإلكترونات'], ['Each electron’s speed', 'سرعة كل إلكترون'], ['The work function', 'دالة الشغل']]
  ]);

  Topic('y13s.gibbs', ['Entropy and Gibbs free energy', 'الإنتروبيا وطاقة غيبس الحرة'], 'fire', [
    ['A reaction is thermodynamically feasible when ΔG = ΔH − TΔS ≤ 0. Endothermic reactions (ΔH > 0) can still happen if entropy increases (ΔS > 0) and temperature T is high enough.', 'يكون التفاعل تلقائيًا عند ΔG = ΔH − TΔS ≤ 0. وقد يحدث تفاعل ماص للحرارة إذا زادت الإنتروبيا وارتفعت الحرارة.'],
    ['Worked: ΔH = +60 kJ/mol, ΔS = +0.2 kJ/(mol·K). Feasible when T > ΔH / ΔS = 60 ÷ 0.2 = 300 K.', 'مثال محلول: ΔH = +60 وΔS = +0.2 كيلوجول/كلفن، فيصبح تلقائيًا فوق ٦٠ ÷ ٠٫٢ = ٣٠٠ كلفن.'],
    ['Watch out: ΔH is usually in kJ while ΔS is given in J! Divide ΔS by 1,000 before subtracting.', 'انتبه: ΔH غالبًا بالكيلوجول وΔS بالجول! اقسم ΔS على ١٠٠٠ قبل الطرح.']
  ], [
    function (r) { var h = r.int(2, 9) * 10, s = r.pick([1, 2, 5]); return P(['Minimum kelvin temperature for feasibility: ΔH ÷ ΔS.', 'أدنى حرارة بالكلفن للتلقائية: ΔH ÷ ΔS.'], 'ΔH = +' + (h * s) + ' kJ, ΔS = +' + (s * 100) + ' J/K', h * 10); },
    function (r) { var h = r.int(20, 80), ts = r.int(10, 90); return X(['Calculate ΔG = ΔH − TΔS, in kJ.', 'احسب ΔG = ΔH − TΔS بالكيلوجول.'], 'ΔH = ' + h + ' kJ, TΔS = ' + ts + ' kJ', h - ts); },
    [['A reaction with ΔH < 0 and ΔS > 0 is feasible at:', 'تفاعل فيه ΔH < 0 وΔS > 0 يكون تلقائيًا عند:'], ['All temperatures', 'جميع درجات الحرارة'], ['No temperatures', 'لا أي حرارة'], ['Only 0 K', 'الصفر المطلق فقط']]
  ]);

  Topic('y13s.ecell', ['Electrochemical cells and E°cell', 'الخلايا الكهروكيميائية وجهد الخلية'], 'battery', [
    ['E°cell = E°(reduction / cathode) − E°(oxidation / anode). The more positive half-cell is reduced (gains electrons); the more negative half-cell is oxidised (loses electrons).', 'جهد الخلية = جهد المهبط (الاختزال) − جهد المصعد (الأكسدة). والنصف الأكثر إيجابية يُختزل.'],
    ['Worked: Cu²⁺/Cu (+0.34 V) and Zn²⁺/Zn (−0.76 V). E°cell = 0.34 − (−0.76) = +1.10 V.', 'مثال محلول: النحاس (+0.34) والزنك (−0.76): جهد الخلية = 0.34 − (−0.76) = +1.10 فولت.'],
    ['Watch out: never multiply E° values when balancing electrons in a cell equation; voltage is energy per unit charge.', 'انتبه: لا تضرب قيم الجهد القياسي عند موازنة الإلكترونات لأن الجهد طاقة لكل وحدة شحنة.']
  ], [
    function (r) { var c = r.pick([2, 4, 6, 8]), a = r.pick([1, 3, 5, 7]); return P(['Cell voltage × 10: E°(cathode +' + (c / 10).toFixed(1) + ' V) − E°(anode −' + (a / 10).toFixed(1) + ' V).', 'جهد الخلية × ١٠: المهبط (+' + (c / 10).toFixed(1) + ') − المصعد (−' + (a / 10).toFixed(1) + ').'], 'E₁ = +' + (c / 10).toFixed(1) + ' V, E₂ = −' + (a / 10).toFixed(1) + ' V', c + a); },
    [['In a working cell, electrons flow in the external wire from:', 'في الخلية العاملة تتدفق الإلكترونات في السلك الخارجي من:'], ['More negative half-cell to more positive', 'النصف الأكثر سالبية إلى الأكثر إيجابية'], ['Positive to negative', 'من الموجب إلى السالب'], ['Through the salt bridge', 'عبر القنطرة الملحية']],
    [['If E°cell > 0 under standard conditions, the reaction is:', 'إذا كان جهد الخلية موجبًا في الظروف القياسية فالتفاعل:'], ['Thermodynamically feasible', 'تلقائي ديناميكيًا'], ['Impossible', 'مستحيل'], ['At zero energy', 'بلا طاقة']]
  ]);

  Topic('y13s.ph', ['pH, Ka and buffer solutions', 'الرقم الهيدروجيني والمحاليل المنظمة'], 'lemon', [
    ['pH = −log₁₀[H⁺]. Each step of 1 in pH is a factor of 10 in [H⁺]. A buffer holds a weak acid and its conjugate base so adding small amounts of acid or alkali barely changes pH.', 'pH = −log₁₀[H⁺]، وكل درجة تعني عامل ١٠ في التركيز. والمحلول المنظم يضم حمضًا ضعيفًا وقاعدته المرافقة لمقاومة تغير pH.'],
    ['Worked: [H⁺] = 10⁻³ mol/dm³ gives pH = 3. Diluting tenfold lowers [H⁺] to 10⁻⁴, raising pH to 4.', 'مثال محلول: تركيز 10⁻³ يعطي pH = 3، وبالتخفيف عشر مرات يرتفع إلى ٤.'],
    ['Watch out: blood is buffered near pH 7.4; a strong acid does not make a buffer on its own.', 'انتبه: الدم منظم قرب ٧٫٤، والحمض القوي وحده لا يكوّن محلولًا منظمًا.']
  ], [
    function (r) { var p = r.int(1, 6); return P(['Find the pH of a strong acid with [H⁺] = 10^(−' + p + ') mol/dm³.', 'أوجد pH لحمض قوي تركيزه 10^(−' + p + ').'], 'pH = −log₁₀(10^(−' + p + '))', p); },
    function (r) { var p = r.int(1, 5); return P(['Strong acid (pH ' + p + ') is diluted by a factor of 100. New pH?', 'حمض قوي (pH = ' + p + ') خُفّف ١٠٠ مرة. الرقم الهيدروجيني الجديد؟'], 'pH₁ = ' + p, p + 2); },
    [['An acidic buffer is made from:', 'يتكون المحلول المنظم الحمضي من:'], ['A weak acid and its salt (conjugate base)', 'حمض ضعيف وملحه (قاعدته المرافقة)'], ['Two strong acids', 'حمضين قويين'], ['Pure water only', 'ماء نقي فقط']]
  ]);

  Topic('y13s.photo_bio', ['Photosynthesis: light and Calvin cycle', 'التركيب الضوئي وحلقة كالفن'], 'leaf', [
    ['Light-dependent reactions in thylakoid membranes split water (photolysis), releasing O₂ and making ATP and reduced NADP. The Calvin cycle in the stroma uses those to fix CO₂ into triose phosphate (sugars).', 'التفاعلات الضوئية في الثايلاكويد تشطر الماء وتنتج O₂ وATP وNADPH، ثم تستعملها حلقة كالفن في السدى لتثبيت CO₂ وبناء السكريات.'],
    ['Worked: Fixing 6 CO₂ molecules makes 1 glucose (C₆H₁₂O₆) and releases 6 O₂ molecules from water.', 'مثال محلول: تثبيت ٦ جزيئات CO₂ يصنع جزيء جلوكوز واحدًا ويطلق ٦ جزيئات أكسجين.'],
    ['Watch out: the oxygen released in photosynthesis comes from splitting WATER, not from CO₂.', 'انتبه: الأكسجين المنطلق في التركيب الضوئي مصدره شطر الماء لا ثاني أكسيد الكربون.']
  ], [
    function (r) { var g = r.int(2, 9); return P(['How many CO₂ molecules are fixed to build ' + g + ' glucose molecules (6 per glucose)?', 'كم جزيء CO₂ يُثبّت لبناء ' + g + ' جزيئات جلوكوز (٦ لكل جلوكوز)؟'], g + ' × 6', g * 6); },
    [['Where does the Calvin cycle take place?', 'أين تحدث حلقة كالفن؟'], ['In the chloroplast stroma', 'في سدى البلاستيدة الخضراء'], ['In the nucleus', 'في النواة'], ['In the cell wall', 'في الجدار الخلوي']],
    [['The oxygen gas released comes from:', 'غاز الأكسجين المنطلق مصدره:'], ['Photolysis of water', 'التحلل الضوئي للماء'], ['Breaking glucose', 'تكسير الجلوكوز'], ['Nitrogen gas', 'غاز النيتروجين']]
  ]);

  Topic('y13s.hw', ['Hardy-Weinberg population genetics', 'توازن هاردي وواينبرغ'], 'seed', [
    ['In a large randomly mating population with no selection or migration: p + q = 1 (allele frequencies) and p² + 2pq + q² = 1 (genotype frequencies). Start from q², the recessive phenotype.', 'في مجتمع متوازن: p + q = 1 وp² + 2pq + q² = 1. ابدأ دائمًا من q² (الصفة المتنحية).'],
    ['Worked: If 9% show a recessive trait (q² = 0.09), then q = 0.3, p = 0.7, and carriers 2pq = 2 × 0.7 × 0.3 = 0.42 (42%).', 'مثال محلول: إذا ظهر المتنحي في ٩٪ فـ q = 0.3 وp = 0.7 والحاملون 2pq = 42٪.'],
    ['Watch out: never take q as the proportion of recessive individuals: that proportion is q², so take its square root first.', 'انتبه: نسبة الأفراد المتنحين هي q² لا q، فخذ الجذر التربيعي أولًا.']
  ], [
    function (r) { var q = r.pick([1, 2, 3, 4]); return P(['If q = 0.' + q + ', what percentage are homozygous recessive (q² × 100)?', 'إذا كانت q = 0.' + q + ' فما نسبة المتنحي النقي بالمئة؟'], 'q² × 100%', q * q); },
    function (r) { var q = r.pick([1, 2, 3, 4]), p = 10 - q; return P(['If q = 0.' + q + ' and p = 0.' + p + ', what percentage are carriers (2pq × 100)?', 'ما نسبة الحاملين 2pq بالمئة؟'], '2 × 0.' + p + ' × 0.' + q, 2 * p * q); },
    [['Hardy-Weinberg assumes:', 'يفترض توازن هاردي وواينبرغ:'], ['No selection, mutation, or migration', 'عدم وجود انتخاب أو طفرة أو هجرة'], ['Tiny populations of 5', 'مجتمعات من ٥ أفراد'], ['Only one allele exists', 'وجود أليل واحد فقط']]
  ]);

  /* ================= YEAR 14 SCIENCE: UNIVERSITY BRIDGE ================= */
  U('science', 'y14s', ['Pre-university Physics, Chemistry and Biology (Y14)', 'علوم ما قبل الجامعة (السنة ١٤)'], 4, 14, true);

  Topic('y14s.coulomb', ['Coulomb’s law and electric fields', 'قانون كولوم والمجالات الكهربائية'], 'plug', [
    ['Like gravity, electric force follows an inverse-square law: F = k q₁q₂ / r². Unlike gravity, electric charges can repel as well as attract. Electric field strength E = F / q = V / d between parallel plates.', 'يتبع قانون كولوم التربيع العكسي مثل الجاذبية، لكن الشحنات تتنافر وتتجاذب. وشدة المجال بين لوحين E = V / d.'],
    ['Worked: Parallel plates 0.02 m apart at 400 V give field E = 400 ÷ 0.02 = 20,000 V/m.', 'مثال محلول: لوحان بينهما ٠٫٠٢ م بجهد ٤٠٠ فولت: شدة المجال ٢٠٠٠٠ فولت/م.'],
    ['Watch out: double BOTH charges and halve the distance, and the force multiplies by 2 × 2 × 4 = 16.', 'انتبه: مضاعفة الشحنتين وتنصيف المسافة يضاعف القوة ١٦ مرة.']
  ], [
    function (r) { var v = r.int(2, 9) * 100, d = r.pick([2, 4, 5, 10]); return P(['Electric field strength V ÷ d (' + v + ' V across ' + d + ' cm), in V/cm.', 'شدة المجال الكهربائي (' + v + ' فولت عبر ' + d + ' سم) بفولت/سم.'], v + ' ÷ ' + d, v / d); },
    function (r) { var k = r.int(2, 5); return P(['Distance is multiplied by ' + k + '. Electric force is divided by?', 'تُضرب المسافة في ' + k + '. على كم تُقسم القوة؟'], k + '²', k * k); },
    [['A uniform electric field exists:', 'يوجد مجال كهربائي منتظم:'], ['Between charged parallel plates', 'بين لوحين متوازيين مشحونين'], ['Around a single point charge', 'حول شحنة نقطية'], ['Inside a hollow neutral ball', 'داخل كرة متعادلة']]
  ]);

  Topic('y14s.halflife', ['Radioactive decay and activity', 'الاضمحلال الإشعاعي والنشاط'], 'stopwatch', [
    ['Decay is random and exponential: N = N₀ (½)^(t/T) and activity A = λN. After n half-lives, only 1/2ⁿ of the sample remains. Carbon-14 (half-life ~5,730 years) dates ancient organic artefacts.', 'الاضمحلال عشوائي وأسي: بعد n عمر نصف يتبقى 1/2ⁿ من العينة. ويُستعمل الكربون-١٤ لتأريخ الآثار العضوية.'],
    ['Worked: Activity starts at 800 Bq with half-life 4 hours. After 12 hours (3 half-lives): 800 ÷ 8 = 100 Bq.', 'مثال محلول: نشاط ٨٠٠ بيكريل بعمر نصف ٤ ساعات. بعد ١٢ ساعة (٣ أعمار نصف) يبقى ٨٠٠ ÷ ٨ = ١٠٠ بيكريل.'],
    ['Watch out: heating, crushing, or chemical bonding CANNOT change a nucleus’s half-life.', 'انتبه: التسخين أو التفاعل الكيميائي لا يغيّر عمر النصف للنواة أبدًا.']
  ], [
    function (r) { var end = r.int(5, 25), n = r.pick([2, 3, 4]); return P(['Activity remaining from ' + (end * Math.pow(2, n)) + ' Bq after ' + n + ' half-lives, in Bq.', 'النشاط المتبقي من ' + (end * Math.pow(2, n)) + ' بيكريل بعد ' + n + ' أعمار نصف.'], 'A₀ = ' + (end * Math.pow(2, n)) + ' Bq, n = ' + n, end); },
    function (r) { var hl = r.int(2, 8), n = r.int(2, 5); return P(['Time for ' + n + ' half-lives (each ' + hl + ' h), in hours.', 'الزمن اللازم لـ ' + n + ' أعمار نصف (عمر النصف ' + hl + ' ساعات).'], hl + ' × ' + n, hl * n); },
    [['Heating a radioactive rock makes its half-life:', 'تسخين صخرة مشعة يجعل عمر نصفها:'], ['Unchanged', 'لا يتغير'], ['Half as long', 'النصف'], ['Twice as long', 'الضعف']]
  ]);

  Topic('y14s.doppler', ['Doppler shift and redshift', 'تأثير دوبلر والانزياح الأحمر'], 'wave', [
    ['When a source moves away, waves stretch so wavelength increases: Δλ / λ ≈ v / c. Light from distant galaxies is redshifted, showing space itself is expanding.', 'عند ابتعاد المصدر تتمدد الموجة فيزداد طولها: Δλ / λ ≈ v / c. وانزياح ضوء المجرات نحو الأحمر يدل على توسع الكون.'],
    ['Worked: A 500 nm spectral line shifts by +5 nm. v/c = 5/500 = 0.01, so v = 0.01 × 300,000 = 3,000 km/s.', 'مثال محلول: خط ٥٠٠ نانومتر ينزاح +٥ نانومتر، فالسرعة ٠٫٠١ × ٣٠٠٠٠٠ = ٣٠٠٠ كم/ث.'],
    ['Watch out: redshift means longer wavelength (towards red), not that the galaxy literally looks bright red to the eye.', 'انتبه: الانزياح الأحمر يعني طول موجة أطول نحو الطرف الأحمر، لا أن المجرة تبدو حمراء بالضرورة.']
  ], [
    function (r) { var p = r.int(1, 9); return P(['If Δλ/λ = ' + p + '%, recession speed in thousands of km/s (c = 300 thousand km/s).', 'إذا كانت Δλ/λ = ' + p + '٪، فالسرعة بآلاف كم/ث.'], p + '% × 300', p * 3); },
    [['A star moving TOWARDS Earth shows:', 'نجم يتحرك نحو الأرض يُظهر:'], ['Blueshift (shorter wavelength)', 'انزياحًا أزرق (طول موجة أقصر)'], ['Redshift', 'انزياحًا أحمر'], ['Zero wavelength', 'طول موجة صفريًا']],
    [['Why does an ambulance siren drop in pitch as it passes you?', 'لماذا تنخفض حدة صفارة الإسعاف عند مرورها بك؟'], ['Waves stretch behind it, lowering frequency', 'تتمدد الموجات خلفها فينخفض التردد'], ['The driver turns it down', 'السائق يخفض الصوت'], ['Air slows down', 'الهواء يتباطأ']]
  ]);

  Topic('y14s.rates', ['Rate equations and reaction order', 'معادلات سرعة التفاعل ورتبته'], 'stopwatch', [
    ['Rate = k[A]^m[B]^n. Order m is found ONLY by experiment, never from the balanced equation. If doubling [A] quadruples the rate, order with respect to A is 2; if rate stays unchanged, order is 0.', 'السرعة = k[A]^m[B]^n، والرتبة تُعرف بالتجربة فقط لا من المعادلة الموزونة. إذا ضاعفت [A] فتضاعفت السرعة ٤ مرات فالرتبة ٢.'],
    ['Worked: Rate = k[A]²[B]. Overall order = 2 + 1 = 3. Doubling [A] and [B] multiplies rate by 2² × 2 = 8.', 'مثال محلول: في Rate = k[A]²[B] الرتبة الكلية ٣، ومضاعفة كليهما تضاعف السرعة ٨ مرات.'],
    ['Watch out: a catalyst lowers activation energy and increases k, without changing the overall enthalpy ΔH.', 'انتبه: الحفاز يخفض طاقة التنشيط ويزيد k دون أن يغيّر المحتوى الحراري ΔH.']
  ], [
    function (r) { var m = r.int(1, 2), n = r.int(0, 2); return P(['Overall order of reaction for Rate = k[A]^' + m + '[B]^' + n + '.', 'الرتبة الكلية للتفاعل.'], m + ' + ' + n, m + n); },
    function (r) { var f = r.int(2, 4); return P(['Second-order in A: if [A] × ' + f + ', rate is multiplied by?', 'من الرتبة الثانية في A: إذا ضُربت [A] في ' + f + '، في كم تُضرب السرعة؟'], f + '²', f * f); },
    [['How is the order of reaction determined?', 'كيف تُحدَّد رتبة التفاعل؟'], ['By experiment', 'بالتجربة العملية'], ['From balanced coefficients', 'من معاملات المعادلة'], ['From molar mass', 'من الكتلة المولية']]
  ]);

  Topic('y14s.spec', ['Spectroscopy: IR and NMR', 'المطيافية: الأشعة تحت الحمراء والرنين'], 'microscope', [
    ['Chemists identify unknown molecules without seeing them. Infrared (IR) detects specific bonds (a broad O–H peak around 3300 cm⁻¹; a sharp C=O near 1700 cm⁻¹). ¹H NMR counts distinct hydrogen environments and uses the n + 1 splitting rule.', 'يكشف طيف الأشعة تحت الحمراء الروابط المميزة (مثل O–H وC=O)، ويعدّ الرنين البروتوني بيئات الهيدروجين بقاعدة n + 1.'],
    ['Worked: Ethanol CH₃CH₂OH has 3 distinct H environments. The CH₂ protons have 3 neighbouring H atoms on CH₃, so they split into 3 + 1 = 4 peaks (a quartet).', 'مثال محلول: للإيثانول CH₃CH₂OH ثلاث بيئات هيدروجين، وتنشطر CH₂ إلى ٣ + ١ = ٤ قمم.'],
    ['Watch out: the n + 1 rule counts neighbouring hydrogens on ADJACENT carbons, not on the same carbon.', 'انتبه: قاعدة n + 1 تعدّ ذرات الهيدروجين على الكربون المجاور لا على الكربون نفسه.']
  ], [
    function (r) { var n = r.int(1, 4); return P(['By the n + 1 rule, ' + n + ' equivalent neighbouring hydrogens split a peak into how many lines?', 'بقاعدة n + 1، كم خطًا ينتج عن ' + n + ' ذرات هيدروجين مجاورة؟'], n + ' + 1', n + 1); },
    [['A sharp IR absorption near 1700 cm⁻¹ signals:', 'امتصاص حاد قرب ١٧٠٠ سم⁻¹ يدل على:'], ['A C=O carbonyl bond', 'رابطة C=O الكربونيلية'], ['Only C–C bonds', 'روابط C–C فقط'], ['Pure helium', 'هيليوم نقي']],
    [['Why is TMS (Si(CH₃)₄) added as an NMR reference?', 'لماذا يُضاف TMS مرجعًا في الرنين النووي؟'], ['All 12 hydrogens are identical, giving one sharp zero peak', 'ذرات الهيدروجين الـ١٢ متكافئة فتعطي قمة واحدة عند الصفر'], ['It colours the sample', 'يلوّن العينة'], ['It boils the sample', 'يغلي العينة']]
  ]);

  Topic('y14s.chiral', ['Chirality and optical isomerism', 'الكيرالية والتصاوغ الضوئي'], 'hand', [
    ['A carbon bonded to four DIFFERENT groups is chiral: its mirror image cannot be superimposed on itself, just like left and right hands. Two enantiomers rotate plane-polarised light in opposite directions and can behave completely differently in the body.', 'ذرة الكربون المرتبطة بأربع مجموعات مختلفة كيرالية لا تنطبق على صورتها في المرآة كاليدين اليمنى واليسرى.'],
    ['Worked: CHBrClF has four different groups on C, so it is chiral. CH₂BrCl has two identical H atoms, so it is NOT chiral.', 'مثال محلول: CHBrClF كيرالي لأربع مجموعات مختلفة، أما CH₂BrCl فغير كيرالي لتشابه ذرتي الهيدروجين.'],
    ['Watch out: a 50:50 racemic mixture cancels out rotation and shows zero net optical activity.', 'انتبه: الخليط الراسيمي ٥٠:٥٠ يلغي الدوران ولا يُظهر نشاطًا ضوئيًا صافيًا.']
  ], [
    [['How many different groups must attach to a chiral carbon?', 'كم مجموعة مختلفة ترتبط بذرة الكربون الكيرالية؟'], ['Four', 'أربع'], ['Two', 'اثنتان'], ['Three', 'ثلاث']],
    [['A 50:50 racemic mixture rotates plane-polarised light by:', 'يدير الخليط الراسيمي ٥٠:٥٠ الضوء المستقطب بزاوية:'], ['0° (effects cancel)', '٠° (يتعادل الأثران)'], ['90°', '٩٠°'], ['180°', '١٨٠°']],
    [['Why does chirality matter in medicine?', 'لماذا تهم الكيرالية في الدواء؟'], ['Enzymes and receptors are chiral, so mirror drugs bind differently', 'الإنزيمات والمستقبلات كيرالية فيرتبط المتصاوغان بشكل مختلف'], ['It changes the tablet’s colour', 'تغيّر لون القرص'], ['It has no biological effect', 'لا أثر حيوي لها']]
  ]);

  Topic('y14s.atp', ['Respiration stages and ATP yield', 'مراحل التنفس وإنتاج ATP'], 'fire', [
    ['Aerobic respiration runs in four steps: glycolysis (cytoplasm, net 2 ATP), link reaction, Krebs cycle (mitochondrial matrix), and oxidative phosphorylation (inner membrane, where most ATP is made via chemiosmosis).', 'يمر التنفس الهوائي بأربع مراحل: التحلل السكري في السيتوبلازم ثم التفاعل الرابط وحلقة كربس والفسفرة التأكسدية التي تنتج معظم ATP.'],
    ['Worked: Glycolysis uses 2 ATP and makes 4 ATP, giving a net gain of 2 ATP per glucose before oxygen is even needed.', 'مثال محلول: يستهلك التحلل السكري ٢ ATP وينتج ٤، فالصافي ٢ ATP لكل جلوكوز.'],
    ['Watch out: oxygen’s exact role is as the FINAL electron acceptor at the end of the electron transport chain, forming water.', 'انتبه: دور الأكسجين الدقيق هو استقبال الإلكترونات النهائي في سلسلة النقل لتكوين الماء.']
  ], [
    function (r) { var g = r.int(2, 10); return P(['Net ATP molecules from glycolysis of ' + g + ' glucose molecules (2 each).', 'صافي ATP من التحلل السكري لـ ' + g + ' جزيئات جلوكوز.'], g + ' × 2', g * 2); },
    [['Where does glycolysis happen?', 'أين يحدث التحلل السكري؟'], ['In the cytoplasm', 'في السيتوبلازم'], ['In the nucleus', 'في النواة'], ['Inside the cell wall', 'في الجدار الخلوي']],
    [['What is oxygen’s role in oxidative phosphorylation?', 'ما دور الأكسجين في الفسفرة التأكسدية؟'], ['Final electron acceptor forming water', 'المستقبل النهائي للإلكترونات لتكوين الماء'], ['Splitting glucose directly', 'شطر الجلوكوز مباشرة'], ['Storing DNA', 'تخزين الحمض النووي']]
  ]);

  Topic('y14s.nerve', ['Action potentials and synapses', 'جهد الفعل والمشابك العصبية'], 'brain', [
    ['A resting neuron sits near −70 mV. Above threshold, Na⁺ channels open and the membrane depolarises to +40 mV; then K⁺ flows out to repolarise it. At a synapse, chemical neurotransmitters cross the gap one way only.', 'الخلية العصبية في الراحة عند −٧٠ ملي فولت، وعند الإثارة يدخل الصوديوم فيرتفع إلى +٤٠ ثم يخرج البوتاسيوم. والمشبك ينقل الإشارة باتجاه واحد.'],
    ['Worked: Voltage swing from −70 mV to +40 mV is a 110 mV change. Myelinated axons conduct faster by saltatory conduction between nodes.', 'مثال محلول: التغير من −٧٠ إلى +٤٠ ملي فولت يساوي ١١٠ ملي فولت. والغمد الميليني يسرّع التوصيل بالقفز بين العقد.'],
    ['Watch out: a stronger stimulus does NOT make a taller action potential (all-or-nothing); it increases the FREQUENCY of impulses.', 'انتبه: المنبه الأقوى لا يزيد ارتفاع جهد الفعل بل يزيد تردد النبضات في الثانية.']
  ], [
    function (r) { var v = r.pick([20, 40, 50, 80]), d = r.pick([2, 4, 5]); return P(['Time in ms for an impulse to travel ' + (v * d / 10) + ' m at ' + v + ' m/s.', 'الزمن بالملي ثانية لقطع المسافة.'], 't = d ÷ v × 1000', d * 100); },
    [['Depolarisation is caused by rapid entry of:', 'يحدث إزالة الاستقطاب بدخول سريع لأيونات:'], ['Sodium ions (Na⁺)', 'الصوديوم (Na⁺)'], ['Glucose molecules', 'الجلوكوز'], ['Starch', 'النشا']],
    [['Why do synapses transmit signals in one direction only?', 'لماذا تنقل المشابك الإشارة باتجاه واحد فقط؟'], ['Vesicles are only on the presynaptic side and receptors on the postsynaptic side', 'الحويصلات قبل المشبك والمستقبلات بعده فقط'], ['Nerves are hollow pipes', 'الأعصاب أنابيب فارغة'], ['Gravity pulls signals down', 'الجاذبية تسحب الإشارة']]
  ]);

  Topic('y14s.kidney', ['Osmoregulation and the nephron', 'التنظيم الأسموزي والكلية'], 'drop', [
    ['High pressure in the glomerulus filters small molecules (water, glucose, urea) into Bowman’s capsule while keeping large proteins in the blood. All glucose is selectively reabsorbed in the proximal tubule; ADH adjusts water reabsorption in the collecting duct.', 'الضغط العالي في الكبيبة يرشّح الماء والجلوكوز واليوريا ويبقي البروتينات الكبيرة في الدم، ويُعاد امتصاص كل الجلوكوز، بينما يضبط هرمون ADH امتصاص الماء.'],
    ['Worked: Dehydration lowers blood water potential. The hypothalamus detects this, pituitary releases more ADH, collecting ducts become more permeable, and urine becomes smaller and darker.', 'مثال محلول: عند الجفاف يزداد إفراز ADH فتزيد نفاذية القناة الجامعة للماء ويقل حجم البول.'],
    ['Watch out: glucose in urine is abnormal and signals diabetes, because healthy kidneys reabsorb 100% of filtered glucose.', 'انتبه: وجود الجلوكوز في البول غير طبيعي لأن الكلية السليمة تعيد امتصاصه بنسبة ١٠٠٪.']
  ], [
    [['Which substance is normally NOT filtered into Bowman’s capsule?', 'أي مادة لا تترشح عادةً إلى محفظة بومان؟'], ['Large plasma proteins', 'بروتينات البلازما الكبيرة'], ['Water', 'الماء'], ['Urea', 'اليوريا']],
    [['When you are dehydrated, ADH levels:', 'عند الجفاف يكون مستوى هرمون ADH:'], ['Rise, making collecting ducts absorb more water', 'يرتفع لتعيد القناة امتصاص ماء أكثر'], ['Drop to zero', 'ينخفض إلى الصفر'], ['Stop the heart', 'يوقف القلب']],
    [['Where is all glucose normally reabsorbed?', 'أين يُعاد امتصاص الجلوكوز كاملًا عادةً؟'], ['Proximal convoluted tubule', 'الأنبوبة الملتوية القريبة'], ['Bladder', 'المثانة'], ['Lungs', 'الرئتان']]
  ]);

  Topic('y14s.pcr', ['PCR and gene expression', 'تفاعل البوليميراز المتسلسل والتعبير الجيني'], 'microscope', [
    ['Polymerase Chain Reaction (PCR) copies a tiny DNA region millions of times in repeating 3-step temperature cycles: denature (95°C), anneal primers (55°C), extend with heat-stable Taq polymerase (72°C). Each cycle doubles the copies: N = N₀ × 2ⁿ.', 'يضاعف تفاعل PCR قطعة DNA ملايين المرات بدورات حرارة ثلاثية، وفي كل دورة يتضاعف العدد: N = N₀ × 2ⁿ.'],
    ['Worked: Starting from 1 copy, 10 cycles produce 2¹⁰ = 1,024 copies. After 20 cycles, over a million.', 'مثال محلول: من نسخة واحدة تعطي ١٠ دورات ١٠٢٤ نسخة، وبعد ٢٠ دورة أكثر من مليون.'],
    ['Watch out: normal human DNA polymerase would denature at 95°C; PCR relies on Taq polymerase from hot-spring bacteria.', 'انتبه: إنزيم البوليميراز البشري يتلف عند ٩٥°م، لذلك يعتمد PCR على إنزيم Taq المقاوم للحرارة.']
  ], [
    function (r) { var n = r.int(3, 8); return P(['Starting from 1 DNA copy, how many copies exist after ' + n + ' PCR cycles?', 'بدءًا من نسخة واحدة، كم نسخة تنتج بعد ' + n + ' دورات PCR؟'], '2^' + n, Math.pow(2, n)); },
    [['Why is Taq polymerase used in PCR?', 'لماذا يُستعمل إنزيم Taq في PCR؟'], ['It stays stable at the 95°C denaturing step', 'يبقى مستقرًا عند درجة ٩٥°م'], ['It glows in the dark', 'يضيء في الظلام'], ['It cuts DNA into pieces', 'يقطع الحمض النووي']],
    [['What happens during the 95°C step of PCR?', 'ماذا يحدث عند درجة ٩٥°م في PCR؟'], ['Hydrogen bonds break, separating DNA into single strands', 'تنكسر الروابط الهيدروجينية فينفصل شريطا DNA'], ['Primers bind', 'ترتبط البادئات'], ['Cells divide', 'تنقسم الخلايا']]
  ]);
})();
