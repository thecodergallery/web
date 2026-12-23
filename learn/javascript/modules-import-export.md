# Modules: import & export

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/modules-import-export

Modules let you **split code into separate files** and share functionality between them. It's how every modern JS project is organized! 📦

**Why modules?**
- Organize code by feature
- Avoid naming conflicts
- Reuse code across projects
- Clear dependencies

**Named exports** — export multiple things:
`export const add = (a, b) => a + b;`
`export function greet() { }`

**Default export** — one main export per file:
`export default class User { }`

**Importing:**
- Named: `import { add, greet } from './utils.js'`
- Default: `import User from './User.js'`
- All: `import * as utils from './utils.js'`
- Rename: `import { add as sum } from './utils.js'`

**In HTML:** `<script type="module" src="app.js"></script>`

## Example

```js
// ===== math.js (Named exports) =====
export const PI = 3.14159;
export const add = (a, b) => a + b;
export const subtract = (a, b) => a - b;
export function multiply(a, b) {
  return a * b;
}

// ===== User.js (Default export) =====
export default class User {
  constructor(name, email) {
    this.name = name;
    this.email = email;
  }
  
  greet() {
    return `Hi, I'm ${this.name}!`;
  }
}

// ===== app.js (Importing) =====
// Named imports (use curly braces)
import { add, subtract, PI } from './math.js';
// Default import (no curly braces)
import User from './User.js';
// Rename on import
import { multiply as mul } from './math.js';
// Import everything
import * as math from './math.js';

console.log(add(5, 3));          // 8
console.log(PI);                  // 3.14159
console.log(mul(4, 5));          // 20
console.log(math.subtract(10, 3)); // 7

const user = new User("Alex", "alex@cg.com");
console.log(user.greet());       // "Hi, I'm Alex!"

// Re-export pattern (common in index.js barrel files)
// export { add, subtract } from './math.js';
// export { default as User } from './User.js';
```

Output:

```
8
3.14159
20
7
Hi, I'm Alex!
```
