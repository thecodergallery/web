# Conditional Rendering & Lists

A free React lesson from CoderGallery: https://codergallery.com/learn/react/conditional-rendering-lists

Use plain JS to choose what to render: ternaries, `&&`, early returns.

**Lists:** use `.map()` to turn arrays into elements. Each child needs a stable, unique `key` prop so React can efficiently diff updates.

**Avoid** using array index as key when items can reorder.

## Example

```jsx
function TodoList({ todos }) {
  if (todos.length === 0) return <p>No todos yet 🎉</p>;

  return (
    <ul>
      {todos.map(todo => (
        <li key={todo.id}>
          {todo.done ? "✅" : "⬜"} {todo.text}
        </li>
      ))}
    </ul>
  );
}
```

Output:

```
A list of todos with checkboxes, or a "No todos yet" message when empty
```
