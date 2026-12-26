// Run after the site build and npm ci in mcp/ with node --test mcp/test/catalog.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js';
import { createServer } from '../src/tools.js';

const json = name => JSON.parse(fs.readFileSync(new URL('../../dist/r/' + name + '.json', import.meta.url), 'utf8'));

test('every variant installs all local files next to its entry point', () => {
  const published = JSON.parse(fs.readFileSync(new URL('../../src/registry/published.json', import.meta.url)));
  assert.deepEqual(json('catalog').components.map(c => c.slug).sort(), published.sort());
  const { items } = json('registry');
  assert.equal(items.length, json('catalog').components.reduce((n, c) => n + c.styles.length * 4, 0));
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
    assert.equal(result.content[0].text.includes('slug: ' + slug + ','), catalog.components.some(c => c.slug === slug), query);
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

  const visible = slug => catalog.components.some(c => c.slug === slug);
  const browse = await call('search_components', { limit: 100 });
  for (const { slug } of catalog.components.slice(0, 100)) assert.ok(browse.includes('slug: ' + slug + ','), slug);
  const page = await call('search_components', { query: 'landing page for a yoga studio' });
  for (const slug of ['morphing-navbar', 'video-hero', 'faq-stack', 'wordmark-footer']) assert.equal(page.includes(slug), visible(slug), slug);
  if (page.includes('Build the page from')) assert.ok(!page.includes('-template'), 'no templates in a page plan');
  assert.ok(!page.includes('not-found-page'));

  const hero = await call('search_components', { query: 'hero' });
  if (catalog.components.some(c => c.category !== 'Templates')) assert.ok(!hero.includes('Templates'), 'templates hidden by default');
  const tpl = await call('search_components', { query: 'dental template' });
  assert.ok(tpl.includes('dental-clinic-template'));

  const theming = await call('get_theming');
  for (const v of ['--cg-bg', '--cg-fg', '--cg-card-fg', '--cg-accent', '--cg-ink', '--cg-paper', '--cg-hero-shade', '--cg-font-display', '--cg-font-body']) assert.ok(theming.includes(v), v);
  assert.match(await call('get_component', { slug: catalog.components.find(c => c.props.some(p => p.name === 'CSS variables')).slug }), /## Theming[\s\S]*:root/);
});

test('every tool gives the UI style that was asked for', async t => {
  const catalog = json('catalog');
  t.mock.method(globalThis, 'fetch', async url => Response.json(json(new URL(url).pathname.slice(3, -5))));
  const [a, b] = InMemoryTransport.createLinkedPair();
  const server = createServer();
  const client = new Client({ name: 'style-test', version: '1' });
  t.after(async () => {
    await client.close();
    await server.close();
  });
  await server.connect(b);
  await client.connect(a);
  const call = async (name, args = {}) => (await client.callTool({ name, arguments: args })).content[0].text;
  const flavors = { 'js-css': '', 'ts-css': '-ts', 'js-tw': '-tw', 'ts-tw': '-ts-tw' };

  for (const c of catalog.components) {
    for (const style of ['mechanical', 'glass', 'soft']) {
      const has = c.styles.includes(style);
      const suffix = has && style !== 'mechanical' ? '-' + style : '';
      for (const [flavor, end] of Object.entries(flavors)) {
        const out = await call('get_install_command', { slug: c.slug, style, flavor });
        assert.ok(out.includes('add @codergallery/' + c.slug + suffix + end + '\n'), c.slug + style + flavor);
        assert.ok(json(c.slug + suffix + end).files.length);
      }
      const details = await call('get_component', { slug: c.slug, style });
      assert.equal(details.includes('has no separate'), !has, c.slug + style);
    }
  }
  assert.match(await call('get_install_command', { slug: 'usage-pricing-soft-ts-tw' }), /@codergallery\/usage-pricing-soft-ts-tw\n/);
  assert.match(await call('get_install_command', { slug: 'usage-pricing' }), /@codergallery\/usage-pricing\n/);
  assert.match(await call('get_component_code', { slug: 'kanban-board', style: 'soft' }), /--s-raise/);
  assert.match(await call('get_component_code', { slug: 'kanban-board', style: 'glass', flavor: 'ts-tw' }), /--g-pane/);
  assert.doesNotMatch(await call('get_component_code', { slug: 'kanban-board' }), /--s-raise|--g-pane/);
  assert.match(await call('get_theming', { style: 'soft' }), /--cg-bg: #1c1d21/);
  assert.match(await call('get_theming'), /--cg-bg: #0b0b0c/);

  const pricing = await call('search_components', { query: 'a pricing section in soft' });
  assert.match(pricing, /slug: usage-pricing,/);
  assert.match(pricing, /style "soft"/);
  assert.match(await call('search_components', { query: 'glassmorphism navbar' }), /slug: morphing-navbar[\s\S]*style "glass"/);
  assert.match(await call('search_components', { query: 'landing page for a bakery in the soft style' }), /pass style "soft"/);
  assert.doesNotMatch(await call('search_components', { query: 'card with a soft glow' }), /style "soft"/);

  assert.match(await call('get_component', { slug: 'kanban-board' }), /Placement: this is a panel/);
  assert.match(await call('search_components', { query: 'kanban' }), /panel, needs a wrapper/);
  assert.doesNotMatch(await call('get_component', { slug: 'services-grid' }), /Placement:/);

  // A whole page without a style: ask first. With one: never ask, never fall back to another.
  assert.match(client.getInstructions(), /ask which of the three/);
  for (const query of ['landing page for a bakery', 'landing page for a soft drink brand', 'website for a glass repair company', 'landing page for a mechanical engineer', 'homepage for a shop that specialises in soft toys']) {
    const out = await call('search_components', { query });
    assert.match(out, /^UI STYLE FIRST/, query);
    assert.doesNotMatch(out, /The page is in the/, query);
  }
  for (const [query, style] of [['landing page for a spa in the soft style', 'soft'], ['glassmorphism landing page for a club', 'glass'], ['landing page for a studio, Glass style, dark', 'glass'], ['website for a garage in mechanical style', 'mechanical'], ['landing page for a yoga studio in soft', 'soft']]) {
    const out = await call('search_components', { query });
    assert.doesNotMatch(out, /UI STYLE FIRST/, query);
    assert.ok(out.includes('pass style "' + style + '"'), query);
  }
  for (const slug of ['prompt-hero', 'waitlist-hero', 'usage-pricing', 'video-testimonials', 'event-schedule']) assert.ok((await call('search_components', { query: 'landing page for a bakery' })).includes(slug), slug);
  for (const style of ['mechanical', 'glass', 'soft']) {
    const out = await call('search_components', { query: 'landing page for a glass repair company', style });
    assert.doesNotMatch(out, /UI STYLE FIRST/, style);
    assert.ok(out.includes('pass style "' + style + '"'), style);
    assert.match(out, /Did the user choose/, style);
  }
  assert.match(await call('search_components', { query: 'card with a soft glow' }), /spotlight-card/);
});
