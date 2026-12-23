# Throwing Custom Errors & Debugging

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/throwing-custom-errors-debugging

You can **throw your own errors** to enforce rules in your code. Plus, let's learn some debugging techniques! 🐛

**Custom errors with `throw`:**
`throw new Error("Custom message")`

Use this to validate inputs, enforce business rules, or signal that something unexpected happened.

**Custom Error classes:**
Extend the built-in Error class for specific error types:
`class ValidationError extends Error { }`

**Debugging tips:**
1. `console.log()` — the classic (sprinkle everywhere)
2. `console.trace()` — shows the call stack
3. `debugger;` — pauses execution in dev tools
4. Browser DevTools breakpoints
5. `console.assert()` — log only if condition is false

**The debugging mindset:** Read the error message carefully, check the stack trace, reproduce with minimal code, then fix.

## Example

```js
// Throwing custom errors
function divide(a, b) {
  if (typeof a !== "number" || typeof b !== "number") {
    throw new TypeError("Both arguments must be numbers");
  }
  if (b === 0) {
    throw new RangeError("Cannot divide by zero");
  }
  return a / b;
}

// Handle custom errors
try {
  console.log(divide(10, 2));  // 5
  console.log(divide(10, 0));  // Throws!
} catch (error) {
  if (error instanceof RangeError) {
    console.log("⚠️ Math error:", error.message);
  } else if (error instanceof TypeError) {
    console.log("⚠️ Type error:", error.message);
  } else {
    console.log("❌ Unknown error:", error.message);
  }
}

// Custom Error class
class ValidationError extends Error {
  constructor(field, message) {
    super(message);
    this.name = "ValidationError";
    this.field = field;
  }
}

function validateAge(age) {
  if (age < 0) throw new ValidationError("age", "Age cannot be negative");
  if (age > 150) throw new ValidationError("age", "Age seems unrealistic");
  return true;
}

try {
  validateAge(-5);
} catch (error) {
  if (error instanceof ValidationError) {
    console.log(`\n❌ ${error.name} on '${error.field}': ${error.message}`);
  }
}

// Debugging tools
console.assert(1 === 1, "This won't show (assertion passed)");
console.assert(1 === 2, "This WILL show (assertion failed!)");

// debugger; // Uncomment in browser — pauses execution!

console.log("\n💡 Debugging tip: Read the error message first!");
```

Output:

```
5
⚠️ Math error: Cannot divide by zero

❌ ValidationError on 'age': Age cannot be negative
Assertion failed: This WILL show (assertion failed!)

💡 Debugging tip: Read the error message first!
```
