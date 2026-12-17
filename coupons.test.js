const test = require('node:test');
const assert = require('node:assert/strict');
const { discount } = require('./coupons');
test('applies a valid coupon without exceeding the subtotal', () => {
  assert.equal(discount(3500, ['SAVE20']), 2000);
  assert.equal(discount(1500, ['SAVE20']), 1500);
  assert.equal(discount(3500, []), 0);
});
