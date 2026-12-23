# Code & Rendering Performance

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/code-rendering-performance

Performance isn't just about speed — it's about **perceived speed**. A fast app that FEELS slow is still a bad experience. Let's optimize both! 🏎️

**JavaScript performance tips:**
- Avoid blocking the main thread
- Use `requestAnimationFrame` for animations
- Batch DOM updates
- Use document fragments for multiple insertions
- Lazy-load code with dynamic `import()`
- Use Web Workers for heavy computation

**DOM performance:**
- Minimize reflows (layout recalculations)
- Read THEN write to DOM (don't interleave!)
- Use CSS transforms for animations (GPU-accelerated)
- Virtualize long lists (only render visible items)

**Measuring performance:**
- `performance.now()` — high-res timer
- `console.time()` / `console.timeEnd()`
- Chrome DevTools Performance tab
- Lighthouse audits

**The 60fps rule:** For smooth animations, each frame must complete in ~16.6ms (1000ms ÷ 60fps). Anything longer causes jank! 🎬

## Example

```js
// Measure execution time
const start = performance.now();
const bigArray = Array.from({ length: 100000 }, (_, i) => i);
const sum = bigArray.reduce((a, b) => a + b, 0);
const elapsed = (performance.now() - start).toFixed(2);
console.log(`Sum of 100k numbers: ${sum} in ${elapsed}ms`);

// ❌ BAD: Causes multiple reflows
function badDOMUpdate(items) {
  const list = document.querySelector("#list");
  items.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    list?.appendChild(li); // Each append triggers reflow!
  });
}

// ✅ GOOD: Use DocumentFragment (single reflow)
function goodDOMUpdate(items) {
  const fragment = document.createDocumentFragment();
  items.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    fragment.appendChild(li);
  });
  document.querySelector("#list")?.appendChild(fragment); // ONE reflow!
}

// requestAnimationFrame — smooth animations
function animate(element) {
  let position = 0;
  function step() {
    position += 2;
    if (element) element.style.transform = `translateX(${position}px)`;
    if (position < 300) {
      requestAnimationFrame(step); // Syncs with browser refresh rate
    }
  }
  requestAnimationFrame(step);
}

// Lazy loading modules
async function loadHeavyModule() {
  console.log("\n⏳ Loading heavy module...");
  // const { processData } = await import("./heavyModule.js");
  // processData();
  console.log("✅ Module loaded on demand!");
}

// Batch DOM reads and writes
function optimizedLayout() {
  // ✅ Read all first
  const heights = [];
  const elements = document.querySelectorAll(".item");
  elements.forEach(el => heights.push(el.offsetHeight));

  // ✅ Then write all
  elements.forEach((el, i) => {
    el.style.height = `${heights[i] * 2}px`;
  });
  // Interleaving reads and writes causes layout thrashing! ⚠️
}

// Performance comparison
console.time("String concat");
let str = "";
for (let i = 0; i < 10000; i++) str += "a";
console.timeEnd("String concat");

console.time("Array join");
const arr = [];
for (let i = 0; i < 10000; i++) arr.push("a");
const result = arr.join("");
console.timeEnd("Array join");

console.log("\n💡 Profile your app with Chrome DevTools → Performance tab");
```

Output:

```
Sum of 100k numbers: 4999950000 in 2.35ms

⏳ Loading heavy module...
✅ Module loaded on demand!
String concat: 3.2ms
Array join: 0.8ms

💡 Profile your app with Chrome DevTools → Performance tab
```
