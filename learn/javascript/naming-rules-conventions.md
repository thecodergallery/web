# Naming Rules & Conventions

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/naming-rules-conventions

Naming variables is like naming a pet — there are rules, and there are *good practices*. 🐾

**Hard Rules (JavaScript enforces these):**
- ✅ Can contain letters, digits, underscores `_`, dollar sign `$`
- ✅ Must START with a letter, `_`, or `$`
- ❌ Cannot start with a number
- ❌ Cannot use reserved words (`let`, `const`, `function`, etc.)
- ⚡ Case-sensitive: `myVar` ≠ `myvar`

**Conventions (developers agree on these):**
- **camelCase** for variables: `firstName`, `totalScore`, `isActive`
- **UPPER_SNAKE_CASE** for constants: `MAX_SIZE`, `API_URL`
- **PascalCase** for classes: `UserProfile`, `ShoppingCart`
- Use **descriptive names**: `userAge` not `x`, `totalPrice` not `tp`

**The golden rule:** Code is read WAY more than it's written. Name things so a stranger (or future-you) can understand them at a glance.

## Example

```js
// ✅ Good variable names
const firstName = "Alex";
const userAge = 25;
const isLoggedIn = true;
const MAX_RETRIES = 3;
const totalPrice = 49.99;

// ❌ Bad variable names (don't do this!)
// const x = "Alex";        // What is x??
// const tp = 49.99;        // Total price? Toilet paper?
// const data = true;       // What data?!

// ❌ These would cause ERRORS
// const 2fast = "nope";    // Can't start with number
// const my-var = "nope";   // No hyphens allowed
// const let = "nope";      // 'let' is reserved

// ✅ Valid but unusual
const _private = "underscore prefix";
const $money = 100;
const camelCaseIsKing = true;

console.log(firstName, "is", userAge, "years old");
console.log("Logged in:", isLoggedIn);
console.log("Max retries:", MAX_RETRIES);
```

Output:

```
Alex is 25 years old
Logged in: true
Max retries: 3
```
