const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, '../src/locales');
const load = (f) => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
const en = load('en.json');
const placeholders = (s) => (String(s).match(/\{\w+\}/g) || []).sort().join(',');
const files = fs.readdirSync(dir).filter((f) => f.endsWith('.json'));

test('at least 20 languages', () => assert.ok(files.length >= 20));

for (const f of files) {
  test(`${f}: same keys and placeholders as English`, () => {
    const loc = load(f);
    assert.ok(loc._name, 'missing _name');
    assert.deepEqual(Object.keys(loc).filter((k) => !(k in en)), [], 'unknown keys');
    assert.deepEqual(Object.keys(en).filter((k) => !(k in loc)), [], 'missing keys');
    for (const k of Object.keys(en)) {
      if (k.startsWith('_')) continue;
      assert.equal(placeholders(loc[k]), placeholders(en[k]), `${k}: placeholders differ`);
    }
  });
}
