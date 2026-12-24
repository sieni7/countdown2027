// F5: isolate smooth-scroll navigation vs. paint convergence in throttled headless.
import { spawn } from 'node:child_process';

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 9337;
const BASE = 'http://127.0.0.1:8099/index.html';
const sleep = ms => new Promise(r => setTimeout(r, ms));

const profile = 'C:\\Users\\AFTER WORK\\AppData\\Local\\Temp\\opencode\\chrome-audit-profile5';
const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`,
  '--no-first-run', '--no-default-browser-check', '--disable-gpu', '--window-size=1440,900',
  '--disable-background-timer-throttling', '--disable-renderer-backgrounding', '--disable-backgrounding-occluded-windows',
  '--disable-features=CalculateNativeWinOcclusion', 'about:blank'], { stdio: 'ignore' });

let version;
for (let i = 0; i < 180; i++) { try { version = await (await fetch(`http://127.0.0.1:${PORT}/json/version`)).json(); break; } catch { await sleep(500); } }
if (!version) { console.log('FAIL: chrome'); chrome.kill(); process.exit(1); }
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
  for (let i = 0; i < 80; i++) { const ok = await ev(c, `location.href.startsWith(${JSON.stringify(BASE)}) && document.readyState === 'complete'`); if (ok === true) break; await sleep(100); }
  await sleep(800);
  return { t, c };
}
const log = (id, v) => console.log(id, '=>', typeof v === 'string' ? v : JSON.stringify(v));
const state = c => ev(c, `JSON.stringify({sy:Math.round(window.scrollY),dot:[...document.querySelectorAll('.chapter-dot')].findIndex(d=>d.getAttribute('aria-current')==='step'),scene:[...document.querySelectorAll('.scene')].findIndex(s=>s.getAttribute('aria-hidden')==='false'),fill:document.getElementById('progress-fill').style.width,announce:document.getElementById('chapter-announcement').textContent})`);

// ===== G1: raw smooth scroll works at all? =====
{
  const { t, c } = await openPage();
  log('G1-pre', await state(c));
  await ev(c, `window.scrollTo({top: 999999, behavior: 'smooth'}); 'go'`);
  await sleep(4000);
  log('G1-raw-smooth-scroll', await state(c));
  await sleep(4000);
  log('G1-raw-smooth-scroll-late', await state(c));
  await closeTarget(t.id);
}

// ===== G2: chapter dot via real mouse click =====
{
  const { t, c } = await openPage();
  const rect = await ev(c, `(()=>{const b=document.querySelectorAll('.chapter-dot')[3];const r=b.getBoundingClientRect();return JSON.stringify({x:r.left+r.width/2,y:r.top+r.height/2})})()`);
  const { x, y } = JSON.parse(rect);
  await c.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y });
  await c.send('Input.dispatchMouseEvent', { type: 'mousePressed', x, y, button: 'left', clickCount: 1 });
  await c.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x, y, button: 'left', clickCount: 1 });
  await sleep(500);
  log('G2-after-click-0.5s', await state(c));
  await sleep(5000);
  log('G2-after-click-5.5s', await state(c));
  await closeTarget(t.id);
}

// ===== G3: instant scroll to end, long wait, full convergence =====
{
  const { t, c } = await openPage();
  await ev(c, `document.documentElement.style.scrollBehavior='auto'; window.scrollTo(0, 999999); 'go'`);
  await sleep(10000);
  log('G3-end-10s', await state(c));
  log('G3-end-detail', await ev(c, `JSON.stringify({
    ariaHidden: [...document.querySelectorAll('.scene')].map(s=>s.getAttribute('aria-hidden')),
    inert: [...document.querySelectorAll('.scene')].map(s=>s.inert),
    header: getComputedStyle(document.getElementById('site-header')).visibility,
    hint: getComputedStyle(document.getElementById('scroll-hint')).opacity,
    finaleCopyOpacity: document.querySelector('[data-scene="3"] .scene-copy').style.opacity,
    sceneOpacities: [...document.querySelectorAll('.scene')].map(s=>s.style.opacity)
  })`));
  await closeTarget(t.id);
}

chrome.kill();
process.exit(0);
