// The CoderGallery MCP server: tools that find, explain and install CoderGallery components.
// Data comes from the live site (https://codergallery.com/r/...), so new components show up without a new release.
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';

export const VERSION = '1.6.2';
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

// The looks a component can be installed in. The catalog says per component which ones exist.
const STYLES = {
  mechanical: { suffix: '', label: 'Mechanical', about: 'the default: solid edges and keys that press' },
  glass: { suffix: '-glass', label: 'Glass', about: 'see-through panels over a picture with bold shapes' },
  soft: { suffix: '-soft', label: 'Soft', about: 'raised cushions, gentle shadows and buttons that squash' },
};
const styleSchema = z
  .enum(['mechanical', 'glass', 'soft'])
  .optional()
  .describe('UI style: mechanical (default), glass (see-through panels, glassmorphism) or soft (raised cushions, soft UI). Use the same one for every component on a page. The user picks it: for a whole page, only send a style the user named, or leave it out to get the question to ask them.');
const STYLE_LIST = Object.entries(STYLES).map(([id, s]) => `- ${id}: ${s.about}`).join('\n');

/** What a file is, e.g. "Soft, TypeScript + CSS". Without the look when the component has only one. */
const labelOf = (c, style, flavor) => `${c.styles?.length > 1 ? `${STYLES[style].label}, ` : ''}${FLAVORS[flavor].label}`;

// Words that ask for a look. "Soft glow" and the like describe an effect, not a style.
const STYLE_WORDS = {
  glass: /\b(liquid glass|glass(y|morphism|morphic)?|frosted)\b/g,
  soft: /\b(neumorphi(sm|c)|soft(?! (glow|light|shadow|gradient|focus|blur|trail|background|colou?r|edge)))\b/g,
  mechanical: /\bmechanical(?! keyboard)\b/g,
};
function styleIn(query) {
  for (const [style, re] of Object.entries(STYLE_WORDS)) {
    const rest = query.replace(re, ' ');
    if (rest !== query) return { style, rest: rest.replace(/\b(ui|style|styled|look|theme)\b/g, ' ').replace(/\s+/g, ' ').trim() };
  }
  return { rest: query };
}

// In a page request a bare "glass" or "soft" can be the business (glass repair, soft drinks), so there the look must be named as one.
const PAGE_STYLE = [
  ['glass', /\b(glassmorphi(sm|c)|liquid glass|glassy?[- ](ui|styled?|look|theme|design)|(in|using) (the )?glass(?=$|[,.;]| (and|dark|light)\b))/],
  ['soft', /\b(neumorphi(sm|c)|soft[- ](ui|styled?|look|theme|design)|(in|using) (the )?soft(?=$|[,.;]| (and|dark|light)\b))/],
  ['mechanical', /\bmechanical[- ](ui|styled?|look|theme|design)|\b(in|using) (the )?mechanical(?=$|[,.;]| (and|dark|light)\b)/],
];
const pageStyleIn = (query) => PAGE_STYLE.find(([, re]) => re.test(query))?.[0];

/** What the AI does when a whole page is wanted and nobody picked a look. */
const ASK_STYLE =
  `UI STYLE FIRST: a page is built in one UI style, and the user picks it. If the user already named one, call search_components again with it as style. If the project already has CoderGallery components, keep their style. Otherwise, before you write any code, ask the user this one question and wait for the answer:\n` +
  `"Which look do you want: Mechanical (solid edges, buttons that press), Glass (see-through panels over bold shapes) or Soft (raised cushions, gentle shadows)?"\n` +
  `If you cannot ask, or the user leaves it to you, pick the one that suits the business (for example Mechanical for tech and tools, Glass for events, music and nightlife, Soft for wellness, family and care), use it for every section. Then end your final message to the user with this line, filled in: "Built in the CoderGallery <style> look. It also comes in <the other two>: tell me if you want to switch."`;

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
  --cg-font-mono: "Geist Mono", ui-monospace, monospace; /* rolling numbers and small technical labels */
}`;

// Glass and Soft have colours of their own. The Mechanical ones above would flatten their layers.
const STYLE_COLORS = {
  glass: { dark: ['#10151f', '#ffffff', '#dde3ee', '#18202f'], light: ['#e3e9f4', '#0e1524', '#3b4760', '#ffffff'] },
  soft: { dark: ['#1c1d21', '#f5f5f7', '#b9bbc4', '#282a30'], light: ['#ebebef', '#1b1c22', '#54565f', '#f8f8fa'] },
};
function themeRoot(style = 'mechanical') {
  if (!STYLE_COLORS[style]) return THEME_ROOT;
  const { dark, light } = STYLE_COLORS[style];
  const names = ['--cg-bg', '--cg-fg', '--cg-muted', '--cg-card'];
  return `:root {
  /* These are the ${STYLES[style].label} colours for theme="dark". Leave them out to keep them, or put your own here. */
${names.map((n, i) => `  ${n}: ${dark[i]};`).join('\n')}
  --cg-accent: #ff5a1f;
${style === 'glass' ? '  /* The shapes behind the glass take their colours from --cg-accent. Keep them: on a plain page the panels look flat without them.\n     Only when the page has its own photo or gradient behind the sections, add --cg-glass-backdrop: none; */\n' : ''}  --cg-font-display: "Geist", ui-sans-serif, sans-serif;
  --cg-font-body: "Geist", ui-sans-serif, sans-serif;
  --cg-font-mono: "Geist Mono", ui-monospace, monospace; /* rolling numbers and small technical labels */
}
/* For theme="light" use: ${names.map((n, i) => `${n}: ${light[i]}`).join('; ')} */`;
}

const THEMING = (style) => `# Theming a CoderGallery page

Set the shared CSS variables ONCE, on :root or a page wrapper. Every component reads them, so all sections share one palette and one pair of fonts. Unset variables keep each component's own look.

\`\`\`css
${themeRoot(style)}
\`\`\`

## UI styles
${STYLE_LIST}
Use one for the whole page (the user picks: ask if they have not named one) and pass it as \`style\` to get_component, get_component_code and get_install_command. Props and usage are the same in all three.${style ? '' : ' Glass and Soft have their own colours: call get_theming with that style for the right block.'}

Rules that keep a page consistent:
- Pass the same \`theme\` ('dark' or 'light') and \`accent\` to every component, and match --cg-accent to that accent.
- Give the page itself the same ground: \`body { background: var(--cg-bg); color: var(--cg-fg); }\`.
- Light page: light --cg-bg and --cg-card, dark --cg-fg. Dark page: the opposite. Keep text readable on --cg-card (set --cg-card-fg if needed).
- Load the two fonts at page level (e.g. @fontsource or Google Fonts) and name them in --cg-font-display and --cg-font-body. Numbers and small labels use a monospaced font: for a classic or elegant brand, set --cg-font-mono to the body font.
- \`decoration="none"\` removes decorative gradients and glows. Readability shading stays.
- Video hero only (optional): --cg-hero-title-size, --cg-hero-title-weight, --cg-hero-copy-width and --cg-hero-shade (a full background value, e.g. a left-to-right gradient when the copy sits on the left).
- Sections line up by themselves: the same page width, side and top spacing and heading size. To change them for the whole page, set --cg-section-max (1240px), --cg-section-x, --cg-section-y and --cg-title-size on :root.
- Sections take an \`id\` for anchor links. With a sticky navbar, add \`html { scroll-padding-top: 96px; }\`.
- Style through props and these variables. Do not write CSS that targets component class names or edit component files; if a prop is missing, keep the default.`;

// The usual order of a landing page, with the CoderGallery sections that fit each step.
const PAGE_RECIPE = [
  ['Announcement bar (optional; use it for any thin strip of text above the navbar)', ['announcement-bar']],
  ['Navbar', ['morphing-navbar']],
  ['Hero', ['video-hero', 'orbit-hero', 'product-reveal-hero', 'glyph-hero', 'terminal-hero', 'departure-board-hero', 'prompt-hero', 'waitlist-hero']],
  ['Logos / trust (optional)', ['logo-marquee']],
  ['Features or services', ['bento-features', 'feature-tabs', 'services-grid', 'integrations-grid']],
  ['How it works', ['how-it-works-steps', 'scroll-timeline']],
  ['Proof: numbers, work, people', ['stats-band', 'gallery-masonry', 'case-study-showcase', 'team-grid', 'before-after-slider']],
  ['Testimonials', ['testimonial-columns', 'video-testimonials']],
  ['Pricing or booking', ['odometer-pricing', 'usage-pricing', 'comparison-table', 'booking-widget', 'restaurant-menu']],
  ['FAQ', ['faq-stack']],
  ['Call to action or contact', ['contour-cta', 'keycap-cta', 'newsletter-signup', 'contact-section', 'locations-hours']],
  ['Only when the business needs it (optional)', ['event-schedule', 'careers-board', 'blog-grid', 'changelog', 'podcast-player', 'globe-reach', 'horizontal-showcase', 'product-configurator', 'status-board', 'cookie-banner']],
  ['Footer', ['wordmark-footer']],
];

const PAGE_WORDS = /\b(landing|website|site|homepage|home page|page|one[- ]pager|webpage)\b/;
const wantsTemplate = (q) => /\btemplates?\b|\bfull[- ]?site\b|\bwhole site\b/.test(q);
const isPageQuery = (q) => PAGE_WORDS.test(q) && !wantsTemplate(q) && !/\b(404|not found|sign[- ]?in|login)\b/.test(q);

/** The look to use for a component, with a line for the AI when it can't have the one asked for. */
function pickStyle(c, asked, slug) {
  const named = String(slug).trim().toLowerCase().match(/-(glass|soft)(-(ts-tw|ts|tw))?$/)?.[1];
  const style = asked ?? named ?? 'mechanical';
  if (style === 'mechanical' || c.styles?.includes(style)) return { style, note: '' };
  const why =
    c.category === 'Templates' ? 'templates keep their own design'
    : c.sameInEveryStyle ? `it looks the same in every style, so this fits a ${STYLES[style].label} page as it is`
    : 'it has not been made in that style yet';
  return { style: 'mechanical', note: `${c.name} has no separate ${STYLES[style].label} version: ${why}.` };
}

// Panels fill the box they are in and have no outer space, so on a page they need a section around them.
const PANELS = new Set(['kanban-board', 'chart-reveal', 'step-form', 'upload-dropzone', 'code-diff', 'code-tabs', 'terminal', 'onboarding-checklist', 'poll-card', 'moodboard-canvas', 'expanding-panels', 'carousel', 'lens-bars', 'lens-reveal', 'color-picker', 'product-tour', 'toast-stack']);
const kindOf = (c) => (PANELS.has(c.slug) ? 'panel, needs a wrapper' : c.section ? 'full section' : '');
const PLACEMENT = 'Placement: this is a panel, not a full-width section. It fills its container and has no space around it. On a page, wrap it: `<section style={{ background: \'var(--cg-bg)\', padding: \'var(--cg-section-y, clamp(64px, 9vw, 120px)) var(--cg-section-x, clamp(20px, 5vw, 56px))\' }}><div style={{ maxWidth: 1128, margin: \'0 auto\' }}>…</div></section>`, with a heading above it. Small ones (poll, form, dropzone, checklist) look best centred or two side by side.';

function recipe(components) {
  const bySlug = new Map(components.map((c) => [c.slug, c]));
  return PAGE_RECIPE.map(([step, slugs]) => {
    const found = slugs.filter((s) => bySlug.has(s));
    return found.length ? `${step}: ${found.map((s) => `${s} (${bySlug.get(s).name})`).join(', ')}` : null;
  }).filter(Boolean);
}

const PAGE_GUIDE = (components, style) =>
  (style ? '' : `${ASK_STYLE}\n\n`) +
  `Build the page from these CoderGallery sections, top to bottom. Use one for every step (skip only the steps marked optional), and hand-build a section only when none of the listed ones fits:\n` +
  recipe(components).map((l, i) => `${i + 1}. ${l}`).join('\n') +
  `\n\nGive every section the same theme and accent, and set the shared --cg-* variables once on :root (call get_theming${style ? ` with style "${style}"` : ''} for the copy-paste block). ` +
  (style
    ? `Did the user choose ${STYLES[style].label}, in their request or in answer to your question? If you chose it for them, ask them now, before you write code: Mechanical, Glass or Soft? If you cannot ask, keep it and end your final message with: "Built in the CoderGallery ${STYLES[style].label} look. It also comes in ${Object.values(STYLES).filter((s) => s !== STYLES[style]).map((s) => s.label).join(' and ')}: tell me if you want to switch."\nThe page is in the ${STYLES[style].label} style: pass style "${style}" to get_component, get_component_code and get_install_command for every section. `
    : `Once the style is known, pass it as style to get_theming, get_component, get_component_code and get_install_command for every section. Never mix styles on one page. `) +
  `Then call get_component for each slug.`;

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
  const key = String(slug).trim().toLowerCase().replace(/^@codergallery\//, '').replace(/-(ts-tw|ts|tw)$/, '').replace(/-(glass|soft)$/, '');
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

const installCommand = (slug, flavor, pm = 'npx', style = 'mechanical') => {
  const runner = { npx: 'npx', pnpm: 'pnpm dlx', yarn: 'yarn dlx', bun: 'bunx --bun' }[pm] ?? 'npx';
  // @codergallery is in shadcn's registry directory, so the CLI resolves the name without any setup.
  return `${runner} shadcn@latest add @codergallery/${slug}${STYLES[style].suffix}${FLAVORS[flavor].suffix}`;
};

export function createServer() {
  const server = new McpServer(
    { name: 'codergallery', title: 'CoderGallery', version: VERSION, websiteUrl: SITE },
    {
      instructions:
        'CoderGallery is a free library of animated React components and full page sections (heroes, CTA banners, pricing, FAQ, navbars, footers, backgrounds, text animations). ' +
        'Use search_components to find candidates, get_component for props and a usage example, then get_install_command and run it in the user\'s project (it needs the shadcn CLI, which runs through npx), or get_component_code to write the files yourself. ' +
        'Pick the flavour that matches the project: TypeScript or JavaScript, Tailwind or plain CSS. Components have zero dependencies besides React.\n\n' +
        'UI styles: components come in three looks, mechanical (default), glass and soft. When the user names one (also "glassmorphism" or "soft UI"), pass it as style to every tool. When the user wants a whole page or website and has not named one, ask which of the three they want before you build. If you cannot ask, or they leave it to you, pick the one that suits the business and tell them. Use one style for the whole page and never mix them.\n\n' +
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
          `\n\nUI styles:\n${STYLE_LIST}` +
          '\n\nBuilding a page? Search for it in plain words (e.g. "landing page for a bakery") to get a section-by-section plan, and call get_theming for the shared colours and fonts.',
      );
    },
  );

  server.registerTool(
    'get_theming',
    {
      title: 'Get theming guide',
      description: 'The shared CSS variables (colours and fonts) that every CoderGallery component reads, with a copy-paste :root block, the three UI styles and the rules for a consistent page. Call it once before building a page.',
      inputSchema: { style: styleSchema },
      annotations: { readOnlyHint: true, openWorldHint: false },
    },
    async ({ style }) => text(THEMING(style)),
  );

  server.registerTool(
    'search_components',
    {
      title: 'Search components',
      description:
        'Find CoderGallery components that fit what the user wants, for example "hero for a SaaS landing page", "animated pricing", "text reveal" or "cursor effect". A whole-page request such as "landing page for a yoga studio" returns a section-by-section plan. Ask for templates to include them in a mixed catalog. The query can name a UI style ("pricing in soft", "glassmorphism navbar"). Leave query empty to browse everything. The maximum limit is 100.',
      inputSchema: {
        query: z.string().optional().describe('What the user is looking for, in plain words.'),
        category: z.string().optional().describe('Only this category, e.g. Sections, Backgrounds, Text Animations, Cards & UI, Scroll & Cursor.'),
        style: styleSchema,
        limit: z.number().int().min(1).max(100).default(10).describe('How many results to return (maximum 100).'),
      },
      annotations: { readOnlyHint: true, openWorldHint: false },
    },
    async ({ query, category, style: asked, limit }) => {
      const { components } = await catalog();
      const raw = String(query ?? '').toLowerCase();
      const found = styleIn(raw);
      const style = asked ?? found.style;
      const q = found.rest;
      const templatesOk = !q.trim() || components.every((c) => c.category === 'Templates') || wantsTemplate(q) || /^templates$/i.test(category ?? '');
      if (!category && isPageQuery(raw) && recipe(components).length) return text(PAGE_GUIDE(components, asked ?? pageStyleIn(raw)));
      const pool = templatesOk ? components : components.filter((c) => c.category !== 'Templates');
      let hits = rank(pool, q, category).slice(0, limit);
      if (!hits.length) hits = rank(pool, raw, category).slice(0, limit);
      if (!hits.length) return text(`No components match "${query ?? ''}". Try other words, or call list_categories.`);
      return text(
        hits
          .map((c) => `- ${c.name} (slug: ${c.slug}, ${c.category}${kindOf(c) ? `, ${kindOf(c)}` : ''}${style && style !== 'mechanical' && !c.styles?.includes(style) ? `, no separate ${STYLES[style].label} version` : ''}): ${c.description}`)
          .join('\n') +
          `\n\nCall get_component with a slug${style && style !== 'mechanical' ? ` and style "${style}"` : ''} for its props and a usage example.`,
      );
    },
  );

  server.registerTool(
    'get_component',
    {
      title: 'Get component details',
      description: 'Props, defaults, a usage example and install commands for one CoderGallery component.',
      inputSchema: { slug: z.string().describe('Component slug from search_components, e.g. orbit-hero.'), style: styleSchema },
      annotations: { readOnlyHint: true, openWorldHint: false },
    },
    async ({ slug, style: asked }) => {
      const c = await findComponent(slug);
      if (!c) return notFound(slug);
      const { style, note } = pickStyle(c, asked, slug);
      const others = (c.styles ?? []).filter((s) => s !== style);
      const props = c.props.map((p) => `| ${p.name} | ${p.type.replace(/\|/g, '\\|')} | ${p.default} | ${p.description} |`).join('\n');
      return text(
        `# ${c.name}\n${c.description}\n\nCategory: ${c.category}${c.section && !PANELS.has(c.slug) ? ' (full page section)' : ''}${PANELS.has(c.slug) ? `\n${PLACEMENT}` : ''}${c.styles?.length > 1 ? `\nUI style: ${STYLES[style].label}` : ''}${others.length ? ` (also comes in ${others.map((s) => STYLES[s].label).join(' and ')}: call again with style)` : ''}\nLive demo: ${c.url}\n${note ? `\n${note}\n` : ''}\n` +
          `## Props\n| Prop | Type | Default | Description |\n| --- | --- | --- | --- |\n${props}\n\n` +
          `## Usage\n\`\`\`jsx\n${c.usage.trim()}\n\`\`\`\n\n` +
          (themed(c) ? `## Theming\nSet these once on :root so every section matches (details: get_theming):\n\`\`\`css\n${themeRoot(asked ?? style)}\n\`\`\`\n\n` : '') +
          `## Install\n` +
          Object.keys(FLAVORS).map((f) => `- ${FLAVORS[f].label}: \`${installCommand(c.slug, f, 'npx', style)}\``).join('\n') +
          `\n\nFiles land in <components dir>/${c.usage.match(/import (\w+)/)?.[1] ?? c.name.replace(/\s/g, '')}/. Zero dependencies besides React.`,
      );
    },
  );

  server.registerTool(
    'get_component_code',
    {
      title: 'Get component source code',
      description: 'The full source files of a CoderGallery component in the chosen flavour, to write into the project yourself.',
      inputSchema: { slug: z.string().describe('Component slug, e.g. orbit-hero.'), flavor: flavorSchema, style: styleSchema },
      annotations: { readOnlyHint: true, openWorldHint: false },
    },
    async ({ slug, flavor: asked, style: askedStyle }) => {
      const flavor = pickFlavor(asked, slug);
      const c = await findComponent(slug);
      if (!c) return notFound(slug);
      const { style, note } = pickStyle(c, askedStyle, slug);
      const item = await getJson(`/r/${c.slug}${STYLES[style].suffix}${FLAVORS[flavor].suffix}.json`);
      const files = item.files.map((f) => {
        const name = f.path.split('/').slice(-2).join('/');
        const lang = name.endsWith('.css') ? 'css' : name.endsWith('.tsx') ? 'tsx' : 'jsx';
        return `### ${name}\n\`\`\`${lang}\n${f.content.trim()}\n\`\`\``;
      });
      return text(
        `${note ? `${note}\n\n` : ''}${c.name} (${labelOf(c, style, flavor)}). Put these files next to each other, e.g. in src/components/${files.length ? item.files[0].path.split('/').slice(-2, -1)[0] : ''}/.\n\n${files.join('\n\n')}\n\n` +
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
        style: styleSchema,
        packageManager: z.enum(['npx', 'pnpm', 'yarn', 'bun']).default('npx').describe('Use the one the project already uses.'),
      },
      annotations: { readOnlyHint: true, openWorldHint: false },
    },
    async ({ slug, flavor: asked, style: askedStyle, packageManager }) => {
      const flavor = pickFlavor(asked, slug);
      const c = await findComponent(slug);
      if (!c) return notFound(slug);
      const { style, note } = pickStyle(c, askedStyle, slug);
      return text(
        `${installCommand(c.slug, flavor, packageManager, style)}\n\nThis adds ${c.name} (${labelOf(c, style, flavor)}).${note ? ` ${note}` : ''}${style !== 'mechanical' ? ' If another style of it is already in the project, add --overwrite: they use the same folder.' : ''} If the project has no components.json yet, run \`npx shadcn@latest init\` first, or call get_component_code and write the files directly.`,
      );
    },
  );

  return server;
}
