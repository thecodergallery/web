# Execution Context & Call Stack

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/execution-context-call-stack

Every time JavaScript runs your code, it creates an **execution context** — a little world where your code lives. Understanding this is like reading the Matrix source code. 🕶️

**Three types of execution context:**
1. **Global Execution Context** — created when the script first runs. There's only ONE.
2. **Function Execution Context** — created every time a function is called.
3. **Eval Execution Context** — created by eval() (don't use eval!).

**Each context has two phases:**
1. **Creation Phase** — JS sets up memory for variables (hoisting!) and the `this` binding.
2. **Execution Phase** — JS runs the code line by line.

**The Call Stack** is how JavaScript keeps track of "where am I?" It's a stack of execution contexts — last in, first out (LIFO). When a function is called, its context is pushed onto the stack. When it returns, it's popped off.

**Stack overflow** happens when the stack gets too deep (usually from infinite recursion). The browser says "nope" and throws a RangeError. 💥

## Example

```js
// Visualizing the call stack
function first() {
  console.log("first() start");
  second();
  console.log("first() end");
}

function second() {
  console.log("  second() start");
  third();
  console.log("  second() end");
}

function third() {
  console.log("    third() — top of the stack! 🏔️");
}

// Call Stack at third():
// | third()  | ← top
// | second() |
// | first()  |
// | global   | ← bottom

first();

// Execution Context in action — hoisting demo
console.log("\n--- Hoisting (Creation Phase) ---");
console.log("x before:", x);  // undefined (var is hoisted)
// console.log(y);             // ReferenceError! (let is NOT hoisted)

var x = 10;
let y = 20;
console.log("x after:", x);   // 10

// Stack overflow example
function recurse(n) {
  if (n <= 0) return "Done!";
  return recurse(n - 1);
}
console.log("\nRecursion:", recurse(5));

// This would crash:
// recurse(Infinity); // RangeError: Maximum call stack size exceeded
```

Output:

```
first() start
  second() start
    third() — top of the stack! 🏔️
  second() end
first() end

--- Hoisting (Creation Phase) ---
x before: undefined
x after: 10

Recursion: Done!
```
