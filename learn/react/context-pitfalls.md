# Context Pitfalls

A free React lesson from CoderGallery: https://codergallery.com/learn/react/context-pitfalls

Context is great for *low-frequency* values (theme, current user). It's a **bad** general-purpose store: every consumer re-renders when the value changes.

**Tips:**
- Split contexts by concern (AuthContext, ThemeContext)
- Memoize the value object
- For frequently-changing state, use Zustand/Redux instead

## Example

```jsx
// 🚫 Single mega-context: every change re-renders everything
// ✅ Split + memoize
const value = useMemo(() => ({ user, login, logout }), [user]);
return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
```

Output:

```
Targeted re-renders, no unintended cascades
```
