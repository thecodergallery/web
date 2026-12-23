# Pure Functions & Side Effects

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/pure-functions-side-effects

**Functional programming (FP)** is a way of writing code where functions are the star. It's not about eliminating objects — it's about making code **predictable, testable, and composable**. 🧩

**Pure Functions** follow two rules:
1. **Same input → same output** (always, no exceptions)
2. **No side effects** (doesn't change anything outside itself)

**Side effects include:**
- Modifying a global variable
- Changing function arguments
- Making API calls
- Writing to the DOM
- console.log (yes, technically!)

**Why pure functions rock:**
- Easy to test (just check input → output)
- Easy to reason about (no hidden behaviors)
- Can be cached (memoization)
- Safe to run in parallel

**Real-world reality:** You CAN'T avoid side effects entirely (your app needs to display things and save data!). The goal is to **isolate** them — keep the core logic pure and push side effects to the edges.

## Example

```js
// ❌ IMPURE — depends on external state
let discount = 0.1;
function impureCalcPrice(price) {
  return price * (1 - discount); // Depends on external 'discount'
}
// Change discount → different result for same input!

// ✅ PURE — all dependencies are parameters
function pureCalcPrice(price, discountRate) {
  return price * (1 - discountRate);
}
console.log(pureCalcPrice(100, 0.1)); // Always 90
console.log(pureCalcPrice(100, 0.1)); // Always 90 ✨

// ❌ IMPURE — mutates input
function impureAddItem(cart, item) {
  cart.push(item); // Modifies the original array!
  return cart;
}

// ✅ PURE — returns new array
function pureAddItem(cart, item) {
  return [...cart, item]; // New array, original untouched
}

const myCart = ["Apple", "Banana"];
const newCart = pureAddItem(myCart, "Cherry");
console.log("\nOriginal:", myCart);   // ["Apple", "Banana"] unchanged!
console.log("New:", newCart);          // ["Apple", "Banana", "Cherry"]

// Pure function — easy to test!
function calculateGrade(score) {
  if (score >= 90) return "A";
  if (score >= 80) return "B";
  if (score >= 70) return "C";
  if (score >= 60) return "D";
  return "F";
}

// Testing is trivial:
console.log("\nGrade tests:");
console.log(calculateGrade(95) === "A" ? "✅" : "❌", "95 → A");
console.log(calculateGrade(85) === "B" ? "✅" : "❌", "85 → B");
console.log(calculateGrade(50) === "F" ? "✅" : "❌", "50 → F");

// Memoization — caching pure function results
function memoize(fn) {
  const cache = new Map();
  return (...args) => {
    const key = JSON.stringify(args);
    if (cache.has(key)) {
      console.log("  Cache hit! ⚡");
      return cache.get(key);
    }
    const result = fn(...args);
    cache.set(key, result);
    return result;
  };
}

const memoizedCalc = memoize(pureCalcPrice);
console.log("\nFirst call:", memoizedCalc(100, 0.2));  // Calculates
console.log("Second call:", memoizedCalc(100, 0.2));    // Cache hit!
```

Output:

```
90
90

Original: ["Apple", "Banana"]
New: ["Apple", "Banana", "Cherry"]

Grade tests:
✅ 95 → A
✅ 85 → B
✅ 50 → F

First call: 80
  Cache hit! ⚡
Second call: 80
```
