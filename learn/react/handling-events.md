# Handling Events

A free React lesson from CoderGallery: https://codergallery.com/learn/react/handling-events

React events look like HTML events but are **camelCased** and take a function (not a string).

**Examples:** `onClick`, `onChange`, `onSubmit`, `onMouseEnter`.

**Form inputs** in React are usually **controlled** — the value is driven by state.

## Example

```jsx
import { useState } from "react";

function NameForm() {
  const [name, setName] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    alert(`Hello, ${name}!`);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Your name"
      />
      <button type="submit">Greet</button>
    </form>
  );
}
```

Output:

```
A form. Typing updates state; submitting alerts "Hello, <name>!"
```
