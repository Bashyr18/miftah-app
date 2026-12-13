/* Offline transfer tasks. A learner may defer them. They never certify understanding. */
(function () {
  'use strict';
  function apply(ids,en,ar,listen,listenAr) {
    ids.split(' ').forEach(function (id) {
      var sk=C.skill(id);
      if (!sk || sk.make) return;
      sk.make=[{k:'mission',art:sk.art,title:['Try it away from the screen','جرّب بعيدًا عن الشاشة'],
        t:[en,ar], adult:[listen,listenAr]}];
    });
  }
  apply('d4.khadijah','Someone is worried about tomorrow. Recall how Khadījah reassured the Prophet ﷺ. What true, kind thing could you say to this person?',
    'شخص قلق من الغد. تذكّر كيف طمأنت خديجة النبي ﷺ. ما الكلمة الصادقة الطيبة التي يمكنك قولها لهذا الشخص؟',
    'Listen for one specific good deed they remember.','استمع إلى عمل طيّب محدد يتذكّرونه.');
  apply('d4.aishah','A friend asks a difficult question. What did the Companions do when they needed help? Name a trustworthy teacher you could ask and practise asking.',
    'سألك صديق سؤالًا صعبًا. ماذا فعل الصحابة حين احتاجوا إلى العلم؟ سمّ معلّمًا موثوقًا وتدرّب على سؤاله.',
    'Ask what made ʿĀʾishah a person to consult.','اسأل لماذا رجعوا إلى عائشة رضي الله عنها.');
  apply('d4.bilal','A team picks its leader by the price of their clothes. Explain what is wrong with that. What detail from Bilāl’s life did you remember?',
    'اختار فريق قائده بثمن ثيابه. بيّن الخطأ. ما الذي تذكّرته من حياة بلال رضي الله عنه؟',
    'Ask for a fair way to choose someone for a task.','اطلب طريقة عادلة لاختيار شخص لمهمة.');
  apply('d4.fatimah','Show how you would welcome someone you love. Tell which detail from the lesson gave you the idea.',
    'أرِنا كيف تستقبل شخصًا تحبّه. أيّ تفصيل في الدرس أوحى إليك بالفكرة؟',
    'Let the child explain the welcome in their own words.','دع الطفل يصف الترحيب بكلماته.');
  apply('d4.abubakr d4.umar d4.uthman d4.ali d5.asiyah d5.sumayyah d5.nusaybah d6.bukhari d6.ahmad d6.nawawi',
    'Make a pair of clues from memory. On one slip write the person’s name, on the other a deed you learnt about. Mix in yesterday’s pair. Can someone match them?',
    'اصنع بطاقتين من الذاكرة. اكتب الاسم على الأولى وعملاً تعلّمته على الثانية. اخلطهما ببطاقتي الأمس. هل يستطيع أحد جمع كل اسم بعمله؟',
    'Reopen the account together. Check each clue against the text before keeping the pair.','ارجعا إلى الدرس وتحقّقا من كل دليل في النص قبل حفظ البطاقتين.');
  apply('d4.hud d4.salih d4.zakariyya d4.cave d5.madinah d5.hudaybiyah d5.fath d5.farewell dy5.quranstory',
    'Fold paper in two. On the first half tell what happened. On the second write a lesson you took from it. Read both to someone.',
    'اطوِ ورقة نصفين. اذكر في الأول ما حدث واكتب في الثاني ما استفدته. اقرأهما على أحد.',
    'Distinguish what the account says from a personal reflection. Check the first half together.','ميّز ما ورد في القصة عن التأمّل الشخصي. راجعا النصف الأول معًا.');
  apply('d.differ d6.schools d9.method','Two friends learnt different ways of doing something. Practise a respectful question each could ask their teacher. What information would the teacher need?',
    'تعلّم صديقان طريقتين مختلفتين. صغ سؤالًا مهذّبًا يوجّهه كل منهما لمعلّمه. ما المعلومات التي يحتاجها المعلّم؟',
    'Leave the ruling to a qualified teacher. Listen for a fair description of both views.','اترك الحكم لأهل العلم. استمع لوصف منصف للرأيين.');
  apply('dy6.promise','You promised to return a book on Friday, but you will be away. Rehearse the message you would send today. When will the book get back?',
    'وعدت بإرجاع كتاب يوم الجمعة وستكون مسافرًا. تدرّب على ما ستقوله اليوم. متى يصل الكتاب إلى صاحبه؟',
    'Check that the other person gets a say in the new plan.','تأكّد من سؤال صاحب الكتاب عن الخطة الجديدة.');
  apply('dy6.bully d7.friends','Someone is being left out. Practise one kind sentence to include them, and name a trusted adult who could help.',
    'هناك شخص يُستبعد من المجموعة. تدرّب على جملة لطيفة لدعوته وسمّ شخصًا بالغًا موثوقًا يستطيع المساعدة.',
    'Use an imagined situation. A child need not share private experiences.','استخدم مثالًا خياليًا دون طلب ذكر تجارب خاصة.');
  apply('s4.measure','Measure a book in hand spans. Have someone else try. Try again with a ruler. Why were the two ruler readings closer?',
    'قس كتابًا بالشبر واطلب من غيرك القياس. أعيدا القياس بالمسطرة. لماذا تتقارب القراءتان بالمسطرة؟',
    'Check that both start at zero and use the same unit.','تأكّد من البدء بالصفر واستخدام الوحدة نفسها.');
  apply('s4.gravity','Drop a flat sheet and a crumpled sheet of the same paper together from knee height. Swap hands and repeat. Which reached the ground first?',
    'أسقط ورقتين متماثلتين إحداهما مكوّرة من ارتفاع الركبة معًا. بدّل اليدين وكرّر. أيّهما وصلت أولًا؟',
    'Both fall. Ask how changing shape affects the push of the air.','كلتاهما تسقط. اسأل عن تأثير الشكل في مقاومة الهواء.');
  apply('s5.bones','Rest two strips of card end to end. Join them with a strip of tape. Bend at the join. Which part acts like a joint? What is missing from this model?',
    'ضع شريطين من الورق المقوّى طرفًا لطرف وصلهما بشريط لاصق. اثنهما عند الوصلة. أين المفصل؟ ماذا ينقص النموذج؟',
    'Listen for the difference between a joint and what moves it.','تحقّق من تمييز المفصل عمّا يحرّكه.');
  apply('s6.earth','Draw the Earth cut through its centre. Label the layers from memory. Now add an arrow from the centre to your feet and name what it crosses.',
    'ارسم مقطعًا في الأرض يمرّ بمركزها وسمّ الطبقات من الذاكرة. أضف سهمًا من المركز إلى قدميك واذكر ما يمرّ به.',
    'Check order separately from scale.','تحقّق من الترتيب بمعزل عن مقياس الرسم.');
  apply('s6.particles','Use twelve dots to show a solid, a liquid and a gas. Keep the number of dots the same. Explain which can fill a whole container and why.',
    'استخدم اثنتي عشرة نقطة لتمثيل صلب وسائل وغاز. ثبّت العدد. أيّها يملأ الوعاء كله؟ ولماذا؟',
    'Ask what changes about spacing and movement, and what stays the same.','اسأل عمّا يتغيّر في المسافات والحركة وما يبقى ثابتًا.');
  apply('s6.energy','Roll a ball gently across a clear floor. Trace the energy from your hand until the ball stops. Predict what a rug would change.',
    'دحرج كرة برفق على أرض خالية. تتبّع الطاقة من يدك حتى تتوقف. توقّع أثر السجادة.',
    'Ask where the energy goes when the ball slows.','اسأل أين تذهب الطاقة حين تتباطأ الكرة.');
  apply('w5.sources w6.news','Two reports quote the same witness. Draw arrows back to the witness. How many independent accounts do you have? Name another source to check.',
    'تقريران ينقلان عن الشاهد نفسه. ارسم سهمين يعودان إليه. كم شهادة مستقلة لديك؟ اقترح مصدرًا آخر للتحقّق.',
    'Change the second report to a different eyewitness. Ask what changed.','اجعل للتقرير الثاني شاهدًا آخر. اسأل عمّا تغيّر.');
  apply('w4.zones','You want to call a friend two hours ahead of you. Draw both clocks for your 7 pm. Would you call now? Suggest another time in both places.',
    'تريد الاتصال بصديق يسبقك بساعتين. ارسم الساعتين عند السابعة مساءً عندك. هل تتصل الآن؟ اقترح وقتًا آخر في المكانين.',
    'Reverse the question. Give the friend’s time first.','اعكس السؤال وابدأ بوقت الصديق.');
  apply('w4.people w6.countries','Draw a river and two settlements. Put a crossing in one place. Predict where a market might grow. Move the crossing and explain your new prediction.',
    'ارسم نهرًا وقريتين ومعبرًا واحدًا. توقّع أين قد ينشأ سوق. انقل المعبر وفسّر توقّعك الجديد.',
    'Ask for a second possible explanation.','اطلب تفسيرًا محتملًا آخر.');
  apply('w4.madinah w4.caliphs w4.baghdad w4.khwarizmi w4.andalus w5.mali w5.ottoman w5.mughal w5.indonesia w5.zheng w5.constantinople w6.industrial',
    'Make a museum label in three lines. Name the place, describe one change and explain who was affected. Underline the detail you can support with the lesson.',
    'اكتب بطاقة متحف في ثلاثة أسطر. سمّ المكان وصف تغيّرًا واحدًا وبيّن من تأثّر به. ضع خطًا تحت ما يدعمه الدرس.',
    'Ask what else a visitor might want to know. Mark that as an open question.','اسأل عمّا قد يودّ الزائر معرفته أيضًا. سجّله سؤالًا مفتوحًا.');
})();
