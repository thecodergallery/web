# Type Conversion & Coercion

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/type-conversion-coercion

JavaScript is *very* flexible with types — sometimes too flexible. It'll try to convert types automatically, which can lead to hilarious (and terrifying) results. 😱

**Type Conversion (Explicit)** — YOU tell JavaScript to convert:
- `String(42)` → `"42"`
- `Number("42")` → `42`
- `Boolean(1)` → `true`

**Type Coercion (Implicit)** — JavaScript converts FOR you (sneaky!):
- `"5" + 3` → `"53"` (number becomes string! 😤)
- `"5" - 3` → `2` (string becomes number! 🤷)
- `"5" * "2"` → `10` (both become numbers!)

**The `+` operator is the troublemaker:** It concatenates strings AND adds numbers. When in doubt, it picks string concatenation. This is why experienced devs always convert explicitly!

**Truthy/Falsy preview:** Every value in JavaScript is either "truthy" or "falsy" when converted to boolean. We'll dive deeper into this in the Control Flow module!

## Example

```js
// Explicit conversion — YOU control it
console.log(String(42));        // "42"
console.log(Number("42"));     // 42
console.log(Boolean(1));        // true
console.log(Boolean(0));        // false
console.log(Boolean(""));       // false
console.log(Boolean("hello"));  // true

// Implicit coercion — JavaScript's "helpful" guessing
console.log("5" + 3);    // "53" 😱 (concatenation wins!)
console.log("5" - 3);    // 2   (subtraction forces number)
console.log("5" * "2");  // 10  (multiplication forces number)
console.log(true + 1);   // 2   (true becomes 1)
console.log(false + 1);  // 1   (false becomes 0)

// The famous interview question:
console.log("" + 1 + 0);   // "10" (string concat)
console.log("" - 1 + 0);   // -1   (math mode)
console.log(true + false);  // 1    (1 + 0)
console.log([] + []);       // ""   (two empty arrays = empty string!)
```

Output:

```
"42"
42
true
false
false
true
"53"
2
10
2
1
"10"
-1
1
""
```
