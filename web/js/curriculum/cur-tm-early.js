/* Worked arithmetic across Years 1–4, using the existing lesson and review engine. */
(function () {
  'use strict';
  var teach = window.C.teach, D = window.Dia;

  teach('m.bond10', {
    keep: true,
    why: ['The pairs that make ten help you add without counting everything again.', 'الأزواج التي تكوّن العشرة تساعدك على الجمع دون إعادة العدّ من البداية.'],
    idea: [['Ten is the whole. Subtract the part you already have to find the missing part.', 'العشرة هي الكلّ. اطرح الجزء الموجود لتجد الجزء الناقص.']],
    g: function (r, level) {
      var shown = r.int(level === 1 ? 5 : 1, 9), missing = 10 - shown;
      return {
        q: ['How many more make ten?', 'كم ينقص ليصبح العدد عشرة؟'], eq: shown + ' + ?', a: missing,
        s: [['Find the missing part', 'أوجد الجزء الناقص', '10 − ' + shown + ' =', missing],
          ['Check both parts', 'تحقّق من الجزأين', shown + ' + ' + missing + ' = 10']]
      };
    },
    trap: function () {
      return { w: 1, l: ['10 − 6 = 4', '6 + 5 = 10', '6 + 4 = 10'], why: ['Six and five make eleven. Six needs four to make ten.', 'ستة وخمسة تساوي أحد عشر. تحتاج الستة إلى أربعة لتصبح عشرة.'] };
    },
    explain: [['How can you check that four is the missing part of ten?', 'كيف تتحقّق من أن أربعة هي الجزء الناقص من عشرة؟'],
      ['Add four to the part you started with.', 'أضف أربعة إلى الجزء الذي بدأت به.'],
      ['Add four to ten.', 'أضف أربعة إلى العشرة.'],
      ['Count the same part twice.', 'عُدَّ الجزء نفسه مرتين.']]
  });

  teach('m.add20', {
    keep: true,
    why: ['Adding to ten first turns a tricky sum into two simple moves.', 'إكمال العشرة أولًا يحوّل عملية الجمع الصعبة إلى خطوتين بسيطتين.'],
    idea: [['Keep the first number. Split the second into what fills ten and what is left.', 'أبقِ العدد الأول. قسّم العدد الثاني إلى ما يكمل العشرة وما يبقى.']],
    g: function (r, level) {
      var a = r.int(level === 1 ? 8 : 6, 9), b = r.int(11 - a, level === 1 ? 6 : 9);
      var fill = 10 - a, left = b - fill;
      return {
        q: ['Add by making ten first.', 'اجمع بإكمال العشرة أولًا.'], eq: a + ' + ' + b, a: a + b,
        s: [['Fill to ten', 'أكمل إلى عشرة', a + ' + ' + fill + ' = 10'],
          ['Find what is left', 'أوجد الباقي', b + ' − ' + fill + ' =', left],
          ['Add the rest', 'أضف الباقي', '10 + ' + left + ' =', a + b]],
        miss: [[10, 'Ten is the first stop. Add the part you have left.', 'العشرة هي الخطوة الأولى. أضف الجزء الباقي.']]
      };
    },
    trap: function () {
      return { eq: '8 + 5', w: 1, l: ['8 + 2 = 10', '5 − 2 = 2', '10 + 2 = 12'],
        why: ['Five take away two leaves three. Add that three to ten.', 'خمسة ناقص اثنين يبقى ثلاثة. أضف الثلاثة إلى العشرة.'] };
    },
    explain: [['Why split the five in 8 + 5?', 'لماذا نجزّئ الخمسة في ٨ + ٥؟'],
      ['Two makes ten and the other three still need to be added.', 'الاثنان يكملان العشرة. ثم نضيف الثلاثة الباقية.'],
      ['Two makes ten and the rest can be dropped.', 'الاثنان يكملان العشرة ويمكن ترك الباقي.'],
      ['Splitting makes a bigger total.', 'التجزئة تزيد المجموع.']]
  });

  teach('m3.twostep', {
    keep: true,
    why: ['Some questions give you equal groups and a few extras. Give each part its own line.', 'تعطيك بعض المسائل مجموعات متساوية وعددًا زائدًا. خصّص سطرًا لكل جزء.'],
    idea: [['Multiply to count the equal groups. Then add the extras once.', 'اضرب لعدّ المجموعات المتساوية. ثم أضف الزيادة مرة واحدة.']],
    g: function (r, level) {
      var bags = r.int(2, level === 1 ? 4 : 8), each = r.pick([2, 5, 10]), extra = r.int(1, 8), grouped = bags * each;
      return {
        q: [bags + ' bags hold ' + each + ' dates each. There are ' + extra + ' dates outside the bags. How many in all?',
          'في كل كيس من ' + bags + ' أكياس ' + each + ' تمرات. وخارج الأكياس ' + extra + ' تمرات. كم المجموع؟'],
        eq: '?', a: grouped + extra,
        s: [['Count the dates in the bags', 'عُدّ التمرات داخل الأكياس', bags + ' × ' + each + ' =', grouped],
          ['Add the loose dates', 'أضف التمرات خارج الأكياس', grouped + ' + ' + extra + ' =', grouped + extra]]
      };
    },
    trap: function () {
      return { w: 1, l: ['3 × 5 = 15', '15 + 2 = 30', '30 − 15 = 15'],
        why: ['Thirty would leave fifteen loose dates. We only have two, so the total is seventeen.', 'لو كان المجموع ثلاثين لبقيت خمس عشرة تمرة خارج الأكياس. لدينا تمرتان فقط، فالمجموع سبع عشرة.'] };
    },
    explain: [['What does the first answer count?', 'ماذا يحسب الناتج الأول؟'],
      ['Only the objects in equal groups.', 'الأشياء داخل المجموعات المتساوية فقط.'],
      ['Only the loose objects.', 'الأشياء خارج المجموعات فقط.'],
      ['All the objects, including the extras.', 'جميع الأشياء بما فيها الزيادة.']]
  });

  teach('m.area', {
    keep: true,
    why: ['A large rectangle becomes easier to count when you split it into tens and ones.', 'يسهل عدّ وحدات المستطيل الكبير عند تقسيمه إلى عشرات وآحاد.'],
    idea: [['Keep the number of rows. Split each row into its tens and its ones.', 'أبقِ عدد الصفوف ثابتًا. قسّم كل صف إلى عشراته وآحاده.']],
    g: function (r, level) {
      var rows = r.int(2, level === 1 ? 5 : 9), tens = level === 1 ? 10 : r.int(1, 3) * 10, ones = r.int(1, 9);
      var left = rows * tens, right = rows * ones;
      return {
        q: ['Multiply by splitting each row.', 'اضرب بتقسيم كل صف.'], eq: rows + ' × ' + (tens + ones), a: left + right,
        dia: level === 3 ? undefined : D.box([String(tens), String(ones)], [String(rows)]),
        s: [['Multiply the tens', 'اضرب العشرات', rows + ' × ' + tens + ' =', left],
          ['Multiply the ones', 'اضرب الآحاد', rows + ' × ' + ones + ' =', right],
          ['Add both parts', 'اجمع الجزأين', left + ' + ' + right + ' =', left + right]]
      };
    },
    trap: function () {
      return { eq: '4 × 13', w: 1, l: ['4 × 10 = 40', '4 × 3 = 3', '40 + 3 = 43'],
        why: ['Each of the four rows has three ones. Four times three is twelve.', 'في كل صف من الصفوف الأربعة ثلاثة آحاد. أربعة في ثلاثة تساوي اثني عشر.'] };
    },
    explain: [['Why add two products?', 'لماذا نجمع ناتجَي ضرب؟'],
      ['Both parts belong to the original rectangle.', 'الجزآن ينتميان إلى المستطيل الأصلي.'],
      ['One part counts the rectangle twice.', 'جزء واحد يعدّ المستطيل مرتين.'],
      ['The two parts have to be equal.', 'يجب أن يكون الجزآن متساويين.']]
  });
})();
