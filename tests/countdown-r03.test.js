'use strict';

// Horloge simulée uniquement : ces tests ne constituent pas une confirmation
// en conditions réelles du 1er janvier 2027.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const APP_PATH = path.join(__dirname, '..', 'app.js');
const APP_CODE = fs.readFileSync(APP_PATH, 'utf8');
const TARGET_MS = Date.UTC(2027, 0, 1, 0, 0, 0, 0);
const CELEBRATION_MS = 60 * 1000;
const at = offsetMs => TARGET_MS + offsetMs;

function makeClassList() {
  const classes = new Set();
  return {
    add: (...names) => names.forEach(name => classes.add(name)),
    remove: (...names) => names.forEach(name => classes.delete(name)),
    toggle: (name, force) => {
      if (force === undefined) {
        if (classes.has(name)) classes.delete(name);
        else classes.add(name);
      } else if (force) classes.add(name);
      else classes.delete(name);
    },
    contains: name => classes.has(name),
  };
}

function makeElement(id) {
  return {
    id,
    textContent: '',
    style: {},
    dataset: {},
    attributes: {},
    classList: makeClassList(),
    setAttribute(name, value) { this.attributes[name] = String(value); },
    getAttribute(name) { return this.attributes[name]; },
    removeAttribute(name) { delete this.attributes[name]; },
    addEventListener() {},
    querySelector(selector) { return this._children && this._children[selector]; },
    querySelectorAll() { return []; },
  };
}

function makeScene() {
  const scene = makeElement('scene');
  scene._children = {
    '.plane-far': makeElement('far'),
    '.plane-mid': makeElement('mid'),
    '.plane-near': makeElement('near'),
    '.scene-copy': makeElement('copy'),
  };
  return scene;
}

// Charge app.js dans un DOM minimal avec une horloge simulée contrôlable.
// Le temps ne s'écoule que lorsque le test appelle advanceTo().
function loadApp(startMs) {
  let nowMs = startMs;
  class FakeDate extends Date {
    constructor(...args) {
      if (args.length === 0) super(nowMs);
      else super(...args);
    }
    static now() { return nowMs; }
  }

  const scenes = [makeScene(), makeScene(), makeScene(), makeScene()];
  const dots = [makeElement('dot0'), makeElement('dot1'), makeElement('dot2'), makeElement('dot3')];
  const elements = {};
  [
    'stage', 'site-header', 'scroll-hint', 'progress-fill', 'chapter-announcement',
    'days', 'hours', 'minutes', 'seconds', 'countdown-note', 'countdown',
  ].forEach(id => { elements[id] = makeElement(id); });

  const documentElement = { dataset: {}, scrollHeight: 4000 };
  const body = { classList: makeClassList() };
  let intervalCallback = null;

  const sandbox = {
    Date: FakeDate,
    Intl,
    URLSearchParams,
    location: { search: '' },
    document: {
      documentElement,
      body,
      getElementById: id => elements[id],
      querySelectorAll: selector => {
        if (selector === '.scene') return scenes;
        if (selector === '.chapter-dot') return dots;
        return [];
      },
    },
    window: {
      matchMedia: () => ({ matches: false, addEventListener() {} }),
      addEventListener() {},
      innerWidth: 1440,
      innerHeight: 900,
      scrollY: 0,
      scrollTo() {},
      setInterval: callback => { intervalCallback = callback; return 1; },
      requestAnimationFrame: callback => { callback(); return 1; },
    },
    requestAnimationFrame: callback => { callback(); return 1; },
  };
  sandbox.window.document = sandbox.document;

  vm.createContext(sandbox);
  vm.runInContext(APP_CODE, sandbox, { filename: 'app.js' });

  function snapshot() {
    return {
      state: documentElement.dataset.countdownState,
      days: elements.days.textContent,
      hours: elements.hours.textContent,
      minutes: elements.minutes.textContent,
      seconds: elements.seconds.textContent,
      note: elements['countdown-note'].textContent,
      aria: elements.countdown.getAttribute('aria-label'),
    };
  }

  function advanceTo(ms) {
    nowMs = ms;
    assert.equal(typeof intervalCallback, 'function', 'setInterval doit enregistrer le tick du compte à rebours');
    intervalCallback();
    return snapshot();
  }

  return { snapshot, advanceTo };
}

test('juste avant la cible : état BEFORE', () => {
  const app = loadApp(at(-60000));
  const result = app.advanceTo(at(-1));
  assert.equal(result.state, 'BEFORE');
  assert.equal(result.seconds, '00');
  assert.match(result.note, /Jusqu’au 1er janvier 2027/);
});

test('exactement à la cible : état AT', () => {
  const app = loadApp(at(-60000));
  const result = app.advanceTo(at(0));
  assert.equal(result.state, 'AT');
  assert.match(result.note, /2027 est là/);
});

test('immédiatement après la cible : maintien de AT', () => {
  const app = loadApp(at(-60000));
  app.advanceTo(at(0));
  assert.equal(app.advanceTo(at(1)).state, 'AT');
  assert.equal(app.advanceTo(at(1000)).state, 'AT');
});

test('à 59 secondes : maintien de AT', () => {
  const app = loadApp(at(-60000));
  app.advanceTo(at(0));
  assert.equal(app.advanceTo(at(59000)).state, 'AT');
  assert.equal(app.advanceTo(at(CELEBRATION_MS - 1)).state, 'AT');
});

test('à 60 secondes : passage à AFTER', () => {
  const app = loadApp(at(-60000));
  app.advanceTo(at(0));
  assert.equal(app.advanceTo(at(CELEBRATION_MS)).state, 'AFTER');
});

test('juste après 60 secondes : maintien de AFTER', () => {
  const app = loadApp(at(-60000));
  app.advanceTo(at(0));
  app.advanceTo(at(CELEBRATION_MS));
  const result = app.advanceTo(at(CELEBRATION_MS + 1));
  assert.equal(result.state, 'AFTER');
  assert.match(result.note, /2027 est là/);
});

test('ouverture avant la cible : BEFORE puis AT à la cible', () => {
  const app = loadApp(at(-3600000));
  assert.equal(app.snapshot().state, 'BEFORE');
  assert.equal(app.advanceTo(at(-1)).state, 'BEFORE');
  assert.equal(app.advanceTo(at(0)).state, 'AT');
  assert.equal(app.advanceTo(at(CELEBRATION_MS)).state, 'AFTER');
});

test('ouverture exactement à la cible : état AT sans attente d’un tick ultérieur', () => {
  const app = loadApp(at(0));
  assert.equal(app.snapshot().state, 'AT');
  assert.equal(app.advanceTo(at(1)).state, 'AT');
});

test('ouverture tardive pendant les 60 secondes : jamais AT', () => {
  const app = loadApp(at(30000));
  assert.equal(app.snapshot().state, 'AFTER');
  assert.equal(app.advanceTo(at(30001)).state, 'AFTER');
  assert.equal(app.advanceTo(at(45000)).state, 'AFTER');
  assert.equal(app.advanceTo(at(CELEBRATION_MS - 1)).state, 'AFTER');
});

test('ouverture tardive après expiration : AFTER et non retour à BEFORE', () => {
  const app = loadApp(at(CELEBRATION_MS + 1000));
  assert.equal(app.snapshot().state, 'AFTER');
  assert.equal(app.advanceTo(at(CELEBRATION_MS + 2 * 60000)).state, 'AFTER');
});

test('reprise d’onglet suspendu avant expiration : AT selon l’instant réel', () => {
  const app = loadApp(at(-60000));
  assert.equal(app.snapshot().state, 'BEFORE');
  // Aucun tick pendant la cible : reprise directement à 30 s.
  assert.equal(app.advanceTo(at(30000)).state, 'AT');
  assert.equal(app.advanceTo(at(59000)).state, 'AT');
  assert.equal(app.advanceTo(at(CELEBRATION_MS)).state, 'AFTER');
});

test('reprise après expiration : AFTER sans AT rétroactif', () => {
  const app = loadApp(at(-60000));
  assert.equal(app.snapshot().state, 'BEFORE');
  // Aucun tick dans la fenêtre : reprise après 60 s.
  assert.equal(app.advanceTo(at(CELEBRATION_MS + 1)).state, 'AFTER');
  assert.equal(app.advanceTo(at(CELEBRATION_MS + 60000)).state, 'AFTER');
});

test('la décision dépend de l’instant réel, pas du nombre de ticks', () => {
  const jump = loadApp(at(-1000));
  assert.equal(jump.advanceTo(at(1000)).state, 'AT');
  assert.equal(jump.advanceTo(at(CELEBRATION_MS)).state, 'AFTER');

  const denseTicks = loadApp(at(-1000));
  for (let offset = 0; offset <= CELEBRATION_MS; offset += 250) {
    denseTicks.advanceTo(at(offset));
  }
  assert.equal(denseTicks.snapshot().state, 'AFTER');

  const at59s = loadApp(at(-1000));
  for (let offset = 0; offset <= 59000; offset += 250) {
    at59s.advanceTo(at(offset));
  }
  assert.equal(at59s.snapshot().state, 'AT');
});

test('AFTER reste durable pour l’événement concerné', () => {
  const app = loadApp(at(-1000));
  app.advanceTo(at(CELEBRATION_MS));
  assert.equal(app.advanceTo(at(24 * 3600 * 1000)).state, 'AFTER');
  assert.equal(app.advanceTo(Date.UTC(2027, 11, 31, 23, 59, 59)).state, 'AFTER');
});

test('compteur non négatif et mention du fuseau de référence conservée', () => {
  const app = loadApp(at(-60000));
  for (const offset of [-1, 0, CELEBRATION_MS, CELEBRATION_MS + 60000]) {
    const result = app.advanceTo(at(offset));
    for (const value of [result.days, result.hours, result.minutes, result.seconds]) {
      assert.match(value, /^\d+$/);
    }
    assert.match(result.note, /Africa\/Abidjan/);
    assert.match(result.aria, /Africa\/Abidjan|Bonne année 2027/);
  }
});
