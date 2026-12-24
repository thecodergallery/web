# Code Diff

A before/after code viewer with unified and side-by-side views, folded unchanged lines, + and − markers that never rely on colour, and a copy-the-new-version button.

Code Diff is a free UI component for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/code-diff
- Category: Cards & UI

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/code-diff.json
npx shadcn@latest add https://codergallery.com/r/code-diff-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: code-diff-soft-ts-tw.

## Usage

```jsx
import CodeDiff, { diffLines } from './CodeDiff';

<CodeDiff
  filename="src/price.ts"
  before={oldSource}
  after={newSource}
/>

// The same diff without the UI:
// diffLines('a\nb', 'a\nc') -> [{ kind: 'same', text: 'a', oldNo: 1, newNo: 1 }, { kind: 'del', text: 'b', oldNo: 2, newNo: null }, { kind: 'add', text: 'c', oldNo: null, newNo: 2 }]
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| before | string | sample code | The old version. With neither before nor after given, a labelled sample is shown. |
| after | string | sample code | The new version (what "Copy new version" copies). |
| filename | string | 'src/cart.js' with the sample | Shown in the header and used in the accessible names. |
| defaultView | 'unified' \| 'split' | 'unified' | View shown first. Split falls back to one column when the component itself is narrower than 640 px. |
| onViewChange | (view: 'unified' \| 'split') => void | — | Called when the view switch changes. |
| context | number | 3 | Unchanged lines kept around each change; longer unchanged runs fold behind a "Show N unchanged lines" button. |
| maxHeight | number | — | Height limit in px; longer diffs scroll inside. |
| beforeLabel | string | 'Before' | Column heading in split view. |
| afterLabel | string | 'After' | Column heading in split view. |
| note | string | 'Sample code' with the sample | Pill in the header. Empty hides it. |
| label | string | 'Changes to <filename>' | Accessible name of the code regions. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| decoration | 'default' \| 'none' | 'none' | none removes the glow and hairline. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
