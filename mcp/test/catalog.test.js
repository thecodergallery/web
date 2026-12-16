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
