# Toast Stack

Notifications that rest as a neat stack and fan out on hover or focus, with timers that pause while you read, swipe or Escape to dismiss, and polite announcements.

Toast Stack is a free UI component for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/toast-stack
- Category: Cards & UI

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/toast-stack.json
npx shadcn@latest add https://codergallery.com/r/toast-stack-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: toast-stack-soft-ts-tw.

## Usage

```jsx
import { useState } from 'react';
import ToastStack from './ToastStack';

function App() {
  const [toasts, setToasts] = useState([]);
  const notify = (toast) => setToasts((list) => [...list, { id: crypto.randomUUID(), ...toast }]);
  return (
    <>
      <button onClick={() => notify({ kind: 'success', title: 'Saved' })}>Save</button>
      <ToastStack
        toasts={toasts}
        onDismiss={(id) => setToasts((list) => list.filter((t) => t.id !== id))}
      />
    </>
  );
}
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| radius | number | 16 | Corner radius in pixels. |
| showProgress | boolean | true | Timer bar. |
| showDescription | boolean | true | Descriptions. |
| triggerLabel | string | Show a toast | Demo button. |
| toasts | ToastItem[] | — | Controlled list, oldest first: { id, title, description?, kind?, duration?, action? }. kind: success \| error \| info \| warning (errors are announced with role=alert). action: { label, onClick? }. Omit for the built-in demo. |
| onDismiss | (id: string) => void | — | Called when a toast closes (close button, Escape, swipe, timer or action). Remove it from your list here. |
| onAction | (toast: ToastItem) => void | — | Called when a toast’s action button is pressed; the toast then closes. |
| defaultToasts | ToastItem[] | two samples | Starting list when uncontrolled. The built-in toasts are sample data. |
| duration | number | 5000 | Time on screen in ms. 0 keeps toasts until closed. Timers pause on hover, focus, hidden tab and the Pause button. |
| max | number | 3 | How many toasts show at once; the rest wait and the stack says “+N more”. |
| position | 'top-left' \| 'top-center' \| 'top-right' \| 'bottom-left' \| 'bottom-center' \| 'bottom-right' | 'bottom-right' | Corner or edge of the stack. |
| inline | boolean | false | Show the stack inside a demo frame instead of fixed to the window. |
| demo | boolean | true | Show the “Show a toast” button when uncontrolled. |
| label | string | 'Notifications' | Accessible name of the notification region. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
