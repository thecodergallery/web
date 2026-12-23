# Immutability & Data Transformation

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/immutability-data-transformation

**Immutability** means never changing existing data — instead, you create **new copies** with the changes applied. 🧊

**Why immutability matters:**
- Prevents accidental mutations (bugs!)
- Enables change detection (React relies on this!)
- Makes undo/redo trivial
- Safe for concurrent operations

**Immutable patterns:**
- Arrays: `[...arr]`, `arr.map()`, `arr.filter()`, `arr.slice()`
- Objects: `{...obj}`, `Object.assign({}, obj)`
- Nested: spread at each level (or use libraries)

**⚠️ Shallow vs Deep copy:**
- Spread (`...obj`) only copies the first level!
- Nested objects are still shared references
- Use `structuredClone(obj)` for deep copies (modern JS)

**Performance concern:** "Isn't copying everything slow?" Modern engines optimize this heavily, and the benefits (fewer bugs, predictable code) far outweigh the tiny cost.

## Example

```js
// Immutable array operations
const original = [1, 2, 3, 4, 5];

// ❌ MUTABLE — modifies original
// original.push(6);
// original.splice(1, 1);

// ✅ IMMUTABLE — creates new arrays
const added = [...original, 6];
const removed = original.filter(n => n !== 3);
const updated = original.map(n => n === 2 ? 20 : n);
const inserted = [...original.slice(0, 2), 99, ...original.slice(2)];

console.log("Original:", original);   // Unchanged!
console.log("Added:", added);
console.log("Removed:", removed);
console.log("Updated:", updated);
console.log("Inserted:", inserted);

// Immutable object operations
const user = { name: "Alex", age: 25, settings: { theme: "dark" } };

// ✅ Spread to update
const updated_user = { ...user, age: 26 };
console.log("\nOriginal user age:", user.age);     // 25
console.log("Updated user age:", updated_user.age); // 26

// ⚠️ Shallow copy gotcha!
const shallowCopy = { ...user };
shallowCopy.settings.theme = "light";
console.log("\n⚠️ Original theme:", user.settings.theme); // "light" — OOPS!

// ✅ Deep copy with structuredClone
const deepCopy = structuredClone(user);
deepCopy.settings.theme = "dark";
console.log("After deep copy fix:", user.settings.theme); // Still "light" from above

// Immutable state updates (React pattern)
const state = {
  todos: [
    { id: 1, text: "Learn JS", done: false },
    { id: 2, text: "Build app", done: false },
  ],
  filter: "all"
};

// Toggle a todo immutably
const newState = {
  ...state,
  todos: state.todos.map(todo =>
    todo.id === 1 ? { ...todo, done: true } : todo
  )
};

console.log("\nOriginal todo 1:", state.todos[0].done);    // false
console.log("New todo 1:", newState.todos[0].done);          // true
console.log("Same reference?", state === newState);           // false (new object!)
```

Output:

```
Original: [1, 2, 3, 4, 5]
Added: [1, 2, 3, 4, 5, 6]
Removed: [1, 2, 4, 5]
Updated: [1, 20, 3, 4, 5]
Inserted: [1, 2, 99, 3, 4, 5]

Original user age: 25
Updated user age: 26

⚠️ Original theme: light
After deep copy fix: light

Original todo 1: false
New todo 1: true
Same reference? false
```
