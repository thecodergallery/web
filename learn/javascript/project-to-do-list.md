# Project: To-Do List

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/project-to-do-list

The **To-Do List** is the classic project that teaches you CRUD operations (Create, Read, Update, Delete) in the browser. 📝

**Features:**
- Add new tasks
- Mark tasks as complete (toggle)
- Delete tasks
- Filter: All / Active / Completed
- Task count
- Store tasks in localStorage (persist after refresh!)

**What you'll practice:**
- DOM creation and manipulation
- Event delegation
- Array methods (filter, map, forEach)
- LocalStorage
- Form handling
- CSS class toggling

**This is basically a mini React app** built with vanilla JS. Understanding this makes React click instantly!

## Example

```js
// To-Do App — Full implementation
let todos = JSON.parse(localStorage.getItem("todos")) || [];
let filter = "all";

function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

function renderTodos() {
  const list = document.getElementById("todoList");
  const filtered = todos.filter(todo => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });
  
  list.innerHTML = filtered.map(todo => `
    <li class="todo-item ${todo.completed ? 'completed' : ''}"
        data-id="${todo.id}">
      <input type="checkbox" ${todo.completed ? 'checked' : ''}>
      <span class="todo-text">${todo.text}</span>
      <button class="delete-btn">🗑️</button>
    </li>
  `).join("");
  
  // Update counter
  const active = todos.filter(t => !t.completed).length;
  document.getElementById("counter").textContent = 
    `${active} task${active !== 1 ? 's' : ''} remaining`;
}

// Add new todo
document.getElementById("todoForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = document.getElementById("todoInput");
  const text = input.value.trim();
  
  if (!text) return;
  
  todos.push({
    id: Date.now(),
    text,
    completed: false
  });
  
  input.value = "";
  saveTodos();
  renderTodos();
  console.log("Added:", text);
});

// Event delegation for toggle & delete
document.getElementById("todoList").addEventListener("click", (e) => {
  const item = e.target.closest(".todo-item");
  if (!item) return;
  const id = Number(item.dataset.id);
  
  if (e.target.type === "checkbox") {
    const todo = todos.find(t => t.id === id);
    todo.completed = !todo.completed;
    saveTodos();
    renderTodos();
  }
  
  if (e.target.classList.contains("delete-btn")) {
    todos = todos.filter(t => t.id !== id);
    saveTodos();
    renderTodos();
  }
});

renderTodos();
console.log("To-Do app ready! ✅");
```

Output:

```
To-Do app ready! ✅
Added: Learn JavaScript
Added: Build a project
2 tasks remaining
```
