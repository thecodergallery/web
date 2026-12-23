# Project: Counter App

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/project-counter-app

Let's build your first interactive project — a **Counter App**! This teaches you event handling, DOM manipulation, and state management basics. 🔢

**Features:**
- Display a number
- Increment, decrement, and reset buttons
- Prevent going below 0
- Change color based on value (green=positive, red=negative)

**What you'll practice:**
- Selecting DOM elements
- Adding event listeners
- Updating the DOM
- Conditional styling
- Managing state (the count variable)

**This is the foundation** for understanding state management in React!

## Example

```js
<!-- HTML Structure -->
<div class="counter-app">
  <h1 id="count">0</h1>
  <div class="buttons">
    <button id="decrease">- Decrease</button>
    <button id="reset">Reset</button>
    <button id="increase">+ Increase</button>
  </div>
</div>

<script>
// State
let count = 0;

// DOM elements
const countDisplay = document.getElementById("count");
const decreaseBtn = document.getElementById("decrease");
const resetBtn = document.getElementById("reset");
const increaseBtn = document.getElementById("increase");

// Update display function
function updateDisplay() {
  countDisplay.textContent = count;
  
  // Dynamic color based on value
  if (count > 0) {
    countDisplay.style.color = "#22c55e"; // Green
  } else if (count < 0) {
    countDisplay.style.color = "#ef4444"; // Red
  } else {
    countDisplay.style.color = "#64748b"; // Gray
  }
}

// Event listeners
increaseBtn.addEventListener("click", () => {
  count++;
  updateDisplay();
  console.log("Count:", count);
});

decreaseBtn.addEventListener("click", () => {
  count--;
  updateDisplay();
  console.log("Count:", count);
});

resetBtn.addEventListener("click", () => {
  count = 0;
  updateDisplay();
  console.log("Reset! Count:", count);
});

// Initialize
updateDisplay();
console.log("Counter app ready! 🔢");
</script>
```

Output:

```
Counter app ready! 🔢
Count: 1
Count: 2
Count: 3
Count: 2
Reset! Count: 0
```
