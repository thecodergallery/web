# Newsletter Signup

An email field with a paper plane that flies off on send, a drawn tick when it's done, and your latest issues beside it.

Newsletter Signup is a free page section for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/newsletter-signup
- Category: Sections

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/newsletter-signup.json
npx shadcn@latest add https://codergallery.com/r/newsletter-signup-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: newsletter-signup-soft-ts-tw.

## Usage

```jsx
import NewsletterSignup from './NewsletterSignup';

<NewsletterSignup
  onSubscribe={async (email) => {
    await fetch('/api/subscribe', { method: 'POST', body: JSON.stringify({ email }) });
  }}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| eyebrow | string | 'Newsletter' | Small label above the heading. |
| title | string | — | The heading. |
| text | string | — | The paragraph under the heading. |
| placeholder | string | 'you@company.com' | Hint inside the email field. |
| buttonLabel | string | 'Subscribe' | Button text. |
| note | string | — | Small line under the field. Empty hides it. |
| readers | string | '12,400 readers' | Reader count beside the faces. Empty hides it. |
| issues | Issue[] | 3 issues | { number, title, date?, href? }. Empty hides the list. |
| issuesLabel | string | 'Latest issues' | Heading of the issues list. |
| successTitle | string | "You're in." | Heading shown after subscribing. |
| successText | string | — | Text shown after subscribing. |
| onSubscribe | (email) => void \| Promise | — | Gets the address. Throw to show an error. Without it the form only pretends. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
