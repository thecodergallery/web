# Step Form

A multi-step form with a step list, per-step validation that focuses the first problem, values kept when you go back, and a review page before submit.

Step Form is a free UI component for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/step-form
- Category: Cards & UI

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/step-form.json
npx shadcn@latest add https://codergallery.com/r/step-form-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: step-form-soft-ts-tw.

## Usage

```jsx
import StepForm from './StepForm';

const steps = [
  { title: 'Account', fields: [
    { name: 'email', label: 'Email', type: 'email', required: true },
    { name: 'password', label: 'Password', type: 'password', required: true, minLength: 8 },
  ] },
  { title: 'Details', fields: [
    { name: 'role', label: 'Role', type: 'select', required: true, options: ['Designer', 'Developer'] },
    { name: 'terms', label: 'I accept the terms', type: 'checkbox', required: true },
  ] },
];

<StepForm
  steps={steps}
  onSubmit={async (values) => {
    const res = await fetch('/api/signup', { method: 'POST', body: JSON.stringify(values) });
    if (!res.ok) throw new Error('Please try again in a minute.');
  }}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| radius | number | 16 | Corner radius in pixels. |
| steps | FormStep[] | sample sign-up | { title, description?, fields: StepField[] }. A field is { name, label, type?, required?, options?, placeholder?, hint?, minLength?, autoComplete?, validate? }; type is text, email, password, textarea, select or checkbox. validate(value, values) returns an error message or nothing. The built-in steps are sample data. |
| onSubmit | (values) => void \| Promise | — | Gets every value by field name. Return a promise to show a spinner; throw an Error to show its message. Without it the form only pretends (labelled Sample form). |
| defaultValues | Record<string, string \| boolean> | {} | Starting values by field name. |
| title | string | 'Create your workspace' | Heading above the steps. Empty hides it. |
| review | boolean | true | Adds a last step listing every answer, with Edit links. |
| reviewTitle | string | 'Review' | Name of that step. |
| nextLabel | string | 'Next' | Next button. |
| backLabel | string | 'Back' | Back button. |
| submitLabel | string | 'Submit' | Button on the last step. |
| successTitle | string | 'You are all set' | Heading after a successful submit. |
| successText | string | 'Thanks. We have everything we need.' | Line under it. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
