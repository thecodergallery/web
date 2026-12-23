# More Array Iteration Methods

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/more-array-iteration-methods

Beyond the big three (map/filter/reduce), arrays have more iteration methods. Each has a specific job! 🛠️

**`forEach()`** — Do something with each element (no return value)
**`find()`** — Get the FIRST element that matches
**`findIndex()`** — Get the INDEX of the first match
**`some()`** — Do ANY elements match? (returns boolean)
**`every()`** — Do ALL elements match? (returns boolean)
**`sort()`** — Sort elements (mutates the array! ⚠️)
**`flat()`** — Flatten nested arrays
**`flatMap()`** — Map + flatten in one step

**When to use what:**
- Need to transform? → `map()`
- Need to find one item? → `find()`
- Need to check a condition? → `some()` / `every()`
- Need side effects (logging, DOM updates)? → `forEach()`

## Example

```js
const products = [
  { name: "Laptop", price: 999, inStock: true },
  { name: "Phone", price: 699, inStock: true },
  { name: "Tablet", price: 449, inStock: false },
  { name: "Watch", price: 299, inStock: true },
  { name: "Earbuds", price: 149, inStock: true },
];

// find — first match
const expensive = products.find(p => p.price > 900);
console.log("First expensive:", expensive.name);

// findIndex — position of first match
const tabletIndex = products.findIndex(p => p.name === "Tablet");
console.log("Tablet is at index:", tabletIndex);

// some — does ANY item match?
const hasOutOfStock = products.some(p => !p.inStock);
console.log("\nAny out of stock?", hasOutOfStock); // true

// every — do ALL items match?
const allAffordable = products.every(p => p.price < 1000);
console.log("All under $1000?", allAffordable); // true

// sort — careful, it mutates! ⚠️
const prices = products.map(p => p.price);
const sorted = [...prices].sort((a, b) => a - b); // Copy first!
console.log("\nSorted prices:", sorted);

// flat — flatten nested arrays
const nested = [[1, 2], [3, 4], [5, [6, 7]]];
console.log("\nFlat:", nested.flat());      // 1 level
console.log("Deep flat:", nested.flat(2));    // 2 levels

// includes — simple existence check
console.log("\nHas 699?", prices.includes(699));
```

Output:

```
First expensive: Laptop
Tablet is at index: 2

Any out of stock? true
All under $1000? true

Sorted prices: [149, 299, 449, 699, 999]

Flat: [1, 2, 3, 4, 5, [6, 7]]
Deep flat: [1, 2, 3, 4, 5, 6, 7]

Has 699? true
```
