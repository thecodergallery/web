# Command Palette

Ctrl/Cmd + K search with grouped commands, fuzzy matching and pages of choices. A marker glides to the active row and matched letters are underlined.

Command Palette is a free UI component for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/command-palette
- Category: Cards & UI

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/command-palette.json
npx shadcn@latest add https://codergallery.com/r/command-palette-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: command-palette-soft-ts-tw.

## Usage

```jsx
import CommandPalette from './CommandPalette';

const commands = [
  { id: 'home', label: 'Home', group: 'Go to', href: '/' },
  { id: 'docs', label: 'Documentation', group: 'Go to', href: '/docs', keywords: ['help'] },
  { id: 'theme', label: 'Change theme', group: 'Actions', items: [
    { id: 'dark', label: 'Dark' }, { id: 'light', label: 'Light' },
  ] },
];

<CommandPalette
  inline
  items={commands}
  onSelect={(item) => console.log(item.id)}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| items | CommandItem[] | sample set | Commands: { id, label, group?, hint?, keywords?, shortcut?, icon?, href?, disabled?, items?, onSelect? }. Items with items open a page of choices. The built-in list is sample data. |
| onSelect | (item: CommandItem) => void | — | Called with the chosen command. Without it, an item with href is followed. |
| open | boolean | undefined | Controlled open state. Omit to let the palette manage it. |
| defaultOpen | boolean | false | Start open (uncontrolled). |
| onOpenChange | (open: boolean) => void | — | Called on every open and close request. |
| inline | boolean | false | Show the panel in the page instead of a dialog. |
| shortcut | boolean | true | Listen for Ctrl/Cmd + hotkey. Turn off if your app already uses it. With two palettes, the first one takes the key. |
| hotkey | string | 'k' | Letter used with Ctrl/Cmd. |
| trigger | ReactNode | 'Search' | Text of the button that opens it. null hides the button (open it yourself). |
| placeholder | string | 'Type a command or search…' | Field placeholder. |
| label | string | 'Command palette' | Accessible name. |
| emptyText | string | 'No results' | Shown when nothing matches. |
| closeOnSelect | boolean | true | Close the dialog after a command runs. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| className | string | '' | Extra classes on the trigger (on the panel when inline). |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
| decoration | 'default' \| 'none' | 'none' | Decorative background gradients: default shows them, none hides them. |
