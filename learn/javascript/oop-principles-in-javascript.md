# OOP Principles in JavaScript

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/oop-principles-in-javascript

JavaScript supports OOP but with a twist — it uses **prototypal inheritance** instead of classical inheritance (like Java/C++). Let's go deeper into the four pillars. 🏛️

**The Four Pillars of OOP:**

1. **Encapsulation** — Bundle data and methods together. Hide internal details.
   - Use `#private` fields (real privacy!)
   - Use closures for data hiding

2. **Abstraction** — Expose simple interface, hide complexity.
   - Users don't need to know HOW it works, just WHAT it does

3. **Inheritance** — Create new classes based on existing ones.
   - `extends` keyword
   - Favor **composition over inheritance** in real projects!

4. **Polymorphism** — Same method name, different behavior.
   - Method overriding in child classes
   - Duck typing: "If it walks like a duck and quacks like a duck..."

**Modern JS class features:**
- `#privateField` — truly private (not just convention)
- `static` methods and fields
- Getters and setters

## Example

```js
// Encapsulation with private fields (#)
class BankAccount {
  #balance;      // Private — can't be accessed from outside!
  #pin;

  constructor(owner, initialBalance, pin) {
    this.owner = owner;
    this.#balance = initialBalance;
    this.#pin = pin;
  }

  // Public interface
  deposit(amount) {
    if (amount <= 0) throw new Error("Invalid amount");
    this.#balance += amount;
    return this;  // Enable chaining
  }

  withdraw(amount, pin) {
    if (pin !== this.#pin) throw new Error("Wrong PIN! 🔒");
    if (amount > this.#balance) throw new Error("Insufficient funds");
    this.#balance -= amount;
    return this;
  }

  get balance() {  // Getter — read-only access
    return this.#balance;
  }

  toString() {
    return `${this.owner}: $${this.#balance.toFixed(2)}`;
  }
}

const account = new BankAccount("Alex", 1000, 1234);
account.deposit(500).deposit(250); // Chaining!
console.log(account.toString());   // Alex: $1750.00
// console.log(account.#balance);  // SyntaxError! Private field

// Polymorphism — same method, different behavior
class Shape {
  area() {
    throw new Error("area() must be implemented");
  }
  describe() {
    return `${this.constructor.name}: area = ${this.area().toFixed(2)}`;
  }
}

class Circle extends Shape {
  constructor(radius) { super(); this.radius = radius; }
  area() { return Math.PI * this.radius ** 2; }
}

class Rectangle extends Shape {
  constructor(w, h) { super(); this.width = w; this.height = h; }
  area() { return this.width * this.height; }
}

// Polymorphism in action — same method call, different results!
const shapes = [new Circle(5), new Rectangle(4, 6), new Circle(3)];
shapes.forEach(s => console.log(s.describe()));

// Composition over inheritance
function withLogger(obj) {
  return {
    ...obj,
    log(msg) { console.log(`[${obj.name}] ${msg}`); }
  };
}

function withValidator(obj) {
  return {
    ...obj,
    validate(value) { return value != null && value !== ""; }
  };
}

const component = withValidator(withLogger({ name: "Form" }));
component.log("Initialized");
console.log("\nValid:", component.validate("test"));
```

Output:

```
Alex: $1750.00
Circle: area = 78.54
Rectangle: area = 24.00
Circle: area = 28.27
[Form] Initialized

Valid: true
```
