// Run after the site build and npm ci in mcp/ with node --test mcp/test/catalog.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js';
import { createServer } from '../src/tools.js';

const json = name => JSON.parse(fs.readFileSync(new URL('../../dist/r/' + name + '.json', import.meta.url), 'utf8'));

test('every variant installs all local files next to its entry point', () => {
  const { items } = json('registry');
  assert.equal(items.length, json('catalog').components.length * 4);
  for (const { name } of items) {
    const { files } = json(name);
    const folder = files[0].path.split('/').at(-2);
    for (const file of files) {
      assert.equal(file.target, '@components/' + folder + '/' + file.path.split('/').at(-1), name);
      for (const [, css] of file.content.matchAll(/import\s+['"]\.\/([^'"]+\.css)['"]/g)) {
        assert.ok(files.some(f => f.target === '@components/' + folder + '/' + css), name);
      }
    }
  }
});

test('the built catalog serves search aliases, limits and component props', async t => {
  const catalog = json('catalog');
  t.mock.method(globalThis, 'fetch', async () => Response.json(catalog));
  const [a, b] = InMemoryTransport.createLinkedPair();
  const server = createServer();
  const client = new Client({ name: 'catalog-test', version: '1' });
  t.after(async () => {
    await client.close();
    await server.close();
  });
  await server.connect(b);
  await client.connect(a);
  const search = (await client.listTools()).tools.find(tool => tool.name === 'search_components');
  assert.match(search.description, /100/);
  for (const [query, slug] of Object.entries({ carousel: 'carousel', slider: 'carousel', modal: 'modal', dialog: 'modal' })) {
    const result = await client.callTool({ name: 'search_components', arguments: { query } });
    assert.ok(result.content[0].text.includes('slug: ' + slug + ','), query);
  }
  for (const { slug, props } of catalog.components) {
    const result = await client.callTool({ name: 'get_component', arguments: { slug } });
    for (const prop of props) assert.ok(result.content[0].text.includes('| ' + prop.name + ' |'), slug + '.' + prop.name);
  }
});

test('page requests get a section plan, templates only on request, and theming is discoverable', async t => {
  const catalog = json('catalog');
  t.mock.method(globalThis, 'fetch', async () => Response.json(catalog));
  const [a, b] = InMemoryTransport.createLinkedPair();
  const server = createServer();
  const client = new Client({ name: 'guidance-test', version: '1' });
  t.after(async () => {
    await client.close();
    await server.close();
  });
  await server.connect(b);
  await client.connect(a);
  assert.match(client.getInstructions(), /--cg-font-display/);
  const call = async (name, args = {}) => (await client.callTool({ name, arguments: args })).content[0].text;

  const page = await call('search_components', { query: 'landing page for a yoga studio' });
  for (const slug of ['morphing-navbar', 'video-hero', 'faq-stack', 'wordmark-footer']) assert.ok(page.includes(slug), slug);
  assert.ok(!page.includes('-template'), 'no templates in a page plan');
  assert.ok(!page.includes('not-found-page'));

  const hero = await call('search_components', { query: 'hero' });
  assert.ok(!hero.includes('Templates'), 'templates hidden by default');
  const tpl = await call('search_components', { query: 'dental template' });
  assert.ok(tpl.includes('dental-clinic-template'));

  const theming = await call('get_theming');
  for (const v of ['--cg-bg', '--cg-fg', '--cg-card-fg', '--cg-accent', '--cg-ink', '--cg-paper', '--cg-hero-shade', '--cg-font-display', '--cg-font-body']) assert.ok(theming.includes(v), v);
  assert.match(await call('get_component', { slug: 'stats-band' }), /## Theming[\s\S]*:root/);
});
