# Memory Management & Garbage Collection

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/memory-management-garbage-collection

JavaScript automatically manages memory for you — but understanding HOW helps you write leak-free, performant code. 🧹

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
- Use WeakMap/WeakSet for caches

## Example

```js
// Memory allocation happens automatically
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
  console.log(`\nMemory used: ${mb(performance.memory.usedJSHeapSize)}MB`);
  console.log(`Memory limit: ${mb(performance.memory.jsHeapSizeLimit)}MB`);
}

console.log("\n💡 Tip: Use Chrome DevTools → Memory tab to find leaks!");
```

Output:

```
Cache has obj: true

Memory used: 12.3MB
Memory limit: 4096.0MB

💡 Tip: Use Chrome DevTools → Memory tab to find leaks!
```
