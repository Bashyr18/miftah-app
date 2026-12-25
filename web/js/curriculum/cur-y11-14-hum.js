/* Closing upper-school Humanities, Living Islam, Arabic, English, and Dynamic Computing & Engineering gaps (Years 11 to 14).
   Every skill uses verified art keys, bilingual EN/AR explanations, worked examples, misconceptions, or guided writing rubrics (C.study).
   Islamic topics cover verified classical methodology and ethics; complex personal rulings are referred to qualified scholars. */
(function () {
  'use strict';
  var C = window.C, U = C.yunit, Topic = C.topic, Study = C.study, P = C.padQ, X = C.exprQ;

  /* ================= ARABIC: YEARS 11 TO 14 ================= */
  U('arabic', 'y11a', ['Morphology and syntax (Y11)', 'الصرف والإعراب (السنة ١١)'], 4, 11, true);

  Topic('y11a.sarf1', ['Verb forms II to IV', 'أوزان الأفعال المزيدة (فعّل، فاعل، أفعل)'], 'books', [
    ['Arabic builds rich verbs from a 3-letter root. Form II (فَعَّلَ) intensifies or makes transitive (عَلِمَ knew -> عَلَّمَ taught). Form III (فَاعَلَ) expresses mutual action (كَتَبَ -> كَاتَبَ corresponded). Form IV (أَفْعَلَ) is often causative (خَرَجَ went out -> أَخْرَجَ brought out).', 'تُبنى معانٍ غنية من الجذر الثلاثي: فَعَّلَ للتعدية والتكثير (علّم)، وفَاعَلَ للمشاركة (كاتب)، وأَفْعَلَ للتعدية غالبًا (أخرج).'],
    ['Worked: From root ن-ز-ل (descend): نَزَلَ went down (I), أَنْزَلَ sent down (IV), نَزَّلَ sent down gradually (II).', 'مثال محلول: من الجذر ن-ز-ل: نَزَلَ (مجرد)، أَنْزَلَ (أفعل)، نَزَّلَ (فعّل للتدريج والتكثير).'],
    ['Watch out: Form II and Form IV can both be transitive, yet Form II often adds repetition or gradualness.', 'انتبه: قد يشترك فَعَّلَ وأَفْعَلَ في التعدية، لكن فَعَّلَ كثيرًا ما يدل على التكثير أو التدريج.']
  ], [
    [['From عَلِمَ (knew), what does Form II عَلَّمَ express?', 'من عَلِمَ، ماذا يفيد وزن فَعَّلَ في «عَلَّمَ»؟'], ['He taught (made someone know)', 'التعدية: جعل غيره يعلم'], ['He forgot', 'النسيان'], ['He asked for knowledge', 'طلب العلم']],
    [['Which verb form expresses mutual action between two parties (e.g. سَاعَدَ, كَاتَبَ)?', 'أي وزن يدل على المشاركة بين طرفين مثل كَاتَبَ وسَاعَدَ؟'], ['Form III (فَاعَلَ)', 'وزن فَاعَلَ'], ['Form I (فَعَلَ)', 'وزن فَعَلَ'], ['Form IV (أَفْعَلَ)', 'وزن أَفْعَلَ']],
    [['From دَخَلَ (entered), Form IV أَدْخَلَ means:', 'من دَخَلَ، وزن أفعل «أَدْخَلَ» يفيد:'], ['He brought / let in', 'جعل غيره يدخل'], ['He left', 'خرج'], ['He stood still', 'وقف']]
  ]);

  Topic('y11a.sarf2', ['Verb forms V to X', 'أوزان الأفعال (تفعّل، تفاعل، استفعل)'], 'books', [
    ['Form V (تَفَعَّلَ) is the reflexive of Form II (عَلَّمَ taught -> تَعَلَّمَ learned). Form VI (تَفَاعَلَ) shows mutual action among people (تَعَاوَنَ cooperated). Form X (اِسْتَفْعَلَ) often expresses seeking or considering (اِسْتَغْفَرَ sought forgiveness, اِسْتَحْسَنَ considered good).', 'وزن تَفَعَّلَ مطاوع لـ فَعَّلَ (تعلّم)، وتَفَاعَلَ للتشارك (تعاون)، واِسْتَفْعَلَ للطلب أو الاعتقاد غالبًا (استغفر، استحسن).'],
    ['Worked: اِسْتَعْلَمَ comes from ع-ل-م with اِسْتَـ (Form X): to seek information / inquire.', 'مثال محلول: اِسْتَعْلَمَ على وزن استفعل من ع-ل-م، ومعناه طلب العلم أو الاستفسار.'],
    ['Watch out: the س and ت in اِسْتَفْعَلَ are prefixes, NOT part of the root. Strip them to find the 3 root letters.', 'انتبه: السين والتاء في «استفعل» زائدتان وليستا من أصل الجذر الثلاثي.']
  ], [
    [['What nuance does Form X (اِسْتَفْعَلَ) most commonly add, as in اِسْتَغْفَرَ?', 'ما المعنى الغالب لوزن اِسْتَفْعَلَ كما في «استغفر»؟'], ['Seeking or requesting the root action', 'طلب حدوث الفعل'], ['Repeating slowly', 'التكرار البطيء'], ['Denying the action', 'نفي الفعل']],
    [['From عَلَّمَ (taught), تَعَلَّمَ (Form V) means:', 'من عَلَّمَ، ماذا يعني وزن تَفَعَّلَ في «تَعَلَّمَ»؟'], ['He learned', 'تلقّى العلم بنفسه (تعلّم)'], ['He forgot', 'نسي'], ['He wrote', 'كتب']],
    [['What is the 3-letter root of اِسْتَقْبَلَ (welcomed / faced)?', 'ما الجذر الثلاثي للفعل «اِسْتَقْبَلَ»؟'], ['ق - ب - ل', 'ق - ب - ل'], ['س - ت - ق', 'س - ت - ق'], ['ت - ق - ب', 'ت - ق - ب']]
  ]);

  Topic('y11a.irab', ['Case endings: rafʿ, naṣb, jarr', 'الإعراب: الرفع والنصب والجر'], 'scroll', [
    ['In Arabic, case endings show each noun’s grammatical role even when word order shifts. Rafʿ (ـُ / و / ان) marks subjects; Naṣb (ـَ / ي / ين) marks direct objects and adverbs; Jarr (ـِ / ي / ين) follows prepositions and the second noun of iḍāfah.', 'تحدد علامات الإعراب وظيفة الاسم في الجملة: الرفع للفاعل والمبتدأ، والنصب للمفعول به، والجر بعد حرف الجر والمضاف إليه.'],
    ['Worked: كَتَبَ الطَّالِبُ الدَّرْسَ فِي الدَّفْتَرِ. الطَّالِبُ (subject, rafʿ -u), الدَّرْسَ (object, naṣb -a), الدَّفْتَرِ (after في, jarr -i).', 'مثال محلول: كَتَبَ الطَّالِبُ (فاعل مرفوع) الدَّرْسَ (مفعول به منصوب) فِي الدَّفْتَرِ (اسم مجرور).'],
    ['Watch out: sound masculine plurals use letters, not short vowels: الْمُسْلِمُونَ (rafʿ) vs الْمُسْلِمِينَ (naṣb and jarr).', 'انتبه: جمع المذكر السالم يُرفع بالواو (المسلمون) ويُنصب ويُجر بالياء (المسلمين).']
  ], [
    [['In سَاعَدَ الطَّبِيبُ الْمَرِيضَ, which noun is the direct object (manṣūb)?', 'في «ساعد الطبيبُ المريضَ»، أي اسم هو المفعول به المنصوب؟'], ['الْمَرِيضَ', 'الْمَرِيضَ'], ['الطَّبِيبُ', 'الطَّبِيبُ'], ['سَاعَدَ', 'سَاعَدَ']],
    [['Which case always follows a preposition like في or على?', 'ما الحالة الإعرابية للاسم بعد حرف الجر مثل «في» و«على»؟'], ['Jarr (genitive)', 'الجر'], ['Rafʿ (nominative)', 'الرفع'], ['Jazm (jussive)', 'الجزم']],
    [['In the sound masculine plural, which form is rafʿ (nominative)?', 'في جمع المذكر السالم، أي صيغة في حالة الرفع؟'], ['المُعَلِّمُونَ', 'المُعَلِّمُونَ'], ['المُعَلِّمِينَ', 'المُعَلِّمِينَ'], ['المُعَلِّمَ', 'المُعَلِّمَ']]
  ]);

  Topic('y11a.majhul', ['Active and passive voice', 'المبني للمعلوم والمبني للمجهول'], 'ink', [
    ['When the doer is unknown or left unstated, Arabic changes the verb’s internal vowels instead of adding a helper verb. Past passive: ضُمَّ أوله وكُسِرَ ما قبل آخره (كَتَبَ -> كُتِبَ). Present passive: ضُمَّ أوله وفُتِحَ ما قبل آخره (يَكْتُبُ -> يُكْتَبُ). The object steps into the subject’s slot (نائب فاعل, rafʿ).', 'يُبنى الماضي للمجهول بضم أوله وكسر ما قبل آخره (كُتِبَ)، والمضارع بضم أوله وفتح ما قبل آخره (يُكْتَبُ)، ويصير المفعول نائب فاعل مرفوعًا.'],
    ['Worked: فَتَحَ الْوَلَدُ الْبَابَ (active) becomes فُتِحَ الْبَابُ (passive: the door was opened). Notice الْبَابُ now takes dammah (-u).', 'مثال محلول: فَتَحَ الولدُ البابَ تصبح فُتِحَ البابُ (نائب فاعل مرفوع بالضمة).'],
    ['Watch out: in unvowelled Arabic, read the context carefully to spot whether a verb is active (يُعلّم) or passive (يُعلَّم).', 'انتبه: في النصوص غير المشكولة انتبه للسياق لتميز المبني للمعلوم من المبني للمجهول.']
  ], [
    [['What is the past passive of قَرَأَ (read)?', 'ما صيغة المبني للمجهول من الماضي «قَرَأَ»؟'], ['قُرِئَ', 'قُرِئَ'], ['قَرُأَ', 'قَرُأَ'], ['يَقْرَأُ', 'يَقْرَأُ']],
    [['In كُتِبَ الدَّرْسُ, what is the grammatical role of الدَّرْسُ?', 'في «كُتِبَ الدَّرْسُ»، ما إعراب «الدَّرْسُ»؟'], ['Nāʾib fāʿil (deputy subject, rafʿ)', 'نائب فاعل مرفوع'], ['Direct object (manṣūb)', 'مفعول به منصوب'], ['Preposition', 'حرف جر']],
    [['What is the present passive of يَفْهَمُ (understands)?', 'ما صيغة المبني للمجهول من المضارع «يَفْهَمُ»؟'], ['يُفْهَمُ', 'يُفْهَمُ'], ['يَفْهِمُ', 'يَفْهِمُ'], ['فَهِمَ', 'فَهِمَ']]
  ]);

  U('arabic', 'y12a', ['Style, rhetoric and argument (Y12)', 'الأساليب والبلاغة (السنة ١٢)'], 4, 12, true);

  Topic('y12a.shart', ['Conditional sentences', 'أسلوب الشرط'], 'bridge', [
    ['A conditional sentence pairs a condition (فعل الشرط) with a result (جواب الشرط). Jussive particles like إِنْ, مَنْ, مَتَى put both present verbs into jazm (sukūn or dropped ن). Non-jussive particles like إِذَا and لَوْ do not put verbs in jazm.', 'يتكون أسلوب الشرط من أداة وفعل شرط وجواب شرط. أدوات مثل إِنْ ومَنْ ومَتَى تجزم فعلين، أما إِذَا ولَوْ فغير جازمتين.'],
    ['Worked: مَنْ يَجْتَهِدْ يَنْجَحْ (Whoever works hard succeeds). Both verbs end in sukūn (jazm).', 'مثال محلول: مَنْ يَجْتَهِدْ يَنْجَحْ. الفعل الأول فعل الشرط مجزوم والثاني جوابه مجزوم.'],
    ['Watch out: إِذَا expresses a likely or expected event (“when / if”), whereas لَوْ expresses a contrary-to-fact “if only / had it been”.', 'انتبه: إِذَا تُستعمل لما يُتوقع وقوعه، أما لَوْ فحرف امتناع لامتناع غالبًا.']
  ], [
    [['In مَنْ يَزْرَعْ يَحْصُدْ, which verb is the result (جواب الشرط)?', 'في «مَنْ يَزْرَعْ يَحْصُدْ»، أيهما جواب الشرط؟'], ['يَحْصُدْ', 'يَحْصُدْ'], ['يَزْرَعْ', 'يَزْرَعْ'], ['مَنْ', 'مَنْ']],
    [['Which conditional particle is NON-jussive (غير جازمة)?', 'أي أداة شرط غير جازمة؟'], ['إِذَا', 'إِذَا'], ['إِنْ', 'إِنْ'], ['مَتَى', 'مَتَى']],
    [['Which particle expresses an unfulfilled “if” about the past?', 'أي أداة تفيد امتناع الجواب لامتناع الشرط في الماضي؟'], ['لَوْ', 'لَوْ'], ['مَنْ', 'مَنْ'], ['أَيْنَ', 'أَيْنَ']]
  ]);

  Topic('y12a.balagha1', ['Simile and metaphor in balāghah', 'التشبيه والاستعارة'], 'lamp', [
    ['Balāghah studies why an expression moves the mind. A simile (تَشْبِيه) compares two things with both named (العلم كالنور: knowledge is like light). A metaphor (اِسْتِعَارَة) drops one side and borrows its trait (أشرق العلم في المدينة: knowledge shone in the city).', 'التشبيه يجمع بين المشبه والمشبه به (العلم كالنور)، أما الاستعارة فتحذف أحد الطرفين وتبقي لازمة من لوازمه (أشرق العلم).'],
    ['Worked: الجندي أسدٌ في الشجاعة is a strong simile (تشبيه بليغ) because the tool كـ is omitted while both sides stay present.', 'مثال محلول: «الجندي أسدٌ» تشبيه بليغ حُذفت منه الأداة وبقي المشبه والمشبه به.'],
    ['Watch out: if BOTH things compared appear in the sentence, it is still تشبيه, not استعارة.', 'انتبه: ما دام المشبه والمشبه به مذكورين معًا فهو تشبيه لا استعارة.']
  ], [
    [['In «الكتابُ صديقٌ وفيٌّ», what rhetorical device is used?', 'في «الكتابُ صديقٌ وفيٌّ»، ما الصورة البلاغية؟'], ['Simile without particle (تشبيه بليغ)', 'تشبيه بليغ'], ['Antithesis (طباق)', 'طباق'], ['Question (استفهام)', 'استفهام']],
    [['In «ضحكت الأرض بعد المطر» (The earth laughed after rain), what device is used?', 'في «ضحكت الأرض بعد المطر»، ما الصورة البلاغية؟'], ['Metaphor (استعارة مكنية)', 'استعارة مكنية'], ['Literal report', 'خبر حقيقي مباشر'], ['Simple comparison with كـ', 'تشبيه بأداة']],
    [['What distinguishes استعارة from تشبيه?', 'ما الفرق الأساسي بين الاستعارة والتشبيه؟'], ['One side of the comparison is omitted', 'حذف أحد طرفي التشبيه'], ['It uses longer words', 'استعمال كلمات أطول'], ['It only appears in poetry', 'ورودها في الشعر فقط']]
  ]);

  Topic('y12a.balagha2', ['Antithesis and metonymy', 'الطباق والمقابلة والكناية'], 'scale', [
    ['Ṭibāq (طِباق) pairs two opposite words (الليل والنهار, night and day) to sharpen contrast. Muqābalah (مُقابلة) contrasts two or more meanings in order. Kināyah (كِناية) conveys a truth indirectly through a familiar sign (فلان كثير الرماد: much ash from cooking fires -> generous host).', 'الطباق جمع بين كلمتين متضادتين، والمقابلة بين معنيين أو أكثر ثم ضدها بالترتيب، والكناية تعبير يُراد به لازم معناه مع جواز المعنى الحقيقي.'],
    ['Worked: «العلم يرفع، والجهل يخفض» pairs العلم/الجهل and يرفع/يخفض in order: that is مقابلة.', 'مثال محلول: «العلم يرفع والجهل يخفض» فيه مقابلة بين معنيين وضدهما على الترتيب.'],
    ['Watch out: unlike metaphor, kināyah allows the literal scene to be true at the same time (a generous Arab host really did have lots of cooking ash!).', 'انتبه: في الكناية لا مانع من إرادة المعنى الحقيقي مع المعنى الملازم له.']
  ], [
    [['Pairing «الصِّدق» and «الكَذِب» in one sentence is an example of:', 'الجمع بين «الصدق» و«الكذب» في جملة واحدة يسمى:'], ['Ṭibāq (antithesis)', 'طباقًا'], ['Kināyah (metonymy)', 'كناية'], ['Repetition', 'تكرارًا']],
    [['Saying «فلانٌ بابُه مفتوحٌ للضيوف» to express hospitality is:', 'قولنا «فلانٌ بابه مفتوح للضيوف» دلالة على الكرم هو:'], ['Kināyah (metonymy)', 'كناية'], ['Ṭibāq', 'طباق'], ['Command', 'أمر']],
    [['What is muqābalah (مقابلة)?', 'ما هي المقابلة في البلاغة؟'], ['Contrasting two or more ideas with their opposites in order', 'الإتيان بمعنيين أو أكثر ثم بما يقابلهما على الترتيب'], ['Rhyming every line', 'تقفية كل سطر'], ['Using a single adjective', 'استعمال صفة واحدة']]
  ]);

  Study('y12a.connect', ['Formal discourse connectors', 'أدوات الربط في المقال الفصيح'], 'pencil', [
    ['Strong Arabic prose flows through precise connectors: غير أن / بيد أن (however), فضلًا عن ذلك (furthermore), بناءً على ذلك (consequently), من جهة أخرى (on the other hand).', 'تتماسك المقالة الفصيحة بأدوات ربط دقيقة: غير أن، فضلًا عن ذلك، بناءً على ذلك، من جهة أخرى.'],
    ['Worked: القراءة توسّع الأفق، فضلًا عن أنها تنمّي الثروة اللغوية؛ غير أن كثيرين يهملونها اليوم.', 'مثال محلول: القراءة توسّع الأفق، فضلًا عن أنها تنمّي الثروة اللغوية؛ غير أن كثيرين يهملونها اليوم.'],
    ['Watch out: avoid chaining every sentence with و... و... و... Choose the exact logical link (cause, contrast, or addition).', 'انتبه: لا تكتفِ بتكرار الواو في كل جملة؛ اختر أداة الربط التي تعبّر عن العلاقة المنطقية بدقة.']
  ], [
    [['Which connector signals contrast (“however”)?', 'أي أداة تفيد الاستدراك؟'], ['غير أن', 'غير أن'], ['فضلًا عن ذلك', 'فضلًا عن ذلك'], ['بناءً على ذلك', 'بناءً على ذلك']],
    [['Which connector introduces a result or conclusion?', 'أي أداة تمهّد لنتيجة؟'], ['بناءً على ذلك', 'بناءً على ذلك'], ['بيد أن', 'بيد أن'], ['رغم أن', 'رغم أن']]
  ],
  ['Write 4 Arabic sentences discussing why reading books still matters in a digital age, using at least three formal connectors (مثل: غير أن، فضلًا عن ذلك، بناءً على ذلك).', 'اكتب ٤ جمل عربية عن أهمية قراءة الكتب في العصر الرقمي مستعملًا ثلاث أدوات ربط فصيحة على الأقل.'],
  [['Used at least three distinct Arabic connectors accurately', 'استعملت ثلاث أدوات ربط فصيحة بدقة'], ['Each connector matched the logic (addition, contrast, or result)', 'وافقت كل أداة العلاقة المنطقية'], ['Sentences are clear and punctuated', 'الجمل واضحة ومضبوطة بالترقيم']]);

  U('arabic', 'y13a', ['Precision in classical and modern prose (Y13)', 'دقة التعبير العربي (السنة ١٣)'], 4, 13, true);

  Topic('y13a.hal', ['Ḥāl and tamyīz', 'الحال والتمييز'], 'lens', [
    ['Both ḥāl (الحال) and tamyīz (التمييز) are indefinite manṣūb nouns, yet they answer different questions. Ḥāl describes the state of a person or thing during an action (“how?”: دخل مبتسمًا, entered smiling). Tamyīz clarifies a vague number, measure, or comparison (“in what respect?”: أكثر علمًا, greater in knowledge).', 'الحال والتمييز اسمان نكرتان منصوبان، لكن الحال تبيّن الهيئة وقت الفعل (دخل مبتسمًا)، والتمييز يزيل إبهام عدد أو مقدار أو تفضيل (أكثر علمًا).'],
    ['Worked: اشتريتُ كيلوغرامًا عسلًا (عسلًا = tamyīz clarifying what the kilogram is). عاد المسافرُ سعيدًا (سعيدًا = ḥāl describing his state).', 'مثال محلول: اشتريتُ كيلوغرامًا عسلًا (تمييز)، وعاد المسافرُ سعيدًا (حال).'],
    ['Watch out: test by asking “كيف؟” (how?) for ḥāl vs “في أي شيء؟ / من أي نوع؟” for tamyīz.', 'انتبه: اختبر الجملة بسؤال «كيف؟» للحال، و«من أي نوع / في أي جهة؟» للتمييز.']
  ], [
    [['In «تكلّم الطالبُ واثقًا», what is واثقًا?', 'في «تكلّم الطالبُ واثقًا»، ما إعراب «واثقًا»؟'], ['Ḥāl (state, manṣūb)', 'حال منصوبة'], ['Tamyīz', 'تمييز'], ['Subject', 'فاعل']],
    [['In «الكتابُ أغنى فائدةً», what is فائدةً?', 'في «الكتابُ أغنى فائدةً»، ما إعراب «فائدةً»؟'], ['Tamyīz (specification, manṣūb)', 'تمييز منصوب'], ['Ḥāl', 'حال'], ['Preposition', 'حرف جر']],
    [['What case do both ḥāl and tamyīz take?', 'ما الحالة الإعرابية لكل من الحال والتمييز؟'], ['Naṣb (accusative)', 'النصب'], ['Rafʿ', 'الرفع'], ['Jarr', 'الجر']]
  ]);

  Topic('y13a.maf', ['Cognate and purpose objects', 'المفعول المطلق والمفعول لأجله'], 'scroll', [
    ['Mafʿūl muṭlaq (المفعول المطلق) is a verbal noun (maṣdar) from the same verb to emphasise, describe, or count it: اجتهد اجتهادًا عظيمًا. Mafʿūl li-ajlih (المفعول لأجله) gives the inner reason (“why?”): سافر طلبًا للعلم (travelled seeking knowledge).', 'المفعول المطلق مصدر من لفظ الفعل لتوكيده أو بيان نوعه أو عدده، والمفعول لأجله مصدر قلبي يبيّن سبب الفعل (لماذا؟).'],
    ['Worked: «فهمتُ الدرسَ فهمًا دقيقًا» (فهمًا = مفعول مطلق مبين للنوع). «أصغيتُ احترامًا للمعلم» (احترامًا = مفعول لأجله).', 'مثال محلول: فهمتُ الدرسَ فهمًا دقيقًا (مفعول مطلق)، وأصغيتُ احترامًا للمعلم (مفعول لأجله).'],
    ['Watch out: mafʿūl li-ajlih answers “why?” with a single manṣūb maṣdar without لِـ (if you write لِطلبِ العلم it becomes a prepositional phrase).', 'انتبه: المفعول لأجله مصدر منصوب بلا لام؛ فإذا دخلت اللام صار جارًا ومجرورًا.']
  ], [
    [['In «حفظتُ النصَّ حفظًا متقنًا», what is حفظًا?', 'في «حفظتُ النصَّ حفظًا متقنًا»، ما إعراب «حفظًا»؟'], ['Mafʿūl muṭlaq', 'مفعول مطلق'], ['Mafʿūl li-ajlih', 'مفعول لأجله'], ['Subject', 'فاعل']],
    [['In «وقفنا تقديرًا للضيف», what is تقديرًا?', 'في «وقفنا تقديرًا للضيف»، ما إعراب «تقديرًا»؟'], ['Mafʿūl li-ajlih (purpose)', 'مفعول لأجله'], ['Mafʿūl muṭlaq', 'مفعول مطلق'], ['Adjective', 'نعت']],
    [['Which question helps you identify mafʿūl li-ajlih?', 'أي سؤال يكشف لك المفعول لأجله؟'], ['Why? (لماذا؟)', 'لماذا؟'], ['Where? (أين؟)', 'أين؟'], ['How many? (كم؟)', 'كم؟']]
  ]);

  Topic('y13a.roots', ['Root extraction and classical lexicons', 'الجذور والمعاجم العربية'], 'book', [
    ['To look up an Arabic word in a dictionary, first take off the prefixes, suffixes and extra letters (سألتمونيها). That leaves the 3-letter root. If a weak letter (و or ي) is missing, the present tense or the plural will show it.', 'للبحث في المعجم جرّد الكلمة من حروف الزيادة، وردّ الألف إلى أصلها الواوي أو اليائي بالمضارع أو الجمع.'],
    ['Worked: مَكْتَبَة -> strip م and ة -> ك-ت-ب. اِسْتِقَامَة -> strip ا س ت ة -> ق-ا-م -> present يَقُومُ -> root ق-و-م.', 'مثال محلول: «استقامة» نجرّدها إلى ق-ا-م، ومضارعها يقوم، فالجذر ق-و-م.'],
    ['Watch out: do not guess the root from the first letter of the word! مُسْتَشْفَى is under ش-ف-ي, not م.', 'انتبه: لا تبحث بحرف الميم في «مستشفى»، بل جرّدها إلى الجذر ش-ف-ي.']
  ], [
    [['What is the 3-letter root of مَدْرَسَة (school)?', 'ما الجذر الثلاثي لكلمة «مَدْرَسَة»؟'], ['د - ر - س', 'د - ر - س'], ['م - د - ر', 'م - د - ر'], ['ر - س - ة', 'ر - س - ة']],
    [['What is the root of اِسْتِفَادَة (benefiting), given the verb يُفِيدُ?', 'ما جذر «استفادة»؟'], ['ف - ي - د', 'ف - ي - د'], ['س - ف - د', 'س - ف - د'], ['ت - ف - د', 'ت - ف - د']],
    [['What is the root of مِيزَان (scale), whose verb is وَزَنَ?', 'ما جذر كلمة «ميزان»؟'], ['و - ز - ن', 'و - ز - ن'], ['م - ي - ز', 'م - ي - ز'], ['ز - ا - ن', 'ز - ا - ن']]
  ]);

  Study('y13a.summary', ['Summarising a classical paragraph', 'تلخيص نص عربي تراثي'], 'notebook', [
    ['Classical authors often use paired synonyms and balanced clauses. To summarise faithfully: (1) identify the single main claim, (2) keep key evidence or examples, (3) drop ornamental repetition while preserving accuracy.', 'يميل الأسلوب التراثي إلى الترادف والموازنة. للتلخيص الأمين: استخرج الفكرة المحورية، واحتفظ بالدليل الأساس، واحذف التكرار الزخرفي دون إخلال بالدقة.'],
    ['Passage: «اعلم أنَّ الوقتَ أنفسُ ما عُنيتَ بحفظه، وأسهلُ ما عليك ضياعُه؛ فإنْ صرفتَه في نافعٍ بقي أثرُه، وإنْ بدّدتَه في فضولٍ ذهب ولم يرجع.»', 'النص: «اعلم أنَّ الوقتَ أنفسُ ما عُنيتَ بحفظه، وأسهلُ ما عليك ضياعُه؛ فإنْ صرفتَه في نافعٍ بقي أثرُه، وإنْ بدّدتَه في فضولٍ ذهب ولم يرجع.»'],
    ['Watch out: a summary must never add your own opinion as if the original author said it.', 'انتبه: لا تُقحم رأيك الشخصي في التلخيص وكأنه من كلام المؤلف الأصلي.']
  ], [
    [['What contrast does the passage draw about time?', 'ما المقابلة التي يعقدها النص عن الوقت؟'], ['Precious to guard, yet easiest to lose', 'أنفس ما يُحفظ وأسهل ما يضيع'], ['Cheap to buy and easy to store', 'رخيص وسهل الادخار'], ['Useful only in youth', 'نافع في الصغر فقط']],
    [['What does «فضول» mean in this classical context?', 'ما المقصود بـ «فضول» في هذا السياق التراثي؟'], ['Unnecessary trifles', 'ما لا نفع فيه من الزوائد'], ['Curiosity for science', 'شغف العلم'], ['Extra money', 'مال إضافي']]
  ],
  ['Summarise the classical passage above in 2 clear sentences in your own words (Arabic or English), keeping its core contrast and warning.', 'لخّص النص التراثي السابق في جملتين واضحتين بأسلوبك مع الحفاظ على فكرته المحورية.'],
  [['Captured the central idea about the value of time', 'التقطت الفكرة المحورية عن قيمة الوقت'], ['Preserved the contrast between lasting benefit and irreversible waste', 'حافظت على المقابلة بين النفع الباقي والضياع'], ['Used concise wording without copying verbatim', 'صغت بأسلوب موجز دون نسخ حرفي']]);

  U('arabic', 'y14a', ['University-level Arabic fluency (Y14)', 'العربية للجامعة والحياة (السنة ١٤)'], 4, 14, true);

  Topic('y14a.register', ['Registers of Arabic prose', 'مستويات الفصحى: الصحفي والأكاديمي والتراثي'], 'books', [
    ['Modern Standard Arabic spans distinct registers. Journalistic Arabic favours front-loaded verbal headlines and concise clauses; academic Arabic defines terms and hedges claims carefully; classical prose uses rich root-based idioms and rhetorical balance.', 'تتنوع الفصحى بحسب المقام: فلغة الصحافة موجزة خبرية، والأكاديمية دقيقة التعريف والبرهان، والتراثية غنية بالإيجاز والتصوير.'],
    ['Worked: Journalistic «أفادت تقارير حديثة بأن...» vs Academic «تُظهر البيانات التجريبية علاقة دالة بين...»', 'مثال محلول: الصحفي «أفادت تقارير بأن...» مقابل الأكاديمي «تُظهر النتائج التجريبية علاقة بين...».'],
    ['Watch out: mixing slang into an academic essay weakens credibility, while overly archaic diction in a practical report obscures clarity.', 'انتبه: إقحام العامية يضعف البحث الأكاديمي، كما أن التقعر الغريب يُغمض التقرير العملي.']
  ], [
    [['Which phrase belongs most naturally to academic Arabic?', 'أي عبارة تنتمي بوضوح إلى الأسلوب الأكاديمي؟'], ['تشير النتائج إلى وجود علاقة بين المتغيرين', 'تشير النتائج إلى وجود علاقة بين المتغيرين'], ['يا سلام، شيء عجيب جدًا!', 'يا سلام، شيء عجيب جدًا!'], ['خبر عاجل وحصري الليلة!', 'خبر عاجل وحصري الليلة!']],
    [['Why should a writer match register to audience and purpose?', 'لماذا يراعي الكاتب مطابقة مستوى اللغة للمقام؟'], ['To communicate accurately and credibly', 'لتحقيق الدقة والوضوح والإقناع'], ['To make sentences harder to read', 'لتصعيب القراءة'], ['To avoid punctuation', 'لتجنب الترقيم']],
    [['Which register relies heavily on neutral reporting verbs like أفاد and أعلن?', 'أي مستوى يكثر فيه استعمال «أفاد» و«أعلن»؟'], ['Journalistic Arabic', 'اللغة الصحفية'], ['Classical poetry', 'الشعر الجاهلي'], ['Children’s lullabies', 'أغاني الأطفال']]
  ]);

  Topic('y14a.trans', ['Translating idioms faithfully', 'ترجمة التراكيب والتعبيرات الاصطلاحية'], 'worldmap', [
    ['Word-for-word translation breaks idioms. Translate the intended sense into natural phrasing in the target language. «أثلج صدري» literally says “froze my chest”, yet it expresses warmth and relief (“delighted my heart”).', 'الترجمة الحرفية تفسد التعبيرات الاصطلاحية. انقل المقصود بصياغة طبيعية في اللغة الهدف: «أثلج صدري» تعني أسعدني وطمأنني.'],
    ['Worked: «على قدم وساق» translates naturally as “in full swing”, not “on a foot and a leg”.', 'مثال محلول: «على قدم وساق» تُترجم إلى “in full swing” لا ترجمة حرفية.'],
    ['Watch out: false friends and calques sound unnatural; always read your finished translation aloud as an independent text.', 'انتبه: اقرأ ترجمتك بصوت مرتفع كنص مستقل لتتأكد من سلاستها الطبيعية.']
  ], [
    [['What is the natural English translation of «أثلج هذا الخبرُ صدري»?', 'ما الترجمة الطبيعية لعبارة «أثلج هذا الخبرُ صدري»؟'], ['This news warmed / delighted my heart', 'أثلج صدري = أسعدني وطمأنني (warmed my heart)'], ['This news froze my chest with ice', 'جمّد صدري بالثلج'], ['This news made me cold', 'أشعرني بالبرد']],
    [['How should you render «العمل يسير على قدم وساق» in English?', 'كيف تُترجم «العمل يسير على قدم وساق»؟'], ['Work is in full swing', 'Work is in full swing'], ['Work walks on one leg', 'Work walks on one leg'], ['Work has stopped', 'Work has stopped']],
    [['What is the best final check on a translation?', 'ما أفضل اختبار أخير للترجمة؟'], ['Does it read naturally while preserving the original sense?', 'هل تقرأ بسلاسة مع الأمانة للمعنى الأصلي؟'], ['Does it have the exact same word count?', 'هل تتطابق في عدد الكلمات؟'], ['Does every word stay in the exact same order?', 'هل بقي ترتيب الكلمات حرفيًا؟']]
  ]);

  Topic('y14a.rhetoric', ['Evaluating persuasion in Arabic essays', 'نقد الحجة في المقال العربي'], 'scale', [
    ['When reading an Arabic opinion piece, separate verified facts (حقائق) from value judgements (آراء) and watch for loaded labels, hasty generalisations (التعميم المتسرع), or appealing to fear instead of evidence.', 'عند قراءة مقال رأي، افصل بين الحقائق القابلة للتحقق والآراء، وانتبه للتعميم المتسرع أو التهويل العاطفي بدل البرهان.'],
    ['Worked: «كل الشباب لا يقرؤون اليوم» is a hasty generalisation; «تشير دراسة محلية إلى انخفاض وقت القراءة» is a testable claim.', 'مثال محلول: «كل الشباب لا يقرؤون» تعميم متسرع، أما «تشير دراسة إلى انخفاض وقت القراءة» فدعوى قابلة للفحص.'],
    ['Watch out: eloquent Arabic style can mask weak reasoning; judge the evidence as well as the prose.', 'انتبه: جمال الأسلوب لا يغني عن قوة الدليل؛ افحص الحجة كما تتذوق البيان.']
  ], [
    [['Which sentence commits a hasty generalisation (تعميم متسرع)?', 'أي جملة فيها تعميم متسرع؟'], ['جميع الطلبة يهملون القراءة تمامًا', 'جميع الطلبة يهملون القراءة تمامًا'], ['يواجه بعض الطلبة صعوبة في تنظيم الوقت', 'يواجه بعض الطلبة صعوبة في تنظيم الوقت'], ['أظهرت عينة من مئة طالب تحسنًا ملحوظًا', 'أظهرت عينة من مئة طالب تحسنًا ملحوظًا']],
    [['What should a critical reader check first in an opinion essay?', 'ما أول ما يفحصه القارئ الناقد في مقال الرأي؟'], ['Whether claims are backed by verifiable evidence', 'هل الدعاوى مدعومة بأدلة قابلة للتحقق'], ['Whether the font is decorative', 'هل الخط مزخرف'], ['Whether it uses rare words', 'هل يحتوي على كلمات غريبة']],
    [['Does polished style guarantee a true argument?', 'هل يضمن الأسلوب البليغ صحة الحجة؟'], ['No: style and truth must be evaluated separately', 'لا، يجب تقييم الأسلوب والدليل كل على حدة'], ['Yes, always', 'نعم دائمًا'], ['Only in short articles', 'في المقالات القصيرة فقط']]
  ]);

  Study('y14a.essay', ['Writing a structured Arabic argument', 'كتابة مقال عربي حجاجي'], 'ink', [
    ['A strong Arabic argumentative essay has four clear parts: (1) مقدمة framing the issue and thesis, (2) فقرة حجة with evidence or example, (3) مناقشة الرأي الآخر fairly, and (4) خاتمة synthesising your reasoned conclusion.', 'يقوم المقال الحجاجي على أربعة أركان: مقدمة تحدد القضية والأطروحة، وحجج مدعومة بأمثلة، ومناقشة منصفة للرأي المخالف، وخاتمة جامعة.'],
    ['Worked: Thesis -> «يمثّل التعليم المنزلي المنضبط خيارًا فاعلًا حين يتكامل مع منهج واضح ومجتمع داعم.»', 'مثال محلول: أطروحة واضحة ومحددة بدل عبارة عامة فضفاضة.'],
    ['Watch out: dismissing opposing views with insults weakens your own position; answer their strongest point calmly.', 'انتبه: تسفيه المخالف يُضعف حجتك؛ ناقش أقوى نقاطه بهدوء وإنصاف.']
  ], [
    [['Why include a counterargument paragraph in an Arabic essay?', 'لماذا نناقش الرأي المخالف في المقال الحجاجي؟'], ['To show fairness and strengthen your thesis by answering objections', 'لإظهار الإنصاف وتقوية الأطروحة بالرد على الاعتراضات'], ['To confuse the reader', 'لإرباك القارئ'], ['To fill extra lines', 'لملء الأسطر']],
    [['What belongs in the conclusion (الخاتمة)?', 'ماذا يوضع في الخاتمة؟'], ['A fresh synthesis of the main point and practical takeaway', 'خلاصة مركزة وتوصية عملية'], ['A brand-new unrelated topic', 'موضوع جديد لا صلة له بالمقال'], ['Copy-pasting the introduction word for word', 'نسخ المقدمة حرفيًا']]
  ],
  ['Write a structured short Arabic essay (6 to 8 sentences) on: «هل تغني الملخصات الرقمية عن قراءة الكتب الكاملة؟» Include thesis, one reason, one fair counter-point, and a conclusion.', 'اكتب مقالًا عربيًا حجاجيًا قصيرًا (٦ إلى ٨ جمل) حول: «هل تغني الملخصات الرقمية عن قراءة الكتب الكاملة؟» متضمنًا الأطروحة والدليل والرد على المخالف والخاتمة.'],
  [['Opened with a clear thesis answering the question', 'بدأت بأطروحة واضحة تجيب عن السؤال'], ['Supported the claim with a concrete reason or example', 'دعمت الرأي بدليل أو مثال محدد'], ['Acknowledged and answered a counter-point fairly', 'ناقشت رأيًا مخالفًا بإنصاف'], ['Closed with a concise concluding sentence', 'ختمت بخلاصة واضحة']]);

  /* ================= ENGLISH: YEARS 11 TO 14 ================= */
  U('english', 'y11e', ['Rhetoric, poetry and comparison (Y11)', 'البلاغة والشعر والمقارنة (السنة ١١)'], 4, 11, true);

  Topic('y11e.rhet', ['Ethos, pathos, and logos', 'أركان الإقناع: المصداقية والعاطفة والمنطق'], 'scale', [
    ['Effective non-fiction balances three appeals: ethos (credibility and fairness of the speaker), logos (evidence, numbers, and sound logic), and pathos (honest human stories that make the stakes felt).', 'يوازن النص الإقناعي المتين بين المصداقية (ethos) والمنطق والدليل (logos) والبعد الإنساني الصادق (pathos).'],
    ['Worked: A doctor citing a 10-year clinical study uses both ethos (medical expertise) and logos (long-term data).', 'مثال محلول: طبيب يستشهد بدراسة سريرية لعشر سنوات يجمع بين المصداقية والبرهان المنطقي.'],
    ['Watch out: pathos without logos becomes emotional manipulation; logos without clear stakes can leave readers indifferent.', 'انتبه: العاطفة بلا دليل تصبح تلاعبًا، والدليل بلا توضيح الأثر قد لا يحرّك القارئ.']
  ], [
    [['Citing verified statistics and clear cause-and-effect is primarily an appeal to:', 'الاستشهاد بإحصاءات موثقة وعلاقات سببية واضحة هو اعتماد على:'], ['Logos', 'المنطق (Logos)'], ['Pathos', 'العاطفة (Pathos)'], ['Rhyme', 'القافية']],
    [['Establishing honest expertise and fair tone builds:', 'إظهار الخبرة الأمينة والنبرة المنصفة يبني:'], ['Ethos', 'المصداقية (Ethos)'], ['Hyperbole', 'المبالغة'], ['Irony', 'السخرية']],
    [['Telling a vivid story of one family affected by polluted water appeals mainly to:', 'سرد قصة حقيقية لأسرة تضررت من تلوث المياه يخاطب أساسًا:'], ['Pathos', 'العاطفة الإنسانية (Pathos)'], ['Syntax', 'النحو'], ['Footnotes', 'الحواشي']]
  ]);

  Topic('y11e.poetry', ['Analysing unseen poetry', 'تحليل القصيدة غير المرئية'], 'feather', [
    ['When meeting an unseen poem, read it twice: first for literal sense (who is speaking, to whom, and what happens?), then for craft (imagery, sound, rhythm, enjambment, and the volta or turning point).', 'عند قراءة قصيدة جديدة اقرأها مرتين: أولًا للفهم الحرفي (المتحدث والموقف)، ثم للصنعة (الصور والإيقاع ونقطة التحول).'],
    ['Worked: A sudden short line after long flowing lines slows the reader down to spotlight a stark realisation.', 'مثال محلول: سطر قصير مفاجئ بعد سطور طويلة يبطئ القراءة لإبراز لحظة إدراك حادة.'],
    ['Watch out: never just name-drop a technique (“the poet uses a metaphor”). Always explain the exact effect it creates in that line.', 'انتبه: لا تكتفِ بتسمية الأداة البلاغية؛ اشرح الأثر الدقيق الذي تصنعه في السطر.']
  ], [
    [['What is the most important question after spotting a poetic device?', 'ما أهم سؤال بعد رصد أداة شعرية في القصيدة؟'], ['What effect or idea does it create in this exact context?', 'ما الأثر أو الفكرة التي تصنعها في هذا السياق تحديدًا؟'], ['How many syllables does the poet’s name have?', 'كم مقطعًا في اسم الشاعر؟'], ['Is the device alphabetical?', 'هل الأداة مرتبة أبجديًا؟']],
    [['Enjambment (running a sentence past a line break without punctuation) often creates:', 'استمرار الجملة عبر نهاية السطر دون توقف غالبًا ما يخلق:'], ['Momentum, urgency, or a surprise reveal on the next line', 'تدفقًا أو استعجالًا أو مفاجأة في السطر التالي'], ['A complete stop', 'توقفًا تامًا'], ['A bibliography', 'قائمة مراجع']],
    [['What is a volta in a poem?', 'ما هي نقطة التحول (volta) في القصيدة؟'], ['A shift in tone, time, or perspective', 'تحول في النبرة أو الزمن أو زاوية النظر'], ['The title page', 'صفحة العنوان'], ['A spelling error', 'خطأ إملائي']]
  ]);

  Topic('y11e.struct', ['Narrative structure and perspective', 'بنية السرد وزاوية النظر'], 'book', [
    ['Structure is how a writer arranges moments: openings hook attention, shifts in focus narrow from wide setting to small detail, flashbacks explain motive, and circular endings echo the start to show what changed.', 'البنية السردية هي ترتيب اللحظات: الاستهلال والانتقال من العام إلى التفصيل الدقيق والاسترجاع والخاتمة الدائرية.'],
    ['Worked: Opening in the middle of a storm (in medias res) plunges the reader into tension before explaining how the voyage began.', 'مثال محلول: البدء وسط العاصفة يضع القارئ في التوتر مباشرة قبل شرح بداية الرحلة.'],
    ['Watch out: do not confuse language (word choices inside a sentence) with structure (how whole paragraphs and shifts are ordered).', 'انتبه: فرّق بين اللغة (اختيار الكلمات) والبنية (ترتيب الفقرات وتحولات المشهد).']
  ], [
    [['What is a structural choice rather than a single-word language choice?', 'أي مما يلي قرار بنيوي لا مجرد اختيار لفظي؟'], ['Opening with a flashback and returning to the present at the end', 'البدء باسترجاع زمني والعودة للحاضر في الخاتمة'], ['Using one strong verb', 'استعمال فعل قوي واحد'], ['Choosing an adjective', 'اختيار صفة']],
    [['What does a circular ending usually highlight?', 'ماذا تبرز الخاتمة الدائرية غالبًا؟'], ['How much (or how little) the character has changed', 'مقدار ما تغيّر في الشخصية أو ما بقي ثابتًا'], ['That the author ran out of ideas', 'نفاد أفكار الكاتب'], ['A printing error', 'خطأ طباعي']],
    [['Moving from a panoramic view of a city to one cracked teacup is a shift in:', 'الانتقال من مشهد واسع للمدينة إلى كوب مشقوق واحد هو تحول في:'], ['Focus (wide to narrow)', 'بؤرة التركيز من الواسع إلى الدقيق'], ['Tense only', 'الزمن فقط'], ['Grammar', 'النحو']]
  ]);

  Study('y11e.compare', ['Comparative analysis paragraphs', 'كتابة فقرة مقارنة بين نصين'], 'books', [
    ['Strong comparison integrates both texts inside every paragraph using comparative connectors (whereas, similarly, by contrast) instead of writing two separate mini-essays glued together.', 'المقارنة القوية تدمج النصين داخل كل فقرة بأدوات مقارنة واضحة بدل كتابة مقالتين منفصلتين.'],
    ['Worked: Text A frames the city as a bustling marketplace of opportunity, whereas Text B emphasises its exhausting noise through harsh verbs like “clatter” and “grind”.', 'مثال محلول: النص الأول يصور المدينة ساحة فرص، بينما يبرز النص الثاني ضجيجها المرهق بأفعال حادة.'],
    ['Watch out: avoid “Text A is about cities and Text B is also about cities.” Compare HOW each writer shapes attitude and method.', 'انتبه: لا تقارن الموضوع السطحي فقط؛ قارن كيف يصنع كل كاتب موقفه وأسلوبه.']
  ], [
    [['What makes a comparative essay far stronger than two separate summaries?', 'ما الذي يجعل المقارنة أقوى من ملخصين منفصلين؟'], ['Linking both texts point-by-point inside each paragraph', 'ربط النصين نقطة بنقطة داخل كل فقرة'], ['Ignoring Text B until the last line', 'تجاهل النص الثاني حتى آخر سطر'], ['Listing page numbers', 'سرد أرقام الصفحات']],
    [['Which connector signals a direct contrast between two writers?', 'أي أداة تدل على التباين المباشر بين كاتبين؟'], ['Whereas / By contrast', 'بينما / على النقيض (Whereas)'], ['Furthermore', 'فضلًا عن ذلك'], ['For instance', 'على سبيل المثال']]
  ],
  ['Write one integrated comparative paragraph (4 to 6 sentences) contrasting how a travel brochure and a weary commuter’s diary might describe the exact same train station.', 'اكتب فقرة مقارنة متكاملة (٤ إلى ٦ جمل) توازن فيها بين وصف كتيّب سياحي ومذكرة مسافر متعب لمحطة القطار نفسها.'],
  [['Wove both perspectives together inside one paragraph', 'دمجت المنظورين معًا داخل فقرة واحدة'], ['Used explicit comparative connectors (whereas, by contrast, similarly)', 'استعملت أدوات مقارنة صريحة'], ['Compared specific word choices or tone, not just facts', 'قارنت النبرة أو الألفاظ لا الحقائق وحدها']]);

  U('english', 'y12e', ['Critical reading and argument (Y12)', 'القراءة الناقدة والحجاج (السنة ١٢)'], 4, 12, true);

  Topic('y12e.bias', ['Framing, omission, and loaded language', 'التأطير والحذف واللغة المنحازة'], 'lens', [
    ['Two reports can tell no lies at all and still push readers in opposite directions. They do it by framing (what goes in the headline), by omission (what is left out) and with loaded words (“crowds gathered” or “mobs swarmed”).', 'يمكن لتقريرين أن يخلوَا من الكذب الصريح ومع ذلك يوجّها القارئ بطريقين متضادين عبر التأطير والحذف والألفاظ المشحونة.'],
    ['Worked: Saying “only 40% agreed” stresses opposition; “a strong plurality of 40% backed the plan” stresses support, using the exact same poll.', 'مثال محلول: «وافق ٤٠٪ فقط» تبرز المعارضة، بينما «أيد ٤٠٪ الخطة» تبرز الدعم باستخدام الاستطلاع نفسه.'],
    ['Watch out: ask “Whose voice is missing from this article?” Omission is often harder to spot than exaggeration.', 'انتبه: اسأل دائمًا: «ما الصوت الغائب عن هذا المقال؟» فالحذف أصعب رصدًا من المبالغة.']
  ], [
    [['Replacing “residents protested” with “agitators disrupted the street” is an example of:', 'استبدال «احتج السكان» بـ «أثار المشاغبون الفوضى» مثال على:'], ['Loaded language', 'اللغة المشحونة والمنحازة'], ['Neutral reporting', 'النقل المحايد'], ['Statistical sampling', 'المعاينة الإحصائية']],
    [['How can a factually accurate article still be biased?', 'كيف يكون مقال صحيح الوقائع منحازًا رغم ذلك؟'], ['By omitting key context or voices that complicate its angle', 'بحذف سياق مهم أو أصوات تكشف جوانب أخرى'], ['By using paragraphs', 'باستعمال الفقرات'], ['By citing dates', 'بذكر التواريخ']],
    [['What is the smartest habit when reading a controversial headline?', 'ما أذكى عادة عند قراءة عنوان مثير للجدل؟'], ['Read the underlying evidence and compare an independent source', 'قراءة الدليل الأصلي والمقارنة بمصدر مستقل'], ['Share immediately before reading', 'مشاركته قبل القراءة'], ['Trust the boldest font', 'الوثوق بأكبر خط']]
  ]);

  Topic('y12e.thesis', ['Building a defensible thesis', 'صياغة أطروحة قابلة للدفاع'], 'compass', [
    ['A thesis statement is NOT a topic (“This essay is about energy”) and NOT a bare fact (“Solar panels make electricity”). It is a specific, debatable claim that previews your reasoning (“Community micro-grids cut rural outages more reliably than long-distance cables because they isolate faults locally”).', 'الأطروحة ليست مجرد عنوان ولا حقيقة مسلّمة، بل دعوى محددة قابلة للنقاش وتُمهّد لخط البرهان.'],
    ['Worked: Weak: “Social media is bad.” Strong: “Algorithmic feeds shorten teens’ deep reading by rewarding quick outrage over sustained reflection.”', 'مثال محلول: بدل «وسائل التواصل سيئة»، نكتب دعوى محددة السبب والأثر.'],
    ['Watch out: if nobody could reasonably disagree with your thesis, it is a fact, not an argument.', 'انتبه: إذا لم يكن من المعقول أن يختلف معها أحد فهي حقيقة مقررة لا أطروحة حجاجية.']
  ], [
    [['Which is a strong, defensible thesis statement?', 'أي جملة تمثل أطروحة قوية قابلة للدفاع؟'], ['Mandatory handwriting practice still improves memory because motor encoding deepens recall', 'ممارسة الكتابة اليدوية تقوي الذاكرة لأن الترميز الحركي يعمّق الاسترجاع'], ['This essay will discuss handwriting', 'سيتناول هذا المقال الكتابة اليدوية'], ['People write with pens', 'يكتب الناس بالأقلام']],
    [['What test quickly checks whether a thesis is genuinely argumentative?', 'ما الاختبار السريع لمعرفة إن كانت الأطروحة حجاجية حقًا؟'], ['Could an informed person argue a reasonable alternative?', 'هل يمكن لشخص مطلع أن يطرح رأيًا بديلًا معقولًا؟'], ['Is it one word long?', 'هل هي من كلمة واحدة؟'], ['Does it contain an exclamation mark?', 'هل تنتهي بعلامة تعجب؟']],
    [['Why should a thesis preview “because” or “how”?', 'لماذا يُفضَّل أن تشير الأطروحة إلى السبب أو الكيفية؟'], ['It gives the essay a clear logical spine', 'تمنح المقال عمودًا فقريًا منطقيًا واضحًا'], ['It makes the title longer', 'تطيل العنوان'], ['It removes the need for evidence', 'تغني عن الأدلة']]
  ]);

  Study('y12e.counter', ['Engaging counterarguments fairly', 'مناقشة الرأي المخالف بإنصاف'], 'bridge', [
    ['A steelman states the opposing view at its BEST before answering it; a strawman twists it into an easy cartoon. Conceding what is valid in the other side (“While critics rightly note the upfront cost...”) builds trust before you explain why your view still holds.', 'الإنصاف يقتضي عرض حجة المخالف بأقوى صورها قبل الرد عليها، لا تشويهها (رجل القش).'],
    ['Worked: “Although strict speed limiters may add two minutes to suburban commutes, crash data shows they cut pedestrian fatalities dramatically.”', 'مثال محلول: الاعتراف بزيادة دقيقتين ثم إظهار أن خفض الحوادث أولى.'],
    ['Watch out: conceding a small point does NOT weaken your essay; refusing to acknowledge obvious objections does.', 'انتبه: الاعتراف بنقطة وجيهة لدى المخالف لا يضعف مقالك بل يرفع مصداقيتك.']
  ], [
    [['What is the “strawman” fallacy?', 'ما هي مغالطة «رجل القش»؟'], ['Distorting an opponent’s argument so it is easier to attack', 'تشويه حجة المخالف ليسهل إسقاطها'], ['Quoting an opponent accurately', 'نقل حجة المخالف بأمانة'], ['Checking your sources', 'مراجعة المصادر']],
    [['Which sentence shows a fair concession and rebuttal?', 'أي جملة تظهر اعترافًا منصفًا وردًا متزنًا؟'], ['While remote work cuts commuting time, new staff still need regular in-person mentoring', 'مع أن العمل عن بُعد يختصر التنقل، لا يزال الموظفون الجدد بحاجة لإرشاد حضوري منتظم'], ['Only foolish people disagree with my view', 'لا يخالفني إلا الجاهل'], ['Everyone already agrees completely', 'الجميع متفق تمامًا']]
  ],
  ['Take one side of “Should smartphones stay out of school classrooms?” Write 4 or 5 sentences. Start with the other side’s strongest point, and be fair to it. Then answer it.', 'اكتب فقرة من ٤ إلى ٥ جمل حول إبقاء الهواتف خارج الفصول الدراسية، تعرض فيها أقوى حجة للرأي المخالف بإنصاف ثم ترد عليها.'],
  [['Stated a genuine, strong counterargument without mocking it', 'عرضت حجة مخالفة حقيقية دون استخفاف'], ['Used a concession-and-pivot transition (While..., Although..., Yet...)', 'استعملت أداة استدراك واضحة'], ['Answered the counterargument with a clear reason', 'رددت على الاعتراض بسبب واضح']]);

  U('english', 'y13e', ['Academic synthesis and craft (Y13)', 'التركيب الأكاديمي والإيجاز (السنة ١٣)'], 4, 13, true);

  Topic('y13e.synth', ['Synthesising multiple sources', 'دمج المصادر دون تلفيق'], 'books', [
    ['Synthesis puts sources in conversation around ideas, rather than listing “Source A says... Source B says...” Group sources by theme: where do they agree, where do they clash, and why might their methods explain the gap?', 'التركيب الأكاديمي ينظم الفقرات حول الأفكار ويضع المصادر في حوار، لا أن يسرد ملخص كل مصدر على حدة.'],
    ['Worked: “Both Khan (2022) and Patel (2024) link green roofs to cooler summer interiors, though Patel finds smaller savings in humid climates.”', 'مثال محلول: جمع مصدرين في جملة واحدة مع إبراز موضع الاتفاق وموضع التمايز.'],
    ['Watch out: never stitch quotes end-to-end with no voice of your own; your topic sentence must lead the paragraph.', 'انتبه: لا تلصق اقتباسات متتالية بلا صوت تحليلي؛ جملة الموضوع يجب أن تقود الفقرة.']
  ], [
    [['How are paragraphs organised in a true synthesis?', 'كيف تُنظَّم الفقرات في التركيب الأكاديمي الصحيح؟'], ['By themes or sub-arguments, weaving sources together', 'بحسب الأفكار والمحاور مع دمج المصادر فيها'], ['One isolated summary per author', 'ملخص معزول لكل مؤلف'], ['In alphabetical order of titles', 'حسب الترتيب الهجائي للعناوين']],
    [['When two credible studies disagree, a strong academic writer:', 'عندما تختلف دراستان موثوقتان، فإن الكاتب الأكاديمي القوي:'], ['Explains what differs in their context, sample, or method', 'يوضح الفارق في السياق أو العينة أو المنهج'], ['Deletes one study silently', 'يحذف إحداهما خفية'], ['Declares both useless', 'يحكم ببطلانهما معًا']],
    [['Whose voice should open and close each analytical paragraph?', 'صوت من ينبغي أن يفتتح كل فقرة تحليلية ويختمها؟'], ['The essay writer’s own analytical claim', 'صوت الكاتب وتحليله الخاص'], ['A random quote', 'اقتباس عشوائي'], ['A dictionary definition', 'تعريف معجمي']]
  ]);

  Topic('y13e.cite', ['Citation, paraphrasing, and integrity', 'التوثيق وإعادة الصياغة والأمانة العلمية'], 'scroll', [
    ['Academic honesty means attributing every idea, dataset, or phrase that is not common knowledge or your own. Real paraphrasing rebuilds the idea in your own sentence structure AND still cites the source; swapping two synonyms is still plagiarism.', 'الأمانة العلمية تقتضي نسب كل فكرة أو بيانات لصاحبها. وإعادة الصياغة الحقيقية تعيد بناء المعنى بأسلوبك مع التوثيق، أما استبدال كلمتين فسرقة أدبية.'],
    ['Worked: Original: “Mangroves trap sediment and buffer coastal storms.” Good paraphrase: “Coastal mangrove forests reduce storm damage while anchoring soil (Ali, 2023).”', 'مثال محلول: إعادة بناء الجملة بالكامل مع توثيق المؤلف والسنة.'],
    ['Watch out: paraphrasing removes quotation marks, NOT the citation. You still credit the source of the idea.', 'انتبه: إعادة الصياغة تزيل علامتي التنصيص فقط، ولا تُسقط وجوب التوثيق.']
  ], [
    [['Does paraphrasing a researcher’s finding mean you no longer need to cite them?', 'هل تعفيك إعادة الصياغة من توثيق مصدر الفكرة؟'], ['No: ideas still require citation even in your own words', 'لا، يجب توثيق مصدر الفكرة حتى بعد إعادة صياغتها'], ['Yes, always', 'نعم دائمًا'], ['Only if the book is old', 'فقط إذا كان الكتاب قديمًا']],
    [['Swapping a few words with synonyms while keeping the exact sentence structure is:', 'تبديل بعض الكلمات بمرادفات مع إبقاء بنية الجملة نفسها يُعد:'], ['Patchwriting / plagiarism', 'انتحالًا وسرقة أدبية مقنّعة'], ['Original research', 'بحثًا أصيلًا'], ['Good editing', 'تحريرًا جيدًا']],
    [['When should you use a direct quote instead of paraphrasing?', 'متى تفضّل الاقتباس المباشر على إعادة الصياغة؟'], ['When the exact wording is iconic, legal, or being analysed closely', 'عندما تكون الصياغة الحرفية محل تحليل أو نصًا قانونيًا أو عبارة مأثورة'], ['For every single sentence', 'في كل جملة'], ['Never under any circumstance', 'لا يُستعمل أبدًا']]
  ]);

  Topic('y13e.concise', ['Editing for clarity and concision', 'التحرير للوضوح والإيجاز'], 'pencil', [
    ['Good editing trims deadwood without cutting precision. Replace padded phrases (“due to the fact that” -> “because”; “in order to” -> “to”), prefer concrete active verbs over hidden nouns (“made a decision” -> “decided”), and put the key idea at the end of the sentence.', 'التحرير الجيد يزيل الحشو دون الإخلال بالدقة: استبدل العبارات المترهلة بكلمة حاسمة، وفضّل الفعل الحي على التراكيب الثقيلة.'],
    ['Worked: Before: “At this point in time, the committee reached a conclusion regarding the schedule.” After: “Now the committee finalised the schedule.” (13 words -> 6).', 'مثال محلول: اختصار عبارة مترهلة من ١٣ كلمة إلى ٦ كلمات أوضح وأقوى.'],
    ['Watch out: concision is not stripping away helpful evidence; it is cutting words that do zero work.', 'انتبه: الإيجاز ليس حذف الأدلة المهمة، بل حذف الكلمات التي لا تؤدي وظيفة.']
  ], [
    [['Which is the clearest, most concise replacement for “due to the fact that it rained”?', 'ما البديل الأوضح والأوجز لعبارة “due to the fact that it rained”؟'], ['Because it rained', 'Because it rained'], ['On account of the meteorological event of rain', 'On account of the meteorological event of rain'], ['In view of the fact of rain falling', 'In view of the fact of rain falling']],
    [['Turning “conducted an investigation of” into “investigated” removes:', 'تحويل “conducted an investigation of” إلى “investigated” يزيل:'], ['Weak nominalisation / wordiness', 'الحشو والترهل اللفظي'], ['Essential facts', 'حقائق جوهرية'], ['Politeness', 'الأدب']],
    [['Why does trimming empty filler words help a reader?', 'لماذا يساعد حذف الحشو القارئ؟'], ['The core logic and evidence stand out clearly', 'يبرز المنطق والأدلة بوضوح دون تشتيت'], ['It hides weak arguments', 'يخفي ضعف الحجة'], ['It avoids grammar rules', 'يلغي قواعد النحو']]
  ]);

  Study('y13e.timed', ['Planning and pacing a timed essay', 'تخطيط مقال محدد الوقت'], 'stopwatch', [
    ['In a 45-minute exam essay, spending 5 minutes planning saves 15 minutes of rambling. Follow a 5–35–5 rhythm: 5 minutes to unpack the prompt and outline 3 topic sentences; 35 minutes to draft focused paragraphs; 5 minutes to proofread clarity and punctuation.', 'في مقال مدته ٤٥ دقيقة، تخصيص ٥ دقائق للتخطيط يوفر التشتت: ٥ دقائق للخطة، ٣٥ للكتابة، و٥ للمراجعة.'],
    ['Worked: Prompt verb check: “Evaluate” demands weighing strengths AND limits to reach a judgement, not merely “Describe”.', 'مثال محلول: فعل السؤال «قيّم» يطلب الموازنة بين المزايا والقيود والوصول لحكم، لا مجرد الوصف.'],
    ['Watch out: never skip reading the exact command verb in the prompt (“compare”, “assess”, “explain”).', 'انتبه: لا تتجاوز قراءة فعل السؤال بدقة؛ فكل فعل يحدد نوع الإجابة المطلوبة.']
  ], [
    [['In a 45-minute essay, how should the first 5 minutes be spent?', 'في مقال مدته ٤٥ دقيقة، كيف تستثمر أول ٥ دقائق؟'], ['Unpacking the command verb and outlining your thesis and paragraph points', 'تحليل فعل السؤال ورسم الأطروحة ونقاط الفقرات'], ['Writing without thinking', 'الكتابة العشوائية فورًا'], ['Drawing borders', 'تزيين الهوامش']],
    [['What does the prompt verb “Evaluate” ask you to do?', 'ماذا يطلب منك فعل السؤال “Evaluate” (قيّم)؟'], ['Weigh evidence for and against and reach a reasoned judgement', 'الموازنة بين الأدلة والوصول إلى حكم معلّل'], ['List dates only', 'سرد التواريخ فقط'], ['Copy the prompt twice', 'نسخ السؤال مرتين']]
  ],
  ['Create a crisp 5-minute essay plan (thesis + 3 topic sentences + 1 planned piece of evidence per point) for: “Evaluate whether public libraries remain essential in a smartphone era.”', 'أعدّ خطة مقال سريعة (أطروحة + ٣ جمل محورية + دليل لكل نقطة) حول: «قيّم هل تبقى المكتبات العامة ضرورية في عصر الهواتف الذكية؟»'],
  [['Wrote a clear evaluative thesis', 'صغت أطروحة تقييمية واضحة'], ['Listed 3 distinct paragraph topic sentences (including at least one limitation or counter-angle)', 'وضعت ٣ محاور متمايزة تتضمن موازنة أو قيدًا'], ['Paired each paragraph with concrete evidence or example', 'قرنت كل محور بدليل أو مثال محدد']]);

  U('english', 'y14e', ['University reading and professional writing (Y14)', 'القراءة الجامعية والكتابة المهنية (السنة ١٤)'], 4, 14, true);

  Topic('y14e.litrev', ['Reading academic abstracts critically', 'قراءة الملخصات الأكاديمية بوعي'], 'microscope', [
    ['An academic abstract compresses a whole study into four parts: question, method (sample size, design), main finding, and limitation. Read the method carefully before trusting a dramatic headline drawn from the paper.', 'يختصر الملخص الأكاديمي البحث في أربعة أجزاء: السؤال، المنهج والعينة، النتيجة الرئيسة، والقيود. افحص المنهج قبل تصديق العناوين المثيرة.'],
    ['Worked: “A study of 18 volunteers over 3 days found...” tells you it is a small pilot study, not proof for the whole population.', 'مثال محلول: دراسة على ١٨ متطوعًا لثلاثة أيام هي دراسة استطلاعية محدودة وليست برهانًا قاطعًا.'],
    ['Watch out: a statistically significant effect can still be tiny in real life; always check effect size and sample size.', 'انتبه: الدلالة الإحصائية قد تكون ذات أثر عملي ضئيل؛ انظر إلى حجم الأثر وحجم العينة.']
  ], [
    [['Why check sample size and study duration in an abstract?', 'لماذا نفحص حجم العينة ومدة الدراسة في الملخص؟'], ['To judge how reliable and generalisable the conclusion is', 'للحكم على مدى موثوقية النتيجة وقابليتها للتعميم'], ['To count the authors’ initials', 'لعدّ أحرف أسماء الباحثين'], ['To check the journal’s cover colour', 'لمعرفة لون الغلاف']],
    [['Which four elements normally appear in a structured abstract?', 'ما العناصر الأربعة المعتادة في الملخص الأكاديمي؟'], ['Question, method, results, and conclusion/limits', 'السؤال والمنهج والنتائج والخلاصة والقيود'], ['Title, joke, poem, and price', 'عنوان وطرفة وقصيدة وسعر'], ['Only references', 'المراجع فقط']],
    [['A pilot study on 12 people over one weekend should be described as:', 'دراسة أولية على ١٢ شخصًا في عطلة واحدة ينبغي وصفها بـ:'], ['Preliminary evidence needing larger follow-up', 'دليلًا أوليًا يحتاج لدراسة أوسع'], ['Final unshakeable proof', 'برهانًا نهائيًا قاطعًا'], ['Useless noise', 'ضجيجًا لا قيمة له']]
  ]);

  Study('y14e.memo', ['Writing a clear project or policy brief', 'كتابة مذكرة عملية أو سياسية واضحة'], 'notebook', [
    ['Decision-makers are busy. Unlike a mystery novel, a professional brief puts the recommendation FIRST (BLUF: Bottom Line Up Front), followed by context, 2 to 3 key options with trade-offs, and concrete next steps.', 'على عكس الرواية البوليسية، تضع المذكرة المهنية التوصية في البداية فورًا، تليها الخلفية والخيارات مع المزايا والتكاليف والخطوات العملية.'],
    ['Worked: “Recommendation: Shift tutoring to 30-minute small-group blocks. Cost: zero new budget. Expected gain: higher attendance.”', 'مثال محلول: توصية واضحة في السطر الأول متبوعة بالتكلفة والأثر المتوقع.'],
    ['Watch out: burying your recommendation on page three means busy readers may never reach it.', 'انتبه: دفن التوصية في آخر الصفحة يجعل القارئ المشغول يفوتها.']
  ], [
    [['What does “Bottom Line Up Front” mean in professional writing?', 'ماذا تعني قاعدة وضع الخلاصة في البداية في الكتابة المهنية؟'], ['State your main recommendation or finding in the opening lines', 'ذكر التوصية أو النتيجة الرئيسة في السطور الأولى'], ['Put every detail in footnotes', 'وضع كل التفاصيل في الحواشي'], ['Hide the conclusion until the final word', 'إخفاء الخلاصة حتى آخر كلمة']],
    [['Why include trade-offs or risks in a recommendation brief?', 'لماذا تذكر التكاليف أو المخاطر في المذكرة؟'], ['It builds trust and prepares decision-makers to manage them', 'تبني الثقة وتساعد صانع القرار على الاستعداد لها'], ['It makes your proposal look weak', 'تُظهر ضعف المقترح'], ['It wastes space', 'تهدر المساحة']]
  ],
  ['Write a concise 1-paragraph project brief (BLUF style: Recommendation, Reason, One Trade-off, Next Step) proposing one practical improvement to your local masjid, community centre, or study routine.', 'اكتب مذكرة عملية موجزة (التوصية أولًا، ثم السبب، ثم قيد أو تكلفة واحدة، ثم الخطوة التالية) تقترح تحسينًا عمليًا لمسجدك أو مركزك المجتمعي أو جدول دراستك.'],
  [['Placed the concrete recommendation in the very first sentence', 'وضعت التوصية العملية في الجملة الأولى'], ['Gave a clear reason or benefit', 'ذكرت سببًا أو فائدة واضحة'], ['Acknowledged one realistic trade-off or constraint', 'أشرت إلى تكلفة أو قيد واقعي'], ['Ended with one actionable next step', 'ختمت بخطوة عملية محددة']]);

  Topic('y14e.oral', ['Structuring a seminar presentation', 'تنظيم عرض تقديمي أكاديمي'], 'ear', [
    ['A memorable 5-minute talk covers three clear ideas, not thirty cramped slides. Use signposting (“First... Second... Finally...”), keep slides visual with sparse text, pause after key points, and welcome questions calmly.', 'العرض الناجح لخمس دقائق يركز على ثلاث أفكار واضحة لا ثلاثين شريحة مزدحمة، مع إشارات انتقال واضحة وشرائح بصرية هادئة.'],
    ['Worked: Instead of reading a 120-word paragraph off a slide, put ONE chart or 6-word heading on screen and speak directly to the audience.', 'مثال محلول: ضع رسمًا واحدًا أو عنوانًا قصيرًا على الشريحة وتحدث مباشرة للجمهور.'],
    ['Watch out: if you do not know the answer to a question, say honestly “That is a great question; I will verify and follow up” rather than bluffing.', 'انتبه: إذا سُئلت عما لا تعرفه فقل بأمانة: سؤال وجيه سأتحقق منه، ولا تتكلّف جوابًا غير متأكد منه.']
  ], [
    [['What is the biggest mistake people make with presentation slides?', 'ما أكثر خطأ شائع في شرائح العرض؟'], ['Cramming full paragraphs onto slides and reading them aloud', 'حشو الشرائح بفقرات كاملة وقراءتها حرفيًا'], ['Using one clean diagram per slide', 'استعمال رسم واحد واضح في الشريحة'], ['Pausing briefly between points', 'التوقف الهادئ بين الأفكار']],
    [['What is “signposting” during a talk?', 'ما المقصود بإشارات التوجيه (signposting) أثناء العرض؟'], ['Brief cues telling listeners where you are in the argument', 'عبارات قصيرة ترشد المستمع لموقعه في العرض'], ['Talking faster at the end', 'الإسراع في الكلام في النهاية'], ['Turning your back to the room', 'إدارة الظهر للجمهور']],
    [['How should you respond to an audience question you genuinely cannot answer?', 'كيف تجيب عن سؤال لا تعرف إجابته يقينًا؟'], ['Acknowledge it honestly and offer to verify afterwards', 'الاعتراف بأمانة والوعد بالتحقق لاحقًا'], ['Invent a statistic on the spot', 'اختراع إحصائية فورية'], ['Ignore the questioner', 'تجاهل السائل']]
  ]);

  /* ================= LIVING ISLAM: YEARS 11, 13, 14 ================= */
  U('deen', 'y11d', ['Foundations of Islamic scholarship (Y11)', 'أصول العلوم الإسلامية (السنة ١١)'], 4, 11, true);

  Topic('y11d.qawaid', ['The five universal legal maxims', 'القواعد الفقهية الخمس الكبرى'], 'scale', [
    ['Classical jurists distilled thousands of rulings into five overarching principles (القواعد الفقهية الكبرى): (1) Matters are judged by their intentions (الأمور بمقاصدها), (2) Certainty is not removed by doubt (اليقين لا يزول بالشك), (3) Hardship brings ease (المشقة تجلب التيسير), (4) Harm is to be removed (الضرر يزال), (5) Sound custom is recognised where scripture does not specify (العادة محكمة).', 'جمع العلماء فروع الفقه تحت خمس قواعد كبرى: الأمور بمقاصدها، واليقين لا يزول بالشك، والمشقة تجلب التيسير، والضرر يزال، والعادة محكمة.'],
    ['Worked: You are certain you made wuḍūʾ, then a passing doubt arises with no clear sign. By “certainty is not removed by doubt”, your wuḍūʾ remains valid.', 'مثال محلول: تيقنت الوضوء ثم طرأ شك بلا دليل؛ بالقاعدة «اليقين لا يزول بالشك» يبقى وضوءك صحيحًا.'],
    ['Watch out: maxims guide understanding, yet applying them to novel or complex rulings requires qualified scholars who know their conditions and exceptions.', 'انتبه: القواعد الفقهية مفتاح فهم عظيم، لكن تنزيلها على النوازل المعقدة شأن العلماء المؤهلين العالمين بشروطها واستثناءاتها.']
  ], [
    [['You are sure you prayed ʿAṣr, then later feel a vague doubt. Which maxim applies?', 'تيقنت أنك صليت العصر ثم عرض لك شك عابر، أي قاعدة تنطبق؟'], ['Certainty is not removed by doubt (اليقين لا يزول بالشك)', 'اليقين لا يزول بالشك'], ['Custom is decisive', 'العادة محكمة'], ['Every doubt cancels certainty', 'كل شك يبطل اليقين']],
    [['Concessions like shortening prayers while travelling or tayammum when water is unavailable illustrate:', 'رخص مثل قصر الصلاة في السفر والتيمم عند فقد الماء تجسّد قاعدة:'], ['Hardship brings ease (المشقة تجلب التيسير)', 'المشقة تجلب التيسير'], ['Certainty is removed by doubt', 'اليقين يزول بالشك'], ['Avoiding all worship', 'ترك العبادة']],
    [['Can a beginner issue a binding fatwā using a single legal maxim alone?', 'هل يكفي المبتدئ أن يُفتي في النوازل بقاعدة واحدة وحده؟'], ['No: qualified scholars weigh all evidences and exceptions', 'لا، بل يرجع للعلماء المؤهلين الجامعين للأدلة والشروط'], ['Yes, without studying anything else', 'نعم دون أي دراسة أخرى'], ['Maxims replace the Qurʾān and Sunnah', 'القواعد تغني عن الكتاب والسنة']]
  ]);

  Topic('y11d.hadith', ['Uṣūl al-Ḥadīth: isnād and verification', 'أصول الحديث: السند والمتن والتثبت'], 'scroll', [
    ['Muslim scholars built an unmatched science to guard the prophetic reports. Every report has two parts: the isnād (chain of narrators) and the matn (text). For a ḥadīth to be graded ṣaḥīḥ (authentic), five strict conditions must hold: unbroken chain, upright character of every narrator (ʿadālah), accurate memory (ḍabṭ), no hidden contradiction (shudhūdh), and no subtle defect (ʿillah).', 'وضع المحدثون منهجًا دقيقًا لحفظ السنة بدراسة السند والمتن. وشروط الصحيح خمسة: اتصال السند، وعدالة الرواة، وضبطهم، وانتفاء الشذوذ، وانتفاء العلة.'],
    ['Worked: A report with a noble message can still have a broken or weak chain; scholars therefore grade authenticity honestly rather than passing unverified sayings as prophetic.', 'مثال محلول: قد يحمل خبرٌ معنًى حسنًا لكن سنده ضعيف أو منقطع، فلا يُنسب للنبي ﷺ إلا ما ثبت عند أهل الاختصاص.'],
    ['Watch out: never forward a quote attributed to the Prophet ﷺ from social media without checking its verified source and grading.', 'انتبه: لا تنشر حديثًا من وسائل التواصل قبل التثبت من مصدره ودرجته عند أهل العلم.']
  ], [
    [['What are the two parts of a ḥadīth report?', 'ما هما ركنا الحديث النبوي؟'], ['Isnād (chain of narrators) and matn (text)', 'السند (سلسلة الرواة) والمتن (النص)'], ['Title and cover', 'العنوان والغلاف'], ['Rhyme and meter', 'القافية والوزن']],
    [['Which quality checks a narrator’s accuracy and precision of memory?', 'أي شرط يفحص دقة حفظ الراوي وإتقانه؟'], ['Ḍabṭ (precision)', 'الضبط'], ['Wealth', 'الثراء'], ['Fame', 'الشهرة']],
    [['What should you do before sharing an unreferenced “ḥadīth” graphic online?', 'ماذا تفعل قبل نشر بطاقة حديث بلا مصدر موثق على الإنترنت؟'], ['Verify its source and grading from trusted collections first', 'التثبت من مصدره وصحته من المصادر الموثوقة أولًا'], ['Share it if it sounds inspiring', 'نشره ما دام جميل المعنى'], ['Add your own ending', 'إضافة خاتمة من عندك']]
  ]);

  Topic('y11d.tafsir', ['Uṣūl at-Tafsīr: sound interpretation', 'أصول التفسير ومصادره المعتبرة'], 'rehal', [
    ['Sound Qurʾānic explanation follows a disciplined hierarchy: first, explaining the Qurʾān by the Qurʾān itself; second, by the authentic Sunnah; third, by the understanding of the Companions who witnessed revelation; fourth, by the classical Arabic language and surrounding context of the sūrah.', 'يسير التفسير الصحيح على منهج منضبط: تفسير القرآن بالقرآن، ثم بالسنة الصحيحة، ثم بأقوال الصحابة، ثم بلغة العرب وسياق السورة.'],
    ['Worked: Reading a single verse in isolation can miss what the verses right before and after clarify; context (siyāq) keeps interpretation anchored.', 'مثال محلول: قراءة آية معزولة عن سياقها قد تُوقع في خطأ الفهم، بينما يضبط السياق المعنى.'],
    ['Watch out: never invent a personal tafsīr from English translation alone; consult respected tafsīr works and teachers.', 'انتبه: لا تفسّر القرآن برأيك المجرد من ترجمة فقط؛ ارجع للتفاسير المعتبرة والعلماء.']
  ], [
    [['What is the highest primary source for explaining a Qurʾānic verse?', 'ما أول وأعلى مصدر لتفسير آية من القرآن؟'], ['Other verses of the Qurʾān itself', 'القرآن نفسه (تفسير القرآن بالقرآن)'], ['Personal guesswork', 'التخمين الشخصي'], ['Modern slang', 'العامية الحديثة']],
    [['Why is the context (siyāq) of surrounding verses vital?', 'لماذا يُعد سياق الآيات المجاورة مهمًا جدًا؟'], ['It guards against distorting a sentence by quoting it in isolation', 'يحمي من تحريف المعنى باقتطاع الجملة عن موضعها'], ['It shortens reading time', 'يختصر وقت القراءة'], ['It replaces Arabic grammar', 'يلغي قواعد العربية']],
    [['Why do scholars consult the Companions’ explanations?', 'لماذا يرجع العلماء إلى فهم الصحابة؟'], ['They witnessed revelation and learned directly from the Prophet ﷺ', 'لأنهم شهدوا التنزيل وتلقّوا مباشرة عن النبي ﷺ'], ['They wrote in English', 'لأنهم كتبوا بالإنجليزية'], ['Only for stories', 'للقصص فقط']]
  ]);

  Topic('y11d.ikhtilaf', ['Etiquette of scholarly disagreement', 'أدب الاختلاف بين العلماء'], 'heart', [
    ['Muslims unite on the clear fundamentals of creed and core obligations. Where qualified jurists differ on secondary details because the textual evidence legitimately allows more than one reading, our tradition teaches adab al-ikhtilāf: respect, humility, and avoiding hostility.', 'يجتمع المسلمون على أصول العقيدة وأركان الدين المقطوع بها، أما المسائل الفقهية الاجتهادية السائغة فيسودها أدب الاختلاف والاحترام وحسن الظن.'],
    ['Worked: The four great Sunni schools disagreed on secondary details like hand placement in ṣalāh while praying behind one another and praising each other’s knowledge.', 'مثال محلول: اختلف أئمة المذاهب الأربعة في فروع كوضع اليدين في الصلاة مع صلاتهم خلف بعضهم وثناء بعضهم على بعض.'],
    ['Watch out: difference of opinion does NOT mean “anything goes” on clear fundamentals, nor does it justify harshness over valid scholarly positions.', 'انتبه: أدب الاختلاف لا يعني التمييع في الثوابت المقطوع بها، ولا يعني التعصب والغلظة في المسائل الاجتهادية السائغة.']
  ], [
    [['Where is valid scholarly disagreement (ikhtilāf) recognised?', 'أين يكون الخلاف الفقهي السائغ معتبرًا؟'], ['In secondary legal details where evidence legitimately allows more than one reading', 'في الفروع الاجتهادية التي تحتمل فيها الأدلة أكثر من وجه معتبر'], ['In the Oneness of Allah', 'في توحيد الله'], ['In whether prayer is obligatory', 'في وجوب الصلاة']],
    [['How did the great classical imāms treat scholars who reached a different valid view?', 'كيف كان الأئمة الكبار يعاملون من خالفهم في مسألة اجتهادية؟'], ['With respect, humility, and brotherhood', 'بالاحترام والتواضع والأخوة'], ['By mocking them publicly', 'بالسخرية العلنية'], ['By refusing to greet them', 'بترك السلام عليهم']],
    [['When two valid scholarly opinions exist on a minor detail, a student should:', 'عند وجود قولين معتبرين لعلماء في فرع فقهي، ينبغي لطالب العلم:'], ['Follow reliable scholarship calmly without attacking others', 'اتباع علم موثوق بهدوء دون تجريح المخالف'], ['Start arguments in the masjid', 'إثارة الخصام في المسجد'], ['Invent a third view with no evidence', 'اختراع قول بلا دليل']]
  ]);

  U('deen', 'y13d', ['Ethics of trade, family and stewardship (Y13)', 'أخلاق المعاملات والأسرة والاستخلاف (السنة ١٣)'], 4, 13, true);

  Topic('y13d.muamalat', ['Islamic commercial ethics', 'أخلاق المعاملات والعقود'], 'scale', [
    ['Islamic trade rests on mutual consent (tarāḍī), truthfulness, clear terms, and fulfilling contracts. Hiding defects, rigging weights, or delaying a worker’s fair wage are serious wrongs, while honest commerce is praised as a noble livelihood.', 'تقوم المعاملات في الإسلام على التراضي والصدق ووضوح الشروط والوفاء بالعقود، وتحريم الغش وتطفيف المكيال ومطل الأجير.'],
    ['Worked: A seller who discloses a scratch on a used phone before sale protects both buyer’s trust and barakah in his earnings.', 'مثال محلول: البائع الذي يبيّن خدشًا في هاتف مستعمل قبل البيع يحفظ الأمانة والبركة في كسبه.'],
    ['Watch out: before signing major financial contracts (mortgages, investments, business partnerships), consult qualified scholars in Islamic finance alongside legal advisers.', 'انتبه: قبل توقيع عقود مالية كبرى استشر أهل العلم المختصين بالمعاملات المالية إلى جانب المستشار القانوني.']
  ], [
    [['What are the core pillars of an ethical sale in Islam?', 'ما الأسس الجوهرية للبيع الصحيح أخلاقيًا في الإسلام؟'], ['Mutual consent, honest disclosure, and clear terms', 'التراضي والصدق في البيان ووضوح الشروط'], ['Hiding defects to raise price', 'إخفاء العيوب لرفع السعر'], ['Vague verbal promises', 'وعود غامضة']],
    [['If a seller knows a hidden fault in an item, what must they do?', 'إذا علم البائع عيبًا خفيًا في السلعة، فماذا يجب عليه؟'], ['Disclose it honestly before the buyer decides', 'بيانه بصدق قبل إتمام البيع'], ['Stay silent unless asked', 'السكوت ما لم يُسأل'], ['Paint over it', 'طلاؤه لإخفائه']],
    [['How should employers treat workers’ wages?', 'كيف ينبغي لصاحب العمل التعامل مع أجر العامل؟'], ['Agree clearly upfront and pay promptly in full', 'الاتفاق الواضح مسبقًا والوفاء به دون مماطلة'], ['Delay payment indefinitely', 'المماطلة في الأجر'], ['Change the wage after the work is done', 'تغيير الأجر بعد إنجاز العمل']]
  ]);

  Topic('y13d.riba', ['Understanding ribā and gharar', 'فهم الربا والغرر'], 'moneybag', [
    ['Islamic finance prohibits two major harms: ribā (interest / guaranteed increase on a loan without sharing real trade or risk) and excessive gharar (major ambiguity or gambling-like uncertainty in a contract). Both shift unfair burden onto the weaker party and spark disputes.', 'حرّم الإسلام الربا (الزيادة المشروطة على القرض بلا تجارة حقيقية ولا تحمل مخاطر) والغرر الفاحش (الجهالة الكبيرة المفضية للنزاع والمقامرة).'],
    ['Worked: Buying a known house at an agreed price is lawful trade; charging compounding interest on a cash loan that traps a borrower in spiraling debt is ribā.', 'مثال محلول: بيع سلعة معلومة بثمن معلوم تجارة مشروعة، أما اشتراط فائدة على قرض نقدي فربا محرم.'],
    ['Watch out: minor everyday uncertainty (like the exact number of seeds inside an apple) is excused; prohibited gharar is major ambiguity that turns a deal into a gamble.', 'انتبه: اليسير المعتاد من الجهالة معفو عنه، وإنما يُمنع الغرر الفاحش الذي يشبه القمار ويجلب النزاع.']
  ], [
    [['Why does Islamic law distinguish lawful trade profit from ribā?', 'لماذا يفرّق الفقه بين ربح التجارة المشروع والربا؟'], ['Trade involves real goods, effort, and shared risk rather than money breeding money on debt', 'التجارة تقوم على سلع حقيقية وجهد ومخاطرة لا على زيادة مشروطة على القرض'], ['Trade is always free', 'التجارة مجانية دائمًا'], ['There is no difference', 'لا فرق بينهما']],
    [['What does excessive gharar refer to in contracts?', 'إلامَ يشير الغرر الفاحش في العقود؟'], ['Major uncertainty or hidden terms that resemble gambling and breed disputes', 'جهالة كبيرة أو شروط غامضة تشبه المقامرة وتسبب النزاع'], ['Writing a receipt', 'كتابة إيصال'], ['Giving charity', 'الصدقة']],
    [['Who should you consult when evaluating a complex modern financial product?', 'من تستشير عند تقييم منتج مالي معاصر معقد؟'], ['Qualified scholars specialised in Islamic finance', 'العلماء المختصين في فقه المعاملات المالية'], ['An anonymous online forum comment', 'تعليقًا مجهولًا على الإنترنت'], ['Guesswork alone', 'التخمين وحده']]
  ]);

  Topic('y13d.family', ['Family rights, mercy, and shūrā', 'حقوق الأسرة والرحمة والشورى'], 'house', [
    ['Islam builds the home on tranquility (sakīnah), love (mawaddah), mercy (raḥmah), justice, and mutual consultation (shūrā). Parents owe children care, sound upbringing, and fairness; children owe parents honour, gratitude, and lifelong kindness (birr al-wālidayn).', 'يقوم البيت المسلم على السكينة والمودة والرحمة والعدل والشورى؛ فللأبناء حق التربية والعدل، وللوالدين حق البر والإحسان مدى الحياة.'],
    ['Worked: Consulting older teens on family schedules or service projects models shūrā and prepares them for adult responsibility.', 'مثال محلول: إشراك الأبناء اليافعين في الشورى الأسرية يدرّبهم على المسؤولية والاحترام.'],
    ['Watch out: honouring parents continues even when you respectfully disagree on a permissible personal preference; tone and adab always come first.', 'انتبه: بر الوالدين يبقى واجبًا حتى عند اختلاف الرأي في المباحات؛ الأدب واللين مقدّمان دائمًا.']
  ], [
    [['Which three qualities anchor the Muslim home?', 'ما الصفات الثلاث التي يقوم عليها البيت المسلم؟'], ['Tranquility (sakīnah), love (mawaddah), and mercy (raḥmah)', 'السكينة والمودة والرحمة'], ['Silence, pride, and rivalry', 'الصمت والكبر والتنافس'], ['Wealth alone', 'المال وحده']],
    [['What does shūrā (consultation) contribute to family life?', 'ماذا تضيف الشورى لحياة الأسرة؟'], ['Shared wisdom, respect, and responsibility', 'الحكمة المشتركة والاحترام وتحمّل المسؤولية'], ['Constant chaos', 'الفوضى الدائمة'], ['Ending all guidance from parents', 'إلغاء توجيه الوالدين']],
    [['When respectfully expressing a different view to a parent on a permissible choice, what matters most?', 'عند إبداء رأي مختلف لوالديك في أمر مباح، ما الأهم؟'], ['Gentleness, gratitude, and respectful adab', 'اللين والامتنان وحسن الأدب'], ['Raising your voice', 'رفع الصوت'], ['Walking out silently', 'المغادرة بغضب']]
  ]);

  Topic('y13d.env', ['Stewardship of creation (khilāfah)', 'الاستخلاف وحفظ البيئة وعدم الإسراف'], 'tree', [
    ['Human beings are entrusted as stewards (khulafāʾ) on earth, not reckless owners. Islamic ethics forbid wastefulness (isrāf), even of abundant flowing water, encourage planting trees, and command mercy towards animals and clean public spaces.', 'الإنسان مستخلف في الأرض أمين عليها لا مالك عابث؛ فينهى الإسلام عن الإسراف حتى في الماء الكثير، ويحث على الغرس والرفق بالحيوان ونظافة الطريق.'],
    ['Worked: Using only the water needed for wuḍūʾ, repairing rather than discarding usable goods, and keeping streets clean are daily acts of stewardship.', 'مثال محلول: الاقتصاد في ماء الوضوء وإصلاح النافع ونظافة المكان صور يومية للاستخلاف الأمين.'],
    ['Watch out: caring for creation is not a passing modern trend; it is rooted in gratitude to the Creator and avoiding corruption on earth.', 'انتبه: حفظ البيئة ليس مجرد موضة حديثة بل هو شكر للخالق وتجنب للإفساد والإسراف.']
  ], [
    [['What does avoiding isrāf (wastefulness) mean in everyday life?', 'ماذا يعني اجتناب الإسراف في الحياة اليومية؟'], ['Using water, food, and energy responsibly without excess', 'استعمال الماء والطعام والطاقة باعتدال دون تبذير'], ['Refusing to eat or drink', 'الامتناع عن الطعام والشراب'], ['Spending only on luxuries', 'الإنفاق على الكماليات فقط']],
    [['In Islamic ethics, humans relate to the natural world as:', 'علاقة الإنسان بالطبيعة في الأخلاق الإسلامية هي علاقة:'], ['Accountable stewards (trustees)', 'مستخلفين أمناء مسؤولين'], ['Unaccountable consumers', 'مستهلكين بلا حساب'], ['Unrelated outsiders', 'غرباء لا صلة لهم بها']],
    [['Removing litter or harm from a path is viewed in Islam as:', 'إماطة الأذى عن الطريق في الإسلام تُعد:'], ['A praiseworthy act of faith and charity', 'شعبة من الإيمان وصدقة مأجورة'], ['Someone else’s job only', 'عمل غيرك فقط'], ['Irrelevant to worship', 'لا علاقة لها بالدين']]
  ]);

  Study('y13d.dawah', ['Sharing Islam with wisdom and character', 'الدعوة بالحكمة والموعظة الحسنة'], 'lamp', [
    ['Inviting others to understand Islam relies on wisdom (ḥikmah), good counsel, gentle dialogue, and living your values honestly. Character often speaks louder than debates: reliability, kindness to neighbours, and calm answers open hearts.', 'تقوم الدعوة على الحكمة والموعظة الحسنة والجدال بالتي هي أحسن، والقدوة الصالحة في الصدق والأمانة وحسن الجوار تفتح القلوب قبل الكلام.'],
    ['Worked: When a classmate asks a sincere question about fasting or prayer, answer clearly in plain language without jargon or defensiveness.', 'مثال محلول: عند سؤال زميل عن الصيام أو الصلاة، أجب بلغة واضحة هادئة بلا تعالٍ ولا توتر.'],
    ['Watch out: winning an angry argument while alienating a heart misses the purpose; guidance belongs to Allah alone, while our duty is sincere, gracious conveyance.', 'انتبه: كسب جدال غاضب مع تنفير القلوب يخالف مقصود الدعوة؛ الهداية بيد الله وواجبنا البلاغ الحسن.']
  ], [
    [['What tone does Islamic guidance prescribe for dialogue with others?', 'ما الأسلوب المأمور به في الحوار مع الآخرين؟'], ['Wisdom, kindness, and the best manner', 'الحكمة والموعظة الحسنة والجدال بالتي هي أحسن'], ['Mockery and shouting', 'السخرية ورفع الصوت'], ['Secrecy', 'الكتمان التام']],
    [['If someone asks a hard question about Islam that you do not fully know, what is best?', 'إذا سألك أحد سؤالًا عميقًا عن الإسلام لا تحيط بتفاصيله، فما الأفضل؟'], ['Say honestly you will check with a knowledgeable person and get back to them', 'تقول بأمانة سأتحقق من أهل العلم وأعود إليك بالجواب'], ['Make up an answer quickly', 'تختلق جوابًا سريعًا'], ['Get angry', 'تغضب']]
  ],
  ['Write a calm, friendly 4 to 5 sentence answer explaining to a non-Muslim classmate why Muslims pray five times a day and how it shapes their daily routine.', 'اكتب إجابة هادئة وودودة من ٤ إلى ٥ جمل تشرح فيها لزميل غير مسلم لماذا يصلي المسلمون خمس مرات يوميًا وكيف تنظم الصلاة يومهم.'],
  [['Used warm, respectful, jargon-free language', 'استعملت لغة دافئة محترمة وواضحة'], ['Connected prayer to gratitude, focus, and daily rhythm', 'ربطت الصلاة بالشكر والسكينة وتنظيم اليوم'], ['Avoided preachiness or defensiveness', 'تجنبت الجدل المتوتر والتكلف']]);

  U('deen', 'y14d', ['Maqāṣid, technology and adult life (Y14)', 'المقاصد والتقنية وحياة الرشد (السنة ١٤)'], 4, 14, true);

  Topic('y14d.maqasid', ['Maqāṣid al-Sharīʿah: the five objectives', 'مقاصد الشريعة الخمسة'], 'compass', [
    ['Scholars observed that Islamic guidance consistently protects five essential human goods (الضروريات الخمس): faith (الدين), life (النفس), intellect (العقل), family lineage (النسل), and property/wealth (المال). Seeing these objectives reveals the deep mercy and coherence behind individual rulings.', 'استقرأ العلماء أن الشريعة جاءت لحفظ خمس ضروريات: الدين، والنفس، والعقل، والنسل، والمال؛ مما يكشف رحمة الأحكام وترابطها.'],
    ['Worked: Prohibiting intoxicants protects intellect (العقل) and life (النفس); banning theft and fraud protects property (المال).', 'مثال محلول: تحريم المسكرات يحفظ العقل والنفس، وتحريم السرقة والغش يحفظ المال.'],
    ['Watch out: maqāṣid explain the wisdom of the Sharīʿah; they are not a licence to override clear scriptural commands.', 'انتبه: المقاصد تكشف حكمة الشريعة وتعين على فهمها، ولا تُتخذ ذريعة لإلغاء النصوص الصريحة.']
  ], [
    [['Which list names the five essential objectives (الضروريات الخمس)?', 'أي قائمة تجمع الضروريات الخمس؟'], ['Faith, life, intellect, family/lineage, and wealth', 'الدين والنفس والعقل والنسل والمال'], ['Fame, speed, entertainment, fashion, and gold', 'الشهرة والسرعة والترفيه والموضة والذهب'], ['Only trade and travel', 'التجارة والسفر فقط']],
    [['Protecting people from intoxicants and mind-altering substances serves primarily:', 'حماية الناس من المسكرات تحفظ أساسًا مقصد:'], ['Intellect (العقل) and life (النفس)', 'العقل والنفس'], ['Wealth only', 'المال فقط'], ['Nothing', 'لا شيء']],
    [['How do scholars use maqāṣid alongside clear texts?', 'كيف يجمع العلماء بين المقاصد والنصوص الواضحة؟'], ['In harmony: maqāṣid illuminate wisdom and guide new cases under scholar oversight', 'بتكامل: المقاصد تجلّي الحكمة وتعين المجتهد في النوازل'], ['By discarding texts', 'بإلغاء النصوص'], ['As mere slogans', 'كمجرد شعارات']]
  ]);

  Topic('y14d.tech', ['Ethics of technology, privacy, and AI', 'أخلاق التقنية والخصوصية والذكاء الاصطناعي'], 'phone', [
    ['Tools are shaped by the values of those who build and use them. Islamic principles speak directly to modern technology: respect privacy (no spying / tajassus), be truthful about authorship (do not pass AI output off as your own work), protect human dignity, and avoid addictive distraction.', 'توجه القيم الإسلامية علاقتنا بالتقنية: حفظ الخصوصية وتجنب التجسس، والأمانة في نسبة العمل، وصون كرامة الإنسان، وتجنب تضييع الوقت.'],
    ['Worked: Using an AI tool to quiz yourself or check grammar is an aid; submitting AI-written coursework as your own breaks truthfulness (ṣidq) and trust (amānah).', 'مثال محلول: الاستعانة بالتقنية للمراجعة أداة نافعة، أما تقديم عمل مكتوب بها على أنه جهدك فخيانة للأمانة.'],
    ['Watch out: never assume a private message or photo stays private once uploaded; guard your own dignity and other people’s trust.', 'انتبه: لا تفترض بقاء ما ترفعه على الشبكة سريًا؛ احفظ كرامتك وأمانة غيرك.']
  ], [
    [['Submitting an AI-generated essay as your own independent work violates:', 'تقديم مقال مولّد بالذكاء الاصطناعي على أنه عملك الخاص يخالف:'], ['Truthfulness (ṣidq) and trust (amānah)', 'الصدق والأمانة'], ['Nothing, as long as nobody notices', 'لا شيء ما دام لم يلاحظ أحد'], ['Only formatting rules', 'قواعد التنسيق فقط']],
    [['Why does Islamic ethics forbid snooping into others’ private accounts or messages?', 'لماذا تنهى الأخلاق الإسلامية عن التطفل على حسابات الآخرين ورسائلهم؟'], ['Spying (tajassus) violates dignity and trust', 'لأن التجسس ينتهك الكرامة والأمانة'], ['Because phones have small batteries', 'لأن البطارية صغيرة'], ['Only during exams', 'وقت الامتحانات فقط']],
    [['What is the healthiest way to govern screen time?', 'ما أصح طريقة لضبط وقت الشاشات؟'], ['Set intentional limits so tools serve your goals instead of controlling attention', 'وضع حدود واعية لتخدمك التقنية بدل أن تستولي على انتباهك'], ['Keep notifications on all night', 'ترك الإشعارات طوال الليل'], ['Scroll whenever bored', 'التصفح كلما شعرت بالملل']]
  ]);

  Topic('y14d.work', ['Iḥsān and amānah in work', 'الإحسان والأمانة في العمل المهني'], 'hammer', [
    ['In Islam, useful worldly work done with honest intention and excellence (iḥsān) becomes worship. An engineer checking safety margins, a nurse caring attentively, or a carpenter finishing hidden joints properly all honour amānah (trust) even when no supervisor is watching.', 'العمل الدنيوي النافع بنية صالحة وإتقان (إحسان) عبادة يؤجر عليها المسلم؛ فالمهندس والطبيب والحرفي يؤدون الأمانة حتى حين لا يراقبهم أحد.'],
    ['Worked: Refusing to cut corners on a software security check before a deadline protects real users and reflects iḥsān.', 'مثال محلول: عدم التهاون في اختبار أمان برنامج قبل التسليم يحمي المستخدمين ويجسد الإتقان.'],
    ['Watch out: halal income matters as much as high income; choose careers and practices that benefit people rather than harm them.', 'انتبه: طيب الكسب وحلاله أهم من كثرته؛ اختر ما ينفع الناس ولا يضرهم.']
  ], [
    [['What does iḥsān mean in a profession or craft?', 'ماذا يعني الإحسان في العمل أو الحرفة؟'], ['Doing your work with excellence, care, and integrity', 'أداء العمل بإتقان وعناية وأمانة'], ['Doing the bare minimum to get paid', 'أداء الحد الأدنى فقط'], ['Working only when watched', 'العمل عند المراقبة فقط']],
    [['When does an ordinary profession count as worship?', 'متى يصبح العمل الدنيوي عبادة مأجورة؟'], ['When it is lawful, done honestly, and aimed at serving Allah and benefiting people', 'عندما يكون حلالًا ومتقنًا وبنية صالحة لخدمة الناس'], ['Never', 'لا يكون أبدًا'], ['Only if you earn nothing', 'فقط إذا كان بلا أجر']],
    [['Honouring amānah at work includes:', 'من أداء الأمانة في العمل:'], ['Using work hours and resources honestly and keeping confidences', 'استعمال وقت العمل وموارده بأمانة وحفظ الأسرار'], ['Taking company supplies home freely', 'أخذ موارد العمل للاستعمال الشخصي'], ['Blaming teammates for your errors', 'إلقاء أخطائك على زملائك']]
  ]);

  Topic('y14d.media', ['Digital adab: verification and speech', 'الأدب الرقمي: التثبت وصون اللسان'], 'ear', [
    ['Your keyboard is an extension of your tongue. Islamic speech ethics apply fully online: verify news before repeating it (tabayyun), shun backbiting (ghībah) and slander (buhtān), avoid mocking people in comment threads, and pause before replying in anger.', 'لوحة المفاتيح امتداد للسان؛ فآداب القول تشمل الفضاء الرقمي: التثبت قبل النشر، واجتناب الغيبة والبهتان والسخرية، والتريث عند الغضب.'],
    ['Worked: Passing on an unverified rumour in a group chat spreads harm in seconds; stopping it with “Have we verified this?” protects the community.', 'مثال محلول: إيقاف إشاعة في مجموعة بقول «هل تثبتنا من صحة هذا؟» يحمي المجتمع.'],
    ['Watch out: speaking ill of someone behind their back is still ghībah even if what you say is true.', 'انتبه: ذكر أخيك بما يكره في غيبته غيبة محرمة حتى لو كان فيه ما تقول.']
  ], [
    [['Why does digital speech carry the same moral weight as spoken words?', 'لماذا يحمل الكلام الرقمي المسؤولية الأخلاقية نفسها للكلام المنطوق؟'], ['It reaches wider audiences, lasts longer, and affects real people’s honour', 'لأنه يصل لأعداد أكبر ويبقى أثره ويمس أعراض الناس'], ['It disappears immediately', 'لأنه يختفي فورًا'], ['Online comments do not count', 'التعليقات لا تُحسب']],
    [['What is the difference between ghībah and buhtān?', 'ما الفرق بين الغيبة والبهتان؟'], ['Ghībah is mentioning a real flaw behind someone’s back; buhtān is fabricating a false claim', 'الغيبة ذكر ما فيه مما يكره، والبهتان اختلاق ما ليس فيه'], ['They mean praising someone', 'كلاهما بمعنى المدح'], ['There is no difference', 'لا فرق بينهما']],
    [['What is the wisest pause before posting an angry reply?', 'ما أحكم تصرف قبل إرسال رد غاضب؟'], ['Step back, ask if it is true, fair, and beneficial, and let anger cool', 'التريث وسؤال النفس هل هو حق ومنصف ونافع حتى يهدأ الغضب'], ['Post faster in all caps', 'النشر بسرعة بحروف كبيرة'], ['Tag more people to join the fight', 'إشراك آخرين في الخصام']]
  ]);

  Study('y14d.balance', ['Balancing worship, study, and service', 'التوازن بين العبادة والعلم والخدمة'], 'heart', [
    ['Entering adulthood brings freedom alongside competing demands: university or work, family, health, community service, and daily worship. Anchoring your day around the five prayers turns them from interruptions into steady pillars that keep everything else ordered.', 'تمنحك مرحلة الرشد حرية ومسؤوليات متزاحمة. وجعل الصلوات الخمس أعمدة ليومك يحولها إلى نظام ثابت يرتب الدراسة والعمل والراحة والخدمة.'],
    ['Worked: A sustainable weekly rhythm includes protected prayer times, focused deep-study blocks, exercise/sleep, family contact, and one regular habit of serving others.', 'مثال محلول: جدول أسبوعي متوازن يجمع الصلاة والمذاكرة العميقة والنوم وبر الأسرة وعملًا تطوعيًا ثابتًا.'],
    ['Watch out: extreme all-or-nothing bursts lead to burnout; steady small deeds done consistently last a lifetime.', 'انتبه: الاندفاع المفرط يؤدي للانقطاع؛ أما العمل القليل الدائم فيثمر طوال العمر.']
  ], [
    [['How do the five daily prayers help an adult manage a busy schedule?', 'كيف تعين الصلوات الخمس الشاب على تنظيم يومه المزدحم؟'], ['They provide steady pauses that reset focus and structure the day', 'تمنح محطات ثابتة تجدد التركيز وتنظم اليوم'], ['They prevent studying', 'تمنع الدراسة'], ['They replace sleep', 'تغني عن النوم']],
    [['Which habit is more sustainable for long-term spiritual and academic growth?', 'أي عادة أدوم للنمو الإيماني والعلمي على المدى الطويل؟'], ['Small, consistent daily habits', 'أعمال يومية يسيرة ومداومة'], ['Rare 12-hour marathons followed by weeks of quitting', 'اندفاع نادر يتبعه انقطاع طويل'], ['Leaving everything to mood', 'ترك كل شيء للمزاج']]
  ],
  ['Write a plan for your week that you could really keep, in 5 or 6 points. Make room for your five prayers, reading the Qurʾān, study or work, your health, and one way you will help your family or community.', 'ضع خطة أسبوعية واقعية (٥ إلى ٦ نقاط أو جمل) توازن فيها بين الصلوات وورد القرآن والدراسة أو العمل والصحة وخدمة الأسرة أو المجتمع.'],
  [['Included daily worship anchors (prayers and steady Qurʾān time)', 'تضمنت ثوابت العبادة اليومية (الصلاة وورد القرآن)'], ['Included focused study or skill goals and physical rest', 'شملت أهداف الدراسة أو العمل والراحة الجسدية'], ['Included at least one concrete service habit for family or community', 'تضمنت عملًا عمليًا لخدمة الأسرة أو المجتمع']]);

  /* ================= OUR WORLD: YEARS 12 TO 14 ================= */
  U('world', 'y12w', ['Macroeconomics and global trade (Y12)', 'الاقتصاد الكلي والتجارة العالمية (السنة ١٢)'], 4, 12, true);

  Topic('y12w.gdp', ['GDP, growth, and its limits', 'الناتج المحلي الإجمالي وحدوده'], 'bank', [
    ['Gross Domestic Product (GDP) measures the total value of goods and services produced inside a country in a year. GDP per capita divides by population, while real GDP adjusts for inflation. Yet GDP misses unpaid family care, inequality, and environmental damage.', 'يقيس الناتج المحلي الإجمالي قيمة السلع والخدمات المنتجة سنويًا. ويصحح الناتج الحقيقي أثر التضخم، لكنه لا يقيس الرعاية الأسرية غير المدفوعة ولا العدالة ولا تدهور البيئة.'],
    ['Worked: If nominal GDP rises 6% while inflation is 4%, real economic growth is roughly 6% − 4% = 2%.', 'مثال محلول: إذا ارتفع الناتج الاسمي ٦٪ وكان التضخم ٤٪، فالنمو الحقيقي قرابة ٢٪.'],
    ['Watch out: a hurricane that destroys homes can briefly raise GDP through reconstruction spending, proving GDP is not a complete measure of wellbeing.', 'انتبه: إعادة إعمار بعد كارثة قد ترفع الناتج المحلي مؤقتًا رغم الخسارة الحقيقية، مما يثبت أنه مقياس ناقص للرفاه.']
  ], [
    function (r) { var nom = r.int(5, 11), inf = r.int(1, 4); return P(['Approximate real GDP growth (%) when nominal growth is ' + nom + '% and inflation is ' + inf + '%.', 'النمو الحقيقي التقريبي (٪) إذا كان الاسمي ' + nom + '٪ والتضخم ' + inf + '٪.'], nom + '% − ' + inf + '%', nom - inf); },
    [['Why do economists use real GDP rather than nominal GDP to compare years?', 'لماذا يعتمد الاقتصاديون الناتج الحقيقي لمقارنة السنوات؟'], ['It removes price inflation to show actual output change', 'يزيل أثر التضخم ليُظهر تغير الإنتاج الفعلي'], ['It ignores population', 'يتجاهل السكان'], ['It counts only exports', 'يحسب الصادرات فقط']],
    [['Which important part of human wellbeing is NOT captured by GDP?', 'أي جانب مهم من الرفاه لا يظهر في الناتج المحلي؟'], ['Unpaid family care and environmental health', 'الرعاية الأسرية غير المدفوعة وسلامة البيئة'], ['Factory car sales', 'مبيعات السيارات'], ['Paid restaurant meals', 'وجبات المطاعم']]
  ]);

  Topic('y12w.infl', ['Inflation and purchasing power', 'التضخم والقوة الشرائية'], 'moneybag', [
    ['Inflation is a sustained rise in the general price level, measured by a basket of household goods (CPI). High inflation erodes the purchasing power of cash savings and hurts fixed-income households most. Central banks use interest rates and money supply tools to steady prices.', 'التضخم ارتفاع مستمر في المستوى العام للأسعار يُقاس بسلة المستهلك، وهو يُضعف القوة الشرائية للنقود ويضر بأصحاب الدخل الثابت.'],
    ['Worked: If a basket of groceries costs 100 this year and 105 next year, inflation is 5%, and 100 buys less than before.', 'مثال محلول: ارتفاع سلة الغذاء من ١٠٠ إلى ١٠٥ يعني تضخمًا بنسبة ٥٪ وتراجع القوة الشرائية.'],
    ['Watch out: “falling inflation” (disinflation, e.g. 8% down to 3%) means prices are still RISING, just more slowly, not dropping back down.', 'انتبه: تراجع معدل التضخم من ٨٪ إلى ٣٪ يعني أن الأسعار لا تزال ترتفع ولكن بوتيرة أبطأ.']
  ], [
    function (r) { var p = r.int(2, 9); return P(['A 100-unit basket rises by ' + p + '%. New index value?', 'سلة بقيمة ١٠٠ ارتفعت بنسبة ' + p + '٪. قيمتها الجديدة؟'], '100 + ' + p, 100 + p); },
    [['Who is typically hurt most by sudden high inflation?', 'من أكثر المتضررين عادةً من التضخم المرتفع المفاجئ؟'], ['People on fixed wages or holding cash savings', 'أصحاب الدخل الثابت ومدخرو النقود السائلة'], ['Nobody', 'لا أحد'], ['Owners of rapidly rising assets', 'ملاك الأصول المتصاعدة']],
    [['If inflation slows from 7% to 2%, prices overall are:', 'إذا تباطأ التضخم من ٧٪ إلى ٢٪ فإن الأسعار عمومًا:'], ['Still rising, at a slower pace', 'لا تزال ترتفع ولكن ببطء أكبر'], ['Falling below last year’s prices', 'تهبط دون أسعار العام الماضي'], ['Frozen forever', 'مجمدة للأبد']]
  ]);

  Topic('y12w.fiscal', ['Fiscal policy and public budgets', 'السياسة المالية والميزانية العامة'], 'bank', [
    ['Governments shape the economy through fiscal policy: taxation and public spending (schools, roads, hospitals). When spending exceeds tax revenue, the government runs a budget deficit (adding to national debt); when revenue exceeds spending, it runs a surplus.', 'تؤثر الحكومات في الاقتصاد عبر السياسة المالية (الضرائب والإنفاق العام). زيادة الإنفاق على الإيرادات تُحدث عجزًا في الميزانية، والعكس فائض.'],
    ['Worked: Tax revenue 420 billion, spending 460 billion -> annual deficit of 40 billion.', 'مثال محلول: إيرادات ٤٢٠ مليارًا وإنفاق ٤٦٠ مليارًا يعني عجزًا سنويًا قدره ٤٠ مليارًا.'],
    ['Watch out: a budget DEFICIT is one year’s shortfall (a flow); national DEBT is the accumulated total owed across many years (a stock).', 'انتبه: العجز فرق سنة واحدة، أما الدين العام فمجموع التراكم عبر السنين.']
  ], [
    function (r) { var rev = r.int(20, 60) * 10, def = r.int(2, 12) * 10; return P(['Annual budget deficit (spending ' + (rev + def) + ', revenue ' + rev + '), in billions.', 'العجز السنوي (الإنفاق ' + (rev + def) + ' والإيرادات ' + rev + ') بالمليارات.'], (rev + def) + ' − ' + rev, def); },
    [['What is the difference between a budget deficit and national debt?', 'ما الفرق بين عجز الميزانية والدين العام؟'], ['Deficit is one year’s gap; debt is the cumulative total over time', 'العجز فجوة عام واحد، والدين هو المجموع المتراكم عبر السنين'], ['They are identical', 'هما شيء واحد'], ['Debt is always smaller than one deficit', 'الدين أصغر من عجز سنة واحدة']],
    [['Building public infrastructure during a recession is an example of:', 'تمويل مشاريع بنية تحتية أثناء الركود مثال على:'], ['Expansionary fiscal policy', 'سياسة مالية توسعية'], ['Monetary tightening', 'تشديد نقدي'], ['Private charity', 'صدقة خاصة']]
  ]);

  Topic('y12w.trade', ['Comparative advantage and trade', 'الميزة النسبية والتجارة العالمية'], 'ship', [
    ['Countries gain from trade even when one country is more productive at everything, because each specialises in what it produces at the lowest OPPORTUNITY COST (comparative advantage). Tariffs and quotas protect local industries temporarily yet raise consumer prices.', 'تستفيد الدول من التجارة بتخصص كل منها فيما تنتجه بأقل تكلفة فرصة (الميزة النسبية). والرسوم الجمركية تحمي صناعة محلية لكنها ترفع السعر على المستهلك.'],
    ['Worked: If Country A gives up 2 wheat per cloth and Country B gives up 5 wheat per cloth, Country A has the comparative advantage in cloth.', 'مثال محلول: الدولة التي تضحي بقمح أقل لصنع القماش تملك الميزة النسبية في القماش.'],
    ['Watch out: over-reliance on a single import (such as food or medicine) creates strategic vulnerability during crises, so nations balance efficiency with resilience.', 'انتبه: الاعتماد الكلي على استيراد الغذاء أو الدواء يخلق هشاشة وقت الأزمات، لذلك توازن الدول بين الكفاءة والأمن.']
  ], [
    [['Comparative advantage is determined by:', 'تتحدد الميزة النسبية بناءً على:'], ['Lower opportunity cost', 'تكلفة الفرصة الأقل'], ['Largest land area', 'أكبر مساحة جغرافية'], ['Highest tariff', 'أعلى رسوم جمركية']],
    [['What is a direct short-term effect of placing a high tariff on imported steel?', 'ما الأثر المباشر قصير المدى لفرض رسوم جمركية عالية على الصلب المستورد؟'], ['Higher prices for domestic buyers and manufacturers using steel', 'ارتفاع الأسعار على المشترين والمصنعين المحليين'], ['Free steel for everyone', 'صلب مجاني للجميع'], ['Zero change in prices', 'لا تغير في السعر']],
    [['Why might a country maintain domestic farming even when imported food is cheaper?', 'لماذا تحافظ دولة على زراعتها المحلية حتى لو كان المستورد أرخص؟'], ['Food security and resilience during supply shocks', 'الأمن الغذائي والمرونة وقت أزمات الإمداد'], ['To increase transport emissions', 'لزيادة انبعاثات النقل'], ['Because trade is always harmful', 'لأن التجارة ضارة دائمًا']]
  ]);

  Topic('y12w.dev', ['Development indicators and HDI', 'مؤشرات التنمية ومؤشر HDI'], 'worldmap', [
    ['Income alone does not capture development. The Human Development Index (HDI) combines three dimensions: life expectancy (health), years of schooling (education), and Gross National Income per capita. Clean water, girls’ and boys’ education, and fair institutions unlock lasting progress.', 'الدخل وحده لا يكفي لقياس التنمية؛ فمؤشر التنمية البشرية يجمع الصحة (متوسط العمر) والتعليم والدخل الفردي.'],
    ['Worked: Two nations can share the same income per person while one achieves far higher literacy and lower infant mortality through public health investment.', 'مثال محلول: قد تتساوى دولتان في الدخل وتتقدم إحداهما كثيرًا في التعليم والصحة.'],
    ['Watch out: national averages can hide stark gaps between capital cities and rural regions.', 'انتبه: المتوسطات الوطنية قد تُخفي فجوة كبيرة بين العواصم والأرياف.']
  ], [
    [['Which three dimensions make up the Human Development Index (HDI)?', 'ما الأبعاد الثلاثة لمؤشر التنمية البشرية؟'], ['Health (life expectancy), education, and income per capita', 'الصحة والتعليم والدخل الفردي'], ['Exports, stadium count, and rainfall', 'الصادرات والملاعب والأمطار'], ['Population size alone', 'عدد السكان وحده']],
    [['Why can a country’s average income per capita be misleading?', 'لماذا قد يكون متوسط الدخل الفردي مضللًا؟'], ['Severe inequality can leave most citizens poor while a few earn vast sums', 'التفاوت الشديد قد يُبقي الأغلبية فقراء رغم ارتفاع المتوسط'], ['Averages are illegal', 'المتوسطات ممنوعة'], ['Prices never vary', 'الأسعار لا تتفاوت']],
    [['Investing in clean water and primary healthcare tends to:', 'الاستثمار في المياه النظيفة والرعاية الصحية الأولية يؤدي إلى:'], ['Raise life expectancy, school attendance, and productivity together', 'رفع متوسط العمر وانتظام التعليم والإنتاجية معًا'], ['Lower literacy', 'خفض التعليم'], ['Have no economic effect', 'بلا أثر اقتصادي']]
  ]);

  U('world', 'y13w', ['Historiography and modern geography (Y13)', 'منهج التاريخ والجغرافيا المعاصرة (السنة ١٣)'], 4, 13, true);

  Topic('y13w.khaldun', ['Ibn Khaldūn and historical method', 'ابن خلدون ومنهج كتابة التاريخ'], 'scroll', [
    ['In his 1377 Muqaddimah, Ibn Khaldūn transformed history from mere storytelling into a critical social science. He urged historians to test reports not just by who said them, but by whether they fit real geography, economics, demographics, and human society (ʿumrān).', 'حوّل ابن خلدون في مقدمته التاريخ من مجرد سرد إلى علم نقدي، فدعا لفحص الأخبار بميزان العمران والاقتصاد وطبائع الاجتماع لا مجرد النقل.'],
    ['Worked: When an older chronicle claimed an impossible 600,000-man army marched through a tiny valley, Ibn Khaldūn calculated supply lines and terrain to expose the exaggeration.', 'مثال محلول: نقد ابن خلدون أرقام الجيوش المبالغ فيها بحساب الإمداد والتموين ومساحة الأرض.'],
    ['Watch out: Ibn Khaldūn listed partisan bias, flattery of rulers, and ignorance of changing times as the main traps that corrupt chronicles.', 'انتبه: نبّه ابن خلدون إلى التشيع للآراء والتقرب للسلطان والجهل بتبدل الأحوال كأبرز آفات المؤرخين.']
  ], [
    [['What major test did Ibn Khaldūn add to evaluating historical claims?', 'ما المعيار النقدي الكبير الذي أضافه ابن خلدون لفحص الأخبار التاريخية؟'], ['Testing whether a claim is physically, economically, and socially plausible', 'فحص إمكان الخبر بميزان العمران والاقتصاد وطبائع الواقع'], ['Accepting the longest book', 'قبول أطول كتاب'], ['Believing whichever army number is bigger', 'تصديق أكبر رقم للجيش']],
    [['What does ʿaṣabiyyah mean in Ibn Khaldūn’s analysis?', 'ما المقصود بـ «العصبية» عند ابن خلدون؟'], ['Social cohesion and group solidarity', 'التماسك الاجتماعي والتضامن الجماعي'], ['Anger alone', 'الغضب فقط'], ['Trade tariffs', 'الرسوم الجمركية']],
    [['Which trap did Ibn Khaldūn warn corrupts historical writing?', 'من أي آفة حذّر ابن خلدون في كتابة التاريخ؟'], ['Partisan bias and flattering the powerful', 'التشيع للآراء والتقرب لأصحاب النفوذ'], ['Checking numbers', 'مراجعة الأرقام'], ['Studying geography', 'دراسة الجغرافيا']]
  ]);

  Topic('y13w.modern', ['Turning points in modern Middle East & Africa', 'منعطفات في التاريخ الحديث للشرق الأوسط وإفريقيا'], 'worldmap', [
    ['Understanding today’s map requires knowing the 19th and 20th centuries: European powers drew many colonial borders: in Africa around the Berlin Conference of 1884–85, and in the Middle East after the First World War. These borders often cut across old trade routes and communities. In the middle of the 20th century, independence movements won back many countries, and people had to build new nations.', 'لفهم خريطة اليوم لا بد من دراسة حدود الحقبة الاستعمارية في القرن التاسع عشر وبداية العشرين، ثم حركات الاستقلال وبناء الدول الحديثة.'],
    ['Worked: Many modern straight-line borders on maps reflect colonial treaties drawn far from the people living on the ground, rather than natural watersheds or historic regions.', 'مثال محلول: كثير من الحدود المستقيمة على الخرائط تعكس اتفاقيات استعمارية لا معالم طبيعية أو مجتمعية.'],
    ['Watch out: avoid reducing whole continents to a single story; different regions pursued distinct paths in education, trade, and governance after independence.', 'انتبه: لا تختزل قارات كاملة في قصة واحدة؛ فقد سلكت الدول بعد الاستقلال مسارات متنوعة في التعليم والاقتصاد والحكم.']
  ], [
    [['Why do many modern borders in Africa and the Middle East follow straight geometric lines?', 'لماذا تتخذ كثير من الحدود الحديثة في إفريقيا والشرق الأوسط خطوطًا هندسية مستقيمة؟'], ['They were drawn in colonial agreements rather than along local communities or terrain', 'رُسمت في اتفاقيات استعمارية بعيدًا عن المجتمعات المحلية والتضاريس'], ['Rivers flow in exact straight lines', 'الأنهار تجري بخطوط مستقيمة'], ['Mountains are perfectly square', 'الجبال مربعة تمامًا']],
    [['What followed colonial rule across most of Africa and Asia between the 1940s and 1970s?', 'ماذا تلا الحقبة الاستعمارية في معظم إفريقيا وآسيا بين الأربعينيات والسبعينيات؟'], ['Waves of independence movements and post-colonial state-building', 'موجات الاستقلال وبناء الدول الحديثة'], ['The Bronze Age', 'العصر البرونزي'], ['The invention of writing', 'اختراع الكتابة']],
    [['Why study modern regional history using both local and external sources?', 'لماذا ندرس التاريخ الحديث بمصادر محلية وخارجية معًا؟'], ['To see perspectives and lived realities that one-sided archives miss', 'لرؤية الواقع والمنظورات التي تغفلها الأرشيفات أحادية الجانب'], ['To make reading longer', 'لإطالة القراءة'], ['Because dates differ', 'لاختلاف التواريخ']]
  ]);

  Topic('y13w.urban', ['Urbanisation and water stress', 'التحضر والإجهاد المائي'], 'city', [
    ['Over half of humanity now lives in cities. Rapid urban growth brings jobs, universities, and healthcare, yet strains housing, transport, and freshwater aquifers. In arid regions, sustainable cities pair leak reduction, wastewater recycling, and shade-smart architecture.', 'يعيش أكثر من نصف البشر في المدن اليوم. ويجلب التحضر السريع فرصًا لكنه يضغط على السكن والنقل والمياه، مما يتطلب تقليل الهدر وتدوير المياه والعمارة الملائمة للمناخ.'],
    ['Worked: Traditional Islamic courtyard houses and windcatchers (badgir) cooled desert cities passively long before electric air-conditioning.', 'مثال محلول: استعملت العمارة التقليدية الفناء الداخلي والملاقف الهوائية لتبريد المدن الصحراوية بطاقة طبيعية.'],
    ['Watch out: pumping groundwater faster than rainfall recharges it depletes fossil aquifers permanently.', 'انتبه: ضخ المياه الجوفية أسرع من تجددها بالأمطار يستنزف الخزانات العميقة بشكل دائم.']
  ], [
    [['What causes groundwater depletion in fast-growing arid cities?', 'ما سبب استنزاف المياه الجوفية في المدن الجافة سريعة النمو؟'], ['Extracting water faster than natural recharge', 'سحب المياه أسرع من معدل التغذية الطبيعية'], ['Using rain barrels', 'جمع مياه الأمطار'], ['Planting drought-tolerant trees', 'غرس أشجار مقاومة للجفاف']],
    [['How did traditional courtyard architecture help hot cities?', 'كيف ساعدت عمارة الفناء الداخلي التقليدية في المدن الحارة؟'], ['It created shaded microclimates and natural airflow', 'وفّرت ظلًا وتهوية طبيعية تقلل الحرارة'], ['It trapped maximum midday heat', 'حبست أقصى حرارة'], ['It required giant fans', 'احتاجت مراوح ضخمة']],
    [['Why does public transit matter in megacities?', 'لماذا يهم النقل العام في المدن الكبرى؟'], ['It moves far more people per lane with less congestion and pollution', 'ينقل أعدادًا أكبر بزحام وتلوث أقل'], ['It removes sidewalks', 'يلغي الأرصفة'], ['It slows down trains', 'يبطئ القطارات']]
  ]);

  Topic('y13w.climate', ['Energy transitions and adaptation', 'التحول في الطاقة والتكيف المناخي'], 'sunflower', [
    ['Shifting energy systems balances three needs (the energy trilemma): reliability (lights stay on), affordability (families can pay), and lower emissions (cleaner air and climate). Because wind and solar vary with weather, grids combine renewables with storage, interconnectors, and efficiency.', 'يوازن التحول في الطاقة بين الموثوقية والقدرة على تحمل التكلفة وخفض الانبعاثات، ويجمع المتجددات مع التخزين وكفاءة الاستهلاك.'],
    ['Worked: Insulating buildings cuts energy demand first, making it cheaper to meet the remaining demand cleanly.', 'مثال محلول: عزل المباني يخفض الطلب على الطاقة أولًا، فيسهل تغطية الباقي بطاقة نظيفة.'],
    ['Watch out: mitigation reduces emissions, whereas adaptation prepares communities for heatwaves, droughts, and floods already occurring.', 'انتبه: التخفيف يقلل الانبعاثات، أما التكيف فيُعدّ المجتمعات لمواجهة موجات الحر والجفاف والفيضانات.']
  ], [
    [['What are the three corners of the energy trilemma?', 'ما أركان معادلة الطاقة الثلاثة؟'], ['Reliability, affordability, and environmental sustainability', 'الموثوقية والتكلفة المعقولة والاستدامة البيئية'], ['Speed, colour, and weight', 'السرعة واللون والوزن'], ['Oil, coal, and gas only', 'النفط والفحم والغاز فقط']],
    [['Why do grids with high solar and wind share need storage or flexible backup?', 'لماذا تحتاج الشبكات المعتمدة على الشمس والرياح إلى تخزين أو مساندة مرنة؟'], ['Generation varies with clouds, night, and calm weather while demand is continuous', 'لأن التوليد يتغير مع الطقس والليل بينما الطلب مستمر'], ['Solar panels work best at midnight', 'الألواح تعمل أفضل منتصف الليل'], ['Wires stop conducting in summer', 'الأسلاك تتوقف صيفًا']],
    [['Building flood barriers and drought-resistant crops is primarily:', 'بناء حواجز الفيضانات وزراعة محاصيل مقاومة للجفاف يُعد أساسًا:'], ['Climate adaptation', 'تكيفًا مناخيًا'], ['Ignoring weather', 'تجاهلًا للطقس'], ['Mining', 'تعدينًا']]
  ]);

  Study('y13w.sources', ['Cross-checking primary sources', 'مقابلة المصادر التاريخية الأولية'], 'lens', [
    ['Historians never rely on one primary source alone. For every document, examine provenance (who wrote it, when, and for whom?), purpose (why was it created?), and corroboration (do independent records, archaeology, or tax ledgers confirm it?).', 'لا يكتفي المؤرخ بمصدر أولي واحد؛ بل يفحص الأصل (من كتبه ومتى ولمن؟) والغرض والتقاطع مع مصادر مستقلة أخرى.'],
    ['Worked: A royal court chronicle praises a ruler’s harvest tax, while a merchant’s private letter from the same year complains of empty markets; comparing both reveals a fuller picture.', 'مثال محلول: مقابلة سجل البلاط الرسمي برسالة تاجر خاصة في السنة نفسها تكشف صورة أصدق.'],
    ['Watch out: a biased primary source is NOT useless; it is valuable evidence of what its author wanted readers to believe.', 'انتبه: المصدر الأولي المنحاز ليس عديم الفائدة؛ بل يكشف ما أراد كاتبه إقناع الناس به.']
  ], [
    [['Why is a biased primary source still valuable to a historian?', 'لماذا يظل المصدر الأولي المنحاز مفيدًا للمؤرخ؟'], ['It reveals the attitudes, motives, and propaganda of its time', 'يكشف مواقف عصره ودوافعه وخطابه'], ['Because every sentence is guaranteed true', 'لأن كل جملة فيه صحيحة يقينًا'], ['It replaces all other evidence', 'يغني عن سائر الأدلة']],
    [['What does corroboration mean in history?', 'ماذا يعني التقاطع والتعضيد (corroboration) في التاريخ؟'], ['Checking whether independent sources confirm or complicate a claim', 'التحقق من تأييد مصادر مستقلة أخرى للدعوى أو تقييدها'], ['Repeating one quote ten times', 'تكرار اقتباس واحد عشر مرات'], ['Guessing missing dates', 'تخمين التواريخ']]
  ],
  ['Imagine you are researching a 19th-century port city using (A) an official harbour tax ledger and (B) a traveller’s published diary. In 4 to 5 sentences, explain one strength and one limitation of each source.', 'تخيل أنك تبحث تاريخ مدينة ساحلية في القرن التاسع عشر اعتمادًا على (أ) سجل ضرائب الميناء الرسمي و(ب) يوميات رحالة منشورة. اشرح في ٤ إلى ٥ جمل ميزة واحدة وقيدًا واحدًا لكل مصدر.'],
  [['Identified a concrete strength and limit of the tax ledger', 'ذكرت ميزة وقيدًا محددين لسجل الضرائب'], ['Identified a concrete strength and limit of the traveller’s diary', 'ذكرت ميزة وقيدًا محددين ليوميات الرحالة'], ['Explained why combining both beats relying on either alone', 'بيّنت فائدة الجمع بين المصدرين']]);

  U('world', 'y14w', ['Law, data literacy and public policy (Y14)', 'القانون والوعي الإحصائي والسياسة العامة (السنة ١٤)'], 4, 14, true);

  Topic('y14w.law', ['International law and treaties', 'القانون الدولي والمعاهدات'], 'scale', [
    ['A country’s own laws are backed by its police. International law is different. It rests mainly on treaties, which states choose to sign, and on long-standing custom, such as protecting diplomats and protecting civilians in war. Enforcement depends on courts, diplomacy, trade leverage, and collective will.', 'بخلاف القانون الداخلي، يقوم القانون الدولي أساسًا على المعاهدات والعرف الدولي (كحماية المدنيين والحصانة الدبلوماسية)، ويعتمد تنفيذه على المحاكم والدبلوماسية والإرادة الدولية.'],
    ['Worked: Treaties governing international aviation and shipping work smoothly every day because every country benefits from shared safety rules.', 'مثال محلول: تنجح معاهدات الطيران والملاحة الدولية يوميًا لتوافق مصالح الدول على معايير السلامة.'],
    ['Watch out: double standards in enforcement weaken trust in international institutions, which is why legal consistency matters.', 'انتبه: ازدواجية المعايير في التطبيق تضعف الثقة بالمؤسسات الدولية.']
  ], [
    [['How does international law differ most sharply from domestic law?', 'فيمَ يختلف القانون الدولي أساسًا عن القانون الداخلي؟'], ['There is no single world police force above sovereign states', 'لا توجد شرطة عالمية واحدة فوق الدول ذات السيادة'], ['International treaties are never written down', 'المعاهدات الدولية لا تُكتب أبدًا'], ['Domestic courts never exist', 'لا توجد محاكم محلية']],
    [['What is international humanitarian law designed to protect during armed conflict?', 'ماذا يحمي القانون الدولي الإنساني في النزاعات المسلحة؟'], ['Civilians, medical workers, and prisoners of war', 'المدنيين والطواقم الطبية وأسرى الحرب'], ['Only stock exchanges', 'البورصات فقط'], ['Sports schedules', 'جداول الرياضة']],
    [['Why do aviation and postal treaties enjoy high compliance worldwide?', 'لماذا تحظى معاهدات الطيران والبريد بالتزام عالمي مرتفع؟'], ['All nations share a clear mutual interest in predictable safety', 'لتوافق المصلحة المشتركة للجميع في السلامة والانتظام'], ['Because airplanes never cross borders', 'لأن الطائرات لا تعبر الحدود'], ['By pure luck', 'بمحض الصدفة']]
  ]);

  Topic('y14w.corr', ['Correlation, causation, and confounders', 'الارتباط والسببية والمتغيرات المربكة'], 'scale', [
    ['Two variables moving together (correlation) does NOT prove one causes the other. A hidden third factor (confounder) may drive both, or the arrow of causation may run backwards. Establishing causation requires controlled experiments or careful natural-experiment methods.', 'ترافق متغيرين (الارتباط) لا يثبت أن أحدهما يسبب الآخر؛ فقد يكون هناك متغير ثالث خفي (مربك) يحركهما معًا.'],
    ['Worked: Ice-cream sales and sunburns rise together every July. Ice cream does NOT cause sunburn; hot sunny weather (the confounder) drives both.', 'مثال محلول: ترتفع مبيعات المثلجات وحروق الشمس معًا في الصيف؛ والمسبب المشترك هو الحر والشمس لا المثلجات.'],
    ['Watch out: headlines saying “Food X linked to Y” report correlation, not proven causation.', 'انتبه: العناوين التي تقول «يرتبط الغذاء X بـ Y» تشير إلى ارتباط إحصائي لا سببية مثبتة.']
  ], [
    [['Cities with more firefighters at a fire also show more fire damage. What is the confounder?', 'المدن التي يحضر فيها رجال إطفاء أكثر للحريق تشهد أضرارًا أكبر. ما المتغير المربك؟'], ['The size of the fire (bigger fires draw more firefighters AND cause more damage)', 'حجم الحريق نفسه (يجلب رجال إطفاء أكثر ويسبب ضررًا أكبر)'], ['Firefighters start fires', 'رجال الإطفاء يشعلون النار'], ['Water makes fire hotter', 'الماء يزيد النار']],
    [['Which study design gives the strongest evidence for causation?', 'أي تصميم بحثي يعطي أقوى دليل على السببية؟'], ['A well-run randomised controlled trial', 'تجربة عشوائية مضبوطة جيدة التصميم'], ['A single coincidence', 'مصادفة واحدة'], ['An online poll', 'استطلاع عابر على الإنترنت']],
    [['In science news, the phrase “is associated with” signals:', 'في الأخبار العلمية، عبارة «يرتبط بـ» تدل على:'], ['Correlation, not yet proven causation', 'ارتباطًا إحصائيًا لا سببية مثبتة بعد'], ['100% direct causation', 'سببية مباشرة مؤكدة ١٠٠٪'], ['Mathematical impossibility', 'استحالة رياضية']]
  ]);

  Topic('y14w.civic', ['Civic duty, charity, and waqf', 'المسؤولية المدنية والوقف الخيري'], 'masjid', [
    ['Healthy societies rely not only on states and markets, but on a third sector of civic trust: voluntary associations, neighbourhood care, and enduring endowments. In Islamic civilisation, the waqf (permanent charitable endowment) funded hospitals, schools, water fountains, and student scholarships for centuries.', 'تنهض المجتمعات السليمة بقطاع مدني متين إلى جانب الدولة والسوق. وفي الحضارة الإسلامية موّل الوقف الخيري المستشفيات والمدارس والأسبلة والمنح الدراسية لقرون.'],
    ['Worked: Unlike a one-off donation that is spent once, a waqf preserves the principal asset (such as a building or orchard) and dedicates its ongoing income to public benefit.', 'مثال محلول: بخلاف التبرع العابر، يحبس الوقف الأصل ويُصرف ريعه المتجدد في النفع العام.'],
    ['Watch out: effective charity pairs compassion with accountability, transparency, and listening to what local communities actually need.', 'انتبه: العمل الخيري الفاعل يجمع بين الرحمة والشفافية وسماع الاحتياج الفعلي للمجتمع.']
  ], [
    [['How does a waqf endowment differ from a one-time cash gift?', 'كيف يختلف الوقف عن التبرع النقدي لمرة واحدة؟'], ['The principal is preserved so its ongoing returns fund benefit for generations', 'يُحبس الأصل ليُصرف ريعه المتجدد عبر الأجيال'], ['It must be spent in 24 hours', 'يجب إنفاقه في ٢٤ ساعة'], ['It only funds private palaces', 'يموّل القصور الخاصة فقط']],
    [['Which public services were historically funded by awqāf across the Muslim world?', 'أي خدمات عامة موّلتها الأوقاف تاريخيًا في العالم الإسلامي؟'], ['Hospitals, schools, libraries, and public water fountains', 'المستشفيات والمدارس والمكتبات وأسبلة المياه'], ['Only military parades', 'العروض العسكرية فقط'], ['None of the above', 'لا شيء مما سبق']],
    [['What helps charitable organisations stay trustworthy over time?', 'ما الذي يحفظ موثوقية المؤسسات الخيرية عبر الزمن؟'], ['Clear governance, audited accounts, and measurable impact', 'الحوكمة الواضحة والشفافية المالية وقياس الأثر'], ['Hiding how funds are spent', 'إخفاء أوجه الإنفاق'], ['Ignoring beneficiaries', 'تجاهل المستفيدين']]
  ]);

  Study('y14w.policy', ['Weighing trade-offs in public policy', 'الموازنة بين الخيارات في السياسة العامة'], 'bridge', [
    ['Real public policy rarely offers magic solutions with zero downsides. Every proposal involves trade-offs across cost, fairness, feasibility, and unintended consequences. Good analysis compares concrete alternatives instead of comparing a flawed reality with an imaginary utopia.', 'نادرًا ما تقدم السياسات العامة حلولًا بلا تكلفة؛ فكل خيار ينطوي على موازنة بين الكلفة والعدالة والقابلية للتنفيذ والآثار غير المقصودة.'],
    ['Worked: Making city buses free increases ridership and helps low-income riders, yet requires replacing fare revenue through taxes or cutting frequency if underfunded.', 'مثال محلول: مجانية الحافلات تزيد الركاب وتعين ذوي الدخل المحدود، لكنها تتطلب تمويلًا بديلًا مستدامًا للحفاظ على الجودة.'],
    ['Watch out: always ask “And then what?” to spot second-order effects (like how people change behaviour after a new rule).', 'انتبه: اسأل دائمًا «ثم ماذا بعد؟» لاكتشاف الآثار الجانبية وتغيّر سلوك الناس بعد القرار.']
  ], [
    [['Why must policy analysts check for “unintended consequences”?', 'لماذا يفحص محللو السياسات «الآثار غير المقصودة»؟'], ['People adapt their behaviour to new rules in ways that can undercut or shift the goal', 'لأن الناس يكيّفون سلوكهم مع القواعد الجديدة بطرق قد تغيّر النتيجة'], ['Because rules never affect anyone', 'لأن القواعد لا تؤثر في أحد'], ['Only to delay decisions forever', 'لتأخير القرارات للأبد']],
    [['What is the right baseline for judging a policy proposal?', 'ما المعيار الصحيح للحكم على مقترح سياسة عامة؟'], ['Comparing it against realistic alternatives and the status quo', 'مقارنته بالبدائل الواقعية والوضع القائم'], ['Comparing it to perfection with zero cost', 'مقارنته بمثالية بلا أي تكلفة'], ['Judging by its slogan alone', 'الحكم بشعاره فقط']]
  ],
  ['Analyse one local policy idea (for example: pedestrianising a busy high street, or funding community sports centres). In 5 to 6 sentences, state two clear benefits, two realistic trade-offs, and one safeguard to manage the downsides.', 'حلّل مقترحًا محليًا واحدًا (مثل تحويل شارع تجاري للمشاة فقط أو تمويل مراكز رياضية مجتمعية) في ٥ إلى ٦ جمل تذكر فيها فائدتين واضحتين وتكلفتين واقعيتين وضابطًا لمعالجة السلبيات.'],
  [['Stated two concrete benefits for residents', 'ذكرت فائدتين ملموستين للسكان'], ['Identified two realistic costs or trade-offs', 'حددت تكلفتين أو قيدين واقعيين'], ['Proposed a practical safeguard or pilot test', 'اقترحت ضابطًا عمليًا أو تجربة مرحلية']]);

  /* ================= DYNAMIC COMPUTING & ENGINEERING: YEARS 11 TO 14 ================= */
  U('computing', 'y11k', ['Binary, logic and SQL practice (Y11)', 'الثنائي والمنطق وقواعد البيانات (السنة ١١)'], 4, 11, true);

  Topic('y11k.bin', ['Binary, hex and two’s complement', 'النظام الثنائي والست عشري والمتمم الثنائي'], 'abacus', [
    ['Every 4 bits (a nibble) maps cleanly to one hexadecimal digit (0–9, A=10..F=15). In 8-bit two’s complement, the leftmost bit has weight −128 instead of +128, so negative numbers add naturally without extra hardware.', 'كل ٤ بتات تقابل رقمًا ست عشريًا واحدًا (A=10..F=15). وفي المتمم الثنائي لـ٨ بتات يحمل البت الأيسر الوزن −١٢٨ لتمثيل السالب.'],
    ['Worked: Hex 2A = 2 × 16 + 10 = 42. In 8-bit two’s complement, 11111111 = −128 + 127 = −1.', 'مثال محلول: الست عشري 2A = 2×16 + 10 = 42. وفي المتمم الثنائي 11111111 = −1.'],
    ['Watch out: hex 10 is 16 in decimal, NOT ten!', 'انتبه: العدد 10 بالنظام الست عشري يساوي ١٦ بالعشري لا عشرة!']
  ], [
    function (r) { var hi = r.int(1, 9), lo = r.int(0, 9); return P(['Convert hexadecimal 0x' + hi + lo + ' to decimal.', 'حوّل الست عشري 0x' + hi + lo + ' إلى عشري.'], hi + ' × 16 + ' + lo, hi * 16 + lo); },
    function (r) { var hi = r.int(1, 5), letIdx = r.int(0, 5), ch = 'ABCDEF'[letIdx], lv = 10 + letIdx; return P(['Convert hexadecimal 0x' + hi + ch + ' to decimal (' + ch + ' = ' + lv + ').', 'حوّل 0x' + hi + ch + ' إلى عشري.'], hi + ' × 16 + ' + lv, hi * 16 + lv); },
    function (r) { var k = r.int(1, 20); return X(['In 8-bit two’s complement, the sign bit is −128. Value of −128 + ' + (128 - k) + '?', 'قيمة المتمم الثنائي لـ −128 + ' + (128 - k) + '؟'], '−128 + ' + (128 - k), -k); }
  ]);

  Topic('y11k.bool', ['Boolean algebra and De Morgan’s laws', 'الجبر البوليني وقوانين دي مورغان'], 'plug', [
    ['Boolean identities simplify circuits and conditions: A AND 1 = A, A OR 0 = A, A AND (NOT A) = 0. De Morgan’s laws flip AND/OR when pushing NOT inside: NOT(A AND B) = (NOT A) OR (NOT B), and NOT(A OR B) = (NOT A) AND (NOT B).', 'تبسّط متطابقات الجبر البوليني الدوائر والشروط. وقانونا دي مورغان: نفي (A و B) يساوي (نفي A أو نفي B)، ونفي (A أو B) يساوي (نفي A و نفي B).'],
    ['Worked: “It is NOT true that (x > 0 AND y > 0)” simplifies to “(x ≤ 0) OR (y ≤ 0)”.', 'مثال محلول: نفي (x > 0 و y > 0) يكافئ (x ≤ 0 أو y ≤ 0).'],
    ['Watch out: pushing NOT through AND ALWAYS flips AND to OR (and OR to AND). Forgetting to flip is a classic bug in if-statements.', 'انتبه: إدخال النفي على AND يقلبها حتمًا إلى OR، والعكس بالعكس.']
  ], [
    function (r) { var a = r.pick([0, 1]), b = r.pick([0, 1]); return P(['Evaluate (A AND B) OR (NOT A) when A = ' + a + ', B = ' + b + ' (answer 0 or 1).', 'احسب قيمة العبارة المنطقية (0 أو 1).'], 'A = ' + a + ', B = ' + b, (a && b) || !a ? 1 : 0); },
    [['By De Morgan’s law, NOT(A OR B) equals:', 'بقانون دي مورغان، نفي (A أو B) يساوي:'], ['(NOT A) AND (NOT B)', '(نفي A) و (نفي B)'], ['(NOT A) OR (NOT B)', '(نفي A) أو (نفي B)'], ['A AND B', 'A و B']],
    [['What does A AND (NOT A) always simplify to?', 'إلى ماذا تتبسط دائمًا A AND (NOT A)؟'], ['0 (False)', '٠ (خطأ)'], ['1 (True)', '١ (صواب)'], ['A', 'A']]
  ]);

  Topic('y11k.sql', ['Relational databases and SQL', 'قواعد البيانات العلائقية وSQL'], 'box', [
    ['A relational table stores each entity once with a unique primary key (ID). Tables link through foreign keys. Core SQL clauses run in logical order: FROM table -> WHERE filter -> SELECT columns -> ORDER BY sort.', 'تحفظ الجداول العلائقية كل سجل بمفتاح أساسي فريد، وترتبط عبر المفاتيح الأجنبية. وتنفّذ SQL: FROM ثم WHERE ثم SELECT ثم ORDER BY.'],
    ['Worked: SELECT name FROM students WHERE year >= 11 ORDER BY name; fetches only Year 11+ names alphabetically.', 'مثال محلول: SELECT name FROM students WHERE year >= 11 تجلب أسماء السنة ١١ فما فوق فقط.'],
    ['Watch out: never build SQL by gluing raw user text into a query string; use parameterised queries to prevent SQL injection.', 'انتبه: لا تدمج مدخلات المستخدم مباشرة في نص الاستعلام؛ استعمل الاستعلامات المعلمة لمنع حقن SQL.']
  ], [
    [['Which key uniquely identifies every single row inside a table?', 'أي مفتاح يميّز كل صف بشكل فريد داخل الجدول؟'], ['Primary key', 'المفتاح الأساسي (Primary key)'], ['Comment line', 'سطر التعليق'], ['Sort order', 'ترتيب الفرز']],
    [['Which SQL clause filters rows before returning results?', 'أي عبارة في SQL تصفي الصفوف وفق شرط؟'], ['WHERE', 'WHERE'], ['ORDER BY', 'ORDER BY'], ['CREATE', 'CREATE']],
    [['How do developers defend against SQL injection?', 'كيف يحمي المطورون التطبيقات من حقن SQL؟'], ['Parameterised / prepared statements', 'الاستعلامات المعلمة (Prepared statements)'], ['Hiding the table name', 'إخفاء اسم الجدول'], ['Making passwords shorter', 'تقصير كلمات المرور']]
  ]);

  U('computing', 'y12k', ['Algorithms, recursion and networks (Y12)', 'الخوارزميات والتكرار والشبكات (السنة ١٢)'], 4, 12, true);

  Topic('y12k.bigo', ['Counting operations and Big-O', 'حساب الخطوات وتعقيد Big-O'], 'stopwatch', [
    ['Big-O measures how runtime scales as input size n grows: O(1) constant, O(log n) binary search (halving each step), O(n) single loop, O(n log n) merge sort, O(n²) nested loops.', 'يقيس رمز Big-O كيف ينمو زمن التنفيذ مع كبر n: ثابت O(1)، لوغاريتمي O(log n)، خطي O(n)، وتربيعي O(n²).'],
    ['Worked: Binary search on 1,024 sorted items needs at most log₂(1024) = 10 checks; linear search could need 1,024.', 'مثال محلول: البحث الثنائي في ١٠٢٤ عنصرًا مرتبًا يحتاج على الأكثر ١٠ خطوات مقابل ١٠٢٤ في الخطي.'],
    ['Watch out: Big-O drops constant multipliers (3n + 5 is still O(n)), focusing on the dominant term as n gets huge.', 'انتبه: يُهمِل Big-O الثوابت ويركز على الحد الأكبر نموًا عند تضخم n.']
  ], [
    function (r) { var p = r.int(4, 10); return P(['Max comparisons for binary search on 2^' + p + ' (' + Math.pow(2, p) + ') sorted items.', 'أقصى عدد مقارنات للبحث الثنائي في ' + Math.pow(2, p) + ' عنصرًا مرتبًا.'], 'log₂(' + Math.pow(2, p) + ')', p); },
    function (r) { var n = r.int(4, 12); return P(['An O(n²) nested loop runs n × n steps. How many steps for n = ' + n + '?', 'حلقة متداخلة O(n²) تنفذ n × n خطوة. كم خطوة عند n = ' + n + '؟'], n + '²', n * n); },
    [['Which complexity scales fastest for huge sorted lookups?', 'أي تعقيد هو الأسرع عند البحث في بيانات ضخمة مرتبة؟'], ['O(log n)', 'O(log n)'], ['O(n)', 'O(n)'], ['O(n²)', 'O(n²)']]
  ]);

  Topic('y12k.recur', ['Tracing recursion and base cases', 'تتبع الدوال التكرارية وحالة الأساس'], 'ladder', [
    ['A recursive function calls itself on a smaller problem until it hits a base case that stops the chain. Each active call sits on the call stack until the base case returns and unwinds.', 'تستدعي الدالة التكرارية نفسها على مسألة أصغر حتى تصل لحالة الأساس التي توقف الاستدعاء، وتحفظ النداءات في مكدس الاستدعاء.'],
    ['Worked: f(n) = n + f(n − 1) with f(0) = 0. f(4) = 4 + 3 + 2 + 1 + 0 = 10.', 'مثال محلول: f(4) = 4 + 3 + 2 + 1 + 0 = 10.'],
    ['Watch out: missing a base case (or stepping away from it) causes infinite recursion and a stack overflow crash.', 'انتبه: غياب حالة الأساس يسبب استدعاءً لا نهائيًا وفيضان المكدس (stack overflow).']
  ], [
    function (r) { var n = r.int(3, 7); return P(['Trace sum(n) = n + sum(n − 1), sum(0) = 0. Find sum(' + n + ').', 'تتبع sum(' + n + ') حيث sum(0) = 0.'], '1 + 2 + ... + ' + n, n * (n + 1) / 2); },
    function (r) { var a = r.int(2, 5), n = r.int(2, 4); return P(['Trace f(0) = 1, f(k) = ' + a + ' × f(k − 1). Find f(' + n + ').', 'تتبع الدالة التكرارية لإيجاد f(' + n + ').'], a + '^' + n, Math.pow(a, n)); },
    [['What happens if a recursive function lacks a reachable base case?', 'ماذا يحدث إذا افتقرت الدالة التكرارية لحالة أساس؟'], ['Stack overflow error', 'فيضان مكدس الاستدعاء (Stack overflow)'], ['It returns 0 cleanly', 'تعيد صفرًا بأمان'], ['It speeds up the CPU', 'تسرّع المعالج']]
  ]);

  Topic('y12k.net', ['Network throughput, packets and subnets', 'سرعة الشبكة والحزم والشبكات الفرعية'], 'worldmap', [
    ['Files travel across networks broken into packets, each carrying headers (source, destination, sequence number). Note units: network speed is in bits per second (Mbps), while file sizes are in BYTES (1 byte = 8 bits).', 'تنتقل الملفات في الشبكات مقسّمة إلى حزم تحمل عناوين المصدر والوجهة والترتيب. وتُقاس سرعة الشبكة بالبت في الثانية، بينما حجم الملف بالبايت (٨ بتات).'],
    ['Worked: Sending a 20 MB file (160 megabits) over a 40 Mbps link takes 160 ÷ 40 = 4 seconds.', 'مثال محلول: ملف ٢٠ ميغابايت (١٦٠ ميغابت) عبر خط ٤٠ ميغابت/ث يستغرق ٤ ثوانٍ.'],
    ['Watch out: forgetting to multiply bytes by 8 makes your transfer-time estimate 8 times too fast!', 'انتبه: نسيان الضرب في ٨ عند التحويل من بايت إلى بت يجعل تقديرك للزمن خاطئًا بثمانية أضعاف!']
  ], [
    function (r) { var speed = r.pick([20, 40, 80]), secs = r.int(2, 8), mb = speed * secs / 8; return P(['Time in seconds to transfer a ' + mb + ' MB file at ' + speed + ' Mbps (1 byte = 8 bits).', 'الزمن بالثواني لنقل ' + mb + ' ميغابايت بسرعة ' + speed + ' ميغابت/ث.'], '(' + mb + ' × 8) ÷ ' + speed, secs); },
    function (r) { var bits = r.int(3, 6); return P(['A subnet reserves ' + bits + ' host bits. Usable host addresses = 2^' + bits + ' − 2.', 'عدد عناوين المضيفين المتاحة (2^' + bits + ' − 2).'], Math.pow(2, bits) + ' − 2', Math.pow(2, bits) - 2); },
    [['Why does TCP split large files into numbered packets?', 'لماذا يقسّم TCP الملفات الكبيرة إلى حزم مرقمة؟'], ['Packets can route independently and only lost pieces need resending', 'لتسلك الحزم مسارات مرنة ويُعاد إرسال المفقود فقط'], ['To make files bigger', 'لتكبير حجم الملف'], ['Because cables only carry one bit per hour', 'لأن الكابلات تنقل بتًا كل ساعة']]
  ]);

  U('computing', 'y13k', ['Hash tables and normalisation (Y13)', 'جداول التجزئة وتطبيع البيانات (السنة ١٣)'], 4, 13, true);

  Topic('y13k.hash', ['Hash tables and collisions', 'جداول التجزئة والتصادم'], 'box', [
    ['A hash function maps a key straight to an array slot (index = key mod tableSize), giving O(1) average lookup. When two keys land on the same slot (a collision), tables resolve it via chaining (a list per slot) or linear probing (next open slot).', 'تحوّل دالة التجزئة المفتاح مباشرة إلى فهرس في المصفوفة ببحث متوسط O(1)، ويُعالج التصادم بالتسلسل أو الفحص الخطي.'],
    ['Worked: Table size 11, key 37 -> 37 mod 11 = 4 (since 3 × 11 = 33, remainder 4).', 'مثال محلول: جدول حجمه ١١ والمفتاح ٣٧: باقي قسمة ٣٧ على ١١ هو ٤.'],
    ['Watch out: if a hash table gets too full (high load factor), collisions pile up and speed degrades towards O(n).', 'انتبه: امتلاء جدول التجزئة يكثر التصادمات ويبطئ البحث نحو O(n).']
  ], [
    function (r) { var m = r.pick([7, 10, 11]), k = r.int(15, 65); return P(['Hash slot for key ' + k + ' using key mod ' + m + '.', 'الفهرس الناتج عن باقي قسمة ' + k + ' على ' + m + '.'], k + ' mod ' + m, k % m); },
    [['What is a collision in a hash table?', 'ما هو التصادم في جدول التجزئة؟'], ['Two distinct keys hashing to the same slot index', 'إعطاء مفتاحين مختلفين الفهرس نفسه'], ['Deleting a key', 'حذف مفتاح'], ['Sorting an array', 'ترتيب مصفوفة']],
    [['What is the average lookup complexity of a well-sized hash table?', 'ما متوسط تعقيد البحث في جدول تجزئة جيد الحجم؟'], ['O(1)', 'O(1)'], ['O(n²)', 'O(n²)'], ['O(2^n)', 'O(2^n)']]
  ]);

  Topic('y13k.norm', ['Database normalisation (1NF to 3NF)', 'تطبيع قواعد البيانات (1NF إلى 3NF)'], 'books', [
    ['Normalisation removes redundant copies of data so updates never contradict each other. 1NF: atomic values (no repeating lists in one cell). 2NF: every non-key field depends on the WHOLE primary key. 3NF: no non-key field depends on another non-key field (“the key, the whole key, and nothing but the key”).', 'يزيل التطبيع التكرار المتناقض: 1NF قيم ذرية، 2NF اعتماد كامل على المفتاح الأساسي، و3NF لا اعتماد غير مباشر بين حقول غير مفتاحية.'],
    ['Worked: Storing a student’s teacher’s phone number in every enrolment row duplicates it; move teacher details to a separate Teachers table.', 'مثال محلول: نقل بيانات المعلم لجدول مستقل يمنع التكرار والتعارض عند تحديث رقمه.'],
    ['Watch out: storing comma-separated lists like “Math, Science, Arabic” in one cell breaks First Normal Form (1NF).', 'انتبه: وضع قائمة مفصولة بفواصل داخل خلية واحدة يخالف النموذج الطبيعي الأول 1NF.']
  ], [
    [['Putting “Ali, Sara, Omar” inside one single table cell violates:', 'وضع عدة أسماء مفصولة بفواصل في خلية واحدة يخالف:'], ['First Normal Form (1NF)', 'النموذج الطبيعي الأول (1NF)'], ['Encryption', 'التشفير'], ['Binary arithmetic', 'الحساب الثنائي']],
    [['Why do database designers normalise tables to 3NF?', 'لماذا يطبّع المصممون الجداول حتى 3NF؟'], ['To eliminate redundant data and update anomalies', 'لإزالة التكرار وتناقض التحديثات'], ['To duplicate every record', 'لتكرار كل سجل'], ['To delete primary keys', 'لحذف المفاتيح الأساسية']],
    [['In 3NF, every non-key attribute must depend on:', 'في 3NF يجب أن يعتمد كل حقل غير مفتاحي على:'], ['The key, the whole key, and nothing but the key', 'المفتاح الأساسي كاملًا ولا شيء سواه'], ['Another non-key attribute', 'حقل غير مفتاحي آخر'], ['Row colour', 'لون الصف']]
  ]);

  U('computing', 'y14k', ['Graphs and concurrency (Y14)', 'الرسوم البيانية والتزامن (السنة ١٤)'], 4, 14, true);

  Topic('y14k.graph', ['Graph edges and shortest paths', 'الرسوم البيانية وأقصر المسارات'], 'worldmap', [
    ['Graphs model road maps, networks, and dependencies using vertices (nodes) and edges. A tree with V nodes always has exactly V − 1 edges. A complete undirected graph has V(V − 1)/2 edges. Dijkstra’s algorithm finds shortest paths when all edge weights are non-negative.', 'تمثل الرسوم البيانية الشبكات والطرق بعقد وحواف. للشجرة ذات V عقدة دائمًا V − 1 حافة، وللرسم الكامل V(V − 1)/2 حافة، وتجد خوارزمية ديكسترا أقصر مسار للأوزان غير السالبة.'],
    ['Worked: A complete network of 6 servers needs 6 × 5 ÷ 2 = 15 direct links; a spanning tree needs only 6 − 1 = 5 links.', 'مثال محلول: ٦ خوادم تحتاج ١٥ رابطًا للرسم الكامل، و٥ روابط فقط للشجرة الممتدة.'],
    ['Watch out: Dijkstra’s algorithm fails if edges have NEGATIVE weights; use Bellman-Ford for those.', 'انتبه: تفشل خوارزمية ديكسترا مع الأوزان السالبة.']
  ], [
    function (r) { var v = r.int(4, 10); return P(['Edges in a complete undirected graph on ' + v + ' vertices: V(V − 1) ÷ 2.', 'عدد الحواف في رسم كامل من ' + v + ' عقد.'], v + ' × ' + (v - 1) + ' ÷ 2', v * (v - 1) / 2); },
    function (r) { var v = r.int(5, 25); return P(['How many edges does any spanning tree on ' + v + ' nodes have?', 'كم حافة لأي شجرة ممتدة ذات ' + v + ' عقدة؟'], 'V − 1', v - 1); },
    [['When does Dijkstra’s shortest-path algorithm fail?', 'متى تفشل خوارزمية ديكسترا لأقصر مسار؟'], ['When the graph contains negative edge weights', 'عند وجود حواف بأوزان سالبة'], ['When the graph has 5 nodes', 'عند وجود ٥ عقد'], ['When weights are positive integers', 'عندما تكون الأوزان موجبة']]
  ]);

  Topic('y14k.conc', ['Concurrency, race conditions and locks', 'التزامن وحالات التسابق والأقفال'], 'gear', [
    ['When two threads read and update shared data at the same time without coordination, a race condition occurs: both read balance = 100, both add 10, and both write 110 instead of 120! A mutex lock protects critical sections, yet locking in opposite orders can cause deadlock.', 'عند تعديل خيطين للبيانات نفسها معًا بلا تنسيق تقع حالة تسابق فتضيع التحديثات. ويحمي القفل (mutex) المقطع الحرج، لكن تداخل الأقفال قد يسبب جمودًا (deadlock).'],
    ['Worked: Thread 1 holds Lock A waiting for B while Thread 2 holds Lock B waiting for A -> deadlock; always acquire locks in one consistent global order.', 'مثال محلول: انتظار متبادل بين قفلين يسبب جمودًا، والحل توحيد ترتيب أخذ الأقفال.'],
    ['Watch out: race conditions may vanish during slow single-user tests and only strike under heavy real-world load.', 'انتبه: حالات التسابق قد لا تظهر في الاختبار البسيط وتظهر فجأة تحت الضغط الحقيقي.']
  ], [
    [['Two threads simultaneously read count = 5, add 1, and write back 6. This bug is a:', 'خيطان يقرآن 5 ويضيفان 1 فيكتبان 6 بدل 7. هذا الخطأ يسمى:'], ['Race condition', 'حالة تسابق (Race condition)'], ['Syntax error', 'خطأ نحوي'], ['Compiler warning', 'تحذير مترجم']],
    [['What is a deadlock?', 'ما هو الجمود (Deadlock)؟'], ['Two or more tasks waiting forever for resources held by each other', 'مهمتان أو أكثر تنتظر كل منهما موردًا تحجزه الأخرى إلى الأبد'], ['A fast database index', 'فهرس سريع'], ['A closed browser tab', 'تبويب مغلق']],
    [['What prevents circular-wait deadlocks when acquiring multiple locks?', 'ما الذي يمنع الجمود عند الحاجة لأكثر من قفل؟'], ['Always acquiring locks in the exact same fixed order', 'أخذ الأقفال دائمًا بالترتيب الثابت نفسه'], ['Removing all locks', 'إزالة كل الأقفال'], ['Sleeping randomly forever', 'التأخير العشوائي']]
  ]);

  U('engineering', 'y11eng', ['Circuits and mechanisms (Y11)', 'الدوائر والآليات الهندسية (السنة ١١)'], 4, 11, true);

  Topic('y11eng.div', ['Voltage dividers and sensors', 'مقسم الجهد ودوائر المستشعرات'], 'battery', [
    ['Two series resistors split supply voltage in proportion to resistance: V_out = V_in × R₂ ÷ (R₁ + R₂). Replacing one resistor with an LDR (light sensor) or thermistor turns light or temperature into a clean voltage signal.', 'يقسّم مقاومان على التوالي الجهد بنسبة مقاومتيهما: V_out = V_in × R₂ ÷ (R₁ + R₂)، وباستبدال أحدهما بمستشعر نحول الضوء أو الحرارة لإشارة جهد.'],
    ['Worked: V_in = 12 V, R₁ = 2 kΩ, R₂ = 4 kΩ. Total R = 6 kΩ, so V_out = 12 × (4 ÷ 6) = 8 V.', 'مثال محلول: جهد ١٢ فولت ومقاومتان ٢ و٤ كيلو أوم يعطي V_out = 12 × (4 ÷ 6) = 8 فولت.'],
    ['Watch out: R₂ is the resistor across which you measure V_out (usually the lower resistor to ground).', 'انتبه: R₂ في البسط هي المقاومة التي تقيس الجهد عبر طرفيها.']
  ], [
    function (r) { var r1 = r.int(1, 5), r2 = r.int(1, 5), k = r.int(1, 4), vin = (r1 + r2) * k; return P(['Find V_out in volts: V_in × R₂ ÷ (R₁ + R₂).', 'أوجد جهد الخرج V_out بالفولت.'], 'V_in = ' + vin + ' V, R₁ = ' + r1 + ' kΩ, R₂ = ' + r2 + ' kΩ', r2 * k); },
    function (r) { var v = r.int(2, 9) * 2; return P(['If R₁ = R₂, what is V_out when V_in = ' + v + ' V?', 'إذا تساوت المقاومتان، ما V_out عند V_in = ' + v + ' فولت؟'], v + ' ÷ 2', v / 2); },
    [['How do you turn a voltage divider into an automatic night-light sensor?', 'كيف تحوّل مقسم الجهد إلى مستشعر إضاءة ليلي؟'], ['Replace one fixed resistor with an LDR (light-dependent resistor)', 'استبدال إحدى المقاومتين بمقاومة ضوئية (LDR)'], ['Remove the battery', 'إزالة البطارية'], ['Short both resistors', 'قصر المقاومتين']]
  ]);

  Topic('y11eng.gear', ['Gear ratios and torque', 'نسب التروس والعزم'], 'gear', [
    ['Gear ratio = driven teeth ÷ driver teeth. A ratio of 4:1 cuts output speed by 4 while multiplying output torque by 4 (ignoring friction): you trade speed for turning force, never creating free energy.', 'نسبة التروس = أسنان الترس المُدار ÷ أسنان الترس القائد. ونسبة ٤:١ تخفض السرعة للربع وتضاعف العزم أربع مرات.'],
    ['Worked: Driver gear has 15 teeth spinning at 600 rpm, driving a 45-tooth gear (ratio 3:1). Output speed = 600 ÷ 3 = 200 rpm, with 3× torque.', 'مثال محلول: ترس قائد ١٥ سنًا بسرعة ٦٠٠ دورة/دقيقة يقود ترس ٤٥ سنًا: السرعة الناتجة ٢٠٠ دورة/دقيقة والعزم ثلاثة أضعاف.'],
    ['Watch out: adjacent meshing gears always spin in OPPOSITE directions; add an idler gear to match rotation direction.', 'انتبه: الترسان المتعشقان يدوران دائمًا في اتجاهين متعاكسين.']
  ], [
    function (r) { var d = r.pick([10, 12, 15, 20]), ratio = r.int(2, 5); return P(['Gear ratio (driven ' + (d * ratio) + ' teeth ÷ driver ' + d + ' teeth).', 'نسبة التروس (المُدار ' + (d * ratio) + ' سنًا ÷ القائد ' + d + ' سنًا).'], (d * ratio) + ' ÷ ' + d, ratio); },
    function (r) { var out = r.int(2, 9) * 50, ratio = r.int(2, 4); return P(['Output speed in rpm (driver ' + (out * ratio) + ' rpm, ratio ' + ratio + ':1).', 'سرعة الترس المُدار (القائد ' + (out * ratio) + ' دورة/دقيقة بنسبة ' + ratio + ':1).'], (out * ratio) + ' ÷ ' + ratio, out); },
    [['In a 3:1 reduction gearbox, increasing torque by 3× comes at the cost of:', 'في علبة تروس تخفيض ٣:١، مضاعفة العزم ٣ مرات تكون على حساب:'], ['Dividing output speed by 3', 'قسمة السرعة على ٣'], ['Tripling speed too', 'مضاعفة السرعة أيضًا'], ['Creating new energy', 'إنتاج طاقة من العدم']]
  ]);

  U('engineering', 'y12eng', ['Materials and statics (Y12)', 'المواد والاتزان السكوني (السنة ١٢)'], 4, 12, true);

  Topic('y12eng.stress', ['Stress, strain and Young’s modulus', 'الإجهاد والانفعال ومعامل يونغ'], 'bridge', [
    ['Tensile stress σ = F / A (force per unit cross-sectional area, Pa or N/mm²). Strain ε = ΔL / L (dimensionless stretch ratio). Inside the elastic limit, Young’s modulus E = σ / ε measures material stiffness.', 'الإجهاد σ = F / A والانفعال ε = ΔL / L ومعامل يونغ E = σ / ε يقيس صلابة المادة ضمن الحد المرن.'],
    ['Worked: A steel rod of area 20 mm² carries 4,000 N. Stress = 4,000 ÷ 20 = 200 N/mm² (200 MPa).', 'مثال محلول: قضيب مساحته ٢٠ مم² يحمل ٤٠٠٠ نيوتن: الإجهاد ٢٠٠ نيوتن/مم² (٢٠٠ ميغاباسكال).'],
    ['Watch out: strength (stress at failure) and stiffness (Young’s modulus E) are different: glass is stiff yet brittle!', 'انتبه: المتانة (تحمل الكسر) تختلف عن الصلابة (معامل يونغ)؛ فالزجاج صلب لكنه هش!']
  ], [
    function (r) { var a = r.pick([5, 10, 20, 25]), s = r.int(4, 20) * 10; return P(['Tensile stress σ = F ÷ A, in N/mm² (MPa).', 'الإجهاد الشدي σ = F ÷ A بوحدة MPa.'], 'F = ' + (a * s) + ' N, A = ' + a + ' mm²', s); },
    function (r) { var l = r.pick([2, 4, 5]), dl = r.int(1, 5); return P(['Percentage strain (ΔL = ' + (dl * l) + ' mm, L = ' + (l * 100) + ' mm), in %.', 'نسبة الانفعال المئوية (٪) لـ ΔL = ' + (dl * l) + ' مم وL = ' + (l * 100) + ' مم.'], 'ΔL = ' + (dl * l) + ' mm, L = ' + (l * 100) + ' mm', dl); },
    [['What does a higher Young’s modulus E tell an engineer?', 'على ماذا يدل ارتفاع معامل يونغ E للمهندس؟'], ['The material is stiffer and stretches less under a given load', 'المادة أصلب واستطالتها أقل تحت الحمل نفسه'], ['The material is softer like rubber', 'المادة لينة كالمطاط'], ['The material weighs zero', 'وزنها صفر']]
  ]);

  Topic('y12eng.moment', ['Moments and beam equilibrium', 'العزوم واتزان العوارض'], 'scale', [
    ['A moment (turning effect) is M = F × d (force times perpendicular distance from the pivot). For a beam in static equilibrium, two conditions hold: total upward force = total downward force, and clockwise moments = anticlockwise moments.', 'العزم M = F × d. ولاتزان عارضة سكونيًا يجب تساوي القوى الرأسية وتساوي العزوم مع عقارب الساعة وعكسها.'],
    ['Worked: A 300 N load sits 2 m left of a pivot. To balance at 3 m right, force F satisfies 3F = 300 × 2 = 600, so F = 200 N.', 'مثال محلول: حمل ٣٠٠ نيوتن على بُعد ٢ م يتزن عند ٣ م بقوة ٢٠٠ نيوتن لأن ٣٠٠×٢ = ٢٠٠×٣.'],
    ['Watch out: always take moments about one chosen support first to eliminate an unknown reaction force cleanly.', 'انتبه: خذ العزوم حول إحدى الركيزتين أولًا لإلغاء القوة المجهولة عندها بسهولة.']
  ], [
    function (r) { var f = r.int(2, 9) * 10, d = r.int(2, 6); return P(['Turning moment M = F × d (' + f + ' N at ' + d + ' m), in N·m.', 'عزم الدوران (' + f + ' نيوتن على بُعد ' + d + ' م) بنيوتن·متر.'], f + ' × ' + d, f * d); },
    function (r) { var d2 = r.int(2, 5), f2 = r.int(2, 9) * 10, d1 = r.pick([2, 4]); var f1 = f2 * d2 / d1; if (f1 !== Math.floor(f1)) { d1 = 1; f1 = f2 * d2; } return P(['Balancing force F₂ at ' + d2 + ' m from pivot (left: ' + f1 + ' N at ' + d1 + ' m), in N.', 'قوة الاتزان F₂ على بُعد ' + d2 + ' م (يسارًا: ' + f1 + ' نيوتن على ' + d1 + ' م).'], f1 + ' × ' + d1 + ' = F₂ × ' + d2, f2); },
    [['For a bridge beam to stay completely still, what must sum to zero?', 'لكي تبقى عارضة الجسر ساكنة تمامًا، ما الذي يجب أن يساوي الصفر؟'], ['Both net force AND net moment', 'محصلة القوى ومحصلة العزوم معًا'], ['Force only', 'القوى فقط'], ['Moments only', 'العزوم فقط']]
  ]);

  U('engineering', 'y13eng', ['Power systems and electronics (Y13)', 'أنظمة القدرة والإلكترونيات (السنة ١٣)'], 4, 13, true);

  Topic('y13eng.eff', ['Power losses and system efficiency', 'القدرة والفواقد وكفاءة الأنظمة'], 'bulb', [
    ['Efficiency η = (useful power out ÷ total power in) × 100%. In chained systems (generator -> transformer -> motor), overall efficiency is the PRODUCT of each stage’s efficiency, so every small loss compounds.', 'الكفاءة = (القدرة النافعة ÷ الكلية) × ١٠٠٪. وفي الأنظمة المتسلسلة تُضرب كفاءات المراحل معًا فتتراكم الفواقد.'],
    ['Worked: A motor draws 500 W and delivers 400 W mechanical output. Efficiency = (400 ÷ 500) × 100% = 80%; 100 W becomes heat.', 'مثال محلول: محرك يستهلك ٥٠٠ واط ويعطي ٤٠٠ واط نافعة: كفاءته ٨٠٪ ويفقد ١٠٠ واط حرارة.'],
    ['Watch out: no real machine can exceed 100% efficiency; wasted energy is never destroyed, it spreads out as low-grade heat.', 'انتبه: لا تتجاوز كفاءة أي آلة حقيقية ١٠٠٪، والطاقة المفقودة تتحول إلى حرارة.']
  ], [
    function (r) { var pin = r.pick([200, 400, 500, 1000]), eff = r.pick([60, 70, 75, 80, 90]); return P(['Useful power output (' + pin + ' W input at ' + eff + '% efficiency), in W.', 'القدرة النافعة بالواط (دخل ' + pin + ' واط بكفاءة ' + eff + '٪).'], pin + ' × ' + eff + '%', pin * eff / 100); },
    function (r) { var e1 = r.pick([50, 80, 90]), e2 = r.pick([50, 80, 90]); return P(['Two stages in series (' + e1 + '% and ' + e2 + '%). Overall efficiency (%)?', 'مرحلتان على التوالي بكفاءتي ' + e1 + '٪ و' + e2 + '٪. الكفاءة الكلية؟'], e1 + '% × ' + e2 + '%', e1 * e2 / 100); },
    [['In an electric motor, most wasted energy leaves as:', 'في المحرك الكهربائي تخرج معظم الطاقة المفقودة على هيئة:'], ['Thermal energy (heat) and sound', 'حرارة وصوت'], ['Extra electricity', 'كهرباء إضافية'], ['Disappearing mass', 'كتلة متلاشية']]
  ]);

  Topic('y13eng.opamp', ['Operational amplifier gain', 'ربح مكبر العمليات'], 'plug', [
    ['An op-amp with negative feedback amplifies weak sensor signals cleanly. Inverting amplifier gain = −R_f / R_in. Non-inverting amplifier gain = 1 + R_f / R_in. Output cannot exceed the power-supply rails (saturation).', 'يكبّر مكبر العمليات الإشارات الضعيفة بالتغذية الراجعة السالبة: ربح العاكس −R_f / R_in، وغير العاكس 1 + R_f / R_in.'],
    ['Worked: Non-inverting op-amp with R_f = 40 kΩ and R_in = 10 kΩ has gain 1 + 40/10 = 5. A 0.4 V input yields 2.0 V output.', 'مثال محلول: غير عاكس بمقاومتين ٤٠ و١٠ كيلو أوم يعطي ربحًا = ١ + ٤ = ٥.'],
    ['Watch out: if calculated V_out is 20 V on a ±12 V supply, the real output clips flat at +12 V (saturation).', 'انتبه: لا يمكن لجهد الخرج تجاوز جهد التغذية؛ وإلا يحدث تشبّع وقصّ للإشارة.']
  ], [
    function (r) { var k = r.int(2, 9), rin = r.pick([5, 10]); return P(['Non-inverting op-amp gain: 1 + R_f ÷ R_in.', 'ربح مكبر العمليات غير العاكس: 1 + R_f ÷ R_in.'], 'R_f = ' + (k * rin) + ' kΩ, R_in = ' + rin + ' kΩ', 1 + k); },
    function (r) { var g = r.int(2, 8), vin = r.int(1, 3); return X(['Inverting op-amp output voltage (−gain × V_in) for gain ' + g + ' and V_in = ' + vin + ' V.', 'جهد الخرج لمكبر عاكس بربح ' + g + ' ودخل ' + vin + ' فولت.'], '−' + g + ' × ' + vin, -g * vin); },
    [['What happens if calculated output exceeds the op-amp’s supply rail?', 'ماذا يحدث إذا تجاوز الخرج المحسوب جهد تغذية المكبر؟'], ['The output saturates (clips) at the supply rail', 'يتشبع الخرج وينقص عند حد جهد التغذية'], ['The gain doubles', 'يتضاعف الربح'], ['Resistance becomes zero', 'تصبح المقاومة صفرًا']]
  ]);

  U('engineering', 'y14eng', ['Tolerances and control systems (Y14)', 'التسامح الهندسي وأنظمة التحكم (السنة ١٤)'], 4, 14, true);

  Topic('y14eng.tol', ['Tolerances and safety factors', 'التسامح الهندسي ومعامل الأمان'], 'ruler', [
    ['No factory cuts parts to infinite precision, so drawings specify a tolerance (e.g. 50 ± 0.2 mm). Tighter tolerances cost exponentially more. Engineers also design with a Factor of Safety = Failure Load ÷ Working Load (often 2 to 6 for bridges and lifts).', 'تحدد الرسوم الهندسية مجال تسامح لأن التصنيع ليس لا نهائي الدقة، كما يُحسب معامل الأمان = حمل الانهيار ÷ حمل التشغيل.'],
    ['Worked: A crane cable snaps at 60 kN and is rated for a working load of 15 kN. Factor of Safety = 60 ÷ 15 = 4.', 'مثال محلول: كابل ينقطع عند ٦٠ كيلو نيوتن ويعمل عند ١٥ كيلو نيوتن، فمعامل أمانه ٤.'],
    ['Watch out: a safety factor of 1.0 leaves ZERO margin for rust, wind gusts, or manufacturing flaws.', 'انتبه: معامل أمان ١ لا يترك أي هامش للصدأ أو الرياح أو عيوب التصنيع.']
  ], [
    function (r) { var w = r.int(3, 12), fs = r.int(2, 6); return P(['Factor of Safety (failure ' + (w * fs) + ' kN ÷ working ' + w + ' kN).', 'معامل الأمان (انهيار ' + (w * fs) + ' كيلو نيوتن ÷ تشغيل ' + w + ' كيلو نيوتن).'], (w * fs) + ' ÷ ' + w, fs); },
    function (r) { var nom = r.int(20, 80), tol = r.int(1, 4); return P(['Maximum acceptable dimension in mm.', 'أكبر قياس مقبول بالمليمتر.'], nom + ' ± ' + tol + ' mm', nom + tol); },
    [['Why not specify ±0.001 mm tolerance on every non-critical bracket?', 'لماذا لا نطلب تسامح ±0.001 مم لكل قطعة عادية؟'], ['Unnecessarily tight tolerances multiply machining cost and scrap', 'التسامح المبالغ فيه يضاعف تكلفة التصنيع والهدر دون فائدة'], ['Tighter tolerances are always free', 'التسامح الأدق مجاني دائمًا'], ['Metal refuses to be cut', 'المعدن لا يُقطع']]
  ]);

  Topic('y14eng.control', ['Feedback control and damping', 'التحكم بالتغذية الراجعة والتخميد'], 'thermo', [
    ['An open-loop system (like a simple toaster timer) runs blind; a closed-loop system measures the actual output, compares it with the setpoint (error = target − actual), and corrects continuously (like a thermostat or cruise control).', 'النظام مفتوح الحلقة يعمل بلا قياس للنتيجة، أما مغلق الحلقة فيقيس الخرج ويقارنه بالهدف ويصحح الخطأ باستمرار كمنظم الحرارة.'],
    ['Worked: Too little damping causes wild overshoot and oscillation around the target; critical damping reaches the setpoint quickly without overshooting.', 'مثال محلول: ضعف التخميد يسبب تذبذبًا حول الهدف، والتخميد الحرج يصل بسرعة دون تجاوز.'],
    ['Watch out: positive feedback amplifies errors and runs away out of control; stabilising controllers rely on NEGATIVE feedback.', 'انتبه: التغذية الراجعة الموجبة تضخم الخطأ، أما الاستقرار فيعتمد على التغذية الراجعة السالبة.']
  ], [
    [['What distinguishes a closed-loop controller from an open-loop timer?', 'ما الذي يميز نظام التحكم مغلق الحلقة عن المؤقت مفتوح الحلقة؟'], ['It measures the actual output and feeds back the error to self-correct', 'يقيس الخرج الفعلي ويعيد تغذية الخطأ للتصحيح الذاتي'], ['It uses no sensors', 'لا يستعمل مستشعرات'], ['It never reaches target', 'لا يصل للهدف أبدًا']],
    [['Which type of feedback stabilises temperature or speed around a setpoint?', 'أي نوع من التغذية الراجعة يثبّت الحرارة أو السرعة عند الهدف؟'], ['Negative feedback', 'التغذية الراجعة السالبة'], ['Positive feedback', 'التغذية الراجعة الموجبة'], ['Zero feedback', 'غياب التغذية الراجعة']],
    [['What happens when a control loop is severely underdamped?', 'ماذا يحدث عندما يكون التخميد ضعيفًا جدًا في حلقة التحكم؟'], ['It overshoots and oscillates repeatedly around the target', 'يتجاوز الهدف ويتذبذب حوله مرارًا'], ['It shuts off permanently', 'ينطفئ نهائيًا'], ['It moves instantaneously', 'يتحرك في زمن صفر']]
  ]);
})();
