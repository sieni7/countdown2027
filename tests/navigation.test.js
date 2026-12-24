'use strict';

// Vérifications de navigation accessible, d’accès direct par URL et de réduction du mouvement.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(ROOT, 'styles.css'), 'utf8');
const appJs = fs.readFileSync(path.join(ROOT, 'app.js'), 'utf8');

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

function makeElement(id, tagName = 'DIV') {
  return {
    id,
    tagName,
    textContent: '',
    style: {},
    dataset: {},
    attributes: {},
    inert: false,
    classList: makeClassList(),
    setAttribute(name, value) { this.attributes[name] = String(value); },
    getAttribute(name) { return this.attributes[name]; },
    hasAttribute(name) { return name in this.attributes; },
    removeAttribute(name) { delete this.attributes[name]; },
    addEventListener() {},
    querySelector(selector) { return this._children && this._children[selector]; },
    querySelectorAll() { return []; },
  };
}

function makeScene(index) {
  const scene = makeElement(`chapitre-${index + 1}`, 'SECTION');
  scene._children = {
    '.plane-far': makeElement('far'),
    '.plane-mid': makeElement('mid'),
    '.plane-near': makeElement('near'),
    '.scene-copy': makeElement('copy'),
  };
  return scene;
}

function loadApp({ search = '?reducedMotion=1', hash = '' } = {}) {
  const listeners = {};
  const controls = [0, 1, 2, 3].map(index => {
    const control = makeElement(`link-${index}`, 'A');
    control.dataset.to = String(index);
    control.href = `#chapitre-${index + 1}`;
    control.addEventListener = (type, callback) => { if (type === 'click') control._click = callback; };
    return control;
  });
  const scenes = [0, 1, 2, 3].map(makeScene);
  const dots = [0, 1, 2, 3].map(makeElement);
  const elements = {};
  [
    'stage', 'site-header', 'scroll-hint', 'progress-fill', 'chapter-announcement',
    'days', 'hours', 'minutes', 'seconds', 'countdown-note', 'countdown',
  ].forEach(id => { elements[id] = makeElement(id); });

  const documentElement = { dataset: {}, scrollHeight: 4000 };
  const location = { search, hash };
  const historyCalls = [];
  const scrollCalls = [];
  const window = {
    matchMedia: () => ({ matches: false, addEventListener() {} }),
    addEventListener(type, callback) { (listeners[type] ||= []).push(callback); },
    innerWidth: 1440,
    innerHeight: 900,
    scrollY: 0,
    scrollTo(arg) {
      scrollCalls.push(arg);
      const top = typeof arg === 'object' ? Number(arg.top) : Number(arguments[1]);
      if (Number.isFinite(top)) this.scrollY = Math.max(0, top);
    },
    setInterval: () => 1,
    requestAnimationFrame: callback => { callback(); return 1; },
    history: {
      replaceState(_state, _title, url) {
        historyCalls.push(url);
        if (typeof url === 'string' && url.startsWith('#')) location.hash = url;
      },
    },
  };
  const sandbox = {
    Date,
    Intl,
    URLSearchParams,
    location,
    document: {
      documentElement,
      body: { classList: makeClassList() },
      getElementById: id => elements[id],
      querySelectorAll: selector => {
        if (selector === '.scene') return scenes;
        if (selector === '.chapter-dot') return dots;
        if (selector === '[data-to]') return controls;
        return [];
      },
    },
    window,
    requestAnimationFrame: window.requestAnimationFrame,
  };
  window.document = sandbox.document;
  vm.createContext(sandbox);
  vm.runInContext(appJs, sandbox, { filename: 'app.js' });

  function fire(type, event = {}) {
    for (const callback of listeners[type] || []) callback(event);
  }

  function scrollToY(y) {
    window.scrollY = y;
    fire('scroll');
  }

  return {
    controls, dots, scenes, elements, documentElement, location, historyCalls, scrollCalls, window,
    fire, scrollToY,
    maximum: documentElement.scrollHeight - window.innerHeight,
  };
}

test('S1-T09 : chaque chapitre possède une ancre directe et la navigation est native', () => {
  for (let index = 1; index <= 4; index += 1) {
    assert.match(html, new RegExp(`<section class="scene[^"]*" id="chapitre-${index}" data-scene="${index - 1}"`));
  }
  const nav = html.match(/<nav class="chapter-nav"[\s\S]*?<\/nav>/)[0];
  assert.match(nav, /aria-label="Aller à un chapitre"/);
  const links = nav.match(/<a class="chapter-dot[^>]*>[\s\S]*?<\/a>/g) || [];
  assert.equal(links.length, 4);
  links.forEach((link, index) => {
    assert.match(link, new RegExp(`href="#chapitre-${index + 1}"`));
    assert.match(link, new RegExp(`data-to="${index}"`));
    assert.match(link, new RegExp(`aria-label="Chapitre ${index + 1} :`));
    assert.match(link, new RegExp(`aria-controls="chapitre-${index + 1}"`));
    assert.doesNotMatch(link, /tabindex="-1"/);
    if (index === 0) assert.match(link, /aria-current="step"/);
    else assert.doesNotMatch(link, /aria-current=/);
  });
  assert.doesNotMatch(nav, /<button[^>]*class="chapter-dot/);
  assert.match(css, /\.chapter-dot\s*\{[^}]*text-decoration:\s*none/);
});

test('S1-T09 : zone d’annonce et libellés de chapitres présents', () => {
  assert.match(html, /<p class="sr-only" id="chapter-announcement" aria-live="polite" aria-atomic="true"><\/p>/);
  for (const label of ['Minuit', 'La ville', 'L’instant', '2027']) {
    assert.ok(html.includes(`aria-label="Chapitre ${['Minuit', 'La ville', 'L’instant', '2027'].indexOf(label) + 1} : ${label}"`));
  }
});

test('S1-T09 : ouverture directe sur #chapitre-3 active le bon chapitre sans le remplacer', () => {
  const app = loadApp({ hash: '#chapitre-3' });
  assert.equal(app.location.hash, '#chapitre-3');
  assert.ok(app.scrollCalls.length >= 1);
  assert.equal(app.scrollCalls[0].behavior, 'instant');
  assert.ok(Math.abs(app.scrollCalls[0].top - app.maximum * (2 / 3)) < 0.001);
  app.scenes.forEach((scene, index) => {
    assert.equal(scene.getAttribute('aria-hidden'), index === 2 ? 'false' : 'true');
    assert.equal(scene.inert, index !== 2);
    assert.equal(scene.classList.contains('is-active'), index === 2);
  });
  assert.equal(app.dots[2].getAttribute('aria-current'), 'step');
  for (let index = 0; index < 4; index += 1) {
    if (index !== 2) assert.equal(app.dots[index].getAttribute('aria-current'), undefined);
  }
  assert.equal(app.documentElement.dataset.countdownState, 'BEFORE');
  assert.equal(app.elements['chapter-announcement'].textContent, 'Chapitre 3 sur 4 : L’instant.');
  assert.equal(app.historyCalls.length, 0, 'L’URL directe ne doit pas être écrasée au chargement');
});

test('S1-T09 : le défilement synchronise chapitre actif, URL, aria-current et annonce', () => {
  const app = loadApp();
  assert.equal(app.location.hash, '#chapitre-1');
  assert.equal(app.historyCalls.at(-1), '#chapitre-1');

  app.scrollToY(app.maximum * (1 / 3));
  assert.equal(app.location.hash, '#chapitre-2');
  assert.equal(app.historyCalls.at(-1), '#chapitre-2');
  assert.equal(app.dots[1].getAttribute('aria-current'), 'step');
  assert.equal(app.dots[0].getAttribute('aria-current'), undefined);
  assert.equal(app.elements['chapter-announcement'].textContent, 'Chapitre 2 sur 4 : La ville.');

  app.scrollToY(app.maximum);
  assert.equal(app.location.hash, '#chapitre-4');
  assert.equal(app.historyCalls.at(-1), '#chapitre-4');
  assert.equal(app.dots[3].getAttribute('aria-current'), 'step');
  assert.equal(app.elements['chapter-announcement'].textContent, 'Chapitre 4 sur 4 : 2027.');
});

test('S1-T09 : clic clavier sur une ancre de chapitre cible le bon chapitre', () => {
  const app = loadApp();
  let prevented = false;
  const click = app.controls[1]._click;
  assert.equal(typeof click, 'function', 'Le gestionnaire de clic data-to doit être enregistré');
  click({ preventDefault() { prevented = true; } });
  assert.equal(prevented, true);
  assert.equal(app.scrollCalls.at(-1).behavior, 'auto');
  assert.ok(Math.abs(app.scrollCalls.at(-1).top - app.maximum * (1 / 3)) < 0.001);
  app.scrollToY(app.maximum * (1 / 3));
  assert.equal(app.location.hash, '#chapitre-2');
  assert.equal(app.dots[1].getAttribute('aria-current'), 'step');
});

test('S1-T09 : hashchange respecte l’instant demandé, ignore les ancres inconnues et le mouvement réduit', () => {
  const app = loadApp();
  const initialCalls = app.scrollCalls.length;

  app.location.hash = '#story-start';
  app.fire('hashchange');
  assert.equal(app.scrollCalls.length, initialCalls, 'Une ancre hors chapitre ne doit pas déplacer le récit');
  assert.equal(app.location.hash, '#story-start');

  app.location.hash = '#chapitre-4';
  app.fire('hashchange');
  const call = app.scrollCalls.at(-1);
  assert.equal(call.behavior, 'auto', 'Le mouvement réduit impose un saut sans animation');
  assert.ok(Math.abs(call.top - app.maximum) < 0.001);
  app.scrollToY(app.maximum);
  assert.equal(app.dots[3].getAttribute('aria-current'), 'step');
  assert.equal(app.location.hash, '#chapitre-4');
});
