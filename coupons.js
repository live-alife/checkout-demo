const values = new Map([['SAVE20', 2000], ['WELCOME5', 500]]);
exports.discount = (subtotal, codes) => {
  const amounts = codes.map(code => values.get(code) ?? 0);
  const stacked = amounts.reduce((sum, amount) => sum + amount, 0);
  return Math.min(subtotal, stacked);
};
