'use strict';

// Vérifications de l'identité technique et des métadonnées de partage.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const SITE = 'https://countdown2k27.netlify.app/';

function attr(selector, attribute) {
  const element = html.match(selector);
  assert.ok(element, `Balise absente : ${selector}`);
  const match = element[0].match(new RegExp(`${attribute}="([^"]+)"`));
  assert.ok(match, `Attribut ${attribute} absent dans ${selector}`);
  return match[1];
}

function meta(property, value) {
  const pattern = new RegExp(`<meta ${property}="${value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}" content="([^"]+)"`);
  const match = html.match(pattern);
  assert.ok(match, `Métadonnée absente : ${property}=${value}`);
  return match[1];
}

test('S1-T07 : URL canonique et titre cohérents', () => {
  assert.equal(attr(/<link rel="canonical"[^>]*>/, 'href'), SITE);
  assert.match(html, /<title>Happy New Year 2027 ! — La nuit nous rassemble<\/title>/);
});

test('S1-T07 : favicon et icône Apple présents et référencés', () => {
  assert.equal(attr(/<link rel="icon"[^>]*>/, 'href'), '/favicon.svg');
  assert.equal(attr(/<link rel="apple-touch-icon"[^>]*>/, 'href'), '/apple-touch-icon.png');
  for (const file of ['favicon.svg', 'apple-touch-icon.png']) {
    const fullPath = path.join(ROOT, file);
    assert.ok(fs.existsSync(fullPath), `Fichier absent : ${file}`);
    assert.ok(fs.statSync(fullPath).size > 0);
  }
});

test('S1-T07 : Open Graph complet et carte sociale existante', () => {
  assert.equal(meta('property', 'og:type'), 'website');
  assert.equal(meta('property', 'og:title'), 'Happy New Year 2027 !');
  assert.equal(meta('property', 'og:url'), SITE);
  assert.equal(meta('property', 'og:description'), 'Quatre scènes nocturnes, un compte à rebours — Happy New Year 2027 !');
  assert.equal(meta('property', 'og:image'), `${SITE}assets/social-card.png`);
  assert.equal(meta('property', 'og:image:width'), '1200');
  assert.equal(meta('property', 'og:image:height'), '630');
  assert.match(html, /<meta property="og:image:alt" content="[^"]+" \/>/);
  const image = path.join(ROOT, 'assets', 'social-card.png');
  assert.ok(fs.existsSync(image));
  assert.equal(fs.readFileSync(image).subarray(1, 4).toString(), 'PNG');
});

test('S1-T07 : Twitter Card cohérente', () => {
  assert.equal(meta('name', 'twitter:card'), 'summary_large_image');
  assert.equal(meta('name', 'twitter:title'), 'Happy New Year 2027 !');
  assert.equal(meta('name', 'twitter:image'), `${SITE}assets/social-card.png`);
  assert.match(html, /<meta name="twitter:image:alt" content="[^"]+" \/>/);
});

test('S1-T07 : robots.txt et sitemap.xml cohérents avec le domaine canonique', () => {
  const robots = fs.readFileSync(path.join(ROOT, 'robots.txt'), 'utf8');
  const sitemap = fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8');
  assert.match(robots, /User-agent:\s*\*/);
  assert.match(robots, /Allow:\s*\//);
  assert.match(robots, /Sitemap:\s*https:\/\/countdown2k27\.netlify\.app\/sitemap\.xml/);
  assert.match(sitemap, /<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">/);
  assert.match(sitemap, new RegExp(`<loc>${SITE}</loc>`));
});
