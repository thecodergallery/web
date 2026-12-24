# Sidebar

Drag a workspace sidebar into an icon rail, search nested pages or swipe the mobile drawer closed.

Sidebar is a free UI component for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/sidebar
- Category: Cards & UI

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/sidebar.json
npx shadcn@latest add https://codergallery.com/r/sidebar-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: sidebar-soft-ts-tw.

## Usage

```jsx
import Sidebar from './Sidebar';

<Sidebar
  mode="open" />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| workspaceName | string | Forma Studio | First workspace in the sample switcher. |
| radius | number | 16 | Outer corner radius in pixels. |
| inboxCount | number | 8 | Unread messages in the sample navigation. |
| taskCount | number | 3 | Pending tasks in the sample navigation. |
| showCounts | boolean | true | Show counts in expanded and rail views. |
| showSearch | boolean | true | Enable search and its keyboard shortcut. |
| showSections | boolean | true | Show navigation section labels and rail dividers. |
| showAccount | boolean | true | Show the account menu at the bottom. |
| resizable | boolean | true | Enable the resize handle in desktop layouts. |
| mode | 'auto' \| 'open' \| 'rail' \| 'phone' | 'auto' | Auto uses a drawer on screens narrower than 768px. The open drawer lies over the page. |
| defaultOpen | boolean | false | On small screens: start with the drawer open. |
| width | number | 272 | Expanded width in pixels, between 222 and 372. |
| account | string | Alex Morgan | Name shown in the account menu. |
| workspaces | string[] | 3 workspaces | Available workspace names. |
| items | SidebarItem[] | Sample pages | Each entry has a label and optional icon, count and pages. |
| defaultPage | string | Inbox | Initial page label. |
| onNavigate | (page, workspace) => void | — | Called when a page is selected. |
| onWorkspaceChange | (workspace) => void | — | Called when a workspace is selected. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
