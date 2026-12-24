# Glyph Hero

A centred hero with an email signup over a living ASCII field that clears behind the headline.

Glyph Hero is a free page section for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/glyph-hero
- Category: Sections

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/glyph-hero.json
npx shadcn@latest add https://codergallery.com/r/glyph-hero-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: glyph-hero-soft-ts-tw.

## Usage

```jsx
import GlyphHero from './GlyphHero';

<GlyphHero
  onSubmit={(email) => fetch('/api/waitlist', { method: 'POST', body: email })}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| showPause | boolean | true | The pause button. If you turn it off, offer another way to stop the motion. |
| eyebrow | string | 'Private beta' | Small pill above the headline. |
| title | string | 'Software that feels alive.' | The headline. |
| text | string | — | The paragraph under the headline. |
| placeholder | string | 'you@company.com' | Email field placeholder. |
| buttonLabel | string | 'Join the list' | Signup button text. |
| successText | string | — | Shown after someone signs up. |
| note | string | — | Small print under the form. |
| onSubmit | (email) => void | null | Called with the email. May return a Promise. |
| chars | string | ' .:-+*#%@' | Glyphs from light to dense. |
| cellSize | number | 14 | Px per glyph. |
| speed | number | 1 | Animation speed. 0 stops it. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| height | string | '100svh' | Minimum height of the section. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
| decoration | 'default' \| 'none' | 'none' | Decorative background gradients: default shows them, none hides them. |
