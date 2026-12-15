import { copyFile, writeFile } from 'node:fs/promises';
import { build } from 'esbuild';
import meta from '../src/registry/meta.json' with { type: 'json' };

const projects = new Set();
for (const { name, file, previewProject } of meta.items.filter((item) => item.category === 'Templates')) {
  if (!previewProject || projects.has(previewProject)) {
    throw new Error(`Set a unique previewProject for ${name} in meta.json`);
  }
  projects.add(previewProject);
  const outdir = `dist-previews/${previewProject}`;
  await build({
    entryPoints: ['previews/preview.jsx'],
    alias: { 'preview-template': `./src/registry/components/${file}.jsx` },
    outdir,
    bundle: true,
    jsx: 'automatic',
    minify: true,
    define: { 'process.env.NODE_ENV': '"production"' },
  });
  await copyFile('public/favicon.svg', `${outdir}/favicon.svg`);
  await writeFile(`${outdir}/index.html`, `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="robots" content="noindex">
    <title>${name} · CoderGallery Preview</title>
    <link rel="icon" href="/favicon.svg">
    <link rel="stylesheet" href="/preview.css">
    <script defer src="/preview.js"></script>
  </head>
  <body><div id="root"></div></body>
</html>
`);
  console.log(`${outdir} → https://${previewProject}.vercel.app`);
}
