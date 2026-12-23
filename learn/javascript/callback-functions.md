# Callback Functions

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/callback-functions

A callback is a function **passed as an argument** to another function. The receiving function decides when to "call it back." 📞

**Real-life analogy:**
Ordering food at a restaurant:
1. You place your order (call a function)
2. You give them your table number (the callback)
3. When the food is ready, they call you back!

You don't wait at the counter — you gave them a way to reach you.

**Why callbacks matter:**
- Array methods (`map`, `filter`, `forEach`) use callbacks
- Event listeners are callbacks
- Asynchronous operations use callbacks
- They enable powerful patterns like middleware

**Think of callbacks as:** "Hey function, here's another function. Run it when you're ready."

## Example

```js
// A callback is just a function passed to another function
function processUser(name, callback) {
  console.log("Processing user:", name);
  callback(name); // "calling back" the function we received
}

processUser("Alex", function(name) {
  console.log(`Welcome aboard, ${name}! 🎉`);
});

// Arrow callback (cleaner)
processUser("Sam", (name) => {
  console.log(`${name}'s profile created ✅`);
});

// Callbacks with array methods (you use these daily!)
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// forEach — do something with each item
console.log("\nEven numbers:");
numbers.forEach(n => {
  if (n % 2 === 0) console.log(n);
});

// map — transform each item
const squared = numbers.map(n => n ** 2);
console.log("\nSquared:", squared.slice(0, 5), "...");

// filter — keep items that pass a test
const bigNums = numbers.filter(n => n > 5);
console.log("Greater than 5:", bigNums);

// Chaining callbacks — the real power! 🔗
const result = numbers
  .filter(n => n % 2 === 0)    // Keep evens: [2, 4, 6, 8, 10]
  .map(n => n * 10)             // Multiply: [20, 40, 60, 80, 100]
  .reduce((sum, n) => sum + n); // Sum: 300

console.log("\nChained result:", result);
```

Output:

```
Processing user: Alex
Welcome aboard, Alex! 🎉
Processing user: Sam
Sam's profile created ✅

Even numbers:
2
4
6
8
10

Squared: [1, 4, 9, 16, 25] ...
Greater than 5: [6, 7, 8, 9, 10]

Chained result: 300
```
