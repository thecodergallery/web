# Dock

A macOS-style dock: icons swell as the cursor passes, with labels on hover.

Dock is a free UI component for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/dock
- Category: Cards & UI

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/dock.json
npx shadcn@latest add https://codergallery.com/r/dock-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: dock-soft-ts-tw.

## Usage

```jsx
import Dock from './Dock';

const items = [
  { icon: <HomeIcon />, label: 'Home', href: '/' },
  { icon: <SearchIcon />, label: 'Search', onClick: openSearch },
];

<Dock items={items} />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| items | { icon, label, href?, onClick? }[] | [] | The dock items. |
| baseSize | number | 48 | Resting icon size in px. |
| magnification | number | 78 | Icon size at the cursor in px. |
| distance | number | 140 | How far the swell reaches in px. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
| decoration | 'default' \| 'none' | 'none' | Decorative background gradients: default shows them, none hides them. |
