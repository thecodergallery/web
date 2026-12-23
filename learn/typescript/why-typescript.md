# Why TypeScript?

A free TypeScript lesson from CoderGallery: https://codergallery.com/learn/typescript/why-typescript

**TypeScript** is JavaScript with **types**. It's a superset — every valid JS file is valid TS — and it compiles back to plain JS.

**Why it's everywhere:**
- 🛡️ Catches bugs **before** you run the code
- 📖 Self-documenting code (your IDE knows the shapes)
- 🚀 Better autocomplete and refactoring
- 🤝 Required at most modern engineering teams

Created by Microsoft (Anders Hejlsberg, also creator of C#) in 2012. Today: React, Vue, Angular, Node — all work great with TS.

## Example

```ts
// JS — silent bug
function add(a, b) { return a + b; }
add("3", 5); // "35" 😱

// TS — caught at compile time
function addTS(a: number, b: number): number {
  return a + b;
}
addTS("3", 5); // ❌ Error: string not assignable to number
```

Output:

```
TypeScript flags the bug before the code runs
```
