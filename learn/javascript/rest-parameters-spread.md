# Rest Parameters & Spread

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/rest-parameters-spread

The `...` operator (three dots) is one of the most powerful features in modern JavaScript. It does TWO things depending on context:

**Rest Parameters** (`...` in function definition) — "Gather up the remaining arguments into an array"
`function sum(...numbers) { }` — numbers becomes an array of all arguments

**Spread Operator** (`...` when calling/using) — "Spread out an array into individual elements"
`Math.max(...[1, 2, 3])` — same as `Math.max(1, 2, 3)`

**Analogy:**
- **Rest** = packing a suitcase (gathering items into one bag) 🧳
- **Spread** = unpacking a suitcase (spreading items out) 👕👖🧦

**Common uses of spread:**
- Copy arrays: `[...original]`
- Merge arrays: `[...arr1, ...arr2]`
- Copy objects: `{...original}`
- Merge objects: `{...defaults, ...custom}`

## Example

```js
// Rest parameters — gather arguments into an array
function sum(...numbers) {
  return numbers.reduce((total, n) => total + n, 0);
}
console.log(sum(1, 2, 3));        // 6
console.log(sum(10, 20, 30, 40)); // 100

// Rest with named params (rest must be last!)
function introduce(greeting, ...names) {
  names.forEach(name => console.log(`${greeting}, ${name}!`));
}
introduce("Hello", "Alex", "Sam", "Jo");

// Spread — unpack arrays
const nums = [3, 7, 1, 9, 4];
console.log("\nMax:", Math.max(...nums)); // 9

// Copy & merge arrays
const front = ["HTML", "CSS", "JS"];
const back = ["Node", "Python"];
const fullStack = [...front, ...back];
console.log("Full stack:", fullStack);

// Copy & merge objects
const defaults = { theme: "light", lang: "en", fontSize: 14 };
const userPrefs = { theme: "dark", fontSize: 18 };
const settings = { ...defaults, ...userPrefs }; // userPrefs overrides!
console.log("\nSettings:", settings);
```

Output:

```
6
100
Hello, Alex!
Hello, Sam!
Hello, Jo!

Max: 9
Full stack: ["HTML", "CSS", "JS", "Node", "Python"]

Settings: { theme: "dark", lang: "en", fontSize: 18 }
```
