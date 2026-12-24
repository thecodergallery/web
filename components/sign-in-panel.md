# Sign-in Panel

A split-screen sign-in with rotating quotes, a switch to create an account, a show-password toggle and a drawn tick.

Sign-in Panel is a free page section for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/sign-in-panel
- Category: Sections

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/sign-in-panel.json
npx shadcn@latest add https://codergallery.com/r/sign-in-panel-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: sign-in-panel-soft-ts-tw.

## Usage

```jsx
import SignInPanel from './SignInPanel';

<SignInPanel
  onSubmit={async ({ mode, email, password }) => {
    const res = await fetch(mode === 'signin' ? '/api/login' : '/api/signup', { method: 'POST', body: JSON.stringify({ email, password }) });
    if (!res.ok) throw new Error('Wrong email or password.');
  }}
  onProvider={(p) => (window.location.href = `/auth/${p.toLowerCase()}`)}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| showPause | boolean | true | The pause button. If you turn it off, offer another way to stop the motion. |
| brand | string | 'Northwind' | Your product, on the colour panel. |
| quotes | Quote[] | 3 quotes | { text, name, role? }. They take turns. Empty hides them. |
| interval | number | 5 | Seconds each quote stays. |
| mode | 'signin' \| 'signup' | 'signin' | Which form shows first. |
| signInTitle | string | 'Welcome back.' | Heading of the sign-in form. |
| signUpTitle | string | 'Create your account.' | Heading of the sign-up form. |
| providers | string[] | ['Google', 'GitHub'] | Social sign-in buttons. Empty hides them. |
| forgotHref | string | '#' | Where the forgot-password link goes. |
| termsHref | string | '#' | Where the terms link goes. |
| onSubmit | (values) => void \| Promise | — | Gets { mode, name, email, password }. Throw an Error to show its message. Without it the form only pretends. |
| onProvider | (provider) => void | — | Called with the provider name when a social button is pressed. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
| decoration | 'default' \| 'none' | 'none' | Decorative background gradients: default shows them, none hides them. |
