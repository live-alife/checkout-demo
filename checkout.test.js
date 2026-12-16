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
test('discount codes are case-insensitive (lowercase)', () => {
  assert.equal(total([3500], 'save20'), 1500);
});
test('discount codes are case-insensitive (mixed case)', () => {
  assert.equal(total([3500], 'SaVe20'), 1500);
});
test('an unknown code gets no discount regardless of case', () => {
  assert.equal(total([3500], 'save30'), 3500);
});
test('a non-string code is ignored without throwing', () => {
  assert.equal(total([3500], null), 3500);
  assert.equal(total([3500], 20), 3500);
});
