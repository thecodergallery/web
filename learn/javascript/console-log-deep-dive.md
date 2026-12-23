# Console.log Deep Dive

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/console-log-deep-dive

`console.log()` is just the tip of the iceberg! The console object has a whole toolkit of methods that'll make your debugging life easier. 🧰

**Console methods you should know:**
- `console.log()` — general output
- `console.warn()` — yellow warning ⚠️
- `console.error()` — red error ❌
- `console.table()` — displays data as a pretty table
- `console.time()` / `console.timeEnd()` — measure how long code takes
- `console.group()` / `console.groupEnd()` — organize logs into groups

**String substitution:**
You can use `%s` for strings and `%d` for numbers inside console.log — like fill-in-the-blanks!

**Try it yourself:** Use `console.table()` to display an array of your 3 favorite movies.

## Example

```js
// The console is more powerful than you think!

// Basic log
console.log("Regular log message");

// Warning — shows as yellow
console.warn("Heads up! Something might be wrong");

// Error — shows as red
console.error("Oops! Something broke 💥");

// Display data as a table (super useful!)
console.table(["Apples", "Bananas", "Cherries"]);

// Measure execution time
console.time("Loop timer");
for (let i = 0; i < 1000; i++) { /* doing stuff */ }
console.timeEnd("Loop timer");

// Multiple values at once
let user = "Alex";
let score = 95;
console.log("User:", user, "| Score:", score);
```

Output:

```
Regular log message
⚠️ Heads up! Something might be wrong
❌ Oops! Something broke 💥
┌─────────┬──────────┐
│ (index) │  Values  │
├─────────┼──────────┤
│    0    │ 'Apples' │
│    1    │ 'Bananas'│
│    2    │ 'Cherries│
└─────────┴──────────┘
Loop timer: 0.5ms
User: Alex | Score: 95
```
