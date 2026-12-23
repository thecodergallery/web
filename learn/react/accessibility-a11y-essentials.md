# Accessibility (a11y) Essentials

A free React lesson from CoderGallery: https://codergallery.com/learn/react/accessibility-a11y-essentials

Accessibility = usable by everyone (screen readers, keyboard, low vision). Non-negotiable for production apps.

**Quick wins:**
- Use semantic HTML (`<button>` not `<div onClick>`)
- Label every form input
- Visible focus styles
- Contrast ratio ≥ 4.5:1
- `alt` text on meaningful images

## Example

```jsx
// 🚫 Bad
<div onClick={save}>Save</div>

// ✅ Good
<button type="button" onClick={save} aria-label="Save document">
  💾 Save
</button>
```

Output:

```
Keyboard- and screen-reader friendly
```
