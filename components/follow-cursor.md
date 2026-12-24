# Follow Cursor

A custom cursor: a dot, a trailing ring that grows over links, and hover labels.

Follow Cursor is a free scroll or cursor effect for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/follow-cursor
- Category: Scroll & Cursor

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/follow-cursor.json
npx shadcn@latest add https://codergallery.com/r/follow-cursor-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind.

## Usage

```jsx
import FollowCursor from './FollowCursor';

<FollowCursor>
  <YourPage />
  <a href="/work" data-cursor="View">Our work</a>
</FollowCursor>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| children | ReactNode | — | The area that gets the custom cursor. Add data-cursor="View" to any element to show a label. |
| color | string | follows --cg-accent | Ring and dot colour. |
| labelColor | string | follows --cg-on-accent | Text colour inside the ring when it shows a label. |
| size | number | 34 | Ring diameter in px. |
| dotSize | number | 6 | Dot diameter in px. |
| smoothing | number | 0.18 | 0–1. Lower trails further behind. |
| hoverScale | number | 1.8 | Ring scale over links and buttons. |
| blend | boolean | false | Invert what is under the cursor (mix-blend-mode: difference). |
| hideCursor | boolean | true | Hide the normal cursor inside the area. Touch screens are left alone. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
