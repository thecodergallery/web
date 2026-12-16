// Run after npm run build. The downloadable examples and CLI installs must agree.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createServer } from 'vite';

const server = await createServer({
  server: { middlewareMode: true, hmr: false, watch: null },
  appType: 'custom',
  optimizeDeps: { noDiscovery: true },
});
try {
  const { aiPrompt, filesFor, flavorSuffix, getItem, registry } = await server.ssrLoadModule('/src/registry/index.tsx');
  const { searchComponents } = await server.ssrLoadModule('/src/lib/componentSearch.ts');
  const { demoSettings } = await server.ssrLoadModule('/src/lib/demoSettings.ts');

  for (const [query, slug] of [
    ['login', 'sign-in-panel'],
    ['Sign In', 'sign-in-panel'],
    ['accordion', 'faq-stack'],
    ['navigation', 'morphing-navbar'],
    ['pricing', 'odometer-pricing'],
  ]) {
    assert.equal(searchComponents(registry, query)[0]?.slug, slug, query);
  }

  const knot = getItem('kinetic-knot');
  const prompt = aiPrompt(knot, await filesFor(knot));
  assert.doesNotMatch(prompt, /Keep the CSS file/);
  const paused = demoSettings(knot, new URLSearchParams('color=%2300BC86&speed=0'));
  assert.equal(paused.color, '#00BC86');
  assert.equal(paused.speed, 0);
  assert.deepEqual(demoSettings(knot, new URLSearchParams('color=bad&speed=100')), knot.defaults);
  const flap = demoSettings(getItem('split-flap'), new URLSearchParams('word=HELLO&color=%2366E7BB'));
  assert.deepEqual(flap.words, ['HELLO']);
  assert.equal(flap.textColor, '#66E7BB');

  const library = await readFile('dist/components.html', 'utf8');
  const home = await readFile('dist/index.html', 'utf8');
  const templates = registry.filter((item) => item.category === 'Templates');
  for (const { slug } of templates) {
    const src = library.match(new RegExp(`src="(/assets/${slug}-[\\w-]+\\.webp)"`))?.[1];
    assert.ok(src, `Missing thumbnail for ${slug}`);
    assert.deepEqual(await readFile(`dist${src}`), await readFile(`src/assets/templates/${slug}.webp`));
    if (home.includes(`href="/components/${slug}"`)) {
      assert.ok(home.includes(`src="${src}"`), `Homepage thumbnail differs for ${slug}`);
    }
  }
  const sitemap = await readFile('dist/sitemap.xml', 'utf8');
  for (const guide of ['introduction', 'installation']) {
    const path = `/components/${guide}`;
    const html = await readFile(`dist${path}.html`, 'utf8');
    assert.ok(library.includes(`href="${path}"`), `Missing link to ${guide}`);
    assert.ok(html.includes(`rel="canonical" href="https://codergallery.com${path}"`), `Missing canonical for ${guide}`);
    assert.ok(sitemap.includes(`<loc>https://codergallery.com${path}</loc>`), `Missing sitemap entry for ${guide}`);
  }

  let count = 0;
  for (const item of registry) {
    for (const lang of ['js', 'ts']) {
      for (const styling of ['css', 'tw']) {
        const flavor = { lang, styling };
        const name = item.slug + flavorSuffix(flavor);
        const { files } = await filesFor(item, flavor);
        const cli = JSON.parse(await readFile(`dist/r/${name}.json`, 'utf8'));
        assert.deepEqual(
          files,
          cli.files.map(({ path, content }) => ({ name: path.split('/').at(-1), code: content })),
          name,
        );
        count++;
      }
    }
  }
  console.log(`Guides, search, demo settings, ${templates.length} thumbnails and ${count} source variants passed.`);
} finally {
  await server.close();
}
