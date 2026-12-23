// The CoderGallery MCP server: tools that find, explain and install CoderGallery components.
// Data comes from the live site (https://codergallery.com/r/...), so new components show up without a new release.
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';

export const VERSION = '1.4.0';
const SITE = (process.env.CODERGALLERY_URL || 'https://codergallery.com').replace(/\/$/, '');
const TTL = 10 * 60 * 1000; // re-read the catalog every 10 minutes

const FLAVORS = {
  'js-css': { suffix: '', label: 'JavaScript + CSS' },
  'ts-css': { suffix: '-ts', label: 'TypeScript + CSS' },
  'js-tw': { suffix: '-tw', label: 'JavaScript + Tailwind CSS' },
  'ts-tw': { suffix: '-ts-tw', label: 'TypeScript + Tailwind CSS' },
};
const flavorSchema = z
  .enum(['js-css', 'ts-css', 'js-tw', 'ts-tw'])
  .optional()
  .describe('Language and styling: js-css (default), ts-css, js-tw (Tailwind) or ts-tw (TypeScript + Tailwind). Match the user\'s project.');

// Shared theming: every component reads these custom properties, so a page sets them once.
const THEME_ROOT = `:root {
  --cg-bg: #0b0b0c;        /* page and section background */
  --cg-fg: #f4f4f5;        /* main text */
  --cg-muted: #a3a3ab;     /* secondary text */
  --cg-card: #232328;      /* cards and panels */
  --cg-card-fg: #f4f4f5;   /* optional: text on cards (falls back to --cg-fg) */
  --cg-border: #2f2f35;    /* lines and borders */
  --cg-accent: #ff5a1f;    /* buttons, highlights, canvas effects. The four palettes: #ff5a1f orange, #2f54ff blue, #ffc400 yellow, #1fc46b green. Text on it picks black or white by itself */
  --cg-ink: #101011;       /* optional: dark text on accent fills and light panels */
  --cg-paper: #f4f4f5;     /* optional: light text on ink fills */
  --cg-font-display: "Geist", ui-sans-serif, sans-serif; /* headings, big numbers, wordmarks */
  --cg-font-body: "Geist", ui-sans-serif, sans-serif;            /* everything else */
}`;

const THEMING = `# Theming a CoderGallery page

Set the shared CSS variables ONCE, on :root or a page wrapper. Every component reads them, so all sections share one palette and one pair of fonts. Unset variables keep each component's own look.

\`\`\`css
${THEME_ROOT}
\`\`\`

Rules that keep a page consistent:
- Pass the same \`theme\` ('dark' or 'light') and \`accent\` to every component, and match --cg-accent to that accent.
- Light page: light --cg-bg and --cg-card, dark --cg-fg. Dark page: the opposite. Keep text readable on --cg-card (set --cg-card-fg if needed).
- Load the two fonts at page level (e.g. @fontsource or Google Fonts) and name them in --cg-font-display and --cg-font-body.
- \`decoration="none"\` removes decorative gradients and glows. Readability shading stays.
- Video hero only (optional): --cg-hero-title-size, --cg-hero-title-weight, --cg-hero-copy-width and --cg-hero-shade (a full background value, e.g. a left-to-right gradient when the copy sits on the left).
- Sections line up by themselves: the same page width, side and top spacing and heading size. To change them for the whole page, set --cg-section-max (1240px), --cg-section-x, --cg-section-y and --cg-title-size on :root.
- Sections take an \`id\` for anchor links. With a sticky navbar, add \`html { scroll-padding-top: 96px; }\`.
- Style through props and these variables. Do not write CSS that targets component class names or edit component files; if a prop is missing, keep the default.`;

// The usual order of a landing page, with the CoderGallery sections that fit each step.
const PAGE_RECIPE = [
  ['Announcement bar (optional; use it for any thin strip of text above the navbar)', ['announcement-bar']],
  ['Navbar', ['morphing-navbar']],
  ['Hero', ['video-hero', 'orbit-hero', 'product-reveal-hero', 'glyph-hero', 'terminal-hero', 'departure-board-hero']],
  ['Logos / trust (optional)', ['logo-marquee']],
  ['Features or services', ['bento-features', 'feature-tabs', 'services-grid', 'integrations-grid']],
  ['How it works', ['how-it-works-steps', 'scroll-timeline']],
  ['Proof: numbers, work, people', ['stats-band', 'gallery-masonry', 'case-study-showcase', 'team-grid', 'before-after-slider']],
  ['Testimonials', ['testimonial-columns']],
  ['Pricing or booking', ['odometer-pricing', 'comparison-table', 'booking-widget', 'restaurant-menu']],
  ['FAQ', ['faq-stack']],
  ['Call to action or contact', ['contour-cta', 'keycap-cta', 'newsletter-signup', 'contact-section', 'locations-hours']],
  ['Footer', ['wordmark-footer']],
];

const PAGE_WORDS = /\b(landing|website|site|homepage|home page|page|one[- ]pager|webpage)\b/;
const wantsTemplate = (q) => /\btemplates?\b|\bfull[- ]?site\b|\bwhole site\b/.test(q);
const isPageQuery = (q) => PAGE_WORDS.test(q) && !wantsTemplate(q) && !/\b(404|not found|sign[- ]?in|login)\b/.test(q);

function recipe(components) {
  const bySlug = new Map(components.map((c) => [c.slug, c]));
  return PAGE_RECIPE.map(([step, slugs]) => {
    const found = slugs.filter((s) => bySlug.has(s));
    return found.length ? `${step}: ${found.map((s) => `${s} (${bySlug.get(s).name})`).join(', ')}` : null;
  }).filter(Boolean);
}

const PAGE_GUIDE = (components) =>
  `Build the page from these CoderGallery sections, top to bottom. Use one for every step (skip only the steps marked optional), and hand-build a section only when none of the listed ones fits:\n` +
  recipe(components).map((l, i) => `${i + 1}. ${l}`).join('\n') +
  `\n\nGive every section the same theme and accent, and set the shared --cg-* variables once on :root (call get_theming for the copy-paste block). Then call get_component for each slug.`;

let cache = { at: 0, data: null };

async function getJson(path) {
  const res = await fetch(`${SITE}${path}`, { headers: { accept: 'application/json', 'user-agent': `codergallery-mcp/${VERSION}` } });
  if (!res.ok) throw new Error(`CoderGallery returned ${res.status} for ${path}`);
  return res.json();
}

async function catalog() {
  if (cache.data && Date.now() - cache.at < TTL) return cache.data;
  try {
    cache = { at: Date.now(), data: await getJson('/r/catalog.json') };
  } catch (e) {
    if (!cache.data) throw e; // keep serving the last good copy if the site is briefly unreachable
  }
  return cache.data;
}

async function findComponent(slug) {
  const { components } = await catalog();
  const key = String(slug).trim().toLowerCase().replace(/^@codergallery\//, '').replace(/-(ts-tw|ts|tw)$/, '');
  return (
    components.find((c) => c.slug === key) ??
    components.find((c) => c.name.toLowerCase() === key.replace(/-/g, ' ')) ??
    null
  );
}

async function notFound(slug) {
  const { components } = await catalog();
  const close = rank(components, String(slug).replace(/-/g, ' '), undefined).slice(0, 5);
  return text(
    `No CoderGallery component is called "${slug}".` +
      (close.length ? ` Closest matches: ${close.map((c) => c.slug).join(', ')}.` : '') +
      ' Use search_components to browse.',
  );
}

// The flavour asked for, else the one a slug like orbit-hero-ts-tw names, else JavaScript + CSS.
function pickFlavor(flavor, slug) {
  if (flavor) return flavor;
  const m = String(slug).trim().toLowerCase().match(/-(ts-tw|ts|tw)$/);
  return m ? { 'ts-tw': 'ts-tw', ts: 'ts-css', tw: 'js-tw' }[m[1]] : 'js-css';
}

const themed = (c) => c.props.some((p) => p.name === 'CSS variables');
const text = (t) => ({ content: [{ type: 'text', text: t }] });

const words = (s) =>
  String(s)
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length > 1);

// Plain keyword scoring: name beats category beats description beats props. Good enough for 50–500 items.
function rank(components, query, category) {
  const q = words(query ?? '');
  const pool = category ? components.filter((c) => c.category.toLowerCase() === category.toLowerCase()) : components;
  if (!q.length) return pool;
  return pool
    .map((c) => {
      const name = words(c.name), cat = words(c.category), desc = words(c.description), props = words(c.props.map((p) => `${p.name} ${p.description}`).join(' '));
      let score = 0;
      for (const w of q) {
        const stem = w.replace(/(es|s)$/, '');
        const hit = (list) => list.some((x) => x === w || x.startsWith(stem));
        if (hit(name)) score += 6;
        if (hit(cat)) score += 4;
        if (hit(desc)) score += 2;
        if (hit(props)) score += 1;
        if (c.section && /^(section|page|landing|hero|cta|banner|pricing|footer|navbar|nav|header|faq|testimonial|feature|bento|timeline)/.test(w)) score += 1;
      }
      return { c, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .filter((x, _, all) => x.score * 3 >= all[0].score) // drop weak matches far behind the best one
    .map((x) => x.c);
}

const installCommand = (slug, flavor, pm = 'npx') => {
  const runner = { npx: 'npx', pnpm: 'pnpm dlx', yarn: 'yarn dlx', bun: 'bunx --bun' }[pm] ?? 'npx';
  return `${runner} shadcn@latest add ${SITE}/r/${slug}${FLAVORS[flavor].suffix}.json`;
};

export function createServer() {
  const server = new McpServer(
    { name: 'codergallery', title: 'CoderGallery', version: VERSION, websiteUrl: SITE },
    {
      instructions:
        'CoderGallery is a free library of animated React components and full page sections (heroes, CTA banners, pricing, FAQ, navbars, footers, backgrounds, text animations). ' +
        'Use search_components to find candidates, get_component for props and a usage example, then get_install_command and run it in the user\'s project (it needs the shadcn CLI, which runs through npx), or get_component_code to write the files yourself. ' +
        'Pick the flavour that matches the project: TypeScript or JavaScript, Tailwind or plain CSS. Components have zero dependencies besides React.\n\n' +
        'Building a whole page: compose it from sections in this order: navbar, hero, features or services, how it works, proof (stats, work, team), testimonials, pricing or booking, FAQ, call to action, footer. ' +
        'search_components with a page request (e.g. "landing page for a yoga studio") returns the matching sections for each step. Use a CoderGallery section for every step that has one, and hand-build a section only when none fits. Only use a Templates entry when the user asks for a ready-made template.\n\n' +
        'Theming: call get_theming once, then set the shared --cg-* CSS variables (colours plus --cg-font-display and --cg-font-body) on :root and pass the same theme and accent to every component. ' +
        'Style through props and those variables only; do not write CSS that targets component class names.',
    },
  );

  server.registerTool(
    'list_categories',
    {
      title: 'List categories',
      description: 'List the CoderGallery categories and how many components each has.',
      inputSchema: {},
      annotations: { readOnlyHint: true, openWorldHint: false },
    },
    async () => {
      const { components } = await catalog();
      const counts = {};
      for (const c of components) counts[c.category] = (counts[c.category] ?? 0) + 1;
      return text(
        `${components.length} components:\n` + Object.entries(counts).map(([k, n]) => `- ${k}: ${n}`).join('\n') +
          '\n\nBuilding a page? Search for it in plain words (e.g. "landing page for a bakery") to get a section-by-section plan, and call get_theming for the shared colours and fonts.',
      );
    },
  );

  server.registerTool(
    'get_theming',
    {
      title: 'Get theming guide',
      description: 'The shared CSS variables (colours and fonts) that every CoderGallery component reads, with a copy-paste :root block and the rules for a consistent page. Call it once before building a page.',
      inputSchema: {},
      annotations: { readOnlyHint: true, openWorldHint: false },
    },
    async () => text(THEMING),
  );

  server.registerTool(
    'search_components',
    {
      title: 'Search components',
      description:
        'Find CoderGallery components that fit what the user wants, for example "hero for a SaaS landing page", "animated pricing", "text reveal" or "cursor effect". A whole-page request such as "landing page for a yoga studio" returns a section-by-section plan. Ask for templates to include them in a mixed catalog. Leave query empty to browse everything. The maximum limit is 100.',
      inputSchema: {
        query: z.string().optional().describe('What the user is looking for, in plain words.'),
        category: z.string().optional().describe('Only this category, e.g. Sections, Backgrounds, Text Animations, Cards & UI, Scroll & Cursor.'),
        limit: z.number().int().min(1).max(100).default(10).describe('How many results to return (maximum 100).'),
      },
      annotations: { readOnlyHint: true, openWorldHint: false },
    },
    async ({ query, category, limit }) => {
      const { components } = await catalog();
      const q = String(query ?? '').toLowerCase();
      const templatesOk = !q.trim() || components.every((c) => c.category === 'Templates') || wantsTemplate(q) || /^templates$/i.test(category ?? '');
      if (!category && isPageQuery(q) && recipe(components).length) return text(PAGE_GUIDE(components));
      const pool = templatesOk ? components : components.filter((c) => c.category !== 'Templates');
      const hits = rank(pool, query, category).slice(0, limit);
      if (!hits.length) return text(`No components match "${query ?? ''}". Try other words, or call list_categories.`);
      return text(
        hits
          .map((c) => `- ${c.name} (slug: ${c.slug}, ${c.category}${c.section ? ', full section' : ''}): ${c.description}`)
          .join('\n') + '\n\nCall get_component with a slug for its props and a usage example.',
      );
    },
  );

  server.registerTool(
    'get_component',
    {
      title: 'Get component details',
      description: 'Props, defaults, a usage example and install commands for one CoderGallery component.',
      inputSchema: { slug: z.string().describe('Component slug from search_components, e.g. orbit-hero.') },
      annotations: { readOnlyHint: true, openWorldHint: false },
    },
    async ({ slug }) => {
      const c = await findComponent(slug);
      if (!c) return notFound(slug);
      const props = c.props.map((p) => `| ${p.name} | ${p.type.replace(/\|/g, '\\|')} | ${p.default} | ${p.description} |`).join('\n');
      return text(
        `# ${c.name}\n${c.description}\n\nCategory: ${c.category}${c.section ? ' (full page section)' : ''}\nLive demo: ${c.url}\n\n` +
          `## Props\n| Prop | Type | Default | Description |\n| --- | --- | --- | --- |\n${props}\n\n` +
          `## Usage\n\`\`\`jsx\n${c.usage.trim()}\n\`\`\`\n\n` +
          (themed(c) ? `## Theming\nSet these once on :root so every section matches (details: get_theming):\n\`\`\`css\n${THEME_ROOT}\n\`\`\`\n\n` : '') +
          `## Install\n` +
          Object.keys(FLAVORS).map((f) => `- ${FLAVORS[f].label}: \`${installCommand(c.slug, f)}\``).join('\n') +
          `\n\nFiles land in <components dir>/${c.usage.match(/import (\w+)/)?.[1] ?? c.name.replace(/\s/g, '')}/. Zero dependencies besides React.`,
      );
    },
  );

  server.registerTool(
    'get_component_code',
    {
      title: 'Get component source code',
      description: 'The full source files of a CoderGallery component in the chosen flavour, to write into the project yourself.',
      inputSchema: { slug: z.string().describe('Component slug, e.g. orbit-hero.'), flavor: flavorSchema },
      annotations: { readOnlyHint: true, openWorldHint: false },
    },
    async ({ slug, flavor: asked }) => {
      const flavor = pickFlavor(asked, slug);
      const c = await findComponent(slug);
      if (!c) return notFound(slug);
      const item = await getJson(`/r/${c.slug}${FLAVORS[flavor].suffix}.json`);
      const files = item.files.map((f) => {
        const name = f.path.split('/').slice(-2).join('/');
        const lang = name.endsWith('.css') ? 'css' : name.endsWith('.tsx') ? 'tsx' : 'jsx';
        return `### ${name}\n\`\`\`${lang}\n${f.content.trim()}\n\`\`\``;
      });
      return text(
        `${c.name} (${FLAVORS[flavor].label}). Put these files next to each other, e.g. in src/components/${files.length ? item.files[0].path.split('/').slice(-2, -1)[0] : ''}/.\n\n${files.join('\n\n')}\n\n` +
          `Usage:\n\`\`\`jsx\n${c.usage.trim()}\n\`\`\`` +
          (themed(c) ? '\n\nTheming: set the shared --cg-* variables once on :root (call get_theming); style through props and those variables, not through these class names.' : '') +
          (flavor.endsWith('tw') ? '\n\nNeeds Tailwind CSS set up in the project. Keep the class names as they are.' : '\n\nKeep the CSS file next to the component and keep its class names.'),
      );
    },
  );

  server.registerTool(
    'get_install_command',
    {
      title: 'Get install command',
      description: 'The shadcn CLI command that adds a CoderGallery component to the project. Run it in the project root.',
      inputSchema: {
        slug: z.string().describe('Component slug, e.g. orbit-hero.'),
        flavor: flavorSchema,
        packageManager: z.enum(['npx', 'pnpm', 'yarn', 'bun']).default('npx').describe('Use the one the project already uses.'),
      },
      annotations: { readOnlyHint: true, openWorldHint: false },
    },
    async ({ slug, flavor: asked, packageManager }) => {
      const flavor = pickFlavor(asked, slug);
      const c = await findComponent(slug);
      if (!c) return notFound(slug);
      return text(
        `${installCommand(c.slug, flavor, packageManager)}\n\nThis adds ${c.name} (${FLAVORS[flavor].label}). If the project has no components.json yet, run \`npx shadcn@latest init\` first, or call get_component_code and write the files directly.`,
      );
    },
  );

  return server;
}
