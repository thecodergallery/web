# Prompt Hero

A hero with a big AI prompt box: sample prompts type themselves in and a sample reply answers below, until the visitor starts typing.

Prompt Hero is a free page section for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/prompt-hero
- Category: Sections

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/prompt-hero.json
npx shadcn@latest add https://codergallery.com/r/prompt-hero-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: prompt-hero-soft-ts-tw.

## Usage

```jsx
import PromptHero from './PromptHero';

<PromptHero
  suggestions={[
    { prompt: 'Summarise this contract in five bullet points', label: 'Summarise', reply: 'Your own sample reply…' },
    { prompt: 'Write a reply to this customer email', label: 'Reply to email' },
  ]}
  onSubmit={(prompt) => sendToYourModel(prompt)}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| eyebrow | string | 'Sample AI assistant' | Small line above the headline. |
| title | string | 'Ask for the thing you actually need.' | The headline (h1). |
| text | string | — | The paragraph under the headline. |
| label | string | 'Your prompt' | Visible label of the prompt box. |
| placeholder | string | 'Describe what you need…' | Shown once the visitor has taken over the box. |
| submitLabel | string | 'Send' | Submit button text. |
| onSubmit | (prompt: string) => void | — | Called with the trimmed prompt on Send or Enter (Shift + Enter adds a line). Without it the panel says nothing was sent. |
| suggestions | PromptSuggestion[] | sample set | Examples: { prompt, label?, reply? }. The demo types each prompt and shows its reply. The built-in ones are sample data, and the panel is labelled "Sample reply". |
| chipCount | number | 4 | How many suggestions show as clickable chips (the demo cycles through all). |
| chipsLabel | string | 'Try an example' | Heading of the chip list. |
| previewLabel | string | 'Sample reply' | Badge on the reply panel. |
| previewNote | string | 'Written in advance to show the idea, not generated.' | Line next to the badge. |
| sentText | string | depends on onSubmit | Line shown with the sent prompt. |
| autoType | boolean | true | Type the examples by themselves while the box is idle. Stops for good on focus; has a pause button; off with reduced motion (the first example shows fully typed). |
| typeSpeed | number | 38 | Ms per typed letter. |
| height | string | — | Minimum height of the section, e.g. '100svh'. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
