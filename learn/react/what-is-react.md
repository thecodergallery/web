# What is React?

A free React lesson from CoderGallery: https://codergallery.com/learn/react/what-is-react

**React** is a JavaScript library for building user interfaces — created by Facebook (now Meta) in 2013 and used today by Netflix, Airbnb, Uber, and millions of apps.

**Why React exists:**
- Traditional DOM updates are slow and messy
- React lets you describe *what* the UI should look like — it figures out *how* to update it
- Reusable **components** replace copy-pasted HTML

**Core ideas:**
- 🧩 **Components** — small, reusable UI pieces
- 📦 **Props** — data passed into a component
- 🧠 **State** — data the component owns
- ⚡ **Virtual DOM** — fast, in-memory tree React diffs to update only what changed

**Why interviewers care:** React is the #1 frontend framework on job postings.

## Example

```jsx
// Your first React component
function Welcome() {
  return <h1>Hello, React!</h1>;
}

// Use it like an HTML tag
// <Welcome />
```

Output:

```
Renders: <h1>Hello, React!</h1>
```
