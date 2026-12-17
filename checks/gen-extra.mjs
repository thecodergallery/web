// node gen-extra.mjs <app> slug:File,slug:File  -> creates /u/<fl>/<slug> mount/unmount pages for all 4 flavours
import fs from 'node:fs'; import path from 'node:path';
const [,, APP, list] = process.argv;
for (const pair of list.split(',')) {
  const [slug, File] = pair.split(':');
  for (const fl of ['js-css', 'ts-css', 'js-tw', 'ts-tw']) {
    const dir = path.join(APP, 'app/u', fl, slug); fs.mkdirSync(dir, { recursive: true });
    const ext = fl.startsWith('js') ? 'jsx' : 'tsx';
    fs.writeFileSync(path.join(dir, 'page.' + ext), `'use client';
import { useState } from 'react';
import C from '@/components/${fl}/${File}/${File}';
export default function Page() {
  const [n, setN] = useState(2);
  return (<main id="cg-test"><button id="cg-toggle" onClick={() => setN(v => (v ? 0 : 2))}>toggle</button>
    {Array.from({ length: n }, (_, i) => <section key={i} data-s={i ? 'dark2' : 'dark'}><C /></section>)}</main>);
}
`);
  }
}
