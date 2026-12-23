# Component Patterns: Compound, Render Props, Slots

A free React lesson from CoderGallery: https://codergallery.com/learn/react/component-patterns-compound-render-props-slots

Reusable component design patterns:

- **Compound components:** `<Tabs><Tabs.List/><Tabs.Panel/></Tabs>` — share state via context.
- **Render props / children-as-function:** flexibility for callers.
- **Slots:** named children (`header`, `footer` props).

Good APIs feel like building blocks, not configuration menus.

## Example

```jsx
// Compound
<Tabs defaultValue="a">
  <Tabs.List>
    <Tabs.Trigger value="a">A</Tabs.Trigger>
    <Tabs.Trigger value="b">B</Tabs.Trigger>
  </Tabs.List>
  <Tabs.Panel value="a">Content A</Tabs.Panel>
  <Tabs.Panel value="b">Content B</Tabs.Panel>
</Tabs>
```

Output:

```
Composable, declarative API — like Radix / shadcn components
```
