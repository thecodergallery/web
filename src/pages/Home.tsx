import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  CodeXml,
  Layers,
  LayoutTemplate,
  MousePointer2,
  Box,
  Sparkles,
  Type,
  Shapes,
  Palette,
  Pause,
  Play,
  Plus,
  Terminal,
  WandSparkles,
} from 'lucide-react';
import { aiPrompt, getItem, installCommand, registry } from '@/registry';
import KineticKnot from '@/registry/components/KineticKnot.jsx';
import SplitFlap from '@/registry/components/SplitFlap.jsx';
import { LivePreview, pad } from '@/components/gallery/ComponentCard';
import { TemplatePreviewLink } from '@/components/gallery/TemplatePreviewLink';
import { CopyButton } from '@/components/gallery/CopyButton';
import { LatestPosts } from '@/components/site/LatestPosts';
import { INSTAGRAM } from '@/components/site/SiteNav';
import { useSeo } from '@/lib/useSeo';
import { courseIndex, lessonCount } from '@/lib/learn';

const materials = [
  ['Cobalt', '#103CFF'],
  ['Vermilion', '#FF4823'],
  ['Jade', '#00BC86'],
  ['Graphite', '#414451'],
];
const selections = [
  ['silk-current', 'elastic-letters', 'card-stack', 'tactile-keys'],
  ['split-flap', 'wave-lines', 'tilt-card', 'scramble-text'],
  ['kinetic-knot', 'terminal', 'liquid-gradient', 'dock'],
];
const rooms = [
  { name: 'Backgrounds', slug: 'aurora', icon: Palette },
  { name: 'Text Animations', slug: 'rotating-text', icon: Type },
  { name: 'Cards & UI', slug: 'card-stack', icon: Shapes },
  { name: 'Scroll & Cursor', slug: 'velocity-marquee', icon: MousePointer2 },
  { name: 'Sections', slug: 'departure-board-hero', icon: Layers },
  { name: 'Templates', slug: 'dental-clinic-template', icon: LayoutTemplate },
];

function Sculpture() {
  const [paint, setPaint] = useState(0);
  const [paused, setPaused] = useState(false);
  return (
    <div className="sculpture">
      <div className="sculpture-stage">
        <KineticKnot color={materials[paint][1]} speed={paused ? 0 : 0.85} />
      </div>
      <div className="art-tools">
        <Link to="/components/kinetic-knot">
          <Box size={15} /> Kinetic Knot <ArrowUpRight size={13} />
        </Link>
        <div role="group" aria-label="Knot colour">
          {materials.map(([name, color], i) => (
            <button key={name} onClick={() => setPaint(i)} aria-label={name} title={name} aria-pressed={paint === i}>
              <span style={{ backgroundColor: color }} />
            </button>
          ))}
        </div>
        <button
          onClick={() => setPaused(!paused)}
          className="motion-button"
          aria-label={paused ? 'Play motion' : 'Pause motion'}
        >
          {paused ? <Play size={14} fill="currentColor" /> : <Pause size={14} fill="currentColor" />}
        </button>
      </div>
    </div>
  );
}

function Featured() {
  const [page, setPage] = useState(0);
  const turn = (step: number) => setPage((p) => (p + step + selections.length) % selections.length);
  return (
    <section className="featured gallery-width" aria-labelledby="featured-heading">
      <div className="feature-heading">
        <h2 id="featured-heading">
          <svg width="25" height="25" viewBox="0 0 32 32" aria-hidden="true">
            {Array.from({ length: 6 }, (_, i) => (
              <path
                key={i}
                d="M16 0v32"
                stroke="currentColor"
                strokeWidth="3.6"
                transform={`rotate(${i * 30} 16 16)`}
              />
            ))}
          </svg>
          Featured components
        </h2>
        <div>
          <Link to="/components">
            View all <ArrowUpRight size={16} />
          </Link>
          <button onClick={() => turn(-1)} aria-label="Previous featured components">
            <ChevronLeft size={18} />
          </button>
          <button onClick={() => turn(1)} aria-label="Next featured components">
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
      <div className="feature-grid" aria-live="polite">
        {selections[page].map((slug) => {
          const item = getItem(slug)!;
          return (
            <article key={slug} className="showpiece group">
              <div className="tile">
                <LivePreview item={item} zoom={slug === 'terminal' ? 0.52 : 0.76} />
                <span className="tile-go" aria-hidden>
                  <ArrowUpRight size={16} />
                </span>
              </div>
              <h3>{item.name}</h3>
              <p>{item.category}</p>
              <Link to={'/components/' + slug} className="tile-link" aria-label={item.name} />
            </article>
          );
        })}
      </div>
    </section>
  );
}

function Collection() {
  const [selected, select] = useState(0);
  const room = rooms[selected];
  const sample = getItem(room.slug)!;
  return (
    <section className="collection-band">
      <div className="gallery-width collection-layout">
        <div>
          <h2 className="gallery-title">Browse by category</h2>
          <div className="room-list">
            {rooms.map(({ name, icon: Icon }, i) => (
              <button key={name} onClick={() => select(i)} aria-pressed={i === selected}>
                <Icon size={19} /> {name}
                <span>{pad(registry.filter((r) => r.category === name).length)}</span>
                <ArrowRight size={18} />
              </button>
            ))}
          </div>
        </div>
        <div className="room-sample">
          <div className="tile" key={room.slug}>
            <LivePreview item={sample} zoom={sample.section || sample.category === 'Templates' ? 0.48 : 0.95} />
            <Link className="tile-link" aria-label={'Open ' + sample.name} to={'/components/' + sample.slug} />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 pt-4">
            <Link to={'/components/' + sample.slug} className="h-link">
              {sample.name} <ArrowUpRight size={16} />
            </Link>
            <Link to={'/components?category=' + encodeURIComponent(room.name)} className="h-link text-sm">
              All {room.name.toLowerCase()} <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

const templates = [
  ['agency-template', 'Showcase client work and let visitors build a project brief.'],
  ['saas-template', 'Demo your product and compare monthly and yearly plans.'],
  ['portfolio-template', 'Share selected work, experience and writing in one place.'],
];

function Templates() {
  const count = registry.filter((item) => item.category === 'Templates').length;
  return (
    <section className="gallery-width template-showcase" aria-labelledby="templates-heading">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <h2 className="gallery-title" id="templates-heading">Start with a template</h2>
        <Link to="/components?category=Templates" className="h-link text-sm">
          View all {count} templates <ArrowUpRight size={16} />
        </Link>
      </div>
      <div className="template-grid">
        {templates.map(([slug, description]) => {
          const item = getItem(slug)!;
          return (
            <article key={slug} className="showpiece">
              <Link to={'/components/' + slug} className="block">
                <img className="tile" src={'/templates/' + slug + '.webp'} alt="" width="1160" height="760" loading="lazy" />
                <h3>{item.name}</h3>
                <p>{description}</p>
              </Link>
              <TemplatePreviewLink item={item} className="h-link mt-2 min-h-8 text-sm" />
            </article>
          );
        })}
      </div>
    </section>
  );
}

const inks = [
  ['Amber', '#FFBB38'],
  ['Mint', '#66E7BB'],
  ['Lilac', '#C3ACFF'],
  ['Coral', '#FF796A'],
];

function FlapStudio() {
  const [message, setMessage] = useState('GALLERY');
  const [ink, setInk] = useState(0);
  const item = getItem('split-flap')!;
  const settings = { words: [message.trim().toUpperCase().slice(0, 8) || 'GALLERY'], textColor: inks[ink][1], stepMs: 30 };
  return (
    <section className="collection-band" aria-labelledby="flap-heading">
      <div className="gallery-width collection-layout flap-studio">
        <div className="flap-controls">
          <h2 className="gallery-title" id="flap-heading">Try Split Flap</h2>
          <p className="muted mb-6 mt-3 max-w-sm">
            Type a word and watch the letters flip into place like an airport departure board.
          </p>
          <label className="block text-sm font-medium">
            <span className="flex justify-between">
              Display text <span className="muted font-normal">{message.length}/8</span>
            </span>
            <input
              aria-label="Display text"
              className="mt-2 block w-full rounded-xl border px-4 py-3 font-mono text-base uppercase"
              maxLength={8}
              placeholder="GALLERY"
              value={message}
              onFocus={(e) => e.target.select()}
              onChange={(e) => setMessage(e.target.value)}
            />
          </label>
          <div className="my-5 flex items-center gap-2" role="group" aria-label="Letter color">
            <span className="mr-2 text-sm font-medium">Letter color</span>
            {inks.map(([name, color], i) => (
              <button
                key={name}
                style={{ background: color }}
                className="grid h-8 w-8 place-items-center rounded-full text-black"
                aria-label={name}
                aria-pressed={i === ink}
                onClick={() => setInk(i)}
              >
                {i === ink && <Check size={17} />}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <CopyButton text={item.usage(settings, item.defaults)} label="Copy JSX" className="main-action" />
            <Link className="h-link text-sm" to="/components/split-flap">
              Get component <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
        <div className="demo-space demo-flap" style={{ background: settings.textColor }}>
          <SplitFlap {...settings} />
        </div>
      </div>
    </section>
  );
}

const questions = [
  [
    'Can I use these components in client projects?',
    'Yes. All components, sections and templates are free for personal and commercial projects. You can edit the source to fit your project.',
  ],
  [
    'How do I add a component to my app?',
    'Open a component, adjust the preview and choose your language and styling. Run the shadcn command or copy the source files into your project. The usage example shows how to import and render it.',
  ],
  [
    'Do I need TypeScript or Tailwind CSS?',
    'You can choose JavaScript or TypeScript and pair either with plain CSS or Tailwind CSS. The components use React and work without a separate animation library.',
  ],
  [
    'Can I use CoderGallery with an AI editor?',
    <>
      Yes. Copy a prompt with the component source into your editor, or{' '}
      <Link className="underline underline-offset-4" to="/ai">connect to the CoderGallery MCP server</Link>{' '}
      to search the library and install components.
    </>,
  ],
] as const;

function HomeFAQ() {
  return (
    <section className="gallery-width collection-layout home-faq rule" aria-labelledby="faq-heading">
      <h2 className="gallery-title" id="faq-heading">Common questions</h2>
      <div>
        {questions.map(([question, answer]) => (
          <details key={question}>
            <summary className="flex cursor-pointer items-center justify-between gap-4 py-5 font-medium">
              {question} <Plus className="shrink-0" size={19} />
            </summary>
            <p className="muted pb-5 pr-6 text-[15px] leading-relaxed">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export default function Home() {
  useSeo(
    'CoderGallery: free animated React components, sections and templates',
    `Explore ${registry.length} free React components, sections and templates. Customise live previews, copy the code or install with the shadcn CLI.`,
    '/',
  );
  const knot = getItem('kinetic-knot')!;
  const command = installCommand(knot.slug);
  const lessons = courseIndex.reduce((n, c) => n + lessonCount(c), 0);
  return (
    <div className="gallery-home" id="top">
      <section className="intro gallery-width" aria-labelledby="hero-title">
        <div className="intro-copy">
          <Link to="/components/kinetic-knot" className="new-link">
            <span>New</span> Introducing Kinetic Knot <ArrowUpRight size={14} />
          </Link>
          <h1 id="hero-title">
            React components
            <br />
            with <em>character.</em>
          </h1>
          <p>
            Explore {registry.length} free React components, animated backgrounds and page templates. Customize them
            live, then copy the code.
          </p>
          <div className="hero-actions">
            <Link to="/components" className="main-action">
              Browse components <ArrowRight size={17} />
            </Link>
            <Link to="/ai" className="alt-action">
              <Sparkles size={17} /> Use with AI
            </Link>
          </div>
        </div>
        <Sculpture />
      </section>

      <Featured />
      <Collection />
      <Templates />
      <FlapStudio />

      <section className="gallery-width studio-row">
        <div>
          <div className="studio-icon">
            <Terminal size={22} />
          </div>
          <h2 className="gallery-title">Install Kinetic Knot.</h2>
          <p>Bring the sculpture at the top of this page into your app with one command or an AI prompt.</p>
          <div className="command-box">
            <code>{command}</code>
            <CopyButton text={command} srLabel="Copy install command" className="nav-icon" />
          </div>
          <CopyButton
            text={aiPrompt(knot)}
            label="Copy prompt for AI"
            icon={<WandSparkles size={16} />}
            className="h-link text-sm"
          />
        </div>
        <div>
          <div className="studio-icon">
            <CodeXml size={22} />
          </div>
          <h2 className="gallery-title">Learn by building.</h2>
          <p>Explore {lessons} short lessons, with examples you can edit and run in your browser.</p>
          {courseIndex.map((c) => (
            <Link className="lesson-link" key={c.slug} to={'/learn/' + c.slug}>
              {c.title} <span>{lessonCount(c)} lessons</span>
              <ArrowUpRight size={15} />
            </Link>
          ))}
          <Link to="/playground" className="h-link mt-5 text-sm">
            Open playground <ArrowRight size={16} />
          </Link>
        </div>
      </section>
      <LatestPosts />
      <HomeFAQ />
      <div className="gallery-width studio-follow">
        <h2>Follow the gallery</h2>
        <a href={INSTAGRAM} target="_blank" rel="noreferrer">
          @codergallery <ArrowUpRight size={22} />
        </a>
      </div>
    </div>
  );
}
