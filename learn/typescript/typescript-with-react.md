# TypeScript with React

A free TypeScript lesson from CoderGallery: https://codergallery.com/learn/typescript/typescript-with-react

**Typing components and hooks** is where most teams use TS day-to-day.

- Props: a `type` (or interface) describing the object
- `useState<T>` infers from initial value, or annotate when it can't
- Event handlers: `React.MouseEvent<HTMLButtonElement>`, etc.
- Children: `React.ReactNode`

## Example

```ts
import { useState } from "react";

type ButtonProps = {
  label: string;
  variant?: "primary" | "ghost";
  onClick: () => void;
  children?: React.ReactNode;
};

function Button({ label, variant = "primary", onClick, children }: ButtonProps) {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      className={`btn-${variant}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onClick}
    >
      {hovered ? "👋" : null} {label}{children}
    </button>
  );
}
```

Output:

```
A typed Button — TS catches missing props, wrong variants, etc.
```
