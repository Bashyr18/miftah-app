/* Reading is voluntary. Only an explicit page check records reading. Listening,
   bookmarks and recall practice never award a key or update Hifz. */
(function () {
  'use strict';
  var M = A.mushafPage, K = A.mushafIndex, Q = window.MUSHAF_LAYOUT;
  var N = A.num, esc = A.esc;
  function t(en, ar) { return A.L([en, ar]); }
  function valid(s, a, p) {
    return Number.isInteger(s) && Number.isInteger(a) && !!Q.s[s-1] && a > 0 && a <= Q.s[s-1][3] && K.pageOf(s,a) === p;
  }
  function page(p) { return Number.isInteger(+p) && +p > 0 && +p <= 604 ? +p : 1; }
  function state(pid) {
    var d = A.D(pid);
    if (!d.reading || typeof d.reading !== 'object') d.reading = {};
    var r = d.reading;
    ['pages', 'marks'].forEach(function (k) { if (!r[k] || typeof r[k] !== 'object') r[k] = {}; });
    return r;
  }
  A.readingState = state;
  function stats(r) {
    var total = 0, today = 0, next = 0, day = A.day();
    for (var i = 1; i <= 604; i++) {
      var x = r.pages[i];
      if (x && x.on) { total++; if (x.day === day) today++; }
      else if (!next) next = i;
    }
    return { total: total, today: today, next: next, goal: Math.min(20, Math.max(0, +(r.pace || {}).goal || 0)) };
  }
  function progress(r, summary) {
    var s = summary || stats(r);
    return '<progress max="604" value="' + s.total + '" aria-label="' + t('Pages read', 'الصفحات المقروءة') + '"></progress>' +
      '<span>' + t('Pages read', 'الصفحات المقروءة') + ' · ' + N(s.total) + ' / ' + N(604) +
      (s.goal ? ' · ' + t('Today', 'اليوم') + ' ' + N(s.today) + ' / ' + N(s.goal) : '') + '</span>';
  }
  A.readingDoor = function (pid) {
    var r = state(pid), p = page((r.place || {}).p);
    return '<a class="m-door" href="#/mushaf">' + A.icon('book', 28) + '<span class="grow"><b>' +
      t('Read the Muṣḥaf', 'قراءة المصحف') + '</b><small>' + esc(K.name(M.first(p)[0])) + ' · ' +
      t('Page ', 'صفحة ') + N(p) + '</small>' + (A.stage() ? progress(r) : '') + '</span>' + A.icon('next', 20) + '</a><a class="m-door" href="#/qstudy">' + A.icon('star',24) + '<span class="grow"><b>' + t('My Qurʾān journey','رحلتي مع القرآن') + '</b><small>' + t('Daily plan · Guided practice · Duʿāʾ','خطة اليوم · تلاوة موجّهة · دعاء') + '</small></span>' + A.icon('next',20) + '</a>';
  };
  var faces;
  function headers() {
    if (!faces) faces = Promise.all(['Art', 'Head', 'Num'].map(function (face) {
      var font = new FontFace('Mushaf ' + face, 'url(' + A.asset('fonts/mushaf-' + face.toLowerCase() + '.woff2') + ')');
      return font.load().then(function () { document.fonts.add(font); });
    })).catch(function (e) { faces = null; throw e; });
    return faces;
  }
  function options(items) {
    return items.map(function (item) { return '<option value="' + item[0] + '">' + esc(item[1]) + '</option>'; }).join('');
  }
  function select(id, label, items) {
    return '<label>' + label + '<select data-ui="native" id="m-' + id + '">' + options(items) + '</select></label>';
  }
  function button(id, label, icon) {
    return '<button type="button" id="m-' + id + '" aria-label="' + label + '" title="' + label + '">' +
      (icon ? A.icon(icon, 21) : label) + '</button>';
  }
  A.V.mushaf = function (args) {
    if (!A.P()) return { redirect: 'home' };
    var pid = A.P().id, r = state(pid), pos = r.place || {}, p = page(args[0] || pos.p);
    var start = M.first(p), s = +(args[0] ? args[1] : pos.s) || start[0], a = +(args[0] ? args[2] : pos.a) || start[1];
    var from=A.previousRoute(), back=/^(qstudy|surah|coach)(\/|$)/.test(from)?from:'room/quran';
    var dispose, dismiss, sound = r.sound || {}, portion = Hifz.today(pid).sabaq;
    var practice = portion ? button('portion',t('Practise today’s portion','تدرّب على ورد اليوم')) : '';
    return {
      bare: true, cls: 'm-reader qr',
      html: '<div class="m-desk"><header class="m-head"><a href="#/' + esc(back) + '" aria-label="' + t('Back', 'رجوع') + '">' +
        A.icon('back', 20) + '</a><div class="m-location"><button id="m-index" aria-expanded="false" aria-controls="m-tools"></button><button id="m-section" aria-controls="m-tools"></button></div>' +
        button('size', t('Larger print','تكبير الخط')) + button('mark', t('Bookmark', 'علامة'), 'star') + button('focus', t('Focus', 'تركيز')) + '</header>' +
        '<div class="m-stage" dir="rtl"><div id="m-paper" lang="ar"></div></div>' +
        '<div class="m-edges">'+button('forward',t('Next spread','الصفحتان التاليتان'))+button('reverse',t('Previous spread','الصفحتان السابقتان'))+'</div>'+
        '<aside id="m-tools" hidden><div class="m-bar"><b>' + t('Reading & audio','القراءة والتلاوة') + '</b>' + button('dismiss',t('Close','إغلاق')) + '</div><div class="m-grid">' +
        '<a class="m-plan" href="#/qstudy">'+t('My Qurʾān journey','رحلتي مع القرآن')+'</a>'+select('surah', t('Sūrah', 'السورة'), Q.s.map(function (_, i) { return [i + 1, N(i + 1) + ' · ' + K.name(i + 1)]; })) +
        select('juz', t('Juzʾ', 'الجزء'), Q.j.map(function (_, i) { return [i + 1, N(i + 1)]; })) +
        select('page', t('Page', 'الصفحة'), Q.p.map(function (_, i) { return [i + 1, N(i + 1)]; })) +
        select('saved', t('Bookmarks', 'العلامات'), []) +
        select('pace', t('Pages a day', 'صفحات يوميًا'), [[0,t('At my pace','على مَهَلي')]].concat([1,2,3,5,10,20].map(function(n){return [n,N(n)];}))) +
        button('nextread', t('Next unread page', 'أول صفحة لم أقرأها')) + '</div><div id="m-progress"></div>' +
        '<details id="m-map"><summary>' + t('Reading by juzʾ', 'القراءة حسب الجزء') + '</summary><div></div></details>' +
        '<h2>' + t('Listen and practise', 'الاستماع والتدريب') + '</h2>' + practice + '<div class="m-grid">' +
        select('voice', t('Reciter', 'القارئ'), [['h',t('Al-Ḥuṣarī · teaching', 'الحصري · المعلّم')],['a',t('Alafasy', 'العفاسي')]]) +
        select('mode', t('Play', 'التشغيل'), [['page',t('To end of page','إلى نهاية الصفحة')],['one',t('One āyah','آية واحدة')],['surah',t('To end of sūrah','إلى نهاية السورة')],['all',t('Continue','متابعة')]]) +
        select('repeat', t('Repeat each āyah', 'تكرار كل آية'), [1,2,3,5,10].map(function(n){return [n,N(n)+' ×'];})) +
        select('gap', t('Time to recite', 'وقت للترديد'), [[0,t('No pause','بلا توقّف')],[3,t('3 seconds','٣ ثوانٍ')],[6,t('6 seconds','٦ ثوانٍ')],[10,t('10 seconds','١٠ ثوانٍ')]]) +
        select('from',t('Practise from āyah','التدريب من الآية'),[]) +
        select('to',t('Through āyah','إلى الآية'),[]) +
        button('loop',t('Loop passage','تكرار المقطع')) +
        button('hide',t('Cover the words','إخفاء الكلمات')) + '<a id="m-text"></a><a id="m-coach"></a></div>' +
        '<p>' + t('Tap an āyah to start there or uncover it. Reading and listening do not change your memorisation record.', 'اضغط على آية للبدء منها أو إظهارها. القراءة والاستماع لا يغيّران سجل الحفظ.') + '</p>' +
        button('close',t('Back to reading','العودة للقراءة')) + '</aside>' +
        '<footer class="m-foot"><button id="m-return" hidden></button><div class="m-audio">' + button('before',t('Previous āyah','الآية السابقة'),'back') +
        button('play',t('Listen','استمع'),'play') + button('after',t('Next āyah','الآية التالية'),'next') +
        '<span id="m-status" role="status"></span>' + button('options',t('Playback settings','إعدادات التلاوة'),'gear') + '</div>' +
        '<div class="m-turn">' + button('prev',t('Previous page','الصفحة السابقة'),'back') + button('read',t('Mark page read','قرأت الصفحة')) +
        button('next',t('Next page','الصفحة التالية'),'next') + '</div></footer></div>',
      mount: function (v) {
        var el = function (id) { return v.querySelector('#m-' + id); };
        var paper = el('paper'), stage = paper.parentNode, gen = 0, run = 0, active = false, paused = false;
        var loop = null, media, timer, times = 0, covered = false, ready = false, closed = false, spread = false;
        function set(id, label, icon) {
          var b = el(id);
          b.title = label; b.setAttribute('aria-label',label); b.innerHTML = icon ? A.icon(icon,21) : esc(label);
        }
        function saved() {
          A.saveNow(function (ok) {
            if (!closed) A.toast(ok ? t('Saved','تم الحفظ') : t('Not saved','لم يُحفظ'), ok ? 'ok' : 'bad');
          });
        }
        function stamp(old) { return Math.max(Date.now(), (+((old || {}).t) || 0) + 1); }
        function locate() {
          v.dataset.p=p;
          var last=r.place;
          if (!last || last.p!==p || last.s!==s || last.a!==a) {
            r.place = { p:p, s:s, a:a, t:stamp(last) }; A.save();
          }
          el('surah').value = s; el('juz').value = K.juzOf(p); el('page').value = p;
          el('index').innerHTML = '<span>'+esc(K.name(s))+'</span><b>▾</b>';
          var quarter=0;
          while(quarter+1<Q.r.length && (Q.r[quarter+1][0]<s || (Q.r[quarter+1][0]===s && Q.r[quarter+1][1]<=a)))quarter++;
          var j=Math.floor(quarter/8)+1;
          el('section').dataset.juz=j;
          el('section').textContent=N(p)+' · '+t('Juzʾ ','جزء ')+N(j)+' · '+t('Ḥizb ','حزب ')+N(Math.floor(quarter/4)+1);
          el('index').setAttribute('aria-label', K.name(s)+' · '+t('Page ','صفحة ')+N(p));
          el('coach').href = '#/coach/'+s+'/'+a; el('coach').textContent = t('Guided practice','تلاوة موجّهة');
          el('text').href = '#/surah/' + s + '/' + a; el('text').textContent = t('Verse view','عرض الآيات');
          el('prev').disabled = p === 1; el('next').disabled = p === 604;
          el('before').disabled = s === 1 && a === 1; el('after').disabled = s === 114 && a === 6;
          paper.querySelectorAll('.on[data-verse]').forEach(function (x) { x.classList.remove('on'); });
          paper.querySelectorAll(':not([data-mark])[data-s="'+s+'"][data-verse="'+a+'"]').forEach(function (x) {
            x.style.setProperty('--gap', x.style.marginInlineEnd || '0px');
            x.classList.add('on');
            if (covered) x.classList.add('see');
          });
          paper.querySelectorAll('.q-pg').forEach(function(x) { x.classList.toggle('current', +x.dataset.p === p); });
          refresh(); status();
          if(large&&ready){
            var selected=paper.querySelector('.on');
            if(selected){
              var rect=selected.getBoundingClientRect(), area=stage.getBoundingClientRect();
              var y=rect.top-area.top;
              if(rect.left<area.left||rect.right>area.right)stage.scrollLeft+=rect.right-area.right+20;
              if(y<12||y>stage.clientHeight-48)stage.scrollTop+=y-stage.clientHeight*.35;
            }
          }
        }
        function refresh() {
          var marked = !!(r.marks[p] || {}).on, read = !!(r.pages[p] || {}).on;
          el('mark').setAttribute('aria-pressed',marked);
          set('mark', marked ? t('Remove bookmark','حذف العلامة') : t('Bookmark','علامة'), 'star');
          set('read',read ? t('Page read · Undo','قُرئت الصفحة · تراجع') : t('Mark page read','قرأت الصفحة'));
          el('read').setAttribute('aria-pressed',read);
          el('read').disabled = !ready;
          if (!el('tools').hidden) refreshTools();
        }
        function refreshTools() {
          var summary=stats(r);
          el('progress').innerHTML = A.stage() ? progress(r,summary) : '';
          el('nextread').disabled = !summary.next;
          el('saved').innerHTML = options([[0,t('Choose','اختر')]].concat(Object.keys(r.marks).filter(function (k) {
            return page(k) === +k && r.marks[k] && r.marks[k].on;
          }).map(function (k) { return [+k, N(+k)+' · '+K.name(M.first(+k)[0])]; })));
        }
        function status(message) {
          el('status').textContent = message || K.name(s) + ' · ' + N(a) + (active && +el('repeat').value > 1 ? ' · '+N(times+1)+'/'+N(+el('repeat').value) : '');
          set('play',active && !paused ? t('Pause','إيقاف مؤقت') : t('Listen','استمع'),active && !paused ? 'pause' : 'play');
        }
        function stop() {
          run++; clearTimeout(timer); media = null; active = paused = false; times = 0;
          Voice.stop(); status();
        }
        var large=false;
        function twoPages(){
          return stage.clientWidth>=720 && stage.clientWidth>=stage.clientHeight*1.07;
        }
        function fit() {
          if (!stage.clientWidth || !stage.clientHeight) return;
          var two = twoPages();
          if (spread !== two) { spread = two; draw(); return; }
          var width=stage.clientWidth, height=stage.clientHeight;
          var capacity=(width-4)/(two?2340:975);
          var u=large?Math.min(Math.max(capacity,0.55),1.15):Math.min(capacity,height/1710);
          v.classList.toggle('edge-turns',two && width-2340*u>=128);
          el('forward').disabled=p>=603; el('reverse').disabled=p<=2;
          paper.style.setProperty('--u', u+'px');
          paper.style.setProperty('--uo', (large?u:Math.min(u,height/1896))+'px');
        }
        function draw() {
          var token = ++gen, first = spread ? p - (p % 2 === 0 ? 1 : 0) : p;
          var pages = spread ? [first,first+1] : [p];
          ready = false; paper.classList.toggle('two',spread);
          paper.textContent = t('Opening…','جارٍ الفتح…'); el('read').disabled = true;
          return Promise.all([headers()].concat(pages.map(M.font))).then(function () {
            if (closed || token !== gen) return;
            // data-a belongs to the global action router in Miftāḥ.
            paper.innerHTML = pages.map(M.html).join('').replace(/ data-a="/g,' data-verse="'); ready = true; stage.scrollTop=0;stage.scrollLeft=0;
            fit(); locate();
          }).catch(function () {
            if (closed || token !== gen) return;
            ready = false; el('read').disabled = true;
            stop(); paper.innerHTML = '<button id="m-retry">' + t('Page unavailable · Retry','تعذّر فتح الصفحة · أعد المحاولة') + '</button>';
            el('retry').onclick = draw;
          });
        }
        var returnTimer;
        function move(n, sura, verse, keep, returning) {
          clearTimeout(returnTimer);
          el('return').hidden=true;
          if(!keep&&!returning&&Math.abs(n-p)>=3){
            var was=[p,s,a];
            el('return').textContent=t('Back to page ','العودة إلى صفحة ')+N(p);
            el('return').onclick=function(){move(was[0],was[1],was[2],false,true);};
            el('return').hidden=false;
            returnTimer=setTimeout(function(){el('return').hidden=true;},7000);
          }
          if (!keep) { stop(); loop = null; }
          var old = p; p = page(n); var f = M.first(p);
          s = sura || f[0]; a = verse || f[1];
          if (!valid(s,a,p)) { s=f[0]; a=f[1]; }
          if (!ready || (old !== p && (!spread || Math.ceil(old/2)!==Math.ceil(p/2)))) draw();
          locate();
        }
        function step(d, auto) {
          if (auto && loop) {
            var verse = a >= loop.end ? loop.start : a+1;
            move(K.pageOf(s,verse),s,verse,true);
            return true;
          }
          var ns = s, na = a + d;
          if (na < 1 && ns > 1) na = Q.s[--ns - 1][3];
          if (na > Q.s[ns-1][3]) { ns++; na = 1; }
          if (ns > 114 || na < 1) return false;
          var np = K.pageOf(ns, na), mode = el('mode').value;
          if (auto && (mode === 'one' || (mode === 'page' && np !== p) || (mode === 'surah' && ns !== s))) return false;
          move(np,ns,na,auto); return true;
        }
        function play() {
          active = true; paused = false; status();
          var id = ++run;
          Voice.ayah(s,a,{r:el('voice').value,media:function (audio) { media = audio; }}).then(function (ok) {
            if (closed || id !== run) return;
            media = null;
            if (!ok) { stop(); status(t('Audio unavailable','التلاوة غير متاحة')); return; }
            var wait = +el('gap').value * 1000;
            if (wait) { status(t('Your turn','دورك')); set('play',t('Stop','إيقاف'),'pause'); }
            timer = setTimeout(function () {
              if (closed || id !== run) return;
              if (++times >= +el('repeat').value) {
                times = 0;
                if (!step(1,true)) { stop(); status(t('Finished','انتهت التلاوة')); return; }
              }
              play();
            }, wait);
          });
        }
        el('play').onclick = function () {
          if (!active) return play();
          if (!media) return stop();
          if (paused) {
            var id = run;
            media.play().catch(function (err) {
              if (id !== run || (paused && err && err.name === 'AbortError')) return;
              stop(); status(t('Audio unavailable','التلاوة غير متاحة'));
            });
          } else media.pause();
          paused = !paused; status();
        };
        function turn(d){
          var target=spread?p-(p%2===0?1:0)+d*2:p+d;
          if(target>=1&&target<=604)move(target);
        }
        el('forward').textContent='‹';el('reverse').textContent='›';
        el('forward').onclick=function(){ turn(1); };
        el('reverse').onclick=function(){ turn(-1); };
        el('size').onclick=function(){
          large=!large;stage.classList.toggle('larger',large);
          el('size').setAttribute('aria-pressed',large);
          set('size',large?t('Fit page','احتواء الصفحة'):t('Larger print','تكبير الخط'));
          el('size').textContent=large?'−':'＋';
          fit();locate();
        };
        el('size').textContent='＋';
        el('before').onclick = function () { step(-1); };
        el('after').onclick = function () { step(1); };
        el('next').onclick = function () { move(p+1); };
        el('prev').onclick = function () { move(p-1); };
        el('read').onclick = function () {
          if (!ready) return;
          var old = r.pages[p] || {};
          r.pages[p] = { on:!old.on, day:A.day(), t:stamp(old) }; refresh(); saved();
        };
        el('mark').onclick = function () {
          var old = r.marks[p] || {};
          r.marks[p] = { on:!old.on, s:s, a:a, t:stamp(old) }; refresh(); saved();
        };
        var settingsTrigger;
        function tools(on) {
          if (on) {
            if (active && !paused) el('play').click();
            refreshTools();
            settingsTrigger=document.activeElement===el('options')?el('options'):el('index');
            var verses = options(Array.from({length:Q.s[s-1][3]},function(_,i){return [i+1,N(i+1)];}));
            el('from').innerHTML = el('to').innerHTML = verses;
            el('from').value = loop ? loop.start : a;
            el('to').value = loop ? loop.end : Math.min(a+2,Q.s[s-1][3]);
            set('loop',loop ? t('End loop','إنهاء التكرار') : t('Loop passage','تكرار المقطع'));
            el('surah').value = s; el('page').value = p; el('juz').value = K.juzOf(p);
            var map = el('map').querySelector('div');
            map.innerHTML = Q.j.map(function (f,i) {
              var start = f[2], end = Q.j[i+1] ? Q.j[i+1][2]-1 : 604, read = 0, next = 0;
              for (var n=start; n<=end; n++) {
                if ((r.pages[n] || {}).on) read++;
                else if (!next) next=n;
              }
              return '<button data-jump="' + (next || start) + '"><b>' + t('Juzʾ ','الجزء ') + N(i+1) +
                '</b><small>' + N(read) + ' / ' + N(end-start+1) + '</small></button>';
            }).join('');
            map.onclick = function (e) {
              var b = e.target.closest('[data-jump]'); if (b) { move(+b.dataset.jump); tools(false); }
            };
          }
          el('tools').hidden = !on; el('index').setAttribute('aria-expanded',on); el('section').setAttribute('aria-expanded',on);
          if (on) { el('tools').scrollTop = 0; el('surah').focus(); } else (settingsTrigger||el('index')).focus();
        }
        el('section').onclick=function(){
          tools(true);el('juz').value=this.dataset.juz;el('juz').focus();
        };
        el('index').onclick = function () { tools(el('tools').hidden); };
        el('options').onclick = function () {
          tools(el('tools').hidden);
          if (!el('tools').hidden) el('voice').focus();
        };
        el('dismiss').onclick=function(){tools(false);};
        stage.addEventListener('click',function(e){
          if(!el('tools').hidden){e.stopPropagation();tools(false);}
        },true);
        el('close').onclick = function () { tools(false); };
        el('page').onchange = function () { move(+this.value); tools(false); };
        el('surah').onchange = function () { var n = +this.value; move(K.pageOf(n,1),n,1); tools(false); };
        el('juz').onchange = function () { var f = Q.j[+this.value-1]; move(f[2],f[0],f[1]); tools(false); };
        el('saved').onchange = function () {
          var n = +this.value, mark = r.marks[n]; if (mark) { move(n,+mark.s,+mark.a); tools(false); }
        };
        el('nextread').onclick = function () { move(stats(r).next); tools(false); };
        el('pace').value = stats(r).goal;
        el('pace').onchange = function () { r.pace = {goal:+this.value,t:stamp(r.pace)}; refresh(); saved(); };
        ['voice','mode','repeat','gap'].forEach(function (k) {
          var x = el(k), value = sound[k] || (k === 'voice' ? A.S.reciter : '');
          if (value && Array.from(x.options).some(function(o){return o.value === value;})) x.value = value;
          x.onchange = function () {
            stop(); loop = null; sound = r.sound = {voice:el('voice').value,mode:el('mode').value,repeat:el('repeat').value,gap:el('gap').value,t:stamp(sound)};
            A.save();
          };
        });
        if (portion) el('portion').onclick = function () {
          stop(); tools(false);
          loop = {start:portion.from, end:portion.to};
          move(K.pageOf(portion.s,portion.from),portion.s,portion.from,true);
          play();
        };
        el('from').onchange = function () { if (+el('to').value < +this.value) el('to').value = this.value; };
        el('to').onchange = function () { if (+el('from').value > +this.value) el('from').value = this.value; };
        el('loop').onclick = function () {
          stop(); tools(false);
          if (loop) { loop = null; status(); return; }
          loop = {start:+el('from').value,end:+el('to').value};
          move(K.pageOf(s,loop.start),s,loop.start,true); play();
        };
        el('hide').onclick = function () {
          covered = !covered;
          paper.classList.toggle('cover',covered);
          paper.querySelectorAll('.see,.on').forEach(function(x){x.classList.remove('see','on');});
          set('hide',covered ? t('Show the words','إظهار الكلمات') : t('Cover the words','إخفاء الكلمات'));
          tools(false);
        };
        el('focus').onclick = function () {
          if(!el('tools').hidden)tools(false);
          var on = v.classList.toggle('quiet');
          v.classList.toggle('imm',on);
          set('focus',on ? t('Controls','الأدوات') : t('Focus','تركيز'));
        };
        paper.onkeydown=function(e){
          if(e.target.matches('[data-mark]')&&(e.key==='Enter'||e.key===' ')){e.preventDefault();e.target.click();}
        };
        paper.onclick = function (e) {
          var mark=e.target.closest('[data-mark]');
          if(mark){
            if(v.classList.contains('quiet'))return;
            if(mark.dataset.mark==='rub'){
              tools(true);el('juz').value=Math.floor(+mark.dataset.rub/8)+1;el('juz').focus();
            }else{
              var sn=+mark.dataset.s,an=+mark.dataset.verse;
              stop();
              A.sheet(t('Sajdah','سجدة')+' · '+esc(K.name(sn))+' '+N(an),
                '<a class="btn pri wide" href="#/surah/'+sn+'/'+an+'">'+t('Read the verse','اقرأ الآية')+'</a>');
            }
            return;
          }
          var x = e.target.closest('[data-verse]');
          if (x) {
            var n = +x.closest('.q-pg').dataset.p;
            if (n !== p && spread) {
              stop(); loop = null; p = n; s = +x.dataset.s; a = +x.dataset.verse; locate();
            } else move(n,+x.dataset.s,+x.dataset.verse);
          }
        };
        var touch;
        stage.ontouchstart = function (e) { touch = e.touches.length === 1 ? e.touches[0] : null; };
        stage.ontouchend = function (e) {
          if (!el('tools').hidden || !touch || stage.scrollWidth>stage.clientWidth+2) return;
          var dx = e.changedTouches[0].clientX-touch.clientX, dy = e.changedTouches[0].clientY-touch.clientY;
          if (Math.abs(dx)>55 && Math.abs(dx)>Math.abs(dy)*1.6 ) turn(dx>0?1:-1);
          touch = null;
        };
        el('tools').onkeydown = function (e) {
          if (e.key === 'Escape') { e.stopPropagation(); tools(false); }
        };
        dismiss=function(){
          if(!el('tools').hidden){tools(false);return 'handled';}
          if(v.classList.contains('quiet')){el('focus').click();return 'handled';}
          if(large){el('size').click();return 'handled';}
        };
        function keys(e){
          if(closed||e.defaultPrevented||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey||document.querySelector('.sheet'))return;
          if(e.key==='Escape'){if(dismiss()){e.preventDefault();e.stopPropagation();}return;}
          if(!el('tools').hidden||!['ArrowLeft','ArrowRight','PageUp','PageDown'].includes(e.key))return;
          e.preventDefault(); turn(e.key==='ArrowLeft'||e.key==='PageDown'?1:-1);
        }
        document.addEventListener('keydown',keys,true);
        var observer = new ResizeObserver(fit);
        observer.observe(stage);
        dispose = function () { closed = true; clearTimeout(returnTimer); document.removeEventListener("keydown",keys,true); gen++; observer.disconnect(); stop(); };
        if (!valid(s,a,p)) { s=start[0]; a=start[1]; }
        spread = twoPages();
        locate(); draw();
      },
      onBack:function(){if(dismiss)return dismiss();},
      unmount:function () { if (dispose) dispose(); }
    };
  };
})();
