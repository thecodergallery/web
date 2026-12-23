# How JavaScript Works in the Browser

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/how-javascript-works-in-the-browser

Every browser has a **JavaScript engine** built in — it's like a little translator that reads your code and makes the computer do stuff.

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

**Fun fact:** JavaScript has NOTHING to do with Java. It was named "JavaScript" as a marketing move because Java was trendy in 1995. It's like naming your dog "Cat" to get attention. 🐕

## Example

```js
// JavaScript runs top-to-bottom, line by line
console.log("Step 1: I run first");
console.log("Step 2: I run second");
console.log("Step 3: I run third");

// The browser reads and executes each line in order
// Like reading a recipe — step by step!

// You can see this in action:
console.log("Loading...");
console.log("Processing...");
console.log("Done! ✅");
```

Output:

```
Step 1: I run first
Step 2: I run second
Step 3: I run third
Loading...
Processing...
Done! ✅
```
