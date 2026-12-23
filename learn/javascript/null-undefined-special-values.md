# Null, Undefined & Special Values

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/null-undefined-special-values

Meet the "nothing" twins of JavaScript — they look similar but mean different things! 👯

**`undefined`** — "I exist, but nobody gave me a value yet."
Like an empty box that was never filled. JavaScript gives this automatically.

**`null`** — "I was intentionally set to nothing."
Like a box with a note that says "empty on purpose." YOU set this.

**Analogy:** Imagine a hotel check-in form:
- `undefined` = a field you forgot to fill in
- `null` = a field where you wrote "N/A"

**Other special values:**
- `NaN` — "Not a Number" (but ironically, typeof says it IS a number 🤪)
- `Infinity` — what you get dividing by zero
- `-Infinity` — the negative version

**Try it yourself:** Create a variable without assigning a value. Then check its type!

## Example

```js
// undefined — no value assigned
let mystery;
console.log(mystery);        // undefined
console.log(typeof mystery); // "undefined"

// null — intentionally empty
let selectedUser = null;
console.log(selectedUser);        // null
console.log(typeof selectedUser); // "object" (a famous JS bug! 🐛)

// NaN — Not a Number
console.log("hello" * 2);    // NaN
console.log(NaN === NaN);    // false (NaN isn't equal to itself! 🤯)
console.log(isNaN("hello")); // true

// Infinity
console.log(1 / 0);   // Infinity
console.log(-1 / 0);  // -Infinity

// Checking for null/undefined
let value = null;
console.log(value == null);      // true
console.log(value === null);     // true
console.log(value == undefined); // true (loose equality)
```

Output:

```
undefined
undefined
null
object
NaN
false
true
Infinity
-Infinity
true
true
true
```
