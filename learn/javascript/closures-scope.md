# Closures & Scope

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/closures-scope

**Scope** determines where variables are accessible. **Closures** are functions that remember their birth environment even after leaving it. 🧠

**Types of scope:**
- **Global** — accessible everywhere
- **Function** — accessible only inside the function
- **Block** — accessible only inside {} (let/const)

**Closures explained:**
When a function is created inside another function, it "closes over" the outer function's variables. Even after the outer function returns, the inner function still has access!

**Real-life analogy:**
A closure is like a backpack 🎒. When you graduate from school (outer function returns), you still have the knowledge in your backpack (closed-over variables).

**Common uses:**
- Data privacy
- Factory functions
- Memoization
- Module pattern

## Example

```js
// Scope demonstration
let globalVar = "I'm global! 🌍";

function outer() {
  let outerVar = "I'm from outer 🏠";
  
  function inner() {
    let innerVar = "I'm from inner 🏠🔑";
    console.log(globalVar);  // ✅ Can access global
    console.log(outerVar);   // ✅ Can access outer (closure!)
    console.log(innerVar);   // ✅ Can access own
  }
  
  inner();
  // console.log(innerVar); // ❌ Error! Can't access inner
}
outer();

// Closure in action — function factory
function createMultiplier(factor) {
  // 'factor' is "closed over" — remembered!
  return (number) => number * factor;
}

const double = createMultiplier(2);
const triple = createMultiplier(3);
console.log("\nDouble 5:", double(5));  // 10
console.log("Triple 5:", triple(5));    // 15

// Closure for data privacy — counter
function createCounter() {
  let count = 0; // Private! Can't be accessed directly
  
  return {
    increment: () => ++count,
    decrement: () => --count,
    getCount: () => count,
  };
}

const counter = createCounter();
counter.increment();
counter.increment();
counter.increment();
counter.decrement();
console.log("\nCount:", counter.getCount()); // 2
// console.log(counter.count); // undefined — it's private!

// Classic closure gotcha (interview favorite!)
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log("var:", i), 100); // 3, 3, 3 — WAT?!
}

for (let j = 0; j < 3; j++) {
  setTimeout(() => console.log("let:", j), 200); // 0, 1, 2 — correct!
}
```

Output:

```
I'm global! 🌍
I'm from outer 🏠
I'm from inner 🏠🔑

Double 5: 10
Triple 5: 15

Count: 2
var: 3
var: 3
var: 3
let: 0
let: 1
let: 2
```
