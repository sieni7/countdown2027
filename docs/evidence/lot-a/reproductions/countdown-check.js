const fs = require('fs');
const vm = require('vm');
const path = require('path');

const appPath = process.argv[2];
const code = fs.readFileSync(appPath, 'utf8');

function makeClassList() {
  const s = new Set();
  return {
    add: (...c) => c.forEach(x => s.add(x)),
    remove: (...c) => c.forEach(x => s.delete(x)),
    toggle: (c, force) => { if (force === undefined) { s.has(c) ? s.delete(c) : s.add(c); } else if (force) s.add(c); else s.delete(c); },
    contains: c => s.has(c),
    _set: s,
  };
}
function el(id) {
  return {
    id, textContent: '', style: {}, dataset: {}, attributes: {}, classList: makeClassList(),
    setAttribute(k, v) { this.attributes[k] = String(v); },
    getAttribute(k) { return this.attributes[k]; },
    addEventListener() {}, removeAttribute(k) { delete this.attributes[k]; },
    querySelector(sel) { return this._children && this._children[sel]; },
  };
}
function scene() {
  const s = el('scene');
  s._children = { '.plane-far': el('far'), '.plane-mid': el('mid'), '.plane-near': el('near'), '.scene-copy': el('copy') };
  return s;
}
const scenes = [scene(), scene(), scene(), scene()];
const dots = [el('d0'), el('d1'), el('d2'), el('d3')];
const ids = {};
['stage','site-header','scroll-hint','progress-fill','chapter-announcement','days','hours','minutes','seconds','countdown-note','countdown'].forEach(id => ids[id] = el(id));
const documentElement = { dataset: {}, scrollHeight: 4000 };
const body = { classList: makeClassList() };
const listeners = {};
const fakeTime = { ms: Date.UTC(2026, 11, 31, 23, 59, 59) };
class FakeDate extends Date {
  constructor(...args) { if (args.length === 0) super(fakeTime.ms); else super(...args); }
  static now() { return fakeTime.ms; }
}
let intervalCb = null;
const sandbox = {
  Date: FakeDate,
  Intl,
  URLSearchParams,
  location: { search: '' },
  document: {
    documentElement,
    body,
    getElementById: id => ids[id],
    querySelectorAll: sel => sel === '.scene' ? scenes : sel === '.chapter-dot' ? dots : [],
  },
  window: {
    matchMedia: () => ({ matches: false, addEventListener() {} }),
    addEventListener: (t, cb) => { listeners[t] = cb; },
    innerWidth: 1440, innerHeight: 900, scrollY: 0,
    scrollTo() {},
    setInterval: cb => { intervalCb = cb; return 1; },
    requestAnimationFrame: cb => { cb(); return 1; },
  },
  requestAnimationFrame: cb => { cb(); return 1; },
  fetch: undefined,
};
sandbox.window.document = sandbox.document;
vm.createContext(sandbox);
vm.runInContext(code, sandbox, { filename: 'app.js' });

function snap(label) {
  console.log(JSON.stringify({
    tz: process.env.TZ || '(default)',
    label,
    iso: new Date(fakeTime.ms).toISOString(),
    state: documentElement.dataset.countdownState,
    days: ids.days.textContent, hours: ids.hours.textContent,
    minutes: ids.minutes.textContent, seconds: ids.seconds.textContent,
    note: ids['countdown-note'].textContent,
    aria: ids.countdown.getAttribute('aria-label'),
  }));
}
snap('initial 2026-12-31T23:59:59Z');
const times = [
  ['2026-12-31T23:59:59Z', 'BEFORE'],
  ['2027-01-01T00:00:00Z', 'AT'],
  ['2027-01-01T00:00:01Z', 'AFTER 1s elapsed'],
  ['2027-01-01T00:00:59Z', 'AFTER 59s elapsed'],
  ['2027-01-01T00:01:00Z', 'back to BEFORE toward 2028'],
  ['2027-01-01T00:01:01Z', 'BEFORE toward 2028'],
];
for (const [iso, label] of times) {
  fakeTime.ms = Date.parse(iso);
  intervalCb();
  snap(label);
}
