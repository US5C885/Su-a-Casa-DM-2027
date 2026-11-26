import test from 'node:test';
import assert from 'node:assert/strict';
import { canonicalFullName, isValidFullName, nameKey } from '../netlify/functions/shared/validation.js';

test('normalizes repeated whitespace', () => {
  assert.equal(canonicalFullName('  María   González  '), 'María González');
});

test('requires first and last name', () => {
  assert.equal(isValidFullName('María González'), true);
  assert.equal(isValidFullName('María'), false);
});

test('creates a case-insensitive conflict key', () => {
  assert.equal(nameKey('MARÍA González'), nameKey('María   González'));
});
