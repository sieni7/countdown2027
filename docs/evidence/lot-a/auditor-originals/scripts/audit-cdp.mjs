// Independent audit harness — read-only against C:\countdown2k27 (file:// URLs only).
// Runs real headless Chrome via CDP. No repository file is touched.
import { spawn } from 'node:child_process';
import { writeFile, mkdir } from 'node:fs/promises';

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 9333;
const BASE = 'http://127.0.0.1:8099/index.html';
const OUT = 'C:\\Users\\AFTER WORK\\AppData\\Local\\Temp\\opencode\\shots';
const sleep = ms => new Promise(r => setTimeout(r, ms));

await mkdir(OUT, { recursive: true });

const profile = 'C:\\Users\\AFTER WORK\\AppData\\Local\\Temp\\opencode\\chrome-audit-profile';
const chrome = spawn(CHROME, [
  '--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`,
  '--no-first-run', '--no-default-browser-check', '--disable-gpu', '--window-size=1440,900',
  '--force-device-scale-factor=1', 'about:blank'
], { stdio: 'ignore' });

let version;
for (let i = 0; i < 50; i++) {
  try { version = await (await fetch(`http://127.0.0.1:${PORT}/json/version`)).json(); break; }
  catch { await sleep(200); }
}
if (!version) { console.log('FAIL: chrome did not start'); chrome.kill(); process.exit(1); }
console.log('UA:', version.Browser);

function connect(wsUrl) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(wsUrl);
    const pending = new Map(); let id = 0;
    ws.addEventListener('message', ev => {
      const m = JSON.parse(ev.data);
      if (m.id && pending.has(m.id)) {
        const { res, rej } = pending.get(m.id); pending.delete(m.id);
        m.error ? rej(new Error(JSON.stringify(m.error))) : res(m.result);
      }
    });
    ws.addEventListener('open', () => resolve({
      send: (method, params = {}) => new Promise((res, rej) => {
        const i = ++id; pending.set(i, { res, rej });
        ws.send(JSON.stringify({ id: i, method, params }));
      }),
      close: () => ws.close()
    }));
    ws.addEventListener('error', reject);
  });
}

async function newTarget(url = 'about:blank') {
  const r = await fetch(`http://127.0.0.1:${PORT}/json/new?${encodeURIComponent(url)}`, { method: 'PUT' });
  return await r.json();
}
async function closeTarget(id) {
  try { await fetch(`http://127.0.0.1:${PORT}/json/close/${id}`); } catch {}
}

function mockSource() {
  // Injected before app code. Reads window.__clockOffset on every construction,
  // so the audit can move the clock (including simulating a suspended tab).
  return `(() => {
    const R = Date;
    const base = R.now();
    window.__clockOffset = window.__clockOffset || 0;
    const ND = function (...a) { return a.length ? new R(...a) : new R(R.now() + window.__clockOffset); };
    ND.now = () => R.now() + window.__clockOffset;
    ND.UTC = R.UTC; ND.parse = R.parse; ND.prototype = R.prototype;
    window.Date = ND;
    window.__setClock = iso => { window.__clockOffset = R.parse(iso) - R.now(); };
  })();`;
}

async function openPage({ mock = false } = {}) {
  const t = await newTarget('about:blank');
  const c = await connect(t.webSocketDebuggerUrl);
  await c.send('Page.enable');
  if (mock) await c.send('Page.addScriptToEvaluateOnNewDocument', { source: mockSource() });
  await c.send('Page.navigate', { url: BASE });
  for (let i = 0; i < 80; i++) {
    const st = await ev(c, `location.href.startsWith(${JSON.stringify(BASE)}) && document.readyState === 'complete'`);
    if (st === true) break;
    await sleep(100);
  }
  await sleep(600);
  return { t, c };
}
async function ev(c, expression) {
  const r = await c.send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  if (r.exceptionDetails) return 'ERR:' + (r.exceptionDetails.exception?.description || r.exceptionDetails.text);
  return r.result.value;
}
async function snapshot(c) {
  return await ev(c, `JSON.stringify({
    state: document.documentElement.dataset.countdownState || null,
    days: document.getElementById('days').textContent,
    hours: document.getElementById('hours').textContent,
    minutes: document.getElementById('minutes').textContent,
    seconds: document.getElementById('seconds').textContent,
    note: document.getElementById('countdown-note').textContent,
    aria: document.getElementById('countdown').getAttribute('aria-label')
  })`);
}

const results = [];
const log = (id, value) => { results.push({ id, value }); console.log(id, '=>', typeof value === 'string' ? value : JSON.stringify(value)); };

// ---------- C1: real clock, BEFORE state, cover-title computed styles ----------
{
  const { t, c } = await openPage();
  log('C1-real-clock-state', await snapshot(c));
  log('C1-cover-title-style', await ev(c, `JSON.stringify((()=>{const el=document.getElementById('cover-title');const s=getComputedStyle(el);return {cls:el.className,fontFamily:s.fontFamily,fontWeight:s.fontWeight,letterSpacing:s.letterSpacing,lineHeight:s.lineHeight,marginBottom:s.marginBottom,fontSize:s.fontSize};})())`));
  log('C1-cover-words-style', await ev(c, `JSON.stringify((()=>{const s=getComputedStyle(document.querySelector('.cover-words'));return {display:s.display,fontSize:s.fontSize,whiteSpace:s.whiteSpace};})())`));
  await c.send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await sleep(300);
  const shot = await c.send('Page.captureScreenshot', { format: 'png' });
  await writeFile(`${OUT}\\scene1-desktop.png`, Buffer.from(shot.data, 'base64'));
  log('C1-overflow-desktop', await ev(c, `JSON.stringify({sw:document.documentElement.scrollWidth,iw:window.innerWidth})`));
  await closeTarget(t.id);
}

// ---------- C2: finale selector behaviour + scene 4 screenshot (desktop) ----------
{
  const { t, c } = await openPage();
  await c.send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await c.send('Page.navigate', { url: BASE + '?p=1&screenshot=1' });
  await sleep(1500);
  log('C2-finale-styles', await ev(c, `JSON.stringify((()=>{
    const copy=document.querySelector('.copy-finale');
    const p=copy.querySelector('p:not(.eyebrow)');
    const eyebrow=copy.querySelector('p.eyebrow');
    const sp=getComputedStyle(p), se=getComputedStyle(eyebrow), sc=getComputedStyle(copy);
    return {copyTextAlign:sc.textAlign, copyWidth:copy.getBoundingClientRect().width,
      pMaxWidth:sp.maxWidth, pMarginLeft:sp.marginLeft, pMarginRight:sp.marginRight,
      pWidth:p.getBoundingClientRect().width, pLeft:p.getBoundingClientRect().left,
      eyebrowMarginLeft:se.marginLeft, eyebrowMarginRight:se.marginRight,
      btnCentered:(()=>{const b=copy.querySelector('.text-link');const r=b.getBoundingClientRect(),cr=copy.getBoundingClientRect();return Math.abs((r.left+r.right)/2-(cr.left+cr.right)/2);})()};
  })())`));
  log('C2-scene4-visible', await ev(c, `JSON.stringify({h:document.querySelector('.copy-finale h2').textContent.trim(),opacity:getComputedStyle(document.querySelector('[data-scene="3"]')).opacity,ariaHidden:document.querySelector('[data-scene="3"]').getAttribute('aria-hidden'),state:document.documentElement.dataset.countdownState})`));
  const shot = await c.send('Page.captureScreenshot', { format: 'png' });
  await writeFile(`${OUT}\\scene4-desktop.png`, Buffer.from(shot.data, 'base64'));
  await closeTarget(t.id);
}

// ---------- C3: late opening inside celebration window => AFTER, no AT ----------
for (const iso of ['2027-01-01T00:00:00.000Z', '2027-01-01T00:00:30.000Z']) {
  const { t, c } = await openPage({ mock: true });
  await ev(c, `window.__setClock('${iso}')`);
  await sleep(1300);
  log('C3-late-open-' + iso, await snapshot(c));
  await closeTarget(t.id);
}

// ---------- C4: continuous crossing 31/12 -> 01/01 (AT observed once) ----------
{
  const { t, c } = await openPage({ mock: true });
  await ev(c, `window.__setClock('2026-12-31T23:59:57.000Z')`);
  const seq = [];
  for (let i = 0; i < 16; i++) {
    seq.push(await ev(c, `document.documentElement.dataset.countdownState + '|' + document.getElementById('seconds').textContent + '|' + document.getElementById('countdown-note').textContent.slice(0,28)`));
    await sleep(400);
  }
  log('C4-crossing-sequence', seq);
  await closeTarget(t.id);
}

// ---------- C5: after celebration window => BEFORE toward next year ----------
{
  const { t, c } = await openPage({ mock: true });
  await ev(c, `window.__setClock('2027-01-01T00:01:01.000Z')`);
  await sleep(1300);
  log('C5-after-window', await snapshot(c));
  await closeTarget(t.id);
}

// ---------- C6: timezone independence (same instant, different machine zones) ----------
{
  const out = {};
  for (const tz of ['UTC', 'Asia/Tokyo', 'America/New_York', 'Europe/Paris']) {
    const { t, c } = await openPage({ mock: true });
    await c.send('Emulation.setTimezoneOverride', { timezoneId: tz });
    await ev(c, `window.__setClock('2026-12-22T18:45:33.000Z')`);
    await sleep(1300);
    out[tz] = await snapshot(c);
    await closeTarget(t.id);
  }
  const vals = Object.values(out);
  log('C6-timezone-equal', JSON.stringify(out) + ' || ALL_EQUAL=' + vals.every(v => v === vals[0]));
}

// ---------- C7: suspended tab crossing midnight, resumed at 30s (AT on resume) ----------
{
  const { t, c } = await openPage({ mock: true });
  await ev(c, `window.__setClock('2026-12-31T23:59:58.000Z')`);
  await sleep(1200);
  const before = await snapshot(c);
  await ev(c, `window.__setClock('2027-01-01T00:00:30.000Z')`); // tab frozen across midnight
  await sleep(1400);
  const resumed = await snapshot(c);
  await sleep(1400);
  const later = await snapshot(c);
  log('C7-suspend-resume', JSON.stringify({ before, resumed, later }));
  await closeTarget(t.id);
}

// ---------- C8: suspended tab resumed long after celebration (greeting missed) ----------
{
  const { t, c } = await openPage({ mock: true });
  await ev(c, `window.__setClock('2026-12-31T23:59:58.000Z')`);
  await sleep(1200);
  await ev(c, `window.__setClock('2027-01-01T09:00:00.000Z')`);
  await sleep(1400);
  log('C8-late-resume', await snapshot(c));
  await closeTarget(t.id);
}

// ---------- C9: mobile visual + overflow (390x844) ----------
for (const [name, url] of [['scene1-mobile', BASE], ['scene4-mobile', BASE + '?p=1&screenshot=1']]) {
  const { t, c } = await openPage();
  await c.send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
  if (url !== BASE) { await c.send('Page.navigate', { url }); await sleep(1500); }
  else await sleep(600);
  log('C9-overflow-' + name, await ev(c, `JSON.stringify({sw:document.documentElement.scrollWidth,iw:window.innerWidth,sh:document.documentElement.scrollHeight})`));
  const shot = await c.send('Page.captureScreenshot', { format: 'png' });
  await writeFile(`${OUT}\\${name}.png`, Buffer.from(shot.data, 'base64'));
  await closeTarget(t.id);
}

// ---------- C10: regressions - navigation, aria/inert, reduced motion ----------
{
  const { t, c } = await openPage();
  await ev(c, `window.scrollTo(0, document.documentElement.scrollHeight)`);
  await sleep(900);
  log('C10-nav-end', await ev(c, `JSON.stringify({
    active: [...document.querySelectorAll('.scene')].map(s=>s.getAttribute('aria-hidden')),
    inert: [...document.querySelectorAll('.scene')].map(s=>s.inert),
    currentDot: [...document.querySelectorAll('.chapter-dot')].findIndex(d=>d.getAttribute('aria-current')==='step'),
    announce: document.getElementById('chapter-announcement').textContent,
    headerVisible: getComputedStyle(document.getElementById('site-header')).visibility,
    fill: document.getElementById('progress-fill').style.width
  })`));
  await closeTarget(t.id);
}

console.log('SHOTS:', OUT);
chrome.kill();
process.exit(0);
