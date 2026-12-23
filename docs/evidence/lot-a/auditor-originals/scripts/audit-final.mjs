// Consolidated final audit run: static server + headless Chrome CDP in ONE process.
// G-tests: raw smooth scroll, chapter-dot real click, full paint convergence to end.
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
    const data = await readFile(file);
    res.writeHead(200, { 'content-type': TYPES[extname(file)] || 'application/octet-stream' });
    res.end(data);
  } catch { res.writeHead(404); res.end('not found'); }
});
await new Promise(r => server.listen(8099, '127.0.0.1', r));
console.log('embedded server on 8099');

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 9338;
const BASE = 'http://127.0.0.1:8099/index.html';
const profile = 'C:\\Users\\AFTER WORK\\AppData\\Local\\Temp\\opencode\\chrome-audit-profile6';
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
async function openPage() {
  const t = await newTarget('about:blank');
  const c = await connect(t.webSocketDebuggerUrl);
  await c.send('Page.enable');
  try { await c.send('Emulation.setFocusEmulationEnabled', { enabled: true }); } catch {}
  try { await c.send('Page.setWebLifecycleState', { state: 'active' }); } catch {}
  await c.send('Page.navigate', { url: BASE });
  for (let i = 0; i < 120; i++) { const ok = await ev(c, `location.href.startsWith(${JSON.stringify(BASE)}) && document.readyState === 'complete'`); if (ok === true) break; await sleep(100); }
  await sleep(800);
  return { t, c };
}
const log = (id, v) => console.log(id, '=>', typeof v === 'string' ? v : JSON.stringify(v));
const state = c => ev(c, `JSON.stringify({sy:Math.round(window.scrollY),dot:[...document.querySelectorAll('.chapter-dot')].findIndex(d=>d.getAttribute('aria-current')==='step'),scene:[...document.querySelectorAll('.scene')].findIndex(s=>s.getAttribute('aria-hidden')==='false'),fill:document.getElementById('progress-fill').style.width,announce:document.getElementById('chapter-announcement').textContent})`);

// G1: raw smooth scroll
{
  const { t, c } = await openPage();
  log('G1-pre', await state(c));
  await ev(c, `window.scrollTo({top: 999999, behavior: 'smooth'}); 'go'`);
  await sleep(5000);
  log('G1-raw-smooth-5s', await state(c));
  await closeTarget(t.id);
}

// G2: chapter dot 4 via real mouse click
{
  const { t, c } = await openPage();
  const { x, y } = JSON.parse(await ev(c, `(()=>{const b=document.querySelectorAll('.chapter-dot')[3];const r=b.getBoundingClientRect();return JSON.stringify({x:r.left+r.width/2,y:r.top+r.height/2})})()`));
  await c.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y });
  await c.send('Input.dispatchMouseEvent', { type: 'mousePressed', x, y, button: 'left', clickCount: 1 });
  await c.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x, y, button: 'left', clickCount: 1 });
  await sleep(6000);
  log('G2-dot4-click-6s', await state(c));
  log('G2-detail', await ev(c, `JSON.stringify({
    ariaHidden: [...document.querySelectorAll('.scene')].map(s=>s.getAttribute('aria-hidden')),
    header: getComputedStyle(document.getElementById('site-header')).visibility,
    finaleCopyOpacity: document.querySelector('[data-scene="3"] .scene-copy').style.opacity
  })`));
  await closeTarget(t.id);
}

// G3: instant scroll to end, long wait, full convergence
{
  const { t, c } = await openPage();
  await ev(c, `document.documentElement.style.scrollBehavior='auto'; window.scrollTo(0, 999999); 'go'`);
  await sleep(12000);
  log('G3-end-12s', await state(c));
  log('G3-end-detail', await ev(c, `JSON.stringify({
    ariaHidden: [...document.querySelectorAll('.scene')].map(s=>s.getAttribute('aria-hidden')),
    inert: [...document.querySelectorAll('.scene')].map(s=>s.inert),
    header: getComputedStyle(document.getElementById('site-header')).visibility,
    hint: getComputedStyle(document.getElementById('scroll-hint')).opacity,
    sceneOpacities: [...document.querySelectorAll('.scene')].map(s=>s.style.opacity),
    finaleCopyOpacity: document.querySelector('[data-scene="3"] .scene-copy').style.opacity
  })`));
  await closeTarget(t.id);
}

chrome.kill();
server.close();
process.exit(0);
