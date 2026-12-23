// Independent audit harness v2 — read-only against the repo via local HTTP.
// Fixes v1: clock injected BEFORE app code, frozen-clock TZ comparison, immediate
// AT sampling, scroll-behavior disabled, style diagnostics.
import { spawn } from 'node:child_process';
import { writeFile, mkdir } from 'node:fs/promises';

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 9334;
const BASE = 'http://127.0.0.1:8099/index.html';
const OUT = 'C:\\Users\\AFTER WORK\\AppData\\Local\\Temp\\opencode\\shots';
const sleep = ms => new Promise(r => setTimeout(r, ms));
await mkdir(OUT, { recursive: true });

const profile = 'C:\\Users\\AFTER WORK\\AppData\\Local\\Temp\\opencode\\chrome-audit-profile2';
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
  return await (await fetch(`http://127.0.0.1:${PORT}/json/new?${encodeURIComponent(url)}`, { method: 'PUT' })).json();
}
async function closeTarget(id) { try { await fetch(`http://127.0.0.1:${PORT}/json/close/${id}`); } catch {} }
async function ev(c, expression) {
  const r = await c.send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  if (r.exceptionDetails) return 'ERR:' + (r.exceptionDetails.exception?.description || r.exceptionDetails.text);
  return r.result.value;
}

// Clock mock injected BEFORE app.js. Optional initial ISO places the clock at page load.
function mockSource(initialIso = null, freezeIso = null) {
  return `(() => {
    const R = Date;
    window.__clockOffset = ${initialIso ? `R.parse(${JSON.stringify(initialIso)}) - R.now()` : '0'};
    window.__freeze = ${freezeIso ? JSON.stringify(freezeIso) : 'null'};
    const current = () => window.__freeze ? R.parse(window.__freeze) : R.now() + window.__clockOffset;
    const ND = function (...a) { return a.length ? new R(...a) : new R(current()); };
    ND.now = current; ND.UTC = R.UTC; ND.parse = R.parse; ND.prototype = R.prototype;
    window.Date = ND;
    window.__setClock = iso => { window.__freeze = null; window.__clockOffset = R.parse(iso) - R.now(); };
    window.__freezeAt = iso => { window.__freeze = iso; };
  })();`;
}

async function openPage({ initialIso = null, freezeIso = null } = {}) {
  const t = await newTarget('about:blank');
  const c = await connect(t.webSocketDebuggerUrl);
  await c.send('Page.enable');
  if (initialIso || freezeIso) {
    await c.send('Page.addScriptToEvaluateOnNewDocument', { source: mockSource(initialIso, freezeIso) });
  }
  await c.send('Page.navigate', { url: BASE });
  for (let i = 0; i < 80; i++) {
    const ok = await ev(c, `location.href.startsWith(${JSON.stringify(BASE)}) && document.readyState === 'complete'`);
    if (ok === true) break;
    await sleep(100);
  }
  await sleep(700);
  return { t, c };
}
async function snap(c) {
  return await ev(c, `JSON.stringify({
    state: document.documentElement.dataset.countdownState || null,
    d: document.getElementById('days').textContent, h: document.getElementById('hours').textContent,
    m: document.getElementById('minutes').textContent, s: document.getElementById('seconds').textContent,
    note: document.getElementById('countdown-note').textContent,
    aria: document.getElementById('countdown').getAttribute('aria-label')
  })`);
}
const log = (id, v) => console.log(id, '=>', typeof v === 'string' ? v : JSON.stringify(v));

// ===== D1: real clock, BEFORE, cover-title applied, style diagnostics =====
{
  const { t, c } = await openPage();
  log('D1-state', await snap(c));
  log('D1-cover-title', await ev(c, `JSON.stringify((()=>{const el=document.getElementById('cover-title');const s=getComputedStyle(el);return {cls:el.className,ff:s.fontFamily,fw:s.fontWeight,ls:s.letterSpacing,lh:s.lineHeight,mb:s.marginBottom,fs:s.fontSize};})())`));
  log('D1-style-diagnostics', await ev(c, `JSON.stringify({
    sheets: document.styleSheets.length,
    href: [...document.querySelectorAll('link[rel=stylesheet]')].map(l=>l.href),
    sheetOk: (()=>{try{return document.styleSheets[0].cssRules.length}catch(e){return 'ERR '+e.message}})(),
    hasCoverRule: (()=>{try{return [...document.styleSheets[0].cssRules].some(r=>r.selectorText&&r.selectorText.includes('.cover-title'))}catch(e){return 'ERR'}})(),
    jsState: typeof window.setCountdown
  })`));
  await c.send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await sleep(400);
  let shot = await c.send('Page.captureScreenshot', { format: 'png' });
  await writeFile(`${OUT}\\scene1-desktop.png`, Buffer.from(shot.data, 'base64'));
  log('D1-overflow', await ev(c, `JSON.stringify({sw:document.documentElement.scrollWidth,iw:window.innerWidth})`));
  await closeTarget(t.id);
}

// ===== D2: scene 4 selector + centre + screenshot, with style diagnostics =====
{
  let shot;
  const { t, c } = await openPage();
  await c.send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await c.send('Page.navigate', { url: BASE + '?p=1&screenshot=1' });
  for (let i = 0; i < 60; i++) {
    const ok = await ev(c, `location.href.includes('p=1') && document.readyState === 'complete'`);
    if (ok === true) break;
    await sleep(100);
  }
  await sleep(1200);
  log('D2-style-diagnostics', await ev(c, `JSON.stringify({
    sheets: document.styleSheets.length,
    sheetOk: (()=>{try{return document.styleSheets[0].cssRules.length}catch(e){return 'ERR '+e.message}})(),
    hasFinaleRule: (()=>{try{return [...document.styleSheets[0].cssRules].some(r=>r.selectorText&&r.selectorText.includes('.copy-finale'))}catch(e){return 'ERR'}})()
  })`));
  log('D2-finale', await ev(c, `JSON.stringify((()=>{
    const copy=document.querySelector('.copy-finale');
    const p=copy.querySelector('p:not(.eyebrow)');
    const eyebrow=copy.querySelector('p.eyebrow');
    const sp=getComputedStyle(p), se=getComputedStyle(eyebrow), sc=getComputedStyle(copy);
    const cr=copy.getBoundingClientRect(), pr=p.getBoundingClientRect();
    const btn=copy.querySelector('.text-link').getBoundingClientRect();
    return {copyTextAlign:sc.textAlign, copyWidth:cr.width, copyCenter:Math.round(cr.left+cr.width/2),
      pMaxWidth:sp.maxWidth, pML:sp.marginLeft, pMR:sp.marginRight, pWidth:Math.round(pr.width),
      pCenter:Math.round(pr.left+pr.width/2), pCentered: Math.abs((pr.left+pr.width/2)-(cr.left+cr.width/2))<2,
      eyebrowML:se.marginLeft, eyebrowCenter:Math.round(eyebrow.getBoundingClientRect().left+eyebrow.getBoundingClientRect().width/2),
      btnCenterDelta:Math.round(Math.abs((btn.left+btn.right)/2-(cr.left+cr.width/2))),
      vpCenter: Math.round(window.innerWidth/2)};
  })())`));
  log('D2-scene4', await ev(c, `JSON.stringify({opacity:getComputedStyle(document.querySelector('[data-scene="3"]')).opacity, ariaHidden:document.querySelector('[data-scene="3"]').getAttribute('aria-hidden'), state:document.documentElement.dataset.countdownState})`));
  shot = await c.send('Page.captureScreenshot', { format: 'png' });
  await writeFile(`${OUT}\\scene4-desktop.png`, Buffer.from(shot.data, 'base64'));
  log('D2-overflow', await ev(c, `JSON.stringify({sw:document.documentElement.scrollWidth,iw:window.innerWidth})`));
  await closeTarget(t.id);
}

// ===== D3: TRUE late opening (clock already past midnight when app.js first runs) =====
for (const iso of ['2027-01-01T00:00:00.000Z', '2027-01-01T00:00:30.000Z', '2027-01-01T00:05:00.000Z']) {
  const { t, c } = await openPage({ initialIso: iso });
  log('D3-late-open-' + iso.slice(11), await snap(c));
  await closeTarget(t.id);
}

// ===== D4: continuous crossing 31/12 -> 01/01, high-frequency sampling =====
{
  const { t, c } = await openPage({ initialIso: '2026-12-31T23:59:57.000Z' });
  const seq = [];
  for (let i = 0; i < 45; i++) {
    seq.push(await ev(c, `document.documentElement.dataset.countdownState + '|' + document.getElementById('seconds').textContent`));
    await sleep(150);
  }
  const transitions = seq.filter((v, i) => i === 0 || v !== seq[i - 1]);
  log('D4-crossing-transitions', transitions);
  log('D4-crossing-note', await ev(c, `document.getElementById('countdown-note').textContent`));
  await closeTarget(t.id);
}

// ===== D5: after celebration window => BEFORE toward next year =====
{
  const { t, c } = await openPage({ initialIso: '2027-01-01T00:01:01.000Z' });
  log('D5-after-window', await snap(c));
  await closeTarget(t.id);
}

// ===== D6: timezone independence with FROZEN clock =====
{
  const out = {};
  for (const tz of ['UTC', 'Asia/Tokyo', 'America/New_York', 'Europe/Paris', 'Africa/Abidjan']) {
    const { t, c } = await openPage({ freezeIso: '2026-12-22T18:45:33.000Z' });
    await c.send('Emulation.setTimezoneOverride', { timezoneId: tz });
    await sleep(1300);
    out[tz] = await snap(c);
    await closeTarget(t.id);
  }
  const vals = Object.values(out);
  log('D6-timezone-equal', 'ALL_EQUAL=' + vals.every(v => v === vals[0]) + ' ' + JSON.stringify(out));
}

// ===== D7: tab suspended across midnight, resumes 30s later (AT on resume?) =====
{
  const { t, c } = await openPage({ initialIso: '2026-12-31T23:59:58.000Z' });
  await sleep(1300);
  const before = await snap(c);
  await ev(c, `window.__setClock('2027-01-01T00:00:30.000Z')`);
  const seq = [];
  for (let i = 0; i < 10; i++) {
    seq.push(await ev(c, `document.documentElement.dataset.countdownState + '|' + document.getElementById('seconds').textContent`));
    await sleep(120);
  }
  log('D7-suspend-resume', JSON.stringify({ before, seq }));
  await closeTarget(t.id);
}

// ===== D8: resumed long after celebration window =====
{
  const { t, c } = await openPage({ initialIso: '2026-12-31T23:59:58.000Z' });
  await sleep(1300);
  await ev(c, `window.__setClock('2027-01-01T09:00:00.000Z')`);
  await sleep(1300);
  log('D8-late-resume', await snap(c));
  await closeTarget(t.id);
}

// ===== D9: mobile visual + overflow, all chapters (override AFTER load) =====
for (const [name, q] of [['scene1-mobile', ''], ['scene4-mobile', '?p=1&screenshot=1']]) {
  const { t, c } = await openPage();
  await c.send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true, screenWidth: 390, screenHeight: 844 });
  if (q) {
    await c.send('Page.navigate', { url: BASE + q });
    await sleep(1800);
  } else await sleep(700);
  log('D9-' + name + '-viewport', await ev(c, `JSON.stringify({iw:window.innerWidth,ih:window.innerHeight,sw:document.documentElement.scrollWidth})`));
  log('D9-' + name + '-overflow', await ev(c, `JSON.stringify((()=>{
    const bad=[...document.querySelectorAll('.scene-copy,.countdown,.cover-title,.cover-words,.text-link,.chapter-nav,.site-header')]
      .map(e=>({sel:e.className.toString().slice(0,30),r:Math.round(e.getBoundingClientRect().right),l:Math.round(e.getBoundingClientRect().left)}))
      .filter(x=>x.r>window.innerWidth+1||x.l<-1);
    return {bad, sw:document.documentElement.scrollWidth, iw:window.innerWidth};
  })())`));
  const shot = await c.send('Page.captureScreenshot', { format: 'png' });
  await writeFile(`${OUT}\\${name}.png`, Buffer.from(shot.data, 'base64'));
  await closeTarget(t.id);
}

// ===== D10: navigation to end with smooth scroll disabled =====
{
  const { t, c } = await openPage();
  await ev(c, `document.documentElement.style.scrollBehavior='auto'; window.scrollTo(0, document.documentElement.scrollHeight); 'ok'`);
  await sleep(1200);
  log('D10-nav-end', await ev(c, `JSON.stringify({
    scrollY: Math.round(window.scrollY),
    ariaHidden: [...document.querySelectorAll('.scene')].map(s=>s.getAttribute('aria-hidden')),
    inert: [...document.querySelectorAll('.scene')].map(s=>s.inert),
    currentDot: [...document.querySelectorAll('.chapter-dot')].findIndex(d=>d.getAttribute('aria-current')==='step'),
    announce: document.getElementById('chapter-announcement').textContent,
    headerVisible: getComputedStyle(document.getElementById('site-header')).visibility,
    fill: document.getElementById('progress-fill').style.width,
    finaleCopyOpacity: document.querySelector('[data-scene="3"] .scene-copy').style.opacity
  })`));
  // back to chapter 1
  await ev(c, `window.scrollTo(0,0); 'ok'`);
  await sleep(1200);
  log('D10-nav-home', await ev(c, `JSON.stringify({
    currentDot: [...document.querySelectorAll('.chapter-dot')].findIndex(d=>d.getAttribute('aria-current')==='step'),
    headerVisible: getComputedStyle(document.getElementById('site-header')).visibility,
    hintOpacity: getComputedStyle(document.getElementById('scroll-hint')).opacity
  })`));
  await closeTarget(t.id);
}

// ===== D11: keyboard focus / skip link quick check =====
{
  const { t, c } = await openPage();
  log('D11-focus', await ev(c, `JSON.stringify((()=>{
    const skip=document.querySelector('.skip-link');
    skip.focus();
    const s=getComputedStyle(skip);
    return {active:document.activeElement.className, transform:s.transform, top:s.top};
  })())`));
  await closeTarget(t.id);
}

console.log('SHOTS:', OUT);
chrome.kill();
process.exit(0);
