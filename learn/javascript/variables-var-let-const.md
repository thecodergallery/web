# Variables: var, let, const

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/variables-var-let-const

Variables are like **labeled boxes** where you store stuff. Imagine moving into a new apartment:
- A box labeled "Kitchen stuff" 📦
- A box labeled "Books" 📚
- A box labeled "DO NOT OPEN" 🔒

JavaScript has three ways to create boxes:

**`var`** — The old way. Like a box with no lock — anyone can move it anywhere. Avoid it in modern code.

**`let`** — The modern way. A box you can open and change the contents, but it stays in its room (block scope).

**`const`** — A sealed box. Once you put something in, you can't replace it. Use this by default!

**Rule of thumb:** Use `const` unless you NEED to reassign. Then use `let`. Never use `var` (it's 2026, we've evolved 🦖➡️🦅).

## Example

```js
// const — can't be reassigned (use by default!)
const PI = 3.14159;
const APP_NAME = "CoderGallery";
console.log(APP_NAME); // "CoderGallery"

// let — can be reassigned
let score = 0;
console.log("Initial score:", score);
score = 100; // Totally fine!
console.log("Updated score:", score);

// var — the dinosaur 🦕 (avoid this!)
var oldSchool = "I'm from the past";

// This would cause an ERROR:
// PI = 3.14; // ❌ TypeError: Assignment to constant

// const with objects — you CAN modify properties
const user = { name: "Alex" };
user.name = "Sam"; // This works! (we changed contents, not the box)
console.log(user.name); // "Sam"
```

Output:

```
CoderGallery
Initial score: 0
Updated score: 100
Sam
```
