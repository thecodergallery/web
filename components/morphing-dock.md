# Morphing Dock

Switch between a focus timer, tasks, reminders, notes and colors in a dock that resizes around each tool.

Morphing Dock is a free UI component for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/morphing-dock
- Category: Cards & UI

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/morphing-dock.json
npx shadcn@latest add https://codergallery.com/r/morphing-dock-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: morphing-dock-soft-ts-tw.

## Usage

```jsx
import MorphingDock from './MorphingDock';

<MorphingDock />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| theme | 'dark' \| 'light' | 'dark' | Color scheme for the component. |
| items | DockTool[] | Five demo tools | Each tool has a label, icon, panel and optional width in pixels. |
| accent | string | #FF5A1F | Notification dot and checklist color. |
| duration | number | 360 | Panel transition in milliseconds. |
| closeOutside | boolean | true | Dismiss on outside press. Escape always closes. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
