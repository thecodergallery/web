# Template Literals & Enhanced Objects

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/template-literals-enhanced-objects

ES6 (2015) revolutionized JavaScript with tons of quality-of-life improvements. Let's cover the most impactful ones! 🚀

**Template Literals** (backtick strings):
- Embed expressions: `\`Hello ${name}\``
- Multi-line strings: no more \n escaping!
- Tagged templates: for custom processing

**Enhanced Object Literals:**
- Property shorthand: `{ name }` instead of `{ name: name }`
- Method shorthand: `greet() {}` instead of `greet: function() {}`
- Computed properties: `{ [key]: value }`

**Optional Chaining** (`?.`):
- `user?.address?.city` — safely access nested properties
- Returns `undefined` instead of throwing errors

**Nullish Coalescing** (`??`):
- `value ?? "default"` — only uses default for null/undefined

## Example

```js
// Template literals — the modern way to build strings
const name = "Alex";
const course = "JavaScript";
const score = 95;

// Old way (ugly concatenation)
console.log("Hello " + name + "! Score: " + score + "/100");

// New way (clean template literals ✨)
console.log(`Hello ${name}! Score: ${score}/100`);

// Multi-line strings
const html = `
  <div class="card">
    <h2>${name}'s Profile</h2>
    <p>Course: ${course}</p>
    <p>Score: ${score >= 90 ? "⭐ Excellent" : "Good"}</p>
  </div>
`;
console.log(html);

// Optional chaining — no more "Cannot read property of undefined"!
const user = { 
  name: "Alex",
  address: { city: "Lahore" }
};

console.log(user?.address?.city);     // "Lahore"
console.log(user?.phone?.number);     // undefined (no error!)
console.log(user?.getRole?.());       // undefined (method doesn't exist)

// Nullish coalescing — better defaults
const count = 0;
console.log(count || 10);    // 10 (0 is falsy — probably not what you want!)
console.log(count ?? 10);    // 0  (only null/undefined trigger the default)

const username = "";
console.log(username ?? "Guest"); // "" (empty string is NOT null/undefined)
```

Output:

```
Hello Alex! Score: 95/100
Hello Alex! Score: 95/100

  <div class="card">
    <h2>Alex's Profile</h2>
    <p>Course: JavaScript</p>
    <p>Score: ⭐ Excellent</p>
  </div>

Lahore
undefined
undefined
10
0
""
```
