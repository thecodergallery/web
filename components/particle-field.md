# Particle Field

A living constellation: particles drift, link up and scatter away from the cursor.

Particle Field is a free animated background for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/particle-field
- Category: Backgrounds

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/particle-field.json
npx shadcn@latest add https://codergallery.com/r/particle-field-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind.

## Usage

```jsx
import ParticleField from './ParticleField';

<section style={{ height: 600 }}>
  <ParticleField>
    <h1>Your hero</h1>
  </ParticleField>
</section>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| count | number | 90 | Number of particles. |
| color | string | follows --cg-accent | Particle and line colour. |
| linkDistance | number | 120 | Max px between linked particles. |
| speed | number | 0.4 | Drift speed. |
| mouseRadius | number | 140 | Cursor push radius in px. 0 turns it off. |
| children | ReactNode | — | Content shown on top. |
| className | string | '' | Extra classes for size, font and colour. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
