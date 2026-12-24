# Code Tabs

A tabbed code block for files or package managers, with built-in colouring, line numbers, highlighted lines and a copy button that still works when the clipboard does not.

Code Tabs is a free UI component for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/code-tabs
- Category: Cards & UI

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/code-tabs.json
npx shadcn@latest add https://codergallery.com/r/code-tabs-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: code-tabs-soft-ts-tw.

## Usage

```jsx
import CodeTabs from './CodeTabs';

<CodeTabs
  tabs={[
    { label: 'npm', language: 'sh', code: 'npm install my-package' },
    { label: 'pnpm', language: 'sh', code: 'pnpm add my-package' },
    { label: 'Button.tsx', filename: 'src/Button.tsx', language: 'tsx', highlight: [2], code: `export function Button() {
  return <button type="button">Save</button>;
}` },
  ]}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| tabs | CodeTab[] | sample files | Tabs: { label, code?, language?, filename?, highlight?, lineNumbers?, tokens? }. language: js, jsx, ts, tsx, python, css, json, sh/bash/shell or text; any other name shows on the badge without colouring. highlight: line numbers from 1. tokens: your own colouring, one array of { text, kind? } per line (kinds: keyword, string, comment, number, punct, fn, type, prop, plain). The built-in tabs are sample code. |
| defaultIndex | number | 0 | Tab shown first. |
| onTabChange | (index: number) => void | — | Called when another tab is chosen. |
| lineNumbers | boolean | true | Number the lines (a tab can override it). |
| maxHeight | number | — | Height limit in px. Longer code scrolls inside the block. |
| title | string | '' | Heading above the tabs. Empty hides it. |
| text | string | '' | Line under the heading. |
| label | string | 'Code examples' | Accessible name of the tab list. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
| decoration | 'default' \| 'none' | 'none' | Decorative background gradients: default shows them, none hides them. |
