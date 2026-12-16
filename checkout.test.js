const test = require('node:test');
const assert = require('node:assert/strict');
const { total } = require('./checkout');

test('adds item prices in cents', () => assert.equal(total([500, 750]), 1250));
