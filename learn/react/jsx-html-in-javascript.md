# JSX — HTML in JavaScript

A free React lesson from CoderGallery: https://codergallery.com/learn/react/jsx-html-in-javascript

**JSX** lets you write HTML-like syntax inside JavaScript. It's not a string and it's not HTML — it's syntactic sugar for `React.createElement()`.

**Rules:**
- Must return a single root element (use `<>...</>` fragment if needed)
- Use `className` instead of `class`
- Use `{ }` to embed JS expressions
- All tags must close: `<img />`, `<br />`

**Mental model:** JSX → `React.createElement` → Virtual DOM node → real DOM.

## Example

```jsx
function Greeting({ name }) {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : "Hello";
  return (
    <div className="greeting">
      <h1>{greeting}, {name}!</h1>
      <p>You have {3 + 2} new messages.</p>
    </div>
  );
}
```

Output:

```
<div class="greeting"><h1>Good morning, Alex!</h1><p>You have 5 new messages.</p></div>
```
