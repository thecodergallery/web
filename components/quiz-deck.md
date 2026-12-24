# Quiz Deck

A full quiz with answer keys that stay down, a lamp for every question, an optional clock, and a score that rolls in with a review of every answer.

Quiz Deck is a free UI component for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/quiz-deck
- Category: Cards & UI

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/quiz-deck.json
npx shadcn@latest add https://codergallery.com/r/quiz-deck-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: quiz-deck-soft-ts-tw.

## Usage

```jsx
import QuizDeck from './QuizDeck';

<QuizDeck />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| title | string | 'React warm-up' | Heading. |
| questions | QuizQuestion[] | 3 sample questions | { question, options, answer, why }. answer is the index of the right option. Up to nine options. |
| feedback | 'instant' \| 'end' | 'instant' | Show right and wrong after each question, or only at the end. |
| seconds | number | 0 | Seconds per question. The clock starts with the first answer. 0 means no clock. |
| passPercent | number | 60 | Percent needed to pass. 0 hides the verdict. |
| onComplete | (result: QuizResult) => void | — | Called once with { right, total, percent, picks }. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
