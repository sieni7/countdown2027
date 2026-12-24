// E5: re-test scroll navigation + skip-link focus with anti-throttling and focus emulation.
import { spawn } from 'node:child_process';

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 9336;
const BASE = 'http://127.0.0.1:8099/index.html';
const sleep = ms => new Promise(r => setTimeout(r, ms));

const profile = 'C:\\Users\\AFTER WORK\\AppData\\Local\\Temp\\opencode\\chrome-audit-profile4';
const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`,
  '--no-first-run', '--no-default-browser-check', '--disable-gpu', '--window-size=1440,900',
  '--disable-background-timer-throttling', '--disable-renderer-backgrounding', '--disable-backgrounding-occluded-windows',
  '--disable-features=CalculateNativeWinOcclusion', 'about:blank'], { stdio: 'ignore' });

let version;
for (let i = 0; i < 50; i++) { try { version = await (await fetch(`http://127.0.0.1:${PORT}/json/version`)).json(); break; } catch { await sleep(200); } }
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
async function openPage(cdpExtra = true) {
  const t = await newTarget('about:blank');
  const c = await connect(t.webSocketDebuggerUrl);
  await c.send('Page.enable');
  await c.send('Runtime.enable');
  if (cdpExtra) {
    try { await c.send('Emulation.setFocusEmulationEnabled', { enabled: true }); } catch {}
    try { await c.send('Page.setWebLifecycleState', { state: 'active' }); } catch {}
  }
  await c.send('Page.navigate', { url: BASE });
  for (let i = 0; i < 80; i++) { const ok = await ev(c, `location.href.startsWith(${JSON.stringify(BASE)}) && document.readyState === 'complete'`); if (ok === true) break; await sleep(100); }
  await sleep(800);
  return { t, c };
}
const log = (id, v) => console.log(id, '=>', typeof v === 'string' ? v : JSON.stringify(v));

// ===== F1: rAF health + scroll to end =====
{
  const { t, c } = await openPage();
  log('F1-visibility', await ev(c, `JSON.stringify({vis:document.visibilityState, hasFocus:document.hasFocus()})`));
  log('F1-raf-rate', await ev(c, `new Promise(res=>{let n=0;const t0=performance.now();function f(){n++;if(performance.now()-t0<600)requestAnimationFrame(f);else res(JSON.stringify({frames:n,ms:Math.round(performance.now()-t0)}))}requestAnimationFrame(f)})`));
  log('F1-metrics', await ev(c, `JSON.stringify({sh:document.documentElement.scrollHeight,ih:window.innerHeight,max:document.documentElement.scrollHeight-window.innerHeight})`));
  await ev(c, `document.documentElement.style.scrollBehavior='auto'; window.scrollTo(0, 999999); 'scrolled'`);
  await sleep(2000);
  log('F1-nav-end', await ev(c, `JSON.stringify({
    sy: Math.round(window.scrollY),
    ariaHidden: [...document.querySelectorAll('.scene')].map(s=>s.getAttribute('aria-hidden')),
    inert: [...document.querySelectorAll('.scene')].map(s=>s.inert),
    currentDot: [...document.querySelectorAll('.chapter-dot')].findIndex(d=>d.getAttribute('aria-current')==='step'),
    announce: document.getElementById('chapter-announcement').textContent,
    header: getComputedStyle(document.getElementById('site-header')).visibility,
    fill: document.getElementById('progress-fill').style.width,
    finaleCopyOpacity: document.querySelector('[data-scene="3"] .scene-copy').style.opacity
  })`));
  // keyboard: Tab to first focusable, then activate chapter dot via keyboard
  await c.send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 });
  await c.send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 });
  await sleep(400);
  log('F1-tab1', await ev(c, `JSON.stringify({active:document.activeElement.className||document.activeElement.tagName, focusVisible:document.activeElement.matches(':focus-visible')})`));
  await sleep(300);
  log('F1-tab1-style', await ev(c, `(()=>{const s=document.querySelector('.skip-link');const r=s.getBoundingClientRect();return JSON.stringify({focus:s.matches(':focus'),top:Math.round(r.top),inView:r.top>=0&&r.bottom<=window.innerHeight,transform:getComputedStyle(s).transform})})()`));
  await closeTarget(t.id);
}

// ===== F2: skip-link click/Enter behaviour + focus-visible styling =====
{
  const { t, c } = await openPage();
  await ev(c, `document.querySelector('.skip-link').focus(); 'x'`);
  await sleep(400);
  log('F2-focus-after-focusEmu', await ev(c, `(()=>{const s=document.querySelector('.skip-link');const r=s.getBoundingClientRect();return JSON.stringify({active:document.activeElement.className,isFocus:s.matches(':focus'),focusVisible:s.matches(':focus-visible'),top:Math.round(r.top),bottom:Math.round(r.bottom),inView:r.bottom>0,transform:getComputedStyle(s).transform})})()`));
  // activate it with Enter and confirm URL hash + focus target
  await c.send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13 });
  await c.send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13 });
  await sleep(600);
  log('F2-skip-activated', await ev(c, `JSON.stringify({hash:location.hash, active:document.activeElement.id||document.activeElement.className||document.activeElement.tagName})`));
  await closeTarget(t.id);
}

// ===== F3: chapter dot keyboard activation =====
{
  const { t, c } = await openPage();
  await ev(c, `document.documentElement.style.scrollBehavior='auto'; document.querySelectorAll('.chapter-dot')[3].focus(); 'x'`);
  await sleep(200);
  await c.send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13 });
  await c.send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13 });
  await sleep(2000);
  log('F3-dot4-activate', await ev(c, `JSON.stringify({
    sy: Math.round(window.scrollY),
    currentDot: [...document.querySelectorAll('.chapter-dot')].findIndex(d=>d.getAttribute('aria-current')==='step'),
    activeScene: [...document.querySelectorAll('.scene')].findIndex(s=>s.getAttribute('aria-hidden')==='false'),
    announce: document.getElementById('chapter-announcement').textContent
  })`));
  await closeTarget(t.id);
}

chrome.kill();
process.exit(0);
