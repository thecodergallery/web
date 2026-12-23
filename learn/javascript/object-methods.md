# Object Methods

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/object-methods

When a function is stored inside an object, it's called a **method**. Methods are actions that an object can perform. 🎬

**Think of it like this:**
A dog object has properties (name, breed, age) AND methods (bark, fetch, sit).

**Defining methods:**
- Traditional: `greet: function() { }`
- Shorthand: `greet() { }` (modern, cleaner)

**The `this` keyword:** Inside a method, `this` refers to the object itself. It's how the method accesses its own properties.

⚠️ **Arrow functions and `this`:** Arrow functions DON'T have their own `this` — they inherit it from the parent scope. This is a common gotcha! Use regular functions for methods that need `this`.

## Example

```js
// Object with methods
const calculator = {
  // Properties
  history: [],
  
  // Method shorthand (modern)
  add(a, b) {
    const result = a + b;
    this.history.push(`${a} + ${b} = ${result}`);
    return result;
  },
  
  subtract(a, b) {
    const result = a - b;
    this.history.push(`${a} - ${b} = ${result}`);
    return result;
  },
  
  getHistory() {
    return this.history;
  },
  
  clear() {
    this.history = [];
    console.log("History cleared! 🧹");
  }
};

console.log(calculator.add(10, 5));      // 15
console.log(calculator.subtract(20, 8)); // 12
console.log(calculator.add(3, 7));       // 10
console.log("History:", calculator.getHistory());

// A more real-world example
const player = {
  name: "Hero",
  health: 100,
  inventory: [],
  
  takeDamage(amount) {
    this.health -= amount;
    console.log(`${this.name} took ${amount} damage! HP: ${this.health}`);
    if (this.health <= 0) console.log("💀 Game Over!");
  },
  
  heal(amount) {
    this.health = Math.min(100, this.health + amount);
    console.log(`${this.name} healed! HP: ${this.health}`);
  },
  
  pickUp(item) {
    this.inventory.push(item);
    console.log(`Picked up: ${item} 🎒`);
  }
};

player.takeDamage(30);
player.heal(15);
player.pickUp("Sword");
player.pickUp("Shield");
console.log("\nInventory:", player.inventory);
```

Output:

```
15
12
10
History: ["10 + 5 = 15", "20 - 8 = 12", "3 + 7 = 10"]
Hero took 30 damage! HP: 70
Hero healed! HP: 85
Picked up: Sword 🎒
Picked up: Shield 🎒

Inventory: ["Sword", "Shield"]
```
