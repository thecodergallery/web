# While Loop

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/while-loop

The `while` loop is like a **bouncer at a club** — it keeps checking a condition, and as long as it's true, the code keeps running. 🚪

**Use while when:**
- You don't know exactly how many iterations you need
- You're waiting for something to happen
- You're processing data until a condition is met

**Syntax:** `while (condition) { // do stuff }`

**⚠️ DANGER: Infinite loops!**
If the condition never becomes false, your loop runs forever and crashes the browser. Always make sure something inside the loop moves toward making the condition false!

**Think of it like this:**
"While there's food on my plate, keep eating."
Eventually the plate is empty (condition becomes false) and you stop.

**Try it yourself:** Write a while loop that generates random numbers until it gets one above 0.9.

## Example

```js
// Basic while loop
let count = 1;
while (count <= 5) {
  console.log("While count:", count);
  count++; // Don't forget this! ⚠️
}

// Real-world: Password attempt limiter
let attempts = 3;
const correctPin = 1234;
let enteredPin = 0000; // Simulating wrong guess

while (attempts > 0 && enteredPin !== correctPin) {
  console.log(`Wrong PIN! ${attempts} attempts left`);
  attempts--;
  if (attempts === 1) enteredPin = 1234; // Finally got it right!
}
if (enteredPin === correctPin) {
  console.log("Access granted! ✅");
}

// While with unknown iterations
let sum = 0;
let num = 1;
while (sum < 100) {
  sum += num;
  num++;
}
console.log(`\nSum reached ${sum} after adding numbers 1 to ${num - 1}`);

// Halving until small
let value = 1000;
let steps = 0;
while (value > 1) {
  value /= 2;
  steps++;
}
console.log(`1000 halved ${steps} times to reach ${value.toFixed(4)}`);
```

Output:

```
While count: 1
While count: 2
While count: 3
While count: 4
While count: 5
Wrong PIN! 3 attempts left
Wrong PIN! 2 attempts left
Access granted! ✅

Sum reached 105 after adding numbers 1 to 14
1000 halved 10 times to reach 0.9766
```
