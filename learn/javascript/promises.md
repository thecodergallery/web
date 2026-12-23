# Promises

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/promises

Promises are JavaScript's way of handling **future values** — a placeholder for data that doesn't exist yet. 🤝

**A Promise is in one of three states:**
1. ⏳ **Pending** — still working on it
2. ✅ **Fulfilled** — done successfully (resolved)
3. ❌ **Rejected** — something went wrong

**Real-life analogy:**
Ordering food online:
1. You place an order (Promise created — pending)
2. Either: food arrives (fulfilled ✅) or the restaurant cancels (rejected ❌)
3. You react accordingly (.then or .catch)

**Chain `.then()`** for sequential async operations.
**Use `.catch()`** for error handling.
**Use `.finally()`** for cleanup (runs regardless of outcome).

**Promise.all()** — wait for ALL promises
**Promise.race()** — wait for the FIRST one

## Example

```js
// Creating a Promise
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
    console.log("\nAll resolved:", results);
  });

// Promise.race — first one wins!
const fast = new Promise(resolve => setTimeout(() => resolve("🐇 Fast!"), 100));
const slow = new Promise(resolve => setTimeout(() => resolve("🐢 Slow..."), 2000));

Promise.race([fast, slow])
  .then(winner => console.log("Winner:", winner));
```

Output:

```
✅ User found: Alex
📧 Email: alex@cg.com
🏁 Request complete (success or fail)

All resolved: ["Data 1", "Data 2", "Data 3"]
Winner: 🐇 Fast!
```
