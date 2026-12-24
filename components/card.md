# Card

A surface that groups related content, with a header, sections and a tinted footer.

Card is a free UI component for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/card
- Category: Cards & UI

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/card.json
npx shadcn@latest add https://codergallery.com/r/card-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: card-soft-ts-tw.

## Usage

```jsx
import Card, {
  CardHeader, CardTitle, CardDescription, CardAction, CardContent, CardSection, CardFooter, CardLink,
} from './Card';

<Card variant="default">
  <CardHeader>
    <CardTitle><CardLink href="/team">Kino Team</CardLink></CardTitle>
    <CardDescription>Billed yearly, renews on 12 January</CardDescription>
    <CardAction><span className="badge">Active</span></CardAction>
  </CardHeader>
  <CardContent>8 of 10 seats used</CardContent>
  <CardSection>4 of 10 seats taken</CardSection>
  <CardFooter>$480 a year</CardFooter>
</Card>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| children | ReactNode | — | CardHeader, CardContent, CardSection and CardFooter. |
| variant | 'default' \| 'plain' \| 'bare' | 'default' | plain drops the surface (fill, border, corner, shadow) and keeps the padding and gap, for a card inside a frame of its own. bare drops the padding too. |
| as | ElementType | 'div' | Render as a different element, e.g. 'article' or 'li'. |
| className | string | '' | Extra classes for size, font and colour. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
