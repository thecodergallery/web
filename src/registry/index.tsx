import { applyStyle, styleCss } from '@/ui-styles/apply.js';
import publishedSlugs from './published.json';
import { BONE, SAGE, AMBER, MINT, panels } from './demoData';
import { Big, ScrollDemo, StackScrollDemo, ZoomRevealDemo, SectionDemo, ProductRevealDemo, TimelineDemo, NavbarDemo, HowItWorksDemo, TemplateDemo, CookieDemo, AnnouncementDemo } from './Demos';
import Carousel from './components/Carousel.jsx';
import RelayBoard from './components/RelayBoard.jsx';
import PatchBay from './components/PatchBay.jsx';
import CrewDispatch from './components/CrewDispatch.jsx';
import ModelDial from './components/ModelDial.jsx';
import TypingDeck from './components/TypingDeck.jsx';
import QuizDeck from './components/QuizDeck.jsx';
import FlipDotWeather from './components/FlipDotWeather.jsx';
import StripRecorder from './components/StripRecorder.jsx';
import PistonBars from './components/PistonBars.jsx';
import TickDial from './components/TickDial.jsx';
import DayKeys from './components/DayKeys.jsx';
import OrbitPrints from './components/OrbitPrints.jsx';
import Modal from './components/Modal.jsx';
import CommandPalette from './components/CommandPalette.jsx';
import PollCard from './components/PollCard.jsx';
import PinboardEditions from './components/PinboardEditions.jsx';
import ProductTour from './components/ProductTour.jsx';
import CodeDiff from './components/CodeDiff.jsx';
import OnboardingChecklist from './components/OnboardingChecklist.jsx';
import DriftAtlas from './components/DriftAtlas.jsx';
import MoodboardCanvas from './components/MoodboardCanvas.jsx';
import ReadingProgressToc from './components/ReadingProgressToc.jsx';
import ProductConfigurator from './components/ProductConfigurator.jsx';
import PassageGallery from './components/PassageGallery.jsx';
import PodcastPlayer from './components/PodcastPlayer.jsx';
import CareersBoard from './components/CareersBoard.jsx';
import EventSchedule from '../../flavors/ts-css/EventSchedule';
import VideoTestimonials from './components/VideoTestimonials.jsx';
import HorizontalShowcase from '../../flavors/ts-css/HorizontalShowcase';
import DrumStrip from './components/DrumStrip.jsx';
import GlobeReach from './components/GlobeReach.jsx';
import StatusBoard from './components/StatusBoard.jsx';
import UsagePricing from '../../flavors/ts-css/UsagePricing';
import WaitlistHero, { WAITLIST_PRESETS } from './components/WaitlistHero.jsx';
import Sidebar from './components/Sidebar.jsx';
import Eclipse404 from './components/Eclipse404.jsx';
import SignalMap from './components/SignalMap.jsx';
import MorphingDock from './components/MorphingDock.jsx';
import LensBars from './components/LensBars.jsx';
import Ocean404 from './components/Ocean404.jsx';
import MorphingModalCards from './components/MorphingModalCards.jsx';
import PromptHero from './components/PromptHero.jsx';
import HoverPreviewList from './components/HoverPreviewList.jsx';
import Grotto404 from './components/Grotto404.jsx';
import LensReveal from './components/LensReveal.jsx';
import LightRays from './components/LightRays.jsx';
import FlowField from './components/FlowField.jsx';
import Directory404 from './components/Directory404.jsx';
import MaskRevealText from './components/MaskRevealText.jsx';
import ProximityType from './components/ProximityType.jsx';
import KanbanBoard from './components/KanbanBoard.jsx';
import EventHorizon404 from './components/EventHorizon404.jsx';
import ChartReveal from './components/ChartReveal.jsx';
import StepForm from './components/StepForm.jsx';
import UploadDropzone from './components/UploadDropzone.jsx';
import ToastStack from './components/ToastStack.jsx';
import CodeTabs from './components/CodeTabs.jsx';
import KineticKnot from './components/KineticKnot.jsx';
import SilkCurrent from './components/SilkCurrent.jsx';
import { type ReactNode } from 'react';
import meta from './meta.json';
import Aurora from './components/Aurora.jsx';
import BorderBeam from './components/BorderBeam.jsx';
import CardStack from './components/CardStack.jsx';
import ClickSpark from './components/ClickSpark.jsx';
import ContourCTA from './components/ContourCTA.jsx';
import ContourMap from './components/ContourMap.jsx';
import DepartureBoardHero from './components/DepartureBoardHero.jsx';
import Dock from './components/Dock.jsx';
import DotMatrix from './components/DotMatrix.jsx';
import ElasticLetters from './components/ElasticLetters.jsx';
import ExpandingPanels from './components/ExpandingPanels.jsx';
import FollowCursor from './components/FollowCursor.jsx';
import GlyphHero from './components/GlyphHero.jsx';
import GridBeams from './components/GridBeams.jsx';
import LiquidGradient from './components/LiquidGradient.jsx';
import KeycapCTA from './components/KeycapCTA.jsx';
import OrbitHero from './components/OrbitHero.jsx';
import BentoFeatures from './components/BentoFeatures.jsx';
import OdometerPricing from './components/OdometerPricing.jsx';
import TestimonialColumns from './components/TestimonialColumns.jsx';
import FAQStack from './components/FAQStack.jsx';
import WordmarkFooter from './components/WordmarkFooter.jsx';
import LogoMarquee from './components/LogoMarquee.jsx';
import StatsBand from './components/StatsBand.jsx';
import FeatureTabs from './components/FeatureTabs.jsx';
import ComparisonTable from './components/ComparisonTable.jsx';
import ContactSection from './components/ContactSection.jsx';
import TeamGrid from './components/TeamGrid.jsx';
import CaseStudyShowcase from './components/CaseStudyShowcase.jsx';
import BeforeAfterSlider from './components/BeforeAfterSlider.jsx';
import IntegrationsGrid from './components/IntegrationsGrid.jsx';
import NewsletterSignup from './components/NewsletterSignup.jsx';
import BlogGrid from './components/BlogGrid.jsx';
import Changelog from './components/Changelog.jsx';
import SignInPanel from './components/SignInPanel.jsx';
import BookingWidget from '../../flavors/ts-css/BookingWidget';
import RestaurantMenu from './components/RestaurantMenu.jsx';
import GalleryMasonry from './components/GalleryMasonry.jsx';
import NotFoundPage from './components/NotFoundPage.jsx';
import SaasTemplate from './components/SaasTemplate.jsx';
import AgencyTemplate from './components/AgencyTemplate.jsx';
import LocalBusinessTemplate from './components/LocalBusinessTemplate.jsx';
import LawFirmTemplate from './components/LawFirmTemplate.jsx';
import DentalClinicTemplate from './components/DentalClinicTemplate.jsx';
import FitnessStudioTemplate from './components/FitnessStudioTemplate.jsx';
import BeautySalonTemplate from './components/BeautySalonTemplate.jsx';
import TravelAgencyTemplate from './components/TravelAgencyTemplate.jsx';
import HotelTemplate from './components/HotelTemplate.jsx';
import EventTemplate from './components/EventTemplate.jsx';
import ConstructionTemplate from './components/ConstructionTemplate.jsx';
import PortfolioTemplate from './components/PortfolioTemplate.jsx';
import Magnet from './components/Magnet.jsx';
import NumberTicker from './components/NumberTicker.jsx';
import ParticleField from './components/ParticleField.jsx';
import RotatingText from './components/RotatingText.jsx';
import ScrambleText from './components/ScrambleText.jsx';
import ShinyText from './components/ShinyText.jsx';
import SplitFlap from './components/SplitFlap.jsx';
import SplitText from './components/SplitText.jsx';
import Card, { CardHeader, CardTitle, CardDescription, CardAction, CardContent, CardSection, CardFooter, CardLink } from './components/Card.jsx';
import ColorPicker from './components/ColorPicker.jsx';
import SpotlightCard from './components/SpotlightCard.jsx';
import TactileKeys from './components/TactileKeys.jsx';
import Terminal from './components/Terminal.jsx';
import TerminalHero from './components/TerminalHero.jsx';
import TileTrail from './components/TileTrail.jsx';
import TiltCard from './components/TiltCard.jsx';
import Typewriter from './components/Typewriter.jsx';
import VelocityMarquee from './components/VelocityMarquee.jsx';
import WaveLines from './components/WaveLines.jsx';
import ServicesGrid from './components/ServicesGrid.jsx';
import LocationsHours from './components/LocationsHours.jsx';
import VideoHero from './components/VideoHero.jsx';

/* eslint-disable @typescript-eslint/no-explicit-any */
type Values = Record<string, any>;

export type Control =
  | { prop: string; type: 'text'; label: string }
  | { prop: string; type: 'color'; label: string; presets?: { name: string; value: string }[] }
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
  previewProject?: string;
  isNew?: boolean;
  fullBleed?: boolean;
  transparentPreview?: boolean;
  /** A whole page section: previewed full width, with a phone view. */
  section?: boolean;
  defaults: Values;
  controls: Control[];
  props: PropRow[];
  preview: (v: Values) => ReactNode;
  usage: (v: Values, d: Values) => string;
  /** Named looks shown as chips above the controls; picking one sets these values. */
  presets?: { name?: string; label: string; values: Values }[];
}

// Keep the downloadable source out of the initial bundle. Vite loads only the
// selected language and styling when the visitor opens a component.
/** The other looks (src/ui-styles/<style>): parts.css is shared, <File>.css belongs to one component. */
const looks = import.meta.glob<string>('/src/ui-styles/*/*.css', { query: '?raw', import: 'default' });

const raw = import.meta.glob<string>(['/src/registry/components/*.{jsx,css}', '/flavors/*/*.{tsx,jsx}'], {
  query: '?raw',
  import: 'default',
});

function sectionExample(name: string, values: Values, base: Values) {
  const props = Object.entries(values).filter(([key,value])=>key in base && base[key] !== value)
    .map(([key,value])=>'\n  '+key+'={'+JSON.stringify(value)+'}').join('');
  return "import "+name+" from './"+name+"';\n\n<"+name+props+" />";
}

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

// Waitlist Hero: the flat values a preset stands for, so the controls and usage code can show them.
const wlValues = (name: string, extra: Values = {}): Values => {
  const p = (WAITLIST_PRESETS as Record<string, any>)[name] ?? WAITLIST_PRESETS.stardust;
  const pal = p[p.theme];
  return {
    ...extra,
    preset: name, shape: p.shape, count: p.count, particleSize: p.particleSize, depth: p.depth, glow: p.glow, grain: p.grain,
    speed: p.speed, turbulence: p.turbulence, pointerForce: p.pointerForce, pointerRadius: p.pointerRadius, inertia: p.inertia,
    formSpeed: p.formSpeed, quality: 'auto', paused: false, theme: p.theme, accent: pal.accent, accent2: pal.accent2, background: pal.background,
  };
};
// Switching the theme alone uses the preset's own colours for that theme, instead of keeping the other theme's background.
const wlLight = (v: Values): Values => {
  const p = (WAITLIST_PRESETS as Record<string, any>)[String(v.preset)] ?? WAITLIST_PRESETS.stardust;
  const from = p[p.theme];
  const to = p[String(v.theme)] ?? from;
  const swap = (k: string) => (v[k] === from[k] ? to[k] : v[k]);
  return { ...v, accent: swap('accent'), accent2: swap('accent2'), background: swap('background') };
};
/** The four palettes of the Mechanical design system (docs/DESIGN_SYSTEM.md). A page uses one. */
// The neutral ground the panel components stand on in previews.
function MechStage({ theme, children }: { theme: unknown; children: ReactNode }) {
  return (
    <div className="grid min-h-full w-full place-items-center px-4 py-10 sm:p-10" style={{ background: theme === 'light' ? '#F0F0EF' : '#0B0B0C' }}>
      {children}
    </div>
  );
}
const meterItems = [
  { name: 'Design', value: 92 },
  { name: 'Build', value: 74 },
  { name: 'Content', value: 48 },
  { name: 'Testing', value: 31 },
];
const mechanicalPalettes = [
  { name: 'Orange', value: '#FF5A1F' },
  { name: 'Blue', value: '#2F54FF' },
  { name: 'Yellow', value: '#FFC400' },
  { name: 'Green', value: '#1FC46B' },
];
const sectionCommon: Control[] = [
  { prop: 'theme', type: 'select', label: 'Theme', options: ['dark', 'light'] },
  { prop: 'accent', type: 'color', label: 'Accent', presets: mechanicalPalettes },
];
const mechanicalCommon: Control[] = [
  { prop: 'theme', type: 'select', label: 'Theme', options: ['dark', 'light'] },
  { prop: 'accent', type: 'color', label: 'Accent', presets: mechanicalPalettes },
];
const themeRows: PropRow[] = [
  ['theme', "'dark' | 'light'", "'dark'", 'Colour theme.'],
  ['accent', 'string', "'#FF5A1F'", 'Accent colour for dots, highlights and buttons.'],
];
const themeRowsWith = (accent: string, theme: 'dark' | 'light' = 'dark'): PropRow[] => [
  ['theme', "'dark' | 'light'", `'${theme}'`, 'Colour theme.'],
  ['accent', 'string', `'${accent}'`, 'Accent colour for dots, highlights and buttons.'],
];
const buttonRows: PropRow[] = [
  ['primaryLabel', 'string', '—', 'Main button text. Empty hides it.'],
  ['primaryHref', 'string', "'#'", 'Main button link.'],
  ['secondaryLabel', 'string', '—', 'Second button text. Empty hides it.'],
  ['secondaryHref', 'string', "'#'", 'Second button link.'],
];
const heroHeight: PropRow = ['height', 'string', "'100svh'", 'Minimum height of the section.'];

type Def = Omit<RegistryItem, 'slug' | 'name' | 'file' | 'category' | 'tagline' | 'isNew'>;

const overlayRows: PropRow[] = [
  ['theme','dark | light',"'dark'",'Colour scheme.'],
  ['accent','string',"'#FF5A1F'",'Highlight colour.'], common,
];
const heroImages = (v: Values) => String(v.imageList || '').split(/,\s*/).filter(Boolean)
  .map((src, index) => index === 0 && v.imageFocus ? { src, focus: v.imageFocus } : src);

const defs: Record<string, Def> = {
  carousel: {
    defaults: {variant:'row',loop:true,draggable:true,showIndicators:true,autoplay:false,interval:5000,theme:'dark',accent:'#FF5A1F'},
    controls: [{prop:'variant',type:'select',label:'Layout',options:['row','centered','stacked']},{prop:'loop',type:'toggle',label:'Loop'},{prop:'draggable',type:'toggle',label:'Drag to swipe'},{prop:'showIndicators',type:'toggle',label:'Dots (off: counter)'},{prop:'autoplay',type:'toggle',label:'Autoplay'},{prop:'interval',type:'range',label:'Interval (ms)',min:1000,max:10000,step:500},...sectionCommon],
    props: [
      ['slides','(ReactNode | {src, alt?})[]','[]','Strings are image URLs. Wrap text in an element.'],
      ['variant',"'row' | 'centered' | 'stacked'","'row'",'row shows one slide, centered lets the neighbours peek in, stacked is a deck of cards.'],
      ['loop','boolean','true','Wrap from the last slide to the first. A stacked deck always loops.'],
      ['draggable','boolean','true','Swipe or drag to change slide.'],
      ['showIndicators','boolean','true','Dots under the slides. Off shows a counter.'],
      ['label','string',"'Slides'",'Accessible name.'],
      ['autoplay','boolean','false','Pause on hover or focus.'],
      ['interval','number','5000','Milliseconds per slide.'],...overlayRows],
    preview: v=><Carousel {...v} slides={['Dawn','Noon','Dusk'].map((label,i)=><div key={label} className="grid h-full w-full place-items-center text-5xl font-semibold" style={{background:['#FF5A1F','#F4F4F5','#A9A9B0'][i],color:'#101011'}}>{label}</div>)}/>,
    usage:(v,d)=>`import Carousel from './Carousel';

<Carousel${changed(v,d)} slides={[{src:'/lake.jpg',alt:'Lake at dawn'}, <p>Day two</p>]} />`,
  },
  'code-tabs': {
    defaults: { theme: 'dark', accent: '#FF5A1F', lineNumbers: true, label: 'Code examples' },
    controls: [
      { prop: 'lineNumbers', type: 'toggle', label: 'Line numbers' },
      { prop: 'label', type: 'text', label: 'Tab list name' },
      ...sectionCommon,
    ],
    props: [
      ['tabs', 'CodeTab[]', 'sample files', 'Tabs: { label, code?, language?, filename?, highlight?, lineNumbers?, tokens? }. language: js, jsx, ts, tsx, python, css, json, sh/bash/shell or text; any other name shows on the badge without colouring. highlight: line numbers from 1. tokens: your own colouring, one array of { text, kind? } per line (kinds: keyword, string, comment, number, punct, fn, type, prop, plain). The built-in tabs are sample code.'],
      ['defaultIndex', 'number', '0', 'Tab shown first.'],
      ['onTabChange', '(index: number) => void', '—', 'Called when another tab is chosen.'],
      ['lineNumbers', 'boolean', 'true', 'Number the lines (a tab can override it).'],
      ['maxHeight', 'number', '—', 'Height limit in px. Longer code scrolls inside the block.'],
      ['title', 'string', "''", 'Heading above the tabs. Empty hides it.'],
      ['text', 'string', "''", 'Line under the heading.'],
      ['label', 'string', "'Code examples'", 'Accessible name of the tab list.'],
      ...themeRowsWith('#FF5A1F'),
      common,
    ],
    preview: (v) => (
      <div className="grid h-full min-h-[480px] w-full place-items-center p-6" style={{ background: v.theme === 'light' ? '#F0F0EF' : '#0B0B0C' }}>
        <div className="w-full max-w-[640px]"><CodeTabs {...v} /></div>
      </div>
    ),
    usage: (v, d) => `import CodeTabs from './CodeTabs';

<CodeTabs${changed(v, d)}
  tabs={[
    { label: 'npm', language: 'sh', code: 'npm install my-package' },
    { label: 'pnpm', language: 'sh', code: 'pnpm add my-package' },
    { label: 'Button.tsx', filename: 'src/Button.tsx', language: 'tsx', highlight: [2], code: \`export function Button() {
  return <button type="button">Save</button>;
}\` },
  ]}
/>`,
  },
  'orbit-prints': {
    transparentPreview:true,section:true,fullBleed:true,
    defaults:{"theme":'dark',"accent":'#FF5A1F',"title":"Far horizons","angle":19,"size":100,"radius":8,"speed":550,"showLabels":true,"showControls":true,"autoPlay":false,"interval":4},controls:[{"prop":"theme","label":"Theme","type":"select","options":["light","dark"]},{ prop: 'accent', type: 'color', label: 'Accent', presets: mechanicalPalettes },{"prop":"title","label":"Heading","type":"text"},{"prop":"angle","label":"Arc angle","type":"range","min":12,"max":28,"step":1},{"prop":"size","label":"Scale (%)","type":"range","min":70,"max":115,"step":1},{"prop":"radius","label":"Corner radius","type":"range","min":0,"max":30,"step":1},{"prop":"speed","label":"Motion (ms)","type":"range","min":100,"max":1200,"step":50},{"prop":"showLabels","label":"Captions","type":"toggle"},{"prop":"showControls","label":"Navigation","type":"toggle"},{"prop":"autoPlay","label":"Autoplay","type":"toggle"},{"prop":"interval","label":"Interval (s)","type":"range","min":2,"max":12,"step":1}],props:[["theme","'light' | 'dark'","'dark'","Theme for the gallery."],["accent","string","'#FF5A1F'","Accent for the gallery."],["title","string","Far horizons","Heading for the gallery."],["angle","number","19","Arc angle for the gallery."],["size","number","100","Scale (%) for the gallery."],["radius","number","8","Corner radius for the gallery."],["speed","number","550","Motion (ms) for the gallery."],["showLabels","boolean","true","Captions for the gallery."],["showControls","boolean","true","Navigation for the gallery."],["autoPlay","boolean","false","Autoplay for the gallery."],["interval","number","4","Interval (s) for the gallery."],["items","PrintItem[]","Nine prints","{ title, src?, alt? }. Replace the artwork with your image URLs. alt says what the picture shows."],["className","string","—","Extra classes on the root."]],
    preview:(v)=><OrbitPrints key={String(v.autoPlay)+String(v.expanded)} {...v}/>,
    usage:(v,d)=>sectionExample('OrbitPrints',v,d),
  },
  'toast-stack': {
    transparentPreview: true, section: true, fullBleed: true,
    defaults: { "radius":16,"showProgress":true,"showDescription":true,"triggerLabel":"Show a toast","label":"Notifications", inline: true, theme: 'dark', accent: '#FF5A1F', position: 'bottom-right', max: 3, duration: 5000 },
    controls: [
      ...sectionCommon,
      { prop: 'position', type: 'select', label: 'Position', options: ['bottom-right', 'bottom-center', 'bottom-left', 'top-right', 'top-center', 'top-left'] },
      { prop: 'max', type: 'range', label: 'Visible', min: 1, max: 5, step: 1 },
      { prop: 'duration', type: 'range', label: 'Duration (ms)', min: 0, max: 10000, step: 500 },
      { prop: 'inline', type: 'toggle', label: 'Inline demo frame (off: fixed to the window)' },
      {"prop":"radius","label":"Corner radius","type":"range","min":0,"max":32,"step":1},
      {"prop":"showProgress","label":"Timer bar","type":"toggle"},
      {"prop":"showDescription","label":"Descriptions","type":"toggle"},
      {"prop":"triggerLabel","label":"Demo button","type":"text"},
      {"prop":"label","label":"Region name","type":"text"},
    ],
    props: [
      ["radius","number","16","Corner radius in pixels."],
      ["showProgress","boolean","true","Timer bar."],
      ["showDescription","boolean","true","Descriptions."],
      ["triggerLabel","string","Show a toast","Demo button."],
      ['toasts', 'ToastItem[]', '—', 'Controlled list, oldest first: { id, title, description?, kind?, duration?, action? }. kind: success | error | info | warning (errors are announced with role=alert). action: { label, onClick? }. Omit for the built-in demo.'],
      ['onDismiss', '(id: string) => void', '—', 'Called when a toast closes (close button, Escape, swipe, timer or action). Remove it from your list here.'],
      ['onAction', '(toast: ToastItem) => void', '—', 'Called when a toast’s action button is pressed; the toast then closes.'],
      ['defaultToasts', 'ToastItem[]', 'two samples', 'Starting list when uncontrolled. The built-in toasts are sample data.'],
      ['duration', 'number', '5000', 'Time on screen in ms. 0 keeps toasts until closed. Timers pause on hover, focus, hidden tab and the Pause button.'],
      ['max', 'number', '3', 'How many toasts show at once; the rest wait and the stack says “+N more”.'],
      ['position', "'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right'", "'bottom-right'", 'Corner or edge of the stack.'],
      ['inline', 'boolean', 'false', 'Show the stack inside a demo frame instead of fixed to the window.'],
      ['demo', 'boolean', 'true', 'Show the “Show a toast” button when uncontrolled.'],
      ['label', 'string', "'Notifications'", 'Accessible name of the notification region.'],
      ...themeRowsWith('#FF5A1F'),
      common,
    ],
    preview: (v) => (
      <div className="grid grid-cols-1 h-full min-h-[520px] w-full place-items-center p-3 sm:p-6">
        <div className="w-full max-w-[720px]"><ToastStack key={String(v.inline) + v.position + v.duration + v.max} {...v} /></div>
      </div>
    ),
    usage: (v, d) => `import { useState } from 'react';
import ToastStack from './ToastStack';

function App() {
  const [toasts, setToasts] = useState([]);
  const notify = (toast) => setToasts((list) => [...list, { id: crypto.randomUUID(), ...toast }]);
  return (
    <>
      <button onClick={() => notify({ kind: 'success', title: 'Saved' })}>Save</button>
      <ToastStack${changed(v, d, ['inline'])}
        toasts={toasts}
        onDismiss={(id) => setToasts((list) => list.filter((t) => t.id !== id))}
      />
    </>
  );
}`,
  },
  'upload-dropzone': {
    transparentPreview: true, section: true, fullBleed: true,
    defaults: { "radius":16,"zoneHeight":200,"maxSizeMB":5,"listLabel":"Files","disabled":false, theme: 'dark', accent: '#FF5A1F', accept: 'image/*,.pdf', maxFiles: 6, multiple: true, title: 'Drop files here or browse' },
    controls: [
      ...sectionCommon,
      { prop: 'title', type: 'text', label: 'Title' },
      { prop: 'accept', type: 'text', label: 'Accept' },
      { prop: 'maxFiles', type: 'range', label: 'Max files', min: 1, max: 20, step: 1 },
      { prop: 'multiple', type: 'toggle', label: 'Multiple files' },
      {"prop":"radius","label":"Corner radius","type":"range","min":0,"max":32,"step":1},
      {"prop":"zoneHeight","label":"Drop area height","type":"range","min":140,"max":380,"step":10},
      {"prop":"maxSizeMB","label":"File limit (MB, 0 = unlimited)","type":"range","min":0,"max":100,"step":1},
      {"prop":"listLabel","label":"File list name","type":"text"},
      {"prop":"disabled","label":"Disabled","type":"toggle"},
    ],
    props: [
      ["radius","number","16","Corner radius in pixels."],
      ["zoneHeight","number","200","Drop area height in pixels."],
      ['accept', 'string', "'image/*,.pdf'", 'Same syntax as the input accept attribute. Empty accepts anything. Wrong types are listed with a readable error.'],
      ['maxSize', 'number', '5 MB', 'Largest file in bytes. 0 means no limit.'],
      ['maxFiles', 'number', '6', 'Most files kept at once. Extra files are listed as not added.'],
      ['multiple', 'boolean', 'true', 'Off: one file, and a new one replaces it.'],
      ['onUpload', '(file, { onProgress, signal }) => Promise', '—', 'Uploads one file. Call onProgress(0–100); stop when signal aborts (cancel, remove, unmount). Throw an Error to show its message. Without it a sample upload fakes progress in the browser (files with "fail" in the name fail).'],
      ['onFilesChange', '(files: File[]) => void', '—', 'Called with every accepted file whenever the list changes.'],
      ['title', 'string', "'Drop files here or browse'", 'Big line in the drop area.'],
      ['hint', 'string', 'the rules', 'Line under it. Defaults to the types, size and count.'],
      ['listLabel', 'string', "'Files'", 'Accessible name of the file list.'],
      ['disabled', 'boolean', 'false', 'Turns the drop area off.'],
      ...themeRowsWith('#FF5A1F'),
      common,
    ],
    preview: (v) => (
      <div className="grid grid-cols-1 h-full min-h-[520px] w-full place-items-center p-3 sm:p-6">
        <UploadDropzone {...v} maxSize={v.maxSizeMB * 1048576} />
      </div>
    ),
    usage: (v, d) => `import UploadDropzone from './UploadDropzone';

<UploadDropzone${changed({...v, maxSize:v.maxSizeMB*1048576}, {...d, maxSize:d.maxSizeMB*1048576}, ['maxSizeMB'])}
  onUpload={(file, { onProgress, signal }) =>
    new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      xhr.open('POST', '/api/upload');
      xhr.upload.onprogress = (e) => e.lengthComputable && onProgress((e.loaded / e.total) * 100);
      xhr.onload = () => (xhr.status < 300 ? resolve(xhr.response) : reject(new Error('Upload failed (' + xhr.status + ')')));
      xhr.onerror = () => reject(new Error('Network error'));
      signal.addEventListener('abort', () => xhr.abort());
      const body = new FormData();
      body.append('file', file);
      xhr.send(body);
    })
  }
/>`,
  },
  'step-form': {
    transparentPreview: true, section: true, fullBleed: true,
    defaults: { "radius":16,"nextLabel":"Next","backLabel":"Back","reviewTitle":"Review","successTitle":"You are all set","successText":"Thanks. We have everything we need.", theme: 'dark', accent: '#FF5A1F', title: 'Create your workspace', review: true, submitLabel: 'Submit' },
    controls: [
      ...sectionCommon,
      { prop: 'title', type: 'text', label: 'Title' },
      { prop: 'submitLabel', type: 'text', label: 'Submit label' },
      { prop: 'review', type: 'toggle', label: 'Review step' },
      {"prop":"radius","label":"Corner radius","type":"range","min":0,"max":32,"step":1},
      {"prop":"nextLabel","label":"Next button","type":"text"},
      {"prop":"backLabel","label":"Back button","type":"text"},
      {"prop":"reviewTitle","label":"Review heading","type":"text"},
      {"prop":"successTitle","label":"Success heading","type":"text"},
      {"prop":"successText","label":"Success message","type":"text"},
    ],
    props: [
      ["radius","number","16","Corner radius in pixels."],
      ['steps', 'FormStep[]', 'sample sign-up', '{ title, description?, fields: StepField[] }. A field is { name, label, type?, required?, options?, placeholder?, hint?, minLength?, autoComplete?, validate? }; type is text, email, password, textarea, select or checkbox. validate(value, values) returns an error message or nothing. The built-in steps are sample data.'],
      ['onSubmit', '(values) => void | Promise', '—', 'Gets every value by field name. Return a promise to show a spinner; throw an Error to show its message. Without it the form only pretends (labelled Sample form).'],
      ['defaultValues', 'Record<string, string | boolean>', '{}', 'Starting values by field name.'],
      ['title', 'string', "'Create your workspace'", 'Heading above the steps. Empty hides it.'],
      ['review', 'boolean', 'true', 'Adds a last step listing every answer, with Edit links.'],
      ['reviewTitle', 'string', "'Review'", 'Name of that step.'],
      ['nextLabel', 'string', "'Next'", 'Next button.'],
      ['backLabel', 'string', "'Back'", 'Back button.'],
      ['submitLabel', 'string', "'Submit'", 'Button on the last step.'],
      ['successTitle', 'string', "'You are all set'", 'Heading after a successful submit.'],
      ['successText', 'string', "'Thanks. We have everything we need.'", 'Line under it.'],
      ...themeRowsWith('#FF5A1F'),
      common,
    ],
    preview: (v) => (
      <div className="grid grid-cols-1 h-full min-h-[640px] w-full place-items-center p-3 sm:p-6">
        <StepForm {...v} />
      </div>
    ),
    usage: (v, d) => `import StepForm from './StepForm';

const steps = [
  { title: 'Account', fields: [
    { name: 'email', label: 'Email', type: 'email', required: true },
    { name: 'password', label: 'Password', type: 'password', required: true, minLength: 8 },
  ] },
  { title: 'Details', fields: [
    { name: 'role', label: 'Role', type: 'select', required: true, options: ['Designer', 'Developer'] },
    { name: 'terms', label: 'I accept the terms', type: 'checkbox', required: true },
  ] },
];

<StepForm${changed(v, d)}
  steps={steps}
  onSubmit={async (values) => {
    const res = await fetch('/api/signup', { method: 'POST', body: JSON.stringify(values) });
    if (!res.ok) throw new Error('Please try again in a minute.');
  }}
/>`,
  },
  'pinboard-editions': {
    transparentPreview:true,section:true,fullBleed:true,
    defaults:{"theme":'dark',"accent":'#FF5A1F',"title":"Field notes","spread":16,"size":100,"radius":4,"speed":550,"showLabels":true,"showControls":true,"autoPlay":false,"interval":4,"expanded":true},controls:[{"prop":"theme","label":"Theme","type":"select","options":["light","dark"]},{ prop: 'accent', type: 'color', label: 'Accent', presets: mechanicalPalettes },{"prop":"title","label":"Heading","type":"text"},{"prop":"spread","label":"Fan spread","type":"range","min":5,"max":28,"step":1},{"prop":"size","label":"Scale (%)","type":"range","min":70,"max":115,"step":1},{"prop":"radius","label":"Corner radius","type":"range","min":0,"max":30,"step":1},{"prop":"speed","label":"Motion (ms)","type":"range","min":100,"max":1200,"step":50},{"prop":"showLabels","label":"Captions","type":"toggle"},{"prop":"showControls","label":"Navigation","type":"toggle"},{"prop":"autoPlay","label":"Autoplay","type":"toggle"},{"prop":"interval","label":"Interval (s)","type":"range","min":2,"max":12,"step":1},{"prop":"expanded","label":"Start open","type":"toggle"}],props:[["theme","'light' | 'dark'","'dark'","Theme for the gallery."],["accent","string","'#FF5A1F'","Accent for the gallery."],["title","string","Field notes","Heading for the gallery."],["spread","number","16","Fan spread for the gallery."],["size","number","100","Scale (%) for the gallery."],["radius","number","4","Corner radius for the gallery."],["speed","number","550","Motion (ms) for the gallery."],["showLabels","boolean","true","Captions for the gallery."],["showControls","boolean","true","Navigation for the gallery."],["autoPlay","boolean","false","Autoplay for the gallery."],["interval","number","4","Interval (s) for the gallery."],["expanded","boolean","true","Start open for the gallery."],["items","PrintItem[]","Nine prints","{ title, src?, alt? }. Replace the artwork with your image URLs. alt says what the picture shows."],["className","string","—","Extra classes on the root."]],
    preview:(v)=><PinboardEditions key={String(v.autoPlay)+String(v.expanded)} {...v}/>,
    usage:(v,d)=>sectionExample('PinboardEditions',v,d),
  },
  'chart-reveal': {
    transparentPreview: true, section: true, fullBleed: true,
    defaults: { "radius":16,"showLegend":true,"showGrid":true,"seriesCount":3,"note":"Sample data", theme: 'dark', accent: '#FF5A1F', type: 'area', title: 'Monthly readers', height: 240 },
    controls: [
      ...sectionCommon,
      { prop: 'type', type: 'select', label: 'Chart type', options: ['area', 'line', 'bar'] },
      { prop: 'title', type: 'text', label: 'Title' },
      { prop: 'height', type: 'range', label: 'Plot height', min: 160, max: 400, step: 20 },
      {"prop":"radius","label":"Corner radius","type":"range","min":0,"max":32,"step":1},
      {"prop":"showLegend","label":"Legend","type":"toggle"},
      {"prop":"showGrid","label":"Grid lines","type":"toggle"},
      {"prop":"seriesCount","label":"Series limit","type":"range","min":1,"max":3,"step":1},
      {"prop":"note","label":"Header badge","type":"text"},
    ],
    props: [
      ["radius","number","16","Corner radius in pixels."],
      ["showLegend","boolean","true","Legend."],
      ["showGrid","boolean","true","Grid lines."],
      ["seriesCount","number","3","Series limit."],
      ['labels', 'string[]', 'sample months', 'One label per point, along the bottom.'],
      ['series', 'ChartSeries[]', 'sample data', 'Up to 3 series: { name, values: number[] }. Each series has its own line style and marker shape (solid + circle, dashed + square, dotted + diamond; bars: solid, hatched, outlined), so they never differ by colour alone. The built-in data is labelled "Sample data".'],
      ['type', "'area' | 'line' | 'bar'", "'area'", 'Area adds a flat tint below the first series.'],
      ['title', 'string', "'Monthly readers'", 'Chart title; also the caption of the data table.'],
      ['note', 'string', "'Sample data' with the sample, else —", 'Small pill next to the title, e.g. a source.'],
      ['format', '(value: number) => string', 'compact en-US (9.4K)', 'Formats every value: axis, readout, live region and table.'],
      ['height', 'number', '240', 'Plot height in px (min 120). Width follows the container.'],
      ...themeRowsWith('#FF5A1F'),
      common,
    ],
    preview: (v) => (
      <div className="grid grid-cols-1 h-full min-h-[520px] w-full place-items-center p-3 sm:p-6">
        <div className="w-full max-w-[720px]"><ChartReveal {...v} /></div>
      </div>
    ),
    usage: (v, d) => `import ChartReveal from './ChartReveal';

<ChartReveal${changed(v, d)}
  labels={['Mon', 'Tue', 'Wed', 'Thu', 'Fri']}
  series={[
    { name: 'Orders', values: [120, 180, 150, 210, 260] },
    { name: 'Returns', values: [12, 20, 9, 15, 18] },
  ]}
  note="Source: your shop"
  format={(v) => v.toLocaleString('en-US')}
/>`,
  },
  'kanban-board': {
    transparentPreview: true, section: true, fullBleed: true,
    defaults: { "radius":16,"showNotes":true,"showTags":true,"note":"Sample cards", theme: 'dark', accent: '#FF5A1F', title: 'Sprint board', listHeight: 460 },
    controls: [
      ...sectionCommon,
      { prop: 'title', type: 'text', label: 'Board name' },
      { prop: 'listHeight', type: 'range', label: 'Column height', min: 200, max: 640, step: 20 },
      {"prop":"radius","label":"Corner radius","type":"range","min":0,"max":32,"step":1},
      {"prop":"showNotes","label":"Card notes","type":"toggle"},
      {"prop":"showTags","label":"Card tags","type":"toggle"},
      {"prop":"note","label":"Header badge","type":"text"},
    ],
    props: [
      ["radius","number","16","Corner radius in pixels."],
      ["showNotes","boolean","true","Card notes."],
      ["showTags","boolean","true","Card tags."],
      ['columns', 'KanbanColumn[]', '—', 'Controlled columns: { id, title, cards: { id, title, note?, tag? }[] }. Use with onChange.'],
      ['defaultColumns', 'KanbanColumn[]', 'sample cards', 'Starting columns when uncontrolled. The built-in cards are labelled "Sample cards".'],
      ['onChange', '(columns: KanbanColumn[]) => void', '—', 'Called with the new columns after a card is dropped in a new place.'],
      ['title', 'string', "'Sprint board' with the sample, else 'Board'", 'Board name, also the name of the board group.'],
      ['note', 'string', "'Sample cards' with the sample, else —", 'Small pill next to the title.'],
      ['listHeight', 'number', '460', 'Maximum height of a column list in px; more cards scroll inside the column.'],
      ...themeRowsWith('#FF5A1F'),
      common,
    ],
    preview: (v) => (
      <div className="grid grid-cols-1 h-full min-h-[560px] w-full place-items-center p-3 sm:p-6">
        <div className="w-full max-w-[1180px]"><KanbanBoard {...v} /></div>
      </div>
    ),
    usage: (v, d) => `import { useState } from 'react';
import KanbanBoard from './KanbanBoard';

export function Board() {
  const [columns, setColumns] = useState([
    { id: 'todo', title: 'To do', cards: [{ id: 'a', title: 'Write docs', tag: 'Docs' }] },
    { id: 'doing', title: 'Doing', cards: [] },
    { id: 'done', title: 'Done', cards: [] },
  ]);
  return (
    <KanbanBoard${changed(v, d, [], '      ')}
      columns={columns}
      onChange={setColumns}
    />
  );
}`,
  },
  'proximity-type': {
    defaults: { text: 'Letters lean in when you come close', radius: 170, minWeight: 320, maxWeight: 860, stretch: 112, idle: false, theme: 'dark', accent: '#FF5A1F' },
    controls: [
      { prop: 'text', type: 'text', label: 'Text' },
      { prop: 'radius', type: 'range', label: 'Reach (px)', min: 60, max: 360, step: 10 },
      { prop: 'minWeight', type: 'range', label: 'Rest weight', min: 100, max: 600, step: 10 },
      { prop: 'maxWeight', type: 'range', label: 'Peak weight', min: 500, max: 1000, step: 10 },
      { prop: 'stretch', type: 'range', label: 'Peak width (%)', min: 100, max: 125, step: 1 },
      { prop: 'idle', type: 'toggle', label: 'Idle wave' },
      ...sectionCommon,
    ],
    props: [
      ['text', 'string', "'Letters lean in when you come close'", 'The heading. Lines wrap between words, never inside one.'],
      ['as', "'h1' … 'h6' | 'p'", "'h2'", 'Element to render. Screen readers read the text once from it.'],
      ['font', 'string', '--cg-font-display, then Inter var, Roboto Flex, Segoe UI Variable, system-ui', 'CSS font-family. A variable font with a wght axis (and optionally wdth) gives the real effect; a static font switches to a scale, stroke and colour swell automatically.'],
      ['size', 'string', 'fluid, 2.25rem–6.5rem', 'CSS font-size.'],
      ['radius', 'number', '170', 'Reach of the pointer in px.'],
      ['minWeight', 'number', '320', 'Weight of letters at rest (wght axis).'],
      ['maxWeight', 'number', '860', 'Weight of the letter right under the pointer.'],
      ['stretch', 'number', '112', 'Width (wdth axis, %) of the letter under the pointer. 100 turns width off; ignored by fonts without a wdth axis.'],
      ['idle', 'boolean', 'false', 'A slow wave moves through the letters when nobody is pointing. Shows a Pause wave button; off with reduced motion.'],
      ...themeRowsWith('#FF5A1F'),
      common,
    ],
    preview: (v) => (
      <div className="grid h-full min-h-[420px] w-full place-items-center p-6" style={{ background: v.theme === 'light' ? '#F0F0EF' : '#0B0B0C' }}>
        <div className="w-full max-w-[880px]"><ProximityType {...v} /></div>
      </div>
    ),
    usage: (v, d) => `import ProximityType from './ProximityType';

<ProximityType${changed(v, d)}
  as="h1"
  font="'Inter var', system-ui, sans-serif"
/>`,
  },
  'drift-atlas': {
    transparentPreview:true,section:true,fullBleed:true,
    defaults:{"theme":'dark',"accent":'#FF5A1F',"title":"Wild places","parallax":24,"size":100,"radius":8,"speed":550,"showLabels":true,"showControls":true,"autoPlay":false,"interval":4},controls:[{"prop":"theme","label":"Theme","type":"select","options":["light","dark"]},{ prop: 'accent', type: 'color', label: 'Accent', presets: mechanicalPalettes },{"prop":"title","label":"Heading","type":"text"},{"prop":"parallax","label":"Parallax","type":"range","min":0,"max":60,"step":1},{"prop":"size","label":"Scale (%)","type":"range","min":70,"max":115,"step":1},{"prop":"radius","label":"Corner radius","type":"range","min":0,"max":30,"step":1},{"prop":"speed","label":"Motion (ms)","type":"range","min":100,"max":1200,"step":50},{"prop":"showLabels","label":"Captions","type":"toggle"},{"prop":"showControls","label":"Navigation","type":"toggle"},{"prop":"autoPlay","label":"Autoplay","type":"toggle"},{"prop":"interval","label":"Interval (s)","type":"range","min":2,"max":12,"step":1}],props:[["theme","'light' | 'dark'","'dark'","Theme for the gallery."],["accent","string","'#FF5A1F'","Accent for the gallery."],["title","string","Wild places","Heading for the gallery."],["parallax","number","24","Parallax for the gallery."],["size","number","100","Scale (%) for the gallery."],["radius","number","8","Corner radius for the gallery."],["speed","number","550","Motion (ms) for the gallery."],["showLabels","boolean","true","Captions for the gallery."],["showControls","boolean","true","Navigation for the gallery."],["autoPlay","boolean","false","Autoplay for the gallery."],["interval","number","4","Interval (s) for the gallery."],["items","PrintItem[]","Nine prints","{ title, src?, alt? }. Replace the artwork with your image URLs. alt says what the picture shows."],["className","string","—","Extra classes on the root."]],
    preview:(v)=><DriftAtlas key={String(v.autoPlay)+String(v.expanded)} {...v}/>,
    usage:(v,d)=>sectionExample('DriftAtlas',v,d),
  },
  'mask-reveal-text': {
    defaults: { text: 'Every line surfaces through a slow band of light as it scrolls into view.', mode: 'once', duration: 1800, delay: 120, hold: 2200, theme: 'dark', accent: '#FF5A1F' },
    controls: [
      { prop: 'text', type: 'text', label: 'Text' },
      { prop: 'mode', type: 'select', label: 'Play', options: ['once', 'loop'] },
      { prop: 'duration', type: 'range', label: 'Sweep (ms)', min: 400, max: 4000, step: 100 },
      { prop: 'hold', type: 'range', label: 'Loop rest (ms)', min: 0, max: 5000, step: 100 },
      ...sectionCommon,
    ],
    props: [
      ['text', 'string', "'Every line surfaces through a slow band of light as it scrolls into view.'", 'The text. Real, selectable text.'],
      ['as', "'h1' … 'h6' | 'p'", "'h2'", 'Element to render.'],
      ['mode', "'once' | 'loop'", "'once'", "'once' reveals when it comes into view. 'loop' reveals and hides again while on screen, with a pause button."],
      ['duration', 'number', '1800', 'Length of one sweep in ms.'],
      ['delay', 'number', '120', 'Wait before the first sweep, in ms.'],
      ['hold', 'number', '2200', 'Loop mode: how long the text rests between sweeps, in ms.'],
      ['threshold', 'number', '0.35', 'How much must be visible before it starts (0–1).'],
      ['size', 'string', 'fluid, 2rem–5.25rem', 'CSS font-size.'],
      ...themeRowsWith('#FF5A1F'),
      common,
    ],
    preview: (v) => (
      <div className="grid h-full min-h-[420px] w-full place-items-center p-6" style={{ background: v.theme === 'light' ? '#F0F0EF' : '#0B0B0C' }}>
        <div className="w-full max-w-[880px]"><MaskRevealText key={JSON.stringify(v)} {...v} /></div>
      </div>
    ),
    usage: (v, d) => `import MaskRevealText from './MaskRevealText';

<MaskRevealText${changed(v, d)}
  as="h2"
  text="Your headline here"
/>`,
  },
  'flow-field': {
    fullBleed: true,
    defaults: { theme: 'dark', accent: '#FF5A1F', density: 16, speed: 1, fieldScale: 1, trail: 0.6, interactive: true, scrim: true },
    controls: [
      { prop: 'density', type: 'range', label: 'Particles per 10,000 px²', min: 2, max: 40, step: 1 },
      { prop: 'speed', type: 'range', label: 'Speed', min: 0, max: 3, step: 0.1 },
      { prop: 'fieldScale', type: 'range', label: 'Swirl size', min: 0.4, max: 3, step: 0.1 },
      { prop: 'trail', type: 'range', label: 'Trail length', min: 0, max: 1, step: 0.05 },
      { prop: 'interactive', type: 'toggle', label: 'Part around pointer' },
      { prop: 'scrim', type: 'toggle', label: 'Scrim behind text' },
      ...sectionCommon,
    ],
    props: [
      ['density', 'number', '16', 'Particles per 10,000 px² of area. The count follows the size of the section and is recalculated on resize (existing streaks keep flowing).'],
      ['maxParticles', 'number', '4000', 'Upper limit, whatever the size. The lower limit is 60.'],
      ['speed', 'number', '1', 'Flow speed. 0 shows the still frame.'],
      ['fieldScale', 'number', '1', 'Size of the swirls: higher = wider, calmer curves.'],
      ['trail', 'number', '0.6', 'How long the trails linger, 0 (short) to 1 (long).'],
      ['interactive', 'boolean', 'true', 'The stream parts and curls around the pointer (mouse, pen, touch while pressed). The page still scrolls on touch.'],
      ['defaultPaused', 'boolean', 'false', 'Start paused. A 44 px pause button (aria-pressed) sits in the bottom-right corner.'],
      ['seed', 'number', '11', 'Same seed, same field and same still frame.'],
      ['scrim', 'boolean', 'true', 'Soft radial wash of the base colour behind the content so text stays readable over the busiest streaks.'],
      ['height', 'number | string', '520', 'Minimum height (px or any CSS length).'],
      ['pauseLabel', 'string', "'Pause background animation'", 'Accessible name of the pause button.'],
      ...themeRowsWith('#FF5A1F'),
      ['decoration', "'default' | 'none'", "'default'", 'none removes the corner glows.'],
      kids('Content shown on top. Defaults to a sample heading and line of text; pass null for the effect alone.'),
      common,
    ],
    preview: (v) => (
      <div className="h-full w-full">
        <FlowField {...v} height="100%" />
      </div>
    ),
    usage: (v, d) => `import FlowField from './FlowField';

<FlowField${changed(v, d)}>
  <h2>Let your ideas find their current</h2>
  <p>Your supporting line goes here.</p>
</FlowField>`,
  },
  'light-rays': {
    fullBleed: true,
    defaults: { theme: 'dark', accent: '#FF5A1F', source: 'top', rays: 9, intensity: 1, speed: 1, motes: 1, scrim: true },
    controls: [
      { prop: 'source', type: 'select', label: 'Light source', options: ['top', 'top-left', 'top-right', 'heading'] },
      { prop: 'rays', type: 'range', label: 'Rays', min: 1, max: 24, step: 1 },
      { prop: 'intensity', type: 'range', label: 'Intensity', min: 0, max: 2, step: 0.1 },
      { prop: 'speed', type: 'range', label: 'Sway speed', min: 0, max: 3, step: 0.1 },
      { prop: 'motes', type: 'range', label: 'Dust motes', min: 0, max: 2, step: 0.1 },
      { prop: 'scrim', type: 'toggle', label: 'Scrim behind text' },
      ...sectionCommon,
    ],
    props: [
      ['source', "'top' | 'top-left' | 'top-right' | 'heading'", "'top'", 'Where the light comes from. heading puts it behind the middle of the content, with rays all around.'],
      ['rays', 'number', '9', 'Number of rays, 1 to 24. They are spread over 3 overlapping layers (2 when the section is narrower than 640 px).'],
      ['intensity', 'number', '1', 'Brightness of the rays, 0 to 2.'],
      ['spread', 'number', '84 (top), 66 (corners), 360 (heading)', 'Width of the fan of rays in degrees.'],
      ['speed', 'number', '1', 'Sway and drift speed. 0 holds everything still.'],
      ['motes', 'number', '1', 'Amount of dust motes (they scale with the area): 0 none, 2 twice as many.'],
      ['defaultPaused', 'boolean', 'false', 'Start paused. A 44 px pause button (aria-pressed) sits in the bottom-right corner.'],
      ['scrim', 'boolean', 'true', 'Soft radial wash of the base colour behind the content so text stays readable over the brightest rays.'],
      ['height', 'number | string', '560', 'Minimum height (px or any CSS length).'],
      ['pauseLabel', 'string', "'Pause background animation'", 'Accessible name of the pause button.'],
      ...themeRowsWith('#FF5A1F'),
      ['decoration', "'default' | 'none'", "'default'", 'none removes the source glow and the sky gradient.'],
      kids('Content shown on top. Defaults to a sample heading and line of text; pass null for the effect alone.'),
      common,
    ],
    preview: (v) => (
      <div className="h-full w-full">
        <LightRays {...v} height="100%" />
      </div>
    ),
    usage: (v, d) => `import LightRays from './LightRays';

<LightRays${changed(v, d)}>
  <h2>First light on something new</h2>
  <p>Your supporting line goes here.</p>
</LightRays>`,
  },
  'passage-gallery': {
    transparentPreview:true,section:true,fullBleed:true,
    defaults:{"theme":'dark',"accent":'#FF5A1F',"title":"Through the pass","depth":320,"size":100,"radius":8,"speed":550,"showLabels":true,"showControls":true,"autoPlay":false,"interval":4},controls:[{"prop":"theme","label":"Theme","type":"select","options":["light","dark"]},{ prop: 'accent', type: 'color', label: 'Accent', presets: mechanicalPalettes },{"prop":"title","label":"Heading","type":"text"},{"prop":"depth","label":"Depth","type":"range","min":180,"max":500,"step":1},{"prop":"size","label":"Scale (%)","type":"range","min":70,"max":115,"step":1},{"prop":"radius","label":"Corner radius","type":"range","min":0,"max":30,"step":1},{"prop":"speed","label":"Motion (ms)","type":"range","min":100,"max":1200,"step":50},{"prop":"showLabels","label":"Captions","type":"toggle"},{"prop":"showControls","label":"Navigation","type":"toggle"},{"prop":"autoPlay","label":"Autoplay","type":"toggle"},{"prop":"interval","label":"Interval (s)","type":"range","min":2,"max":12,"step":1}],props:[["theme","'light' | 'dark'","'dark'","Theme for the gallery."],["accent","string","'#FF5A1F'","Accent for the gallery."],["title","string","Through the pass","Heading for the gallery."],["depth","number","320","Depth for the gallery."],["size","number","100","Scale (%) for the gallery."],["radius","number","8","Corner radius for the gallery."],["speed","number","550","Motion (ms) for the gallery."],["showLabels","boolean","true","Captions for the gallery."],["showControls","boolean","true","Navigation for the gallery."],["autoPlay","boolean","false","Autoplay for the gallery."],["interval","number","4","Interval (s) for the gallery."],["items","PrintItem[]","Nine prints","{ title, src?, alt? }. Replace the artwork with your image URLs. alt says what the picture shows."],["className","string","—","Extra classes on the root."]],
    preview:(v)=><PassageGallery key={String(v.autoPlay)+String(v.expanded)} {...v}/>,
    usage:(v,d)=>sectionExample('PassageGallery',v,d),
  },
  'lens-reveal': {
    defaults: { size: 200, magnify: 1.2, sizeControl: true, ratio: '3 / 2', theme: 'dark', accent: '#FF5A1F' },
    controls: [
      { prop: 'size', type: 'range', label: 'Lens size (px)', min: 96, max: 360, step: 8 },
      { prop: 'magnify', type: 'range', label: 'Zoom', min: 1, max: 3, step: 0.1 },
      { prop: 'sizeControl', type: 'toggle', label: 'Size buttons' },
      { prop: 'ratio', type: 'select', label: 'Ratio', options: ['3 / 2', '16 / 9', '4 / 3', '1 / 1', '4 / 5'] },
      ...sectionCommon,
    ],
    props: [
      ['base', 'LensLayer', 'sample day scene', "The picture on top: { src, alt, label? }. The built-in pictures are drawn sample art."],
      ['reveal', 'LensLayer', 'sample night scene', 'The picture seen through the lens, same framing as base: { src, alt, label? }. Both alt texts are read to screen readers.'],
      ['size', 'number', '200', 'Lens diameter in px. Capped at 60% of the picture width.'],
      ['minSize', 'number', '96', 'Smallest size the size control allows.'],
      ['maxSize', 'number', '360', 'Largest size the size control allows.'],
      ['sizeControl', 'boolean', 'true', 'Show − / + buttons under the picture. The + and − keys resize either way.'],
      ['magnify', 'number', '1.2', 'Zoom inside the lens. 1 is none.'],
      ['startX', 'number', '62', 'Where the lens starts, 0–100 across.'],
      ['startY', 'number', '40', 'Where the lens starts, 0–100 down.'],
      ['ratio', 'string', "'3 / 2'", 'Aspect ratio of the picture box (no layout shift).'],
      ['label', 'string', 'the two labels', 'Accessible name of the picture.'],
      ['hint', 'string', 'how-to line', 'Help text under the picture, also its accessible description. Empty hides it.'],
      ...themeRowsWith('#FF5A1F'),
      common,
    ],
    preview: (v) => (
      <div className="grid h-full min-h-[480px] w-full place-items-center p-6" style={{ background: v.theme === 'light' ? '#F0F0EF' : '#0B0B0C' }}>
        <div className="w-full max-w-[760px]"><LensReveal {...v} /></div>
      </div>
    ),
    usage: (v, d) => `import LensReveal from './LensReveal';

<LensReveal${changed(v, d)}
  base={{ src: '/before.jpg', alt: 'The kitchen before the renovation', label: 'Before' }}
  reveal={{ src: '/after.jpg', alt: 'The same kitchen after the renovation', label: 'After' }}
/>`,
  },
  'hover-preview-list': {
    defaults: { heading: 'Recent projects', eyebrow: 'Selected work · sample data', previewWidth: 300, lag: 0.5, theme: 'dark', accent: '#FF5A1F' },
    controls: [
      { prop: 'heading', type: 'text', label: 'Heading' },
      { prop: 'eyebrow', type: 'text', label: 'Eyebrow' },
      { prop: 'previewWidth', type: 'range', label: 'Preview width (px)', min: 160, max: 440, step: 10 },
      { prop: 'lag', type: 'range', label: 'Trail', min: 0, max: 1, step: 0.05 },
      ...sectionCommon,
    ],
    props: [
      ['items', 'HoverPreviewItem[]', '6 sample projects', '{ title, href?, meta?, image? }. With href the row is a link, without it a button (use onSelect). image is shown floating on hover/focus and inline on touch screens. The built-in items and artwork are sample data.'],
      ['eyebrow', 'string', "'Selected work · sample data'", 'Small line above the heading. Empty hides it.'],
      ['heading', 'string', "'Recent projects'", 'Heading above the list (h2). Empty hides it.'],
      ['previewWidth', 'number', '300', 'Width of the floating preview in px (4:3). Never more than 62% of the screen.'],
      ['lag', 'number', '0.5', 'How far the preview trails the cursor: 0 none, 1 heavy. Ignored with reduced motion.'],
      ['emptyText', 'string', "'No projects to show yet.'", 'Shown when items is empty.'],
      ['onSelect', '(item, index) => void', '—', 'Called when a row is chosen. Links still navigate.'],
      ...themeRowsWith('#FF5A1F'),
      common,
    ],
    preview: (v) => (
      <div className="h-full min-h-[520px] w-full p-4 sm:p-8" style={{ background: v.theme === 'light' ? '#F0F0EF' : '#0B0B0C' }}>
        <div className="mx-auto w-full max-w-[1000px]"><HoverPreviewList {...v} /></div>
      </div>
    ),
    usage: (v, d) => `import HoverPreviewList from './HoverPreviewList';

<HoverPreviewList${changed(v, d)}
  items={[
    { title: 'Spring campaign', meta: 'Branding · 2026', href: '/work/spring', image: '/work/spring.jpg' },
    { title: 'Booking flow', meta: 'Product · 2025', href: '/work/booking', image: '/work/booking.jpg' },
  ]}
/>`,
  },
  'prompt-hero': {
    section: true,
    fullBleed: true,
    defaults: { title: 'Ask for the thing you actually need.', submitLabel: 'Send', typeSpeed: 38, chipCount: 4, autoType: true, theme: 'dark', accent: '#FF5A1F' },
    controls: [
      { prop: 'title', type: 'text', label: 'Headline' },
      { prop: 'submitLabel', type: 'text', label: 'Button' },
      { prop: 'autoType', type: 'toggle', label: 'Type examples by themselves' },
      { prop: 'typeSpeed', type: 'range', label: 'Typing (ms per letter)', min: 15, max: 120, step: 1 },
      { prop: 'chipCount', type: 'range', label: 'Example chips', min: 0, max: 6, step: 1 },
      ...sectionCommon,
    ],
    props: [
      ['eyebrow', 'string', "'Sample AI assistant'", 'Small line above the headline.'],
      ['title', 'string', "'Ask for the thing you actually need.'", 'The headline (h1).'],
      ['text', 'string', '—', 'The paragraph under the headline.'],
      ['label', 'string', "'Your prompt'", 'Visible label of the prompt box.'],
      ['placeholder', 'string', "'Describe what you need…'", 'Shown once the visitor has taken over the box.'],
      ['submitLabel', 'string', "'Send'", 'Submit button text.'],
      ['onSubmit', '(prompt: string) => void', '—', 'Called with the trimmed prompt on Send or Enter (Shift + Enter adds a line). Without it the panel says nothing was sent.'],
      ['suggestions', 'PromptSuggestion[]', 'sample set', 'Examples: { prompt, label?, reply? }. The demo types each prompt and shows its reply. The built-in ones are sample data, and the panel is labelled "Sample reply".'],
      ['chipCount', 'number', '4', 'How many suggestions show as clickable chips (the demo cycles through all).'],
      ['chipsLabel', 'string', "'Try an example'", 'Heading of the chip list.'],
      ['previewLabel', 'string', "'Sample reply'", 'Badge on the reply panel.'],
      ['previewNote', 'string', "'Written in advance to show the idea, not generated.'", 'Line next to the badge.'],
      ['sentText', 'string', 'depends on onSubmit', 'Line shown with the sent prompt.'],
      ['autoType', 'boolean', 'true', 'Type the examples by themselves while the box is idle. Stops for good on focus; has a pause button; off with reduced motion (the first example shows fully typed).'],
      ['typeSpeed', 'number', '38', 'Ms per typed letter.'],
      ['height', 'string', '—', "Minimum height of the section, e.g. '100svh'."],
      ...themeRowsWith('#FF5A1F'),
      common,
    ],
    preview: (v) => (
      <SectionDemo v={v}>
        <PromptHero {...v} height="100%" />
      </SectionDemo>
    ),
    usage: (v, d) => `import PromptHero from './PromptHero';

<PromptHero${changed(v, d)}
  suggestions={[
    { prompt: 'Summarise this contract in five bullet points', label: 'Summarise', reply: 'Your own sample reply…' },
    { prompt: 'Write a reply to this customer email', label: 'Reply to email' },
  ]}
  onSubmit={(prompt) => sendToYourModel(prompt)}
/>`,
  },
  'drum-strip': {
    transparentPreview:true,section:true,fullBleed:true,
    defaults:{"theme":'dark',"accent":'#FF5A1F',"title":"Pacific roll","bend":24,"size":100,"radius":8,"speed":550,"showLabels":true,"showControls":true,"autoPlay":false,"interval":4},controls:[{"prop":"theme","label":"Theme","type":"select","options":["light","dark"]},{ prop: 'accent', type: 'color', label: 'Accent', presets: mechanicalPalettes },{"prop":"title","label":"Heading","type":"text"},{"prop":"bend","label":"Bend angle","type":"range","min":8,"max":36,"step":1},{"prop":"size","label":"Scale (%)","type":"range","min":70,"max":115,"step":1},{"prop":"radius","label":"Corner radius","type":"range","min":0,"max":30,"step":1},{"prop":"speed","label":"Motion (ms)","type":"range","min":100,"max":1200,"step":50},{"prop":"showLabels","label":"Captions","type":"toggle"},{"prop":"showControls","label":"Navigation","type":"toggle"},{"prop":"autoPlay","label":"Autoplay","type":"toggle"},{"prop":"interval","label":"Interval (s)","type":"range","min":2,"max":12,"step":1}],props:[["theme","'light' | 'dark'","'dark'","Theme for the gallery."],["accent","string","'#FF5A1F'","Accent for the gallery."],["title","string","Pacific roll","Heading for the gallery."],["bend","number","24","Bend angle for the gallery."],["size","number","100","Scale (%) for the gallery."],["radius","number","8","Corner radius for the gallery."],["speed","number","550","Motion (ms) for the gallery."],["showLabels","boolean","true","Captions for the gallery."],["showControls","boolean","true","Navigation for the gallery."],["autoPlay","boolean","false","Autoplay for the gallery."],["interval","number","4","Interval (s) for the gallery."],["items","PrintItem[]","Nine prints","{ title, src?, alt? }. Replace the artwork with your image URLs. alt says what the picture shows."],["className","string","—","Extra classes on the root."]],
    preview:(v)=><DrumStrip key={String(v.autoPlay)+String(v.expanded)} {...v}/>,
    usage:(v,d)=>sectionExample('DrumStrip',v,d),
  },
  'waitlist-hero': {
    section: true,
    fullBleed: true,
    defaults: wlValues('stardust', { title: 'Get in before the doors open.', buttonLabel: 'Join the waitlist', samplePosition: 1284, sampleResult: 'success' }),
    presets: (['stardust', 'aurora', 'signal', 'ink'] as const).map((name) => ({
      name,
      label: name[0].toUpperCase() + name.slice(1),
      values: wlValues(name),
    })),
    controls: [
      { prop: 'preset', type: 'select', label: 'Preset', options: ['stardust', 'aurora', 'signal', 'ink'] },
      { prop: 'shape', type: 'select', label: 'Resting shape', options: ['nebula', 'ring', 'wave', 'vortex'] },
      { prop: 'count', type: 'range', label: 'Particles', min: 10000, max: 120000, step: 2000 },
      { prop: 'particleSize', type: 'range', label: 'Particle size', min: 0.4, max: 3, step: 0.05 },
      { prop: 'depth', type: 'range', label: 'Depth of field', min: 0, max: 1, step: 0.05 },
      { prop: 'glow', type: 'range', label: 'Glow', min: 0, max: 2, step: 0.05 },
      { prop: 'grain', type: 'range', label: 'Film grain', min: 0, max: 1, step: 0.05 },
      { prop: 'speed', type: 'range', label: 'Drift speed', min: 0, max: 3, step: 0.05 },
      { prop: 'turbulence', type: 'range', label: 'Turbulence', min: 0, max: 2, step: 0.05 },
      { prop: 'pointerForce', type: 'range', label: 'Pointer force (minus pulls)', min: -2, max: 2, step: 0.05 },
      { prop: 'pointerRadius', type: 'range', label: 'Pointer reach', min: 0.3, max: 3, step: 0.05 },
      { prop: 'inertia', type: 'range', label: 'Inertia', min: 0, max: 1, step: 0.05 },
      { prop: 'formSpeed', type: 'range', label: 'Number forms in', min: 0.25, max: 3, step: 0.05 },
      { prop: 'quality', type: 'select', label: 'Quality', options: ['auto', 'low', 'high'] },
      { prop: 'paused', type: 'toggle', label: 'Pause motion' },
      { prop: 'title', type: 'text', label: 'Headline' },
      { prop: 'buttonLabel', type: 'text', label: 'Button' },
      { prop: 'samplePosition', type: 'range', label: 'Sample number', min: 1, max: 99999, step: 1 },
      { prop: 'sampleResult', type: 'select', label: 'Sample join', options: ['success', 'error'] },
      { prop: 'theme', type: 'select', label: 'Theme', options: ['dark', 'light'] },
      { prop: 'accent', type: 'color', label: 'Particles and button', presets: mechanicalPalettes },
      { prop: 'accent2', type: 'color', label: 'Rim light and highlights' },
      { prop: 'background', type: 'color', label: 'Background' },
    ],
    props: [
      ['showPause', 'boolean', 'true', 'The pause button. If you turn it off, offer another way to stop the motion.'],
      ['preset', "'stardust' | 'aurora' | 'signal' | 'ink'", "'stardust'", 'Named look. Every setting below starts from the preset, and any prop you pass wins.'],
      ['shape', "'nebula' | 'ring' | 'wave' | 'vortex'", 'from preset', 'What the particles settle into while nobody has joined.'],
      ['count', 'number', '60000', 'Particles on the GPU (10,000 to 120,000). Quality auto lowers it on slow devices.'],
      ['particleSize', 'number', '1', 'Size of each lit particle (0.4 to 3).'],
      ['depth', 'number', '0.6', 'Depth of field: near and far particles soften (0 to 1).'],
      ['glow', 'number', '1', 'Soft bloom around bright areas (0 to 2).'],
      ['grain', 'number', '0.35', 'Film grain that also stops colour banding (0 to 1).'],
      ['speed', 'number', '1', 'Drift speed of the resting shape (0 to 3).'],
      ['turbulence', 'number', '0.6', 'Strength of the flow that stirs the particles (0 to 2).'],
      ['pointerForce', 'number', '1', 'How hard the pointer pushes. Below zero it pulls (-2 to 2).'],
      ['pointerRadius', 'number', '1', 'How far the pointer reaches (0.3 to 3).'],
      ['inertia', 'number', '0.5', 'Spring feel: low snaps back, high swings and overshoots (0 to 1).'],
      ['formSpeed', 'number', '1', 'How fast the particles gather into the place number after joining (0.25 to 3).'],
      ['quality', "'auto' | 'low' | 'high'", "'auto'", 'Pixel ratio cap and particle budget. Auto adapts to the frame rate.'],
      ['paused', 'boolean', 'false', 'Freeze the motion on one rendered frame. Reduced-motion visitors always get a still frame.'],
      ['accent2', 'string', 'from preset', 'Second colour: rim light, highlights and the glow behind the cloud.'],
      ['background', 'string', 'from preset', 'Background colour. --cg-bg overrides the preset, this prop overrides both.'],
      ['eyebrow', 'string', "'Sample waitlist'", 'Small line above the headline.'],
      ['title', 'string', "'Get in before the doors open.'", 'The headline (h1).'],
      ['text', 'string', '—', 'The paragraph under the headline.'],
      ['points', 'string[]', 'three promises', 'Short lines under the form. [] hides them.'],
      ['label', 'string', "'Email address'", 'Visible label of the email field.'],
      ['placeholder', 'string', "'you@example.com'", 'Field placeholder.'],
      ['buttonLabel', 'string', "'Join the waitlist'", 'Submit button text.'],
      ['loadingLabel', 'string', "'Saving your place…'", 'Button text while onJoin runs (button aria-disabled, form aria-busy, no double submit).'],
      ['retryLabel', 'string', "'Try again'", 'Button text after an error.'],
      ['note', 'string', '—', 'Quiet line under the field (replaced by the error or validation message).'],
      ['invalidText', 'string', "'Enter an email address like name@example.com.'", 'Client-side validation message, linked with aria-describedby.'],
      ['errorText', 'string', '—', 'Shown when onJoin throws.'],
      ['onJoin', '(email: string) => Promise<{ position: number } | void>', '—', 'Save the email. Resolve with { position } and the particles gather into that number; resolve with nothing and they form a tick; throw for the error state. Without it the demo prints samplePosition, labelled "Sample number".'],
      ['status', "'idle' | 'loading' | 'error' | 'success'", '—', 'Controlled state, e.g. render the success view on the server for a returning visitor.'],
      ['position', 'number', '—', 'Controlled place in line. The component never invents a number.'],
      ['email', 'string', '—', 'Email shown after joining when status is controlled.'],
      ['samplePosition', 'number', '1284', 'Demo only (no onJoin): the number to print.'],
      ['sampleResult', "'success' | 'error'", "'success'", 'Demo only (no onJoin): make the join succeed or fail.'],
      ['ticketTitle', 'string', "'Early access'", 'Small line above "Your place in line".'],
      ['ticketText', 'string', '—', 'Line under the email after joining.'],
      ['noNumberText', 'string', "'Your number will arrive by email.'", 'Shown when no position came back.'],
      ['stubLabel', 'string', "'Admit one'", 'First word of the small line after joining.'],
      ['locale', 'string', "'en-US'", 'Number format locale (fixed so server and browser agree).'],
      ['height', 'string', '—', "Minimum height of the section, e.g. '100svh'."],
      ['theme', "'dark' | 'light'", 'from preset', 'Colour theme. Ink starts light, the others dark.'],
      ['accent', 'string', 'from preset', 'Particle and button colour. --cg-accent overrides the preset, this prop overrides both.'],
      common,
    ],
    preview: (v) => (
      <SectionDemo v={v}>
        <WaitlistHero {...wlLight(v)} height="100%" />
      </SectionDemo>
    ),
    usage: (v, d) => {
      // Print the preset, then only what differs from it.
      const base = { ...d, ...wlValues(String(v.preset ?? 'stardust')), preset: 'stardust' };
      return `import WaitlistHero from './WaitlistHero';

<WaitlistHero${changed(v, base, ['samplePosition', 'sampleResult'])}
  onJoin={async (email) => {
    const res = await fetch('/api/waitlist', { method: 'POST', body: JSON.stringify({ email }) });
    if (!res.ok) throw new Error('Could not join');
    return res.json(); // { position: 12840 }
  }}
/>`;
    },
  },
  'usage-pricing': {
    section: true,
    fullBleed: true,
    defaults: { title: 'Pay for what you use, nothing more.', currency: 'USD', locale: 'en-US', theme: 'dark', accent: '#FF5A1F' },
    controls: [
      { prop: 'currency', type: 'select', label: 'Currency', options: ['USD', 'EUR', 'GBP', 'INR', 'CAD'] },
      ...sectionCommon,
    ],
    props: [
      ['eyebrow', 'string', "'Pricing'", 'Small label above the heading.'],
      ['title', 'string', '—', 'The heading (also names the section landmark).'],
      ['text', 'string', '—', 'Paragraph under the heading.'],
      ['note', 'string', "'Sample pricing' with the sample plans", 'Pill next to the eyebrow. Empty hides it.'],
      ['meters', 'UsageMeter[]', 'sample seats, API calls, storage', '1–4 sliders: { id, label, unit?, unitOne?, min?, max?, step?, stops?, defaultValue? }. stops snaps to fixed values (10K, 100K, 1M…). Native <input type="range"> with a visible label and output.'],
      ['plans', 'UsagePlan[]', '4 sample plans', '{ id, name, base, description?, included?, rates?, limits?, maxPrice?, custom?, cta?, href? }. rates[meter] = { per?, price? } or { per?, tiers: [{ upTo?, price }] } (graduated). limits rule a plan out; maxPrice caps the bill; custom = price on request. The built-in plans are sample prices.'],
      ['currency', 'string', "'USD'", 'ISO 4217 code.'],
      ['locale', 'string', "'en-US'", 'Fixed locale for every number, so server and client print the same text.'],
      ['defaultUsage', 'Record<string, number>', '—', 'Starting value per meter id.'],
      ['onUsageChange', '(usage, result) => void', '—', 'Called on every slider change with the usage and priceFor() result.'],
      ['onChoose', '(planId, usage) => void', '—', "Called by the recommended plan's button when that plan has no href."],
      ...themeRowsWith('#FF5A1F'),
      common,
    ],
    preview: (v) => (
      <SectionDemo v={v}>
        <UsagePricing {...v} />
      </SectionDemo>
    ),
    usage: (v, d) => `import UsagePricing, { priceFor } from './UsagePricing';

<UsagePricing${changed(v, d)}
  meters={[
    { id: 'seats', label: 'Seats', unit: 'seats', unitOne: 'seat', min: 1, max: 100, defaultValue: 5 },
    { id: 'calls', label: 'API calls', unit: 'calls', stops: [0, 10000, 100000, 1000000] },
  ]}
  plans={[
    { id: 'free', name: 'Free', base: 0, included: { seats: 1, calls: 10000 }, limits: { seats: 1, calls: 10000 } },
    { id: 'team', name: 'Team', base: 29, included: { seats: 3, calls: 100000 },
      rates: { seats: { price: 10 }, calls: { per: 1000, tiers: [{ upTo: 400000, price: 0.6 }, { price: 0.4 }] } } },
    { id: 'enterprise', name: 'Enterprise', base: 0, custom: true, cta: 'Talk to sales', href: '/contact' },
  ]}
/>

// The same maths without the UI:
// priceFor({ seats: 5, calls: 250000 }, plans) -> { quotes: [...], recommended: 'team' }`,
  },
  'status-board': {
    section: true,
    fullBleed: true,
    defaults: { title: 'System status', days: 90, theme: 'dark', accent: '#FF5A1F' },
    controls: [
      { prop: 'title', type: 'text', label: 'Heading' },
      { prop: 'days', type: 'range', label: 'Days shown', min: 7, max: 90, step: 1 },
      ...sectionCommon,
    ],
    props: [
      ['title', 'string', "'System status'", 'The heading (also names the section landmark).'],
      ['description', 'string', 'mentions the number of days', 'Line under the heading.'],
      ['note', 'string', "'Sample data' with the sample services", 'Pill next to the eyebrow. Empty hides it.'],
      ['services', 'StatusService[]', '6 sample services', "{ id, name, description?, status?, history? }. history is oldest first: { date?: 'YYYY-MM-DD', status, uptime?, note? } or a bare status. Without dates, days line up from the end. status defaults to the last day's."],
      ['incidents', 'StatusIncident[]', '5 sample incidents', "{ id, title, impact, start, end?, services?, state?, summary? }. start/end are ISO date-times; no end = ongoing. Shown newest first."],
      ['days', 'number', '90', 'Days of history. Containers under 640 px draw the last 30.'],
      ['endDate', 'string', 'newest date in the data', "Last day shown, 'YYYY-MM-DD'. The component never reads the clock."],
      ['locale', 'string', "'en-US'", 'Fixed locale for dates and percentages (same text on server and client).'],
      ['timeZone', 'string', "'UTC'", 'Time zone for incident times.'],
      ['statusLabels', 'Partial<Record<ServiceStatus, string>>', '—', "Rename 'operational' | 'degraded' | 'partial' | 'major' | 'maintenance', e.g. for another language."],
      ['incidentLimit', 'number', '10', 'How many incidents to list.'],
      ...themeRowsWith('#FF5A1F'),
      common,
    ],
    preview: (v) => (
      <SectionDemo v={v}>
        <StatusBoard key={String(v.days)} {...v} />
      </SectionDemo>
    ),
    usage: (v, d) => `import StatusBoard from './StatusBoard';

<StatusBoard${changed(v, d)}
  endDate="2026-12-16"
  services={[
    { id: 'api', name: 'API', history: [{ date: '2026-12-15', status: 'operational', uptime: 100 }, { date: '2026-12-16', status: 'degraded', uptime: 99.8 }] },
    { id: 'web', name: 'Website', status: 'operational' },
  ]}
  incidents={[
    { id: 'i1', title: 'Slow API responses', impact: 'degraded', start: '2026-12-16T08:12:00Z', services: ['api'], state: 'Monitoring' },
  ]}
/>`,
  },
  'eclipse-404': {
    transparentPreview:true,section:true,fullBleed:true,
    defaults:{"theme":'dark',"accent":'#FF5A1F',"title":"Beyond the map.","message":"","button":"Back to home","href":"/","scale":100,"height":620,"showCode":true,"animate":true,"speed":12},controls:[{"prop":"theme","label":"Theme","type":"select","options":["light","dark"]},{ prop: 'accent', type: 'color', label: 'Accent', presets: mechanicalPalettes },{"prop":"title","label":"Heading","type":"text"},{"prop":"message","label":"Description","type":"text"},{"prop":"button","label":"Button text","type":"text"},{"prop":"href","label":"Home URL","type":"text"},{"prop":"scale","label":"Satellite size","type":"range","min":60,"max":135,"step":1},{"prop":"height","label":"Page height","type":"range","min":440,"max":920,"step":20},{"prop":"showCode","label":"Error code","type":"toggle"},{"prop":"animate","label":"Motion","type":"toggle"},{"prop":"speed","label":"Cycle (s)","type":"range","min":4,"max":28,"step":1}],props:[
      ['showPause', 'boolean', 'true', 'The pause button. If you turn it off, offer another way to stop the motion.'],
      ["theme","'light' | 'dark'","'dark'","Theme for the error page."],["accent","string","'#FF5A1F'","Accent for the error page."],["title","string","Beyond the map.","Heading for the error page."],["message","string","","Description for the error page."],["button","string","Back to home","Button text for the error page."],["href","string","/","Home URL for the error page."],["scale","number","100","Satellite size for the error page."],["height","number","620","Page height for the error page."],["showCode","boolean","true","Error code for the error page."],["animate","boolean","true","Motion for the error page."],["speed","number","12","Cycle (s) for the error page."],["className","string","—","Extra classes on the root."]],
    preview:(v)=><Eclipse404 {...v}/>,
    usage:(v,d)=>sectionExample('Eclipse404',v,d),
  },
  'globe-reach': {
    section: true,
    fullBleed: true,
    defaults: { title: 'Close to every customer, wherever they are.', autoRotate: true, rotateSpeed: 6, theme: 'dark', accent: '#FF5A1F' },
    controls: [
      { prop: 'title', type: 'text', label: 'Headline' },
      { prop: 'autoRotate', type: 'toggle', label: 'Turn by itself' },
      { prop: 'rotateSpeed', type: 'range', label: 'Turn speed (°/s)', min: 0, max: 30, step: 1 },
      ...sectionCommon,
    ],
    props: [
      ['eyebrow', 'string', "'Sample network'", 'Small line above the headline.'],
      ['title', 'string', "'Close to every customer, wherever they are.'", 'The headline (h2). Also names the section.'],
      ['text', 'string', '—', 'Paragraph under the headline.'],
      ['cities', 'GlobeCity[]', 'sample set', 'Cities: { id, name, lat, lon, note? }. The built-in ten are sample data.'],
      ['routes', 'GlobeRoute[]', 'sample set', 'Arcs by city id: { from, to, label? }. Unknown ids and loops are skipped.'],
      ['listTitle', 'string', "'Cities'", 'Heading of the city list.'],
      ['routesTitle', 'string', "'Routes'", 'Heading of the route list.'],
      ['dataNote', 'string', "'Sample cities and routes, for illustration only.'", 'Small note under the lists. Empty hides it.'],
      ['emptyText', 'string', "'No cities yet.'", 'Shown when there are no cities.'],
      ['autoRotate', 'boolean', 'true', 'Turn slowly by itself. Stops while the globe has focus, while a city is highlighted and for a moment after a drag or key press.'],
      ['rotateSpeed', 'number', '6', 'Degrees per second of the slow turn.'],
      ['defaultPaused', 'boolean', 'false', 'Start with the turn and the travelling arcs paused.'],
      ['initialLon', 'number', '20', 'Longitude facing the viewer at first.'],
      ['initialLat', 'number', '18', 'Latitude facing the viewer at first (-60 to 60).'],
      ['globeLabel', 'string', "'Globe'", 'Accessible name of the globe (a slider whose value text says where it is centred).'],
      ['hint', 'string', "'Drag the globe or use the arrow keys to turn it. Home resets the view.'", 'Visible instructions under the globe, also its description.'],
      ['pauseLabel', 'string', "'Pause globe animation'", 'Accessible name of the pause button.'],
      ['height', 'string', '—', "Minimum height of the section, e.g. '100svh'."],
      ...themeRowsWith('#FF5A1F'),
      common,
    ],
    preview: (v) => (
      <SectionDemo v={v}>
        <GlobeReach {...v} height="100%" />
      </SectionDemo>
    ),
    usage: (v, d) => `import GlobeReach from './GlobeReach';

<GlobeReach${changed(v, d)}
  cities={[
    { id: 'ber', name: 'Berlin', lat: 52.52, lon: 13.4, note: 'Office' },
    { id: 'tor', name: 'Toronto', lat: 43.65, lon: -79.38 },
  ]}
  routes={[{ from: 'ber', to: 'tor', label: '42 ms' }]}
  dataNote=""
/>`,
  },
  'horizontal-showcase': {
    section: true,
    fullBleed: true,
    defaults: { "mode":"wide","secondary":"#23ccef","split":9,"speed":1,"intensity":1,"response":1,"glow":0.6,"grain":0.25, title: 'Selected work.', allLabel: 'All projects', scrollHint: 'Scroll', theme: 'dark', accent: '#FF5A1F' },
    controls: [
      {"prop":"mode","label":"Mode","type":"select","options":["wide","portrait"]},
      {"prop":"secondary","label":"Secondary","type":"color"},
      {"prop":"split","label":"Split","type":"range","min":0,"max":24,"step":1},
      {"prop":"speed","label":"Speed","type":"range","min":0.2,"max":2,"step":0.05},
      {"prop":"intensity","label":"Intensity","type":"range","min":0,"max":2,"step":0.05},
      {"prop":"response","label":"Pointer response","type":"range","min":0,"max":2,"step":0.05},
      {"prop":"glow","label":"Glow","type":"range","min":0,"max":1,"step":0.05},
      {"prop":"grain","label":"Grain","type":"range","min":0,"max":1,"step":0.05},
      { prop: 'title', type: 'text', label: 'Headline' },
      ...sectionCommon,
    ],
    props: [
      ["mode","wide | portrait","wide","Visual arrangement."],
      ["secondary","string","#23ccef","Second effect colour (hex)."],
      ["split","number","9","Maximum colour separation in pixels."],
      ["speed","number","1","Motion speed."],
      ["intensity","number","1","Scroll distortion."],
      ["response","number","1","Pointer influence."],
      ["glow","number","0.6","Light strength."],
      ["grain","number","0.25","Texture opacity."],
      ['eyebrow', 'string', "'Selected work (sample)'", 'Small line above the headline.'],
      ['title', 'string', "'Selected work.'", 'The headline (h2). Also names the section.'],
      ['text', 'string', '—', 'Paragraph next to the headline.'],
      ['projects', 'ShowcaseProject[]', 'sample set', 'Cards: { title, tag?, year?, image?, imageAlt?, href? }. Without an image a card shows a numbered gradient; with href the whole card is a link. The built-in six are sample data.'],
      ['allLabel', 'string', "'All projects'", 'Text of the link to all work. Empty hides it.'],
      ['allHref', 'string', "'#'", 'Where that link goes.'],
      ['scrollHint', 'string', "'Scroll'", 'Small cue next to the progress bar while the reel is pinned.'],
      ['emptyText', 'string', "'No projects yet.'", 'Shown when there are no projects.'],
      ['height', 'string', "'100svh'", "Height of the pinned view, e.g. '80vh'. Inside a scrolling box it defaults to the box's height."],
      ['scrollContainer', 'RefObject<HTMLElement>', 'found by itself', 'The scrolling element, when the page scrolls inside a box. Left out, the nearest scrolling ancestor (or the window) is used.'],
      ...themeRowsWith('#FF5A1F'),
      common,
    ],
    preview: (v) => (
      <SectionDemo v={v}>
        <HorizontalShowcase {...v} />
      </SectionDemo>
    ),
    usage: (v, d) => `import HorizontalShowcase from './HorizontalShowcase';

{/* Sticky needs every ancestor up to the scrolling element to have overflow visible:
    overflow: hidden on a wrapper stops the reel from pinning (use overflow: clip instead). */}
<HorizontalShowcase${changed(v, { ...d, mode: undefined, secondary: undefined })}
  projects={[
    { title: 'Your project', tag: 'Brand identity', year: 2026, image: '/work/one.jpg', href: '/work/one' },
    { title: 'Another project', tag: 'Website', year: 2025, href: '/work/two' },
  ]}
/>`,
  },
  'video-testimonials': {
    section: true,
    fullBleed: true,
    defaults: { title: 'Heard it from them, not from us.', theme: 'dark', accent: '#FF5A1F' },
    controls: [
      { prop: 'title', type: 'text', label: 'Heading' },
      ...sectionCommon,
    ],
    props: [
      ['eyebrow', 'string', "'Sample video testimonials'", 'Small line above the heading.'],
      ['title', 'string', "'Heard it from them, not from us.'", 'The heading (h2). Also names the section landmark.'],
      ['text', 'string', '—', 'The paragraph under the heading.'],
      ['items', 'VideoTestimonial[]', 'sample set', 'Each { name, role?, quote, transcript?, poster?, src?, captions?: { src, lang?, label? }, duration?, sample? }. With src the frame is a "Play testimonial from …" button; without it the frame is a quote card with no play button. The quote is always shown under the frame and the transcript under "Read transcript", so the wall works without video. The built-in items are invented people with no video, tagged Sample.'],
      ['emptyText', 'string', "'No testimonials yet.'", 'Shown when items is empty.'],
      ['height', 'string', '—', "Minimum height of the section, e.g. '100svh'."],
      ...themeRowsWith('#FF5A1F'),
      common,
    ],
    preview: (v) => (
      <SectionDemo v={v}>
        <VideoTestimonials {...v} height="100%" />
      </SectionDemo>
    ),
    usage: (v, d) => `import VideoTestimonials from './VideoTestimonials';

<VideoTestimonials${changed(v, d)}
  items={[
    {
      name: 'Your customer',
      role: 'What they do',
      quote: 'The line that sums up their video.',
      transcript: 'Every word they say in the video.',
      poster: '/films/customer.jpg',
      src: '/films/customer.mp4',
      captions: { src: '/films/customer.vtt', lang: 'en' },
      duration: '1:12',
    },
  ]}
/>`,
  },
  'ocean-404': {
    transparentPreview:true,section:true,fullBleed:true,
    defaults:{"theme":"dark","accent":'#FF5A1F',"title":"Lost at sea.","message":"","button":"Back to home","href":"/","fish":17,"height":620,"showCode":true,"animate":true,"speed":12},controls:[{"prop":"theme","label":"Theme","type":"select","options":["light","dark"]},{ prop: 'accent', type: 'color', label: 'Accent', presets: mechanicalPalettes },{"prop":"title","label":"Heading","type":"text"},{"prop":"message","label":"Description","type":"text"},{"prop":"button","label":"Button text","type":"text"},{"prop":"href","label":"Home URL","type":"text"},{"prop":"fish","label":"Fish count","type":"range","min":3,"max":30,"step":1},{"prop":"height","label":"Page height","type":"range","min":440,"max":920,"step":20},{"prop":"showCode","label":"Error code","type":"toggle"},{"prop":"animate","label":"Motion","type":"toggle"},{"prop":"speed","label":"Cycle (s)","type":"range","min":4,"max":28,"step":1}],props:[
      ['showPause', 'boolean', 'true', 'The pause button. If you turn it off, offer another way to stop the motion.'],
      ["theme","'light' | 'dark'","dark","Theme for the error page."],["accent","string","'#FF5A1F'","Accent for the error page."],["title","string","Lost at sea.","Heading for the error page."],["message","string","","Description for the error page."],["button","string","Back to home","Button text for the error page."],["href","string","/","Home URL for the error page."],["fish","number","17","Fish count for the error page."],["height","number","620","Page height for the error page."],["showCode","boolean","true","Error code for the error page."],["animate","boolean","true","Motion for the error page."],["speed","number","12","Cycle (s) for the error page."],["className","string","—","Extra classes on the root."]],
    preview:(v)=><Ocean404 {...v}/>,
    usage:(v,d)=>sectionExample('Ocean404',v,d),
  },
  'event-schedule': {
    section: true,
    fullBleed: true,
    defaults: { title: 'Programme', timeZone: 'UTC', locale: 'en-GB', theme: 'dark', accent: '#FF5A1F' },
    controls: [
      { prop: 'timeZone', type: 'select', label: 'Time zone', options: ['UTC', 'Europe/Lisbon', 'America/New_York', 'Asia/Kolkata'] },
      ...sectionCommon,
    ],
    props: [
      ['title', 'string', "'Programme'", 'The heading (also names the section landmark and the day tabs).'],
      ['eyebrow', 'string', "sample event name, else 'Schedule'", 'Small label above the heading. Empty string hides it.'],
      ['description', 'string', 'a sample line with the sample sessions', 'Line under the heading.'],
      ['note', 'string', "'Sample data' with the sample sessions", 'Pill next to the eyebrow. Empty hides it.'],
      ['sessions', 'ScheduleSession[]', '20 sample sessions over 3 days', "{ id, title, start, end?, track?, room?, speakers?: { name, role? }[], description?, kind?: 'session' | 'break' }. start/end are ISO date-times with an offset. Breaks can't be starred and hide while a filter is on."],
      ['tracks', 'ScheduleTrack[]', '4 sample tracks', '{ id, name } in display order. Each track gets its own shape; unknown ids used by sessions are added by id.'],
      ['days', 'ScheduleDay[]', 'the days that have sessions', "{ date: 'YYYY-MM-DD', label? } in order, e.g. to show an empty day or name a day 'Workshops'."],
      ['timeZone', 'string', "'UTC'", 'Time zone for printing times and splitting sessions into days. Fixed, so server and client print the same text.'],
      ['locale', 'string', "'en-GB'", 'Fixed locale for dates and times.'],
      ['now', 'string', '—', 'Sample uses 09:35 UTC on day one. For custom sessions, pass an ISO date-time to draw the Now line and mark sessions on now / ended. The component never reads the clock.'],
      ['starred', 'string[]', '—', 'Starred session ids (controlled).'],
      ['defaultStarred', 'string[]', '[]', 'Starred ids at first render (uncontrolled).'],
      ['onStarChange', '(starred: string[], change: { id, starred }) => void', '—', 'Called on every star toggle with the new list.'],
      ['defaultDay', 'string', "day of now, else the first day", "'YYYY-MM-DD' of the tab to open first."],
      ['height', 'string', '—', "Minimum height of the section, e.g. '100svh'."],
      ...themeRowsWith('#FF5A1F'),
      common,
    ],
    preview: (v) => (
      <SectionDemo v={v}>
        <EventSchedule {...v} />
      </SectionDemo>
    ),
    usage: (v, d) => `import EventSchedule from './EventSchedule';

<EventSchedule${changed(v, d)}

  tracks={[{ id: 'main', name: 'Main stage' }, { id: 'lab', name: 'Lab' }]}
  sessions={[
    { id: 'key', title: 'Opening keynote', start: '2027-06-08T09:15:00+01:00', end: '2027-06-08T10:00:00+01:00', track: 'main', room: 'Hall A', speakers: [{ name: 'Ada Okonkwo' }] },
    { id: 'lunch', title: 'Lunch', start: '2027-06-08T12:00:00+01:00', end: '2027-06-08T13:00:00+01:00', kind: 'break' },
  ]}
  onStarChange={(ids) => localStorage.setItem('my-schedule', JSON.stringify(ids))}
/>`,
  },
  'careers-board': {
    section: true,
    fullBleed: true,
    defaults: { title: 'Come build with us', applyLabel: 'Apply for this role', theme: 'dark', accent: '#FF5A1F' },
    controls: [
      { prop: 'title', type: 'text', label: 'Heading' },
      { prop: 'eyebrow', type: 'text', label: 'Eyebrow' },
      { prop: 'applyLabel', type: 'text', label: 'Apply link text' },
      ...sectionCommon,
    ],
    props: [
      ['searchPlaceholder', 'string', "'Search roles'", 'Hint inside the search field.'],
      ['title', 'string', "'Come build with us'", 'The heading (also names the section landmark).'],
      ['eyebrow', 'string', "sample company, else 'Careers'", 'Small label above the heading. Empty string hides it.'],
      ['description', 'string', 'a sample line with the sample roles', 'Line under the heading.'],
      ['note', 'string', "'Sample data' with the sample roles", 'Pill next to the eyebrow. Empty hides it.'],
      ['roles', 'CareersRole[]', '8 sample roles', "{ id, title, team, location, workplace?: 'remote' | 'hybrid' | 'onsite', type?, salary?, summary?, responsibilities?: string[], href? }. Without href the role says applications open soon."],
      ['teams', 'CareersTeam[]', '4 sample teams', '{ name, blurb? } for team order and the line beside each team. Teams used by roles but not listed are added after.'],
      ['openApplicationHref', 'string', '—', 'Link for people who see no fitting role (shown under the list, in the no-results state and when there are no roles).'],
      ['applyLabel', 'string', "'Apply for this role'", "Text of each role's apply link (the role title is added for screen readers)."],
      ['height', 'string', '—', "Minimum height of the section, e.g. '100svh'."],
      ...themeRowsWith('#FF5A1F'),
      common,
    ],
    preview: (v) => (
      <SectionDemo v={v}>
        <CareersBoard {...v} />
      </SectionDemo>
    ),
    usage: (v, d) => `import CareersBoard from './CareersBoard';

<CareersBoard${changed(v, d)}
  teams={[{ name: 'Engineering', blurb: 'Builds the product.' }]}
  roles={[
    { id: 'fe', title: 'Frontend Engineer', team: 'Engineering', location: 'Berlin', workplace: 'hybrid', type: 'Full-time', summary: 'Own the web app.', responsibilities: ['Build features in React'], href: '/jobs/frontend' },
    { id: 'pd', title: 'Product Designer', team: 'Design', location: 'Remote', workplace: 'remote', href: '/jobs/designer' },
  ]}
  openApplicationHref="/jobs/open"
/>`,
  },
  'podcast-player': {
    section: true,
    fullBleed: true,
    defaults: { title: 'Designing for slow mornings', theme: 'dark', accent: '#FF5A1F' },
    controls: [
      { prop: 'title', type: 'text', label: 'Episode title' },
      ...sectionCommon,
    ],
    props: [
      ['eyebrow', 'string', "'Sample episode'", 'Small pill above the show name. Empty hides it.'],
      ['show', 'string', "'Field Notes on Making'", 'Show name (also printed on the drawn cover).'],
      ['episode', 'string', "'Episode 18'", 'Episode label.'],
      ['title', 'string', '—', 'Episode title (also names the section landmark).'],
      ['people', 'string', '—', 'Hosts and guests line.'],
      ['description', 'string', '—', 'Short episode description.'],
      ['date', 'string', '—', "Display date as plain text, e.g. 'March 4, 2026', so server and client print the same."],
      ['cover', 'string', '—', 'Cover image URL. Without one the cover is drawn with CSS.'],
      ['src', 'string', '—', 'Audio file. Plays only when the visitor presses play (no autoplay). Without one the player says "Audio not available" and chapters and transcript still work.'],
      ['duration', 'number', 'last chapter or line + 60 s', 'Length in seconds, used until the audio reports its own (and when there is no audio).'],
      ['peaks', 'number[]', 'sample peaks', 'Waveform peaks 0–1, any length; downsampled to at most 112 bars and normalised.'],
      ['chapters', '{ start, title }[]', '6 sample chapters', 'Start in seconds. Clickable to seek; the current one is marked and shown as ticks on the waveform.'],
      ['transcript', '{ start, speaker?, text }[]', '15 sample lines', 'Start in seconds. The current line lights up and follows playback inside its own scroll box; scrolling the box stops following until "Follow playback" is pressed.'],
      ['speeds', 'number[]', '[0.75, 1, 1.25, 1.5, 1.75, 2]', 'Choices in the native speed select.'],
      ['unavailableText', 'string', "'Audio not available in this sample…'", 'Message shown when there is no src.'],
      ['height', 'string', '—', "Minimum height of the section, e.g. '100svh'."],
      ...themeRowsWith('#FF5A1F'),
      common,
    ],
    preview: (v) => (
      <SectionDemo v={v}>
        <PodcastPlayer {...v} height="100%" />
      </SectionDemo>
    ),
    usage: (v, d) => `import PodcastPlayer from './PodcastPlayer';

<PodcastPlayer${changed(v, d)}
  show="The Workshop"
  episode="Episode 7"
  title="How we price small jobs"
  src="/audio/episode-7.mp3"
  duration={2460}
  peaks={peaks} // e.g. from audiowaveform or wavesurfer's exported peaks
  chapters={[
    { start: 0, title: 'Intro' },
    { start: 312, title: 'The minimum charge' },
  ]}
  transcript={[
    { start: 0, speaker: 'Mara', text: 'Welcome back to the workshop.' },
    { start: 14, speaker: 'Oren', text: 'Today: pricing the small jobs.' },
  ]}
/>`,
  },
  'grotto-404': {
    transparentPreview:true,section:true,fullBleed:true,
    defaults:{"theme":"dark","accent":'#FF5A1F',"title":"Off the trail.","message":"We couldn’t find this page. Follow the lights back to familiar ground.","button":"Back to home","href":"/","lights":170,"height":620,"showCode":true,"animate":true,"speed":12},controls:[{"prop":"theme","label":"Theme","type":"select","options":["light","dark"]},{ prop: 'accent', type: 'color', label: 'Accent', presets: mechanicalPalettes },{"prop":"title","label":"Heading","type":"text"},{"prop":"message","label":"Description","type":"text"},{"prop":"button","label":"Button text","type":"text"},{"prop":"href","label":"Home URL","type":"text"},{"prop":"lights","label":"Fireflies","type":"range","min":30,"max":280,"step":1},{"prop":"height","label":"Page height","type":"range","min":440,"max":920,"step":20},{"prop":"showCode","label":"Error code","type":"toggle"},{"prop":"animate","label":"Motion","type":"toggle"},{"prop":"speed","label":"Cycle (s)","type":"range","min":4,"max":28,"step":1}],props:[
      ['showPause', 'boolean', 'true', 'The pause button. If you turn it off, offer another way to stop the motion.'],
      ["theme","'light' | 'dark'","dark","Theme for the error page."],["accent","string","'#FF5A1F'","Accent for the error page."],["title","string","Off the trail.","Heading for the error page."],["message","string","We couldn’t find this page. Follow the lights back to familiar ground.","Description for the error page."],["button","string","Back to home","Button text for the error page."],["href","string","/","Home URL for the error page."],["lights","number","170","Fireflies for the error page."],["height","number","620","Page height for the error page."],["showCode","boolean","true","Error code for the error page."],["animate","boolean","true","Motion for the error page."],["speed","number","12","Cycle (s) for the error page."],["className","string","—","Extra classes on the root."]],
    preview:(v)=><Grotto404 {...v}/>,
    usage:(v,d)=>sectionExample('Grotto404',v,d),
  },
  'product-configurator': {
    section: true,
    fullBleed: true,
    defaults: { name: 'Halden table lamp', basePrice: 189, currency: 'USD', locale: 'en-US', theme: 'dark', accent: '#FF5A1F', decoration: 'none' },
    controls: [
      { prop: 'name', type: 'text', label: 'Product name' },
      { prop: 'currency', type: 'select', label: 'Currency', options: ['USD', 'EUR', 'GBP', 'INR', 'CAD'] },
      { prop: 'locale', type: 'select', label: 'Number format', options: ['en-US', 'en-GB', 'de-DE', 'en-IN', 'fr-CA'] },
      { prop: 'decoration', type: 'select', label: 'Decoration', options: ['default', 'none'] },
      ...sectionCommon,
    ],
    props: [
      ['eyebrow', 'string', "'Sample product' with the sample groups", 'Pill above the name. Empty hides it.'],
      ['name', 'string', "'Halden table lamp'", 'Product name (also names the section landmark).'],
      ['text', 'string', '—', 'Paragraph under the name.'],
      ['basePrice', 'number', '189', 'Price before options.'],
      ['groups', 'ConfigGroup[]', 'sample shade, material, size', "{ id, label, display?: 'swatch' | 'tile' | 'size', options: { id, name, price?, swatch?, detail?, soldOut?, reason?, look? }[] }. Each group is a native fieldset/legend radio group; names are always shown, never colour alone. soldOut options stay visible, disabled, with the reason linked by aria-describedby. look = { shade?, base?, trim?, finish?: 'matte' | 'wood' | 'metal' | 'stone', scale? } drives the drawn lamp. The built-in groups are sample prices."],
      ['defaultSelection', 'Record<string, string>', 'middle size with the sample', 'Starting option id per group; sold-out or unknown ids fall back to the first in-stock option.'],
      ['currency', 'string', "'USD'", 'ISO 4217 code.'],
      ['locale', 'string', "'en-US'", 'Fixed locale for prices, so server and client print the same text.'],
      ['note', 'string', 'sample-prices note with the sample', 'Small print under the button. Empty hides it.'],
      ['addLabel', 'string', "'Add to cart'", 'Button text (the total is appended).'],
      ['onChange', '(selection, price) => void', '—', 'Called on every change with the selection and the priceFor() result.'],
      ['onAddToCart', '(selection, price) => void | Promise', '—', 'Called by the button. Return a promise for an "Adding…" state; a rejection shows an error. Without it the demo says no cart is connected.'],
      ['height', 'string', '—', "Minimum height of the section, e.g. '100svh'."],
      ...themeRowsWith('#FF5A1F'),
      ['decoration', "'default' | 'none'", "'none'", 'none removes the corner wash and the wall glow.'],
      common,
    ],
    preview: (v) => (
      <SectionDemo v={v}>
        <ProductConfigurator {...v} />
      </SectionDemo>
    ),
    usage: (v, d) => `import ProductConfigurator, { priceFor } from './ProductConfigurator';

<ProductConfigurator${changed(v, d)}
  name="Field lamp"
  basePrice={149}
  groups={[
    { id: 'shade', label: 'Shade colour', display: 'swatch', options: [
      { id: 'moss', name: 'Moss', swatch: '#6f7f5a', look: { shade: '#6f7f5a' } },
      { id: 'sand', name: 'Sand', swatch: '#d9c7a3', price: 10, look: { shade: '#d9c7a3' } },
    ] },
    { id: 'size', label: 'Size', display: 'size', options: [
      { id: 'm', name: 'Medium', detail: '42 cm tall', look: { scale: 0.87 } },
      { id: 'l', name: 'Large', detail: '55 cm tall', price: 60, soldOut: true, reason: 'Back in April', look: { scale: 1 } },
    ] },
  ]}
  onAddToCart={(selection, price) => cart.add({ sku: 'field-lamp', selection, total: price.total })}
/>

// The same maths without the UI:
// priceFor({ shade: 'sand', size: 'm' }, groups, 149) -> { total: 159, lines: [...], complete: true, missing: [], unavailable: [] }`,
  },
  'reading-progress-toc': {
    section: true,
    fullBleed: true,
    defaults: { title: 'Designing pages people finish reading', tocTitle: 'On this page', progress: 'ring', theme: 'dark', accent: '#FF5A1F' },
    controls: [
      { prop: 'title', type: 'text', label: 'Article title' },
      { prop: 'tocTitle', type: 'text', label: 'Contents heading' },
      { prop: 'progress', type: 'select', label: 'Progress', options: ['ring', 'bar'] },
      ...sectionCommon,
    ],
    props: [
      ['eyebrow', 'string', "'Sample text'", 'Small line above the title.'],
      ['title', 'string', "'Designing pages people finish reading'", 'Article title (h2). Also names the article and the contents navigation.'],
      ['intro', 'string', 'sample line', 'Lead paragraph under the title. Empty hides it.'],
      ['sections', 'TocSection[]', 'sample article', 'Each { heading, key?, label?, paragraphs?: string[], content?: ReactNode }. key (or the heading) becomes the anchor, prefixed with an id from useId so two articles never clash; duplicates get -2, -3. label is a shorter name for the contents. The built-in six sections are sample text.'],
      ['tocTitle', 'string', "'On this page'", 'Heading of the contents, and the label of the folded bar on narrow layouts.'],
      ['progress', "'ring' | 'bar'", "'ring'", 'How reading progress shows beside the contents on wide layouts. Narrow layouts always show a thin bar under the folded contents.'],
      ['stickyTop', 'number', '16', 'Gap in px between the top of the screen (or scrolling box) and the sticky contents. Raise it under a fixed header.'],
      ['emptyText', 'string', "'Nothing to read here yet.'", 'Shown when sections is empty (the contents are hidden then).'],
      ...themeRowsWith('#FF5A1F'),
      common,
    ],
    preview: (v) => (
      <SectionDemo v={v}>
        <ReadingProgressToc {...v} />
      </SectionDemo>
    ),
    usage: (v, d) => `import ReadingProgressToc from './ReadingProgressToc';

{/* Sticky needs every ancestor up to the scrolling element to have overflow visible
    (overflow: hidden on a wrapper stops the contents from sticking; use overflow: clip). */}
<ReadingProgressToc${changed(v, d)}
  sections={[
    { heading: 'Getting started', paragraphs: ['First paragraph…', 'Second paragraph…'] },
    { heading: 'Configuration in depth', label: 'Configuration', paragraphs: ['…'] },
    { key: 'faq', heading: 'Frequently asked questions', content: <MyFaq /> },
  ]}
/>`,
  },
  'moodboard-canvas': {
    defaults: { title: 'Spring campaign moodboard', note: 'Sample board', height: 520, theme: 'dark', accent: '#FF5A1F' },
    controls: [
      { prop: 'title', type: 'text', label: 'Board name' },
      { prop: 'note', type: 'text', label: 'Pill' },
      { prop: 'height', type: 'range', label: 'Board height', min: 320, max: 760, step: 20 },
      ...sectionCommon,
    ],
    props: [
      ['title', 'string', "'Spring campaign moodboard'", 'Board name (h2). Also names the section and the board.'],
      ['note', 'string', "'Sample board'", 'Small pill next to the title. Empty hides it.'],
      ['cards', 'MoodboardCard[]', 'sample board', "Each { title, kind?: 'art' | 'note' | 'swatch' | 'type', text?, image?, art?: 'arches' | 'waves' | 'sun' | 'dots' | 'bloom' | 'stripes', tone?, id?, x?, y?, w?, h?, rotate? }. image shows a picture instead of the drawn art, which is SVG in the tone colour; cards without x and y are laid out in a loose masonry. The built-in 14 cards are a sample board."],
      ['height', 'number', '520', 'Height of the board view in px (capped at 80svh).'],
      ['minZoom', 'number', '0.25', 'Smallest zoom.'],
      ['maxZoom', 'number', '2.5', 'Largest zoom.'],
      ['emptyText', 'string', "'This board is empty. Pin some cards to get started.'", 'Shown when cards is empty.'],
      ['help', 'string', 'how-to line', 'Line under the board explaining the controls. Empty hides it visually; it still describes the board to screen readers.'],
      ...themeRowsWith('#FF5A1F'),
      common,
    ],
    preview: (v) => (
      <div className="grid h-full min-h-[620px] w-full place-items-center p-6" style={{ background: v.theme === 'light' ? '#F0F0EF' : '#0B0B0C' }}>
        <div className="w-full max-w-[1100px]"><MoodboardCanvas {...v} /></div>
      </div>
    ),
    usage: (v, d) => `import MoodboardCanvas from './MoodboardCanvas';

<MoodboardCanvas${changed(v, d)}
  cards={[
    { kind: 'art', art: 'waves', tone: '#4F8A9A', title: 'Tidal lines', text: 'Calm rhythm' },
    { kind: 'note', title: 'Brief', text: 'Warm, tactile, sunlit.' },
    { kind: 'swatch', title: 'Clay', text: '#C8643B', tone: '#C8643B' },
    { kind: 'type', title: 'Display type', x: 560, y: 80 },
  ]}
/>`,
  },
  'directory-404': {
    transparentPreview:true,section:true,fullBleed:true,
    defaults:{"theme":"dark","accent":'#FF5A1F',"title":"Page missing.","message":"This address may have changed. Try one of these destinations.","button":"Back to home","href":"/","path":"/journal/field-notes","height":620,"showCode":true,"browse":"/components","docs":"/components/introduction","journal":"/blog/","contact":"/links"},controls:[{"prop":"theme","label":"Theme","type":"select","options":["light","dark"]},{ prop: 'accent', type: 'color', label: 'Accent', presets: mechanicalPalettes },{"prop":"title","label":"Heading","type":"text"},{"prop":"message","label":"Description","type":"text"},{"prop":"button","label":"Button text","type":"text"},{"prop":"href","label":"Home URL","type":"text"},{"prop":"path","label":"Requested path","type":"text"},{"prop":"height","label":"Page height","type":"range","min":440,"max":920,"step":20},{"prop":"showCode","label":"Error code","type":"toggle"},{"prop":"browse","label":"Browse URL","type":"text"},{"prop":"docs","label":"Docs URL","type":"text"},{"prop":"journal","label":"Journal URL","type":"text"},{"prop":"contact","label":"Links URL","type":"text"}],props:[["theme","'light' | 'dark'","dark","Theme for the error page."],["accent","string","'#FF5A1F'","Accent for the error page."],["title","string","Page missing.","Heading for the error page."],["message","string","This address may have changed. Try one of these destinations.","Description for the error page."],["button","string","Back to home","Button text for the error page."],["href","string","/","Home URL for the error page."],["path","string","/journal/field-notes","Requested path for the error page."],["height","number","620","Page height for the error page."],["showCode","boolean","true","Error code for the error page."],["browse","string","/components","Browse URL for the error page."],["docs","string","/components/introduction","Docs URL for the error page."],["journal","string","/blog/","Journal URL for the error page."],["contact","string","/links","Links URL for the error page."],["destinations","{ label, href, icon? }[]","—","Your own cards instead of the four built-in ones. icon is an SVG path on a 24 by 24 grid."],["className","string","—","Extra classes on the root."]],
    preview:(v)=><Directory404 {...v}/>,
    usage:(v,d)=>sectionExample('Directory404',v,d),
  },
  'onboarding-checklist': {
    defaults: { title: 'Set up your workspace', dismissible: 'complete', completeOnAction: true, theme: 'dark', accent: '#FF5A1F', decoration: 'none' },
    controls: [
      { prop: 'title', type: 'text', label: 'Heading' },
      { prop: 'dismissible', type: 'select', label: 'Dismiss button', options: ['complete', 'always', 'never'] },
      { prop: 'completeOnAction', type: 'toggle', label: 'Action marks step done' },
      { prop: 'decoration', type: 'select', label: 'Decoration', options: ['default', 'none'] },
      ...sectionCommon,
    ],
    props: [
      ['steps', 'OnboardingStep[]', '5 sample steps', '{ id, title, description?, action?, href?, meta? }. description is the how-to shown when the step is open; action is the button text (a link when href is set); meta is a quiet label such as "2 min". The built-in steps are sample data.'],
      ['completed', 'string[]', '—', 'Controlled list of done step ids. Use with onChange.'],
      ['defaultCompleted', 'string[]', "[] (['workspace'] with the sample)", 'Done step ids at the start (uncontrolled).'],
      ['onChange', '(ids: string[]) => void', '—', 'Called with the new list of done ids when a checkbox or an action changes it.'],
      ['onAction', '(id: string) => void', '—', "Called when a step's action button is used. Optional: without it the button just marks the step done."],
      ['completeOnAction', 'boolean', 'true', 'Mark a step done when its action is used.'],
      ['autoAdvance', 'boolean', 'true', 'After ticking the open step, open the next step that is not done.'],
      ['defaultOpen', 'string | null', 'first step not done', 'Step expanded at the start. null opens none.'],
      ['dismissible', "'complete' | 'always' | 'never'", "'complete'", 'When the Dismiss button shows. Its space is kept, so nothing moves when it appears.'],
      ['onDismiss', '() => void', '—', 'Called after the card fades out and hides.'],
      ['eyebrow', 'string', "'Getting started'", 'Small label above the heading.'],
      ['title', 'string', "'Set up your workspace'", 'Heading; also names the card landmark.'],
      ['text', 'string', '—', 'Line under the heading.'],
      ['completeTitle', 'string', "'You are all set'", 'Heading once every step is done.'],
      ['completeText', 'string', '—', 'Line under the heading once every step is done.'],
      ['note', 'string', "'Sample steps' with the sample", 'Pill next to the eyebrow. Empty hides it.'],
      ['emptyText', 'string', "'No steps yet.'", 'Shown when steps is empty.'],
      ...themeRowsWith('#FF5A1F'),
      ['decoration', "'default' | 'none'", "'none'", 'none removes the glow, hairline and finish burst.'],
      common,
    ],
    preview: (v) => (
      <div className="grid h-full min-h-[560px] w-full place-items-center p-6" style={{ background: v.theme === 'light' ? '#F0F0EF' : '#0B0B0C' }}>
        <OnboardingChecklist key={String(v.dismissible) + String(v.completeOnAction)} {...v} />
      </div>
    ),
    usage: (v, d) => `import { useState } from 'react';
import OnboardingChecklist from './OnboardingChecklist';

const steps = [
  { id: 'profile', title: 'Complete your profile', meta: '1 min', description: 'Add a photo and your role.', action: 'Edit profile', href: '/settings/profile' },
  { id: 'invite', title: 'Invite your team', description: 'They get an email with a link.', action: 'Invite people' },
  { id: 'project', title: 'Create a project', description: 'Start blank or from a template.', action: 'New project' },
];

export function GettingStarted() {
  const [done, setDone] = useState([]);
  return (
    <OnboardingChecklist${changed(v, d)}
      steps={steps}
      completed={done}
      onChange={setDone}
      onAction={(id) => console.log('run', id)}
      onDismiss={() => localStorage.setItem('onboarding-hidden', '1')}
    />
  );
}`,
  },
  'code-diff': {
    defaults: { defaultView: 'unified', context: 3, theme: 'dark', accent: '#FF5A1F', decoration: 'none' },
    controls: [
      { prop: 'defaultView', type: 'select', label: 'View', options: ['unified', 'split'] },
      { prop: 'context', type: 'range', label: 'Context lines', min: 0, max: 6, step: 1 },
      { prop: 'decoration', type: 'select', label: 'Decoration', options: ['default', 'none'] },
      ...sectionCommon,
    ],
    props: [
      ['before', 'string', 'sample code', 'The old version. With neither before nor after given, a labelled sample is shown.'],
      ['after', 'string', 'sample code', 'The new version (what "Copy new version" copies).'],
      ['filename', 'string', "'src/cart.js' with the sample", 'Shown in the header and used in the accessible names.'],
      ['defaultView', "'unified' | 'split'", "'unified'", 'View shown first. Split falls back to one column when the component itself is narrower than 640 px.'],
      ['onViewChange', "(view: 'unified' | 'split') => void", '—', 'Called when the view switch changes.'],
      ['context', 'number', '3', 'Unchanged lines kept around each change; longer unchanged runs fold behind a "Show N unchanged lines" button.'],
      ['maxHeight', 'number', '—', 'Height limit in px; longer diffs scroll inside.'],
      ['beforeLabel', 'string', "'Before'", 'Column heading in split view.'],
      ['afterLabel', 'string', "'After'", 'Column heading in split view.'],
      ['note', 'string', "'Sample code' with the sample", 'Pill in the header. Empty hides it.'],
      ['label', 'string', "'Changes to <filename>'", 'Accessible name of the code regions.'],
      ...themeRowsWith('#FF5A1F'),
      ['decoration', "'default' | 'none'", "'none'", 'none removes the glow and hairline.'],
      common,
    ],
    preview: (v) => (
      <div className="grid h-full min-h-[520px] w-full place-items-center p-6" style={{ background: v.theme === 'light' ? '#F0F0EF' : '#0B0B0C' }}>
        <div className="w-full max-w-[860px]"><CodeDiff key={String(v.defaultView)} {...v} /></div>
      </div>
    ),
    usage: (v, d) => `import CodeDiff, { diffLines } from './CodeDiff';

<CodeDiff${changed(v, d)}
  filename="src/price.ts"
  before={oldSource}
  after={newSource}
/>

// The same diff without the UI:
// diffLines('a\\nb', 'a\\nc') -> [{ kind: 'same', text: 'a', oldNo: 1, newNo: 1 }, { kind: 'del', text: 'b', oldNo: 2, newNo: null }, { kind: 'add', text: 'c', oldNo: null, newNo: 2 }]`,
  },
  'product-tour': {
    defaults: { title: 'Take the two-minute tour', startLabel: 'Start tour', theme: 'dark', accent: '#FF5A1F', decoration: 'none' },
    controls: [
      { prop: 'title', type: 'text', label: 'Heading' },
      { prop: 'startLabel', type: 'text', label: 'Start button' },
      { prop: 'decoration', type: 'select', label: 'Decoration', options: ['default', 'none'] },
      ...sectionCommon,
    ],
    props: [
      ['steps', 'TourStep[]', '5 sample steps', '{ target, title, body, placement? }. target is a key that matches a data-tour="…" attribute inside the tour\'s screen (looked up inside the component only). placement: auto | top | bottom | left | right, used on containers 560 px and wider; narrower ones place the popover below (or above). A key with no match centres the popover. The built-in steps are sample data.'],
      ['children', 'ReactNode', 'sample dashboard', 'Your own screen. Mark the spots with data-tour="key". The built-in screen is a made-up dashboard labelled as sample.'],
      ['autoStart', 'boolean', 'false', 'Start the tour after the first paint. Focus stays where the visitor is; Esc still ends it.'],
      ['onStepChange', '(index: number, step: TourStep) => void', '—', 'Called each time a step opens.'],
      ['onFinish', '(completed: boolean) => void', '—', 'Called when the tour ends: true after Finish on the last step, false after Skip or Esc.'],
      ['eyebrow', 'string', "'Product tour'", 'Small label above the heading.'],
      ['title', 'string', "'Take the two-minute tour'", 'Heading; also names the region.'],
      ['text', 'string', "'A few quick stops around the screen below.'", 'Line under the heading.'],
      ['note', 'string', "'Sample app'", 'Pill next to the eyebrow. Empty hides it.'],
      ['startLabel', 'string', "'Start tour'", 'Text of the button that starts the tour.'],
      ['emptyText', 'string', "'No tour steps yet.'", 'Shown instead of the Start button when steps is empty.'],
      ...themeRowsWith('#FF5A1F'),
      ['decoration', "'default' | 'none'", "'none'", 'Set to none to hide the accent outline around the highlighted step.'],
      common,
    ],
    preview: (v) => (
      <div className="grid h-full min-h-[620px] w-full place-items-center p-6" style={{ background: v.theme === 'light' ? '#F0F0EF' : '#0B0B0C' }}>
        <div className="w-full max-w-[900px]">
          <ProductTour {...v} />
        </div>
      </div>
    ),
    usage: (v, d) => `import ProductTour from './ProductTour';

const steps = [
  { target: 'search', title: 'Find anything', body: 'Search reports, people and settings.' },
  { target: 'create', title: 'Start a report', body: 'Blank or from a template.', placement: 'left' },
  { target: 'chart', title: 'Spot the trend', body: 'Weekly sign-ups for the range you pick.' },
];

<ProductTour${changed(v, d)}
  steps={steps}
  onFinish={(completed) => localStorage.setItem('tour-done', String(completed))}
>
  {/* your screen: any elements with matching data-tour keys */}
  <AppScreen />
</ProductTour>`,
  },
  'event-horizon-404': {
    transparentPreview:true,section:true,fullBleed:true,
    defaults:{"theme":"dark","accent":'#FF5A1F',"title":"Lost in orbit.","message":"The page you’re looking for has drifted out of reach.","button":"Back to home","href":"/","tilt":-12,"height":620,"showCode":true,"animate":true,"speed":12},controls:[{"prop":"theme","label":"Theme","type":"select","options":["light","dark"]},{ prop: 'accent', type: 'color', label: 'Accent', presets: mechanicalPalettes },{"prop":"title","label":"Heading","type":"text"},{"prop":"message","label":"Description","type":"text"},{"prop":"button","label":"Button text","type":"text"},{"prop":"href","label":"Home URL","type":"text"},{"prop":"tilt","label":"Disc tilt","type":"range","min":-35,"max":35,"step":1},{"prop":"height","label":"Page height","type":"range","min":440,"max":920,"step":20},{"prop":"showCode","label":"Error code","type":"toggle"},{"prop":"animate","label":"Motion","type":"toggle"},{"prop":"speed","label":"Cycle (s)","type":"range","min":4,"max":28,"step":1}],props:[
      ['showPause', 'boolean', 'true', 'The pause button. If you turn it off, offer another way to stop the motion.'],
      ["theme","'light' | 'dark'","dark","Theme for the error page."],["accent","string","'#FF5A1F'","Accent for the error page."],["title","string","Lost in orbit.","Heading for the error page."],["message","string","The page you’re looking for has drifted out of reach.","Description for the error page."],["button","string","Back to home","Button text for the error page."],["href","string","/","Home URL for the error page."],["tilt","number","-12","Disc tilt for the error page."],["height","number","620","Page height for the error page."],["showCode","boolean","true","Error code for the error page."],["animate","boolean","true","Motion for the error page."],["speed","number","12","Cycle (s) for the error page."],["className","string","—","Extra classes on the root."]],
    preview:(v)=><EventHorizon404 {...v}/>,
    usage:(v,d)=>sectionExample('EventHorizon404',v,d),
  },
  'relay-board': {
    transparentPreview: true, section: true, fullBleed: true,
    defaults: { theme: 'dark', accent: '#FF5A1F', title: "Weekly report run", text: "Pick an agent to hold the signal there.", lead: "Lead", speed: 1, paused: false, showCount: true },
    controls: [
      ...mechanicalCommon,
      { prop: "speed", type: "range", label: "Speed", min: 0.4, max: 3, step: 0.1 },
      { prop: "showCount", type: "toggle", label: "Counter" },
      { prop: "paused", type: "toggle", label: "Paused" },
      { prop: "lead", type: "text", label: "Lead" },
      { prop: "title", type: "text", label: "Heading" },
    ],
    props: [
      ["title", "string", "'Weekly report run'", "Heading."],
      ["text", "string", "'Pick an agent…'", "Line under the heading. Empty hides it."],
      ["lead", "string", "'Lead'", "Name of the unit every signal starts from."],
      ["agents", "RelayAgent[]", "4 sample agents", "{ name, task, tools }. One to five agents with up to three tools each."],
      ["speed", "number", "1", "1 is one signal every 2.6 seconds."],
      ["paused", "boolean", "false", "Holds the board where it is."],
      ["showCount", "boolean", "true", "Shows the signal counter."],
      ["onSignal", "(agent: RelayAgent) => void", "—", "Called each time an agent gets the signal."],
      ...themeRowsWith('#FF5A1F'),
      common,
    ],
    preview: (v) => (
      <MechStage theme={v.theme}>
        <RelayBoard {...v} />
      </MechStage>
    ),
    usage: (v, d) => sectionExample('RelayBoard', v, d),
  },
  'patch-bay': {
    transparentPreview: true, section: true, fullBleed: true,
    defaults: { theme: 'dark', accent: '#FF5A1F', title: "Everything plugs in", text: "Press a tool to pull its plug.", hub: "Your app", speed: 1, paused: false },
    controls: [
      ...mechanicalCommon,
      { prop: "speed", type: "range", label: "Signal speed", min: 0.4, max: 3, step: 0.1 },
      { prop: "paused", type: "toggle", label: "Stop the signals" },
      { prop: "hub", type: "text", label: "Product name" },
      { prop: "title", type: "text", label: "Heading" },
    ],
    props: [
      ['showPause', 'boolean', 'true', 'The pause button. If you turn it off, offer another way to stop the motion.'],
      ["title", "string", "'Everything plugs in'", "Heading."],
      ["text", "string", "'Press a tool…'", "Line under the heading. Empty hides it."],
      ["inputs", "PatchTool[]", "4 sample tools", "{ name, off }. Up to five tools that feed your product. off starts it unplugged."],
      ["outputs", "PatchTool[]", "4 sample tools", "Up to five tools your product acts on."],
      ["hub", "string", "'Your app'", "Name on the unit in the middle."],
      ["speed", "number", "1", "1 is one signal along each cable every 2.4 seconds."],
      ["paused", "boolean", "false", "Stops the signals. Cables still plug in and out."],
      ["onChange", "(connected: string[]) => void", "—", "Called with the names of every tool still plugged in."],
      ...themeRowsWith('#FF5A1F'),
      common,
    ],
    preview: (v) => (
      <MechStage theme={v.theme}>
        <PatchBay {...v} />
      </MechStage>
    ),
    usage: (v, d) => sectionExample('PatchBay', v, d),
  },
  'crew-dispatch': {
    transparentPreview: true, section: true, fullBleed: true,
    defaults: { theme: 'dark', accent: '#FF5A1F', title: "One request, a whole crew", prompt: "Find out why sign-ups fell last week", typeSpeed: 42, hold: 5, paused: false, sendLabel: "Send" },
    controls: [
      ...mechanicalCommon,
      { prop: "typeSpeed", type: "range", label: "Typing (ms per letter)", min: 15, max: 120, step: 5 },
      { prop: "hold", type: "range", label: "Hold (s)", min: 0, max: 12, step: 1 },
      { prop: "paused", type: "toggle", label: "Paused" },
      { prop: "prompt", type: "text", label: "Request" },
      { prop: "sendLabel", type: "text", label: "Send label" },
      { prop: "title", type: "text", label: "Heading" },
    ],
    props: [
      ['showPause', 'boolean', 'true', 'The pause button. If you turn it off, offer another way to stop the motion.'],
      ["title", "string", "'One request, a whole crew'", "Heading."],
      ["prompt", "string", "sample request", "The request typed into the field."],
      ["crew", "CrewMember[]", "3 sample members", "{ role, job, tools }. One to four tickets with up to three tools each."],
      ["typeSpeed", "number", "42", "Milliseconds per letter."],
      ["hold", "number", "5", "Seconds the finished crew stays before it starts again. 0 plays once."],
      ["paused", "boolean", "false", "Holds the scene where it is."],
      ["sendLabel", "string", "'Send'", "Text on the send key."],
      ["onSend", "(prompt: string) => void", "—", "Called when a visitor sends their own request."],
      ...themeRowsWith('#FF5A1F'),
      common,
    ],
    preview: (v) => (
      <MechStage theme={v.theme}>
        <CrewDispatch key={String(v.prompt)} {...v} />
      </MechStage>
    ),
    usage: (v, d) => sectionExample('CrewDispatch', v, d),
  },
  'model-dial': {
    transparentPreview: true, section: true, fullBleed: true,
    defaults: { theme: 'dark', accent: '#FF5A1F', title: "Pick a model", text: "Turn the knob or press a name.", cycle: 4, paused: false },
    controls: [
      ...mechanicalCommon,
      { prop: "cycle", type: "range", label: "Turns by itself (s, 0 is off)", min: 0, max: 10, step: 1 },
      { prop: "paused", type: "toggle", label: "Paused" },
      { prop: "title", type: "text", label: "Heading" },
      { prop: "text", type: "text", label: "Text" },
    ],
    props: [
      ['showPause', 'boolean', 'true', 'The pause button. If you turn it off, offer another way to stop the motion.'],
      ["title", "string", "'Pick a model'", "Heading."],
      ["text", "string", "'Turn the knob…'", "Line under the heading. Empty hides it."],
      ["models", "DialModel[]", "6 sample models", "{ name, note, scores }. Two to eight stops. scores holds up to three numbers from 0 to 10."],
      ["value", "string", "—", "Picked model by name, when you control it."],
      ["defaultValue", "string", "first model", "Model that starts picked."],
      ["onChange", "(name: string) => void", "—", "Called when the dial lands on another model."],
      ["cycle", "number", "4", "Seconds between automatic turns, until someone touches the dial. 0 turns it off."],
      ["paused", "boolean", "false", "Stops the automatic turns."],
      ...themeRowsWith('#FF5A1F'),
      common,
    ],
    preview: (v) => (
      <MechStage theme={v.theme}>
        <ModelDial {...v} />
      </MechStage>
    ),
    usage: (v, d) => sectionExample('ModelDial', v, d),
  },
  'typing-deck': {
    transparentPreview: true, section: true, fullBleed: true,
    defaults: { theme: 'dark', accent: '#FF5A1F', label: "Message", layout: "qwerty", speed: 1, paused: false, showCount: true, sendLabel: "Send" },
    controls: [
      ...mechanicalCommon,
      { prop: "layout", type: "select", label: "Layout", options: ["qwerty", "qwertz", "azerty"] },
      { prop: "speed", type: "range", label: "Typing speed", min: 0.4, max: 3, step: 0.1 },
      { prop: "showCount", type: "toggle", label: "Counter" },
      { prop: "paused", type: "toggle", label: "Paused" },
      { prop: "label", type: "text", label: "Label" },
      { prop: "sendLabel", type: "text", label: "Send label" },
    ],
    props: [
      ['showPause', 'boolean', 'true', 'The pause button. If you turn it off, offer another way to stop the motion.'],
      ["label", "string", "'Message'", "Label of the text field."],
      ["lines", "string[]", "3 sample lines", "Lines the deck types by itself, one after another."],
      ["layout", "'qwerty' | 'qwertz' | 'azerty'", "'qwerty'", "Keyboard layout."],
      ["speed", "number", "1", "1 is about 10 characters a second."],
      ["paused", "boolean", "false", "Holds the typing."],
      ["showCount", "boolean", "true", "Shows the key counter."],
      ["sendLabel", "string", "'Send'", "Text on the send key."],
      ["placeholder", "string", "'Your turn…'", "Shown once a visitor takes over."],
      ["onKey", "(key: string) => void", "—", "Called on every key, from the demo or a visitor."],
      ["onSend", "(text: string) => void", "—", "Called when a visitor sends their line."],
      ...themeRowsWith('#FF5A1F'),
      common,
    ],
    preview: (v) => (
      <MechStage theme={v.theme}>
        <TypingDeck {...v} />
      </MechStage>
    ),
    usage: (v, d) => sectionExample('TypingDeck', v, d),
  },
  'quiz-deck': {
    transparentPreview: true, section: true, fullBleed: true,
    defaults: { theme: 'dark', accent: '#FF5A1F', title: "React warm-up", feedback: "instant", seconds: 0, passPercent: 60 },
    controls: [
      ...mechanicalCommon,
      { prop: "feedback", type: "select", label: "Show answers", options: ["instant", "end"] },
      { prop: "seconds", type: "range", label: "Clock (s, 0 is off)", min: 0, max: 60, step: 5 },
      { prop: "passPercent", type: "range", label: "Pass mark (%)", min: 0, max: 100, step: 5 },
      { prop: "title", type: "text", label: "Heading" },
    ],
    props: [
      ["title", "string", "'React warm-up'", "Heading."],
      ["questions", "QuizQuestion[]", "3 sample questions", "{ question, options, answer, why }. answer is the index of the right option. Up to nine options."],
      ["feedback", "'instant' | 'end'", "'instant'", "Show right and wrong after each question, or only at the end."],
      ["seconds", "number", "0", "Seconds per question. The clock starts with the first answer. 0 means no clock."],
      ["passPercent", "number", "60", "Percent needed to pass. 0 hides the verdict."],
      ["onComplete", "(result: QuizResult) => void", "—", "Called once with { right, total, percent, picks }."],
      ...themeRowsWith('#FF5A1F'),
      common,
    ],
    preview: (v) => (
      <MechStage theme={v.theme}>
        <QuizDeck key={String(v.seconds) + String(v.feedback)} {...v} />
      </MechStage>
    ),
    usage: (v, d) => sectionExample('QuizDeck', v, d),
  },
  'flip-dot-weather': {
    transparentPreview: true, section: true, fullBleed: true,
    defaults: { theme: 'dark', accent: '#FF5A1F', place: "Harbour Street", defaultHour: 0, defaultUnit: "C", speed: 1, paused: false },
    controls: [
      ...mechanicalCommon,
      { prop: "defaultHour", type: "range", label: "Starting hour", min: 0, max: 4, step: 1 },
      { prop: "defaultUnit", type: "select", label: "Unit", options: ["C", "F"] },
      { prop: "speed", type: "range", label: "Speed", min: 0.3, max: 3, step: 0.1 },
      { prop: "paused", type: "toggle", label: "Paused" },
      { prop: "place", type: "text", label: "Place" },
    ],
    props: [
      ['showPause', 'boolean', 'true', 'The pause button. If you turn it off, offer another way to stop the motion.'],
      ["place", "string", "'Harbour Street'", "Heading."],
      ["hours", "WeatherHour[]", "5 sample hours", "{ time, temp, scene, label }. temp is always Celsius. scene is 'sun', 'night', 'partly', 'cloud', 'rain', 'storm', 'snow', 'fog' or 'wind'."],
      ["defaultHour", "number", "0", "Hour that shows first."],
      ["onHourChange", "(index: number) => void", "—", "Called when a visitor picks an hour."],
      ["defaultUnit", "'C' | 'F'", "'C'", "Unit that shows first."],
      ["readings", "{ label, value }[]", "3 sample readings", "Up to three small readings. An empty list hides them."],
      ["speed", "number", "1", "1 is ten steps a second."],
      ["paused", "boolean", "false", "Holds the board on a still picture."],
      ...themeRowsWith('#FF5A1F'),
      common,
    ],
    preview: (v) => (
      <MechStage theme={v.theme}>
        <FlipDotWeather key={String(v.defaultHour) + String(v.defaultUnit)} {...v} />
      </MechStage>
    ),
    usage: (v, d) => sectionExample('FlipDotWeather', v, d),
  },
  'strip-recorder': {
    transparentPreview: true, section: true, fullBleed: true,
    defaults: { theme: 'dark', accent: '#FF5A1F', title: "Response time", text: "Last 30 minutes", shape: "line", fill: true, showChange: true, height: 260 },
    controls: [
      ...mechanicalCommon,
      { prop: "shape", type: "select", label: "Lines", options: ["line", "step"] },
      { prop: "fill", type: "toggle", label: "Fill" },
      { prop: "showChange", type: "toggle", label: "Change since the start" },
      { prop: "height", type: "range", label: "Height (px)", min: 160, max: 420, step: 10 },
      { prop: "title", type: "text", label: "Heading" },
    ],
    props: [
      ["title", "string", "'Response time'", "Heading."],
      ["text", "string", "'Last 30 minutes'", "Line under the heading. Empty hides it."],
      ["series", "RecorderSeries[]", "3 sample lines", "{ name, values }. One to four lines. The first uses the accent."],
      ["labels", "string[]", "sample times", "One label per value."],
      ["prefix", "string", "''", "Printed before every number, such as $."],
      ["unit", "string", "'ms'", "Printed after every number."],
      ["decimals", "number", "0", "Decimal places."],
      ["shape", "'line' | 'step'", "'line'", "Straight lines or steps."],
      ["fill", "boolean", "true", "Fills the space under each line."],
      ["showChange", "boolean", "true", "Shows the change since the first reading."],
      ["defaultIndex", "number", "last reading", "Where the needle starts."],
      ["height", "number", "260", "Height of the chart in px."],
      ["onIndexChange", "(index: number) => void", "—", "Called when the needle moves."],
      ...themeRowsWith('#FF5A1F'),
      common,
    ],
    preview: (v) => (
      <MechStage theme={v.theme}>
        <StripRecorder {...v} />
      </MechStage>
    ),
    usage: (v, d) => sectionExample('StripRecorder', v, d),
  },
  'piston-bars': {
    transparentPreview: true, section: true, fullBleed: true,
    defaults: { theme: 'dark', accent: '#FF5A1F', title: "Sign-ups by week", unit: "sign-ups", variant: "solid", goal: 300, height: 260 },
    controls: [
      ...mechanicalCommon,
      { prop: "variant", type: "select", label: "Bars", options: ["solid", "blocks"] },
      { prop: "goal", type: "range", label: "Goal (0 hides it)", min: 0, max: 500, step: 10 },
      { prop: "height", type: "range", label: "Height (px)", min: 160, max: 420, step: 10 },
      { prop: "unit", type: "text", label: "Unit" },
      { prop: "title", type: "text", label: "Heading" },
    ],
    props: [
      ["title", "string", "'Sign-ups by week'", "Heading."],
      ["bars", "PistonBar[]", "10 sample weeks", "{ label, parts }. Up to 24 bars with one or two parts each, bottom first."],
      ["parts", "string[]", "['Paid', 'Organic']", "Names of the parts, bottom first."],
      ["unit", "string", "'sign-ups'", "Word after the big number."],
      ["variant", "'solid' | 'blocks'", "'solid'", "Solid pistons, or a column of small blocks."],
      ["goal", "number", "300", "Draws a line to beat. 0 hides it."],
      ["defaultIndex", "number", "best bar", "Bar that starts picked."],
      ["height", "number", "260", "Height of the slots in px."],
      ["onPick", "(bar: PistonBar, index: number) => void", "—", "Called when a visitor picks a bar."],
      ...themeRowsWith('#FF5A1F'),
      common,
    ],
    preview: (v) => (
      <MechStage theme={v.theme}>
        <PistonBars {...v} />
      </MechStage>
    ),
    usage: (v, d) => sectionExample('PistonBars', v, d),
  },
  'tick-dial': {
    transparentPreview: true, section: true, fullBleed: true,
    defaults: { theme: 'dark', accent: '#FF5A1F', title: "Where the traffic comes from", text: "Share of 48,200 visits", variant: "share", ticks: 90 },
    controls: [
      ...mechanicalCommon,
      { prop: "variant", type: "select", label: "Layout", options: ["share", "meters"] },
      { prop: "ticks", type: "range", label: "Ticks in the ring", min: 36, max: 150, step: 6 },
      { prop: "title", type: "text", label: "Heading" },
      { prop: "text", type: "text", label: "Text" },
    ],
    props: [
      ["title", "string", "'Where the traffic comes from'", "Heading."],
      ["text", "string", "'Share of 48,200 visits'", "Line under the heading. Empty hides it."],
      ["items", "TickItem[]", "5 sample sources", "{ name, value }. Up to eight. For meters, each value is a percentage."],
      ["variant", "'share' | 'meters'", "'share'", "One ring split into parts, or one ring for every item."],
      ["prefix", "string", "''", "Printed before each value."],
      ["unit", "string", "''", "Printed after each value."],
      ["ticks", "number", "90", "Ticks in a full ring."],
      ["defaultIndex", "number", "0", "Part that starts picked."],
      ["onPick", "(item: TickItem, index: number) => void", "—", "Called when a visitor picks a part."],
      ...themeRowsWith('#FF5A1F'),
      common,
    ],
    preview: (v) => (
      <MechStage theme={v.theme}>
        <TickDial {...v} {...(v.variant === 'meters' ? { items: meterItems, title: 'Launch checklist', text: 'How ready each part is' } : {})} />
      </MechStage>
    ),
    usage: (v, d) => sectionExample('TickDial', v, d),
  },
  'day-keys': {
    transparentPreview: true, section: true, fullBleed: true,
    defaults: { theme: 'dark', accent: '#FF5A1F', title: "A year of commits", year: 2026, weekStart: "monday", showStats: true },
    controls: [
      ...mechanicalCommon,
      { prop: "weekStart", type: "select", label: "Week starts on", options: ["monday", "sunday"] },
      { prop: "year", type: "range", label: "Year", min: 2020, max: 2030, step: 1 },
      { prop: "showStats", type: "toggle", label: "Totals" },
      { prop: "title", type: "text", label: "Heading" },
    ],
    props: [
      ["title", "string", "'A year of commits'", "Heading."],
      ["year", "number", "2026", "The year to show."],
      ["data", "Record<string, number>", "sample data", "Amount per day, as { '2026-03-14': 5 }."],
      ["units", "[string, string]", "['commit', 'commits']", "Singular and plural word for the amounts."],
      ["steps", "[number, number, number]", "from the data", "Highest amount of the first three levels. Anything above is the fourth."],
      ["weekStart", "'monday' | 'sunday'", "'monday'", "First row of the calendar."],
      ["defaultDay", "string", "best day", "Day that starts picked, as '2026-03-14'."],
      ["showStats", "boolean", "true", "Shows the longest run and the best day."],
      ["onPick", "(day: string, amount: number) => void", "—", "Called when a visitor picks a day."],
      ...themeRowsWith('#FF5A1F'),
      common,
    ],
    preview: (v) => (
      <MechStage theme={v.theme}>
        <DayKeys key={String(v.year) + String(v.weekStart)} {...v} />
      </MechStage>
    ),
    usage: (v, d) => sectionExample('DayKeys', v, d),
  },
  'poll-card': {
    defaults: { demoState: 'idle', closed: false, locale: 'en-US', theme: 'dark', accent: '#FF5A1F', decoration: 'none' },
    controls: [
      { prop: 'demoState', type: 'select', label: 'State', options: ['idle', 'loading', 'error', 'voted'] },
      { prop: 'closed', type: 'toggle', label: 'Closed (results only)' },
      { prop: 'decoration', type: 'select', label: 'Decoration', options: ['default', 'none'] },
      ...sectionCommon,
    ],
    props: [
      ['question', 'string', 'sample question', 'The question. It is the fieldset legend while voting, a heading on the results, and names the card.'],
      ['options', 'PollOption[]', '4 sample options', '{ id, label }. 2 to 10 options; only the first 10 are used. The built-in poll is sample data.'],
      ['counts', 'Record<string, number>', 'sample counts', 'Votes so far per option id. Missing ids count as 0.'],
      ['onVote', '(optionId: string) => Promise<Record<string, number>>', '—', 'Send the vote and resolve with the new counts. While it runs the button is busy; if it rejects, an error message shows and the button reads Try again. Without it the vote is added to the counts locally.'],
      ['defaultChoice', 'string', '—', 'Option picked at the start, and the marked vote with demoState="voted".'],
      ['closed', 'boolean', 'false', 'Show the results only, with no voting.'],
      ['locale', 'string', "'en-US'", 'Locale for numbers and percentages. Fixed, so server and client print the same text.'],
      ['units', '[string, string]', "['vote', 'votes']", 'Singular and plural word after the counts.'],
      ['demoState', "'idle' | 'loading' | 'error' | 'voted'", "'idle'", 'Start in a given state, for demos and docs (scenario pages cannot pass onVote).'],
      ['eyebrow', 'string', "'Community poll'", 'Small label above the question. Empty hides it.'],
      ['note', 'string', "'Sample data' with the sample", 'Pill next to the eyebrow. Empty hides it.'],
      ['voteLabel', 'string', "'Vote'", 'Button text.'],
      ['errorText', 'string', 'a short retry message', 'Shown when onVote rejects.'],
      ['emptyText', 'string', "'This poll has no options yet.'", 'Shown when options is empty.'],
      ...themeRowsWith('#FF5A1F'),
      ['decoration', "'default' | 'none'", "'none'", 'none removes the glow.'],
      common,
    ],
    preview: (v) => (
      <div className="grid h-full min-h-[560px] w-full place-items-center p-6" style={{ background: v.theme === 'light' ? '#F0F0EF' : '#0B0B0C' }}>
        <PollCard key={String(v.demoState) + String(v.closed)} {...v} />
      </div>
    ),
    usage: (v, d) => `import PollCard from './PollCard';

const options = [
  { id: 'tabs', label: 'Tabs' },
  { id: 'spaces', label: 'Spaces' },
];

<PollCard${changed(v, d, ['demoState'])}
  question="Tabs or spaces?"
  options={options}
  counts={{ tabs: 120, spaces: 98 }}
  onVote={async (id) => {
    const res = await fetch('/api/poll', { method: 'POST', body: JSON.stringify({ id }) });
    if (!res.ok) throw new Error('Vote failed');
    return res.json(); // { tabs: 121, spaces: 98 }
  }}
/>`,
  },
  'sidebar': {
    defaults: { theme: 'dark', mode: 'open', width: 272, accent: '#FF5A1F', account: 'Alex Morgan', workspaceName: "Forma Studio", radius: 18, inboxCount: 8, taskCount: 3, showCounts: true, showSearch: true, showSections: true, showAccount: true, resizable: true },
    controls: [
      { prop: 'mode', type: 'select', label: 'View', options: ['open', 'rail', 'phone', 'auto'] },
      { prop: 'width', type: 'range', label: 'Width', min: 222, max: 372, step: 2 },
      { prop: 'account', type: 'text', label: 'Account' },
      ...sectionCommon,
      {"prop":"workspaceName","label":"Workspace","type":"text"},
      {"prop":"radius","label":"Corner radius","type":"range","min":0,"max":32,"step":1},
      {"prop":"inboxCount","label":"Inbox count","type":"range","min":0,"max":99,"step":1},
      {"prop":"taskCount","label":"Task count","type":"range","min":0,"max":99,"step":1},
      {"prop":"showCounts","label":"Badges","type":"toggle"},
      {"prop":"showSearch","label":"Search","type":"toggle"},
      {"prop":"showSections","label":"Section labels","type":"toggle"},
      {"prop":"showAccount","label":"Account menu","type":"toggle"},
      {"prop":"resizable","label":"Drag to resize","type":"toggle"},
    ],
    props: [
      ["workspaceName","string","Forma Studio","First workspace in the sample switcher."],
      ["radius","number","16","Outer corner radius in pixels."],
      ["inboxCount","number","8","Unread messages in the sample navigation."],
      ["taskCount","number","3","Pending tasks in the sample navigation."],
      ["showCounts","boolean","true","Show counts in expanded and rail views."],
      ["showSearch","boolean","true","Enable search and its keyboard shortcut."],
      ["showSections","boolean","true","Show navigation section labels and rail dividers."],
      ["showAccount","boolean","true","Show the account menu at the bottom."],
      ["resizable","boolean","true","Enable the resize handle in desktop layouts."],
      ['mode', "'auto' | 'open' | 'rail' | 'phone'", "'auto'", 'Auto uses a drawer on screens narrower than 768px. The open drawer lies over the page.'],
      ['defaultOpen', 'boolean', 'false', 'On small screens: start with the drawer open.'],
      ['width', 'number', '272', 'Expanded width in pixels, between 222 and 372.'],
      ['account', 'string', 'Alex Morgan', 'Name shown in the account menu.'],
      ['workspaces', 'string[]', '3 workspaces', 'Available workspace names.'],
      ['items', 'SidebarItem[]', 'Sample pages', 'Each entry has a label and optional icon, count and pages.'],
      ['defaultPage', 'string', 'Inbox', 'Initial page label.'],
      ['onNavigate', '(page, workspace) => void', '—', 'Called when a page is selected.'],
      ['onWorkspaceChange', '(workspace) => void', '—', 'Called when a workspace is selected.'],
      ...themeRowsWith('#FF5A1F'),
      common,
    ],
    preview: (e) => (
      <div className="w-full min-h-[640px] py-6" style={{ paddingLeft: 'max(0px, calc(50% - 160px))' }}>
        <Sidebar {...e} />
      </div>
    ),
    usage: (e, t) => `import Sidebar from './Sidebar';

<Sidebar${changed(e, { ...t, mode: `auto` })} />`,
  },
  'signal-map': {
    defaults: {
      theme: `dark`,
      projection: `miller`,
      grid: `hex`,
      dotShape: `circle`,
      labels: `hover`,
      accentColor: `#ff5a1f`,
      density: 150,
      dotSize: 0.5,
      rate: 1.2,
      travel: 1600,
      arcHeight: 0.3,
      trail: 0.32,
      rippleSize: 1,
      ocean: false,
      trace: true,
      ripple: true,
      markers: true,
      autoplay: true,
      interactive: true,
    },
    controls: [
      { prop: `theme`, label: `Theme`, type: `select`, options: [`dark`, `light`] },
      { prop: `projection`, label: `Projection`, type: `select`, options: [`miller`, `natural`, `equirectangular`] },
      { prop: `grid`, label: `Grid`, type: `select`, options: [`hex`, `square`] },
      { prop: `dotShape`, label: `Dot shape`, type: `select`, options: [`circle`, `square`] },
      { prop: `labels`, label: `Labels`, type: `select`, options: [`hover`, `always`, `none`] },
      { prop: `accentColor`, label: `Accent color`, type: `color` },
      { prop: `density`, label: `Density`, type: `range`, min: 50, max: 250, step: 5 },
      { prop: `dotSize`, label: `Dot size`, type: `range`, min: 0.2, max: 1, step: 0.05 },
      { prop: `rate`, label: `Rate`, type: `range`, min: 0, max: 5, step: 0.1 },
      { prop: `travel`, label: `Travel`, type: `range`, min: 400, max: 4e3, step: 100 },
      { prop: `arcHeight`, label: `Arc height`, type: `range`, min: 0, max: 0.6, step: 0.05 },
      { prop: `trail`, label: `Trail`, type: `range`, min: 0, max: 1, step: 0.02 },
      { prop: `rippleSize`, label: `Ripple size`, type: `range`, min: 0.2, max: 2, step: 0.1 },
      { prop: `ocean`, label: `Ocean`, type: `toggle` },
      { prop: `trace`, label: `Trace`, type: `toggle` },
      { prop: `ripple`, label: `Ripple`, type: `toggle` },
      { prop: `markers`, label: `Markers`, type: `toggle` },
      { prop: `autoplay`, label: `Autoplay`, type: `toggle` },
      { prop: `interactive`, label: `Interactive`, type: `toggle` },
    ],
    props: [
      ['showPause', 'boolean', 'true', 'The pause button. If you turn it off, offer another way to stop the motion.'],
      [`points`, `SignalPoint[]`, `16 cities`, `Each point has id, label, lat, lng and optional value.`],
      [`routes`, `[string,string][]`, `all pairs`, `Allowed origin and destination IDs.`],
      [`theme`, `string`, `auto`, `Map palette. Auto follows the system preference.`],
      [`projection`, `string`, `miller`, `Miller, Equal Earth (natural) or equirectangular.`],
      [`grid`, `string`, `hex`, `Staggered or aligned dots.`],
      [`dotShape`, `string`, `circle`, `Shape of each land dot.`],
      [`labels`, `string`, `hover`, `Display city names on hover, always or never.`],
      [`accentColor`, `string`, `theme violet`, `Signal and marker color.`],
      [`density`, `number`, `150`, `Dots across the map, with at least 3px spacing.`],
      [`dotSize`, `number`, `0.5`, `Dot diameter relative to spacing.`],
      [`rate`, `number`, `1.2`, `Signals per second.`],
      [`travel`, `number`, `1600`, `Base travel time in milliseconds.`],
      [`arcHeight`, `number`, `0.3`, `Arc rise relative to distance.`],
      [`trail`, `number`, `0.32`, `Fraction of a route behind the signal.`],
      [`rippleSize`, `number`, `1`, `Scale of the arrival ripple.`],
      [`ocean`, `boolean`, `false`, `Draw faint ocean dots.`],
      [`trace`, `boolean`, `true`, `Keep a fading route line.`],
      [`ripple`, `boolean`, `true`, `Animate arrivals.`],
      [`markers`, `boolean`, `true`, `Mark cities.`],
      [`autoplay`, `boolean`, `true`, `Send signals while visible.`],
      [`interactive`, `boolean`, `true`, `Enable pointer and keyboard controls.`],
      [`height`, `number`, `auto`, `Fixed map height in pixels.`],
      [`dotColor`, `string`, `theme`, `Land color.`],
      [`textColor`, `string`, `theme`, `Label color.`],
      [`ref`, `SignalMapHandle`, `—`, `Call send(from,to) or burst(from) with city IDs.`],
      [`style`, `CSSProperties`, `—`, `Canvas styles.`],
      common,
    ],
    preview: (e) => (
      <div className="grid w-full min-h-[360px] place-items-center p-3">
        <SignalMap {...({ ...e, accentColor: e.theme === 'light' && e.accentColor === '#ff5a1f' ? '#ff5a1f' : e.accentColor } as Values)} />
      </div>
    ),
    usage: (e, t) => `import SignalMap from './SignalMap';

<SignalMap${changed(e, { ...t, theme: `auto` })} />`,
  },
  'morphing-dock': {
    defaults: { theme: `dark`, accent: '#FF5A1F', duration: 360, closeOutside: true },
    controls: [
      { prop: `theme`, type: `select`, label: `Theme`, options: [`dark`, `light`] },
      { prop: `accent`, type: `color`, label: `Accent` },
      { prop: `duration`, type: `range`, label: `Duration (ms)`, min: 100, max: 700, step: 20 },
      { prop: `closeOutside`, type: `toggle`, label: `Close on outside press` },
    ],
    props: [
      [`theme`, `'dark' | 'light'`, `'dark'`, `Color scheme for the component.`],
      [`items`, `DockTool[]`, `Five demo tools`, `Each tool has a label, icon, panel and optional width in pixels.`],
      [`accent`, `string`, `#FF5A1F`, `Notification dot and checklist color.`],
      [`duration`, `number`, `360`, `Panel transition in milliseconds.`],
      [`closeOutside`, `boolean`, `true`, `Dismiss on outside press. Escape always closes.`],
      common,
    ],
    preview: (e) => (
      <div className="flex min-h-[520px] w-full justify-center p-5 items-end pb-20">
        <MorphingDock {...e} />
      </div>
    ),
    usage: (e, t) => `import MorphingDock from './MorphingDock';

<MorphingDock${changed(e, t)} />`,
  },
  'lens-bars': {
    defaults: { theme: `dark`, accent: '#FF5A1F', strength: 9, height: 184, title: `Signups` },
    controls: [
      { prop: `theme`, type: `select`, label: `Theme`, options: [`dark`, `light`] },
      { prop: `accent`, type: `color`, label: `Accent` },
      { prop: `strength`, type: `range`, label: `Magnification`, min: 1, max: 16, step: 1 },
      { prop: `height`, type: `range`, label: `Chart height`, min: 120, max: 320, step: 10 },
      { prop: `title`, type: `text`, label: `Title` },
    ],
    props: [
      [`theme`, `'dark' | 'light'`, `'dark'`, `Color scheme for the component.`],
      [`values`, `number[]`, `365 sample days`, `Nonnegative values in daily order.`],
      [`startDate`, `string`, `2025-01-01`, `First date in YYYY-MM-DD format.`],
      [`title`, `string`, `Signups`, `Chart title.`],
      [`accent`, `string`, `#FF5A1F`, `Bar color.`],
      [`strength`, `number`, `9`, `Lens magnification. Set to 1 for a flat view.`],
      [`height`, `number`, `184`, `Plot height in pixels.`],
      common,
    ],
    preview: (e) => (
      <div
        className="flex min-h-[520px] w-full justify-center p-5 items-center"
        style={{ background: e.theme === 'light' ? '#F0F0EF' : '#0B0B0C' }}
      >
        <LensBars {...e} />
      </div>
    ),
    usage: (e, t) => `import LensBars from './LensBars';

<LensBars${changed(e, t)} />`,
  },
  'morphing-modal-cards': {
    defaults: { radius: 16, blur: 10, duration: 460 },
    controls: [
      { prop: `radius`, label: `Corner radius`, type: `range`, min: 0, max: 40, step: 1 },
      { prop: `blur`, label: `Backdrop blur`, type: `range`, min: 0, max: 24, step: 1 },
      { prop: `duration`, label: `Duration (ms)`, type: `range`, min: 0, max: 900, step: 20 },
    ],
    props: [
      [
        `items`,
        `ModalCard[]`,
        `Three prints`,
        `Each card takes a title, image URL, label and description. The description accepts React content.`,
      ],
      [`radius`, `number`, `16`, `Corner radius in pixels.`],
      [`blur`, `number`, `10`, `Backdrop blur in pixels.`],
      [`duration`, `number`, `460`, `Animation time in milliseconds. Respects reduced motion.`],
      common,
    ],
    preview: (e) => (
      <div className="grid min-h-[520px] w-full place-items-center p-6">
        <MorphingModalCards {...e} />
      </div>
    ),
    usage: (e, t) => `import MorphingModalCards from './MorphingModalCards';

<MorphingModalCards${changed(e, t)} />`,
  },
  'command-palette': {
    defaults: { inline: true, theme: 'dark', accent: '#FF5A1F', placeholder: 'Type a command or search…' },
    controls: [
      { prop: 'inline', type: 'toggle', label: 'Inline (off: dialog)' },
      { prop: 'placeholder', type: 'text', label: 'Placeholder' },
      ...sectionCommon,
    ],
    props: [
      ['items', 'CommandItem[]', 'sample set', 'Commands: { id, label, group?, hint?, keywords?, shortcut?, icon?, href?, disabled?, items?, onSelect? }. Items with items open a page of choices. The built-in list is sample data.'],
      ['onSelect', '(item: CommandItem) => void', '—', 'Called with the chosen command. Without it, an item with href is followed.'],
      ['open', 'boolean', 'undefined', 'Controlled open state. Omit to let the palette manage it.'],
      ['defaultOpen', 'boolean', 'false', 'Start open (uncontrolled).'],
      ['onOpenChange', '(open: boolean) => void', '—', 'Called on every open and close request.'],
      ['inline', 'boolean', 'false', 'Show the panel in the page instead of a dialog.'],
      ['shortcut', 'boolean', 'true', 'Listen for Ctrl/Cmd + hotkey. Turn off if your app already uses it. With two palettes, the first one takes the key.'],
      ['hotkey', 'string', "'k'", 'Letter used with Ctrl/Cmd.'],
      ['trigger', 'ReactNode', "'Search'", 'Text of the button that opens it. null hides the button (open it yourself).'],
      ['placeholder', 'string', "'Type a command or search…'", 'Field placeholder.'],
      ['label', 'string', "'Command palette'", 'Accessible name.'],
      ['emptyText', 'string', "'No results'", 'Shown when nothing matches.'],
      ['closeOnSelect', 'boolean', 'true', 'Close the dialog after a command runs.'],
      ...themeRowsWith('#FF5A1F'),
      ['className', 'string', "''", 'Extra classes on the trigger (on the panel when inline).'],
    ],
    preview: (v) => (
      <div className="grid h-full min-h-[560px] w-full place-items-center p-6" style={{ background: v.theme === 'light' ? '#F0F0EF' : '#0B0B0C' }}>
        <CommandPalette {...v} shortcut={false} />
      </div>
    ),
    usage: (v, d) => `import CommandPalette from './CommandPalette';

const commands = [
  { id: 'home', label: 'Home', group: 'Go to', href: '/' },
  { id: 'docs', label: 'Documentation', group: 'Go to', href: '/docs', keywords: ['help'] },
  { id: 'theme', label: 'Change theme', group: 'Actions', items: [
    { id: 'dark', label: 'Dark' }, { id: 'light', label: 'Light' },
  ] },
];

<CommandPalette${changed(v, d, ['inline'])}${v.inline ? '\n  inline' : ''}
  items={commands}
  onSelect={(item) => console.log(item.id)}
/>`,
  },
  modal: {
    defaults: { primaryVariant:'solid', secondaryVariant:'outline',title:'Project details',theme:'dark',accent:'#FF5A1F'},
    controls: [
      {"prop":"primaryVariant","type":"select","label":"Primary","options":["solid","outline","ghost"]},
      {"prop":"secondaryVariant","type":"select","label":"Secondary","options":["solid","outline","ghost"]},{prop:'title',type:'text',label:'Title'},...sectionCommon],
    props: [
      ["primaryAction","{ label: ReactNode, onClick?: () => void }","—","Optional action. Closes by default. Supply onClick to handle it yourself."],
      ["secondaryAction","{ label: ReactNode, onClick?: () => void }","—","Optional secondary action. Closes by default."],
      ["primaryVariant","solid | outline | ghost","'solid'","Accent button. Set --cg-on-accent to override the solid label colour."],
      ["secondaryVariant","solid | outline | ghost","'outline'","Accent treatment for the secondary action."],['title','string',"'Details'",'Heading and accessible name.'],['trigger','ReactNode',"'Open dialog'",'Button content. Set null for external control.'],['open','boolean','undefined','Omit for internal state, initially closed.'],['onOpenChange','(open: boolean) => void','—','Called on open and close requests.'],kids('Dialog content.'),...overlayRows],
    preview:v=><Modal {...v} primaryAction={{label:"Continue"}} secondaryAction={{label:"Cancel"}}><p>Review the project brief before continuing.</p><a href="#brief">Read the brief</a></Modal>,
    usage:(v,d)=>`import Modal from './Modal';

<Modal${changed(v,d,['title'])} title={${JSON.stringify(v.title)}} primaryAction={{label:"Continue"}} secondaryAction={{label:"Cancel"}}><p>Project brief</p></Modal>`,
  },
  'kinetic-knot': {
    fullBleed: true,
    defaults: { color: '#FF5A1F', folds: 216, speed: 1, interactive: true },
    controls: [
      { prop: 'color', type: 'color', label: 'Material' },
      { prop: 'folds', type: 'range', label: 'Folds', min: 48, max: 320, step: 8 },
      { prop: 'speed', type: 'range', label: 'Speed', min: 0, max: 4, step: .1 },
      { prop: 'interactive', type: 'toggle', label: 'Drag to rotate' },
    ],
    props: [
      ['color', 'string', 'follows --cg-accent', 'Surface colour in hex.'],
      ['folds', 'number', '216', 'Number of fins around the curve.'],
      ['speed', 'number', '1', 'Motion speed. Set to zero to hold the pose.'],
      ['interactive', 'boolean', 'true', 'Enable dragging and arrow keys.'],
      common,
    ],
    preview: (v) => <div className="h-full bg-[#0b0b0c] p-[4%]"><KineticKnot {...v} /></div>,
    usage: (v, d) => `import KineticKnot from './KineticKnot';

<div style={{ height: 480 }}>
  <KineticKnot${changed(v, d, [], '    ')} />
</div>`,
  },
  'silk-current': {
    fullBleed: true,
    defaults: { color: '#FF5A1F', highlight: '#FFC400', background: '#0B0B0C', speed: 1, spread: 1 },
    controls: [
      { prop: 'color', type: 'color', label: 'Ribbon' },
      { prop: 'highlight', type: 'color', label: 'Highlight' },
      { prop: 'background', type: 'color', label: 'Backdrop' },
      { prop: 'speed', type: 'range', label: 'Speed', min: 0, max: 4, step: .1 },
      { prop: 'spread', type: 'range', label: 'Spread', min: .1, max: 2, step: .05 },
    ],
    props: [
      ['color', 'string', 'follows --cg-accent', 'Main ribbon colour.'],
      ['highlight', 'string', 'follows --cg-accent', 'Colour of the crossing strands.'],
      ['background', 'string', 'follows --cg-bg', 'Base colour beneath the ribbons.'],
      ['speed', 'number', '1', 'Animation speed. Zero freezes the ribbons.'],
      ['spread', 'number', '1', 'Distance between light strands.'],
      kids(), common,
    ],
    preview: (v) => <SilkCurrent {...v}>{null}</SilkCurrent>,
    usage: (v, d) => `import SilkCurrent from './SilkCurrent';

<div style={{ height: 420 }}>
  <SilkCurrent${changed(v, d, [], '    ')} />
</div>`,
  },
  'terminal-hero': {
    section: true,
    fullBleed: true,
    defaults: { title: 'Ship your next idea tonight.', primaryLabel: 'Get started', typeSpeed: 42, theme: 'dark', accent: '#FF5A1F' },
    controls: [
      { prop: 'title', type: 'text', label: 'Headline' },
      { prop: 'primaryLabel', type: 'text', label: 'Button' },
      { prop: 'typeSpeed', type: 'range', label: 'Typing (ms per letter)', min: 15, max: 120, step: 1 },
      ...sectionCommon,
    ],
    props: [
      ['loop', 'boolean', 'true', 'Types the session again when it ends.'],
      ['showPause', 'boolean', 'true', 'The pause button. If you turn it off, offer another way to stop the motion.'],
      ['eyebrow', 'string', "'Version 2.0 is out'", 'Small pill above the headline.'],
      ['title', 'string', "'Ship your next idea tonight.'", 'The headline.'],
      ['text', 'string', '—', 'The paragraph under the headline.'],
      ...buttonRows,
      ['note', 'string', '—', 'Small print under the buttons.'],
      ['lines', 'string[]', '—', 'Terminal lines. "$ " types a command, "✓ " is a success, "# " a quiet note.'],
      ['terminalTitle', 'string', "'zsh'", 'Text in the terminal title bar.'],
      ['typeSpeed', 'number', '42', 'Ms per typed letter.'],
      ...themeRowsWith('#FF5A1F'),
      heroHeight,
      common,
    ],
    preview: (v) => (
      <SectionDemo v={v}>
        <TerminalHero {...v} height="100%" />
      </SectionDemo>
    ),
    usage: (v, d) => `import TerminalHero from './TerminalHero';

<TerminalHero${changed(v, d)}
  lines={[
    '$ npm create tiny-app@latest',
    '$ cd tiny-app && npm install',
    '✓ ready in 212 ms',
  ]}
/>`,
  },
  'departure-board-hero': {
    section: true,
    fullBleed: true,
    defaults: { lead: 'Your team is cleared to', primaryLabel: 'Start for free', interval: 2600, theme: 'dark', accent: '#FF5A1F' },
    controls: [
      { prop: 'lead', type: 'text', label: 'Line above the board' },
      { prop: 'primaryLabel', type: 'text', label: 'Button' },
      { prop: 'interval', type: 'range', label: 'Hold (ms)', min: 800, max: 6000, step: 100 },
      ...sectionCommon,
    ],
    props: [
      ['showPause', 'boolean', 'true', 'The pause button. If you turn it off, offer another way to stop the motion.'],
      ['lead', 'string', "'Your team is cleared to'", 'The line above the board.'],
      ['words', 'string[]', "['SHIP', 'LAUNCH', 'GROW', 'SCALE']", 'Words the board flips through.'],
      ['board', 'string', "'Departures'", 'Label at the top left.'],
      ['status', 'string', "'On time'", 'Status next to the live clock.'],
      ['text', 'string', '—', 'The paragraph under the board.'],
      ...buttonRows,
      ['interval', 'number', '2600', 'Ms a word stays after it lands.'],
      ['stepMs', 'number', '55', 'Ms per flip.'],
      ...themeRowsWith('#FF5A1F'),
      heroHeight,
      common,
    ],
    preview: (v) => (
      <SectionDemo v={v}>
        <DepartureBoardHero {...v} height="100%" />
      </SectionDemo>
    ),
    usage: (v, d) => `import DepartureBoardHero from './DepartureBoardHero';

<DepartureBoardHero${changed(v, d)}
  words={['SHIP', 'LAUNCH', 'GROW', 'SCALE']}
/>`,
  },
  'glyph-hero': {
    section: true,
    fullBleed: true,
    defaults: { title: 'Software that feels alive.', buttonLabel: 'Join the list', cellSize: 14, speed: 1, theme: 'dark', accent: '#FF5A1F' },
    controls: [
      { prop: 'title', type: 'text', label: 'Headline' },
      { prop: 'buttonLabel', type: 'text', label: 'Button' },
      { prop: 'cellSize', type: 'range', label: 'Glyph size (px)', min: 8, max: 28, step: 1 },
      { prop: 'speed', type: 'range', label: 'Speed', min: 0, max: 3, step: 0.1 },
      ...sectionCommon,
    ],
    props: [
      ['showPause', 'boolean', 'true', 'The pause button. If you turn it off, offer another way to stop the motion.'],
      ['eyebrow', 'string', "'Private beta'", 'Small pill above the headline.'],
      ['title', 'string', "'Software that feels alive.'", 'The headline.'],
      ['text', 'string', '—', 'The paragraph under the headline.'],
      ['placeholder', 'string', "'you@company.com'", 'Email field placeholder.'],
      ['buttonLabel', 'string', "'Join the list'", 'Signup button text.'],
      ['successText', 'string', '—', 'Shown after someone signs up.'],
      ['note', 'string', '—', 'Small print under the form.'],
      ['onSubmit', '(email) => void', 'null', 'Called with the email. May return a Promise.'],
      ['chars', 'string', "' .:-+*#%@'", 'Glyphs from light to dense.'],
      ['cellSize', 'number', '14', 'Px per glyph.'],
      ['speed', 'number', '1', 'Animation speed. 0 stops it.'],
      ...themeRowsWith('#FF5A1F'),
      heroHeight,
      common,
    ],
    preview: (v) => (
      <SectionDemo v={v}>
        <GlyphHero {...v} height="100%" />
      </SectionDemo>
    ),
    usage: (v, d) => `import GlyphHero from './GlyphHero';

<GlyphHero${changed(v, d)}
  onSubmit={(email) => fetch('/api/waitlist', { method: 'POST', body: email })}
/>`,
  },
  'product-reveal-hero': {
    section: true,
    fullBleed: true,
    defaults: { title: 'Every number, finally in one place.', primaryLabel: 'Try it free', length: 2, theme: 'dark', accent: '#FF5A1F' },
    controls: [
      { prop: 'title', type: 'text', label: 'Headline' },
      { prop: 'primaryLabel', type: 'text', label: 'Button' },
      { prop: 'length', type: 'range', label: 'Scroll length (screens)', min: 1, max: 4, step: 0.5 },
      ...sectionCommon,
    ],
    props: [
      ['children', 'ReactNode', 'sample dashboard', 'Your screenshot or product UI. An <img> fills the frame.'],
      ['eyebrow', 'string', "'New: Reports 2.0'", 'Small pill above the headline.'],
      ['title', 'string', '—', 'The headline.'],
      ['text', 'string', '—', 'The paragraph under the headline.'],
      ...buttonRows,
      ['length', 'number', '2', 'Screens of scrolling the reveal takes.'],
      ['scrollContainer', 'RefObject', 'window', 'Optional scrolling element.'],
      ...themeRowsWith('#FF5A1F'),
      common,
    ],
    preview: (v) => <ProductRevealDemo {...v} />,
    usage: (v, d) => `import ProductRevealHero from './ProductRevealHero';

<ProductRevealHero${changed(v, d)}>
  <img src="/screenshot.png" alt="The app's dashboard" />
</ProductRevealHero>`,
  },
  'contour-cta': {
    section: true,
    fullBleed: true,
    defaults: { title: 'Ready when you are.', primaryLabel: 'Start building', levels: 14, theme: 'dark', accent: '#FF5A1F' },
    controls: [
      { prop: 'title', type: 'text', label: 'Heading' },
      { prop: 'primaryLabel', type: 'text', label: 'Button' },
      { prop: 'levels', type: 'range', label: 'Contour lines', min: 4, max: 30, step: 1 },
      ...sectionCommon,
    ],
    props: [
      ['showPause', 'boolean', 'true', 'The pause button. If you turn it off, offer another way to stop the motion.'],
      ['eyebrow', 'string', "'Get started'", 'Small label above the heading.'],
      ['title', 'string', "'Ready when you are.'", 'The heading.'],
      ['text', 'string', '—', 'The paragraph under the heading.'],
      ...buttonRows,
      ['levels', 'number', '14', 'Number of contour lines.'],
      ['speed', 'number', '1', 'How fast the map shifts. 0 stops it.'],
      ['theme', "'dark' | 'light'", "'dark'", 'Dark: an accent card with ink lines. Light: an ink card with accent lines.'],
      ['accent', 'string', "'#FF5A1F'", 'Card colour (dark) or line colour (light).'],
      common,
    ],
    preview: (v) => (
      <SectionDemo v={v} center>
        <ContourCTA {...v} />
      </SectionDemo>
    ),
    usage: (v, d) => `import ContourCTA from './ContourCTA';

<ContourCTA${changed(v, d)} />`,
  },
  'keycap-cta': {
    section: true,
    fullBleed: true,
    defaults: { word: 'SHIP IT', primaryLabel: 'Start building', theme: 'dark', accent: '#FF5A1F' },
    controls: [
      { prop: 'word', type: 'text', label: 'Keys' },
      { prop: 'primaryLabel', type: 'text', label: 'Enter key text' },
      ...sectionCommon,
    ],
    props: [
      ['showPause', 'boolean', 'true', 'The pause button. If you turn it off, offer another way to stop the motion.'],
      ['eyebrow', 'string', "'Ready when you are'", 'Small label above the keys.'],
      ['word', 'string', "'SHIP IT'", 'Letters on the keys. Keys after a space use the accent colour.'],
      ['text', 'string', '—', 'The paragraph under the keys.'],
      ['primaryLabel', 'string', "'Start building'", 'Text on the Enter key button.'],
      ['primaryHref', 'string', "'#'", 'Where the Enter key goes.'],
      ['keyboard', 'boolean', 'true', 'Press keys along with the real keyboard while the section is on screen.'],
      ...themeRowsWith('#FF5A1F'),
      common,
    ],
    preview: (v) => (
      <SectionDemo v={v} center>
        <KeycapCTA {...v} />
      </SectionDemo>
    ),
    usage: (v, d) => `import KeycapCTA from './KeycapCTA';

<KeycapCTA${changed(v, d)}
  primaryHref="/signup"
/>`,
  },
  'orbit-hero': {
    section: true,
    fullBleed: true,
    defaults: { title: 'Plays nicely with everything you use.', primaryLabel: 'Connect your stack', duration: 48, theme: 'dark', accent: '#FF5A1F' },
    controls: [
      { prop: 'title', type: 'text', label: 'Headline' },
      { prop: 'primaryLabel', type: 'text', label: 'Button' },
      { prop: 'duration', type: 'range', label: 'Seconds per turn', min: 16, max: 120, step: 4 },
      ...sectionCommon,
    ],
    props: [
      ['showPause', 'boolean', 'true', 'The pause button. If you turn it off, offer another way to stop the motion.'],
      ['eyebrow', 'string', "'120+ integrations'", 'Small label above the headline.'],
      ['title', 'string', '—', 'The headline.'],
      ['text', 'string', '—', 'The paragraph under the headline.'],
      ...buttonRows,
      ['items', "(string | { label, icon? })[]", '12 apps', "What orbits. icon is one of doc, mail, chat, calendar, card, chart, database, rocket, lock, globe, code, bell. Without one, the first letter shows."],
      ['duration', 'number', '48', 'Seconds for one turn of the inner ring. The outer rings turn slower.'],
      heroHeight,
      ...themeRowsWith('#FF5A1F'),
      common,
    ],
    preview: (v) => (
      <SectionDemo v={v}>
        <OrbitHero {...v} height="100%" />
      </SectionDemo>
    ),
    usage: (v, d) => `import OrbitHero from './OrbitHero';

<OrbitHero${changed(v, d)}
  items={[{ label: 'Stripe', icon: 'card' }, { label: 'Slack', icon: 'chat' }, 'Notion', 'Figma']}
/>`,
  },
  'bento-features': {
    section: true,
    fullBleed: true,
    defaults: { columns:'auto', numbered:false, title: 'Everything your team needs, nothing it doesn’t.', theme: 'dark', accent: '#FF5A1F' },
    controls: [
      {"prop":"columns","type":"select","label":"Desktop columns","options":["auto","1","2","3","4","5","6"]},
      {"prop":"numbered","type":"toggle","label":"Number cards"},{ prop: 'title', type: 'text', label: 'Heading' }, ...sectionCommon],
    props: [
      ['showPause', 'boolean', 'true', 'The button that plays or stops all the demos. It makes them reachable by touch and keyboard.'],
      ["columns","number | 'auto'","'auto'","At 760px and up, auto uses three equal columns for six or more cards and the original bento layout otherwise. Explicit spans are capped to fit. One column below 620px."],
      ["numbered","boolean","false","Prefix titles with the card number."],
      ["features[].span","number","4 then 2","Desktop span from 1 to 6. Capped at two on tablets and one on phones."],
      ["features[].demo","ReactNode | BentoDemo","—","Use a built-in demo name or supply custom content."],
      ['eyebrow', 'string', "'Features'", 'Small label above the heading.'],
      ['title', 'string', '—', 'The heading.'],
      ['text', 'string', '—', 'The paragraph under the heading.'],
      ['features', '{ title, text?, span?, demo? }[]', '5 cards', "The cards, first one largest. demo is 'search', 'chart', 'keys', 'sync' or 'status'."],
      ...themeRowsWith('#FF5A1F'),
      common,
    ],
    preview: (v) => (
      <SectionDemo v={v} center>
        <BentoFeatures {...v} columns={v.columns === 'auto' ? 'auto' : Number(v.columns)} />
      </SectionDemo>
    ),
    usage: (v, d) => `import BentoFeatures from './BentoFeatures';

<BentoFeatures${changed({...v,columns:v.columns === 'auto' ? 'auto' : Number(v.columns)}, d)}
  features={[
    { title: 'Find anything', text: 'Search every doc at once.', demo: 'search' },
    { title: 'Live numbers', span: 2, demo: <strong>98%</strong> },
    { title: 'Keyboard first', demo: 'keys' },
    { title: 'Edit together', demo: 'sync' },
    { title: 'Always on', demo: 'status' },
  ]}
/>`,
  },
  'odometer-pricing': {
    section: true,
    fullBleed: true,
    defaults: { title: 'Simple plans that grow with you.', currency: '$', yearlyNote: 'Save 20%', defaultPeriod: 'monthly', theme: 'dark', accent: '#FF5A1F' },
    controls: [
      { prop: 'title', type: 'text', label: 'Heading' },
      { prop: 'currency', type: 'text', label: 'Currency' },
      { prop: 'yearlyNote', type: 'text', label: 'Yearly note' },
      { prop: 'defaultPeriod', type: 'select', label: 'Starts on', options: ['monthly', 'yearly'] },
      ...mechanicalCommon,
    ],
    props: [
      ['eyebrow', 'string', "'Pricing'", 'Small label above the heading.'],
      ['title', 'string', '—', 'The heading.'],
      ['text', 'string', '—', 'The paragraph under the heading.'],
      ['plans', 'PricingPlan[]', '3 plans', '{ name, monthly, yearly, description?, features?, cta?, href?, featured? }. The featured plan starts pressed in. yearly is the monthly price when paid yearly.'],
      ['currency', 'string', "'$'", 'Shown before every price.'],
      ['yearlyNote', 'string', "'Save 20%'", 'Note beside Yearly. Empty hides it.'],
      ['defaultPeriod', "'monthly' | 'yearly'", "'monthly'", 'Which prices show first.'],
      ['onPlanChange', '(plan: PricingPlan) => void', '—', 'Called when a visitor picks a plan.'],
      ...themeRowsWith('#FF5A1F'),
      common,
    ],
    preview: (v) => (
      <SectionDemo v={v} center>
        <OdometerPricing key={String(v.defaultPeriod)} {...v} />
      </SectionDemo>
    ),
    usage: (v, d) => `import OdometerPricing from './OdometerPricing';

<OdometerPricing${changed(v, d)}
  plans={[
    { name: 'Starter', monthly: 0, yearly: 0, features: ['3 projects'], cta: 'Start free' },
    { name: 'Pro', monthly: 24, yearly: 19, features: ['Unlimited projects'], cta: 'Try Pro', featured: true },
    { name: 'Business', monthly: 119, yearly: 95, features: ['Single sign-on'], cta: 'Talk to us' },
  ]}
/>`,
  },
  'testimonial-columns': {
    transparentPreview: true,
    section: true,
    fullBleed: true,
    defaults: {"columns":3,"title":"Room 04","duration":40,"wallHeight":620,"theme":'dark',"accent":'#FF5A1F',"eyebrow":"Studio journals","text":"Field recordings from our artists","featuredIndex":1,"direction":"alternate","startPaused":false,"showRoles":true,"showPortrait":true},
    controls: [
      {"prop":"theme","label":"Theme","type":"select","options":["dark","light"]},
      { prop: 'accent', type: 'color', label: 'Accent', presets: mechanicalPalettes },
      {"prop":"eyebrow","label":"Eyebrow","type":"text"},
      {"prop":"title","type":"text","label":"Heading"},
      {"prop":"text","label":"Description","type":"text"},
      {"prop":"columns","type":"range","label":"Columns","min":1,"max":6,"step":1},
      {"prop":"duration","type":"range","label":"Seconds per loop","min":12,"max":90,"step":2},
      {"prop":"wallHeight","type":"range","label":"Wall height","min":360,"max":900,"step":20},
      {"prop":"featuredIndex","label":"Featured review","type":"range","min":1,"max":7,"step":1},
      {"prop":"direction","label":"Scroll direction","type":"select","options":["alternate","up","down"]},
      {"prop":"startPaused","label":"Start paused","type":"toggle"},
      {"prop":"showRoles","label":"Show roles","type":"toggle"},
      {"prop":"showPortrait","label":"Featured review","type":"toggle"},
    ],
    props: [
      ["featuredIndex","number","1","Featured review."],
      ["direction","alternate | up | down","alternate","Scroll direction."],
      ["startPaused","boolean","false","Start paused."],
      ["showRoles","boolean","true","Show roles."],
      ["showPortrait","boolean","true","Featured review."],
      ["columns","number","2","Maximum moving columns, limited by the available width."],
      ['eyebrow', 'string', "'Studio journals'", 'Small label above the heading.'],
      ['title', 'string', '—', 'The heading.'],
      ['text', 'string', "'Field recordings from our artists'", 'Optional paragraph under the heading.'],
      ['testimonials', '{ quote, name, role? }[]', '7 quotes', 'Dealt out over the columns. Six or more look best.'],
      ['duration', 'number', '40', 'Seconds for one loop of the first column. The others move at their own pace.'],
      ['wallHeight', 'number', '620', 'Height of the moving wall in pixels.'],
      ...themeRowsWith('#FF5A1F'),
      common,
    ],
    preview: (v) => (
      <SectionDemo v={v} center transparent>
        <TestimonialColumns key={JSON.stringify([v.startPaused])} {...v} />
      </SectionDemo>
    ),
    usage: (v) => sectionExample("TestimonialColumns", v, {"columns":2,"title":"Room 04","duration":40,"wallHeight":620,"theme":"dark","accent":'#FF5A1F',"eyebrow":"Studio journals","text":"Field recordings from our artists","featuredIndex":1,"direction":"alternate","startPaused":false,"showRoles":true,"showPortrait":true}),
  },
  'scroll-timeline': {
    transparentPreview: true,
    section: true,
    fullBleed: true,
    defaults: {"title":"From first idea to a product people love.","eyebrow":"Roadmap","theme":"dark","accent":'#FF5A1F',"text":"Where we have been, and where we are going next.","trigger":60,"showDates":true,"showDetails":true,"reverse":false,"showProgress":true},
    controls: [
      {"prop":"theme","label":"Theme","type":"select","options":["dark","light"]},
      { prop: 'accent', type: 'color', label: 'Accent', presets: mechanicalPalettes },
      {"prop":"eyebrow","type":"text","label":"Label"},
      {"prop":"title","type":"text","label":"Heading"},
      {"prop":"text","label":"Description","type":"text"},
      {"prop":"trigger","label":"Reveal position (%)","type":"range","min":20,"max":90,"step":5},
      {"prop":"showDates","label":"Show dates","type":"toggle"},
      {"prop":"showDetails","label":"Milestone descriptions","type":"toggle"},
      {"prop":"reverse","label":"Newest first","type":"toggle"},
      {"prop":"showProgress","label":"Progress line","type":"toggle"},
    ],
    props: [
      ["trigger","number","60","Reveal position (%)."],
      ["showDates","boolean","true","Show dates."],
      ["showDetails","boolean","true","Milestone descriptions."],
      ["reverse","boolean","false","Newest first."],
      ["showProgress","boolean","true","Progress line."],
      ['eyebrow', 'string', "'Roadmap'", 'Small label above the heading.'],
      ['title', 'string', '—', 'The heading.'],
      ['text', 'string', '—', 'The paragraph under the heading.'],
      ['entries', '{ date, title, text? }[]', '5 steps', 'The steps, top to bottom.'],
      ['scrollContainer', 'RefObject', 'window', 'Optional scrolling element.'],
      ...themeRowsWith('#FF5A1F'),
      common,
    ],
    preview: (v) => <TimelineDemo key={JSON.stringify([v.reverse, v.showDates, v.showDetails])} {...v} />,
    usage: (v) => sectionExample("ScrollTimeline", v, {"title":"From first idea to a product people love.","eyebrow":"Roadmap","theme":"dark","accent":'#FF5A1F',"text":"Where we have been, and where we are going next.","trigger":60,"showDates":true,"showDetails":true,"reverse":false,"showProgress":true}),
  },
  'logo-marquee': {
    section: true,
    fullBleed: true,
    defaults: { fontFamily:'', showMarks:true, title: 'Over 4,000 teams build with us every day.', rows: 2, speed: 36, theme: 'dark', accent: '#FF5A1F' },
    controls: [
      {"prop":"fontFamily","type":"text","label":"Font family"},
      {"prop":"showMarks","type":"toggle","label":"Show marks"},
      { prop: 'title', type: 'text', label: 'Heading' },
      { prop: 'rows', type: 'range', label: 'Rows', min: 1, max: 2, step: 1 },
      { prop: 'speed', type: 'range', label: 'Loop time (s)', min: 10, max: 80, step: 2 },
      ...sectionCommon,
    ],
    props: [
      ['showPause', 'boolean', 'true', 'The pause button. If you turn it off, offer another way to stop the motion.'],
      ["fontFamily","string","per logo","Override wordmark typefaces."],
      ["showMarks","boolean","true","Show symbols beside the names."],
      ['eyebrow', 'string', "'Trusted by'", 'Small label above the heading.'],
      ['title', 'string', '—', 'The heading. Empty hides it.'],
      ['logos', 'string[]', '12 names', 'Company names, drawn as wordmarks with their own lettering and mark.'],
      ['rows', '1 | 2', '2', 'Number of rows. The second runs the other way.'],
      ['speed', 'number', '36', 'Seconds for one full loop. Higher is slower.'],
      ...themeRows,
      common,
    ],
    preview: (v) => (
      <SectionDemo v={v} center>
        <LogoMarquee {...v} />
      </SectionDemo>
    ),
    usage: (v, d) => `import LogoMarquee from './LogoMarquee';

<LogoMarquee${changed(v, d)}
  logos={['Northwind', 'Lumen', 'Halcyon', 'Kestrel', 'Orbital', 'Fieldnote']}
/>`,
  },
  'stats-band': {
    transparentPreview: true,
    section: true,
    fullBleed: true,
    defaults: {"title":"Small team. Serious results.","duration":1800,"ticks":24,"theme":"dark","accent":'#FF5A1F',"eyebrow":"By the numbers","text":"What happens when the tools get out of the way. Figures from our customers over the last twelve months.","animate":true,"showLabels":true,"showTicks":true,"metricCount":4,"firstLabel":"Teams shipping every week","firstValue":4200},
    controls: [
      {"prop":"theme","label":"Theme","type":"select","options":["dark","light"]},
      { prop: 'accent', type: 'color', label: 'Accent', presets: mechanicalPalettes },
      {"prop":"eyebrow","label":"Eyebrow","type":"text"},
      {"prop":"title","type":"text","label":"Heading"},
      {"prop":"text","label":"Description","type":"text"},
      {"prop":"duration","type":"range","label":"Count time (ms)","min":600,"max":4000,"step":100},
      {"prop":"ticks","type":"range","label":"Ticks","min":0,"max":40,"step":2},
      {"prop":"animate","label":"Count up","type":"toggle"},
      {"prop":"showLabels","label":"Metric labels","type":"toggle"},
      {"prop":"showTicks","label":"Tick marks","type":"toggle"},
      {"prop":"metricCount","label":"Metrics shown","type":"range","min":1,"max":4,"step":1},
      {"prop":"firstLabel","label":"First metric label","type":"text"},
      {"prop":"firstValue","label":"First metric value","type":"range","min":0,"max":10000,"step":100},
    ],
    props: [
      ["animate","boolean","true","Count up."],
      ["showLabels","boolean","true","Metric labels."],
      ["showTicks","boolean","true","Tick marks."],
      ["metricCount","number","4","Metrics shown."],
      ["firstLabel","string","Teams shipping every week","First metric label."],
      ["firstValue","number","4200","First metric value."],
      ['eyebrow', 'string', "'By the numbers'", 'Small label above the heading.'],
      ['title', 'string', '—', 'The heading.'],
      ['text', 'string', '—', 'The paragraph beside the heading.'],
      ['stats', 'Stat[]', '4 figures', '{ value, label, prefix?, suffix?, decimals?, grouping?, fill? }. grouping: false leaves out the thousands separator, for years. fill (0 to 1) is how much of the tick bar lights up.'],
      ['duration', 'number', '1800', 'Length of the count, in milliseconds.'],
      ['ticks', 'number', '24', 'Ticks under each number. 0 hides them.'],
      ...themeRowsWith('#FF5A1F'),
      common,
    ],
    preview: (v) => (
      <SectionDemo v={v} center transparent>
        <StatsBand key={JSON.stringify([v.animate, v.duration, v.ticks, v.metricCount])} {...v} />
      </SectionDemo>
    ),
    usage: (v) => sectionExample("StatsBand", v, {"title":"Small team. Serious results.","duration":1800,"ticks":24,"theme":"dark","accent":'#FF5A1F',"eyebrow":"By the numbers","text":"What happens when the tools get out of the way. Figures from our customers over the last twelve months.","animate":true,"showLabels":true,"showTicks":true,"metricCount":4,"firstLabel":"Teams shipping every week","firstValue":4200}),
  },
  'feature-tabs': {
    transparentPreview: true,
    section: true,
    fullBleed: true,
    defaults: {"title":"One workspace. Every part of the launch.","interval":6,"autoPlay":true,"theme":'dark',"accent":'#FF5A1F',"eyebrow":"Features","text":"Plan it, track it, talk about it and automate the rest, without switching tabs.","startTab":1,"pauseOnHover":true,"showNumbers":true,"showDetails":true,"showChrome":true},
    controls: [
      {"prop":"theme","label":"Theme","type":"select","options":["dark","light"]},
      { prop: 'accent', type: 'color', label: 'Accent', presets: mechanicalPalettes },
      {"prop":"eyebrow","label":"Eyebrow","type":"text"},
      {"prop":"title","type":"text","label":"Heading"},
      {"prop":"text","label":"Description","type":"text"},
      {"prop":"interval","type":"range","label":"Seconds per tab","min":2,"max":12,"step":1},
      {"prop":"autoPlay","type":"toggle","label":"Move on by itself"},
      {"prop":"startTab","label":"Starting tab","type":"range","min":1,"max":4,"step":1},
      {"prop":"pauseOnHover","label":"Pause on hover","type":"toggle"},
      {"prop":"showNumbers","label":"Tab numbers","type":"toggle"},
      {"prop":"showDetails","label":"Tab descriptions","type":"toggle"},
      {"prop":"showChrome","label":"Window toolbar","type":"toggle"},
    ],
    props: [
      ['showPause', 'boolean', 'true', 'The pause button. If you turn it off, offer another way to stop the motion.'],
      ["startTab","number","1","Starting tab."],
      ["pauseOnHover","boolean","true","Pause on hover."],
      ["showNumbers","boolean","true","Tab numbers."],
      ["showDetails","boolean","true","Tab descriptions."],
      ["showChrome","boolean","true","Window toolbar."],
      ['eyebrow', 'string', "'Features'", 'Small label above the heading.'],
      ['title', 'string', '—', 'The heading.'],
      ['text', 'string', '—', 'The paragraph under the heading.'],
      ['features', 'Feature[]', '4 tabs', "{ title, text, visual?, image? }. visual is 'tasks', 'chart', 'chat' or 'code'; image is your own screenshot."],
      ['interval', 'number', '6', 'Seconds each tab stays before the next one.'],
      ['autoPlay', 'boolean', 'true', 'Move to the next tab on its own. Pauses while you point at the section.'],
      ...themeRowsWith('#FF5A1F'),
      common,
    ],
    preview: (v) => (
      <SectionDemo v={v} center transparent>
        <FeatureTabs key={JSON.stringify([v.startTab, v.autoPlay, v.interval])} {...v} />
      </SectionDemo>
    ),
    usage: (v) => sectionExample("FeatureTabs", v, {"title":"One workspace. Every part of the launch.","interval":6,"autoPlay":true,"theme":"light","accent":'#FF5A1F',"eyebrow":"Features","text":"Plan it, track it, talk about it and automate the rest, without switching tabs.","startTab":1,"pauseOnHover":true,"showNumbers":true,"showDetails":true,"showChrome":true}),
  },
  'comparison-table': {
    transparentPreview: true,
    section: true,
    fullBleed: true,
    defaults: {"title":"Everything they charge extra for, included.","ctaLabel":"Start free","theme":'dark',"accent":'#FF5A1F',"eyebrow":"Compare","text":"See how we stack up against the usual way of doing it.","product":"Northwind","competitor":"Other tools","thirdName":"Spreadsheets","showThird":true,"showButton":true,"rowCount":7},
    controls: [
      {"prop":"theme","label":"Theme","type":"select","options":["dark","light"]},
      { prop: 'accent', type: 'color', label: 'Accent', presets: mechanicalPalettes },
      {"prop":"eyebrow","label":"Eyebrow","type":"text"},
      {"prop":"title","type":"text","label":"Heading"},
      {"prop":"text","label":"Description","type":"text"},
      {"prop":"ctaLabel","type":"text","label":"Button"},
      {"prop":"product","label":"Product name","type":"text"},
      {"prop":"competitor","label":"Alternative","type":"text"},
      {"prop":"thirdName","label":"Third column","type":"text"},
      {"prop":"showThird","label":"Third column visible","type":"toggle"},
      {"prop":"showButton","label":"Show button","type":"toggle"},
      {"prop":"rowCount","label":"Rows shown","type":"range","min":1,"max":7,"step":1},
    ],
    props: [
      ["product","string","Northwind","Product name."],
      ["competitor","string","Other tools","Alternative."],
      ["thirdName","string","Spreadsheets","Third column."],
      ["showThird","boolean","true","Third column visible."],
      ["showButton","boolean","true","Show button."],
      ["rowCount","number","7","Rows shown."],
      ['eyebrow', 'string', "'Compare'", 'Small label above the heading.'],
      ['title', 'string', '—', 'The heading.'],
      ['text', 'string', '—', 'The paragraph under the heading.'],
      ['columns', 'string[]', '3 columns', 'Column names. The first one is yours and stands out.'],
      ['rows', '{ feature, values }[]', '7 rows', 'One value per column: true shows a tick, false a dash, text shows as is.'],
      ['ctaLabel', 'string', "'Start free'", 'Button under your column. Empty hides it.'],
      ['ctaHref', 'string', "'#'", 'Where the button goes.'],
      ...themeRowsWith('#FF5A1F'),
      common,
    ],
    preview: (v) => (
      <SectionDemo v={v} center transparent>
        <ComparisonTable {...v} />
      </SectionDemo>
    ),
    usage: (v) => sectionExample("ComparisonTable", v, {"title":"Everything they charge extra for, included.","ctaLabel":"Start free","theme":"light","accent":'#FF5A1F',"eyebrow":"Compare","text":"See how we stack up against the usual way of doing it.","product":"Northwind","competitor":"Other tools","thirdName":"Spreadsheets","showThird":true,"showButton":true,"rowCount":7}),
  },
  'contact-section': {
    section: true,
    fullBleed: true,
    defaults: { customFields:false, title: "Let's build something good.", submitLabel: 'Send message', successTitle: 'Message sent.', theme: 'dark', accent: '#FF5A1F' },
    controls: [
      {"prop":"customFields","type":"toggle","label":"Custom fields"},
      { prop: 'title', type: 'text', label: 'Heading' },
      { prop: 'submitLabel', type: 'text', label: 'Button' },
      { prop: 'successTitle', type: 'text', label: 'Thank-you heading' },
      ...sectionCommon,
    ],
    props: [
      ["fields","{ name, type?, label, required? }[]","name, email, message","Replace text fields. Input type defaults to text. Use textarea for multiline. Custom inputs default to optional. Values are submitted as strings alongside topic and blank unused standard fields."],
      ['eyebrow', 'string', "'Contact'", 'Small label above the heading.'],
      ['title', 'string', '—', 'The heading.'],
      ['text', 'string', '—', 'The paragraph under the heading.'],
      ['details', '{ label, value, href? }[]', 'Email, phone, studio', 'Rows under the heading. href makes the value a link.'],
      ['topics', 'string[]', '4 topics', 'Pills to pick what the message is about. Empty hides them.'],
      ['submitLabel', 'string', "'Send message'", 'Button text.'],
      ['successTitle', 'string', "'Message sent.'", 'Heading shown after sending.'],
      ['successText', 'string', '—', 'Text shown after sending.'],
      ['onSubmit', '(values) => void | Promise', '—', 'Gets { name, email, topic, message }. Throw to show an error. Without it the form only pretends.'],
      ...themeRowsWith('#FF5A1F'),
      common,
    ],
    preview: (v) => (
      <SectionDemo v={v} center>
        <ContactSection fields={v.customFields ? [{name:'phone',type:'tel',label:'Phone',required:true},{name:'notes',label:'Notes',type:'textarea'}] : undefined} onSubmit={undefined} {...v} />
      </SectionDemo>
    ),
    usage: (v, d) => `import ContactSection from './ContactSection';

<ContactSection${changed(v, d, ['customFields'])}${v.customFields ? " fields={[{name:'phone',type:'tel',label:'Phone',required:true},{name:'notes',type:'textarea',label:'Notes'}]}" : ''}
  details={[{ label: 'Email', value: 'hello@yourdomain.com', href: 'mailto:hello@yourdomain.com' }]}
  onSubmit={async (values) => {
    await fetch('/api/contact', { method: 'POST', body: JSON.stringify(values) });
  }}
/>`,
  },
  'team-grid': {
    section: true,
    fullBleed: true,
    defaults: { title: 'The people behind the work.', filters: true, hiringLabel: "We're hiring", theme: 'dark', accent: '#FF5A1F' },
    controls: [
      { prop: 'title', type: 'text', label: 'Heading' },
      { prop: 'filters', type: 'toggle', label: 'Team filters' },
      { prop: 'hiringLabel', type: 'text', label: 'Hiring card' },
      ...sectionCommon,
    ],
    props: [
      ['eyebrow', 'string', "'Team'", 'Small label above the heading.'],
      ['title', 'string', '—', 'The heading.'],
      ['text', 'string', '—', 'The paragraph under the heading.'],
      ['people', 'Person[]', '7 people', '{ name, role, team?, photo?, href? }. Without a photo the card shows initials on a flat colour.'],
      ['filters', 'boolean', 'true', 'Show filter pills for each team.'],
      ['hiringLabel', 'string', "\"We're hiring\"", 'Title of the last card. Empty hides it.'],
      ['hiringText', 'string', '—', 'Line under the hiring title.'],
      ['hiringHref', 'string', "'#'", 'Where the hiring card goes.'],
      ...themeRowsWith('#FF5A1F'),
      common,
    ],
    preview: (v) => (
      <SectionDemo v={v} center>
        <TeamGrid {...v} />
      </SectionDemo>
    ),
    usage: (v, d) => `import TeamGrid from './TeamGrid';

<TeamGrid${changed(v, d)}
  people={[
    { name: 'Maya Okafor', role: 'Founder, design', team: 'Design', photo: '/team/maya.jpg' },
    { name: 'Theo Lindqvist', role: 'Head of engineering', team: 'Engineering' },
  ]}
/>`,
  },
  'case-study-showcase': {
    section: true,
    fullBleed: true,
    defaults: { title: 'Work that moved the numbers.', readLabel: 'Read the case study', stack: true, theme: 'dark', accent: '#FF5A1F' },
    controls: [
      { prop: 'title', type: 'text', label: 'Heading' },
      { prop: 'readLabel', type: 'text', label: 'Link text' },
      { prop: 'stack', type: 'toggle', label: 'Stack as you scroll' },
      ...sectionCommon,
    ],
    props: [
      ['eyebrow', 'string', "'Selected work'", 'Small label above the heading.'],
      ['title', 'string', '—', 'The heading.'],
      ['text', 'string', '—', 'The paragraph beside the heading.'],
      ['cases', 'CaseStudy[]', '3 projects', '{ client, title, summary?, tags?, results?, image?, imageAlt?, color?, url?, href? }. results are { value, label, prefix?, suffix?, decimals? } and count up.'],
      ['readLabel', 'string', "'Read the case study'", 'Link text on each card that has an href.'],
      ['allLabel', 'string', "'All work'", 'Link beside the heading. Empty hides it.'],
      ['allHref', 'string', "'#'", 'Where that link goes.'],
      ['stack', 'boolean', 'true', 'Cards stack on top of each other as you scroll, on wide screens.'],
      ...themeRowsWith('#FF5A1F'),
      common,
    ],
    preview: (v) => (
      <SectionDemo v={v}>
        <CaseStudyShowcase {...v} />
      </SectionDemo>
    ),
    usage: (v, d) => `import CaseStudyShowcase from './CaseStudyShowcase';

<CaseStudyShowcase${changed(v, d)}
  cases={[
    {
      client: 'Harbour Dental',
      title: 'A calmer site that books itself.',
      tags: ['Web design', 'Booking flow'],
      results: [{ value: 212, suffix: '%', label: 'More online bookings' }],
      image: '/work/harbour.png',
      color: '#9BB8B0',
      href: '/work/harbour-dental',
    },
  ]}
/>`,
  },
  'before-after-slider': {
    section: true,
    fullBleed: true,
    defaults: { title: 'Same business. A new first impression.', start: 50, intro: true, theme: 'dark', accent: '#FF5A1F' },
    controls: [
      { prop: 'title', type: 'text', label: 'Heading' },
      { prop: 'start', type: 'range', label: 'Handle starts at (%)', min: 0, max: 100, step: 5 },
      { prop: 'intro', type: 'toggle', label: 'Sweep once on view' },
      ...sectionCommon,
    ],
    props: [
      ['eyebrow', 'string', "'Before and after'", 'Small label above the heading.'],
      ['title', 'string', '—', 'The heading.'],
      ['text', 'string', '—', 'The paragraph under the heading.'],
      ['before', 'string', '—', 'Screenshot of the old site. Without it a dated page is drawn.'],
      ['after', 'string', '—', 'Screenshot of the new site. Without it the redesign is drawn.'],
      ['beforeLabel', 'string', "'Before'", 'Label on the old side.'],
      ['afterLabel', 'string', "'After'", 'Label on the new side.'],
      ['start', 'number', '50', 'Where the handle starts, 0 to 100.'],
      ['intro', 'boolean', 'true', 'Sweep the handle once when the section comes into view.'],
      ['changes', 'string[]', '3 lines', 'What changed, shown under the frame. Empty hides the list.'],
      ...themeRows,
      common,
    ],
    preview: (v) => (
      <SectionDemo v={v} center>
        <BeforeAfterSlider key={`${v.start}-${v.intro}`} before={undefined} after={undefined} {...v} />
      </SectionDemo>
    ),
    usage: (v, d) => `import BeforeAfterSlider from './BeforeAfterSlider';

<BeforeAfterSlider${changed(v, d)}
  before="/work/harbour-old.png"
  after="/work/harbour-new.png"
  changes={['Online booking in two taps', 'Loads in 1.4s instead of 6.8s']}
/>`,
  },
  'integrations-grid': {
    section: true,
    fullBleed: true,
    defaults: { title: 'Plugs into the tools you already use.', name: 'Northwind', interval: 2.6, theme: 'dark', accent: '#FF5A1F' },
    controls: [
      { prop: 'title', type: 'text', label: 'Heading' },
      { prop: 'name', type: 'text', label: 'Your product' },
      { prop: 'interval', type: 'range', label: 'Seconds per app', min: 0, max: 6, step: 0.2 },
      ...sectionCommon,
    ],
    props: [
      ['showPause', 'boolean', 'true', 'The pause button. If you turn it off, offer another way to stop the motion.'],
      ['eyebrow', 'string', "'Integrations'", 'Small label above the heading.'],
      ['title', 'string', '—', 'The heading.'],
      ['text', 'string', '—', 'The paragraph under the heading.'],
      ['name', 'string', "'Northwind'", 'Your product, in the middle tile.'],
      ['logo', 'string', '—', 'Your logo for the middle tile. Without it the tile shows the first letter of name.'],
      ['apps', 'Integration[]', '12 apps', '{ name, category?, text?, color?, icon? }. Up to twelve.'],
      ['interval', 'number', '2.6', 'Seconds before the next connection lights up. 0 stops it.'],
      ['linkLabel', 'string', "'See all integrations'", 'Link under the heading. Empty hides it.'],
      ['linkHref', 'string', "'#'", 'Where that link goes.'],
      ...themeRowsWith('#FF5A1F'),
      common,
    ],
    preview: (v) => (
      <SectionDemo v={v} center>
        <IntegrationsGrid logo={undefined} {...v} />
      </SectionDemo>
    ),
    usage: (v, d) => `import IntegrationsGrid from './IntegrationsGrid';

<IntegrationsGrid${changed(v, d)}
  logo="/logo.svg"
  apps={[
    { name: 'Mailbox', category: 'Email', text: 'Turn emails into tasks.', icon: '/icons/mailbox.svg' },
    { name: 'Ledger', category: 'Accounting', text: 'Send approved hours to invoices.' },
  ]}
/>`,
  },
  'newsletter-signup': {
    section: true,
    fullBleed: true,
    defaults: { title: 'Good ideas, once a week.', buttonLabel: 'Subscribe', readers: '12,400 readers', theme: 'dark', accent: '#FF5A1F' },
    controls: [
      { prop: 'title', type: 'text', label: 'Heading' },
      { prop: 'buttonLabel', type: 'text', label: 'Button' },
      { prop: 'readers', type: 'text', label: 'Reader count' },
      ...sectionCommon,
    ],
    props: [
      ['eyebrow', 'string', "'Newsletter'", 'Small label above the heading.'],
      ['title', 'string', '—', 'The heading.'],
      ['text', 'string', '—', 'The paragraph under the heading.'],
      ['placeholder', 'string', "'you@company.com'", 'Hint inside the email field.'],
      ['buttonLabel', 'string', "'Subscribe'", 'Button text.'],
      ['note', 'string', '—', 'Small line under the field. Empty hides it.'],
      ['readers', 'string', "'12,400 readers'", 'Reader count beside the faces. Empty hides it.'],
      ['issues', 'Issue[]', '3 issues', '{ number, title, date?, href? }. Empty hides the list.'],
      ['issuesLabel', 'string', "'Latest issues'", 'Heading of the issues list.'],
      ['successTitle', 'string', '"You\'re in."', 'Heading shown after subscribing.'],
      ['successText', 'string', '—', 'Text shown after subscribing.'],
      ['onSubscribe', '(email) => void | Promise', '—', 'Gets the address. Throw to show an error. Without it the form only pretends.'],
      ...themeRowsWith('#FF5A1F'),
      common,
    ],
    preview: (v) => (
      <SectionDemo v={v} center>
        <NewsletterSignup onSubscribe={undefined} {...v} />
      </SectionDemo>
    ),
    usage: (v, d) => `import NewsletterSignup from './NewsletterSignup';

<NewsletterSignup${changed(v, d)}
  onSubscribe={async (email) => {
    await fetch('/api/subscribe', { method: 'POST', body: JSON.stringify({ email }) });
  }}
/>`,
  },
  'blog-grid': {
    section: true,
    fullBleed: true,
    defaults: { title: 'Notes from the studio.', filters: true, feature: true, theme: 'dark', accent: '#FF5A1F' },
    controls: [
      { prop: 'title', type: 'text', label: 'Heading' },
      { prop: 'filters', type: 'toggle', label: 'Category pills' },
      { prop: 'feature', type: 'toggle', label: 'Large first article' },
      ...sectionCommon,
    ],
    props: [
      ['eyebrow', 'string', "'Journal'", 'Small label above the heading.'],
      ['title', 'string', '—', 'The heading.'],
      ['text', 'string', '—', 'The paragraph under the heading.'],
      ['posts', 'Post[]', '7 articles', '{ title, excerpt?, category?, date?, readTime?, author?, image?, color?, href? }, newest first.'],
      ['filters', 'boolean', 'true', 'Show a pill for each category.'],
      ['feature', 'boolean', 'true', 'Show the first article as a large card.'],
      ['allLabel', 'string', "'All articles'", 'Link beside the heading. Empty hides it.'],
      ['allHref', 'string', "'#'", 'Where that link goes.'],
      ...themeRowsWith('#FF5A1F'),
      common,
    ],
    preview: (v) => (
      <SectionDemo v={v}>
        <BlogGrid {...v} />
      </SectionDemo>
    ),
    usage: (v, d) => `import BlogGrid from './BlogGrid';

<BlogGrid${changed(v, d)}
  posts={[
    { title: 'Why your hero is too long', category: 'Design', date: 'Dec 11, 2026', readTime: '7 min', image: '/blog/hero.jpg', href: '/blog/hero' },
    { title: 'Five checkout fixes', category: 'Growth', date: 'Dec 4, 2026', href: '/blog/checkout' },
  ]}
/>`,
  },
  changelog: {
    section: true,
    fullBleed: true,
    defaults: { title: 'What’s new.', filters: true, nav: true, theme: 'dark', accent: '#FF5A1F' },
    controls: [
      { prop: 'title', type: 'text', label: 'Heading' },
      { prop: 'filters', type: 'toggle', label: 'Filter pills' },
      { prop: 'nav', type: 'toggle', label: 'Version list' },
      ...sectionCommon,
    ],
    props: [
      ['eyebrow', 'string', "'Changelog'", 'Small label above the heading.'],
      ['title', 'string', '—', 'The heading.'],
      ['text', 'string', '—', 'The paragraph under the heading.'],
      ['releases', 'Release[]', '4 releases', "Newest first: { version, date, title?, summary?, changes }. Each change is { type: 'new' | 'improved' | 'fixed', text }."],
      ['filters', 'boolean', 'true', 'Show the New, Improved and Fixed pills.'],
      ['nav', 'boolean', 'true', 'Show the sticky list of versions on wide screens.'],
      ...themeRows,
      common,
    ],
    preview: (v) => (
      <SectionDemo v={v}>
        <Changelog {...v} />
      </SectionDemo>
    ),
    usage: (v, d) => `import Changelog from './Changelog';

<Changelog${changed(v, d)}
  releases={[
    {
      version: '2.4.0',
      date: 'Dec 10, 2026',
      title: 'Shared views',
      changes: [
        { type: 'new', text: 'Share a view with a link.' },
        { type: 'fixed', text: 'Due dates no longer shift across time zones.' },
      ],
    },
  ]}
/>`,
  },
  'sign-in-panel': {
    section: true,
    fullBleed: true,
    defaults: { brand: 'Northwind', mode: 'signin', interval: 5, theme: 'dark', accent: '#FF5A1F' },
    controls: [
      { prop: 'brand', type: 'text', label: 'Brand' },
      { prop: 'mode', type: 'select', label: 'Starts on', options: ['signin', 'signup'] },
      { prop: 'interval', type: 'range', label: 'Seconds per quote', min: 0, max: 10, step: 1 },
      ...sectionCommon,
    ],
    props: [
      ['showPause', 'boolean', 'true', 'The pause button. If you turn it off, offer another way to stop the motion.'],
      ['brand', 'string', "'Northwind'", 'Your product, on the colour panel.'],
      ['quotes', 'Quote[]', '3 quotes', '{ text, name, role? }. They take turns. Empty hides them.'],
      ['interval', 'number', '5', 'Seconds each quote stays.'],
      ['mode', "'signin' | 'signup'", "'signin'", 'Which form shows first.'],
      ['signInTitle', 'string', "'Welcome back.'", 'Heading of the sign-in form.'],
      ['signUpTitle', 'string', "'Create your account.'", 'Heading of the sign-up form.'],
      ['providers', 'string[]', "['Google', 'GitHub']", 'Social sign-in buttons. Empty hides them.'],
      ['forgotHref', 'string', "'#'", 'Where the forgot-password link goes.'],
      ['termsHref', 'string', "'#'", 'Where the terms link goes.'],
      ['onSubmit', '(values) => void | Promise', '—', 'Gets { mode, name, email, password }. Throw an Error to show its message. Without it the form only pretends.'],
      ['onProvider', '(provider) => void', '—', 'Called with the provider name when a social button is pressed.'],
      ...themeRowsWith('#FF5A1F'),
      common,
    ],
    preview: (v) => (
      <SectionDemo v={v} center>
        <SignInPanel onSubmit={undefined} onProvider={undefined} {...v} />
      </SectionDemo>
    ),
    usage: (v, d) => `import SignInPanel from './SignInPanel';

<SignInPanel${changed(v, d)}
  onSubmit={async ({ mode, email, password }) => {
    const res = await fetch(mode === 'signin' ? '/api/login' : '/api/signup', { method: 'POST', body: JSON.stringify({ email, password }) });
    if (!res.ok) throw new Error('Wrong email or password.');
  }}
  onProvider={(p) => (window.location.href = \`/auth/\${p.toLowerCase()}\`)}
/>`,
  },
  'how-it-works-steps': {
    section: true,
    fullBleed: true,
    defaults: { title: 'From first call to launch in four steps.', buttonLabel: 'Book your first call', theme: 'dark', accent: '#FF5A1F' },
    controls: [
      { prop: 'title', type: 'text', label: 'Heading' },
      { prop: 'buttonLabel', type: 'text', label: 'Button' },
      ...sectionCommon,
    ],
    props: [
      ['eyebrow', 'string', "'How it works'", 'Small label above the heading.'],
      ['title', 'string', '—', 'The heading.'],
      ['text', 'string', '—', 'The paragraph under the heading.'],
      ['steps', 'Step[]', '4 steps', '{ title, text?, detail?, icon? }. Icons: chat, pen, code, rocket, check, calendar, search, heart.'],
      ['buttonLabel', 'string', "'Book your first call'", 'Button under the steps. Empty hides it.'],
      ['buttonHref', 'string', "'#'", 'Where the button goes.'],
      ['scrollContainer', 'RefObject<HTMLElement>', 'window', 'Element that scrolls, if not the page.'],
      ...themeRows,
      common,
    ],
    preview: (v) => <HowItWorksDemo {...v} />,
    usage: (v, d) => `import HowItWorksSteps from './HowItWorksSteps';

<HowItWorksSteps${changed(v, d)}
  steps={[
    { title: 'Tell us your goals', text: 'A short call about your business.', detail: 'Day 1', icon: 'chat' },
    { title: 'See the plan', text: 'A page plan and a fixed price.', detail: 'Day 3', icon: 'pen' },
    { title: 'Go live', text: 'We launch and show you how to edit it.', detail: 'Week 4', icon: 'rocket' },
  ]}
/>`,
  },
  'booking-widget': {
    section: true,
    fullBleed: true,
    defaults: { "mode":"arc","secondary":"#ffb37a","ticks":72,"speed":1,"intensity":1,"response":1,"glow":0.6,"grain":0.25, title: 'Book a visit.', buttonLabel: 'Book appointment', theme: 'dark', accent: '#FF5A1F' },
    controls: [
      {"prop":"mode","label":"Mode","type":"select","options":["arc","ring"]},
      {"prop":"secondary","label":"Secondary","type":"color"},
      {"prop":"ticks","label":"Ticks","type":"range","min":12,"max":120,"step":1},
      {"prop":"speed","label":"Speed","type":"range","min":0.2,"max":2,"step":0.05},
      {"prop":"intensity","label":"Intensity","type":"range","min":0,"max":2,"step":0.05},
      {"prop":"response","label":"Pointer response","type":"range","min":0,"max":2,"step":0.05},
      {"prop":"glow","label":"Glow","type":"range","min":0,"max":1,"step":0.05},
      {"prop":"grain","label":"Grain","type":"range","min":0,"max":1,"step":0.05},
      { prop: 'title', type: 'text', label: 'Heading' },
      ...sectionCommon,
    ],
    props: [
      ['showPause', 'boolean', 'true', 'The pause button. If you turn it off, offer another way to stop the motion.'],
      ["mode","arc | ring","arc","Visual arrangement."],
      ["secondary","string","#ffb37a","Second effect colour (hex)."],
      ["ticks","number","72","Dial graduations."],
      ["speed","number","1","Motion speed."],
      ["intensity","number","1","Dial pulse amplitude."],
      ["response","number","1","Pointer influence."],
      ["glow","number","0.6","Light strength."],
      ["grain","number","0.25","Texture opacity."],
      ['eyebrow', 'string', "'Book online'", 'Small label above the heading.'],
      ['title', 'string', '—', 'The heading.'],
      ['text', 'string', '—', 'The paragraph under the heading.'],
      ['services', 'Service[]', '4 services', '{ name, duration?, price? }.'],
      ['times', 'string[]', '9 times', 'Times offered each open day, as shown.'],
      ['closedDays', 'number[]', '[0]', 'Days of the week you are closed: 0 is Sunday, 6 is Saturday.'],
      ['daysAhead', 'number', '60', 'How many days ahead people can book.'],
      ['isTaken', '(date, time) => boolean', 'demo', 'Return true when a time is already taken.'],
      ['note', 'string', '—', 'Small line under the services. Empty hides it.'],
      ['buttonLabel', 'string', "'Book appointment'", 'Button text.'],
      ['onBook', '(booking) => void | Promise', '—', 'Gets { service, date, time }. Throw to show an error. Without it the form only pretends.'],
      ['locale', 'string', "'en-US'", 'Locale for month and day names.'],
      ...themeRowsWith('#FF5A1F'),
      common,
    ],
    preview: (v) => (
      <SectionDemo v={v} center>
        <BookingWidget onBook={undefined} {...v} />
      </SectionDemo>
    ),
    usage: (v, d) => `import BookingWidget from './BookingWidget';

<BookingWidget${changed(v, { ...d, mode: undefined, secondary: undefined })}
  services={[{ name: 'Check-up and clean', duration: '45 min', price: '$120' }]}
  closedDays={[0, 6]}
  isTaken={(date, time) => bookedTimes.has(\`\${date.toDateString()} \${time}\`)}
  onBook={async ({ service, date, time }) => {
    await fetch('/api/bookings', { method: 'POST', body: JSON.stringify({ service: service.name, date, time }) });
  }}
/>`,
  },
  'restaurant-menu': {
    section: true,
    fullBleed: true,
    defaults: { title: 'Made in our kitchen, every day.', filters: true, buttonLabel: 'Book a table', theme: 'dark', accent: '#FF5A1F' },
    controls: [
      { prop: 'title', type: 'text', label: 'Heading' },
      { prop: 'buttonLabel', type: 'text', label: 'Button' },
      { prop: 'filters', type: 'toggle', label: 'Dietary filters' },
      ...sectionCommon,
    ],
    props: [
      ['eyebrow', 'string', "'The menu'", 'Small label above the heading.'],
      ['title', 'string', '—', 'The heading.'],
      ['text', 'string', '—', 'The paragraph under the heading.'],
      ['categories', 'MenuCategory[]', '4 sections', '{ name, note?, items: [{ name, description?, price, tags?, featured? }] }. Tags: v, vg, gf, spicy.'],
      ['filters', 'boolean', 'true', 'Shows the vegetarian, vegan and gluten free filters.'],
      ['note', 'string', '—', 'Small line under the menu. Empty hides it.'],
      ['buttonLabel', 'string', "'Book a table'", 'Button beside that line. Empty hides it.'],
      ['buttonHref', 'string', "'#'", 'Where the button goes.'],
      ['theme', "'dark' | 'light'", "'dark'", 'Colour theme.'],
      ['accent', 'string', "'#FF5A1F'", "Accent colour for the tab marker, chef's picks and button."],
      common,
    ],
    preview: (v) => (
      <SectionDemo v={v}>
        <RestaurantMenu {...v} />
      </SectionDemo>
    ),
    usage: (v, d) => `import RestaurantMenu from './RestaurantMenu';

<RestaurantMenu${changed(v, d)}
  categories={[
    {
      name: 'Starters',
      items: [
        { name: 'Grilled halloumi', description: 'Honey, thyme, lemon', price: '$14', tags: ['v', 'gf'] },
        { name: 'Chili prawns', description: 'Garlic butter, sourdough', price: '$18', tags: ['spicy'], featured: true },
      ],
    },
  ]}
/>`,
  },
  'gallery-masonry': {
    section: true,
    fullBleed: true,
    defaults: { ctaStyle:'link', captionStyle:'box', captions:'hover', desktop:3, mobile:2, title: 'Spaces we have built.', filters: true, theme: 'dark', accent: '#FF5A1F' },
    controls: [
      {"prop":"ctaStyle","type":"select","label":"CTA style","options":["link","button"]},
      {"prop":"captionStyle","type":"select","label":"Caption style","options":["box","plain"]},
      {prop:'desktop',type:'range',label:'Desktop columns',min:1,max:6,step:1},
      {prop:'mobile',type:'range',label:'Mobile columns',min:1,max:3,step:1},
      {"prop":"captions","type":"select","label":"Captions","options":["hover","always"]},
      { prop: 'title', type: 'text', label: 'Heading' },
      { prop: 'filters', type: 'toggle', label: 'Category pills' },
      ...sectionCommon,
    ],
    props: [
      ["ctaStyle","link | button","'link'","Use an accent outline pill with an arrow or the original underlined link."],
      ["captionStyle","box | plain","'box'","Plain drops the box: the text lies on a soft shade at the bottom of the picture."],
      ["columns","{ desktop?: number, mobile?: number }","{ desktop: 3, mobile: 2 }","Desktop starts at 760px of container width."],
      ["captions","hover | always","'hover'","Show captions on hover and focus or keep them visible."],
      ["images[].meta","string","—","Secondary caption line."],
      ["images[].cta","{ label, href }","—","Independent link below the tile."],
      ['eyebrow', 'string', "'Our work'", 'Small label above the heading.'],
      ['title', 'string', '—', 'The heading.'],
      ['text', 'string', '—', 'The paragraph under the heading.'],
      ['images', 'GalleryImage[]', '10 artworks', '{ src?, alt?, title, category?, ratio?, color?, meta?, cta? }. Without src a flat artwork stands in.'],
      ['images[].ratio', 'number', "photo's own shape", 'Height divided by width, NOT width by height: 1.25 is tall, 0.56 is a wide 16:9 photo. The photo is cropped to it. Leave it out to show the whole photo.'],
      ['filters', 'boolean', 'true', "Category pills made from the pictures' categories."],
      ['allLabel', 'string', "'All'", 'Label of the pill that shows everything.'],
      ...themeRowsWith('#FF5A1F'),
      common,
    ],
    preview: (v) => (
      <SectionDemo v={v}>
        <GalleryMasonry {...v} {...(v.ctaStyle === 'button' && { images: ['Kitchen', 'Patio', 'Studio'].map((title,i) => ({title,category:'Projects',ratio:1+i/10,cta:{label:'View project',href:'#project'}})) })} columns={{desktop:v.desktop,mobile:v.mobile}} />
      </SectionDemo>
    ),
    usage: (v, d) => `import GalleryMasonry from './GalleryMasonry';

<GalleryMasonry${changed(v, d, ['desktop','mobile'])}
  columns={{ desktop: ${v.desktop}, mobile: ${v.mobile} }}
  images={[
    { src: '/work/kitchen.jpg', title: 'Oak kitchen', meta: '2026', cta: {label: 'View project', href: '/work/oak'}, category: 'Kitchens' },
    { src: '/work/patio.jpg', title: 'Stone patio', category: 'Outdoor' },
  ]}
/>`,
  },
  'not-found-page': {
    section: true,
    fullBleed: true,
    defaults: { title: 'This page took a wrong turn.', search: true, primaryLabel: 'Back to home', theme: 'dark', accent: '#FF5A1F' },
    controls: [
      { prop: 'title', type: 'text', label: 'Heading' },
      { prop: 'primaryLabel', type: 'text', label: 'Button' },
      { prop: 'search', type: 'toggle', label: 'Search box' },
      ...sectionCommon,
    ],
    props: [
      ['showPause', 'boolean', 'true', 'The pause button. If you turn it off, offer another way to stop the motion.'],
      ['code', 'string', "'404'", 'The big number. Its middle digit becomes the ring.'],
      ['title', 'string', '—', 'The heading.'],
      ['text', 'string', '—', 'The paragraph under the heading.'],
      ['search', 'boolean', 'true', 'Shows a search box.'],
      ['searchPlaceholder', 'string', "'Search the site'", 'Hint inside the search box.'],
      ['searchAction', 'string', "'/search'", 'Where the search goes, as ?q=...'],
      ['onSearch', '(query) => void', '—', 'Gets the search words instead of going to searchAction.'],
      ...buttonRows.map((row): PropRow => (row[0] === 'primaryHref' ? [row[0], row[1], "'/'", row[3]] : row[0] === 'secondaryHref' ? [row[0], row[1], "'/contact'", row[3]] : row)),
      ['links', 'PageLink[]', '4 links', '{ label, href }. Popular pages. Empty hides them.'],
      ['linksLabel', 'string', "'Popular pages'", 'Label above those links.'],
      heroHeight,
      ...themeRowsWith('#FF5A1F'),
      common,
    ],
    preview: (v) => (
      <SectionDemo v={v}>
        {/* Real pages only: search engines follow the links in this preview. */}
        <NotFoundPage
          onSearch={undefined}
          {...v}
          height="100%"
          secondaryLabel="Browse components"
          secondaryHref="/components"
          links={[
            { label: 'Learn', href: '/learn' },
            { label: 'Playground', href: '/playground' },
            { label: 'Blog', href: '/blog/' },
            { label: 'Use with AI', href: '/ai' },
          ]}
        />
      </SectionDemo>
    ),
    usage: (v, d) => `import NotFoundPage from './NotFoundPage';

// In your router, show it for any unknown address
<NotFoundPage${changed(v, d)}
  links={[
    { label: 'Pricing', href: '/pricing' },
    { label: 'Blog', href: '/blog' },
  ]}
/>`,
  },
  'cookie-banner': {
    section: true,
    fullBleed: true,
    defaults: { title: 'We use cookies', layout: 'bar', acceptLabel: 'Accept all', theme: 'dark', accent: '#FF5A1F' },
    controls: [
      { prop: 'title', type: 'text', label: 'Heading' },
      { prop: 'acceptLabel', type: 'text', label: 'Accept button' },
      { prop: 'layout', type: 'select', label: 'Layout', options: ['bar', 'card'] },
      ...sectionCommon,
    ],
    props: [
      ['title', 'string', "'We use cookies'", 'The heading.'],
      ['text', 'string', '—', 'The paragraph, followed by the policy link.'],
      ['policyLabel', 'string', "'Cookie policy'", 'Link text. Empty hides it.'],
      ['policyHref', 'string', "'/cookies'", 'Where the policy link goes.'],
      ['acceptLabel', 'string', "'Accept all'", 'Accept button text.'],
      ['rejectLabel', 'string', "'Reject'", 'Reject button text.'],
      ['settingsLabel', 'string', "'Preferences'", 'Button that opens the switches.'],
      ['saveLabel', 'string', "'Save choices'", 'Button under the switches.'],
      ['categories', 'CookieCategory[]', '4 kinds', '{ key, label, text?, required? }.'],
      ['layout', "'bar' | 'card'", "'bar'", 'A wide bar, or a card in the bottom-left corner.'],
      ['fixed', 'boolean', 'true', 'Pins it to the screen. Turn off to place it inside a positioned box.'],
      ['delay', 'number', '600', 'Milliseconds before it slides up.'],
      ['storageKey', 'string', "'cookie-consent'", 'localStorage key for the choice. Empty forgets it on reload.'],
      ['reopenButton', 'boolean', 'true', 'A small cookie button to change the choice later.'],
      ['onConsent', '(consent) => void', '—', 'Gets { necessary: true, analytics: false, ... }.'],
      ...themeRows,
      common,
    ],
    preview: (v) => <CookieDemo {...v} />,
    usage: (v, d) => `import CookieBanner from './CookieBanner';

// Put it once in your app layout
<CookieBanner${changed(v, d)}
  onConsent={(consent) => {
    if (consent.analytics) loadAnalytics();
  }}
/>`,
  },
  'services-grid': {
    section: true,
    fullBleed: true,
    defaults: { title: 'Everything your home needs, under one roof.', linkLabel: 'Get a free quote', priceLabel: 'From', theme: 'dark', accent: '#FF5A1F' },
    controls: [
      { prop: 'title', type: 'text', label: 'Heading' },
      { prop: 'linkLabel', type: 'text', label: 'Link' },
      { prop: 'priceLabel', type: 'text', label: 'Word before prices' },
      ...sectionCommon,
    ],
    props: [
      ['eyebrow', 'string', "'Services'", 'Small label above the heading.'],
      ['title', 'string', '—', 'The heading.'],
      ['text', 'string', '—', 'The paragraph under the heading.'],
      ['services', 'Service[]', '6 services', '{ title, text?, icon?, price?, duration?, includes?, tag?, category?, featured?, href? }. Categories add filter pills.'],
      ['priceLabel', 'string', "'From'", 'Word before each price.'],
      ['allLabel', 'string', "'All'", 'Label of the first filter pill.'],
      ['linkLabel', 'string', "'Get a free quote'", 'Link beside the heading. Empty hides it.'],
      ['linkHref', 'string', "'#'", 'Where the link goes.'],
      ...themeRowsWith('#FF5A1F'),
      common,
    ],
    preview: (v) => (
      <SectionDemo v={v}>
        <ServicesGrid {...v} />
      </SectionDemo>
    ),
    usage: (v, d) => `import ServicesGrid from './ServicesGrid';

<ServicesGrid${changed(v, d)}
  services={[
    { title: 'Check-up and clean', icon: 'tooth', price: '$89', duration: '45 min', includes: ['X-rays included'], featured: true },
    { title: 'Teeth whitening', icon: 'sparkle', price: '$320', duration: '1 hour' },
    { title: 'Invisible braces', icon: 'smile', price: '$2,900', duration: '6 to 12 months' },
  ]}
/>`,
  },
  'locations-hours': {
    section: true,
    fullBleed: true,
    defaults: { title: 'Three studios, one team.', directionsLabel: 'Get directions', twelveHour: false, theme: 'dark', accent: '#FF5A1F' },
    controls: [
      { prop: 'title', type: 'text', label: 'Heading' },
      { prop: 'directionsLabel', type: 'text', label: 'Button' },
      { prop: 'twelveHour', type: 'toggle', label: '12-hour clock' },
      ...sectionCommon,
    ],
    props: [
      ['eyebrow', 'string', "'Visit us'", 'Small label above the heading.'],
      ['title', 'string', '—', 'The heading.'],
      ['text', 'string', '—', 'The paragraph under the heading.'],
      ['locations', 'Location[]', '3 places', "{ name, area?, address, phone?, email?, hours, x?, y?, note? }. hours is 7 entries, Monday first: '09:00-17:30' or null. x and y place the pin, 0 to 100."],
      ['days', 'string[]', 'Monday to Sunday', 'Day names, Monday first.'],
      ['directionsLabel', 'string', "'Get directions'", 'Button that opens the address in Google Maps.'],
      ['openLabel', 'string', "'Open now'", 'Start of the status line while open.'],
      ['closedLabel', 'string', "'Closed'", 'Start of the status line while closed.'],
      ['twelveHour', 'boolean', 'false', 'Show times as 9am and 5:30pm.'],
      ...themeRowsWith('#FF5A1F'),
      common,
    ],
    preview: (v) => (
      <SectionDemo v={v}>
        <LocationsHours {...v} />
      </SectionDemo>
    ),
    usage: (v, d) => `import LocationsHours from './LocationsHours';

<LocationsHours${changed(v, d)}
  locations={[
    {
      name: 'Main Street',
      address: '12 Main Street, Springfield',
      phone: '+1 (555) 010 2030',
      hours: ['09:00-17:00', '09:00-17:00', '09:00-17:00', '09:00-19:00', '09:00-17:00', '10:00-14:00', null],
      x: 45,
      y: 55,
    },
  ]}
/>`,
  },
  'video-hero': {
    section: true,
    fullBleed: true,
    defaults: { imageFocus:'', imageList:'', highlights:'', showControls:true, slideshow:false, interval:5000, title: 'We build the places you live in.', primaryLabel: 'Get a free quote', theme: 'dark', accent: '#FF5A1F' },
    controls: [
      {"prop":"imageFocus","type":"text","label":"First image focus"},
      {"prop":"imageList","type":"text","label":"Image URLs (comma separated)"},
      {"prop":"highlights","type":"text","label":"Highlight words"},
      {"prop":"showControls","type":"toggle","label":"Playback controls"},
      {"prop":"slideshow","type":"toggle","label":"Slideshow"},
      {"prop":"interval","type":"range","label":"Interval (ms)","min":1000,"max":10000,"step":500},
      { prop: 'title', type: 'text', label: 'Headline' },
      { prop: 'primaryLabel', type: 'text', label: 'Button' },
      ...sectionCommon,
    ],
    props: [
      ["images[].alt","string","''","What the picture shows. Without it the picture counts as decoration."],
      ["images[].focus","string","'50% 50%'","CSS object-position for this image, for example 50% 30%."],
      ["images","(string | { src, focus?, alt? })[]","[]","Background URLs, taking priority over src."],
      ["slideshow","boolean","false","Cycle multiple images."],
      ["interval","number","5000","Milliseconds per image."],
      ["showControls","boolean","true","Show playback and film buttons."],
      ["priority","boolean","false","Load the background image with high priority. Set it when the hero is at the top of the page."],
      ["highlightWords","string[]","[]","Exact headline words to colour with the accent."],
      ["Hero CSS variables","CSS","component defaults","Optional, on an ancestor: --cg-hero-title-size, --cg-hero-title-weight, --cg-hero-copy-width and --cg-hero-shade (a background, e.g. a left-to-right gradient when the copy sits on the left)."],
      ['eyebrow', 'string', "'Builders since 1998'", 'Small label above the headline.'],
      ['title', 'string', '—', 'The headline. It rises in word by word.'],
      ['text', 'string', '—', 'The paragraph under the headline.'],
      ...buttonRows,
      ['src', 'string', "''", 'Background video (mp4 or webm), muted and looping. Empty plays a soft moving light.'],
      ['poster', 'string', '—', 'A still shown before the video loads.'],
      ['filmSrc', 'string', "''", 'Video for the full player, with sound. Uses src when empty.'],
      ['filmLabel', 'string', "'Watch the film'", 'Button that opens the full player. Shown only with a video.'],
      ['stats', '{ value, label }[]', '3 facts', 'Facts along the bottom. Empty hides the row.'],
      ...themeRowsWith('#FF5A1F'),
      heroHeight,
      common,
    ],
    preview: (v) => (
      <SectionDemo v={v}>
        <VideoHero {...v} images={heroImages(v)} highlightWords={v.highlights.split(/\s+/).filter(Boolean)} height="100%" />
      </SectionDemo>
    ),
    usage: (v, d) => `import VideoHero from './VideoHero';

<VideoHero${changed(v, d, ['imageList','highlights','imageFocus'])}
  images={${JSON.stringify(heroImages(v))}}
  highlightWords={${JSON.stringify(v.highlights.split(/\s+/).filter(Boolean))}}
  src="/video/site-loop.mp4"
  poster="/video/site-loop.jpg"
  filmSrc="/video/our-story.mp4"
/>`,
  },
  'announcement-bar': {
    section: true,
    fullBleed: true,
    defaults: { background:'', foreground:'', countdown: true, dismissible: true, interval: 4500, theme: 'dark', accent: '#FF5A1F' },
    controls: [
      {"prop":"background","type":"text","label":"Background colour"},
      {"prop":"foreground","type":"text","label":"Text colour"},
      { prop: 'countdown', type: 'toggle', label: 'Countdown' },
      { prop: 'dismissible', type: 'toggle', label: 'Close button' },
      { prop: 'interval', type: 'range', label: 'Each message (ms)', min: 2000, max: 9000, step: 500 },
      ...sectionCommon,
    ],
    props: [
      ['showPause', 'boolean', 'true', 'The pause button. If you turn it off, offer another way to stop the motion.'],
      ["background","string","theme","Bar background colour."],
      ["foreground","string","theme","Bar text colour."],
      ['messages', 'Announcement[]', '3 messages', '{ tag?, text, linkLabel?, href? }. They take turns.'],
      ['interval', 'number', '4500', 'Milliseconds each message stays.'],
      ['endsAt', 'string', "''", 'End of an offer as a date string. Shows a live countdown.'],
      ['endsLabel', 'string', "'Ends in'", 'Words before the countdown.'],
      ['dismissible', 'boolean', 'true', 'Show a close button.'],
      ['storageKey', 'string', "''", 'Remembers a closed bar under this localStorage key.'],
      ...themeRowsWith('#FF5A1F'),
      common,
    ],
    preview: (v) => <AnnouncementDemo {...v} />,
    usage: (v, d) => `import AnnouncementBar from './AnnouncementBar';

// Put it above your navbar
<AnnouncementBar${changed(v, d, ['countdown'])}
  endsAt="2026-12-31T23:59:59"
  storageKey="offer-december"
  messages={[
    { tag: 'Offer', text: 'Free delivery on every order this week.', linkLabel: 'Shop now', href: '/shop' },
  ]}
/>`,
  },
  'saas-template': {
    section: true,
    fullBleed: true,
    defaults: { brand: 'Northwind', theme: 'dark', accent: '#C8F25A' },
    controls: [{ prop: 'brand', type: 'text', label: 'Name' }, ...sectionCommon],
    props: [
      ['brand', 'string', "'Northwind'", 'Name shown in the navbar, the copy and the big footer wordmark.'],
      ['theme', "'dark' | 'light'", "'dark'", 'Colour theme for every section.'],
      ['accent', 'string', "'#C8F25A'", 'One accent colour for buttons, live dots and highlights. Text on it turns dark or light by itself.'],
      ['loadFonts', 'boolean', 'true', 'Loads Instrument Serif, Geist and Geist Mono from Google Fonts. Set false if your site already loads them.'],
      ['scrollContainer', 'RefObject', 'window', 'Optional scrolling element.'],
      common,
    ],
    preview: (v) => <TemplateDemo Page={SaasTemplate} loadFonts={false} {...v} />,
    usage: (v, d) => `import SaasTemplate from './SaasTemplate';

// The whole page. Change the words inside SaasTemplate.jsx to fit your business.
export default function Home() {
  return <SaasTemplate${changed(v, d)} />;
}`,
  },
  'agency-template': {
    section: true,
    fullBleed: true,
    defaults: { brand: 'Studio Atlas', theme: 'light', accent: '#DC6B46' },
    controls: [{ prop: 'brand', type: 'text', label: 'Name' }, ...sectionCommon],
    props: [
      ['brand', 'string', "'Studio Atlas'", 'Name shown in the navbar and the big footer wordmark.'],
      ['email', 'string', '—', 'Contact address shown on the page. Without it a sample address is made from the brand.'],
      ['theme', "'dark' | 'light'", "'light'", 'Colour theme for every section.'],
      ['accent', 'string', "'#DC6B46'", 'One accent colour for every section.'],
      ['fonts', 'boolean', 'true', 'Load Instrument Serif and Inter Tight from Google Fonts. Set false to use your own.'],
      ['scrollContainer', 'RefObject', 'window', 'Optional scrolling element.'],
      common,
    ],
    preview: (v) => <TemplateDemo Page={AgencyTemplate} {...v} />,
    usage: (v, d) => `import AgencyTemplate from './AgencyTemplate';

// The whole page. Change the words inside AgencyTemplate.jsx to fit your business.
export default function Home() {
  return <AgencyTemplate${changed(v, d)} />;
}`,
  },
  'local-business-template': {
    section: true,
    fullBleed: true,
    defaults: { brand: 'Olive & Ash', theme: 'dark', accent: '#C3CE6C' },
    controls: [{ prop: 'brand', type: 'text', label: 'Name' }, ...sectionCommon],
    props: [
      ['brand', 'string', "'Olive & Ash'", 'Name shown in the navbar and the big footer wordmark.'],
      ['theme', "'dark' | 'light'", "'dark'", 'Colour theme for every section.'],
      ['accent', 'string', "'#C3CE6C'", 'One accent colour for every section. Text on it turns dark or light by itself.'],
      ['fonts', 'boolean', 'true', 'Load Fraunces, DM Sans and DM Mono from Google Fonts. Set false to use your own.'],
      ['scrollContainer', 'RefObject', 'window', 'Optional scrolling element.'],
      common,
    ],
    preview: (v) => <TemplateDemo Page={LocalBusinessTemplate} {...v} />,
    usage: (v, d) => `import LocalBusinessTemplate from './LocalBusinessTemplate';

// The whole page. Change the words inside LocalBusinessTemplate.jsx to fit your business.
export default function Home() {
  return <LocalBusinessTemplate${changed(v, d)} />;
}`,
  },
  'law-firm-template': {
    section: true,
    fullBleed: true,
    defaults: { brand: 'Hale & Mercer', theme: 'dark', accent: '#B8432C' },
    controls: [{ prop: 'brand', type: 'text', label: 'Name' }, ...sectionCommon],
    props: [
      ['brand', 'string', "'Hale & Mercer'", 'Firm name, used in the navbar, the seal and the big footer wordmark.'],
      ['theme', "'dark' | 'light'", "'dark'", 'Colour theme for every section.'],
      ['accent', 'string', "'#B8432C'", 'One accent colour for the seal, stamps and buttons.'],
      ['fonts', 'boolean', 'true', 'Load Libre Caslon and Hanken Grotesk from Google Fonts. Set false to use your own.'],
      ['scrollContainer', 'RefObject', 'window', 'Optional scrolling element.'],
      common,
    ],
    preview: (v) => <TemplateDemo Page={LawFirmTemplate} {...v} />,
    usage: (v, d) => `import LawFirmTemplate from './LawFirmTemplate';

// The whole page. Change the words inside LawFirmTemplate.jsx to fit your firm.
export default function Home() {
  return <LawFirmTemplate${changed(v, d)} />;
}`,
  },
  'dental-clinic-template': {
    section: true,
    fullBleed: true,
    defaults: { brand: 'Porcelain', theme: 'light', accent: '#2B4BD8' },
    controls: [{ prop: 'brand', type: 'text', label: 'Name' }, ...sectionCommon],
    props: [
      ['brand', 'string', "'Porcelain'", 'Clinic name in the navbar, the booking note and the big footer wordmark.'],
      ['email', 'string', '—', 'Contact address shown on the page. Without it a sample address is made from the brand.'],
      ['theme', "'dark' | 'light'", "'light'", 'Porcelain white, or deep navy.'],
      ['accent', 'string', "'#2B4BD8'", 'One accent colour for buttons, the smile line and the plan card.'],
      ['fonts', 'boolean', 'true', 'Load Funnel Display and Funnel Sans from Google Fonts. Set false to use your own.'],
      ['scrollContainer', 'RefObject', 'window', 'Optional scrolling element.'],
      common,
    ],
    preview: (v) => <TemplateDemo Page={DentalClinicTemplate} {...v} />,
    usage: (v, d) => `import DentalClinicTemplate from './DentalClinicTemplate';

// The whole page. Change the words inside DentalClinicTemplate.jsx to fit your clinic.
export default function Home() {
  return <DentalClinicTemplate${changed(v, d)} />;
}`,
  },
  'construction-template': {
    section: true,
    fullBleed: true,
    defaults: { brand: 'Halvard Build', theme: 'light', accent: '#FF5B1F' },
    controls: [{ prop: 'brand', type: 'text', label: 'Name' }, ...sectionCommon],
    props: [
      ['brand', 'string', "'Halvard Build'", 'Company name, used in the navbar, the copy and the big footer wordmark.'],
      ['email', 'string', '—', 'Contact address shown on the page. Without it a sample address is made from the brand.'],
      ['theme', "'dark' | 'light'", "'light'", 'Light is concrete and paper, dark is graphite.'],
      ['accent', 'string', "'#FF5B1F'", 'One accent colour for the crane, dimension lines and buttons. Text on it turns dark or light by itself.'],
      ['fonts', 'boolean', 'true', 'Load Archivo and JetBrains Mono from Google Fonts. Set false to use your own.'],
      ['scrollContainer', 'RefObject', 'window', 'Optional scrolling element.'],
      common,
    ],
    preview: (v) => <TemplateDemo Page={ConstructionTemplate} {...v} />,
    usage: (v, d) => `import ConstructionTemplate from './ConstructionTemplate';

// The whole page. Change the words inside ConstructionTemplate.jsx to fit your company.
export default function Home() {
  return <ConstructionTemplate${changed(v, d)} />;
}`,
  },
  'portfolio-template': {
    section: true,
    fullBleed: true,
    defaults: { brand: 'Ada Reyes', theme: 'light', accent: '#AA97F6' },
    controls: [{ prop: 'brand', type: 'text', label: 'Name' }, ...sectionCommon],
    props: [
      ['brand', 'string', "'Ada Reyes'", 'Your name: the monogram in the navbar, the big hero name you look through, and the footer.'],
      ['email', 'string', '—', 'Contact address shown on the page. Without it a sample address is made from the brand.'],
      ['socials', '{ label, href }[]', '4 sample links', 'The links in the footer. Point each one at your own profile.'],
      ['theme', "'dark' | 'light'", "'light'", 'Soft lilac paper, or deep ink.'],
      ['accent', 'string', "'#AA97F6'", 'One accent colour for the lens ring, the highlight word, the open months and the buttons.'],
      ['fonts', 'boolean', 'true', 'Load Bricolage Grotesque and IBM Plex Mono from Google Fonts. Set false to use your own.'],
      ['scrollContainer', 'RefObject', 'window', 'Optional scrolling element.'],
      common,
    ],
    preview: (v) => <TemplateDemo Page={PortfolioTemplate} {...v} />,
    usage: (v, d) => `import PortfolioTemplate from './PortfolioTemplate';

// The whole page. Change the words inside PortfolioTemplate.jsx to fit your work.
export default function Home() {
  return <PortfolioTemplate${changed(v, d)} />;
}`,
  },
  'fitness-studio-template': {
    section: true,
    fullBleed: true,
    defaults: { brand: 'Kinetik', theme: 'dark', accent: '#D4FF3F' },
    controls: [{ prop: 'brand', type: 'text', label: 'Name' }, ...sectionCommon],
    props: [
      ['brand', 'string', "'Kinetik'", 'Studio name in the navbar, the top plan, the copy and the big footer wordmark.'],
      ['theme', "'dark' | 'light'", "'dark'", 'Near-black, or chalk white. The hero, results and sign-up keep their own colours.'],
      ['accent', 'string', "'#D4FF3F'", 'One accent colour for buttons, meters, the band and the featured plan. Text on it turns dark or light by itself.'],
      ['videoSrc', 'string', '—', 'Optional video file for the hero background and the film. Without it both play a photo reel.'],
      ['fonts', 'boolean', 'true', 'Load Big Shoulders Display and Manrope from Google Fonts. Set false to use your own.'],
      ['scrollContainer', 'RefObject', 'window', 'Optional scrolling element.'],
      common,
    ],
    preview: (v) => <TemplateDemo Page={FitnessStudioTemplate} {...v} />,
    usage: (v, d) => `import FitnessStudioTemplate from './FitnessStudioTemplate';

// The whole page. Change the words inside FitnessStudioTemplate.jsx to fit your studio.
export default function Home() {
  return <FitnessStudioTemplate${changed(v, d)} />;
}`,
  },
  'beauty-salon-template': {
    section: true,
    fullBleed: true,
    defaults: { brand: 'Aurelle', theme: 'light', accent: '#C98B7E', currency: '$' },
    controls: [
      { prop: 'brand', type: 'text', label: 'Name' },
      { prop: 'currency', type: 'text', label: 'Currency sign' },
      ...sectionCommon,
    ],
    props: [
      ['brand', 'string', "'Aurelle'", 'Salon name in the navbar, the hero ring, the gift card, the map and the big footer wordmark.'],
      ['email', 'string', '—', 'Contact address shown on the page. Without it a sample address is made from the brand.'],
      ['theme', "'dark' | 'light'", "'light'", 'Warm ivory, or deep espresso. The booking summary, featured ritual and footer keep their dark panels.'],
      ['accent', 'string', "'#C98B7E'", 'One accent colour for buttons, the slider handle, highlights and the gift card glow. Text on it turns dark or light by itself.'],
      ['currency', 'string', "'$'", 'Currency sign shown before every price.'],
      ['fonts', 'boolean', 'true', 'Load Cormorant Garamond and Jost from Google Fonts. Set false to use your own.'],
      ['scrollContainer', 'RefObject', 'window', 'Optional scrolling element.'],
      common,
    ],
    preview: (v) => <TemplateDemo Page={BeautySalonTemplate} {...v} />,
    usage: (v, d) => `import BeautySalonTemplate from './BeautySalonTemplate';

// The whole page. Change the words, prices and photos inside BeautySalonTemplate.jsx to fit your salon.
export default function Home() {
  return <BeautySalonTemplate${changed(v, d)} />;
}`,
  },
  'hotel-template': {
    section: true,
    fullBleed: true,
    defaults: { brand: 'Maren', theme: 'light', accent: '#2F5D4A', currency: '$' },
    controls: [
      { prop: 'brand', type: 'text', label: 'Name' },
      { prop: 'currency', type: 'text', label: 'Currency sign' },
      ...sectionCommon,
    ],
    props: [
      ['brand', 'string', "'Maren'", 'Hotel name in the concierge card, the hero letterhead, the front desk and the footer.'],
      ['email', 'string', '—', 'Contact address shown on the page. Without it a sample address is made from the brand.'],
      ['theme', "'dark' | 'light'", "'light'", 'Linen paper, or night slate. The folio and the footer keep their dark panels.'],
      ['accent', 'string', "'#2F5D4A'", 'One accent colour for buttons, your chosen nights, the current floor and highlights. Text on it turns dark or light by itself.'],
      ['currency', 'string', "'$'", 'Currency sign shown before every price.'],
      ['fonts', 'boolean', 'true', 'Load Marcellus and Figtree from Google Fonts. Set false to use your own.'],
      ['scrollContainer', 'RefObject', 'window', 'Optional scrolling element.'],
      common,
    ],
    preview: (v) => <TemplateDemo Page={HotelTemplate} {...v} />,
    usage: (v, d) => `import HotelTemplate from './HotelTemplate';

// The whole page. Change the rooms, prices, photos and words inside HotelTemplate.jsx to fit your hotel.
export default function Home() {
  return <HotelTemplate${changed(v, d)} />;
}`,
  },
  'event-template': {
    section: true,
    fullBleed: true,
    defaults: { brand: 'Offset', theme: 'light', accent: '#C73E1D', currency: '€' },
    controls: [
      { prop: 'brand', type: 'text', label: 'Name' },
      { prop: 'currency', type: 'text', label: 'Currency sign' },
      ...sectionCommon,
    ],
    props: [
      ['brand', 'string', "'Offset'", 'Event name in the tabs, the hero masthead, the copy and the ticket stub.'],
      ['email', 'string', '—', 'Contact address shown on the page. Without it a sample address is made from the brand.'],
      ['theme', "'dark' | 'light'", "'light'", 'Warm paper, or charcoal.'],
      ['accent', 'string', "'#C73E1D'", 'One accent colour for the Tickets tab, buttons, the time line and highlights. Text on it turns dark or light by itself.'],
      ['currency', 'string', "'€'", 'Currency sign shown before every price.'],
      ['fonts', 'boolean', 'true', 'Load Anybody, Instrument Sans and Martian Mono from Google Fonts. Set false to use your own.'],
      ['scrollContainer', 'RefObject', 'window', 'Optional scrolling element, used for the current tab.'],
      common,
    ],
    preview: (v) => <TemplateDemo Page={EventTemplate} {...v} />,
    usage: (v, d) => `import EventTemplate from './EventTemplate';

// The whole page. Change the speakers, sessions, prices and words inside EventTemplate.jsx to fit your event.
export default function Home() {
  return <EventTemplate${changed(v, d)} />;
}`,
  },

  'travel-agency-template': {
    section: true,
    fullBleed: true,
    defaults: { brand: 'Meridian', theme: 'light', accent: '#1E6B66', currency: '$' },
    controls: [
      { prop: 'brand', type: 'text', label: 'Name' },
      { prop: 'currency', type: 'text', label: 'Currency sign' },
      ...sectionCommon,
    ],
    props: [
      ['brand', 'string', "'Meridian'", 'Agency name in the top line, the postcard, its stamp and postmark, and the legal line.'],
      ['email', 'string', '—', 'Contact address shown on the page. Without it a sample address is made from the brand.'],
      ['theme', "'dark' | 'light'", "'light'", 'Warm chalk paper, or deep night ink.'],
      ['accent', 'string', "'#1E6B66'", 'One accent colour for the route rail, the drawn route, selected states and buttons. Text on it turns dark or light by itself.'],
      ['currency', 'string', "'$'", 'Currency sign shown before every price.'],
      ['fonts', 'boolean', 'true', 'Load Newsreader, Schibsted Grotesk and Spline Sans Mono from Google Fonts. Set false to use your own.'],
      ['scrollContainer', 'RefObject', 'window', 'Optional scrolling element. The route rail follows it.'],
      common,
    ],
    preview: (v) => <TemplateDemo Page={TravelAgencyTemplate} {...v} />,
    usage: (v, d) => `import TravelAgencyTemplate from './TravelAgencyTemplate';

// The whole page. Change the trips, prices and photos inside TravelAgencyTemplate.jsx to fit your agency.
export default function Home() {
  return <TravelAgencyTemplate${changed(v, d)} />;
}`,
  },
  'faq-stack': {
    transparentPreview: true,
    section: true,
    fullBleed: true,
    defaults: {"title":"Questions, answered.","contactLabel":"Ask us anything","multiple":false,"theme":'dark',"accent":'#FF5A1F',"eyebrow":"The Bindery","text":"Notes on the repair and care of well-loved books, from our workshop in Bath.","defaultOpen":0,"showImage":true,"showContact":true,"showIndex":true,"limit":6},
    controls: [
      {"prop":"theme","label":"Theme","type":"select","options":["dark","light"]},
      { prop: 'accent', type: 'color', label: 'Accent', presets: mechanicalPalettes },
      {"prop":"eyebrow","label":"Eyebrow","type":"text"},
      {"prop":"title","type":"text","label":"Heading"},
      {"prop":"text","label":"Description","type":"text"},
      {"prop":"contactLabel","type":"text","label":"Contact link"},
      {"prop":"multiple","type":"toggle","label":"Open several at once"},
      {"prop":"defaultOpen","label":"Initially open (−1 closes all)","type":"range","min":-1,"max":5,"step":1},
      {"prop":"showImage","label":"Cover image","type":"toggle"},
      {"prop":"showContact","label":"Contact link","type":"toggle"},
      {"prop":"showIndex","label":"Question index","type":"toggle"},
      {"prop":"limit","label":"Questions shown","type":"range","min":1,"max":6,"step":1},
    ],
    props: [
      ["showImage","boolean","true","Cover image."],
      ["showContact","boolean","true","Contact link."],
      ["showIndex","boolean","true","Question index."],
      ["limit","number","6","Questions shown."],
      ['eyebrow', 'string', "'The Bindery'", 'Small label above the heading.'],
      ['title', 'string', '—', 'The heading.'],
      ['text', 'string', '—', 'The paragraph under the heading.'],
      ['contactLabel', 'string', "'Write to the workshop'", 'Link under the heading. Empty hides it.'],
      ['contactHref', 'string', "'#'", 'Where the contact link goes.'],
      ['items', '{ question, answer }[]', '5 questions', 'The questions and answers.'],
      ['multiple', 'boolean', 'false', 'Let more than one answer stay open.'],
      ['defaultOpen', 'number', '0', 'Which answer starts open. -1 closes all.'],
      ...themeRowsWith('#FF5A1F'),
      common,
    ],
    preview: (v) => (
      <SectionDemo v={v} center transparent>
        <FAQStack key={JSON.stringify([v.multiple, v.defaultOpen, v.limit])} {...v} />
      </SectionDemo>
    ),
    usage: (v) => sectionExample("FAQStack", v, {"title":"Ask the bindery.","contactLabel":"Write to the workshop","multiple":false,"theme":"light","accent":'#FF5A1F',"eyebrow":"The Bindery","text":"Notes on the repair and care of well-loved books, from our workshop in Bath.","defaultOpen":0,"showImage":true,"showContact":true,"showIndex":true,"limit":6}),
  },
  'morphing-navbar': {
    section: true,
    fullBleed: true,
    defaults: { transparentAtTop:false, mobileBreakpoint:760, mobileCta:'auto', brand: 'Northwind', ctaLabel: 'Get started', signInLabel: 'Sign in', threshold: 40, theme: 'dark', accent: '#FF5A1F' },
    controls: [
      {prop:'mobileBreakpoint',type:'range',label:'Mobile below (px)',min:480,max:1200,step:20},
      {"prop":"transparentAtTop","type":"toggle","label":"Transparent at top"},
      {"prop":"mobileCta","type":"select","label":"Mobile CTA","options":["auto","show","hide"]},
      { prop: 'brand', type: 'text', label: 'Brand' },
      { prop: 'ctaLabel', type: 'text', label: 'Button' },
      { prop: 'signInLabel', type: 'text', label: 'Sign-in link' },
      { prop: 'threshold', type: 'range', label: 'Morph after (px)', min: 0, max: 200, step: 10 },
      ...sectionCommon,
    ],
    props: [
      ["logo","ReactNode","—","Replaces the initial and name inside the brand link."],
      ["transparentAtTop","boolean","false","No bar until the scroll threshold: the menu lies on the first section, for example a hero photo."],
      ["mobileBreakpoint","number","760","Container width in pixels below which the menu collapses."],
      ["showCtaOnMobile","boolean","undefined","Auto hides the bar CTA through 400px. False also hides the drawer CTA."],
      ['brand', 'string', "'Northwind'", 'Your name, at the left.'],
      ['brandHref', 'string', "'#'", 'Where the brand links.'],
      ['links', 'NavLink[]', '4 links', '{ label, href?, items?, featured? }. A link with items opens a big menu; featured adds an accent card to it.'],
      ['ctaLabel', 'string', "'Get started'", 'Button text. Empty hides it.'],
      ['ctaHref', 'string', "'#'", 'Where the button goes.'],
      ['signInLabel', 'string', "'Sign in'", 'Quiet link before the button. Empty hides it.'],
      ['signInHref', 'string', "'#'", 'Where the sign-in link goes.'],
      ['threshold', 'number', '40', 'Pixels scrolled before the bar turns into a floating pill.'],
      ['scrollContainer', 'RefObject', 'window', 'Optional scrolling element.'],
      ...themeRows,
      common,
    ],
    preview: (v) => <NavbarDemo {...v} showCtaOnMobile={v.mobileCta==='auto'?undefined:v.mobileCta==='show'} />,
    usage: (v, d) => `import MorphingNavbar from './MorphingNavbar';

<MorphingNavbar${changed(v, d, ['mobileCta'])}${v.mobileCta==='auto'?'':' showCtaOnMobile={'+(v.mobileCta==='show')+'}'}
  links={[
    { label: 'Product', items: [{ title: 'Editor', text: 'Write and design in one place.', href: '/editor' }] },
    { label: 'Pricing', href: '/pricing' },
  ]}
/>`,
  },
  'wordmark-footer': {
    section: true,
    fullBleed: true,
    defaults: { wordSize:'', clip:true, word: 'Northwind', lift: 0.22, theme: 'dark', accent: '#FF5A1F' },
    controls: [
      {"prop":"clip","type":"toggle","label":"Clip bottom"},
      {"prop":"wordSize","type":"text","label":"Word size (CSS, blank for auto)"},
      { prop: 'word', type: 'text', label: 'Wordmark' },
      { prop: 'lift', type: 'range', label: 'Letter lift', min: 0, max: 0.5, step: 0.02 },
      ...sectionCommon,
    ],
    props: [
      ["wordSize","number | string","auto","Pixels or a CSS size. Omit to fit the width. A short word stops at a third of the width, so it does not fill the page."],
      ["clip","boolean","true","Allow the bottom edge to crop the letters."],
      ['word', 'string', "'Northwind'", 'The giant wordmark. Auto-fits by default.'],
      ['tagline', 'string', '—', 'Line under the small wordmark at the top.'],
      ['columns', '{ title, links: { label, href? }[] }[]', '3 columns', 'Link columns.'],
      ['note', 'string', '© year Northwind', 'Small print at the bottom.'],
      ['legal', '{ label, href? }[]', 'Privacy, Terms', 'Links beside the small print.'],
      ['lift', 'number', '0.22', 'How far letters rise near the cursor, in letter heights. 0 keeps them still.'],
      ...themeRowsWith('#FF5A1F'),
      common,
    ],
    preview: (v) => (
      <SectionDemo v={v}>
        <div className="flex min-h-full flex-col justify-end">
          <WordmarkFooter {...v} wordSize={v.wordSize || undefined} />
        </div>
      </SectionDemo>
    ),
    usage: (v, d) => `import WordmarkFooter from './WordmarkFooter';

<WordmarkFooter${changed(v, d)}
  columns={[
    { title: 'Product', links: [{ label: 'Pricing', href: '/pricing' }] },
    { title: 'Company', links: [{ label: 'About', href: '/about' }] },
  ]}
/>`,
  },
  'liquid-gradient': {
    fullBleed: true,
    defaults: { color1: '#FF5A1F', color2: '#B3360B', color3: '#FFC400', background: '#0B0B0C', speed: 1, grain: 0.08, interactive: true },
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
      ['colors', 'string[]', 'follows --cg-accent', 'Three hex colours that flow together. They win over the page palette.'],
      ['background', 'string', 'follows --cg-bg', 'Base colour under the light.'],
      ['speed', 'number', '1', 'Flow speed multiplier.'],
      ['grain', 'number', '0.08', 'Film grain amount (0–0.25).'],
      ['interactive', 'boolean', 'true', 'Drift gently toward the cursor.'],
      kids(), common,
    ],
    preview: (v) => (
      <LiquidGradient colors={v.color1 && [v.color1, v.color2, v.color3]} background={v.background} speed={v.speed} grain={v.grain} interactive={v.interactive}>{null}</LiquidGradient>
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
    defaults: { count: 90, color: '#FF5A1F', linkDistance: 120, speed: 0.4, mouseRadius: 140 },
    controls: [
      { prop: 'color', type: 'color', label: 'Colour' },
      { prop: 'count', type: 'range', label: 'Particles', min: 20, max: 220, step: 10 },
      { prop: 'linkDistance', type: 'range', label: 'Link distance', min: 40, max: 220, step: 10 },
      { prop: 'speed', type: 'range', label: 'Speed', min: 0, max: 2, step: 0.1 },
      { prop: 'mouseRadius', type: 'range', label: 'Cursor radius', min: 0, max: 300, step: 10 },
    ],
    props: [
      ['count', 'number', '90', 'Number of particles.'],
      ['color', 'string', 'follows --cg-accent', 'Particle and line colour.'],
      ['linkDistance', 'number', '120', 'Max px between linked particles.'],
      ['speed', 'number', '0.4', 'Drift speed.'],
      ['mouseRadius', 'number', '140', 'Cursor push radius in px. 0 turns it off.'],
      kids(), common,
    ],
    preview: (v) => (
      <ParticleField key={v.count} {...v}>{null}</ParticleField>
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
    defaults: { cellSize: 48, beamCount: 8, color: '#FF5A1F', speed: 1 },
    controls: [
      { prop: 'color', type: 'color', label: 'Beam colour' },
      { prop: 'cellSize', type: 'range', label: 'Cell size', min: 24, max: 96, step: 4 },
      { prop: 'beamCount', type: 'range', label: 'Beams', min: 2, max: 24, step: 1 },
      { prop: 'speed', type: 'range', label: 'Speed', min: 0.25, max: 3, step: 0.25 },
    ],
    props: [
      ['cellSize', 'number', '48', 'Grid cell size in px.'],
      ['beamCount', 'number', '8', 'How many beams are running.'],
      ['color', 'string', 'follows --cg-accent', 'Beam colour.'],
      ['lineColor', 'string', 'follows --cg-border', 'Grid line colour.'],
      ['speed', 'number', '1', 'Speed multiplier.'],
      kids(), common,
    ],
    preview: (v) => (
      <GridBeams {...v}>{null}</GridBeams>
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
    defaults: { color1: '#FF5A1F', color2: '#B3360B', color3: '#FFC400', speed: 1, blur: 66, opacity: 0.9 },
    controls: [
      { prop: 'color1', type: 'color', label: 'Colour 1' },
      { prop: 'color2', type: 'color', label: 'Colour 2' },
      { prop: 'color3', type: 'color', label: 'Colour 3' },
      { prop: 'speed', type: 'range', label: 'Speed', min: 0.25, max: 4, step: 0.25 },
      { prop: 'blur', type: 'range', label: 'Blur (px)', min: 20, max: 160, step: 5 },
      { prop: 'opacity', type: 'range', label: 'Opacity', min: 0.1, max: 1, step: 0.05 },
    ],
    props: [
      ['colors', 'string[]', 'follows --cg-accent', 'Up to three colours. They win over the page palette.'],
      ['speed', 'number', '1', 'Drift speed multiplier.'],
      ['blur', 'number', '80', 'Blur radius in px.'],
      ['opacity', 'number', "0.4", 'Strength of the light.'],
      kids(), common,
    ],
    preview: (v) => (
      <Aurora colors={v.color1 && [v.color1, v.color2, v.color3]} speed={v.speed} blur={v.blur} opacity={v.opacity}>{null}</Aurora>
    ),
    usage: (v) => `import Aurora from './Aurora';

<section style={{ height: 600, background: '#0B0B0C' }}>
  <Aurora colors={['${v.color1}', '${v.color2}', '${v.color3}']} speed={${v.speed}} blur={${v.blur}} opacity={${v.opacity}}>
    <h1>Your hero</h1>
  </Aurora>
</section>`,
  },
  'dot-matrix': {
    fullBleed: true,
    defaults: { color: '#FF5A1F', gap: 15, dotSize: 2.5, radius: 150, speed: 1, wave: true },
    controls: [
      { prop: 'color', type: 'color', label: 'Dot colour' },
      { prop: 'gap', type: 'range', label: 'Gap (px)', min: 10, max: 48, step: 1 },
      { prop: 'dotSize', type: 'range', label: 'Dot size (px)', min: 0.6, max: 4, step: 0.1 },
      { prop: 'radius', type: 'range', label: 'Cursor reach (px)', min: 0, max: 320, step: 10 },
      { prop: 'speed', type: 'range', label: 'Wave speed', min: 0.1, max: 3, step: 0.1 },
      { prop: 'wave', type: 'toggle', label: 'Wave' },
    ],
    props: [
      ['color', 'string', 'follows --cg-accent', 'Dot colour. Without a page accent it follows your text colour, so it works in light and dark mode.'],
      ['gap', 'number', '22', 'Space between dots in px.'],
      ['dotSize', 'number', '1.4', 'Resting dot radius in px.'],
      ['radius', 'number', '150', 'Cursor reach in px. 0 turns it off.'],
      ['wave', 'boolean', 'true', 'A slow ripple breathing out from the centre.'],
      ['speed', 'number', '1', 'Wave speed multiplier.'],
      kids(), common,
    ],
    preview: (v) => (
      <DotMatrix {...v} className="bg-[#0b0b0c]">{null}</DotMatrix>
    ),
    usage: (v) => `import DotMatrix from './DotMatrix';

<section style={{ height: 600, background: '#0B0B0C' }}>
  <DotMatrix${changed(v, {}, [], '    ')}>
    <h1>Your hero</h1>
  </DotMatrix>
</section>`,
  },
  'wave-lines': {
    fullBleed: true,
    defaults: { color: '#FF5A1F', lines: 56, amplitude: 34, speed: 1, lineWidth: 1.8, radius: 160 },
    controls: [
      { prop: 'color', type: 'color', label: 'Line colour' },
      { prop: 'lines', type: 'range', label: 'Lines', min: 6, max: 60, step: 1 },
      { prop: 'amplitude', type: 'range', label: 'Swell (px)', min: 0, max: 60, step: 1 },
      { prop: 'speed', type: 'range', label: 'Speed', min: 0, max: 3, step: 0.1 },
      { prop: 'lineWidth', type: 'range', label: 'Line width', min: 0.5, max: 3, step: 0.25 },
      { prop: 'radius', type: 'range', label: 'Cursor reach (px)', min: 0, max: 320, step: 10 },
    ],
    props: [
      ['color', 'string', 'follows --cg-accent', 'Line colour. Without a page accent it follows your text colour, so it works in light and dark mode.'],
      ['lines', 'number', '22', 'Number of lines.'],
      ['amplitude', 'number', '18', 'Height of the swell in px.'],
      ['speed', 'number', '1', 'Speed multiplier.'],
      ['lineWidth', 'number', '1', 'Stroke width in px.'],
      ['radius', 'number', '160', 'Cursor reach in px. 0 turns it off.'],
      kids(), common,
    ],
    preview: (v) => <WaveLines {...v} className="bg-[#0b0b0c]">{null}</WaveLines>,
    usage: (v) => `import WaveLines from './WaveLines';

<section style={{ height: 600, background: '#0B0B0C' }}>
  <WaveLines${changed(v, {}, [], '    ')}>
    <h1>Your hero</h1>
  </WaveLines>
</section>`,
  },
  'split-text': {
    defaults: { text: 'Piece by piece.', splitBy: 'chars', delay: 35, duration: 700, from: 'bottom' },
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
    fullBleed: true,
    preview: (v) => (
      <div className="demo-space demo-split">
        <SplitText key={JSON.stringify(v)} {...v} as="h2" className="px-6 text-center text-4xl font-semibold tracking-tight sm:text-6xl" />
      </div>
    ),
    usage: (v, d) => `import SplitText from './SplitText';

<SplitText
  as="h1"
  text="${v.text}"${changed(v, d, ['text'])}
  className="hero-title"
/>`,
  },
  'shiny-text': {
    defaults: { text: 'Silver lining', speed: 3, baseColor: '#8A8A93', shineColor: '#FFFFFF', disabled: false },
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
      ['baseColor', 'string', 'follows --cg-fg', 'Resting text colour.'],
      ['shineColor', 'string', 'follows --cg-accent', 'Colour of the light sweep.'],
      ['disabled', 'boolean', 'false', 'Pause the animation.'],
      common,
    ],
    fullBleed: true,
    preview: (v) => (
      <div className="demo-space demo-shine">
        <div className="text-center">
          <ShinyText {...v} />
        </div>
      </div>
    ),
    usage: (v, d) => `import ShinyText from './ShinyText';

<ShinyText
  text="${v.text}"${changed(v, d, ['text'])}
/>`,
  },
  'scramble-text': {
    defaults: { text: 'DECODE', trigger: 'both', speed: 30, scramble: 6 },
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
    fullBleed: true,
    preview: (v) => <div className="demo-space demo-scramble"><ScrambleText key={v.text} {...v} as="h2" /></div>,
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
      ['paused', 'boolean', 'false', 'Stops the motion. Connect it to a pause button of your own.'],
      ['words', 'string[]', "['websites','products','brands']", 'Words to cycle through.'],
      ['interval', 'number', '2200', 'Milliseconds each word stays.'],
      ['stagger', 'number', '30', 'Milliseconds between letters.'],
      common,
    ],
    fullBleed: true,
    preview: (v) => (
      <div className="demo-space demo-rotate">
        <h2 className="px-6 text-center text-4xl font-semibold tracking-tight sm:text-6xl">
          We build{' '}
          <RotatingText
            words={String(v.words).split(',').map((w: string) => w.trim()).filter(Boolean)}
            interval={v.interval}
            stagger={v.stagger}
            className="text-[#ff5a1f]"
          />
        </h2>
      </div>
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
  'number-ticker': {
    defaults: { value: 138000, decimals: 0, prefix: '', suffix: '+', separator: ',', duration: 1600, stagger: 70 },
    controls: [
      { prop: 'value', type: 'range', label: 'Value', min: 0, max: 999999, step: 1111 },
      { prop: 'decimals', type: 'range', label: 'Decimals', min: 0, max: 2, step: 1 },
      { prop: 'prefix', type: 'text', label: 'Prefix' },
      { prop: 'suffix', type: 'text', label: 'Suffix' },
      { prop: 'duration', type: 'range', label: 'Roll (ms)', min: 300, max: 4000, step: 100 },
      { prop: 'stagger', type: 'range', label: 'Stagger (ms)', min: 0, max: 300, step: 10 },
    ],
    props: [
      ['value', 'number', '12480', 'The number to show. Change it and the reels roll again.'],
      ['decimals', 'number', '0', 'Digits after the decimal point.'],
      ['prefix', 'string', "''", "Shown before the number, e.g. '$'."],
      ['suffix', 'string', "''", "Shown after the number, e.g. '+' or '%'."],
      ['separator', 'string', "','", 'Thousands separator.'],
      ['duration', 'number', '1600', 'Milliseconds each reel rolls.'],
      ['stagger', 'number', '70', 'Milliseconds between reels, from the right.'],
      common,
    ],
    fullBleed: true,
    preview: (v) => (
      <div className="demo-space demo-count">
        <div className="flex flex-col items-center gap-4 text-center">
          <NumberTicker {...v} className="text-6xl font-semibold tracking-tight sm:text-8xl" />
          <p className="font-mono text-xs  text-white/75">Developers follow @codergallery</p>
        </div>
      </div>
    ),
    usage: (v) => `import NumberTicker from './NumberTicker';

<NumberTicker
  value={${v.value}}${changed(v, {}, ['value'])}
/>`,
  },
  typewriter: {
    defaults: { phrases: 'feels alive., ships today., looks hand-made.', typeSpeed: 70, deleteSpeed: 35, pause: 1600, caret: 'bar' },
    controls: [
      { prop: 'phrases', type: 'text', label: 'Phrases (comma separated)' },
      { prop: 'caret', type: 'select', label: 'Caret', options: ['bar', 'block', 'underscore'] },
      { prop: 'typeSpeed', type: 'range', label: 'Type (ms/letter)', min: 20, max: 200, step: 5 },
      { prop: 'deleteSpeed', type: 'range', label: 'Delete (ms/letter)', min: 10, max: 150, step: 5 },
      { prop: 'pause', type: 'range', label: 'Hold (ms)', min: 300, max: 5000, step: 100 },
    ],
    props: [
      ['paused', 'boolean', 'false', 'Stops the motion. Connect it to a pause button of your own.'],
      ['phrases', 'string[]', "['Hello, world.', …]", 'Phrases to type, in order.'],
      ['typeSpeed', 'number', '70', 'Milliseconds per letter while typing (with a little human jitter).'],
      ['deleteSpeed', 'number', '35', 'Milliseconds per letter while deleting.'],
      ['pause', 'number', '1600', 'Milliseconds a finished phrase stays.'],
      ['loop', 'boolean', 'true', 'Start again after the last phrase.'],
      ['caret', "'bar' | 'block' | 'underscore'", "'bar'", 'Caret style. It blinks only while waiting.'],
      ['as', 'string', "'span'", 'HTML tag to render.'],
      common,
    ],
    fullBleed: true,
    preview: (v) => (
      <div className="demo-space demo-type">
        <h2 className="px-6 text-center text-4xl font-semibold tracking-tight sm:text-6xl">
          Code that{' '}
          <Typewriter
            phrases={String(v.phrases).split(',').map((w: string) => w.trim()).filter(Boolean)}
            typeSpeed={v.typeSpeed}
            deleteSpeed={v.deleteSpeed}
            pause={v.pause}
            caret={v.caret}
            className="text-[#ff5a1f]"
          />
        </h2>
      </div>
    ),
    usage: (v, d) => `import Typewriter from './Typewriter';

<h1>
  Code that{' '}
  <Typewriter
    phrases={${JSON.stringify(String(v.phrases).split(',').map((w: string) => w.trim()).filter(Boolean))}}${changed(v, d, ['phrases'], '    ')}
  />
</h1>`,
  },
  card: {
    defaults: { variant: 'default' },
    controls: [{ prop: 'variant', type: 'select', label: 'Variant', options: ['default', 'plain', 'bare'] }],
    props: [
      kids('CardHeader, CardContent, CardSection and CardFooter.'),
      ['variant', "'default' | 'plain' | 'bare'", "'default'", 'plain drops the surface (fill, border, corner, shadow) and keeps the padding and gap, for a card inside a frame of its own. bare drops the padding too.'],
      ['as', 'ElementType', "'div'", "Render as a different element, e.g. 'article' or 'li'."],
      common,
    ],
    preview: (v) => (
      <Card variant={v.variant} className="w-[min(340px,88vw)]">
        <CardHeader>
          <CardTitle>
            <CardLink href="#">Kino Team</CardLink>
          </CardTitle>
          <CardDescription>Billed yearly, renews on 12 January</CardDescription>
          <CardAction>
            <span style={{ fontSize: 11, fontWeight: 600, padding: '3px 8px', borderRadius: 999, background: 'var(--card-accent)', color: '#111' }}>Active</span>
          </CardAction>
        </CardHeader>
        <CardContent>8 of 10 seats used</CardContent>
        <CardSection className="border-t border-[color:var(--card-border)]">
          <div style={{ padding: '10px 22px', fontSize: 13, opacity: 0.7 }}>4 of 10 seats taken</div>
        </CardSection>
        <CardFooter>
          <span style={{ fontSize: 13, opacity: 0.7 }}>$480 a year</span>
        </CardFooter>
      </Card>
    ),
    usage: (v) => `import Card, {
  CardHeader, CardTitle, CardDescription, CardAction, CardContent, CardSection, CardFooter, CardLink,
} from './Card';

<Card variant="${v.variant}">
  <CardHeader>
    <CardTitle><CardLink href="/team">Kino Team</CardLink></CardTitle>
    <CardDescription>Billed yearly, renews on 12 January</CardDescription>
    <CardAction><span className="badge">Active</span></CardAction>
  </CardHeader>
  <CardContent>8 of 10 seats used</CardContent>
  <CardSection>4 of 10 seats taken</CardSection>
  <CardFooter>$480 a year</CardFooter>
</Card>`,
  },
  'color-picker': {
    defaults: { defaultValue: '#FF5A1F', defaultFormat: 'hex', showEyeDropper: true, showFormat: true, disabled: false },
    controls: [
      { prop: 'defaultFormat', type: 'select', label: 'Format', options: ['hex', 'rgb', 'hsl', 'oklch'] },
      { prop: 'showEyeDropper', type: 'toggle', label: 'Eyedropper' },
      { prop: 'showFormat', type: 'toggle', label: 'Format switcher' },
      { prop: 'disabled', type: 'toggle', label: 'Disabled' },
    ],
    props: [
      ['value', 'string', '—', 'The colour, in any CSS format. Omit to let it hold its own state.'],
      ['defaultValue', 'string', "'#FF5A1F'", 'Starting colour, when it holds its own state.'],
      ['onChange', '(value: string) => void', '—', 'Called on every change, each step of a drag included, with the colour written in `format`.'],
      ['format', "'hex' | 'rgb' | 'hsl' | 'oklch'", '—', 'How the value is written. Omit to let the format switcher hold it.'],
      ['defaultFormat', "'hex' | 'rgb' | 'hsl' | 'oklch'", "'hex'", 'Starting format.'],
      ['presets', 'string[]', '7 swatches', 'Preset swatches before the picker.'],
      ['showFormat', 'boolean', 'true', 'Hide the format switcher.'],
      ['showEyeDropper', 'boolean', 'true', 'Hide the eyedropper (it only shows in browsers that support it).'],
      ['disabled', 'boolean', 'false', 'Disable every control.'],
      common,
    ],
    preview: (v) => (
      <ColorPicker
        defaultValue={v.defaultValue}
        defaultFormat={v.defaultFormat}
        showEyeDropper={v.showEyeDropper}
        showFormat={v.showFormat}
        disabled={v.disabled}
      />
    ),
    usage: (v, d) => `import ColorPicker from './ColorPicker';

<ColorPicker
  defaultValue="${v.defaultValue}"
  defaultFormat="${v.defaultFormat}"${changed(v, d, ['defaultValue', 'defaultFormat'])}
/>`,
  },
  'spotlight-card': {
    defaults: { spotlightColor: '#FF5A1F', size: 380 },
    controls: [
      { prop: 'spotlightColor', type: 'color', label: 'Spotlight colour' },
      { prop: 'size', type: 'range', label: 'Glow size (px)', min: 150, max: 800, step: 10 },
    ],
    props: [
      kids('Card content.'),
      ['spotlightColor', 'string', '--cg-accent at 22%', 'Any CSS colour. Use some transparency for a softer glow.'],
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
    fullBleed: true,
    preview: (v) => (
      <div className="demo-space demo-tilt">
        <TiltCard {...v}>
          <div className="demo-pass">
            <span className="tilt-pop">Studio Pass</span>
            <div className="tilt-pop">Forma®</div>
            <span>Member 042</span>
          </div>
        </TiltCard>
      </div>
    ),
    usage: (v, d) => `import TiltCard from './TiltCard';

<TiltCard${changed(v, d)}>
  <div style={{
    width: 320, aspectRatio: '1.57', borderRadius: 18, padding: 24,
    color: '#242339', display: 'grid', alignContent: 'space-between',
    background: 'repeating-radial-gradient(ellipse at 90% -20%,transparent 0 9px,#ffffff66 10px 11px),linear-gradient(127deg,#eedfff,#ffa7cb 36%,#ccf3ff 65%,#c69bf4)',
  }}>
    <span className="tilt-pop">Studio Pass</span>
    <strong className="tilt-pop" style={{ fontSize: 44 }}>Forma®</strong>
    <span style={{ textAlign: 'right' }}>Member 042</span>
  </div>
</TiltCard>`,
  },
  'border-beam': {
    defaults: { color1: '#FF5A1F', color2: '#FFC400', duration: 4, borderWidth: 1.5, radius: 20 },
    controls: [
      { prop: 'color1', type: 'color', label: 'Colour 1' },
      { prop: 'color2', type: 'color', label: 'Colour 2' },
      { prop: 'duration', type: 'range', label: 'Seconds per lap', min: 1, max: 12, step: 0.5 },
      { prop: 'borderWidth', type: 'range', label: 'Border (px)', min: 1, max: 4, step: 0.5 },
      { prop: 'radius', type: 'range', label: 'Radius (px)', min: 0, max: 40, step: 2 },
    ],
    props: [
      ['paused', 'boolean', 'false', 'Stops the beam.'],
      kids('Card content.'),
      ['colors', 'string[]', 'follows --cg-accent', 'One or two beam colours. They win over the page palette.'],
      ['theme', "'dark' | 'light'", "'dark'", 'Colours of the card. The page palette wins when it is set.'],
      ['duration', 'number', '4', 'Seconds per lap.'],
      ['borderWidth', 'number', '1.5', 'Border width in px.'],
      ['radius', 'number', "16", 'Corner radius in px.'],
      common,
    ],
    preview: (v) => (
      <BorderBeam colors={v.color1 && [v.color1, v.color2]} duration={v.duration} borderWidth={v.borderWidth} radius={v.radius}>
        <div className="w-[min(360px,84vw)] p-7">
          <div className="font-mono text-xs  text-white/50">Pro plan</div>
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
    fullBleed: true,
    preview: (v) => <div className="demo-space demo-dock"><Dock items={dockItems as never[]} {...v} /></div>,
    usage: (v, d) => `import Dock from './Dock';

const items = [
  { icon: <HomeIcon />, label: 'Home', href: '/' },
  { icon: <SearchIcon />, label: 'Search', onClick: openSearch },
];

<Dock items={items}${changed(v, d, [], ' ').replace(/\n /g, ' ')} />`,
  },
  'card-stack': {
    defaults: { offset: 5, scaleStep: 0.025, rotate: 9, visible: 3, threshold: 90 },
    controls: [
      { prop: 'offset', type: 'range', label: 'Offset (px)', min: 0, max: 40, step: 1 },
      { prop: 'scaleStep', type: 'range', label: 'Shrink per card', min: 0, max: 0.15, step: 0.01 },
      { prop: 'rotate', type: 'range', label: 'Fan (deg)', min: 0, max: 10, step: 0.5 },
      { prop: 'visible', type: 'range', label: 'Cards behind', min: 1, max: 4, step: 1 },
      { prop: 'threshold', type: 'range', label: 'Throw at (px)', min: 30, max: 200, step: 10 },
    ],
    props: [
      kids('The cards. Each child is one card.'),
      ['offset', 'number', '14', 'Px each card sits below the one in front.'],
      ['scaleStep', 'number', '0.06', 'How much smaller each card behind gets.'],
      ['rotate', 'number', '2', 'Degrees the cards behind fan out.'],
      ['visible', 'number', '3', 'How many cards show in the stack.'],
      ['threshold', 'number', '90', 'Px of drag that throws the top card. A click or Enter throws it too.'],
      common,
    ],
    fullBleed: true,
    preview: (v) => (
      <div className="demo-space demo-prints">
        <CardStack {...v}>
          {['fuji', 'dunes', 'coast'].map((print) => (
            <img key={print} alt={print} draggable={false} src={`/prints/${print}.svg`} />
          ))}
        </CardStack>
      </div>
    ),
    usage: (v) => `import CardStack from './CardStack';

<CardStack${changed(v, {})}>
  {['fuji', 'dunes', 'coast'].map((print) => (
    <img key={print} alt={print} draggable={false}
      src={'https://codergallery.com/prints/' + print + '.svg'}
      style={{ width: 220, border: '9px solid white', borderRadius: 14 }} />
  ))}
</CardStack>`,
  },
  'expanding-panels': {
    defaults: { trigger: 'hover', height: 360, gap: 8, duration: 700 },
    controls: [
      { prop: 'trigger', type: 'select', label: 'Open on', options: ['hover', 'click'] },
      { prop: 'height', type: 'range', label: 'Height (px)', min: 220, max: 440, step: 10 },
      { prop: 'gap', type: 'range', label: 'Gap (px)', min: 0, max: 24, step: 1 },
      { prop: 'duration', type: 'range', label: 'Duration (ms)', min: 200, max: 1400, step: 50 },
    ],
    props: [
      ['items', '{ title, subtitle?, content?, color?, textColor?, image? }[]', '[]', 'The panels. Give each a flat colour or an image.'],
      ['defaultIndex', 'number', '0', 'Panel open at first.'],
      ['trigger', "'hover' | 'click'", "'hover'", 'What opens a panel. Focus always does.'],
      ['height', 'number', '380', 'Height in px.'],
      ['gap', 'number', '8', 'Space between panels in px.'],
      ['duration', 'number', '700', 'Milliseconds to open.'],
      common,
    ],
    preview: (v) => (
      <div className="w-[min(880px,92%)]">
        <ExpandingPanels items={panels as never[]} {...v} />
      </div>
    ),
    usage: (v, d) => `import ExpandingPanels from './ExpandingPanels';

const items = [
  { title: 'Backgrounds', subtitle: 'Canvas and CSS backdrops.', color: '#ECE8DF', textColor: '#121210' },
  { title: 'Text', subtitle: 'Headlines that move.', color: '#B3C7A6', textColor: '#121210' },
  { title: 'Cards', subtitle: 'Decks, tilts and panels.', color: '#D98E6E', textColor: '#121210' },
];

<ExpandingPanels items={items}${changed(v, d, [], ' ').replace(/\n /g, ' ')} />`,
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
    fullBleed: true,
    preview: (v) => (
      <div className="demo-space demo-magnet">
        <Magnet {...v}>
          <button className="rounded-[10px] bg-[#ff5a1f] px-8 py-5 font-semibold text-black shadow-[0_5px_0_#7d2508] active:translate-y-1 active:shadow-[0_1px_0_#7d2508]">Move closer ↗</button>
        </Magnet>
      </div>
    ),
    usage: (v, d) => `import Magnet from './Magnet';

<Magnet${changed(v, d)}>
  <button>Hover near me</button>
</Magnet>`,
  },
  'click-spark': {
    fullBleed: true,
    defaults: { sparkColor: '#FF5A1F', sparkSize: 12, sparkRadius: 22, sparkCount: 8, duration: 450 },
    controls: [
      { prop: 'sparkColor', type: 'color', label: 'Spark colour' },
      { prop: 'sparkCount', type: 'range', label: 'Sparks', min: 3, max: 20, step: 1 },
      { prop: 'sparkSize', type: 'range', label: 'Spark length', min: 4, max: 30, step: 1 },
      { prop: 'sparkRadius', type: 'range', label: 'Travel (px)', min: 8, max: 80, step: 2 },
      { prop: 'duration', type: 'range', label: 'Duration (ms)', min: 150, max: 1200, step: 50 },
    ],
    props: [
      kids('The area that sparks when clicked.'),
      ['sparkColor', 'string', 'follows --cg-accent', 'Spark colour.'],
      ['sparkSize', 'number', '12', 'Length of each spark line.'],
      ['sparkRadius', 'number', '22', 'How far sparks travel in px.'],
      ['sparkCount', 'number', '8', 'Sparks per click.'],
      ['duration', 'number', '450', 'Milliseconds per burst.'],
      common,
    ],
    preview: (v) => (
      <ClickSpark {...v}>
        <div className="flex h-full w-full cursor-crosshair items-center justify-center font-mono text-xs  text-white/40">Click anywhere</div>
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
      ['showPause', 'boolean', 'true', 'The pause button. If you turn it off, offer another way to stop the motion.'],
      kids('Items to repeat.'),
      ['speed', 'number', '60', 'Pixels per second at rest.'],
      ['velocityFactor', 'number', '4', 'How much page scrolling boosts it.'],
      ['direction', "'left' | 'right'", "'left'", 'Resting direction.'],
      ['pauseOnHover', 'boolean', 'true', 'Pause while hovered.'],
      ['gap', 'number', '40', 'Space between items in px.'],
      common,
    ],
    fullBleed: true,
    preview: (v) => (
      <div className="demo-space demo-speed">
        <div className="w-full">
          <VelocityMarquee {...v}>
            {techWords.map((w) => (
              <span key={w} className="inline-flex items-center gap-2.5 text-3xl font-semibold tracking-tight sm:text-5xl">
                <i className="h-2.5 w-2.5 rounded-full bg-gradient-to-r from-[#FF5A1F] to-[#FFC400]" />
                {w}
              </span>
            ))}
          </VelocityMarquee>
          <p className="sr-only">Scroll the page to speed it up</p>
        </div>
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
  'follow-cursor': {
    fullBleed: true,
    defaults: { color: '#FF5A1F', size: 34, smoothing: 0.18, hoverScale: 1.8, blend: false },
    controls: [
      { prop: 'color', type: 'color', label: 'Colour' },
      { prop: 'size', type: 'range', label: 'Ring size (px)', min: 16, max: 80, step: 2 },
      { prop: 'smoothing', type: 'range', label: 'Smoothing', min: 0.05, max: 1, step: 0.01 },
      { prop: 'hoverScale', type: 'range', label: 'Hover scale', min: 1, max: 3, step: 0.1 },
      { prop: 'blend', type: 'toggle', label: 'Invert (blend)' },
    ],
    props: [
      kids('The area that gets the custom cursor. Add data-cursor="View" to any element to show a label.'),
      ['color', 'string', 'follows --cg-accent', 'Ring and dot colour.'],
      ['labelColor', 'string', 'follows --cg-on-accent', 'Text colour inside the ring when it shows a label.'],
      ['size', 'number', '34', 'Ring diameter in px.'],
      ['dotSize', 'number', '6', 'Dot diameter in px.'],
      ['smoothing', 'number', '0.18', '0–1. Lower trails further behind.'],
      ['hoverScale', 'number', '1.8', 'Ring scale over links and buttons.'],
      ['blend', 'boolean', 'false', 'Invert what is under the cursor (mix-blend-mode: difference).'],
      ['hideCursor', 'boolean', 'true', 'Hide the normal cursor inside the area. Touch screens are left alone.'],
      common,
    ],
    preview: (v) => (
      <FollowCursor {...v} className="h-full w-full">
        <div className="flex h-full w-full flex-col items-center justify-center gap-8 px-6 text-center">
          <h2 className="text-4xl font-semibold tracking-tight sm:text-6xl">Move your mouse.</h2>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button className="rounded-full border border-white/20 px-6 py-3 text-sm font-medium">Hover a button</button>
            <div data-cursor="View" className="rounded-[14px] px-7 py-5 text-sm font-medium text-[#121210]" style={{ background: SAGE }}>
              Hover this card
            </div>
          </div>
        </div>
      </FollowCursor>
    ),
    usage: (v, d) => `import FollowCursor from './FollowCursor';

<FollowCursor${changed(v, d)}>
  <YourPage />
  <a href="/work" data-cursor="View">Our work</a>
</FollowCursor>`,
  },
  'stack-scroll': {
    fullBleed: true,
    defaults: { top: 32, offset: 14, gap: 80, scaleStep: 0.05, dim: 0.12 },
    controls: [
      { prop: 'top', type: 'range', label: 'Pin at (px)', min: 0, max: 120, step: 4 },
      { prop: 'offset', type: 'range', label: 'Peek (px)', min: 0, max: 40, step: 1 },
      { prop: 'gap', type: 'range', label: 'Scroll gap (px)', min: 20, max: 300, step: 10 },
      { prop: 'scaleStep', type: 'range', label: 'Shrink per card', min: 0, max: 0.12, step: 0.01 },
      { prop: 'dim', type: 'range', label: 'Dim per card', min: 0, max: 0.4, step: 0.02 },
    ],
    props: [
      kids('The cards. Each child is one card.'),
      ['top', 'number', '80', 'Px from the top where the first card pins.'],
      ['offset', 'number', '14', 'Px each next card pins lower, so the edges peek out.'],
      ['gap', 'number', '120', 'Px of scrolling between cards.'],
      ['scaleStep', 'number', '0.05', 'How much a card shrinks for each card on top of it.'],
      ['dim', 'number', '0.12', 'How much a card darkens for each card on top of it.'],
      ['scrollContainer', 'RefObject', 'window', 'Optional scrolling element.'],
      common,
    ],
    preview: (v) => <StackScrollDemo {...v} />,
    usage: (v, d) => `import StackScroll from './StackScroll';

<StackScroll${changed(v, d)}>
  <article className="card">One</article>
  <article className="card">Two</article>
  <article className="card">Three</article>
</StackScroll>`,
  },
  'contour-map': {
    fullBleed: true,
    defaults: { color: '#FF5A1F', levels: 14, detail: 12, speed: 1, lineWidth: 1, radius: 180, indexEvery: 5 },
    controls: [
      { prop: 'color', type: 'color', label: 'Line colour' },
      { prop: 'levels', type: 'range', label: 'Lines', min: 4, max: 30, step: 1 },
      { prop: 'detail', type: 'range', label: 'Detail (px, lower is finer)', min: 6, max: 24, step: 1 },
      { prop: 'speed', type: 'range', label: 'Speed', min: 0, max: 4, step: 0.1 },
      { prop: 'lineWidth', type: 'range', label: 'Line width', min: 0.5, max: 3, step: 0.25 },
      { prop: 'radius', type: 'range', label: 'Hill size (px)', min: 0, max: 400, step: 10 },
      { prop: 'indexEvery', type: 'range', label: 'Bold every Nth line', min: 0, max: 8, step: 1 },
    ],
    props: [
      ['color', 'string', 'follows --cg-accent', 'Line colour. Without a page accent it follows your text colour, so it works in light and dark mode.'],
      ['levels', 'number', '14', 'How many contour lines.'],
      ['detail', 'number', '12', 'Px between samples. Lower is smoother but costs more.'],
      ['speed', 'number', '1', 'How fast the land shifts. 0 holds still.'],
      ['lineWidth', 'number', '1', 'Line width in px.'],
      ['radius', 'number', '180', 'Size of the hill the cursor raises, in px. 0 turns it off.'],
      ['indexEvery', 'number', '5', 'Every Nth line is drawn bolder, like the index lines on a map. 0 turns it off.'],
      kids(), common,
    ],
    preview: (v) => (
      <ContourMap {...v} className="bg-[#0b0b0c]">{null}</ContourMap>
    ),
    usage: (v) => `import ContourMap from './ContourMap';

<section style={{ height: 600, background: '#0B0B0C' }}>
  <ContourMap${changed(v, {}, [], '    ')}>
    <h1>Your hero</h1>
  </ContourMap>
</section>`,
  },
  'split-flap': {
    defaults: { words: ['TOKYO', 'PARIS', 'SEOUL'], interval: 3200, stepMs: 60, tileColor: '#1D1D21', textColor: '#F4F4F5' },
    controls: [
      { prop: 'interval', type: 'range', label: 'Hold (ms)', min: 800, max: 8000, step: 100 },
      { prop: 'stepMs', type: 'range', label: 'Ms per flip', min: 20, max: 160, step: 5 },
      { prop: 'tileColor', type: 'color', label: 'Tile colour' },
      { prop: 'textColor', type: 'color', label: 'Letter colour' },
    ],
    props: [
      ['paused', 'boolean', 'false', 'Stops the board from outside.'],
      ['showPause', 'boolean', 'true', 'The pause button. If you turn it off, offer another way to stop the motion.'],
      ['words', 'string[]', "['DEPARTING', 'ON TIME', 'BOARDING']", 'The words to show, in turn. Letters, digits and . , : ! ? - & / flip; anything else snaps.'],
      ['interval', 'number', '3200', 'Ms a word stays after its tiles land.'],
      ['stepMs', 'number', '60', 'Ms per flip of a tile.'],
      ['length', 'number', '0', 'Number of tiles. 0 fits the longest word.'],
      ['tileColor', 'string', 'follows --cg-card', 'Tile colour.'],
      ['textColor', 'string', 'follows --cg-fg', 'Letter colour.'],
      common,
    ],
    fullBleed: true,
    preview: (v) => <div className="demo-space demo-flap"><SplitFlap {...v} /></div>,
    usage: (v) => `import SplitFlap from './SplitFlap';

<div style={{ fontSize: 56 }}>
  <SplitFlap
    words={${JSON.stringify(v.words)}}${changed(v, {}, ['words'], '    ')}
  />
</div>`,
  },
  'elastic-letters': {
    defaults: { text: 'Elastic', radius: 125, strength: 54, stiffness: 0.12, damping: 0.8 },
    controls: [
      { prop: 'text', type: 'text', label: 'Text' },
      { prop: 'radius', type: 'range', label: 'Cursor reach (px)', min: 40, max: 300, step: 10 },
      { prop: 'strength', type: 'range', label: 'Push (px)', min: 4, max: 100, step: 2 },
      { prop: 'stiffness', type: 'range', label: 'Spring stiffness', min: 0.02, max: 0.4, step: 0.01 },
      { prop: 'damping', type: 'range', label: 'Damping', min: 0.5, max: 0.95, step: 0.01 },
    ],
    props: [
      ['text', 'string', "'Push the letters around'", 'The text.'],
      ['as', 'ElementType', "'h2'", 'The element to render.'],
      ['radius', 'number', '110', 'Cursor reach in px.'],
      ['strength', 'number', '36', 'How far letters get pushed, in px.'],
      ['stiffness', 'number', '0.12', '0–1. How hard each spring pulls its letter home.'],
      ['damping', 'number', '0.8', '0–1. Lower wobbles longer.'],
      common,
    ],
    fullBleed: true,
    preview: (v) => (
      <div className="demo-space demo-elastic">
        <ElasticLetters {...v} />
      </div>
    ),
    usage: (v) => `import ElasticLetters from './ElasticLetters';

<div style={{ background: '#0B0B0C', color: '#F4F4F5', padding: '4rem 1rem', textAlign: 'center' }}>
  <div style={{
    fontSize: 'clamp(2rem, 16vw, 6.5rem)', letterSpacing: '-.08em',
    fontWeight: 700, transform: 'skew(-9deg) rotate(-7deg)',
    textShadow: '0 .015em #d5fa57, 0 .032em #151b05, 0 .05em #d5fa57, 0 .068em #151b05',
  }}>
    <ElasticLetters as="div" text={${JSON.stringify(v.text)}}${changed(v, {}, ['text'], '      ')} />
  </div>
</div>`,
  },
  'tactile-keys': {
    defaults: { keys: [{ label: '⌘', code: 'Meta', aria: 'Command' }, 'K', { label: '↵', code: 'Enter', aria: 'Enter', color: '#ff5a1f', textColor: '#101011' }], size: 84, depth: 13, gap: 8, color: '#f4f4f5', textColor: '#222224', keyboard: true },
    controls: [
      { prop: 'size', type: 'range', label: 'Key size (px)', min: 36, max: 120, step: 2 },
      { prop: 'depth', type: 'range', label: 'Depth (px)', min: 2, max: 16, step: 1 },
      { prop: 'gap', type: 'range', label: 'Gap (px)', min: 2, max: 30, step: 1 },
      { prop: 'color', type: 'color', label: 'Key colour' },
      { prop: 'textColor', type: 'color', label: 'Label colour' },
      { prop: 'keyboard', type: 'toggle', label: 'Press along with my keyboard' },
    ],
    props: [
      ['keys', "(string | { label, code?, width?, aria?, color?, textColor? })[]", "['C', 'O', 'D', 'E']", 'The keys. A string is its own label; code matches KeyboardEvent.code or key; width is in key units.'],
      ['size', 'number', '64', 'Size of a 1-unit key in px.'],
      ['depth', 'number', '7', 'Height of the side wall in px.'],
      ['gap', 'number', '10', 'Space between keys in px.'],
      ['color', 'string', 'follows --cg-card', 'Key colour.'],
      ['textColor', 'string', 'follows --cg-fg', 'Label colour.'],
      ['sideColor', 'string', 'darker color', 'Side wall colour.'],
      ['keyboard', 'boolean', 'true', 'Press the matching key when it is typed on the keyboard.'],
      ['onPress', '(key: string) => void', '—', 'Called with the label or code of each key pressed.'],
      common,
    ],
    fullBleed: true,
    preview: (v) => <div className="demo-space demo-keys"><TactileKeys {...v} /></div>,
    usage: (v) => `import TactileKeys from './TactileKeys';

<TactileKeys
  keys={${JSON.stringify(v.keys)}}${changed(v, {}, ['keys'])}
  onPress={(key) => console.log(key)}
/>`,
  },
  terminal: {
    defaults: {
      lines: ['$ npm create vite@latest my-app', '# Scaffolding project in ./my-app', '$ cd my-app && npm install', 'added 214 packages in 6s', '$ npm run dev', '✓ ready in 312 ms', '# Local: http://localhost:5173/'],
      title: 'zsh',
      prompt: '$',
      typeSpeed: 42,
      lineDelay: 420,
      loop: true,
      accent: '#FF5A1F',
    },
    controls: [
      { prop: 'title', type: 'text', label: 'Window title' },
      { prop: 'prompt', type: 'text', label: 'Prompt' },
      { prop: 'typeSpeed', type: 'range', label: 'Ms per letter', min: 10, max: 150, step: 2 },
      { prop: 'lineDelay', type: 'range', label: 'Ms between lines', min: 80, max: 1500, step: 20 },
      { prop: 'accent', type: 'color', label: 'Accent', presets: mechanicalPalettes },
      { prop: 'loop', type: 'toggle', label: 'Loop' },
    ],
    props: [
      ['showPause', 'boolean', 'true', 'The pause button. If you turn it off, offer another way to stop the motion.'],
      ['lines', 'string[]', 'a Vite setup', 'The session. "$ " starts a command, "✓ " a success line, "# " a quiet note; anything else is output.'],
      ['title', 'string', "'zsh'", 'Window title.'],
      ['prompt', 'string', "'$'", 'Prompt shown before commands.'],
      ['typeSpeed', 'number', '42', 'Ms per letter while typing.'],
      ['lineDelay', 'number', '420', 'Ms between lines.'],
      ['loop', 'boolean', 'true', 'Start over after the last line.'],
      ['accent', 'string', "'#FF5A1F'", 'Prompt and success colour.'],
      common,
    ],
    fullBleed: true,
    preview: (v) => (
      <div className="demo-space demo-terminal">
        <div className="w-full px-6">
          <Terminal {...v} className="mx-auto" />
        </div>
      </div>
    ),
    usage: (v, d) => `import Terminal from './Terminal';

<Terminal
  lines={[
${v.lines.map((l: string) => `    ${JSON.stringify(l)},`).join('\n')}
  ]}${changed(v, d, ['lines'])}
/>`,
  },
  'tile-trail': {
    fullBleed: true,
    defaults: { color: '#FF5A1F', cellSize: 32, gap: 3, duration: 900, brush: 1, grid: true },
    controls: [
      { prop: 'color', type: 'color', label: 'Tile colour' },
      { prop: 'cellSize', type: 'range', label: 'Tile size (px)', min: 12, max: 80, step: 2 },
      { prop: 'gap', type: 'range', label: 'Gap (px)', min: 0, max: 12, step: 1 },
      { prop: 'duration', type: 'range', label: 'Fade (ms)', min: 200, max: 3000, step: 50 },
      { prop: 'brush', type: 'range', label: 'Brush (tiles)', min: 1, max: 4, step: 1 },
      { prop: 'grid', type: 'toggle', label: 'Grid lines' },
    ],
    props: [
      ['color', 'string', 'follows --cg-accent', 'Tile colour. Without a page accent it follows your text colour.'],
      ['cellSize', 'number', '32', 'Tile size in px.'],
      ['gap', 'number', '3', 'Px between lit tiles.'],
      ['duration', 'number', '900', 'Ms a tile takes to fade out.'],
      ['brush', 'number', '1', 'Tiles lit around the cursor. 1 is just the tile under it.'],
      ['grid', 'boolean', 'true', 'Draw faint grid lines.'],
      kids(), common,
    ],
    preview: (v) => (
      <TileTrail {...v}>
        <Big>Draw with your cursor.</Big>
      </TileTrail>
    ),
    usage: (v, d) => `import TileTrail from './TileTrail';

<section style={{ height: 600 }}>
  <TileTrail${changed(v, d, [], '    ')}>
    <h1>Your hero</h1>
  </TileTrail>
</section>`,
  },
  'zoom-reveal': {
    fullBleed: true,
    defaults: { left: 'Look', right: 'closer.', length: 2.5, startScale: 0.28, radius: 24 },
    controls: [
      { prop: 'left', type: 'text', label: 'Left word' },
      { prop: 'right', type: 'text', label: 'Right word' },
      { prop: 'length', type: 'range', label: 'Scroll length (screens)', min: 1.5, max: 5, step: 0.25 },
      { prop: 'startScale', type: 'range', label: 'Start size', min: 0.1, max: 0.7, step: 0.02 },
      { prop: 'radius', type: 'range', label: 'Start radius (px)', min: 0, max: 60, step: 2 },
    ],
    props: [
      kids('What the window reveals. It fills the screen at the end.'),
      ['left', 'string', "'Look'", 'Word to the left of the window.'],
      ['right', 'string', "'closer.'", 'Word to the right of the window.'],
      ['length', 'number', '2.5', 'Screens of scrolling the scene takes.'],
      ['startScale', 'number', '0.28', '0–1. Size of the window at the start.'],
      ['radius', 'number', "16", 'Corner radius at the start, in px.'],
      ['scrollContainer', 'RefObject', 'window', 'Optional scrolling element.'],
      common,
    ],
    preview: (v) => <ZoomRevealDemo {...v} />,
    usage: (v, d) => `import ZoomReveal from './ZoomReveal';

<ZoomReveal${changed(v, d)}>
  <img src="/hero.jpg" alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
</ZoomReveal>`,
  },
};

/* A page template imports its sections as './Name'. Installed with shadcn, every component gets its own
   folder (components/Name/Name.jsx), so the code people copy points one folder up: '../Name/Name'. */
const SECTION_IMPORT = /from '\.\/([A-Z]\w*)'/g;
const withUseClient = (code: string) => (/^['"]use client['"]/.test(code) ? code : `'use client';\n\n${code}`);
export const linkSections = (code: string) => code.replace(SECTION_IMPORT, "from '../$1/$1'");
const sectionFiles = (code: string) => [...code.matchAll(SECTION_IMPORT)].map((x) => x[1]);

const decorated = new Set(["poll-card","product-tour","code-diff","onboarding-checklist","moodboard-canvas","reading-progress-toc","product-configurator","horizontal-showcase","waitlist-hero","hover-preview-list","lens-reveal","light-rays","flow-field","mask-reveal-text","proximity-type","code-tabs","command-palette","dock","departure-board-hero","terminal-hero","glyph-hero","product-reveal-hero","orbit-hero","bento-features","contact-section","blog-grid","sign-in-panel","booking-widget","restaurant-menu","not-found-page","services-grid","video-hero","saas-template","agency-template","local-business-template","law-firm-template","dental-clinic-template","construction-template","portfolio-template","fitness-studio-template","beauty-salon-template"]);
/** These show their soft light unless decoration is none. Everything else starts without it. */
const softByDefault = new Set(['light-rays', 'flow-field', 'mask-reveal-text', 'proximity-type']);
/** The few interface pieces without an id prop: they have no single root to anchor. */
const noAnchor = new Set(["command-palette", "signal-map", "morphing-modal-cards", "modal", "kinetic-knot", "card", "scroll-highlight"]);
const anchored = new Set(['Sections', 'Cards & UI', 'Scroll & Cursor']);
const submitRow: PropRow = ['onSubmit', '(form, values) => void | Promise', '—', "Gets every form on the page: its name (such as 'booking' or 'newsletter') and its values. Throw to show an error. Without it the page says that nothing was sent."];
const anchorRow: PropRow = ['id', 'string', '—', 'Anchor for links such as #pricing.'];
export const allComponents: RegistryItem[] = meta.items.map((m) => {
  const base = m.category === 'Templates' ? { ...defs[m.slug], props: [...defs[m.slug].props, submitRow] } : defs[m.slug];
  const def = anchored.has(m.category) && !noAnchor.has(m.slug) ? { ...base, props: [...base.props, anchorRow] } : base;
  const palette: PropRow = ['CSS variables', 'CSS', 'local palette', 'Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor.'];
  if (!decorated.has(m.slug)) return { ...m, ...def, props: [...def.props, palette] };
  return {
    ...m, ...def,
    defaults: { ...def.defaults, decoration: 'none' },
    controls: def.controls.some((c) => c.prop === 'decoration')
      ? def.controls
      : [...def.controls, { prop: 'decoration', type: 'select', label: 'Gradients', options: ['default', 'none'] }],
    // Some components document it themselves, with what exactly goes away.
    props: def.props.some(([name]) => name === 'decoration')
      ? [...def.props, palette]
      : [...def.props, palette, ['decoration', "'default' | 'none'", softByDefault.has(m.slug) || m.category === 'Templates' ? "'default'" : "'none'", 'Decorative background gradients: default shows them, none hides them.']],
  };
});

// Discovery is curated. Direct routes and template dependencies need the full inventory.
const published = new Set(publishedSlugs);
const showAll = import.meta.env.DEV && import.meta.env.VITE_SHOW_ALL === '1';
export const registry = allComponents.filter(({ slug }) => showAll || published.has(slug));
export const categories = meta.categories.filter((name) => registry.some((item) => item.category === name));
export const isVisible = (slug: string) => registry.some((item) => item.slug === slug);

export const getItem = (slug: string) => allComponents.find((r) => r.slug === slug);

export const SITE_URL = 'https://codergallery.com';

/* Every component ships in four flavours. JS + CSS is the source the site runs; the others live in /flavors
   (TS + CSS and TS + Tailwind written by hand, JS + Tailwind generated from TS + Tailwind by scripts/gen-flavors.mjs). */
export type Lang = 'js' | 'ts';
export type Styling = 'css' | 'tw';
/** The look. Mechanical is the source; the others are made from it by src/ui-styles/apply.js. */
export const UI_STYLES = ['mechanical', 'glass', 'soft'] as const;
export type UiStyle = (typeof UI_STYLES)[number];
export interface Flavor {
  lang: Lang;
  styling: Styling;
  /** Left out means Mechanical. */
  ui?: UiStyle;
}
export const DEFAULT_FLAVOR: Flavor = { lang: 'js', styling: 'css' };
/** Suffix used in registry URLs: '' (JS + CSS), '-ts', '-tw', '-ts-tw', with '-glass' or '-soft' in front for another look. */
export const flavorSuffix = (f: Flavor) => `${f.ui && f.ui !== 'mechanical' ? `-${f.ui}` : ''}${f.lang === 'ts' ? '-ts' : ''}${f.styling === 'tw' ? '-tw' : ''}`;

/** Effects without a panel, a button or a drawn part of their own. There is nothing to restyle: they suit every style. */
const STYLE_FREE = new Set(['Aurora', 'CardStack', 'ClickSpark', 'ContourMap', 'DotMatrix', 'ElasticLetters', 'FollowCursor', 'KineticKnot', 'LiquidGradient', 'Magnet', 'ParticleField', 'RotatingText', 'ScrambleText', 'ScrollHighlight', 'SignalMap', 'SilkCurrent', 'SplitText', 'TileTrail', 'WaveLines', 'ZoomReveal']);
export const sameInEveryStyle = (item: RegistryItem) => STYLE_FREE.has(item.file);

/** True when the component has been made in this look. */
export const hasUiStyle = (item: RegistryItem, ui: UiStyle) => ui === 'mechanical' || `/src/ui-styles/${ui}/${item.file}.css` in looks;

/** The rules that turn the component on the page (always the JS + CSS source) into another look. */
export async function previewCss(item: RegistryItem, ui: UiStyle) {
  const [code, skin, own] = await Promise.all([
    raw[`/src/registry/components/${item.file}.jsx`](),
    looks[`/src/ui-styles/${ui}/parts.css`](),
    looks[`/src/ui-styles/${ui}/${item.file}.css`](),
  ]);
  const frames: string[] = [];
  const rules = styleCss(code, item.slug, skin, own).replace(/@keyframes [\w-]+ \{(?:[^{}]*\{[^{}]*\})*\s*\}/g, (k) => (frames.push(k), ''));
  // Only inside the preview: other components on the page keep their own look.
  return `${frames.join('\n')}\n[data-ui='${ui}'] {\n${rules}\n}`;
}

export async function filesFor(item: RegistryItem, f: Flavor = DEFAULT_FLAVOR) {
  const dir = f.lang === 'js' && f.styling === 'css' ? '/src/registry/components' : `/flavors/${f.lang}-${f.styling}`;
  const name = `${item.file}.${f.lang === 'ts' ? 'tsx' : 'jsx'}`;
  const css = `${item.file}.css`;
  const code = await raw[`${dir}/${name}`]();
  // Tailwind flavours have no stylesheet, unless the file still imports one (the SaaS template does).
  const needsCss = f.styling === 'css' || code.includes(`'./${css}'`);
  const styles = needsCss ? await raw[`/src/registry/components/${css}`]?.() : undefined;
  const uses = sectionFiles(code).map((file) => allComponents.find((r) => r.file === file)?.slug)
    .filter((slug): slug is string => Boolean(slug));
  // Next.js (App Router) needs 'use client' for anything with hooks; Vite and others ignore it. Matches scripts/build-registry.mjs.
  let look = (text: string) => text;
  if (f.ui && f.ui !== 'mechanical' && hasUiStyle(item, f.ui)) {
    const [skin, own] = await Promise.all([looks[`/src/ui-styles/${f.ui}/parts.css`](), looks[`/src/ui-styles/${f.ui}/${item.file}.css`]()]);
    look = (text) => applyStyle(text, code, item.slug, skin, own);
  }
  const files = [{ name, code: withUseClient(linkSections(look(code))) }];
  if (styles !== undefined) files.push({ name: css, code: look(styles) });
  return { files, uses };
}

export type ComponentSource = Awaited<ReturnType<typeof filesFor>>;

/** CoderGallery is in shadcn's registry directory, so the CLI finds @codergallery by itself. The same files are at /r/<name>.json. */
export const installCommand = (slug: string, f: Flavor = DEFAULT_FLAVOR) => `npx shadcn@latest add @codergallery/${slug}${flavorSuffix(f)}`;

export function aiPrompt(item: RegistryItem, { files: list, uses }: ComponentSource, f: Flavor = DEFAULT_FLAVOR, values = item.defaults) {
  const files = list.map((x) => `--- ${x.name} ---\n${x.code.trim()}`).join('\n\n');
  const where = list.length > 1 ? `these ${list.length} files exactly as written, next to each other` : 'this file exactly as written';
  if (uses.length) {
    const sections = uses.map((slug) => allComponents.find((r) => r.slug === slug)).filter((r): r is RegistryItem => Boolean(r));
    return `Add the "${item.name}" page from CoderGallery (${SITE_URL}/components/${item.slug}) to my project.

What it is: ${item.tagline}

1. It is built from ${sections.length} CoderGallery sections. Add each one first, in its own folder (for example src/components/${sections[0].file}/), so the '../Name/Name' imports work:

${sections.map((r) => `   ${installCommand(r.slug, f)}`).join('\n')}

   Or open each page (${sections.map((r) => `${SITE_URL}/components/${r.slug}`).join(', ')}) and copy its files.

2. Then create src/components/${item.file}/${list[0].name} exactly as written:

${files}

3. Use it like this:

${item.usage(values, item.defaults)}

Notes:
- Change the words in ${list[0].name} to fit my business; keep the section components as they are.
- ${f.lang === 'ts' ? 'It is written in TypeScript; keep the types.' : 'If my project uses TypeScript, ask for the TypeScript version instead of converting it.'}`;
  }
  const notes = [
    '- It has zero dependencies besides React, and it respects prefers-reduced-motion.',
    f.styling === 'tw' && !list.some((file) => file.name.endsWith('.css'))
      ? '- Use the Tailwind CSS version. Preserve all utility classes and any embedded styles.'
      : list.some((file) => file.name.endsWith('.css'))
        ? "- Keep the CSS file next to the component and don't change the CSS class names."
        : '- All styles are included in the component. No separate CSS file is needed.',
    f.lang === 'ts' ? '- It is written in TypeScript with typed props; keep the types.' : '- If my project uses TypeScript, ask for the TypeScript version instead of converting it.',
    "- Don't change the animation logic.",
  ].join('\n');
  return `Add the "${item.name}" React component from CoderGallery (${SITE_URL}/components/${item.slug}) to my project.

What it does: ${item.tagline}

1. Create ${where} (for example in src/components/${item.file}/):

${files}

2. Use it like this (adapt the content and props to my page):

${item.usage(values, item.defaults)}

Notes:
${notes}`;
}
