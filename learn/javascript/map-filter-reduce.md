# map, filter, reduce

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/map-filter-reduce

These three methods are the **holy trinity** of array manipulation. Master them and you'll feel like a JavaScript wizard. 🧙‍♂️

**`map()`** — Transform each element
"Give me a new version of every item"
Like running every photo through a filter 📸

**`filter()`** — Keep elements that pass a test
"Give me only the items that match"
Like a bouncer checking IDs at a club 🚪

**`reduce()`** — Combine all elements into one value
"Boil everything down to a single result"
Like making a smoothie from many fruits 🍹

**Key insight:** None of these modify the original array! They all create new values.

**The power combo:** Chain them together:
`arr.filter().map().reduce()`

This is **functional programming** — you'll see it everywhere in React!

## Example

```js
const students = [
  { name: "Alex", score: 92 },
  { name: "Sam", score: 67 },
  { name: "Jo", score: 88 },
  { name: "Pat", score: 45 },
  { name: "Kim", score: 76 },
];

// map — transform each element
const names = students.map(s => s.name);
console.log("Names:", names);

const grades = students.map(s => ({
  name: s.name,
  grade: s.score >= 70 ? "Pass ✅" : "Fail ❌"
}));
console.log("Grades:", grades);

// filter — keep elements that pass the test
const passing = students.filter(s => s.score >= 70);
console.log("\nPassing students:", passing.map(s => s.name));

// reduce — combine into a single value
const totalScore = students.reduce((sum, s) => sum + s.score, 0);
const average = totalScore / students.length;
console.log(`\nAverage score: ${average.toFixed(1)}`);

// ⭐ The power combo — chaining!
const honorRollMessage = students
  .filter(s => s.score >= 85)         // Keep high scorers
  .map(s => `${s.name} (${s.score})`) // Format names
  .join(", ");                          // Join into string

console.log("\n🏆 Honor Roll:", honorRollMessage);

// Find max score using reduce
const topStudent = students.reduce((best, s) => 
  s.score > best.score ? s : best
);
console.log("Top student:", topStudent.name, "with", topStudent.score);
```

Output:

```
Names: ["Alex", "Sam", "Jo", "Pat", "Kim"]
Grades: [{ name: "Alex", grade: "Pass ✅" }, { name: "Sam", grade: "Fail ❌" }, { name: "Jo", grade: "Pass ✅" }, { name: "Pat", grade: "Fail ❌" }, { name: "Kim", grade: "Pass ✅" }]

Passing students: ["Alex", "Jo", "Kim"]

Average score: 73.6

🏆 Honor Roll: Alex (92), Jo (88)
Top student: Alex with 92
```
