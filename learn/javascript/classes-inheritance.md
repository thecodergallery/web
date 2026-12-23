# Classes & Inheritance

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/classes-inheritance

Classes are **blueprints for creating objects**. They're syntactic sugar over prototypes — cleaner syntax, same mechanism underneath. 🏗️

**Class features:**
- `constructor()` — initializer, runs on `new`
- Methods — functions on the class
- `static` methods — called on the class itself, not instances
- Getters/Setters — computed properties
- `extends` — inheritance
- `super()` — call parent constructor/methods

**When to use classes:**
- Creating multiple instances of the same thing
- Complex objects with behavior
- Inheritance hierarchies
- React components (class-based, less common now)

**Modern alternative:** Many developers prefer factory functions and composition over classes. But classes are still widely used, especially in libraries!

## Example

```js
// Class declaration
class User {
  constructor(name, email) {
    this.name = name;
    this.email = email;
    this.loginCount = 0;
  }
  
  // Method
  login() {
    this.loginCount++;
    console.log(`${this.name} logged in (total: ${this.loginCount})`);
  }
  
  // Getter
  get info() {
    return `${this.name} <${this.email}>`;
  }
  
  // Static method — called on the class, not instances
  static createGuest() {
    return new User("Guest", "guest@example.com");
  }
}

const alex = new User("Alex", "alex@cg.com");
alex.login();
alex.login();
console.log("Info:", alex.info);

const guest = User.createGuest();
console.log("Guest:", guest.info);

// Inheritance with extends
class Admin extends User {
  constructor(name, email, level) {
    super(name, email); // Call parent constructor!
    this.level = level;
    this.permissions = [];
  }
  
  addPermission(perm) {
    this.permissions.push(perm);
    console.log(`Added '${perm}' to ${this.name}`);
  }
  
  // Override parent method
  login() {
    super.login(); // Call parent's login
    console.log(`⭐ Admin level: ${this.level}`);
  }
}

console.log("\n--- Admin ---");
const admin = new Admin("Sam", "sam@cg.com", "super");
admin.login();
admin.addPermission("delete_users");
admin.addPermission("manage_courses");
console.log("Permissions:", admin.permissions);

// instanceof checks
console.log("\nadmin is User?", admin instanceof User);   // true
console.log("admin is Admin?", admin instanceof Admin);    // true
console.log("alex is Admin?", alex instanceof Admin);      // false
```

Output:

```
Alex logged in (total: 1)
Alex logged in (total: 2)
Info: Alex <alex@cg.com>
Guest: Guest <guest@example.com>

--- Admin ---
Sam logged in (total: 1)
⭐ Admin level: super
Added 'delete_users' to Sam
Added 'manage_courses' to Sam
Permissions: ["delete_users", "manage_courses"]

admin is User? true
admin is Admin? true
alex is Admin? false
```
