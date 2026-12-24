# Tactile Keys

Chunky 3D keycaps that press down when you click them or type on your keyboard.

Tactile Keys is a free UI component for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/tactile-keys
- Category: Cards & UI

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/tactile-keys.json
npx shadcn@latest add https://codergallery.com/r/tactile-keys-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: tactile-keys-soft-ts-tw.

## Usage

```jsx
import TactileKeys from './TactileKeys';

<TactileKeys
  keys={[{"label":"⌘","code":"Meta","aria":"Command"},"K",{"label":"↵","code":"Enter","aria":"Enter","color":"#ff5a1f","textColor":"#101011"}]}
  size={84}
  depth={13}
  gap={8}
  color="#f4f4f5"
  textColor="#222224"
  keyboard
  onPress={(key) => console.log(key)}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| keys | (string \| { label, code?, width?, aria?, color?, textColor? })[] | ['C', 'O', 'D', 'E'] | The keys. A string is its own label; code matches KeyboardEvent.code or key; width is in key units. |
| size | number | 64 | Size of a 1-unit key in px. |
| depth | number | 7 | Height of the side wall in px. |
| gap | number | 10 | Space between keys in px. |
| color | string | follows --cg-card | Key colour. |
| textColor | string | follows --cg-fg | Label colour. |
| sideColor | string | darker color | Side wall colour. |
| keyboard | boolean | true | Press the matching key when it is typed on the keyboard. |
| onPress | (key: string) => void | — | Called with the label or code of each key pressed. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
