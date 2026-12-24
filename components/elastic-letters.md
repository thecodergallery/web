# Elastic Letters

Every letter hangs on a spring. Push them with the cursor and they wobble back.

Elastic Letters is a free text animation for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/elastic-letters
- Category: Text Animations

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/elastic-letters.json
npx shadcn@latest add https://codergallery.com/r/elastic-letters-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind.

## Usage

```jsx
import ElasticLetters from './ElasticLetters';

<div style={{ background: '#0B0B0C', color: '#F4F4F5', padding: '4rem 1rem', textAlign: 'center' }}>
  <div style={{
    fontSize: 'clamp(2rem, 16vw, 6.5rem)', letterSpacing: '-.08em',
    fontWeight: 700, transform: 'skew(-9deg) rotate(-7deg)',
    textShadow: '0 .015em #d5fa57, 0 .032em #151b05, 0 .05em #d5fa57, 0 .068em #151b05',
  }}>
    <ElasticLetters as="div" text={"Elastic"}
      radius={125}
      strength={54}
      stiffness={0.12}
      damping={0.8} />
  </div>
</div>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| text | string | 'Push the letters around' | The text. |
| as | ElementType | 'h2' | The element to render. |
| radius | number | 110 | Cursor reach in px. |
| strength | number | 36 | How far letters get pushed, in px. |
| stiffness | number | 0.12 | 0–1. How hard each spring pulls its letter home. |
| damping | number | 0.8 | 0–1. Lower wobbles longer. |
| className | string | '' | Extra classes for size, font and colour. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
