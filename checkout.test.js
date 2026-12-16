const test = require('node:test');
const assert = require('node:assert/strict');
const { total } = require('./checkout');

test('adds item prices in cents', () => assert.equal(total([500, 750]), 1250));
test('SAVE20 takes $20 off', () => assert.equal(total([3500], 'SAVE20'), 1500));
test('a discount cannot make the total negative', () => {
  assert.equal(total([1500], 'SAVE20'), 0);
});
test('a discount equal to the subtotal yields zero', () => {
  assert.equal(total([2000], 'SAVE20'), 0);
});
test('lowercase save20 takes $20 off', () => assert.equal(total([3500], 'save20'), 1500));
test('mixed-case Save20 takes $20 off', () => assert.equal(total([3500], 'Save20'), 1500));
test('lowercase save20 cannot make the total negative', () => {
  assert.equal(total([1500], 'save20'), 0);
});
test('an unknown code gives no discount', () => assert.equal(total([3500], 'NOPE'), 3500));
test('non-string codes give no discount', () => {
  assert.equal(total([3500]), 3500);
  assert.equal(total([3500], null), 3500);
  assert.equal(total([3500], 20), 3500);
});
