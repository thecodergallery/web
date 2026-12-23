# Function Composition & Higher-Order Functions

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/function-composition-higher-order-functions

**Higher-order functions** either take functions as arguments or return functions. **Composition** is combining simple functions into complex operations — like LEGO for code! 🧱

**Higher-order functions you already know:**
- `map()`, `filter()`, `reduce()` — take callbacks
- `setTimeout()` — takes a callback
- Event listeners — take callbacks

**Function composition** is piping data through multiple functions:
`compose(f, g, h)(x)` = `f(g(h(x)))`

Or more intuitively with pipe (left-to-right):
`pipe(h, g, f)(x)` = `f(g(h(x)))`

**Why compose?**
- Build complex operations from simple, tested pieces
- Each function does ONE thing well
- Easy to rearrange, add, or remove steps
- Self-documenting code

**Currying** transforms a function with multiple arguments into a chain of single-argument functions. It enables partial application — pre-filling some arguments.

## Example

```js
// Higher-order function: returns a function
function createGreeter(greeting) {
  return (name) => `${greeting}, ${name}!`;
}

const hello = createGreeter("Hello");
const hola = createGreeter("Hola");
console.log(hello("Alex"));  // "Hello, Alex!"
console.log(hola("Alex"));   // "Hola, Alex!"

// Composition — pipe data through functions
const pipe = (...fns) => (x) => fns.reduce((v, f) => f(v), x);

const trim = (s) => s.trim();
const toLower = (s) => s.toLowerCase();
const capitalize = (s) => s[0].toUpperCase() + s.slice(1);
const exclaim = (s) => s + "!";

const cleanAndFormat = pipe(trim, toLower, capitalize, exclaim);
console.log("\n" + cleanAndFormat("  hELLO wOrLD  ")); // "Hello world!"

// Real-world: Data processing pipeline
const processUsers = pipe(
  (users) => users.filter(u => u.active),
  (users) => users.map(u => ({ ...u, name: u.name.toUpperCase() })),
  (users) => users.sort((a, b) => a.name.localeCompare(b.name)),
);

const users = [
  { name: "Charlie", active: true },
  { name: "Alice", active: false },
  { name: "Bob", active: true },
];

console.log("\nProcessed:", processUsers(users));

// Currying — transform multi-arg into chain of single-arg
const curry = (fn) => {
  const arity = fn.length;
  return function curried(...args) {
    if (args.length >= arity) return fn(...args);
    return (...more) => curried(...args, ...more);
  };
};

const add = curry((a, b, c) => a + b + c);
console.log("\nCurried add:", add(1)(2)(3));      // 6
console.log("Partial:", add(10, 20)(30));            // 60

const add10 = add(10);     // Partially applied!
const add10and20 = add10(20);
console.log("add10and20(5):", add10and20(5));        // 35
```

Output:

```
Hello, Alex!
Hola, Alex!

Hello world!

Processed: [{ name: "BOB", active: true }, { name: "CHARLIE", active: true }]

Curried add: 6
Partial: 60
add10and20(5): 35
```
