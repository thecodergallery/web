# Card Stack

A deck of cards. Throw the top one away and it tucks in at the back.

Card Stack is a free UI component for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/card-stack
- Category: Cards & UI

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/card-stack.json
npx shadcn@latest add https://codergallery.com/r/card-stack-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind.

## Usage

```jsx
import CardStack from './CardStack';

<CardStack
  offset={5}
  scaleStep={0.025}
  rotate={9}
  visible={3}
  threshold={90}>
  {['fuji', 'dunes', 'coast'].map((print) => (
    <img key={print} alt={print} draggable={false}
      src={'https://codergallery.com/prints/' + print + '.svg'}
      style={{ width: 220, border: '9px solid white', borderRadius: 14 }} />
  ))}
</CardStack>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| children | ReactNode | — | The cards. Each child is one card. |
| offset | number | 14 | Px each card sits below the one in front. |
| scaleStep | number | 0.06 | How much smaller each card behind gets. |
| rotate | number | 2 | Degrees the cards behind fan out. |
| visible | number | 3 | How many cards show in the stack. |
| threshold | number | 90 | Px of drag that throws the top card. A click or Enter throws it too. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
