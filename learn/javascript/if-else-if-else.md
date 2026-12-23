# If, Else If, Else

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/if-else-if-else

If/else statements are the **traffic lights** of your code. They control which path your program takes based on conditions. 🚦

**How it works:**
1. `if` — "If this is true, do this"
2. `else if` — "Otherwise, if THIS is true, do this instead"
3. `else` — "If nothing else was true, do this"

**Think of it like choosing what to wear:**
- If it's raining → bring umbrella
- Else if it's cold → wear jacket
- Else if it's hot → wear shorts
- Else → wear whatever

JavaScript checks conditions **top to bottom** and runs the FIRST one that's true, then skips the rest. Order matters!

**Try it yourself:** Write a grade calculator that takes a score (0-100) and returns a letter grade (A, B, C, D, F).

## Example

```js
// Basic if/else
const temperature = 28;

if (temperature > 30) {
  console.log("It's hot! Stay hydrated 🥵");
} else if (temperature > 20) {
  console.log("Nice weather! Go outside 😎");
} else if (temperature > 10) {
  console.log("A bit chilly. Grab a jacket 🧥");
} else {
  console.log("It's freezing! Stay warm ❄️");
}

// Grade calculator
const score = 85;
let grade;

if (score >= 90) {
  grade = "A — Excellent! 🌟";
} else if (score >= 80) {
  grade = "B — Great job! 👏";
} else if (score >= 70) {
  grade = "C — Not bad! 📚";
} else if (score >= 60) {
  grade = "D — Needs improvement 📝";
} else {
  grade = "F — Let's try again 💪";
}

console.log(`Score: ${score} → Grade: ${grade}`);

// Nested if (use sparingly!)
const age = 20;
const hasTicket = true;
if (age >= 18) {
  if (hasTicket) {
    console.log("Welcome to the show! 🎬");
  } else {
    console.log("You need a ticket!");
  }
}
```

Output:

```
Nice weather! Go outside 😎
Score: 85 → Grade: B — Great job! 👏
Welcome to the show! 🎬
```
