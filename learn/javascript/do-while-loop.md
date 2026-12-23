# Do...While Loop

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/do-while-loop

The `do...while` loop is the while loop's **optimistic sibling**. It always runs at least once, THEN checks the condition. 🎲

**Syntax:**
```
do {
  // this runs AT LEAST once
} while (condition);
```

**When to use:**
- Menu systems ("Show menu, then ask if user wants to continue")
- Input validation ("Get input, then check if it's valid")
- Any scenario where you need at least one execution

**Think of it like:**
"Eat one cookie. Still hungry? Eat another." You always eat at least one! 🍪

**vs. regular while:**
- `while` — checks FIRST, might never run
- `do...while` — runs FIRST, then checks

**Try it yourself:** Create a number guessing game using do...while that keeps asking until the correct number is guessed.

## Example

```js
// Basic do...while — always runs at least once
let x = 10;
do {
  console.log("x is:", x);
  x++;
} while (x < 10); // Condition is false, but it already ran once!

// Compare with while
let y = 10;
while (y < 10) {
  console.log("This never prints");
}
console.log("While loop with y=10 didn't execute");

// Real-world: Simple menu system
let choice = 0;
const menu = ["Pizza", "Burger", "Sushi", "Exit"];
let iteration = 0;

do {
  console.log("\n📋 Menu:");
  menu.forEach((item, i) => console.log(`  ${i + 1}. ${item}`));
  
  // Simulating user choices
  iteration++;
  choice = iteration >= 3 ? 4 : iteration; // Pick items, then exit
  console.log(`Selected: ${menu[choice - 1]}`);
} while (choice !== 4);

console.log("Thanks for ordering! 🎉");
```

Output:

```
x is: 10
While loop with y=10 didn't execute

📋 Menu:
  1. Pizza
  2. Burger
  3. Sushi
  4. Exit
Selected: Pizza

📋 Menu:
  1. Pizza
  2. Burger
  3. Sushi
  4. Exit
Selected: Burger

📋 Menu:
  1. Pizza
  2. Burger
  3. Sushi
  4. Exit
Selected: Exit
Thanks for ordering! 🎉
```
