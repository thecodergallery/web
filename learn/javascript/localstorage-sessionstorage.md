# LocalStorage & SessionStorage

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/localstorage-sessionstorage

**Web Storage** lets you save data in the browser — no server needed! Perfect for user preferences, form drafts, and more. 💾

**LocalStorage:**
- Data persists even after closing the browser
- Shared across all tabs of the same origin
- ~5MB storage limit
- Stores strings only (use JSON.stringify/parse for objects)

**SessionStorage:**
- Data cleared when the tab is closed
- Only available in the current tab
- Same API as localStorage

**API (same for both):**
- `setItem(key, value)` — save
- `getItem(key)` — retrieve
- `removeItem(key)` — delete one
- `clear()` — delete all
- `key(index)` — get key by index
- `.length` — number of items

**⚠️ Never store sensitive data** (passwords, tokens) in localStorage — it's accessible to any script on the page!

## Example

```js
// Saving to localStorage
localStorage.setItem("username", "Alex");
localStorage.setItem("theme", "dark");
localStorage.setItem("fontSize", "16");

// Reading from localStorage
const username = localStorage.getItem("username");
console.log("Welcome back,", username);

const theme = localStorage.getItem("theme");
console.log("Theme:", theme);

// Storing objects (must stringify!)
const preferences = {
  language: "en",
  notifications: true,
  sidebar: "collapsed"
};

localStorage.setItem("prefs", JSON.stringify(preferences));

// Reading objects (must parse!)
const savedPrefs = JSON.parse(localStorage.getItem("prefs"));
console.log("Prefs:", savedPrefs);

// Safe retrieval pattern (handles missing data)
function getStoredValue(key, defaultValue) {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch {
    return defaultValue;
  }
}

const settings = getStoredValue("settings", { volume: 50 });
console.log("\nSettings:", settings);

// Check how much storage is used
const used = JSON.stringify(localStorage).length;
console.log(`Storage used: ~${(used / 1024).toFixed(1)}KB of ~5MB`);

// Remove items
localStorage.removeItem("fontSize");
console.log("fontSize removed:", localStorage.getItem("fontSize")); // null

// SessionStorage works the same way but clears on tab close
sessionStorage.setItem("tempData", "I disappear when you close this tab!");
```

Output:

```
Welcome back, Alex
Theme: dark
Prefs: { language: "en", notifications: true, sidebar: "collapsed" }

Settings: { volume: 50 }
Storage used: ~0.3KB of ~5MB
fontSize removed: null
```
