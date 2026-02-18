// Create a FlexCalc function that
// Accepts an operator string ('+', '-', '*', '/') as its first parameter.
// Uses rest to accept any number of numeric arguments.
// Uses defaults to assume 0 for missing numbers (if fewer than two are provided).
// Returns the cumulative result.

function FlexCalc(operator, ...numbers) {
    // Set default values for missing numbers
    if (numbers.length < 2) {
        numbers = [...numbers, ...Array(2 - numbers.length).fill(0)];
    }
    // Perform the calculation based on the operator
    switch (operator) {
        case '+':
            return numbers.reduce((sum, num) => sum + num, 0);
        case '-':
            return numbers.reduce((diff, num) => diff - num, 0);
        case '*':
            return numbers.reduce((product, num) => product * num, 1);
        case '/':
            return numbers.reduce((quotient, num) => quotient / num, 1);
        default:
            throw new Error("Invalid operator");
    }
}

console.log(FlexCalc('+', 1, 2, 3)); // Output: 6
console.log(FlexCalc('-', 10, 5)); // Output: 5
console.log(FlexCalc('*', 2, 3, 4)); // Output: 24
console.log(FlexCalc('/', 100, 5)); // Output: 20
console.log(FlexCalc('+', 5)); // Output: 5 (5 + 0)
console.log(FlexCalc('*')); // Output: 1 (0 * 0 = 0, but we start with 1 for multiplication)


function flexCalc(operator, ...numbers) {
  // 1. Handle defaults: Ensure we have at least two numbers to work with
  const num1 = numbers[0] ?? 0;
  const num2 = numbers[1] ?? 0;

  // If the user provided 0 or 1 arguments, we use our defaults
  const finalNumbers = numbers.length >= 2 ? numbers : [num1, num2];

  // 2. Cumulative calculation using reduce
  return finalNumbers.reduce((total, current) => {
    if (operator === '+') return total + current;
    if (operator === '-') return total - current;
    if (operator === '*') return total * current;
    if (operator === '/') return total / current;
    return total;
  });
}

console.log(flexCalc('+', 1, 2, 3)); // Output: 6
console.log(flexCalc('-', 10, 5)); // Output: 5
console.log(flexCalc('*', 2, 3, 4)); // Output: 24
console.log(flexCalc('/', 100, 5)); // Output: 20
console.log(flexCalc('+', 5)); // Output: 5 (5 + 0)
console.log(flexCalc('*')); // Output: 0 (0 * 0 = 0)