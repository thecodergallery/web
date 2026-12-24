# Integrations Grid

App tiles wired to your logo, with pulses running along the wires. Each connection lights up in turn with its description.

Integrations Grid is a free page section for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/integrations-grid
- Category: Sections

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/integrations-grid.json
npx shadcn@latest add https://codergallery.com/r/integrations-grid-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: integrations-grid-soft-ts-tw.

## Usage

```jsx
import IntegrationsGrid from './IntegrationsGrid';

<IntegrationsGrid
  logo="/logo.svg"
  apps={[
    { name: 'Mailbox', category: 'Email', text: 'Turn emails into tasks.', icon: '/icons/mailbox.svg' },
    { name: 'Ledger', category: 'Accounting', text: 'Send approved hours to invoices.' },
  ]}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| showPause | boolean | true | The pause button. If you turn it off, offer another way to stop the motion. |
| eyebrow | string | 'Integrations' | Small label above the heading. |
| title | string | — | The heading. |
| text | string | — | The paragraph under the heading. |
| name | string | 'Northwind' | Your product, in the middle tile. |
| logo | string | — | Your logo for the middle tile. Without it the tile shows the first letter of name. |
| apps | Integration[] | 12 apps | { name, category?, text?, color?, icon? }. Up to twelve. |
| interval | number | 2.6 | Seconds before the next connection lights up. 0 stops it. |
| linkLabel | string | 'See all integrations' | Link under the heading. Empty hides it. |
| linkHref | string | '#' | Where that link goes. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
