/* Computing and engineering for ages five to eleven, written in full, and moving pictures at the front of nine mathematics lessons.
   See lesson/full.js for the shape of a lesson. */
(function () {
  'use strict';
  var F = Full.add, c = Full.choice, s = Full.sort, o = Full.order, m = Full.match;
  function two(t) { return t.split('|'); }

  /* ---------- computing ---------- */
  F('k3.steps', 'The robot does exactly what the list says.|يفعل الروبوت ما في القائمة تمامًا.', 'robot', { start: [0, 4, 0], steps: ['F', 'F', 'R', 'F'], goal: [1, 2] }, [
    'The robot waits. It does nothing until it is told.|الروبوت ينتظر. لا يفعل شيئًا حتى يُؤمر.',
    'Forward: one square.|للأمام: مربّع واحد.',
    'Forward again.|للأمام مرّة أخرى.',
    'Turn right. It turns, but stays in its square.|يمينًا. يستدير ويبقى في مربّعه.',
    'Forward, and it reaches the flag. Four steps, in the right order.|للأمام فيصل إلى العلم. أربع خطوات بالترتيب الصحيح.'], [
    o('Tell a robot how to brush its teeth.|أخبر روبوتًا كيف يفرّش أسنانه.', ['Pick up the brush|خذ الفرشاة @toothbrush', 'Put paste on it|ضع المعجون', 'Brush|فرّش @tooth', 'Rinse|اشطف @tap'], 'Change the order and you get a mess!|غيّر الترتيب فتحدث فوضى!', 4),
    c('You tell a robot: “Put on your shoes, then your socks.” What does it do?|قلت لروبوت: «البس الحذاء ثم الجورب». ماذا يفعل؟', 'Shoes first, then socks on top|الحذاء أولًا ثم الجورب فوقه', ['It knows you made a mistake|يعرف أنك أخطأت >> A robot does not guess what you meant.|الروبوت لا يخمّن قصدك.', 'It asks a friend|يسأل صديقًا >> It only follows the list.|هو يتبع القائمة فقط.'], 'It does what you said, not what you meant.|يفعل ما قلته لا ما قصدته.', 0),
    c('The robot faces up. You say: turn right, forward. Where does it go?|الروبوت متّجه إلى أعلى. قلت: يمينًا ثم للأمام. إلى أين يذهب؟', 'One square to the right|مربّعًا إلى اليمين', ['One square up|مربّعًا إلى أعلى >> It turned first.|استدار أولًا.', 'It stays where it is|يبقى مكانه >> “Turn” stays. “Forward” moves.|«يمينًا» استدارة، و«للأمام» حركة.'], 'Turn, then move.|يستدير ثم يتحرّك.', 3)]);

  F('k3.loop', 'Say it once. Do it four times.|قلها مرّة وافعلها أربع مرّات.', 'robot', { start: [0, 2, 1], steps: ['F', 'F', 'F', 'F'], goal: [4, 2], loop: 4 }, [
    'We could write “forward, forward, forward, forward”. A loop is shorter: repeat 4 times.|يمكن أن نكتب «للأمام» أربع مرّات. والتكرار أقصر: كرّر ٤ مرّات.',
    'Once round the loop: one square.|الدورة الأولى: مربّع واحد.',
    'Twice.|الثانية.',
    'Three times.|الثالثة.',
    'Four times, and it stops. The computer did the counting.|الرابعة ثم يتوقّف. الحاسوب هو الذي عدّ.'], [
    { k: 'pad', p: two('Repeat 3 times: clap, clap. How many claps?|كرّر ٣ مرّات: صفّق، صفّق. كم تصفيقة؟'), eq: '3 × 2 = ?', a: 6, ev: 'recall', stop: 0, err: 'understanding', after: two('Two claps each time round: 2, 4, 6.|تصفيقتان في كل دورة: ٢ ثم ٤ ثم ٦.') },
    s('Is it a loop, or does it happen once?|هل يتكرّر أم يحدث مرّة؟', 'Repeats|يتكرّر', ['Days of the week|أيّام الأسبوع', 'Wheels turning|دوران العجلات @gear', 'Climbing stairs|صعود الدرج @ladder'], 'Once|مرّة واحدة', ['Opening a present|فتح هديّة', 'Cracking an egg|كسر بيضة @egg'], 'Look for things you do again and again.|ابحث عمّا تفعله مرّة بعد مرّة.', 1),
    c('The robot must go 10 squares. Which list is shortest?|على الروبوت أن يتقدّم ١٠ مربّعات. أيّ قائمة أقصر؟', 'Repeat 10 times: forward|كرّر ١٠ مرّات: للأمام', ['Forward, written ten times|«للأمام» مكتوبة عشر مرّات >> It works, but look how long it is.|تنجح لكن انظر كم هي طويلة.', 'Forward, once|«للأمام» مرّة واحدة >> That moves one square only.|هذه تتقدّم مربّعًا واحدًا فقط.'], 'One line instead of ten, and easier to change.|سطر بدل عشرة، وأسهل في التغيير.', 4)]);

  F('k3.bug', 'Something goes wrong. Which step is it?|حدث خطأ. أيّ خطوة هي؟', 'robot', { start: [0, 4, 0], steps: ['F', 'F', 'R', 'F', 'F'], goal: [2, 1], wall: [[2, 2]], bad: 4 }, [
    'We want the robot to reach the flag. Run the list one step at a time.|نريد أن يصل الروبوت إلى العلم. شغّل القائمة خطوة خطوة.',
    'Forward. Good so far.|للأمام. جيّد حتى الآن.',
    'Forward. Still good.|للأمام. ما زال جيّدًا.',
    'Turn right.|يمينًا.',
    'Forward. Look ahead: a wall!|للأمام. انظر أمامه: جدار!',
    'Bump. This red step is the bug. Now we know where to fix the list.|اصطدام. هذه الخطوة الحمراء هي الخطأ. الآن نعرف أين نصلح القائمة.'], [
    o('How do you hunt a bug?|كيف تصطاد الخطأ؟', ['Run it step by step|شغّلها خطوة خطوة', 'Find where it goes wrong|جد موضع الخطأ', 'Change one thing|غيّر شيئًا واحدًا', 'Run it again|شغّلها مرّة أخرى'], 'Change only one thing, or you will not know what fixed it.|غيّر شيئًا واحدًا فقط لتعرف ما الذي أصلحها.', 5),
    c('Your list has a mistake. What does that say about you?|في قائمتك خطأ. ماذا يعني هذا عنك؟', 'You are programming|أنك تبرمج', ['You are bad at this|أنك لا تُحسن هذا >> Every programmer finds bugs every day.|كل مبرمج يجد أخطاء كل يوم.', 'You should delete it all|أن تحذف كل شيء >> Most of it works. Fix the one step.|معظمها يعمل. أصلح الخطوة وحدها.'], 'Finding mistakes calmly is most of the job.|البحث الهادئ عن الأخطاء هو معظم العمل.', 0),
    c('A cake recipe says: bake, then mix. Which step is in the wrong place?|في وصفة كعكة: اخبز ثم اخلط. أيّ خطوة في غير مكانها؟', 'Bake came too early|الخَبز جاء مبكّرًا', ['Nothing is wrong|لا خطأ >> Try to mix a cake that is already baked!|جرّب خلط كعكة مخبوزة!', 'There is too much sugar|السكّر كثير >> The recipe does not mention sugar.|لا ذكر للسكّر في الوصفة.'], 'The right steps in the wrong order are still a bug.|الخطوات الصحيحة بترتيب خاطئ خطأ أيضًا.', 4)]);

  F('k5.scratch', 'Each block is a real instruction.|كل قطعة أمر حقيقي.', 'robot', { start: [0, 3, 1], steps: ['F', 'F', 'L', 'F', 'F'], goal: [2, 1] }, [
    'In block coding you snap instructions together instead of typing them.|في البرمجة بالقطع تركّب الأوامر بدل أن تكتبها.',
    'The computer reads from the top, one block at a time.|يقرأ الحاسوب من الأعلى قطعة قطعة.',
    'It never skips a block.|ولا يتجاوز قطعة أبدًا.',
    'Turn left: it changes the way the robot faces, not where it is.|يسارًا: يغيّر اتّجاه الروبوت لا مكانه.',
    'Forward again.|للأمام مرّة أخرى.',
    'It has arrived. Scratch, from MIT, is free and works like this. Ask a parent to set it up with you.|وصل. وبرنامج «سكراتش» من معهد MIT مجّاني ويعمل هكذا. اطلب من أحد والديك أن يعدّه معك.'], [
    m('Join each block to what it does.|صِل كل قطعة بما تفعله.', [['repeat 5|كرّر ٥', 'does it five times|تنفّذه خمس مرّات'], ['if touching wall|إذا لمس الجدار', 'checks before acting|تتحقّق قبل الفعل'], ['when flag clicked|عند نقر العلم', 'starts the program|تبدأ البرنامج']], 'Repeat, choose, start: most programs are built from these.|كرّر واختر وابدأ: من هذه تُبنى معظم البرامج.', 1),
    c('A cat should move only when you press a key. Which block do you need?|تريد أن تتحرّك القطّة عند ضغط مفتاح فقط. أيّ قطعة تحتاج؟', 'when key pressed|عند ضغط المفتاح', ['repeat forever|كرّر دائمًا >> Then it moves without waiting for you.|عندئذ تتحرّك من غير أن تنتظرك.', 'wait 1 second|انتظر ثانية >> That waits for time, not for a key.|هذه تنتظر الوقت لا المفتاح.'], 'An event starts the action.|الحدث هو الذي يبدأ الفعل.', 0),
    c('The robot faces right. Blocks: turn left, forward. Where does it go?|الروبوت متّجه إلى اليمين. القطع: يسارًا ثم للأمام. إلى أين يذهب؟', 'Up one square|مربّعًا إلى أعلى', ['Down one square|مربّعًا إلى أسفل >> Stand up, face right, and turn to your left.|قف واتّجه يمينًا ثم استدر إلى يسارك.', 'Left one square|مربّعًا إلى اليسار >> It turns to its own left, not yours.|يستدير إلى يساره هو لا يسارك.'], 'Left and right belong to the robot.|اليمين واليسار يخصّان الروبوت.', 3)]);

  F('k5.ai', 'Give it more examples. Watch the line.|زده أمثلة وراقب الخط.', 'learn', 0, [
    'A computer must tell circles from squares. It has seen only 4 examples, and its line is poor.|على الحاسوب أن يفرّق بين الدوائر والمربّعات. رأى ٤ أمثلة فقط وخطّه ضعيف.',
    'With 10 examples the line gets better.|مع ١٠ أمثلة يتحسّن الخط.',
    'With 20 it divides them well. It found a pattern. No one told it the rule.|ومع ٢٠ يفصل بينها جيّدًا. وجد نمطًا ولم يخبره أحد بالقاعدة.',
    'A new shape arrives. It guesses from which side of the line it falls. It does not know what a circle is.|جاء شكل جديد. يخمّن بحسب جهته من الخط. وهو لا يعرف ما الدائرة.'], [
    c('An AI learned “dog” only from pictures of big dogs. It sees a tiny dog. What may happen?|تعلّم ذكاء اصطناعي «الكلب» من صور كلاب كبيرة فقط. ثم رأى كلبًا صغيرًا. ماذا قد يحدث؟', 'It gets it wrong|يخطئ', ['It asks the dog|يسأل الكلب >> It can only use the examples it was given.|لا يستعمل إلا الأمثلة التي أُعطيها.', 'It is always right|يصيب دائمًا >> It is only as good as its examples.|هو جيّد بقدر أمثلته.'], 'Poor examples make poor guesses.|الأمثلة الناقصة تعطي تخمينًا ناقصًا.', 0),
    s('Is this better done by a machine or by a person?|أيّهما أنسب: آلة أم إنسان؟', 'Machine|آلة', ['Sorting a million photos|فرز مليون صورة', 'Watching for spam mail|رصد البريد المزعج @letter'], 'Person|إنسان', ['Comforting a sad friend|مواساة صديق حزين', 'Deciding what is fair|الحكم بما هو عادل @scale'], 'A tool can help. It cannot care, and it does not answer for what it does.|الأداة تساعد، لكنها لا تهتمّ ولا تُسأل عمّا تفعل.', 3),
    c('An AI gives you an answer for your homework. What should you do with it?|أعطاك الذكاء الاصطناعي جوابًا لواجبك. ماذا تفعل؟', 'Check it, and learn to do it yourself|أتحقّق منه وأتعلّم أن أحلّه بنفسي', ['Copy it. Machines do not make mistakes|أنسخه، فالآلة لا تخطئ >> They make mistakes, and sound sure while they do.|بل تخطئ وتبدو واثقة وهي مخطئة.', 'Send it to everyone|أرسله إلى الجميع >> Then a mistake spreads.|عندئذ ينتشر الخطأ.'], 'If you copy, the machine has practised and you have not.|إذا نسخت تدرّبت الآلة ولم تتدرّب أنت.', 3)]);

  /* ---------- engineering ---------- */
  F('en2.tower', 'The same bricks, two towers. Which one falls?|الطوب نفسه وبرجان. أيّهما يسقط؟', 'tower', 0, [
    'Both towers have fifteen bricks. One is wide at the bottom. One is wide at the top.|في كل برج خمس عشرة طوبة. أحدهما عريض من أسفل والآخر من أعلى.',
    'The red dot is the middle of the weight. It is low in one and high in the other.|النقطة الحمراء وسط الثقل: منخفضة في أحدهما عالية في الآخر.',
    'A little push, and the top-heavy one comes down.|دفعة صغيرة فيسقط الثقيل من أعلى.'], [
    s('Hard to tip or easy to tip?|يصعب قلبه أم يسهل؟', 'Hard to tip|يصعب', ['A wide low box|صندوق عريض منخفض @box', 'A pyramid shape|شكل هرم', 'A mountain|جبل @mountain'], 'Easy to tip|يسهل', ['A pencil on its end|قلم على طرفه @pencil', 'A tall thin vase|مزهرية طويلة رفيعة'], 'Wide and low stays up.|العريض المنخفض يثبت.', 1),
    c('Your tower keeps falling. What do you change first?|يسقط برجك كل مرّة. ماذا تغيّر أولًا؟', 'Make the bottom wider|أوسّع القاعدة', ['Add more on top|أزيد من أعلى >> That makes the top heavier.|هذا يثقّل الأعلى.', 'Build it faster|أبنيه أسرع >> Speed does not make it steady.|السرعة لا تثبّته.'], 'Change one thing, then test again.|غيّر شيئًا واحدًا ثم اختبر.', 0),
    c('Why do you spread your feet when a bus moves?|لماذا تباعد بين قدميك حين تتحرّك الحافلة؟', 'It keeps me steady|يثبّتني', ['To look taller|لأبدو أطول >> Spreading your feet makes you a little shorter.|المباعدة تجعلك أقصر قليلًا.', 'To warm my two feet|لأدفئ قدميّ >> Think of the two towers.|فكّر في البرجين.'], 'You are a tower too.|أنت برج أيضًا.', 2)]);

  F('en2.bridge', 'One sheet of paper. Can it hold four coins?|ورقة واحدة. هل تحمل أربع قطع نقدية؟', 'fold', 0, [
    'A flat sheet lies across the gap. It holds itself, but only just.|ورقة مسطّحة فوق الفجوة. تحمل نفسها بصعوبة.',
    'Put four coins on it. It bends right down.|ضع عليها أربع قطع نقدية. تنثني إلى أسفل.',
    'Now fold the same sheet in zigzags. It holds the four coins and hardly bends.|والآن اطوِ الورقة نفسها طيّات متعرّجة. تحمل القطع ولا تكاد تنثني.'], [
    c('What did folding change?|ما الذي غيّره الطيّ؟', 'The shape|الشكل', ['The amount of paper|كمّية الورق >> It is the same sheet.|هي الورقة نفسها.', 'The coins|القطع النقدية >> There are four coins both times.|هي أربع في المرّتين.'], 'The same paper is stronger in a better shape.|الورق نفسه أقوى بشكل أفضل.', 2),
    c('You can test the bridge once more. Which test is fair?|لك اختبار آخر للجسر. أيّ اختبار عادل؟', 'Same gap, same coins, a new fold|الفجوة والقطع نفسها وطيّة جديدة', ['A new fold and a smaller gap|طيّة جديدة وفجوة أصغر >> If it holds, was it the fold or the gap?|إن صمد فبسبب الطيّة أم الفجوة؟', 'Change everything|أغيّر كل شيء >> Then you learn nothing about folding.|عندئذ لا تتعلّم شيئًا عن الطيّ.'], 'Change one thing at a time.|غيّر شيئًا واحدًا في كل مرّة.', 1),
    s('Where do folds or ridges make a thing stronger?|أين تجعل الطيّات الشيء أقوى؟', 'Folds help here|الطيّات تنفع هنا', ['Cardboard box|صندوق كرتون @box', 'Metal roof sheet|لوح سقف معدني', 'A big leaf|ورقة نبات كبيرة @leaf'], 'No folds here|لا طيّات هنا', ['A glass window|نافذة زجاج @window', 'A coin|قطعة نقد @coin'], 'Look inside the edge of a cardboard box. You will find zigzags.|انظر إلى حافّة صندوق الكرتون فستجد تعرّجات.', 2)]);

  F('en3.wheel', 'Drag it, then roll it. Compare the pull.|اجرره ثم دحرجه. قارن الشدّ.', 'wheel', 0, [
    'A heavy box on the ground. It rubs along the whole bottom, so it needs a big pull.|صندوق ثقيل على الأرض يحتكّ من أسفله كلّه، فيحتاج إلى شدّ كبير.',
    'Keep dragging. Still a big pull.|واصل الجرّ. ما زال الشدّ كبيرًا.',
    'Put it on wheels. The wheels turn on an axle, there is little rubbing, and a small pull is enough.|ضعه على عجلات. تدور العجلات على محور فيقلّ الاحتكاك ويكفي شدّ صغير.'], [
    c('Which part goes through the middle of a wheel so that it can turn?|أيّ جزء يمرّ في وسط العجلة لتدور؟', 'The axle|المحور', ['The tyre|الإطار >> The tyre goes round the outside.|الإطار يحيط بها من الخارج.', 'The seat|المقعد >> The seat is for you.|المقعد لك أنت.'], 'Wheel and axle work as a pair.|العجلة والمحور يعملان معًا.', 2),
    c('A cart has square wheels. What goes wrong?|عربة عجلاتها مربّعة. ما المشكلة؟', 'It bumps up and down|تعلو وتهبط', ['It goes too fast|تسرع كثيرًا >> Try to imagine a square rolling.|تخيّل مربّعًا يتدحرج.', 'Nothing at all|لا شيء >> Push a box end over end and see.|اقلب صندوقًا على جوانبه وانظر.'], 'In a circle the edge is always the same distance from the middle.|في الدائرة تبقى الحافّة على البعد نفسه من الوسط.', 2),
    s('Does it have wheels to help it move?|هل له عجلات تساعده على الحركة؟', 'Yes|نعم', ['Bicycle|درّاجة @bicycle', 'Car|سيّارة @car', 'Bus|حافلة @bus'], 'No|لا', ['Boat|قارب @boat', 'Rocket|صاروخ @rocket', 'Camel|جمل @camel'], 'On water, in space and on soft sand, wheels do not help much.|على الماء وفي الفضاء وعلى الرمل الليّن لا تنفع العجلات كثيرًا.', 2)]);

  F('en3.boat', 'One piece of foil. Make it carry coins.|قطعة قصدير واحدة. اجعلها تحمل نقودًا.', 'float', 0, [
    'A ball of clay or of squashed foil: small and tight.|كرة من الطين أو القصدير المضغوط: صغيرة متماسكة.',
    'It sinks. It pushes aside too little water.|تغوص، لأنها لا تزيح ماء كافيًا.',
    'Open the same piece out into a boat with sides. Now it floats.|افتح القطعة نفسها على شكل قارب له جوانب. الآن تطفو.',
    'Add coins one at a time and count. How many until it sinks?|أضف النقود واحدة واحدة وعُدّ. كم قطعة حتى يغوص؟'], [
    c('Two foil boats use the same foil. Which will hold more coins?|قاربان من القصدير نفسه. أيّهما يحمل نقودًا أكثر؟', 'Wide, with high sides|عريض بجوانب عالية', ['Flat, with no sides at all|مسطّح بلا جوانب أبدًا >> Water comes over the edge at once.|يدخل الماء من الحافّة فورًا.', 'Rolled into a ball|ملفوف كرة >> That one sinks.|هذا يغوص.'], 'The more water it can push aside, the more it can carry.|كلّما أزاح ماء أكثر حمل أكثر.', 2),
    c('All the coins are on one side and the boat tips over. What do you do?|وُضعت النقود كلّها في جهة فانقلب القارب. ماذا تفعل؟', 'Spread the coins out|أوزّع النقود', ['Add more on that side|أزيد في تلك الجهة >> It tips even more.|يميل أكثر.', 'Use bigger coins|أستعمل نقودًا أكبر >> Heavier coins make it worse.|الأثقل يزيده سوءًا.'], 'Real ships balance their loads too.|والسفن الحقيقية توازن حمولتها أيضًا.', 3),
    o('Work like an engineer.|اعمل كالمهندس.', ['Make a boat|أصنع قاربًا @boat', 'Add coins and count|أضيف نقودًا وأعدّ @coin', 'See where water got in|أرى من أين دخل الماء', 'Build a better one|أبني أفضل منه'], 'Write your number down, so you can beat it.|دوّن عددك لتتجاوزه.', 3)]);

  F('en4.process', 'Round and round: how things get better.|دورة بعد دورة: هكذا تتحسّن الأشياء.', 'cycle', 0, [
    'Ask. What is the problem, and who has it?|اسأل: ما المشكلة ومن يعانيها؟',
    'Imagine. Think of many ideas before you choose one.|تخيّل: فكّر في أفكار كثيرة قبل أن تختار.',
    'Plan. Draw it, and list what you need.|خطّط: ارسمه واكتب ما تحتاج إليه.',
    'Build. Make a quick first version.|ابنِ: اصنع نسخة أولى سريعة.',
    'Test. Try to find out where it fails.|اختبر: ابحث أين يفشل.',
    'Improve, and go round again. Real engineers go round many times.|حسّن وابدأ الدورة من جديد. والمهندسون يدورون مرّات كثيرة.'], [
    o('Put the design cycle in order.|رتّب دورة التصميم.', ['Ask|اسأل', 'Imagine|تخيّل', 'Plan|خطّط', 'Build|ابنِ', 'Test|اختبر'], 'And then improve, and test again.|ثم حسّن واختبر من جديد.', 5),
    c('Your paper bridge fell at the test. What is the best next question?|سقط جسرك الورقي في الاختبار. ما أفضل سؤال بعده؟', 'Where did it bend first?|أين انثنى أولًا؟', ['Whose fault is it?|من المخطئ؟ >> Blame does not make a stronger bridge.|اللوم لا يصنع جسرًا أقوى.', 'Can I stop now?|هل أتوقّف الآن؟ >> You have just learned the most useful thing.|لقد تعلّمت الآن أنفع شيء.'], 'A failed test tells you what to fix.|الاختبار الفاشل يخبرك بما تصلحه.', 4),
    s('Is it asking or testing?|هل هذا سؤال أم اختبار؟', 'Asking|سؤال', ['Who will use this chair?|من سيستعمل هذا الكرسي؟', 'How heavy are they?|كم أوزانهم؟'], 'Testing|اختبار', ['Sit on it for an hour|الجلوس عليه ساعة @chair', 'Rock it from side to side|هزّه يمينًا ويسارًا'], 'Ask before you build. Test after.|اسأل قبل البناء واختبر بعده.', 0)]);

  F('en4.levers', 'Make the bar longer. Watch your push.|أطِل القضيب وراقب دفعتك.', 'lever', 0, [
    'A bar on a pivot lifts a rock. Your side is short, so you must push hard.|قضيب على محور يرفع صخرة. جهتك قصيرة فتدفع بقوّة.',
    'Move further from the pivot. The same rock needs a smaller push.|ابتعد عن المحور. الصخرة نفسها تحتاج إلى دفعة أصغر.',
    'Longer again, smaller again. But your hand moves down further each time.|أطول فأصغر. لكنّ يدك تنزل مسافة أكبر كل مرّة.'], [
    c('A small child and a grown-up sit on a see-saw. How can they balance?|طفل صغير وكبير على أرجوحة ميزان. كيف يتوازنان؟', 'The grown-up sits nearer the middle|يقترب الكبير من الوسط', ['The grown-up sits at the very end|يجلس الكبير في أقصى الطرف >> That makes the heavy side win.|هذا يغلّب الجهة الثقيلة.', 'They cannot|لا يمكن >> Distance can make up for weight.|البعد يعوّض عن الوزن.'], 'Near the pivot, a big weight has less turning effect.|قرب المحور يقلّ تأثير الوزن الكبير.', 1),
    c('Where is a door handle, and why?|أين يوضع مقبض الباب ولماذا؟', 'Far from the hinge, so it turns easily|بعيدًا عن المفصّلة ليدور بسهولة', ['By the hinge, to save metal|قرب المفصّلة لتوفير المعدن >> Try pushing a door beside its hinge.|جرّب دفع الباب من جهة المفصّلة.', 'In the middle, because it looks nice|في الوسط لجماله >> It would be harder to push.|يصعب دفعه.'], 'The door is a lever. The hinge is its pivot.|الباب رافعة ومحورها المفصّلة.', 2),
    s('Is it used as a lever?|هل يُستعمل رافعة؟', 'Lever|رافعة', ['Scissors|مقصّ @scissors', 'See-saw|أرجوحة ميزان', 'Bottle opener|فتّاحة قوارير'], 'Not a lever|ليس رافعة', ['A rope|حبل', 'A cushion|وسادة'], 'Look for something stiff that turns about a point.|ابحث عن شيء صلب يدور حول نقطة.', 0)]);

  F('en4.circuit', 'Plan it before you build it.|خطّط قبل أن تبني.', 'circuit', 0, [
    'Draw a loop: battery, wire, switch, bulb, and back to the battery. The switch is open.|ارسم حلقة: بطّارية وسلك ومفتاح ومصباح ثم عودة إلى البطّارية. والمفتاح مفتوح.',
    'Close the switch. If the bulb lights, your loop is good.|أغلق المفتاح. إن أضاء المصباح فحلقتك سليمة.',
    'If it does not, go round with your finger and look for the gap.|وإن لم يضئ فتتبّع الحلقة بإصبعك وابحث عن الفجوة.'], [
    o('Your bulb does not light. Search in a sensible order.|مصباحك لا يضيء. ابحث بترتيب معقول.', ['Is the switch closed?|هل المفتاح مغلق؟', 'Is every wire touching?|هل الأسلاك متلامسة؟', 'Does the bulb work in another circuit?|هل يعمل المصباح في دائرة أخرى؟', 'Is the battery flat?|هل البطّارية فارغة؟ @battery'], 'Start with what is quickest to check.|ابدأ بأسرع ما يُفحص.', 2),
    c('Where in the loop can the switch go?|أين يوضع المفتاح في الحلقة؟', 'Anywhere in it|في أيّ مكان منها', ['Only next to the bulb|بجانب المصباح فقط >> A gap anywhere stops the whole loop.|الفجوة في أيّ مكان توقف الحلقة كلّها.', 'Outside the loop|خارج الحلقة >> Then it cannot open or close it.|عندئذ لا يفتحها ولا يغلقها.'], 'In one loop, every place works the same.|في الحلقة الواحدة كل المواضع سواء.', 0),
    c('Someone joins both ends of a battery with one bare wire and no bulb. What is the danger?|وصل أحدهم طرفي البطّارية بسلك وحده بلا مصباح. ما الخطر؟', 'The wire gets very hot|يسخن السلك كثيرًا', ['The battery gets cold|تبرد البطّارية >> It is the other way round.|بل العكس.', 'Nothing can happen|لا يحدث شيء >> A great deal of current flows.|يسري تيار كبير.'], 'This is a short circuit. Never do it.|هذه دائرة قصر، فلا تفعلها أبدًا.', 1)]);

  F('en5.pulley', 'Same load, more ropes. What changes?|الحمل نفسه وحبال أكثر. ما الذي يتغيّر؟', 'pulley', 0, [
    'One pulley at the top. You still pull 12 kg, but you pull down, which is easier than lifting.|بكرة واحدة في الأعلى. تشدّ ١٢ كغ كما هي، لكن إلى أسفل، وهذا أسهل من الرفع.',
    'Now two ropes hold the load. Each carries half, so you pull 6 kg, but 2 metres of rope for every 1 metre up.|الآن يحمل الثقل حبلان، لكلّ نصفه. تشدّ ٦ كغ، لكن مترين من الحبل لكل متر.',
    'Four ropes: you pull only 3 kg, and 4 metres of rope.|أربعة حبال: تشدّ ٣ كغ فقط و٤ أمتار من الحبل.'], [
    { k: 'pad', p: two('Four ropes hold a 20 kg load. How many kg do you pull?|أربعة حبال تحمل ٢٠ كغ. كم كغ تشدّ؟'), eq: '20 ÷ 4 = ?', a: 5, ev: 'recall', stop: 2, err: 'understanding', after: two('Four ropes share it equally: 5 kg each. In real life, rubbing adds a little.|تتقاسمه أربعة حبال: ٥ كغ لكلّ. وفي الواقع يزيد الاحتكاك قليلًا.') },
    c('With two ropes you want to lift a box 3 metres. How much rope do you pull?|بحبلين تريد رفع صندوق ٣ أمتار. كم مترًا من الحبل تشدّ؟', '6 metres|٦ أمتار', ['3 metres|٣ أمتار >> Both ropes must get 3 metres shorter.|لا بدّ أن يقصر كلا الحبلين ٣ أمتار.', '1½ metres|متر ونصف >> Less force means more rope, not less.|القوّة الأقلّ تعني حبلًا أطول لا أقصر.'], 'Half the force, twice the distance.|نصف القوّة وضعف المسافة.', 1),
    c('Why use one pulley at all, if it does not make the load lighter?|لماذا نستعمل بكرة واحدة إذا لم تخفّف الحمل؟', 'You can pull downwards|لتشدّ إلى أسفل', ['It looks clever|لأنها تبدو ذكية >> Think of a flag on a tall pole.|فكّر في علم على سارية عالية.', 'It makes rope longer|لأنها تطيل الحبل >> The rope stays the same length.|طول الحبل لا يتغيّر.'], 'Your own weight helps you when you pull down.|يساعدك وزنك حين تشدّ إلى أسفل.', 0)]);

  F('en5.hydraulic', 'Push here. Something moves over there.|ادفع هنا فيتحرّك شيء هناك.', 'hydraulic', 0, [
    'Two syringes joined by a tube and filled with water. One is pushed in, the other is waiting.|محقنتان يصل بينهما أنبوب مملوء ماء. إحداهما جاهزة للدفع والأخرى تنتظر.',
    'Push the left one down. Water does not squash, so the right one must rise by the same amount.|ادفع اليسرى إلى أسفل. الماء لا ينضغط فترتفع اليمنى بالمقدار نفسه.',
    'Make the right one wider. It lifts a much heavier load, but rises less. Diggers and car brakes work this way.|اجعل اليمنى أعرض. ترفع حملًا أثقل بكثير لكنها ترتفع أقلّ. وهكذا تعمل الحفّارات ومكابح السيّارات.'], [
    c('There is an air bubble in the tube. What happens when you push?|في الأنبوب فقاعة هواء. ماذا يحدث حين تدفع؟', 'It lifts less|يقلّ الرفع', ['It lifts more|يرفع أكثر >> Some of your push is used up squashing the air.|بعض دفعتك يضيع في ضغط الهواء.', 'It turns to steam|يتحوّل إلى بخار >> Pushing gently does not boil water.|الدفع الخفيف لا يغلي الماء.'], 'Air squashes, water hardly does. Mechanics remove the air from brakes.|الهواء ينضغط والماء لا يكاد. ولذلك يُخرج الميكانيكي الهواء من المكابح.', 1),
    c('The wide side lifts ten times the weight. What is the price?|الجهة العريضة ترفع عشرة أضعاف الوزن. ما الثمن؟', 'It rises one tenth as far|ترتفع عُشر المسافة', ['It is free|لا ثمن >> Levers, ramps and pulleys all had a price. So does this.|للرافعة والمنحدر والبكرة ثمن، وكذلك هذه.', 'The water runs out|ينفد الماء >> The water stays in the tube.|يبقى الماء في الأنبوب.'], 'Force is gained, distance is given.|تكسب قوّة وتعطي مسافة.', 2),
    s('Does it work by liquid pressure?|هل يعمل بضغط السائل؟', 'Yes|نعم', ['A digger’s arm|ذراع الحفّارة', 'Car brakes|مكابح السيّارة @car', 'A dentist’s chair|كرسي طبيب الأسنان'], 'No|لا', ['A bicycle chain|سلسلة درّاجة @bicycle', 'A see-saw|أرجوحة ميزان'], 'Look for shiny metal rods that slide in and out.|ابحث عن قضبان معدنية لامعة تدخل وتخرج.', 2)]);

  F('en6.truss', 'Push a square. Push a triangle.|ادفع مربّعًا وادفع مثلّثًا.', 'truss', 0, [
    'Two frames made of bars, with a pin at every corner.|إطاران من قضبان، في كل زاوية مسمار.',
    'Push from the side. The square leans over. The triangle does not move.|ادفع من الجانب. يميل المربّع ولا يتحرّك المثلّث.',
    'Add one bar across the square. Now it is two triangles, and it stands firm.|أضف قضيبًا مائلًا في المربّع. صار مثلّثين وثبت.'], [
    c('A bookshelf wobbles from side to side. What is the cheapest fix?|رفّ كتب يتمايل يمينًا ويسارًا. ما أرخص إصلاح؟', 'One slanting bar|قضيب مائل واحد', ['More books|كتب أكثر @books >> More weight can make it fall.|الوزن الزائد قد يسقطه.', 'A thick coat of paint|طبقة دهان سميكة >> Paint does not hold corners.|الدهان لا يثبّت الزوايا.'], 'You have made triangles.|لقد صنعت مثلّثات.', 2),
    c('Why can a triangle not lean over like a square?|لماذا لا يميل المثلّث كما يميل المربّع؟', 'Its sides fix its angles|أضلاعه تحدّد زواياه', ['It is heavier|لأنه أثقل >> The triangle here has fewer bars.|في المثلّث هنا قضبان أقلّ.', 'It has no corners at all to bend|لأنه بلا زوايا تنثني >> It has three.|له ثلاث زوايا.'], 'Three lengths make only one triangle. Four lengths can make many shapes.|ثلاثة أطوال تصنع مثلّثًا واحدًا، وأربعة تصنع أشكالًا كثيرة.', 1),
    { k: 'pad', p: two('A five-sided frame of bars. How many extra bars from one corner make it all triangles?|إطار خماسي من قضبان. كم قضيبًا من زاوية واحدة يجعله مثلّثات كلّه؟'), a: 2, ev: 'recall', stop: 2, err: 'understanding', after: two('A square needs 1, a pentagon 2, a hexagon 3.|يحتاج المربّع إلى ١ والخماسي إلى ٢ والسداسي إلى ٣.') }]);

  F('en6.arch', 'Drop in the last stone. Why does it stand?|ضع الحجر الأخير. لماذا يثبت؟', 'arch', 0, [
    'Wedge-shaped stones lean in from both sides. Builders hold them with a wooden frame until the last one is in.|أحجار على شكل أوتاد تميل من الجهتين. ويسندها البنّاؤون بإطار خشب حتى يوضع الأخير.',
    'The keystone locks them. Each stone presses on the next, all the way down to the ground.|حجر المفتاح يثبّتها، فيضغط كل حجر على الذي بعده حتى الأرض.',
    'Put a load on top. It squeezes the stones harder together, and stone is very strong when squeezed.|ضع حملًا فوقه. يزداد انضغاط الأحجار، والحجر قويّ جدًّا إذا ضُغط.'], [
    c('A straight stone beam over a wide gap cracks underneath. Why does an arch not?|عتبة حجر مستقيمة فوق فجوة واسعة تتشقّق من أسفل. لماذا لا يتشقّق القوس؟', 'Its stones are all squeezed|أحجاره كلّها مضغوطة', ['The arch is painted to protect it|لأن القوس مدهون بطلاء يحميه >> Think about squeezing and stretching.|فكّر في الضغط والشدّ.', 'Arches carry no weight|لأن القوس لا يحمل شيئًا >> They carry great loads.|بل يحمل أحمالًا عظيمة.'], 'Stone is strong when squeezed and weak when stretched. A beam stretches underneath.|الحجر قويّ في الضغط ضعيف في الشدّ. والعتبة تُشدّ من أسفلها.', 2),
    c('The feet of an arch push outwards. What do builders do about it?|تدفع قدما القوس إلى الخارج. ماذا يفعل البنّاؤون؟', 'Add heavy supports|يضيفون دعامات ثقيلة', ['Take out the keystone|ينزعون حجر المفتاح >> Then it all falls.|عندئذ يسقط كلّه.', 'Make the stones round|يجعلون الأحجار مستديرة >> Round stones would roll out.|تتدحرج الأحجار المستديرة.'], 'Look for thick walls beside great domes. Sinan used half-domes to hold the big one.|ابحث عن جدران سميكة بجانب القباب. وقد أسند سنان القبّة الكبيرة بأنصاف قباب.', 1),
    o('Build an arch.|ابنِ قوسًا.', ['Put up a wooden frame|انصب إطار خشب @wood', 'Lay stones from both sides|ضع الأحجار من الجهتين @stone', 'Drop in the keystone|ضع حجر المفتاح', 'Take the frame away|انزع الإطار'], 'The best moment is when the frame comes out, and it stands.|أجمل لحظة حين يُنزع الإطار فيبقى قائمًا.', 0)]);

  F('en7.solar', 'Cook with sunlight. What helps?|اطبخ بضوء الشمس. ما الذي يساعد؟', 'solar', 0, [
    'A shiny pot in the sun. Much of the light bounces off. It gets only warm.|قدر لامع في الشمس. يرتدّ كثير من الضوء فلا يصير إلا دافئًا.',
    'A black pot takes in the light, and mirrors send it more. Much hotter.|القدر الأسود يمتصّ الضوء والمرايا تزيده. أسخن بكثير.',
    'A clear cover keeps the hot air in. Now it is hot enough to cook rice.|والغطاء الشفّاف يحبس الهواء الساخن. صار يكفي لطبخ الأرز.'], [
    m('Join each part to its job.|صِل كل جزء بعمله.', [['Mirrors|المرايا @mirror', 'send in more light|تزيد الضوء'], ['Black pot|القدر الأسود @pot', 'turns light into heat|يحوّل الضوء حرارة'], ['Clear cover|الغطاء الشفّاف', 'keeps heat in|يحبس الحرارة']], 'Collect, absorb, keep.|اجمع وامتصّ واحبس.', 2),
    c('You have one pot and it is shiny. What is the quickest improvement?|عندك قدر واحد وهو لامع. ما أسرع تحسين؟', 'Blacken the outside|أسوّد خارجه', ['Polish it more|ألمّعه أكثر >> Then even more light bounces off.|عندئذ يرتدّ ضوء أكثر.', 'Put it in the shade|أضعه في الظلّ >> No light, no heat.|لا ضوء فلا حرارة.'], 'Use soot or paint that is safe for heat, and only on the outside.|بالسخام أو بطلاء يتحمّل الحرارة، ومن الخارج فقط.', 0),
    c('A solar cooker does not work at 8 in the evening. What should a good designer offer?|لا يعمل الطبّاخ الشمسي الساعة الثامنة مساءً. ماذا يقترح المصمّم الجيّد؟', 'Cook at noon and store it warm|الطبخ ظهرًا وحفظه دافئًا', ['Tell people not to eat in the evening|أن يقول للناس لا تأكلوا مساءً >> A design must fit real lives.|التصميم يجب أن يناسب حياة الناس.', 'Add more mirrors|زيادة المرايا >> There is no light to send in.|لا ضوء لتعكسه.'], 'Design for the people, not only for the sun.|صمّم للناس لا للشمس وحدها.', 2)]);

  /* ---------- pictures for mathematics lessons that already have good questions ---------- */
  var P = Full.show;
  P('m.halves', 'Is it fair? Move the cut.|هل القسمة عادلة؟ حرّك القطع.', 'equal', 0, [
    'Two pieces, but one is bigger. These are not halves.|قطعتان لكنّ إحداهما أكبر. هاتان ليستا نصفين.',
    'Cut in the middle. Both pieces are the same size. Now they are halves.|اقطع في الوسط. القطعتان متساويتان. الآن هما نصفان.',
    'Cut again the other way. Four equal pieces: quarters.|اقطع مرّة أخرى في الاتّجاه الآخر. أربع قطع متساوية: أرباع.']);
  var SAME = { rows: [[1, 2], [2, 4], [4, 8]], mark: .5 };
  P('m.fname', 'What do the two numbers mean?|ماذا يعني العددان؟', 'strips', { rows: [[1, 4], [2, 4], [3, 4]] }, [
    'The bottom number says how many equal parts: 4. The top says how many we took: 1.|العدد الأسفل يقول كم جزءًا متساويًا: ٤. والأعلى كم أخذنا: ١.',
    'Two of the four parts. The parts are the same size as before.|جزآن من أربعة. والأجزاء بالحجم نفسه.',
    'Three of the four. Only one part is left.|ثلاثة من أربعة. بقي جزء واحد.']);
  P('m5.sim', 'Different names. Is it the same amount?|أسماء مختلفة. هل المقدار واحد؟', 'strips', SAME, [
    'One half is shaded.|النصف مظلّل.',
    'Cut each part in two. Now it is 2 out of 4, and nothing was added.|اقطع كل جزء نصفين. صارت ٢ من ٤ ولم يُضف شيء.',
    'Cut again: 4 out of 8. The red line shows that all three end at the same place.|اقطع مرّة أخرى: ٤ من ٨. والخط الأحمر يبيّن أن الثلاثة تنتهي في الموضع نفسه.']);
  P('m.fcmp', 'Which piece is bigger?|أيّ قطعة أكبر؟', 'strips', { rows: [[1, 2], [1, 3], [1, 6]] }, [
    'One half: the whole cut into 2.|النصف: قُسم الكل إلى ٢.',
    'One third: the same whole cut into 3. Each piece is smaller.|الثلث: قُسم الكل نفسه إلى ٣. كل قطعة أصغر.',
    'One sixth: cut into 6. More pieces, so smaller pieces.|السدس: قُسم إلى ٦. قطع أكثر فهي أصغر.']);
  P('m4.sameD', 'Adding pieces of the same size.|جمع قطع بالحجم نفسه.', 'strips', { rows: [[2, 8], [2, 8, null, 1, 3]] }, [
    'Two eighths are shaded.|ثُمنان مظلّلان.',
    'Add three eighths more: five eighths. We count the pieces. Their size, eighths, does not change.|أضف ثلاثة أثمان: خمسة أثمان. نعدّ القطع، أمّا حجمها وهو الثُمن فلا يتغيّر.']);
  P('m5.cmpF', 'Two fractions, two kinds of piece. Compare them.|كسران ونوعان من القطع. قارن بينهما.', 'strips', { rows: [[2, 3], [3, 4], [8, 12, '#e5b97a'], [9, 12, '#e5b97a']] }, [
    'Two thirds.|الثلثان.',
    'Three quarters. It looks a little longer, but the pieces are different sizes.|ثلاثة أرباع. تبدو أطول قليلًا لكنّ حجم القطع مختلف.',
    'Cut both into twelfths. Two thirds is 8 twelfths.|اقطعهما إلى أجزاء من اثني عشر. الثلثان ٨ منها.',
    'Three quarters is 9 twelfths. Now it is certain: three quarters is bigger.|وثلاثة أرباع ٩ منها. الآن هو يقين: ثلاثة أرباع أكبر.']);
  P('m6.scale', 'From the map to the real distance.|من الخريطة إلى المسافة الحقيقية.', 'mapscale', 0, [
    'Home and the sea on a map. How far is it really?|البيت والبحر على خريطة. كم المسافة حقًّا؟',
    'Measure with a ruler: 5 cm.|قِس بالمسطرة: ٥ سم.',
    'The scale says 1 cm is 2 km. So 5 cm is 10 km.|يقول المقياس إن كل ١ سم هو ٢ كم. فتكون ٥ سم ١٠ كم.']);
  P('w9.mapskill', 'A hill from the side, and from above.|تلّ من الجانب ومن فوق.', 'contour', 0, [
    'A hill seen from the side. One slope is steep and one is gentle.|تلّ من الجانب، أحد سفحيه حادّ والآخر خفيف.',
    'Slice it at 10, 20 and 30 metres.|اقطعه عند ١٠ و٢٠ و٣٠ مترًا.',
    'Draw each slice from above. Close lines mean steep. Lines far apart mean gentle.|ارسم كل مقطع من فوق. الخطوط المتقاربة تعني الحدّة، والمتباعدة تعني الخفّة.']);
})();
