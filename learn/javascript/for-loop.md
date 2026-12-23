# For Loop

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/for-loop

The `for` loop is the **workhorse** of JavaScript loops. When you know how many times you want to repeat something, this is your go-to. 🐎

**Anatomy of a for loop:**
`for (initialization; condition; update)`

1. **Initialization** — runs once before everything: `let i = 0`
2. **Condition** — checked before each iteration: `i < 5`
3. **Update** — runs after each iteration: `i++`

**Think of it like doing push-ups:**
"Start at 0, keep going while under 10, add 1 each time."

**Common patterns:**
- Counting up: `for (let i = 0; i < 10; i++)`
- Counting down: `for (let i = 10; i > 0; i--)`
- Skip by 2: `for (let i = 0; i < 10; i += 2)`
- Loop through an array: `for (let i = 0; i < arr.length; i++)`

**Try it yourself:** Print a multiplication table for the number 7.

## Example

```js
// Basic for loop — counting to 5
for (let i = 1; i <= 5; i++) {
  console.log("Count:", i);
}

// Looping through an array
const fruits = ["🍎 Apple", "🍌 Banana", "🍒 Cherry", "🍇 Grape"];
for (let i = 0; i < fruits.length; i++) {
  console.log(`Fruit #${i + 1}: ${fruits[i]}`);
}

// Counting backwards (countdown!)
console.log("\n🚀 Launch countdown:");
for (let i = 5; i >= 1; i--) {
  console.log(i + "...");
}
console.log("LIFTOFF! 🚀");

// Real-world: Calculate total
const prices = [9.99, 24.99, 4.99, 19.99];
let total = 0;
for (let i = 0; i < prices.length; i++) {
  total += prices[i];
}
console.log("\nTotal: $" + total.toFixed(2));
```

Output:

```
Count: 1
Count: 2
Count: 3
Count: 4
Count: 5
Fruit #1: 🍎 Apple
Fruit #2: 🍌 Banana
Fruit #3: 🍒 Cherry
Fruit #4: 🍇 Grape

🚀 Launch countdown:
5...
4...
3...
2...
1...
LIFTOFF! 🚀

Total: $59.96
```
