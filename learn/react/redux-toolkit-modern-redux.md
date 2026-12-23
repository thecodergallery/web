# Redux Toolkit — Modern Redux

A free React lesson from CoderGallery: https://codergallery.com/learn/react/redux-toolkit-modern-redux

**Redux Toolkit (RTK)** is the official, modern way to write Redux — slices, immer-powered reducers, and **RTK Query** for data fetching.

Use it when you have a large team needing strict patterns, time-travel debugging, or complex domain logic.

## Example

```jsx
import { createSlice, configureStore } from "@reduxjs/toolkit";

const counter = createSlice({
  name: "counter",
  initialState: { value: 0 },
  reducers: {
    inc: (s) => { s.value += 1; }, // immer makes this safe
  },
});

export const store = configureStore({ reducer: { counter: counter.reducer } });
export const { inc } = counter.actions;
```

Output:

```
Type-safe slices, devtools-ready store, minimal boilerplate
```
