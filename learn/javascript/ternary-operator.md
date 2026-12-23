# Ternary Operator

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/ternary-operator

The ternary operator is an if/else statement squished into one line. It's like a choose-your-own-adventure in miniature! 🎭

**Syntax:** `condition ? valueIfTrue : valueIfFalse`

**Think of it like this:**
"Is it raining? If yes → take umbrella. If no → wear sunglasses."
`isRaining ? "umbrella" : "sunglasses"`

**When to use it:**
- ✅ Simple either-or assignments
- ✅ Inline conditional display (very common in React!)
- ❌ Complex logic with multiple branches (use if/else)
- ❌ Nested ternaries (they become unreadable 🍝)

**Golden rule:** If you have to think about it for more than 2 seconds, use a regular if/else. Readability > cleverness.

## Example

```js
// Basic ternary
const age = 20;
const status = age >= 18 ? "Adult" : "Minor";
console.log(status); // "Adult"

// Same thing with if/else (longer but clearer for complex logic)
// if (age >= 18) { status = "Adult"; } else { status = "Minor"; }

// Ternary for greetings
const hour = 14;
const greeting = hour < 12 ? "Good morning! ☀️" 
               : hour < 18 ? "Good afternoon! 🌤️" 
               : "Good evening! 🌙";
console.log(greeting); // "Good afternoon! 🌤️"

// Common real-world uses
const items = 5;
console.log(`You have ${items} item${items === 1 ? "" : "s"}`);
// "You have 5 items" (handles plural!)

const user = { name: "Alex", isVIP: true };
const badge = user.isVIP ? "⭐ VIP" : "Regular";
console.log(`${user.name} — ${badge}`);

// Ternary in template literals
const score = 85;
console.log(`You ${score >= 70 ? "passed" : "failed"} the test!`);
```

Output:

```
Adult
Good afternoon! 🌤️
You have 5 items
Alex — ⭐ VIP
You passed the test!
```
