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
  Waves,
  Megaphone,
  Video,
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
import { aiPrompt, getItem, isVisible, installCommand, registry } from '@/registry';
import KineticKnot from '@/registry/components/KineticKnot.jsx';
import SplitFlap from '@/registry/components/SplitFlap.jsx';
import { pad } from '@/components/gallery/cardUtils';
import { CardPreview } from '@/components/gallery/ComponentCard';
import { TemplatePreviewLink } from '@/components/gallery/TemplatePreviewLink';
import { CopyButton } from '@/components/gallery/CopyButton';
import { AgentSetup } from '@/components/site/AgentSetup';
import { LatestPosts } from '@/components/site/LatestPosts';
import { INSTAGRAM } from '@/components/site/SiteNav';
import { useFlavor } from '@/lib/flavor';
import { useComponentSource } from '@/lib/useComponentSource';
import { categoryPath } from '@/lib/categoryPages';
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
].map((group) => group.filter(isVisible)).filter((group) => group.length);
const rooms = [
  { name: 'Backgrounds', slug: 'aurora', icon: Palette },
  { name: 'Text Animations', slug: 'rotating-text', icon: Type },
  { name: 'Cards & UI', slug: 'card-stack', icon: Shapes },
  { name: 'Scroll & Cursor', slug: 'velocity-marquee', icon: MousePointer2 },
  { name: 'Sections', slug: 'departure-board-hero', icon: Layers },
  { name: 'Templates', slug: 'dental-clinic-template', icon: LayoutTemplate },
].flatMap((room) => {
  const sample = registry.find((item) => item.category === room.name);
  return sample ? [{ ...room, slug: isVisible(room.slug) ? room.slug : sample.slug }] : [];
});

function Sculpture({ color, speed, onColor, onPause }: {
  color: string;
  speed: number;
  onColor: (color: string) => void;
  onPause: () => void;
}) {
  const paused = speed === 0;
  const query = new URLSearchParams({ color, speed: String(speed), tab: 'code' });
  return (
    <div className="sculpture">
      <div className="sculpture-stage">
        <KineticKnot color={color} speed={speed} />
      </div>
      <div className="art-tools">
        <strong>Kinetic Knot</strong>
        <div role="group" aria-label="Knot colour">
          {materials.map(([name, shade]) => (
            <button key={name} onClick={() => onColor(shade)} aria-label={name} title={name} aria-pressed={color === shade}>
              <span style={{ backgroundColor: shade }} />
            </button>
          ))}
        </div>
        <button
          onClick={onPause}
          className="motion-button"
          aria-label={paused ? 'Play motion' : 'Pause motion'}
        >
          {paused ? <Play size={14} fill="currentColor" /> : <Pause size={14} fill="currentColor" />}
        </button>
        <Link to={`/components/kinetic-knot?${query}`}>
          Get code <ArrowUpRight size={15} />
        </Link>
      </div>
    </div>
  );
}

function Featured() {
  const [flavor] = useFlavor();
  const [page, setPage] = useState(0);
  if (!selections.length) return null;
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
                <CardPreview item={item} zoom={slug === 'terminal' ? 0.52 : 0.76} />
                <span className="tile-go" aria-hidden>
                  <ArrowUpRight size={16} />
                </span>
              </div>
              <h3>{item.name}</h3>
              <p>{item.category}</p>
              <Link to={'/components/' + slug} className="tile-link" aria-label={item.name} />
              <CopyButton text={installCommand(slug, flavor)} srLabel={`Copy install command for ${item.name}`} className="quick-install" />
            </article>
          );
        })}
      </div>
    </section>
  );
}

const recent = [
  { slug: 'kinetic-knot', icon: Box },
  { slug: 'silk-current', icon: Waves },
  { slug: 'announcement-bar', icon: Megaphone },
  { slug: 'video-hero', icon: Video },
].filter(({ slug }) => isVisible(slug));

function RecentlyAdded() {
  if (!recent.length) return null;
  return (
    <section className="recent gallery-width" aria-labelledby="recent-heading">
      <h2 id="recent-heading"><Sparkles size={18} /> Recently added</h2>
      <div>
        {recent.map(({ slug, icon: Icon }) => (
          <Link key={slug} to={'/components/' + slug}>
            <Icon size={17} /> {getItem(slug)!.name} <ArrowUpRight size={14} />
          </Link>
        ))}
      </div>
    </section>
  );
}

function Collection() {
  const [selected, select] = useState(0);
  if (rooms.length < 2) return null;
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
            <CardPreview item={sample} zoom={sample.section ? 0.48 : 0.95} />
            <Link className="tile-link" aria-label={'Open ' + sample.name} to={'/components/' + sample.slug} />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 pt-4">
            <Link to={'/components/' + sample.slug} className="h-link">
              {sample.name} <ArrowUpRight size={16} />
            </Link>
            <Link to={categoryPath(room.name)} className="h-link text-sm">
              All {room.name.toLowerCase()} <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

const templates = [
  ['agency-template', 'Showcase selected work, services and your team.'],
  ['saas-template', 'Show your product in action with interactive pricing.'],
  ['portfolio-template', 'Share selected work, experience and writing in one place.'],
].filter(([slug]) => isVisible(slug));

function Templates() {
  if (!templates.length) return null;
  const count = registry.filter((item) => item.category === 'Templates').length;
  return (
    <section className="gallery-width template-showcase" aria-labelledby="templates-heading">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <h2 className="gallery-title" id="templates-heading">Start with a template</h2>
        <Link to="/components/templates" className="h-link text-sm">
          View all {count} templates <ArrowUpRight size={16} />
        </Link>
      </div>
      <div className="template-grid">
        {templates.map(([slug, description]) => {
          const item = getItem(slug)!;
          return (
            <article key={slug} className="showpiece">
              <Link to={'/components/' + slug} className="block">
                <div className="tile">
                  <CardPreview item={item} />
                </div>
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
    <section aria-labelledby="flap-heading">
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
            <Link className="h-link text-sm" to={`/components/split-flap?${new URLSearchParams({
              word: settings.words[0], color: settings.textColor,
            })}`}>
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
  const showKnot = isVisible('kinetic-knot');
  const spotlight = showKnot ? getItem('kinetic-knot')! : registry[0];
  const [flavor] = useFlavor();
  const command = installCommand(spotlight.slug, flavor);
  const [color, setColor] = useState(materials[0][1]);
  const [paused, setPaused] = useState(false);
  const speed = paused ? 0 : 0.85;
  const { source, failed, retry } = useComponentSource(spotlight, flavor);
  const lessons = courseIndex.reduce((n, c) => n + lessonCount(c), 0);
  return (
    <div className="gallery-home" id="top">
      <section className="intro gallery-width" aria-labelledby="hero-title">
        <div className="intro-copy">
          <p className="license-note"><span>Free</span> For personal and commercial projects</p>
          <h1 id="hero-title">
            React components
            <br />
            with <em>character.</em>
          </h1>
          <p className="intro-description">
            Pick from {registry.length} components, sections and templates. Customize one live, then copy the code or install with shadcn.
          </p>
          <div className="hero-actions">
            <Link to="/components" className="main-action">
              Browse components <ArrowRight size={17} />
            </Link>
            <Link to="/components/templates" className="alt-action">
              View templates
            </Link>
          </div>
        </div>
        {showKnot ? (
          <Sculpture color={color} speed={speed} onColor={setColor} onPause={() => setPaused(!paused)} />
        ) : (
          <Link className="showpiece" to={'/components/' + spotlight.slug}>
            <div className="tile"><CardPreview item={spotlight} /></div>
            <h3>{spotlight.name} <ArrowUpRight className="inline" size={18} /></h3>
          </Link>
        )}
      </section>

      <Featured />
      <RecentlyAdded />
      <Templates />
      <Collection />
      <AgentSetup />
      {isVisible('split-flap') && <FlapStudio />}

      <section className="gallery-width studio-row">
        <div>
          <div className="studio-icon">
            <Terminal size={22} />
          </div>
          <h2 className="gallery-title">Install {spotlight.name}.</h2>
          <p>Add {spotlight.name} to your app with one command or an AI prompt.</p>
          <div className="command-box">
            <code>{command}</code>
            <CopyButton text={command} srLabel="Copy install command" className="nav-icon" />
          </div>
          <div className="flex flex-wrap items-center gap-5">
            {source && (
              <CopyButton
                text={aiPrompt(spotlight, source, flavor, showKnot ? { ...spotlight.defaults, color, speed } : spotlight.defaults)}
                label="Copy prompt for AI"
                icon={<WandSparkles size={16} />}
                className="h-link text-sm"
              />
            )}
            {failed && <button className="h-link text-sm" onClick={retry}>Retry loading prompt</button>}
            <Link to="/ai" className="h-link text-sm">Use with AI <ArrowRight size={15} /></Link>
          </div>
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
