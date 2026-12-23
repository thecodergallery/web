# Comparison Operators

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/comparison-operators

Comparison operators ask yes/no questions about values and return `true` or `false`. They're the foundation of all decision-making in code. 🤔

**The operators:**
- `==` Equal (loose — does type coercion)
- `===` Strict equal (no coercion — USE THIS!)
- `!=` Not equal (loose)
- `!==` Strict not equal (USE THIS!)
- `>` Greater than
- `<` Less than
- `>=` Greater than or equal
- `<=` Less than or equal

**The #1 rule:** Always use `===` and `!==` (strict equality). The loose versions (`==` and `!=`) do weird type coercion that leads to bugs.

**Famous gotcha:**
`"5" == 5` is `true` (loose — converts string to number)
`"5" === 5` is `false` (strict — different types!)

Using `==` is like asking "are these kinda the same?" while `===` asks "are these EXACTLY the same?"

## Example

```js
// Strict vs Loose equality — this matters A LOT
console.log(5 === 5);     // true  (same value, same type)
console.log("5" === 5);   // false (different types!)
console.log("5" == 5);    // true  (loose — coerces types) 🚩

// Comparison operators
console.log(10 > 5);      // true
console.log(10 < 5);      // false
console.log(10 >= 10);    // true  (greater OR equal)
console.log(10 <= 9);     // false

// Strict not equal
console.log(5 !== "5");   // true (different types)
console.log(5 !== 5);     // false (same!)

// Comparing strings (alphabetical order)
console.log("apple" < "banana");  // true (a comes before b)
console.log("Zebra" < "apple");   // true (uppercase < lowercase!)

// Real-world: Age verification 🎫
const userAge = 17;
const canVote = userAge >= 18;
const canDrive = userAge >= 16;
console.log("Can vote:", canVote);   // false
console.log("Can drive:", canDrive); // true
```

Output:

```
true
false
true
false
true
false
true
false
true
true
true
Can vote: false
Can drive: true
```
