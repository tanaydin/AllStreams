const test = require('node:test');
const assert = require('node:assert/strict');
const sites = require('../src/data/sites');
const { siteAllows } = require('../src/main/catalog');
const en = require('../src/locales/en.json');

test('every site has a unique name, an https url and its own domain', () => {
  const names = new Set();
  for (const s of sites) {
    assert.ok(s.name && !names.has(s.name), 'duplicate or empty name: ' + s.name);
    names.add(s.name);
    const u = new URL(s.url);
    assert.match(u.protocol, /^https?:$/, s.name);
    assert.ok(Array.isArray(s.domains) && s.domains.length, s.name + ' has no domains');
    assert.ok(siteAllows(s, s.url), `${s.name}: url host not in its domains`);
  }
});

test('every group has a translated name', () => {
  for (const g of new Set(sites.map((s) => s.group))) assert.ok(en['group_' + g], 'missing group_' + g);
});

test('siteAllows: own domains and subdomains only', () => {
  const site = { domains: ['example.com'] };
  assert.ok(siteAllows(site, 'https://example.com/film'));
  assert.ok(siteAllows(site, 'https://www.example.com/'));
  assert.ok(!siteAllows(site, 'https://example.com.evil.net/'));
  assert.ok(!siteAllows(site, 'https://notexample.com/'));
  assert.ok(!siteAllows(site, 'not a url'));
});
