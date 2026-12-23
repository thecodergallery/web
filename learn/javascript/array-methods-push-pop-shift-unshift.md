# Array Methods: push, pop, shift, unshift

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/array-methods-push-pop-shift-unshift

These four methods add and remove elements from the **ends** of an array. Think of an array as a line of people: 🧑‍🤝‍🧑

**End of the array (right side):**
- `push()` — Add to the end (like someone joining the back of the line)
- `pop()` — Remove from the end (last person leaves)

**Beginning of the array (left side):**
- `unshift()` — Add to the beginning (someone cuts to the front!)
- `shift()` — Remove from the beginning (first person is served)

**Memory trick:**
- "push" and "pop" are like a stack of plates 🍽️
- "shift" moves everything left, "unshift" adds to front

**Performance note:** push/pop are fast (O(1)). shift/unshift are slower (O(n)) because all other elements need to be re-indexed.

**All four return a value:**
- push/unshift → return the new length
- pop/shift → return the removed element

## Example

```js
const queue = ["Alice", "Bob", "Charlie"];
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
console.log("\nFinal queue:", queue);

// Real-world: Browser history 📜
const history = [];
history.push("google.com");
history.push("github.com");
history.push("codergallery.com");
console.log("\nBrowsing history:", history);

// Go back (pop the last page)
const lastPage = history.pop();
console.log("Went back from:", lastPage);
console.log("Current history:", history);
```

Output:

```
Start: ["Alice", "Bob", "Charlie"]
After push: ["Alice", "Bob", "Charlie", "Diana"]
Popped: Diana
After pop: ["Alice", "Bob", "Charlie"]
After unshift: ["Eve", "Alice", "Bob", "Charlie"]
Shifted: Eve
After shift: ["Alice", "Bob", "Charlie"]

Final queue: ["Alice", "Bob", "Charlie", "Frank", "Grace"]

Browsing history: ["google.com", "github.com", "codergallery.com"]
Went back from: codergallery.com
Current history: ["google.com", "github.com"]
```
