# Upload Dropzone

A keyboard-friendly drop area with image previews, per-file progress, cancel and retry, and clear errors for wrong type, size or count.

Upload Dropzone is a free UI component for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/upload-dropzone
- Category: Cards & UI

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/upload-dropzone.json
npx shadcn@latest add https://codergallery.com/r/upload-dropzone-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: upload-dropzone-soft-ts-tw.

## Usage

```jsx
import UploadDropzone from './UploadDropzone';

<UploadDropzone
  onUpload={(file, { onProgress, signal }) =>
    new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      xhr.open('POST', '/api/upload');
      xhr.upload.onprogress = (e) => e.lengthComputable && onProgress((e.loaded / e.total) * 100);
      xhr.onload = () => (xhr.status < 300 ? resolve(xhr.response) : reject(new Error('Upload failed (' + xhr.status + ')')));
      xhr.onerror = () => reject(new Error('Network error'));
      signal.addEventListener('abort', () => xhr.abort());
      const body = new FormData();
      body.append('file', file);
      xhr.send(body);
    })
  }
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| radius | number | 16 | Corner radius in pixels. |
| zoneHeight | number | 200 | Drop area height in pixels. |
| accept | string | 'image/*,.pdf' | Same syntax as the input accept attribute. Empty accepts anything. Wrong types are listed with a readable error. |
| maxSize | number | 5 MB | Largest file in bytes. 0 means no limit. |
| maxFiles | number | 6 | Most files kept at once. Extra files are listed as not added. |
| multiple | boolean | true | Off: one file, and a new one replaces it. |
| onUpload | (file, { onProgress, signal }) => Promise | — | Uploads one file. Call onProgress(0–100); stop when signal aborts (cancel, remove, unmount). Throw an Error to show its message. Without it a sample upload fakes progress in the browser (files with "fail" in the name fail). |
| onFilesChange | (files: File[]) => void | — | Called with every accepted file whenever the list changes. |
| title | string | 'Drop files here or browse' | Big line in the drop area. |
| hint | string | the rules | Line under it. Defaults to the types, size and count. |
| listLabel | string | 'Files' | Accessible name of the file list. |
| disabled | boolean | false | Turns the drop area off. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
