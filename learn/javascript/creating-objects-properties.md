# Creating Objects & Properties

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/creating-objects-properties

Objects are **collections of key-value pairs**. If arrays are numbered lists, objects are labeled filing cabinets. 🗄️

**Real-world mapping:**
A person's ID card IS an object:
- Name: "Alex"
- Age: 25
- Country: "Pakistan"

**Creating objects:**
- Object literal: `{ key: value }` (use this most of the time)
- `new Object()` (avoid — unnecessarily verbose)
- `Object.create()` (for inheritance)

**Property shorthand:** When the variable name matches the key:
`const name = "Alex"; const obj = { name };` → `{ name: "Alex" }`

**Computed properties:** Use brackets for dynamic keys:
`const key = "color"; const obj = { [key]: "blue" };` → `{ color: "blue" }`

## Example

```js
// Creating an object
const user = {
  name: "Alex",
  age: 25,
  email: "alex@example.com",
  isStudent: true,
  hobbies: ["coding", "gaming", "reading"],
  address: {
    city: "Lahore",
    country: "Pakistan"
  }
};

// Accessing properties
console.log(user.name);           // Dot notation
console.log(user["email"]);       // Bracket notation
console.log(user.address.city);   // Nested access

// Modifying properties
user.age = 26;
user.phone = "+92 300 1234567"; // Add new property
console.log("Updated age:", user.age);
console.log("New phone:", user.phone);

// Property shorthand
const firstName = "Sam";
const role = "Developer";
const profile = { firstName, role }; // Same as { firstName: firstName, role: role }
console.log("\nProfile:", profile);

// Computed properties
const field = "score";
const data = { [field]: 95, [`${field}Label`]: "Final Exam" };
console.log("Dynamic:", data);

// Delete a property
delete user.phone;
console.log("\nPhone after delete:", user.phone); // undefined
```

Output:

```
Alex
alex@example.com
Lahore
Updated age: 26
New phone: +92 300 1234567

Profile: { firstName: "Sam", role: "Developer" }
Dynamic: { score: 95, scoreLabel: "Final Exam" }

Phone after delete: undefined
```
