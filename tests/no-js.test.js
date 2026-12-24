'use strict';

// Vérifications statiques du fonctionnement dégradé sans JavaScript.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(ROOT, 'styles.css'), 'utf8');

test('S1-T06 : le premier chapitre reste visible sans script', () => {
  assert.match(html, /<section class="scene is-active"[^>]*data-scene="0"[^>]*>[\s\S]*?<h1 id="cover-title"/);
  assert.match(css, /\.scene\.is-active\s*\{\s*opacity:\s*1;\s*visibility:\s*visible;\s*\}/);
});

test('S1-T06 : aucun compteur à zéro n’est présenté comme une valeur réelle', () => {
  assert.match(html, /id="days">---<\/span>/);
  assert.match(html, /id="hours">--<\/span>/);
  assert.match(html, /id="minutes">--<\/span>/);
  assert.match(html, /id="seconds">--<\/span>/);
  assert.doesNotMatch(html, /id="days">000<\/span>/);
});

test('S1-T06 : le compteur et les commandes JavaScript sont masqués sans script', () => {
  assert.match(html, /<noscript>\s*<style>[\s\S]*?\.countdown[\s\S]*?\.site-header[\s\S]*?\.chapter-nav[\s\S]*?\.scroll-hint[\s\S]*?\.scroll-track[\s\S]*?display:\s*none !important/);
});

test('S1-T06 : message de repli honnête et référence temporelle conservée', () => {
  const noscriptBody = html.match(/<body>[\s\S]*?<noscript>([\s\S]*?)<\/noscript>[\s\S]*?<\/body>/);
  assert.ok(noscriptBody, 'message <noscript> présent dans le corps');
  assert.match(noscriptBody[1], /Le compte à rebours interactif nécessite JavaScript\./);
  assert.match(noscriptBody[1], /1er janvier 2027/);
  assert.match(noscriptBody[1], /Africa\/Abidjan, UTC\+00:00/);
  assert.match(html, /<p class="timezone-reference">Heure de référence : Abidjan \(Africa\/Abidjan, UTC\+00:00\)\.<\/p>/);
});

test('S1-T06 : le style du message de repli est défini', () => {
  assert.match(css, /\.noscript-message\s*\{[^}]*max-width:\s*34rem/);
});
