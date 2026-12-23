# Break & Continue

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/break-continue

`break` and `continue` give you **fine-grained control** over loops — like having a fast-forward and skip button on a remote control. 🎮

**`break`** — "STOP! I'm done with this loop."
Exits the loop immediately, no more iterations.

**`continue`** — "Skip this one, move to the next."
Skips the rest of the current iteration and jumps to the next one.

**Real-life analogy:**
Imagine checking your email:
- **`continue`** = "This is spam, skip to next email"
- **`break`** = "Found the email I was looking for, stop checking"

**Best practices:**
- Use `break` to exit early when you've found what you need
- Use `continue` to skip items that don't meet criteria
- Don't overuse them — they can make code harder to follow

**Try it yourself:** Find the first number divisible by 7 in an array using break.

## Example

```js
// break — stop the loop early
console.log("Finding first even number:");
const numbers = [1, 3, 5, 4, 7, 9];
for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] % 2 === 0) {
    console.log("Found it:", numbers[i], "at index", i);
    break; // Stop searching!
  }
  console.log("Checked:", numbers[i], "(odd, keep looking)");
}

// continue — skip certain items
console.log("\nPrinting only odd numbers:");
for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) continue; // Skip even numbers
  console.log(i);
}

// Real-world: Process valid orders only
console.log("\nProcessing orders:");
const orders = [
  { id: 1, status: "paid" },
  { id: 2, status: "cancelled" },
  { id: 3, status: "paid" },
  { id: 4, status: "pending" },
  { id: 5, status: "paid" },
];

for (const order of orders) {
  if (order.status !== "paid") {
    console.log(`  Order #${order.id}: Skipped (${order.status})`);
    continue;
  }
  console.log(`  Order #${order.id}: ✅ Shipped!`);
}
```

Output:

```
Finding first even number:
Checked: 1 (odd, keep looking)
Checked: 3 (odd, keep looking)
Checked: 5 (odd, keep looking)
Found it: 4 at index 3

Printing only odd numbers:
1
3
5
7
9

Processing orders:
  Order #1: ✅ Shipped!
  Order #2: Skipped (cancelled)
  Order #3: ✅ Shipped!
  Order #4: Skipped (pending)
  Order #5: ✅ Shipped!
```
