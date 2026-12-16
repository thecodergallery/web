import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, LayoutList, RotateCcw } from 'lucide-react';
import { useLibrary } from '@/components/gallery/LibraryLayout';
import { CopyButton } from '@/components/gallery/CopyButton';
import { FlavorSwitch } from '@/components/gallery/FlavorSwitch';
import { useFlavor } from '@/lib/flavor';
import { useSeo } from '@/lib/useSeo';
import { installCommand, registry } from '@/registry';
import SplitFlap from '@/registry/components/SplitFlap.jsx';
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
          ['/components?category=Backgrounds', 'Backgrounds', 'Give a hero a moving backdrop.'],
          ['/components?category=Sections', 'Sections', 'Add a navbar, pricing table or FAQ to a page.'],
          ['/components?category=Templates', 'Templates', 'Start with a complete site and preview it full screen.'],
          ['/ai', 'Use with AI', 'Connect your editor and ask it to add a component.'],
        ].map(([to, name, description]) => (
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
        <Link to="/components">
          All components <ArrowRight size={16} />
        </Link>
      </nav>
    </>
  );
}

export default function ComponentGuide({ page }: { page: 'introduction' | 'installation' }) {
  const intro = page === 'introduction';
  const title = intro ? 'Introduction' : 'Installation';
  const { openBrowse } = useLibrary();
  useSeo(
    `${title} · React components | CoderGallery`,
    intro
      ? 'Explore free React components and customize your first live example in CoderGallery.'
      : 'Install CoderGallery React components using the shadcn CLI, manual copy or an AI editor with JavaScript, TypeScript, CSS or Tailwind.',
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
      {intro ? <Introduction /> : <Installation />}
    </article>
  );
}
