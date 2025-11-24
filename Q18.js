// Q18 - Scoping & Optional Chaining

// a) What is the output?
if (true) {
    let x = 10;   // block scoped
    var y = 20;   // function/global scoped
}

console.log(y); // 20 → because var is NOT block scoped
console.log(x); // ReferenceError → x is block scoped (let)

// Explanation:
// 'let' creates block-scoped variable, so x exists ONLY inside the if block.
// 'var' creates function/global scope variable, so y is accessible outside the block.


// b) Access safely using optional chaining
const profile = {
    user: {
        details: {
            email: "test@mail.com"
        }
    }
};

console.log(profile?.user?.details?.email);  // prints email safely
console.log(profile?.user?.details?.phone);  // undefined (no error)


// c) Example: optional chaining prevents a runtime error
const order = {
    id: 101,
    customer: {
        name: "Rahul"
        // address missing
    }
};

// Without optional chaining → would cause error:
// console.log(order.customer.address.city);

// With optional chaining:
console.log(order?.customer?.address?.city); // undefined, no error

// This prevents the app from crashing when accessing missing nested properties.
