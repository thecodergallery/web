# useLayoutEffect & useImperativeHandle

A free React lesson from CoderGallery: https://codergallery.com/learn/react/uselayouteffect-useimperativehandle

**useLayoutEffect** fires synchronously after DOM mutations but **before** paint. Use it for measurements that affect layout (e.g. positioning a tooltip).

**useImperativeHandle** lets a child expose a custom API to a parent via `ref` — use sparingly, prefer props.

## Example

```jsx
const Input = forwardRef((_props, ref) => {
  const inner = useRef<HTMLInputElement>(null);
  useImperativeHandle(ref, () => ({
    focus: () => inner.current?.focus(),
    clear: () => { if (inner.current) inner.current.value = ""; },
  }));
  return <input ref={inner} />;
});
```

Output:

```
Parent can call ref.current.focus() / .clear()
```
