const { test } = require('node:test');
const assert = require('node:assert');
const { getAll, getById } = require('../lib/recipes');

test('getAll returns all recipes', () => {
  const all = getAll();
  assert.ok(Array.isArray(all));
  assert.ok(all.length > 0);
});

test('getById finds a known recipe', () => {
  const r = getById(1);
  assert.ok(r);
  assert.strictEqual(r.title, 'Weeknight Pasta');
});
