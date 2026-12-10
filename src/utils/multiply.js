/**
 * Multiply two numbers and return the result.
 * Validates that both inputs are valid numbers.
 * @param {number} a - The first number (multiplicand)
 * @param {number} b - The second number (multiplier)
 * @returns {number} The product of a and b, or 0 if either input is invalid
 */
export const multiply = (a, b) => {
  if (typeof a !== "number" || typeof b !== "number") {
    return 0;
  }
  if (Number.isNaN(a) || Number.isNaN(b)) {
    return 0;
  }
  return a * b;
};

/**
 * Multiply an array of numbers together.
 * @param {number[]} numbers - Array of numbers to multiply
 * @returns {number} The product of all numbers, or 0 if array is empty or contains invalid values
 */
export const multiplyArray = (numbers) => {
  if (!Array.isArray(numbers) || numbers.length === 0) {
    return 0;
  }

  let product = 1;
  for (const num of numbers) {
    if (typeof num !== "number" || Number.isNaN(num)) {
      return 0;
    }
    product *= num;
  }

  return product;
};
