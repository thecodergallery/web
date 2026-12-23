# State, Persistence & Reducers

A free React lesson from CoderGallery: https://codergallery.com/learn/react/state-persistence-reducers

Model the board state as one reducer. Actions: `ADD_TASK`, `TOGGLE_TASK`, `MOVE_TASK`, `DELETE_TASK`. Wrap it in a custom hook that hydrates from localStorage on init and writes on every change.

**Why reducer here?** State transitions are interrelated — moving a task touches two lists. A reducer keeps that logic in one place and makes it testable in isolation.

## Example

```jsx
type Task = { id: string; title: string; done: boolean };
type List = { id: string; title: string; tasks: Task[] };

type Action =
  | { type: "ADD_TASK"; listId: string; title: string }
  | { type: "TOGGLE_TASK"; listId: string; taskId: string }
  | { type: "MOVE_TASK"; from: string; to: string; taskId: string }
  | { type: "DELETE_TASK"; listId: string; taskId: string };

function boardsReducer(state: List[], action: Action): List[] {
  switch (action.type) {
    case "ADD_TASK": /* ... */
    case "TOGGLE_TASK": /* ... */
    case "MOVE_TASK": /* ... */
    case "DELETE_TASK": /* ... */
    default: return state;
  }
}
```

Output:

```
A useBoards() hook returning [boards, dispatch] with persistence baked in.
```
