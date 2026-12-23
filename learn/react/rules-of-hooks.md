# Rules of Hooks

A free React lesson from CoderGallery: https://codergallery.com/learn/react/rules-of-hooks

Hooks unlock React features in functional components. Two rules:

1. **Only call hooks at the top level** — never inside loops, conditions, or nested functions
2. **Only call hooks from React functions** — components or custom hooks

React identifies hooks by **call order**. Breaking the rules causes confusing bugs.

ESLint plugin `eslint-plugin-react-hooks` enforces both.

## Example

```jsx
// ❌ Wrong — conditional hook
function Bad({ user }) {
  if (user) {
    const [name, setName] = useState(user.name); // breaks order!
  }
  return null;
}

// ✅ Right — hook at top level
function Good({ user }) {
  const [name, setName] = useState(user?.name ?? "");
  return <p>{name}</p>;
}
```

Output:

```
Good renders the user's name; Bad would crash on re-render
```
