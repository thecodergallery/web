# The 'this' Keyword & Prototypes

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/the-this-keyword-prototypes

`this` is one of JavaScript's most confusing features. Its value depends on HOW a function is called, not WHERE it's defined. 🎭

**`this` in different contexts:**
1. **Global** — `this` = window (browser) or global (Node)
2. **Object method** — `this` = the object
3. **Constructor** — `this` = the new instance
4. **Arrow function** — `this` = inherited from parent scope
5. **Event handler** — `this` = the element

**Prototypes:** Every object in JavaScript has a hidden `[[Prototype]]` link. When you access a property that doesn't exist on an object, JavaScript looks up the prototype chain.

This is how inheritance works in JS — objects can "inherit" methods from their prototypes. It's the foundation that classes are built on!

## Example

```js
// 'this' in an object method
const user = {
  name: "Alex",
  greet() {
    console.log(`Hello, I'm ${this.name}`);
    // this = the user object
  },
  greetArrow: () => {
    console.log(`Arrow: ${this.name}`); // undefined!
    // Arrow functions don't have their own 'this'
  }
};

user.greet();       // "Hello, I'm Alex"
user.greetArrow();  // "Arrow: undefined"

// Prototype chain
const animal = {
  type: "Animal",
  speak() {
    console.log(`${this.name} says: ${this.sound}`);
  }
};

const dog = Object.create(animal); // dog inherits from animal
dog.name = "Rex";
dog.sound = "Woof!";
dog.speak(); // "Rex says: Woof!"

console.log("\ndog has own 'name':", dog.hasOwnProperty("name")); // true
console.log("dog has own 'speak':", dog.hasOwnProperty("speak")); // false (inherited!)

// Constructor function (old way, before classes)
function Car(make, model) {
  this.make = make;
  this.model = model;
}

Car.prototype.describe = function() {
  return `${this.make} ${this.model}`;
};

const myCar = new Car("Toyota", "Corolla");
console.log("\nCar:", myCar.describe());

// 'this' can be set explicitly
function greet() {
  console.log(`Hi, ${this.name}`);
}

const person1 = { name: "Sam" };
const person2 = { name: "Jo" };

greet.call(person1);  // "Hi, Sam" — call with specific 'this'
greet.call(person2);  // "Hi, Jo"
```

Output:

```
Hello, I'm Alex
Arrow: undefined
Rex says: Woof!

dog has own 'name': true
dog has own 'speak': false

Car: Toyota Corolla
Hi, Sam
Hi, Jo
```
