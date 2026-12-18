const values = new Map([['SAVE20', 2000], ['WELCOME5', 500]]);
exports.discount = (subtotal, codes) => {
  const amount = codes.reduce((sum, code) => sum + (values.get(code) ?? 0), 0);
  return Math.min(subtotal, amount);
};
