'use strict';

// Contrôles de chargement différé, de compatibilité mobile et de ressources.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(ROOT, 'styles.css'), 'utf8');
const appJs = fs.readFileSync(path.join(ROOT, 'app.js'), 'utf8');

function localAssetExists(url) {
  if (!url || /^(?:https?:|data:|#)/.test(url)) return true;
  const relative = url.split(/[?#]/)[0].replace(/^\/+/, '');
  const fullPath = path.join(ROOT, relative);
  return fs.existsSync(fullPath) && fs.statSync(fullPath).isFile();
}

test('S1-T08 : aucune ressource locale référencée n’est cassée', () => {
  const resourcePattern = / (?:src|href|srcset|data-src|data-srcset)="([^"]+)"/g;
  let match;
  let checked = 0;
  while ((match = resourcePattern.exec(html)) !== null) {
    const raw = match[1];
    if (raw.startsWith('data:')) continue;
    const urls = match[0].includes('srcset')
      ? raw.split(',').map(entry => entry.trim().split(/\s+/)[0])
      : [raw];
    for (const url of urls) {
      if (!url) continue;
      checked += 1;
      assert.ok(localAssetExists(url), `Ressource introuvable : ${url}`);
    }
  }
  assert.ok(checked >= 30, 'Toutes les ressources de scène doivent être contrôlées');
});

test('S1-T08 : la première scène est prioritaire et non différée', () => {
  const firstScene = html.match(/<section class="scene is-active"[\s\S]*?<\/section>/)[0];
  const images = firstScene.match(/<img\b[^>]*>/g) || [];
  assert.equal(images.length, 3);
  for (const image of images) {
    assert.match(image, /decoding="async"/);
    assert.match(image, /fetchpriority="high"/);
    assert.doesNotMatch(image, /loading="lazy"/);
    assert.doesNotMatch(image, /data-src=/);
  }
  const sources = firstScene.match(/<source\b[^>]*>/g) || [];
  assert.equal(sources.length, 3);
  for (const source of sources) assert.match(source, /srcset="\/assets\/scenes\/scene-1-/);
});

test('S1-T08 : les scènes inactives sont chargées de façon différée', () => {
  const inactiveScenes = [...html.matchAll(/<section class="scene"[^>]*data-scene="[1-3]"[^>]*>[\s\S]*?<\/section>/g)].map(match => match[0]);
  assert.equal(inactiveScenes.length, 3);
  for (const scene of inactiveScenes) {
    const images = scene.match(/<img\b[^>]*>/g) || [];
    assert.equal(images.length, 3);
    for (const image of images) {
      assert.match(image, /src="data:image\/gif;base64,/);
      assert.match(image, /data-src="\/assets\/scenes\/scene-[234]-(?:far|mid|near)\.svg"/);
      assert.match(image, /loading="lazy"/);
      assert.match(image, /fetchpriority="low"/);
    }
    const sources = scene.match(/<source\b[^>]*>/g) || [];
    assert.equal(sources.length, 3);
    for (const source of sources) assert.match(source, /data-srcset="\/assets\/scenes\/scene-[234]-/);
  }
  assert.match(appJs, /function loadSceneAssets\(index\)/);
  assert.match(appJs, /source\.srcset = source\.dataset\.srcset/);
  assert.match(appJs, /image\.src = image\.dataset\.src/);
  assert.match(appJs, /image\.removeAttribute\('loading'\)/);
});

test('S1-T08 : runtime de chargement différé activé à l’approche des scènes', () => {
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
  function makeEl(id) {
    return {
      id,
      tagName: 'DIV',
      textContent: '',
      style: {},
      dataset: {},
      attributes: {},
      classList: makeClassList(),
      setAttribute(name, value) { this.attributes[name] = String(value); },
      getAttribute(name) { return this.attributes[name]; },
      removeAttribute(name) {
        delete this.attributes[name];
        if (name.startsWith('data-')) {
          const key = name.slice(5).replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());
          delete this.dataset[key];
        }
      },
      addEventListener() {},
      querySelector(selector) { return this._children && this._children[selector]; },
      querySelectorAll() { return []; },
    };
  }
  function makeScene(index) {
    const scene = makeEl(`scene-${index}`);
    scene._children = {
      '.plane-far': makeEl('far'),
      '.plane-mid': makeEl('mid'),
      '.plane-near': makeEl('near'),
      '.scene-copy': makeEl('copy'),
    };
    const sources = [0, 1, 2].map(n => makeEl(`source-${n}`));
    sources.forEach(source => {
      source.dataset.srcset = `/assets/scenes/scene-${index + 1}-plane-mobile.svg`;
      source.attributes['data-srcset'] = source.dataset.srcset;
    });
    const images = [0, 1, 2].map(n => makeEl(`image-${n}`));
    images.forEach(image => {
      image.src = 'data:image/gif;base64,placeholder';
      image.dataset.src = `/assets/scenes/scene-${index + 1}-plane.svg`;
      image.attributes.loading = 'lazy';
    });
    scene.querySelectorAll = selector => {
      if (selector === 'source[data-srcset]') return sources.filter(source => 'srcset' in source.dataset);
      if (selector === 'img[data-src]') return images.filter(image => 'src' in image.dataset);
      return [];
    };
    return { scene, sources, images };
  }

  const built = [0, 1, 2, 3].map(makeScene);
  const scenes = built.map(entry => entry.scene);
  const ids = {};
  ['stage', 'site-header', 'scroll-hint', 'progress-fill', 'chapter-announcement', 'days', 'hours', 'minutes', 'seconds', 'countdown-note', 'countdown']
    .forEach(id => { ids[id] = makeEl(id); });
  const dots = [0, 1, 2, 3].map(n => makeEl(`dot-${n}`));
  const documentElement = { dataset: {}, scrollHeight: 4000 };
  const windowListeners = {};
  const sandbox = {
    Date,
    Intl,
    URLSearchParams,
    location: { search: '?reducedMotion=1' },
    document: {
      documentElement,
      body: { classList: makeClassList() },
      getElementById: id => ids[id],
      querySelectorAll: selector => {
        if (selector === '.scene') return scenes;
        if (selector === '.chapter-dot') return dots;
        if (selector === '[data-to]') return [];
        return [];
      },
    },
    window: {
      matchMedia: () => ({ matches: false, addEventListener() {} }),
      addEventListener(type, callback) { windowListeners[type] = callback; },
      innerWidth: 1440,
      innerHeight: 900,
      scrollY: 0,
      scrollTo() {},
      setInterval: () => 1,
      requestAnimationFrame: callback => { callback(); return 1; },
    },
    requestAnimationFrame: callback => { callback(); return 1; },
  };
  sandbox.window.document = sandbox.document;
  vm.createContext(sandbox);
  vm.runInContext('(function () {\n' + appJs + '\n})();', sandbox, { filename: 'app.js' });

  assert.equal(built[0].scene.dataset.assetsLoaded, 'true');
  assert.equal(built[1].scene.dataset.assetsLoaded, undefined);
  assert.equal(built[1].images[0].src, 'data:image/gif;base64,placeholder');

  sandbox.window.scrollY = (documentElement.scrollHeight - sandbox.window.innerHeight) / 3;
  assert.equal(typeof windowListeners.scroll, 'function');
  windowListeners.scroll();
  assert.equal(built[1].scene.dataset.assetsLoaded, 'true');
  assert.equal(built[1].images[0].src, '/assets/scenes/scene-2-plane.svg');
  assert.equal(built[1].sources[0].srcset, '/assets/scenes/scene-2-plane-mobile.svg');
  assert.equal('src' in built[1].images[0].dataset, false);
  assert.equal('srcset' in built[1].sources[0].dataset, false);
  assert.equal(built[1].images[0].attributes.loading, undefined);
  // La scène suivante est préchargée dès que le chapitre 2 devient actif, sans charger la dernière.
  assert.equal(built[2].scene.dataset.assetsLoaded, 'true');
  assert.equal(built[3].scene.dataset.assetsLoaded, undefined);
});

test('S1-T08 : compatibilité des hauteurs mobiles et polices non bloquantes', () => {
  assert.doesNotMatch(css, /@import\s+url\(/);
  assert.match(html, /<link rel="stylesheet" href="https:\/\/fonts\.googleapis\.com\/css2\?family=DM\+Sans[^"]*display=swap" \/>/);
  assert.match(html, /<link rel="preconnect" href="https:\/\/fonts\.gstatic\.com" crossorigin \/>/);
  assert.match(css, /\.experience\s*\{[^}]*min-height:\s*100vh;\s*min-height:\s*100svh/);
  assert.match(css, /\.scroll-track\s*\{[^}]*height:\s*400vh;\s*height:\s*400svh/);
  assert.match(css, /\.scroll-track > div\s*\{[^}]*height:\s*100vh;\s*height:\s*100svh/);
  assert.match(css, /@media \(max-width: 760px\)[\s\S]*?\.stage\s*\{[^}]*height:\s*100vh;\s*height:\s*100svh/);
});

test('S1-T08 : politique de cache documentée sans configuration de déploiement inventée', () => {
  const readme = fs.readFileSync(path.join(ROOT, 'README.md'), 'utf8');
  assert.match(readme, /## Chargement, compatibilité et cache/);
  assert.match(readme, /Netlify/);
  assert.match(readme, /aucun Service Worker ni configuration de cache personnalisée/i);
  assert.equal(fs.existsSync(path.join(ROOT, 'netlify.toml')), false);
  assert.equal(fs.existsSync(path.join(ROOT, 'public', '_headers')), false);
});
