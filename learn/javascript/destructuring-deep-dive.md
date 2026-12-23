# Destructuring Deep Dive

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/destructuring-deep-dive

Destructuring is the art of **unpacking values** from arrays or properties from objects into individual variables. It's used in almost every React component! 🎁

**Array destructuring:**
- Basic: `const [a, b] = [1, 2]`
- Skip elements: `const [, , third] = arr`
- Rest: `const [first, ...rest] = arr`
- Default values: `const [a = 0, b = 0] = arr`
- Swap variables: `[a, b] = [b, a]` 🤯

**Object destructuring:**
- Basic: `const { name, age } = user`
- Rename: `const { name: userName } = user`
- Nested: `const { address: { city } } = user`
- Default: `const { role = "user" } = user`

**In function parameters:**
`function greet({ name, age }) { }`

This is THE most common way to handle props in React.

## Example

```js
// Array destructuring
const coordinates = [40.7128, -74.0060, "New York"];
const [lat, lng, city] = coordinates;
console.log(`${city}: ${lat}, ${lng}`);

// Skip elements
const [, , thirdCity] = ["Tokyo", "London", "Paris"];
console.log("Third city:", thirdCity); // "Paris"

// Swap variables without temp! 🤯
let a = "first";
let b = "second";
[a, b] = [b, a];
console.log(`After swap: a=${a}, b=${b}`);

// Object destructuring in function parameters
function createUser({ name, email, role = "student", age = 18 }) {
  return `${name} (${email}) — ${role}, age ${age}`;
}

console.log(createUser({ 
  name: "Alex", 
  email: "alex@cg.com" 
}));
// role defaults to "student", age defaults to 18

// Nested destructuring
const apiResponse = {
  status: 200,
  data: {
    user: {
      id: 1,
      profile: { name: "Alex", avatar: "alex.jpg" }
    },
    posts: [{ title: "Hello World" }, { title: "Learning JS" }]
  }
};

const { 
  data: { 
    user: { profile: { name: userName } },
    posts: [firstPost]
  } 
} = apiResponse;

console.log("\nUser:", userName);
console.log("First post:", firstPost.title);

// Real-world: Multiple return values
function getMinMax(numbers) {
  return {
    min: Math.min(...numbers),
    max: Math.max(...numbers),
    avg: numbers.reduce((a, b) => a + b) / numbers.length
  };
}

const { min, max, avg } = getMinMax([3, 7, 1, 9, 4]);
console.log(`\nMin: ${min}, Max: ${max}, Avg: ${avg.toFixed(1)}`);
```

Output:

```
New York: 40.7128, -74.006
Third city: Paris
After swap: a=second, b=first
Alex (alex@cg.com) — student, age 18

User: Alex
First post: Hello World

Min: 1, Max: 9, Avg: 4.8
```
