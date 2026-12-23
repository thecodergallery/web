# Design Patterns: Singleton, Factory, Observer

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/design-patterns-singleton-factory-observer

**Design patterns** are proven solutions to common problems. They're like recipes that experienced developers have figured out over decades. 📐

**Singleton** — Only ONE instance ever exists.
Use for: app config, database connections, logging services.
"There can be only one!" ⚔️

**Factory** — Creates objects without exposing creation logic.
Use for: creating different types based on input, complex object setup.
"Tell me what you want, I'll build it." 🏭

**Observer** (Pub/Sub) — Objects subscribe to events and get notified.
Use for: event systems, state management, real-time updates.
"Subscribe once, get updates forever." 📡

These three patterns appear EVERYWHERE:
- React's state management → Observer
- Module systems → Singleton
- Component factories → Factory

## Example

```js
// === SINGLETON ===
// Only one instance ever exists
class AppConfig {
  static #instance = null;

  constructor() {
    if (AppConfig.#instance) {
      return AppConfig.#instance;
    }
    this.theme = "dark";
    this.language = "en";
    this.apiUrl = "https://api.codergallery.com";
    AppConfig.#instance = this;
  }

  static getInstance() {
    if (!AppConfig.#instance) new AppConfig();
    return AppConfig.#instance;
  }
}

const config1 = AppConfig.getInstance();
const config2 = AppConfig.getInstance();
console.log("Same instance?", config1 === config2); // true!
config1.theme = "light";
console.log("Config2 theme:", config2.theme); // "light" — same object!

// === FACTORY ===
// Creates different objects based on input
class NotificationFactory {
  static create(type, message) {
    switch (type) {
      case "success":
        return { type, message, icon: "✅", color: "green" };
      case "error":
        return { type, message, icon: "❌", color: "red" };
      case "warning":
        return { type, message, icon: "⚠️", color: "yellow" };
      default:
        return { type: "info", message, icon: "ℹ️", color: "blue" };
    }
  }
}

const notifications = [
  NotificationFactory.create("success", "Saved!"),
  NotificationFactory.create("error", "Failed to load"),
  NotificationFactory.create("warning", "Low storage"),
];
console.log("\nNotifications:");
notifications.forEach(n => console.log(`  ${n.icon} ${n.message}`));

// === OBSERVER (Event Emitter) ===
class EventEmitter {
  #listeners = {};

  on(event, callback) {
    if (!this.#listeners[event]) this.#listeners[event] = [];
    this.#listeners[event].push(callback);
    return () => this.off(event, callback); // Return unsubscribe fn
  }

  off(event, callback) {
    this.#listeners[event] = this.#listeners[event]?.filter(cb => cb !== callback);
  }

  emit(event, data) {
    this.#listeners[event]?.forEach(cb => cb(data));
  }
}

// Usage — like a mini Redux!
const store = new EventEmitter();

const unsub = store.on("userLogin", (user) => {
  console.log(`\n🔔 Welcome back, ${user.name}!`);
});

store.on("userLogin", (user) => {
  console.log(`📊 Logging: ${user.name} logged in at ${new Date().toLocaleTimeString()}`);
});

store.emit("userLogin", { name: "Alex" });

// Unsubscribe
unsub();
store.emit("userLogin", { name: "Sam" }); // First listener won't fire
```

Output:

```
Same instance? true
Config2 theme: light

Notifications:
  ✅ Saved!
  ❌ Failed to load
  ⚠️ Low storage

🔔 Welcome back, Alex!
📊 Logging: Alex logged in at 2:30:00 PM
📊 Logging: Sam logged in at 2:30:00 PM
```
