const values = new Map([['SAVE20', 2000], ['WELCOME5', 500]]);
exports.discount = (subtotal, codes) => {
  const amounts = codes.map(code => values.get(code) ?? 0);
  return Math.min(subtotal, Math.max(0, ...amounts));
};
