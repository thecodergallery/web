# Keyboard Events

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/keyboard-events

Keyboard events let you respond to key presses — essential for shortcuts, games, accessibility, and form handling! ⌨️

**Event types:**
- `keydown` — key is pressed (fires repeatedly if held)
- `keyup` — key is released
- `keypress` — DEPRECATED ⚠️ (don't use!)

**Key properties:**
- `event.key` — the character ("a", "Enter", "ArrowUp")
- `event.code` — physical key ("KeyA", "Enter", "ArrowUp")
- `event.ctrlKey` / `event.shiftKey` / `event.altKey` — modifier keys

**`key` vs `code`:**
- `key` = what character it produces (affected by keyboard layout)
- `code` = which physical key was pressed (same regardless of layout)

Use `key` for character input, `code` for keyboard shortcuts.

## Example

```js
// Listen for specific keys
document.addEventListener("keydown", (e) => {
  // Arrow key navigation
  switch (e.key) {
    case "ArrowUp":
      console.log("⬆️ Moving up!");
      break;
    case "ArrowDown":
      console.log("⬇️ Moving down!");
      break;
    case "ArrowLeft":
      console.log("⬅️ Moving left!");
      break;
    case "ArrowRight":
      console.log("➡️ Moving right!");
      break;
  }
  
  // Keyboard shortcuts with modifiers
  if (e.ctrlKey && e.key === "s") {
    e.preventDefault(); // Prevent browser save dialog
    console.log("💾 Custom save triggered!");
  }
  
  if (e.ctrlKey && e.key === "k") {
    e.preventDefault();
    console.log("🔍 Search palette opened!");
  }
  
  // Escape to close
  if (e.key === "Escape") {
    console.log("🚪 Closing modal/panel...");
  }
});

// Type-ahead search
const searchInput = document.querySelector("#search");
searchInput.addEventListener("keyup", (e) => {
  const query = e.target.value.toLowerCase();
  console.log("Searching:", query);
  
  // Enter to submit
  if (e.key === "Enter") {
    console.log("🔎 Executing search for:", query);
  }
});

console.log("Keyboard handlers active! ⌨️");
console.log("Try: Ctrl+S, Arrow keys, Escape");
```

Output:

```
Keyboard handlers active! ⌨️
Try: Ctrl+S, Arrow keys, Escape
```
