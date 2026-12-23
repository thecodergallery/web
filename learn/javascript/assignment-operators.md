# Assignment Operators

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/assignment-operators

Assignment operators are shortcuts for updating values. Instead of writing the long way, you get a nice shorthand. 📝

**Think of it like a running tab at a restaurant:**
- You start with a bill of $0
- Add an appetizer: `bill += 12` (same as `bill = bill + 12`)
- Add a main course: `bill += 25`
- Apply a 10% discount: `bill *= 0.9`

**The operators:**
- `=` Assign
- `+=` Add and assign
- `-=` Subtract and assign
- `*=` Multiply and assign
- `/=` Divide and assign
- `%=` Modulo and assign
- `**=` Exponent and assign

**Try it yourself:** Simulate a bank account — start with $1000, make some deposits and withdrawals using assignment operators.

## Example

```js
// Without shorthand (the long way)
let score = 100;
score = score + 10; // tedious!
console.log(score); // 110

// With shorthand (the cool way 😎)
let points = 100;
points += 10;   // Same as: points = points + 10
console.log("After +10:", points); // 110

points -= 25;   // Subtract 25
console.log("After -25:", points); // 85

points *= 2;    // Double it!
console.log("After x2:", points);  // 170

points /= 10;   // Divide by 10
console.log("After /10:", points); // 17

// Real-world: Shopping cart 🛒
let cart = 0;
cart += 29.99;  // T-shirt
cart += 59.99;  // Jeans
cart += 12.99;  // Socks
console.log("Subtotal: $" + cart.toFixed(2));
cart *= 0.9;    // 10% discount!
console.log("After 10% off: $" + cart.toFixed(2));
```

Output:

```
110
After +10: 110
After -25: 85
After x2: 170
After /10: 17
Subtotal: $102.97
After 10% off: $92.67
```
