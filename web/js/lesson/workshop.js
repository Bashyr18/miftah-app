/* Small, reversible experiments. The lesson owns assessment and progress.
   A fresh board starts on each visit and never consumes the lesson RNG. */
(function () {
  'use strict';
  var A = window.A, C = window.C, L = A.L, esc = A.esc;
  var Workshop = window.Workshop = {}, topics = Object.create(null);
  function add(ids, spec) {
    ids.split(' ').forEach(function (id) { topics[id] = spec; });
  }
  function find(id) { return id && topics[id.replace(/\.p2$/, '')]; }
  Workshop.find = find;
  // The course sequence is also used to unlock lessons. It need not be the
  // concept worth recalling. These links do not change locks or placement.
  var foundations = {
    'm4.area':'m.array', 'm.area2':'m4.area', 'm5.sim':'m.fname', 'm.fcmp':'m.fname',
    'm5.cmpF':'m.fname', 'm6.fadd':'m5.sim', 'm6.fdp':'m5.pct', 'm8.fracop':'m6.fadd',
    'm6.alg2':'m6.alg', 'm10.grad':'m8.slope', 'd11.diffbasic':'m10.grad',
    'm12.diff':'m8.slope', 'm12.diffuse':'m12.diff', 'w2.dir':'w1.map',
    'k10.recur':'k9.func', 'k11b.stack':'k10.recur', 'y12k.recur':'k10.recur',
    'fm13.prob':'d11.cond', 'y14m.bayes':'d11.cond', 'ai13.prob':'d11.cond',
    's.circuit':'s4.circuit', 'x10p.circ':'s.circuit', 'y11k.bin':'k8.binary'
  };
  Workshop.foundation = function (sk) {
    var id = foundations[sk.id.replace(/\.p2$/,'')];
    return id && C.skill(id);
  };
  function text(pair) { return esc(L(pair)); }
  function row(n, make) { return Array.from({ length: n }, function (_, i) { return make(i); }).join(''); }
  function cells(n, active, type) {
    return '<div class="ws-cells ' + (type || '') + '" style="--cols:' + n + '">' +
      row(n, function (i) { return '<i' + (i < active ? ' class="lit"' : '') + '></i>'; }) + '</div>';
  }
  function svg(body) { return '<svg viewBox="0 0 300 118" aria-hidden="true" focusable="false">' + body + '</svg>'; }
  function pair(en, ar) { return [en, ar]; }

  function split(n, goal) {
    return {
      title: ['Share the counters', 'وزّع الأقراص'],
      ask: ['Move ' + goal + ' to the left. How many stay on the right?', 'انقل ' + goal + ' إلى اليسار. كم بقي على اليمين؟'],
      start: 0, choices: [['← One', 'واحد لليسار'], ['One →', 'واحد لليمين']],
      move: function (x, i) { return Math.max(0, Math.min(n, x + (i ? -1 : 1))); },
      draw: function (x) { return cells(n, x, 'counters') + '<b>' + x + ' + ' + (n-x) + ' = ' + n + '</b>'; },
      read: function (x) { return pair(x + ' left, ' + (n-x) + ' right.', x + ' يسارًا و' + (n-x) + ' يمينًا.'); },
      solved: function (x) { return x === goal; },
      why: ['The groups change. Count both together and the total stays the same.', 'تغيّرت المجموعتان. عدّهما معًا تجد المجموع ثابتًا.'],
      next: ['Swap the two groups. Tell me the new sum before you count.', 'بدّل المجموعتين. قل المجموع قبل أن تعدّ.']
    };
  }
  [5,6,7,8,9,10].forEach(function (n) { add(n === 5 ? 'm.bond5' : n === 10 ? 'm.bond10' : 'm1.b' + n, split(n, Math.floor(n/2))); });
  add('m.fname m5.sim m.fcmp m5.cmpF m6.fadd m6.fdp m8.fracop', {
    title: ['Fold a strip', 'اطوِ شريطًا'],
    ask: ['Keep half shaded. If you cut each half into three, how many parts will be shaded?', 'ظلّل النصف. إذا قسمت كل نصف إلى ثلاثة، فكم جزءًا سيكون مظلّلًا؟'],
    start: 1, choices: [['Halves','أنصاف'],['Quarters','أرباع'],['Sixths','أسداس'],['Eighths','أثمان']],
    move: function (_, i) { return i + 1; },
    draw: function (x) { return '<div class="ws-bars">' + cells(2,1) + cells(2*x,x) + '</div><b>1/2 = ' + x + '/' + 2*x + '</b>'; },
    read: function (x) { return pair(x + ' of ' + 2*x + ' parts shaded.', x + ' من ' + 2*x + ' أجزاء مظلّلة.'); },
    solved: function (x) { return x === 3; },
    why: ['Every piece is smaller. The shaded edge stays in the same place because you split both halves equally.', 'صار كل جزء أصغر. بقي حدّ التظليل مكانه لأنك قسّمت النصفين بالتساوي.'],
    next: ['Draw two thirds. Split each third in two. What fraction do you see now?', 'ارسم ثلثين. اقسم كل ثلث إلى جزأين. ما الكسر الذي تراه الآن؟']
  });
  function tiles(cols, area) {
    return {
      title: area ? ['Tile the floor', 'بلّط الأرضية'] : ['Build equal rows', 'كوّن صفوفًا متساوية'],
      ask: ['Each row has ' + cols + ' tiles. How many rows will cover ' + cols*3 + ' squares?', 'في كل صف ' + cols + ' بلاطات. كم صفًا يغطّي ' + cols*3 + ' مربعًا؟'],
      start: 1, choices: [['− Row','احذف صفًا'],['+ Row','أضف صفًا']],
      move: function (x, i) { return Math.max(1,Math.min(5,x+(i?1:-1))); },
      draw: function (x) { return '<div class="ws-tiles" style="width:min(100%,' + cols*23 + 'px)">' + row(x, function () { return cells(cols,cols); }) + '</div><b>' + x + ' × ' + cols + ' = ' + x*cols + '</b>'; },
      read: function (x) { return pair(x + (x === 1 ? ' row, ' : ' rows, ') + x*cols + ' tiles.', 'عدد الصفوف ' + x + '، وعدد البلاطات ' + x*cols + '.'); },
      solved: function (x) { return x === 3; },
      why: area ? ['Count the squares inside for area. Trace the outside edge for perimeter.', 'عدّ المربعات بالداخل للمساحة. تتبّع الحافة الخارجية للمحيط.'] : ['One more row adds a whole group each time.', 'كل صف جديد يضيف مجموعة كاملة.'],
      next: ['Turn the floor a quarter turn. How many rows are there now? Did you add a tile?', 'أدر الأرضية ربع دورة. كم صفًا لديك الآن؟ هل أضفت بلاطة؟']
    };
  }
  add('m4.area m.area2', tiles(4,true));
  [2,3,4,5,6,7,8,9,10,11,12].forEach(function (n) { add((n===2 || n===5 || n===10?'m3.t':'m4.t')+n,tiles(n,false)); });
  add('m6.alg m6.alg2', {
    title: ['Keep the balance', 'حافظ على التوازن'],
    ask: ['Two identical boxes and two counters balance ten. Remove two counters from each side, then halve both sides.', 'صندوقان متماثلان وقرصان تعادل عشرة أقراص. اطرح قرصين من الجانبين، ثم نصّف كل جانب.'],
    start: 0, choices: [['Both − 2','اطرح ٢'],['Both ÷ 2','اقسم على ٢'],['Reset','أعد']],
    move: function (x,i) { return i === 2 ? 0 : x === i ? x+1 : x; },
    draw: function (x) {
      return '<div class="ws-scale"><div>' + (x===2?'▣':x===1?'▣ ▣':'▣ ▣ ••') + '</div><div>' + row([10,8,4][x],function () { return '•'; }) + '</div></div><b>' + ['2x + 2 = 10','2x = 8','x = 4'][x] + '</b>';
    },
    read: function (x) { return [pair('Two boxes plus two equal ten.','صندوقان وقرصان تعادل عشرة.'),pair('Two boxes equal eight.','صندوقان يعادلان ثمانية.'),pair('One box equals four.','صندوق واحد يعادل أربعة.')][x]; },
    solved: function (x) { return x === 2; },
    why: ['Both sides changed equally. Put four in each box to check the starting balance.', 'تغيّر الجانبان بالتساوي. ضع أربعة في كل صندوق للتحقق من التوازن الأول.'],
    next: ['What if the original total were fourteen? Check by putting your answer back.', 'ماذا لو كان المجموع الأصلي أربعة عشر؟ تحقّق بالتعويض.']
  });
  add('s4.circuit s.circuit en4.circuit x10p.circ', {
    title: ['Trace the circuit', 'تتبّع الدائرة'],
    ask: ['Can one closed switch light the lamp? Try each switch, then both.', 'هل يكفي إغلاق مفتاح واحد لإضاءة المصباح؟ جرّب كل مفتاح ثم كليهما.'],
    start: 0, choices: [['Switch A','المفتاح A'],['Switch B','المفتاح B']],
    move: function (x,i) { return x ^ (1<<i); },
    draw: function (x) {
      var on = x===3;
      return svg('<g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M142 98H35V39H72M110 39H190M228 39H265V98H158M142 78V115M158 87V108"/>' +
        row(2,function (i) { return '<g transform="translate(' + (72+118*i) + ',39)"><circle r="3"/><path d="M0 0L38 ' + (x & (1<<i)?0:-24) + '"/><circle cx="38" r="3"/><text x="16" y="23" fill="currentColor" stroke="none">' + 'AB'[i] + '</text></g>'; }) +
        '<circle cx="150" cy="39" r="21" fill="' + (on?'#ffcf57':'var(--s1)') + '"/><path d="M136 25l28 28m-28 0 28-28" stroke="' + (on?'#784306':'currentColor') + '"/></g>');
    },
    read: function (x) { return [pair('Both open. Lamp off.','كلاهما مفتوح. المصباح مطفأ.'),pair('B is open. Lamp off.','المفتاح B مفتوح. المصباح مطفأ.'),pair('A is open. Lamp off.','المفتاح A مفتوح. المصباح مطفأ.'),pair('Both closed. Lamp on.','كلاهما مغلق. المصباح مضيء.')][x]; },
    solved: function (x) { return x === 3; },
    why: ['There is only one path. A gap anywhere breaks the loop.', 'هنا مسار واحد. أي فجوة فيه تقطع الدائرة.'],
    next: ['Sketch a second path around A. Which switch could still turn the lamp off?', 'ارسم مسارًا ثانيًا يتجاوز A. أي مفتاح يستطيع الآن إطفاء المصباح؟']
  });
  add('k10.recur k11b.stack y12k.recur', {
    title: ['Walk the call stack', 'تتبّع مكدّس الاستدعاءات'],
    ask: ['sum(n) adds n to sum(n − 1). Stop at sum(0) = 0. Which call finishes first?', 'تجمع الدالة العدد مع ناتج استدعائها للعدد السابق. تتوقف عند الصفر. أي استدعاء ينتهي أولًا؟'],
    start: 0, choices: [['← Back','السابق'],['Step →','خطوة'],['Restart','أعد']],
    move: function (x,i) { return i===2?0:Math.min(6,Math.max(0,x+(i?1:-1))); },
    draw: function (x) {
      var depth = Math.min(x,6-x), n=3-depth;
      return '<div class="ws-stack">' + row(depth+1,function (i) { return '<div style="margin-left:' + 10*i + 'px">sum(' + (3-i) + ') = ' + (i<depth ? (3-i) + ' + …' : x<3?n + ' + sum(' + (n-1) + ')':n*(n+1)/2) + '</div>'; }) + '</div>';
    },
    read: function (x) { return x<3 ? pair('Calling sum(' + (2-x) + ') next.', 'الاستدعاء التالي للعدد ' + (2-x) + '.') : x===3 ? pair('Base case. Return zero.', 'حالة التوقف. أعد صفرًا.') : pair('Return ' + [1,3,6][x-4] + '.', 'أعد ' + [1,3,6][x-4] + '.'); },
    solved: function (x) { return x===6; },
    why: ['The last call finishes first. Each waiting call adds its own number as the answer travels back.', 'آخر استدعاء ينتهي أولًا. يضيف كل استدعاء معلّق عدده عند عودة الناتج.'],
    next: ['Trace sum(4) on paper. What would happen if each call used n + 1 instead?', 'تتبّع المجموع حتى ٤ على الورق. ماذا لو زاد العدد واحدًا في كل استدعاء؟']
  });
  add('m10.grad d11.diffbasic m12.diff m12.diffuse', {
    title: ['Zoom in on a slope', 'اقترب من الميل'],
    ask: ['On y = x², keep one point at x = 2. As the other point moves closer, what slope do you expect?', 'على منحنى مربع العدد ثبّت نقطة عند ٢. ما الميل المتوقّع مع اقتراب النقطة الأخرى؟'],
    start: 0, choices: ['1','0.5','0.1','0.01'].map(function (h) { return pair('h = '+h,'h = '+h); }),
    move: function (_,i) { return i; },
    draw: function (x) {
      var h = [1,.5,.1,.01][x], a=2+h;
      function point(u,v) { return (32+70*u) + ' ' + (108-v*10); }
      return svg('<g fill="none" stroke-width="2"><path stroke="currentColor" opacity=".4" d="M32 4V108H280"/><path stroke="var(--accent)" stroke-width="3" d="M32 108 Q144 108 256 5.6"/><path stroke="currentColor" stroke-dasharray="4 3" d="M172 68H' + (32+70*a) + 'V' + (108-10*a*a) + '"/><path stroke="var(--gold2)" stroke-width="3" d="M' + point(1.4,4-.6*(4+h)) + ' L' + point(3.2,4+1.2*(4+h)) + '"/></g><circle cx="172" cy="68" r="5" fill="currentColor"/><circle cx="' + (32+70*a) + '" cy="' + (108-10*a*a) + '" r="4" fill="var(--gold2)"/>') +
        '<b>Δy / Δx = ' + +(h*(4+h)).toFixed(4) + ' / ' + h + '</b>';
    },
    read: function (x) { var m = [5,4.5,4.1,4.01][x]; return pair('Slope between the points = ' + m, 'ميل القاطع = ' + m); },
    solved: function (x) { return x===3; },
    why: ['The slope is ((2 + h)² − 4) / h = 4 + h for h ≠ 0. It approaches 4. We never divide by zero.', 'ميل القاطع يساوي ٤ زائد مقدار الخطوة ما دامت غير صفرية. يقترب الميل من ٤ دون قسمة على صفر.'],
    next: ['Move the fixed point to x = 3 on paper. What does the slope approach now?', 'ثبّت النقطة عند ٣ على الورق. إلى أي قيمة يقترب الميل؟']
  });
  add('a.l2 a.old1', {
    title: ['Read the dots', 'اقرأ النقاط'],
    ask: ['Keep the letter shape. Which dots turn ب into ث?', 'حافظ على شكل الحرف. أيّ نقاط تحوّل ب إلى ث؟'],
    start: 0, choices: [['One below','واحدة تحت'],['Two above','اثنتان فوق'],['Three above','ثلاث فوق']],
    move: function (_,i) { return i; },
    draw: function (x) { return '<span class="ws-letter" lang="ar" dir="rtl">' + 'بتث'[x] + '</span>'; },
    read: function (x) { return [pair('Bāʾ','باء'),pair('Tāʾ','تاء'),pair('Thāʾ','ثاء')][x]; },
    solved: function (x) { return x===2; },
    why: ['The curve stayed the same. The dots told you which letter to read.', 'بقي جسم الحرف كما هو. دلّتك النقاط على الحرف.'],
    next: ['Draw the curve. Ask someone to add dots. Name their letter.', 'ارسم جسم الحرف. اطلب من أحد أن يضيف النقاط ثم سمّ الحرف.']
  });
  function blend(parts, transfer) {
    return {
      title: ['Slide the sounds together', 'صِل الأصوات'],
      ask: ['Say the sounds slowly. Slide them together, then read the word in one go.', 'انطق الأصوات ببطء، ثم صِلها واقرأ الكلمة دفعة واحدة.'],
      start: 0, choices: [['Apart','افصل'],['Join two','صِل صوتين'],['Read it','اقرأ']],
      move: function (_,i) { return i; },
      draw: function (x) { return '<div class="ws-word" lang="en">' + [parts.slice(0,x+1).join('')].concat(parts.slice(x+1)).map(function (p) { return '<span>' + p + '</span>'; }).join('') + '</div>'; },
      read: function (x) { return x===2 ? pair('One word.','كلمة واحدة.') : pair('Follow from left to right.', 'تتبّع من اليسار إلى اليمين.'); },
      solved: function (x) { return x===2; },
      why: ['Listen as a grown-up blends it once. Try again without a pause.', 'استمع إلى الكبير وهو يصل الأصوات مرة، ثم جرّب دون توقّف.'],
      next: ['Now read ' + transfer + '. Which sound changed?', 'اقرأ الآن ' + transfer + '. أيّ صوت تغيّر؟']
    };
  }
  [['s a t','sit'],['m a p','mat'],['r u n','sun'],['f i n','fit'],['sh i p','shop'],['r ai n','pain']].forEach(function (set,i) { add('e.p' + (i+1) + '.b',blend(set[0].split(' '),set[1])); });
  add('w2.dir', {
    title: ['Turn the compass', 'حرّك البوصلة'],
    ask: ['Face north. Turn a quarter turn to your right. Which way do you face?', 'واجه الشمال. استدر ربع دورة إلى يمينك. إلى أين تتجه؟'],
    start: 0, choices: [['↶ Left','يسارًا'],['Right ↷','يمينًا']],
    move: function (x,i) { return (x+(i?1:3))%4; },
    draw: function (x) { return svg('<circle cx="150" cy="59" r="39" stroke="currentColor" fill="none"/><g fill="currentColor" text-anchor="middle" font-size="14"><text x="150" y="14">N</text><text x="202" y="64">E</text><text x="150" y="114">S</text><text x="98" y="64">W</text></g><path transform="rotate(' + 90*x + ' 150 59)" d="M150 24l12 52-12-8-12 8Z" fill="var(--accent)"/>'); },
    read: function (x) { return [pair('North','الشمال'),pair('East','الشرق'),pair('South','الجنوب'),pair('West','الغرب')][x]; },
    solved: function (x) { return x===1; },
    why: ['The map stayed still. You turned from north towards east.', 'بقيت الخريطة ثابتة. استدرت من الشمال نحو الشرق.'],
    next: ['Start facing south and turn right. Which way is that?', 'ابدأ من الجنوب واستدر يمينًا. ما الاتجاه الآن؟']
  });
  add('fm13.prob y14m.bayes ai13.prob', {
    title: ['Which group counts?', 'أيّ مجموعة نعدّ؟'],
    ask: ['A sorter flagged 10 of 20 tiles. Four flagged tiles have a chip. If you pick from the flagged set, which tiles belong in the denominator?',
      'أشارت آلة الفرز إلى ١٠ بلاطات من ٢٠. أربع من العشر مكسورة. إذا اخترت من العشر، فأي بلاطات تضع في المقام؟'],
    start: 0, choices: [['All tiles','الكل'],['Flagged','المحدّدة'],['Chipped only','المكسورة فقط']],
    move: function (_,i) { return i; },
    draw: function (x) {
      return '<div class="ws-sample">' + row(20,function (i) {
        return '<i class="' + (i<4?'chip ':i<10?'flag ':'') + (i>=[20,10,4][x]?'outside':'') + '">' + (i<4?'×':i<10?'·':'') + '</i>';
      }) + '</div><b>4 / ' + [20,10,4][x] + '</b>';
    },
    read: function (x) { return [pair('20 tiles include 10 you cannot pick.', 'بين العشرين عشر لا يمكنك اختيارها.'),pair('4 of the 10 flagged tiles are chipped.', 'أربع من العشر المحدّدة مكسورة.'),pair('You left out six good tiles that were also flagged.', 'استبعدت ست بلاطات سليمة أشارت إليها الآلة أيضًا.')][x]; },
    solved: function (x) { return x===1; },
    why: ['The condition sets the group. Include every flagged tile, even a false alarm. Four out of ten gives 40%.', 'الشرط يحدّد المجموعة. عُدّ كل بلاطة محدّدة حتى إن كانت سليمة. أربع من عشر تساوي ٤٠٪.'],
    next: ['Two more good tiles get flagged. What changes in the fraction?', 'أشارت الآلة إلى بلاطتين سليمتين إضافيتين. ما الذي يتغيّر في الكسر؟']
  });
  add('k8.binary y11k.bin', {
    title: ['Flip the bits', 'غيّر الخانات'],
    ask: ['Make 13. Each switch adds its place value when it is on.', 'كوّن العدد ١٣. يضيف كل مفتاح قيمة خانته عند تشغيله.'],
    start: 0, choices: ['8','4','2','1'].map(function (n) { return pair(n,n); }),
    move: function (x,i) { return x ^ (8>>i); },
    draw: function (x) { return '<div class="ws-word">' + row(4,function (i) { return '<span>' + (x & (8>>i)?1:0) + '</span>'; }) + '</div>'; },
    read: function (x) { var sum = [8,4,2,1].filter(function (n) { return x & n; }).join(' + ') || '0'; return pair(sum + ' = ' + x,sum + ' = ' + x); },
    solved: function (x) { return x===13; },
    why: ['The second bit from the right is off. The other three give 8 + 4 + 1.', 'الخانة الثانية من اليمين مطفأة. مجموع الباقي ٨ + ٤ + ١.'],
    next: ['Write 12 in four bits. Which single switch needs to change?', 'اكتب ١٢ بأربع خانات. أيّ مفتاح واحد يجب تغييره؟']
  });
  add('l8.time', {
    title: ['Plan a study hour', 'خطّط لساعة دراسة'],
    ask: ['Keep 10 minutes for a break. Fit two 20-minute tasks and one 10-minute review into an hour.', 'اترك ١٠ دقائق للراحة. رتّب مهمتين كل منهما ٢٠ دقيقة ومراجعة من ١٠ دقائق في ساعة.'],
    start: 0, choices: [['Task','مهمة'],['Review','مراجعة'],['Reset','أعد']],
    move: function (x,i) { return i===2?0:Math.min(2,Math.floor(x/10)+(i?0:1))*10+Math.min(1,x%10+(i?1:0)); },
    draw: function (x) { return cells(6,1+2*Math.floor(x/10)+x%10) + '<b>' + (10+20*Math.floor(x/10)+10*(x%10)) + ' / 60 min</b>'; },
    read: function (x) { var a=Math.floor(x/10), b=x%10; return pair('Tasks ' + a + ' · Review ' + b + ' · Break 10 min','المهام ' + a + ' · المراجعة ' + b + ' · الراحة ١٠ دقائق'); },
    solved: function (x) { return x===21; },
    why: ['You set aside the break first. The remaining 50 minutes were yours to budget.', 'حجزت وقت الراحة أولًا. بقيت لديك ٥٠ دقيقة لتوزيعها.'],
    next: ['Suppose one task takes 30 minutes. What would you move to another time?', 'لو استغرقت مهمة ٣٠ دقيقة، ماذا تؤجّل لوقت آخر؟']
  });

  function dial(h) {
    function hand(v,length,stroke) { return '<path d="M45 45v-'+length+'" transform="rotate('+v+' 45 45)" stroke="currentColor" stroke-linecap="round" stroke-width="'+stroke+'"/>'; }
    return '<svg viewBox="0 0 90 90"><circle cx="45" cy="45" r="41" stroke="currentColor" fill="none"/>'+
      row(12,function(i){return '<path d="M45 8v5" transform="rotate('+30*i+' 45 45)" stroke="currentColor" stroke-width="2"/>';})+
      hand(h*30,21,5)+hand(0,30,2)+'</svg>';
  }
  add('w4.zones',{
    title:['Two cities, one moment','مدينتان ولحظة واحدة'], ask:['It is 22:00 here. Set a clock three hours ahead. What happens to the day?','الساعة هنا ٢٢:٠٠. اضبط الساعة الأخرى لتسبقها بثلاث ساعات. ماذا يحدث لليوم؟'],
    start:0, choices:[['−1 hour','أنقص ساعة'],['+1 hour','أضف ساعة'],['Reset','أعد']],
    move:function(x,i){return i===2?0:Math.max(-3,Math.min(5,x+(i?1:-1)));},
    draw:function(x){return '<div class="ws-zones">'+dial(22)+dial(22+x)+'<b>22:00</b><b>'+('0'+((22+x)%24)).slice(-2)+':00</b></div>';},
    read:function(x){var h=(22+x)%24;return [h+':00, '+(x>=2?'tomorrow':'today'),A.num(h)+':٠٠، '+(x>=2?'غدًا':'اليوم')];},
    solved:function(x){return x===3;},why:['After two hours it is midnight. The third hour takes you to 01:00 on the next day.','بعد ساعتين يحلّ منتصف الليل. وبعد الثالثة تصبح الساعة الواحدة من اليوم التالي.'],
    next:['It is 01:00 on Friday. What day and time is it four hours behind?','الساعة الواحدة صباح الجمعة. ما اليوم والوقت في مكان يتأخر أربع ساعات؟']
  });
  add('s6.particles',{
    title:['Follow one particle','راقب جسيمًا'],ask:['Make a liquid. Keep the particles close but let them move past each other.','كوّن سائلًا. أبقِ الجسيمات متقاربة واسمح لها بالانزلاق حول بعضها.'],
    start:0,choices:[['Cool','برّد'],['Heat','سخّن']],
    move:function(x,i){return Math.max(0,Math.min(2,x+(i?1:-1)));},
    draw:function(x){return '<svg viewBox="0 0 260 110"><rect x="7" y="4" width="246" height="102" rx="8" stroke="currentColor" fill="none"/>'+
      row(24,function(i){
        var a=i%8,b=Math.floor(i/8),cx=x===0?63+a*19:x===1?29+a*28+(b%2)*11:22+a*30+(i*7%12), cy=x===2?15+b*33+(i*13%12):93-b*19-(x===1?i*7%6:0);
        return '<circle class="ws-part state-'+x+'" style="animation-delay:-'+(i*.11)+'s" cx="'+cx+'" cy="'+cy+'" r="7" fill="'+(i===10?'#e28c30':'currentColor')+'"/>';
      })+'</svg>';},
    read:function(x){return [['Solid · vibrating in place','صلب · اهتزاز في المكان'],['Liquid · sliding past each other','سائل · انزلاق حول بعضها'],['Gas · moving freely, far apart','غاز · حركة حرّة ومتباعدة']][x];},
    solved:function(x){return x===1;}, why:['Melting changes how the particles move. All 24 are still here.','يغيّر الانصهار حركة الجسيمات. ما زالت الجسيمات الأربعة والعشرون هنا.'],
    next:['Heat it again. How do you know the gas has stayed in this closed box?','سخّن مجددًا. كيف تعرف أن الغاز بقي في هذا الصندوق المغلق؟']
  });
  add('w5.sources w6.news',{
    title:['Trace the report','تتبّع الخبر'],ask:['A and B are reports of a race. Both quote the same spectator. Add a report from a second witness.','تقريران عن سباق ينقلان عن المتفرّج نفسه. أضف تقريرًا من شاهد ثانٍ.'],
    start:0,choices:[['Copy B','انسخ ب'],['Ask the timekeeper','اسأل ضابط الوقت'],['Reset','أعد']],
    move:function(_,i){return [1,2,0][i];},
    draw:function(x){return '<svg viewBox="0 0 260 108"><g stroke="currentColor" fill="none" stroke-width="2"><path d="M45 81L89 22 132 81'+(x===1?'M89 22L215 81':x===2?'M215 22V81':'')+'"/><circle cx="89" cy="14" r="8"/>'+(x===2?'<circle cx="215" cy="14" r="8"/>':'')+'</g>'+
      row(x?3:2,function(i){return '<text x="'+[45,132,215][i]+'" y="103" text-anchor="middle" fill="currentColor">'+(A.ar()?'أبج':'ABC')[i]+'</text>';})+'</svg>';},
    read:function(x){return [['Two reports, one witness','تقريران وشاهد واحد'],['Three reports, still one witness','ثلاثة تقارير وشاهد واحد'],['Three reports, two witnesses','ثلاثة تقارير وشاهدان']][x];},
    solved:function(x){return x===2;},why:['The timekeeper saw the finish independently. Copies of a single account still share one source.','شاهد ضابط الوقت النهاية بنفسه. أمّا نسخ الرواية الواحدة فمصدرها واحد.'],
    next:['The two witnesses disagree. What record of the race could you check?','اختلف الشاهدان. ما السجلّ الذي يمكن مراجعته؟']
  });
  add('dy6.promise',{
    title:['Keep a promise','الوفاء بالوعد'], ask:['You promised to return a book by Friday. You leave on Thursday morning. Plan a handover before you go.','وعدت بإرجاع كتاب بحلول الجمعة وستسافر صباح الخميس. خطّط لتسليمه قبل سفرك.'],
    start:2,choices:[['Wednesday','الأربعاء'],['Thursday evening','مساء الخميس'],['Friday','الجمعة']],
    move:function(_,i){return i;},draw:function(x){return '<div class="ws-days" dir="auto">'+row(3,function(i){return '<span class="'+(i===x?'chosen':'')+'">'+A.icon(i===x?'book':'clock',24)+text([['Wed','أربعاء'],['Thu','خميس'],['Fri','جمعة']][i])+'</span>';})+'</div>';},
    read:function(x){return x?['You are already away. Try an earlier time.','أنت مسافر حينها. جرّب وقتًا أبكر.']:['You can return it before you travel.','تستطيع إرجاعه قبل السفر.'];},
    solved:function(x){return x===0;}, why:['Planning early gives you time to check that your friend can meet you.','يتيح لك التخطيط المبكر التأكد من أن صديقك يستطيع لقاءك.'],
    next:['What would you say if Wednesday did not suit your friend?','ماذا تقول لو لم يناسب صديقك يوم الأربعاء؟']
  });

  function board(spec) {
    return '<section class="ws" aria-label="' + text(spec.title) + '"><h3>' + text(spec.title) + '</h3><p>' + text(spec.ask) + '</p>' +
      '<div class="ws-figure" aria-hidden="true" dir="ltr"></div><div class="ws-options"' + (spec===topics['k8.binary']?' dir="ltr"':'')  + '>' +
      spec.choices.map(function (label,i) { return '<button type="button" data-move="' + i + '"><bdi>' + text(label) + '</bdi></button>'; }).join('') +
      '</div><div class="ws-response" role="status" aria-atomic="true"></div></section>';
  }
  function bind(root,spec) {
    var x = spec.start, el = root.querySelector('.ws'), keys = Array.from(el.querySelectorAll('[data-move]'));
    function paint() {
      el.querySelector('.ws-figure').innerHTML = spec.draw(x);
      keys.forEach(function (btn,i) {
        btn.setAttribute('aria-disabled', String(spec.move(x,i)===x));
      });
      var done = spec.solved(x), status = el.querySelector('.ws-response');
      status.classList.toggle('solved',done);
      status.innerHTML = '<strong><bdi>' + text(spec.read(x)) + '</bdi></strong>' +
        (done ? '<p>' + text(spec.why) + '</p><p><b>' + text(['Your turn','دورك']) + '</b> · ' + text(spec.next) + '</p>' : '');
    }
    keys.forEach(function (btn,i) { btn.onclick = function () {
      var y=spec.move(x,i); if (y===x) return;
      x=y; paint();
      if (spec.solved(x)) {
        if (window.Fx) Fx.tap();
        var note = el.querySelector('.ws-response');
        if (note.scrollIntoView) note.scrollIntoView({block:'nearest',behavior:'instant'});
      }
    }; });
    paint();
  }
  Workshop.link = function (id) {
    var spec = find(id);
    return spec ? '<button type="button" class="ws-open" data-a="ws-open" data-id="' + esc(id) + '">' + A.icon('path',21) + text(spec.title) + A.icon('next',17) + '</button>' : '';
  };
  A.acts['ws-open'] = function (button) {
    var spec=find(button.dataset.id);
    if (spec) A.sheet(L(spec.title),board(spec),function (sh) { bind(sh,spec); },{stack:true});
  };
  Workshop.offer = function (run, inner) {
    var s=run.step, id=run.o.skill, spec=find(id);
    if (run.st===0 || run.o.exam || s.noHelp || run.o.mode!=='lesson' || (s.ph!=='meet' && s.ph!=='try')) return;
    // Let prediction, writing, simulations and speech keep their own input surfaces.
    var first = run.o.steps.find(function (step) { return (step.ph==='meet' || step.ph==='try') && !/^(sim|predict|work|look|scene)$/.test(step.k); })
      // A lesson that teaches with one moving picture and then asks: the bench belongs under that picture.
      || run.o.steps.find(function (step) { return step.k==='scene' && step.ph==='meet'; });
    if (s!==first) return;
    Studio.lesson(run,inner);
    // One way out of a picture is enough.
    if (!spec || (s.k==='scene' && inner.querySelector('.studio-open'))) return;
    var card=inner.querySelector('.tch');
    if (card) {
      var room = C.rooms[C.skill(id).room];
      var label = document.createElement('div'); label.className='ws-subject';
      label.innerHTML = A.art(room.art,38) + '<span>' + text(room.name) + '</span>';
      card.prepend(label);
      var deco=card.querySelector('.tch-art'); if (deco) deco.remove();
      card.insertAdjacentHTML('beforeend',board(spec));
      card.classList.add('with-model');
      bind(card,spec);
    } else {
      inner.insertAdjacentHTML('beforeend',Workshop.link(id));
    }
  };

  // Keep the source intact, including punctuation, English in an Arabic UI
  // and vocalisation. A reader can isolate a sentence or restore the full text.
  Workshop.read = function (c) {
    var s=c.step, original=s.speak, lines;
    var ar=s.lang==='ar';
    if (typeof Intl!=='undefined' && Intl.Segmenter) {
      lines=Array.from(new Intl.Segmenter(ar?'ar':'en',{granularity:'sentence'}).segment(original),
        function (part) { return part.segment; });
    } else lines=original.split(/([.!?؟]+\s+)/).reduce(function (a,part,i) {
      if (i%2) a[a.length-1]+=part; else if (part) a.push(part);
      return a;
    },[]);
    var at=-1, el=c.el;
    el.innerHTML='<article class="reader-page"><div class="reader-nav">' +
      '<button type="button" class="btn sec reader-mode"></button><span aria-live="polite"></span>' +
      '<button type="button" class="btn sec reader-prev" aria-label="' + text(['Previous sentence','الجملة السابقة']) + '">' + A.icon('back',20) + '</button>' +
      '<button type="button" class="btn sec reader-next" aria-label="' + text(['Next sentence','الجملة التالية']) + '">' + A.icon('next',20) + '</button></div>' +
      '<div class="passage" tabindex="0" aria-live="polite" ' + (ar?'lang="ar" dir="rtl"':'lang="en" dir="ltr"') + '></div>' +
      '<p>' + text(c.stage===1 ? ['Point to each word. What happened first?', 'أشِر إلى كل كلمة. ماذا حدث أولًا؟'] : ['Which words support your answer? Point to them, then explain in your own words.', 'ما الكلمات التي تدعم إجابتك؟ أشر إليها ثم اشرح بأسلوبك.']) + '</p></article>';
    var passage=el.querySelector('.passage'), toggle=el.querySelector('.reader-mode');
    var prev=el.querySelector('.reader-prev'), next=el.querySelector('.reader-next');
    c.reading = function () { return at<0 ? original : lines[at]; };
    function showLine(i) {
      if (at!==i) Voice.stop();
      at=i; passage.textContent=i<0?original:lines[i]; passage.scrollTop=0;
      toggle.textContent=L(i<0?['One sentence','جملة واحدة']:['Full text','النص كاملًا']);
      el.querySelector('.reader-nav span').textContent=i<0?'':A.num(i+1)+' / '+A.num(lines.length);
      prev.hidden=next.hidden=i<0;
      prev.setAttribute('aria-disabled',String(i<=0));
      next.setAttribute('aria-disabled',String(i>=lines.length-1));
    }
    toggle.onclick=function () { showLine(at<0?0:-1); };
    prev.onclick=function () { if (at>0) showLine(at-1); };
    next.onclick=function () { if (at<lines.length-1) showLine(at+1); };
    if (lines.length<2) el.querySelector('.reader-nav').hidden=true;
    showLine(c.stage===1 && lines.length>1 ? 0 : -1); c.done();
  };

  // Adult rehearsal uses curriculum text and the selected learner's evidence.
  // No Player.start, temporary profile switches or synthetic evidence.
  var prompts = {
    math: [['Draw one small case. Ask what each number stands for.', 'ارسم حالة بسيطة. اسأل عمّا يمثله كل عدد.'],['Change one value. Ask for an estimate and a way to check it.', 'غيّر قيمة واحدة. اطلب تقديرًا وطريقة للتحقّق.']],
    english: [['Read one example aloud. Pause before the important sound or word.', 'اقرأ مثالًا بصوت مسموع. توقّف قبل الصوت أو الكلمة المهمة.'],['Give a new word or sentence. Ask what helped them read or write it.', 'أعط كلمة أو جملة جديدة. اسأل عمّا ساعدهم على قراءتها أو كتابتها.']],
    arabic: [['Read slowly from right to left. Point to the part that changes the sound or meaning.', 'اقرأ ببطء من اليمين إلى اليسار. أشِر إلى ما يغيّر الصوت أو المعنى.'],['Find the same feature in a different line. Let the learner read it first.', 'ابحث عن الظاهرة نفسها في سطر آخر. دع المتعلّم يقرأ أولًا.']],
    science: [['Ask for a prediction. Vary one thing and keep the rest fixed.', 'اطلب توقّعًا. غيّر عاملًا واحدًا وثبّت الباقي.'],['Ask which observation could change their explanation.', 'اسأل عن الملاحظة التي قد تغيّر تفسيرهم.']],
    engineering: [['Sketch a design. Ask where it might fail before changing anything.', 'ارسم تصميمًا. اسأل أين يمكن أن يفشل قبل تغيير أي شيء.'],['Change a constraint. Ask for one revision and how to test it.', 'غيّر قيدًا واحدًا. اطلب تعديلًا وطريقة لاختباره.']],
    computing: [['Trace a tiny input on paper. Pause after each step to name what changed.', 'تتبّع مدخلًا بسيطًا على الورق. حدّد ما تغيّر في كل خطوة.'],['Try a boundary case. Ask for the output before running it.', 'جرّب حالة حدّية. اطلب الناتج قبل التنفيذ.']],
    world: [['Locate the place or event on a map or timeline. Ask what the source shows.', 'حدّد المكان أو الحدث على خريطة أو خط زمني. اسأل عمّا يُظهره المصدر.'],['Compare a second example. Ask for one difference and its evidence.', 'قارن بمثال ثانٍ. اطلب فرقًا واحدًا ودليله.']],
    life: [['Act out a familiar decision. Think aloud about one consequence.', 'مثّل قرارًا مألوفًا. فكّر بصوت مسموع في نتيجة واحدة.'],['Switch roles. Ask what they will do first and why.', 'تبادلا الأدوار. اسأل ماذا سيفعلون أولًا ولماذا.']],
    think: [['Show two examples. Let the learner propose the rule before naming it.', 'اعرض مثالين. دع المتعلّم يقترح القاعدة قبل تسميتها.'],['Ask for an example that does not fit, and why.', 'اطلب مثالًا يخالف القاعدة وسبب ذلك.']],
    deen: [['Read the supplied text together. Keep its exact words separate from your explanation.', 'اقرآ النص معًا. ميّز ألفاظ النص عن شرحك.'],['Ask them to recall the lesson and identify a familiar situation where it applies. Check uncertain points with a qualified teacher.', 'اطلب تذكّر الدرس وموقف مألوف ينطبق عليه. راجع ما أشكل مع معلّم مؤهّل.']]
  };
  function part(title, body) { return '<div><h3>' + text(title) + '</h3><p>' + esc(body) + '</p></div>'; }
  Workshop.guide = function (pid,id) {
    if (!A.grownOpen() || !A.profile(pid)) return;
    var sk=C.skill(id); if (!sk || !prompts[sk.room]) return;
    var set=prompts[sk.room], activity=Casework.get(id), spec=find(id), p=A.profile(pid), stage=A.stage(p);
    var concept=Workshop.foundation(sk);
    var pre=concept ? [concept] : (sk.needs || []).map(C.skill).filter(Boolean);
    var gap=pre.find(function (s) { return !M.met(s.id,pid); });
    var focus=gap || pre[pre.length-1];
    var start=focus && !sk.older ? L(gap ? ['Check this first together','تحقّقا من هذه المهارة أولًا'] : ['Ask for an example from memory','اطلب مثالًا من الذاكرة']) + ' · ' + L(focus.title) :
      L(['Ask what they already notice. Wait before offering a clue.', 'اسأل عمّا يلاحظونه. انتظر قبل تقديم تلميح.']);
    var pages = typeof sk.meet==='function' && sk.teach ? sk.meet(A.rng(1)) : sk.meet;
    var reading=Array.isArray(pages) && pages.find(function (s) { return s && typeof s.html==='string' && s.html.indexOf('class="passage"')>=0; });
    if (reading) set=[['Read the first sentence together. Ask which detail supports a claim and which part is an inference.', 'اقرآ الجملة الأولى معًا. اسأل عن التفصيل الذي يدعم الرأي وما يستنتجه القارئ.'],['Ask for a summary without the passage. Reopen it and find evidence for one point.', 'اطلب ملخّصًا من الذاكرة. افتح النص وابحث عن دليل لنقطة واحدة.']];
    var example = Array.isArray(pages) && pages.find(function (s) { return s && s.k==='say' && s.p && L(s.p).length<320; });
    var check = stage<2 ? ['Let them point, say it or show you with objects. Stop if they tire.', 'دعهم يشيرون أو ينطقون أو يعرضونها بأشياء حقيقية. توقّف عند التعب.'] :
      stage===2 ? ['Ask them to draw the tricky step. If they copy, hide the example and change one detail.', 'اطلب رسم الخطوة الصعبة. عند التقليد أخفِ المثال وغيّر تفصيلًا واحدًا.'] :
      ['Ask them to defend one step. If stuck, model just that step, then let them finish.', 'اطلب تبرير خطوة واحدة. إن تعثّروا اعرض تلك الخطوة فقط واترك لهم إكمال الحل.'];
    var html='<div class="teacher-guide"><small>' + esc(p.name) + ' · ' + text(C.rooms[sk.room].name) + '</small>' +
      Studio.link(id,pid) + Studio.summary(pid,id) +
      (Revisit.get(id) ? part(['New situation','موقف جديد'],L(Revisit.get(id).task)) + part(['Check together','تحقّقا معًا'],L(Revisit.get(id).adult)) : '') +
      part(['Before you start','قبل البدء'],start) +
      part(['Model it','اعرض مثالًا'],L(spec ? spec.ask : set[0])) +
      (spec ? Workshop.link(id) : reading ? '<blockquote dir="auto">' + esc(reading.speak) + '</blockquote>' : example ? '<blockquote>' + text(example.p) + '</blockquote>' : '') +
      part(['Listen for reasoning','استمع للتفسير'],(activity && activity.why ? L(activity.why)+' ' : spec ? L(spec.why)+' ' : '')+L(check)) +
      part(['Tomorrow, without hints','غدًا دون تلميحات'],L(activity ? activity.task : spec ? spec.next : set[1])) +
      '<button class="btn sec wide" data-a="bk-board" data-s="' + esc(id) + '">' + A.icon('pen', 20) + esc(L(['Teach on the board', 'اشرح على السبورة'])) + '</button>' +
      '<button type="button" class="btn sec wide" data-a="lib-sources" data-room="'+esc(sk.room)+'">'+text(['Resources for this subject','موارد هذه المادة'])+'</button>' +
      '<small>' + text(['This is only practice. It does not change their record.', 'للتدرّب فقط. لا يغيّر سجلّ التقدّم.']) + '</small></div>';
    A.sheet(L(sk.title),html,null,{stack:true});
  };
  A.acts['ws-guide'] = function (b) { Workshop.guide(b.dataset.p,b.dataset.s); };
})();
