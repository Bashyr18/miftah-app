/* Graded reading and comprehension across the whole school road:
   - English connected passages from Year 5 to Year 14 (extending e2-read..e4-read through high school), with written responses for teens.
   - Arabic connected passages from Year 3 to Year 14, progressing from fully vocalised stories to semi-vocalised biographies and unvowelled modern prose.
   Built as parallel strands so learners can read deeply alongside core grammar and vocabulary without blocking earlier roads. */
(function () {
  'use strict';
  var C = window.C, U = C.yunit;

  function enReader(id, title, art, text, qs, writePrompt, writeCheck) {
    var one = function (q) {
      return {
        k: 'choice', p: q[0], cols: 1, err: 'understanding', shuffle: true,
        hint: ['Read the passage again carefully.', 'اقرأ النص مرة أخرى بعناية.'],
        o: q.slice(1).map(function (o, j) { return { t: o, ok: j === 0 }; })
      };
    };
    var make = writePrompt
      ? [{ k: 'write', p: writePrompt, check: writeCheck }]
      : [{ k: 'mission', art: 'book', t: ['Summarise this passage aloud in three clear sentences of your own.', 'لخّص هذا النص بصوت عالٍ في ثلاث جمل واضحة بأسلوبك.'] }];
    C.add(id, {
      title: title, art: art, soloN: Math.min(qs.length, 4),
      meet: [{ k: 'say', silent: true, p: ['Read closely, then answer.', 'اقرأ بعناية ثم أجب.'], lang: 'en', speak: text, html: '<div class="passage" dir="ltr">' + text + '</div>' }],
      solo: qs.map(one),
      make: make,
      review: function (r) { return one(r.pick(qs)); }
    });
  }

  function arReader(id, title, art, text, note, qs, writePrompt, writeCheck) {
    var one = function (q) {
      return {
        k: 'choice', p: q[0], cols: 1, err: 'understanding', shuffle: true,
        hint: ['Look back at the Arabic text.', 'ارجع إلى النص العربي.'],
        o: q.slice(1).map(function (o, j) { return { t: o, ok: j === 0 }; })
      };
    };
    var make = writePrompt
      ? [{ k: 'write', p: writePrompt, check: writeCheck }]
      : [{ k: 'mission', art: 'book', t: ['Read the Arabic passage aloud twice, slowly and clearly.', 'اقرأ النص العربي بصوت عالٍ مرتين ببطء ووضوح.'] }];
    var meet = [{ k: 'say', silent: true, p: note || ['Read the Arabic passage, or listen to it.', 'اقرأ النص العربي أو استمع إليه.'], lang: 'ar', speak: text, html: '<div class="passage" dir="rtl" lang="ar" style="font-family:var(--ar,Amiri),serif;font-size:calc(22px*min(var(--tz,1),1.4));line-height:2">' + text + '</div>', autoSay: false }];
    C.add(id, {
      title: title, art: art, soloN: Math.min(qs.length, 4),
      meet: meet,
      solo: qs.map(one),
      make: make,
      review: function (r) { return one(r.pick(qs)); }
    });
  }

  /* ================= ENGLISH GRADED READERS (Years 5 to 14) ================= */

  U('english', 'e5-read', ['Stories and discovery (Y5)', 'قصص واكتشافات'], 2, 5, true);
  enReader('e5.r1', ['Al-Khwārizmī’s book of balancing', 'كتاب الخوارزمي في الجبر'], 'scroll',
    'In ninth-century Baghdad, scholars gathered in the House of Wisdom to study books from India, Persia, and Greece. Muḥammad ibn Mūsā al-Khwārizmī noticed that merchants, surveyors, and judges all solved similar number problems by trial and error. He wrote a clear manual showing step-by-step methods for balancing both sides of an equation. Centuries later, his title al-jabr gave us the word algebra, and his name gave us algorithm.',
    [
      [['Why did al-Khwārizmī write his manual?', 'لماذا كتب الخوارزمي كتابه؟'], ['To give clear step-by-step methods for everyday problems', 'لتقديم طرق واضحة خطوة بخطوة للمسائل اليومية'], ['To invent a secret code', 'لاختراع شيفرة سرية'], ['To replace Arabic writing', 'لاستبدال الكتابة العربية']],
      [['Which two English words came from his work and name?', 'ما الكلمتان الإنجليزيتان المأخوذتان من عمله واسمه؟'], ['Algebra and algorithm', 'الجبر والخوارزمية'], ['Geometry and graph', 'الهندسة والرسم'], ['Compass and calendar', 'البوصلة والتقويم']],
      [['What does “by trial and error” mean in the passage?', 'ماذا تعني “by trial and error” في النص؟'], ['Testing guesses until one works', 'تجربة تخمينات حتى ينجح أحدها'], ['Refusing to solve a problem', 'رفض حل المشكلة'], ['Using a calculator', 'استعمال الآلة الحاسبة']]
    ]);
  enReader('e5.r2', ['How seeds travel', 'كيف تسافر البذور'], 'seed',
    'A tree cannot walk to a new field, so its seeds must travel without legs. Dandelion seeds carry feathery parachutes that ride the wind for kilometres. Coconuts have tough waterproof husks and hollow centres that float across oceans to distant beaches. Burrs grow tiny hooks that cling to a sheep’s wool until the animal brushes past a bush far away. Every shape matches a different journey.',
    [
      [['How does a coconut travel to a new island?', 'كيف تسافر جوزة الهند إلى جزيرة جديدة؟'], ['It floats across the sea', 'تطفو عبر البحر'], ['It catches the wind with feathers', 'تطير بالريش في الريح'], ['It hooks onto wool', 'تتعلق بالصوف']],
      [['Why must seeds leave the parent tree?', 'لماذا تحتاج البذور إلى الابتعاد عن الشجرة الأم؟'], ['To reach fresh space, soil, and sunlight', 'لتصل إلى مساحة وتربة وضوء جديد'], ['Because trees dislike seeds', 'لأن الأشجار تكره البذور'], ['To escape winter rain', 'للهرب من مطر الشتاء']],
      [['What is the main idea of the final sentence?', 'ما الفكرة الرئيسة في الجملة الأخيرة؟'], ['Each seed’s structure is suited to how it disperses', 'شكل كل بذرة مناسب لطريقة انتشارها'], ['All seeds look identical', 'كل البذور متشابهة'], ['Only wind moves seeds', 'الريح وحدها تنقل البذور']]
    ]);

  U('english', 'e6-read', ['Craft and observation (Y6)', 'الإتقان والملاحظة'], 2, 6, true);
  enReader('e6.r1', ['The astrolabe maker of Aleppo', 'صانعة الأسطرلاب في حلب'], 'compass',
    'An astrolabe is a brass disc engraved with star maps and rotating pointers. With it, travellers could tell the time of day, find the direction of prayer, and measure the height of a mountain without climbing it. In tenth-century Aleppo, Maryam al-Asṭurlābī became renowned for crafting instruments so precise that the ruler hired her at court. Accuracy demanded steady hands, patience, and deep knowledge of astronomy.',
    [
      [['Which task could an astrolabe NOT do, according to the text?', 'أي مهمة لم يذكر النص أن الأسطرلاب يقوم بها؟'], ['Predict tomorrow’s rainfall', 'التنبؤ بمطر الغد'], ['Tell the time of day', 'معرفة الوقت'], ['Measure the height of a mountain', 'قياس ارتفاع جبل']],
      [['Why did the ruler of Aleppo hire Maryam?', 'لماذا وظّف حاكم حلب مريم؟'], ['Her astrolabes were remarkably accurate', 'لأن أسطرلاباتها كانت شديدة الدقة'], ['She owned the largest library', 'لأنها كانت تملك أكبر مكتبة'], ['She was a famous sea captain', 'لأنها كانت قبطانة بحرية']],
      [['What does “renowned” mean here?', 'ما معنى “renowned” هنا؟'], ['Widely respected and well known', 'مشهورة ومحترمة على نطاق واسع'], ['Completely forgotten', 'منسية تمامًا'], ['Very hurried', 'مستعجلة جدًا']]
    ]);
  enReader('e6.r2', ['Salt, ice, and the sea', 'الملح والجليد والبحر'], 'ice',
    'Pure water freezes at zero degrees Celsius, yet winter roads are scattered with salt to stop ice from forming. Dissolved salt gets in the way of water molecules trying to lock into a neat crystal grid, so the water must get several degrees colder before it can freeze. The same principle explains why salty oceans stay liquid at temperatures that turn freshwater lakes solid.',
    [
      [['Why is salt spread on icy winter roads?', 'لماذا يُرش الملح على الطرق في الشتاء؟'], ['It lowers the freezing point of water', 'لأنه يخفض درجة تجمد الماء'], ['It heats the road like fire', 'لأنه يسخن الطريق كالنار'], ['It makes cars heavier', 'لأنه يجعل السيارات أثقل']],
      [['How does salt interfere with freezing?', 'كيف يعيق الملح التجمد؟'], ['It disrupts water molecules locking into a crystal grid', 'يعيق انتظام جزيئات الماء في شبكة بلورية'], ['It turns water into oil', 'يحوّل الماء إلى زيت'], ['It removes oxygen from the air', 'يزيل الأكسجين من الهواء']],
      [['Which freezes first in mild sub-zero weather?', 'أيهما يتجمد أولًا في برد خفيف تحت الصفر؟'], ['A freshwater lake', 'بحيرة ماء عذب'], ['A salty ocean', 'محيط مالح'], ['Both at the exact same instant', 'كلاهما في اللحظة نفسها']]
    ]);

  U('english', 'e7-read', ['Journeys and structures (Y7)', 'رحلات وبناء'], 2, 7, true);
  enReader('e7.r1', ['Twenty-nine years on the road', 'تسعة وعشرون عامًا في الرحلة'], 'worldmap',
    'In 1325, twenty-one-year-old Ibn Baṭṭūṭah left Tangier intending to make Ḥajj and return home. Instead, curiosity carried him across Egypt, Syria, East Africa, India, the Maldives, and China for nearly three decades. He served as a judge in Delhi, survived pirates and shipwrecks, and recorded the food, dress, and customs of dozens of peoples. When he finally dictated his Riḥlah in Fez, he had travelled roughly three times as far as Marco Polo.',
    [
      [['What was Ibn Baṭṭūṭah’s original reason for leaving Tangier?', 'ما السبب الأصلي لخروج ابن بطوطة من طنجة؟'], ['To perform Ḥajj', 'لأداء الحج'], ['To conquer India', 'لغزو الهند'], ['To build a shipyard', 'لبناء حوض سفن']],
      [['Why is his Riḥlah valuable to historians today?', 'لماذا تُعدّ رحلته قيّمة للمؤرخين اليوم؟'], ['It describes everyday life across fourteenth-century regions', 'تصف الحياة اليومية في أقاليم القرن الرابع عشر'], ['It contains modern maps', 'تحتوي على خرائط حديثة'], ['It lists only kings’ birthdays', 'تسرد تواريخ ميلاد الملوك فقط']],
      [['What does “dictated” tell us about how the book was written?', 'ماذا تدل عليه كلمة “dictated” حول كتابة الكتاب؟'], ['He spoke his memories while a scribe wrote them down', 'روى ذكرياته فكتبها ناسخ'], ['He printed it on a machine', 'طبعها على آلة'], ['He kept it entirely secret', 'أبقاها سرًا كاملًا']]
    ]);
  enReader('e7.r2', ['Why bridges trust triangles', 'لماذا تثق الجسور بالمثلثات'], 'bridge',
    'Push the corner of a wooden square frame and it leans sideways into a diamond. Now nail a single diagonal bar across it to make two triangles, and the frame turns rigid. A triangle’s three side lengths lock its angles in place, so it cannot change shape unless a bar actually bends or breaks. That simple geometric fact holds up railway bridges, roof trusses, and radio towers worldwide.',
    [
      [['Why does a square frame fail under a sideways push?', 'لماذا يميل الإطار المربع عند دفعه جانبًا؟'], ['Its angles can change without changing the side lengths', 'يمكن أن تتغير زواياه دون تغير أطوال أضلاعه'], ['Wood is always weak', 'لأن الخشب ضعيف دائمًا'], ['Squares have too many bars', 'لأن للمربع قضبانًا كثيرة']],
      [['What turns a wobbly square into a rigid structure?', 'ما الذي يحول المربع المهتز إلى بنية صلبة؟'], ['Adding a diagonal brace to create two triangles', 'إضافة عارضة قطرية لتكوين مثلثين'], ['Painting the wood', 'طلاء الخشب'], ['Making the sides longer', 'إطالة الأضلاع']],
      [['Which tone best describes the passage?', 'أي أسلوب يصف هذا النص؟'], ['Clear and explanatory', 'واضح وتفسيري'], ['Angry and argumentative', 'غاضب وجدلي'], ['Mysterious and fictional', 'غامض وخيالي']]
    ]);

  U('english', 'e8-read', ['Evidence and inquiry (Y8)', 'الدليل والبحث'], 3, 8, true);
  enReader('e8.r1', ['Ibn al-Haytham in the dark room', 'ابن الهيثم في الغرفة المظلمة'], 'lens',
    'For centuries, Greek thinkers argued that human eyes shot invisible rays out to touch objects. In eleventh-century Cairo, al-Ḥasan ibn al-Haytham suspected the reverse: light travels from objects into the eye. To prove it, he darkened a room, cut a pinhole in the shutter, and placed candles outside in a neat row. Each candle cast a sharp, upside-down image on the opposite wall. When he blocked one candle, only its matching image vanished. He wrote that a seeker of truth must test every claim, even his own.',
    [
      [['What old belief did Ibn al-Haytham overturn?', 'ما الاعتقاد القديم الذي أبطله ابن الهيثم؟'], ['That eyes send out rays to see objects', 'أن العين ترسل أشعة لترى الأشياء'], ['That candles give off heat', 'أن الشموع تعطي حرارة'], ['That light moves faster than sound', 'أن الضوء أسرع من الصوت']],
      [['How did blocking a single candle strengthen his proof?', 'كيف قوّى حجب شمعة واحدة برهانه؟'], ['It showed each image came straight from its own light source', 'أثبت أن كل صورة تأتي مباشرة من مصدر ضوئها'], ['It made the room warmer', 'جعل الغرفة أدفأ'], ['It enlarged the pinhole', 'كبّر الثقب']],
      [['What habit did he say every seeker of truth needs?', 'ما العادة التي قال إن كل طالب حقيقة يحتاجها؟'], ['Testing claims with evidence, including one’s own', 'اختبار الدعاوى بالدليل حتى دعاوى النفس'], ['Accepting famous authors without question', 'قبول المشاهير بلا سؤال'], ['Avoiding experiments', 'تجنب التجارب']]
    ],
    ['In 4 to 6 sentences, explain why Ibn al-Haytham’s pinhole experiment was more convincing than simply arguing from opinion.', 'في ٤ إلى ٦ جمل، اشرح لماذا كانت تجربة ابن الهيثم أكثر إقناعًا من مجرد الجدال بالرأي.'],
    [['Named the claim being tested (light enters the eye)', 'ذكرت الدعوى المختبرة (الضوء يدخل العين)'], ['Described how blocking one candle acted as a controlled test', 'وضّحت كيف كان حجب شمعة واحدة اختبارًا منضبطًا'], ['Connected evidence to honest scientific method', 'ربطت الدليل بالمنهج العلمي الأمين']]);
  enReader('e8.r2', ['Living architecture beneath the waves', 'عمارة حية تحت الأمواج'], 'fish',
    'A coral reef looks like painted rock, yet it is built by millions of tiny soft-bodied animals called polyps. Each polyp secretes a cup of calcium carbonate around itself and hosts microscopic algae inside its tissues. The algae photosynthesise in sunlit shallow water and feed the coral; in return, the coral shelters the algae. Though reefs cover less than one percent of the ocean floor, roughly a quarter of all marine species rely on them for food or shelter.',
    [
      [['What kind of relationship exists between coral polyps and their algae?', 'ما نوع العلاقة بين المرجان والطحالب داخله؟'], ['Mutualism: both benefit', 'تكافل: يستفيد كلاهما'], ['Parasitism: only one benefits', 'تطفل: يستفيد واحد فقط'], ['Competition for darkness', 'تنافس على الظلام']],
      [['Why do reef-building corals need clear, shallow water?', 'لماذا تحتاج الشعاب إلى ماء صافٍ وضحل؟'], ['Their algae need sunlight to photosynthesise', 'لأن طحالبها تحتاج ضوء الشمس للتركيب الضوئي'], ['Deep water has no salt', 'لأن الماء العميق بلا ملح'], ['Sharks only swim in deep water', 'لأن القروش في العمق فقط']],
      [['Why does the author compare less than 1% area with 25% of species?', 'لماذا قارن الكاتب بين أقل من ١٪ مساحة و٢٥٪ من الأنواع؟'], ['To show how disproportionately vital reefs are', 'ليُظهر مدى حيوية الشعاب رغم صغر مساحتها'], ['To argue reefs are unimportant', 'ليقول إنها غير مهمة'], ['To prove oceans are small', 'لإثبات صغر المحيطات']]
    ]);

  U('english', 'e9-read', ['Craft, data, and design (Y9)', 'التصميم والبيانات'], 3, 9, true);
  enReader('e9.r1', ['Al-Jazarī’s elephant clock', 'ساعة الفيل للجزري'], 'clock',
    'In 1206, the engineer Ismāʿīl al-Jazarī finished a book describing fifty mechanical devices with diagrams so exact that modern craftsmen still build working copies from them. His most famous creation, the elephant clock, united engineering ideas from across the world: an Indian elephant, a Greek water float, Chinese dragons, an Egyptian phoenix, and Arabic figures. Every half-hour, a perforated bowl sank inside the water tank, pulling cords that struck a cymbal and rotated a dial to mark the passing time.',
    [
      [['Why can modern engineers still reconstruct al-Jazarī’s machines?', 'لماذا يستطيع المهندسون اليوم إعادة بناء آلات الجزري؟'], ['His diagrams and instructions were remarkably exact', 'لأن رسومه وتعليماته كانت دقيقة جدًا'], ['All the original clocks survived untouched', 'لأن الساعات الأصلية كلها بقيت سليمة'], ['He used electric motors', 'لأنه استعمل محركات كهربائية']],
      [['What powered the timing mechanism inside the elephant?', 'ما الذي شغّل آلية التوقيت داخل الفيل؟'], ['A slowly sinking perforated bowl in water', 'وعاء مثقوب يغوص ببطء في الماء'], ['A coiled steel spring', 'نابض فولاذي ملفوف'], ['Falling sand', 'رمل متساقط']],
      [['What did combining motifs from five regions symbolise?', 'إلامَ رمز الجمع بين رموز من خمس ثقافات؟'], ['Shared human craftsmanship across cultures', 'تشارك الإبداع الهندسي بين الثقافات'], ['A map of one kingdom', 'خريطة مملكة واحدة'], ['Competition between rivals', 'تنافس بين خصوم']]
    ]);
  enReader('e9.r2', ['Reading a chart without being fooled', 'قراءة الرسم البياني بلا انخداع'], 'scale',
    'Two newspapers report the exact same rise in bus fares, from 2.00 to 2.10. Paper A draws a bar chart starting at zero, and the two bars look nearly level. Paper B cuts off the bottom of the vertical axis so it starts at 1.95; suddenly the second bar towers three times higher than the first. Neither paper changed a single number, yet the truncated axis turned a five-percent rise into visual drama. Always check the axis before trusting the headline.',
    [
      [['What trick did Paper B use?', 'ما الحيلة التي استعملتها الصحيفة B؟'], ['Starting the vertical axis at 1.95 instead of zero', 'بدء المحور الرأسي من ١٫٩٥ بدل الصفر'], ['Lying about the 2.10 price', 'الكذب في سعر ٢٫١٠'], ['Using two different currencies', 'استعمال عملتين مختلفتين']],
      [['What was the actual percentage increase from 2.00 to 2.10?', 'ما نسبة الزيادة الحقيقية من ٢٫٠٠ إلى ٢٫١٠؟'], ['5%', '٥٪'], ['50%', '٥٠٪'], ['300%', '٣٠٠٪']],
      [['What does “truncated” mean in this passage?', 'ما معنى “truncated” في النص؟'], ['Cut short', 'مبتور أو مقطوع'], ['Coloured brightly', 'ملون بسطوع'], ['Verified twice', 'متحقق منه مرتين']]
    ],
    ['In a short paragraph, explain how an honest chart can be made to mislead without changing any numbers. Then give one rule that readers should follow.', 'اشرح في فقرة قصيرة كيف يمكن تحويل رسم بياني صادق إلى مضلِّل دون تغيير الأرقام، واذكر قاعدة واحدة يجب أن يطبقها القارئ.'],
    [['Explained axis truncation or scale distortion clearly', 'شرحت بتر المحور أو تشويه المقياس بوضوح'], ['Noted that raw numbers remained unchanged', 'أشرت إلى بقاء الأرقام نفسها'], ['Stated a practical check for readers', 'ذكرت قاعدة عملية للقارئ']]);

  U('english', 'e10-read', ['Perspectives and measurement (Y10)', 'وجهات النظر والقياس'], 3, 10, true);
  enReader('e10.r1', ['Measuring a planet from one mountain', 'قياس كوكب من قمة جبل'], 'mountain',
    'Around the year 1020, Abū Rayḥān al-Bīrūnī stood near a fort in Nandana and wondered how to measure the Earth’s radius without trekking across a desert. First he measured the mountain’s height using two angle sightings from the flat plain below. Then he climbed to the summit and measured the tiny dip angle down to the flat horizon. With basic right-angled trigonometry, he solved for the Earth’s radius and landed within roughly one percent of the true modern value.',
    [
      [['Why was al-Bīrūnī’s method an advance over walking across a desert?', 'لماذا كانت طريقة البيروني تقدمًا على قطع الصحراء مشيًا؟'], ['It used geometry from one site instead of huge error-prone walks', 'استعملت الهندسة من موقع واحد بدل مسافات طويلة عرضة للخطأ'], ['It required a satellite', 'احتاجت قمرًا صناعيًا'], ['It assumed the Earth was flat', 'افترضت أن الأرض مسطحة']],
      [['What two measurements did he combine?', 'ما القياسان اللذان جمع بينهما؟'], ['The mountain’s height and the horizon dip angle', 'ارتفاع الجبل وزاوية انخفاض الأفق'], ['Wind speed and air pressure', 'سرعة الريح والضغط الجوي'], ['Shadow length and rainfall', 'طول الظل والمطر']],
      [['How accurate was his final answer?', 'ما مدى دقة نتيجته؟'], ['Within about one percent of modern measurements', 'ضمن نحو ١٪ من القياس الحديث'], ['Off by half', 'بعيدة بالنصف'], ['Impossible to calculate', 'استحال حسابها']]
    ]);
  enReader('e10.r2', ['Two voices on a new bypass', 'صوتان حول طريق جديد'], 'letter',
    'Voice 1: “Every morning, lorries rumble past our primary school, shaking the windows and coating the hedges in diesel soot. A bypass outside town will return quiet streets and clean air to our children.” Voice 2: “That bypass cuts straight through sixty acres of ancient orchard and wetland that soak up winter floods. Moving the traffic out of sight will not solve congestion if we build no buses or rail.”',
    [
      [['What is Voice 1’s strongest concern?', 'ما أبرز ما يقلق الصوت الأول؟'], ['Children’s safety, noise, and air quality near the school', 'سلامة الأطفال والضوضاء وجودة الهواء قرب المدرسة'], ['Saving farmland', 'حفظ الأراضي الزراعية'], ['Expanding lorry factories', 'توسيع مصانع الشاحنات']],
      [['What alternative does Voice 2 hint at?', 'إلى أي بديل يلمّح الصوت الثاني؟'], ['Better public transport such as buses or rail', 'نقل عام أفضل كالحافلات أو القطار'], ['Closing the school', 'إغلاق المدرسة'], ['Widening the town centre', 'توسيع وسط المدينة']],
      [['How do the two speakers differ in rhetorical focus?', 'كيف يختلف تركيز المتحدثين بلاغيًا؟'], ['Voice 1 appeals to immediate daily harm; Voice 2 stresses long-term ecological and systemic cost', 'يركز الأول على الضرر اليومي المباشر، والثاني على الكلفة البيئية والهيكلية طويلة الأمد'], ['Both agree completely', 'يتفقان تمامًا'], ['Neither gives any reason', 'لا يقدم أي منهما سببًا']]
    ],
    ['Write a balanced paragraph comparing both speakers’ arguments and explaining which piece of evidence would help a town council decide fairly.', 'اكتب فقرة متوازنة تقارن فيها حجتي المتحدثين وتوضح ما الدليل الذي يساعد المجلس البلدي على قرار عادل.'],
    [['Summarised both Voice 1 and Voice 2 fairly', 'لخّصت حجتي الصوتين بإنصاف'], ['Avoided caricaturing either side', 'تجنبت تشويه أي طرف'], ['Named concrete evidence needed to decide', 'ذكرت دليلًا عمليًا يلزم للقرار']]);

  U('english', 'e11-read', ['Rhetoric and heritage (Y11)', 'البلاغة والتراث'], 4, 11, true);
  enReader('e11.r1', ['The manuscripts of Timbuktu', 'مخطوطات تمبكتو'], 'books',
    'By the sixteenth century, Timbuktu sat where Saharan salt caravans met the Niger River, and books were traded alongside gold. Families preserved hundreds of thousands of manuscripts on law, medicine, poetry, astronomy, and grammar, copied in flowing West African scripts. Centuries later, when conflict threatened the city in 2012, librarians and ordinary neighbours risked their lives smuggling trunks of manuscripts out by donkey cart and riverboat to keep a civilisation’s memory alive.',
    [
      [['What does the comparison between books and gold suggest about sixteenth-century Timbuktu?', 'على ماذا تدل مقارنة الكتب بالذهب في تمبكتو؟'], ['Scholarship was prized as high wealth', 'كان العلم يُقدّر كثروة عالية'], ['Gold had no value there', 'لم يكن للذهب قيمة'], ['Only merchants could read', 'لم يقرأ إلا التجار']],
      [['Which subjects were represented in the manuscripts?', 'ما العلوم التي شملتها المخطوطات؟'], ['Law, medicine, poetry, astronomy, and grammar', 'الفقه والطب والشعر والفلك والنحو'], ['Only trade receipts', 'فواتير التجارة فقط'], ['Modern cinema', 'السينما الحديثة']],
      [['Why does the author end with the 2012 rescue?', 'لماذا ختم الكاتب بإنقاذ عام ٢٠١٢؟'], ['To show the living devotion people still hold for that heritage', 'ليُظهر استمرار إخلاص الناس لحفظ هذا التراث'], ['To prove manuscripts are fragile paper only', 'لإثبات أنها مجرد ورق'], ['To change the subject to boats', 'لتغيير الموضوع إلى القوارب']]
    ]);
  enReader('e11.r2', ['Reading a speech closely', 'قراءة خطبة بعناية'], 'scroll',
    '“We did not inherit this valley to strip it bare in a single generation. Look at the olive trees on the ridge: someone planted them knowing they would never sit in their shade. If we trade a century of clean water for five years of quick profit, what answer will we give our grandchildren when they ask what the river used to sound like?”',
    [
      [['What is the effect of the olive-tree image?', 'ما أثر صورة أشجار الزيتون؟'], ['It contrasts selfless long-term stewardship with short-term greed', 'تُقابل العناية طويلة الأمد بالجشع القصير'], ['It gives farming instructions', 'تعطي تعليمات زراعية'], ['It changes the topic to food', 'تحول الموضوع إلى الطعام']],
      [['Why does the speaker end with a rhetorical question?', 'لماذا ختم المتحدث بسؤال بلاغي؟'], ['To make listeners feel personal moral accountability', 'ليجعل السامعين يشعرون بمسؤولية أخلاقية شخصية'], ['Because the speaker forgot the answer', 'لأنه نسي الجواب'], ['To ask for a scientific measurement', 'لطلب قياس علمي']],
      [['Which rhetorical device appears in “a century of clean water for five years of quick profit”?', 'أي أسلوب بلاغي يظهر في مقابلة قرن من الماء بخمس سنوات من الربح؟'], ['Antithesis (sharp contrast)', 'المقابلة (التضاد الحاد)'], ['Onomatopoeia', 'المحاكاة الصوتية'], ['Footnoting', 'التهميش']]
    ],
    ['Analyse two language choices in the speech extract and explain how each persuades the audience.', 'حلّل اختيارين لغويين في مقطع الخطبة واشرح كيف يُقنع كل منهما المستمع.'],
    [['Quoted short phrases from the extract', 'اقتبست عبارات قصيرة من النص'], ['Explained the effect on the listener rather than only naming devices', 'شرحت الأثر في المستمع لا مجرد التسمية'], ['Connected both choices to the speaker’s core argument', 'ربطت الاختيارين بالحجة الرئيسة']]);

  U('english', 'e12-read', ['Critical reading and prose (Y12)', 'القراءة النقدية والنثر'], 4, 12, true);
  enReader('e12.r1', ['Ibn Khaldūn on how societies change', 'ابن خلدون وتبدّل العمران'], 'city',
    'Writing in 1377, ʿAbd ar-Raḥmān ibn Khaldūn grew dissatisfied with chronicles that merely listed kings and battles without asking why states rose or crumbled. In his Muqaddimah, he proposed that history follows observable social patterns. Tight-knit communities with strong solidarity (ʿaṣabiyyah) build new states, yet luxury and heavy taxation slowly erode that solidarity over generations. He also warned historians to test every report against what is physically and socially possible.',
    [
      [['What weakness did Ibn Khaldūn see in earlier historical chronicles?', 'ما القصور الذي رآه ابن خلدون في التواريخ السابقة؟'], ['They listed events without explaining underlying causes', 'سردت الأحداث دون تفسير أسبابها العميقة'], ['They were too short', 'كانت قصيرة جدًا'], ['They ignored kings', 'تجاهلت الملوك']],
      [['According to his model, what weakens a state over generations?', 'ما الذي يضعف الدولة عبر الأجيال في نموذجه؟'], ['Luxury and heavy taxation eroding social solidarity', 'الترف والضرائب الثقيلة التي تضعف العصبية'], ['Writing books', 'تأليف الكتب'], ['Building schools', 'بناء المدارس']],
      [['How should a historian evaluate an extraordinary claim, in his view?', 'كيف يقيّم المؤرخ خبرًا غريبًا في رأيه؟'], ['Check whether it is physically and socially plausible, not just who repeated it', 'يفحص إمكانه الطبيعي والاجتماعي لا مجرد تكرره'], ['Accept it if it sounds dramatic', 'يقبله إن كان مثيرًا'], ['Reject all written records', 'يرفض كل السجلات المكتوبة']]
    ],
    ['Explain why Ibn Khaldūn’s distinction between listing events and analysing causes still matters when reading modern history or news.', 'اشرح لماذا يظل تمييز ابن خلدون بين سرد الأحداث وتحليل الأسباب مهمًا عند قراءة التاريخ أو الأخبار اليوم.'],
    [['Contrasted surface chronology with causal analysis', 'فرّقت بين السرد السطحي وتحليل الأسباب'], ['Mentioned plausibility checking of sources', 'ذكرت فحص إمكان الخبر ونقد المصادر'], ['Applied the idea to a concrete modern example', 'طبّقت الفكرة على مثال معاصر']]);
  enReader('e12.r2', ['Close reading: quiet tension in prose', 'القراءة المتأنية: التوتر الهادئ في النثر'], 'lamp',
    '“The lantern had burned down to a blue thread. Across the courtyard, a gate latch clicked once and did not click again. Layla kept her pen steady on the ledger, though the ink had already dried on the nib, and listened to the wind count the palm fronds.”',
    [
      [['What does the dried ink on Layla’s nib reveal without stating it directly?', 'عمّا يكشف جفاف الحبر على سن القلم دون تصريح؟'], ['She has been frozen and listening intently for some time', 'أنها متجمدة وتنصت بشدة منذ مدة'], ['She ran out of paper', 'نفد ورقها'], ['She fell asleep', 'نامت']],
      [['Why does the single click that “did not click again” build suspense?', 'لماذا يصنع صوت المزلاج الذي لم يتكرر تشويقًا؟'], ['An unfinished sound suggests someone paused cautiously outside', 'الصوت غير المكتمل يوحي بأن أحدًا توقف بحذر في الخارج'], ['The gate is broken', 'البوابة مكسورة'], ['It was noon', 'كان الوقت ظهرًا']],
      [['Which literary technique is used in “the wind count the palm fronds”?', 'أي أسلوب أدبي في قول “الريح تعدّ سعف النخيل”؟'], ['Personification', 'التشخيص'], ['Hyperbole', 'المبالغة'], ['Statistic', 'الإحصاء']]
    ],
    ['Write a close-reading paragraph showing how the writer builds suspense through small physical details rather than melodrama.', 'اكتب فقرة قراءة متأنية تبين كيف بنى الكاتب التشويق بتفاصيل حسية دقيقة بدل التهويل.'],
    [['Analysed at least two specific images (lantern, latch, nib, wind)', 'حلّلت صورتين محددتين على الأقل'], ['Explained “show, don’t tell” effect on the reader', 'شرحت أثر الإيحاء على القارئ'], ['Used precise, concise analytical wording', 'استعملت لغة تحليلية دقيقة وموجزة']]);

  U('english', 'e13-read', ['Synthesis and academic reading (Y13)', 'التركيب والقراءة الأكاديمية'], 4, 13, true);
  enReader('e13.r1', ['When knowledge crosses languages', 'حين يعبر العلم بين اللغات'], 'books',
    'Translation is never a mechanical swap of one dictionary entry for another. When ninth-century scholars rendered Greek philosophy and Indian astronomy into Arabic, they had to coin precise new Arabic terms and test old diagrams against fresh observations. Three centuries later in Toledo and Sicily, Latin translators drew on those Arabic texts, inheriting not only ancient works but original Arabic commentaries and corrections. Every bridge of translation reshapes both sides.',
    [
      [['Why does the author reject the idea that translation is a “mechanical swap”?', 'لماذا يرفض الكاتب عدّ الترجمة استبدالًا آليًا؟'], ['Translators must invent exact terminology and interpret concepts', 'يحتاج المترجم لصك مصطلحات دقيقة وفهم المفاهيم'], ['Dictionaries did not exist', 'لم تكن المعاجم موجودة'], ['Languages never share ideas', 'لا تتشارك اللغات الأفكار']],
      [['What did Latin scholars receive besides ancient Greek texts?', 'ماذا تلقّى العلماء اللاتين بالإضافة إلى النصوص اليونانية القديمة؟'], ['Original Arabic commentaries, terms, and experimental corrections', 'شروحًا عربية أصيلة ومصطلحات وتصحيحات تجريبية'], ['Only poetry', 'الشعر فقط'], ['Blank parchment', 'رقوقًا فارغة']],
      [['What is the function of the opening sentence?', 'ما وظيفة الجملة الافتتاحية؟'], ['It states the central thesis developed by historical examples', 'تضع الأطروحة الرئيسة التي تطورها الأمثلة التاريخية'], ['It gives a personal anecdote', 'تروي قصة شخصية'], ['It lists dates', 'تسرد تواريخ']]
    ],
    ['In one structured paragraph, argue why accurate terminology matters when translating scientific or Islamic texts between Arabic and English.', 'في فقرة منظمة، بيّن لماذا تهم دقة المصطلح عند ترجمة النصوص العلمية أو الإسلامية بين العربية والإنجليزية.'],
    [['Made a clear thesis claim', 'وضعت أطروحة واضحة'], ['Gave a concrete example of a term that resists word-for-word translation', 'قدمت مثالًا ملموسًا لمصطلح يصعب ترجمته حرفيًا'], ['Concluded with the consequence for readers', 'ختمت بأثر ذلك على القارئ']]);
  enReader('e13.r2', ['Weighing competing studies', 'موازنة الدراسات المتعارضة'], 'microscope',
    'Study X surveyed 40 volunteers for two weeks and reported that drinking herbal tea doubled concentration scores, though participants knew whether they drank tea or water and the tea company funded the trial. Study Y followed 600 students for a semester with a blinded placebo drink and independent funding, finding a small, statistically uncertain difference. A careful reader does not average the two headlines; they weigh design, sample size, blinding, and conflict of interest.',
    [
      [['Which two flaws weaken Study X most seriously?', 'ما أبرز عيبين يضعفان الدراسة X؟'], ['Small unblinded sample and sponsor conflict of interest', 'عينة صغيرة غير معمّاة وتضارب مصالح الممول'], ['It lasted too long', 'استمرت مدة طويلة جدًا'], ['It used water', 'استعملت الماء']],
      [['Why is “averaging the two headlines” bad reasoning?', 'لماذا يُعدّ «أخذ متوسط العنوانين» استدلالًا ضعيفًا؟'], ['A weak, biased study does not deserve equal weight with a rigorous one', 'الدراسة الضعيفة المتحيزة لا تستحق وزن الدراسة المحكمة نفسه'], ['Averages are illegal in science', 'المتوسط ممنوع في العلم'], ['Both studies agreed', 'كلتا الدراستين متفقتان']],
      [['What does “blinded placebo” prevent?', 'ماذا يمنع «الغفل المعمّى»؟'], ['Expectation bias from knowing which drink was given', 'تحيز التوقع الناتج عن معرفة المشروب المعطى'], ['Measuring time', 'قياس الزمن'], ['Publishing results', 'نشر النتائج']]
    ],
    ['Write a short critical evaluation explaining which study deserves greater confidence and what question remains unanswered.', 'اكتب تقييمًا نقديًا قصيرًا يوضح أي الدراستين أجدر بالثقة وما السؤال الذي يبقى بلا جواب.'],
    [['Contrasted sample size, duration, blinding, and funding', 'قارنت حجم العينة والمدة والتعمية والتمويل'], ['Avoided overclaiming beyond what Study Y showed', 'تجنبت المبالغة بما يتجاوز نتائج الدراسة Y'], ['Identified a sensible next question', 'طرحت سؤالًا منطقيًا تاليًا']]);

  U('english', 'e14-read', ['University-level synthesis (Y14)', 'التركيب الجامعي'], 4, 14, true);
  enReader('e14.r1', ['Primary versus secondary sources', 'المصادر الأولية والثانوية'], 'books',
    'A fourteenth-century waqf deed recording how many loaves a hospital kitchen baked each day is a primary source: it was created inside the world being studied. A modern historian’s chapter interpreting that deed alongside tax ledgers is a secondary source. Primary sources bring immediacy and raw detail, yet they can still carry the writer’s bias or narrow view. Secondary sources supply context and comparison, yet they can misread the original. Strong scholarship uses both and checks each against the other.',
    [
      [['Why is a hospital waqf deed classed as a primary source?', 'لماذا يُعدّ صك وقف المستشفى مصدرًا أوليًا؟'], ['It was produced directly during the period under study', 'أُنتج مباشرة في الحقبة المدروسة'], ['It is written in modern English', 'مكتوب بالإنجليزية الحديثة'], ['It is guaranteed to have zero bias', 'مضمون أنه بلا أي تحيز']],
      [['What caution does the author give about primary sources?', 'ما التحذير الذي يذكره الكاتب عن المصادر الأولية؟'], ['They still reflect one writer’s perspective or bias', 'ما زالت تعكس زاوية نظر كاتبها أو تحيزه'], ['They are always forged', 'مزورة دائمًا'], ['They should never be quoted', 'لا ينبغي اقتباسها أبدًا']],
      [['How do primary and secondary sources complement each other?', 'كيف يتكامل المصدر الأولي والثانوي؟'], ['Primary gives firsthand evidence; secondary provides wider context and synthesis', 'الأولي يعطي دليلًا مباشرًا والثانوي يوفّر سياقًا أوسع وتركيبًا'], ['Secondary replaces primary completely', 'الثانوي يلغي الأولي تمامًا'], ['They serve identical roles', 'يؤديان الدور نفسه تمامًا']]
    ],
    ['Write a concise academic paragraph explaining how you would combine one primary and one secondary source when researching a historical topic.', 'اكتب فقرة أكاديمية موجزة تشرح كيف تجمع بين مصدر أولي وآخر ثانوي عند بحث موضوع تاريخي.'],
    [['Distinguished primary and secondary accurately', 'ميّزت بين الأولي والثانوي بدقة'], ['Explained how each checks the limits of the other', 'وضّحت كيف يضبط كل منهما حدود الآخر'], ['Kept a formal, clear academic register', 'حافظت على أسلوب أكاديمي واضح ورصين']]);
  enReader('e14.r2', ['Concession and precision in argument', 'الاستدراك والدقة في الحجاج'], 'pencil',
    'Novice essays often shout in absolutes: “always”, “never”, “everybody knows”. A single counterexample shatters an absolute claim. Experienced writers qualify carefully (“in urban districts”, “under low-income conditions”) and concede the strongest point on the opposite side before answering it. Concession does not weaken an argument; it signals that the writer has actually thought past slogans.',
    [
      [['Why do words like “always” and “never” weaken an essay?', 'لماذا تضعف كلمات مثل “always” و“never” المقال؟'], ['One counterexample is enough to disprove them', 'يكفي مثال مضاد واحد لإبطالها'], ['They are spelled wrongly', 'هجاءها خاطئ'], ['They are too long', 'طويلة جدًا']],
      [['What does conceding an opponent’s strongest point show the reader?', 'ماذا يُظهر التسليم بأقوى نقطة للخصم للقارئ؟'], ['Intellectual honesty and deeper command of the subject', 'الأمانة الفكرية والتمكن الأعمق من الموضوع'], ['That the writer changed their mind', 'أن الكاتب غيّر رأيه'], ['That the writer has no thesis', 'أن الكاتب بلا أطروحة']],
      [['Which revision improves “Technology ruins childhood”?', 'أي تعديل يحسّن جملة «التقنية تفسد الطفولة»؟'], ['“Unstructured screen use can displace sleep and outdoor play in early childhood.”', '«قد يزاحم استعمال الشاشات غير المنضبط النوم واللعب الحر في الطفولة المبكرة.»'], ['“Technology always ruins every single child forever.”', '«التقنية تفسد كل طفل دائمًا إلى الأبد.»'], ['“Technology is bad.”', '«التقنية سيئة.»']]
    ],
    ['Take an overstated claim (“Homework never helps students learn”) and rewrite it into a nuanced 4-sentence argument that includes one fair concession.', 'خذ دعوى مبالغًا فيها وأعد صياغتها في حجة متزنة من ٤ جمل تتضمن استدراكًا منصفًا واحدًا.'],
    [['Replaced absolute wording with qualified precision', 'استبدلت التعميم المطلق بدقة متزنة'], ['Included a genuine concession to the other view', 'تضمنت استدراكًا حقيقيًا للرأي الآخر'], ['Answered the concession with a clear reasoned claim', 'ردّت على الاستدراك بدعوى معللة واضحة']]);

  /* ================= ARABIC GRADED READERS (Years 3 to 14) ================= */

  U('arabic', 'ar3-read', ['My first Arabic stories (Y3)', 'قصصي العربية الأولى'], 1, 3, true);
  arReader('ar3.r1', ['In the garden', 'فِي الحَدِيقَةِ'], 'flower',
    'ذَهَبَ يُوسُفُ إِلَى الحَدِيقَةِ الصَّغِيرَةِ. رَأَى شَجَرَةً كَبِيرَةً وَزَهْرَةً حَمْرَاءَ. سَقَى يُوسُفُ الزَّهْرَةَ بِالمَاءِ، وَقَالَ: الحَمْدُ لِلَّهِ.',
    ['Read each vocalised word slowly, or tap Listen.', 'اقرأ كل كلمة مضبوطة ببطء أو اضغط استمع.'],
    [
      [['Where did Yusuf go?', 'أَيْنَ ذَهَبَ يُوسُفُ؟'], ['To the garden', 'إِلَى الحَدِيقَةِ'], ['To the sea', 'إِلَى البَحْرِ'], ['To the market', 'إِلَى السُّوقِ']],
      [['What colour was the flower?', 'مَا لَوْنُ الزَّهْرَةِ؟'], ['Red', 'حَمْرَاءُ'], ['Blue', 'زَرْقَاءُ'], ['Yellow', 'صَفْرَاءُ']],
      [['What did Yusuf give the flower?', 'بِمَاذَا سَقَى يُوسُفُ الزَّهْرَةَ؟'], ['Water', 'بِالمَاءِ'], ['Milk', 'بِالحَلِيبِ'], ['Sand', 'بِالرَّمْلِ']]
    ]);
  arReader('ar3.r2', ['Morning at home', 'صَبَاحٌ فِي البَيْتِ'], 'bread',
    'اِسْتَيْقَظَتْ مَرْيَمُ بَاكِرًا. غَسَلَتْ وَجْهَهَا وَيَدَيْهَا. أَكَلَتْ خُبْزًا وَتَمْرًا مَعَ أُسْرَتِهَا، ثُمَّ قَرَأَتْ كِتَابًا جَمِيلًا.',
    ['Notice the feminine verb endings (ـتْ).', 'لاحظ تاء التأنيث في آخر الفعل الماضي.'],
    [
      [['When did Maryam wake up?', 'مَتَى اسْتَيْقَظَتْ مَرْيَمُ؟'], ['Early', 'بَاكِرًا'], ['At night', 'لَيْلًا'], ['At noon', 'ظُهْرًا']],
      [['What did she eat?', 'مَاذَا أَكَلَتْ؟'], ['Bread and dates', 'خُبْزًا وَتَمْرًا'], ['Fish and rice', 'سَمَكًا وَأَرُزًّا'], ['Only apples', 'تُفَّاحًا فَقَطْ']],
      [['What did she do after breakfast?', 'مَاذَا فَعَلَتْ بَعْدَ الطَّعَامِ؟'], ['She read a book', 'قَرَأَتْ كِتَابًا'], ['She went back to sleep', 'نَامَتْ مِنْ جَدِيدٍ'], ['She lost her bag', 'أَضَاعَتْ حَقِيبَتَهَا']]
    ]);

  U('arabic', 'ar4-read', ['Short Arabic readings (Y4)', 'قراءات عربية قصيرة'], 2, 4, true);
  arReader('ar4.r1', ['The honest boy', 'الوَلَدُ الأَمِينُ'], 'pencil',
    'وَجَدَ بِلَالٌ قَلَمًا جَدِيدًا عَلَى الأَرْضِ فِي المَدْرَسَةِ. لَمْ يَأْخُذْهُ إِلَى بَيْتِهِ، بَلْ سَلَّمَهُ إِلَى المُعَلِّمِ. فَرِحَ صَاحِبُ القَلَمِ وَشَكَرَ بِلَالًا عَلَى أَمَانَتِهِ.',
    ['Read carefully and notice the past verbs.', 'اقرأ بعناية ولاحظ الأفعال الماضية.'],
    [
      [['What did Bilal find?', 'مَاذَا وَجَدَ بِلَالٌ؟'], ['A new pen', 'قَلَمًا جَدِيدًا'], ['A large book', 'كِتَابًا كَبِيرًا'], ['A red bag', 'حَقِيبَةً حَمْرَاءَ']],
      [['Who did he give it to?', 'إِلَى مَنْ سَلَّمَهُ؟'], ['The teacher', 'إِلَى المُعَلِّمِ'], ['His little brother', 'إِلَى أَخِيهِ'], ['Nobody', 'إِلَى أَحَدٍ']],
      [['Why did the owner thank Bilal?', 'لِمَاذَا شَكَرَ صَاحِبُ القَلَمِ بِلَالًا؟'], ['For his honesty', 'عَلَى أَمَانَتِهِ'], ['For drawing a picture', 'لِأَنَّهُ رَسَمَ صُورَةً'], ['For lending him money', 'لِأَنَّهُ أَقْرَضَهُ مَالًا']]
    ]);
  arReader('ar4.r2', ['Rain and the farmer', 'المَطَرُ وَالفَلَّاحُ'], 'rain',
    'نَزَلَ المَطَرُ مِنَ السَّمَاءِ بَعْدَ أَيَّامٍ حَارَّةٍ. شَرِبَتِ الأَرْضُ العَطْشَى، وَنَمَتِ السَّنَابِلُ الخَضْرَاءُ فِي الحَقْلِ. رَفَعَ الفَلَّاحُ يَدَيْهِ وَدَعَا اللَّهَ أَنْ يَجْعَلَهُ صَيِّبًا نَافِعًا.',
    ['Look for the sun and moon letters in ال.', 'انتبه للحروف الشمسية والقمرية مع أل.'],
    [
      [['How had the days been before the rain?', 'كَيْفَ كَانَتِ الأَيَّامُ قَبْلَ المَطَرِ؟'], ['Hot', 'حَارَّةً'], ['Snowy', 'مُثْلِجَةً'], ['Very cold', 'بَارِدَةً جِدًّا']],
      [['What grew in the field?', 'مَاذَا نَمَا فِي الحَقْلِ؟'], ['Green ears of wheat', 'السَّنَابِلُ الخَضْرَاءُ'], ['Tall buildings', 'مَبَانٍ طَوِيلَةٌ'], ['Dry stones', 'أَحْجَارٌ جَافَّةٌ']],
      [['What did the farmer do?', 'مَاذَا فَعَلَ الفَلَّاحُ؟'], ['He made duʿāʾ for beneficial rain', 'دَعَا اللَّهَ أَنْ يَجْعَلَهُ صَيِّبًا نَافِعًا'], ['He closed his field', 'أَغْلَقَ حَقْلَهُ'], ['He left the village', 'تَرَكَ القَرْيَةَ']]
    ]);

  U('arabic', 'ar5-read', ['Everyday Arabic stories (Y5)', 'حكايات عربية ميسّرة'], 2, 5, true);
  arReader('ar5.r1', ['Visiting grandfather', 'زِيَارَةُ الجَدِّ'], 'date',
    'فِي يَوْمِ الجُمُعَةِ زُرْنَا جَدَّنَا فِي القَرْيَةِ. جَلَسْنَا تَحْتَ النَّخْلَةِ العَالِيَةِ، وَقَدَّمَ لَنَا تَمْرًا وَمَاءً بَارِدًا. حَكَى لَنَا جَدُّنَا قَصَصًا عَنْ طُفُولَتِهِ، وَعَلَّمَنَا كَيْفَ نَعْتَنِي بِالأَشْجَارِ.',
    ['Notice the plural “we” verbs ending in ـنَا.', 'لاحظ ضمير المتكلمين (نا) في الأفعال والأسماء.'],
    [
      [['Which day did the family visit grandfather?', 'فِي أَيِّ يَوْمٍ زَارُوا الجَدَّ؟'], ['Friday', 'يَوْمَ الجُمُعَةِ'], ['Monday', 'يَوْمَ الاِثْنَيْنِ'], ['Wednesday', 'يَوْمَ الأَرْبِعَاءِ']],
      [['Where did they sit?', 'أَيْنَ جَلَسُوا؟'], ['Under the tall palm tree', 'تَحْتَ النَّخْلَةِ العَالِيَةِ'], ['Inside a train', 'دَاخِلَ القِطَارِ'], ['On a boat', 'عَلَى السَّفِينَةِ']],
      [['What did grandfather teach them?', 'مَاذَا عَلَّمَهُمُ الجَدُّ؟'], ['How to care for trees', 'كَيْفَ يَعْتَنُونَ بِالأَشْجَارِ'], ['How to drive a bus', 'كَيْفَ يَقُودُونَ حَافِلَةً'], ['How to bake bread', 'كَيْفَ يَخْبِزُونَ الخُبْزَ']]
    ]);
  arReader('ar5.r2', ['The bee and the hive', 'النَّحْلَةُ وَالخَلِيَّةُ'], 'bee',
    'تَخْرُجُ النَّحْلَةُ كُلَّ صَبَاحٍ تَبْحَثُ عَنِ الأَزْهَارِ. تَجْمَعُ الرَّحِيقَ بِجِدٍّ وَنِظَامٍ، ثُمَّ تَعُودُ إِلَى الخَلِيَّةِ لِتَصْنَعَ العَسَلَ. يَعْمَلُ النَّحْلُ مَعًا فِي تَعَاوُنٍ عَجِيبٍ يَدُلُّ عَلَى إِتْقَانِ الخَالِقِ سُبْحَانَهُ.',
    ['Notice the present-tense verbs starting with تَـ and يَـ.', 'لاحظ الأفعال المضارعة التي تبدأ بالتاء والياء.'],
    [
      [['When does the bee go out?', 'مَتَى تَخْرُجُ النَّحْلَةُ؟'], ['Every morning', 'كُلَّ صَبَاحٍ'], ['Only at midnight', 'مُنْتَصَفَ اللَّيْلِ فَقَطْ'], ['Once a year', 'مَرَّةً فِي السَّنَةِ']],
      [['What does she collect from flowers?', 'مَاذَا تَجْمَعُ مِنَ الأَزْهَارِ؟'], ['Nectar', 'الرَّحِيقَ'], ['Stones', 'الحِجَارَةَ'], ['Salt', 'المِلْحَ']],
      [['What lesson does the beehive show?', 'عَلَى مَاذَا يَدُلُّ تَعَاوُنُ النَّحْلِ؟'], ['Order, teamwork, and the perfection of Allah’s creation', 'النِّظَامِ وَالتَّعَاوُنِ وَإِتْقَانِ الخَالِقِ'], ['Working without order', 'العَمَلِ بِلَا نِظَامٍ'], ['Sleeping all day', 'النَّوْمِ طَوَالَ اليَوْمِ']]
    ]);

  U('arabic', 'ar6-read', ['Reading Arabic to learn (Y6-Y7)', 'القراءة العربية للمعرفة'], 2, 6, true);
  arReader('ar6.r1', ['The library of Cordoba', 'مَكْتَبَةُ قُرْطُبَةَ'], 'books',
    'كَانَتْ قُرْطُبَةُ فِي الأَنْدَلُسِ مَدِينَةً مَشْهُورَةً بِالعِلْمِ وَالكُتُبِ. ضَمَّتْ مَكْتَبَتُهَا الكُبْرَى مِئَاتِ الآلَافِ مِنَ المَخْطُوطَاتِ فِي الطِّبِّ وَالهَنْدَسَةِ وَاللُّغَةِ. وَكَانَ الطُّلَّابُ يَسَافِرُونَ إِلَيْهَا مِنْ بِلَادٍ بَعِيدَةٍ لِطَلَبِ العِلْمِ.',
    ['Connect the roots you know: ك ت ب (writing), ع ل م (knowledge), ط ب ب (medicine).', 'اربط الكلمات بجذورها: ك ت ب، ع ل م، ط ب ب.'],
    [
      [['What was Cordoba famous for?', 'بِمَاذَا اشْتَهَرَتْ قُرْطُبَةُ؟'], ['Knowledge and books', 'بِالعِلْمِ وَالكُتُبِ'], ['Snowy mountains', 'بِالجِبَالِ الثَّلْجِيَّةِ'], ['Gold mines only', 'بِمَنَاجِمِ الذَّهَبِ فَقَطْ']],
      [['What does مَخْطُوطَات mean?', 'مَا مَعْنَى المَخْطُوطَاتِ؟'], ['Handwritten manuscripts', 'الكُتُبِ المَكْتُوبَةِ بِاليَدِ'], ['Bridges', 'الجُسُورِ'], ['Ships', 'السُّفُنِ']],
      [['Why did students travel from distant lands?', 'لِمَاذَا سَافَرَ الطُّلَّابُ مِنْ بِلَادٍ بَعِيدَةٍ؟'], ['To seek knowledge', 'لِطَلَبِ العِلْمِ'], ['To sell salt', 'لِبَيْعِ المِلْحِ'], ['To watch sports', 'لِمُشَاهَدَةِ الرِّيَاضَةِ']]
    ]);
  arReader('ar6.r2', ['Water is a blessing', 'المَاءُ نِعْمَةٌ عَظِيمَةٌ'], 'drop',
    'المَاءُ أَسَاسُ الحَيَاةِ لِلْإِنْسَانِ وَالنَّبَاتِ وَالحَيَوَانِ. لَا يَسْتَغْنِي عَنْهُ بَيْتٌ وَلَا حَقْلٌ. وَقَدْ عَلَّمَنَا الإِسْلَامُ أَلَّا نُسْرِفَ فِي المَاءِ، حَتَّى عِنْدَ الوُضُوءِ، لِأَنَّ النِّعْمَةَ تُحْفَظُ بِالشُّكْرِ وَالاِقْتِصَادِ.',
    ['Notice how the sentence builds from fact to ethical lesson.', 'لاحظ انتقال النص من الحقيقة إلى القيمة الخلقية.'],
    [
      [['Who needs water to live?', 'مَنْ يَحْتَاجُ إِلَى المَاءِ لِلْحَيَاةِ؟'], ['People, plants, and animals', 'الإِنْسَانُ وَالنَّبَاتُ وَالحَيَوَانُ'], ['Only fish', 'الأَسْمَاكُ فَقَطْ'], ['Only trees', 'الأَشْجَارُ فَقَطْ']],
      [['What does نُسْرِفَ mean?', 'مَا مَعْنَى نُسْرِفَ؟'], ['Waste or use excessively', 'نُبَذِّرَ وَنُجَاوِزَ الحَدَّ'], ['Drink slowly', 'نَشْرَبَ بِبُطْءٍ'], ['Save carefully', 'نَحْفَظَ بِعِنَايَةٍ']],
      [['How is a blessing preserved, according to the passage?', 'كَيْفَ تُحْفَظُ النِّعْمَةُ بِحَسَبِ النَّصِّ؟'], ['Through gratitude and moderation', 'بِالشُّكْرِ وَالاِقْتِصَادِ'], ['By wasting it quickly', 'بِإِهْدَارِهَا سَرِيعًا'], ['By hiding it', 'بِإِخْفَائِهَا']]
    ]);

  U('arabic', 'ar7-read', ['Biographies in Arabic (Y7-Y8)', 'سِيَر ومطالعات عربية'], 2, 7, true);
  arReader('ar7.r1', ['Fāṭimah al-Fihrī and al-Qarawiyyīn', 'فَاطِمَةُ الفِهْرِيُّ وَالقَرَوِيِّين'], 'school',
    'بَنَتْ فَاطِمَةُ الفِهْرِيُّ جَامِعَ القَرَوِيِّينَ فِي مَدِينَةِ فَاسٍ بِالمَغْرِبِ مِنَ المَالِ الَّذِي وَرِثَتْهُ عَنْ وَالِدِهَا. تَحَوَّلَ الجَامِعُ إِلَى مَرْكَزٍ كَبِيرٍ لِلتَّعْلِيمِ، يَدْرُسُ فِيهِ الطُّلَّابُ القُرْآنَ وَالفِقْهَ وَاللُّغَةَ وَالحِسَابَ، وَمَا زَالَ قَائِمًا إِلَى اليَوْمِ.',
    ['Read with lighter vowel dependence and track the verb subjects.', 'اقرأ بتتبع الفاعل ومعنى الجملة الكلي.'],
    [
      [['In which city did Fāṭimah build al-Qarawiyyīn?', 'فِي أَيِّ مَدِينَةٍ بُنِيَ جَامِعُ القَرَوِيِّينَ؟'], ['Fez, Morocco', 'فَاسٍ بِالمَغْرِبِ'], ['Baghdad', 'بَغْدَادَ'], ['Damascus', 'دِمَشْقَ']],
      [['Where did the funds come from?', 'مِنْ أَيْنَ جَاءَ المَالُ الَّذِي بَنَتْ بِهِ؟'], ['Her inheritance from her father', 'مِمَّا وَرِثَتْهُ عَنْ وَالِدِهَا'], ['A bank loan', 'قَرْضٍ مَصْرِفِيٍّ'], ['A trade tax', 'ضَرِيبَةِ تِجَارَةٍ']],
      [['Which subjects were taught there?', 'مَا العُلُومُ الَّتِي دُرِّسَتْ فِيهِ؟'], ['Qurʾān, fiqh, language, and arithmetic', 'القُرْآنُ وَالفِقْهُ وَاللُّغَةُ وَالحِسَابُ'], ['Only painting', 'الرَّسْمُ فَقَطْ'], ['Only sailing', 'الإِبْحَارُ فَقَطْ']]
    ]);
  arReader('ar7.r2', ['The compass and the sea', 'البُوصَلَةُ وَالبَحْرُ'], 'compass',
    'قَبْلَ البُوصَلَةِ كَانَ البَحَّارَةُ يَعْتَمِدُونَ عَلَى النُّجُومِ لِمَعْرِفَةِ الاِتِّجَاهِ. فَإِذَا غَطَّتِ الغُيُومُ السَّمَاءَ ضَلُّوا الطَّرِيقَ. أَمَّا الإِبْرَةُ المَغْنَاطِيسِيَّةُ فَتُشِيرُ دَائِمًا إِلَى الشَّمَالِ، فَأَصْبَحَ السَّفَرُ البَحْرِيُّ أَكْثَرَ أَمَانًا.',
    ['Notice the cause-and-effect link فَـ (so / then).', 'لاحظ الفاء الرابطة بين السبب والنتيجة.'],
    [
      [['What did sailors rely on before the compass?', 'عَلَى مَاذَا اعْتَمَدَ البَحَّارَةُ قَبْلَ البُوصَلَةِ؟'], ['The stars', 'عَلَى النُّجُومِ'], ['Satellites', 'عَلَى الأَقْمَارِ الصِّنَاعِيَّةِ'], ['Road signs', 'عَلَى لَافِتَاتِ الطُّرُقِ']],
      [['When did star navigation fail?', 'مَتَى كَانَتِ المِلَاحَةُ بِالنُّجُومِ تَتَعَثَّرُ؟'], ['When clouds covered the sky', 'إِذَا غَطَّتِ الغُيُومُ السَّمَاءَ'], ['When the sea was calm', 'عِنْدَ هُدُوءِ البَحْرِ'], ['When the ship was new', 'إِذَا كَانَتِ السَّفِينَةُ جَدِيدَةً']],
      [['Which direction does the magnetic needle point?', 'إِلَى أَيِّ جِهَةٍ تُشِيرُ الإِبْرَةُ المَغْنَاطِيسِيَّةُ؟'], ['North', 'إِلَى الشَّمَالِ'], ['East', 'إِلَى الشَّرْقِ'], ['Downward', 'إِلَى الأَسْفَلِ']]
    ]);

  U('arabic', 'ar8-read', ['Connected Arabic prose (Y8-Y9)', 'نصوص عربية متصلة'], 3, 8, true);
  arReader('ar8.r1', ['Patience in seeking knowledge', 'الصبر في طلب العلم'], 'lantern',
    'لا ينال العلم إنسان مستعجل يريد الثمرة قبل الغرس. فالعلم كالشجرة التي تحتاج إلى سقي متواصل وعناية هادئة كل يوم. ومن واظب على القليل النافع، وجد بعد سنوات حصيلة عظيمة تدهش من حوله.',
    ['Transitioning to lightly vowelled Arabic: read by root and pattern.', 'نص عربي بلا تشكيل كامل: اعتمد على السياق والجذر والوزن.'],
    [
      [['What is knowledge compared to in the passage?', 'بماذا شُبِّه العلم في النص؟'], ['A tree needing steady daily watering', 'بشجرة تحتاج سقيًا متواصلًا وعناية يومية'], ['A flash of lightning', 'بوميض برق سريع'], ['A locked stone box', 'بصندوق حجري مغلق']],
      [['What does واظب mean?', 'ما معنى «واظب»؟'], ['Persevered steadily', 'داوم واستمر بانتظام'], ['Gave up quickly', 'استسلم سريعًا'], ['Argued loudly', 'جادل بصوت عالٍ']],
      [['What produces a great harvest over years?', 'ما الذي يصنع حصيلة عظيمة عبر السنوات؟'], ['Consistent small daily effort', 'المداومة على القليل النافع يوميًا'], ['Studying once a year', 'المذاكرة مرة واحدة في السنة'], ['Waiting for luck', 'انتظار الحظ']]
    ]);
  arReader('ar8.r2', ['Good company', 'الصحبة الصالحة'], 'heart',
    'يتأثر الإنسان بمن يجالسه أكثر مما يظن. فالصديق الصادق يذكّرك بالخير، وينصحك برفق إذا أخطأت، ويحفظ سرك في غيابك. ولذلك كان اختيار الصحبة من أهم القرارات في سن الشباب.',
    ['Notice the subject-verb order and attached pronouns (ـك، ـه).', 'لاحظ الضمائر المتصلة ومعانيها في الجمل.'],
    [
      [['How does a truthful friend act when you make a mistake?', 'كيف يتصرف الصديق الصادق إذا أخطأت؟'], ['Advises you gently', 'ينصحك برفق'], ['Mocks you publicly', 'يسخر منك علنًا'], ['Spreads your secret', 'يفشي سرك']],
      [['What does يحفظ سرك في غيابك mean?', 'ما معنى «يحفظ سرك في غيابك»؟'], ['Keeps your secret when you are absent', 'يصون سرك حين تغيب'], ['Forgets your name', 'ينسى اسمك'], ['Borrows your books', 'يستعير كتبك']],
      [['Why does the passage highlight youth?', 'لماذا خصّ النص سن الشباب؟'], ['Because choosing companions strongly shapes character', 'لأن اختيار الصحبة يؤثر بقوة في بناء الشخصية'], ['Because adults need no friends', 'لأن الكبار لا يحتاجون أصدقاء'], ['Because travel is difficult', 'لأن السفر صعب']]
    ]);

  U('arabic', 'ar10-read', ['Classical and modern essays (Y10-Y11)', 'مقالات عربية فصيحة'], 3, 10, true);
  arReader('ar10.r1', ['The craft of listening', 'فنّ الإنصات'], 'ear',
    'يحسب كثير من الناس أن البلاغة كلها في كثرة الكلام، غير أن الحكماء عرفوا أن حسن الإنصات نصف الفهم. فمن يستمع ليفهم، لا ليردّ بسرعة، يلتقط ما وراء الكلمات، ويجيب بكلام قليل يصيب المقصود.',
    ['Read unvowelled formal Arabic and identify the contrast (غير أن).', 'اقرأ الفصحى غير المشكولة ولاحظ أداة الاستدراك (غير أن).'],
    [
      [['What common misconception does the opening sentence correct?', 'ما التصور الشائع الذي تصححه الجملة الأولى؟'], ['That eloquence means talking a lot', 'أن البلاغة تعني كثرة الكلام'], ['That writing is useless', 'أن الكتابة غير نافعة'], ['That silence is rude', 'أن الصمت غير لائق']],
      [['What distinguishes listening to understand from listening to reply?', 'ما الفرق بين الاستماع للفهم والاستماع للرد السريع؟'], ['The careful listener catches deeper meaning and answers concisely', 'المستمع للفهم يلتقط ما وراء الكلمات ويجيب بإيجاز مصيب'], ['The fast speaker always wins', 'المتكلم السريع يربح دائمًا'], ['There is no difference', 'لا فرق بينهما']],
      [['What does يصيب المقصود mean?', 'ما معنى «يصيب المقصود»؟'], ['Hits the exact point', 'يبلغ الهدف بدقة'], ['Misses the topic', 'يخطئ الموضوع'], ['Repeats the question', 'يكرر السؤال']]
    ],
    ['Write 3 to 5 sentences in Arabic (or bilingual) about a time good listening solved a misunderstanding.', 'اكتب ٣ إلى ٥ جمل بالعربية عن موقف حلّ فيه حسن الإنصات سوء فهم.'],
    [['Stated a clear situation', 'ذكرت موقفًا واضحًا'], ['Used at least two Arabic connectors (فـ، ثم، غير أن، لذلك)', 'استعملت أداتي ربط عربيتين على الأقل'], ['Drew a clear conclusion', 'ختمت بخلاصة واضحة']]);
  arReader('ar10.r2', ['Trust in commerce', 'الأمانة في التجارة'], 'scale',
    'تقوم الأسواق المزدهرة على الثقة قبل القوانين. فإذا صدق التاجر في وصف سلعته وبيّن عيبها قبل البيع، اطمأن المشتري وعاد إليه مرارًا. أما الغش فقد يجلب ربحًا عاجلًا، لكنه يهدم السمعة التي لا تُشترى بالمال.',
    ['Spot the economic and ethical vocabulary: أسواق، سلعة، عيب، غش، سمعة.', 'تعرّف مفردات التجارة والأخلاق في النص.'],
    [
      [['What sustains flourishing markets first, according to the text?', 'على ماذا تقوم الأسواق المزدهرة أولًا؟'], ['Trust', 'على الثقة'], ['Advertising only', 'على الإعلان فقط'], ['High prices', 'على الأسعار المرتفعة']],
      [['What should an honest merchant disclose before a sale?', 'ما الذي يبيّنه التاجر الصادق قبل البيع؟'], ['Any defect in the goods', 'عيب السلعة إن وجد'], ['His private diary', 'يومياته الخاصة'], ['His rival’s address', 'عنوان منافسه']],
      [['What is the long-term consequence of cheating (الغش)?', 'ما عاقبة الغش على المدى البعيد؟'], ['It destroys a reputation money cannot buy', 'يهدم السمعة التي لا تُشترى بالمال'], ['It doubles loyal customers', 'يضاعف الزبائن الأوفياء'], ['It lowers taxes', 'يخفض الضرائب']]
    ]);

  U('arabic', 'ar12-read', ['Analytical Arabic reading (Y12-Y14)', 'قراءة عربية تحليلية متقدمة'], 4, 12, true);
  arReader('ar12.r1', ['Language and identity', 'اللغة والهوية'], 'book',
    'ليست اللغة مجرد أداة لنقل المعلومات اليومية، بل هي وعاء الذاكرة والتاريخ وطريقة النظر إلى العالم. وحين يقرأ الشاب العربي نصوص تراثه بلغتها الأصلية، يدرك دلالات وتراكيب لا تنقلها الترجمة مهما بلغت دقتها. والعناية بالفصحى لا تعني الانغلاق عن اللغات الأخرى، بل امتلاك جذر راسخ يمكّن صاحبه من الحوار الواثق مع العالم.',
    ['Advanced unvowelled essay: identify the thesis, contrast, and balanced conclusion.', 'مقال فصيح متقدم: حدّد الأطروحة والاستدراك والخاتمة المتوازنة.'],
    [
      [['How does the writer describe language beyond a tool for information?', 'كيف وصف الكاتب اللغة فوق كونها أداة معلومات؟'], ['As a vessel of memory, history, and worldview', 'وعاء الذاكرة والتاريخ وطريقة النظر إلى العالم'], ['As a barrier to science', 'حاجز أمام العلم'], ['As a passing fashion', 'موضة عابرة']],
      [['Does caring for Arabic mean rejecting other languages here?', 'هل تعني العناية بالفصحى رفض اللغات الأخرى في النص؟'], ['No: strong roots enable confident dialogue with the world', 'لا، بل تمنح جذرًا راسخًا للحوار الواثق مع العالم'], ['Yes, completely', 'نعم تمامًا'], ['Only for poets', 'للشعراء فقط']],
      [['What does وعاء mean literally and metaphorically here?', 'ما معنى «وعاء» في النص؟'], ['Container / vessel', 'إناء يحفظ ما بداخله'], ['Road', 'طريق'], ['Key', 'مفتاح']]
    ],
    ['Write a short Arabic paragraph explaining one benefit of reading Arabic sources in their original language.', 'اكتب فقرة عربية قصيرة تشرح فائدة واحدة من قراءة النصوص العربية بلغتها الأصلية.'],
    [['Opened with a clear topic sentence', 'بدأت بجملة موضوع واضحة'], ['Gave a concrete example', 'قدمت مثالًا محددًا'], ['Checked agreement of gender and number', 'راجعت المطابقة في التذكير والتأنيث والعدد']]);
  arReader('ar12.r2', ['Verifying news in a fast age', 'التثبت من الأخبار في عصر السرعة'], 'notebook',
    'تنتقل الأخبار اليوم بين القارات في ثوانٍ معدودة، غير أن سرعة النشر لا تعني صحة الخبر. وكثيرًا ما تُقتطع عبارة من سياقها أو تُنسب صورة قديمة إلى حدث جديد لإثارة الغضب. والتثبت قبل النقل أدب إسلامي أصيل وعقلية علمية راشدة تحمي المجتمع من الشائعات.',
    ['Modern journalism register: note passive verbs (تُقتطع، تُنسب) and abstract nouns (التثبت، الشائعات).', 'أسلوب الصحافة الفصيحة: لاحظ الأفعال المبنية للمجهول والمصادر.'],
    [
      [['What two distortions are mentioned in fast online news?', 'ما الصورتان المذكورتان لتحريف الأخبار السريعة؟'], ['Quoting out of context and reusing old images for new events', 'اقتطاع عبارة من سياقها ونسبة صورة قديمة لحدث جديد'], ['Printing on paper and translating', 'الطباعة على الورق والترجمة'], ['Using headlines and dates', 'استعمال العناوين والتواريخ']],
      [['What does التثبت mean?', 'ما معنى «التثبت»؟'], ['Verifying carefully before sharing', 'التحقق والتأكد قبل النقل'], ['Sharing instantly', 'النشر فورًا'], ['Ignoring all news', 'تجاهل كل الأخبار']],
      [['How does the writer frame verification?', 'كيف قدّم الكاتب التثبت؟'], ['As both an authentic Islamic ethic and sound scientific thinking', 'أدب إسلامي أصيل وعقلية علمية راشدة'], ['As only a legal rule for courts', 'قاعدة قضائية فقط'], ['As an outdated habit', 'عادة قديمة']]
    ],
    ['Write 4 sentences in Arabic outlining a practical 3-step habit for verifying a forwarded message before sharing it.', 'اكتب ٤ جمل بالعربية تضع فيها عادة عملية من ٣ خطوات للتثبت من رسالة قبل إعادة إرسالها.'],
    [['Included 3 clear verification steps', 'تضمنت ٣ خطوات واضحة للتثبت'], ['Used formal clear Arabic phrasing', 'استعملت فصحى واضحة سليمة'], ['Ended with why it protects the community', 'ختمت بأثر ذلك في حماية المجتمع']]);
})();
