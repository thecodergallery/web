# Keycap CTA

A call to action spelled out in 3D keycaps. Type the word and the Enter key lights up.

Keycap CTA is a free page section for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/keycap-cta
- Category: Sections

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/keycap-cta.json
npx shadcn@latest add https://codergallery.com/r/keycap-cta-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: keycap-cta-soft-ts-tw.

## Usage

```jsx
import KeycapCTA from './KeycapCTA';

<KeycapCTA
  primaryHref="/signup"
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| showPause | boolean | true | The pause button. If you turn it off, offer another way to stop the motion. |
| eyebrow | string | 'Ready when you are' | Small label above the keys. |
| word | string | 'SHIP IT' | Letters on the keys. Keys after a space use the accent colour. |
| text | string | — | The paragraph under the keys. |
| primaryLabel | string | 'Start building' | Text on the Enter key button. |
| primaryHref | string | '#' | Where the Enter key goes. |
| keyboard | boolean | true | Press keys along with the real keyboard while the section is on screen. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
