var e=`javascript`,t=`JavaScript`,n=`Logic & interactivity`,r=`Build interactive web apps with the world's most popular programming language.`,i=`js`,a=`#f7df1e`,o=[{id:`m1`,title:`JavaScript Fundamentals`,summary:``,lessons:[{id:`m1l1`,slug:`what-is-javascript`,title:`What is JavaScript?`,content:`JavaScript is the **language of the web** — and honestly, it's everywhere. Think of a website like a house: HTML is the walls and structure, CSS is the paint and decoration, and JavaScript? That's the electricity. It makes things *work*.

Created in just **10 days** in 1995 by Brendan Eich (yes, really — 10 days!), JavaScript has evolved from a tiny scripting language into one of the most popular programming languages on the planet.

Today, JavaScript powers:
- 🌐 **Websites** — interactive buttons, animations, form validation
- 🖥️ **Servers** — via Node.js
- 📱 **Mobile apps** — React Native, Ionic
- 🎮 **Games** — browser-based games

**Try it yourself:** Open any website, right-click → Inspect → Console. Type \`alert("I'm learning JavaScript!")\` and hit Enter. Boom — you just ran JavaScript! 🚀`,code:`// Welcome to JavaScript! 🎉
// This is a comment — JavaScript ignores these

// Let's say hello to the world
console.log("Hello, World!");

// JavaScript can do math too
console.log(2 + 2);

// And it can handle text (we call them "strings")
console.log("JavaScript is " + "awesome!");`,output:`Hello, World!
4
JavaScript is awesome!`,play:{lang:`javascript`,code:`// Welcome to JavaScript! 🎉
// This is a comment — JavaScript ignores these

// Let's say hello to the world
console.log("Hello, World!");

// JavaScript can do math too
console.log(2 + 2);

// And it can handle text (we call them "strings")
console.log("JavaScript is " + "awesome!");`},quiz:[{question:`What year was JavaScript created?`,options:[`1991`,`1995`,`2000`,`2005`],answer:1,explanation:`JavaScript was created by Brendan Eich in 1995 — famously in just 10 days while at Netscape.`},{question:`Who created JavaScript?`,options:[`Tim Berners-Lee`,`Brendan Eich`,`James Gosling`,`Guido van Rossum`],answer:1,explanation:`Brendan Eich created JavaScript. James Gosling created Java (different language!), and Guido created Python.`},{question:`What role does JavaScript play in a website?`,options:[`Structure (walls)`,`Styling (paint)`,`Behavior (electricity)`,`Database (plumbing)`],answer:2,explanation:`JavaScript adds interactivity and behavior to websites — HTML is structure, CSS is styling.`}]},{id:`m1l2`,slug:`how-javascript-works-in-the-browser`,title:`How JavaScript Works in the Browser`,content:`Every browser has a **JavaScript engine** built in — it's like a little translator that reads your code and makes the computer do stuff.

**Popular engines:**
- 🔥 **V8** — Chrome & Node.js (the speed demon)
- 🦊 **SpiderMonkey** — Firefox (the OG, built by Brendan Eich himself)
- 🍎 **JavaScriptCore** — Safari

**How it works (simplified):**
1. You write JavaScript code
2. The browser's engine **parses** it (reads it)
3. Converts it to **machine code** (language your CPU speaks)
4. **Executes** it — your code comes alive!

JavaScript is **single-threaded** — think of it like a chef in a kitchen. One chef, one task at a time. But JavaScript is a *really fast* chef, and it uses clever tricks (like the event loop) to handle multiple things seemingly at once.

**Fun fact:** JavaScript has NOTHING to do with Java. It was named "JavaScript" as a marketing move because Java was trendy in 1995. It's like naming your dog "Cat" to get attention. 🐕`,code:`// JavaScript runs top-to-bottom, line by line
console.log("Step 1: I run first");
console.log("Step 2: I run second");
console.log("Step 3: I run third");

// The browser reads and executes each line in order
// Like reading a recipe — step by step!

// You can see this in action:
console.log("Loading...");
console.log("Processing...");
console.log("Done! ✅");`,output:`Step 1: I run first
Step 2: I run second
Step 3: I run third
Loading...
Processing...
Done! ✅`,play:{lang:`javascript`,code:`// JavaScript runs top-to-bottom, line by line
console.log("Step 1: I run first");
console.log("Step 2: I run second");
console.log("Step 3: I run third");

// The browser reads and executes each line in order
// Like reading a recipe — step by step!

// You can see this in action:
console.log("Loading...");
console.log("Processing...");
console.log("Done! ✅");`},quiz:[{question:`What JavaScript engine does Chrome use?`,options:[`SpiderMonkey`,`V8`,`JavaScriptCore`,`Chakra`],answer:1,explanation:`Chrome uses the V8 engine, which is also used by Node.js. It's known for being blazing fast.`},{question:`JavaScript is:`,options:[`Multi-threaded`,`Single-threaded`,`No threads`,`Triple-threaded`],answer:1,explanation:`JavaScript is single-threaded — it processes one task at a time, using the event loop for async operations.`},{question:`In what order does JavaScript execute code?`,options:[`Bottom to top`,`Random order`,`Top to bottom`,`Alphabetically`],answer:2,explanation:`JavaScript executes code sequentially from top to bottom, line by line (unless async code is involved).`}]},{id:`m1l3`,slug:`setting-up-your-environment`,title:`Setting Up Your Environment`,content:`Good news: you probably already have everything you need! 🎉

**All you need:**
1. **A browser** — Chrome, Firefox, Edge (you're already using one!)
2. **A text editor** — VS Code is the king 👑
3. That's it. Seriously.

**Setting up VS Code:**
1. Download VS Code from code.visualstudio.com
2. Install these extensions:
   - **Live Server** — auto-refreshes your page
   - **Prettier** — formats your code beautifully
   - **ESLint** — catches mistakes

**Your first project setup:**
1. Create a folder called \`my-first-project\`
2. Inside it, create \`index.html\`
3. Create \`script.js\`
4. Link them together (see code below)

**Pro tip:** The browser console (\`F12\` or \`Ctrl+Shift+J\`) is your best debugging friend. Treat it like your JavaScript playground!`,code:`<!-- index.html -->
<!DOCTYPE html>
<html>
<head>
  <title>My First JS Project</title>
</head>
<body>
  <h1>Hello from HTML!</h1>
  
  <!-- Link your JavaScript file -->
  <!-- Always put scripts at the bottom of body! -->
  <script src="script.js"><\/script>
</body>
</html>

// script.js
console.log("Script loaded successfully! 🚀");
console.log("HTML and JS are now best friends.");`,output:`Script loaded successfully! 🚀
HTML and JS are now best friends.`,play:null,quiz:[{question:`Where should you place the <script> tag in HTML?`,options:[`In the <head>`,`Before <html>`,`At the bottom of <body>`,`Inside <title>`],answer:2,explanation:`Placing scripts at the bottom of <body> ensures the HTML loads first, preventing errors from trying to access elements that don't exist yet.`},{question:`Which VS Code extension auto-refreshes the browser?`,options:[`Prettier`,`ESLint`,`Live Server`,`Debugger`],answer:2,explanation:`Live Server creates a local development server with live reload — every save refreshes your browser automatically.`},{question:`How do you open the browser console?`,options:[`Ctrl+P`,`F12 or Ctrl+Shift+J`,`Alt+F4`,`Ctrl+Z`],answer:1,explanation:`F12 or Ctrl+Shift+J (Cmd+Option+J on Mac) opens the developer tools console — your JS playground.`}]},{id:`m1l4`,slug:`writing-your-first-script`,title:`Writing Your First Script`,content:`Time to write some real code! Think of \`console.log()\` as JavaScript's way of talking to you. It's like a walkie-talkie between your code and the browser console. 📻

**Key concepts:**
- Every statement usually ends with a **semicolon** \`;\` (like a period in English)
- JavaScript is **case-sensitive** — \`Name\` and \`name\` are different!
- Use \`//\` for single-line comments and \`/* */\` for multi-line

**Why comments matter:**
Future-you will read your code and think "What was I thinking?!" Comments are love letters to your future self. Write them.

**Try it yourself:** Write a script that logs your name, age, and favorite food to the console. Each on a separate line!`,code:`// Single-line comment: JavaScript ignores this

/* 
   Multi-line comment:
   Great for longer explanations
   or temporarily disabling code
*/

// Let's write a mini bio!
console.log("=== My JavaScript Bio ===");
console.log("Name: Alex");
console.log("Age: 22");
console.log("Favorite food: Pizza 🍕");
console.log("Superpower: Writing JavaScript");

// Fun with expressions inside console.log
console.log("Days until I master JS:", 30);
console.log("Confidence level:", 100, "%");`,output:`=== My JavaScript Bio ===
Name: Alex
Age: 22
Favorite food: Pizza 🍕
Superpower: Writing JavaScript
Days until I master JS: 30
Confidence level: 100 %`,play:{lang:`javascript`,code:`// Single-line comment: JavaScript ignores this

/* 
   Multi-line comment:
   Great for longer explanations
   or temporarily disabling code
*/

// Let's write a mini bio!
console.log("=== My JavaScript Bio ===");
console.log("Name: Alex");
console.log("Age: 22");
console.log("Favorite food: Pizza 🍕");
console.log("Superpower: Writing JavaScript");

// Fun with expressions inside console.log
console.log("Days until I master JS:", 30);
console.log("Confidence level:", 100, "%");`},quiz:[{question:`What does console.log() do?`,options:[`Creates a webpage`,`Prints output to the console`,`Saves a file`,`Sends an email`],answer:1,explanation:`console.log() outputs values to the browser's developer console — your main debugging and testing tool.`},{question:`Is JavaScript case-sensitive?`,options:[`Yes`,`No`,`Only for variables`,`Only for functions`],answer:0,explanation:`JavaScript is fully case-sensitive. 'myVar' and 'myvar' are completely different identifiers.`},{question:`How do you write a single-line comment?`,options:[`<!-- comment -->`,`// comment`,`# comment`,`** comment **`],answer:1,explanation:`Use // for single-line comments. Everything after // on that line is ignored by JavaScript.`}]},{id:`m1l5`,slug:`console-log-deep-dive`,title:`Console.log Deep Dive`,content:"`console.log()` is just the tip of the iceberg! The console object has a whole toolkit of methods that'll make your debugging life easier. 🧰\n\n**Console methods you should know:**\n- `console.log()` — general output\n- `console.warn()` — yellow warning ⚠️\n- `console.error()` — red error ❌\n- `console.table()` — displays data as a pretty table\n- `console.time()` / `console.timeEnd()` — measure how long code takes\n- `console.group()` / `console.groupEnd()` — organize logs into groups\n\n**String substitution:**\nYou can use `%s` for strings and `%d` for numbers inside console.log — like fill-in-the-blanks!\n\n**Try it yourself:** Use `console.table()` to display an array of your 3 favorite movies.",code:`// The console is more powerful than you think!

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
console.log("User:", user, "| Score:", score);`,output:`Regular log message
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
User: Alex | Score: 95`,play:{lang:`javascript`,code:`// The console is more powerful than you think!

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
console.log("User:", user, "| Score:", score);`},quiz:[{question:`Which console method displays data as a table?`,options:[`console.log()`,`console.display()`,`console.table()`,`console.grid()`],answer:2,explanation:`console.table() takes an array or object and displays it as a formatted table in the console.`},{question:`What color does console.error() typically show?`,options:[`Green`,`Blue`,`Yellow`,`Red`],answer:3,explanation:`console.error() displays messages in red to clearly indicate errors — making them easy to spot.`},{question:`How do you measure code execution time?`,options:[`console.speed()`,`console.time() and console.timeEnd()`,`console.measure()`,`console.clock()`],answer:1,explanation:`console.time('label') starts a timer and console.timeEnd('label') stops it, showing elapsed time.`}]}]},{id:`m2`,title:`Variables & Data Types`,summary:``,lessons:[{id:`m2l1`,slug:`variables-var-let-const`,title:`Variables: var, let, const`,content:`Variables are like **labeled boxes** where you store stuff. Imagine moving into a new apartment:
- A box labeled "Kitchen stuff" 📦
- A box labeled "Books" 📚
- A box labeled "DO NOT OPEN" 🔒

JavaScript has three ways to create boxes:

**\`var\`** — The old way. Like a box with no lock — anyone can move it anywhere. Avoid it in modern code.

**\`let\`** — The modern way. A box you can open and change the contents, but it stays in its room (block scope).

**\`const\`** — A sealed box. Once you put something in, you can't replace it. Use this by default!

**Rule of thumb:** Use \`const\` unless you NEED to reassign. Then use \`let\`. Never use \`var\` (it's 2026, we've evolved 🦖➡️🦅).`,code:`// const — can't be reassigned (use by default!)
const PI = 3.14159;
const APP_NAME = "CoderGallery";
console.log(APP_NAME); // "CoderGallery"

// let — can be reassigned
let score = 0;
console.log("Initial score:", score);
score = 100; // Totally fine!
console.log("Updated score:", score);

// var — the dinosaur 🦕 (avoid this!)
var oldSchool = "I'm from the past";

// This would cause an ERROR:
// PI = 3.14; // ❌ TypeError: Assignment to constant

// const with objects — you CAN modify properties
const user = { name: "Alex" };
user.name = "Sam"; // This works! (we changed contents, not the box)
console.log(user.name); // "Sam"`,output:`CoderGallery
Initial score: 0
Updated score: 100
Sam`,play:{lang:`javascript`,code:`// const — can't be reassigned (use by default!)
const PI = 3.14159;
const APP_NAME = "CoderGallery";
console.log(APP_NAME); // "CoderGallery"

// let — can be reassigned
let score = 0;
console.log("Initial score:", score);
score = 100; // Totally fine!
console.log("Updated score:", score);

// var — the dinosaur 🦕 (avoid this!)
var oldSchool = "I'm from the past";

// This would cause an ERROR:
// PI = 3.14; // ❌ TypeError: Assignment to constant

// const with objects — you CAN modify properties
const user = { name: "Alex" };
user.name = "Sam"; // This works! (we changed contents, not the box)
console.log(user.name); // "Sam"`},quiz:[{question:`Which keyword should you use by default?`,options:[`var`,`let`,`const`,`define`],answer:2,explanation:`Use const by default — it prevents accidental reassignment. Only use let when you need to change the value later.`},{question:`Can you reassign a const variable?`,options:[`Yes`,`No`,`Only numbers`,`Only strings`],answer:1,explanation:`No! const variables cannot be reassigned after initialization. That's the whole point — it's constant.`},{question:`Why should you avoid var?`,options:[`It's slower`,`It has function scope (not block scope)`,`It doesn't work`,`It's too long to type`],answer:1,explanation:`var has function scope instead of block scope, which can lead to confusing bugs. let and const have block scope.`}]},{id:`m2l2`,slug:`naming-rules-conventions`,title:`Naming Rules & Conventions`,content:"Naming variables is like naming a pet — there are rules, and there are *good practices*. 🐾\n\n**Hard Rules (JavaScript enforces these):**\n- ✅ Can contain letters, digits, underscores `_`, dollar sign `$`\n- ✅ Must START with a letter, `_`, or `$`\n- ❌ Cannot start with a number\n- ❌ Cannot use reserved words (`let`, `const`, `function`, etc.)\n- ⚡ Case-sensitive: `myVar` ≠ `myvar`\n\n**Conventions (developers agree on these):**\n- **camelCase** for variables: `firstName`, `totalScore`, `isActive`\n- **UPPER_SNAKE_CASE** for constants: `MAX_SIZE`, `API_URL`\n- **PascalCase** for classes: `UserProfile`, `ShoppingCart`\n- Use **descriptive names**: `userAge` not `x`, `totalPrice` not `tp`\n\n**The golden rule:** Code is read WAY more than it's written. Name things so a stranger (or future-you) can understand them at a glance.",code:`// ✅ Good variable names
const firstName = "Alex";
const userAge = 25;
const isLoggedIn = true;
const MAX_RETRIES = 3;
const totalPrice = 49.99;

// ❌ Bad variable names (don't do this!)
// const x = "Alex";        // What is x??
// const tp = 49.99;        // Total price? Toilet paper?
// const data = true;       // What data?!

// ❌ These would cause ERRORS
// const 2fast = "nope";    // Can't start with number
// const my-var = "nope";   // No hyphens allowed
// const let = "nope";      // 'let' is reserved

// ✅ Valid but unusual
const _private = "underscore prefix";
const $money = 100;
const camelCaseIsKing = true;

console.log(firstName, "is", userAge, "years old");
console.log("Logged in:", isLoggedIn);
console.log("Max retries:", MAX_RETRIES);`,output:`Alex is 25 years old
Logged in: true
Max retries: 3`,play:{lang:`javascript`,code:`// ✅ Good variable names
const firstName = "Alex";
const userAge = 25;
const isLoggedIn = true;
const MAX_RETRIES = 3;
const totalPrice = 49.99;

// ❌ Bad variable names (don't do this!)
// const x = "Alex";        // What is x??
// const tp = 49.99;        // Total price? Toilet paper?
// const data = true;       // What data?!

// ❌ These would cause ERRORS
// const 2fast = "nope";    // Can't start with number
// const my-var = "nope";   // No hyphens allowed
// const let = "nope";      // 'let' is reserved

// ✅ Valid but unusual
const _private = "underscore prefix";
const $money = 100;
const camelCaseIsKing = true;

console.log(firstName, "is", userAge, "years old");
console.log("Logged in:", isLoggedIn);
console.log("Max retries:", MAX_RETRIES);`},quiz:[{question:`Which naming convention is used for regular variables in JavaScript?`,options:[`snake_case`,`camelCase`,`PascalCase`,`UPPER_CASE`],answer:1,explanation:`camelCase is the standard for variables and functions: first word lowercase, subsequent words capitalized.`},{question:`Can a variable name start with a number?`,options:[`Yes`,`No`,`Only single digits`,`Only with var`],answer:1,explanation:`Variable names cannot start with a number. '2fast' is invalid, but 'fast2' is perfectly fine.`},{question:`What naming convention is used for constants like API keys?`,options:[`camelCase`,`snake_case`,`UPPER_SNAKE_CASE`,`lowercase`],answer:2,explanation:`UPPER_SNAKE_CASE (like MAX_SIZE, API_URL) is used for constants whose values are known at write-time and never change.`}]},{id:`m2l3`,slug:`data-types-strings-numbers-booleans`,title:`Data Types: Strings, Numbers, Booleans`,content:'JavaScript has **7 primitive data types**. Think of them as different types of containers:\n\n**📝 String** — Text. Wrap in quotes (single, double, or backticks).\n`"Hello"`, `\'World\'`, `\\`Template\\``\n\n**🔢 Number** — Any number. Integers AND decimals. No separate "float" type!\n`42`, `3.14`, `-7`, `Infinity`\n\n**✅ Boolean** — Just two values: `true` or `false`. Like a light switch.\n\nThink of data types like this:\n- Strings are like **sticky notes** 📝 — they hold text messages\n- Numbers are like a **calculator display** 🔢 — they hold numeric values\n- Booleans are like a **light switch** 💡 — on or off, nothing in between\n\nUse `typeof` to check what type a value is — like checking the label on a box.',code:`// Strings — text wrapped in quotes
const greeting = "Hello, World!";
const name = 'Alex'; // single quotes work too
const message = \`Welcome, \${name}!\`; // template literal (backticks)

// Numbers — integers and decimals
const age = 25;
const price = 9.99;
const negative = -42;
const infinity = Infinity; // yep, this exists!

// Booleans — true or false
const isStudent = true;
const hasGraduated = false;

// typeof — check the type
console.log(typeof greeting);  // "string"
console.log(typeof age);       // "number"
console.log(typeof isStudent); // "boolean"

// Fun fact: typeof NaN is... "number" 🤯
console.log(typeof NaN); // "number" (JavaScript is weird sometimes)`,output:`string
number
boolean
number`,play:{lang:`javascript`,code:`// Strings — text wrapped in quotes
const greeting = "Hello, World!";
const name = 'Alex'; // single quotes work too
const message = \`Welcome, \${name}!\`; // template literal (backticks)

// Numbers — integers and decimals
const age = 25;
const price = 9.99;
const negative = -42;
const infinity = Infinity; // yep, this exists!

// Booleans — true or false
const isStudent = true;
const hasGraduated = false;

// typeof — check the type
console.log(typeof greeting);  // "string"
console.log(typeof age);       // "number"
console.log(typeof isStudent); // "boolean"

// Fun fact: typeof NaN is... "number" 🤯
console.log(typeof NaN); // "number" (JavaScript is weird sometimes)`},quiz:[{question:`How many primitive data types does JavaScript have?`,options:[`3`,`5`,`7`,`10`],answer:2,explanation:`JavaScript has 7 primitives: string, number, boolean, null, undefined, symbol, and bigint.`},{question:`What does typeof NaN return?`,options:[`"NaN"`,`"undefined"`,`"number"`,`"error"`],answer:2,explanation:`Surprisingly, typeof NaN returns 'number'. NaN stands for 'Not a Number' but is technically of type number. JavaScript is quirky!`},{question:"Which quote style allows embedding expressions with ${}?",options:[`Single quotes '`,`Double quotes "`,"Backticks `",`No quotes`],answer:2,explanation:"Template literals use backticks (`) and allow embedded expressions with ${expression} syntax."}]},{id:`m2l4`,slug:`null-undefined-special-values`,title:`Null, Undefined & Special Values`,content:`Meet the "nothing" twins of JavaScript — they look similar but mean different things! 👯

**\`undefined\`** — "I exist, but nobody gave me a value yet."
Like an empty box that was never filled. JavaScript gives this automatically.

**\`null\`** — "I was intentionally set to nothing."
Like a box with a note that says "empty on purpose." YOU set this.

**Analogy:** Imagine a hotel check-in form:
- \`undefined\` = a field you forgot to fill in
- \`null\` = a field where you wrote "N/A"

**Other special values:**
- \`NaN\` — "Not a Number" (but ironically, typeof says it IS a number 🤪)
- \`Infinity\` — what you get dividing by zero
- \`-Infinity\` — the negative version

**Try it yourself:** Create a variable without assigning a value. Then check its type!`,code:`// undefined — no value assigned
let mystery;
console.log(mystery);        // undefined
console.log(typeof mystery); // "undefined"

// null — intentionally empty
let selectedUser = null;
console.log(selectedUser);        // null
console.log(typeof selectedUser); // "object" (a famous JS bug! 🐛)

// NaN — Not a Number
console.log("hello" * 2);    // NaN
console.log(NaN === NaN);    // false (NaN isn't equal to itself! 🤯)
console.log(isNaN("hello")); // true

// Infinity
console.log(1 / 0);   // Infinity
console.log(-1 / 0);  // -Infinity

// Checking for null/undefined
let value = null;
console.log(value == null);      // true
console.log(value === null);     // true
console.log(value == undefined); // true (loose equality)`,output:`undefined
undefined
null
object
NaN
false
true
Infinity
-Infinity
true
true
true`,play:{lang:`javascript`,code:`// undefined — no value assigned
let mystery;
console.log(mystery);        // undefined
console.log(typeof mystery); // "undefined"

// null — intentionally empty
let selectedUser = null;
console.log(selectedUser);        // null
console.log(typeof selectedUser); // "object" (a famous JS bug! 🐛)

// NaN — Not a Number
console.log("hello" * 2);    // NaN
console.log(NaN === NaN);    // false (NaN isn't equal to itself! 🤯)
console.log(isNaN("hello")); // true

// Infinity
console.log(1 / 0);   // Infinity
console.log(-1 / 0);  // -Infinity

// Checking for null/undefined
let value = null;
console.log(value == null);      // true
console.log(value === null);     // true
console.log(value == undefined); // true (loose equality)`},quiz:[{question:`What is the difference between null and undefined?`,options:[`They're the same`,`null is intentional, undefined is automatic`,`undefined is an error`,`null is bigger`],answer:1,explanation:`undefined means a variable was declared but never assigned. null is an intentional assignment meaning 'no value'.`},{question:`What does typeof null return?`,options:[`"null"`,`"undefined"`,`"object"`,`"nothing"`],answer:2,explanation:`typeof null returns 'object' — this is a famous bug from JavaScript's early days that was never fixed for backward compatibility.`},{question:`Is NaN equal to NaN?`,options:[`Yes`,`No`,`Sometimes`,`Only with ===`],answer:1,explanation:`NaN === NaN is false! NaN is the only value in JavaScript that is not equal to itself. Use isNaN() to check instead.`}]},{id:`m2l5`,slug:`type-conversion-coercion`,title:`Type Conversion & Coercion`,content:'JavaScript is *very* flexible with types — sometimes too flexible. It\'ll try to convert types automatically, which can lead to hilarious (and terrifying) results. 😱\n\n**Type Conversion (Explicit)** — YOU tell JavaScript to convert:\n- `String(42)` → `"42"`\n- `Number("42")` → `42`\n- `Boolean(1)` → `true`\n\n**Type Coercion (Implicit)** — JavaScript converts FOR you (sneaky!):\n- `"5" + 3` → `"53"` (number becomes string! 😤)\n- `"5" - 3` → `2` (string becomes number! 🤷)\n- `"5" * "2"` → `10` (both become numbers!)\n\n**The `+` operator is the troublemaker:** It concatenates strings AND adds numbers. When in doubt, it picks string concatenation. This is why experienced devs always convert explicitly!\n\n**Truthy/Falsy preview:** Every value in JavaScript is either "truthy" or "falsy" when converted to boolean. We\'ll dive deeper into this in the Control Flow module!',code:`// Explicit conversion — YOU control it
console.log(String(42));        // "42"
console.log(Number("42"));     // 42
console.log(Boolean(1));        // true
console.log(Boolean(0));        // false
console.log(Boolean(""));       // false
console.log(Boolean("hello"));  // true

// Implicit coercion — JavaScript's "helpful" guessing
console.log("5" + 3);    // "53" 😱 (concatenation wins!)
console.log("5" - 3);    // 2   (subtraction forces number)
console.log("5" * "2");  // 10  (multiplication forces number)
console.log(true + 1);   // 2   (true becomes 1)
console.log(false + 1);  // 1   (false becomes 0)

// The famous interview question:
console.log("" + 1 + 0);   // "10" (string concat)
console.log("" - 1 + 0);   // -1   (math mode)
console.log(true + false);  // 1    (1 + 0)
console.log([] + []);       // ""   (two empty arrays = empty string!)`,output:`"42"
42
true
false
false
true
"53"
2
10
2
1
"10"
-1
1
""`,play:{lang:`javascript`,code:`// Explicit conversion — YOU control it
console.log(String(42));        // "42"
console.log(Number("42"));     // 42
console.log(Boolean(1));        // true
console.log(Boolean(0));        // false
console.log(Boolean(""));       // false
console.log(Boolean("hello"));  // true

// Implicit coercion — JavaScript's "helpful" guessing
console.log("5" + 3);    // "53" 😱 (concatenation wins!)
console.log("5" - 3);    // 2   (subtraction forces number)
console.log("5" * "2");  // 10  (multiplication forces number)
console.log(true + 1);   // 2   (true becomes 1)
console.log(false + 1);  // 1   (false becomes 0)

// The famous interview question:
console.log("" + 1 + 0);   // "10" (string concat)
console.log("" - 1 + 0);   // -1   (math mode)
console.log(true + false);  // 1    (1 + 0)
console.log([] + []);       // ""   (two empty arrays = empty string!)`},quiz:[{question:`What is the result of "5" + 3?`,options:[`8`,`"53"`,`53`,`Error`],answer:1,explanation:`The + operator with a string performs concatenation. '5' + 3 converts 3 to '3' and concatenates: '53'.`},{question:`What is the result of "5" - 3?`,options:[`2`,`"53"`,`"2"`,`Error`],answer:0,explanation:`The - operator only works with numbers, so JavaScript converts '5' to 5, then: 5 - 3 = 2.`},{question:`What does Boolean(0) return?`,options:[`true`,`false`,`0`,`null`],answer:1,explanation:`0 is a 'falsy' value in JavaScript. Boolean(0) returns false. Other falsy values: '', null, undefined, NaN.`}]}]},{id:`m3`,title:`Operators`,summary:``,lessons:[{id:`m3l1`,slug:`arithmetic-operators`,title:`Arithmetic Operators`,content:'Arithmetic operators are your basic math toolkit. If JavaScript was a calculator, these would be all the buttons. 🧮\n\n**The operators:**\n- `+` Addition\n- `-` Subtraction\n- `*` Multiplication\n- `/` Division\n- `%` Modulo (remainder) — the underrated hero!\n- `**` Exponentiation (power)\n- `++` Increment\n- `--` Decrement\n\n**Modulo is secretly amazing:** `%` gives you the remainder of division. "What\'s left over?" Use it to:\n- Check if a number is even: `num % 2 === 0`\n- Wrap around values (like a clock): `hour % 12`\n- Alternate patterns: `index % 2` for zebra-striped tables\n\n**Try it yourself:** Create a tip calculator that takes a bill amount and calculates 15%, 18%, and 20% tips.',code:`// Basic arithmetic — your math superpowers! 🦸
console.log(10 + 3);   // 13 — Addition
console.log(10 - 3);   // 7  — Subtraction
console.log(10 * 3);   // 30 — Multiplication
console.log(10 / 3);   // 3.333... — Division
console.log(10 % 3);   // 1  — Remainder (modulo)
console.log(2 ** 10);  // 1024 — Exponentiation (2 to the power of 10)

// Modulo magic — checking even/odd
const num = 7;
console.log(num % 2 === 0 ? "Even" : "Odd"); // "Odd"

// Increment & Decrement
let count = 5;
count++;  // count is now 6
console.log(count); // 6
count--;  // count is now 5
console.log(count); // 5

// Real-world: Calculate a tip 💰
const bill = 50;
const tip15 = bill * 0.15;
const tip20 = bill * 0.20;
console.log("15% tip:", tip15, "| Total:", bill + tip15);
console.log("20% tip:", tip20, "| Total:", bill + tip20);`,output:`13
7
30
3.3333333333333335
1
1024
Odd
6
5
15% tip: 7.5 | Total: 57.5
20% tip: 10 | Total: 60`,play:{lang:`javascript`,code:`// Basic arithmetic — your math superpowers! 🦸
console.log(10 + 3);   // 13 — Addition
console.log(10 - 3);   // 7  — Subtraction
console.log(10 * 3);   // 30 — Multiplication
console.log(10 / 3);   // 3.333... — Division
console.log(10 % 3);   // 1  — Remainder (modulo)
console.log(2 ** 10);  // 1024 — Exponentiation (2 to the power of 10)

// Modulo magic — checking even/odd
const num = 7;
console.log(num % 2 === 0 ? "Even" : "Odd"); // "Odd"

// Increment & Decrement
let count = 5;
count++;  // count is now 6
console.log(count); // 6
count--;  // count is now 5
console.log(count); // 5

// Real-world: Calculate a tip 💰
const bill = 50;
const tip15 = bill * 0.15;
const tip20 = bill * 0.20;
console.log("15% tip:", tip15, "| Total:", bill + tip15);
console.log("20% tip:", tip20, "| Total:", bill + tip20);`},quiz:[{question:`What does the % (modulo) operator return?`,options:[`The quotient`,`The percentage`,`The remainder`,`The power`],answer:2,explanation:`Modulo returns the remainder of division. 10 % 3 = 1 because 10 ÷ 3 = 3 remainder 1.`},{question:`What is 2 ** 3?`,options:[`6`,`8`,`5`,`9`],answer:1,explanation:`** is the exponentiation operator. 2 ** 3 means 2³ = 2 × 2 × 2 = 8.`},{question:`How do you check if a number is even?`,options:[`num / 2`,`num % 2 === 0`,`num * 2`,`num == even`],answer:1,explanation:`If num % 2 === 0, the number divides evenly by 2, so it's even.`}]},{id:`m3l2`,slug:`assignment-operators`,title:`Assignment Operators`,content:"Assignment operators are shortcuts for updating values. Instead of writing the long way, you get a nice shorthand. 📝\n\n**Think of it like a running tab at a restaurant:**\n- You start with a bill of $0\n- Add an appetizer: `bill += 12` (same as `bill = bill + 12`)\n- Add a main course: `bill += 25`\n- Apply a 10% discount: `bill *= 0.9`\n\n**The operators:**\n- `=` Assign\n- `+=` Add and assign\n- `-=` Subtract and assign\n- `*=` Multiply and assign\n- `/=` Divide and assign\n- `%=` Modulo and assign\n- `**=` Exponent and assign\n\n**Try it yourself:** Simulate a bank account — start with $1000, make some deposits and withdrawals using assignment operators.",code:`// Without shorthand (the long way)
let score = 100;
score = score + 10; // tedious!
console.log(score); // 110

// With shorthand (the cool way 😎)
let points = 100;
points += 10;   // Same as: points = points + 10
console.log("After +10:", points); // 110

points -= 25;   // Subtract 25
console.log("After -25:", points); // 85

points *= 2;    // Double it!
console.log("After x2:", points);  // 170

points /= 10;   // Divide by 10
console.log("After /10:", points); // 17

// Real-world: Shopping cart 🛒
let cart = 0;
cart += 29.99;  // T-shirt
cart += 59.99;  // Jeans
cart += 12.99;  // Socks
console.log("Subtotal: $" + cart.toFixed(2));
cart *= 0.9;    // 10% discount!
console.log("After 10% off: $" + cart.toFixed(2));`,output:`110
After +10: 110
After -25: 85
After x2: 170
After /10: 17
Subtotal: $102.97
After 10% off: $92.67`,play:{lang:`javascript`,code:`// Without shorthand (the long way)
let score = 100;
score = score + 10; // tedious!
console.log(score); // 110

// With shorthand (the cool way 😎)
let points = 100;
points += 10;   // Same as: points = points + 10
console.log("After +10:", points); // 110

points -= 25;   // Subtract 25
console.log("After -25:", points); // 85

points *= 2;    // Double it!
console.log("After x2:", points);  // 170

points /= 10;   // Divide by 10
console.log("After /10:", points); // 17

// Real-world: Shopping cart 🛒
let cart = 0;
cart += 29.99;  // T-shirt
cart += 59.99;  // Jeans
cart += 12.99;  // Socks
console.log("Subtotal: $" + cart.toFixed(2));
cart *= 0.9;    // 10% discount!
console.log("After 10% off: $" + cart.toFixed(2));`},quiz:[{question:`What is x += 5 equivalent to?`,options:[`x = 5`,`x = x + 5`,`x + 5`,`x == 5`],answer:1,explanation:`x += 5 is shorthand for x = x + 5. It adds 5 to the current value of x and reassigns.`},{question:`What does *= do?`,options:[`Checks multiplication`,`Multiplies and assigns`,`Creates a pointer`,`Compares values`],answer:1,explanation:`x *= 3 is shorthand for x = x * 3. It multiplies x by 3 and stores the result back in x.`}]},{id:`m3l3`,slug:`comparison-operators`,title:`Comparison Operators`,content:'Comparison operators ask yes/no questions about values and return `true` or `false`. They\'re the foundation of all decision-making in code. 🤔\n\n**The operators:**\n- `==` Equal (loose — does type coercion)\n- `===` Strict equal (no coercion — USE THIS!)\n- `!=` Not equal (loose)\n- `!==` Strict not equal (USE THIS!)\n- `>` Greater than\n- `<` Less than\n- `>=` Greater than or equal\n- `<=` Less than or equal\n\n**The #1 rule:** Always use `===` and `!==` (strict equality). The loose versions (`==` and `!=`) do weird type coercion that leads to bugs.\n\n**Famous gotcha:**\n`"5" == 5` is `true` (loose — converts string to number)\n`"5" === 5` is `false` (strict — different types!)\n\nUsing `==` is like asking "are these kinda the same?" while `===` asks "are these EXACTLY the same?"',code:`// Strict vs Loose equality — this matters A LOT
console.log(5 === 5);     // true  (same value, same type)
console.log("5" === 5);   // false (different types!)
console.log("5" == 5);    // true  (loose — coerces types) 🚩

// Comparison operators
console.log(10 > 5);      // true
console.log(10 < 5);      // false
console.log(10 >= 10);    // true  (greater OR equal)
console.log(10 <= 9);     // false

// Strict not equal
console.log(5 !== "5");   // true (different types)
console.log(5 !== 5);     // false (same!)

// Comparing strings (alphabetical order)
console.log("apple" < "banana");  // true (a comes before b)
console.log("Zebra" < "apple");   // true (uppercase < lowercase!)

// Real-world: Age verification 🎫
const userAge = 17;
const canVote = userAge >= 18;
const canDrive = userAge >= 16;
console.log("Can vote:", canVote);   // false
console.log("Can drive:", canDrive); // true`,output:`true
false
true
false
true
false
true
false
true
true
true
Can vote: false
Can drive: true`,play:{lang:`javascript`,code:`// Strict vs Loose equality — this matters A LOT
console.log(5 === 5);     // true  (same value, same type)
console.log("5" === 5);   // false (different types!)
console.log("5" == 5);    // true  (loose — coerces types) 🚩

// Comparison operators
console.log(10 > 5);      // true
console.log(10 < 5);      // false
console.log(10 >= 10);    // true  (greater OR equal)
console.log(10 <= 9);     // false

// Strict not equal
console.log(5 !== "5");   // true (different types)
console.log(5 !== 5);     // false (same!)

// Comparing strings (alphabetical order)
console.log("apple" < "banana");  // true (a comes before b)
console.log("Zebra" < "apple");   // true (uppercase < lowercase!)

// Real-world: Age verification 🎫
const userAge = 17;
const canVote = userAge >= 18;
const canDrive = userAge >= 16;
console.log("Can vote:", canVote);   // false
console.log("Can drive:", canDrive); // true`},quiz:[{question:`What is the difference between == and ===?`,options:[`No difference`,`=== checks type too`,`== is faster`,`=== is deprecated`],answer:1,explanation:`=== (strict equality) checks both value AND type. == (loose) does type coercion first, which can lead to unexpected results.`},{question:`What does "5" === 5 return?`,options:[`true`,`false`,`Error`,`undefined`],answer:1,explanation:`false! Strict equality checks type too — '5' is a string and 5 is a number, so they're not strictly equal.`},{question:`Which equality operator should you always use?`,options:[`==`,`===`,`=`,`equals()`],answer:1,explanation:`Always use === (strict equality). It prevents subtle bugs caused by type coercion with ==.`}]},{id:`m3l4`,slug:`logical-operators`,title:`Logical Operators`,content:`Logical operators combine multiple conditions. Think of them as the **"and," "or," and "not"** of decision-making. 🧠

**\`&&\` (AND)** — BOTH must be true
Like needing BOTH a ticket AND an ID to enter a club.

**\`||\` (OR)** — At least ONE must be true
Like a restaurant that accepts cash OR card.

**\`!\` (NOT)** — Flips true↔false
Like flipping a light switch.

**Short-circuit evaluation (sneaky but useful):**
- \`&&\` stops at the first falsy value
- \`||\` stops at the first truthy value

This is used all the time in React and modern JS:
\`user && user.name\` — only access name if user exists!
\`username || "Guest"\` — use "Guest" if username is empty!`,code:`// AND (&&) — both must be true
const age = 25;
const hasID = true;
console.log(age >= 18 && hasID); // true (both true)
console.log(age >= 18 && !hasID); // false (second is false)

// OR (||) — at least one must be true
const hasCash = false;
const hasCard = true;
console.log(hasCash || hasCard); // true (one is true)

// NOT (!) — flips the value
console.log(!true);   // false
console.log(!false);  // true
console.log(!0);      // true  (0 is falsy)
console.log(!"");     // true  ("" is falsy)
console.log(!"hello"); // false ("hello" is truthy)

// Short-circuit magic ✨
const user = null;
console.log(user && user.name); // null (stops early, no error!)

const username = "";
console.log(username || "Guest"); // "Guest" (fallback!)

// Real-world: Login check
const isLoggedIn = true;
const isAdmin = false;
console.log("Can access dashboard:", isLoggedIn);
console.log("Can access admin panel:", isLoggedIn && isAdmin);`,output:`true
false
true
false
true
true
true
false
null
Guest
Can access dashboard: true
Can access admin panel: false`,play:{lang:`javascript`,code:`// AND (&&) — both must be true
const age = 25;
const hasID = true;
console.log(age >= 18 && hasID); // true (both true)
console.log(age >= 18 && !hasID); // false (second is false)

// OR (||) — at least one must be true
const hasCash = false;
const hasCard = true;
console.log(hasCash || hasCard); // true (one is true)

// NOT (!) — flips the value
console.log(!true);   // false
console.log(!false);  // true
console.log(!0);      // true  (0 is falsy)
console.log(!"");     // true  ("" is falsy)
console.log(!"hello"); // false ("hello" is truthy)

// Short-circuit magic ✨
const user = null;
console.log(user && user.name); // null (stops early, no error!)

const username = "";
console.log(username || "Guest"); // "Guest" (fallback!)

// Real-world: Login check
const isLoggedIn = true;
const isAdmin = false;
console.log("Can access dashboard:", isLoggedIn);
console.log("Can access admin panel:", isLoggedIn && isAdmin);`},quiz:[{question:`What does && (AND) require?`,options:[`At least one true`,`Both must be true`,`Both must be false`,`One must be false`],answer:1,explanation:`&& returns true only when BOTH operands are true. If either is false, the result is false.`},{question:`What does "" || "Guest" return?`,options:[`""`,`"Guest"`,`true`,`false`],answer:1,explanation:`An empty string is falsy, so || skips it and returns the next value: 'Guest'. This is a common pattern for default values.`},{question:`What does !true return?`,options:[`true`,`false`,`null`,`undefined`],answer:1,explanation:`The NOT operator (!) flips a boolean value. !true becomes false, and !false becomes true.`}]},{id:`m3l5`,slug:`ternary-operator`,title:`Ternary Operator`,content:`The ternary operator is an if/else statement squished into one line. It's like a choose-your-own-adventure in miniature! 🎭

**Syntax:** \`condition ? valueIfTrue : valueIfFalse\`

**Think of it like this:**
"Is it raining? If yes → take umbrella. If no → wear sunglasses."
\`isRaining ? "umbrella" : "sunglasses"\`

**When to use it:**
- ✅ Simple either-or assignments
- ✅ Inline conditional display (very common in React!)
- ❌ Complex logic with multiple branches (use if/else)
- ❌ Nested ternaries (they become unreadable 🍝)

**Golden rule:** If you have to think about it for more than 2 seconds, use a regular if/else. Readability > cleverness.`,code:`// Basic ternary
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
console.log(\`You have \${items} item\${items === 1 ? "" : "s"}\`);
// "You have 5 items" (handles plural!)

const user = { name: "Alex", isVIP: true };
const badge = user.isVIP ? "⭐ VIP" : "Regular";
console.log(\`\${user.name} — \${badge}\`);

// Ternary in template literals
const score = 85;
console.log(\`You \${score >= 70 ? "passed" : "failed"} the test!\`);`,output:`Adult
Good afternoon! 🌤️
You have 5 items
Alex — ⭐ VIP
You passed the test!`,play:{lang:`javascript`,code:`// Basic ternary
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
console.log(\`You have \${items} item\${items === 1 ? "" : "s"}\`);
// "You have 5 items" (handles plural!)

const user = { name: "Alex", isVIP: true };
const badge = user.isVIP ? "⭐ VIP" : "Regular";
console.log(\`\${user.name} — \${badge}\`);

// Ternary in template literals
const score = 85;
console.log(\`You \${score >= 70 ? "passed" : "failed"} the test!\`);`},quiz:[{question:`What is the syntax of the ternary operator?`,options:[`if ? then : else`,`condition ? trueValue : falseValue`,`condition : trueValue ? falseValue`,`value ? condition : result`],answer:1,explanation:`The ternary syntax is: condition ? valueIfTrue : valueIfFalse. It's a compact if/else expression.`},{question:`When should you avoid ternary operators?`,options:[`Always`,`For simple conditions`,`For complex nested logic`,`Never`],answer:2,explanation:`Avoid nested ternaries — they become hard to read. Use if/else for complex multi-branch logic.`}]}]},{id:`m4`,title:`Control Flow`,summary:``,lessons:[{id:`m4l1`,slug:`if-else-if-else`,title:`If, Else If, Else`,content:`If/else statements are the **traffic lights** of your code. They control which path your program takes based on conditions. 🚦

**How it works:**
1. \`if\` — "If this is true, do this"
2. \`else if\` — "Otherwise, if THIS is true, do this instead"
3. \`else\` — "If nothing else was true, do this"

**Think of it like choosing what to wear:**
- If it's raining → bring umbrella
- Else if it's cold → wear jacket
- Else if it's hot → wear shorts
- Else → wear whatever

JavaScript checks conditions **top to bottom** and runs the FIRST one that's true, then skips the rest. Order matters!

**Try it yourself:** Write a grade calculator that takes a score (0-100) and returns a letter grade (A, B, C, D, F).`,code:`// Basic if/else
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

console.log(\`Score: \${score} → Grade: \${grade}\`);

// Nested if (use sparingly!)
const age = 20;
const hasTicket = true;
if (age >= 18) {
  if (hasTicket) {
    console.log("Welcome to the show! 🎬");
  } else {
    console.log("You need a ticket!");
  }
}`,output:`Nice weather! Go outside 😎
Score: 85 → Grade: B — Great job! 👏
Welcome to the show! 🎬`,play:{lang:`javascript`,code:`// Basic if/else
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

console.log(\`Score: \${score} → Grade: \${grade}\`);

// Nested if (use sparingly!)
const age = 20;
const hasTicket = true;
if (age >= 18) {
  if (hasTicket) {
    console.log("Welcome to the show! 🎬");
  } else {
    console.log("You need a ticket!");
  }
}`},quiz:[{question:`What happens if multiple conditions are true?`,options:[`All run`,`The first true one runs`,`The last true one runs`,`Error`],answer:1,explanation:`JavaScript checks top to bottom and runs only the FIRST block where the condition is true, then skips the rest.`},{question:`Is the else block required?`,options:[`Yes, always`,`No, it's optional`,`Only with else if`,`Only in strict mode`],answer:1,explanation:`The else block is optional. You can have just if, or if/else if without a final else.`},{question:`What type of value must an if condition evaluate to?`,options:[`String`,`Number`,`Boolean (truthy/falsy)`,`Object`],answer:2,explanation:`The condition in an if statement is evaluated as a boolean — truthy values pass, falsy values don't.`}]},{id:`m4l2`,slug:`switch-statements`,title:`Switch Statements`,content:`Switch statements are like a **vending machine** — you input a selection, and it gives you exactly what matches. 🥤

**When to use switch over if/else:**
- Comparing ONE value against MANY exact matches
- When you have 3+ specific cases to handle
- Makes code more readable than long if/else if chains

**Important gotchas:**
- Always include \`break;\` after each case (or it "falls through" to the next one!)
- The \`default\` case is like \`else\` — catches everything not matched
- Switch uses strict comparison (\`===\`)

**Fall-through can be useful:** Sometimes you intentionally omit \`break\` to group cases together. But always add a comment so people know it's intentional!

**Try it yourself:** Create a day-of-the-week checker that outputs whether it's a weekday or weekend.`,code:`// Switch — clean alternative to long if/else chains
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
}`,output:`Midweek grind 💪
Happy: 😊
Unknown: 🤷
One
Two
Three`,play:{lang:`javascript`,code:`// Switch — clean alternative to long if/else chains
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
}`},quiz:[{question:`What happens if you forget 'break' in a switch case?`,options:[`Error is thrown`,`It falls through to the next case`,`It stops executing`,`Nothing`],answer:1,explanation:`Without break, execution 'falls through' to the next case(s) until it hits a break or the end of the switch.`},{question:`What does the 'default' case do?`,options:[`Runs first`,`Runs if no case matches`,`Is required`,`Causes an error`],answer:1,explanation:`The default case runs when no other case matches — like the 'else' in an if/else chain.`},{question:`What comparison does switch use?`,options:[`Loose (==)`,`Strict (===)`,`Type coercion`,`Pattern matching`],answer:1,explanation:`Switch uses strict comparison (===), so 5 and '5' would NOT match.`}]},{id:`m4l3`,slug:`truthy-falsy-values`,title:`Truthy & Falsy Values`,content:'In JavaScript, every single value has a hidden boolean identity. When you put a value in an `if` condition, JavaScript secretly converts it to `true` or `false`. 🎭\n\n**Falsy values (there are only 8!):**\n`false`, `0`, `-0`, `0n`, `""`, `null`, `undefined`, `NaN`\n\nEverything else is **truthy**. Yes, everything. Even weird things.\n\n**Surprisingly truthy:**\n- `"0"` (a string with zero) ✅ truthy\n- `" "` (a space) ✅ truthy\n- `[]` (empty array) ✅ truthy\n- `{}` (empty object) ✅ truthy\n- `"false"` (the STRING "false") ✅ truthy\n\n**Why this matters:** You\'ll use truthy/falsy checks everywhere:\n- Checking if a user entered something\n- Checking if data was loaded\n- Default values with `||` and `??`\n\nThe **nullish coalescing operator `??`** only treats `null` and `undefined` as "empty" — it\'s more precise than `||`.',code:`// Falsy values — all 8 of them
console.log("--- Falsy values ---");
console.log(Boolean(false));     // false
console.log(Boolean(0));         // false
console.log(Boolean(""));        // false (empty string)
console.log(Boolean(null));      // false
console.log(Boolean(undefined)); // false
console.log(Boolean(NaN));       // false

// Surprisingly truthy!
console.log("\\n--- Surprisingly truthy ---");
console.log(Boolean("0"));      // true! (non-empty string)
console.log(Boolean(" "));      // true! (space is a character)
console.log(Boolean([]));       // true! (empty array)
console.log(Boolean({}));       // true! (empty object)
console.log(Boolean("false"));  // true! (it's a string, not boolean)

// Practical usage in if statements
const username = "";
if (username) {
  console.log("Hello, " + username);
} else {
  console.log("Please enter a username"); // This runs!
}

// || vs ?? for defaults
const count = 0;
console.log(count || 10);  // 10  (0 is falsy, so || uses fallback)
console.log(count ?? 10);  // 0   (?? only checks null/undefined)`,output:`--- Falsy values ---
false
false
false
false
false
false

--- Surprisingly truthy ---
true
true
true
true
true
Please enter a username
10
0`,play:{lang:`javascript`,code:`// Falsy values — all 8 of them
console.log("--- Falsy values ---");
console.log(Boolean(false));     // false
console.log(Boolean(0));         // false
console.log(Boolean(""));        // false (empty string)
console.log(Boolean(null));      // false
console.log(Boolean(undefined)); // false
console.log(Boolean(NaN));       // false

// Surprisingly truthy!
console.log("\\n--- Surprisingly truthy ---");
console.log(Boolean("0"));      // true! (non-empty string)
console.log(Boolean(" "));      // true! (space is a character)
console.log(Boolean([]));       // true! (empty array)
console.log(Boolean({}));       // true! (empty object)
console.log(Boolean("false"));  // true! (it's a string, not boolean)

// Practical usage in if statements
const username = "";
if (username) {
  console.log("Hello, " + username);
} else {
  console.log("Please enter a username"); // This runs!
}

// || vs ?? for defaults
const count = 0;
console.log(count || 10);  // 10  (0 is falsy, so || uses fallback)
console.log(count ?? 10);  // 0   (?? only checks null/undefined)`},quiz:[{question:`How many falsy values are there in JavaScript?`,options:[`2`,`5`,`8`,`Unlimited`],answer:2,explanation:`There are exactly 8 falsy values: false, 0, -0, 0n, '', null, undefined, and NaN. Everything else is truthy.`},{question:`Is an empty array [] truthy or falsy?`,options:[`Truthy`,`Falsy`,`Neither`,`Error`],answer:0,explanation:`An empty array is truthy! Even though it has no elements. Only the 8 specific falsy values are falsy.`},{question:`What does ?? (nullish coalescing) check for?`,options:[`All falsy values`,`Only null and undefined`,`Only false`,`Empty strings`],answer:1,explanation:`The ?? operator only treats null and undefined as 'empty'. Unlike ||, it won't skip 0 or empty strings.`}]}]},{id:`m5`,title:`Loops`,summary:``,lessons:[{id:`m5l1`,slug:`for-loop`,title:`For Loop`,content:`The \`for\` loop is the **workhorse** of JavaScript loops. When you know how many times you want to repeat something, this is your go-to. 🐎

**Anatomy of a for loop:**
\`for (initialization; condition; update)\`

1. **Initialization** — runs once before everything: \`let i = 0\`
2. **Condition** — checked before each iteration: \`i < 5\`
3. **Update** — runs after each iteration: \`i++\`

**Think of it like doing push-ups:**
"Start at 0, keep going while under 10, add 1 each time."

**Common patterns:**
- Counting up: \`for (let i = 0; i < 10; i++)\`
- Counting down: \`for (let i = 10; i > 0; i--)\`
- Skip by 2: \`for (let i = 0; i < 10; i += 2)\`
- Loop through an array: \`for (let i = 0; i < arr.length; i++)\`

**Try it yourself:** Print a multiplication table for the number 7.`,code:`// Basic for loop — counting to 5
for (let i = 1; i <= 5; i++) {
  console.log("Count:", i);
}

// Looping through an array
const fruits = ["🍎 Apple", "🍌 Banana", "🍒 Cherry", "🍇 Grape"];
for (let i = 0; i < fruits.length; i++) {
  console.log(\`Fruit #\${i + 1}: \${fruits[i]}\`);
}

// Counting backwards (countdown!)
console.log("\\n🚀 Launch countdown:");
for (let i = 5; i >= 1; i--) {
  console.log(i + "...");
}
console.log("LIFTOFF! 🚀");

// Real-world: Calculate total
const prices = [9.99, 24.99, 4.99, 19.99];
let total = 0;
for (let i = 0; i < prices.length; i++) {
  total += prices[i];
}
console.log("\\nTotal: $" + total.toFixed(2));`,output:`Count: 1
Count: 2
Count: 3
Count: 4
Count: 5
Fruit #1: 🍎 Apple
Fruit #2: 🍌 Banana
Fruit #3: 🍒 Cherry
Fruit #4: 🍇 Grape

🚀 Launch countdown:
5...
4...
3...
2...
1...
LIFTOFF! 🚀

Total: $59.96`,play:{lang:`javascript`,code:`// Basic for loop — counting to 5
for (let i = 1; i <= 5; i++) {
  console.log("Count:", i);
}

// Looping through an array
const fruits = ["🍎 Apple", "🍌 Banana", "🍒 Cherry", "🍇 Grape"];
for (let i = 0; i < fruits.length; i++) {
  console.log(\`Fruit #\${i + 1}: \${fruits[i]}\`);
}

// Counting backwards (countdown!)
console.log("\\n🚀 Launch countdown:");
for (let i = 5; i >= 1; i--) {
  console.log(i + "...");
}
console.log("LIFTOFF! 🚀");

// Real-world: Calculate total
const prices = [9.99, 24.99, 4.99, 19.99];
let total = 0;
for (let i = 0; i < prices.length; i++) {
  total += prices[i];
}
console.log("\\nTotal: $" + total.toFixed(2));`},quiz:[{question:`What are the three parts of a for loop?`,options:[`start, end, step`,`init, condition, update`,`begin, check, increment`,`open, loop, close`],answer:1,explanation:`A for loop has: initialization (runs once), condition (checked each iteration), and update (runs after each iteration).`},{question:`How many times does for(let i=0; i<3; i++) execute?`,options:[`2`,`3`,`4`,`Infinite`],answer:1,explanation:`It runs for i=0, i=1, i=2 — that's 3 times. When i reaches 3, the condition i<3 is false and the loop stops.`},{question:`How do you loop through an array with a for loop?`,options:[`for(arr)`,`for(let i=0; i<arr.length; i++)`,`for(arr.each)`,`for(i in arr.size)`],answer:1,explanation:`Use the array's .length property as the condition: for(let i = 0; i < arr.length; i++) — accesses each element via arr[i].`}]},{id:`m5l2`,slug:`while-loop`,title:`While Loop`,content:`The \`while\` loop is like a **bouncer at a club** — it keeps checking a condition, and as long as it's true, the code keeps running. 🚪

**Use while when:**
- You don't know exactly how many iterations you need
- You're waiting for something to happen
- You're processing data until a condition is met

**Syntax:** \`while (condition) { // do stuff }\`

**⚠️ DANGER: Infinite loops!**
If the condition never becomes false, your loop runs forever and crashes the browser. Always make sure something inside the loop moves toward making the condition false!

**Think of it like this:**
"While there's food on my plate, keep eating."
Eventually the plate is empty (condition becomes false) and you stop.

**Try it yourself:** Write a while loop that generates random numbers until it gets one above 0.9.`,code:`// Basic while loop
let count = 1;
while (count <= 5) {
  console.log("While count:", count);
  count++; // Don't forget this! ⚠️
}

// Real-world: Password attempt limiter
let attempts = 3;
const correctPin = 1234;
let enteredPin = 0000; // Simulating wrong guess

while (attempts > 0 && enteredPin !== correctPin) {
  console.log(\`Wrong PIN! \${attempts} attempts left\`);
  attempts--;
  if (attempts === 1) enteredPin = 1234; // Finally got it right!
}
if (enteredPin === correctPin) {
  console.log("Access granted! ✅");
}

// While with unknown iterations
let sum = 0;
let num = 1;
while (sum < 100) {
  sum += num;
  num++;
}
console.log(\`\\nSum reached \${sum} after adding numbers 1 to \${num - 1}\`);

// Halving until small
let value = 1000;
let steps = 0;
while (value > 1) {
  value /= 2;
  steps++;
}
console.log(\`1000 halved \${steps} times to reach \${value.toFixed(4)}\`);`,output:`While count: 1
While count: 2
While count: 3
While count: 4
While count: 5
Wrong PIN! 3 attempts left
Wrong PIN! 2 attempts left
Access granted! ✅

Sum reached 105 after adding numbers 1 to 14
1000 halved 10 times to reach 0.9766`,play:{lang:`javascript`,code:`// Basic while loop
let count = 1;
while (count <= 5) {
  console.log("While count:", count);
  count++; // Don't forget this! ⚠️
}

// Real-world: Password attempt limiter
let attempts = 3;
const correctPin = 1234;
let enteredPin = 0000; // Simulating wrong guess

while (attempts > 0 && enteredPin !== correctPin) {
  console.log(\`Wrong PIN! \${attempts} attempts left\`);
  attempts--;
  if (attempts === 1) enteredPin = 1234; // Finally got it right!
}
if (enteredPin === correctPin) {
  console.log("Access granted! ✅");
}

// While with unknown iterations
let sum = 0;
let num = 1;
while (sum < 100) {
  sum += num;
  num++;
}
console.log(\`\\nSum reached \${sum} after adding numbers 1 to \${num - 1}\`);

// Halving until small
let value = 1000;
let steps = 0;
while (value > 1) {
  value /= 2;
  steps++;
}
console.log(\`1000 halved \${steps} times to reach \${value.toFixed(4)}\`);`},quiz:[{question:`When should you use a while loop over a for loop?`,options:[`Always`,`When you know the exact count`,`When the number of iterations is unknown`,`Never`],answer:2,explanation:`Use while when you don't know how many iterations you need — the loop continues until a condition is met.`},{question:`What causes an infinite loop?`,options:[`Using let`,`The condition never becomes false`,`Using too many variables`,`Having too much code`],answer:1,explanation:`If the loop's condition never evaluates to false, the loop runs forever. Always ensure progress toward the exit condition.`}]},{id:`m5l3`,slug:`do-while-loop`,title:`Do...While Loop`,content:`The \`do...while\` loop is the while loop's **optimistic sibling**. It always runs at least once, THEN checks the condition. 🎲

**Syntax:**
\`\`\`
do {
  // this runs AT LEAST once
} while (condition);
\`\`\`

**When to use:**
- Menu systems ("Show menu, then ask if user wants to continue")
- Input validation ("Get input, then check if it's valid")
- Any scenario where you need at least one execution

**Think of it like:**
"Eat one cookie. Still hungry? Eat another." You always eat at least one! 🍪

**vs. regular while:**
- \`while\` — checks FIRST, might never run
- \`do...while\` — runs FIRST, then checks

**Try it yourself:** Create a number guessing game using do...while that keeps asking until the correct number is guessed.`,code:`// Basic do...while — always runs at least once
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
  console.log("\\n📋 Menu:");
  menu.forEach((item, i) => console.log(\`  \${i + 1}. \${item}\`));
  
  // Simulating user choices
  iteration++;
  choice = iteration >= 3 ? 4 : iteration; // Pick items, then exit
  console.log(\`Selected: \${menu[choice - 1]}\`);
} while (choice !== 4);

console.log("Thanks for ordering! 🎉");`,output:`x is: 10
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
Thanks for ordering! 🎉`,play:{lang:`javascript`,code:`// Basic do...while — always runs at least once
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
  console.log("\\n📋 Menu:");
  menu.forEach((item, i) => console.log(\`  \${i + 1}. \${item}\`));
  
  // Simulating user choices
  iteration++;
  choice = iteration >= 3 ? 4 : iteration; // Pick items, then exit
  console.log(\`Selected: \${menu[choice - 1]}\`);
} while (choice !== 4);

console.log("Thanks for ordering! 🎉");`},quiz:[{question:`What's the key difference between while and do...while?`,options:[`Speed`,`do...while always runs at least once`,`while is newer`,`No difference`],answer:1,explanation:`do...while executes the loop body first, then checks the condition. This guarantees at least one execution.`},{question:`When is do...while most useful?`,options:[`When you need infinite loops`,`When the body must run at least once`,`When counting`,`For array iteration`],answer:1,explanation:`do...while is ideal when you need at least one execution — like showing a menu before asking if the user wants to continue.`}]},{id:`m5l4`,slug:`break-continue`,title:`Break & Continue`,content:`\`break\` and \`continue\` give you **fine-grained control** over loops — like having a fast-forward and skip button on a remote control. 🎮

**\`break\`** — "STOP! I'm done with this loop."
Exits the loop immediately, no more iterations.

**\`continue\`** — "Skip this one, move to the next."
Skips the rest of the current iteration and jumps to the next one.

**Real-life analogy:**
Imagine checking your email:
- **\`continue\`** = "This is spam, skip to next email"
- **\`break\`** = "Found the email I was looking for, stop checking"

**Best practices:**
- Use \`break\` to exit early when you've found what you need
- Use \`continue\` to skip items that don't meet criteria
- Don't overuse them — they can make code harder to follow

**Try it yourself:** Find the first number divisible by 7 in an array using break.`,code:`// break — stop the loop early
console.log("Finding first even number:");
const numbers = [1, 3, 5, 4, 7, 9];
for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] % 2 === 0) {
    console.log("Found it:", numbers[i], "at index", i);
    break; // Stop searching!
  }
  console.log("Checked:", numbers[i], "(odd, keep looking)");
}

// continue — skip certain items
console.log("\\nPrinting only odd numbers:");
for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) continue; // Skip even numbers
  console.log(i);
}

// Real-world: Process valid orders only
console.log("\\nProcessing orders:");
const orders = [
  { id: 1, status: "paid" },
  { id: 2, status: "cancelled" },
  { id: 3, status: "paid" },
  { id: 4, status: "pending" },
  { id: 5, status: "paid" },
];

for (const order of orders) {
  if (order.status !== "paid") {
    console.log(\`  Order #\${order.id}: Skipped (\${order.status})\`);
    continue;
  }
  console.log(\`  Order #\${order.id}: ✅ Shipped!\`);
}`,output:`Finding first even number:
Checked: 1 (odd, keep looking)
Checked: 3 (odd, keep looking)
Checked: 5 (odd, keep looking)
Found it: 4 at index 3

Printing only odd numbers:
1
3
5
7
9

Processing orders:
  Order #1: ✅ Shipped!
  Order #2: Skipped (cancelled)
  Order #3: ✅ Shipped!
  Order #4: Skipped (pending)
  Order #5: ✅ Shipped!`,play:{lang:`javascript`,code:`// break — stop the loop early
console.log("Finding first even number:");
const numbers = [1, 3, 5, 4, 7, 9];
for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] % 2 === 0) {
    console.log("Found it:", numbers[i], "at index", i);
    break; // Stop searching!
  }
  console.log("Checked:", numbers[i], "(odd, keep looking)");
}

// continue — skip certain items
console.log("\\nPrinting only odd numbers:");
for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) continue; // Skip even numbers
  console.log(i);
}

// Real-world: Process valid orders only
console.log("\\nProcessing orders:");
const orders = [
  { id: 1, status: "paid" },
  { id: 2, status: "cancelled" },
  { id: 3, status: "paid" },
  { id: 4, status: "pending" },
  { id: 5, status: "paid" },
];

for (const order of orders) {
  if (order.status !== "paid") {
    console.log(\`  Order #\${order.id}: Skipped (\${order.status})\`);
    continue;
  }
  console.log(\`  Order #\${order.id}: ✅ Shipped!\`);
}`},quiz:[{question:`What does 'break' do in a loop?`,options:[`Pauses the loop`,`Exits the loop completely`,`Skips one iteration`,`Restarts the loop`],answer:1,explanation:`break immediately exits the loop entirely — no more iterations will run after it.`},{question:`What does 'continue' do in a loop?`,options:[`Exits the loop`,`Skips to the next iteration`,`Pauses the loop`,`Repeats the current iteration`],answer:1,explanation:`continue skips the rest of the current iteration and jumps directly to the next one.`},{question:`When is break most useful?`,options:[`When counting`,`When you find what you're looking for`,`For every loop`,`For infinite loops only`],answer:1,explanation:`break is ideal for searching — once you find the item you need, there's no point continuing the loop.`}]}]},{id:`m6`,title:`Functions`,summary:``,lessons:[{id:`m6l1`,slug:`function-declarations`,title:`Function Declarations`,content:`Functions are **reusable recipes**. You write the instructions once, then call them whenever you need them. 📝

**Why functions matter:**
- **DRY** — Don't Repeat Yourself
- **Organization** — Break complex problems into smaller pieces
- **Reusability** — Write once, use everywhere
- **Abstraction** — Hide complex details behind a simple name

**Anatomy:**
\`\`\`
function name(parameters) {
  // recipe steps
  return result;
}
\`\`\`

**Hoisting:** Function declarations are "hoisted" — you can call them BEFORE they're defined in your code. JavaScript reads ahead! 📖

**Try it yourself:** Write a function that takes a name and returns a personalized greeting based on the time of day.`,code:`// Function declaration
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
console.log(\`BMI: \${result.bmi} (\${result.category})\`);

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
console.log("Return value:", output); // undefined`,output:`Hello, Alex! 👋
Hello, Sam! 👋
BMI: 22.9 (Normal)
8
LOG: test
Return value: undefined`,play:{lang:`javascript`,code:`// Function declaration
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
console.log(\`BMI: \${result.bmi} (\${result.category})\`);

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
console.log("Return value:", output); // undefined`},quiz:[{question:`What does 'return' do in a function?`,options:[`Prints to console`,`Sends a value back to the caller`,`Stops the program`,`Creates a variable`],answer:1,explanation:`return sends a value back to wherever the function was called. Execution of the function stops at return.`},{question:`What is 'hoisting'?`,options:[`Moving code to the top`,`Function declarations are available before their line`,`A type of loop`,`An error`],answer:1,explanation:`Hoisting means function declarations are processed before code execution, so you can call them before they appear in the code.`},{question:`What does a function return if there's no return statement?`,options:[`null`,`0`,`undefined`,`Error`],answer:2,explanation:`Functions without an explicit return statement automatically return undefined.`}]},{id:`m6l2`,slug:`function-expressions-arrow-functions`,title:`Function Expressions & Arrow Functions`,content:`Beyond function declarations, JavaScript offers two more ways to create functions. Each has its personality! 🎭

**Function Expression** — Assign a function to a variable:
\`const greet = function(name) { return "Hi " + name; };\`
NOT hoisted — must be defined before use.

**Arrow Function** — The sleek modern syntax:
\`const greet = (name) => "Hi " + name;\`
Shorter, cleaner, and handles \`this\` differently.

**Arrow function shortcuts:**
- One parameter? Skip parentheses: \`name => "Hi " + name\`
- One-line return? Skip curly braces AND return: \`(a, b) => a + b\`
- No parameters? Empty parens: \`() => "Hello!"\`

**When to use which:**
- Arrow functions for most things (cleaner)
- Function declarations for top-level functions (hoisting is nice)
- Function expressions when you need a named function in a variable`,code:`// Function Expression (stored in a variable)
const multiply = function(a, b) {
  return a * b;
};
console.log(multiply(4, 5)); // 20

// Arrow Function — the modern way ✨
const divide = (a, b) => {
  if (b === 0) return "Can't divide by zero!";
  return a / b;
};
console.log(divide(10, 3)); // 3.333...

// Arrow shortcuts — progressively shorter!
// Full version
const add1 = (a, b) => { return a + b; };
// One-line implicit return (no braces, no return keyword)
const add2 = (a, b) => a + b;
// Single parameter (no parens needed)
const double = n => n * 2;
// No parameters
const sayHi = () => "Hi there! 👋";

console.log(add2(3, 7));     // 10
console.log(double(5));      // 10
console.log(sayHi());        // Hi there! 👋

// Arrow functions shine with array methods
const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map(n => n * 2);
const evens = numbers.filter(n => n % 2 === 0);
console.log("Doubled:", doubled);
console.log("Evens:", evens);`,output:`20
3.3333333333333335
10
10
Hi there! 👋
Doubled: [2, 4, 6, 8, 10]
Evens: [2, 4]`,play:{lang:`javascript`,code:`// Function Expression (stored in a variable)
const multiply = function(a, b) {
  return a * b;
};
console.log(multiply(4, 5)); // 20

// Arrow Function — the modern way ✨
const divide = (a, b) => {
  if (b === 0) return "Can't divide by zero!";
  return a / b;
};
console.log(divide(10, 3)); // 3.333...

// Arrow shortcuts — progressively shorter!
// Full version
const add1 = (a, b) => { return a + b; };
// One-line implicit return (no braces, no return keyword)
const add2 = (a, b) => a + b;
// Single parameter (no parens needed)
const double = n => n * 2;
// No parameters
const sayHi = () => "Hi there! 👋";

console.log(add2(3, 7));     // 10
console.log(double(5));      // 10
console.log(sayHi());        // Hi there! 👋

// Arrow functions shine with array methods
const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map(n => n * 2);
const evens = numbers.filter(n => n % 2 === 0);
console.log("Doubled:", doubled);
console.log("Evens:", evens);`},quiz:[{question:`What's the main syntax difference with arrow functions?`,options:[`They use 'fn' keyword`,`They use => instead of function keyword`,`They can't return values`,`They need parentheses always`],answer:1,explanation:`Arrow functions use => (fat arrow) syntax and omit the 'function' keyword: (params) => expression.`},{question:`Can you skip parentheses in an arrow function?`,options:[`Never`,`When there's exactly one parameter`,`Always`,`When there are no parameters`],answer:1,explanation:`With exactly one parameter, parentheses are optional: x => x * 2. Zero or multiple parameters need parentheses.`},{question:`Are function expressions hoisted?`,options:[`Yes`,`No`,`Only with const`,`Only arrow functions`],answer:1,explanation:`Function expressions (including arrows) are NOT hoisted. You must define them before calling them.`}]},{id:`m6l3`,slug:`parameters-return-values-defaults`,title:`Parameters, Return Values & Defaults`,content:`Parameters are the **inputs** to your function recipe, and return values are the **output**. Like a blender — you put in fruit (parameters), press blend, and get a smoothie (return value). 🍹

**Default Parameters:** Give parameters a fallback value in case nothing is passed:
\`function greet(name = "stranger") { ... }\`

This prevents \`undefined\` disasters and makes functions more robust.

**Multiple returns:** A function can have multiple return statements (usually inside if/else), but only ONE executes per call.

**Returning objects:** Use parentheses with arrow functions to return an object literal:
\`const makeUser = (name) => ({ name, role: "user" });\`

Without the parens, JavaScript thinks {} is a code block, not an object!`,code:`// Default parameters — fallback values
function createProfile(name, role = "Student", level = 1) {
  return \`\${name} | \${role} | Level \${level}\`;
}

console.log(createProfile("Alex"));               // Uses all defaults
console.log(createProfile("Sam", "Teacher"));      // Override role
console.log(createProfile("Jo", "Admin", 99));     // Override both

// Multiple return paths
function getDiscount(memberType) {
  if (memberType === "VIP") return 0.20;
  if (memberType === "Regular") return 0.10;
  if (memberType === "New") return 0.05;
  return 0; // Default: no discount
}

const discount = getDiscount("VIP");
console.log(\`\\nDiscount: \${discount * 100}%\`);

// Returning objects from arrow functions
const makeUser = (name, age) => ({ 
  name, 
  age, 
  joined: new Date().getFullYear(),
  greeting: \`Hi, I'm \${name}!\`
});

const user = makeUser("Alex", 25);
console.log(user);

// Functions that return functions (!) 🤯
function multiplier(factor) {
  return (number) => number * factor;
}

const triple = multiplier(3);
const quadruple = multiplier(4);
console.log(triple(10));    // 30
console.log(quadruple(10)); // 40`,output:`Alex | Student | Level 1
Sam | Teacher | Level 1
Jo | Admin | Level 99

Discount: 20%
{ name: 'Alex', age: 25, joined: 2026, greeting: "Hi, I'm Alex!" }
30
40`,play:{lang:`javascript`,code:`// Default parameters — fallback values
function createProfile(name, role = "Student", level = 1) {
  return \`\${name} | \${role} | Level \${level}\`;
}

console.log(createProfile("Alex"));               // Uses all defaults
console.log(createProfile("Sam", "Teacher"));      // Override role
console.log(createProfile("Jo", "Admin", 99));     // Override both

// Multiple return paths
function getDiscount(memberType) {
  if (memberType === "VIP") return 0.20;
  if (memberType === "Regular") return 0.10;
  if (memberType === "New") return 0.05;
  return 0; // Default: no discount
}

const discount = getDiscount("VIP");
console.log(\`\\nDiscount: \${discount * 100}%\`);

// Returning objects from arrow functions
const makeUser = (name, age) => ({ 
  name, 
  age, 
  joined: new Date().getFullYear(),
  greeting: \`Hi, I'm \${name}!\`
});

const user = makeUser("Alex", 25);
console.log(user);

// Functions that return functions (!) 🤯
function multiplier(factor) {
  return (number) => number * factor;
}

const triple = multiplier(3);
const quadruple = multiplier(4);
console.log(triple(10));    // 30
console.log(quadruple(10)); // 40`},quiz:[{question:`What happens if you don't pass a value for a parameter with a default?`,options:[`Error`,`null`,`The default value is used`,`0`],answer:2,explanation:`Default parameters provide fallback values. If you don't pass an argument, the default is used instead of undefined.`},{question:`How do you return an object from an arrow function?`,options:[`=> {}`,`=> ({})`,`=> return {}`,`=> new {}`],answer:1,explanation:`Wrap the object in parentheses: => ({ key: value }). Without parens, JS thinks { } is a code block.`}]},{id:`m6l4`,slug:`rest-parameters-spread`,title:`Rest Parameters & Spread`,content:'The `...` operator (three dots) is one of the most powerful features in modern JavaScript. It does TWO things depending on context:\n\n**Rest Parameters** (`...` in function definition) — "Gather up the remaining arguments into an array"\n`function sum(...numbers) { }` — numbers becomes an array of all arguments\n\n**Spread Operator** (`...` when calling/using) — "Spread out an array into individual elements"\n`Math.max(...[1, 2, 3])` — same as `Math.max(1, 2, 3)`\n\n**Analogy:**\n- **Rest** = packing a suitcase (gathering items into one bag) 🧳\n- **Spread** = unpacking a suitcase (spreading items out) 👕👖🧦\n\n**Common uses of spread:**\n- Copy arrays: `[...original]`\n- Merge arrays: `[...arr1, ...arr2]`\n- Copy objects: `{...original}`\n- Merge objects: `{...defaults, ...custom}`',code:`// Rest parameters — gather arguments into an array
function sum(...numbers) {
  return numbers.reduce((total, n) => total + n, 0);
}
console.log(sum(1, 2, 3));        // 6
console.log(sum(10, 20, 30, 40)); // 100

// Rest with named params (rest must be last!)
function introduce(greeting, ...names) {
  names.forEach(name => console.log(\`\${greeting}, \${name}!\`));
}
introduce("Hello", "Alex", "Sam", "Jo");

// Spread — unpack arrays
const nums = [3, 7, 1, 9, 4];
console.log("\\nMax:", Math.max(...nums)); // 9

// Copy & merge arrays
const front = ["HTML", "CSS", "JS"];
const back = ["Node", "Python"];
const fullStack = [...front, ...back];
console.log("Full stack:", fullStack);

// Copy & merge objects
const defaults = { theme: "light", lang: "en", fontSize: 14 };
const userPrefs = { theme: "dark", fontSize: 18 };
const settings = { ...defaults, ...userPrefs }; // userPrefs overrides!
console.log("\\nSettings:", settings);`,output:`6
100
Hello, Alex!
Hello, Sam!
Hello, Jo!

Max: 9
Full stack: ["HTML", "CSS", "JS", "Node", "Python"]

Settings: { theme: "dark", lang: "en", fontSize: 18 }`,play:{lang:`javascript`,code:`// Rest parameters — gather arguments into an array
function sum(...numbers) {
  return numbers.reduce((total, n) => total + n, 0);
}
console.log(sum(1, 2, 3));        // 6
console.log(sum(10, 20, 30, 40)); // 100

// Rest with named params (rest must be last!)
function introduce(greeting, ...names) {
  names.forEach(name => console.log(\`\${greeting}, \${name}!\`));
}
introduce("Hello", "Alex", "Sam", "Jo");

// Spread — unpack arrays
const nums = [3, 7, 1, 9, 4];
console.log("\\nMax:", Math.max(...nums)); // 9

// Copy & merge arrays
const front = ["HTML", "CSS", "JS"];
const back = ["Node", "Python"];
const fullStack = [...front, ...back];
console.log("Full stack:", fullStack);

// Copy & merge objects
const defaults = { theme: "light", lang: "en", fontSize: 14 };
const userPrefs = { theme: "dark", fontSize: 18 };
const settings = { ...defaults, ...userPrefs }; // userPrefs overrides!
console.log("\\nSettings:", settings);`},quiz:[{question:`What does ...args do in a function parameter?`,options:[`Spreads args out`,`Gathers all arguments into an array`,`Creates three variables`,`Causes an error`],answer:1,explanation:`In function parameters, ... (rest) gathers all remaining arguments into a single array.`},{question:`What does [...arr1, ...arr2] create?`,options:[`A nested array`,`A merged copy of both arrays`,`An error`,`A string`],answer:1,explanation:`The spread operator unpacks both arrays and creates a new merged array containing all elements from both.`},{question:`Where must rest parameters appear?`,options:[`First`,`Anywhere`,`Last`,`Middle`],answer:2,explanation:`Rest parameters must always be the last parameter in a function definition — they collect 'the rest'.`}]},{id:`m6l5`,slug:`callback-functions`,title:`Callback Functions`,content:`A callback is a function **passed as an argument** to another function. The receiving function decides when to "call it back." 📞

**Real-life analogy:**
Ordering food at a restaurant:
1. You place your order (call a function)
2. You give them your table number (the callback)
3. When the food is ready, they call you back!

You don't wait at the counter — you gave them a way to reach you.

**Why callbacks matter:**
- Array methods (\`map\`, \`filter\`, \`forEach\`) use callbacks
- Event listeners are callbacks
- Asynchronous operations use callbacks
- They enable powerful patterns like middleware

**Think of callbacks as:** "Hey function, here's another function. Run it when you're ready."`,code:`// A callback is just a function passed to another function
function processUser(name, callback) {
  console.log("Processing user:", name);
  callback(name); // "calling back" the function we received
}

processUser("Alex", function(name) {
  console.log(\`Welcome aboard, \${name}! 🎉\`);
});

// Arrow callback (cleaner)
processUser("Sam", (name) => {
  console.log(\`\${name}'s profile created ✅\`);
});

// Callbacks with array methods (you use these daily!)
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// forEach — do something with each item
console.log("\\nEven numbers:");
numbers.forEach(n => {
  if (n % 2 === 0) console.log(n);
});

// map — transform each item
const squared = numbers.map(n => n ** 2);
console.log("\\nSquared:", squared.slice(0, 5), "...");

// filter — keep items that pass a test
const bigNums = numbers.filter(n => n > 5);
console.log("Greater than 5:", bigNums);

// Chaining callbacks — the real power! 🔗
const result = numbers
  .filter(n => n % 2 === 0)    // Keep evens: [2, 4, 6, 8, 10]
  .map(n => n * 10)             // Multiply: [20, 40, 60, 80, 100]
  .reduce((sum, n) => sum + n); // Sum: 300

console.log("\\nChained result:", result);`,output:`Processing user: Alex
Welcome aboard, Alex! 🎉
Processing user: Sam
Sam's profile created ✅

Even numbers:
2
4
6
8
10

Squared: [1, 4, 9, 16, 25] ...
Greater than 5: [6, 7, 8, 9, 10]

Chained result: 300`,play:{lang:`javascript`,code:`// A callback is just a function passed to another function
function processUser(name, callback) {
  console.log("Processing user:", name);
  callback(name); // "calling back" the function we received
}

processUser("Alex", function(name) {
  console.log(\`Welcome aboard, \${name}! 🎉\`);
});

// Arrow callback (cleaner)
processUser("Sam", (name) => {
  console.log(\`\${name}'s profile created ✅\`);
});

// Callbacks with array methods (you use these daily!)
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// forEach — do something with each item
console.log("\\nEven numbers:");
numbers.forEach(n => {
  if (n % 2 === 0) console.log(n);
});

// map — transform each item
const squared = numbers.map(n => n ** 2);
console.log("\\nSquared:", squared.slice(0, 5), "...");

// filter — keep items that pass a test
const bigNums = numbers.filter(n => n > 5);
console.log("Greater than 5:", bigNums);

// Chaining callbacks — the real power! 🔗
const result = numbers
  .filter(n => n % 2 === 0)    // Keep evens: [2, 4, 6, 8, 10]
  .map(n => n * 10)             // Multiply: [20, 40, 60, 80, 100]
  .reduce((sum, n) => sum + n); // Sum: 300

console.log("\\nChained result:", result);`},quiz:[{question:`What is a callback function?`,options:[`A function that calls itself`,`A function passed as an argument to another function`,`A function that returns a value`,`A function that loops`],answer:1,explanation:`A callback is a function passed into another function as an argument, which is then invoked ('called back') inside that function.`},{question:`Which array method transforms each element?`,options:[`filter()`,`forEach()`,`map()`,`reduce()`],answer:2,explanation:`map() creates a new array by applying the callback function to each element, transforming them.`},{question:`What does filter() return?`,options:[`A single value`,`A new array with elements that passed the test`,`The original array modified`,`A boolean`],answer:1,explanation:`filter() creates a new array containing only the elements for which the callback returned true.`}]}]},{id:`m7`,title:`Arrays`,summary:``,lessons:[{id:`m7l1`,slug:`creating-accessing-arrays`,title:`Creating & Accessing Arrays`,content:'Arrays are **ordered lists** of values. Think of them as a numbered shelf where each slot holds something. 📚\n\n**Key facts:**\n- Zero-indexed: first item is at position 0 (not 1!)\n- Can hold ANY type of value — even mixed types\n- Dynamic size — they grow and shrink as needed\n- Technically objects under the hood (everything in JS is!)\n\n**Creating arrays:**\n- Array literal: `[1, 2, 3]` (use this!)\n- Array constructor: `new Array(3)` (avoid this)\n- Array.from(): `Array.from("hello")` → `["h","e","l","l","o"]`\n- Array.of(): `Array.of(1, 2, 3)`\n\n**Accessing elements:**\n- By index: `arr[0]`\n- Last element: `arr[arr.length - 1]` or `arr.at(-1)`\n- Destructuring: `const [first, second] = arr`',code:`// Creating arrays
const fruits = ["🍎", "🍌", "🍒", "🍇", "🍊"];
const mixed = [42, "hello", true, null, [1, 2]]; // Mixed types!
const empty = [];

// Accessing elements (zero-indexed!)
console.log("First:", fruits[0]);     // 🍎
console.log("Third:", fruits[2]);     // 🍒
console.log("Last:", fruits[fruits.length - 1]); // 🍊
console.log("Last (modern):", fruits.at(-1));     // 🍊

// Array length
console.log("Total fruits:", fruits.length); // 5

// Destructuring — extract values elegantly
const [first, second, ...rest] = fruits;
console.log("\\nFirst:", first);   // 🍎
console.log("Second:", second);    // 🍌
console.log("Rest:", rest);        // ["🍒", "🍇", "🍊"]

// Checking arrays
console.log("\\nIs array?", Array.isArray(fruits)); // true
console.log("Includes 🍌?", fruits.includes("🍌")); // true
console.log("Index of 🍒:", fruits.indexOf("🍒"));   // 2

// Array.from — create arrays from other things
const letters = Array.from("JavaScript");
console.log("\\nLetters:", letters.slice(0, 4).join(", "));`,output:`First: 🍎
Third: 🍒
Last: 🍊
Last (modern): 🍊
Total fruits: 5

First: 🍎
Second: 🍌
Rest: ["🍒", "🍇", "🍊"]

Is array? true
Includes 🍌? true
Index of 🍒: 2

Letters: J, a, v, a`,play:{lang:`javascript`,code:`// Creating arrays
const fruits = ["🍎", "🍌", "🍒", "🍇", "🍊"];
const mixed = [42, "hello", true, null, [1, 2]]; // Mixed types!
const empty = [];

// Accessing elements (zero-indexed!)
console.log("First:", fruits[0]);     // 🍎
console.log("Third:", fruits[2]);     // 🍒
console.log("Last:", fruits[fruits.length - 1]); // 🍊
console.log("Last (modern):", fruits.at(-1));     // 🍊

// Array length
console.log("Total fruits:", fruits.length); // 5

// Destructuring — extract values elegantly
const [first, second, ...rest] = fruits;
console.log("\\nFirst:", first);   // 🍎
console.log("Second:", second);    // 🍌
console.log("Rest:", rest);        // ["🍒", "🍇", "🍊"]

// Checking arrays
console.log("\\nIs array?", Array.isArray(fruits)); // true
console.log("Includes 🍌?", fruits.includes("🍌")); // true
console.log("Index of 🍒:", fruits.indexOf("🍒"));   // 2

// Array.from — create arrays from other things
const letters = Array.from("JavaScript");
console.log("\\nLetters:", letters.slice(0, 4).join(", "));`},quiz:[{question:`What index is the first element of an array?`,options:[`1`,`0`,`-1`,`First`],answer:1,explanation:`Arrays are zero-indexed in JavaScript. The first element is at index 0, second at 1, and so on.`},{question:`How do you get the last element of an array?`,options:[`arr.last()`,`arr[arr.length]`,`arr[arr.length - 1]`,`arr[-1]`],answer:2,explanation:`arr[arr.length - 1] gets the last element. You can also use arr.at(-1) in modern JS.`},{question:`Can arrays hold mixed data types?`,options:[`No, only one type`,`Yes, any types`,`Only numbers and strings`,`Only with special syntax`],answer:1,explanation:`JavaScript arrays can hold any mix of types — numbers, strings, booleans, objects, even other arrays!`}]},{id:`m7l2`,slug:`array-methods-push-pop-shift-unshift`,title:`Array Methods: push, pop, shift, unshift`,content:`These four methods add and remove elements from the **ends** of an array. Think of an array as a line of people: 🧑‍🤝‍🧑

**End of the array (right side):**
- \`push()\` — Add to the end (like someone joining the back of the line)
- \`pop()\` — Remove from the end (last person leaves)

**Beginning of the array (left side):**
- \`unshift()\` — Add to the beginning (someone cuts to the front!)
- \`shift()\` — Remove from the beginning (first person is served)

**Memory trick:**
- "push" and "pop" are like a stack of plates 🍽️
- "shift" moves everything left, "unshift" adds to front

**Performance note:** push/pop are fast (O(1)). shift/unshift are slower (O(n)) because all other elements need to be re-indexed.

**All four return a value:**
- push/unshift → return the new length
- pop/shift → return the removed element`,code:`const queue = ["Alice", "Bob", "Charlie"];
console.log("Start:", queue);

// push — add to end
queue.push("Diana");
console.log("After push:", queue);

// pop — remove from end
const lastPerson = queue.pop();
console.log("Popped:", lastPerson);
console.log("After pop:", queue);

// unshift — add to beginning
queue.unshift("Eve");
console.log("After unshift:", queue);

// shift — remove from beginning
const firstPerson = queue.shift();
console.log("Shifted:", firstPerson);
console.log("After shift:", queue);

// Push multiple at once
queue.push("Frank", "Grace");
console.log("\\nFinal queue:", queue);

// Real-world: Browser history 📜
const history = [];
history.push("google.com");
history.push("github.com");
history.push("codergallery.com");
console.log("\\nBrowsing history:", history);

// Go back (pop the last page)
const lastPage = history.pop();
console.log("Went back from:", lastPage);
console.log("Current history:", history);`,output:`Start: ["Alice", "Bob", "Charlie"]
After push: ["Alice", "Bob", "Charlie", "Diana"]
Popped: Diana
After pop: ["Alice", "Bob", "Charlie"]
After unshift: ["Eve", "Alice", "Bob", "Charlie"]
Shifted: Eve
After shift: ["Alice", "Bob", "Charlie"]

Final queue: ["Alice", "Bob", "Charlie", "Frank", "Grace"]

Browsing history: ["google.com", "github.com", "codergallery.com"]
Went back from: codergallery.com
Current history: ["google.com", "github.com"]`,play:{lang:`javascript`,code:`const queue = ["Alice", "Bob", "Charlie"];
console.log("Start:", queue);

// push — add to end
queue.push("Diana");
console.log("After push:", queue);

// pop — remove from end
const lastPerson = queue.pop();
console.log("Popped:", lastPerson);
console.log("After pop:", queue);

// unshift — add to beginning
queue.unshift("Eve");
console.log("After unshift:", queue);

// shift — remove from beginning
const firstPerson = queue.shift();
console.log("Shifted:", firstPerson);
console.log("After shift:", queue);

// Push multiple at once
queue.push("Frank", "Grace");
console.log("\\nFinal queue:", queue);

// Real-world: Browser history 📜
const history = [];
history.push("google.com");
history.push("github.com");
history.push("codergallery.com");
console.log("\\nBrowsing history:", history);

// Go back (pop the last page)
const lastPage = history.pop();
console.log("Went back from:", lastPage);
console.log("Current history:", history);`},quiz:[{question:`Which method adds to the END of an array?`,options:[`shift()`,`unshift()`,`push()`,`pop()`],answer:2,explanation:`push() adds one or more elements to the end of an array and returns the new length.`},{question:`What does pop() return?`,options:[`The new length`,`The removed element`,`undefined`,`The array`],answer:1,explanation:`pop() removes the last element and returns it. Useful for stack-like data structures.`},{question:`Which is faster: push/pop or shift/unshift?`,options:[`shift/unshift`,`push/pop`,`Same speed`,`Depends on the data`],answer:1,explanation:`push/pop are faster (O(1)) because they work at the end. shift/unshift (O(n)) must re-index all elements.`}]},{id:`m7l3`,slug:`map-filter-reduce`,title:`map, filter, reduce`,content:`These three methods are the **holy trinity** of array manipulation. Master them and you'll feel like a JavaScript wizard. 🧙‍♂️

**\`map()\`** — Transform each element
"Give me a new version of every item"
Like running every photo through a filter 📸

**\`filter()\`** — Keep elements that pass a test
"Give me only the items that match"
Like a bouncer checking IDs at a club 🚪

**\`reduce()\`** — Combine all elements into one value
"Boil everything down to a single result"
Like making a smoothie from many fruits 🍹

**Key insight:** None of these modify the original array! They all create new values.

**The power combo:** Chain them together:
\`arr.filter().map().reduce()\`

This is **functional programming** — you'll see it everywhere in React!`,code:`const students = [
  { name: "Alex", score: 92 },
  { name: "Sam", score: 67 },
  { name: "Jo", score: 88 },
  { name: "Pat", score: 45 },
  { name: "Kim", score: 76 },
];

// map — transform each element
const names = students.map(s => s.name);
console.log("Names:", names);

const grades = students.map(s => ({
  name: s.name,
  grade: s.score >= 70 ? "Pass ✅" : "Fail ❌"
}));
console.log("Grades:", grades);

// filter — keep elements that pass the test
const passing = students.filter(s => s.score >= 70);
console.log("\\nPassing students:", passing.map(s => s.name));

// reduce — combine into a single value
const totalScore = students.reduce((sum, s) => sum + s.score, 0);
const average = totalScore / students.length;
console.log(\`\\nAverage score: \${average.toFixed(1)}\`);

// ⭐ The power combo — chaining!
const honorRollMessage = students
  .filter(s => s.score >= 85)         // Keep high scorers
  .map(s => \`\${s.name} (\${s.score})\`) // Format names
  .join(", ");                          // Join into string

console.log("\\n🏆 Honor Roll:", honorRollMessage);

// Find max score using reduce
const topStudent = students.reduce((best, s) => 
  s.score > best.score ? s : best
);
console.log("Top student:", topStudent.name, "with", topStudent.score);`,output:`Names: ["Alex", "Sam", "Jo", "Pat", "Kim"]
Grades: [{ name: "Alex", grade: "Pass ✅" }, { name: "Sam", grade: "Fail ❌" }, { name: "Jo", grade: "Pass ✅" }, { name: "Pat", grade: "Fail ❌" }, { name: "Kim", grade: "Pass ✅" }]

Passing students: ["Alex", "Jo", "Kim"]

Average score: 73.6

🏆 Honor Roll: Alex (92), Jo (88)
Top student: Alex with 92`,play:{lang:`javascript`,code:`const students = [
  { name: "Alex", score: 92 },
  { name: "Sam", score: 67 },
  { name: "Jo", score: 88 },
  { name: "Pat", score: 45 },
  { name: "Kim", score: 76 },
];

// map — transform each element
const names = students.map(s => s.name);
console.log("Names:", names);

const grades = students.map(s => ({
  name: s.name,
  grade: s.score >= 70 ? "Pass ✅" : "Fail ❌"
}));
console.log("Grades:", grades);

// filter — keep elements that pass the test
const passing = students.filter(s => s.score >= 70);
console.log("\\nPassing students:", passing.map(s => s.name));

// reduce — combine into a single value
const totalScore = students.reduce((sum, s) => sum + s.score, 0);
const average = totalScore / students.length;
console.log(\`\\nAverage score: \${average.toFixed(1)}\`);

// ⭐ The power combo — chaining!
const honorRollMessage = students
  .filter(s => s.score >= 85)         // Keep high scorers
  .map(s => \`\${s.name} (\${s.score})\`) // Format names
  .join(", ");                          // Join into string

console.log("\\n🏆 Honor Roll:", honorRollMessage);

// Find max score using reduce
const topStudent = students.reduce((best, s) => 
  s.score > best.score ? s : best
);
console.log("Top student:", topStudent.name, "with", topStudent.score);`},quiz:[{question:`What does map() return?`,options:[`The original array`,`A single value`,`A new array of same length`,`A boolean`],answer:2,explanation:`map() always returns a new array of the same length, with each element transformed by the callback.`},{question:`What does reduce() return?`,options:[`An array`,`A single accumulated value`,`A boolean`,`The original array`],answer:1,explanation:`reduce() 'reduces' an array down to a single value — could be a number, string, object, or even another array.`},{question:`Do map, filter, and reduce modify the original array?`,options:[`Yes`,`No, they create new values`,`Only reduce does`,`Only filter does`],answer:1,explanation:`None of them mutate the original array — they all return new values. This is a key principle of functional programming.`}]},{id:`m7l4`,slug:`more-array-iteration-methods`,title:`More Array Iteration Methods`,content:"Beyond the big three (map/filter/reduce), arrays have more iteration methods. Each has a specific job! 🛠️\n\n**`forEach()`** — Do something with each element (no return value)\n**`find()`** — Get the FIRST element that matches\n**`findIndex()`** — Get the INDEX of the first match\n**`some()`** — Do ANY elements match? (returns boolean)\n**`every()`** — Do ALL elements match? (returns boolean)\n**`sort()`** — Sort elements (mutates the array! ⚠️)\n**`flat()`** — Flatten nested arrays\n**`flatMap()`** — Map + flatten in one step\n\n**When to use what:**\n- Need to transform? → `map()`\n- Need to find one item? → `find()`\n- Need to check a condition? → `some()` / `every()`\n- Need side effects (logging, DOM updates)? → `forEach()`",code:`const products = [
  { name: "Laptop", price: 999, inStock: true },
  { name: "Phone", price: 699, inStock: true },
  { name: "Tablet", price: 449, inStock: false },
  { name: "Watch", price: 299, inStock: true },
  { name: "Earbuds", price: 149, inStock: true },
];

// find — first match
const expensive = products.find(p => p.price > 900);
console.log("First expensive:", expensive.name);

// findIndex — position of first match
const tabletIndex = products.findIndex(p => p.name === "Tablet");
console.log("Tablet is at index:", tabletIndex);

// some — does ANY item match?
const hasOutOfStock = products.some(p => !p.inStock);
console.log("\\nAny out of stock?", hasOutOfStock); // true

// every — do ALL items match?
const allAffordable = products.every(p => p.price < 1000);
console.log("All under $1000?", allAffordable); // true

// sort — careful, it mutates! ⚠️
const prices = products.map(p => p.price);
const sorted = [...prices].sort((a, b) => a - b); // Copy first!
console.log("\\nSorted prices:", sorted);

// flat — flatten nested arrays
const nested = [[1, 2], [3, 4], [5, [6, 7]]];
console.log("\\nFlat:", nested.flat());      // 1 level
console.log("Deep flat:", nested.flat(2));    // 2 levels

// includes — simple existence check
console.log("\\nHas 699?", prices.includes(699));`,output:`First expensive: Laptop
Tablet is at index: 2

Any out of stock? true
All under $1000? true

Sorted prices: [149, 299, 449, 699, 999]

Flat: [1, 2, 3, 4, 5, [6, 7]]
Deep flat: [1, 2, 3, 4, 5, 6, 7]

Has 699? true`,play:{lang:`javascript`,code:`const products = [
  { name: "Laptop", price: 999, inStock: true },
  { name: "Phone", price: 699, inStock: true },
  { name: "Tablet", price: 449, inStock: false },
  { name: "Watch", price: 299, inStock: true },
  { name: "Earbuds", price: 149, inStock: true },
];

// find — first match
const expensive = products.find(p => p.price > 900);
console.log("First expensive:", expensive.name);

// findIndex — position of first match
const tabletIndex = products.findIndex(p => p.name === "Tablet");
console.log("Tablet is at index:", tabletIndex);

// some — does ANY item match?
const hasOutOfStock = products.some(p => !p.inStock);
console.log("\\nAny out of stock?", hasOutOfStock); // true

// every — do ALL items match?
const allAffordable = products.every(p => p.price < 1000);
console.log("All under $1000?", allAffordable); // true

// sort — careful, it mutates! ⚠️
const prices = products.map(p => p.price);
const sorted = [...prices].sort((a, b) => a - b); // Copy first!
console.log("\\nSorted prices:", sorted);

// flat — flatten nested arrays
const nested = [[1, 2], [3, 4], [5, [6, 7]]];
console.log("\\nFlat:", nested.flat());      // 1 level
console.log("Deep flat:", nested.flat(2));    // 2 levels

// includes — simple existence check
console.log("\\nHas 699?", prices.includes(699));`},quiz:[{question:`What's the difference between find() and filter()?`,options:[`No difference`,`find() returns one element, filter() returns an array`,`filter() is faster`,`find() modifies the array`],answer:1,explanation:`find() returns the first matching element (or undefined). filter() returns an array of ALL matching elements.`},{question:`What does some() return?`,options:[`The matching element`,`An array`,`A boolean (true if any match)`,`The count`],answer:2,explanation:`some() returns true if at least one element passes the test, false if none do. It short-circuits on the first match.`},{question:`Does sort() modify the original array?`,options:[`No, it creates a new one`,`Yes, it mutates in place`,`Only with numbers`,`Only with strings`],answer:1,explanation:`sort() mutates the original array! Always use [...arr].sort() if you want to keep the original intact.`}]}]},{id:`m8`,title:`Objects`,summary:``,lessons:[{id:`m8l1`,slug:`creating-objects-properties`,title:`Creating Objects & Properties`,content:`Objects are **collections of key-value pairs**. If arrays are numbered lists, objects are labeled filing cabinets. 🗄️

**Real-world mapping:**
A person's ID card IS an object:
- Name: "Alex"
- Age: 25
- Country: "Pakistan"

**Creating objects:**
- Object literal: \`{ key: value }\` (use this most of the time)
- \`new Object()\` (avoid — unnecessarily verbose)
- \`Object.create()\` (for inheritance)

**Property shorthand:** When the variable name matches the key:
\`const name = "Alex"; const obj = { name };\` → \`{ name: "Alex" }\`

**Computed properties:** Use brackets for dynamic keys:
\`const key = "color"; const obj = { [key]: "blue" };\` → \`{ color: "blue" }\``,code:`// Creating an object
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
console.log("\\nProfile:", profile);

// Computed properties
const field = "score";
const data = { [field]: 95, [\`\${field}Label\`]: "Final Exam" };
console.log("Dynamic:", data);

// Delete a property
delete user.phone;
console.log("\\nPhone after delete:", user.phone); // undefined`,output:`Alex
alex@example.com
Lahore
Updated age: 26
New phone: +92 300 1234567

Profile: { firstName: "Sam", role: "Developer" }
Dynamic: { score: 95, scoreLabel: "Final Exam" }

Phone after delete: undefined`,play:{lang:`javascript`,code:`// Creating an object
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
console.log("\\nProfile:", profile);

// Computed properties
const field = "score";
const data = { [field]: 95, [\`\${field}Label\`]: "Final Exam" };
console.log("Dynamic:", data);

// Delete a property
delete user.phone;
console.log("\\nPhone after delete:", user.phone); // undefined`},quiz:[{question:`What are the two ways to access object properties?`,options:[`get() and set()`,`dot notation and bracket notation`,`index and key`,`first() and last()`],answer:1,explanation:`Use dot notation (obj.key) for known keys, and bracket notation (obj['key']) for dynamic or special-character keys.`},{question:`What is property shorthand?`,options:[`A shorter variable name`,`Using { name } instead of { name: name }`,`A minified object`,`An object with one property`],answer:1,explanation:`When the variable name matches the key name, you can just write { name } instead of { name: name }.`}]},{id:`m8l2`,slug:`object-methods`,title:`Object Methods`,content:"When a function is stored inside an object, it's called a **method**. Methods are actions that an object can perform. 🎬\n\n**Think of it like this:**\nA dog object has properties (name, breed, age) AND methods (bark, fetch, sit).\n\n**Defining methods:**\n- Traditional: `greet: function() { }`\n- Shorthand: `greet() { }` (modern, cleaner)\n\n**The `this` keyword:** Inside a method, `this` refers to the object itself. It's how the method accesses its own properties.\n\n⚠️ **Arrow functions and `this`:** Arrow functions DON'T have their own `this` — they inherit it from the parent scope. This is a common gotcha! Use regular functions for methods that need `this`.",code:`// Object with methods
const calculator = {
  // Properties
  history: [],
  
  // Method shorthand (modern)
  add(a, b) {
    const result = a + b;
    this.history.push(\`\${a} + \${b} = \${result}\`);
    return result;
  },
  
  subtract(a, b) {
    const result = a - b;
    this.history.push(\`\${a} - \${b} = \${result}\`);
    return result;
  },
  
  getHistory() {
    return this.history;
  },
  
  clear() {
    this.history = [];
    console.log("History cleared! 🧹");
  }
};

console.log(calculator.add(10, 5));      // 15
console.log(calculator.subtract(20, 8)); // 12
console.log(calculator.add(3, 7));       // 10
console.log("History:", calculator.getHistory());

// A more real-world example
const player = {
  name: "Hero",
  health: 100,
  inventory: [],
  
  takeDamage(amount) {
    this.health -= amount;
    console.log(\`\${this.name} took \${amount} damage! HP: \${this.health}\`);
    if (this.health <= 0) console.log("💀 Game Over!");
  },
  
  heal(amount) {
    this.health = Math.min(100, this.health + amount);
    console.log(\`\${this.name} healed! HP: \${this.health}\`);
  },
  
  pickUp(item) {
    this.inventory.push(item);
    console.log(\`Picked up: \${item} 🎒\`);
  }
};

player.takeDamage(30);
player.heal(15);
player.pickUp("Sword");
player.pickUp("Shield");
console.log("\\nInventory:", player.inventory);`,output:`15
12
10
History: ["10 + 5 = 15", "20 - 8 = 12", "3 + 7 = 10"]
Hero took 30 damage! HP: 70
Hero healed! HP: 85
Picked up: Sword 🎒
Picked up: Shield 🎒

Inventory: ["Sword", "Shield"]`,play:{lang:`javascript`,code:`// Object with methods
const calculator = {
  // Properties
  history: [],
  
  // Method shorthand (modern)
  add(a, b) {
    const result = a + b;
    this.history.push(\`\${a} + \${b} = \${result}\`);
    return result;
  },
  
  subtract(a, b) {
    const result = a - b;
    this.history.push(\`\${a} - \${b} = \${result}\`);
    return result;
  },
  
  getHistory() {
    return this.history;
  },
  
  clear() {
    this.history = [];
    console.log("History cleared! 🧹");
  }
};

console.log(calculator.add(10, 5));      // 15
console.log(calculator.subtract(20, 8)); // 12
console.log(calculator.add(3, 7));       // 10
console.log("History:", calculator.getHistory());

// A more real-world example
const player = {
  name: "Hero",
  health: 100,
  inventory: [],
  
  takeDamage(amount) {
    this.health -= amount;
    console.log(\`\${this.name} took \${amount} damage! HP: \${this.health}\`);
    if (this.health <= 0) console.log("💀 Game Over!");
  },
  
  heal(amount) {
    this.health = Math.min(100, this.health + amount);
    console.log(\`\${this.name} healed! HP: \${this.health}\`);
  },
  
  pickUp(item) {
    this.inventory.push(item);
    console.log(\`Picked up: \${item} 🎒\`);
  }
};

player.takeDamage(30);
player.heal(15);
player.pickUp("Sword");
player.pickUp("Shield");
console.log("\\nInventory:", player.inventory);`},quiz:[{question:`What is 'this' inside an object method?`,options:[`The global window`,`The function itself`,`The object that owns the method`,`undefined`],answer:2,explanation:`Inside a regular method, 'this' refers to the object the method belongs to — allowing access to other properties and methods.`},{question:`Why shouldn't you use arrow functions for object methods?`,options:[`They're slower`,`They don't have their own 'this'`,`They can't return values`,`They're not allowed`],answer:1,explanation:`Arrow functions don't have their own 'this' — they inherit it from the parent scope, which is usually not the object.`}]},{id:`m8l3`,slug:`object-keys-values-entries-destructuring`,title:`Object.keys, values, entries & Destructuring`,content:'JavaScript provides powerful methods to work with object data and extract what you need. 🔑\n\n**Object static methods:**\n- `Object.keys(obj)` → array of keys\n- `Object.values(obj)` → array of values\n- `Object.entries(obj)` → array of [key, value] pairs\n- `Object.assign(target, source)` → merge objects\n- `Object.freeze(obj)` → make object immutable\n\n**Destructuring** — extract properties into variables:\n`const { name, age } = user;`\n\nThis is like saying "pull out the name and age from this object and make them variables." It\'s used EVERYWHERE in modern JS and React!\n\n**Renaming:** `const { name: userName } = user;`\n**Default values:** `const { role = "guest" } = user;`\n**Nested:** `const { address: { city } } = user;`',code:`const user = {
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
console.log("\\nEntries:");
Object.entries(user).forEach(([key, value]) => {
  if (typeof value !== "object") {
    console.log(\`  \${key}: \${value}\`);
  }
});

// Destructuring — the magic trick! ✨
const { name, age, role } = user;
console.log(\`\\n\${name}, \${age}, \${role}\`);

// Rename while destructuring
const { name: userName, role: userRole } = user;
console.log(\`Renamed: \${userName} is a \${userRole}\`);

// Default values
const { email = "not provided" } = user;
console.log("Email:", email); // "not provided" (doesn't exist)

// Nested destructuring
const { location: { city, country } } = user;
console.log(\`Location: \${city}, \${country}\`);

// Spread to copy/merge objects
const updatedUser = { ...user, age: 26, email: "alex@cg.com" };
console.log("\\nUpdated:", updatedUser.age, updatedUser.email);`,output:`Keys: ["name", "age", "role", "skills", "location"]
Values: ["Alex", 25, "Developer", ["JS", "React", "Node"], { city: "Lahore", country: "Pakistan" }]

Entries:
  name: Alex
  age: 25
  role: Developer

Alex, 25, Developer
Renamed: Alex is a Developer
Email: not provided
Location: Lahore, Pakistan

Updated: 26 alex@cg.com`,play:{lang:`javascript`,code:`const user = {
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
console.log("\\nEntries:");
Object.entries(user).forEach(([key, value]) => {
  if (typeof value !== "object") {
    console.log(\`  \${key}: \${value}\`);
  }
});

// Destructuring — the magic trick! ✨
const { name, age, role } = user;
console.log(\`\\n\${name}, \${age}, \${role}\`);

// Rename while destructuring
const { name: userName, role: userRole } = user;
console.log(\`Renamed: \${userName} is a \${userRole}\`);

// Default values
const { email = "not provided" } = user;
console.log("Email:", email); // "not provided" (doesn't exist)

// Nested destructuring
const { location: { city, country } } = user;
console.log(\`Location: \${city}, \${country}\`);

// Spread to copy/merge objects
const updatedUser = { ...user, age: 26, email: "alex@cg.com" };
console.log("\\nUpdated:", updatedUser.age, updatedUser.email);`},quiz:[{question:`What does Object.keys() return?`,options:[`The values`,`An array of property names`,`The object itself`,`A count of keys`],answer:1,explanation:`Object.keys() returns an array of the object's own enumerable property names (keys).`},{question:`What is destructuring?`,options:[`Deleting an object`,`Extracting properties into variables`,`Converting to array`,`Freezing an object`],answer:1,explanation:`Destructuring is syntax for extracting values from objects (or arrays) into individual variables.`},{question:`How do you set a default value when destructuring?`,options:[`{ name || 'default' }`,`{ name = 'default' }`,`{ name: 'default' }`,`{ default: name }`],answer:1,explanation:`Use = for defaults: { name = 'default' }. The default is used only if the property is undefined.`}]}]},{id:`m9`,title:`DOM Manipulation`,summary:``,lessons:[{id:`m9l1`,slug:`selecting-elements`,title:`Selecting Elements`,content:'The **DOM (Document Object Model)** is the browser\'s representation of your HTML as a tree of objects. JavaScript can reach into this tree and grab, change, or remove any element. 🌳\n\n**Selection methods (most to least common):**\n- `document.querySelector(css)` — First match (use this!)\n- `document.querySelectorAll(css)` — All matches\n- `document.getElementById(id)` — By ID\n- `document.getElementsByClassName(class)` — By class (live collection)\n- `document.getElementsByTagName(tag)` — By tag (live collection)\n\n**querySelector is king** because it uses CSS selectors — anything you can select in CSS, you can select in JS:\n- `"#myId"` — by ID\n- `".myClass"` — by class\n- `"div > p"` — child combinator\n- `"[data-active=\'true\']"` — attribute selector\n\n**Tip:** `querySelectorAll` returns a NodeList, not an array. Use `Array.from()` or `[...nodeList]` to convert!',code:`// Imagine this HTML:
// <div id="app">
//   <h1 class="title">Hello</h1>
//   <p class="desc">Welcome to my site</p>
//   <ul id="list">
//     <li class="item">Item 1</li>
//     <li class="item">Item 2</li>
//     <li class="item active">Item 3</li>
//   </ul>
// </div>

// querySelector — grabs the FIRST match
const title = document.querySelector(".title");
const activeItem = document.querySelector(".item.active");

// querySelectorAll — grabs ALL matches
const allItems = document.querySelectorAll(".item");
console.log("Total items:", allItems.length); // 3

// Convert NodeList to Array for full array methods
const itemsArray = [...allItems];
const itemTexts = itemsArray.map(el => el.textContent);
console.log("Items:", itemTexts);

// getElementById — fast and simple for IDs
const list = document.getElementById("list");
console.log("List tag:", list.tagName); // "UL"

// Traversing the DOM tree
const firstChild = list.firstElementChild;
const lastChild = list.lastElementChild;
const parent = list.parentElement;
console.log("First child:", firstChild.textContent);
console.log("Parent tag:", parent.tagName);`,output:`Total items: 3
Items: ["Item 1", "Item 2", "Item 3"]
List tag: UL
First child: Item 1
Parent tag: DIV`,play:null,quiz:[{question:`What does querySelector() return?`,options:[`All matching elements`,`The first matching element`,`An array`,`A boolean`],answer:1,explanation:`querySelector() returns the FIRST element that matches the CSS selector, or null if no match is found.`},{question:`What type does querySelectorAll() return?`,options:[`An Array`,`A NodeList`,`An HTMLCollection`,`A Set`],answer:1,explanation:`querySelectorAll() returns a NodeList — array-like but not a true array. Use [...nodeList] to convert.`},{question:`What is the DOM?`,options:[`A database`,`A CSS framework`,`A tree representation of HTML that JS can manipulate`,`A server`],answer:2,explanation:`The DOM is a tree-structured object model of the HTML document. JavaScript uses it to read and modify page content.`}]},{id:`m9l2`,slug:`changing-content-styles`,title:`Changing Content & Styles`,content:"Once you've selected an element, you can change its text, HTML, attributes, and styles. This is where the magic happens! ✨\n\n**Changing content:**\n- `element.textContent` — get/set text only (safest)\n- `element.innerHTML` — get/set HTML (careful: XSS risk!)\n- `element.innerText` — like textContent but respects CSS visibility\n\n**Changing styles:**\n- `element.style.property = value` — inline styles\n- `element.classList.add/remove/toggle` — CSS classes (preferred!)\n\n**Changing attributes:**\n- `element.setAttribute(name, value)`\n- `element.getAttribute(name)`\n- `element.removeAttribute(name)`\n\n**Best practice:** Prefer CSS classes over inline styles. It's cleaner and easier to maintain. Use `classList` for toggling states!",code:`// Changing text content
const heading = document.querySelector("h1");
heading.textContent = "Welcome to CoderGallery! 🚀";

// Changing innerHTML (can include HTML tags)
const container = document.querySelector("#content");
container.innerHTML = "<p>This is <strong>bold</strong> text</p>";

// Changing styles directly
const box = document.querySelector(".box");
box.style.backgroundColor = "#5B4BDB";
box.style.color = "white";
box.style.padding = "20px";
box.style.borderRadius = "12px";

// Better approach: Use CSS classes! 🎨
const button = document.querySelector(".btn");
button.classList.add("active");       // Add a class
button.classList.remove("disabled");  // Remove a class
button.classList.toggle("highlight"); // Toggle on/off
console.log("Has active?", button.classList.contains("active"));

// Changing attributes
const link = document.querySelector("a");
link.setAttribute("href", "https://codergallery.com");
link.setAttribute("target", "_blank");
console.log("Link href:", link.getAttribute("href"));

// Data attributes — custom data storage on elements
const card = document.querySelector(".card");
card.dataset.userId = "123";     // Sets data-user-id="123"
card.dataset.role = "admin";     // Sets data-role="admin"
console.log("User ID:", card.dataset.userId);`,output:`Has active? true
Link href: https://codergallery.com
User ID: 123`,play:null,quiz:[{question:`What's the safest way to change text content?`,options:[`innerHTML`,`textContent`,`innerText`,`outerHTML`],answer:1,explanation:`textContent is safest — it only sets text, not HTML. innerHTML can be a security risk (XSS) if used with user input.`},{question:`How should you change an element's appearance?`,options:[`element.style directly`,`classList.add/remove/toggle`,`innerHTML with style tags`,`setAttribute('style')`],answer:1,explanation:`Using classList to add/remove CSS classes is the best practice — it separates styling from logic and is easier to maintain.`}]},{id:`m9l3`,slug:`adding-removing-elements`,title:`Adding & Removing Elements`,content:"You can create new elements from scratch, add them to the page, move them around, or remove them entirely. It's like being a web page architect! 🏗️\n\n**Creating elements:**\n`document.createElement(tag)` — creates an element in memory (not yet on the page!)\n\n**Adding to the page:**\n- `parent.appendChild(element)` — add to the end\n- `parent.prepend(element)` — add to the beginning\n- `parent.insertBefore(new, reference)` — add before a specific element\n- `element.after(new)` / `element.before(new)` — insert adjacent\n\n**Removing:**\n- `element.remove()` — remove itself (modern)\n- `parent.removeChild(element)` — remove from parent (older)\n\n**Cloning:**\n- `element.cloneNode(true)` — deep copy (including children)\n- `element.cloneNode(false)` — shallow copy (element only)",code:`// Create a new element
const newItem = document.createElement("li");
newItem.textContent = "New Task ✨";
newItem.classList.add("task-item");

// Add it to a list
const taskList = document.querySelector("#tasks");
taskList.appendChild(newItem); // Adds to the end

// Create and prepend (add to beginning)
const urgentItem = document.createElement("li");
urgentItem.textContent = "🔥 Urgent Task!";
urgentItem.style.fontWeight = "bold";
taskList.prepend(urgentItem);

// Build a complete card from scratch
const card = document.createElement("div");
card.classList.add("card");
card.innerHTML = \`
  <h3>JavaScript Course</h3>
  <p>Learn JS from scratch</p>
  <button class="btn">Start Learning</button>
\`;
document.querySelector("#container").appendChild(card);

// Remove an element
const oldItem = document.querySelector(".outdated");
if (oldItem) {
  oldItem.remove(); // Gone! 💨
}

// Replace an element
const oldHeading = document.querySelector("h2");
const newHeading = document.createElement("h2");
newHeading.textContent = "Updated Heading! 🎉";
oldHeading.replaceWith(newHeading);

console.log("DOM updated successfully! ✅");`,output:`DOM updated successfully! ✅`,play:null,quiz:[{question:`What does createElement() do?`,options:[`Adds an element to the page`,`Creates an element in memory`,`Finds an element`,`Removes an element`],answer:1,explanation:`createElement() creates an element in memory. You must then add it to the DOM with appendChild(), prepend(), etc.`},{question:`How do you remove an element from the page?`,options:[`element.delete()`,`element.remove()`,`element.destroy()`,`element.hide()`],answer:1,explanation:`element.remove() removes the element from the DOM entirely. It's the modern, clean way to remove elements.`}]},{id:`m9l4`,slug:`event-listeners`,title:`Event Listeners`,content:'Events are things that happen in the browser — clicks, key presses, scrolling, form submissions. Event listeners let your code **react** to these events. ⚡\n\n**Adding listeners:**\n`element.addEventListener("event", callback)`\n\n**Common events:**\n- `click` — element was clicked\n- `submit` — form was submitted\n- `input` — input value changed\n- `keydown` / `keyup` — keyboard interaction\n- `mouseover` / `mouseout` — mouse hover\n- `load` — page/resource finished loading\n- `scroll` — page was scrolled\n\n**The event object:** Your callback receives an event object with details:\n- `event.target` — the element that triggered the event\n- `event.preventDefault()` — stop default behavior\n- `event.stopPropagation()` — stop event from bubbling up\n\n**Always use addEventListener**, not inline onclick attributes!',code:`// Click event
const button = document.querySelector("#myBtn");
button.addEventListener("click", (event) => {
  console.log("Button clicked! 🖱️");
  console.log("Target:", event.target.tagName);
});

// Input event — real-time tracking
const searchInput = document.querySelector("#search");
searchInput.addEventListener("input", (e) => {
  console.log("Searching for:", e.target.value);
  // Filter results as user types!
});

// Form submission — prevent page reload!
const form = document.querySelector("#loginForm");
form.addEventListener("submit", (e) => {
  e.preventDefault(); // CRUCIAL! Stops page refresh
  
  const email = form.querySelector("#email").value;
  const password = form.querySelector("#password").value;
  
  console.log("Login attempt:", email);
  // Send to server...
});

// Keyboard events
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    console.log("Escape pressed! Closing modal... 🚪");
  }
  if (e.ctrlKey && e.key === "s") {
    e.preventDefault();
    console.log("Custom save! 💾");
  }
});

// Remove an event listener
const handler = () => console.log("Once!");
button.addEventListener("click", handler);
// Later: button.removeEventListener("click", handler);

console.log("All event listeners attached! ✅");`,output:`All event listeners attached! ✅`,play:null,quiz:[{question:`What does event.preventDefault() do?`,options:[`Prevents all events`,`Stops the browser's default action`,`Removes the element`,`Prevents JavaScript from running`],answer:1,explanation:`preventDefault() stops the browser's default behavior — like preventing a form from refreshing the page on submit.`},{question:`What is event.target?`,options:[`The parent element`,`The element that triggered the event`,`The document`,`The event name`],answer:1,explanation:`event.target is the actual element that was interacted with (clicked, typed in, etc.).`},{question:`Why use addEventListener instead of onclick attribute?`,options:[`It's faster`,`It allows multiple listeners and better control`,`onclick doesn't work`,`No difference`],answer:1,explanation:`addEventListener allows multiple listeners on the same event, removing listeners, and options like capture/once.`}]},{id:`m9l5`,slug:`forms-handling`,title:`Forms Handling`,content:'Forms are how users interact with your app — login forms, search bars, checkout pages. Handling them properly is crucial! 📋\n\n**Getting form values:**\n- `input.value` — text, number, email inputs\n- `checkbox.checked` — boolean for checkboxes\n- `select.value` — selected option value\n- `new FormData(form)` — all values at once!\n\n**Validation:**\n- HTML5 attributes: `required`, `minlength`, `pattern`, `type="email"`\n- JavaScript validation: custom checks before submission\n- Real-time validation: check on `input` or `blur` events\n\n**Best practices:**\n- Always use `e.preventDefault()` on form submit\n- Validate both client-side AND server-side\n- Show clear error messages\n- Disable submit button while processing',code:`// Complete form handling example
const form = document.querySelector("#signupForm");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  
  // Get values using FormData (cleanest way!)
  const formData = new FormData(form);
  const data = Object.fromEntries(formData);
  console.log("Form data:", data);
  
  // Manual validation
  const errors = [];
  
  if (!data.username || data.username.length < 3) {
    errors.push("Username must be at least 3 characters");
  }
  
  if (!data.email || !data.email.includes("@")) {
    errors.push("Please enter a valid email");
  }
  
  if (!data.password || data.password.length < 8) {
    errors.push("Password must be at least 8 characters");
  }
  
  if (errors.length > 0) {
    console.log("❌ Errors:", errors);
    return;
  }
  
  console.log("✅ Form is valid! Submitting...");
});

// Real-time validation on input
const emailInput = document.querySelector("#email");
emailInput.addEventListener("blur", (e) => {
  const email = e.target.value;
  const isValid = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email);
  
  if (!isValid && email) {
    e.target.style.borderColor = "red";
    console.log("Invalid email format");
  } else {
    e.target.style.borderColor = "green";
  }
});

// Dynamic form — show/hide fields
const roleSelect = document.querySelector("#role");
roleSelect.addEventListener("change", (e) => {
  const companyField = document.querySelector("#companyField");
  companyField.style.display = e.target.value === "business" ? "block" : "none";
});

console.log("Form handlers ready! 📋");`,output:`Form handlers ready! 📋`,play:null,quiz:[{question:`What's the cleanest way to get all form values?`,options:[`Selecting each input`,`new FormData(form)`,`form.values()`,`JSON.parse(form)`],answer:1,explanation:`new FormData(form) grabs all form values at once. Use Object.fromEntries(formData) to convert to a plain object.`},{question:`Why use e.preventDefault() on form submit?`,options:[`To validate`,`To prevent the page from refreshing`,`To clear the form`,`To disable the button`],answer:1,explanation:`By default, form submission reloads the page. preventDefault() stops this so you can handle submission with JavaScript.`}]}]},{id:`m10`,title:`Events`,summary:``,lessons:[{id:`m10l1`,slug:`click-mouse-events`,title:`Click & Mouse Events`,content:"Mouse events give you fine-grained control over user interactions. From simple clicks to drag operations, JavaScript tracks every mouse movement! 🖱️\n\n**Click events:**\n- `click` — standard click\n- `dblclick` — double click\n- `contextmenu` — right click\n\n**Mouse movement:**\n- `mouseenter` / `mouseleave` — enter/leave element (doesn't bubble)\n- `mouseover` / `mouseout` — similar but bubbles to children\n- `mousemove` — fires continuously as mouse moves\n\n**Mouse button events:**\n- `mousedown` — button pressed\n- `mouseup` — button released\n\n**Event properties:**\n- `event.clientX/Y` — position relative to viewport\n- `event.pageX/Y` — position relative to page\n- `event.button` — which button (0=left, 1=middle, 2=right)",code:`// Click events
const card = document.querySelector(".card");

card.addEventListener("click", () => {
  console.log("Card clicked! 🖱️");
});

card.addEventListener("dblclick", () => {
  console.log("Double clicked! Opening editor... ✏️");
});

// Right-click custom menu
card.addEventListener("contextmenu", (e) => {
  e.preventDefault(); // Prevent default context menu
  console.log("Custom menu at:", e.clientX, e.clientY);
});

// Mouse tracking — follow the cursor
const tracker = document.querySelector("#tracker");
document.addEventListener("mousemove", (e) => {
  tracker.style.left = e.clientX + "px";
  tracker.style.top = e.clientY + "px";
});

// Hover effects with JS
const buttons = document.querySelectorAll(".btn");
buttons.forEach(btn => {
  btn.addEventListener("mouseenter", () => {
    btn.style.transform = "scale(1.05)";
    console.log("Hovering:", btn.textContent);
  });
  
  btn.addEventListener("mouseleave", () => {
    btn.style.transform = "scale(1)";
  });
});

console.log("Mouse events ready! 🖱️");`,output:`Mouse events ready! 🖱️`,play:null,quiz:[{question:`What's the difference between mouseenter and mouseover?`,options:[`No difference`,`mouseenter doesn't bubble`,`mouseover is faster`,`mouseenter fires less`],answer:1,explanation:`mouseenter doesn't bubble — it only fires for the target element. mouseover also fires for child elements, which can cause repeated triggers.`},{question:`How do you prevent the default right-click menu?`,options:[`return false`,`e.preventDefault() on contextmenu`,`e.stopPropagation()`,`Remove the handler`],answer:1,explanation:`Listen for the 'contextmenu' event and call e.preventDefault() to suppress the browser's default right-click menu.`}]},{id:`m10l2`,slug:`keyboard-events`,title:`Keyboard Events`,content:'Keyboard events let you respond to key presses — essential for shortcuts, games, accessibility, and form handling! ⌨️\n\n**Event types:**\n- `keydown` — key is pressed (fires repeatedly if held)\n- `keyup` — key is released\n- `keypress` — DEPRECATED ⚠️ (don\'t use!)\n\n**Key properties:**\n- `event.key` — the character ("a", "Enter", "ArrowUp")\n- `event.code` — physical key ("KeyA", "Enter", "ArrowUp")\n- `event.ctrlKey` / `event.shiftKey` / `event.altKey` — modifier keys\n\n**`key` vs `code`:**\n- `key` = what character it produces (affected by keyboard layout)\n- `code` = which physical key was pressed (same regardless of layout)\n\nUse `key` for character input, `code` for keyboard shortcuts.',code:`// Listen for specific keys
document.addEventListener("keydown", (e) => {
  // Arrow key navigation
  switch (e.key) {
    case "ArrowUp":
      console.log("⬆️ Moving up!");
      break;
    case "ArrowDown":
      console.log("⬇️ Moving down!");
      break;
    case "ArrowLeft":
      console.log("⬅️ Moving left!");
      break;
    case "ArrowRight":
      console.log("➡️ Moving right!");
      break;
  }
  
  // Keyboard shortcuts with modifiers
  if (e.ctrlKey && e.key === "s") {
    e.preventDefault(); // Prevent browser save dialog
    console.log("💾 Custom save triggered!");
  }
  
  if (e.ctrlKey && e.key === "k") {
    e.preventDefault();
    console.log("🔍 Search palette opened!");
  }
  
  // Escape to close
  if (e.key === "Escape") {
    console.log("🚪 Closing modal/panel...");
  }
});

// Type-ahead search
const searchInput = document.querySelector("#search");
searchInput.addEventListener("keyup", (e) => {
  const query = e.target.value.toLowerCase();
  console.log("Searching:", query);
  
  // Enter to submit
  if (e.key === "Enter") {
    console.log("🔎 Executing search for:", query);
  }
});

console.log("Keyboard handlers active! ⌨️");
console.log("Try: Ctrl+S, Arrow keys, Escape");`,output:`Keyboard handlers active! ⌨️
Try: Ctrl+S, Arrow keys, Escape`,play:null,quiz:[{question:`Which keyboard event should you use instead of keypress?`,options:[`keypress (it's fine)`,`keydown`,`keyclick`,`keyinput`],answer:1,explanation:`keypress is deprecated. Use keydown for most keyboard interactions — it fires for all keys including special ones.`},{question:`What's the difference between event.key and event.code?`,options:[`No difference`,`key = character, code = physical key`,`code is deprecated`,`key is faster`],answer:1,explanation:`event.key gives the character produced ('a'), while event.code gives the physical key pressed ('KeyA') regardless of layout.`}]},{id:`m10l3`,slug:`event-bubbling-delegation`,title:`Event Bubbling & Delegation`,content:`**Event bubbling** is one of the most important concepts in DOM events. When you click a button inside a div inside the body, the click event fires on ALL of them! 🫧

**Bubbling order:** Event fires from the target → up through every parent → to the document.

**Why this matters:** Instead of adding listeners to 100 list items, add ONE listener to the parent! This is called **Event Delegation**.

**Event Delegation benefits:**
- ⚡ Better performance (fewer listeners)
- 🔄 Works for dynamically added elements
- 🧹 Cleaner code

**\`event.target\`** = the element that was actually clicked
**\`event.currentTarget\`** = the element the listener is attached to

**\`event.stopPropagation()\`** — Stop the event from bubbling up further. Use sparingly!`,code:`// Event bubbling — click fires on EVERY parent
document.querySelector("#outer").addEventListener("click", () => {
  console.log("Outer div clicked");
});
document.querySelector("#inner").addEventListener("click", () => {
  console.log("Inner div clicked");
});
document.querySelector("#button").addEventListener("click", (e) => {
  console.log("Button clicked (target)");
  // If you click the button, ALL THREE fire! 🫧
  // Button → Inner → Outer
});

// Event Delegation — ONE listener handles ALL items
const todoList = document.querySelector("#todoList");

todoList.addEventListener("click", (e) => {
  // Check what was actually clicked
  if (e.target.matches(".delete-btn")) {
    const item = e.target.closest(".todo-item");
    item.remove();
    console.log("Item deleted! 🗑️");
  }
  
  if (e.target.matches(".todo-text")) {
    e.target.classList.toggle("completed");
    console.log("Toggled complete! ✅");
  }
});

// This works even for items added LATER! 🎉
const addItem = (text) => {
  const li = document.createElement("li");
  li.className = "todo-item";
  li.innerHTML = \`
    <span class="todo-text">\${text}</span>
    <button class="delete-btn">🗑️</button>
  \`;
  todoList.appendChild(li);
};

addItem("Learn Event Delegation");
addItem("Build a To-Do App");
console.log("Delegation active for all current AND future items!");`,output:`Delegation active for all current AND future items!`,play:null,quiz:[{question:`What is event bubbling?`,options:[`Events only fire on the target`,`Events travel from target up through parent elements`,`Events fire randomly`,`Events only fire once`],answer:1,explanation:`Bubbling means an event fires on the target element first, then propagates up through each parent element to the document.`},{question:`What is event delegation?`,options:[`Adding listeners to every element`,`Adding ONE listener to a parent to handle children`,`Delegating events to the server`,`Removing event listeners`],answer:1,explanation:`Event delegation uses one listener on a parent element and event.target to determine which child was interacted with.`},{question:`Why is event delegation better than individual listeners?`,options:[`It's slower but simpler`,`Better performance and works for dynamic elements`,`It's required by the browser`,`There's no difference`],answer:1,explanation:`Delegation is more performant (fewer listeners) and automatically handles dynamically added elements — they don't need their own listeners.`}]}]},{id:`m11`,title:`ES6+ Features`,summary:``,lessons:[{id:`m11l1`,slug:`template-literals-enhanced-objects`,title:`Template Literals & Enhanced Objects`,content:'ES6 (2015) revolutionized JavaScript with tons of quality-of-life improvements. Let\'s cover the most impactful ones! 🚀\n\n**Template Literals** (backtick strings):\n- Embed expressions: `\\`Hello ${name}\\``\n- Multi-line strings: no more \\n escaping!\n- Tagged templates: for custom processing\n\n**Enhanced Object Literals:**\n- Property shorthand: `{ name }` instead of `{ name: name }`\n- Method shorthand: `greet() {}` instead of `greet: function() {}`\n- Computed properties: `{ [key]: value }`\n\n**Optional Chaining** (`?.`):\n- `user?.address?.city` — safely access nested properties\n- Returns `undefined` instead of throwing errors\n\n**Nullish Coalescing** (`??`):\n- `value ?? "default"` — only uses default for null/undefined',code:`// Template literals — the modern way to build strings
const name = "Alex";
const course = "JavaScript";
const score = 95;

// Old way (ugly concatenation)
console.log("Hello " + name + "! Score: " + score + "/100");

// New way (clean template literals ✨)
console.log(\`Hello \${name}! Score: \${score}/100\`);

// Multi-line strings
const html = \`
  <div class="card">
    <h2>\${name}'s Profile</h2>
    <p>Course: \${course}</p>
    <p>Score: \${score >= 90 ? "⭐ Excellent" : "Good"}</p>
  </div>
\`;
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
console.log(username ?? "Guest"); // "" (empty string is NOT null/undefined)`,output:`Hello Alex! Score: 95/100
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
""`,play:{lang:`javascript`,code:`// Template literals — the modern way to build strings
const name = "Alex";
const course = "JavaScript";
const score = 95;

// Old way (ugly concatenation)
console.log("Hello " + name + "! Score: " + score + "/100");

// New way (clean template literals ✨)
console.log(\`Hello \${name}! Score: \${score}/100\`);

// Multi-line strings
const html = \`
  <div class="card">
    <h2>\${name}'s Profile</h2>
    <p>Course: \${course}</p>
    <p>Score: \${score >= 90 ? "⭐ Excellent" : "Good"}</p>
  </div>
\`;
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
console.log(username ?? "Guest"); // "" (empty string is NOT null/undefined)`},quiz:[{question:`What syntax do template literals use?`,options:[`Single quotes`,`Double quotes`,`Backticks`,`Parentheses`],answer:2,explanation:"Template literals use backticks (`) and allow embedded expressions with ${expression} and multi-line strings."},{question:`What does user?.address?.city do?`,options:[`Throws an error if undefined`,`Returns undefined safely if any part is null/undefined`,`Creates the property`,`Deletes the property`],answer:1,explanation:`Optional chaining (?.) safely accesses nested properties. If any part is null/undefined, it returns undefined instead of throwing.`}]},{id:`m11l2`,slug:`destructuring-deep-dive`,title:`Destructuring Deep Dive`,content:'Destructuring is the art of **unpacking values** from arrays or properties from objects into individual variables. It\'s used in almost every React component! 🎁\n\n**Array destructuring:**\n- Basic: `const [a, b] = [1, 2]`\n- Skip elements: `const [, , third] = arr`\n- Rest: `const [first, ...rest] = arr`\n- Default values: `const [a = 0, b = 0] = arr`\n- Swap variables: `[a, b] = [b, a]` 🤯\n\n**Object destructuring:**\n- Basic: `const { name, age } = user`\n- Rename: `const { name: userName } = user`\n- Nested: `const { address: { city } } = user`\n- Default: `const { role = "user" } = user`\n\n**In function parameters:**\n`function greet({ name, age }) { }`\n\nThis is THE most common way to handle props in React.',code:`// Array destructuring
const coordinates = [40.7128, -74.0060, "New York"];
const [lat, lng, city] = coordinates;
console.log(\`\${city}: \${lat}, \${lng}\`);

// Skip elements
const [, , thirdCity] = ["Tokyo", "London", "Paris"];
console.log("Third city:", thirdCity); // "Paris"

// Swap variables without temp! 🤯
let a = "first";
let b = "second";
[a, b] = [b, a];
console.log(\`After swap: a=\${a}, b=\${b}\`);

// Object destructuring in function parameters
function createUser({ name, email, role = "student", age = 18 }) {
  return \`\${name} (\${email}) — \${role}, age \${age}\`;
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

console.log("\\nUser:", userName);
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
console.log(\`\\nMin: \${min}, Max: \${max}, Avg: \${avg.toFixed(1)}\`);`,output:`New York: 40.7128, -74.006
Third city: Paris
After swap: a=second, b=first
Alex (alex@cg.com) — student, age 18

User: Alex
First post: Hello World

Min: 1, Max: 9, Avg: 4.8`,play:{lang:`javascript`,code:`// Array destructuring
const coordinates = [40.7128, -74.0060, "New York"];
const [lat, lng, city] = coordinates;
console.log(\`\${city}: \${lat}, \${lng}\`);

// Skip elements
const [, , thirdCity] = ["Tokyo", "London", "Paris"];
console.log("Third city:", thirdCity); // "Paris"

// Swap variables without temp! 🤯
let a = "first";
let b = "second";
[a, b] = [b, a];
console.log(\`After swap: a=\${a}, b=\${b}\`);

// Object destructuring in function parameters
function createUser({ name, email, role = "student", age = 18 }) {
  return \`\${name} (\${email}) — \${role}, age \${age}\`;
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

console.log("\\nUser:", userName);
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
console.log(\`\\nMin: \${min}, Max: \${max}, Avg: \${avg.toFixed(1)}\`);`},quiz:[{question:`How do you swap two variables using destructuring?`,options:[`swap(a, b)`,`[a, b] = [b, a]`,`a <=> b`,`temp = a; a = b; b = temp`],answer:1,explanation:`[a, b] = [b, a] swaps the values of a and b in a single elegant line using array destructuring!`},{question:`How do you set a default value when destructuring an object?`,options:[`{ name || 'default' }`,`{ name = 'default' }`,`{ name: 'default' }`,`{ default: name }`],answer:1,explanation:`Use = for defaults: { name = 'default' }. The default is used only when the property is undefined.`}]},{id:`m11l3`,slug:`modules-import-export`,title:`Modules: import & export`,content:`Modules let you **split code into separate files** and share functionality between them. It's how every modern JS project is organized! 📦

**Why modules?**
- Organize code by feature
- Avoid naming conflicts
- Reuse code across projects
- Clear dependencies

**Named exports** — export multiple things:
\`export const add = (a, b) => a + b;\`
\`export function greet() { }\`

**Default export** — one main export per file:
\`export default class User { }\`

**Importing:**
- Named: \`import { add, greet } from './utils.js'\`
- Default: \`import User from './User.js'\`
- All: \`import * as utils from './utils.js'\`
- Rename: \`import { add as sum } from './utils.js'\`

**In HTML:** \`<script type="module" src="app.js"><\/script>\``,code:`// ===== math.js (Named exports) =====
export const PI = 3.14159;
export const add = (a, b) => a + b;
export const subtract = (a, b) => a - b;
export function multiply(a, b) {
  return a * b;
}

// ===== User.js (Default export) =====
export default class User {
  constructor(name, email) {
    this.name = name;
    this.email = email;
  }
  
  greet() {
    return \`Hi, I'm \${this.name}!\`;
  }
}

// ===== app.js (Importing) =====
// Named imports (use curly braces)
import { add, subtract, PI } from './math.js';
// Default import (no curly braces)
import User from './User.js';
// Rename on import
import { multiply as mul } from './math.js';
// Import everything
import * as math from './math.js';

console.log(add(5, 3));          // 8
console.log(PI);                  // 3.14159
console.log(mul(4, 5));          // 20
console.log(math.subtract(10, 3)); // 7

const user = new User("Alex", "alex@cg.com");
console.log(user.greet());       // "Hi, I'm Alex!"

// Re-export pattern (common in index.js barrel files)
// export { add, subtract } from './math.js';
// export { default as User } from './User.js';`,output:`8
3.14159
20
7
Hi, I'm Alex!`,play:null,quiz:[{question:`What's the difference between named and default exports?`,options:[`No difference`,`Named uses {}, default doesn't when importing`,`Default is faster`,`Named can only export functions`],answer:1,explanation:`Named exports use curly braces when importing: import { add }. Default exports don't: import User. Each file can have only one default.`},{question:`How many default exports can a file have?`,options:[`Unlimited`,`One`,`Two`,`None required`],answer:1,explanation:`A file can have only ONE default export. Named exports have no limit — you can export as many as you want.`}]}]},{id:`m12`,title:`Asynchronous JavaScript`,summary:``,lessons:[{id:`m12l1`,slug:`callbacks-the-event-loop`,title:`Callbacks & The Event Loop`,content:`JavaScript is **single-threaded** but handles async operations through the **event loop**. Understanding this is key to mastering JS! 🔄

**The problem:** Some operations take time (network requests, file reading, timers). If JS waited for each one, your page would freeze!

**The solution:** The event loop + callback queue:
1. JS runs synchronous code first
2. Async operations go to the browser's Web APIs
3. When done, callbacks go to the queue
4. Event loop moves callbacks to the call stack when it's empty

**Common async patterns:**
- \`setTimeout()\` — run after delay
- \`setInterval()\` — run repeatedly
- Event listeners
- Network requests

**The callback pyramid of doom:** Deeply nested callbacks become unreadable. That's why we got Promises and async/await!`,code:`// Synchronous — runs in order
console.log("1. Start");
console.log("2. Middle");
console.log("3. End");

// Asynchronous — setTimeout goes to the event loop
console.log("\\n--- Async demo ---");
console.log("A. First (sync)");

setTimeout(() => {
  console.log("B. This runs LAST (after 0ms delay!)");
}, 0);

console.log("C. Second (sync)");
// Output: A, C, B — even with 0ms delay!

// setTimeout — delayed execution
setTimeout(() => {
  console.log("\\n⏰ This runs after 2 seconds");
}, 2000);

// setInterval — repeated execution
let counter = 0;
const timer = setInterval(() => {
  counter++;
  console.log(\`Tick \${counter}\`);
  if (counter >= 3) {
    clearInterval(timer); // Stop after 3 ticks
    console.log("Timer stopped! ⏹️");
  }
}, 1000);

// Callback hell (why we need Promises!) 😱
// getUser(id, (user) => {
//   getOrders(user.id, (orders) => {
//     getOrderDetails(orders[0], (details) => {
//       // 3 levels deep already... 🍝
//     });
//   });
// });

console.log("Sync code finished, async still running...");`,output:`1. Start
2. Middle
3. End

--- Async demo ---
A. First (sync)
C. Second (sync)
Sync code finished, async still running...
B. This runs LAST (after 0ms delay!)
Tick 1
Tick 2
Tick 3
Timer stopped! ⏹️
⏰ This runs after 2 seconds`,play:{lang:`javascript`,code:`// Synchronous — runs in order
console.log("1. Start");
console.log("2. Middle");
console.log("3. End");

// Asynchronous — setTimeout goes to the event loop
console.log("\\n--- Async demo ---");
console.log("A. First (sync)");

setTimeout(() => {
  console.log("B. This runs LAST (after 0ms delay!)");
}, 0);

console.log("C. Second (sync)");
// Output: A, C, B — even with 0ms delay!

// setTimeout — delayed execution
setTimeout(() => {
  console.log("\\n⏰ This runs after 2 seconds");
}, 2000);

// setInterval — repeated execution
let counter = 0;
const timer = setInterval(() => {
  counter++;
  console.log(\`Tick \${counter}\`);
  if (counter >= 3) {
    clearInterval(timer); // Stop after 3 ticks
    console.log("Timer stopped! ⏹️");
  }
}, 1000);

// Callback hell (why we need Promises!) 😱
// getUser(id, (user) => {
//   getOrders(user.id, (orders) => {
//     getOrderDetails(orders[0], (details) => {
//       // 3 levels deep already... 🍝
//     });
//   });
// });

console.log("Sync code finished, async still running...");`},quiz:[{question:`Why does setTimeout(fn, 0) not run immediately?`,options:[`Bug in JavaScript`,`It goes through the event loop queue`,`0 means 1 second`,`It only works with delays > 100`],answer:1,explanation:`Even with 0ms delay, the callback goes through the event loop — it waits for all synchronous code to finish first.`},{question:`What is the event loop?`,options:[`A for loop`,`A mechanism that handles async callbacks`,`A timer`,`A type of promise`],answer:1,explanation:`The event loop continuously checks if the call stack is empty, then processes callbacks from the queue. It's how JS handles async operations.`}]},{id:`m12l2`,slug:`promises`,title:`Promises`,content:`Promises are JavaScript's way of handling **future values** — a placeholder for data that doesn't exist yet. 🤝

**A Promise is in one of three states:**
1. ⏳ **Pending** — still working on it
2. ✅ **Fulfilled** — done successfully (resolved)
3. ❌ **Rejected** — something went wrong

**Real-life analogy:**
Ordering food online:
1. You place an order (Promise created — pending)
2. Either: food arrives (fulfilled ✅) or the restaurant cancels (rejected ❌)
3. You react accordingly (.then or .catch)

**Chain \`.then()\`** for sequential async operations.
**Use \`.catch()\`** for error handling.
**Use \`.finally()\`** for cleanup (runs regardless of outcome).

**Promise.all()** — wait for ALL promises
**Promise.race()** — wait for the FIRST one`,code:`// Creating a Promise
const fetchUser = (id) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id > 0) {
        resolve({ id, name: "Alex", email: "alex@cg.com" });
      } else {
        reject(new Error("Invalid user ID"));
      }
    }, 1000);
  });
};

// Using the Promise
fetchUser(1)
  .then(user => {
    console.log("✅ User found:", user.name);
    return user.email; // Pass data to next .then
  })
  .then(email => {
    console.log("📧 Email:", email);
  })
  .catch(error => {
    console.log("❌ Error:", error.message);
  })
  .finally(() => {
    console.log("🏁 Request complete (success or fail)");
  });

// Promise.all — wait for ALL to complete
const promise1 = Promise.resolve("Data 1");
const promise2 = new Promise(resolve => setTimeout(() => resolve("Data 2"), 1000));
const promise3 = Promise.resolve("Data 3");

Promise.all([promise1, promise2, promise3])
  .then(results => {
    console.log("\\nAll resolved:", results);
  });

// Promise.race — first one wins!
const fast = new Promise(resolve => setTimeout(() => resolve("🐇 Fast!"), 100));
const slow = new Promise(resolve => setTimeout(() => resolve("🐢 Slow..."), 2000));

Promise.race([fast, slow])
  .then(winner => console.log("Winner:", winner));`,output:`✅ User found: Alex
📧 Email: alex@cg.com
🏁 Request complete (success or fail)

All resolved: ["Data 1", "Data 2", "Data 3"]
Winner: 🐇 Fast!`,play:{lang:`javascript`,code:`// Creating a Promise
const fetchUser = (id) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id > 0) {
        resolve({ id, name: "Alex", email: "alex@cg.com" });
      } else {
        reject(new Error("Invalid user ID"));
      }
    }, 1000);
  });
};

// Using the Promise
fetchUser(1)
  .then(user => {
    console.log("✅ User found:", user.name);
    return user.email; // Pass data to next .then
  })
  .then(email => {
    console.log("📧 Email:", email);
  })
  .catch(error => {
    console.log("❌ Error:", error.message);
  })
  .finally(() => {
    console.log("🏁 Request complete (success or fail)");
  });

// Promise.all — wait for ALL to complete
const promise1 = Promise.resolve("Data 1");
const promise2 = new Promise(resolve => setTimeout(() => resolve("Data 2"), 1000));
const promise3 = Promise.resolve("Data 3");

Promise.all([promise1, promise2, promise3])
  .then(results => {
    console.log("\\nAll resolved:", results);
  });

// Promise.race — first one wins!
const fast = new Promise(resolve => setTimeout(() => resolve("🐇 Fast!"), 100));
const slow = new Promise(resolve => setTimeout(() => resolve("🐢 Slow..."), 2000));

Promise.race([fast, slow])
  .then(winner => console.log("Winner:", winner));`},quiz:[{question:`What are the three states of a Promise?`,options:[`start, middle, end`,`pending, fulfilled, rejected`,`open, closed, error`,`loading, success, failure`],answer:1,explanation:`A Promise is pending (still working), fulfilled (resolved successfully), or rejected (failed with an error).`},{question:`What does Promise.all() do?`,options:[`Runs the fastest promise`,`Waits for ALL promises to resolve`,`Cancels all promises`,`Creates multiple promises`],answer:1,explanation:`Promise.all() takes an array of promises and resolves when ALL of them succeed. If any one rejects, the whole thing rejects.`}]},{id:`m12l3`,slug:`async-await`,title:`Async/Await`,content:`\`async/await\` is **syntactic sugar** on top of Promises. It makes asynchronous code look and behave like synchronous code. Game changer! 🎮

**\`async\`** — marks a function as asynchronous (it always returns a Promise)
**\`await\`** — pauses execution until a Promise resolves

**Think of it like:**
Instead of saying "when the food arrives, THEN eat it" (Promises)
You say "WAIT for the food, then eat it" (async/await)

Same result, much cleaner syntax!

**Rules:**
- \`await\` can ONLY be used inside \`async\` functions
- Use \`try/catch\` for error handling (replaces .catch())
- Multiple awaits run sequentially; use \`Promise.all()\` for parallel

This is the **standard** way to handle async code in modern JavaScript.`,code:`// Simulate API calls
const fetchUser = (id) => new Promise((resolve) => {
  setTimeout(() => resolve({ id, name: "Alex" }), 500);
});

const fetchPosts = (userId) => new Promise((resolve) => {
  setTimeout(() => resolve([
    { title: "Learning Async/Await" },
    { title: "JavaScript is Fun" }
  ]), 500);
});

// ❌ Promise chains (works but messy)
fetchUser(1)
  .then(user => fetchPosts(user.id))
  .then(posts => console.log("Chain:", posts[0].title));

// ✅ Async/await (clean and readable!)
async function loadUserData() {
  try {
    console.log("⏳ Loading...");
    
    const user = await fetchUser(1);
    console.log("User:", user.name);
    
    const posts = await fetchPosts(user.id);
    console.log("Posts:", posts.map(p => p.title));
    
    console.log("✅ All data loaded!");
  } catch (error) {
    console.log("❌ Error:", error.message);
  } finally {
    console.log("🏁 Done loading");
  }
}

loadUserData();

// Parallel execution with Promise.all + await
async function loadDashboard() {
  const [user, posts, notifications] = await Promise.all([
    fetchUser(1),
    fetchPosts(1),
    Promise.resolve([{ msg: "Welcome!" }])
  ]);
  
  console.log("\\n📊 Dashboard loaded:");
  console.log("  User:", user.name);
  console.log("  Posts:", posts.length);
  console.log("  Notifications:", notifications.length);
}

loadDashboard();`,output:`⏳ Loading...
User: Alex
Posts: ["Learning Async/Await", "JavaScript is Fun"]
✅ All data loaded!
🏁 Done loading

📊 Dashboard loaded:
  User: Alex
  Posts: 2
  Notifications: 1`,play:{lang:`javascript`,code:`// Simulate API calls
const fetchUser = (id) => new Promise((resolve) => {
  setTimeout(() => resolve({ id, name: "Alex" }), 500);
});

const fetchPosts = (userId) => new Promise((resolve) => {
  setTimeout(() => resolve([
    { title: "Learning Async/Await" },
    { title: "JavaScript is Fun" }
  ]), 500);
});

// ❌ Promise chains (works but messy)
fetchUser(1)
  .then(user => fetchPosts(user.id))
  .then(posts => console.log("Chain:", posts[0].title));

// ✅ Async/await (clean and readable!)
async function loadUserData() {
  try {
    console.log("⏳ Loading...");
    
    const user = await fetchUser(1);
    console.log("User:", user.name);
    
    const posts = await fetchPosts(user.id);
    console.log("Posts:", posts.map(p => p.title));
    
    console.log("✅ All data loaded!");
  } catch (error) {
    console.log("❌ Error:", error.message);
  } finally {
    console.log("🏁 Done loading");
  }
}

loadUserData();

// Parallel execution with Promise.all + await
async function loadDashboard() {
  const [user, posts, notifications] = await Promise.all([
    fetchUser(1),
    fetchPosts(1),
    Promise.resolve([{ msg: "Welcome!" }])
  ]);
  
  console.log("\\n📊 Dashboard loaded:");
  console.log("  User:", user.name);
  console.log("  Posts:", posts.length);
  console.log("  Notifications:", notifications.length);
}

loadDashboard();`},quiz:[{question:`What does the 'async' keyword do to a function?`,options:[`Makes it faster`,`Makes it return a Promise`,`Makes it run in a new thread`,`Nothing`],answer:1,explanation:`The async keyword makes a function always return a Promise. If you return a non-Promise value, it's automatically wrapped in Promise.resolve().`},{question:`Can you use 'await' outside of an async function?`,options:[`Yes, anywhere`,`No, only inside async functions`,`Only at the top level`,`Only in loops`],answer:1,explanation:`await can only be used inside async functions (or at the top level of ES modules). Outside async, it causes a syntax error.`},{question:`How do you run multiple awaits in parallel?`,options:[`Use multiple await statements`,`Use Promise.all()`,`Use async.parallel()`,`It's automatic`],answer:1,explanation:`Sequential awaits run one after another. Use Promise.all([p1, p2, p3]) to run them in parallel for better performance.`}]},{id:`m12l4`,slug:`fetch-api`,title:`Fetch API`,content:'The **Fetch API** is the modern way to make HTTP requests in JavaScript. It replaced the old `XMLHttpRequest` and returns Promises! 🌐\n\n**Basic usage:**\n`const response = await fetch(url);`\n`const data = await response.json();`\n\n**Important:** fetch() returns a Response object, NOT the data directly. You need to call `.json()`, `.text()`, or `.blob()` to extract the data.\n\n**HTTP methods:**\n- `GET` — retrieve data (default)\n- `POST` — send new data\n- `PUT` / `PATCH` — update data\n- `DELETE` — remove data\n\n**Gotcha:** fetch() only rejects on NETWORK errors (no internet). A 404 or 500 response is still "successful" to fetch — check `response.ok`!',code:`// GET request — fetch data
async function getUsers() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    
    // Always check if the response is OK
    if (!response.ok) {
      throw new Error(\`HTTP error! Status: \${response.status}\`);
    }
    
    const users = await response.json();
    console.log("Users:", users.slice(0, 3).map(u => u.name));
  } catch (error) {
    console.log("Error:", error.message);
  }
}

// POST request — send data
async function createPost() {
  const newPost = {
    title: "Learning Fetch API",
    body: "It's easier than you think!",
    userId: 1,
  };
  
  const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(newPost),
  });
  
  const created = await response.json();
  console.log("Created post:", created);
}

// Reusable fetch wrapper (real-world pattern)
async function api(endpoint, options = {}) {
  const baseURL = "https://jsonplaceholder.typicode.com";
  const config = {
    headers: { "Content-Type": "application/json" },
    ...options,
    body: options.body ? JSON.stringify(options.body) : undefined,
  };
  
  const response = await fetch(\`\${baseURL}\${endpoint}\`, config);
  if (!response.ok) throw new Error(\`API Error: \${response.status}\`);
  return response.json();
}

// Usage
async function demo() {
  const posts = await api("/posts?_limit=2");
  console.log("\\nPosts:", posts.map(p => p.title));
  
  const newPost = await api("/posts", {
    method: "POST",
    body: { title: "Hello from wrapper!" }
  });
  console.log("New post ID:", newPost.id);
}

getUsers();
createPost();
demo();`,output:`Users: ["Leanne Graham", "Ervin Howell", "Clementine Bauch"]
Created post: { id: 101, title: "Learning Fetch API", body: "It's easier than you think!", userId: 1 }

Posts: ["sunt aut facere...", "qui est esse..."]
New post ID: 101`,play:{lang:`javascript`,code:`// GET request — fetch data
async function getUsers() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    
    // Always check if the response is OK
    if (!response.ok) {
      throw new Error(\`HTTP error! Status: \${response.status}\`);
    }
    
    const users = await response.json();
    console.log("Users:", users.slice(0, 3).map(u => u.name));
  } catch (error) {
    console.log("Error:", error.message);
  }
}

// POST request — send data
async function createPost() {
  const newPost = {
    title: "Learning Fetch API",
    body: "It's easier than you think!",
    userId: 1,
  };
  
  const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(newPost),
  });
  
  const created = await response.json();
  console.log("Created post:", created);
}

// Reusable fetch wrapper (real-world pattern)
async function api(endpoint, options = {}) {
  const baseURL = "https://jsonplaceholder.typicode.com";
  const config = {
    headers: { "Content-Type": "application/json" },
    ...options,
    body: options.body ? JSON.stringify(options.body) : undefined,
  };
  
  const response = await fetch(\`\${baseURL}\${endpoint}\`, config);
  if (!response.ok) throw new Error(\`API Error: \${response.status}\`);
  return response.json();
}

// Usage
async function demo() {
  const posts = await api("/posts?_limit=2");
  console.log("\\nPosts:", posts.map(p => p.title));
  
  const newPost = await api("/posts", {
    method: "POST",
    body: { title: "Hello from wrapper!" }
  });
  console.log("New post ID:", newPost.id);
}

getUsers();
createPost();
demo();`},quiz:[{question:`What does fetch() return?`,options:[`The data directly`,`A Promise that resolves to a Response`,`A string`,`An error`],answer:1,explanation:`fetch() returns a Promise that resolves to a Response object. You then call .json(), .text(), etc. to extract the actual data.`},{question:`Does fetch() reject on a 404 status?`,options:[`Yes`,`No, only on network errors`,`Sometimes`,`Only with POST`],answer:1,explanation:`fetch() only rejects on network failures (no internet). HTTP errors (404, 500) are 'successful' responses — check response.ok to handle them.`}]}]},{id:`m13`,title:`Error Handling`,summary:``,lessons:[{id:`m13l1`,slug:`try-catch-finally`,title:`Try, Catch, Finally`,content:`Errors happen. Good code doesn't prevent ALL errors — it **handles them gracefully**. 🛡️

**try/catch/finally:**
\`\`\`
try {
  // risky code
} catch (error) {
  // handle the error
} finally {
  // always runs (cleanup)
}
\`\`\`

**Think of it like this:**
- **try** = "Attempt this dangerous stunt" 🎪
- **catch** = "If you fall, here's the safety net" 🥅
- **finally** = "Either way, clean up the arena" 🧹

**When to use try/catch:**
- Parsing JSON
- Accessing APIs
- User input processing
- File operations
- Any code that MIGHT fail

**Don't overuse it:** Only wrap code that can actually throw. Wrapping everything in try/catch is an antipattern.`,code:`// Basic try/catch
try {
  const data = JSON.parse('{"name": "Alex"}');
  console.log("Parsed:", data.name);
} catch (error) {
  console.log("Parse error:", error.message);
}

// Catching a real error
try {
  const result = JSON.parse("not valid json!");
} catch (error) {
  console.log("❌ Error:", error.message);
  console.log("Error type:", error.name); // SyntaxError
}

// Finally — always runs
function fetchData() {
  console.log("\\n--- Fetch simulation ---");
  try {
    console.log("⏳ Loading...");
    // Simulate an error
    throw new Error("Network timeout");
    console.log("This never runs");
  } catch (error) {
    console.log("❌ Caught:", error.message);
  } finally {
    console.log("🧹 Cleaning up (always runs!)");
  }
}
fetchData();

// Real-world: Safe JSON parsing
function safeParseJSON(jsonString) {
  try {
    return { data: JSON.parse(jsonString), error: null };
  } catch (error) {
    return { data: null, error: error.message };
  }
}

console.log("\\nValid:", safeParseJSON('{"ok": true}'));
console.log("Invalid:", safeParseJSON('broken'));

// Error types you'll encounter
// TypeError — wrong type: null.something
// ReferenceError — undefined variable
// SyntaxError — invalid code
// RangeError — number out of range
// URIError — bad URI handling`,output:`Parsed: Alex
❌ Error: Unexpected token 'o', "not valid json!" is not valid JSON
Error type: SyntaxError

--- Fetch simulation ---
⏳ Loading...
❌ Caught: Network timeout
🧹 Cleaning up (always runs!)

Valid: { data: { ok: true }, error: null }
Invalid: { data: null, error: "Unexpected token 'b'" }`,play:{lang:`javascript`,code:`// Basic try/catch
try {
  const data = JSON.parse('{"name": "Alex"}');
  console.log("Parsed:", data.name);
} catch (error) {
  console.log("Parse error:", error.message);
}

// Catching a real error
try {
  const result = JSON.parse("not valid json!");
} catch (error) {
  console.log("❌ Error:", error.message);
  console.log("Error type:", error.name); // SyntaxError
}

// Finally — always runs
function fetchData() {
  console.log("\\n--- Fetch simulation ---");
  try {
    console.log("⏳ Loading...");
    // Simulate an error
    throw new Error("Network timeout");
    console.log("This never runs");
  } catch (error) {
    console.log("❌ Caught:", error.message);
  } finally {
    console.log("🧹 Cleaning up (always runs!)");
  }
}
fetchData();

// Real-world: Safe JSON parsing
function safeParseJSON(jsonString) {
  try {
    return { data: JSON.parse(jsonString), error: null };
  } catch (error) {
    return { data: null, error: error.message };
  }
}

console.log("\\nValid:", safeParseJSON('{"ok": true}'));
console.log("Invalid:", safeParseJSON('broken'));

// Error types you'll encounter
// TypeError — wrong type: null.something
// ReferenceError — undefined variable
// SyntaxError — invalid code
// RangeError — number out of range
// URIError — bad URI handling`},quiz:[{question:`When does the 'finally' block run?`,options:[`Only on success`,`Only on error`,`Always, regardless of outcome`,`Never automatically`],answer:2,explanation:`The finally block ALWAYS runs — whether the try succeeded or the catch handled an error. Perfect for cleanup.`},{question:`What information does a caught error object contain?`,options:[`Only a message`,`message, name, and stack trace`,`Only a number`,`Only the line number`],answer:1,explanation:`Error objects have: .message (description), .name (type like TypeError), and .stack (full trace showing where it occurred).`}]},{id:`m13l2`,slug:`throwing-custom-errors-debugging`,title:`Throwing Custom Errors & Debugging`,content:`You can **throw your own errors** to enforce rules in your code. Plus, let's learn some debugging techniques! 🐛

**Custom errors with \`throw\`:**
\`throw new Error("Custom message")\`

Use this to validate inputs, enforce business rules, or signal that something unexpected happened.

**Custom Error classes:**
Extend the built-in Error class for specific error types:
\`class ValidationError extends Error { }\`

**Debugging tips:**
1. \`console.log()\` — the classic (sprinkle everywhere)
2. \`console.trace()\` — shows the call stack
3. \`debugger;\` — pauses execution in dev tools
4. Browser DevTools breakpoints
5. \`console.assert()\` — log only if condition is false

**The debugging mindset:** Read the error message carefully, check the stack trace, reproduce with minimal code, then fix.`,code:`// Throwing custom errors
function divide(a, b) {
  if (typeof a !== "number" || typeof b !== "number") {
    throw new TypeError("Both arguments must be numbers");
  }
  if (b === 0) {
    throw new RangeError("Cannot divide by zero");
  }
  return a / b;
}

// Handle custom errors
try {
  console.log(divide(10, 2));  // 5
  console.log(divide(10, 0));  // Throws!
} catch (error) {
  if (error instanceof RangeError) {
    console.log("⚠️ Math error:", error.message);
  } else if (error instanceof TypeError) {
    console.log("⚠️ Type error:", error.message);
  } else {
    console.log("❌ Unknown error:", error.message);
  }
}

// Custom Error class
class ValidationError extends Error {
  constructor(field, message) {
    super(message);
    this.name = "ValidationError";
    this.field = field;
  }
}

function validateAge(age) {
  if (age < 0) throw new ValidationError("age", "Age cannot be negative");
  if (age > 150) throw new ValidationError("age", "Age seems unrealistic");
  return true;
}

try {
  validateAge(-5);
} catch (error) {
  if (error instanceof ValidationError) {
    console.log(\`\\n❌ \${error.name} on '\${error.field}': \${error.message}\`);
  }
}

// Debugging tools
console.assert(1 === 1, "This won't show (assertion passed)");
console.assert(1 === 2, "This WILL show (assertion failed!)");

// debugger; // Uncomment in browser — pauses execution!

console.log("\\n💡 Debugging tip: Read the error message first!");`,output:`5
⚠️ Math error: Cannot divide by zero

❌ ValidationError on 'age': Age cannot be negative
Assertion failed: This WILL show (assertion failed!)

💡 Debugging tip: Read the error message first!`,play:{lang:`javascript`,code:`// Throwing custom errors
function divide(a, b) {
  if (typeof a !== "number" || typeof b !== "number") {
    throw new TypeError("Both arguments must be numbers");
  }
  if (b === 0) {
    throw new RangeError("Cannot divide by zero");
  }
  return a / b;
}

// Handle custom errors
try {
  console.log(divide(10, 2));  // 5
  console.log(divide(10, 0));  // Throws!
} catch (error) {
  if (error instanceof RangeError) {
    console.log("⚠️ Math error:", error.message);
  } else if (error instanceof TypeError) {
    console.log("⚠️ Type error:", error.message);
  } else {
    console.log("❌ Unknown error:", error.message);
  }
}

// Custom Error class
class ValidationError extends Error {
  constructor(field, message) {
    super(message);
    this.name = "ValidationError";
    this.field = field;
  }
}

function validateAge(age) {
  if (age < 0) throw new ValidationError("age", "Age cannot be negative");
  if (age > 150) throw new ValidationError("age", "Age seems unrealistic");
  return true;
}

try {
  validateAge(-5);
} catch (error) {
  if (error instanceof ValidationError) {
    console.log(\`\\n❌ \${error.name} on '\${error.field}': \${error.message}\`);
  }
}

// Debugging tools
console.assert(1 === 1, "This won't show (assertion passed)");
console.assert(1 === 2, "This WILL show (assertion failed!)");

// debugger; // Uncomment in browser — pauses execution!

console.log("\\n💡 Debugging tip: Read the error message first!");`},quiz:[{question:`What does the 'throw' keyword do?`,options:[`Catches errors`,`Creates a new function`,`Stops code and creates an error`,`Logs a message`],answer:2,explanation:`throw stops normal execution and creates an error that can be caught by a try/catch block.`},{question:`Why create custom Error classes?`,options:[`They're faster`,`To categorize and handle different errors differently`,`JavaScript requires them`,`They look cool`],answer:1,explanation:`Custom Error classes let you distinguish between different error types with instanceof, enabling specific handling for each.`},{question:`What does console.assert() do?`,options:[`Always logs`,`Logs only if the condition is FALSE`,`Throws an error`,`Pauses execution`],answer:1,explanation:`console.assert(condition, message) only logs the message if the condition is false — great for catching unexpected states.`}]}]},{id:`m14`,title:`Advanced JavaScript`,summary:``,lessons:[{id:`m14l1`,slug:`closures-scope`,title:`Closures & Scope`,content:`**Scope** determines where variables are accessible. **Closures** are functions that remember their birth environment even after leaving it. 🧠

**Types of scope:**
- **Global** — accessible everywhere
- **Function** — accessible only inside the function
- **Block** — accessible only inside {} (let/const)

**Closures explained:**
When a function is created inside another function, it "closes over" the outer function's variables. Even after the outer function returns, the inner function still has access!

**Real-life analogy:**
A closure is like a backpack 🎒. When you graduate from school (outer function returns), you still have the knowledge in your backpack (closed-over variables).

**Common uses:**
- Data privacy
- Factory functions
- Memoization
- Module pattern`,code:`// Scope demonstration
let globalVar = "I'm global! 🌍";

function outer() {
  let outerVar = "I'm from outer 🏠";
  
  function inner() {
    let innerVar = "I'm from inner 🏠🔑";
    console.log(globalVar);  // ✅ Can access global
    console.log(outerVar);   // ✅ Can access outer (closure!)
    console.log(innerVar);   // ✅ Can access own
  }
  
  inner();
  // console.log(innerVar); // ❌ Error! Can't access inner
}
outer();

// Closure in action — function factory
function createMultiplier(factor) {
  // 'factor' is "closed over" — remembered!
  return (number) => number * factor;
}

const double = createMultiplier(2);
const triple = createMultiplier(3);
console.log("\\nDouble 5:", double(5));  // 10
console.log("Triple 5:", triple(5));    // 15

// Closure for data privacy — counter
function createCounter() {
  let count = 0; // Private! Can't be accessed directly
  
  return {
    increment: () => ++count,
    decrement: () => --count,
    getCount: () => count,
  };
}

const counter = createCounter();
counter.increment();
counter.increment();
counter.increment();
counter.decrement();
console.log("\\nCount:", counter.getCount()); // 2
// console.log(counter.count); // undefined — it's private!

// Classic closure gotcha (interview favorite!)
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log("var:", i), 100); // 3, 3, 3 — WAT?!
}

for (let j = 0; j < 3; j++) {
  setTimeout(() => console.log("let:", j), 200); // 0, 1, 2 — correct!
}`,output:`I'm global! 🌍
I'm from outer 🏠
I'm from inner 🏠🔑

Double 5: 10
Triple 5: 15

Count: 2
var: 3
var: 3
var: 3
let: 0
let: 1
let: 2`,play:{lang:`javascript`,code:`// Scope demonstration
let globalVar = "I'm global! 🌍";

function outer() {
  let outerVar = "I'm from outer 🏠";
  
  function inner() {
    let innerVar = "I'm from inner 🏠🔑";
    console.log(globalVar);  // ✅ Can access global
    console.log(outerVar);   // ✅ Can access outer (closure!)
    console.log(innerVar);   // ✅ Can access own
  }
  
  inner();
  // console.log(innerVar); // ❌ Error! Can't access inner
}
outer();

// Closure in action — function factory
function createMultiplier(factor) {
  // 'factor' is "closed over" — remembered!
  return (number) => number * factor;
}

const double = createMultiplier(2);
const triple = createMultiplier(3);
console.log("\\nDouble 5:", double(5));  // 10
console.log("Triple 5:", triple(5));    // 15

// Closure for data privacy — counter
function createCounter() {
  let count = 0; // Private! Can't be accessed directly
  
  return {
    increment: () => ++count,
    decrement: () => --count,
    getCount: () => count,
  };
}

const counter = createCounter();
counter.increment();
counter.increment();
counter.increment();
counter.decrement();
console.log("\\nCount:", counter.getCount()); // 2
// console.log(counter.count); // undefined — it's private!

// Classic closure gotcha (interview favorite!)
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log("var:", i), 100); // 3, 3, 3 — WAT?!
}

for (let j = 0; j < 3; j++) {
  setTimeout(() => console.log("let:", j), 200); // 0, 1, 2 — correct!
}`},quiz:[{question:`What is a closure?`,options:[`A closed function`,`A function that remembers its outer scope`,`A private variable`,`A type of loop`],answer:1,explanation:`A closure is a function that retains access to variables from its outer (enclosing) scope, even after the outer function has returned.`},{question:`Why does the var loop print '3' three times?`,options:[`Bug in setTimeout`,`var has function scope, so all closures share one 'i'`,`The loop runs too fast`,`3 is the default value`],answer:1,explanation:`var has function scope (not block scope), so all three setTimeout callbacks share the same 'i', which is 3 by the time they run.`}]},{id:`m14l2`,slug:`the-this-keyword-prototypes`,title:`The 'this' Keyword & Prototypes`,content:"`this` is one of JavaScript's most confusing features. Its value depends on HOW a function is called, not WHERE it's defined. 🎭\n\n**`this` in different contexts:**\n1. **Global** — `this` = window (browser) or global (Node)\n2. **Object method** — `this` = the object\n3. **Constructor** — `this` = the new instance\n4. **Arrow function** — `this` = inherited from parent scope\n5. **Event handler** — `this` = the element\n\n**Prototypes:** Every object in JavaScript has a hidden `[[Prototype]]` link. When you access a property that doesn't exist on an object, JavaScript looks up the prototype chain.\n\nThis is how inheritance works in JS — objects can \"inherit\" methods from their prototypes. It's the foundation that classes are built on!",code:`// 'this' in an object method
const user = {
  name: "Alex",
  greet() {
    console.log(\`Hello, I'm \${this.name}\`);
    // this = the user object
  },
  greetArrow: () => {
    console.log(\`Arrow: \${this.name}\`); // undefined!
    // Arrow functions don't have their own 'this'
  }
};

user.greet();       // "Hello, I'm Alex"
user.greetArrow();  // "Arrow: undefined"

// Prototype chain
const animal = {
  type: "Animal",
  speak() {
    console.log(\`\${this.name} says: \${this.sound}\`);
  }
};

const dog = Object.create(animal); // dog inherits from animal
dog.name = "Rex";
dog.sound = "Woof!";
dog.speak(); // "Rex says: Woof!"

console.log("\\ndog has own 'name':", dog.hasOwnProperty("name")); // true
console.log("dog has own 'speak':", dog.hasOwnProperty("speak")); // false (inherited!)

// Constructor function (old way, before classes)
function Car(make, model) {
  this.make = make;
  this.model = model;
}

Car.prototype.describe = function() {
  return \`\${this.make} \${this.model}\`;
};

const myCar = new Car("Toyota", "Corolla");
console.log("\\nCar:", myCar.describe());

// 'this' can be set explicitly
function greet() {
  console.log(\`Hi, \${this.name}\`);
}

const person1 = { name: "Sam" };
const person2 = { name: "Jo" };

greet.call(person1);  // "Hi, Sam" — call with specific 'this'
greet.call(person2);  // "Hi, Jo"`,output:`Hello, I'm Alex
Arrow: undefined
Rex says: Woof!

dog has own 'name': true
dog has own 'speak': false

Car: Toyota Corolla
Hi, Sam
Hi, Jo`,play:{lang:`javascript`,code:`// 'this' in an object method
const user = {
  name: "Alex",
  greet() {
    console.log(\`Hello, I'm \${this.name}\`);
    // this = the user object
  },
  greetArrow: () => {
    console.log(\`Arrow: \${this.name}\`); // undefined!
    // Arrow functions don't have their own 'this'
  }
};

user.greet();       // "Hello, I'm Alex"
user.greetArrow();  // "Arrow: undefined"

// Prototype chain
const animal = {
  type: "Animal",
  speak() {
    console.log(\`\${this.name} says: \${this.sound}\`);
  }
};

const dog = Object.create(animal); // dog inherits from animal
dog.name = "Rex";
dog.sound = "Woof!";
dog.speak(); // "Rex says: Woof!"

console.log("\\ndog has own 'name':", dog.hasOwnProperty("name")); // true
console.log("dog has own 'speak':", dog.hasOwnProperty("speak")); // false (inherited!)

// Constructor function (old way, before classes)
function Car(make, model) {
  this.make = make;
  this.model = model;
}

Car.prototype.describe = function() {
  return \`\${this.make} \${this.model}\`;
};

const myCar = new Car("Toyota", "Corolla");
console.log("\\nCar:", myCar.describe());

// 'this' can be set explicitly
function greet() {
  console.log(\`Hi, \${this.name}\`);
}

const person1 = { name: "Sam" };
const person2 = { name: "Jo" };

greet.call(person1);  // "Hi, Sam" — call with specific 'this'
greet.call(person2);  // "Hi, Jo"`},quiz:[{question:`What does 'this' refer to in an object method?`,options:[`The global object`,`The function itself`,`The object that owns the method`,`undefined`],answer:2,explanation:`In a regular method, 'this' refers to the object that the method is called on.`},{question:`What is the prototype chain?`,options:[`A design pattern`,`How objects inherit properties from other objects`,`A linked list`,`A type of loop`],answer:1,explanation:`The prototype chain is how JavaScript implements inheritance — when a property isn't found on an object, JS looks up the chain of prototypes.`}]},{id:`m14l3`,slug:`classes-inheritance`,title:`Classes & Inheritance`,content:`Classes are **blueprints for creating objects**. They're syntactic sugar over prototypes — cleaner syntax, same mechanism underneath. 🏗️

**Class features:**
- \`constructor()\` — initializer, runs on \`new\`
- Methods — functions on the class
- \`static\` methods — called on the class itself, not instances
- Getters/Setters — computed properties
- \`extends\` — inheritance
- \`super()\` — call parent constructor/methods

**When to use classes:**
- Creating multiple instances of the same thing
- Complex objects with behavior
- Inheritance hierarchies
- React components (class-based, less common now)

**Modern alternative:** Many developers prefer factory functions and composition over classes. But classes are still widely used, especially in libraries!`,code:`// Class declaration
class User {
  constructor(name, email) {
    this.name = name;
    this.email = email;
    this.loginCount = 0;
  }
  
  // Method
  login() {
    this.loginCount++;
    console.log(\`\${this.name} logged in (total: \${this.loginCount})\`);
  }
  
  // Getter
  get info() {
    return \`\${this.name} <\${this.email}>\`;
  }
  
  // Static method — called on the class, not instances
  static createGuest() {
    return new User("Guest", "guest@example.com");
  }
}

const alex = new User("Alex", "alex@cg.com");
alex.login();
alex.login();
console.log("Info:", alex.info);

const guest = User.createGuest();
console.log("Guest:", guest.info);

// Inheritance with extends
class Admin extends User {
  constructor(name, email, level) {
    super(name, email); // Call parent constructor!
    this.level = level;
    this.permissions = [];
  }
  
  addPermission(perm) {
    this.permissions.push(perm);
    console.log(\`Added '\${perm}' to \${this.name}\`);
  }
  
  // Override parent method
  login() {
    super.login(); // Call parent's login
    console.log(\`⭐ Admin level: \${this.level}\`);
  }
}

console.log("\\n--- Admin ---");
const admin = new Admin("Sam", "sam@cg.com", "super");
admin.login();
admin.addPermission("delete_users");
admin.addPermission("manage_courses");
console.log("Permissions:", admin.permissions);

// instanceof checks
console.log("\\nadmin is User?", admin instanceof User);   // true
console.log("admin is Admin?", admin instanceof Admin);    // true
console.log("alex is Admin?", alex instanceof Admin);      // false`,output:`Alex logged in (total: 1)
Alex logged in (total: 2)
Info: Alex <alex@cg.com>
Guest: Guest <guest@example.com>

--- Admin ---
Sam logged in (total: 1)
⭐ Admin level: super
Added 'delete_users' to Sam
Added 'manage_courses' to Sam
Permissions: ["delete_users", "manage_courses"]

admin is User? true
admin is Admin? true
alex is Admin? false`,play:{lang:`javascript`,code:`// Class declaration
class User {
  constructor(name, email) {
    this.name = name;
    this.email = email;
    this.loginCount = 0;
  }
  
  // Method
  login() {
    this.loginCount++;
    console.log(\`\${this.name} logged in (total: \${this.loginCount})\`);
  }
  
  // Getter
  get info() {
    return \`\${this.name} <\${this.email}>\`;
  }
  
  // Static method — called on the class, not instances
  static createGuest() {
    return new User("Guest", "guest@example.com");
  }
}

const alex = new User("Alex", "alex@cg.com");
alex.login();
alex.login();
console.log("Info:", alex.info);

const guest = User.createGuest();
console.log("Guest:", guest.info);

// Inheritance with extends
class Admin extends User {
  constructor(name, email, level) {
    super(name, email); // Call parent constructor!
    this.level = level;
    this.permissions = [];
  }
  
  addPermission(perm) {
    this.permissions.push(perm);
    console.log(\`Added '\${perm}' to \${this.name}\`);
  }
  
  // Override parent method
  login() {
    super.login(); // Call parent's login
    console.log(\`⭐ Admin level: \${this.level}\`);
  }
}

console.log("\\n--- Admin ---");
const admin = new Admin("Sam", "sam@cg.com", "super");
admin.login();
admin.addPermission("delete_users");
admin.addPermission("manage_courses");
console.log("Permissions:", admin.permissions);

// instanceof checks
console.log("\\nadmin is User?", admin instanceof User);   // true
console.log("admin is Admin?", admin instanceof Admin);    // true
console.log("alex is Admin?", alex instanceof Admin);      // false`},quiz:[{question:`What does 'super()' do in a child class constructor?`,options:[`Creates a super object`,`Calls the parent class constructor`,`Makes the class static`,`Returns a value`],answer:1,explanation:`super() calls the parent class constructor, initializing inherited properties. It MUST be called before using 'this' in a child constructor.`},{question:`What is a static method?`,options:[`A method that can't change`,`A method called on the class itself, not instances`,`A private method`,`A slow method`],answer:1,explanation:`Static methods belong to the class itself (like User.createGuest()), not to instances. They're for utility functions related to the class.`},{question:`Are classes a new feature in JavaScript?`,options:[`Yes, they're a new paradigm`,`No, they're syntactic sugar over prototypes`,`They're borrowed from Java`,`They replaced functions`],answer:1,explanation:`Classes are syntactic sugar over JavaScript's existing prototype-based inheritance. They provide cleaner syntax but work the same way under the hood.`}]}]},{id:`m15`,title:`Browser APIs`,summary:``,lessons:[{id:`m15l1`,slug:`localstorage-sessionstorage`,title:`LocalStorage & SessionStorage`,content:`**Web Storage** lets you save data in the browser — no server needed! Perfect for user preferences, form drafts, and more. 💾

**LocalStorage:**
- Data persists even after closing the browser
- Shared across all tabs of the same origin
- ~5MB storage limit
- Stores strings only (use JSON.stringify/parse for objects)

**SessionStorage:**
- Data cleared when the tab is closed
- Only available in the current tab
- Same API as localStorage

**API (same for both):**
- \`setItem(key, value)\` — save
- \`getItem(key)\` — retrieve
- \`removeItem(key)\` — delete one
- \`clear()\` — delete all
- \`key(index)\` — get key by index
- \`.length\` — number of items

**⚠️ Never store sensitive data** (passwords, tokens) in localStorage — it's accessible to any script on the page!`,code:`// Saving to localStorage
localStorage.setItem("username", "Alex");
localStorage.setItem("theme", "dark");
localStorage.setItem("fontSize", "16");

// Reading from localStorage
const username = localStorage.getItem("username");
console.log("Welcome back,", username);

const theme = localStorage.getItem("theme");
console.log("Theme:", theme);

// Storing objects (must stringify!)
const preferences = {
  language: "en",
  notifications: true,
  sidebar: "collapsed"
};

localStorage.setItem("prefs", JSON.stringify(preferences));

// Reading objects (must parse!)
const savedPrefs = JSON.parse(localStorage.getItem("prefs"));
console.log("Prefs:", savedPrefs);

// Safe retrieval pattern (handles missing data)
function getStoredValue(key, defaultValue) {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch {
    return defaultValue;
  }
}

const settings = getStoredValue("settings", { volume: 50 });
console.log("\\nSettings:", settings);

// Check how much storage is used
const used = JSON.stringify(localStorage).length;
console.log(\`Storage used: ~\${(used / 1024).toFixed(1)}KB of ~5MB\`);

// Remove items
localStorage.removeItem("fontSize");
console.log("fontSize removed:", localStorage.getItem("fontSize")); // null

// SessionStorage works the same way but clears on tab close
sessionStorage.setItem("tempData", "I disappear when you close this tab!");`,output:`Welcome back, Alex
Theme: dark
Prefs: { language: "en", notifications: true, sidebar: "collapsed" }

Settings: { volume: 50 }
Storage used: ~0.3KB of ~5MB
fontSize removed: null`,play:null,quiz:[{question:`What's the key difference between localStorage and sessionStorage?`,options:[`Storage size`,`localStorage persists, sessionStorage clears on tab close`,`API methods`,`Speed`],answer:1,explanation:`localStorage persists until explicitly cleared. sessionStorage is cleared when the browser tab is closed.`},{question:`Can you store objects directly in localStorage?`,options:[`Yes, directly`,`No, you must JSON.stringify first`,`Only arrays`,`Only with a library`],answer:1,explanation:`localStorage only stores strings. Use JSON.stringify() to save objects and JSON.parse() to retrieve them.`}]},{id:`m15l2`,slug:`geolocation-other-browser-apis`,title:`Geolocation & Other Browser APIs`,content:`Modern browsers come packed with powerful APIs. Let's explore some of the most useful ones! 🌐

**Geolocation API** — Get user's location:
\`navigator.geolocation.getCurrentPosition()\`
Requires user permission!

**Notification API** — Send desktop notifications:
\`new Notification("Hello!")\`

**Clipboard API** — Copy/paste programmatically:
\`navigator.clipboard.writeText("Copied!")\`

**Intersection Observer** — Detect when elements enter the viewport:
Perfect for lazy loading, infinite scroll, and scroll animations.

**URL API** — Parse and manipulate URLs:
\`new URL(urlString)\`

**History API** — Navigate without page reload:
\`history.pushState()\` — used by single-page app routers!

**Best practice:** Always check if an API is supported before using it:
\`if ("geolocation" in navigator) { ... }\``,code:`// Geolocation API
if ("geolocation" in navigator) {
  navigator.geolocation.getCurrentPosition(
    (position) => {
      console.log("📍 Latitude:", position.coords.latitude);
      console.log("📍 Longitude:", position.coords.longitude);
      console.log("🎯 Accuracy:", position.coords.accuracy, "meters");
    },
    (error) => {
      console.log("❌ Location error:", error.message);
    },
    { enableHighAccuracy: true, timeout: 10000 }
  );
} else {
  console.log("Geolocation not supported");
}

// Clipboard API
async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    console.log("📋 Copied:", text);
  } catch (err) {
    console.log("Copy failed:", err);
  }
}
copyToClipboard("Hello from JavaScript! 🎉");

// URL API — parse and manipulate URLs
const url = new URL("https://codergallery.com/course?module=5&lesson=3#quiz");
console.log("\\nHost:", url.host);
console.log("Path:", url.pathname);
console.log("Module:", url.searchParams.get("module"));
console.log("Lesson:", url.searchParams.get("lesson"));
console.log("Hash:", url.hash);

// Intersection Observer — detect visibility
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      console.log("Element visible!", entry.target.id);
      entry.target.classList.add("animate-in");
    }
  });
}, { threshold: 0.5 }); // 50% visible triggers

// observer.observe(document.querySelector(".lazy-section"));

// Check online/offline status
console.log("\\nOnline:", navigator.onLine);
window.addEventListener("offline", () => console.log("📴 Gone offline!"));
window.addEventListener("online", () => console.log("📶 Back online!"));`,output:`📍 Latitude: 31.5204
📍 Longitude: 74.3587
🎯 Accuracy: 25 meters
📋 Copied: Hello from JavaScript! 🎉

Host: codergallery.com
Path: /course
Module: 5
Lesson: 3
Hash: #quiz

Online: true`,play:null,quiz:[{question:`Does the Geolocation API require user permission?`,options:[`No, it works automatically`,`Yes, the user must grant permission`,`Only on mobile`,`Only in Firefox`],answer:1,explanation:`The Geolocation API requires explicit user permission for privacy. The browser shows a permission prompt.`},{question:`What is the Intersection Observer used for?`,options:[`Debugging`,`Detecting when elements enter/leave the viewport`,`Making API calls`,`Parsing HTML`],answer:1,explanation:`Intersection Observer efficiently detects when elements enter or leave the viewport — perfect for lazy loading, animations, and infinite scroll.`}]}]},{id:`m16`,title:`Projects`,summary:``,lessons:[{id:`m16l1`,slug:`project-counter-app`,title:`Project: Counter App`,content:`Let's build your first interactive project — a **Counter App**! This teaches you event handling, DOM manipulation, and state management basics. 🔢

**Features:**
- Display a number
- Increment, decrement, and reset buttons
- Prevent going below 0
- Change color based on value (green=positive, red=negative)

**What you'll practice:**
- Selecting DOM elements
- Adding event listeners
- Updating the DOM
- Conditional styling
- Managing state (the count variable)

**This is the foundation** for understanding state management in React!`,code:`<!-- HTML Structure -->
<div class="counter-app">
  <h1 id="count">0</h1>
  <div class="buttons">
    <button id="decrease">- Decrease</button>
    <button id="reset">Reset</button>
    <button id="increase">+ Increase</button>
  </div>
</div>

<script>
// State
let count = 0;

// DOM elements
const countDisplay = document.getElementById("count");
const decreaseBtn = document.getElementById("decrease");
const resetBtn = document.getElementById("reset");
const increaseBtn = document.getElementById("increase");

// Update display function
function updateDisplay() {
  countDisplay.textContent = count;
  
  // Dynamic color based on value
  if (count > 0) {
    countDisplay.style.color = "#22c55e"; // Green
  } else if (count < 0) {
    countDisplay.style.color = "#ef4444"; // Red
  } else {
    countDisplay.style.color = "#64748b"; // Gray
  }
}

// Event listeners
increaseBtn.addEventListener("click", () => {
  count++;
  updateDisplay();
  console.log("Count:", count);
});

decreaseBtn.addEventListener("click", () => {
  count--;
  updateDisplay();
  console.log("Count:", count);
});

resetBtn.addEventListener("click", () => {
  count = 0;
  updateDisplay();
  console.log("Reset! Count:", count);
});

// Initialize
updateDisplay();
console.log("Counter app ready! 🔢");
<\/script>`,output:`Counter app ready! 🔢
Count: 1
Count: 2
Count: 3
Count: 2
Reset! Count: 0`,play:null,quiz:[{question:`Why do we use a separate updateDisplay() function?`,options:[`It's required`,`To avoid repeating DOM update code (DRY principle)`,`To make it slower`,`For debugging only`],answer:1,explanation:`Having a separate updateDisplay() function avoids repeating the same DOM update code in every event handler — this is the DRY principle!`},{question:`What concept does the 'count' variable represent?`,options:[`A constant`,`Application state`,`A DOM element`,`An event`],answer:1,explanation:`The count variable is 'state' — it holds the current data that determines what the UI shows. This concept is central to React and modern UI development.`}]},{id:`m16l2`,slug:`project-to-do-list`,title:`Project: To-Do List`,content:`The **To-Do List** is the classic project that teaches you CRUD operations (Create, Read, Update, Delete) in the browser. 📝

**Features:**
- Add new tasks
- Mark tasks as complete (toggle)
- Delete tasks
- Filter: All / Active / Completed
- Task count
- Store tasks in localStorage (persist after refresh!)

**What you'll practice:**
- DOM creation and manipulation
- Event delegation
- Array methods (filter, map, forEach)
- LocalStorage
- Form handling
- CSS class toggling

**This is basically a mini React app** built with vanilla JS. Understanding this makes React click instantly!`,code:`// To-Do App — Full implementation
let todos = JSON.parse(localStorage.getItem("todos")) || [];
let filter = "all";

function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

function renderTodos() {
  const list = document.getElementById("todoList");
  const filtered = todos.filter(todo => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });
  
  list.innerHTML = filtered.map(todo => \`
    <li class="todo-item \${todo.completed ? 'completed' : ''}"
        data-id="\${todo.id}">
      <input type="checkbox" \${todo.completed ? 'checked' : ''}>
      <span class="todo-text">\${todo.text}</span>
      <button class="delete-btn">🗑️</button>
    </li>
  \`).join("");
  
  // Update counter
  const active = todos.filter(t => !t.completed).length;
  document.getElementById("counter").textContent = 
    \`\${active} task\${active !== 1 ? 's' : ''} remaining\`;
}

// Add new todo
document.getElementById("todoForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = document.getElementById("todoInput");
  const text = input.value.trim();
  
  if (!text) return;
  
  todos.push({
    id: Date.now(),
    text,
    completed: false
  });
  
  input.value = "";
  saveTodos();
  renderTodos();
  console.log("Added:", text);
});

// Event delegation for toggle & delete
document.getElementById("todoList").addEventListener("click", (e) => {
  const item = e.target.closest(".todo-item");
  if (!item) return;
  const id = Number(item.dataset.id);
  
  if (e.target.type === "checkbox") {
    const todo = todos.find(t => t.id === id);
    todo.completed = !todo.completed;
    saveTodos();
    renderTodos();
  }
  
  if (e.target.classList.contains("delete-btn")) {
    todos = todos.filter(t => t.id !== id);
    saveTodos();
    renderTodos();
  }
});

renderTodos();
console.log("To-Do app ready! ✅");`,output:`To-Do app ready! ✅
Added: Learn JavaScript
Added: Build a project
2 tasks remaining`,play:null,quiz:[{question:`Why use event delegation for the todo items?`,options:[`It's faster`,`It works for dynamically added items`,`Both — performance AND dynamic elements`,`No reason`],answer:2,explanation:`Event delegation is both more performant (one listener vs many) AND automatically works for new items added later — perfect for dynamic lists!`},{question:`Why store todos in localStorage?`,options:[`For security`,`So they persist after page refresh`,`To share with other users`,`It's required`],answer:1,explanation:`localStorage persists data across page refreshes and browser restarts, so users don't lose their todo items.`}]},{id:`m16l3`,slug:`project-calculator`,title:`Project: Calculator`,content:`Build a functional **calculator** with a real display, operator chaining, and edge case handling! 🧮

**Features:**
- Number buttons (0-9) and decimal point
- Operators (+, -, ×, ÷)
- Equals button for calculation
- Clear (C) and backspace
- Display that shows current input and operation
- Handle division by zero
- Keyboard support!

**What you'll practice:**
- Complex state management (current, previous, operator)
- Switch statements
- Event handling (click + keyboard)
- String to number conversion
- Edge case handling
- CSS Grid for button layout`,code:`// Calculator logic
const calculator = {
  displayValue: "0",
  firstOperand: null,
  waitingForSecond: false,
  operator: null,

  inputDigit(digit) {
    if (this.waitingForSecond) {
      this.displayValue = digit;
      this.waitingForSecond = false;
    } else {
      this.displayValue = this.displayValue === "0" ? digit : this.displayValue + digit;
    }
  },

  inputDecimal() {
    if (this.waitingForSecond) {
      this.displayValue = "0.";
      this.waitingForSecond = false;
      return;
    }
    if (!this.displayValue.includes(".")) {
      this.displayValue += ".";
    }
  },

  handleOperator(nextOp) {
    const value = parseFloat(this.displayValue);

    if (this.operator && this.waitingForSecond) {
      this.operator = nextOp;
      return;
    }

    if (this.firstOperand === null) {
      this.firstOperand = value;
    } else if (this.operator) {
      const result = this.calculate(this.firstOperand, value, this.operator);
      this.displayValue = \`\${parseFloat(result.toFixed(7))}\`;
      this.firstOperand = result;
    }

    this.waitingForSecond = true;
    this.operator = nextOp;
  },

  calculate(first, second, op) {
    switch (op) {
      case "+": return first + second;
      case "-": return first - second;
      case "*": return first * second;
      case "/": return second !== 0 ? first / second : NaN;
      default: return second;
    }
  },

  reset() {
    this.displayValue = "0";
    this.firstOperand = null;
    this.waitingForSecond = false;
    this.operator = null;
  }
};

// Usage
calculator.inputDigit("5");
calculator.handleOperator("*");
calculator.inputDigit("3");
calculator.handleOperator("+");
console.log("5 × 3 =", calculator.displayValue); // 15

calculator.inputDigit("7");
calculator.handleOperator("=");
console.log("+ 7 =", calculator.displayValue); // 22

calculator.reset();
console.log("Reset:", calculator.displayValue); // 0

console.log("Calculator ready! 🧮");`,output:`5 × 3 = 15
+ 7 = 22
Reset: 0
Calculator ready! 🧮`,play:{lang:`javascript`,code:`// Calculator logic
const calculator = {
  displayValue: "0",
  firstOperand: null,
  waitingForSecond: false,
  operator: null,

  inputDigit(digit) {
    if (this.waitingForSecond) {
      this.displayValue = digit;
      this.waitingForSecond = false;
    } else {
      this.displayValue = this.displayValue === "0" ? digit : this.displayValue + digit;
    }
  },

  inputDecimal() {
    if (this.waitingForSecond) {
      this.displayValue = "0.";
      this.waitingForSecond = false;
      return;
    }
    if (!this.displayValue.includes(".")) {
      this.displayValue += ".";
    }
  },

  handleOperator(nextOp) {
    const value = parseFloat(this.displayValue);

    if (this.operator && this.waitingForSecond) {
      this.operator = nextOp;
      return;
    }

    if (this.firstOperand === null) {
      this.firstOperand = value;
    } else if (this.operator) {
      const result = this.calculate(this.firstOperand, value, this.operator);
      this.displayValue = \`\${parseFloat(result.toFixed(7))}\`;
      this.firstOperand = result;
    }

    this.waitingForSecond = true;
    this.operator = nextOp;
  },

  calculate(first, second, op) {
    switch (op) {
      case "+": return first + second;
      case "-": return first - second;
      case "*": return first * second;
      case "/": return second !== 0 ? first / second : NaN;
      default: return second;
    }
  },

  reset() {
    this.displayValue = "0";
    this.firstOperand = null;
    this.waitingForSecond = false;
    this.operator = null;
  }
};

// Usage
calculator.inputDigit("5");
calculator.handleOperator("*");
calculator.inputDigit("3");
calculator.handleOperator("+");
console.log("5 × 3 =", calculator.displayValue); // 15

calculator.inputDigit("7");
calculator.handleOperator("=");
console.log("+ 7 =", calculator.displayValue); // 22

calculator.reset();
console.log("Reset:", calculator.displayValue); // 0

console.log("Calculator ready! 🧮");`},quiz:[{question:`Why is state management important in a calculator?`,options:[`For styling`,`To track current input, previous value, and pending operator`,`To save battery`,`For animations`],answer:1,explanation:`A calculator needs to track multiple pieces of state: the display, first operand, pending operator, and whether it's waiting for the second operand.`},{question:`How should you handle division by zero?`,options:[`Ignore it`,`Return Infinity or show an error`,`Crash the app`,`Return 0`],answer:1,explanation:`Division by zero should be handled gracefully — either show 'Error' or return NaN/Infinity, never let it crash.`}]},{id:`m16l4`,slug:`project-weather-app`,title:`Project: Weather App`,content:`Build a **Weather App** that fetches real data from an API! This ties together everything you've learned: async/await, DOM manipulation, error handling, and more. 🌤️

**Features:**
- Search by city name
- Display temperature, humidity, wind speed
- Weather icon/emoji
- Recent searches (localStorage)
- Loading and error states
- Responsive design

**What you'll practice:**
- Fetch API with async/await
- Error handling
- DOM manipulation
- LocalStorage
- Template literals for HTML
- User input handling

**This is a real-world project** that you can put on your portfolio and show to employers! 🚀`,code:`// Weather App — complete implementation
const API_KEY = "your_api_key"; // Get free key from openweathermap.org
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

// Get weather emoji based on condition
function getWeatherEmoji(condition) {
  const emojis = {
    Clear: "☀️",
    Clouds: "☁️",
    Rain: "🌧️",
    Drizzle: "🌦️",
    Thunderstorm: "⛈️",
    Snow: "🌨️",
    Mist: "🌫️",
    Fog: "🌫️",
  };
  return emojis[condition] || "🌍";
}

// Fetch weather data
async function getWeather(city) {
  const display = document.getElementById("weatherDisplay");
  
  try {
    display.innerHTML = '<p class="loading">⏳ Loading...</p>';
    
    const response = await fetch(
      \`\${BASE_URL}?q=\${city}&appid=\${API_KEY}&units=metric\`
    );
    
    if (!response.ok) {
      throw new Error(response.status === 404 
        ? "City not found 🔍" 
        : "Failed to fetch weather");
    }
    
    const data = await response.json();
    const emoji = getWeatherEmoji(data.weather[0].main);
    
    display.innerHTML = \`
      <div class="weather-card">
        <h2>\${emoji} \${data.name}, \${data.sys.country}</h2>
        <p class="temp">\${Math.round(data.main.temp)}°C</p>
        <p class="desc">\${data.weather[0].description}</p>
        <div class="details">
          <span>💧 \${data.main.humidity}%</span>
          <span>🌬️ \${data.wind.speed} m/s</span>
          <span>🌡️ Feels like \${Math.round(data.main.feels_like)}°C</span>
        </div>
      </div>
    \`;
    
    // Save to recent searches
    saveRecentSearch(city);
    console.log(\`Weather loaded for \${data.name}!\`);
    
  } catch (error) {
    display.innerHTML = \`<p class="error">❌ \${error.message}</p>\`;
    console.error("Weather error:", error);
  }
}

// Recent searches with localStorage
function saveRecentSearch(city) {
  let recent = JSON.parse(localStorage.getItem("recentCities")) || [];
  recent = [city, ...recent.filter(c => c !== city)].slice(0, 5);
  localStorage.setItem("recentCities", JSON.stringify(recent));
}

// Form handling
document.getElementById("searchForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const city = document.getElementById("cityInput").value.trim();
  if (city) getWeather(city);
});

console.log("Weather app ready! 🌤️ Search for a city!");`,output:`Weather app ready! 🌤️ Search for a city!
Weather loaded for Lahore!
☀️ Lahore, PK
32°C
Clear sky
💧 45% | 🌬️ 3.5 m/s | 🌡️ Feels like 35°C`,play:null,quiz:[{question:`Why check response.ok after a fetch call?`,options:[`It's required`,`fetch doesn't reject on HTTP errors (404, 500)`,`For performance`,`To log the response`],answer:1,explanation:`fetch() only rejects on network errors. HTTP errors like 404 still resolve the Promise — you must check response.ok to catch them!`},{question:`Why limit recent searches to 5 entries?`,options:[`API limitation`,`To prevent localStorage from growing infinitely`,`Browser requirement`,`For styling`],answer:1,explanation:`Limiting stored data prevents localStorage from growing unbounded. It also keeps the UI clean and the data relevant.`},{question:`What makes this a portfolio-worthy project?`,options:[`It uses CSS`,`It combines APIs, async, DOM, state, and error handling`,`It has colors`,`It uses a framework`],answer:1,explanation:`This project demonstrates multiple real-world skills: API integration, async/await, error handling, localStorage, DOM manipulation, and user input handling.`}]}]},{id:`m17`,title:`JavaScript Engine Internals`,summary:``,lessons:[{id:`m17l1`,slug:`execution-context-call-stack`,title:`Execution Context & Call Stack`,content:`Every time JavaScript runs your code, it creates an **execution context** — a little world where your code lives. Understanding this is like reading the Matrix source code. 🕶️

**Three types of execution context:**
1. **Global Execution Context** — created when the script first runs. There's only ONE.
2. **Function Execution Context** — created every time a function is called.
3. **Eval Execution Context** — created by eval() (don't use eval!).

**Each context has two phases:**
1. **Creation Phase** — JS sets up memory for variables (hoisting!) and the \`this\` binding.
2. **Execution Phase** — JS runs the code line by line.

**The Call Stack** is how JavaScript keeps track of "where am I?" It's a stack of execution contexts — last in, first out (LIFO). When a function is called, its context is pushed onto the stack. When it returns, it's popped off.

**Stack overflow** happens when the stack gets too deep (usually from infinite recursion). The browser says "nope" and throws a RangeError. 💥`,code:`// Visualizing the call stack
function first() {
  console.log("first() start");
  second();
  console.log("first() end");
}

function second() {
  console.log("  second() start");
  third();
  console.log("  second() end");
}

function third() {
  console.log("    third() — top of the stack! 🏔️");
}

// Call Stack at third():
// | third()  | ← top
// | second() |
// | first()  |
// | global   | ← bottom

first();

// Execution Context in action — hoisting demo
console.log("\\n--- Hoisting (Creation Phase) ---");
console.log("x before:", x);  // undefined (var is hoisted)
// console.log(y);             // ReferenceError! (let is NOT hoisted)

var x = 10;
let y = 20;
console.log("x after:", x);   // 10

// Stack overflow example
function recurse(n) {
  if (n <= 0) return "Done!";
  return recurse(n - 1);
}
console.log("\\nRecursion:", recurse(5));

// This would crash:
// recurse(Infinity); // RangeError: Maximum call stack size exceeded`,output:`first() start
  second() start
    third() — top of the stack! 🏔️
  second() end
first() end

--- Hoisting (Creation Phase) ---
x before: undefined
x after: 10

Recursion: Done!`,play:{lang:`javascript`,code:`// Visualizing the call stack
function first() {
  console.log("first() start");
  second();
  console.log("first() end");
}

function second() {
  console.log("  second() start");
  third();
  console.log("  second() end");
}

function third() {
  console.log("    third() — top of the stack! 🏔️");
}

// Call Stack at third():
// | third()  | ← top
// | second() |
// | first()  |
// | global   | ← bottom

first();

// Execution Context in action — hoisting demo
console.log("\\n--- Hoisting (Creation Phase) ---");
console.log("x before:", x);  // undefined (var is hoisted)
// console.log(y);             // ReferenceError! (let is NOT hoisted)

var x = 10;
let y = 20;
console.log("x after:", x);   // 10

// Stack overflow example
function recurse(n) {
  if (n <= 0) return "Done!";
  return recurse(n - 1);
}
console.log("\\nRecursion:", recurse(5));

// This would crash:
// recurse(Infinity); // RangeError: Maximum call stack size exceeded`},quiz:[{question:`What is the call stack?`,options:[`A list of variables`,`A LIFO structure tracking execution contexts`,`A queue of events`,`A debugging tool`],answer:1,explanation:`The call stack is a Last-In-First-Out data structure that tracks which execution context (function) is currently running.`},{question:`What causes a stack overflow?`,options:[`Too many variables`,`Infinite or very deep recursion`,`Too many event listeners`,`Large arrays`],answer:1,explanation:`Stack overflow occurs when the call stack exceeds its size limit, usually from recursive functions that never reach a base case.`},{question:`How many global execution contexts can exist?`,options:[`Unlimited`,`One per function`,`Exactly one`,`One per file`],answer:2,explanation:`There is exactly ONE global execution context per script. All top-level code runs within it.`}]},{id:`m17l2`,slug:`event-loop-microtasks-macrotasks`,title:`Event Loop, Microtasks & Macrotasks`,content:`The **event loop** is the conductor of JavaScript's orchestra. It decides what runs when — and understanding it separates beginners from pros. 🎼

**The big picture:**
1. **Call Stack** — runs synchronous code
2. **Microtask Queue** — Promises, queueMicrotask, MutationObserver
3. **Macrotask Queue** — setTimeout, setInterval, I/O, UI rendering

**Priority order:**
1. Run all synchronous code (call stack)
2. Empty the ENTIRE microtask queue
3. Run ONE macrotask
4. Empty the microtask queue again
5. Repeat!

**Key insight:** Microtasks ALWAYS run before the next macrotask. This is why Promise callbacks execute before setTimeout callbacks, even with a 0ms delay!

**Real-world impact:**
- A long-running microtask loop can block rendering
- Understanding this prevents subtle timing bugs
- Interview favorite — expect questions about execution order! 🎯`,code:`// The classic interview question — what's the order?
console.log("1. Synchronous — I run first! 🏃");

setTimeout(() => {
  console.log("4. Macrotask (setTimeout) — I run last! 🐢");
}, 0);

Promise.resolve().then(() => {
  console.log("3. Microtask (Promise) — I run before setTimeout! ⚡");
});

console.log("2. Synchronous — I run second! 🏃");

// More complex example
console.log("\\n--- Complex Order ---");

setTimeout(() => console.log("Macro 1"), 0);
setTimeout(() => console.log("Macro 2"), 0);

Promise.resolve()
  .then(() => {
    console.log("Micro 1");
    // Microtask inside microtask — still runs before macrotasks!
    Promise.resolve().then(() => console.log("Micro 1.1 (nested)"));
  })
  .then(() => console.log("Micro 2"));

queueMicrotask(() => console.log("Micro 3 (queueMicrotask)"));

console.log("Sync end");

// Real-world: Why this matters
// A Promise chain won't let the browser render between steps
// But setTimeout gives the browser a chance to breathe
async function heavyWork() {
  console.log("\\nProcessing items...");
  for (let i = 0; i < 3; i++) {
    // Give the browser a chance to render between iterations
    await new Promise(resolve => setTimeout(resolve, 0));
    console.log(\`  Batch \${i + 1} processed\`);
  }
  console.log("All batches done! ✅");
}
heavyWork();`,output:`1. Synchronous — I run first! 🏃
2. Synchronous — I run second! 🏃
3. Microtask (Promise) — I run before setTimeout! ⚡
4. Macrotask (setTimeout) — I run last! 🐢

--- Complex Order ---
Sync end
Micro 1
Micro 3 (queueMicrotask)
Micro 1.1 (nested)
Micro 2
Macro 1
Macro 2

Processing items...
  Batch 1 processed
  Batch 2 processed
  Batch 3 processed
All batches done! ✅`,play:{lang:`javascript`,code:`// The classic interview question — what's the order?
console.log("1. Synchronous — I run first! 🏃");

setTimeout(() => {
  console.log("4. Macrotask (setTimeout) — I run last! 🐢");
}, 0);

Promise.resolve().then(() => {
  console.log("3. Microtask (Promise) — I run before setTimeout! ⚡");
});

console.log("2. Synchronous — I run second! 🏃");

// More complex example
console.log("\\n--- Complex Order ---");

setTimeout(() => console.log("Macro 1"), 0);
setTimeout(() => console.log("Macro 2"), 0);

Promise.resolve()
  .then(() => {
    console.log("Micro 1");
    // Microtask inside microtask — still runs before macrotasks!
    Promise.resolve().then(() => console.log("Micro 1.1 (nested)"));
  })
  .then(() => console.log("Micro 2"));

queueMicrotask(() => console.log("Micro 3 (queueMicrotask)"));

console.log("Sync end");

// Real-world: Why this matters
// A Promise chain won't let the browser render between steps
// But setTimeout gives the browser a chance to breathe
async function heavyWork() {
  console.log("\\nProcessing items...");
  for (let i = 0; i < 3; i++) {
    // Give the browser a chance to render between iterations
    await new Promise(resolve => setTimeout(resolve, 0));
    console.log(\`  Batch \${i + 1} processed\`);
  }
  console.log("All batches done! ✅");
}
heavyWork();`},quiz:[{question:`Which runs first: Promise.then() or setTimeout(fn, 0)?`,options:[`setTimeout (it has 0 delay)`,`Promise.then() (microtask)`,`They run simultaneously`,`It's random`],answer:1,explanation:`Microtasks (Promise.then) ALWAYS run before macrotasks (setTimeout), even with a 0ms delay. Microtasks have higher priority.`},{question:`What is a microtask?`,options:[`A small function`,`A task in the microtask queue (Promises, queueMicrotask)`,`A setTimeout with 0 delay`,`A synchronous operation`],answer:1,explanation:`Microtasks include Promise callbacks, queueMicrotask, and MutationObserver. They run after sync code but before macrotasks.`},{question:`Can microtasks block rendering?`,options:[`No, they're too small`,`Yes, if the queue never empties`,`Only in Chrome`,`Never`],answer:1,explanation:`Yes! If microtasks keep adding more microtasks, the queue never empties and the browser can't render. Always be careful with recursive microtasks.`}]},{id:`m17l3`,slug:`memory-management-garbage-collection`,title:`Memory Management & Garbage Collection`,content:`JavaScript automatically manages memory for you — but understanding HOW helps you write leak-free, performant code. 🧹

**Memory lifecycle:**
1. **Allocate** — memory is reserved when you create variables, objects, arrays
2. **Use** — reading and writing to that memory
3. **Release** — garbage collector frees unused memory

**Garbage Collection (GC)** uses the **mark-and-sweep** algorithm:
1. Start from "roots" (global variables, current call stack)
2. "Mark" everything reachable from roots
3. "Sweep" (delete) everything that wasn't marked

**Common memory leaks:**
- 🚫 Forgotten event listeners
- 🚫 Closures holding references to large objects
- 🚫 Detached DOM nodes
- 🚫 Global variables that grow forever
- 🚫 Forgotten setInterval timers

**Prevention:**
- Remove event listeners when done
- Clear intervals/timeouts
- Nullify references to large objects
- Use WeakMap/WeakSet for caches`,code:`// Memory allocation happens automatically
let name = "Alex";          // Allocates memory for a string
let scores = [90, 85, 92];  // Allocates memory for an array
let user = { name: "Alex" }; // Allocates memory for an object

// Memory leak #1: Forgotten event listeners
function setupButton() {
  const button = document.querySelector("#btn");
  const hugeData = new Array(1000000).fill("data"); // 1M items!
  
  // ❌ BAD: This closure holds hugeData forever
  // button.addEventListener("click", () => {
  //   console.log(hugeData.length);
  // });
  
  // ✅ GOOD: Remove listener when done
  const handler = () => console.log("clicked");
  button?.addEventListener("click", handler);
  // Later: button.removeEventListener("click", handler);
}

// Memory leak #2: Growing arrays
// ❌ BAD:
const logs = [];
function badLog(message) {
  logs.push({ message, timestamp: Date.now() }); // Never cleared!
}

// ✅ GOOD: Limit size
function goodLog(message) {
  logs.push({ message, timestamp: Date.now() });
  if (logs.length > 100) logs.shift(); // Keep max 100
}

// Memory leak #3: Forgotten timers
// ❌ BAD:
// setInterval(() => { /* runs forever */ }, 1000);

// ✅ GOOD:
const timer = setInterval(() => {
  console.log("tick");
}, 1000);
// Later: clearInterval(timer);
clearInterval(timer); // Clean up!

// WeakMap — doesn't prevent garbage collection
const cache = new WeakMap();
let objRef = { id: 1, name: "Alex" };
cache.set(objRef, "cached data");
console.log("Cache has obj:", cache.has(objRef)); // true

objRef = null; // Object can now be garbage collected!
// The WeakMap entry is automatically removed too ✨

// Check memory usage (browser)
if (performance.memory) {
  const mb = (bytes) => (bytes / 1024 / 1024).toFixed(1);
  console.log(\`\\nMemory used: \${mb(performance.memory.usedJSHeapSize)}MB\`);
  console.log(\`Memory limit: \${mb(performance.memory.jsHeapSizeLimit)}MB\`);
}

console.log("\\n💡 Tip: Use Chrome DevTools → Memory tab to find leaks!");`,output:`Cache has obj: true

Memory used: 12.3MB
Memory limit: 4096.0MB

💡 Tip: Use Chrome DevTools → Memory tab to find leaks!`,play:null,quiz:[{question:`What algorithm does JavaScript's garbage collector use?`,options:[`Reference counting only`,`Mark-and-sweep`,`Manual free()`,`Stack cleanup`],answer:1,explanation:`Modern JS engines use mark-and-sweep: mark all reachable objects from roots, then sweep (free) everything else.`},{question:`What is a common cause of memory leaks?`,options:[`Using const`,`Forgotten event listeners and timers`,`Using arrays`,`Console.log`],answer:1,explanation:`Forgotten event listeners, unclearned intervals, and closures holding large data are the most common causes of memory leaks in JS.`},{question:`Why use WeakMap instead of Map for caching?`,options:[`It's faster`,`Entries are auto-removed when keys are garbage collected`,`It stores more data`,`It's newer`],answer:1,explanation:`WeakMap holds 'weak' references — when the key object has no other references, both the key and value are garbage collected automatically.`}]}]},{id:`m18`,title:`Functional Programming`,summary:``,lessons:[{id:`m18l1`,slug:`pure-functions-side-effects`,title:`Pure Functions & Side Effects`,content:`**Functional programming (FP)** is a way of writing code where functions are the star. It's not about eliminating objects — it's about making code **predictable, testable, and composable**. 🧩

**Pure Functions** follow two rules:
1. **Same input → same output** (always, no exceptions)
2. **No side effects** (doesn't change anything outside itself)

**Side effects include:**
- Modifying a global variable
- Changing function arguments
- Making API calls
- Writing to the DOM
- console.log (yes, technically!)

**Why pure functions rock:**
- Easy to test (just check input → output)
- Easy to reason about (no hidden behaviors)
- Can be cached (memoization)
- Safe to run in parallel

**Real-world reality:** You CAN'T avoid side effects entirely (your app needs to display things and save data!). The goal is to **isolate** them — keep the core logic pure and push side effects to the edges.`,code:`// ❌ IMPURE — depends on external state
let discount = 0.1;
function impureCalcPrice(price) {
  return price * (1 - discount); // Depends on external 'discount'
}
// Change discount → different result for same input!

// ✅ PURE — all dependencies are parameters
function pureCalcPrice(price, discountRate) {
  return price * (1 - discountRate);
}
console.log(pureCalcPrice(100, 0.1)); // Always 90
console.log(pureCalcPrice(100, 0.1)); // Always 90 ✨

// ❌ IMPURE — mutates input
function impureAddItem(cart, item) {
  cart.push(item); // Modifies the original array!
  return cart;
}

// ✅ PURE — returns new array
function pureAddItem(cart, item) {
  return [...cart, item]; // New array, original untouched
}

const myCart = ["Apple", "Banana"];
const newCart = pureAddItem(myCart, "Cherry");
console.log("\\nOriginal:", myCart);   // ["Apple", "Banana"] unchanged!
console.log("New:", newCart);          // ["Apple", "Banana", "Cherry"]

// Pure function — easy to test!
function calculateGrade(score) {
  if (score >= 90) return "A";
  if (score >= 80) return "B";
  if (score >= 70) return "C";
  if (score >= 60) return "D";
  return "F";
}

// Testing is trivial:
console.log("\\nGrade tests:");
console.log(calculateGrade(95) === "A" ? "✅" : "❌", "95 → A");
console.log(calculateGrade(85) === "B" ? "✅" : "❌", "85 → B");
console.log(calculateGrade(50) === "F" ? "✅" : "❌", "50 → F");

// Memoization — caching pure function results
function memoize(fn) {
  const cache = new Map();
  return (...args) => {
    const key = JSON.stringify(args);
    if (cache.has(key)) {
      console.log("  Cache hit! ⚡");
      return cache.get(key);
    }
    const result = fn(...args);
    cache.set(key, result);
    return result;
  };
}

const memoizedCalc = memoize(pureCalcPrice);
console.log("\\nFirst call:", memoizedCalc(100, 0.2));  // Calculates
console.log("Second call:", memoizedCalc(100, 0.2));    // Cache hit!`,output:`90
90

Original: ["Apple", "Banana"]
New: ["Apple", "Banana", "Cherry"]

Grade tests:
✅ 95 → A
✅ 85 → B
✅ 50 → F

First call: 80
  Cache hit! ⚡
Second call: 80`,play:{lang:`javascript`,code:`// ❌ IMPURE — depends on external state
let discount = 0.1;
function impureCalcPrice(price) {
  return price * (1 - discount); // Depends on external 'discount'
}
// Change discount → different result for same input!

// ✅ PURE — all dependencies are parameters
function pureCalcPrice(price, discountRate) {
  return price * (1 - discountRate);
}
console.log(pureCalcPrice(100, 0.1)); // Always 90
console.log(pureCalcPrice(100, 0.1)); // Always 90 ✨

// ❌ IMPURE — mutates input
function impureAddItem(cart, item) {
  cart.push(item); // Modifies the original array!
  return cart;
}

// ✅ PURE — returns new array
function pureAddItem(cart, item) {
  return [...cart, item]; // New array, original untouched
}

const myCart = ["Apple", "Banana"];
const newCart = pureAddItem(myCart, "Cherry");
console.log("\\nOriginal:", myCart);   // ["Apple", "Banana"] unchanged!
console.log("New:", newCart);          // ["Apple", "Banana", "Cherry"]

// Pure function — easy to test!
function calculateGrade(score) {
  if (score >= 90) return "A";
  if (score >= 80) return "B";
  if (score >= 70) return "C";
  if (score >= 60) return "D";
  return "F";
}

// Testing is trivial:
console.log("\\nGrade tests:");
console.log(calculateGrade(95) === "A" ? "✅" : "❌", "95 → A");
console.log(calculateGrade(85) === "B" ? "✅" : "❌", "85 → B");
console.log(calculateGrade(50) === "F" ? "✅" : "❌", "50 → F");

// Memoization — caching pure function results
function memoize(fn) {
  const cache = new Map();
  return (...args) => {
    const key = JSON.stringify(args);
    if (cache.has(key)) {
      console.log("  Cache hit! ⚡");
      return cache.get(key);
    }
    const result = fn(...args);
    cache.set(key, result);
    return result;
  };
}

const memoizedCalc = memoize(pureCalcPrice);
console.log("\\nFirst call:", memoizedCalc(100, 0.2));  // Calculates
console.log("Second call:", memoizedCalc(100, 0.2));    // Cache hit!`},quiz:[{question:`What makes a function 'pure'?`,options:[`It uses const`,`Same input → same output, no side effects`,`It's short`,`It uses arrow syntax`],answer:1,explanation:`A pure function always returns the same output for the same input and doesn't cause any side effects (no mutations, no I/O, no external state).`},{question:`Is console.log() a side effect?`,options:[`No, it's just logging`,`Yes, it interacts with the outside world`,`Only in strict mode`,`Only in Node.js`],answer:1,explanation:`Technically yes! console.log() writes to an external system (the console). Pure functions shouldn't have any observable effects outside returning a value.`},{question:`Why is memoization only safe for pure functions?`,options:[`Impure functions are too slow`,`Pure functions always give the same result for the same input`,`Memoization only works with numbers`,`It's a convention`],answer:1,explanation:`Memoization caches results by input. Only pure functions guarantee the same input always produces the same output, making cached results reliable.`}]},{id:`m18l2`,slug:`immutability-data-transformation`,title:`Immutability & Data Transformation`,content:`**Immutability** means never changing existing data — instead, you create **new copies** with the changes applied. 🧊

**Why immutability matters:**
- Prevents accidental mutations (bugs!)
- Enables change detection (React relies on this!)
- Makes undo/redo trivial
- Safe for concurrent operations

**Immutable patterns:**
- Arrays: \`[...arr]\`, \`arr.map()\`, \`arr.filter()\`, \`arr.slice()\`
- Objects: \`{...obj}\`, \`Object.assign({}, obj)\`
- Nested: spread at each level (or use libraries)

**⚠️ Shallow vs Deep copy:**
- Spread (\`...obj\`) only copies the first level!
- Nested objects are still shared references
- Use \`structuredClone(obj)\` for deep copies (modern JS)

**Performance concern:** "Isn't copying everything slow?" Modern engines optimize this heavily, and the benefits (fewer bugs, predictable code) far outweigh the tiny cost.`,code:`// Immutable array operations
const original = [1, 2, 3, 4, 5];

// ❌ MUTABLE — modifies original
// original.push(6);
// original.splice(1, 1);

// ✅ IMMUTABLE — creates new arrays
const added = [...original, 6];
const removed = original.filter(n => n !== 3);
const updated = original.map(n => n === 2 ? 20 : n);
const inserted = [...original.slice(0, 2), 99, ...original.slice(2)];

console.log("Original:", original);   // Unchanged!
console.log("Added:", added);
console.log("Removed:", removed);
console.log("Updated:", updated);
console.log("Inserted:", inserted);

// Immutable object operations
const user = { name: "Alex", age: 25, settings: { theme: "dark" } };

// ✅ Spread to update
const updated_user = { ...user, age: 26 };
console.log("\\nOriginal user age:", user.age);     // 25
console.log("Updated user age:", updated_user.age); // 26

// ⚠️ Shallow copy gotcha!
const shallowCopy = { ...user };
shallowCopy.settings.theme = "light";
console.log("\\n⚠️ Original theme:", user.settings.theme); // "light" — OOPS!

// ✅ Deep copy with structuredClone
const deepCopy = structuredClone(user);
deepCopy.settings.theme = "dark";
console.log("After deep copy fix:", user.settings.theme); // Still "light" from above

// Immutable state updates (React pattern)
const state = {
  todos: [
    { id: 1, text: "Learn JS", done: false },
    { id: 2, text: "Build app", done: false },
  ],
  filter: "all"
};

// Toggle a todo immutably
const newState = {
  ...state,
  todos: state.todos.map(todo =>
    todo.id === 1 ? { ...todo, done: true } : todo
  )
};

console.log("\\nOriginal todo 1:", state.todos[0].done);    // false
console.log("New todo 1:", newState.todos[0].done);          // true
console.log("Same reference?", state === newState);           // false (new object!)`,output:`Original: [1, 2, 3, 4, 5]
Added: [1, 2, 3, 4, 5, 6]
Removed: [1, 2, 4, 5]
Updated: [1, 20, 3, 4, 5]
Inserted: [1, 2, 99, 3, 4, 5]

Original user age: 25
Updated user age: 26

⚠️ Original theme: light
After deep copy fix: light

Original todo 1: false
New todo 1: true
Same reference? false`,play:{lang:`javascript`,code:`// Immutable array operations
const original = [1, 2, 3, 4, 5];

// ❌ MUTABLE — modifies original
// original.push(6);
// original.splice(1, 1);

// ✅ IMMUTABLE — creates new arrays
const added = [...original, 6];
const removed = original.filter(n => n !== 3);
const updated = original.map(n => n === 2 ? 20 : n);
const inserted = [...original.slice(0, 2), 99, ...original.slice(2)];

console.log("Original:", original);   // Unchanged!
console.log("Added:", added);
console.log("Removed:", removed);
console.log("Updated:", updated);
console.log("Inserted:", inserted);

// Immutable object operations
const user = { name: "Alex", age: 25, settings: { theme: "dark" } };

// ✅ Spread to update
const updated_user = { ...user, age: 26 };
console.log("\\nOriginal user age:", user.age);     // 25
console.log("Updated user age:", updated_user.age); // 26

// ⚠️ Shallow copy gotcha!
const shallowCopy = { ...user };
shallowCopy.settings.theme = "light";
console.log("\\n⚠️ Original theme:", user.settings.theme); // "light" — OOPS!

// ✅ Deep copy with structuredClone
const deepCopy = structuredClone(user);
deepCopy.settings.theme = "dark";
console.log("After deep copy fix:", user.settings.theme); // Still "light" from above

// Immutable state updates (React pattern)
const state = {
  todos: [
    { id: 1, text: "Learn JS", done: false },
    { id: 2, text: "Build app", done: false },
  ],
  filter: "all"
};

// Toggle a todo immutably
const newState = {
  ...state,
  todos: state.todos.map(todo =>
    todo.id === 1 ? { ...todo, done: true } : todo
  )
};

console.log("\\nOriginal todo 1:", state.todos[0].done);    // false
console.log("New todo 1:", newState.todos[0].done);          // true
console.log("Same reference?", state === newState);           // false (new object!)`},quiz:[{question:`What does immutability mean?`,options:[`Variables can't be declared`,`Existing data is never modified — new copies are created`,`Objects can't have methods`,`Code can't be changed after writing`],answer:1,explanation:`Immutability means you never change existing data. Instead, you create new copies with the desired changes applied.`},{question:`What's the problem with shallow copies?`,options:[`They're slow`,`Nested objects still share references`,`They don't copy strings`,`They only work with arrays`],answer:1,explanation:`Spread (...) only copies the first level. Nested objects/arrays are shared references, so changing them affects both copies!`},{question:`What's the modern way to deep copy an object?`,options:[`JSON.parse(JSON.stringify())`,`structuredClone()`,`Object.assign()`,`...spread`],answer:1,explanation:`structuredClone() is the modern, built-in way to create deep copies. It handles nested objects, arrays, dates, and more.`}]},{id:`m18l3`,slug:`function-composition-higher-order-functions`,title:`Function Composition & Higher-Order Functions`,content:`**Higher-order functions** either take functions as arguments or return functions. **Composition** is combining simple functions into complex operations — like LEGO for code! 🧱

**Higher-order functions you already know:**
- \`map()\`, \`filter()\`, \`reduce()\` — take callbacks
- \`setTimeout()\` — takes a callback
- Event listeners — take callbacks

**Function composition** is piping data through multiple functions:
\`compose(f, g, h)(x)\` = \`f(g(h(x)))\`

Or more intuitively with pipe (left-to-right):
\`pipe(h, g, f)(x)\` = \`f(g(h(x)))\`

**Why compose?**
- Build complex operations from simple, tested pieces
- Each function does ONE thing well
- Easy to rearrange, add, or remove steps
- Self-documenting code

**Currying** transforms a function with multiple arguments into a chain of single-argument functions. It enables partial application — pre-filling some arguments.`,code:`// Higher-order function: returns a function
function createGreeter(greeting) {
  return (name) => \`\${greeting}, \${name}!\`;
}

const hello = createGreeter("Hello");
const hola = createGreeter("Hola");
console.log(hello("Alex"));  // "Hello, Alex!"
console.log(hola("Alex"));   // "Hola, Alex!"

// Composition — pipe data through functions
const pipe = (...fns) => (x) => fns.reduce((v, f) => f(v), x);

const trim = (s) => s.trim();
const toLower = (s) => s.toLowerCase();
const capitalize = (s) => s[0].toUpperCase() + s.slice(1);
const exclaim = (s) => s + "!";

const cleanAndFormat = pipe(trim, toLower, capitalize, exclaim);
console.log("\\n" + cleanAndFormat("  hELLO wOrLD  ")); // "Hello world!"

// Real-world: Data processing pipeline
const processUsers = pipe(
  (users) => users.filter(u => u.active),
  (users) => users.map(u => ({ ...u, name: u.name.toUpperCase() })),
  (users) => users.sort((a, b) => a.name.localeCompare(b.name)),
);

const users = [
  { name: "Charlie", active: true },
  { name: "Alice", active: false },
  { name: "Bob", active: true },
];

console.log("\\nProcessed:", processUsers(users));

// Currying — transform multi-arg into chain of single-arg
const curry = (fn) => {
  const arity = fn.length;
  return function curried(...args) {
    if (args.length >= arity) return fn(...args);
    return (...more) => curried(...args, ...more);
  };
};

const add = curry((a, b, c) => a + b + c);
console.log("\\nCurried add:", add(1)(2)(3));      // 6
console.log("Partial:", add(10, 20)(30));            // 60

const add10 = add(10);     // Partially applied!
const add10and20 = add10(20);
console.log("add10and20(5):", add10and20(5));        // 35`,output:`Hello, Alex!
Hola, Alex!

Hello world!

Processed: [{ name: "BOB", active: true }, { name: "CHARLIE", active: true }]

Curried add: 6
Partial: 60
add10and20(5): 35`,play:{lang:`javascript`,code:`// Higher-order function: returns a function
function createGreeter(greeting) {
  return (name) => \`\${greeting}, \${name}!\`;
}

const hello = createGreeter("Hello");
const hola = createGreeter("Hola");
console.log(hello("Alex"));  // "Hello, Alex!"
console.log(hola("Alex"));   // "Hola, Alex!"

// Composition — pipe data through functions
const pipe = (...fns) => (x) => fns.reduce((v, f) => f(v), x);

const trim = (s) => s.trim();
const toLower = (s) => s.toLowerCase();
const capitalize = (s) => s[0].toUpperCase() + s.slice(1);
const exclaim = (s) => s + "!";

const cleanAndFormat = pipe(trim, toLower, capitalize, exclaim);
console.log("\\n" + cleanAndFormat("  hELLO wOrLD  ")); // "Hello world!"

// Real-world: Data processing pipeline
const processUsers = pipe(
  (users) => users.filter(u => u.active),
  (users) => users.map(u => ({ ...u, name: u.name.toUpperCase() })),
  (users) => users.sort((a, b) => a.name.localeCompare(b.name)),
);

const users = [
  { name: "Charlie", active: true },
  { name: "Alice", active: false },
  { name: "Bob", active: true },
];

console.log("\\nProcessed:", processUsers(users));

// Currying — transform multi-arg into chain of single-arg
const curry = (fn) => {
  const arity = fn.length;
  return function curried(...args) {
    if (args.length >= arity) return fn(...args);
    return (...more) => curried(...args, ...more);
  };
};

const add = curry((a, b, c) => a + b + c);
console.log("\\nCurried add:", add(1)(2)(3));      // 6
console.log("Partial:", add(10, 20)(30));            // 60

const add10 = add(10);     // Partially applied!
const add10and20 = add10(20);
console.log("add10and20(5):", add10and20(5));        // 35`},quiz:[{question:`What is a higher-order function?`,options:[`A faster function`,`A function that takes or returns other functions`,`A function with many parameters`,`A recursive function`],answer:1,explanation:`Higher-order functions either accept functions as arguments (like map/filter) or return new functions (like createGreeter).`},{question:`What does function composition do?`,options:[`Merges functions into one file`,`Pipes data through multiple functions sequentially`,`Runs functions in parallel`,`Combines function names`],answer:1,explanation:`Composition chains functions together so the output of one becomes the input of the next — building complex operations from simple pieces.`},{question:`What is currying?`,options:[`A cooking technique`,`Converting a multi-arg function into single-arg chain`,`Making functions faster`,`A type of closure`],answer:1,explanation:`Currying transforms f(a, b, c) into f(a)(b)(c) — a chain of single-argument functions. This enables partial application.`}]}]},{id:`m19`,title:`OOP & Design Patterns`,summary:``,lessons:[{id:`m19l1`,slug:`oop-principles-in-javascript`,title:`OOP Principles in JavaScript`,content:`JavaScript supports OOP but with a twist — it uses **prototypal inheritance** instead of classical inheritance (like Java/C++). Let's go deeper into the four pillars. 🏛️

**The Four Pillars of OOP:**

1. **Encapsulation** — Bundle data and methods together. Hide internal details.
   - Use \`#private\` fields (real privacy!)
   - Use closures for data hiding

2. **Abstraction** — Expose simple interface, hide complexity.
   - Users don't need to know HOW it works, just WHAT it does

3. **Inheritance** — Create new classes based on existing ones.
   - \`extends\` keyword
   - Favor **composition over inheritance** in real projects!

4. **Polymorphism** — Same method name, different behavior.
   - Method overriding in child classes
   - Duck typing: "If it walks like a duck and quacks like a duck..."

**Modern JS class features:**
- \`#privateField\` — truly private (not just convention)
- \`static\` methods and fields
- Getters and setters`,code:`// Encapsulation with private fields (#)
class BankAccount {
  #balance;      // Private — can't be accessed from outside!
  #pin;

  constructor(owner, initialBalance, pin) {
    this.owner = owner;
    this.#balance = initialBalance;
    this.#pin = pin;
  }

  // Public interface
  deposit(amount) {
    if (amount <= 0) throw new Error("Invalid amount");
    this.#balance += amount;
    return this;  // Enable chaining
  }

  withdraw(amount, pin) {
    if (pin !== this.#pin) throw new Error("Wrong PIN! 🔒");
    if (amount > this.#balance) throw new Error("Insufficient funds");
    this.#balance -= amount;
    return this;
  }

  get balance() {  // Getter — read-only access
    return this.#balance;
  }

  toString() {
    return \`\${this.owner}: $\${this.#balance.toFixed(2)}\`;
  }
}

const account = new BankAccount("Alex", 1000, 1234);
account.deposit(500).deposit(250); // Chaining!
console.log(account.toString());   // Alex: $1750.00
// console.log(account.#balance);  // SyntaxError! Private field

// Polymorphism — same method, different behavior
class Shape {
  area() {
    throw new Error("area() must be implemented");
  }
  describe() {
    return \`\${this.constructor.name}: area = \${this.area().toFixed(2)}\`;
  }
}

class Circle extends Shape {
  constructor(radius) { super(); this.radius = radius; }
  area() { return Math.PI * this.radius ** 2; }
}

class Rectangle extends Shape {
  constructor(w, h) { super(); this.width = w; this.height = h; }
  area() { return this.width * this.height; }
}

// Polymorphism in action — same method call, different results!
const shapes = [new Circle(5), new Rectangle(4, 6), new Circle(3)];
shapes.forEach(s => console.log(s.describe()));

// Composition over inheritance
function withLogger(obj) {
  return {
    ...obj,
    log(msg) { console.log(\`[\${obj.name}] \${msg}\`); }
  };
}

function withValidator(obj) {
  return {
    ...obj,
    validate(value) { return value != null && value !== ""; }
  };
}

const component = withValidator(withLogger({ name: "Form" }));
component.log("Initialized");
console.log("\\nValid:", component.validate("test"));`,output:`Alex: $1750.00
Circle: area = 78.54
Rectangle: area = 24.00
Circle: area = 28.27
[Form] Initialized

Valid: true`,play:{lang:`javascript`,code:`// Encapsulation with private fields (#)
class BankAccount {
  #balance;      // Private — can't be accessed from outside!
  #pin;

  constructor(owner, initialBalance, pin) {
    this.owner = owner;
    this.#balance = initialBalance;
    this.#pin = pin;
  }

  // Public interface
  deposit(amount) {
    if (amount <= 0) throw new Error("Invalid amount");
    this.#balance += amount;
    return this;  // Enable chaining
  }

  withdraw(amount, pin) {
    if (pin !== this.#pin) throw new Error("Wrong PIN! 🔒");
    if (amount > this.#balance) throw new Error("Insufficient funds");
    this.#balance -= amount;
    return this;
  }

  get balance() {  // Getter — read-only access
    return this.#balance;
  }

  toString() {
    return \`\${this.owner}: $\${this.#balance.toFixed(2)}\`;
  }
}

const account = new BankAccount("Alex", 1000, 1234);
account.deposit(500).deposit(250); // Chaining!
console.log(account.toString());   // Alex: $1750.00
// console.log(account.#balance);  // SyntaxError! Private field

// Polymorphism — same method, different behavior
class Shape {
  area() {
    throw new Error("area() must be implemented");
  }
  describe() {
    return \`\${this.constructor.name}: area = \${this.area().toFixed(2)}\`;
  }
}

class Circle extends Shape {
  constructor(radius) { super(); this.radius = radius; }
  area() { return Math.PI * this.radius ** 2; }
}

class Rectangle extends Shape {
  constructor(w, h) { super(); this.width = w; this.height = h; }
  area() { return this.width * this.height; }
}

// Polymorphism in action — same method call, different results!
const shapes = [new Circle(5), new Rectangle(4, 6), new Circle(3)];
shapes.forEach(s => console.log(s.describe()));

// Composition over inheritance
function withLogger(obj) {
  return {
    ...obj,
    log(msg) { console.log(\`[\${obj.name}] \${msg}\`); }
  };
}

function withValidator(obj) {
  return {
    ...obj,
    validate(value) { return value != null && value !== ""; }
  };
}

const component = withValidator(withLogger({ name: "Form" }));
component.log("Initialized");
console.log("\\nValid:", component.validate("test"));`},quiz:[{question:`How do you create truly private fields in modern JS?`,options:[`Using underscore prefix _`,`Using the # prefix`,`Using closures only`,`Using Object.freeze()`],answer:1,explanation:`The # prefix creates truly private class fields that cannot be accessed from outside the class — even with bracket notation!`},{question:`What does 'composition over inheritance' mean?`,options:[`Never use classes`,`Build objects by combining behaviors rather than deep inheritance chains`,`Use more constructors`,`Avoid methods`],answer:1,explanation:`Instead of creating deep class hierarchies (A extends B extends C), compose objects by mixing in behaviors — more flexible and maintainable.`},{question:`What is polymorphism?`,options:[`Multiple constructors`,`Same method name, different implementations in different classes`,`Converting types`,`Using generics`],answer:1,explanation:`Polymorphism means the same method name can behave differently depending on the object's class — like area() on Circle vs Rectangle.`}]},{id:`m19l2`,slug:`design-patterns-singleton-factory-observer`,title:`Design Patterns: Singleton, Factory, Observer`,content:`**Design patterns** are proven solutions to common problems. They're like recipes that experienced developers have figured out over decades. 📐

**Singleton** — Only ONE instance ever exists.
Use for: app config, database connections, logging services.
"There can be only one!" ⚔️

**Factory** — Creates objects without exposing creation logic.
Use for: creating different types based on input, complex object setup.
"Tell me what you want, I'll build it." 🏭

**Observer** (Pub/Sub) — Objects subscribe to events and get notified.
Use for: event systems, state management, real-time updates.
"Subscribe once, get updates forever." 📡

These three patterns appear EVERYWHERE:
- React's state management → Observer
- Module systems → Singleton
- Component factories → Factory`,code:`// === SINGLETON ===
// Only one instance ever exists
class AppConfig {
  static #instance = null;

  constructor() {
    if (AppConfig.#instance) {
      return AppConfig.#instance;
    }
    this.theme = "dark";
    this.language = "en";
    this.apiUrl = "https://api.codergallery.com";
    AppConfig.#instance = this;
  }

  static getInstance() {
    if (!AppConfig.#instance) new AppConfig();
    return AppConfig.#instance;
  }
}

const config1 = AppConfig.getInstance();
const config2 = AppConfig.getInstance();
console.log("Same instance?", config1 === config2); // true!
config1.theme = "light";
console.log("Config2 theme:", config2.theme); // "light" — same object!

// === FACTORY ===
// Creates different objects based on input
class NotificationFactory {
  static create(type, message) {
    switch (type) {
      case "success":
        return { type, message, icon: "✅", color: "green" };
      case "error":
        return { type, message, icon: "❌", color: "red" };
      case "warning":
        return { type, message, icon: "⚠️", color: "yellow" };
      default:
        return { type: "info", message, icon: "ℹ️", color: "blue" };
    }
  }
}

const notifications = [
  NotificationFactory.create("success", "Saved!"),
  NotificationFactory.create("error", "Failed to load"),
  NotificationFactory.create("warning", "Low storage"),
];
console.log("\\nNotifications:");
notifications.forEach(n => console.log(\`  \${n.icon} \${n.message}\`));

// === OBSERVER (Event Emitter) ===
class EventEmitter {
  #listeners = {};

  on(event, callback) {
    if (!this.#listeners[event]) this.#listeners[event] = [];
    this.#listeners[event].push(callback);
    return () => this.off(event, callback); // Return unsubscribe fn
  }

  off(event, callback) {
    this.#listeners[event] = this.#listeners[event]?.filter(cb => cb !== callback);
  }

  emit(event, data) {
    this.#listeners[event]?.forEach(cb => cb(data));
  }
}

// Usage — like a mini Redux!
const store = new EventEmitter();

const unsub = store.on("userLogin", (user) => {
  console.log(\`\\n🔔 Welcome back, \${user.name}!\`);
});

store.on("userLogin", (user) => {
  console.log(\`📊 Logging: \${user.name} logged in at \${new Date().toLocaleTimeString()}\`);
});

store.emit("userLogin", { name: "Alex" });

// Unsubscribe
unsub();
store.emit("userLogin", { name: "Sam" }); // First listener won't fire`,output:`Same instance? true
Config2 theme: light

Notifications:
  ✅ Saved!
  ❌ Failed to load
  ⚠️ Low storage

🔔 Welcome back, Alex!
📊 Logging: Alex logged in at 2:30:00 PM
📊 Logging: Sam logged in at 2:30:00 PM`,play:{lang:`javascript`,code:`// === SINGLETON ===
// Only one instance ever exists
class AppConfig {
  static #instance = null;

  constructor() {
    if (AppConfig.#instance) {
      return AppConfig.#instance;
    }
    this.theme = "dark";
    this.language = "en";
    this.apiUrl = "https://api.codergallery.com";
    AppConfig.#instance = this;
  }

  static getInstance() {
    if (!AppConfig.#instance) new AppConfig();
    return AppConfig.#instance;
  }
}

const config1 = AppConfig.getInstance();
const config2 = AppConfig.getInstance();
console.log("Same instance?", config1 === config2); // true!
config1.theme = "light";
console.log("Config2 theme:", config2.theme); // "light" — same object!

// === FACTORY ===
// Creates different objects based on input
class NotificationFactory {
  static create(type, message) {
    switch (type) {
      case "success":
        return { type, message, icon: "✅", color: "green" };
      case "error":
        return { type, message, icon: "❌", color: "red" };
      case "warning":
        return { type, message, icon: "⚠️", color: "yellow" };
      default:
        return { type: "info", message, icon: "ℹ️", color: "blue" };
    }
  }
}

const notifications = [
  NotificationFactory.create("success", "Saved!"),
  NotificationFactory.create("error", "Failed to load"),
  NotificationFactory.create("warning", "Low storage"),
];
console.log("\\nNotifications:");
notifications.forEach(n => console.log(\`  \${n.icon} \${n.message}\`));

// === OBSERVER (Event Emitter) ===
class EventEmitter {
  #listeners = {};

  on(event, callback) {
    if (!this.#listeners[event]) this.#listeners[event] = [];
    this.#listeners[event].push(callback);
    return () => this.off(event, callback); // Return unsubscribe fn
  }

  off(event, callback) {
    this.#listeners[event] = this.#listeners[event]?.filter(cb => cb !== callback);
  }

  emit(event, data) {
    this.#listeners[event]?.forEach(cb => cb(data));
  }
}

// Usage — like a mini Redux!
const store = new EventEmitter();

const unsub = store.on("userLogin", (user) => {
  console.log(\`\\n🔔 Welcome back, \${user.name}!\`);
});

store.on("userLogin", (user) => {
  console.log(\`📊 Logging: \${user.name} logged in at \${new Date().toLocaleTimeString()}\`);
});

store.emit("userLogin", { name: "Alex" });

// Unsubscribe
unsub();
store.emit("userLogin", { name: "Sam" }); // First listener won't fire`},quiz:[{question:`What does the Singleton pattern guarantee?`,options:[`Fast performance`,`Only one instance of a class ever exists`,`Thread safety`,`Immutability`],answer:1,explanation:`Singleton ensures a class has only ONE instance throughout the application. Every call to getInstance() returns the same object.`},{question:`When should you use the Factory pattern?`,options:[`For every object`,`When creating different types based on input/config`,`Only for arrays`,`For deletion`],answer:1,explanation:`Factory pattern is ideal when you need to create different types of objects based on some criteria, hiding the creation logic from the caller.`},{question:`What is the Observer pattern also known as?`,options:[`Singleton`,`Factory`,`Pub/Sub (Publish/Subscribe)`,`Decorator`],answer:2,explanation:`The Observer pattern is also called Pub/Sub — publishers emit events and subscribers react to them. It's the foundation of event-driven programming.`}]}]},{id:`m20`,title:`Performance Optimization`,summary:``,lessons:[{id:`m20l1`,slug:`debouncing-throttling`,title:`Debouncing & Throttling`,content:`Some events fire WAY too often — scroll, resize, input. Without control, they can destroy performance. **Debounce** and **throttle** are your rescue tools! 🚒

**Debounce** — "Wait until they STOP, then act"
Like an elevator: it waits until nobody else presses the button before closing the doors.
- Search input — wait until user stops typing
- Window resize — wait until they stop resizing
- Save draft — wait until they stop editing

**Throttle** — "Act at most once every X milliseconds"
Like a speedometer update — it refreshes at a fixed interval, not every millisecond.
- Scroll position tracking
- Mouse move tracking
- API rate limiting
- Game loop updates

**Key difference:**
- Debounce delays execution until activity STOPS
- Throttle ensures execution happens at a steady rate`,code:`// === DEBOUNCE ===
// Execute only after the user stops triggering for X ms
function debounce(fn, delay) {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), delay);
  };
}

// Example: Search input
const searchAPI = (query) => {
  console.log(\`🔍 Searching for: "\${query}"\`);
};

const debouncedSearch = debounce(searchAPI, 300);

// Simulating fast typing: only the LAST call executes
debouncedSearch("j");
debouncedSearch("ja");
debouncedSearch("jav");
debouncedSearch("java");
debouncedSearch("javascript"); // Only this one fires after 300ms!

// === THROTTLE ===
// Execute at most once every X ms
function throttle(fn, limit) {
  let lastCall = 0;
  return (...args) => {
    const now = Date.now();
    if (now - lastCall >= limit) {
      lastCall = now;
      fn(...args);
    }
  };
}

// Example: Scroll handler
const onScroll = (position) => {
  console.log(\`📜 Scroll position: \${position}px\`);
};

const throttledScroll = throttle(onScroll, 200);

// Simulating rapid scroll events
for (let i = 0; i < 10; i++) {
  throttledScroll(i * 100); // Only fires every 200ms
}

// Real-world: Debounced window resize
const handleResize = debounce(() => {
  console.log(\`\\n📐 Resized to: \${window.innerWidth}x\${window.innerHeight}\`);
}, 250);
// window.addEventListener("resize", handleResize);

// Real-world: Throttled infinite scroll
const checkInfiniteScroll = throttle(() => {
  const scrolled = window.scrollY + window.innerHeight;
  const total = document.body.scrollHeight;
  if (total - scrolled < 200) {
    console.log("📥 Loading more content...");
  }
}, 500);
// window.addEventListener("scroll", checkInfiniteScroll);

// Advanced: Debounce with leading edge (fire immediately, then wait)
function debounceLeading(fn, delay) {
  let timeoutId;
  return (...args) => {
    const callNow = !timeoutId;
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => { timeoutId = null; }, delay);
    if (callNow) fn(...args); // Fire immediately on first call
  };
}

console.log("\\n⏱️ Debounce & throttle ready!");`,output:`🔍 Searching for: "javascript"
📜 Scroll position: 0px

⏱️ Debounce & throttle ready!`,play:null,quiz:[{question:`What's the difference between debounce and throttle?`,options:[`No difference`,`Debounce waits for inactivity, throttle limits rate`,`Throttle is slower`,`Debounce is for clicks only`],answer:1,explanation:`Debounce waits until the user stops triggering (like search-as-you-type). Throttle ensures execution at a steady max rate (like scroll tracking).`},{question:`When should you use debounce?`,options:[`Scroll tracking`,`When you want to wait until user stops an action`,`Every event listener`,`For animations`],answer:1,explanation:`Debounce is ideal for actions where you want to wait until the user has finished — like search input, resize, or auto-save.`},{question:`What problem do both solve?`,options:[`Security vulnerabilities`,`Too many function calls from rapid events`,`Memory leaks`,`Type errors`],answer:1,explanation:`Both prevent performance issues from events that fire too rapidly (scroll, resize, input), reducing unnecessary function calls and DOM updates.`}]},{id:`m20l2`,slug:`code-rendering-performance`,title:`Code & Rendering Performance`,content:`Performance isn't just about speed — it's about **perceived speed**. A fast app that FEELS slow is still a bad experience. Let's optimize both! 🏎️

**JavaScript performance tips:**
- Avoid blocking the main thread
- Use \`requestAnimationFrame\` for animations
- Batch DOM updates
- Use document fragments for multiple insertions
- Lazy-load code with dynamic \`import()\`
- Use Web Workers for heavy computation

**DOM performance:**
- Minimize reflows (layout recalculations)
- Read THEN write to DOM (don't interleave!)
- Use CSS transforms for animations (GPU-accelerated)
- Virtualize long lists (only render visible items)

**Measuring performance:**
- \`performance.now()\` — high-res timer
- \`console.time()\` / \`console.timeEnd()\`
- Chrome DevTools Performance tab
- Lighthouse audits

**The 60fps rule:** For smooth animations, each frame must complete in ~16.6ms (1000ms ÷ 60fps). Anything longer causes jank! 🎬`,code:`// Measure execution time
const start = performance.now();
const bigArray = Array.from({ length: 100000 }, (_, i) => i);
const sum = bigArray.reduce((a, b) => a + b, 0);
const elapsed = (performance.now() - start).toFixed(2);
console.log(\`Sum of 100k numbers: \${sum} in \${elapsed}ms\`);

// ❌ BAD: Causes multiple reflows
function badDOMUpdate(items) {
  const list = document.querySelector("#list");
  items.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    list?.appendChild(li); // Each append triggers reflow!
  });
}

// ✅ GOOD: Use DocumentFragment (single reflow)
function goodDOMUpdate(items) {
  const fragment = document.createDocumentFragment();
  items.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    fragment.appendChild(li);
  });
  document.querySelector("#list")?.appendChild(fragment); // ONE reflow!
}

// requestAnimationFrame — smooth animations
function animate(element) {
  let position = 0;
  function step() {
    position += 2;
    if (element) element.style.transform = \`translateX(\${position}px)\`;
    if (position < 300) {
      requestAnimationFrame(step); // Syncs with browser refresh rate
    }
  }
  requestAnimationFrame(step);
}

// Lazy loading modules
async function loadHeavyModule() {
  console.log("\\n⏳ Loading heavy module...");
  // const { processData } = await import("./heavyModule.js");
  // processData();
  console.log("✅ Module loaded on demand!");
}

// Batch DOM reads and writes
function optimizedLayout() {
  // ✅ Read all first
  const heights = [];
  const elements = document.querySelectorAll(".item");
  elements.forEach(el => heights.push(el.offsetHeight));

  // ✅ Then write all
  elements.forEach((el, i) => {
    el.style.height = \`\${heights[i] * 2}px\`;
  });
  // Interleaving reads and writes causes layout thrashing! ⚠️
}

// Performance comparison
console.time("String concat");
let str = "";
for (let i = 0; i < 10000; i++) str += "a";
console.timeEnd("String concat");

console.time("Array join");
const arr = [];
for (let i = 0; i < 10000; i++) arr.push("a");
const result = arr.join("");
console.timeEnd("Array join");

console.log("\\n💡 Profile your app with Chrome DevTools → Performance tab");`,output:`Sum of 100k numbers: 4999950000 in 2.35ms

⏳ Loading heavy module...
✅ Module loaded on demand!
String concat: 3.2ms
Array join: 0.8ms

💡 Profile your app with Chrome DevTools → Performance tab`,play:null,quiz:[{question:`Why use DocumentFragment for multiple DOM insertions?`,options:[`It's newer`,`It batches insertions into a single reflow`,`It's required`,`It looks cleaner`],answer:1,explanation:`DocumentFragment exists only in memory. Adding elements to it doesn't trigger reflows. The entire fragment is added to the DOM in one operation.`},{question:`What does requestAnimationFrame do?`,options:[`Makes functions faster`,`Syncs execution with the browser's refresh rate (~60fps)`,`Runs code asynchronously`,`Creates animations automatically`],answer:1,explanation:`requestAnimationFrame tells the browser to call your function before the next repaint, ensuring smooth 60fps animations without jank.`},{question:`What is 'layout thrashing'?`,options:[`Slow CSS`,`Interleaving DOM reads and writes forcing repeated layout recalculations`,`Too many elements`,`Using inline styles`],answer:1,explanation:`Layout thrashing happens when you alternate between reading and writing DOM properties, forcing the browser to recalculate layout repeatedly — very expensive!`}]}]},{id:`m21`,title:`Security & Testing`,summary:``,lessons:[{id:`m21l1`,slug:`web-security-basics-xss-csrf-more`,title:`Web Security Basics: XSS, CSRF & More`,content:`Security isn't optional — it's a responsibility. One vulnerability can expose all your users' data. Let's learn the attacks and how to prevent them! 🛡️

**XSS (Cross-Site Scripting)** — Injecting malicious JavaScript into a page.
- **Stored XSS** — malicious script saved in database, served to all users
- **Reflected XSS** — malicious script in URL/form, reflected back
- **DOM XSS** — malicious script manipulates the DOM directly

**Prevention:**
- Never use \`innerHTML\` with user input
- Use \`textContent\` instead
- Sanitize/escape HTML entities
- Use Content Security Policy (CSP) headers

**CSRF (Cross-Site Request Forgery)** — Tricking users into making unwanted requests.

**Other threats:**
- **Clickjacking** — invisible iframe tricks
- **Open Redirects** — redirecting to malicious sites
- **SQL Injection** — (server-side, but good to know)

**Golden rule:** Never trust user input. Ever. Validate and sanitize everything! 🔒`,code:`// === XSS Prevention ===

// ❌ DANGEROUS: innerHTML with user input
function dangerousRender(userInput) {
  // document.getElementById("output").innerHTML = userInput;
  // If userInput = "<script>stealCookies()<\/script>" → XSS! 💀
  console.log("❌ NEVER do: innerHTML =", userInput);
}
dangerousRender('<img onerror="alert(1)" src="x">');

// ✅ SAFE: textContent (renders as plain text)
function safeRender(userInput) {
  // document.getElementById("output").textContent = userInput;
  console.log("✅ Safe: textContent =", userInput);
}
safeRender('<script>alert("hacked")<\/script>');
// Displays as text, doesn't execute!

// HTML Sanitization function
function sanitizeHTML(str) {
  const map = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  };
  return str.replace(/[&<>"']/g, (char) => map[char]);
}

const malicious = '<script>alert("xss")<\/script>';
console.log("\\nSanitized:", sanitizeHTML(malicious));
// &lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;

// === Input Validation ===
function validateInput(input) {
  const errors = [];

  // Check for script tags
  if (/<script/i.test(input)) errors.push("Script tags not allowed");

  // Check for event handlers
  if (/on\\w+=/i.test(input)) errors.push("Event handlers not allowed");

  // Check length
  if (input.length > 500) errors.push("Input too long");

  return { valid: errors.length === 0, errors };
}

console.log("\\nValidation:", validateInput('<img onerror="hack()">'));
console.log("Validation:", validateInput("Hello, I am Alex!"));

// === Secure Practices ===
// 1. Use HTTPOnly cookies (can't be accessed by JS)
// 2. Use HTTPS always
// 3. Validate on BOTH client AND server
// 4. Use Content Security Policy headers
// 5. Never store sensitive data in localStorage

// CSP Header example (set by server):
// Content-Security-Policy: default-src 'self'; script-src 'self'

console.log("\\n🛡️ Security checklist:");
console.log("  ✅ Sanitize all user input");
console.log("  ✅ Use textContent over innerHTML");
console.log("  ✅ Validate on client AND server");
console.log("  ✅ Use HTTPS");
console.log("  ✅ Set CSP headers");`,output:`❌ NEVER do: innerHTML = <img onerror="alert(1)" src="x">
✅ Safe: textContent = <script>alert("hacked")<\/script>

Sanitized: &lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;

Validation: { valid: false, errors: ["Event handlers not allowed"] }
Validation: { valid: true, errors: [] }

🛡️ Security checklist:
  ✅ Sanitize all user input
  ✅ Use textContent over innerHTML
  ✅ Validate on client AND server
  ✅ Use HTTPS
  ✅ Set CSP headers`,play:null,quiz:[{question:`What is XSS?`,options:[`A CSS framework`,`Injecting malicious scripts into a web page`,`A database attack`,`A server error`],answer:1,explanation:`Cross-Site Scripting (XSS) is when an attacker injects malicious JavaScript into a page, which then runs in other users' browsers.`},{question:`How do you prevent XSS when displaying user input?`,options:[`Use innerHTML`,`Use textContent (not innerHTML)`,`Use eval()`,`Use document.write()`],answer:1,explanation:`textContent renders user input as plain text, not HTML. This prevents any embedded scripts or HTML from being executed.`},{question:`Should you validate input only on the client side?`,options:[`Yes, it's enough`,`No, validate on BOTH client and server`,`Only server-side`,`Validation isn't necessary`],answer:1,explanation:`Always validate on BOTH sides. Client-side validation can be bypassed. Server-side validation is the real security gate.`}]},{id:`m21l2`,slug:`testing-basics-unit-testing`,title:`Testing Basics: Unit Testing`,content:`**Testing** is writing code to check that your other code works correctly. It's like a safety net — it catches bugs before your users do! 🧪

**Types of tests:**
- **Unit tests** — test individual functions/components in isolation
- **Integration tests** — test multiple parts working together
- **End-to-end (E2E)** — test the full user flow in a browser

**Unit testing principles:**
- Test ONE thing per test
- Tests should be independent (order doesn't matter)
- Use descriptive test names: "should return X when given Y"
- Follow **AAA pattern**: Arrange, Act, Assert

**Popular JS testing tools:**
- **Vitest** — fast, Vite-native (what we use here!)
- **Jest** — most popular, by Facebook
- **Mocha** — flexible, been around forever

**What to test:**
- Pure functions (easiest!)
- Edge cases (empty inputs, nulls, huge numbers)
- Error handling
- Business logic`,code:`// === Writing Tests (Vitest/Jest syntax) ===

// The function we're testing
function calculateDiscount(price, type) {
  if (price < 0) throw new Error("Price cannot be negative");
  if (type === "VIP") return price * 0.8;     // 20% off
  if (type === "Member") return price * 0.9;  // 10% off
  if (type === "Student") return price * 0.85; // 15% off
  return price; // No discount
}

// Tests! (describe → group, it/test → individual test)
// describe("calculateDiscount", () => {
//
//   it("should apply 20% discount for VIP", () => {
//     expect(calculateDiscount(100, "VIP")).toBe(80);
//   });
//
//   it("should apply 10% discount for Member", () => {
//     expect(calculateDiscount(100, "Member")).toBe(90);
//   });
//
//   it("should return full price for unknown type", () => {
//     expect(calculateDiscount(100, "Unknown")).toBe(100);
//   });
//
//   it("should throw for negative prices", () => {
//     expect(() => calculateDiscount(-10, "VIP")).toThrow();
//   });
//
//   it("should handle zero price", () => {
//     expect(calculateDiscount(0, "VIP")).toBe(0);
//   });
// });

// Let's run these manually to demonstrate!
console.log("=== Manual Test Suite ===\\n");

function assertEqual(actual, expected, testName) {
  const passed = actual === expected;
  console.log(\`\${passed ? "✅" : "❌"} \${testName}\`);
  if (!passed) console.log(\`   Expected: \${expected}, Got: \${actual}\`);
  return passed;
}

function assertThrows(fn, testName) {
  try {
    fn();
    console.log(\`❌ \${testName} (no error thrown)\`);
    return false;
  } catch {
    console.log(\`✅ \${testName}\`);
    return true;
  }
}

// Run tests
let passed = 0;
let total = 0;

total++; if (assertEqual(calculateDiscount(100, "VIP"), 80, "VIP gets 20% off")) passed++;
total++; if (assertEqual(calculateDiscount(100, "Member"), 90, "Member gets 10% off")) passed++;
total++; if (assertEqual(calculateDiscount(100, "Student"), 85, "Student gets 15% off")) passed++;
total++; if (assertEqual(calculateDiscount(100, "Guest"), 100, "Guest gets no discount")) passed++;
total++; if (assertEqual(calculateDiscount(0, "VIP"), 0, "Zero price stays zero")) passed++;
total++; if (assertThrows(() => calculateDiscount(-10, "VIP"), "Negative price throws error")) passed++;

console.log(\`\\n📊 Results: \${passed}/\${total} tests passed\`);
console.log(passed === total ? "🎉 All tests pass!" : "⚠️ Some tests failed!");

// Testing best practices
console.log("\\n💡 Testing tips:");
console.log("  • Test behavior, not implementation");
console.log("  • Write tests BEFORE fixing bugs");
console.log("  • Keep tests fast and independent");
console.log("  • Aim for 80%+ code coverage");`,output:`=== Manual Test Suite ===

✅ VIP gets 20% off
✅ Member gets 10% off
✅ Student gets 15% off
✅ Guest gets no discount
✅ Zero price stays zero
✅ Negative price throws error

📊 Results: 6/6 tests passed
🎉 All tests pass!

💡 Testing tips:
  • Test behavior, not implementation
  • Write tests BEFORE fixing bugs
  • Keep tests fast and independent
  • Aim for 80%+ code coverage`,play:{lang:`javascript`,code:`// === Writing Tests (Vitest/Jest syntax) ===

// The function we're testing
function calculateDiscount(price, type) {
  if (price < 0) throw new Error("Price cannot be negative");
  if (type === "VIP") return price * 0.8;     // 20% off
  if (type === "Member") return price * 0.9;  // 10% off
  if (type === "Student") return price * 0.85; // 15% off
  return price; // No discount
}

// Tests! (describe → group, it/test → individual test)
// describe("calculateDiscount", () => {
//
//   it("should apply 20% discount for VIP", () => {
//     expect(calculateDiscount(100, "VIP")).toBe(80);
//   });
//
//   it("should apply 10% discount for Member", () => {
//     expect(calculateDiscount(100, "Member")).toBe(90);
//   });
//
//   it("should return full price for unknown type", () => {
//     expect(calculateDiscount(100, "Unknown")).toBe(100);
//   });
//
//   it("should throw for negative prices", () => {
//     expect(() => calculateDiscount(-10, "VIP")).toThrow();
//   });
//
//   it("should handle zero price", () => {
//     expect(calculateDiscount(0, "VIP")).toBe(0);
//   });
// });

// Let's run these manually to demonstrate!
console.log("=== Manual Test Suite ===\\n");

function assertEqual(actual, expected, testName) {
  const passed = actual === expected;
  console.log(\`\${passed ? "✅" : "❌"} \${testName}\`);
  if (!passed) console.log(\`   Expected: \${expected}, Got: \${actual}\`);
  return passed;
}

function assertThrows(fn, testName) {
  try {
    fn();
    console.log(\`❌ \${testName} (no error thrown)\`);
    return false;
  } catch {
    console.log(\`✅ \${testName}\`);
    return true;
  }
}

// Run tests
let passed = 0;
let total = 0;

total++; if (assertEqual(calculateDiscount(100, "VIP"), 80, "VIP gets 20% off")) passed++;
total++; if (assertEqual(calculateDiscount(100, "Member"), 90, "Member gets 10% off")) passed++;
total++; if (assertEqual(calculateDiscount(100, "Student"), 85, "Student gets 15% off")) passed++;
total++; if (assertEqual(calculateDiscount(100, "Guest"), 100, "Guest gets no discount")) passed++;
total++; if (assertEqual(calculateDiscount(0, "VIP"), 0, "Zero price stays zero")) passed++;
total++; if (assertThrows(() => calculateDiscount(-10, "VIP"), "Negative price throws error")) passed++;

console.log(\`\\n📊 Results: \${passed}/\${total} tests passed\`);
console.log(passed === total ? "🎉 All tests pass!" : "⚠️ Some tests failed!");

// Testing best practices
console.log("\\n💡 Testing tips:");
console.log("  • Test behavior, not implementation");
console.log("  • Write tests BEFORE fixing bugs");
console.log("  • Keep tests fast and independent");
console.log("  • Aim for 80%+ code coverage");`},quiz:[{question:`What is a unit test?`,options:[`Testing the entire app`,`Testing individual functions in isolation`,`Testing the UI`,`Testing the server`],answer:1,explanation:`Unit tests verify that individual functions or components work correctly in isolation — one piece at a time.`},{question:`What does AAA stand for in testing?`,options:[`Assign, Apply, Assert`,`Arrange, Act, Assert`,`Ask, Answer, Analyze`,`Add, Access, Approve`],answer:1,explanation:`Arrange (set up), Act (execute), Assert (verify). This pattern makes tests clear and consistent.`},{question:`What should you test first?`,options:[`UI colors`,`Pure functions and business logic`,`CSS animations`,`Variable names`],answer:1,explanation:`Start with pure functions and business logic — they're the easiest to test and most critical for correctness.`}]}]},{id:`m22`,title:`Build Tools & Ecosystem`,summary:``,lessons:[{id:`m22l1`,slug:`npm-the-package-manager`,title:`npm: The Package Manager`,content:`**npm** (Node Package Manager) is the world's largest software registry. It's how you install libraries, share code, and manage project dependencies. 📦

**Key concepts:**
- **package.json** — your project's manifest (name, version, dependencies)
- **node_modules/** — where installed packages live (DON'T commit this!)
- **package-lock.json** — exact versions for reproducible builds

**Essential commands:**
- \`npm init\` — create a new project
- \`npm install <package>\` — add a dependency
- \`npm install -D <package>\` — add a dev dependency
- \`npm run <script>\` — run a script from package.json
- \`npm update\` — update packages
- \`npx <command>\` — run a package without installing

**dependencies vs devDependencies:**
- **dependencies** — needed in production (React, Axios)
- **devDependencies** — only for development (ESLint, Vitest, TypeScript)

**Alternatives:** Yarn, pnpm, Bun — all work with the npm registry but offer different features.`,code:`// package.json — the heart of every JS project
const packageJson = {
  "name": "my-awesome-app",
  "version": "1.0.0",
  "description": "Built with CoderGallery knowledge! 🚀",
  "main": "index.js",
  "scripts": {
    "start": "node index.js",
    "dev": "vite",                    // Start dev server
    "build": "vite build",            // Production build
    "test": "vitest",                 // Run tests
    "lint": "eslint src/",            // Check code quality
    "preview": "vite preview"         // Preview production build
  },
  "dependencies": {
    "react": "^18.2.0",              // ^ = compatible updates
    "react-dom": "^18.2.0",
    "axios": "^1.6.0"
  },
  "devDependencies": {
    "vite": "^5.0.0",
    "vitest": "^1.0.0",
    "eslint": "^8.0.0",
    "typescript": "^5.0.0"
  }
};

console.log("📦 Project:", packageJson.name);
console.log("📋 Scripts available:");
Object.entries(packageJson.scripts).forEach(([name, cmd]) => {
  console.log(\`  npm run \${name} → \${cmd}\`);
});

// Semantic versioning: MAJOR.MINOR.PATCH
// ^1.2.3 → allows 1.x.x (minor + patch updates)
// ~1.2.3 → allows 1.2.x (patch updates only)
// 1.2.3  → exact version (no updates)

console.log("\\n🔢 Version ranges:");
console.log("  ^1.2.3 = >=1.2.3, <2.0.0 (safe updates)");
console.log("  ~1.2.3 = >=1.2.3, <1.3.0 (patch only)");
console.log("  1.2.3  = exactly 1.2.3 (locked)");

// Common npm commands
console.log("\\n🛠️ Essential commands:");
console.log("  npm init -y              Create project");
console.log("  npm install react        Add dependency");
console.log("  npm install -D vitest    Add dev dependency");
console.log("  npm run dev              Run dev script");
console.log("  npx create-vite my-app   Run without installing");
console.log("  npm audit                Check for vulnerabilities");`,output:`📦 Project: my-awesome-app
📋 Scripts available:
  npm run start → node index.js
  npm run dev → vite
  npm run build → vite build
  npm run test → vitest
  npm run lint → eslint src/
  npm run preview → vite preview

🔢 Version ranges:
  ^1.2.3 = >=1.2.3, <2.0.0 (safe updates)
  ~1.2.3 = >=1.2.3, <1.3.0 (patch only)
  1.2.3  = exactly 1.2.3 (locked)

🛠️ Essential commands:
  npm init -y              Create project
  npm install react        Add dependency
  npm install -D vitest    Add dev dependency
  npm run dev              Run dev script
  npx create-vite my-app   Run without installing
  npm audit                Check for vulnerabilities`,play:{lang:`javascript`,code:`// package.json — the heart of every JS project
const packageJson = {
  "name": "my-awesome-app",
  "version": "1.0.0",
  "description": "Built with CoderGallery knowledge! 🚀",
  "main": "index.js",
  "scripts": {
    "start": "node index.js",
    "dev": "vite",                    // Start dev server
    "build": "vite build",            // Production build
    "test": "vitest",                 // Run tests
    "lint": "eslint src/",            // Check code quality
    "preview": "vite preview"         // Preview production build
  },
  "dependencies": {
    "react": "^18.2.0",              // ^ = compatible updates
    "react-dom": "^18.2.0",
    "axios": "^1.6.0"
  },
  "devDependencies": {
    "vite": "^5.0.0",
    "vitest": "^1.0.0",
    "eslint": "^8.0.0",
    "typescript": "^5.0.0"
  }
};

console.log("📦 Project:", packageJson.name);
console.log("📋 Scripts available:");
Object.entries(packageJson.scripts).forEach(([name, cmd]) => {
  console.log(\`  npm run \${name} → \${cmd}\`);
});

// Semantic versioning: MAJOR.MINOR.PATCH
// ^1.2.3 → allows 1.x.x (minor + patch updates)
// ~1.2.3 → allows 1.2.x (patch updates only)
// 1.2.3  → exact version (no updates)

console.log("\\n🔢 Version ranges:");
console.log("  ^1.2.3 = >=1.2.3, <2.0.0 (safe updates)");
console.log("  ~1.2.3 = >=1.2.3, <1.3.0 (patch only)");
console.log("  1.2.3  = exactly 1.2.3 (locked)");

// Common npm commands
console.log("\\n🛠️ Essential commands:");
console.log("  npm init -y              Create project");
console.log("  npm install react        Add dependency");
console.log("  npm install -D vitest    Add dev dependency");
console.log("  npm run dev              Run dev script");
console.log("  npx create-vite my-app   Run without installing");
console.log("  npm audit                Check for vulnerabilities");`},quiz:[{question:`What file defines your project's dependencies?`,options:[`index.js`,`package.json`,`node_modules`,`.gitignore`],answer:1,explanation:`package.json is the project manifest — it lists dependencies, scripts, metadata, and configuration for your project.`},{question:`Should you commit node_modules to git?`,options:[`Yes, always`,`No, add it to .gitignore`,`Only for production`,`Only if small`],answer:1,explanation:`Never commit node_modules! It's huge and reproducible. Add it to .gitignore. package-lock.json ensures everyone gets the same versions.`},{question:`What does the ^ in ^1.2.3 mean?`,options:[`Exact version`,`Allow minor and patch updates`,`Allow only major updates`,`Latest version`],answer:1,explanation:`^1.2.3 means 'compatible with 1.2.3' — allows updates to 1.x.x but not 2.0.0. This is the default range npm uses.`}]},{id:`m22l2`,slug:`bundlers-vite-webpack-the-build-pipeline`,title:`Bundlers: Vite, Webpack & the Build Pipeline`,content:`**Bundlers** take your many source files and combine them into optimized bundles for the browser. They're the factory that turns raw code into a polished product! 🏭

**Why bundlers?**
- Browsers can't natively import from node_modules
- Multiple files → fewer HTTP requests
- Transform modern JS/TS → browser-compatible code
- Optimize: minify, tree-shake, code-split

**Popular bundlers:**
- 🟡 **Vite** — lightning fast, uses native ES modules in dev (what we use!)
- 📦 **Webpack** — the veteran, highly configurable
- 🔷 **Rollup** — great for libraries
- ⚡ **esbuild** — written in Go, insanely fast
- 🧊 **Turbopack** — Rust-based, by Vercel

**What a build pipeline does:**
1. **Transpile** — TypeScript/JSX → JavaScript
2. **Bundle** — combine files into chunks
3. **Tree-shake** — remove unused code
4. **Minify** — shrink code size
5. **Code-split** — lazy-load parts of the app
6. **Asset optimize** — compress images, fonts

**Vite vs Webpack:**
- Vite: instant dev server, ES modules, simpler config
- Webpack: more plugins, battle-tested, steeper learning curve`,code:`// === Vite Config (vite.config.js) ===
// Vite uses native ES modules in development = FAST! ⚡

// import { defineConfig } from 'vite';
// import react from '@vitejs/plugin-react';
//
// export default defineConfig({
//   plugins: [react()],
//   build: {
//     outDir: 'dist',
//     minify: 'terser',
//     sourcemap: true,
//   },
//   server: {
//     port: 3000,
//     open: true,
//   }
// });

// === What bundlers do ===
console.log("🏭 Build Pipeline Steps:\\n");

// 1. Transpile: Modern JS → Compatible JS
console.log("1️⃣ TRANSPILE");
console.log("   Input:  const x = arr?.map(a => a ** 2)");
console.log('   Output: var x = arr && arr.map(function(a) { return Math.pow(a, 2); })');

// 2. Bundle: Many files → Few files
console.log("\\n2️⃣ BUNDLE");
console.log("   Input:  50 source files");
console.log("   Output: 3 optimized chunks (main, vendor, lazy)");

// 3. Tree-shake: Remove unused exports
console.log("\\n3️⃣ TREE-SHAKE");
const mathUtils = {
  add: "(a, b) => a + b",
  subtract: "(a, b) => a - b",
  multiply: "(a, b) => a * b",
  divide: "(a, b) => a / b",
};
console.log("   Library exports:", Object.keys(mathUtils).join(", "));
console.log("   You import: add only");
console.log("   Bundle includes: add only! Others removed 🌳");

// 4. Minify: Shrink code
console.log("\\n4️⃣ MINIFY");
const original = 'function calculateTotal(price, tax) {\\n  return price + (price * tax);\\n}';
const minified = 'function c(p,t){return p+p*t}';
console.log("   Before:", original.length, "chars");
console.log("   After:", minified.length, "chars");
console.log(\`   Saved: \${((1 - minified.length / original.length) * 100).toFixed(0)}%\`);

// 5. Code splitting
console.log("\\n5️⃣ CODE-SPLIT");
console.log("   /home → loads main.js (50KB)");
console.log("   /dashboard → lazy loads dashboard.js (30KB)");
console.log("   /settings → lazy loads settings.js (20KB)");
console.log("   User only downloads what they need! 📦");

// Build output summary
console.log("\\n📊 Typical build output:");
console.log("  dist/index.html        0.5 KB");
console.log("  dist/assets/main.js    45.2 KB (gzip: 14.1 KB)");
console.log("  dist/assets/vendor.js  120.8 KB (gzip: 38.5 KB)");
console.log("  dist/assets/style.css  8.3 KB (gzip: 2.1 KB)");
console.log("  ────────────────────────────────────");
console.log("  Total: 174.8 KB (gzip: 55.2 KB) ✅");`,output:`🏭 Build Pipeline Steps:

1️⃣ TRANSPILE
   Input:  const x = arr?.map(a => a ** 2)
   Output: var x = arr && arr.map(function(a) { return Math.pow(a, 2); })

2️⃣ BUNDLE
   Input:  50 source files
   Output: 3 optimized chunks (main, vendor, lazy)

3️⃣ TREE-SHAKE
   Library exports: add, subtract, multiply, divide
   You import: add only
   Bundle includes: add only! Others removed 🌳

4️⃣ MINIFY
   Before: 62 chars
   After: 29 chars
   Saved: 53%

5️⃣ CODE-SPLIT
   /home → loads main.js (50KB)
   /dashboard → lazy loads dashboard.js (30KB)
   /settings → lazy loads settings.js (20KB)
   User only downloads what they need! 📦

📊 Typical build output:
  dist/index.html        0.5 KB
  dist/assets/main.js    45.2 KB (gzip: 14.1 KB)
  dist/assets/vendor.js  120.8 KB (gzip: 38.5 KB)
  dist/assets/style.css  8.3 KB (gzip: 2.1 KB)
  ────────────────────────────────────
  Total: 174.8 KB (gzip: 55.2 KB) ✅`,play:{lang:`javascript`,code:`// === Vite Config (vite.config.js) ===
// Vite uses native ES modules in development = FAST! ⚡

// import { defineConfig } from 'vite';
// import react from '@vitejs/plugin-react';
//
// export default defineConfig({
//   plugins: [react()],
//   build: {
//     outDir: 'dist',
//     minify: 'terser',
//     sourcemap: true,
//   },
//   server: {
//     port: 3000,
//     open: true,
//   }
// });

// === What bundlers do ===
console.log("🏭 Build Pipeline Steps:\\n");

// 1. Transpile: Modern JS → Compatible JS
console.log("1️⃣ TRANSPILE");
console.log("   Input:  const x = arr?.map(a => a ** 2)");
console.log('   Output: var x = arr && arr.map(function(a) { return Math.pow(a, 2); })');

// 2. Bundle: Many files → Few files
console.log("\\n2️⃣ BUNDLE");
console.log("   Input:  50 source files");
console.log("   Output: 3 optimized chunks (main, vendor, lazy)");

// 3. Tree-shake: Remove unused exports
console.log("\\n3️⃣ TREE-SHAKE");
const mathUtils = {
  add: "(a, b) => a + b",
  subtract: "(a, b) => a - b",
  multiply: "(a, b) => a * b",
  divide: "(a, b) => a / b",
};
console.log("   Library exports:", Object.keys(mathUtils).join(", "));
console.log("   You import: add only");
console.log("   Bundle includes: add only! Others removed 🌳");

// 4. Minify: Shrink code
console.log("\\n4️⃣ MINIFY");
const original = 'function calculateTotal(price, tax) {\\n  return price + (price * tax);\\n}';
const minified = 'function c(p,t){return p+p*t}';
console.log("   Before:", original.length, "chars");
console.log("   After:", minified.length, "chars");
console.log(\`   Saved: \${((1 - minified.length / original.length) * 100).toFixed(0)}%\`);

// 5. Code splitting
console.log("\\n5️⃣ CODE-SPLIT");
console.log("   /home → loads main.js (50KB)");
console.log("   /dashboard → lazy loads dashboard.js (30KB)");
console.log("   /settings → lazy loads settings.js (20KB)");
console.log("   User only downloads what they need! 📦");

// Build output summary
console.log("\\n📊 Typical build output:");
console.log("  dist/index.html        0.5 KB");
console.log("  dist/assets/main.js    45.2 KB (gzip: 14.1 KB)");
console.log("  dist/assets/vendor.js  120.8 KB (gzip: 38.5 KB)");
console.log("  dist/assets/style.css  8.3 KB (gzip: 2.1 KB)");
console.log("  ────────────────────────────────────");
console.log("  Total: 174.8 KB (gzip: 55.2 KB) ✅");`},quiz:[{question:`What does tree-shaking do?`,options:[`Organizes files into folders`,`Removes unused code from the bundle`,`Sorts imports alphabetically`,`Adds polyfills`],answer:1,explanation:`Tree-shaking analyzes which exports are actually imported and removes unused code from the final bundle — reducing file size.`},{question:`Why is Vite faster than Webpack in development?`,options:[`It's written in Rust`,`It uses native ES modules and only transforms on demand`,`It skips type checking`,`It doesn't bundle`],answer:1,explanation:`Vite serves files as native ES modules in dev mode — the browser imports them directly. It only transforms files when they're requested, not everything upfront.`},{question:`What is code splitting?`,options:[`Breaking code into smaller files for version control`,`Loading different parts of the app on demand`,`Splitting JS and CSS`,`Minifying code`],answer:1,explanation:`Code splitting divides your app into chunks that are loaded on demand. Users only download the code for the pages they visit — faster initial load!`}]}]}],s={slug:e,title:t,tagline:n,description:r,lang:`js`,color:a,modules:o};export{a as color,s as default,r as description,i as lang,o as modules,e as slug,n as tagline,t as title};