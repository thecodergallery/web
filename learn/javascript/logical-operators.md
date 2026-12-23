# Logical Operators

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/logical-operators

Logical operators combine multiple conditions. Think of them as the **"and," "or," and "not"** of decision-making. 🧠

**`&&` (AND)** — BOTH must be true
Like needing BOTH a ticket AND an ID to enter a club.

**`||` (OR)** — At least ONE must be true
Like a restaurant that accepts cash OR card.

**`!` (NOT)** — Flips true↔false
Like flipping a light switch.

**Short-circuit evaluation (sneaky but useful):**
- `&&` stops at the first falsy value
- `||` stops at the first truthy value

This is used all the time in React and modern JS:
`user && user.name` — only access name if user exists!
`username || "Guest"` — use "Guest" if username is empty!

## Example

```js
// AND (&&) — both must be true
const age = 25;
const hasID = true;
console.log(age >= 18 && hasID); // true (both true)
console.log(age >= 18 && !hasID); // false (second is false)

// OR (||) — at least one must be true
const hasCash = false;
const hasCard = true;
console.log(hasCash || hasCard); // true (one is true)

// NOT (!) — flips the value
console.log(!true);   // false
console.log(!false);  // true
console.log(!0);      // true  (0 is falsy)
console.log(!"");     // true  ("" is falsy)
console.log(!"hello"); // false ("hello" is truthy)

// Short-circuit magic ✨
const user = null;
console.log(user && user.name); // null (stops early, no error!)

const username = "";
console.log(username || "Guest"); // "Guest" (fallback!)

// Real-world: Login check
const isLoggedIn = true;
const isAdmin = false;
console.log("Can access dashboard:", isLoggedIn);
console.log("Can access admin panel:", isLoggedIn && isAdmin);
```

Output:

```
true
false
true
false
true
true
true
false
null
Guest
Can access dashboard: true
Can access admin panel: false
```
