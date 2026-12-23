# useReducer — Predictable State

A free React lesson from CoderGallery: https://codergallery.com/learn/react/usereducer-predictable-state

**useReducer** is useful when state has multiple sub-values or transitions are complex. It's the same idea as Redux, but local to a component.

Returns `[state, dispatch]`. You describe transitions in a pure reducer function.

**Use it when:** state shape is non-trivial, next state depends on previous state, or actions come from many places.

## Example

```jsx
type State = { count: number };
type Action = { type: "inc" } | { type: "dec" } | { type: "reset" };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "inc": return { count: state.count + 1 };
    case "dec": return { count: state.count - 1 };
    case "reset": return { count: 0 };
  }
}

const [state, dispatch] = useReducer(reducer, { count: 0 });
<button onClick={() => dispatch({ type: "inc" })}>+</button>
```

Output:

```
Predictable state transitions with a single dispatch function
```
