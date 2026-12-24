# Orbit Hero

A centred hero inside three slow rings of app icons. Point at one and the orbit stops to show its name.

Orbit Hero is a free page section for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/orbit-hero
- Category: Sections

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/orbit-hero.json
npx shadcn@latest add https://codergallery.com/r/orbit-hero-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: orbit-hero-soft-ts-tw.

## Usage

```jsx
import OrbitHero from './OrbitHero';

<OrbitHero
  items={[{ label: 'Stripe', icon: 'card' }, { label: 'Slack', icon: 'chat' }, 'Notion', 'Figma']}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| showPause | boolean | true | The pause button. If you turn it off, offer another way to stop the motion. |
| eyebrow | string | '120+ integrations' | Small label above the headline. |
| title | string | — | The headline. |
| text | string | — | The paragraph under the headline. |
| primaryLabel | string | — | Main button text. Empty hides it. |
| primaryHref | string | '#' | Main button link. |
| secondaryLabel | string | — | Second button text. Empty hides it. |
| secondaryHref | string | '#' | Second button link. |
| items | (string \| { label, icon? })[] | 12 apps | What orbits. icon is one of doc, mail, chat, calendar, card, chart, database, rocket, lock, globe, code, bell. Without one, the first letter shows. |
| duration | number | 48 | Seconds for one turn of the inner ring. The outer rings turn slower. |
| height | string | '100svh' | Minimum height of the section. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
| decoration | 'default' \| 'none' | 'none' | Decorative background gradients: default shows them, none hides them. |
