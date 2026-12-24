# Modal

A native dialog with focus trapping, Escape dismissal and a configurable trigger.

Modal is a free UI component for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/modal
- Category: Cards & UI

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/modal.json
npx shadcn@latest add https://codergallery.com/r/modal-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: modal-soft-ts-tw.

## Usage

```jsx
import Modal from './Modal';

<Modal title={"Project details"} primaryAction={{label:"Continue"}} secondaryAction={{label:"Cancel"}}><p>Project brief</p></Modal>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| primaryAction | { label: ReactNode, onClick?: () => void } | — | Optional action. Closes by default. Supply onClick to handle it yourself. |
| secondaryAction | { label: ReactNode, onClick?: () => void } | — | Optional secondary action. Closes by default. |
| primaryVariant | solid \| outline \| ghost | 'solid' | Accent button. Set --cg-on-accent to override the solid label colour. |
| secondaryVariant | solid \| outline \| ghost | 'outline' | Accent treatment for the secondary action. |
| title | string | 'Details' | Heading and accessible name. |
| trigger | ReactNode | 'Open dialog' | Button content. Set null for external control. |
| open | boolean | undefined | Omit for internal state, initially closed. |
| onOpenChange | (open: boolean) => void | — | Called on open and close requests. |
| children | ReactNode | — | Dialog content. |
| theme | dark \| light | 'dark' | Colour scheme. |
| accent | string | '#FF5A1F' | Highlight colour. |
| className | string | '' | Extra classes for size, font and colour. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
