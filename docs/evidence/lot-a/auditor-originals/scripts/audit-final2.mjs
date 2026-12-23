// G4/G5 diagnostics: instrument scrollTo + click delivery; instrument rAF + errors.
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { join, normalize, extname } from 'node:path';
import { spawn } from 'node:child_process';

const ROOT = 'C:\\countdown2k27';
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.md': 'text/markdown; charset=utf-8', '.json': 'application/json' };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const server = createServer(async (req, res) => {
  try {
    let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (p.endsWith('/')) p += 'index.html';
    const file = normalize(join(ROOT, p));
    if (!file.startsWith(ROOT)) { res.writeHead(403); return res.end(); }
    await stat(file);
    res.writeHead(200, { 'content-type': TYPES[extname(file)] || 'application/octet-stream' });
    res.end(await readFile(file));
  } catch { res.writeHead(404); res.end('not found'); }
});
await new Promise(r => server.listen(8099, '127.0.0.1', r));
console.log('embedded server on 8099');

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 9339;
const BASE = 'http://127.0.0.1:8099/index.html';
const profile = 'C:\\Users\\AFTER WORK\\AppData\\Local\\Temp\\opencode\\chrome-audit-profile7';
const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`,
  '--no-first-run', '--no-default-browser-check', '--disable-gpu', '--window-size=1440,900',
  '--disable-background-timer-throttling', '--disable-renderer-backgrounding', '--disable-backgrounding-occluded-windows',
  '--disable-features=CalculateNativeWinOcclusion', 'about:blank'], { stdio: 'ignore' });

let version;
for (let i = 0; i < 180; i++) { try { version = await (await fetch(`http://127.0.0.1:${PORT}/json/version`)).json(); break; } catch { await sleep(500); } }
if (!version) { console.log('FAIL: chrome'); chrome.kill(); server.close(); process.exit(1); }
console.log('UA:', version.Browser);

function connect(wsUrl) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(wsUrl); const pending = new Map(); let id = 0;
    ws.addEventListener('message', ev => { const m = JSON.parse(ev.data);
      if (m.id && pending.has(m.id)) { const { res, rej } = pending.get(m.id); pending.delete(m.id);
        m.error ? rej(new Error(JSON.stringify(m.error))) : res(m.result); } });
    ws.addEventListener('open', () => resolve({
      send: (method, params = {}) => new Promise((res, rej) => { const i = ++id; pending.set(i, { res, rej }); ws.send(JSON.stringify({ id: i, method, params })); }),
      close: () => ws.close() }));
    ws.addEventListener('error', reject);
  });
}
async function newTarget(url = 'about:blank') { return await (await fetch(`http://127.0.0.1:${PORT}/json/new?${encodeURIComponent(url)}`, { method: 'PUT' })).json(); }
async function closeTarget(id) { try { await fetch(`http://127.0.0.1:${PORT}/json/close/${id}`); } catch {} }
async function ev(c, expression) {
  const r = await c.send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  if (r.exceptionDetails) return 'ERR:' + (r.exceptionDetails.exception?.description || r.exceptionDetails.text);
  return r.result.value;
}
const INSTRUMENT = `(() => {
  window.__raf = 0; window.__errs = []; window.__scrolls = []; window.__clicks = [];
  const raf = window.requestAnimationFrame.bind(window);
  window.requestAnimationFrame = cb => raf(t => { window.__raf++; return cb(t); });
  window.addEventListener('error', e => window.__errs.push(String(e.message)));
  window.addEventListener('unhandledrejection', e => window.__errs.push('rej:' + String(e.reason)));
  const ss = window.scrollTo.bind(window);
  window.scrollTo = (...a) => { window.__scrolls.push(JSON.stringify(a).slice(0,120)); return ss(...a); };
  document.querySelectorAll('[data-to]').forEach(el => el.addEventListener('click', () => window.__clicks.push(el.className || el.tagName)));
})()`;
async function openPage() {
  const t = await newTarget('about:blank');
  const c = await connect(t.webSocketDebuggerUrl);
  await c.send('Page.enable');
  try { await c.send('Emulation.setFocusEmulationEnabled', { enabled: true }); } catch {}
  try { await c.send('Page.setWebLifecycleState', { state: 'active' }); } catch {}
  await c.send('Page.addScriptToEvaluateOnNewDocument', { source: INSTRUMENT });
  await c.send('Page.navigate', { url: BASE });
  for (let i = 0; i < 120; i++) { const ok = await ev(c, `location.href.startsWith(${JSON.stringify(BASE)}) && document.readyState === 'complete'`); if (ok === true) break; await sleep(100); }
  await sleep(800);
  return { t, c };
}
const log = (id, v) => console.log(id, '=>', typeof v === 'string' ? v : JSON.stringify(v));

// G4: paint chain health after instant scroll to end
{
  const { t, c } = await openPage();
  const raf0 = await ev(c, `window.__raf`);
  await ev(c, `document.documentElement.style.scrollBehavior='auto'; window.scrollTo(0, 999999); 'go'`);
  const samples = [];
  for (let i = 0; i < 6; i++) {
    await sleep(1500);
    samples.push(await ev(c, `JSON.stringify({raf:window.__raf,fill:document.getElementById('progress-fill').style.width,sy:Math.round(window.scrollY),errs:window.__errs})`));
  }
  log('G4-raf0', raf0);
  log('G4-samples', samples);
  await closeTarget(t.id);
}

// G5: click delivery + scrollTo calls on chapter dot 4
{
  const { t, c } = await openPage();
  const { x, y } = JSON.parse(await ev(c, `(()=>{const b=document.querySelectorAll('.chapter-dot')[3];const r=b.getBoundingClientRect();return JSON.stringify({x:Math.round(r.left+r.width/2),y:Math.round(r.top+r.height/2)})})()`));
  log('G5-dot4-coords', JSON.stringify({ x, y, vw: await ev(c, 'window.innerWidth'), vh: await ev(c, 'window.innerHeight') }));
  await c.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y });
  await c.send('Input.dispatchMouseEvent', { type: 'mousePressed', x, y, button: 'left', clickCount: 1 });
  await c.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x, y, button: 'left', clickCount: 1 });
  await sleep(3000);
  log('G5-click-result', await ev(c, `JSON.stringify({clicks:window.__clicks,scrolls:window.__scrolls,sy:Math.round(window.scrollY),errs:window.__errs,dot:[...document.querySelectorAll('.chapter-dot')].findIndex(d=>d.getAttribute('aria-current')==='step')})`));
  // also programmatic .click() on wordmark
  await ev(c, `document.querySelector('.wordmark').click(); 'x'`);
  await sleep(3000);
  log('G5-wordmark-click', await ev(c, `JSON.stringify({clicks:window.__clicks,scrolls:window.__scrolls,sy:Math.round(window.scrollY),errs:window.__errs})`));
  await closeTarget(t.id);
}

chrome.kill();
server.close();
process.exit(0);
