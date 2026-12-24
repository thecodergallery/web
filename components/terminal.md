# Terminal

A terminal window that replays a session: commands type themselves, output lands line by line.

Terminal is a free UI component for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/terminal
- Category: Cards & UI

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/terminal.json
npx shadcn@latest add https://codergallery.com/r/terminal-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: terminal-soft-ts-tw.

## Usage

```jsx
import Terminal from './Terminal';

<Terminal
  lines={[
    "$ npm create vite@latest my-app",
    "# Scaffolding project in ./my-app",
    "$ cd my-app && npm install",
    "added 214 packages in 6s",
    "$ npm run dev",
    "✓ ready in 312 ms",
    "# Local: http://localhost:5173/",
  ]}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| showPause | boolean | true | The pause button. If you turn it off, offer another way to stop the motion. |
| lines | string[] | a Vite setup | The session. "$ " starts a command, "✓ " a success line, "# " a quiet note; anything else is output. |
| title | string | 'zsh' | Window title. |
| prompt | string | '$' | Prompt shown before commands. |
| typeSpeed | number | 42 | Ms per letter while typing. |
| lineDelay | number | 420 | Ms between lines. |
| loop | boolean | true | Start over after the last line. |
| accent | string | '#FF5A1F' | Prompt and success colour. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
