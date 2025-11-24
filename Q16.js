// a) Arrow function isEven(n)
const isEven = (n) => n % 2 === 0;

// b) Convert IF-ELSE to Ternary operator
// Original: result = marks >= 35 ? "Pass" : "Fail";
let result;
let marks = 40; // example value, you can change it
result = marks >= 35 ? "Pass" : "Fail";

console.log(result); // To see output

// c) Arrow function greet(name) using ternary
const greet = (name) => `Hello, ${name ? name : "Guest"}`;

// Testing (you can remove these)
console.log(isEven(4));     // true
console.log(isEven(7));     // false
console.log(greet("Sam"));  // Hello, Sam
console.log(greet());       // Hello, Guest
