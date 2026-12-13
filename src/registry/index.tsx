import { useRef, type ReactNode } from 'react';
import meta from './meta.json';
import Aurora from './components/Aurora.jsx';
import BorderBeam from './components/BorderBeam.jsx';
import ClickSpark from './components/ClickSpark.jsx';
import Dock from './components/Dock.jsx';
import GridBeams from './components/GridBeams.jsx';
import LiquidGradient from './components/LiquidGradient.jsx';
import Magnet from './components/Magnet.jsx';
import ParticleField from './components/ParticleField.jsx';
import RotatingText from './components/RotatingText.jsx';
import ScrambleText from './components/ScrambleText.jsx';
import ScrollHighlight from './components/ScrollHighlight.jsx';
import ShinyText from './components/ShinyText.jsx';
import SplitText from './components/SplitText.jsx';
import SpotlightCard from './components/SpotlightCard.jsx';
import TiltCard from './components/TiltCard.jsx';
import VelocityMarquee from './components/VelocityMarquee.jsx';

/* eslint-disable @typescript-eslint/no-explicit-any */
type Values = Record<string, any>;

export type Control =
  | { prop: string; type: 'text'; label: string }
  | { prop: string; type: 'color'; label: string }
  | { prop: string; type: 'toggle'; label: string }
  | { prop: string; type: 'select'; label: string; options: string[] }
  | { prop: string; type: 'range'; label: string; min: number; max: number; step: number };

export type PropRow = [name: string, type: string, defaultValue: string, description: string];

export interface RegistryItem {
  slug: string;
  name: string;
  file: string;
  category: string;
  tagline: string;
  isNew?: boolean;
  fullBleed?: boolean;
  defaults: Values;
  controls: Control[];
  props: PropRow[];
  preview: (v: Values) => ReactNode;
  usage: (v: Values, d: Values) => string;
  files: { name: string; code: string }[];
}

// Raw source of every component file, shown in the Code tab and used for "copy prompt".
const raw = import.meta.glob('./components/*.{jsx,css}', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

const fmt = (v: unknown) => (typeof v === 'string' ? `"${v}"` : `{${JSON.stringify(v)}}`);
const changed = (v: Values, d: Values, skip: string[] = [], indent = '  ') =>
  Object.entries(v)
    .filter(([k, x]) => !skip.includes(k) && x !== d[k])
    .map(([k, x]) => (x === true ? `\n${indent}${k}` : x === false ? `\n${indent}${k}={false}` : `\n${indent}${k}=${fmt(x)}`))
    .join('');

const cls = 'className';
const common: PropRow = [cls, 'string', "''", 'Extra classes for size, font and colour.'];
const kids = (what = 'Content shown on top.'): PropRow => ['children', 'ReactNode', '—', what];

const svg = (d: string) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);
const dockItems = [
  { icon: svg('M3 11.5 12 4l9 7.5M5 10v10h14V10'), label: 'Home' },
  { icon: svg('M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm5-2 4 4'), label: 'Search' },
  { icon: svg('m8 8-5 4 5 4m8-8 5 4-5 4M14 4l-4 16'), label: 'Code' },
  { icon: svg('M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z'), label: 'Projects' },
  { icon: svg('M4 6h16v12H4zm0 0 8 7 8-7'), label: 'Inbox' },
];
const techWords = ['React', 'TypeScript', 'Next.js', 'Tailwind', 'Vite', 'Node.js', 'GraphQL', 'Framer'];

const Big = ({ children }: { children: ReactNode }) => (
  <div className="flex h-full w-full items-center justify-center px-6 text-center">
    <h2 className="text-4xl font-semibold tracking-tight sm:text-6xl">{children}</h2>
  </div>
);

function ScrollDemo(props: Values) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div ref={ref} className="h-full w-full overflow-y-auto px-8">
      <div className="flex h-[60%] items-end justify-center pb-6 font-mono text-xs uppercase tracking-widest text-white/40">Scroll inside this box ↓</div>
      <ScrollHighlight {...props} scrollContainer={ref} className="mx-auto max-w-2xl text-2xl font-medium leading-snug sm:text-4xl" />
      <div className="h-[80%]" />
    </div>
  );
}

type Def = Omit<RegistryItem, 'slug' | 'name' | 'file' | 'category' | 'tagline' | 'isNew' | 'files'>;

const defs: Record<string, Def> = {
  'liquid-gradient': {
    fullBleed: true,
    defaults: { color1: '#FF8A3D', color2: '#FF3D8B', color3: '#7C5CFF', background: '#0C1014', speed: 1, grain: 0.08, interactive: true },
    controls: [
      { prop: 'color1', type: 'color', label: 'Colour 1' },
      { prop: 'color2', type: 'color', label: 'Colour 2' },
      { prop: 'color3', type: 'color', label: 'Colour 3' },
      { prop: 'background', type: 'color', label: 'Base' },
      { prop: 'speed', type: 'range', label: 'Speed', min: 0.1, max: 4, step: 0.1 },
      { prop: 'grain', type: 'range', label: 'Film grain', min: 0, max: 0.25, step: 0.01 },
      { prop: 'interactive', type: 'toggle', label: 'Follow cursor' },
    ],
    props: [
      ['colors', 'string[]', "['#FF8A3D','#FF3D8B','#7C5CFF']", 'Three hex colours that flow together.'],
      ['background', 'string', "'#0C1014'", 'Base colour under the light.'],
      ['speed', 'number', '1', 'Flow speed multiplier.'],
      ['grain', 'number', '0.08', 'Film grain amount (0–0.25).'],
      ['interactive', 'boolean', 'true', 'Drift gently toward the cursor.'],
      kids(), common,
    ],
    preview: (v) => (
      <LiquidGradient colors={[v.color1, v.color2, v.color3]} background={v.background} speed={v.speed} grain={v.grain} interactive={v.interactive}>
        <Big>Liquid light.</Big>
      </LiquidGradient>
    ),
    usage: (v) => `import LiquidGradient from './LiquidGradient';

<section style={{ height: '100vh' }}>
  <LiquidGradient
    colors={['${v.color1}', '${v.color2}', '${v.color3}']}
    background="${v.background}"
    speed={${v.speed}}
    grain={${v.grain}}${v.interactive ? '' : '\n    interactive={false}'}
  >
    <h1>Your hero</h1>
  </LiquidGradient>
</section>`,
  },
  'particle-field': {
    fullBleed: true,
    defaults: { count: 90, color: '#FF8A3D', linkDistance: 120, speed: 0.4, mouseRadius: 140 },
    controls: [
      { prop: 'color', type: 'color', label: 'Colour' },
      { prop: 'count', type: 'range', label: 'Particles', min: 20, max: 220, step: 10 },
      { prop: 'linkDistance', type: 'range', label: 'Link distance', min: 40, max: 220, step: 10 },
      { prop: 'speed', type: 'range', label: 'Speed', min: 0, max: 2, step: 0.1 },
      { prop: 'mouseRadius', type: 'range', label: 'Cursor radius', min: 0, max: 300, step: 10 },
    ],
    props: [
      ['count', 'number', '90', 'Number of particles.'],
      ['color', 'string', "'#FF8A3D'", 'Particle and line colour.'],
      ['linkDistance', 'number', '120', 'Max px between linked particles.'],
      ['speed', 'number', '0.4', 'Drift speed.'],
      ['mouseRadius', 'number', '140', 'Cursor push radius in px. 0 turns it off.'],
      kids(), common,
    ],
    preview: (v) => (
      <ParticleField key={v.count} {...v}>
        <Big>Move through it.</Big>
      </ParticleField>
    ),
    usage: (v, d) => `import ParticleField from './ParticleField';

<section style={{ height: 600 }}>
  <ParticleField${changed(v, d, [], '    ')}>
    <h1>Your hero</h1>
  </ParticleField>
</section>`,
  },
  'grid-beams': {
    fullBleed: true,
    defaults: { cellSize: 48, beamCount: 8, color: '#FF8A3D', speed: 1 },
    controls: [
      { prop: 'color', type: 'color', label: 'Beam colour' },
      { prop: 'cellSize', type: 'range', label: 'Cell size', min: 24, max: 96, step: 4 },
      { prop: 'beamCount', type: 'range', label: 'Beams', min: 2, max: 24, step: 1 },
      { prop: 'speed', type: 'range', label: 'Speed', min: 0.25, max: 3, step: 0.25 },
    ],
    props: [
      ['cellSize', 'number', '48', 'Grid cell size in px.'],
      ['beamCount', 'number', '8', 'How many beams are running.'],
      ['color', 'string', "'#FF8A3D'", 'Beam colour.'],
      ['lineColor', 'string', "'rgba(255,255,255,0.06)'", 'Grid line colour.'],
      ['speed', 'number', '1', 'Speed multiplier.'],
      kids(), common,
    ],
    preview: (v) => (
      <GridBeams {...v}>
        <Big>Built on a grid.</Big>
      </GridBeams>
    ),
    usage: (v, d) => `import GridBeams from './GridBeams';

<section style={{ height: 600 }}>
  <GridBeams${changed(v, d, [], '    ')}>
    <h1>Your hero</h1>
  </GridBeams>
</section>`,
  },
  aurora: {
    fullBleed: true,
    defaults: { color1: '#FF8A3D', color2: '#FF3D8B', color3: '#7C5CFF', speed: 1, blur: 80, opacity: 0.65 },
    controls: [
      { prop: 'color1', type: 'color', label: 'Colour 1' },
      { prop: 'color2', type: 'color', label: 'Colour 2' },
      { prop: 'color3', type: 'color', label: 'Colour 3' },
      { prop: 'speed', type: 'range', label: 'Speed', min: 0.25, max: 4, step: 0.25 },
      { prop: 'blur', type: 'range', label: 'Blur (px)', min: 20, max: 160, step: 5 },
      { prop: 'opacity', type: 'range', label: 'Opacity', min: 0.1, max: 1, step: 0.05 },
    ],
    props: [
      ['colors', 'string[]', "['#FF8A3D','#FF3D8B','#7C5CFF']", 'Up to three colours.'],
      ['speed', 'number', '1', 'Drift speed multiplier.'],
      ['blur', 'number', '80', 'Blur radius in px.'],
      ['opacity', 'number', '0.65', 'Strength of the light.'],
      kids(), common,
    ],
    preview: (v) => (
      <Aurora colors={[v.color1, v.color2, v.color3]} speed={v.speed} blur={v.blur} opacity={v.opacity}>
        <Big>Northern lights.</Big>
      </Aurora>
    ),
    usage: (v) => `import Aurora from './Aurora';

<section style={{ height: 600, background: '#0C1014' }}>
  <Aurora colors={['${v.color1}', '${v.color2}', '${v.color3}']} speed={${v.speed}} blur={${v.blur}} opacity={${v.opacity}}>
    <h1>Your hero</h1>
  </Aurora>
</section>`,
  },
  'split-text': {
    defaults: { text: 'Build things people remember.', splitBy: 'chars', delay: 35, duration: 700, from: 'bottom' },
    controls: [
      { prop: 'text', type: 'text', label: 'Text' },
      { prop: 'splitBy', type: 'select', label: 'Split by', options: ['chars', 'words'] },
      { prop: 'from', type: 'select', label: 'Animate from', options: ['bottom', 'top', 'blur'] },
      { prop: 'delay', type: 'range', label: 'Stagger (ms)', min: 5, max: 150, step: 5 },
      { prop: 'duration', type: 'range', label: 'Duration (ms)', min: 200, max: 1600, step: 50 },
    ],
    props: [
      ['text', 'string', "'Hello, CoderGallery!'", 'The text to animate.'],
      ['splitBy', "'chars' | 'words'", "'chars'", 'Animate each letter or each word.'],
      ['from', "'bottom' | 'top' | 'blur'", "'bottom'", 'Where each piece animates in from.'],
      ['delay', 'number', '35', 'Milliseconds between each piece.'],
      ['duration', 'number', '700', 'Milliseconds each piece takes.'],
      ['threshold', 'number', '0.2', 'How much must be visible before it plays (0–1).'],
      ['as', 'string', "'p'", "HTML tag to render, e.g. 'h1'."],
      common,
    ],
    preview: (v) => <SplitText key={JSON.stringify(v)} {...v} as="h2" className="px-6 text-center text-4xl font-semibold tracking-tight sm:text-6xl" />,
    usage: (v, d) => `import SplitText from './SplitText';

<SplitText
  as="h1"
  text="${v.text}"${changed(v, d, ['text'])}
  className="hero-title"
/>`,
  },
  'shiny-text': {
    defaults: { text: 'New drop: 16 free components', speed: 3, baseColor: '#8A93A0', shineColor: '#FFFFFF', disabled: false },
    controls: [
      { prop: 'text', type: 'text', label: 'Text' },
      { prop: 'speed', type: 'range', label: 'Speed (s)', min: 1, max: 8, step: 0.5 },
      { prop: 'baseColor', type: 'color', label: 'Base colour' },
      { prop: 'shineColor', type: 'color', label: 'Shine colour' },
      { prop: 'disabled', type: 'toggle', label: 'Paused' },
    ],
    props: [
      ['text', 'string', "'Shiny text'", 'The text to display.'],
      ['speed', 'number', '3', 'Seconds per sweep. Lower is faster.'],
      ['baseColor', 'string', "'#8A93A0'", 'Resting text colour.'],
      ['shineColor', 'string', "'#FFFFFF'", 'Colour of the light sweep.'],
      ['disabled', 'boolean', 'false', 'Pause the animation.'],
      common,
    ],
    preview: (v) => (
      <div className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium">
        <ShinyText {...v} />
      </div>
    ),
    usage: (v, d) => `import ShinyText from './ShinyText';

<ShinyText
  text="${v.text}"${changed(v, d, ['text'])}
/>`,
  },
  'scramble-text': {
    defaults: { text: 'ACCESS GRANTED', trigger: 'both', speed: 30, scramble: 6 },
    controls: [
      { prop: 'text', type: 'text', label: 'Text' },
      { prop: 'trigger', type: 'select', label: 'Trigger', options: ['view', 'hover', 'both'] },
      { prop: 'speed', type: 'range', label: 'Frame (ms)', min: 10, max: 120, step: 5 },
      { prop: 'scramble', type: 'range', label: 'Scramble frames', min: 1, max: 20, step: 1 },
    ],
    props: [
      ['text', 'string', "'Decrypting the future'", 'Final text.'],
      ['trigger', "'view' | 'hover' | 'both'", "'both'", 'What starts the effect.'],
      ['speed', 'number', '30', 'Milliseconds per frame.'],
      ['scramble', 'number', '6', 'Random frames before each letter settles.'],
      ['characters', 'string', "'!<>-_\\\\/[]{}…'", 'Glyphs used while scrambling.'],
      ['as', 'string', "'span'", 'HTML tag to render.'],
      common,
    ],
    preview: (v) => (
      <div className="flex flex-col items-center gap-4">
        <ScrambleText key={v.text} {...v} as="h2" className="font-mono text-3xl font-medium tracking-wider sm:text-5xl" />
        <p className="font-mono text-xs uppercase tracking-widest text-white/40">Hover the text to play it again</p>
      </div>
    ),
    usage: (v, d) => `import ScrambleText from './ScrambleText';

<ScrambleText
  as="h1"
  text="${v.text}"${changed(v, d, ['text'])}
/>`,
  },
  'rotating-text': {
    defaults: { words: 'websites, products, brands, experiences', interval: 2200, stagger: 30 },
    controls: [
      { prop: 'words', type: 'text', label: 'Words (comma separated)' },
      { prop: 'interval', type: 'range', label: 'Interval (ms)', min: 800, max: 5000, step: 100 },
      { prop: 'stagger', type: 'range', label: 'Letter stagger (ms)', min: 0, max: 100, step: 5 },
    ],
    props: [
      ['words', 'string[]', "['websites','products','brands']", 'Words to cycle through.'],
      ['interval', 'number', '2200', 'Milliseconds each word stays.'],
      ['stagger', 'number', '30', 'Milliseconds between letters.'],
      common,
    ],
    preview: (v) => (
      <h2 className="px-6 text-center text-4xl font-semibold tracking-tight sm:text-6xl">
        We build{' '}
        <RotatingText
          words={String(v.words).split(',').map((w: string) => w.trim()).filter(Boolean)}
          interval={v.interval}
          stagger={v.stagger}
          className="text-[#FF8A3D]"
        />
      </h2>
    ),
    usage: (v) => `import RotatingText from './RotatingText';

<h1>
  We build{' '}
  <RotatingText
    words={${JSON.stringify(String(v.words).split(',').map((w: string) => w.trim()).filter(Boolean))}}
    interval={${v.interval}}
    stagger={${v.stagger}}
  />
</h1>`,
  },
  'spotlight-card': {
    defaults: { spotlightColor: '#FF8A3D', size: 380 },
    controls: [
      { prop: 'spotlightColor', type: 'color', label: 'Spotlight colour' },
      { prop: 'size', type: 'range', label: 'Glow size (px)', min: 150, max: 800, step: 10 },
    ],
    props: [
      kids('Card content.'),
      ['spotlightColor', 'string', "'rgba(255,138,61,0.22)'", 'Any CSS colour. Use some transparency for a softer glow.'],
      ['size', 'number', '380', 'Diameter of the glow in px.'],
      common,
    ],
    preview: (v) => (
      <SpotlightCard spotlightColor={`${v.spotlightColor}38`} size={v.size} className="w-[min(380px,88vw)]">
        <h3 className="text-xl font-semibold">Move your cursor</h3>
        <p className="mt-2 text-sm text-white/60">The glow follows your pointer and lights up the border as it passes.</p>
      </SpotlightCard>
    ),
    usage: (v) => `import SpotlightCard from './SpotlightCard';

<SpotlightCard spotlightColor="${v.spotlightColor}38" size={${v.size}}>
  <h3>Move your cursor</h3>
  <p>The glow follows your pointer.</p>
</SpotlightCard>`,
  },
  'tilt-card': {
    defaults: { maxTilt: 12, scale: 1.03, glare: true, glareOpacity: 0.35 },
    controls: [
      { prop: 'maxTilt', type: 'range', label: 'Max tilt (deg)', min: 2, max: 30, step: 1 },
      { prop: 'scale', type: 'range', label: 'Hover scale', min: 1, max: 1.15, step: 0.01 },
      { prop: 'glareOpacity', type: 'range', label: 'Glare', min: 0, max: 0.8, step: 0.05 },
      { prop: 'glare', type: 'toggle', label: 'Show glare' },
    ],
    props: [
      kids('Card content. Add className="tilt-pop" to float an element above the card.'),
      ['maxTilt', 'number', '12', 'Maximum tilt in degrees.'],
      ['scale', 'number', '1.03', 'Scale while hovered.'],
      ['glare', 'boolean', 'true', 'Show the moving glare.'],
      ['glareOpacity', 'number', '0.35', 'Glare strength.'],
      common,
    ],
    preview: (v) => (
      <TiltCard {...v}>
        <div className="w-[min(320px,80vw)] rounded-[20px] border border-white/10 bg-gradient-to-br from-[#1a2129] to-[#0f1318] p-7">
          <div className="tilt-pop font-mono text-xs uppercase tracking-widest text-[#FF8A3D]">Pro tip</div>
          <h3 className="tilt-pop mt-3 text-2xl font-semibold">Depth sells.</h3>
          <p className="mt-2 text-sm text-white/60">Elements with the tilt-pop class float above the card.</p>
        </div>
      </TiltCard>
    ),
    usage: (v, d) => `import TiltCard from './TiltCard';

<TiltCard${changed(v, d)}>
  <div className="card">
    <h3 className="tilt-pop">Depth sells.</h3>
  </div>
</TiltCard>`,
  },
  'border-beam': {
    defaults: { color1: '#FF8A3D', color2: '#FF3D8B', duration: 4, borderWidth: 1.5, radius: 20 },
    controls: [
      { prop: 'color1', type: 'color', label: 'Colour 1' },
      { prop: 'color2', type: 'color', label: 'Colour 2' },
      { prop: 'duration', type: 'range', label: 'Seconds per lap', min: 1, max: 12, step: 0.5 },
      { prop: 'borderWidth', type: 'range', label: 'Border (px)', min: 1, max: 4, step: 0.5 },
      { prop: 'radius', type: 'range', label: 'Radius (px)', min: 0, max: 40, step: 2 },
    ],
    props: [
      kids('Card content.'),
      ['colors', 'string[]', "['#FF8A3D','#FF3D8B']", 'Beam gradient colours.'],
      ['duration', 'number', '4', 'Seconds per lap.'],
      ['borderWidth', 'number', '1.5', 'Border width in px.'],
      ['radius', 'number', '20', 'Corner radius in px.'],
      common,
    ],
    preview: (v) => (
      <BorderBeam colors={[v.color1, v.color2]} duration={v.duration} borderWidth={v.borderWidth} radius={v.radius}>
        <div className="w-[min(360px,84vw)] p-7">
          <div className="font-mono text-xs uppercase tracking-widest text-white/50">Pro plan</div>
          <div className="mt-2 text-3xl font-semibold">Coming soon</div>
          <p className="mt-2 text-sm text-white/60">A beam of light keeps travelling around the border.</p>
        </div>
      </BorderBeam>
    ),
    usage: (v) => `import BorderBeam from './BorderBeam';

<BorderBeam colors={['${v.color1}', '${v.color2}']} duration={${v.duration}} borderWidth={${v.borderWidth}} radius={${v.radius}}>
  <div style={{ padding: 28 }}>Your content</div>
</BorderBeam>`,
  },
  dock: {
    defaults: { baseSize: 48, magnification: 78, distance: 140 },
    controls: [
      { prop: 'baseSize', type: 'range', label: 'Base size (px)', min: 32, max: 72, step: 2 },
      { prop: 'magnification', type: 'range', label: 'Magnified (px)', min: 48, max: 120, step: 2 },
      { prop: 'distance', type: 'range', label: 'Reach (px)', min: 60, max: 300, step: 10 },
    ],
    props: [
      ['items', '{ icon, label, href?, onClick? }[]', '[]', 'The dock items.'],
      ['baseSize', 'number', '48', 'Resting icon size in px.'],
      ['magnification', 'number', '78', 'Icon size at the cursor in px.'],
      ['distance', 'number', '140', 'How far the swell reaches in px.'],
      common,
    ],
    preview: (v) => <Dock items={dockItems as never[]} {...v} />,
    usage: (v, d) => `import Dock from './Dock';

const items = [
  { icon: <HomeIcon />, label: 'Home', href: '/' },
  { icon: <SearchIcon />, label: 'Search', onClick: openSearch },
];

<Dock items={items}${changed(v, d, [], ' ').replace(/\n /g, ' ')} />`,
  },
  magnet: {
    defaults: { strength: 0.35, padding: 80, disabled: false },
    controls: [
      { prop: 'strength', type: 'range', label: 'Strength', min: 0.05, max: 1, step: 0.05 },
      { prop: 'padding', type: 'range', label: 'Reach (px)', min: 0, max: 250, step: 10 },
      { prop: 'disabled', type: 'toggle', label: 'Disabled' },
    ],
    props: [
      kids('Anything: a button, icon, image…'),
      ['strength', 'number', '0.35', '0 = no pull, 1 = sticks to the cursor.'],
      ['padding', 'number', '80', 'Extra px around the element that starts the pull.'],
      ['disabled', 'boolean', 'false', 'Turn the effect off.'],
      common,
    ],
    preview: (v) => (
      <Magnet {...v}>
        <button className="rounded-full bg-gradient-to-r from-[#FF8A3D] to-[#FF3D8B] px-7 py-3.5 font-semibold text-[#0C1014]">Hover near me</button>
      </Magnet>
    ),
    usage: (v, d) => `import Magnet from './Magnet';

<Magnet${changed(v, d)}>
  <button>Hover near me</button>
</Magnet>`,
  },
  'click-spark': {
    fullBleed: true,
    defaults: { sparkColor: '#FF8A3D', sparkSize: 12, sparkRadius: 22, sparkCount: 8, duration: 450 },
    controls: [
      { prop: 'sparkColor', type: 'color', label: 'Spark colour' },
      { prop: 'sparkCount', type: 'range', label: 'Sparks', min: 3, max: 20, step: 1 },
      { prop: 'sparkSize', type: 'range', label: 'Spark length', min: 4, max: 30, step: 1 },
      { prop: 'sparkRadius', type: 'range', label: 'Travel (px)', min: 8, max: 80, step: 2 },
      { prop: 'duration', type: 'range', label: 'Duration (ms)', min: 150, max: 1200, step: 50 },
    ],
    props: [
      kids('The area that sparks when clicked.'),
      ['sparkColor', 'string', "'#FF8A3D'", 'Spark colour.'],
      ['sparkSize', 'number', '12', 'Length of each spark line.'],
      ['sparkRadius', 'number', '22', 'How far sparks travel in px.'],
      ['sparkCount', 'number', '8', 'Sparks per click.'],
      ['duration', 'number', '450', 'Milliseconds per burst.'],
      common,
    ],
    preview: (v) => (
      <ClickSpark {...v}>
        <div className="flex h-full w-full cursor-crosshair items-center justify-center font-mono text-xs uppercase tracking-widest text-white/40">Click anywhere</div>
      </ClickSpark>
    ),
    usage: (v, d) => `import ClickSpark from './ClickSpark';

<ClickSpark${changed(v, d)}>
  <YourPage />
</ClickSpark>`,
  },
  'velocity-marquee': {
    defaults: { speed: 60, velocityFactor: 4, direction: 'left', pauseOnHover: true, gap: 40 },
    controls: [
      { prop: 'speed', type: 'range', label: 'Speed (px/s)', min: 10, max: 200, step: 5 },
      { prop: 'velocityFactor', type: 'range', label: 'Scroll boost', min: 0, max: 12, step: 1 },
      { prop: 'gap', type: 'range', label: 'Gap (px)', min: 8, max: 120, step: 4 },
      { prop: 'direction', type: 'select', label: 'Direction', options: ['left', 'right'] },
      { prop: 'pauseOnHover', type: 'toggle', label: 'Pause on hover' },
    ],
    props: [
      kids('Items to repeat.'),
      ['speed', 'number', '60', 'Pixels per second at rest.'],
      ['velocityFactor', 'number', '4', 'How much page scrolling boosts it.'],
      ['direction', "'left' | 'right'", "'left'", 'Resting direction.'],
      ['pauseOnHover', 'boolean', 'true', 'Pause while hovered.'],
      ['gap', 'number', '40', 'Space between items in px.'],
      common,
    ],
    preview: (v) => (
      <div className="w-full">
        <VelocityMarquee {...v}>
          {techWords.map((w) => (
            <span key={w} className="inline-flex items-center gap-2.5 text-3xl font-semibold tracking-tight sm:text-5xl">
              <i className="h-2.5 w-2.5 rounded-full bg-gradient-to-r from-[#FF8A3D] to-[#FF3D8B]" />
              {w}
            </span>
          ))}
        </VelocityMarquee>
        <p className="mt-6 text-center font-mono text-xs uppercase tracking-widest text-white/40">Scroll the page to speed it up</p>
      </div>
    ),
    usage: (v, d) => `import VelocityMarquee from './VelocityMarquee';

<VelocityMarquee${changed(v, d)}>
  <span>React</span>
  <span>TypeScript</span>
  <span>Tailwind</span>
</VelocityMarquee>`,
  },
  'scroll-highlight': {
    fullBleed: true,
    defaults: { text: 'Great interfaces feel inevitable. Every pixel earns its place, every motion has a reason.', dimOpacity: 0.15 },
    controls: [
      { prop: 'text', type: 'text', label: 'Text' },
      { prop: 'dimOpacity', type: 'range', label: 'Dim opacity', min: 0, max: 0.6, step: 0.05 },
    ],
    props: [
      ['text', 'string', "'Great interfaces…'", 'The paragraph.'],
      ['dimOpacity', 'number', '0.15', 'Opacity of words not yet reached.'],
      ['start', 'number', '0.85', 'Where it starts, as a fraction of the viewport.'],
      ['end', 'number', '0.35', 'Where it finishes.'],
      ['scrollContainer', 'RefObject', 'window', 'Optional scrolling element.'],
      ['as', 'string', "'p'", 'HTML tag to render.'],
      common,
    ],
    preview: (v) => <ScrollDemo {...v} />,
    usage: (v, d) => `import ScrollHighlight from './ScrollHighlight';

<ScrollHighlight
  text="${v.text}"${changed(v, d, ['text'])}
/>`,
  },
};

export const categories: string[] = meta.categories;

export const registry: RegistryItem[] = meta.items.map((m) => ({
  ...m,
  ...defs[m.slug],
  files: [`${m.file}.jsx`, `${m.file}.css`].map((name) => ({ name, code: raw[`./components/${name}`] ?? '' })),
}));

export const getItem = (slug: string) => registry.find((r) => r.slug === slug);

export const SITE_URL = 'https://codergallery.com';

/* Every component ships in four flavours. JS + CSS is the source the site runs; the others live in /flavors
   (TS + CSS and TS + Tailwind written by hand, JS + Tailwind generated from TS + Tailwind by scripts/gen-flavors.mjs). */
export type Lang = 'js' | 'ts';
export type Styling = 'css' | 'tw';
export interface Flavor {
  lang: Lang;
  styling: Styling;
}
export const DEFAULT_FLAVOR: Flavor = { lang: 'js', styling: 'css' };
const flavorRaw = import.meta.glob('/flavors/*/*.{tsx,jsx}', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

/** Suffix used in registry URLs: '' (JS + CSS), '-ts', '-tw', '-ts-tw'. */
export const flavorSuffix = (f: Flavor) => `${f.lang === 'ts' ? '-ts' : ''}${f.styling === 'tw' ? '-tw' : ''}`;

export function filesFor(item: RegistryItem, f: Flavor = DEFAULT_FLAVOR): { name: string; code: string }[] {
  if (f.lang === 'js' && f.styling === 'css') return item.files;
  const ext = f.lang === 'ts' ? 'tsx' : 'jsx';
  const dir = `${f.lang}-${f.styling}`;
  const main = { name: `${item.file}.${ext}`, code: flavorRaw[`/flavors/${dir}/${item.file}.${ext}`] ?? '' };
  return f.styling === 'css' ? [main, item.files[1]] : [main];
}

export const installCommand = (slug: string, f: Flavor = DEFAULT_FLAVOR) => `npx shadcn@latest add ${SITE_URL}/r/${slug}${flavorSuffix(f)}.json`;

export function aiPrompt(item: RegistryItem, f: Flavor = DEFAULT_FLAVOR) {
  const list = filesFor(item, f);
  const files = list.map((x) => `--- ${x.name} ---\n${x.code.trim()}`).join('\n\n');
  const where = list.length > 1 ? `these ${list.length} files exactly as written, next to each other` : 'this file exactly as written';
  const notes = [
    '- It has zero dependencies besides React, and it respects prefers-reduced-motion.',
    f.styling === 'tw'
      ? '- It is styled with Tailwind CSS (works with v3 and v4). My project must have Tailwind set up; keep the class names as they are. The small <style> block inside holds keyframes Tailwind cannot express.'
      : "- Keep the CSS file next to the component and don't change the CSS class names.",
    f.lang === 'ts' ? '- It is written in TypeScript with typed props; keep the types.' : '- If my project uses TypeScript, ask for the TypeScript version instead of converting it.',
    "- Don't change the animation logic.",
  ].join('\n');
  return `Add the "${item.name}" React component from CoderGallery (${SITE_URL}/components/${item.slug}) to my project.

What it does: ${item.tagline}

1. Create ${where} (for example in src/components/${item.file}/):

${files}

2. Use it like this (adapt the content and props to my page):

${item.usage(item.defaults, item.defaults)}

Notes:
${notes}`;
}
