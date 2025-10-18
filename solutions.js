// 1. Print numbers from 1 to 10
for (let i = 1; i <= 10; i++) {
  console.log(i);
}

// 2. Sum of array elements
function sumArray(arr) {
  return arr.reduce((sum, num) => sum + num, 0);
}

// 3. Find the largest number in an array
function findLargest(arr) {
  return Math.max(...arr);
}

// 4. Check if a number is even or odd
function isEvenOrOdd(num) {
  return num % 2 === 0 ? "Even" : "Odd";
}

// 5. Reverse a string
function reverseString(str) {
  return str.split('').reverse().join('');
}

// 6. Merge two arrays using spread operator
const a = [1, 2];
const b = [3, 4];
const merged = [...a, ...b]; // [1, 2, 3, 4]

// 7. Filter even numbers using ES6
const numbers = [1, 2, 3, 4, 5, 6];
const evenNumbers = numbers.filter(num => num % 2 === 0);

// 8. Use template literals
const name = "Alice";
const msg = `Hello ${name}, welcome!`;

// 9. Rewrite using arrow function
const greet = name => `Hello, ${name}`;
