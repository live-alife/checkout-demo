const discounts = new Map([['SAVE20', 2000]]);

exports.total = (prices, code) => {
  const subtotal = prices.reduce((sum, price) => sum + price, 0);
  const discount = typeof code === 'string' ? discounts.get(code.toUpperCase()) : 0;
  return Math.max(0, subtotal - (discount ?? 0));
};
