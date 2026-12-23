# Arithmetic Operators

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/arithmetic-operators

Arithmetic operators are your basic math toolkit. If JavaScript was a calculator, these would be all the buttons. 🧮

**The operators:**
- `+` Addition
- `-` Subtraction
- `*` Multiplication
- `/` Division
- `%` Modulo (remainder) — the underrated hero!
- `**` Exponentiation (power)
- `++` Increment
- `--` Decrement

**Modulo is secretly amazing:** `%` gives you the remainder of division. "What's left over?" Use it to:
- Check if a number is even: `num % 2 === 0`
- Wrap around values (like a clock): `hour % 12`
- Alternate patterns: `index % 2` for zebra-striped tables

**Try it yourself:** Create a tip calculator that takes a bill amount and calculates 15%, 18%, and 20% tips.

## Example

```js
// Basic arithmetic — your math superpowers! 🦸
console.log(10 + 3);   // 13 — Addition
console.log(10 - 3);   // 7  — Subtraction
console.log(10 * 3);   // 30 — Multiplication
console.log(10 / 3);   // 3.333... — Division
console.log(10 % 3);   // 1  — Remainder (modulo)
console.log(2 ** 10);  // 1024 — Exponentiation (2 to the power of 10)

// Modulo magic — checking even/odd
const num = 7;
console.log(num % 2 === 0 ? "Even" : "Odd"); // "Odd"

// Increment & Decrement
let count = 5;
count++;  // count is now 6
console.log(count); // 6
count--;  // count is now 5
console.log(count); // 5

// Real-world: Calculate a tip 💰
const bill = 50;
const tip15 = bill * 0.15;
const tip20 = bill * 0.20;
console.log("15% tip:", tip15, "| Total:", bill + tip15);
console.log("20% tip:", tip20, "| Total:", bill + tip20);
```

Output:

```
13
7
30
3.3333333333333335
1
1024
Odd
6
5
15% tip: 7.5 | Total: 57.5
20% tip: 10 | Total: 60
```
