# Setting Up Your Environment

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/setting-up-your-environment

Good news: you probably already have everything you need! 🎉

**All you need:**
1. **A browser** — Chrome, Firefox, Edge (you're already using one!)
2. **A text editor** — VS Code is the king 👑
3. That's it. Seriously.

**Setting up VS Code:**
1. Download VS Code from code.visualstudio.com
2. Install these extensions:
   - **Live Server** — auto-refreshes your page
   - **Prettier** — formats your code beautifully
   - **ESLint** — catches mistakes

**Your first project setup:**
1. Create a folder called `my-first-project`
2. Inside it, create `index.html`
3. Create `script.js`
4. Link them together (see code below)

**Pro tip:** The browser console (`F12` or `Ctrl+Shift+J`) is your best debugging friend. Treat it like your JavaScript playground!

## Example

```js
<!-- index.html -->
<!DOCTYPE html>
<html>
<head>
  <title>My First JS Project</title>
</head>
<body>
  <h1>Hello from HTML!</h1>
  
  <!-- Link your JavaScript file -->
  <!-- Always put scripts at the bottom of body! -->
  <script src="script.js"></script>
</body>
</html>

// script.js
console.log("Script loaded successfully! 🚀");
console.log("HTML and JS are now best friends.");
```

Output:

```
Script loaded successfully! 🚀
HTML and JS are now best friends.
```
