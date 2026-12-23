# Adding & Removing Elements

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/adding-removing-elements

You can create new elements from scratch, add them to the page, move them around, or remove them entirely. It's like being a web page architect! 🏗️

**Creating elements:**
`document.createElement(tag)` — creates an element in memory (not yet on the page!)

**Adding to the page:**
- `parent.appendChild(element)` — add to the end
- `parent.prepend(element)` — add to the beginning
- `parent.insertBefore(new, reference)` — add before a specific element
- `element.after(new)` / `element.before(new)` — insert adjacent

**Removing:**
- `element.remove()` — remove itself (modern)
- `parent.removeChild(element)` — remove from parent (older)

**Cloning:**
- `element.cloneNode(true)` — deep copy (including children)
- `element.cloneNode(false)` — shallow copy (element only)

## Example

```js
// Create a new element
const newItem = document.createElement("li");
newItem.textContent = "New Task ✨";
newItem.classList.add("task-item");

// Add it to a list
const taskList = document.querySelector("#tasks");
taskList.appendChild(newItem); // Adds to the end

// Create and prepend (add to beginning)
const urgentItem = document.createElement("li");
urgentItem.textContent = "🔥 Urgent Task!";
urgentItem.style.fontWeight = "bold";
taskList.prepend(urgentItem);

// Build a complete card from scratch
const card = document.createElement("div");
card.classList.add("card");
card.innerHTML = `
  <h3>JavaScript Course</h3>
  <p>Learn JS from scratch</p>
  <button class="btn">Start Learning</button>
`;
document.querySelector("#container").appendChild(card);

// Remove an element
const oldItem = document.querySelector(".outdated");
if (oldItem) {
  oldItem.remove(); // Gone! 💨
}

// Replace an element
const oldHeading = document.querySelector("h2");
const newHeading = document.createElement("h2");
newHeading.textContent = "Updated Heading! 🎉";
oldHeading.replaceWith(newHeading);

console.log("DOM updated successfully! ✅");
```

Output:

```
DOM updated successfully! ✅
```
