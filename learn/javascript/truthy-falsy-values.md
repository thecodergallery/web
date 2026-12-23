# Truthy & Falsy Values

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/truthy-falsy-values

In JavaScript, every single value has a hidden boolean identity. When you put a value in an `if` condition, JavaScript secretly converts it to `true` or `false`. 🎭

**Falsy values (there are only 8!):**
`false`, `0`, `-0`, `0n`, `""`, `null`, `undefined`, `NaN`

Everything else is **truthy**. Yes, everything. Even weird things.

**Surprisingly truthy:**
- `"0"` (a string with zero) ✅ truthy
- `" "` (a space) ✅ truthy
- `[]` (empty array) ✅ truthy
- `{}` (empty object) ✅ truthy
- `"false"` (the STRING "false") ✅ truthy

**Why this matters:** You'll use truthy/falsy checks everywhere:
- Checking if a user entered something
- Checking if data was loaded
- Default values with `||` and `??`

The **nullish coalescing operator `??`** only treats `null` and `undefined` as "empty" — it's more precise than `||`.

## Example

```js
// Falsy values — all 8 of them
console.log("--- Falsy values ---");
console.log(Boolean(false));     // false
console.log(Boolean(0));         // false
console.log(Boolean(""));        // false (empty string)
console.log(Boolean(null));      // false
console.log(Boolean(undefined)); // false
console.log(Boolean(NaN));       // false

// Surprisingly truthy!
console.log("\n--- Surprisingly truthy ---");
console.log(Boolean("0"));      // true! (non-empty string)
console.log(Boolean(" "));      // true! (space is a character)
console.log(Boolean([]));       // true! (empty array)
console.log(Boolean({}));       // true! (empty object)
console.log(Boolean("false"));  // true! (it's a string, not boolean)

// Practical usage in if statements
const username = "";
if (username) {
  console.log("Hello, " + username);
} else {
  console.log("Please enter a username"); // This runs!
}

// || vs ?? for defaults
const count = 0;
console.log(count || 10);  // 10  (0 is falsy, so || uses fallback)
console.log(count ?? 10);  // 0   (?? only checks null/undefined)
```

Output:

```
--- Falsy values ---
false
false
false
false
false
false

--- Surprisingly truthy ---
true
true
true
true
true
Please enter a username
10
0
```
