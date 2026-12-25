/* Teenager-grade workbook pages for all 86 senior lessons (ages 12-18): science, computing, engineering, world and life skills.
   See lesson/book-pages.js for the paper kit. */
(function () {
  'use strict';
  var A = window.A, L = A.L, esc = A.esc, Book = window.Book, P = Book.for, T = Book.T, K = Book.kit;
  var line = K.line, rect = K.rect, circ = K.circ, text = K.text, para = K.para, mx = K.mx;
  var LN = '#b9cbd0', LT = '#dfe8e9', INK = '#2b4a52', GO = '#a9792b', KEY = '#1d7a52';
  function two(s) { var i = s.indexOf('|'); if (i < 0) throw Error('One language only: ' + s); return [s.slice(0, i).trim(), s.slice(i + 1).trim()]; }
  function rules(x, y, w, n, g) { var b = ''; for (var i = 1; i <= n; i++) b += line(x, y + i * g, x + w, y + i * g, LN, 2); return b; }
  function squares(x, y, w, h, s) { var b = '', i; for (i = 0; i <= w / s + .01; i++) b += line(x + i * s, y, x + i * s, y + h, LT, 1.5); for (i = 0; i <= h / s + .01; i++) b += line(x, y + i * s, x + w, y + i * s, LT, 1.5); return b; }

  /* custom paper 1: monospace code snippet above a structured trace table */
  T.sr_trace = function (o) {
    var codeH = Math.max(150, 44 + o.code.length * 36), cols = o.c.map(two), n = o.n || 5, rh = 96, ws = cols.map(function () { return 994 / cols.length; });
    var hk = Math.max.apply(null, cols.map(function (t, i) { return K.need(t, ws[i] - 18, 26); })), hh = 40 + hk * 36, y0 = codeH + 26, h = y0 + hh + n * rh + 12;
    return { h: h, bg: function () {
      var b = rect(3, 3, 994, codeH, { f: '#f7f4ec', s: INK, w: 3, r: 14 });
      b += '<foreignObject x="26" y="18" width="948" height="' + (codeH - 28) + '"><pre xmlns="http://www.w3.org/1999/xhtml" dir="ltr" style="margin:0;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:28px;line-height:1.3;font-weight:700;color:' + INK + '">' + esc(o.code.join('\n')) + '</pre></foreignObject>';
      b += '<rect x="3" y="' + y0 + '" width="994" height="' + hh + '" rx="14" fill="#f3e9d2"/>';
      var x = 3;
      cols.forEach(function (t, i) {
        b += para(mx(x + 8, ws[i] - 16), y0 + 18, ws[i] - 16, hk * 36 + 4, t, 26, { a: 'center' });
        if (i) b += line(mx(x), y0, mx(x), h - 12, LN, 2.5);
        x += ws[i];
      });
      for (var i = 0; i < n; i++) if (i) b += line(3, y0 + hh + i * rh, 997, y0 + hh + i * rh, LN, 2);
      return b + rect(3, y0, 994, hh + n * rh, { r: 14 });
    } };
  };

  /* custom paper 2: structured science/engineering calculation sheet with formula bar & squared working */
  T.sr_calc = function (o) {
    var h = 1120;
    return { h: h, bg: function () {
      var b = rect(3, 3, 994, 150, { f: '#f3e9d2', s: GO, w: 3, r: 16 });
      b += para(mx(24, 952), 20, 952, 120, two(o.prob), 30, { b: 700 });
      b += rect(mx(3, 486), 172, 486, 220, { r: 14 }) + text(mx(28), 214, two('What I know (with units)|المعطيات (مع الوحدات)'), 27, { a: 'l', f: GO }) + rules(mx(22, 446), 224, 446, 2, 68);
      b += rect(mx(511, 486), 172, 486, 220, { r: 14 }) + text(mx(536), 214, two('The rule I will use|القانون أو العلاقة'), 27, { a: 'l', f: GO }) + rules(mx(530, 446), 224, 446, 2, 68);
      b += rect(3, 412, 994, 450, { r: 14 }) + text(mx(28), 454, two('My working, step by step|خطوات الحلّ'), 27, { a: 'l', f: GO }) + squares(20, 472, 960, 360, 40);
      b += rect(mx(3, 486), 882, 486, 230, { r: 14 }) + text(mx(28), 924, two('My answer, with its unit|الجواب النهائي مع الوحدة'), 27, { a: 'l', f: KEY }) + rules(mx(22, 446), 936, 446, 2, 68);
      b += rect(mx(511, 486), 882, 486, 230, { r: 14 }) + text(mx(536), 924, two('Does it make sense?|فحص المعقولية'), 27, { a: 'l', f: GO }) + rules(mx(530, 446), 936, 446, 2, 68);
      return b;
    } };
  };

  /* custom paper 3: circuit/schematic grid with crisp component reference strip at top */
  T.sr_circuit = function (o) {
    var h = 1100;
    return { h: h, bg: function () {
      var b = rect(3, 3, 994, 128, { f: '#f3e9d2', s: GO, w: 2.5, r: 14 });
      /* Battery, Resistor, LED, Switch symbols */
      b += line(50, 56, 90, 56, INK, 4) + line(90, 30, 90, 82, INK, 4) + line(106, 42, 106, 70, INK, 6) + line(106, 56, 146, 56, INK, 4) + text(98, 112, two('cell|بطّارية'), 24);
      b += line(260, 56, 290, 56, INK, 4) + rect(290, 40, 80, 32, { s: INK, w: 4, r: 2 }) + line(370, 56, 400, 56, INK, 4) + text(330, 112, two('resistor|مقاومة'), 24);
      b += line(520, 56, 558, 56, INK, 4) + '<path d="M558 34L600 56L558 78Z" fill="none" stroke="' + INK + '" stroke-width="4"/>' + line(600, 34, 600, 78, INK, 4) + line(600, 56, 638, 56, INK, 4) + text(579, 112, two('LED|مصباح LED'), 24);
      b += line(760, 56, 804, 56, INK, 4) + circ(808, 56, 6, { s: INK, w: 3 }) + line(813, 52, 864, 30, INK, 4) + circ(868, 56, 6, { s: INK, w: 3 }) + line(874, 56, 916, 56, INK, 4) + text(838, 112, two('switch|مفتاح'), 24);
      b += rect(3, 148, 994, 640, { r: 14 }) + squares(18, 164, 964, 608, 40);
      b += rect(3, 806, 994, 286, { r: 14 }) + text(mx(28), 848, two(o.note || 'Values of the parts, and my working|قيم القطع والحسابات'), 27, { a: 'l', f: GO }) + rules(24, 858, 952, 3, 68);
      return b;
    } };
  };

  /* ---------- science (11) ---------- */
  P('b11.practical', 'boxes', { h: 1120, b: [
    ['What I will change (independent variable)|المتغيّر المستقلّ (ما أغيّره)', 0, 0, 490, 220, 'lines'],
    ['What I will measure, and its unit (dependent variable)|المتغيّر التابع (ما أقيسه بالوحدة)', 510, 0, 490, 220, 'lines'],
    ['What I will keep the same (control variables)|المتغيّرات المضبوطة (الثابتة)', 0, 236, 490, 260, 'lines'],
    ['What I will compare with (the control)|التجربة الضابطة (للمقارنة)', 510, 236, 490, 260, 'lines'],
    ['My repeats, any odd results, and the mean|المحاولات المكرّرة والشواذ والمتوسّط', 0, 512, 1000, 340, 'grid'],
    ['One thing that could go wrong, and how I would fix it|مصدر خطأ وتحسين محدّد', 0, 868, 1000, 245, 'lines']
  ] }, 'Plan an experiment on yeast and temperature, or on an enzyme. Give the exact values, say how many repeats you will do, and what you will do with an odd result.|صمّم تجربة لدرجة حرارة الخميرة أو الإنزيم. حدّد القيم الدقيقة والمحاولات المكرّرة وكيف تتعامل مع قراءة شاذّة.', 'Plan for a biology practical|خطّة التجربة العملية');

  P('c11.calc', 'sr_calc', { prob: '5.0 g of CaCO3 (Mr = 100) reacts with more than enough HCl. What mass of CO2 (Mr = 44) is made? Show the moles at every step.|يتفاعل حمض HCl الزائد مع 5.0 غ من كربونات الكالسيوم (الكتلة المولية 100). احسب كتلة CO2 الناتجة (الكتلة المولية 44) ببيان المولات في كل خطوة.' }, 'Go from mass to moles, use the ratio, then go back to mass. When you have finished, make up a problem like it and solve that too.|انتقل من الكتلة إلى المولات، ثم استعمل النسبة، ثم عُد إلى الكتلة. وحين تنتهي ألّف مسألة تشبهها وحلّها.', 'Working with moles|ورقة حسابات المولات', { say: 'Moles of CaCO3 = 5.0 / 100 = 0.05 mol. Ratio is 1:1, so CO2 = 0.05 mol. Mass = 0.05 × 44 = 2.2 g.|مولات كربونات الكالسيوم = 5.0 ÷ 100 = 0.05 مول. النسبة 1:1، فكتلة CO2 = 0.05 × 44 = 2.2 غ.' });

  P('p11.solve', 'sr_calc', { prob: 'A 1,200 kg car is moving at 15 m/s. It slows down evenly and stops in 30 m. Find its kinetic energy, then the average braking force.|سيّارة كتلتها 1,200 كغ تسير بسرعة 15 م/ث وتتوقّف بانتظام خلال 30 م. احسب طاقتها الحركية ثم متوسّط قوّة الكبح.' }, 'Fill in each part in order. Then try 30 m/s with the same force: is the braking distance twice as long, or four times?|املأ الأجزاء بالترتيب. ثم جرّب 30 م/ث بالقوّة نفسها: هل تصير مسافة الكبح ضعفين أم أربعة أضعاف؟', 'A physics problem, step by step|ورقة حلّ مسائل الفيزياء', { say: 'Kinetic energy: 0.5 × 1,200 × 15² = 135,000 J. Force: 135,000 ÷ 30 = 4,500 N. At 30 m/s the braking distance is four times as long.|الطاقة الحركية = 0.5 × 1200 × 225 = 135,000 جول. القوّة = 135,000 ÷ 30 = 4,500 نيوتن. وعند 30 م/ث تصير مسافة الكبح أربعة أضعاف.' });

  P('x13.olymp', 'boxes', { h: 1120, b: [
    ['The question I am estimating|سؤال فيرمي المطلوب تقديره', 0, 0, 1000, 170, 'lines'],
    ['The smaller guesses I need, with units and reasons|التقديرات الجزئية مع الوحدات والتعليل', 0, 186, 1000, 340, 'lines'],
    ['Multiply them in powers of 10, and check the units|حساب قوى العشرة واختصار الوحدات', 0, 542, 1000, 340, 'grid'],
    ['The smallest it could be, the largest, and is my answer sensible?|الحدّ الأدنى والأعلى وفحص المعقولية', 0, 898, 1000, 215, 'lines']
  ] }, 'How many litres of water does your city drink in a year? Or how many leaves are there on one big tree? Write down everything you assume, and check the units.|قدّر كم لترًا من الماء تشربه مدينتك في سنة، أو كم ورقة على شجرة كبيرة. بيّن كل افتراض وتحقّق من الوحدات.', 'A big estimate|ورقة تقدير فيرمي');

  P('sci12.biopractical', 'table', { c: ['Condition|الحالة', 'Trial 1|محاولة 1', 'Trial 2|محاولة 2', 'Trial 3|محاولة 3', 'Mean ± spread|المتوسّط ± المدى'], n: 5, rh: 140 }, 'Measure something real five times over, such as the swing of a pendulum or water cooling down, with three trials each time. Circle any odd result. Work out each mean and half the range, and write down how finely your instrument can measure.|سجّل خمس مجموعات قياسات حقيقية (مثل زمن بندول أو تبريد ماء). ضع دائرة على أيّ شاذّ، واحسب المتوسّط ونصف المدى.', 'Results and uncertainty|جدول النتائج والارتياب');

  P('a14sc.method', 'table', { c: ['Ask this|سؤال الفحص', 'What the study really says|ما تذكره الورقة فعلًا', 'A strong point, or a gap?|قوّة أم ثغرة؟'], r: ['What it claims|الدعوى والفرضية', 'How many were studied (n)|حجم العيّنة', 'Was there a control group?|المجموعة الضابطة', 'Spread and uncertainty|التشتّت والارتياب', 'Limits the authors admit|الحدود التي أقرّها المؤلّفون'], w: 280 }, 'Find a science story in the news and look for the study behind it. Fill in every row before you decide how far to trust the headline.|اختر خبرًا علميًّا وتتبّع دراسته الأصلية، ثم املأ كل صفّ بأمانة قبل الحكم على العنوان.', 'Checking a study|فحص ورقة علمية');

  P('a13ch.lattice', 'boxes', { h: 1120, b: [
    ['Born–Haber cycle (arrow up = takes in energy, arrow down = gives it out)|دورة بورن-هابر (السهم إلى أعلى = يمتصّ طاقة، وإلى أسفل = يطلقها)', 0, 0, 1000, 560, 'grid'],
    ['Add it up with Hess’s law to find the lattice enthalpy|حساب قانون هس لطاقة الشبكة البلورية', 0, 578, 1000, 280, 'grid'],
    ['Why is the lattice of MgO so much stronger than that of NaCl?|لماذا طاقة شبكة MgO أكبر بكثير من NaCl', 0, 876, 1000, 235, 'lines']
  ] }, 'Draw the Born–Haber cycle for NaCl: elements, gas atoms, gas ions, solid. Check that both ways round, from the elements to the solid, give the same energy.|ارسم دورة بورن-هابر لكلوريد الصوديوم، وتحقّق أن المسارين من العناصر إلى البلّورة يعطيان المحتوى الحراري نفسه.', 'Born–Haber cycle|ورقة دورة بورن-هابر', { say: 'Mg²⁺ and O²⁻ have twice the charge and are smaller, so they pull on each other much harder than Na⁺ and Cl⁻ do.|أيونا Mg²⁺ وO²⁻ يحملان ضعف الشحنة وهما أصغر حجمًا، فتجاذبهما أقوى بكثير من تجاذب Na⁺ وCl⁻.' });

  P('a12bi.hb', 'axes', { x1: 14, y1: 100, nx: 7, ny: 10, x: 'Oxygen around it (kPa)|الضغط الجزئي للأكسجين (كيلوباسكال)', y: 'Haemoglobin carrying oxygen (%)|تُشبّع الهيموغلوبين (٪)' }, 'Draw the S-shaped curve for an adult. Then add a dashed curve, moved to the right, for when there is more CO2 (the Bohr effect). Mark the lungs at 13 kPa and a working muscle at 3 kPa.|ارسم منحنى الهيموغلوبين الذي يشبه حرف S لشخص بالغ. ثم أضف منحنى متقطّعًا مزاحًا إلى اليمين حين يزيد ثاني أكسيد الكربون (تأثير بور). حدّد الرئتين عند 13 كيلوباسكال والعضلة العاملة عند 3.', 'Haemoglobin and oxygen|منحنى تفرّق الأكسجين', { say: 'When the curve moves right, haemoglobin holds oxygen less tightly in the muscle. So more is let go just where it is needed.|حين ينزاح المنحنى إلى اليمين يضعف تمسّك الهيموغلوبين بالأكسجين في العضلة، فيترك منه قدرًا أكبر حيث تشتدّ الحاجة إليه.' });

  P('a13bi.home', 'flow', { c: ['What happens: blood glucose goes up after a meal|ما يحدث: يرتفع سكر الدم بعد وجبة', 'Who notices: the pancreas|المستشعر: البنكرياس يرصد التغيّر', 'The message: a hormone goes into the blood|الإشارة: إفراز الهرمون في الدم', 'Who acts: the liver and the muscles|المستجيب: استجابة الكبد والعضلات', 'The result: glucose goes back to normal|النتيجة: عودة السكر للمستوى الطبيعي'] }, 'Write in the name of the hormone and what the organs do when glucose is high. Beside the boxes, draw the opposite loop, for when glucose falls during exercise.|اكتب اسم الهرمون وما تفعله الأعضاء حين يرتفع السكر. ثم ارسم بجانب المربّعات الحلقة المعاكسة حين ينخفض السكر أثناء الرياضة.', 'How the body keeps glucose steady|حلقة التغذية الراجعة السلبية', { say: 'High glucose: insulin, and the liver stores it as glycogen. Low glucose: glucagon, and the liver lets glucose out.|سكر مرتفع: الإنسولين، فيخزّنه الكبد غلايكوجينًا. سكر منخفض: الغلوكاغون، فيطلق الكبد الغلوكوز.' });

  P('a14sc.crispr', 'table', { c: ['What it is used for|التطبيق', 'The good it could do|الفائدة الممكنة', 'The risks, and the questions of right and wrong|المخاطر، وأسئلة الصواب والخطأ', 'Passed on to children?|يُورّث للأجيال؟'], r: ['Treating sickle-cell disease in body cells|علاج خلايا جسمية لفقر الدم المنجلي', 'Wheat that can stand drought|قمح مقاوم للجفاف', 'Changing human embryos|تعديل أجنّة بشرية (خلايا تناسلية)'], w: 260 }, 'Compare these three uses of gene editing. Where are scientists still unsure? Where is it a question of what is right?|قارن هذه الاستعمالات الثلاثة لتعديل الجينات. أين لا يزال العلماء غير متأكّدين؟ وأين يكون السؤال: هل هذا صواب؟', 'Gene editing: good and risk|تعديل الجينات وأخلاقيات الأحياء');

  P('c14s.genome', 'table', { c: ['DNA (3′ to 5′)|سلسلة DNA (من 3′ إلى 5′)', 'mRNA (5′ to 3′)|سلسلة mRNA (من 5′ إلى 3′)', 'Amino acid|الحمض الأميني', 'What if one base changes?|أثر تغيير قاعدة واحدة'], r: ['TAC|TAC', 'GGA|GGA', 'CTT|CTT', 'ATT|ATT'], w: 210 }, 'Turn each DNA triplet into mRNA (A gives U, T gives A, C gives G, G gives C). Mark the start and the stop. Then try changing one base: find one change that makes no difference, and one that stops the protein early.|حوّل كل ثلاثية DNA إلى mRNA (يقابل A حرف U، وT حرف A، وC حرف G، وG حرف C). حدّد البداية والنهاية. ثم جرّب تغيير قاعدة واحدة: ابحث عن تغيير لا أثر له، وعن تغيير يوقف البروتين مبكّرًا.', 'Reading a gene|قراءة الجينوم', { say: 'mRNA: AUG (start), CCU, GAA, UAA (stop).|كودونات mRNA هي: AUG (بدء) وCCU وGAA وUAA (توقّف).' });

  /* ---------- computing & AI (22) ---------- */
  P('k8.algo', 'sr_trace', { code: ['cards = [3, 8, 12, 19, 23, 31, 36, 42,', '         47, 55, 60, 68, 74, 81, 90]', 'target = 23'], c: ['Step|الخطوة', 'low|الأدنى', 'high|الأعلى', 'middle, and its value|الوسط والقيمة', 'What I do next|القرار'], n: 5 }, 'Find 23 by halving the list. The places are numbered 0 to 14. Then work out: how many looks would 64 cards need?|ابحث عن 23 بتنصيف القائمة كل مرّة. المواضع مرقّمة من 0 إلى 14. ثم احسب: كم نظرة تحتاج 64 بطاقة؟', 'Halving a list, step by step|تتبّع البحث الثنائي', { say: 'Middle 7 is 42, too big. Middle 3 is 19, too small. Middle 5 is 31, too big. Middle 4 is 23. Found in 4 looks.|الموضع 7 فيه 42 وهو أكبر. الموضع 3 فيه 19 وهو أصغر. الموضع 5 فيه 31 وهو أكبر. الموضع 4 فيه 23. وجدناه في 4 نظرات.' });

  P('k9.python', 'sr_trace', { code: ['x = 5', 'y = x * 2', 'x = x + 4', 'z = x + y', 'print(x, y, z)'], c: ['Line|السطر', 'x|x', 'y|y', 'z|z', 'On the screen|الشاشة'], n: 5 }, 'Fill in the table one line at a time, before you run anything. Look at line 3: x changes, but y does not.|املأ الجدول سطرًا سطرًا قبل أن تشغّل شيئًا. انظر إلى السطر 3: تتغيّر x أمّا y فلا تتغيّر.', 'What Python remembers|تتبّع ذاكرة بايثون', { say: 'Line 1: x = 5. Line 2: y = 10. Line 3: x = 9, and y is still 10. Line 4: z = 19. The screen shows 9 10 19.|السطر 1: x=5، السطر 2: y=10، السطر 3: x=9، السطر 4: z=19، والشاشة: 9 10 19.' });

  P('k9.func', 'sr_trace', { code: ['def total(price, qty):', '    return price * qty + 2', 'a = total(4, 3)', 'b = total(5, 2)', 'print(a + b)'], c: ['Call or line|الاستدعاء / السطر', 'price|price', 'qty|qty', 'What it hands back|المُعاد', 'Names outside|المتغيّرات الخارجية'], n: 5 }, 'Follow each call to the function on its own row. Then write what the program prints at the end.|تتبّع كل استدعاء للدالّة في صفّ خاصّ به، ثم اكتب ما يطبعه البرنامج في النهاية.', 'Following a function|تتبّع استدعاء الدوالّ', { say: 'total(4, 3) gives 14. total(5, 2) gives 12. The program prints 26.|يعيد الاستدعاء total(4, 3) الناتج 14، ويعيد total(5, 2) الناتج 12، فيطبع البرنامج 26.' });

  P('k8b.strings', 'table', { c: ['Python|التعبير', 'Which boxes?|المواضع المأخوذة', 'What you get|النصّ الناتج'], r: ['w[0]|w[0]', 'w[1:4]|w[1:4]', 'w[3:]|w[3:]', 'w[::-1]|w[::-1]', 'len(w)|len(w)'], w: 320 }, 'In every row, w = “miftah”. Write the word with a number under each letter, from 0 to 5. Then fill in the table.|في كل صفّ w = «miftah». اكتب الكلمة ورقّم حروفها من 0 إلى 5، ثم أكمل الجدول.', 'Cutting up a word|جدول تقطيع النصوص', { say: 'w[0]="m", w[1:4]="ift", w[3:]="tah", w[::-1]="hatfim", len(w)=6.|النواتج بالترتيب: m ثم ift ثم tah ثم hatfim، والطول 6.' });

  P('k8b.game', 'table', { c: ['Turn|الدورة', 'Guess|التخمين', 'Too high or too low?|الردّ', 'Lowest it can be|الأدنى الجديد', 'Highest it can be|الأعلى الجديد', 'Won?|فاز؟'], n: 6, rh: 135 }, 'The secret number is 63, between 1 and 100. Play as a clever player would, and fill in one row for each guess until you win.|العدد السرّي 63 وهو بين 1 و100. العب كما يلعب لاعب ذكيّ، واملأ صفًّا لكل تخمين حتى تفوز.', 'What the game remembers|جدول حالة اللعبة');

  P('k9.git', 'boxes', { h: 1100, b: [
    ['Draw a line of commits, a branch with two commits, and the merge|ارسم خطًّا من الحفظات، وفرعًا فيه حفظتان، ثم الدمج', 0, 0, 1000, 440, 'grid'],
    ['Write 3 good commit messages. Say what changed; do not write “final2”|اكتب 3 رسائل حفظ جيّدة: قل ما الذي تغيّر، ولا تكتب «الأخير2»', 0, 460, 1000, 300, 'lines'],
    ['Someone committed a password by mistake. What now?|ما العمل إذا حُفظت كلمة سرّ سهوًا', 0, 780, 1000, 310, 'lines']
  ] }, 'Draw how you would work safely with Git. Show how git revert undoes a change without hiding that it happened.|ارسم طريقة عمل آمنة مع Git. وبيّن كيف يلغي git revert تغييرًا دون أن يخفي أنه حدث.', 'A map of my Git work|خريطة التحكّم بالإصدارات');

  P('k9.html', 'boxes', { h: 1120, b: [
    ['Sketch the page|تخطيط مبدئي للصفحة', 0, 0, 490, 520, 'grid'],
    ['HTML: what is on it (h1, p, ul, button)|بنية HTML (وسوم دلالية)', 510, 0, 490, 520, 'lines'],
    ['CSS: how it looks (space, colour, size)|مظهر CSS (المسافات والألوان والخطّ)', 0, 540, 490, 570, 'lines'],
    ['JavaScript: what happens when you click|سلوك JavaScript (ماذا يحدث عند النقر)', 510, 540, 490, 570, 'lines']
  ] }, 'Plan a one-page website: prayer times for a masjid, or a counter for your study time. Keep the three jobs apart: what is there, how it looks, what it does.|خطّط لموقع من صفحة واحدة: مواقيت صلاة لمسجد، أو عدّاد لوقت مذاكرتك. افصل المهامّ الثلاث: ما فيها، وكيف تبدو، وماذا تفعل.', 'Plan for a web page|مخطّط صفحة الويب');

  P('k10.graph', 'table', { c: ['Way from home to the market|المسار من البيت إلى السوق', 'How many roads|عدد الطرق', 'Minutes on each|دقائق الطرق', 'Total minutes|مجموع الدقائق'], n: 5, rh: 140 }, 'Draw a small map with minutes written on the roads. Compare at least four ways to go. Put a star by the one with the fewest roads and a circle round the quickest.|ارسم خريطة صغيرة واكتب الدقائق على الطرق. قارن أربعة طرق على الأقلّ للوصول. ضع نجمة عند المسار الأقلّ طرقًا ودائرة حول الأسرع.', 'Finding the quickest way|مقارنة أقصر المسارات');

  P('k10.data', 'table', { c: ['Row|الصفّ', 'What it says|القيمة الخام', 'What is wrong|الخلل المرصود', 'What I did, and why|الإجراء والملاحظة'], r: ['Mon|الإثنين', 'Tue (row 2)|الثلاثاء (مكرّر)', 'Wed: 210 °C|الأربعاء: 210', 'Thu: blank|الخميس: فارغ', 'Fri|الجمعة'], w: 220 }, 'Clean up this weather table honestly. Change something only if you have a reason. If you do not know a value, leave it empty. Then work out the mean again below.|نظّف جدول الطقس هذا بأمانة. لا تغيّر شيئًا إلا لسبب. وإن لم تعرف قيمة فاتركها فارغة. ثم أعد حساب المتوسّط في الأسفل.', 'Cleaning up data|سجلّ تنظيف البيانات');

  P('k10.crypto', 'table', { c: ['Letter in the message|الحرف المشفّر', 'How many times|التكرار', 'Probably stands for|الحرف الأصلي المرجّح', 'Shift I tried|الإزاحة المختبرة'], n: 6, rh: 120 }, 'Take a short message with every letter shifted. Count the letters, as al-Kindī did, and find the shift. Then explain why locks today use very large prime numbers instead.|خذ رسالة قصيرة أُزيح كل حرف فيها. أحصِ الحروف كما فعل الكندي واعرف مقدار الإزاحة. ثم اشرح لماذا تستعمل الأقفال اليوم أعدادًا أوّلية ضخمة بدلًا من ذلك.', 'Breaking a code by counting|ورقة تحليل التكرار');

  P('x10k.law', 'table', { c: ['What I found|الشفرة أو الصورة', 'What the licence says|الرخصة المذكورة', 'May I use it?|يُسمح باستعمالها؟', 'What I must do|الشرط الواجب اتّباعه'], r: ['A picture online with no licence|صورة على موقع بلا رخصة', 'A maths library, MIT licence|مكتبة MIT للرياضيات', 'A GPL tool inside an app you share|أداة GPL في برنامج توزّعه', 'A paid editor on a free trial|برنامج تجاري في فترة تجربة'], w: 270 }, 'Before you put someone else’s code or picture in your project, check each of these.|قبل أن تضع في مشروعك شفرة أو صورة صنعها غيرك، تحقّق من كل واحد من هذه.', 'May I use this?|فحص تراخيص الشفرات');

  P('k11.project', 'boxes', { h: 1120, b: [
    ['Who is it for, and what is their problem?|المستعمل الحقيقي والمشكلة الأساسية', 0, 0, 1000, 190, 'lines'],
    ['Version 1: only what it cannot do without|النسخة 1 (الأساسي فقط)', 0, 206, 490, 320, 'lines'],
    ['For version 2 or later|مؤجّل للنسخة 2 وما بعدها', 510, 206, 490, 320, 'lines'],
    ['Watch someone use it and say nothing. Where did they get stuck?|راقب من يستعمله ولا تتكلّم. أين تعثّر؟', 0, 542, 1000, 280, 'lines'],
    ['One thing to fix next, and a plan for 6 weeks|إصلاح النسخة القادمة وتوزيع 6 أسابيع', 0, 838, 1000, 275, 'lines']
  ] }, 'Plan a useful program. Start with a tiny version that works. Leave time to watch real people use it and to write it up.|خطّط لبرنامج نافع. ابدأ بنسخة صغيرة جدًّا تعمل. واترك وقتًا لتراقب أناسًا حقيقيين يستعملونه ولتكتب عنه.', 'Planning a program|مخطّط المشروع البرمجي');

  P('k11b.sql', 'boxes', { h: 1120, b: [
    ['Table 1: members (primary key and columns)|الجدول 1: الأعضاء (المفتاح الرئيس والأعمدة)', 0, 0, 490, 360, 'grid'],
    ['Table 2: loans (member_id links to table 1)|الجدول 2: الإعارات (المفتاح الخارجي)', 510, 0, 490, 360, 'grid'],
    ['A few example rows. Each phone number appears once|صفوف مثال بلا تكرار لأرقام الهاتف', 0, 378, 1000, 350, 'grid'],
    ['Write one JOIN, and the rows it gives back|اكتب استعلام JOIN وتتبّع الصفوف التي يعيدها', 0, 746, 1000, 365, 'lines']
  ] }, 'Take one messy table and split it into two that are linked, so that every fact is written in only one place.|اقسم جدولًا واحدًا مزدحمًا إلى جدولين مترابطين بحيث تُحفظ كل حقيقة في مكان واحد.', 'Planning a database|ورقة تصميم قاعدة البيانات');

  P('ai11.reg', 'axes', { x1: 8, y1: 12, nx: 8, ny: 12, x: 'Hours practised (x)|ساعات التدرّب (x)', y: 'Score (y)|الدرجة (y)' }, 'Plot (1, 3), (2, 4), (4, 6), (6, 8) and (8, 9). Draw y = 0.8x + 2.2. Measure how far each point is above or below the line, square each one and add them up. Then add a point at (8, 1). How would it pull the line?|عيّن النقاط (1، 3) و(2، 4) و(4، 6) و(6، 8) و(8، 9). ارسم الخطّ y = 0.8x + 2.2. قِس بُعد كل نقطة فوق الخطّ أو تحته وربّعه ثم اجمع المربّعات. بعدها أضف نقطة عند (8، 1): كيف تجذب الخطّ؟', 'The line that fits best|الانحدار والمربّعات الصغرى');

  P('ai12.nn', 'sr_calc', { prob: 'Inputs: x1 = 2 and x2 = 4. Weights: w1 = 0.5 and w2 = −0.25. The answer should be 1.5. Find the output, the error, and how much each weight changes (learning rate 0.1).|المدخلان 2 و4 بوزنين 0.5 و−0.25 والهدف 1.5. احسب الناتج والخطأ وتعديل الوزن بمعدّل تعلّم 0.1.' }, 'First multiply and add. Then the error: target minus output. Then the small change to each weight.|ابدأ بالضرب والجمع. ثم احسب الخطأ: الهدف ناقص الناتج. ثم التعديل الصغير لكل وزن.', 'One step of learning|حساب خطوة شبكة عصبية', { say: 'Output: 2 × 0.5 + 4 × (−0.25) = 0. Error: 1.5 − 0 = 1.5. w1 goes up by 0.1 × 1.5 × 2 = 0.3, and w2 by 0.1 × 1.5 × 4 = 0.6.|الناتج: 2 × 0.5 + 4 × (−0.25) = 0. الخطأ: 1.5 − 0 = 1.5. يزيد الوزن الأوّل 0.1 × 1.5 × 2 = 0.3، والثاني 0.1 × 1.5 × 4 = 0.6.' });

  P('ai13.project', 'table', { c: ['What it really was|الواقع \\ التوقّع', 'The model said yes|توقّع موجب', 'The model said no|توقّع سالب', 'What went wrong?|ملاحظات على الأخطاء'], r: ['It was yes|موجب حقيقي', 'It was no|سالب حقيقي', 'How many right, in %|نسبة الدقّة ٪', 'What data do I need next?|البيانات التالية للجمع'], w: 260 }, 'Use examples the model has never seen. Count them into the table. Then look at each one it got wrong.|استعمل أمثلة لم يرها النموذج من قبل. عدّها في الجدول. ثم انظر إلى كل مثال أخطأ فيه.', 'How good is my model?|مصفوفة تقييم النموذج');

  P('ai14.paper', 'table', { c: ['Check|الفحص', 'What the paper shows|ما تعرضه الورقة', 'My question or worry|سؤال أو تحفّظ'], r: ['Does the axis start at 0?|هل يبدأ المحور من 0؟', 'Compared with the best one today?|هل قورنت بأقوى منافس حالي؟', 'How many tests? Any error bars?|حجم الاختبار وأشرطة الخطأ', 'Can anyone see the code and data?|هل الشفرة والبيانات متاحة؟', 'Does it say where it fails?|هل ذُكرت مواضع الفشل؟'], w: 300 }, 'Before you believe the headline, check the graph or the paper with these questions.|قبل أن تصدّق العنوان، افحص الرسم أو الورقة بهذه الأسئلة.', 'Checking a paper on AI|نقد ورقة ذكاء اصطناعي');

  P('a12k.compile', 'boxes', { h: 1120, b: [
    ['1. The line, and its pieces (tokens): r = (4 + y) * 3|1. السطر ورموزه: r = (4 + y) * 3', 0, 0, 1000, 210, 'lines'],
    ['2. Draw the tree. The bottom is worked out first|2. ارسم شجرة الإعراب (الأسفل يُحسب أوّلًا)', 0, 228, 490, 440, 'grid'],
    ['3. Write the simple steps (LOAD, ADD, MUL, STORE)|3. اكتب الخطوات البسيطة (LOAD وADD وMUL وSTORE)', 510, 228, 490, 440, 'lines'],
    ['4. Run it by hand with y = 5. What is r?|4. نفّذها بيدك مع y = 5 وتحقّق من r', 0, 686, 1000, 425, 'lines']
  ] }, 'Take one line of code all the way: cut it into pieces, build the tree, write the steps, and run them.|خذ سطر شفرة واحدًا من البداية إلى النهاية: قطّعه إلى رموز، وابنِ الشجرة، واكتب الخطوات، ثم نفّذها.', 'From code to machine steps|مسار المترجم البرمجي', { say: 'The pieces: r, =, (, 4, +, y, ), *, 3. The top of the tree is *. With y = 5: 4 + 5 = 9, and 9 × 3 = 27.|رأس الشجرة هو علامة الضرب *. ومع y = 5: 4 + 5 = 9، ثم 9 × 3 = 27.' });

  P('c12k.test', 'table', { c: ['Kind of test|فئة الاختبار', 'What I put in|المدخل', 'What should come out|المخرج المتوقّع', 'The mistake it would catch|الخلل الذي يكشفه'], r: ['An ordinary one|حالة عادية', 'On the edge (0 or the most)|حالة حدّية (0 أو الأقصى)', 'Nothing at all|مدخل فارغ', 'Negative, or not a number|سالب أو غير صالح', 'The same thing twice|قيمة مكرّرة'], w: 230 }, 'Think of five tests for average(nums) or discount(price, pct). Write them before you write the code.|فكّر في خمسة اختبارات لدالّة average(nums) أو discount(price, pct). اكتبها قبل أن تكتب الشفرة.', 'Five tests|مجموعة اختبارات الحالات الحدّية');

  P('a14k.team', 'boxes', { h: 1120, b: [
    ['First: describe the bug, and write a test that fails because of it|أوّلًا: صف الخلل، واكتب اختبارًا يفشل بسببه', 0, 0, 1000, 260, 'lines'],
    ['The smallest change that fixes it, and why it works|أصغر تغيير يصلحه، ولماذا ينجح', 0, 278, 1000, 270, 'lines'],
    ['A helpful comment for a teammate: the case, what happens, what to try|تعليق مفيد لزميل: الحالة، وما يحدث، وما يمكن تجربته', 0, 566, 1000, 270, 'lines'],
    ['What I check before it goes into main|قائمة الفحص قبل الدمج في الفرع الرئيس', 0, 854, 1000, 260, 'lines']
  ] }, 'Follow one bug from start to finish: show that it is there, fix it, and write a kind, clear comment for a teammate.|تتبّع خللًا واحدًا من أوّله إلى آخره: أثبت وجوده، ثم أصلحه، ثم اكتب لزميلك تعليقًا لطيفًا واضحًا.', 'Fixing a bug in a team|سير عمل الفريق والمراجعة');

  P('a14k.llm', 'table', { c: ['Check the code the AI wrote|فحص الشفرة المولّدة', 'What I looked at|ما فحصته', 'Safe, or write it again?|آمنة أم تحتاج إعادة كتابة؟'], r: ['Passwords and keys|التعامل مع كلمات السرّ', 'Odd cases: empty, huge, wrong|الحالات الحدّية والفارغة', 'Do the libraries it names exist?|هل المكتبات المقترحة حقيقية؟', 'Did I keep private data out of the chat?|هل أُبعدت البيانات الخاصّة؟', 'Can I explain every line?|هل أفهم كل سطر وأشرحه؟'], w: 290 }, 'Before you run or trust code that an AI helped to write, go through these five questions.|قبل أن تشغّل شفرة ساعد في كتابتها ذكاء اصطناعي أو تثق بها، اسأل هذه الأسئلة الخمسة.', 'Can I trust this code?|تدقيق أمان شفرة الذكاء الاصطناعي');

  P('cs14.portfolio', 'boxes', { h: 1120, b: [
    ['What it is, who it is for, and what changed (2 lines)|ما هو، ولمن، وما الذي تغيّر (سطران)', 0, 0, 1000, 220, 'lines'],
    ['How someone else can run it, in 3 steps|كيف يشغّله غريب في 3 خطوات', 0, 238, 1000, 260, 'lines'],
    ['What broke while I was making it, and what I changed|ما تعطّل أثناء البناء وما غيّرته', 0, 516, 1000, 280, 'lines'],
    ['Privacy and credit: no real names or keys, and thanks to the tutorials I used|الخصوصية والأمانة: بلا أسماء حقيقية ولا مفاتيح، مع شكر الدروس التي استعنت بها', 0, 814, 1000, 295, 'lines']
  ] }, 'Write the README for your best project. Then give it to someone who has never seen it. Can they run it without asking you?|اكتب صفحة README لأفضل مشاريعك. ثم أعطها لمن لم يره قطّ. هل يستطيع تشغيله دون أن يسألك؟', 'A page for my best project|خطّة صفحة عرض المشروع');

  /* ---------- engineering (13) ---------- */
  P('en8.arduino', 'sr_circuit', { note: 'Pin on, wait 500 ms, pin off. What is R = (5 − 2) ÷ 0.015?|شغّل الطرف، انتظر 500 ملي ثانية، ثم أطفئه. كم تساوي R = (5 − 2) ÷ 0.015؟' }, 'Draw an LED with its resistor, between a digital pin and GND. Below, write what the program does and for how long.|ارسم مصباح LED مع مقاومته بين طرف رقمي والأرضي GND. واكتب في الأسفل ماذا يفعل البرنامج وكم يستغرق.', 'My first circuit|دائرة المتحكّم الدقيق', { say: 'A resistor of 200 to 220 ohms keeps the current at about 14 to 15 mA from a 5 V pin. That is safe for the LED.|مقاومة 200 إلى 220 أوم تحفظ تيار LED بأمان نحو 15 ملي أمبير من طرف 5 فولت.' });

  P('en8.sensor', 'table', { c: ['What the sensor says|قراءة الحسّاس', 'The rule|شرط القرار', 'What the motor or pump does|فعل المحرّك أو المنبّه', 'I tried it: what happened?|فحص الواقع'], r: ['Dry soil (< 350)|تربة جافّة (< 350)', 'Moist soil (>= 350)|تربة رطبة (>= 350)', 'Wall closer than 15 cm|جدار أقرب من 15 سم', 'Path clear (> 15 cm)|الطريق خالٍ (> 15 سم)'], w: 250 }, 'Two machines: one waters a plant, one keeps away from walls. For each reading, write the rule and what the machine does.|جهازان: أحدهما يسقي نبتة، والآخر يبتعد عن الجدران. اكتب لكل قراءة القاعدةَ وما يفعله الجهاز.', 'Sense, decide, act|جدول الاستشعار والقرار والفعل');

  P('en8.draw', 'grid', { s: 40, h: 1080 }, 'Draw a block with a step in it, or a mug, from above, from the front and from the side. Keep the three views lined up. Write the length, width and height in millimetres.|ارسم قطعة فيها درجة، أو كوبًا، من الأعلى ومن الأمام ومن الجانب. اجعل الرسوم الثلاثة متحاذية. واكتب الطول والعرض والارتفاع بالمليمتر.', 'Three views of one thing|ورقة المساقط الهندسية الثلاثة');

  P('en9.bridge2', 'dots', { h: 1040, s: 60 }, 'Join the dots to draw a bridge frame of triangles, 8 spaces wide and the same on both sides. Mark the push from each support. Write C on the bars being squashed and T on the bars being stretched.|صِل النقاط لترسم هيكل جسر من مثلّثات عرضه 8 مسافات ومتماثل الجانبين. حدّد دفع كل مسند. اكتب «ضغط» على القضبان المضغوطة و«شدّ» على المشدودة.', 'Where the forces go|رسم مسار القوى في الجمالون');

  P('en9.water', 'boxes', { h: 1120, b: [
    ['Draw a qanāt: a gentle tunnel from the water in the hill down to the valley|ارسم قناة جوفية مائلة بلطف من الخزّان الجبلي إلى الوادي', 0, 0, 1000, 440, 'grid'],
    ['The layers in the bottle filter, from the top, and what each one stops|طبقات مرشّح القارورة (من الأعلى للأسفل) وما يزيله كلّ منها', 0, 460, 490, 360, 'lines'],
    ['Why must you still not drink the filtered water without boiling it?|لماذا لا يصلح الماء المرشّح للشرب دون غلي أو تعقيم', 510, 460, 490, 360, 'lines'],
    ['How clear was the water, before and after?|سجلّ الاختبار: صفاء الماء قبل الترشيح وبعده', 0, 840, 1000, 270, 'lines']
  ] }, 'Compare a water tunnel from long ago with a filter you can make in class. Do not drink the filtered water.|قارن قناة ماء من الزمن القديم بمرشّح تصنعه في الصفّ. ولا تشرب الماء المرشّح.', 'Moving water, cleaning water|ورقة هندسة المياه');

  P('en9.energy', 'table', { c: ['Energy source|مصدر الطاقة', 'What turns the generator?|ما الذي يدير المولّد؟', 'Does anything move?|أجزاء متحرّكة؟', 'What is the problem with it?|أبرز قيد أو موازنة'], r: ['Wind turbine|توربين الرياح', 'Dam|سدّ كهرومائي', 'Steam power station|محطّة بخارية', 'Solar panel|لوح شمسي'], w: 230 }, 'Compare four ways of making electricity. At the bottom, use P = V × I to find the power of a small motor.|قارن أربع طرق لتوليد الكهرباء. وفي الأسفل استعمل P = V × I لتجد قدرة محرّك صغير.', 'Four ways to make electricity|مقارنة توليد الطاقة');

  P('en9b.robot', 'table', { c: ['Left sensor|الحسّاس الأيسر', 'Right sensor|الحسّاس الأيمن', 'Left motor|المحرّك الأيسر', 'Right motor|المحرّك الأيمن', 'What the robot does|حركة الروبوت'], r: ['White|أبيض', 'Dark (line)|داكن (خطّ)', 'White|أبيض', 'Dark (line)|داكن (خطّ)'], w: 190 }, 'There are four cases: white and white, dark and white, white and dark, dark and dark. Fill in what the motors do for each. How would you set it up in a room with bright sun?|هناك أربع حالات: أبيض وأبيض، داكن وأبيض، أبيض وداكن، داكن وداكن. اكتب ما تفعله المحرّكات في كل حالة. وكيف تضبطه في غرفة شمسها قويّة؟', 'The robot’s rules|جدول قواعد الروبوت', { say: 'White and white: both motors on, straight. Dark and white: left stops, turn left. White and dark: right stops, turn right. Both dark: stop, or treat it as a crossing.|أبيض وأبيض: يعمل المحرّكان، إلى الأمام. داكن وأبيض: يقف الأيسر، إلى اليسار. أبيض وداكن: يقف الأيمن، إلى اليمين. داكن وداكن: توقّف، أو اعتبره تقاطعًا.' });

  P('en10.safety', 'sr_calc', { prob: 'A footbridge has to carry 40 kN, with a safety factor of 3.5. What load should it take to break it? Is a cable that breaks at 120 kN good enough?|جسر مشاة حمله التشغيلي 40 كن ويحتاج معامل أمان 3.5. احسب حدّ الكسر المطلوب وهل يكفي كابل يتحمّل 120 كن.' }, 'Find the breaking load you need and compare it with 120 kN. Then say why a real load can be bigger than the one you planned for.|احسب حمل الكسر المطلوب وقارنه بـ120 كن. ثم قل لماذا قد يكون الحمل الحقيقي أكبر من الذي خطّطت له.', 'Is it strong enough?|فحص معامل الأمان', { say: 'It should take 40 × 3.5 = 140 kN to break it. A 120 kN cable gives a factor of only 3.0. Choose a stronger one.|ينبغي ألّا ينكسر قبل 40 × 3.5 = 140 كن. وكابل 120 كن يعطي معامل 3.0 فقط، فاختر كابلًا أقوى.' });

  P('x10e.brief', 'table', { c: ['About|المجال', 'A vague wish|أمنية غامضة', 'Something you can measure|مواصفة مقيسة', 'How I would test it|اختبار النجاح'], r: ['Who uses it, and how they hold it|المستعمل والاستعمال', 'Strength and load|القوّة والحمل', 'Size and mass|حدّ الكتلة والمقاس', 'Money and time|الميزانية والوقت'], w: 200 }, 'Think of a tool people near you could use. Turn four vague wishes into four things you can measure.|فكّر في أداة ينتفع بها من حولك. وحوّل أربع أمنيات غامضة إلى أربعة أشياء يمكنك قياسها.', 'Writing a design brief|مواصفات موجز التصميم');

  P('x10e.fail', 'boxes', { h: 1120, b: [
    ['What broke first?|ما الذي فشل ماديًّا أوّلًا؟', 0, 0, 1000, 220, 'lines'],
    ['What warning signs were there?|الإنذارات التي سبقت الحادث', 0, 238, 490, 320, 'lines'],
    ['Why were they ignored?|القرارات أو الضغوط التي تجاوزتها', 510, 238, 490, 320, 'lines'],
    ['Three new rules that would stop it happening again|ثلاث قواعد جديدة تمنع أن يتكرّر', 0, 576, 1000, 535, 'lines']
  ] }, 'Study one real failure, such as the Hyatt walkway or the Challenger, or something of yours that broke. Look for causes, not for someone to blame.|ادرس فشلًا حقيقيًّا، كممشى فندق حياة أو مكوك تشالنجر، أو شيئًا صنعته أنت فانكسر. ابحث عن الأسباب لا عمّن تلومه.', 'Why did it fail?|ورقة تحليل الفشل الهندسي');

  P('en12.control', 'axes', { x1: 10, y1: 140, nx: 10, ny: 7, x: 'Time (seconds)|الزمن (ثوانٍ)', y: 'Output|المستوى الناتج' }, 'Draw a straight line across at 100: that is the target. Then draw three curves. Open loop stops at 75. P only goes past the target and swings. A good PID settles at 100.|ارسم خطًّا أفقيًّا عند 100 فهو الهدف. ثم ارسم ثلاثة منحنيات: الحلقة المفتوحة تقف عند 75، والتناسبي وحده يتجاوز الهدف ويتأرجح، وPID المضبوط يستقرّ عند 100.', 'Three ways to reach a target|منحنيات استجابة PID');

  P('en13.major', 'table', { c: ['What matters (weight)|المعيار (الوزن)', 'Idea A (score, then × weight)|فكرة أ (درجة ← موزون)', 'Idea B (score, then × weight)|فكرة ب (درجة ← موزون)', 'Idea C (score, then × weight)|فكرة ج (درجة ← موزون)'], r: ['Safe and reliable (×3)|السلامة والموثوقية (×3)', 'Cost, and easy to find parts (×2)|الكلفة وتوفّر القطع (×2)', 'Easy to look after (×1)|سهولة الصيانة (×1)', 'Total|المجموع الموزون'], w: 260 }, 'Think of three quite different ideas for your project. Score them honestly before you choose which one to build.|فكّر في ثلاث أفكار مختلفة حقًّا لمشروعك. قيّمها بأمانة قبل أن تختار ما ستبنيه.', 'Choosing between ideas|جدول القرار الموزون');

  P('en13.report', 'boxes', { h: 1120, b: [
    ['1. Summary: the goal, the main number and the answer, in 4 lines|1. الملخّص (الهدف والرقم الرئيس والحكم في 4 أسطر)', 0, 0, 1000, 220, 'lines'],
    ['2. What I used, the sizes, and how to do it again|2. الأدوات والمقاسات وطريقة قابلة للإعادة', 0, 238, 490, 360, 'lines'],
    ['3. Every trial, with units, the mean and the spread|3. المحاولات الخام بالوحدات والمتوسّط والمدى', 510, 238, 490, 360, 'grid'],
    ['4. Where it broke first, and one change I would make|4. أين فشل أوّلًا وتعديل محدّد للنسخة القادمة', 0, 616, 1000, 495, 'lines']
  ] }, 'Plan your report. Could a stranger do your test again and check your numbers without ringing you up?|خطّط لتقريرك. هل يستطيع غريب أن يعيد تجربتك ويتحقّق من أرقامك دون أن يتّصل بك؟', 'Planning my report|مخطّط التقرير الهندسي');

  /* ---------- world (21) ---------- */
  P('w7.future', 'letter', {}, 'Write to yourself, ten years from now. Name one thing people near you need, the skills you want to learn, and what you hope to have built for them, for the sake of Allah.|اكتب رسالة لنفسك بعد عشر سنوات: سمِّ حاجة حقيقية في مجتمعك، والمهارات التي تنوي إتقانها، وما تأمل أن تبنيه لنفع الناس ابتغاء وجه الله.', 'A letter to me, in ten years|رسالة إلى نفسي بعد عشر سنين');

  P('w9.mapskill', 'boxes', { h: 1120, b: [
    ['Draw a hill in contour lines, 100 to 400 m: steep on the west, gentle on the east|ارسم تلًّا بخطوط كنتور متقاربة غربًا ومتباعدة شرقًا (100 إلى 400 م)', 0, 0, 490, 480, 'grid'],
    ['Now draw the same hill from the side|ارسم المقطع الجانبي المطابق له مباشرة', 510, 0, 490, 480, 'grid'],
    ['Plan a family walk: the grid squares, and the distance at 1:25,000|خطّط لنزهة عائلية: مربّعات الشبكة وحساب المسافة بمقياس 1:25,000', 0, 500, 1000, 610, 'lines']
  ] }, 'See how the lines on a map turn into a real hill. Then plan a walk near your home and work out how far it is.|لاحظ كيف تصير خطوط الخريطة تلًّا حقيقيًّا. ثم خطّط لنزهة قرب بيتك واحسب طولها.', 'Maps and hills|ورقة قراءة الخرائط الطبوغرافية');

  P('w10.waqf', 'boxes', { h: 1120, b: [
    ['The gift: what can never be sold|الأصل الموقوف (ما يُحبس ولا يُباع)', 0, 0, 490, 280, 'lines'],
    ['What the income pays for|جهة النفع العامّ المموّلة من الريع', 510, 0, 490, 280, 'lines'],
    ['One year: money in, money for repairs, money to give|الميزانية السنوية: الدخل واحتياطي الصيانة والمنحة الصافية', 0, 300, 1000, 380, 'grid'],
    ['Who checks it, so that it lasts 100 years?|الرقابة والمحاسبة: كيف يحفظ النظّار الوقف مئة عام', 0, 700, 1000, 410, 'lines']
  ] }, 'Plan a waqf for the people near you: a clinic, a library or a water fund. Show how paying for repairs keeps it going.|خطّط لوقف ينفع من حولك: عيادة أو مكتبة أو سبيل ماء. وبيّن كيف يبقيه مال الصيانة قائمًا.', 'My plan for a waqf|مخطّط وقف مجتمعي');

  P('w11.source', 'table', { c: ['Check|الفحص', 'What the source shows|الدليل من المصدر', 'So how useful is it?|أثره في فائدة المصدر'], r: ['Who made it, when, where|الأصل (من ومتى وأين)', 'Why, and for whom|الغرض والجمهور', 'What else was happening|السياق التاريخي', 'What its bias tells us|ما يثبته حتى تحيّزه'], w: 270 }, 'Take one source from the past and ask it these four things. Then write two lines: which question can it answer best?|خذ مصدرًا واحدًا من الماضي واسأله هذه الأربعة. ثم اكتب سطرين: أيّ سؤال يجيب عنه أفضل من غيره؟', 'Questions for a source|تحليل المصادر التاريخية');

  P('w11.essay', 'boxes', { h: 1120, b: [
    ['The question, and my answer: how far?|السؤال وحكمي الواضح على «إلى أيّ حد»', 0, 0, 1000, 200, 'lines'],
    ['Cause 1 (the one in the question), with evidence|السبب 1 (المطروح في السؤال) + الدليل', 0, 218, 490, 310, 'lines'],
    ['Cause 2, and how it compares with cause 1|السبب 2 + موازنته مع السبب 1', 510, 218, 490, 310, 'lines'],
    ['Cause 3, and how the causes connect|السبب 3 + كيف تفاعلت الأسباب', 0, 546, 1000, 260, 'lines'],
    ['My verdict, and why|الحكم الختامي المعلّل', 0, 824, 1000, 285, 'lines']
  ] }, 'Plan a whole “how far” essay on something you have studied, before you write a single paragraph.|خطّط لمقال كامل يجيب عن سؤال «إلى أيّ حدّ…» في موضوع درسته، قبل أن تكتب فقرة واحدة.', 'Planning a history essay|مخطّط مقال التاريخ');

  P('w11.geo', 'boxes', { h: 1120, b: [
    ['Where, when and how big|المكان والتاريخ الدقيق والمقدار', 0, 0, 1000, 180, 'lines'],
    ['What it did straight away (real numbers)|الآثار المباشرة (بأرقام حقيقية)', 0, 198, 490, 340, 'lines'],
    ['What followed from that|الآثار الثانوية (المترتّبة بعدها)', 510, 198, 490, 340, 'lines'],
    ['Help in the first days and weeks|الاستجابة العاجلة (أيّام وأسابيع)', 0, 556, 490, 340, 'lines'],
    ['Rebuilding, over months and years|الاستجابة الطويلة (أشهر وسنوات)', 510, 556, 490, 340, 'lines'],
    ['Why did so many people die, or so few?|كيف أثّرت الهشاشة في حجم الخسائر', 0, 914, 1000, 195, 'lines']
  ] }, 'Make one card for a real earthquake, flood or storm. Use numbers you will be able to remember in an exam.|اصنع بطاقة واحدة لزلزال أو فيضان أو عاصفة حقيقية. واستعمل أرقامًا تستطيع تذكّرها في الاختبار.', 'Case study card|بطاقة دراسة حالة جغرافية');

  P('w12.econ', 'boxes', { h: 1120, b: [
    ['Draw it: MSB, MPC and MSC. Where does the market settle, and where should it?|ارسم MSB وMPC وMSC. أين يستقرّ السوق، وأين ينبغي أن يستقرّ؟', 0, 0, 1000, 490, 'grid'],
    ['Why does the market make too much pollution?|اشرح لماذا ينتج السوق الحرّ تلوّثًا زائدًا', 0, 508, 490, 290, 'lines'],
    ['One policy: a tax, a limit or a rule|اقترح سياسة واحدة (ضريبة أو سقف أو تنظيم)', 510, 508, 490, 290, 'lines'],
    ['Weigh it: how will people react, who checks, and does it hurt poorer families?|وازن: كيف سيتصرّف الناس، ومن يراقب، وهل يضرّ الأسر الفقيرة؟', 0, 816, 1000, 295, 'lines']
  ] }, 'First draw the diagram. Then explain what moves. Then weigh the good against the bad.|ارسم المخطّط أوّلًا. ثم اشرح ما الذي يتحرّك. ثم وازن بين النفع والضرر.', 'Planning an economics answer|ورقة تحليل اقتصاد AS');

  P('w12.hist', 'table', { c: ['About|الجانب', 'Historian A|المؤرّخ أ', 'Historian B|المؤرّخ ب'], r: ['What they say|الدعوى الرئيسة', 'What they were asking|الأسئلة المطروحة', 'Evidence they use|أبرز الأدلّة المستعملة', 'What they leave out|ما يُغفله التفسير', 'My verdict|حكمي المرجّح'], w: 230 }, 'Take one big event, such as the fall of al-Andalus, and two historians who explain it differently. Be fair to both before you say which is stronger.|خذ حدثًا كبيرًا، كسقوط الأندلس، ومؤرّخين يفسّرانه تفسيرين مختلفين. أنصف الاثنين قبل أن تقول أيّهما أقوى.', 'Two historians, one event|مقارنة التفسيرات التاريخية');

  P('a13w.decline', 'table', { c: ['A cause people give|السبب المقترح', 'Evidence for it|أدلّة تؤيّده', 'Evidence against it|أدلّة تعقّده أو تنقضه', 'How much does it matter?|وزنه في الحكم'], r: ['The Mongol invasions of 1258|الغزو المغولي 1258', 'New sea routes|تحوّل طرق التجارة البحرية', 'Schools and institutions that did not change|التحوّلات المؤسّسية والعلمية', 'Rule by European empires|الاستغلال الاستعماري الأوروبي'], w: 240 }, 'Four causes that people give. Test each one against the dates and the evidence. Do not settle for a story with only one cause.|هذه أربعة أسباب يذكرها الناس. اختبر كل سبب بالتواريخ والأدلّة. ولا تقنع بقصّة لها سبب واحد.', 'What really changed?|فحص جدل تراجع الإمبراطوريات');

  P('a13w.decol', 'table', { c: ['Compare|العنصر', 'India (1947)|الهند (1947)', 'Algeria (1962)|الجزائر (1962)'], r: ['How it was ruled|نمط الحكم الاستعماري', 'How many settlers|حجم الاستيطان', 'How independence came|طريق الاستقلال', 'What it cost people|الكلفة الإنسانية المباشرة', 'What lasted: borders and trade|أثر الحدود والاقتصاد لاحقًا'], w: 250 }, 'Two countries, two roads to independence. Why was one war so much longer? What stayed the same after the flag changed?|بلدان وطريقان إلى الاستقلال. لماذا طالت الحرب في أحدهما كثيرًا؟ وما الذي بقي كما هو بعد تغيّر العَلَم؟', 'Two roads to independence|مقارنة مسارات إنهاء الاستعمار');

  P('a13w.sci', 'boxes', { h: 1120, b: [
    ['The claim I am testing|الدعوى المطلوب اختبارها', 0, 0, 1000, 190, 'lines'],
    ['Ibn al-Haytham would ask: what experiment would check it?|كان ابن الهيثم سيسأل: أيّ تجربة تفحصها؟', 0, 208, 490, 340, 'lines'],
    ['Popper would ask: what result would prove it wrong?|وكان بوبر سيسأل: أيّ نتيجة تثبت خطأها؟', 510, 208, 490, 340, 'lines'],
    ['What would change my mind? And what can no laboratory answer?|ما الدليل الذي يغيّر رأيي، وما الذي يخرج عن نطاق المختبر؟', 0, 566, 1000, 545, 'lines']
  ] }, 'Choose one claim from science and one that is not. Ask both of these questions about each. Where does science stop?|اختر دعوى من العلم وأخرى من غيره. اسأل هذين السؤالين عن كلّ منهما. أين يقف العلم؟', 'How would I know?|ورقة فلسفة العلم');

  P('x8w.ocean', 'table', { c: ['Season and wind|الموسم والريح', 'Which way ships sailed|اتّجاه الإبحار', 'Ports|الموانئ المرتبطة', 'Goods, people and ideas|البضائع والعلماء والثقة'], r: ['Summer (wind from the southwest)|الصيف (الجنوبية الغربية)', 'Waiting in port|فترة الانتظار في الميناء', 'Winter (wind from the northeast)|الشتاء (الشمالية الشرقية)', 'Ibn Baṭṭūṭah’s journey|رحلة ابن بطوطة'], w: 240 }, 'Follow one year on the Indian Ocean. What happened while the ships waited in port, and how did Islam travel with them?|تتبّع سنة واحدة في المحيط الهندي. ماذا كان يجري والسفن تنتظر في الموانئ؟ وكيف سافر الإسلام معها؟', 'A year on the Indian Ocean|سجلّ تجارة المحيط الهندي');

  P('x8w.mughal', 'table', { c: ['Around 1600|الجانب (نحو 1600)', 'Ottomans|العثمانيون', 'Safavids|الصفويون', 'Mughals|المغول بالهند'], r: ['Capital|العاصمة', 'Famous building|معلم معماري بارز', 'Who lived there|المجتمع والتنوّع', 'Trade, law and rivals|التجارة والقانون والمنافسة'], w: 220 }, 'Fill in the table. Then write one sentence below: why is “gunpowder empires” only half the story?|أكمل الجدول. ثم اكتب جملة في الأسفل: لماذا لا يحكي لقب «إمبراطوريات البارود» إلا نصف القصّة؟', 'Three empires around 1600|مقارنة الإمبراطوريات الثلاث');

  P('x8w.weather', 'boxes', { h: 1120, b: [
    ['Draw the air from 0° to 30° north. Mark where it rains and where dry air sinks|ارسم الهواء من 0° إلى 30° شمالًا. حدّد أين يمطر وأين يهبط الهواء الجافّ', 0, 0, 1000, 480, 'grid'],
    ['The weather today: 3 things I can see|طقس اليوم (3 ملاحظات)', 0, 500, 490, 290, 'lines'],
    ['The climate here: what is usual over 30 years|مناخ منطقتك (متوسّط 30 عامًا)', 510, 500, 490, 290, 'lines'],
    ['Why is a qanāt better than an open ditch in the desert?|لماذا تفوق القنوات الجوفية الخنادق المكشوفة في الصحراء', 0, 810, 1000, 300, 'lines']
  ] }, 'Explain why deserts lie near 30°, how weather differs from climate, and how people brought water to dry land.|اشرح لماذا تقع الصحارى قرب 30°، وما الفرق بين الطقس والمناخ، وكيف جلب الناس الماء إلى الأرض الجافّة.', 'Deserts, air and water|الصحارى والهواء والماء');

  P('x9w.indust', 'table', { c: ['What started it, and what it gave|الأسباب ومكاسب الإنتاج', 'What it cost people|التكاليف الإنسانية والعالمية'], n: 5, rh: 175 }, 'Fill in both sides, from about 1760. Keep them both in view: more goods, and more suffering.|املأ الجانبين بدءًا من نحو سنة 1760. وأبقِهما معًا أمامك: سلع أكثر، ومعاناة أكثر.', 'The Industrial Revolution: two sides|ميزان الثورة الصناعية');

  P('x9w.slave', 'boxes', { h: 1120, b: [
    ['How do historians know? (36,000 voyages: about 12.5 million taken, about 10.7 million survived)|كيف يعرف المؤرّخون؟ (36 ألف رحلة: أُخذ نحو 12.5 مليونًا ونجا نحو 10.7 ملايين)', 0, 0, 1000, 280, 'lines'],
    ['What Islamic law asked (see al-Balad 90:12–13)|ما طلبته الشريعة (انظر البلد 90: 12-13)', 0, 300, 490, 360, 'lines'],
    ['What people did when they broke the rules|ما وقع فعليًّا حين خولفت الأحكام', 510, 300, 490, 360, 'lines'],
    ['Why can one wrong never excuse another?|لماذا لا يستعمل التاريخ الأمين ظلمًا لتبرير ظلم آخر', 0, 680, 1000, 430, 'lines']
  ] }, 'Write down the evidence. Then think about the distance between what people were taught and what they did.|دوّن الأدلّة. ثم تأمّل المسافة بين ما تعلّمه الناس وما فعلوه.', 'Evidence and honesty|الأدلّة الأرشيفية والإنصاف التاريخي');

  P('x10w.global', 'table', { c: ['Stage|مرحلة السلسلة', 'Where?|البلد / المحطّة', 'Share of the price (my guess)|نصيب الكلفة التقريبي', 'A gain, or a hidden risk?|فائدة أم خطر خفيّ؟'], r: ['1. The raw material|1. المادّة الخام', '2. Making it|2. التصنيع والخياطة', '3. Shipping it|3. الشحن بالحاويات', '4. The brand and the shop|4. العلامة والمتجر'], w: 230 }, 'Choose one thing in your room: a shirt, a notebook, a phone. Follow it back to the start. Who really paid for it?|اختر شيئًا من غرفتك: قميصًا أو دفترًا أو هاتفًا. تتبّعه رجوعًا إلى بدايته. من دفع ثمنه الحقيقي؟', 'Where did this come from?|تتبّع سلسلة التوريد العالمية');

  P('x10w.media', 'table', { c: ['The claim|الخبر المنتشر', 'Where it came from, and when|المصدر والتاريخ', 'Fact or opinion?|حقيقة أم رأي', 'A second source, and my verdict|مصدر ثانٍ مستقلّ والحكم'], n: 4, rh: 215 }, 'Choose four claims you saw this week and check them before you share anything. This is al-Ḥujurāt 49:6 put into practice.|اختر أربعة أخبار مرّت بك هذا الأسبوع وتحقّق منها قبل أن تنشر شيئًا. هذا تطبيق للآية 6 من سورة الحجرات (49).', 'Checking the news|دفتر التثبّت من الأخبار');

  P('c14w.polit', 'table', { c: ['Question|السؤال', 'Al-Māwardī (d. 1058)|الماوردي (ت 1058)', 'John Locke (d. 1704)|جون لوك (ت 1704)'], r: ['Why obey a ruler?|لماذا تُطاع السلطة؟', 'What limits the ruler?|ما الذي يقيّد الحاكم؟', 'The trouble in his own time|مشكلة عصره التاريخية', 'What they agree on|القاسم المشترك'], w: 240 }, 'Compare the two, each in his own time. Remember that rulers did not always do what the books said.|قارن بين الاثنين، كلّ في زمانه. وتذكّر أن الحكّام لم يفعلوا دائمًا ما تقوله الكتب.', 'Two thinkers on power|مقارنة العدل والسلطة');

  P('y13w.sources', 'table', { c: ['Source|المصدر الأوّلي', 'Who made it, and when?|الأصل (من ومتى)', 'Why?|الغرض (لماذا)', 'What it says. Do the others agree?|ما يدّعيه وما يؤيّده'], r: ['1. An official record|1. سجلّ رسمي', '2. A private letter or diary|2. رسالة أو يومية خاصّة', '3. A list of numbers, or a dig|3. دفتر أرقام أو أثر'], w: 230 }, 'Choose one year and find three separate sources from it. Together they tell you more than any one of them.|اختر سنة واحدة وابحث عن ثلاثة مصادر منها لا يعتمد بعضها على بعض. معًا تخبرك أكثر ممّا يخبرك أيّ واحد وحده.', 'Three sources, one year|مقابلة المصادر الأوّلية');

  P('y14w.policy', 'boxes', { h: 1120, b: [
    ['Two real choices: A and B|الخيار الواقعي أ مقابل الخيار الواقعي ب', 0, 0, 1000, 210, 'lines'],
    ['Who gains? Is it fair?|من يستفيد؟ (العدالة والوصول)', 0, 228, 490, 270, 'lines'],
    ['What does it cost, and who pays?|ما الكلفة ومن يدفع؟', 510, 228, 490, 270, 'lines'],
    ['Can it really be done?|القابلية للتنفيذ والحدود', 0, 516, 490, 270, 'lines'],
    ['And then what?|الآثار التالية: «وماذا بعد؟»', 510, 516, 490, 270, 'lines'],
    ['What I would do, and why|توصيتي المعلّلة', 0, 804, 1000, 305, 'lines']
  ] }, 'Choose a real question near you: free buses, or the price of a park. Compare two real choices, not a real one with a perfect one.|اختر سؤالًا حقيقيًّا قريبًا منك: حافلات مجّانية، أو ثمن حديقة. قارن بين خيارين حقيقيين، لا بين خيار حقيقي وآخر كامل لا وجود له.', 'Weighing a policy|مصفوفة موازنة السياسات');

  /* ---------- life skills (19) ---------- */
  P('l8.study', 'boxes', { h: 1120, b: [
    ['The topic. Book shut: 5 minutes, everything I remember|الموضوع. والكتاب مغلق: كل ما أتذكّره في 5 دقائق', 0, 0, 1000, 490, 'lines'],
    ['Book open: what did I miss?|ما فاتني حين فتحت الكتاب للتحقّق', 0, 508, 1000, 290, 'lines'],
    ['I will test myself again on: day 1, day 4, day 10, day 21|سأختبر نفسي مرّة أخرى في اليوم 1 و4 و10 و21', 0, 816, 1000, 295, 'grid']
  ] }, 'Do it now, for ten minutes. First remember, then check. Then choose the days when you will test yourself again.|افعلها الآن في عشر دقائق. تذكّر أوّلًا، ثم تحقّق. ثم اختر الأيام التي ستختبر فيها نفسك من جديد.', 'Book shut|صفحة الاسترجاع بكتاب مغلق');

  P('l8.cook', 'table', { c: ['Ingredient|المكوّن', 'Serves 2|لشخصين', 'Serves 6 (×3)|لستّة (×3)', 'Safety, or ask an adult|فحص السلامة والكبير'], n: 6, rh: 130 }, 'Copy a real family recipe for 2 people. Multiply everything by 3 to feed 6. Mark any step with hot oil or the oven, where you need an adult.|انقل وصفة حقيقية من بيتكم تكفي شخصين. اضرب كل مقدار في 3 لتكفي ستّة. وحدّد كل خطوة فيها زيت ساخن أو فرن، فهي تحتاج إلى كبير.', 'Cooking for six|تعديل الوصفة وسلامة المطبخ');

  P('l8.firstaid', 'boxes', { h: 1120, b: [
    ['1. Our emergency number and the nearest clinic (with a parent)|1. رقم الطوارئ المحلّي وأقرب عيادة (مع والديك)', 0, 0, 490, 250, 'lines'],
    ['2. What I would say. Use a made-up place, and do not ring|2. ماذا سأقول. استعمل مكانًا متخيّلًا ولا تتّصل', 510, 0, 490, 250, 'lines'],
    ['3. Four steps, in order: danger, call, bleeding, burn|3. أربع خطوات بالترتيب: الخطر، الاتصال، النزيف، الحرق', 0, 268, 1000, 410, 'lines'],
    ['4. What not to do (ice or butter on a burn, moving a hurt neck)|4. ما لا تفعله (ثلج أو زبدة على حرق، أو تحريك رقبة مصابة)', 0, 696, 1000, 415, 'lines']
  ] }, 'Fill in your family’s real numbers with a parent. Then practise saying clearly where you are, with a made-up address.|اكتب أرقام أسرتك الحقيقية مع والديك. ثم تدرّب على أن تقول بوضوح أين أنت، بعنوان متخيّل.', 'Ready to help|بطاقة جاهزية الإسعاف');

  P('l10.budget', 'table', { c: ['In this order|البند (بالترتيب)', 'The plan|المخطّط', 'What I spent|المصروف الفعلي', 'Difference|الفرق'], r: ['Money in|الدخل', '1. Zakāh and charity|1. الزكاة والصدقة', '2. Savings|2. الادّخار', '3. Things I need|3. الضروريات', '4. Things I would like|4. الرغبات', 'What is left|المتبقّي'], w: 290 }, 'Try it for one month with your own money. Charity comes first, then savings, then what you need. What you would like comes last, with a limit.|جرّبها شهرًا بمالك أنت. الصدقة أوّلًا، ثم الادّخار، ثم ما تحتاج إليه. وما ترغب فيه يأتي أخيرًا وله حدّ.', 'One month’s money|ميزانية الأولويات الشهرية');

  P('l10.work', 'boxes', { h: 1120, b: [
    ['The job, exactly|المهمّة المطلوبة بدقّة', 0, 0, 1000, 230, 'lines'],
    ['When, and the last day|الجدول والموعد النهائي', 0, 248, 490, 250, 'lines'],
    ['The fee, and when it is paid|الأجر الحلال المتّفق عليه وموعده', 510, 248, 490, 250, 'lines'],
    ['How will we both know it is finished?|كيف يعرف الطرفان اكتمال العمل', 0, 516, 1000, 280, 'lines'],
    ['How I will do it well (I went through this with a parent)|قائمة الإحسان والالتزام (بمراجعة والديك)', 0, 814, 1000, 295, 'lines']
  ] }, 'Make up a small job, such as teaching, helping in a shop or making a website, and write the agreement for it.|تخيّل عملًا صغيرًا، كالتدريس أو المساعدة في متجر أو صنع موقع، واكتب اتّفاقه.', 'A simple agreement|نموذج اتّفاق عمل');

  P('l10.business', 'table', { c: ['Line|البند في الدفتر', 'How many|العدد', 'Price or cost|السعر / الكلفة', 'Total|المجموع'], r: ['What I bought to sell|البضاعة والمواد المشتراة', 'What I sold (revenue)|القطع المباعة (الإيراد)', 'Gross profit (sales − stock)|الفائض الإجمالي', 'Other costs (wrapping, bus)|نفقات أخرى (تغليف، نقل)', 'Net profit: what I really earned|الصافي الحقيقي'], w: 320 }, 'Try a small business on paper first. Find out what comes in, what goes out and what is really left, before you spend anything.|جرّب مشروعًا صغيرًا على الورق أوّلًا. اعرف ما يدخل وما يخرج وما يبقى حقًّا، قبل أن تنفق شيئًا.', 'Did I make money?|دفتر المشروع الصغير');

  P('l10.house', 'table', { c: ['Job|المهمّة المنزلية', 'How often|التكرار', 'Who usually does it|المسؤول المعتاد', 'Who does it if they are away|البديل عند الغياب'], n: 6, rh: 135 }, 'List the daily, weekly and monthly jobs at home and share them fairly. Then test your plan: one person is away. Who does their three jobs?|اكتب أعمال البيت اليومية والأسبوعية والشهرية ووزّعها بعدل. ثم اختبر خطّتك: غاب واحد منكم، فمن يقوم بأعماله الثلاثة؟', 'Sharing the work at home|جدول البيت والخطة البديلة');

  P('l11.route', 'table', { c: ['Exam and paper|المرحلة / الورقة', 'Code|رمز المنهج', 'Date, morning or afternoon|التاريخ والفترة', 'Centre, and any clash|التحقّق مع المركز'], n: 6, rh: 135 }, 'With a parent, write down your subjects. Look for papers at the same time. At the bottom, list what you need to ask your exam centre.|مع والديك، اكتب موادّك. ابحث عن أوراق تقع في الوقت نفسه. وفي الأسفل اكتب ما ستسأل عنه مركز الاختبارات.', 'Planning my exams|مخطّط مسار كامبريدج');

  P('l12.choose', 'table', { c: ['What I might do|المسار المقترح', 'What it asks for|شروط القبول', 'Ḥalāl work, and does it suit me?|الكسب الحلال والملاءمة', 'Who can I ask?|شخص حقيقي أسأله'], n: 3, rh: 280 }, 'Choose three real possibilities and look up exactly what each one asks for. Write down one person to talk to about each. And pray istikhārah.|اختر ثلاثة مسارات ممكنة حقًّا وابحث عمّا يطلبه كلّ منها بالضبط. واكتب اسم شخص تسأله عن كلّ واحد. ثم صلِّ الاستخارة.', 'Three possible paths|مقارنة ثلاثة مسارات');

  P('l12.statement', 'table', { c: ['Something real I did or read|عمل حقيقي فعلته أو قرأته', 'What it taught me|ما علّمني عن التخصّص', 'The sentence I will use|جملة مسودّة بالدليل بلا شعارات'], n: 4, rh: 215 }, 'Collect four real things first. Turn them into paragraphs afterwards, and ask an adult to read the result.|اجمع أوّلًا أربعة أشياء حقيقية. ثم حوّلها إلى فقرات، واطلب من كبير أن يقرأ ما كتبت.', 'Building my statement|بناء البيان الشخصي');

  P('l12.apply', 'time', { c: ['12 months before: a short list, and funding without interest|قبل 12 شهرًا: القائمة والمنح غير الربوية', '6 months before: school results, and fees|قبل 6 أشهر: الشهادات والرسوم', '2 months before: ask 2 referees politely|قبل شهرين: طلب التزكيات بأدب', '2 weeks before: my own deadline|قبل أسبوعين: موعد تسليمي الشخصي', 'The official deadline (I checked the website)|الموعد الرسمي المعتمد على الموقع'] }, 'With a parent, take one real notice from a university or a scholarship. Put its dates on this line, and list the papers it needs.|مع والديك، خذ إعلانًا حقيقيًّا من جامعة أو منحة. ضع تواريخه على هذا الخطّ، واكتب الأوراق التي يطلبها.', 'My year of applications|جدول التقديم والمنح');

  P('l12.interview', 'boxes', { h: 1120, b: [
    ['Story 1: what was going on, and the task|القصّة 1: الموقف والمهمّة', 0, 0, 490, 260, 'lines'],
    ['Story 1: what I did, and what happened|القصّة 1: فعلي أنا والنتيجة الصادقة', 510, 0, 490, 260, 'lines'],
    ['Story 2: what was going on, and the task|القصّة 2: الموقف والمهمّة', 0, 278, 490, 260, 'lines'],
    ['Story 2: what I did, and what happened|القصّة 2: فعلي أنا والنتيجة الصادقة', 510, 278, 490, 260, 'lines'],
    ['What I will say if I do not know|كيف أفكّر بصوت مسموع حين لا أعرف الجواب', 0, 556, 1000, 250, 'lines'],
    ['Two questions I want to ask them|سؤالان ذكيّان أطرحهما على المحاور', 0, 824, 1000, 285, 'lines']
  ] }, 'Write two true stories about something you did yourself. Then add two good questions to ask at the end.|اكتب قصّتين حقيقيتين عن شيء فعلته بنفسك. ثم أضف سؤالين جيّدين تسألهما في النهاية.', 'My interview stories|بطاقات قصص المقابلة');

  P('l13.alone', 'boxes', { h: 1120, b: [
    ['The basics: rent, bills, 6 cheap meals|الضروريات الثابتة (الإيجار والفواتير و6 وجبات)', 0, 0, 490, 310, 'lines'],
    ['My limit for each week, and money for emergencies|السقف الأسبوعي ومبلغ الاحتياط', 510, 0, 490, 310, 'lines'],
    ['Nearest masjid, nearest doctor, and when I call home|الثوابت: أقرب مسجد وعيادة ومكالمة الأهل', 0, 328, 1000, 300, 'lines'],
    ['Plan B: I miss the last train, or I fall ill|الخطّة البديلة عند فوات الرحلة أو المرض', 0, 646, 1000, 465, 'lines']
  ] }, 'Plan one real week away from home with a fixed amount of money. Include numbers on paper, and what to do if you miss your train.|خطّط لأسبوع حقيقي بعيدًا عن البيت بمبلغ محدّد. اكتب الأرقام المهمّة على ورق، وماذا تفعل إن فاتك القطار.', 'A week on my own|خطّة السكن المستقلّ');

  P('l14.purpose', 'boxes', { h: 1120, b: [
    ['One thing that matters to me|قيمة أساسية أريد أن يعكسها أسبوعي', 0, 0, 1000, 190, 'lines'],
    ['My week now: where the time really goes|جدولي الأسبوعي الحالي (أين تذهب الساعات فعلًا)', 0, 208, 490, 360, 'lines'],
    ['My week as I would like it|جدولي المعدّل (موافقًا لقيمتي)', 510, 208, 490, 360, 'lines'],
    ['The one thing I will change this week, and why|التغيير المحدّد الذي أبدأ به هذا الأسبوع وسببه', 0, 586, 1000, 525, 'lines']
  ] }, 'Compare your real week with what matters most to you. Then change one thing, and ask a parent what they think.|قارن أسبوعك الحقيقي بما هو أهمّ عندك. ثم غيّر شيئًا واحدًا، واسأل والديك عن رأيهما.', 'Does my week match?|مراجعة الغاية والجدول الأسبوعي');

  P('li9.goals', 'boxes', { h: 1100, b: [
    ['My wish, and then exactly how much and by when|أمنيتي، ثم كم بالضبط ومتى', 0, 0, 1000, 240, 'lines'],
    ['A small daily habit (10 to 15 minutes), and what it comes after|عادة يومية صغيرة (10 إلى 15 دقيقة)، وبعد أيّ شيء تأتي', 0, 258, 1000, 240, 'lines'],
    ['Four weeks: tick each day|جدول تتبّع 4 أسابيع (ضع علامة كل يوم)', 0, 516, 1000, 310, 'grid'],
    ['The day I look back, and how I will know it is working|يوم المراجعة الأسبوعي وكيف ألاحظ التقدّم', 0, 844, 1000, 250, 'lines']
  ] }, 'Take one wish, such as “read more” or “get better at maths”, and turn it into a plan you can check every week.|خذ أمنية واحدة، مثل «أقرأ أكثر» أو «أتحسّن في الرياضيات»، وحوّلها إلى خطّة تراجعها كل أسبوع.', 'From a wish to a plan|مخطّط الهدف الحقيقي');

  P('li9.talk', 'boxes', { h: 1120, b: [
    ['My first sentence (I know it by heart)|الجملة الافتتاحية الجاهزة', 0, 0, 1000, 190, 'lines'],
    ['3 points, with [PAUSE] marked|3 نقاط قصيرة مع علامات [وقفة]', 0, 208, 1000, 320, 'lines'],
    ['30 seconds for a 7-year-old|نسخة 30 ثانية لطفل في السابعة', 0, 546, 490, 320, 'lines'],
    ['30 seconds for an adult|نسخة 30 ثانية لكبير', 510, 546, 490, 320, 'lines'],
    ['My last sentence|جملة الختام الجاهزة', 0, 884, 1000, 225, 'lines']
  ] }, 'Plan a calm 3-minute talk for your family. Then compare: which words and examples did you change for the child?|حضّر كلمة هادئة لأسرتك من 3 دقائق. ثم قارن: أيّ الكلمات والأمثلة غيّرتها من أجل الطفل؟', 'Planning a talk|مخطّط كلمة 3 دقائق');

  P('li9.repair', 'boxes', { h: 1120, b: [
    ['Where we turn off the water and the electricity (checked with a parent)|مواضع الأمان في البيت (مع والديك): محبس الماء ولوحة الكهرباء', 0, 0, 1000, 230, 'lines'],
    ['Draw something that does not work: a hinge, a lamp, a tap|ارسم غرضًا معطّلًا (مفصّلة، مصباح، صنبور)', 0, 248, 1000, 410, 'grid'],
    ['What I can look at or tighten, with the power off|ما ألاحظه أو أصلحه بأمان (بعد فصل الكهرباء)', 0, 676, 490, 435, 'lines'],
    ['What only a professional should touch|ما يخصّ المختصّ المعتمد حصرًا', 510, 676, 490, 435, 'lines']
  ] }, 'First find where the water and the power turn off, with a parent. Then draw one broken thing, and keep apart what you may do and what you may not.|اعرف أوّلًا مع والديك أين يُغلق الماء وأين تُفصل الكهرباء. ثم ارسم شيئًا معطّلًا، وافصل بين ما يجوز لك فعله وما لا يجوز.', 'Our home: where to turn it off|خريطة الأمان والإصلاح المنزلي');

  P('li13.cv', 'table', { c: ['A weak line|سطر ضعيف (صفات)', 'A strong line: what I did, and what changed|سطر قويّ (فعل + نتيجة مقيسة)'], n: 4, rh: 215 }, 'Take four dull lines from a CV and rewrite them. Use real numbers. Ask an adult you trust to check them.|خذ أربعة سطور باهتة من سيرة ذاتية وأعد كتابتها. استعمل أرقامًا حقيقية. واطلب من كبير تثق به أن يراجعها.', 'Better lines for my CV|تجويد سطور السيرة الذاتية');

  P('li14.give', 'boxes', { h: 1120, b: [
    ['Who I want to help, and what they told me they need|من أريد أن أساعد، وما قالوا لي إنهم يحتاجون إليه', 0, 0, 1000, 250, 'lines'],
    ['Something small I can keep doing every week|التزام أسبوعي صغير أستطيع المداومة عليه', 0, 268, 490, 290, 'lines'],
    ['One thing I will teach someone younger|مهارة أعلّمها لمن هو أصغر مني', 510, 268, 490, 290, 'lines'],
    ['How can they tell me honestly if it helped?|كيف يبيّن المستفيدون بصدق هل نفعهم العمل', 0, 576, 1000, 260, 'lines'],
    ['After a month: what worked, and what I changed|مراجعة بعد شهر: ما نجح وما عدّلته', 0, 854, 1000, 255, 'lines']
  ] }, 'Plan a small way to help someone. Begin with what they told you they need, and make it easy for them to say if it worked.|خطّط لطريقة صغيرة تنفع بها أحدًا. ابدأ بما قالوا إنهم يحتاجون إليه، وسهّل عليهم أن يخبروك هل نفعهم.', 'My plan for helping|خطّة ردّ الجميل');
})();
