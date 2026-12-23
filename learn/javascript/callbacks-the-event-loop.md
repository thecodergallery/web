# Callbacks & The Event Loop

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/callbacks-the-event-loop

JavaScript is **single-threaded** but handles async operations through the **event loop**. Understanding this is key to mastering JS! 🔄

**The problem:** Some operations take time (network requests, file reading, timers). If JS waited for each one, your page would freeze!

**The solution:** The event loop + callback queue:
1. JS runs synchronous code first
2. Async operations go to the browser's Web APIs
3. When done, callbacks go to the queue
4. Event loop moves callbacks to the call stack when it's empty

**Common async patterns:**
- `setTimeout()` — run after delay
- `setInterval()` — run repeatedly
- Event listeners
- Network requests

**The callback pyramid of doom:** Deeply nested callbacks become unreadable. That's why we got Promises and async/await!

## Example

```js
// Synchronous — runs in order
console.log("1. Start");
console.log("2. Middle");
console.log("3. End");

// Asynchronous — setTimeout goes to the event loop
console.log("\n--- Async demo ---");
console.log("A. First (sync)");

setTimeout(() => {
  console.log("B. This runs LAST (after 0ms delay!)");
}, 0);

console.log("C. Second (sync)");
// Output: A, C, B — even with 0ms delay!

// setTimeout — delayed execution
setTimeout(() => {
  console.log("\n⏰ This runs after 2 seconds");
}, 2000);

// setInterval — repeated execution
let counter = 0;
const timer = setInterval(() => {
  counter++;
  console.log(`Tick ${counter}`);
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

console.log("Sync code finished, async still running...");
```

Output:

```
1. Start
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
⏰ This runs after 2 seconds
```
