# Feature Tabs

Horizontal tabs with timed progress and animated previews for each feature.

Feature Tabs is a free page section for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/feature-tabs
- Category: Sections

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/feature-tabs.json
npx shadcn@latest add https://codergallery.com/r/feature-tabs-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: feature-tabs-soft-ts-tw.

## Usage

```jsx
import FeatureTabs from './FeatureTabs';

<FeatureTabs
  theme={"dark"} />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| showPause | boolean | true | The pause button. If you turn it off, offer another way to stop the motion. |
| startTab | number | 1 | Starting tab. |
| pauseOnHover | boolean | true | Pause on hover. |
| showNumbers | boolean | true | Tab numbers. |
| showDetails | boolean | true | Tab descriptions. |
| showChrome | boolean | true | Window toolbar. |
| eyebrow | string | 'Features' | Small label above the heading. |
| title | string | — | The heading. |
| text | string | — | The paragraph under the heading. |
| features | Feature[] | 4 tabs | { title, text, visual?, image? }. visual is 'tasks', 'chart', 'chat' or 'code'; image is your own screenshot. |
| interval | number | 6 | Seconds each tab stays before the next one. |
| autoPlay | boolean | true | Move to the next tab on its own. Pauses while you point at the section. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
