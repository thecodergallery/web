import { useState, type CSSProperties } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, LayoutList, RotateCcw } from 'lucide-react';
import { useLibrary } from '@/components/gallery/useLibrary';
import { CopyButton } from '@/components/gallery/CopyButton';
import { FlavorSwitch } from '@/components/gallery/FlavorSwitch';
import { useFlavor } from '@/lib/flavor';
import { useSeo } from '@/lib/useSeo';
import { installCommand, isVisible, registry } from '@/registry';
import SplitFlap from '@/registry/components/SplitFlap.jsx';
import StatsBand from '@/registry/components/StatsBand.jsx';
import ContourCTA from '@/registry/components/ContourCTA.jsx';
import './ComponentGuides.css';

const runners = { npm: 'npx', pnpm: 'pnpm dlx', yarn: 'yarn dlx', bun: 'bunx --bun' };
const methods = ['shadcn CLI', 'Manual', 'AI editor'] as const;
const sample = 'HELLO';
const toWord = (value: string) =>
  value
    .toUpperCase()
    .replace(/[^A-Z0-9 .,:!?&/-]/g, '')
    .slice(0, 8);

function Example({ word }: { word: string }) {
  const [run, setRun] = useState(0);
  return (
    <div className="guide-example">
      <SplitFlap key={run} words={[word]} textColor="#FFBB38" stepMs={30} />
      <button className="lib-icon-btn" onClick={() => setRun(run + 1)} aria-label="Replay Split Flap">
        <RotateCcw size={16} />
      </button>
    </div>
  );
}

function Snippet({ label, text }: { label: string; text: string }) {
  return (
    <div className="guide-snippet">
      <div>
        <span>{label}</span>
        <CopyButton text={text} srLabel={`Copy ${label}`} className="lib-icon-btn" />
      </div>
      <pre>
        <code>{text}</code>
      </pre>
    </div>
  );
}

function Introduction() {
  const [input, setInput] = useState(sample);
  const word = input.trim() || sample;
  return (
    <>
      <p className="guide-lede">
        CoderGallery is a free collection of {registry.length} React components, sections and page templates. Try them
        here, then bring the source into your project. You can edit it and use it in personal or client work.
      </p>
      <section className="guide-demo">
        <Example word={word} />
        <div className="guide-demo-bar">
          <label>
            Display text
            <input
              value={input}
              placeholder={sample}
              maxLength={8}
              onFocus={(e) => e.target.select()}
              onChange={(e) => setInput(toWord(e.target.value))}
            />
          </label>
          <Link className="main-action" to={`/components/installation?word=${encodeURIComponent(word)}`}>
            Install Split Flap <ArrowRight size={16} />
          </Link>
        </div>
      </section>
      <section>
        <h2>Make a component your own</h2>
        <p>
          Type a word above to change the departure board. Open{' '}
          <Link to={`/components/split-flap?word=${encodeURIComponent(word)}`}>Split Flap</Link> to adjust the flip
          speed and colors. The Usage example updates as you go.
        </p>
        <p>
          Choose JavaScript or TypeScript and pair it with plain CSS or Tailwind. Your selection carries over to other
          components in this browser.
        </p>
      </section>
      <section>
        <h2>Where to start</h2>
        {[
          ['/components/backgrounds', 'Backgrounds', 'Give a hero a moving backdrop.'],
          ['/components/sections', 'Sections', 'Add a navbar, pricing table or FAQ to a page.'],
          ['/components/templates', 'Templates', 'Start with a complete site and preview it full screen.'],
          ['/ai', 'Use with AI', 'Connect your editor and ask it to add a component.'],
        ].filter(([to, name]) => to === '/ai' || registry.some((item) => item.category === name)).map(([to, name, description]) => (
          <Link key={to} className="guide-entry" to={to}>
            <strong>{name}</strong>
            <span>{description}</span>
            <ArrowUpRight size={17} />
          </Link>
        ))}
      </section>
      <nav className="guide-next">
        <Link to="/components">All components</Link>
        <Link to={`/components/installation?word=${encodeURIComponent(word)}`}>
          Installation <ArrowRight size={17} />
        </Link>
      </nav>
    </>
  );
}

function Installation() {
  const [params] = useSearchParams();
  const word = toWord(params.get('word') ?? '').trim() || sample;
  const [flavor, setFlavor] = useFlavor();
  const [method, setMethod] = useState<(typeof methods)[number]>('shadcn CLI');
  const [pm, setPm] = useState<keyof typeof runners>('npm');
  const ext = flavor.lang === 'ts' ? 'tsx' : 'jsx';
  const language = flavor.lang === 'ts' ? 'TypeScript' : 'JavaScript';
  const styling = flavor.styling === 'tw' ? 'Tailwind CSS' : 'plain CSS';
  const componentUrl = `/components/split-flap?tab=code&word=${encodeURIComponent(word)}`;
  const command = installCommand('split-flap', flavor).replace(/^npx/, runners[pm]);
  const usage = `'use client'

import SplitFlap from './components/SplitFlap/SplitFlap'

export default function Welcome() {
  return (
    <div style={{ fontSize: 'clamp(24px, 8vw, 56px)' }}>
      <SplitFlap words={[${JSON.stringify(word)}]} textColor="#FFBB38" stepMs={30} />
    </div>
  )
}`;
  return (
    <>
      <p className="guide-lede">
        Add Split Flap to an existing React app, then use the same steps for any component. Choose the language and
        styles your project uses.
      </p>
      <section>
        <h2>1. Choose your stack</h2>
        <FlavorSwitch value={flavor} onChange={setFlavor} />
        <p>
          {language} with {styling}.{' '}
          {flavor.styling === 'tw'
            ? 'Set up Tailwind CSS v3 or v4 first and make sure it scans the folder where you put the component.'
            : 'Your build tool needs to support CSS imports. Vite and Next.js support them out of the box.'}
        </p>
      </section>
      <section>
        <h2>2. Add the files</h2>
        <div className="lib-seg" role="group" aria-label="Installation method">
          {methods.map((m) => (
            <button className="lib-seg-btn" key={m} aria-pressed={method === m} onClick={() => setMethod(m)}>
              {m}
            </button>
          ))}
        </div>
        {method === 'shadcn CLI' && (
          <>
            <p>Open a terminal in your project root and choose your package manager.</p>
            <div className="lib-seg" role="group" aria-label="Package manager">
              {Object.keys(runners).map((name) => (
                <button
                  className="lib-seg-btn"
                  key={name}
                  aria-pressed={pm === name}
                  onClick={() => setPm(name as keyof typeof runners)}
                >
                  {name}
                </button>
              ))}
            </div>
            <p>
              If you already have <code>components.json</code>, skip initialization. Otherwise, initialize shadcn once
              in a compatible project. For a project without Tailwind, use Manual.
            </p>
            <Snippet label="Initialize shadcn" text={`${runners[pm]} shadcn@latest init`} />
            <Snippet label="Install Split Flap" text={command} />
          </>
        )}
        {method === 'Manual' && (
          <>
            <p>
              Open the <Link to={componentUrl}>Split Flap Code tab</Link>. In Source, copy <code>SplitFlap.{ext}</code>{' '}
              into <code>src/components/SplitFlap/</code>.
            </p>
            <p>
              {flavor.styling === 'css' ? (
                <>
                  Copy <code>SplitFlap.css</code> into the same folder. Keep the CSS import at the top of the component.
                </>
              ) : (
                'This variant includes the styles in the component. You only need the one file.'
              )}{' '}
              No animation package is required.
            </p>
          </>
        )}
        {method === 'AI editor' && (
          <>
            <p>
              <Link to="/ai">Connect your editor</Link> to CoderGallery’s MCP server, then paste this prompt in your
              project.
            </p>
            <Snippet
              label="Editor prompt"
              text={`Add Split Flap from CoderGallery using ${language} and ${styling}. Show the word "${word}" in amber (#FFBB38) with stepMs set to 30. Tell me where you placed the files.`}
            />
            <p>
              Without MCP, use <b>Copy for AI</b> on the <Link to={componentUrl}>component page</Link> to get the source
              and usage in one prompt.
            </p>
          </>
        )}
      </section>
      <section>
        <h2>3. Render it in your app</h2>
        <p>
          Save this example as <code>src/Welcome.{ext}</code> and render <code>&lt;Welcome /&gt;</code> in your page.
          Adjust the import if the CLI or your editor used a different folder.
        </p>
        <Snippet label={`Welcome.${ext}`} text={usage} />
        <p>
          Start your app with its usual dev command. The board should flip to <strong>{word}</strong> when it comes into
          view.
        </p>
        <Example word={word} />
      </section>
      <nav className="guide-next">
        <Link to="/components/introduction">
          <ArrowLeft size={16} /> Introduction
        </Link>
        <Link to="/components/theming">
          Theming <ArrowRight size={16} />
        </Link>
      </nav>
    </>
  );
}

type Palette = { name: string; theme: 'dark' | 'light'; vars: Record<string, string> };
const PALETTES: Palette[] = [
  {
    name: 'Dark editorial',
    theme: 'dark',
    vars: {
      '--cg-bg': '#0c0b0e',
      '--cg-fg': '#f7f4ef',
      '--cg-muted': '#bcb8c1',
      '--cg-card': '#19181d',
      '--cg-border': '#343139',
      '--cg-accent': '#cec2f7',
      '--cg-font-display': '"Instrument Serif", Georgia, serif',
      '--cg-font-body': '"Inter", Arial, sans-serif',
    },
  },
  {
    name: 'Warm light',
    theme: 'light',
    vars: {
      '--cg-bg': '#fffaf4',
      '--cg-fg': '#0f2a44',
      '--cg-muted': '#4f6478',
      '--cg-card': '#ffffff',
      '--cg-card-fg': '#0f2a44',
      '--cg-border': '#e6ddd2',
      '--cg-accent': '#14b8a6',
      '--cg-font-display': '"Fredoka", Arial, sans-serif',
      '--cg-font-body': '"Nunito Sans", Arial, sans-serif',
    },
  },
  {
    name: 'Olive studio',
    theme: 'light',
    vars: {
      '--cg-bg': '#f6f3ea',
      '--cg-fg': '#2f3a2c',
      '--cg-muted': '#6b7462',
      '--cg-card': '#596346',
      '--cg-card-fg': '#f6f3ea',
      '--cg-border': '#ddd8c8',
      '--cg-accent': '#c9d4a8',
      '--cg-ink': '#2f3a2c',
      '--cg-font-display': 'Georgia, serif',
      '--cg-font-body': 'system-ui, sans-serif',
    },
  },
];

const VARIABLES: [string, string][] = [
  ['--cg-bg', 'Section and page background.'],
  ['--cg-fg', 'Main text.'],
  ['--cg-muted', 'Secondary text: eyebrows, descriptions, captions.'],
  ['--cg-card', 'Cards, panels and the call-to-action card.'],
  ['--cg-card-fg', 'Optional. Text on --cg-card. Falls back to --cg-fg.'],
  ['--cg-border', 'Lines, borders and dividers.'],
  ['--cg-accent', 'Buttons, highlights and canvas effects. Use a six-digit hex for canvas and WebGL effects.'],
  ['--cg-ink', 'Optional. Dark text on accent fills and light panels.'],
  ['--cg-paper', 'Optional. Light text on dark ink fills.'],
  ['--cg-focus', 'Optional. Keyboard focus ring. Falls back to the text colour.'],
  ['--cg-font-display', 'Headings, titles, big numbers and wordmarks.'],
  ['--cg-font-body', 'Everything else. The display font falls back to it.'],
];

const HERO_VARS: [string, string][] = [
  ['--cg-hero-title-size', 'Headline size, e.g. clamp(48px, 7vw, 104px).'],
  ['--cg-hero-title-weight', 'Headline weight, e.g. 400 for a serif.'],
  ['--cg-hero-copy-width', 'Width of the headline and text block, e.g. 640px.'],
  ['--cg-hero-shade', 'The readability shading over the image, as a full background value.'],
];

const rootBlock = (p: Palette) => `:root {\n${Object.entries(p.vars).map(([k, v]) => `  ${k}: ${v};`).join('\n')}\n}`;

const SECTION_OVERRIDE = `/* Light text over the hero photo, an olive call-to-action card */
.hero-area {
  --cg-fg: #fbf8f1;
  --cg-muted: #e9e4d8;
  --cg-hero-shade: linear-gradient(90deg, rgb(20 24 16 / .75), transparent 75%);
}
.closing-cta {
  --cg-card: #596346;
  --cg-card-fg: #f6f3ea;
}`;

const SHADCN = `/* Tailwind + shadcn/ui: point the CoderGallery variables at your existing tokens */
:root {
  --cg-bg: var(--background);
  --cg-fg: var(--foreground);
  --cg-muted: var(--muted-foreground);
  --cg-card: var(--card);
  --cg-card-fg: var(--card-foreground);
  --cg-border: var(--border);
  --cg-accent: var(--primary);
  --cg-ink: var(--primary-foreground);
  --cg-font-display: var(--font-display, var(--font-sans));
  --cg-font-body: var(--font-sans);
}`;

const SECTION_USAGE = `<VideoHero theme="light" accent="#14b8a6" priority />
<ServicesGrid theme="light" accent="#14b8a6" decoration="none" />
<FAQStack theme="light" accent="#14b8a6" />`;

function VarTable({ rows }: { rows: [string, string][] }) {
  return (
    <dl className="guide-vars">
      {rows.map(([name, what]) => (
        <div key={name}>
          <dt>
            <code>{name}</code>
          </dt>
          <dd>{what}</dd>
        </div>
      ))}
    </dl>
  );
}

function Theming() {
  const [i, setI] = useState(0);
  const p = PALETTES[i]!;
  return (
    <>
      <p className="guide-lede">
        Every CoderGallery component reads the same set of CSS variables. Set them once on <code>:root</code> and
        every section shares one palette and one pair of fonts, with no CSS aimed at component class names.
      </p>
      {isVisible('stats-band') && isVisible('contour-cta') && <section className="guide-demo">
        <div className="guide-demo-bar">
          <div className="lib-seg" role="group" aria-label="Palette">
            {PALETTES.map((x, n) => (
              <button className="lib-seg-btn" key={x.name} aria-pressed={i === n} onClick={() => setI(n)}>
                {x.name}
              </button>
            ))}
          </div>
        </div>
        <div className="guide-theme-preview" style={p.vars as CSSProperties}>
          <StatsBand
            theme={p.theme}
            eyebrow=""
            title="One palette, every section"
            text=""
            stats={[
              { value: registry.length, suffix: '', label: 'Components', fill: 0.9 },
              { value: 4, suffix: '', label: 'Flavours', fill: 0.5 },
              { value: 1, suffix: '', label: 'Set of variables', fill: 0.25 },
              { value: 0, suffix: '', label: 'Class overrides', fill: 0.05 },
            ]}
          />
          <ContourCTA
            theme={p.theme}
            eyebrow=""
            title="Change the palette above."
            text="Both sections follow the same variables."
            primaryLabel="Copy the block"
            primaryHref="#root-block"
            secondaryLabel=""
          />
        </div>
      </section>}
      <section id="root-block">
        <h2>1. Set the variables once</h2>
        <p>
          Put this block in your global stylesheet and load the two fonts at page level, for example with
          Google Fonts or @fontsource. Unset variables keep each component's own look.
        </p>
        <Snippet label="global.css" text={rootBlock(p)} />
      </section>
      <section>
        <h2>2. Pass the same theme and accent</h2>
        <p>
          Give every section the same <code>theme</code> (<code>'dark'</code> or <code>'light'</code>) and the same{' '}
          <code>accent</code>, matching <code>--cg-accent</code>. Use <code>decoration="none"</code> to remove
          decorative gradients and glows. Readability shading stays on.
        </p>
        <Snippet label="Page.jsx" text={['video-hero', 'services-grid', 'faq-stack'].every(isVisible) ? SECTION_USAGE : `<${registry[0].file} theme="light" accent="#14b8a6" />`} />
      </section>
      <section>
        <h2>The variables</h2>
        <VarTable rows={VARIABLES} />
      </section>
      <section>
        <h2>Change one section</h2>
        <p>
          Variables inherit, so you can override them on a wrapper around any section. This is how you put light
          text over a photo or give one card its own colour.
        </p>
        <Snippet label="global.css" text={SECTION_OVERRIDE} />
      </section>
      {isVisible('video-hero') && <section>
        <h2>Video Hero options</h2>
        <p>
          <Link to="/components/video-hero">Video Hero</Link> also reads these. Set <code>priority</code> when the
          hero is the first thing on the page.
        </p>
        <VarTable rows={HERO_VARS} />
      </section>}
      <section>
        <h2>Tailwind and shadcn/ui projects</h2>
        <p>
          If your project already has design tokens, point the CoderGallery variables at them. The components then
          follow your theme, including dark mode.
        </p>
        <Snippet label="globals.css" text={SHADCN} />
      </section>
      <section>
        <h2>With an AI editor</h2>
        <p>
          The <Link to="/ai">CoderGallery MCP server</Link> gives your editor this guide through its{' '}
          <code>get_theming</code> tool, so it can set the variables for you.
        </p>
        <Snippet
          label="Editor prompt"
          text="Build a landing page with CoderGallery sections. Call get_theming first, set the --cg-* variables once on :root, and style through props and those variables only."
        />
      </section>
      <nav className="guide-next">
        <Link to="/components/installation">
          <ArrowLeft size={16} /> Installation
        </Link>
        <Link to="/components">
          All components <ArrowRight size={16} />
        </Link>
      </nav>
    </>
  );
}

function PublishedGuide({ installation }: { installation: boolean }) {
  const [flavor, setFlavor] = useFlavor();
  const item = registry[0];
  return (
    <>
      <p className="guide-lede">
        Browse <Link to="/components">{registry.length} React components</Link>.
        Open a preview to try its settings, then switch to Code for the matching source and usage example.
      </p>
      <section>
        <h2>Try {item.name}</h2>
        <p>{item.tagline}</p>
        <Link className="main-action" to={'/components/' + item.slug}>Open preview</Link>
      </section>
      {installation && <section>
        <h2>Install with shadcn</h2>
        <p>Choose your language and styling, then run the command in your project. It includes any required sections.</p>
        <FlavorSwitch value={flavor} onChange={setFlavor} />
        <Snippet label="Terminal" text={installCommand(item.slug, flavor)} />
        <p>For manual setup, open <Link to={'/components/' + item.slug + '?tab=code'}>Code</Link> and follow the source and usage instructions.</p>
      </section>}
      <nav className="guide-next">
        <Link to={installation ? '/components/theming' : '/components/installation'}>{installation ? 'Theming' : 'Installation'}</Link>
      </nav>
    </>
  );
}

export default function ComponentGuide({ page }: { page: 'introduction' | 'installation' | 'theming' }) {
  const title = { introduction: 'Introduction', installation: 'Installation', theming: 'Theming' }[page];
  const { openBrowse } = useLibrary();
  useSeo(
    `${title} · React components | CoderGallery`,
    {
      introduction: 'Explore free React components and customize your first live example in CoderGallery.',
      installation: 'Install CoderGallery React components using the shadcn CLI, manual copy or an AI editor with JavaScript, TypeScript, CSS or Tailwind.',
      theming: 'Theme every CoderGallery component at once with shared CSS variables for colours and fonts, in plain CSS, Tailwind or shadcn/ui projects.',
    }[page],
    `/components/${page}`,
  );
  return (
    <article className="component-guide">
      <div className="lib-crumbs">
        <Link to="/components">Components</Link>
        <span aria-hidden="true">/</span>
        <span>{title}</span>
        <button type="button" onClick={openBrowse} className="lib-browse ml-auto lg:!hidden">
          <LayoutList size={14} /> Browse
        </button>
      </div>
      <h1 className="lib-title">{title}</h1>
      {page !== 'theming' && !isVisible('split-flap') ? (
        <PublishedGuide installation={page === 'installation'} />
      ) : page === 'introduction' ? <Introduction /> : page === 'installation' ? <Installation /> : <Theming />}
    </article>
  );
}
