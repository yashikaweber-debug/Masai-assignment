// Q17 – Spread, Rest & Destructuring

// a) Merge arrays using spread operator
const arr1 = [1, 2, 3];
const arr2 = [4, 5];

const merged = [...arr1, ...arr2];
console.log(merged);   // [1, 2, 3, 4, 5]


// b) Function sum(...nums) using rest operator
const sum = (...nums) => {
  return nums.reduce((acc, curr) => acc + curr, 0);
};

console.log(sum(1, 2, 3, 4, 5));  // 15


// c) Given object:
const person = {
  name: "Alice",
  age: 22,
  address: {
    city: "Delhi",
    country: "India",
  }
};

// Use object destructuring to extract name and city
const {
  name,
  address: { city }
} = person;

console.log(name); // Alice
console.log(city); // Delhi
