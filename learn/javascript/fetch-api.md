# Fetch API

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/fetch-api

The **Fetch API** is the modern way to make HTTP requests in JavaScript. It replaced the old `XMLHttpRequest` and returns Promises! 🌐

**Basic usage:**
`const response = await fetch(url);`
`const data = await response.json();`

**Important:** fetch() returns a Response object, NOT the data directly. You need to call `.json()`, `.text()`, or `.blob()` to extract the data.

**HTTP methods:**
- `GET` — retrieve data (default)
- `POST` — send new data
- `PUT` / `PATCH` — update data
- `DELETE` — remove data

**Gotcha:** fetch() only rejects on NETWORK errors (no internet). A 404 or 500 response is still "successful" to fetch — check `response.ok`!

## Example

```js
// GET request — fetch data
async function getUsers() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    
    // Always check if the response is OK
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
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
  
  const response = await fetch(`${baseURL}${endpoint}`, config);
  if (!response.ok) throw new Error(`API Error: ${response.status}`);
  return response.json();
}

// Usage
async function demo() {
  const posts = await api("/posts?_limit=2");
  console.log("\nPosts:", posts.map(p => p.title));
  
  const newPost = await api("/posts", {
    method: "POST",
    body: { title: "Hello from wrapper!" }
  });
  console.log("New post ID:", newPost.id);
}

getUsers();
createPost();
demo();
```

Output:

```
Users: ["Leanne Graham", "Ervin Howell", "Clementine Bauch"]
Created post: { id: 101, title: "Learning Fetch API", body: "It's easier than you think!", userId: 1 }

Posts: ["sunt aut facere...", "qui est esse..."]
New post ID: 101
```
