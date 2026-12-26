// Pre-render entry: renders a route to HTML in Node. Used only by scripts/prerender.mjs.
import { StrictMode } from 'react';
import { prerenderToNodeStream } from 'react-dom/static';
import { renderToStaticMarkup } from 'react-dom/server';
import { SiteFooter } from '@/components/site/SiteFooter';
import { StaticRouter } from 'react-router-dom/server';
import App from './App';
import { ssrHead, type Head } from '@/lib/useSeo';
import { courseIndex, preloadAllCourses } from '@/lib/learn';
import { publishedCategoryPages } from '@/lib/categoryPages';
import { allComponents, filesFor, hasUiStyle, registry, sameInEveryStyle, SITE_URL, UI_STYLES } from '@/registry';

export { structuredData } from '@/lib/structuredData';
export { textFiles } from '@/lib/llmsText';

export function routes(): string[] {
  return [
    '/',
    '/components',
    '/components/introduction',
    '/components/installation',
    '/components/theming',
    ...publishedCategoryPages.map((p) => `/components/${p.slug}`),
    ...allComponents.map((r) => `/components/${r.slug}`),
    '/learn',
    ...courseIndex.flatMap((c) => [`/learn/${c.slug}`, ...c.modules.flatMap((m) => m.lessons.map((l) => `/learn/${c.slug}/${l.slug}`))]),
    '/playground',
    '/ai',
    '/links',
    '/about',
    '/founder',
    '/press',
    '/contact',
  ];
}

/** Machine-readable list of published components, with props and a usage example. Written to /r/catalog.json for the MCP server. */
export async function catalog() {
  const sources = await Promise.all(registry.map((item) => filesFor(item)));
  return {
    name: 'CoderGallery',
    homepage: SITE_URL,
    generatedAt: new Date().toISOString(),
    flavors: [
      { id: 'js-css', label: 'JavaScript + CSS', suffix: '' },
      { id: 'ts-css', label: 'TypeScript + CSS', suffix: '-ts' },
      { id: 'js-tw', label: 'JavaScript + Tailwind CSS', suffix: '-tw' },
      { id: 'ts-tw', label: 'TypeScript + Tailwind CSS', suffix: '-ts-tw' },
    ],
    styles: UI_STYLES.map((id) => ({ id, suffix: id === 'mechanical' ? '' : `-${id}` })),
    components: registry.map((r, i) => ({
      slug: r.slug,
      name: r.name,
      category: r.category,
      description: r.tagline,
      section: Boolean(r.section),
      styles: UI_STYLES.filter((ui) => hasUiStyle(r, ui)),
      ...(sameInEveryStyle(r) ? { sameInEveryStyle: true } : {}),
      ...(sources[i].uses.length ? { uses: sources[i].uses } : {}),
      isNew: Boolean(r.isNew),
      url: `${SITE_URL}/components/${r.slug}`,
      props: r.props.map(([name, type, defaultValue, description]) => ({ name, type, default: defaultValue, description })),
      usage: r.usage(r.defaults, r.defaults),
    })),
  };
}

let warm: Promise<void> | null = null;

export async function render(url: string): Promise<{ html: string; head: Head | null }> {
  await preloadAllCourses();
  // Lazy routes suspend the first time they render. Render one of each once and throw the result
  // away, so real pages come out as plain HTML instead of streaming placeholders and scripts.
  warm ??= (async () => {
    const lesson = courseIndex[0].modules[0].lessons[0].slug;
    for (const u of ['/playground', `/learn/${courseIndex[0].slug}/${lesson}`]) await renderRaw(u);
  })();
  await warm;
  return renderRaw(url);
}

async function renderRaw(url: string): Promise<{ html: string; head: Head | null }> {
  ssrHead.current = null;
  const { prelude } = await prerenderToNodeStream(
    <StrictMode>
      <StaticRouter location={url} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <App />
      </StaticRouter>
    </StrictMode>,
    // Never split big pages into streamed chunks: the output is a finished static file.
    { progressiveChunkSize: Number.MAX_SAFE_INTEGER },
  );
  let html = '';
  const dec = new TextDecoder();
  for await (const chunk of prelude as unknown as AsyncIterable<Uint8Array | string>) html += typeof chunk === "string" ? chunk : dec.decode(chunk, { stream: true });
  return { html, head: ssrHead.current };
}

/** The site footer as static HTML, for the WordPress theme (scripts/build-wp-theme.mjs). */
export function renderFooter(): string {
  return renderToStaticMarkup(
    <StaticRouter location="/blog/">
      <SiteFooter />
    </StaticRouter>,
  );
}
