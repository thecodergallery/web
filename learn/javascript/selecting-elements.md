# Selecting Elements

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/selecting-elements

The **DOM (Document Object Model)** is the browser's representation of your HTML as a tree of objects. JavaScript can reach into this tree and grab, change, or remove any element. 🌳

**Selection methods (most to least common):**
- `document.querySelector(css)` — First match (use this!)
- `document.querySelectorAll(css)` — All matches
- `document.getElementById(id)` — By ID
- `document.getElementsByClassName(class)` — By class (live collection)
- `document.getElementsByTagName(tag)` — By tag (live collection)

**querySelector is king** because it uses CSS selectors — anything you can select in CSS, you can select in JS:
- `"#myId"` — by ID
- `".myClass"` — by class
- `"div > p"` — child combinator
- `"[data-active='true']"` — attribute selector

**Tip:** `querySelectorAll` returns a NodeList, not an array. Use `Array.from()` or `[...nodeList]` to convert!

## Example

```js
// Imagine this HTML:
// <div id="app">
//   <h1 class="title">Hello</h1>
//   <p class="desc">Welcome to my site</p>
//   <ul id="list">
//     <li class="item">Item 1</li>
//     <li class="item">Item 2</li>
//     <li class="item active">Item 3</li>
//   </ul>
// </div>

// querySelector — grabs the FIRST match
const title = document.querySelector(".title");
const activeItem = document.querySelector(".item.active");

// querySelectorAll — grabs ALL matches
const allItems = document.querySelectorAll(".item");
console.log("Total items:", allItems.length); // 3

// Convert NodeList to Array for full array methods
const itemsArray = [...allItems];
const itemTexts = itemsArray.map(el => el.textContent);
console.log("Items:", itemTexts);

// getElementById — fast and simple for IDs
const list = document.getElementById("list");
console.log("List tag:", list.tagName); // "UL"

// Traversing the DOM tree
const firstChild = list.firstElementChild;
const lastChild = list.lastElementChild;
const parent = list.parentElement;
console.log("First child:", firstChild.textContent);
console.log("Parent tag:", parent.tagName);
```

Output:

```
Total items: 3
Items: ["Item 1", "Item 2", "Item 3"]
List tag: UL
First child: Item 1
Parent tag: DIV
```
