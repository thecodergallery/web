# Vitest + Testing Library Setup

A free React lesson from CoderGallery: https://codergallery.com/learn/react/vitest-testing-library-setup

Modern stack: **Vitest** (Jest-compatible, Vite-fast) + **@testing-library/react** (user-centric queries) + **jsdom**.

Philosophy: test what the user sees and does, not implementation details.

## Example

```jsx
// Counter.test.tsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Counter } from "./Counter";

test("increments on click", async () => {
  render(<Counter />);
  await userEvent.click(screen.getByRole("button", { name: /add/i }));
  expect(screen.getByText("1")).toBeInTheDocument();
});
```

Output:

```
✓ Counter > increments on click
```
