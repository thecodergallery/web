# Velocity Marquee

An endless marquee that speeds up and flips direction with your scroll.

Velocity Marquee is a free scroll or cursor effect for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/velocity-marquee
- Category: Scroll & Cursor

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/velocity-marquee.json
npx shadcn@latest add https://codergallery.com/r/velocity-marquee-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: velocity-marquee-soft-ts-tw.

## Usage

```jsx
import VelocityMarquee from './VelocityMarquee';

<VelocityMarquee>
  <span>React</span>
  <span>TypeScript</span>
  <span>Tailwind</span>
</VelocityMarquee>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| showPause | boolean | true | The pause button. If you turn it off, offer another way to stop the motion. |
| children | ReactNode | — | Items to repeat. |
| speed | number | 60 | Pixels per second at rest. |
| velocityFactor | number | 4 | How much page scrolling boosts it. |
| direction | 'left' \| 'right' | 'left' | Resting direction. |
| pauseOnHover | boolean | true | Pause while hovered. |
| gap | number | 40 | Space between items in px. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
