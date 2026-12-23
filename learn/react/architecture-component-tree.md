# Architecture & Component Tree

A free React lesson from CoderGallery: https://codergallery.com/learn/react/architecture-component-tree

Before touching code, design the tree.

**The four questions every component answers:**

1. What does it render?
2. What state does it own?
3. What props does it accept?
4. What events does it raise?

Draw the tree. Mark which nodes own state and which receive it as props. The rule: **lift state to the lowest common ancestor that needs it** — and no higher.

For the Task Manager:

```
<App>
  <RouterShell>
    <BoardsPage>          // owns: lists[]
      <ListColumn>        // owns: nothing
        <TaskCard>        // owns: nothing
        <NewTaskForm>     // owns: form fields
    <BoardDetailPage>
    <SettingsPage>
```

**Deliverable for this lesson:** commit a one-page architecture doc to your repo: tree diagram, state locations, and the routes.

## Example

```jsx
// Suggested folder layout
src/
  routes/
    BoardsPage.tsx
    BoardDetailPage.tsx
    SettingsPage.tsx
  components/
    ListColumn.tsx
    TaskCard.tsx
    NewTaskForm.tsx
  hooks/
    useBoards.ts        // custom hook wrapping localStorage
  lib/
    storage.ts
    types.ts
```

Output:

```
A 1-page architecture.md committed to the repo before lesson 2.
```
