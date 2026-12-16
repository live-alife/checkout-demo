const discounts = new Map([['SAVE20', 2000]]);

exports.total = (prices, code) => {
  const subtotal = prices.reduce((sum, price) => sum + price, 0);
  const normalizedCode = typeof code === 'string' ? code.toUpperCase() : code;
  return Math.max(0, subtotal - (discounts.get(normalizedCode) ?? 0));
};
