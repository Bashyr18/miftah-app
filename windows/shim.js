/* Miftah for Windows: runs before the page's own scripts. It gives the page the same bridge the Android app gives it,
   so the lessons, the record and the family file behave identically, and marks the page as running on a computer. */
(function () {
  'use strict';
  /* the app's own page only: not a simulation or a video inside it, which have no bridge */
  if (location.origin !== 'https://miftah.example' || (location.pathname !== '/' && location.pathname !== '/index.html') || window.top !== window || !(window.chrome && chrome.webview)) return;
  var BRIDGE_TOKEN = '__MIFTAH_TOKEN__';
  window.MIFTAH_DESKTOP = true;
  /* a Microsoft Store copy is updated by the Store, like a Google Play copy (web/js/core/update.js) */
  if ('__MIFTAH_STORE__' === '1') window.MIFTAH_PLAY = true;
  /* the document may not exist yet at this point */
  var mark = function () { document.documentElement.classList.add('is-desk'); };
  if (document.documentElement) mark(); else document.addEventListener('readystatechange', mark, { once: true });
  try { localStorage.removeItem('miftah.v1'); } catch (e) { }
  /* every call goes to the program (windows/app/src/bridge.rs) as one small request and waits for its answer, as the phone's does */
  /* these mean something on a phone only: asking the program would hold the page for nothing, on every page */
  var QUIET = { ready: 1, haptic: 1, setSystemBars: 1 };
  function call(fn, args) {
    if (QUIET[fn]) return undefined;
    try {
      var x = new XMLHttpRequest();
      x.open('POST', '/__bridge/' + fn, false);
      x.setRequestHeader('X-Miftah', BRIDGE_TOKEN);
      x.setRequestHeader('Content-Type', 'application/json');
      x.send(JSON.stringify(args || []));
      if (x.status !== 200) return undefined;
      var o = JSON.parse(x.responseText);
      return 'r' in o ? o.r : undefined;
    } catch (e) { console.warn('bridge ' + fn, e); return undefined; }
  }
  var native = function () { return window.__native || {}; };

  /* recording: the browser's own recorder, AAC in an MP4 box like the phone's, handed to the app when it stops */
  var capture = null;
  function recType() { var t = ['audio/mp4;codecs=mp4a.40.2', 'audio/mp4', 'audio/webm;codecs=opus', 'audio/webm']; for (var i = 0; i < t.length; i++) if (window.MediaRecorder && MediaRecorder.isTypeSupported(t[i])) return t[i]; return ''; }
  function recordingSaved(key, ok) { if (native().onRecordingSaved) native().onRecordingSaved(key, ok); }
  function recStart(key) {
    if (capture || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return false;
    var current = capture = { key: key, recorder: null, save: false }, chunks = [];
    navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }).then(function (stream) {
      function stopTracks() { stream.getTracks().forEach(function (track) { track.stop(); }); }
      if (capture !== current) { stopTracks(); return; }
      var type = recType();
      try {
        var recorder = current.recorder = new MediaRecorder(stream, type ? { mimeType: type, audioBitsPerSecond: 96000 } : undefined);
        current.stopTracks = stopTracks;
        recorder.ondataavailable = function (e) { if (e.data && e.data.size) chunks.push(e.data); };
        recorder.onstop = function () {
          stopTracks();
          if (!current.save) return;
          var blob = new Blob(chunks, { type: recorder.mimeType || type || 'audio/mp4' });
          if (!blob.size) { recordingSaved(key, false); return; }
          var reader = new FileReader();
          reader.onerror = function () { recordingSaved(key, false); };
          reader.onload = function () { recordingSaved(key, call('voiceSave', [key, String(reader.result).split(',')[1] || '']) === true); };
          reader.readAsDataURL(blob);
        };
        recorder.start(250);
      } catch (e) { stopTracks(); throw e; }
    }).catch(function () {
      if (capture !== current) return;
      capture = null;
      if (native().onCaptureInterrupted) native().onCaptureInterrupted();
      if (native().onMic) native().onMic(false, false);
    });
    return true;
  }
  function recStop(key) {
    var current = capture;
    if (!current || (key && key !== current.key)) return false;
    capture = null;
    if (!current.recorder || current.recorder.state === 'inactive') {
      if (current.stopTracks) current.stopTracks();
      return false;
    }
    current.save = !!key;
    try { current.recorder.stop(); } catch (e) { current.save = false; current.stopTracks(); return false; }
  }

  var names = ['ready', 'saveState', 'loadState', 'saveRestorePoint', 'loadRestorePoint', 'spares', 'spare', 'keepDamaged', 'loadDamaged', 'version', 'haptic', 'lastTheme', 'rememberTheme', 'setSystemBars', 'speak', 'speakStop', 'speakLangs', 'openVoiceSettings', 'micAllowed', 'openAppSettings',
    'voiceList', 'fileList', 'keepFiles', 'eraseAside', 'audioKeep', 'audioStats', 'audioClear', 'sync', 'requestNotifications', 'pinWidget', 'exportFile', 'shareFamily', 'shareImage', 'shareChallenge',
    'exportFamily', 'mediaPickType', 'mediaPick', 'mediaDelete', 'importFile', 'finishImport', 'openUrl', 'updateCheck', 'updateInstall'];
  /* what only a computer can do (web/js/core/desk.js) */
  var desk = ['voiceSave', 'speakWav', 'deskInfo', 'deskSet', 'deskZoom', 'pairCode', 'pairEnd', 'forgetPhone', 'rename', 'titleBar', 'openFolder', 'backup', 'backupNow',
    'install', 'quit', 'unlocked', 'savePdf', 'reveal', 'openPdf'];
  var B = {}, D = {};
  names.concat(desk).forEach(function (n) { D[n] = B[n] = function () { return call(n, Array.prototype.slice.call(arguments)); }; });
  B.recStart = recStart; B.recStop = recStop;
  /* the page lays the sheet out, then Windows' print window takes it (with Save as PDF); Desk can ask for a PDF straight to Documents instead */
  B.printPage = function (name) {
    var pdf = window.Desk && Desk._pdf; if (window.Desk) Desk._pdf = false;
    setTimeout(function () {
      if (pdf) { call('savePdf', [name || 'Miftah']); return; }
      var t = document.title; document.title = name || 'Miftah';
      window.print();
      document.title = t;
      if (native().onResume) native().onResume();
    }, 30);
    return true;
  };
  window.AndroidBridge = B;
  window.DeskBridge = D;

  /* files dropped anywhere on the window: a family file joins, a photo or video goes to the media library */
  function stop(e) { if (e.dataTransfer && Array.prototype.indexOf.call(e.dataTransfer.types || [], 'Files') >= 0) { e.preventDefault(); e.dataTransfer.dropEffect = 'copy'; (document.documentElement && document.documentElement.classList.add('dropping')); } }
  addEventListener('dragenter', stop); addEventListener('dragover', stop);
  addEventListener('dragleave', function (e) { if (!e.relatedTarget) document.documentElement.classList.remove('dropping'); });
  addEventListener('dragend', function () { document.documentElement.classList.remove('dropping'); });
  addEventListener('blur', function () { document.documentElement.classList.remove('dropping'); });
  addEventListener('drop', function (e) {
    document.documentElement.classList.remove('dropping');
    if (!e.dataTransfer || !e.dataTransfer.files || !e.dataTransfer.files.length) return;
    e.preventDefault();
    chrome.webview.postMessageWithAdditionalObjects('drop', e.dataTransfer.files);
  });
})();
