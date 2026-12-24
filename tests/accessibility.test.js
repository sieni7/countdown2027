'use strict';

// Contrôles d'accessibilité statiques reproductibles, sans dépendance externe.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(ROOT, 'styles.css'), 'utf8');

function hexToRgb(hex) {
  const value = hex.replace('#', '');
  const normalized = value.length === 3 ? value.split('').map(c => c + c).join('') : value;
  return [
    parseInt(normalized.slice(0, 2), 16),
    parseInt(normalized.slice(2, 4), 16),
    parseInt(normalized.slice(4, 6), 16),
  ];
}

function luminance(rgb) {
  const channels = rgb.map(value => {
    const channel = value / 255;
    return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

function contrast(foreground, background) {
  const light = Math.max(luminance(foreground), luminance(background));
  const dark = Math.min(luminance(foreground), luminance(background));
  return (light + 0.05) / (dark + 0.05);
}

function composite(rgba, background) {
  const [r, g, b, a] = rgba;
  return [
    Math.round(r * a + background[0] * (1 - a)),
    Math.round(g * a + background[1] * (1 - a)),
    Math.round(b * a + background[2] * (1 - a)),
  ];
}

test('S1-T05 : toutes les commandes interactives ont un nom accessible', () => {
  const controls = html.match(/<(?:a|button)\b[\s\S]*?<\/(?:a|button)>/g) || [];
  assert.ok(controls.length >= 7);
  for (const control of controls) {
    const hasVisibleText = control.replace(/<[^>]+>/g, '').trim().length > 0;
    const hasAriaLabel = /\baria-label="[^"]+"/.test(control);
    assert.ok(hasVisibleText || hasAriaLabel, `Commande sans nom accessible : ${control}`);
  }
});

test('S1-T05 : lien d’évitement et cible focalisable', () => {
  assert.match(html, /<a class="skip-link" href="#story-start">Aller au récit<\/a>/);
  assert.match(html, /<main class="experience" id="story-start" tabindex="-1">/);
});

test('S1-T05 : styles de focus visibles pour les liens et boutons', () => {
  assert.match(css, /a:focus-visible,\s*button:focus-visible\s*\{[^}]*outline:\s*2px solid var\(--gold-bright\)/);
  assert.match(css, /\.skip-link:focus-visible\s*\{[^}]*outline:\s*2px solid/);
  assert.doesNotMatch(css, /\.chapter-dot[^{]*\{[^}]*outline:\s*none/);
});

test('S1-T05 : zones interactives d’au moins 44 px', () => {
  assert.match(css, /\.chapter-dot\s*\{[^}]*min-width:\s*44px[^}]*min-height:\s*44px/);
  assert.match(css, /\.wordmark\s*\{[^}]*min-height:\s*44px/);
  assert.match(css, /\.header-action\s*\{[^}]*min-height:\s*44px/);
  assert.match(css, /\.text-link\s*\{[^}]*min-height:\s*44px/);
  assert.match(css, /\.skip-link\s*\{[^}]*min-height:\s*44px/);
  assert.match(css, /@media \(max-width: 760px\)[\s\S]*?\.chapter-dot\s*\{[^}]*width:\s*2\.75rem[^}]*height:\s*2\.75rem/);
});

test('S1-T05 : contrastes des textes principaux conformes WCAG AA', () => {
  const ink = hexToRgb('#080b18');
  const paper = hexToRgb('#f8f4ed');
  const gold = hexToRgb('#f2c982');
  const goldBright = hexToRgb('#ffe4a9');
  assert.ok(contrast(paper, ink) >= 4.5);
  assert.ok(contrast(gold, ink) >= 4.5);
  assert.ok(contrast(goldBright, ink) >= 4.5);
  assert.ok(contrast(ink, goldBright) >= 4.5);
  assert.ok(contrast(composite([248, 244, 237, 0.78], ink), ink) >= 4.5);
  assert.match(css, /--muted:\s*rgba\(248, 244, 237, \.78\)/);
  assert.match(css, /\.countdown-note\s*\{[^}]*rgba\(248,244,237,\.78\)/);
});

test('S1-T05 : réduction du mouvement prise en charge', () => {
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)[\s\S]*?scroll-behavior:\s*auto/);
  const app = fs.readFileSync(path.join(ROOT, 'app.js'), 'utf8');
  assert.match(app, /forcedReducedMotion/);
  assert.match(app, /motionPreference\.addEventListener/);
  assert.match(app, /reduceMotion \? 'auto' : 'smooth'/);
});
