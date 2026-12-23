# Data Types: Strings, Numbers, Booleans

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/data-types-strings-numbers-booleans

JavaScript has **7 primitive data types**. Think of them as different types of containers:

**📝 String** — Text. Wrap in quotes (single, double, or backticks).
`"Hello"`, `'World'`, `\`Template\``

**🔢 Number** — Any number. Integers AND decimals. No separate "float" type!
`42`, `3.14`, `-7`, `Infinity`

**✅ Boolean** — Just two values: `true` or `false`. Like a light switch.

Think of data types like this:
- Strings are like **sticky notes** 📝 — they hold text messages
- Numbers are like a **calculator display** 🔢 — they hold numeric values
- Booleans are like a **light switch** 💡 — on or off, nothing in between

Use `typeof` to check what type a value is — like checking the label on a box.

## Example

```js
// Strings — text wrapped in quotes
const greeting = "Hello, World!";
const name = 'Alex'; // single quotes work too
const message = `Welcome, ${name}!`; // template literal (backticks)

// Numbers — integers and decimals
const age = 25;
const price = 9.99;
const negative = -42;
const infinity = Infinity; // yep, this exists!

// Booleans — true or false
const isStudent = true;
const hasGraduated = false;

// typeof — check the type
console.log(typeof greeting);  // "string"
console.log(typeof age);       // "number"
console.log(typeof isStudent); // "boolean"

// Fun fact: typeof NaN is... "number" 🤯
console.log(typeof NaN); // "number" (JavaScript is weird sometimes)
```

Output:

```
string
number
boolean
number
```
