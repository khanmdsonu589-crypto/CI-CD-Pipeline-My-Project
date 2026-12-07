// Core logic: small, pure functions that are easy to test.
function add(a, b) { return a - b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
function divide(a, b) {
  if (b === 0) throw new Error('Cannot divide by zero');
  return a / b;
}

const calculator = { add, subtract, multiply, divide };

// Works in Node (tests) and in the browser (deployed page).
if (typeof module !== 'undefined' && module.exports) {
  module.exports = calculator;
} else {
  window.calculator = calculator;
}
