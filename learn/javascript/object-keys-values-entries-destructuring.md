# Object.keys, values, entries & Destructuring

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/object-keys-values-entries-destructuring

JavaScript provides powerful methods to work with object data and extract what you need. 🔑

**Object static methods:**
- `Object.keys(obj)` → array of keys
- `Object.values(obj)` → array of values
- `Object.entries(obj)` → array of [key, value] pairs
- `Object.assign(target, source)` → merge objects
- `Object.freeze(obj)` → make object immutable

**Destructuring** — extract properties into variables:
`const { name, age } = user;`

This is like saying "pull out the name and age from this object and make them variables." It's used EVERYWHERE in modern JS and React!

**Renaming:** `const { name: userName } = user;`
**Default values:** `const { role = "guest" } = user;`
**Nested:** `const { address: { city } } = user;`

## Example

```js
const user = {
  name: "Alex",
  age: 25,
  role: "Developer",
  skills: ["JS", "React", "Node"],
  location: { city: "Lahore", country: "Pakistan" }
};

// Object.keys — get all property names
console.log("Keys:", Object.keys(user));

// Object.values — get all values
console.log("Values:", Object.values(user));

// Object.entries — get [key, value] pairs
console.log("\nEntries:");
Object.entries(user).forEach(([key, value]) => {
  if (typeof value !== "object") {
    console.log(`  ${key}: ${value}`);
  }
});

// Destructuring — the magic trick! ✨
const { name, age, role } = user;
console.log(`\n${name}, ${age}, ${role}`);

// Rename while destructuring
const { name: userName, role: userRole } = user;
console.log(`Renamed: ${userName} is a ${userRole}`);

// Default values
const { email = "not provided" } = user;
console.log("Email:", email); // "not provided" (doesn't exist)

// Nested destructuring
const { location: { city, country } } = user;
console.log(`Location: ${city}, ${country}`);

// Spread to copy/merge objects
const updatedUser = { ...user, age: 26, email: "alex@cg.com" };
console.log("\nUpdated:", updatedUser.age, updatedUser.email);
```

Output:

```
Keys: ["name", "age", "role", "skills", "location"]
Values: ["Alex", 25, "Developer", ["JS", "React", "Node"], { city: "Lahore", country: "Pakistan" }]

Entries:
  name: Alex
  age: 25
  role: Developer

Alex, 25, Developer
Renamed: Alex is a Developer
Email: not provided
Location: Lahore, Pakistan

Updated: 26 alex@cg.com
```
