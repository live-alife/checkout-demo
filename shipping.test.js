const test = require('node:test');
const assert = require('node:assert/strict');
const { shipping } = require('./shipping');
test('shipping is free starting at $50', () => {
  assert.equal(shipping(4999), 499);
  assert.equal(shipping(5000), 0);
  assert.equal(shipping(5001), 0);
});
