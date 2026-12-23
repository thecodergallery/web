# Geolocation & Other Browser APIs

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/geolocation-other-browser-apis

Modern browsers come packed with powerful APIs. Let's explore some of the most useful ones! 🌐

**Geolocation API** — Get user's location:
`navigator.geolocation.getCurrentPosition()`
Requires user permission!

**Notification API** — Send desktop notifications:
`new Notification("Hello!")`

**Clipboard API** — Copy/paste programmatically:
`navigator.clipboard.writeText("Copied!")`

**Intersection Observer** — Detect when elements enter the viewport:
Perfect for lazy loading, infinite scroll, and scroll animations.

**URL API** — Parse and manipulate URLs:
`new URL(urlString)`

**History API** — Navigate without page reload:
`history.pushState()` — used by single-page app routers!

**Best practice:** Always check if an API is supported before using it:
`if ("geolocation" in navigator) { ... }`

## Example

```js
// Geolocation API
if ("geolocation" in navigator) {
  navigator.geolocation.getCurrentPosition(
    (position) => {
      console.log("📍 Latitude:", position.coords.latitude);
      console.log("📍 Longitude:", position.coords.longitude);
      console.log("🎯 Accuracy:", position.coords.accuracy, "meters");
    },
    (error) => {
      console.log("❌ Location error:", error.message);
    },
    { enableHighAccuracy: true, timeout: 10000 }
  );
} else {
  console.log("Geolocation not supported");
}

// Clipboard API
async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    console.log("📋 Copied:", text);
  } catch (err) {
    console.log("Copy failed:", err);
  }
}
copyToClipboard("Hello from JavaScript! 🎉");

// URL API — parse and manipulate URLs
const url = new URL("https://codergallery.com/course?module=5&lesson=3#quiz");
console.log("\nHost:", url.host);
console.log("Path:", url.pathname);
console.log("Module:", url.searchParams.get("module"));
console.log("Lesson:", url.searchParams.get("lesson"));
console.log("Hash:", url.hash);

// Intersection Observer — detect visibility
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      console.log("Element visible!", entry.target.id);
      entry.target.classList.add("animate-in");
    }
  });
}, { threshold: 0.5 }); // 50% visible triggers

// observer.observe(document.querySelector(".lazy-section"));

// Check online/offline status
console.log("\nOnline:", navigator.onLine);
window.addEventListener("offline", () => console.log("📴 Gone offline!"));
window.addEventListener("online", () => console.log("📶 Back online!"));
```

Output:

```
📍 Latitude: 31.5204
📍 Longitude: 74.3587
🎯 Accuracy: 25 meters
📋 Copied: Hello from JavaScript! 🎉

Host: codergallery.com
Path: /course
Module: 5
Lesson: 3
Hash: #quiz

Online: true
```
