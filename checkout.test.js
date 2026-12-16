const test = require('node:test');
const assert = require('node:assert/strict');
const { total } = require('./checkout');

test('adds item prices in cents', () => assert.equal(total([500, 750]), 1250));
test('SAVE20 takes $20 off', () => assert.equal(total([3500], 'SAVE20'), 1500));
test('a discount cannot make the total negative', () => {
  assert.equal(total([1500], 'SAVE20'), 0);
});
test('a discount equal to the subtotal leaves zero', () => {
  assert.equal(total([2000], 'SAVE20'), 0);
});
test('an empty cart with a discount code stays at zero', () => {
  assert.equal(total([], 'SAVE20'), 0);
});
