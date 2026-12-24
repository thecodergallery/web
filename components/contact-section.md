# Contact Section

A contact section with floating labels, topic pills and a button that spins, then turns into a drawn tick.

Contact Section is a free page section for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/contact-section
- Category: Sections

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/contact-section.json
npx shadcn@latest add https://codergallery.com/r/contact-section-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: contact-section-soft-ts-tw.

## Usage

```jsx
import ContactSection from './ContactSection';

<ContactSection
  details={[{ label: 'Email', value: 'hello@yourdomain.com', href: 'mailto:hello@yourdomain.com' }]}
  onSubmit={async (values) => {
    await fetch('/api/contact', { method: 'POST', body: JSON.stringify(values) });
  }}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| fields | { name, type?, label, required? }[] | name, email, message | Replace text fields. Input type defaults to text. Use textarea for multiline. Custom inputs default to optional. Values are submitted as strings alongside topic and blank unused standard fields. |
| eyebrow | string | 'Contact' | Small label above the heading. |
| title | string | — | The heading. |
| text | string | — | The paragraph under the heading. |
| details | { label, value, href? }[] | Email, phone, studio | Rows under the heading. href makes the value a link. |
| topics | string[] | 4 topics | Pills to pick what the message is about. Empty hides them. |
| submitLabel | string | 'Send message' | Button text. |
| successTitle | string | 'Message sent.' | Heading shown after sending. |
| successText | string | — | Text shown after sending. |
| onSubmit | (values) => void \| Promise | — | Gets { name, email, topic, message }. Throw to show an error. Without it the form only pretends. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
| decoration | 'default' \| 'none' | 'none' | Decorative background gradients: default shows them, none hides them. |
