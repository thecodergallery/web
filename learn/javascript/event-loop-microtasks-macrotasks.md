# Event Loop, Microtasks & Macrotasks

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/event-loop-microtasks-macrotasks

The **event loop** is the conductor of JavaScript's orchestra. It decides what runs when — and understanding it separates beginners from pros. 🎼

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
- Interview favorite — expect questions about execution order! 🎯

## Example

```js
// The classic interview question — what's the order?
console.log("1. Synchronous — I run first! 🏃");

setTimeout(() => {
  console.log("4. Macrotask (setTimeout) — I run last! 🐢");
}, 0);

Promise.resolve().then(() => {
  console.log("3. Microtask (Promise) — I run before setTimeout! ⚡");
});

console.log("2. Synchronous — I run second! 🏃");

// More complex example
console.log("\n--- Complex Order ---");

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
  console.log("\nProcessing items...");
  for (let i = 0; i < 3; i++) {
    // Give the browser a chance to render between iterations
    await new Promise(resolve => setTimeout(resolve, 0));
    console.log(`  Batch ${i + 1} processed`);
  }
  console.log("All batches done! ✅");
}
heavyWork();
```

Output:

```
1. Synchronous — I run first! 🏃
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
All batches done! ✅
```
