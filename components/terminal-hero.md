# Terminal Hero

A hero section: your headline and buttons beside a terminal that replays the install, command by command.

Terminal Hero is a free page section for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/terminal-hero
- Category: Sections

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/terminal-hero.json
npx shadcn@latest add https://codergallery.com/r/terminal-hero-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: terminal-hero-soft-ts-tw.

## Usage

```jsx
import TerminalHero from './TerminalHero';

<TerminalHero
  lines={[
    '$ npm create tiny-app@latest',
    '$ cd tiny-app && npm install',
    '✓ ready in 212 ms',
  ]}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| loop | boolean | true | Types the session again when it ends. |
| showPause | boolean | true | The pause button. If you turn it off, offer another way to stop the motion. |
| eyebrow | string | 'Version 2.0 is out' | Small pill above the headline. |
| title | string | 'Ship your next idea tonight.' | The headline. |
| text | string | — | The paragraph under the headline. |
| primaryLabel | string | — | Main button text. Empty hides it. |
| primaryHref | string | '#' | Main button link. |
| secondaryLabel | string | — | Second button text. Empty hides it. |
| secondaryHref | string | '#' | Second button link. |
| note | string | — | Small print under the buttons. |
| lines | string[] | — | Terminal lines. "$ " types a command, "✓ " is a success, "# " a quiet note. |
| terminalTitle | string | 'zsh' | Text in the terminal title bar. |
| typeSpeed | number | 42 | Ms per typed letter. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| height | string | '100svh' | Minimum height of the section. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
| decoration | 'default' \| 'none' | 'none' | Decorative background gradients: default shows them, none hides them. |
