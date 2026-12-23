# Event Bubbling & Delegation

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/event-bubbling-delegation

**Event bubbling** is one of the most important concepts in DOM events. When you click a button inside a div inside the body, the click event fires on ALL of them! 🫧

**Bubbling order:** Event fires from the target → up through every parent → to the document.

**Why this matters:** Instead of adding listeners to 100 list items, add ONE listener to the parent! This is called **Event Delegation**.

**Event Delegation benefits:**
- ⚡ Better performance (fewer listeners)
- 🔄 Works for dynamically added elements
- 🧹 Cleaner code

**`event.target`** = the element that was actually clicked
**`event.currentTarget`** = the element the listener is attached to

**`event.stopPropagation()`** — Stop the event from bubbling up further. Use sparingly!

## Example

```js
// Event bubbling — click fires on EVERY parent
document.querySelector("#outer").addEventListener("click", () => {
  console.log("Outer div clicked");
});
document.querySelector("#inner").addEventListener("click", () => {
  console.log("Inner div clicked");
});
document.querySelector("#button").addEventListener("click", (e) => {
  console.log("Button clicked (target)");
  // If you click the button, ALL THREE fire! 🫧
  // Button → Inner → Outer
});

// Event Delegation — ONE listener handles ALL items
const todoList = document.querySelector("#todoList");

todoList.addEventListener("click", (e) => {
  // Check what was actually clicked
  if (e.target.matches(".delete-btn")) {
    const item = e.target.closest(".todo-item");
    item.remove();
    console.log("Item deleted! 🗑️");
  }
  
  if (e.target.matches(".todo-text")) {
    e.target.classList.toggle("completed");
    console.log("Toggled complete! ✅");
  }
});

// This works even for items added LATER! 🎉
const addItem = (text) => {
  const li = document.createElement("li");
  li.className = "todo-item";
  li.innerHTML = `
    <span class="todo-text">${text}</span>
    <button class="delete-btn">🗑️</button>
  `;
  todoList.appendChild(li);
};

addItem("Learn Event Delegation");
addItem("Build a To-Do App");
console.log("Delegation active for all current AND future items!");
```

Output:

```
Delegation active for all current AND future items!
```
