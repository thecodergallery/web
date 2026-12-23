# Components & Props

A free React lesson from CoderGallery: https://codergallery.com/learn/react/components-props

**Components** are functions that return JSX. **Props** are the inputs (read-only).

**Rules:**
- Component names must start with a **capital letter**
- Props flow **down** (parent → child) — never mutate them
- Destructure props for clean code

Think of components as JS functions and props as their arguments.

## Example

```jsx
function Button({ label, onClick, variant = "primary" }) {
  return (
    <button className={`btn btn-${variant}`} onClick={onClick}>
      {label}
    </button>
  );
}

function App() {
  return (
    <div>
      <Button label="Save" onClick={() => alert("Saved!")} />
      <Button label="Cancel" variant="ghost" />
    </div>
  );
}
```

Output:

```
Two buttons: a primary "Save" and a ghost "Cancel"
```
