const test = require('node:test');
const assert = require('node:assert/strict');
const { capitalize } = require('../src/stringUtils');

test('capitalizes the first letter of a lowercase word', () => {
  assert.equal(capitalize('hello'), 'Hello');
});

test('leaves an already-capitalized word unchanged', () => {
  assert.equal(capitalize('Hello'), 'Hello');
});

test('returns an empty string unchanged', () => {
  assert.equal(capitalize(''), '');
});
