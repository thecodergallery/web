# Parameters, Return Values & Defaults

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/parameters-return-values-defaults

Parameters are the **inputs** to your function recipe, and return values are the **output**. Like a blender — you put in fruit (parameters), press blend, and get a smoothie (return value). 🍹

**Default Parameters:** Give parameters a fallback value in case nothing is passed:
`function greet(name = "stranger") { ... }`

This prevents `undefined` disasters and makes functions more robust.

**Multiple returns:** A function can have multiple return statements (usually inside if/else), but only ONE executes per call.

**Returning objects:** Use parentheses with arrow functions to return an object literal:
`const makeUser = (name) => ({ name, role: "user" });`

Without the parens, JavaScript thinks {} is a code block, not an object!

## Example

```js
// Default parameters — fallback values
function createProfile(name, role = "Student", level = 1) {
  return `${name} | ${role} | Level ${level}`;
}

console.log(createProfile("Alex"));               // Uses all defaults
console.log(createProfile("Sam", "Teacher"));      // Override role
console.log(createProfile("Jo", "Admin", 99));     // Override both

// Multiple return paths
function getDiscount(memberType) {
  if (memberType === "VIP") return 0.20;
  if (memberType === "Regular") return 0.10;
  if (memberType === "New") return 0.05;
  return 0; // Default: no discount
}

const discount = getDiscount("VIP");
console.log(`\nDiscount: ${discount * 100}%`);

// Returning objects from arrow functions
const makeUser = (name, age) => ({ 
  name, 
  age, 
  joined: new Date().getFullYear(),
  greeting: `Hi, I'm ${name}!`
});

const user = makeUser("Alex", 25);
console.log(user);

// Functions that return functions (!) 🤯
function multiplier(factor) {
  return (number) => number * factor;
}

const triple = multiplier(3);
const quadruple = multiplier(4);
console.log(triple(10));    // 30
console.log(quadruple(10)); // 40
```

Output:

```
Alex | Student | Level 1
Sam | Teacher | Level 1
Jo | Admin | Level 99

Discount: 20%
{ name: 'Alex', age: 25, joined: 2026, greeting: "Hi, I'm Alex!" }
30
40
```
