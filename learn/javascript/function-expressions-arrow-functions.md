# Function Expressions & Arrow Functions

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/function-expressions-arrow-functions

Beyond function declarations, JavaScript offers two more ways to create functions. Each has its personality! 🎭

**Function Expression** — Assign a function to a variable:
`const greet = function(name) { return "Hi " + name; };`
NOT hoisted — must be defined before use.

**Arrow Function** — The sleek modern syntax:
`const greet = (name) => "Hi " + name;`
Shorter, cleaner, and handles `this` differently.

**Arrow function shortcuts:**
- One parameter? Skip parentheses: `name => "Hi " + name`
- One-line return? Skip curly braces AND return: `(a, b) => a + b`
- No parameters? Empty parens: `() => "Hello!"`

**When to use which:**
- Arrow functions for most things (cleaner)
- Function declarations for top-level functions (hoisting is nice)
- Function expressions when you need a named function in a variable

## Example

```js
// Function Expression (stored in a variable)
const multiply = function(a, b) {
  return a * b;
};
console.log(multiply(4, 5)); // 20

// Arrow Function — the modern way ✨
const divide = (a, b) => {
  if (b === 0) return "Can't divide by zero!";
  return a / b;
};
console.log(divide(10, 3)); // 3.333...

// Arrow shortcuts — progressively shorter!
// Full version
const add1 = (a, b) => { return a + b; };
// One-line implicit return (no braces, no return keyword)
const add2 = (a, b) => a + b;
// Single parameter (no parens needed)
const double = n => n * 2;
// No parameters
const sayHi = () => "Hi there! 👋";

console.log(add2(3, 7));     // 10
console.log(double(5));      // 10
console.log(sayHi());        // Hi there! 👋

// Arrow functions shine with array methods
const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map(n => n * 2);
const evens = numbers.filter(n => n % 2 === 0);
console.log("Doubled:", doubled);
console.log("Evens:", evens);
```

Output:

```
20
3.3333333333333335
10
10
Hi there! 👋
Doubled: [2, 4, 6, 8, 10]
Evens: [2, 4]
```
