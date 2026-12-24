# FAQ Stack

Search questions and answers, then expand one or several numbered entries.

FAQ Stack is a free page section for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/faq-stack
- Category: Sections

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/faq-stack.json
npx shadcn@latest add https://codergallery.com/r/faq-stack-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: faq-stack-soft-ts-tw.

## Usage

```jsx
import FAQStack from './FAQStack';

<FAQStack
  title={"Questions, answered."}
  contactLabel={"Ask us anything"}
  theme={"dark"} />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| showImage | boolean | true | Cover image. |
| showContact | boolean | true | Contact link. |
| showIndex | boolean | true | Question index. |
| limit | number | 6 | Questions shown. |
| eyebrow | string | 'The Bindery' | Small label above the heading. |
| title | string | — | The heading. |
| text | string | — | The paragraph under the heading. |
| contactLabel | string | 'Write to the workshop' | Link under the heading. Empty hides it. |
| contactHref | string | '#' | Where the contact link goes. |
| items | { question, answer }[] | 5 questions | The questions and answers. |
| multiple | boolean | false | Let more than one answer stay open. |
| defaultOpen | number | 0 | Which answer starts open. -1 closes all. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
