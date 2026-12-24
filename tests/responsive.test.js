'use strict';

// Contrôles statiques de la mise en page responsive et des variantes d’assets.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(ROOT, 'styles.css'), 'utf8');

function svgDimensions(file) {
  const head = fs.readFileSync(file, 'utf8').slice(0, 400);
  const svg = head.match(/<svg\b[^>]*>/);
  assert.ok(svg, `Balise SVG absente : ${file}`);
  const width = svg[0].match(/\bwidth="(\d+)"/);
  const height = svg[0].match(/\bheight="(\d+)"/);
  const viewBox = svg[0].match(/\bviewBox="0 0 (\d+) (\d+)"/);
  assert.ok(width && height && viewBox, `Dimensions absentes : ${file}`);
  return { width: Number(width[1]), height: Number(height[1]), viewBox };
}

test('S1-T10 responsive : viewport mobile, langue et absence de débordement horizontal', () => {
  assert.match(html, /<html lang="fr">/);
  assert.match(html, /<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" \/>/);
  assert.match(css, /body\s*\{[^}]*min-width:\s*320px;[^}]*overflow-x:\s*hidden/);
  assert.match(css, /--safe-x:\s*max\(6vw,\s*env\(safe-area-inset-left\)\)/);
});

test('S1-T10 responsive : les quatre scènes proposent les variantes desktop et mobiles', () => {
  const pictures = html.match(/<picture\b[\s\S]*?<\/picture>/g) || [];
  assert.equal(pictures.length, 12);
  for (let scene = 1; scene <= 4; scene += 1) {
    for (const plane of ['far', 'mid', 'near']) {
      const base = `scene-${scene}-${plane}`;
      const desktop = path.join(ROOT, 'assets', 'scenes', `${base}.svg`);
      const mobile = path.join(ROOT, 'assets', 'scenes', `${base}-mobile.svg`);
      assert.ok(fs.existsSync(desktop), `Asset desktop absent : ${base}.svg`);
      assert.ok(fs.existsSync(mobile), `Asset mobile absent : ${base}-mobile.svg`);
      const desktopSize = svgDimensions(desktop);
      const mobileSize = svgDimensions(mobile);
      assert.deepEqual([desktopSize.width, desktopSize.height], [1600, 900]);
      assert.deepEqual([mobileSize.width, mobileSize.height], [900, 1600]);
      assert.match(html, new RegExp(`srcset="/assets/scenes/${base}-mobile\\.svg"`));
      assert.match(html, new RegExp(`(?:src|data-src)="/assets/scenes/${base}\\.svg"`));
    }
  }
});

test('S1-T10 responsive : points de rupture mobile et desktop basse hauteur définis', () => {
  assert.match(css, /@media \(max-width: 760px\)\s*\{/);
  assert.match(css, /@media \(max-height: 720px\) and \(min-width: 761px\)\s*\{/);
  const mobileBlock = css.slice(css.indexOf('@media (max-width: 760px)'), css.indexOf('@media (max-height: 720px)'));
  assert.match(mobileBlock, /\.copy-cover\s*\{[^}]*width:\s*88vw/);
  assert.match(mobileBlock, /\.copy-right, \.copy-left-low, \.copy-finale\s*\{[^}]*left:\s*var\(--safe-x\);[^}]*width:\s*88vw;[^}]*text-align:\s*left/);
  assert.match(mobileBlock, /\.copy-finale \.eyebrow\s*\{[^}]*justify-content:\s*flex-start/);
  assert.match(mobileBlock, /\.chapter-nav\s*\{[^}]*right:\s*50%;[^}]*transform:\s*translateX\(50%\)/);
});

test('S1-T10 responsive : typographie fluide et marges de sécurité sur petits écrans', () => {
  assert.match(css, /\.cover-title\s*\{[^}]*font-family:\s*Manrope/);
  assert.match(css, /\.cover-words\s*\{[^}]*font-size:\s*clamp\(2\.7rem,\s*7\.2vw,\s*7\.25rem\)/);
  assert.match(css, /@media \(max-width: 760px\)[\s\S]*?\.cover-words\s*\{[^}]*font-size:\s*clamp\(2rem,\s*10vw,\s*4rem\)/);
  assert.match(css, /@media \(max-width: 760px\)[\s\S]*?\.scene-copy h2\s*\{[^}]*font-size:\s*clamp\(3\.1rem,\s*12\.5vw,\s*5\.5rem\)/);
  assert.match(css, /env\(safe-area-inset-top\)/);
  assert.match(css, /env\(safe-area-inset-bottom\)/);
  assert.match(css, /env\(safe-area-inset-right\)/);
});
