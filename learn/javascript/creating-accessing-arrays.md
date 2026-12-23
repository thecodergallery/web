# Creating & Accessing Arrays

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/creating-accessing-arrays

Arrays are **ordered lists** of values. Think of them as a numbered shelf where each slot holds something. 📚

**Key facts:**
- Zero-indexed: first item is at position 0 (not 1!)
- Can hold ANY type of value — even mixed types
- Dynamic size — they grow and shrink as needed
- Technically objects under the hood (everything in JS is!)

**Creating arrays:**
- Array literal: `[1, 2, 3]` (use this!)
- Array constructor: `new Array(3)` (avoid this)
- Array.from(): `Array.from("hello")` → `["h","e","l","l","o"]`
- Array.of(): `Array.of(1, 2, 3)`

**Accessing elements:**
- By index: `arr[0]`
- Last element: `arr[arr.length - 1]` or `arr.at(-1)`
- Destructuring: `const [first, second] = arr`

## Example

```js
// Creating arrays
const fruits = ["🍎", "🍌", "🍒", "🍇", "🍊"];
const mixed = [42, "hello", true, null, [1, 2]]; // Mixed types!
const empty = [];

// Accessing elements (zero-indexed!)
console.log("First:", fruits[0]);     // 🍎
console.log("Third:", fruits[2]);     // 🍒
console.log("Last:", fruits[fruits.length - 1]); // 🍊
console.log("Last (modern):", fruits.at(-1));     // 🍊

// Array length
console.log("Total fruits:", fruits.length); // 5

// Destructuring — extract values elegantly
const [first, second, ...rest] = fruits;
console.log("\nFirst:", first);   // 🍎
console.log("Second:", second);    // 🍌
console.log("Rest:", rest);        // ["🍒", "🍇", "🍊"]

// Checking arrays
console.log("\nIs array?", Array.isArray(fruits)); // true
console.log("Includes 🍌?", fruits.includes("🍌")); // true
console.log("Index of 🍒:", fruits.indexOf("🍒"));   // 2

// Array.from — create arrays from other things
const letters = Array.from("JavaScript");
console.log("\nLetters:", letters.slice(0, 4).join(", "));
```

Output:

```
First: 🍎
Third: 🍒
Last: 🍊
Last (modern): 🍊
Total fruits: 5

First: 🍎
Second: 🍌
Rest: ["🍒", "🍇", "🍊"]

Is array? true
Includes 🍌? true
Index of 🍒: 2

Letters: J, a, v, a
```
