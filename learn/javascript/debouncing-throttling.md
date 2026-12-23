# Debouncing & Throttling

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/debouncing-throttling

Some events fire WAY too often — scroll, resize, input. Without control, they can destroy performance. **Debounce** and **throttle** are your rescue tools! 🚒

**Debounce** — "Wait until they STOP, then act"
Like an elevator: it waits until nobody else presses the button before closing the doors.
- Search input — wait until user stops typing
- Window resize — wait until they stop resizing
- Save draft — wait until they stop editing

**Throttle** — "Act at most once every X milliseconds"
Like a speedometer update — it refreshes at a fixed interval, not every millisecond.
- Scroll position tracking
- Mouse move tracking
- API rate limiting
- Game loop updates

**Key difference:**
- Debounce delays execution until activity STOPS
- Throttle ensures execution happens at a steady rate

## Example

```js
// === DEBOUNCE ===
// Execute only after the user stops triggering for X ms
function debounce(fn, delay) {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), delay);
  };
}

// Example: Search input
const searchAPI = (query) => {
  console.log(`🔍 Searching for: "${query}"`);
};

const debouncedSearch = debounce(searchAPI, 300);

// Simulating fast typing: only the LAST call executes
debouncedSearch("j");
debouncedSearch("ja");
debouncedSearch("jav");
debouncedSearch("java");
debouncedSearch("javascript"); // Only this one fires after 300ms!

// === THROTTLE ===
// Execute at most once every X ms
function throttle(fn, limit) {
  let lastCall = 0;
  return (...args) => {
    const now = Date.now();
    if (now - lastCall >= limit) {
      lastCall = now;
      fn(...args);
    }
  };
}

// Example: Scroll handler
const onScroll = (position) => {
  console.log(`📜 Scroll position: ${position}px`);
};

const throttledScroll = throttle(onScroll, 200);

// Simulating rapid scroll events
for (let i = 0; i < 10; i++) {
  throttledScroll(i * 100); // Only fires every 200ms
}

// Real-world: Debounced window resize
const handleResize = debounce(() => {
  console.log(`\n📐 Resized to: ${window.innerWidth}x${window.innerHeight}`);
}, 250);
// window.addEventListener("resize", handleResize);

// Real-world: Throttled infinite scroll
const checkInfiniteScroll = throttle(() => {
  const scrolled = window.scrollY + window.innerHeight;
  const total = document.body.scrollHeight;
  if (total - scrolled < 200) {
    console.log("📥 Loading more content...");
  }
}, 500);
// window.addEventListener("scroll", checkInfiniteScroll);

// Advanced: Debounce with leading edge (fire immediately, then wait)
function debounceLeading(fn, delay) {
  let timeoutId;
  return (...args) => {
    const callNow = !timeoutId;
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => { timeoutId = null; }, delay);
    if (callNow) fn(...args); // Fire immediately on first call
  };
}

console.log("\n⏱️ Debounce & throttle ready!");
```

Output:

```
🔍 Searching for: "javascript"
📜 Scroll position: 0px

⏱️ Debounce & throttle ready!
```
