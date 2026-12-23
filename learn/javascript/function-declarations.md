# Function Declarations

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/function-declarations

Functions are **reusable recipes**. You write the instructions once, then call them whenever you need them. 📝

**Why functions matter:**
- **DRY** — Don't Repeat Yourself
- **Organization** — Break complex problems into smaller pieces
- **Reusability** — Write once, use everywhere
- **Abstraction** — Hide complex details behind a simple name

**Anatomy:**
```
function name(parameters) {
  // recipe steps
  return result;
}
```

**Hoisting:** Function declarations are "hoisted" — you can call them BEFORE they're defined in your code. JavaScript reads ahead! 📖

**Try it yourself:** Write a function that takes a name and returns a personalized greeting based on the time of day.

## Example

```js
// Function declaration
function greet(name) {
  return "Hello, " + name + "! 👋";
}

console.log(greet("Alex"));
console.log(greet("Sam"));

// Functions can do complex things
function calculateBMI(weight, height) {
  const bmi = weight / (height * height);
  let category;
  
  if (bmi < 18.5) category = "Underweight";
  else if (bmi < 25) category = "Normal";
  else if (bmi < 30) category = "Overweight";
  else category = "Obese";
  
  return { bmi: bmi.toFixed(1), category };
}

const result = calculateBMI(70, 1.75);
console.log(`BMI: ${result.bmi} (${result.category})`);

// Hoisting — this works because of function declaration
console.log(add(5, 3)); // Works even though add is defined below!

function add(a, b) {
  return a + b;
}

// Functions without return give back undefined
function logMessage(msg) {
  console.log("LOG:", msg);
  // no return statement
}
const output = logMessage("test");
console.log("Return value:", output); // undefined
```

Output:

```
Hello, Alex! 👋
Hello, Sam! 👋
BMI: 22.9 (Normal)
8
LOG: test
Return value: undefined
```
