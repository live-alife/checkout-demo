const test = require('node:test');
const assert = require('node:assert/strict');
const { discount } = require('./coupons');
test('applies a valid coupon without exceeding the subtotal', () => {
  assert.equal(discount(3500, ['SAVE20']), 2000);
  assert.equal(discount(1500, ['SAVE20']), 1500);
  assert.equal(discount(3500, []), 0);
});
test('stacks multiple coupons without letting the total go below zero', () => {
  assert.equal(discount(3500, ['SAVE20', 'WELCOME5']), 2500);
  assert.equal(discount(2200, ['SAVE20', 'WELCOME5']), 2200);
  assert.equal(discount(1500, ['SAVE20', 'WELCOME5']), 1500);
  assert.equal(discount(3500, ['SAVE20', 'BOGUS']), 2000);
});
