# How It Works Steps

Numbered steps in a row, joined by a line that draws itself as you scroll and ticks off each step it reaches.

How It Works Steps is a free page section for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/how-it-works-steps
- Category: Sections

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/how-it-works-steps.json
npx shadcn@latest add https://codergallery.com/r/how-it-works-steps-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: how-it-works-steps-soft-ts-tw.

## Usage

```jsx
import HowItWorksSteps from './HowItWorksSteps';

<HowItWorksSteps
  steps={[
    { title: 'Tell us your goals', text: 'A short call about your business.', detail: 'Day 1', icon: 'chat' },
    { title: 'See the plan', text: 'A page plan and a fixed price.', detail: 'Day 3', icon: 'pen' },
    { title: 'Go live', text: 'We launch and show you how to edit it.', detail: 'Week 4', icon: 'rocket' },
  ]}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| eyebrow | string | 'How it works' | Small label above the heading. |
| title | string | — | The heading. |
| text | string | — | The paragraph under the heading. |
| steps | Step[] | 4 steps | { title, text?, detail?, icon? }. Icons: chat, pen, code, rocket, check, calendar, search, heart. |
| buttonLabel | string | 'Book your first call' | Button under the steps. Empty hides it. |
| buttonHref | string | '#' | Where the button goes. |
| scrollContainer | RefObject<HTMLElement> | window | Element that scrolls, if not the page. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
