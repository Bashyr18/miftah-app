/* CDP_GPU=1 leaves graphics on, for the door. */
/* Development only: drives headless Edge at an exact screen size, for screenshots and walking real screens.
   node tools/cdp.js <script.js> <outdir> [port]   The script exports async (page) => {}.  Expects the dev server on 5191. */
const { spawn } = require('child_process'), fs = require('fs'), path = require('path'), http = require('http'), os = require('os');
const EDGE = ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe'].find(fs.existsSync);
const [script, out, portArg] = process.argv.slice(2), PORT = +(portArg || 9333), ORIGIN = process.env.CDP_ORIGIN || 'http://localhost:5191/';
const wait = ms => new Promise(r => setTimeout(r, ms));
const getJson = u => new Promise((ok, no) => http.get(u, r => { let s = ''; r.on('data', d => s += d); r.on('end', () => { try { ok(JSON.parse(s)); } catch (e) { no(e); } }); }).on('error', no));
(async () => {
  fs.mkdirSync(out, { recursive: true });
  /* CDP_ATTACH=1 drives a window that is already open on that port instead, such as the Windows app started with MIFTAH_DEBUG_PORT */
  const attach = !!process.env.CDP_ATTACH;
  if (!attach && !EDGE) throw new Error('Microsoft Edge could not be found');
  const prof = attach ? null : fs.mkdtempSync(path.join(os.tmpdir(), 'miftah-cdp-'));
  const ch = attach ? null : spawn(EDGE, ['--headless=new', process.env.CDP_GPU ? '--ignore-gpu-blocklist' : '--disable-gpu', '--disable-extensions', '--hide-scrollbars', '--no-first-run', '--remote-debugging-port=' + PORT, '--user-data-dir=' + prof, 'about:blank'], { stdio: 'ignore' });
  let ws, shutdown;
  try {
    let targets; for (let i = 0; i < 40; i++) { await wait(250); try { targets = await getJson(`http://127.0.0.1:${PORT}/json`); if (targets.find(t => t.type === 'page')) break; } catch (e) { } }
    const target = targets && (targets.find(t => t.type === 'page' && /miftah/.test(t.url)) || targets.find(t => t.type === 'page'));
    if (!target) throw new Error('No browser page found on port ' + PORT);
    ws = new WebSocket(target.webSocketDebuggerUrl);
    await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
    let id = 0; const pend = {}, errs = [], on = {};
    ws.onmessage = m => { const d = JSON.parse(m.data); if (d.method && on[d.method]) on[d.method](d.params); if (d.id && pend[d.id]) { pend[d.id](d); delete pend[d.id]; } else if (d.method === 'Runtime.exceptionThrown') errs.push(d.params.exceptionDetails.exception ? d.params.exceptionDetails.exception.description : d.params.exceptionDetails.text); };
    const send = (method, params) => new Promise(r => { const i = ++id; pend[i] = r; ws.send(JSON.stringify({ id: i, method, params: params || {} })); });
    await send('Page.enable'); await send('Runtime.enable'); await send('Network.enable'); await send('Network.setCacheDisabled', { cacheDisabled: true });
    if (ch) shutdown = () => Promise.race([send('Browser.close'), wait(800)]);
    const page = {
      errs, wait, send, on: (ev, fn) => { on[ev] = fn; },
      size: (w, h, s) => send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: s || 2, mobile: w < 700 }),
      open: async (hash) => { await send('Page.navigate', { url: ORIGIN + (hash || '') }); await wait(600); await send('Page.reload', { ignoreCache: true }); await wait(1800);
        /* a cold profile loads slowly: wait until the app is really there */
        for (let i = 0; i < 60; i++) {
          const r = await send('Runtime.evaluate', { expression: '!!(window.A && A.S && window.Player && document.querySelector("#app .view"))', returnByValue: true });
          if (r.result?.result?.value) return;
          if (errs.length) throw new Error(errs.join('\\n'));
          await wait(250);
        }
        throw new Error('The app did not boot at ' + ORIGIN);
      },
      eval: async (expr) => { const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true }); if (r.result.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails.exception && r.result.exceptionDetails.exception.description || r.result.exceptionDetails.text).slice(0, 400)); return r.result.result.value; },
      go: async (h, ms) => { await page.eval(`location.hash='#/${h}';1`); await wait(ms || 500); },
      shot: async (name, full) => { const r = await send('Page.captureScreenshot', { format: 'jpeg', quality: 78, captureBeyondViewport: !!full }); fs.writeFileSync(path.join(out, name + '.jpg'), Buffer.from(r.result.data, 'base64')); },
    };
    await require(path.resolve(script))(page);
    if (errs.length) throw new Error('PAGE ERRORS\n' + errs.slice(0, 6).join('\n').slice(0, 1500));
  } finally {
    if (shutdown) await shutdown();
    if (ws && ws.readyState === WebSocket.OPEN) ws.close();
    if (ch) {
      if (ch.exitCode === null && ch.signalCode === null) {
        const exited = new Promise(resolve => ch.once('close', resolve));
        // Browser.close acknowledges the request before Windows releases the profile.
        // Let our own Edge process finish before falling back to termination.
        if (shutdown) await Promise.race([exited, wait(5000)]);
        if (ch.exitCode === null && ch.signalCode === null) {
          ch.kill();
          await Promise.race([exited, wait(3000)]);
        }
        if (ch.exitCode === null && ch.signalCode === null) {
          console.warn('Temporary Edge process still closing, leaving its profile in place', prof);
          ch.unref();
        }
      }
      if (ch.exitCode !== null || ch.signalCode !== null) {
        try { fs.rmSync(prof, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch (e) { console.warn(e.message); }
      }
    }
  }
})().catch(e => { console.error('SCRIPT ERROR', e.message || e); process.exitCode = 1; });
