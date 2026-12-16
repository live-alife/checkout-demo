# Checkout demo

A small JavaScript checkout calculator for testing pull request workflows. Prices are integer cents. Use Node.js 22 or later. No packages or installation are required.

Run the tests with `node --test`. To calculate the total for two items, run `node -e "console.log(require('./checkout').total([500, 750]))"`. This prints 1250.
