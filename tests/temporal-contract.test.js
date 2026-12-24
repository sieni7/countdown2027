'use strict';

// Vérifications contractuelles statiques (aucune confirmation temps réel).
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.join(__dirname, '..');
const indexHtml = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const appJs = fs.readFileSync(path.join(ROOT, 'app.js'), 'utf8');

test('S1-T04 / R-04 : formulation officielle du fuseau visible dans l’interface', () => {
  const formulation = 'Heure de référence : Abidjan (Africa/Abidjan, UTC+00:00).';
  assert.ok(indexHtml.includes(`<p class="timezone-reference">${formulation}</p>`));
});

test('S1-T04 : le fuseau de référence reste Africa/Abidjan et la cible est construite en UTC', () => {
  assert.match(appJs, /const REFERENCE_TIME_ZONE = 'Africa\/Abidjan';/);
  assert.match(appJs, /new Intl\.DateTimeFormat\('en', \{ timeZone: REFERENCE_TIME_ZONE, year: 'numeric' \}\)/);
  assert.match(appJs, /Date\.UTC\(year, 0, 1, 0, 0, 0, 0\)/);
});

test('S1-T04 : aucun compteur négatif dans le code de rendu', () => {
  assert.ok(appJs.includes('Math.max(0, Math.floor((temporal.effectiveTarget.getTime() - now.getTime()) / 1000))'));
  assert.ok(appJs.includes('Math.max(0, Math.floor((now.getTime() - temporal.eventTarget.getTime()) / 1000))'));
});
