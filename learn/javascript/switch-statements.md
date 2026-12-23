# Switch Statements

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/switch-statements

Switch statements are like a **vending machine** — you input a selection, and it gives you exactly what matches. 🥤

**When to use switch over if/else:**
- Comparing ONE value against MANY exact matches
- When you have 3+ specific cases to handle
- Makes code more readable than long if/else if chains

**Important gotchas:**
- Always include `break;` after each case (or it "falls through" to the next one!)
- The `default` case is like `else` — catches everything not matched
- Switch uses strict comparison (`===`)

**Fall-through can be useful:** Sometimes you intentionally omit `break` to group cases together. But always add a comment so people know it's intentional!

**Try it yourself:** Create a day-of-the-week checker that outputs whether it's a weekday or weekend.

## Example

```js
// Switch — clean alternative to long if/else chains
const day = "Wednesday";

switch (day) {
  case "Monday":
    console.log("Ugh, Monday 😩");
    break;
  case "Tuesday":
  case "Wednesday":
  case "Thursday":
    console.log("Midweek grind 💪");
    break;
  case "Friday":
    console.log("TGIF! 🎉");
    break;
  case "Saturday":
  case "Sunday":
    console.log("Weekend vibes! 😎");
    break;
  default:
    console.log("That's not a real day 🤔");
}

// Switch with return values (in a function)
function getEmoji(mood) {
  switch (mood) {
    case "happy": return "😊";
    case "sad": return "😢";
    case "angry": return "😤";
    case "sleepy": return "😴";
    default: return "🤷";
  }
}

console.log("Happy:", getEmoji("happy"));
console.log("Unknown:", getEmoji("confused"));

// What happens WITHOUT break (fall-through)
const num = 1;
switch (num) {
  case 1: console.log("One");   // runs
  case 2: console.log("Two");   // also runs! (no break above)
  case 3: console.log("Three"); // also runs!
    break;
  default: console.log("Other");
}
```

Output:

```
Midweek grind 💪
Happy: 😊
Unknown: 🤷
One
Two
Three
```
