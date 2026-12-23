# Async/Await

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/async-await

`async/await` is **syntactic sugar** on top of Promises. It makes asynchronous code look and behave like synchronous code. Game changer! 🎮

**`async`** — marks a function as asynchronous (it always returns a Promise)
**`await`** — pauses execution until a Promise resolves

**Think of it like:**
Instead of saying "when the food arrives, THEN eat it" (Promises)
You say "WAIT for the food, then eat it" (async/await)

Same result, much cleaner syntax!

**Rules:**
- `await` can ONLY be used inside `async` functions
- Use `try/catch` for error handling (replaces .catch())
- Multiple awaits run sequentially; use `Promise.all()` for parallel

This is the **standard** way to handle async code in modern JavaScript.

## Example

```js
// Simulate API calls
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
  
  console.log("\n📊 Dashboard loaded:");
  console.log("  User:", user.name);
  console.log("  Posts:", posts.length);
  console.log("  Notifications:", notifications.length);
}

loadDashboard();
```

Output:

```
⏳ Loading...
User: Alex
Posts: ["Learning Async/Await", "JavaScript is Fun"]
✅ All data loaded!
🏁 Done loading

📊 Dashboard loaded:
  User: Alex
  Posts: 2
  Notifications: 1
```
