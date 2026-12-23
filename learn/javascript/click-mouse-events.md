# Click & Mouse Events

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/click-mouse-events

Mouse events give you fine-grained control over user interactions. From simple clicks to drag operations, JavaScript tracks every mouse movement! 🖱️

**Click events:**
- `click` — standard click
- `dblclick` — double click
- `contextmenu` — right click

**Mouse movement:**
- `mouseenter` / `mouseleave` — enter/leave element (doesn't bubble)
- `mouseover` / `mouseout` — similar but bubbles to children
- `mousemove` — fires continuously as mouse moves

**Mouse button events:**
- `mousedown` — button pressed
- `mouseup` — button released

**Event properties:**
- `event.clientX/Y` — position relative to viewport
- `event.pageX/Y` — position relative to page
- `event.button` — which button (0=left, 1=middle, 2=right)

## Example

```js
// Click events
const card = document.querySelector(".card");

card.addEventListener("click", () => {
  console.log("Card clicked! 🖱️");
});

card.addEventListener("dblclick", () => {
  console.log("Double clicked! Opening editor... ✏️");
});

// Right-click custom menu
card.addEventListener("contextmenu", (e) => {
  e.preventDefault(); // Prevent default context menu
  console.log("Custom menu at:", e.clientX, e.clientY);
});

// Mouse tracking — follow the cursor
const tracker = document.querySelector("#tracker");
document.addEventListener("mousemove", (e) => {
  tracker.style.left = e.clientX + "px";
  tracker.style.top = e.clientY + "px";
});

// Hover effects with JS
const buttons = document.querySelectorAll(".btn");
buttons.forEach(btn => {
  btn.addEventListener("mouseenter", () => {
    btn.style.transform = "scale(1.05)";
    console.log("Hovering:", btn.textContent);
  });
  
  btn.addEventListener("mouseleave", () => {
    btn.style.transform = "scale(1)";
  });
});

console.log("Mouse events ready! 🖱️");
```

Output:

```
Mouse events ready! 🖱️
```
