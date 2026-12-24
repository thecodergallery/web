# Waitlist Hero

A hero whose email form is printed on an admission ticket: join, and your place in line prints onto it as the stub tears away.

Waitlist Hero is a free page section for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/waitlist-hero
- Category: Sections

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/waitlist-hero.json
npx shadcn@latest add https://codergallery.com/r/waitlist-hero-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: waitlist-hero-soft-ts-tw.

## Usage

```jsx
import WaitlistHero from './WaitlistHero';

<WaitlistHero
  onJoin={async (email) => {
    const res = await fetch('/api/waitlist', { method: 'POST', body: JSON.stringify({ email }) });
    if (!res.ok) throw new Error('Could not join');
    return res.json(); // { position: 12840 }
  }}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| showPause | boolean | true | The pause button. If you turn it off, offer another way to stop the motion. |
| preset | 'stardust' \| 'aurora' \| 'signal' \| 'ink' | 'stardust' | Named look. Every setting below starts from the preset, and any prop you pass wins. |
| shape | 'nebula' \| 'ring' \| 'wave' \| 'vortex' | from preset | What the particles settle into while nobody has joined. |
| count | number | 60000 | Particles on the GPU (10,000 to 120,000). Quality auto lowers it on slow devices. |
| particleSize | number | 1 | Size of each lit particle (0.4 to 3). |
| depth | number | 0.6 | Depth of field: near and far particles soften (0 to 1). |
| glow | number | 1 | Soft bloom around bright areas (0 to 2). |
| grain | number | 0.35 | Film grain that also stops colour banding (0 to 1). |
| speed | number | 1 | Drift speed of the resting shape (0 to 3). |
| turbulence | number | 0.6 | Strength of the flow that stirs the particles (0 to 2). |
| pointerForce | number | 1 | How hard the pointer pushes. Below zero it pulls (-2 to 2). |
| pointerRadius | number | 1 | How far the pointer reaches (0.3 to 3). |
| inertia | number | 0.5 | Spring feel: low snaps back, high swings and overshoots (0 to 1). |
| formSpeed | number | 1 | How fast the particles gather into the place number after joining (0.25 to 3). |
| quality | 'auto' \| 'low' \| 'high' | 'auto' | Pixel ratio cap and particle budget. Auto adapts to the frame rate. |
| paused | boolean | false | Freeze the motion on one rendered frame. Reduced-motion visitors always get a still frame. |
| accent2 | string | from preset | Second colour: rim light, highlights and the glow behind the cloud. |
| background | string | from preset | Background colour. --cg-bg overrides the preset, this prop overrides both. |
| eyebrow | string | 'Sample waitlist' | Small line above the headline. |
| title | string | 'Get in before the doors open.' | The headline (h1). |
| text | string | — | The paragraph under the headline. |
| points | string[] | three promises | Short lines under the form. [] hides them. |
| label | string | 'Email address' | Visible label of the email field. |
| placeholder | string | 'you@example.com' | Field placeholder. |
| buttonLabel | string | 'Join the waitlist' | Submit button text. |
| loadingLabel | string | 'Saving your place…' | Button text while onJoin runs (button aria-disabled, form aria-busy, no double submit). |
| retryLabel | string | 'Try again' | Button text after an error. |
| note | string | — | Quiet line under the field (replaced by the error or validation message). |
| invalidText | string | 'Enter an email address like name@example.com.' | Client-side validation message, linked with aria-describedby. |
| errorText | string | — | Shown when onJoin throws. |
| onJoin | (email: string) => Promise<{ position: number } \| void> | — | Save the email. Resolve with { position } and the particles gather into that number; resolve with nothing and they form a tick; throw for the error state. Without it the demo prints samplePosition, labelled "Sample number". |
| status | 'idle' \| 'loading' \| 'error' \| 'success' | — | Controlled state, e.g. render the success view on the server for a returning visitor. |
| position | number | — | Controlled place in line. The component never invents a number. |
| email | string | — | Email shown after joining when status is controlled. |
| samplePosition | number | 1284 | Demo only (no onJoin): the number to print. |
| sampleResult | 'success' \| 'error' | 'success' | Demo only (no onJoin): make the join succeed or fail. |
| ticketTitle | string | 'Early access' | Small line above "Your place in line". |
| ticketText | string | — | Line under the email after joining. |
| noNumberText | string | 'Your number will arrive by email.' | Shown when no position came back. |
| stubLabel | string | 'Admit one' | First word of the small line after joining. |
| locale | string | 'en-US' | Number format locale (fixed so server and browser agree). |
| height | string | — | Minimum height of the section, e.g. '100svh'. |
| theme | 'dark' \| 'light' | from preset | Colour theme. Ink starts light, the others dark. |
| accent | string | from preset | Particle and button colour. --cg-accent overrides the preset, this prop overrides both. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
| decoration | 'default' \| 'none' | 'none' | Decorative background gradients: default shows them, none hides them. |
