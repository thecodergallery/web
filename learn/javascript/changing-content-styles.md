# Changing Content & Styles

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/changing-content-styles

Once you've selected an element, you can change its text, HTML, attributes, and styles. This is where the magic happens! ✨

**Changing content:**
- `element.textContent` — get/set text only (safest)
- `element.innerHTML` — get/set HTML (careful: XSS risk!)
- `element.innerText` — like textContent but respects CSS visibility

**Changing styles:**
- `element.style.property = value` — inline styles
- `element.classList.add/remove/toggle` — CSS classes (preferred!)

**Changing attributes:**
- `element.setAttribute(name, value)`
- `element.getAttribute(name)`
- `element.removeAttribute(name)`

**Best practice:** Prefer CSS classes over inline styles. It's cleaner and easier to maintain. Use `classList` for toggling states!

## Example

```js
// Changing text content
const heading = document.querySelector("h1");
heading.textContent = "Welcome to CoderGallery! 🚀";

// Changing innerHTML (can include HTML tags)
const container = document.querySelector("#content");
container.innerHTML = "<p>This is <strong>bold</strong> text</p>";

// Changing styles directly
const box = document.querySelector(".box");
box.style.backgroundColor = "#5B4BDB";
box.style.color = "white";
box.style.padding = "20px";
box.style.borderRadius = "12px";

// Better approach: Use CSS classes! 🎨
const button = document.querySelector(".btn");
button.classList.add("active");       // Add a class
button.classList.remove("disabled");  // Remove a class
button.classList.toggle("highlight"); // Toggle on/off
console.log("Has active?", button.classList.contains("active"));

// Changing attributes
const link = document.querySelector("a");
link.setAttribute("href", "https://codergallery.com");
link.setAttribute("target", "_blank");
console.log("Link href:", link.getAttribute("href"));

// Data attributes — custom data storage on elements
const card = document.querySelector(".card");
card.dataset.userId = "123";     // Sets data-user-id="123"
card.dataset.role = "admin";     // Sets data-role="admin"
console.log("User ID:", card.dataset.userId);
```

Output:

```
Has active? true
Link href: https://codergallery.com
User ID: 123
```
