// Focused re-test of three inconclusive checks: AT continuity crossing,
// suspend/resume AT, end-of-scroll navigation, skip-link focus.
import { spawn } from 'node:child_process';

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 9335;
const BASE = 'http://127.0.0.1:8099/index.html';
const sleep = ms => new Promise(r => setTimeout(r, ms));

const profile = 'C:\\Users\\AFTER WORK\\AppData\\Local\\Temp\\opencode\\chrome-audit-profile3';
const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`,
  '--no-first-run', '--no-default-browser-check', '--disable-gpu', '--window-size=1440,900', 'about:blank'], { stdio: 'ignore' });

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
function mockSource(freezeIso) {
  return `(() => { const R = Date;
    window.__freeze = ${JSON.stringify(freezeIso)};
    const current = () => window.__freeze ? R.parse(window.__freeze) : R.now() + window.__offset;
    window.__offset = 0;
    const ND = function (...a) { return a.length ? new R(...a) : new R(current()); };
    ND.now = current; ND.UTC = R.UTC; ND.parse = R.parse; ND.prototype = R.prototype;
    window.Date = ND;
    window.__setClock = iso => { window.__freeze = null; window.__offset = R.parse(iso) - R.now(); };
  })();`;
}
async function openFrozen(freezeIso) {
  const t = await newTarget('about:blank');
  const c = await connect(t.webSocketDebuggerUrl);
  await c.send('Page.enable');
  await c.send('Page.addScriptToEvaluateOnNewDocument', { source: mockSource(freezeIso) });
  await c.send('Page.navigate', { url: BASE });
  for (let i = 0; i < 80; i++) { const ok = await ev(c, `location.href.startsWith(${JSON.stringify(BASE)}) && document.readyState === 'complete'`); if (ok === true) break; await sleep(100); }
  await sleep(700);
  return { t, c };
}
const log = (id, v) => console.log(id, '=>', typeof v === 'string' ? v : JSON.stringify(v));

// ===== E1: frozen just before midnight, then time released -> BEFORE -> AT -> AFTER =====
{
  const { t, c } = await openFrozen('2026-12-31T23:59:58.000Z');
  log('E1-frozen-before', await ev(c, `JSON.stringify({state:document.documentElement.dataset.countdownState,s:document.getElementById('seconds').textContent,note:document.getElementById('countdown-note').textContent})`));
  await ev(c, `window.__setClock('2026-12-31T23:59:58.000Z'); 'released'`); // unfreeze, time flows from 23:59:58
  const seq = [];
  for (let i = 0; i < 40; i++) {
    seq.push(await ev(c, `document.documentElement.dataset.countdownState + '|' + document.getElementById('seconds').textContent`));
    await sleep(150);
  }
  const trans = seq.filter((v, i) => i === 0 || v !== seq[i - 1]);
  log('E1-crossing-transitions', trans);
  log('E1-crossing-note-after', await ev(c, `document.getElementById('countdown-note').textContent`));
  await closeTarget(t.id);
}

// ===== E2: tab open before midnight (frozen), suspended, resumed at +30s =====
{
  const { t, c } = await openFrozen('2026-12-31T23:59:59.000Z');
  const before = await ev(c, `JSON.stringify({state:document.documentElement.dataset.countdownState,s:document.getElementById('seconds').textContent})`);
  await ev(c, `window.__setClock('2027-01-01T00:00:30.000Z'); 'jump'`);
  const seq = [];
  for (let i = 0; i < 12; i++) {
    seq.push(await ev(c, `document.documentElement.dataset.countdownState + '|' + document.getElementById('seconds').textContent`));
    await sleep(100);
  }
  log('E2-suspend-resume', JSON.stringify({ before, seq }));
  await closeTarget(t.id);
}

// ===== E3: scroll to the very end =====
{
  const t = await newTarget('about:blank');
  const c = await connect(t.webSocketDebuggerUrl);
  await c.send('Page.enable');
  await c.send('Page.navigate', { url: BASE });
  for (let i = 0; i < 80; i++) { const ok = await ev(c, `location.href.startsWith(${JSON.stringify(BASE)}) && document.readyState === 'complete'`); if (ok === true) break; await sleep(100); }
  await sleep(800);
  log('E3-metrics', await ev(c, `JSON.stringify({sh:document.documentElement.scrollHeight,ih:window.innerHeight,max:document.documentElement.scrollHeight-window.innerHeight,sy:window.scrollY})`));
  await ev(c, `document.documentElement.style.scrollBehavior='auto'; window.scrollTo(0, 999999); JSON.stringify({after:window.scrollY})`);
  await sleep(1500);
  log('E3-nav-end', await ev(c, `JSON.stringify({
    sy: Math.round(window.scrollY),
    ariaHidden: [...document.querySelectorAll('.scene')].map(s=>s.getAttribute('aria-hidden')),
    inert: [...document.querySelectorAll('.scene')].map(s=>s.inert),
    currentDot: [...document.querySelectorAll('.chapter-dot')].findIndex(d=>d.getAttribute('aria-current')==='step'),
    announce: document.getElementById('chapter-announcement').textContent,
    header: getComputedStyle(document.getElementById('site-header')).visibility,
    fill: document.getElementById('progress-fill').style.width,
    finaleCopyOpacity: document.querySelector('[data-scene="3"] .scene-copy').style.opacity,
    finaleH2Opacity: getComputedStyle(document.querySelector('[data-scene="3"] h2')).opacity
  })`));
  // click wordmark -> back to chapter 1
  await ev(c, `document.querySelector('.wordmark').click(); 'clicked'`);
  await sleep(1800);
  log('E3-nav-home', await ev(c, `JSON.stringify({
    sy: Math.round(window.scrollY),
    currentDot: [...document.querySelectorAll('.chapter-dot')].findIndex(d=>d.getAttribute('aria-current')==='step'),
    header: getComputedStyle(document.getElementById('site-header')).visibility,
    hint: getComputedStyle(document.getElementById('scroll-hint')).opacity,
    announce: document.getElementById('chapter-announcement').textContent
  })`));
  await closeTarget(t.id);
}

// ===== E4: skip-link focus (two-step evaluate) =====
{
  const t = await newTarget('about:blank');
  const c = await connect(t.webSocketDebuggerUrl);
  await c.send('Page.enable');
  await c.send('Page.navigate', { url: BASE });
  for (let i = 0; i < 80; i++) { const ok = await ev(c, `location.href.startsWith(${JSON.stringify(BASE)}) && document.readyState === 'complete'`); if (ok === true) break; await sleep(100); }
  await sleep(600);
  log('E4-focus-step1', await ev(c, `(()=>{const s=document.querySelector('.skip-link'); s.focus(); return JSON.stringify({active:document.activeElement.className, isFocus:s.matches(':focus')});})()`));
  await sleep(300);
  log('E4-focus-step2', await ev(c, `(()=>{const s=document.querySelector('.skip-link'); const cs=getComputedStyle(s); const r=s.getBoundingClientRect(); return JSON.stringify({active:document.activeElement.className, isFocus:s.matches(':focus'), transform:cs.transform, top:r.top, visible:r.bottom>0 && r.top < window.innerHeight});})()`));
  await closeTarget(t.id);
}

chrome.kill();
process.exit(0);
