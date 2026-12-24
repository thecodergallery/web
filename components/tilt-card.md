# Tilt Card

A 3D card that tilts toward the cursor with a moving glare.

Tilt Card is a free UI component for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/tilt-card
- Category: Cards & UI

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/tilt-card.json
npx shadcn@latest add https://codergallery.com/r/tilt-card-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: tilt-card-soft-ts-tw.

## Usage

```jsx
import TiltCard from './TiltCard';

<TiltCard>
  <div style={{
    width: 320, aspectRatio: '1.57', borderRadius: 18, padding: 24,
    color: '#242339', display: 'grid', alignContent: 'space-between',
    background: 'repeating-radial-gradient(ellipse at 90% -20%,transparent 0 9px,#ffffff66 10px 11px),linear-gradient(127deg,#eedfff,#ffa7cb 36%,#ccf3ff 65%,#c69bf4)',
  }}>
    <span className="tilt-pop">Studio Pass</span>
    <strong className="tilt-pop" style={{ fontSize: 44 }}>Forma®</strong>
    <span style={{ textAlign: 'right' }}>Member 042</span>
  </div>
</TiltCard>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| children | ReactNode | — | Card content. Add className="tilt-pop" to float an element above the card. |
| maxTilt | number | 12 | Maximum tilt in degrees. |
| scale | number | 1.03 | Scale while hovered. |
| glare | boolean | true | Show the moving glare. |
| glareOpacity | number | 0.35 | Glare strength. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
