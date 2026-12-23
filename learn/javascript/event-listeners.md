# Event Listeners

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/event-listeners

Events are things that happen in the browser — clicks, key presses, scrolling, form submissions. Event listeners let your code **react** to these events. ⚡

**Adding listeners:**
`element.addEventListener("event", callback)`

**Common events:**
- `click` — element was clicked
- `submit` — form was submitted
- `input` — input value changed
- `keydown` / `keyup` — keyboard interaction
- `mouseover` / `mouseout` — mouse hover
- `load` — page/resource finished loading
- `scroll` — page was scrolled

**The event object:** Your callback receives an event object with details:
- `event.target` — the element that triggered the event
- `event.preventDefault()` — stop default behavior
- `event.stopPropagation()` — stop event from bubbling up

**Always use addEventListener**, not inline onclick attributes!

## Example

```js
// Click event
const button = document.querySelector("#myBtn");
button.addEventListener("click", (event) => {
  console.log("Button clicked! 🖱️");
  console.log("Target:", event.target.tagName);
});

// Input event — real-time tracking
const searchInput = document.querySelector("#search");
searchInput.addEventListener("input", (e) => {
  console.log("Searching for:", e.target.value);
  // Filter results as user types!
});

// Form submission — prevent page reload!
const form = document.querySelector("#loginForm");
form.addEventListener("submit", (e) => {
  e.preventDefault(); // CRUCIAL! Stops page refresh
  
  const email = form.querySelector("#email").value;
  const password = form.querySelector("#password").value;
  
  console.log("Login attempt:", email);
  // Send to server...
});

// Keyboard events
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    console.log("Escape pressed! Closing modal... 🚪");
  }
  if (e.ctrlKey && e.key === "s") {
    e.preventDefault();
    console.log("Custom save! 💾");
  }
});

// Remove an event listener
const handler = () => console.log("Once!");
button.addEventListener("click", handler);
// Later: button.removeEventListener("click", handler);

console.log("All event listeners attached! ✅");
```

Output:

```
All event listeners attached! ✅
```
