var e=`import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  type ReactElement,
  type RefObject,
} from 'react';
import './EventTemplate.css';

/**
 * EventTemplate — a whole site for a two-day conference, with sections made
 * only for it: divider tabs down the right edge of the page like a printed
 * programme (a row of tabs along the top on phones), a festival-poster
 * lineup hero where names are set by billing and the one you point at
 * shows its speaker, talk and slot in a fixed badge, a live countdown and
 * an early-bird bar, speakers with a topic filter and bios, the agenda as a
 * rooms-by-time board with a time slider that shows what is on in every
 * room, ticket tiers with quantities, a team discount and a receipt, a
 * drawn venue plan you can pick rooms on, sponsors by tier with packages,
 * a question index and a save-the-date ticket stub with Add to calendar.
 * Change the words, speakers, sessions and prices right here. Light or dark
 * theme, one accent colour. Zero dependencies.
 *
 * Photos: Unsplash (free under the Unsplash License, no credit needed),
 * loaded from Unsplash's CDN. Replace the ids in SPEAKERS with your own.
 * Fonts: Anybody, Instrument Sans and Martian Mono from Google Fonts (set
 * fonts={false} to load your own).
 */
export interface EventTemplateProps {
  /** Event name, used in the tabs, the hero, the copy and the ticket stub. */
  brand?: string;
  /** Contact address. Without it a sample address is made from the brand. */
  email?: string;
  /** Colour theme for the whole page. */
  theme?: 'light' | 'dark';
  /** One accent colour for the Tickets tab, buttons and highlights. Text on it turns dark or light by itself. */
  accent?: string;
  /** Currency sign shown before every price. */
  currency?: string;
  /** Load Anybody, Instrument Sans and Martian Mono from Google Fonts. */
  fonts?: boolean;
  /** Optional scrolling element. Defaults to the window. */
  scrollContainer?: RefObject<HTMLElement | null>;
  /**
   * Called for every form on the page with the form's name and its values. Return a promise to wait for your server and
   * throw to show an error. Without it the page says that nothing was sent.
   */
  onSubmit?: (form: string, values: Record<string, string>) => void | Promise<void>;
  className?: string;
}

/* ── The event ───────────────────────────────────────── */
const EDITION = 'Seventh edition';
const CITY = 'Lisbon';
const VENUE = 'Armazém 7';
const STREET = 'Rua do Açúcar 7, Marvila';
const DAYS = [
  { key: 'd1', label: 'Thursday 13 May', short: 'Thu 13' },
  { key: 'd2', label: 'Friday 14 May', short: 'Fri 14' },
] as const;
/** Doors open and the last session ends, in UTC (Lisbon is UTC+1 in May). */
const STARTS_UTC = Date.UTC(2027, 4, 13, 7, 30);
const ENDS_UTC = Date.UTC(2027, 4, 14, 17, 30);
const SEATS = 400;
const SEATS_LEFT = 142;
const TEAM_SIZE = 5;
const TEAM_OFF = 0.15;

const TABS = [
  { id: 'ev-top', label: 'Lineup' },
  { id: 'ev-speakers', label: 'Speakers' },
  { id: 'ev-agenda', label: 'Agenda' },
  { id: 'ev-tickets', label: 'Tickets' },
  { id: 'ev-venue', label: 'Venue' },
  { id: 'ev-sponsors', label: 'Sponsors' },
  { id: 'ev-questions', label: 'Questions' },
  { id: 'ev-date', label: 'Save the date' },
];

type Topic = 'Interfaces' | 'Systems' | 'Type' | 'Tools';
const TOPICS: Topic[] = ['Interfaces', 'Systems', 'Type', 'Tools'];

interface Speaker {
  id: number;
  name: string;
  role: string;
  topic: Topic;
  /** 1 = headliner, 2 = main bill, 3 = also on the bill. */
  tier: 1 | 2 | 3;
  talk: string;
  bio: string;
  photo: string;
}

const SPEAKERS: Speaker[] = [
  {
    id: 1,
    name: 'Ines Calado',
    role: 'Design engineer, Vellum',
    topic: 'Interfaces',
    tier: 1,
    talk: 'Interfaces that admit they are loading',
    bio: 'Ines leads the interface team at Vellum and has spent ten years making slow things feel honest. The opening keynote is about skeletons, optimistic updates and when to just say "one moment".',
    photo: '1494790108377-be9c29b29330',
  },
  {
    id: 2,
    name: 'Tomás Rey',
    role: 'Type designer, Foundry Norte',
    topic: 'Type',
    tier: 1,
    talk: 'Variable fonts at small sizes',
    bio: 'Tomás draws text faces for screens and teaches type at the university in Porto. Expect live axis tweaking at 12 pixels and a few fonts that never shipped.',
    photo: '1507003211169-0a1dd7228f2d',
  },
  {
    id: 3,
    name: 'Amara Osei',
    role: 'Staff engineer, Lattice',
    topic: 'Systems',
    tier: 1,
    talk: 'A design system with no components',
    bio: 'Amara rebuilt Lattice’s design system around tokens, rules and lint checks instead of a widget library. Day two opens with what that bought them and what it cost.',
    photo: '1531123897727-8f129e1688ce',
  },
  {
    id: 4,
    name: 'Jonas Weil',
    role: 'Creative coder',
    topic: 'Interfaces',
    tier: 2,
    talk: 'Physics you can feel in a toggle',
    bio: 'Jonas makes small interactions feel physical without a physics engine. Springs, friction and the maths of a satisfying click, with every demo on the projector.',
    photo: '1500648767791-00dcc994a43e',
  },
  {
    id: 5,
    name: 'Mei Lindqvist',
    role: 'Accessibility lead, Harbor',
    topic: 'Systems',
    tier: 2,
    talk: 'Focus order is a layout problem',
    bio: 'Mei audits products for a living and runs Harbor’s accessibility guild. The talk shows how grid and flex choices decide where a keyboard goes next.',
    photo: '1544005313-94ddf0286df2',
  },
  {
    id: 6,
    name: 'Rafael Moura',
    role: 'Founder, Tidy Tools',
    topic: 'Tools',
    tier: 2,
    talk: 'Build the tool before the feature',
    bio: 'Rafael builds internal tools that teams actually open. A case for spending the first week of a project on the thing that makes the other weeks faster.',
    photo: '1506794778202-cad84cf45f1d',
  },
  {
    id: 7,
    name: 'Sasha Novak',
    role: 'Product designer, Fieldwork',
    topic: 'Interfaces',
    tier: 2,
    talk: 'Motion that respects people',
    bio: 'Sasha designs motion systems with reduced-motion in mind from the first sketch. How to keep meaning when the animation is switched off.',
    photo: '1534528741775-53994a69daeb',
  },
  {
    id: 8,
    name: 'Dev Raman',
    role: 'Engineer, Quarry',
    topic: 'Systems',
    tier: 3,
    talk: 'CSS layers in a ten-year-old codebase',
    bio: 'Dev untangled 40,000 lines of CSS without a rewrite. Cascade layers, a strangler pattern and a lot of patience.',
    photo: '1519085360753-af0119f7cbe7',
  },
  {
    id: 9,
    name: 'Lena Fischer',
    role: 'Lettering artist',
    topic: 'Type',
    tier: 3,
    talk: 'Hand-drawn type on the web',
    bio: 'Lena turns brush lettering into fonts and SVG that still read well on a phone. Process, tools and the mistakes worth making.',
    photo: '1438761681033-6461ffad8d80',
  },
  {
    id: 10,
    name: 'Kofi Mensah',
    role: 'Tools engineer, Parallax',
    topic: 'Tools',
    tier: 3,
    talk: 'Your linter is a design tool',
    bio: 'Kofi writes the lint rules that keep a 300-person product consistent. Rules as documentation, and when a rule should be a suggestion.',
    photo: '1472099645785-5658abf4ff4e',
  },
  {
    id: 11,
    name: 'Clara Duarte',
    role: 'Researcher, Tessera',
    topic: 'Interfaces',
    tier: 3,
    talk: 'The first three seconds',
    bio: 'Clara studies what people do before they read anything. Eye tracking, first clicks and what that means for the top of a page.',
    photo: '1517841905240-472988babdf9',
  },
  {
    id: 12,
    name: 'Hugo Laurent',
    role: 'Engineer, Pixelmill',
    topic: 'Tools',
    tier: 3,
    talk: 'Shipping a canvas editor to a million people',
    bio: 'Hugo works on Pixelmill’s editor, which runs on old laptops and new tablets alike. Rendering, undo and the bugs only real users find.',
    photo: '1539571696357-5a69c17a67c6',
  },
];

type Room = 'Main hall' | 'Studio' | 'Workshop room';
const ROOMS: Room[] = ['Main hall', 'Studio', 'Workshop room'];

interface Session {
  day: 'd1' | 'd2';
  /** One room, or null for everyone (doors, lunch, breaks). */
  room: Room | null;
  /** Minutes from midnight, Lisbon time. */
  start: number;
  end: number;
  title: string;
  kind: 'Keynote' | 'Talk' | 'Workshop' | 'Panel' | 'Break' | 'Social';
  speakers: number[];
}

const t = (h: number, m = 0) => h * 60 + m;

const SESSIONS: Session[] = [
  {
    day: 'd1',
    room: null,
    start: t(8, 30),
    end: t(9, 30),
    title: 'Doors, badges and coffee',
    kind: 'Break',
    speakers: [],
  },
  {
    day: 'd1',
    room: 'Main hall',
    start: t(9, 30),
    end: t(10, 15),
    title: 'Interfaces that admit they are loading',
    kind: 'Keynote',
    speakers: [1],
  },
  {
    day: 'd1',
    room: 'Main hall',
    start: t(10, 30),
    end: t(11, 10),
    title: 'Physics you can feel in a toggle',
    kind: 'Talk',
    speakers: [4],
  },
  {
    day: 'd1',
    room: 'Studio',
    start: t(10, 30),
    end: t(11, 10),
    title: 'CSS layers in a ten-year-old codebase',
    kind: 'Talk',
    speakers: [8],
  },
  {
    day: 'd1',
    room: 'Workshop room',
    start: t(10, 30),
    end: t(12, 10),
    title: 'Variable type, hands on',
    kind: 'Workshop',
    speakers: [2],
  },
  {
    day: 'd1',
    room: 'Main hall',
    start: t(11, 30),
    end: t(12, 10),
    title: 'Focus order is a layout problem',
    kind: 'Talk',
    speakers: [5],
  },
  {
    day: 'd1',
    room: 'Studio',
    start: t(11, 30),
    end: t(12, 10),
    title: 'Hand-drawn type on the web',
    kind: 'Talk',
    speakers: [9],
  },
  {
    day: 'd1',
    room: null,
    start: t(12, 15),
    end: t(13, 45),
    title: 'Lunch in the yard',
    kind: 'Break',
    speakers: [],
  },
  {
    day: 'd1',
    room: 'Main hall',
    start: t(14, 0),
    end: t(14, 40),
    title: 'Variable fonts at small sizes',
    kind: 'Talk',
    speakers: [2],
  },
  {
    day: 'd1',
    room: 'Studio',
    start: t(14, 0),
    end: t(14, 40),
    title: 'Your linter is a design tool',
    kind: 'Talk',
    speakers: [10],
  },
  {
    day: 'd1',
    room: 'Workshop room',
    start: t(14, 0),
    end: t(15, 40),
    title: 'Audit a focus order',
    kind: 'Workshop',
    speakers: [5],
  },
  {
    day: 'd1',
    room: 'Main hall',
    start: t(15, 0),
    end: t(15, 40),
    title: 'The first three seconds',
    kind: 'Talk',
    speakers: [11],
  },
  {
    day: 'd1',
    room: 'Studio',
    start: t(15, 0),
    end: t(15, 40),
    title: 'Lightning talks, eight minutes each',
    kind: 'Talk',
    speakers: [],
  },
  {
    day: 'd1',
    room: null,
    start: t(15, 40),
    end: t(16, 15),
    title: 'Break and pastéis',
    kind: 'Break',
    speakers: [],
  },
  {
    day: 'd1',
    room: 'Main hall',
    start: t(16, 15),
    end: t(17, 0),
    title: 'Open floor: what we would delete',
    kind: 'Panel',
    speakers: [1, 3, 6],
  },
  {
    day: 'd1',
    room: null,
    start: t(17, 15),
    end: t(18, 30),
    title: 'Social on the roof',
    kind: 'Social',
    speakers: [],
  },
  {
    day: 'd2',
    room: null,
    start: t(8, 30),
    end: t(9, 30),
    title: 'Coffee and late badges',
    kind: 'Break',
    speakers: [],
  },
  {
    day: 'd2',
    room: 'Main hall',
    start: t(9, 30),
    end: t(10, 15),
    title: 'A design system with no components',
    kind: 'Keynote',
    speakers: [3],
  },
  {
    day: 'd2',
    room: 'Main hall',
    start: t(10, 30),
    end: t(11, 10),
    title: 'Motion that respects people',
    kind: 'Talk',
    speakers: [7],
  },
  {
    day: 'd2',
    room: 'Studio',
    start: t(10, 30),
    end: t(11, 10),
    title: 'Show and tell: your side project',
    kind: 'Talk',
    speakers: [],
  },
  {
    day: 'd2',
    room: 'Workshop room',
    start: t(10, 30),
    end: t(12, 10),
    title: 'Build a token pipeline',
    kind: 'Workshop',
    speakers: [3],
  },
  {
    day: 'd2',
    room: 'Main hall',
    start: t(11, 30),
    end: t(12, 10),
    title: 'Build the tool before the feature',
    kind: 'Talk',
    speakers: [6],
  },
  {
    day: 'd2',
    room: 'Studio',
    start: t(11, 30),
    end: t(12, 10),
    title: 'Portfolio reviews, ten at a time',
    kind: 'Talk',
    speakers: [],
  },
  {
    day: 'd2',
    room: null,
    start: t(12, 15),
    end: t(13, 45),
    title: 'Lunch in the yard',
    kind: 'Break',
    speakers: [],
  },
  {
    day: 'd2',
    room: 'Main hall',
    start: t(14, 0),
    end: t(14, 40),
    title: 'Shipping a canvas editor to a million people',
    kind: 'Talk',
    speakers: [12],
  },
  {
    day: 'd2',
    room: 'Workshop room',
    start: t(14, 0),
    end: t(15, 40),
    title: 'Prototype with real data',
    kind: 'Workshop',
    speakers: [12],
  },
  {
    day: 'd2',
    room: 'Main hall',
    start: t(15, 0),
    end: t(15, 40),
    title: 'Ask the speakers anything',
    kind: 'Panel',
    speakers: [4, 7, 9],
  },
  {
    day: 'd2',
    room: 'Studio',
    start: t(15, 0),
    end: t(15, 40),
    title: 'Tool demos from the floor',
    kind: 'Talk',
    speakers: [],
  },
  {
    day: 'd2',
    room: null,
    start: t(15, 40),
    end: t(16, 15),
    title: 'Break and goodbyes',
    kind: 'Break',
    speakers: [],
  },
  {
    day: 'd2',
    room: 'Main hall',
    start: t(16, 15),
    end: t(16, 45),
    title: 'Closing, and next year',
    kind: 'Talk',
    speakers: [],
  },
];

const BOARD_START = t(8, 30);
const BOARD_END = t(18, 30);
const STEP = 5;

interface Tier {
  id: 'day' | 'full' | 'plus';
  name: string;
  price: number;
  was: number;
  line: string;
  includes: string[];
}

const TIERS: Tier[] = [
  {
    id: 'day',
    name: 'Day pass',
    price: 290,
    was: 360,
    line: 'Pick Thursday or Friday at the door.',
    includes: ['All talks that day', 'Lunch and coffee', 'Talk recordings'],
  },
  {
    id: 'full',
    name: 'Full pass',
    price: 490,
    was: 590,
    line: 'Both days, the roof social and every recording.',
    includes: ['All talks, both days', 'Lunch and coffee, both days', 'Roof social on Thursday', 'Talk recordings'],
  },
  {
    id: 'plus',
    name: 'Full pass and workshop',
    price: 690,
    was: 820,
    line: 'Everything in Full, plus one hands-on workshop.',
    includes: ['Everything in the Full pass', 'One workshop, 24 seats each', 'Workshop files to keep'],
  },
];

interface Space {
  id: string;
  name: string;
  level: string;
  seats: string;
  use: string;
  notes: string[];
  /** x, y, width, height in a 200 x 120 plan. */
  box: [number, number, number, number];
}

const SPACES: Space[] = [
  {
    id: 'hall',
    name: 'Main hall',
    level: 'Ground floor',
    seats: '420 seats',
    use: 'Keynotes, main talks and the panels.',
    notes: ['Step-free from the yard', 'Hearing loop in rows A to F', 'Live captions on the side screen'],
    box: [8, 8, 104, 62],
  },
  {
    id: 'studio',
    name: 'Studio',
    level: 'Ground floor',
    seats: '140 seats',
    use: 'Second-track talks, lightning talks and demos.',
    notes: ['Step-free', 'Captions on screen'],
    box: [118, 8, 74, 40],
  },
  {
    id: 'workshop',
    name: 'Workshop room',
    level: 'Ground floor',
    seats: '24 at tables',
    use: 'Hands-on workshops. Bring a laptop, power at every seat.',
    notes: ['Step-free', 'Tables at two heights'],
    box: [118, 54, 74, 34],
  },
  {
    id: 'yard',
    name: 'The yard',
    level: 'Outside',
    seats: 'Standing',
    use: 'Lunch, coffee and the sponsor stands.',
    notes: ['Shade sails over half', 'Water refills'],
    box: [8, 76, 62, 36],
  },
  {
    id: 'quiet',
    name: 'Quiet room',
    level: 'Ground floor',
    seats: '12 chairs',
    use: 'No talking, low light, for a break from the crowd.',
    notes: ['Open all day', 'Prayer mats on request'],
    box: [74, 76, 38, 36],
  },
  {
    id: 'desk',
    name: 'Badge desk',
    level: 'Entrance',
    seats: 'Cloakroom too',
    use: 'Badges, cloakroom and help all day.',
    notes: ['Opens 8:30 both days', 'Lost and found'],
    box: [118, 94, 74, 18],
  },
];

const SPONSORS: {
  tier: string;
  names: {
    name: string;
    style: 'wide' | 'mono' | 'serif' | 'tight' | 'caps';
  }[];
}[] = [
  { tier: 'Lead partner', names: [{ name: 'Lattice', style: 'wide' }] },
  {
    tier: 'Partners',
    names: [
      { name: 'Fieldwork', style: 'serif' },
      { name: 'parallax/', style: 'mono' },
      { name: 'TESSERA', style: 'caps' },
    ],
  },
  {
    tier: 'Friends',
    names: [
      { name: 'Quarry', style: 'tight' },
      { name: 'Pixelmill', style: 'wide' },
      { name: 'vellum', style: 'serif' },
      { name: 'Tidy Tools', style: 'mono' },
      { name: 'HARBOR', style: 'caps' },
    ],
  },
];

const PACKAGES = [
  {
    name: 'Friend',
    price: 3000,
    gets: ['Logo on the site and stage', 'Two full passes'],
  },
  {
    name: 'Partner',
    price: 8000,
    gets: ['A stand in the yard', 'Five full passes', 'A slot in the lightning talks'],
  },
  {
    name: 'Lead',
    price: 18000,
    gets: ['Name on the roof social', 'Ten full passes', 'A workshop of your own'],
  },
];

const QUESTIONS = [
  {
    id: 'refund',
    q: 'Can I get a refund?',
    a: 'Yes, in full until 1 April 2027 and half until 1 May. After that you can pass your ticket to a colleague by email at no cost.',
  },
  {
    id: 'talks',
    q: 'Will the talks be recorded?',
    a: 'Every talk on the main hall and Studio stages is filmed and captioned. Ticket holders get the recordings two weeks after the event, and they go public six months later.',
  },
  {
    id: 'access',
    q: 'Is the venue accessible?',
    a: 'All rooms are step-free from the street. The main hall has a hearing loop and live captions, and the quiet room is open all day. Tell us what you need when you book and we will plan for it.',
  },
  {
    id: 'food',
    q: 'What is the food like?',
    a: 'Lunch is from a local kitchen, vegetarian by default with vegan, gluten-free and halal choices marked. Add allergies to your ticket and the kitchen will see them.',
  },
  {
    id: 'stipend',
    q: 'Do you have diversity tickets?',
    a: 'Forty free full passes go to people under-represented in tech, with a travel stipend for half of them. Applications open in January.',
  },
  {
    id: 'conduct',
    q: 'Is there a code of conduct?',
    a: 'Yes. Everyone at the event agrees to it: speakers, sponsors, staff and you. Any team member in a black lanyard can help, and the badge desk has a private number that is answered all day.',
  },
];

const EDITIONS = [
  { year: '2021', city: 'Online', talks: 18 },
  { year: '2022', city: 'Porto', talks: 22 },
  { year: '2023', city: 'Porto', talks: 26 },
  { year: '2024', city: 'Lisbon', talks: 30 },
  { year: '2025', city: 'Lisbon', talks: 32 },
  { year: '2026', city: 'Lisbon', talks: 34 },
];

/* ── Helpers ─────────────────────────────────────────── */
function portrait(id: string, w: number) {
  return \`https://images.unsplash.com/photo-\${id}?auto=format&fit=crop&crop=faces&q=76&w=\${w}&h=\${Math.round(w * 1.25)}\`;
}

function clock(min: number) {
  return \`\${String(Math.floor(min / 60)).padStart(2, '0')}:\${String(min % 60).padStart(2, '0')}\`;
}

function money(n: number, sign: string) {
  return \`\${sign}\${Math.round(n).toLocaleString('en-US')}\`;
}

function speaker(id: number) {
  return SPEAKERS.find((s) => s.id === id)!;
}

/** The speaker's own slot: the first session they lead. */
function slotOf(id: number) {
  return SESSIONS.find((s) => s.speakers[0] === id && s.kind !== 'Workshop') ?? SESSIONS.find((s) => s.speakers.includes(id));
}

function dayLabel(day: 'd1' | 'd2') {
  return DAYS.find((d) => d.key === day)!;
}

const FONTS_URL =
  'https://fonts.googleapis.com/css2?family=Anybody:wdth,wght@50..150,400..800&family=Instrument+Sans:wght@400;500;600&family=Martian+Mono:wght@400;500&display=swap';

function useFonts(on: boolean) {
  useEffect(() => {
    if (!on || document.querySelector(\`link[href="\${FONTS_URL}"]\`)) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = FONTS_URL;
    document.head.appendChild(link);
  }, [on]);
}

function luminance(hex: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return null;
  const n = parseInt(m[1]!, 16);
  const lin = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * lin((n >> 16) & 255) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255);
}

/** Pick whichever of near-black and white reads better on the accent. */
function textOn(hex: string) {
  const l = luminance(hex);
  if (l === null) return '#ffffff';
  const dark = 0.0076;
  return (l + 0.05) / (dark + 0.05) >= 1.05 / (l + 0.05) ? '#161514' : '#ffffff';
}

/** Time left until doors open, refreshed every 30 seconds. Null until the page is in the browser. */
function useCountdown() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setNow(Date.now());
    const first = window.setTimeout(tick, 0);
    const id = window.setInterval(tick, 30000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(id);
    };
  }, []);
  return now;
}

/** Which section is under the top third of the view, for the tabs. */
function useCurrent(root: RefObject<HTMLDivElement | null>, scrollContainer?: RefObject<HTMLElement | null>) {
  const [current, setCurrent] = useState(TABS[0]!.id);
  useEffect(() => {
    const scroller: HTMLElement | Window = scrollContainer?.current ?? window;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const el = root.current;
      if (!el) return;
      const top = scroller instanceof Window ? 0 : scroller.getBoundingClientRect().top;
      const height = scroller instanceof Window ? window.innerHeight : scroller.clientHeight;
      let pick = TABS[0]!.id;
      for (const tab of TABS) {
        const section = el.querySelector<HTMLElement>(\`#\${tab.id}\`);
        if (section && section.getBoundingClientRect().top - top <= height * 0.34) pick = tab.id;
      }
      // At the very bottom, the last section counts even if it is short.
      const atEnd =
        scroller instanceof Window
          ? window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
          : scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 4;
      if (atEnd && el.getBoundingClientRect().bottom - top <= height + 4) pick = TABS[TABS.length - 1]!.id;
      setCurrent(pick);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    scroller.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      scroller.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [root, scrollContainer]);
  return current;
}

function stillMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** A calendar file and a Google Calendar link for the two days. */
function calendarLinks(brand: string) {
  const stamp = (ms: number) =>
    new Date(ms)
      .toISOString()
      .replace(/[-:]/g, '')
      .replace(/\\.\\d{3}/, '');
  const where = \`\${VENUE}, \${STREET}, \${CITY}\`;
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//CoderGallery//EventTemplate//EN',
    'BEGIN:VEVENT',
    \`UID:\${brand.toLowerCase().replace(/\\W+/g, '-')}-2027@example\`,
    \`DTSTAMP:\${stamp(STARTS_UTC)}\`,
    \`DTSTART:\${stamp(STARTS_UTC)}\`,
    \`DTEND:\${stamp(ENDS_UTC)}\`,
    \`SUMMARY:\${brand} 2027\`,
    \`LOCATION:\${where.replace(/,/g, '\\\\,')}\`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\\r\\n');
  const google = \`https://calendar.google.com/calendar/render?action=TEMPLATE&text=\${encodeURIComponent(\`\${brand} 2027\`)}&dates=\${stamp(STARTS_UTC)}/\${stamp(ENDS_UTC)}&location=\${encodeURIComponent(where)}\`;
  return {
    file: \`data:text/calendar;charset=utf-8,\${encodeURIComponent(ics)}\`,
    google,
  };
}

/** Bars for the stub's barcode, the same every time for the same name. */
function barcode(seed: string) {
  let h = 2166136261;
  const bars: number[] = [];
  for (let i = 0; i < 46; i++) {
    h ^= seed.charCodeAt(i % seed.length) + i;
    h = Math.imul(h, 16777619) >>> 0;
    bars.push(1 + (h % 3));
  }
  return bars;
}

const Arrow = () => (
  <svg viewBox="0 0 20 20" aria-hidden="true" className="ev-arrow">
    <path d="M4 10h11M11 5.5 15.5 10 11 14.5" />
  </svg>
);

/* ── The page ────────────────────────────────────────── */
/** Reads the typed fields of a form: the field name (or its label) and its value. Choices made with buttons are added by the page. */
function readForm(form: HTMLFormElement | null) {
  const values: Record<string, string> = {};
  for (const el of Array.from(form?.elements ?? [])) {
    if (!(el instanceof HTMLInputElement || el instanceof HTMLSelectElement || el instanceof HTMLTextAreaElement)) continue;
    // Sliders and unnamed lists hold the page's own numbers and keys. The page adds the readable value itself.
    if (el.type === 'range' || (el instanceof HTMLSelectElement && !el.name)) continue;
    if (el.type === 'radio' || (el instanceof HTMLInputElement && el.type === 'checkbox' && !el.checked)) continue;
    const key = el.name || (el.type === 'email' ? 'email' : (el.labels?.[0]?.querySelector('span')?.textContent ?? el.labels?.[0]?.textContent ?? el.id).trim());
    if (key) values[key] = el.value;
  }
  return values;
}

export default function EventTemplate({
  brand = 'Offset',
  email = '',
  theme = 'light',
  accent = '#C73E1D',
  currency = '€',
  fonts = true,
  scrollContainer = undefined,
  onSubmit,
  className = '',
}: EventTemplateProps) {
  const handle = brand.toLowerCase().replace(/[^a-z0-9]+/g, '') || 'brand';
  const EMAIL = email || \`hello@\${handle}.example\`;
  const SPONSOR_EMAIL = email || \`partners@\${handle}.example\`;
  const root = useRef<HTMLDivElement>(null);
  // Forms go to onSubmit. Without it the page says that nothing was sent instead of pretending.
  const [notice, setNotice] = useState('');
  const sending = useRef(false);
  const deliver = async (name: string, form: HTMLFormElement | null, chosen: Record<string, string>, done: () => void) => {
    if (sending.current) return;
    const place = form?.parentElement;
    const values = { ...readForm(form), ...chosen };
    setNotice('');
    if (onSubmit) {
      sending.current = true;
      try {
        await onSubmit(name, values);
      } catch {
        setNotice('That did not go through. Please try again.');
        return;
      } finally {
        sending.current = false;
      }
    } else setNotice('Demo form: nothing was sent. Connect it with the onSubmit prop.');
    done();
    // The form is often replaced by its answer. Move focus there, so keyboard users keep their place.
    window.setTimeout(() => {
      const answer = place?.querySelector<HTMLElement>('[role="status"]');
      if (!answer) return;
      const box = answer.getBoundingClientRect();
      if (box.top < 60 || box.bottom > window.innerHeight) answer.scrollIntoView({ block: 'center', behavior: 'instant' });
      if (document.activeElement && document.activeElement !== document.body) return;
      answer.tabIndex = -1;
      answer.style.outline = 'none';
      answer.focus({ preventScroll: true });
    }, 80);
  };

  const strip = useRef<HTMLElement>(null);
  const questionTabs = useRef<(HTMLButtonElement | null)[]>([]);
  const [featured, setFeatured] = useState(1);
  const [topic, setTopic] = useState<Topic | 'All'>('All');
  const [openBio, setOpenBio] = useState<number | null>(null);
  const [day, setDay] = useState<'d1' | 'd2'>('d1');
  const [at, setAt] = useState(t(11, 20));
  const [qty, setQty] = useState<Record<Tier['id'], number>>({
    day: 0,
    full: 1,
    plus: 0,
  });
  const [checkout, setCheckout] = useState('');
  const [space, setSpace] = useState('hall');
  const [question, setQuestion] = useState(0);
  const now = useCountdown();
  const current = useCurrent(root, scrollContainer);
  useFonts(fonts);

  // On phones the tabs are one row: keep the current tab in view inside that row.
  useEffect(() => {
    const row = strip.current;
    const tab = row?.querySelector<HTMLElement>('[aria-current="true"]');
    if (!row || !tab || row.scrollWidth <= row.clientWidth) return;
    row.scrollTo({
      left: tab.offsetLeft - row.clientWidth / 2 + tab.offsetWidth / 2,
      behavior: stillMotion() ? 'auto' : 'smooth',
    });
  }, [current]);

  const go = (id: string, e?: ReactMouseEvent) => {
    const target = root.current?.querySelector<HTMLElement>(\`#\${id}\`);
    if (!target) return;
    e?.preventDefault();
    target.scrollIntoView({
      behavior: stillMotion() ? 'auto' : 'smooth',
      block: 'start',
    });
    target.querySelector<HTMLElement>('[data-anchor]')?.focus({ preventScroll: true });
  };

  const star = speaker(featured);
  const starSlot = slotOf(featured);

  const countdown = useMemo(() => {
    if (now === null) return null;
    if (now >= ENDS_UTC) return { done: true, parts: [] as [string, string][] };
    if (now >= STARTS_UTC) return { live: true, parts: [] as [string, string][] };
    const left = STARTS_UTC - now;
    const d = Math.floor(left / 86400000);
    const h = Math.floor((left % 86400000) / 3600000);
    const m = Math.floor((left % 3600000) / 60000);
    return {
      parts: [
        [String(d), d === 1 ? 'day' : 'days'],
        [String(h).padStart(2, '0'), 'hours'],
        [String(m).padStart(2, '0'), 'minutes'],
      ] as [string, string][],
    };
  }, [now]);

  const shown = SPEAKERS.filter((s) => topic === 'All' || s.topic === topic);

  // Agenda: what is on in each room at the slider's time.
  const daySessions = SESSIONS.filter((s) => s.day === day);
  const onAt = (room: Room) => daySessions.find((s) => (s.room === room || s.room === null) && s.start <= at && at < s.end) ?? null;
  const nextIn = (room: Room) =>
    daySessions.filter((s) => (s.room === room || s.room === null) && s.start > at).sort((a, b) => a.start - b.start)[0] ?? null;
  const row = (min: number) => (min - BOARD_START) / STEP + 2;

  const showInAgenda = (id: number) => {
    const slot = slotOf(id);
    if (!slot) return;
    setDay(slot.day);
    setAt(slot.start + 10);
    go('ev-agenda');
  };

  // Tickets.
  const count = qty.day + qty.full + qty.plus;
  const subtotal = TIERS.reduce((sum, tier) => sum + tier.price * qty[tier.id], 0);
  const team = count >= TEAM_SIZE ? subtotal * TEAM_OFF : 0;
  const total = subtotal - team;
  const change = (id: Tier['id'], by: number) => {
    setCheckout('');
    setQty((q) => ({ ...q, [id]: Math.max(0, Math.min(20, q[id] + by)) }));
  };

  const place = SPACES.find((s) => s.id === space)!;
  const cal = useMemo(() => calendarLinks(brand), [brand]);
  const bars = useMemo(() => barcode(brand), [brand]);

  const onQuestionKey = (e: ReactKeyboardEvent, i: number) => {
    let next = -1;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (i + 1) % QUESTIONS.length;
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (i - 1 + QUESTIONS.length) % QUESTIONS.length;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = QUESTIONS.length - 1;
    if (next < 0) return;
    e.preventDefault();
    setQuestion(next);
    questionTabs.current[next]?.focus();
  };

  const openConduct = (e: ReactMouseEvent) => {
    setQuestion(QUESTIONS.findIndex((q) => q.id === 'conduct'));
    go('ev-questions', e);
  };

  const style = {
    '--of-accent': accent,
    '--of-on-accent': \`var(--cg-on-accent, \${textOn(accent)})\`,
  } as CSSProperties;
  const tiers: Speaker['tier'][] = [1, 2, 3];

  return (
    <div ref={root} className={\`event-template \${className}\`} data-theme={theme} style={style}>
      {/* ── Divider tabs (the navigation) ─────────────────── */}
      <div className="ev-tabs">
        <nav ref={strip} className="ev-tabs__row" aria-label={\`\${brand} sections\`}>
          <ol>
            {TABS.map((tab, i) => (
              <li key={tab.id} style={{ '--of-i': i } as CSSProperties}>
                <a
                  href={\`#\${tab.id}\`}
                  className="ev-tab"
                  data-kind={tab.id === 'ev-tickets' ? 'tickets' : undefined}
                  aria-current={current === tab.id ? 'true' : undefined}
                  onClick={(e) => go(tab.id, e)}
                >
                  <span className="ev-tab__n" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="ev-tab__label">{tab.label}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </div>

      <main className="ev-page">
        {/* ── Hero: the lineup poster ─────────────────────── */}
        <section id="ev-top" className="ev-hero" aria-labelledby="ev-title">
          <header className="ev-hero__mast">
            <p className="ev-brand">
              <span className="ev-brand__name">{brand}</span>
              <span className="ev-brand__year">/27</span>
            </p>
            <p className="ev-hero__meta">
              <span>{EDITION}</span>
              <span>
                {VENUE}, {CITY}
              </span>
              <span>13 and 14 May 2027</span>
            </p>
          </header>

          <div className="ev-hero__grid">
            <div className="ev-poster">
              <h1 id="ev-title" className="ev-poster__title" tabIndex={-1} data-anchor>
                Two days on design and engineering, by the people who build it.
              </h1>
              <p className="ev-poster__hint" id="ev-lineup-hint">
                Point at a name to meet them.
              </p>
              {tiers.map((tier) => (
                <ul key={tier} className="ev-bill" data-tier={tier} aria-describedby="ev-lineup-hint">
                  {SPEAKERS.filter((s) => s.tier === tier).map((s) => (
                    <li key={s.id}>
                      <button
                        type="button"
                        className="ev-bill__name"
                        aria-pressed={featured === s.id}
                        aria-controls="ev-badge"
                        onClick={() => setFeatured(s.id)}
                        onMouseEnter={() => setFeatured(s.id)}
                        onFocus={() => setFeatured(s.id)}
                      >
                        {s.name}
                      </button>
                    </li>
                  ))}
                </ul>
              ))}
            </div>

            <aside className="ev-badge" id="ev-badge" aria-live="polite" aria-label="Speaker badge">
              <div className="ev-badge__clip" aria-hidden="true" />
              <div className="ev-badge__card">
                <p className="ev-badge__head">
                  <span>{brand} 2027</span>
                  <span>Speaker</span>
                </p>
                <img
                  key={star.id}
                  className="ev-badge__photo"
                  src={portrait(star.photo, 480)}
                  alt={\`Portrait of \${star.name}\`}
                  width={480}
                  height={600}
                />
                <p className="ev-badge__name">{star.name}</p>
                <p className="ev-badge__role">{star.role}</p>
                <p className="ev-badge__talk">{star.talk}</p>
                {starSlot && (
                  <p className="ev-badge__slot">
                    <span>{dayLabel(starSlot.day).short} May</span>
                    <span>
                      {clock(starSlot.start)} to {clock(starSlot.end)}
                    </span>
                    <span>{starSlot.room ?? 'All rooms'}</span>
                  </p>
                )}
                <button type="button" className="ev-link" onClick={() => showInAgenda(star.id)}>
                  See it in the agenda <Arrow />
                </button>
              </div>
            </aside>
          </div>

          <div className="ev-hero__foot">
            <div className="ev-count" aria-live="off">
              <p className="ev-label">Doors open 08:30, Lisbon time</p>
              {countdown === null ? (
                <p className="ev-count__parts" aria-hidden="true">
                  <span>
                    <b>--</b> days
                  </span>
                </p>
              ) : countdown.live ? (
                <p className="ev-count__parts">
                  <b>On now</b>
                </p>
              ) : countdown.done ? (
                <p className="ev-count__parts">
                  <b>See you next year</b>
                </p>
              ) : (
                <p className="ev-count__parts">
                  {countdown.parts.map(([n, unit]) => (
                    <span key={unit}>
                      <b>{n}</b> {unit}
                    </span>
                  ))}
                </p>
              )}
            </div>
            <div className="ev-early">
              <p className="ev-label">
                Early bird: <strong>{SEATS_LEFT}</strong> of {SEATS} left
              </p>
              <div
                className="ev-early__bar"
                role="meter"
                aria-label="Early-bird tickets left"
                aria-valuemin={0}
                aria-valuemax={SEATS}
                aria-valuenow={SEATS_LEFT}
              >
                <i style={{ width: \`\${(SEATS_LEFT / SEATS) * 100}%\` }} />
              </div>
            </div>
            <a href="#ev-tickets" className="ev-button" onClick={(e) => go('ev-tickets', e)}>
              Get tickets from {money(TIERS[0]!.price, currency)} <Arrow />
            </a>
          </div>
        </section>

        {/* ── Speakers ────────────────────────────────────── */}
        <section id="ev-speakers" className="ev-section" aria-labelledby="ev-speakers-title">
          <div className="ev-head">
            <p className="ev-kicker">Speakers</p>
            <h2 id="ev-speakers-title" tabIndex={-1} data-anchor>
              Twelve people who ship for a living.
            </h2>
            <p>No sponsored talks. Every speaker is paid, and every talk is new for {brand}.</p>
          </div>
          <div className="ev-chips" role="group" aria-label="Filter speakers by topic">
            {(['All', ...TOPICS] as const).map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={topic === name}
                onClick={() => {
                  setTopic(name);
                  setOpenBio(null);
                }}
              >
                {name}
                <span className="ev-chips__n">{name === 'All' ? SPEAKERS.length : SPEAKERS.filter((s) => s.topic === name).length}</span>
              </button>
            ))}
          </div>
          <p className="ev-sr" aria-live="polite">
            {shown.length} speakers shown
          </p>
          <ul className="ev-people">
            {shown.map((s) => {
              const slot = slotOf(s.id);
              const open = openBio === s.id;
              return (
                <li key={s.id} className="ev-person" data-open={open || undefined}>
                  <img src={portrait(s.photo, 360)} alt="" width={360} height={450} loading="lazy" />
                  <div className="ev-person__text">
                    <p className="ev-person__topic">{s.topic}</p>
                    <h3>{s.name}</h3>
                    <p className="ev-person__role">{s.role}</p>
                    <p className="ev-person__talk">{s.talk}</p>
                    {slot && (
                      <p className="ev-person__slot">
                        {dayLabel(slot.day).short} · {clock(slot.start)} · {slot.room ?? 'All rooms'}
                      </p>
                    )}
                    <button
                      type="button"
                      className="ev-link"
                      aria-expanded={open}
                      aria-controls={\`ev-bio-\${s.id}\`}
                      onClick={() => setOpenBio(open ? null : s.id)}
                    >
                      {open ? 'Hide bio' : 'Read bio'}
                    </button>
                    <p id={\`ev-bio-\${s.id}\`} className="ev-person__bio" hidden={!open}>
                      {s.bio}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        {/* ── Agenda: rooms by time ───────────────────────── */}
        <section id="ev-agenda" className="ev-section" aria-labelledby="ev-agenda-title">
          <div className="ev-head">
            <p className="ev-kicker">Agenda</p>
            <h2 id="ev-agenda-title" tabIndex={-1} data-anchor>
              Three rooms, one clock.
            </h2>
            <p>Slide the time to see what is on in every room. All times are Lisbon time.</p>
          </div>

          <div className="ev-board-tools">
            <label className="ev-select">
              <span className="ev-label">Day</span>
              <select value={day} onChange={(e) => setDay(e.target.value as 'd1' | 'd2')}>
                {DAYS.map((d) => (
                  <option key={d.key} value={d.key}>
                    {d.label}
                  </option>
                ))}
              </select>
            </label>
            <label className="ev-scrub">
              <span className="ev-label">
                Time <output className="ev-scrub__out">{clock(at)}</output>
              </span>
              <input
                type="range"
                min={BOARD_START}
                max={BOARD_END - STEP}
                step={STEP}
                value={at}
                aria-label="Time on the agenda"
                aria-valuetext={clock(at)}
                onChange={(e) => setAt(Number(e.target.value))}
              />
            </label>
          </div>

          <div className="ev-now" aria-live="polite">
            <p className="ev-sr">
              At {clock(at)} on {dayLabel(day).label}:
            </p>
            {ROOMS.map((room) => {
              const on = onAt(room);
              const next = nextIn(room);
              return (
                <div key={room} className="ev-now__room" data-free={!on || undefined}>
                  <p className="ev-label">{room}</p>
                  {on ? (
                    <>
                      <p className="ev-now__title">{on.title}</p>
                      <p className="ev-now__meta">
                        {on.kind}
                        {on.speakers.length > 0 && \`, \${on.speakers.map((id) => speaker(id).name).join(', ')}\`} · until {clock(on.end)}
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="ev-now__title">Free</p>
                      <p className="ev-now__meta">{next ? \`Next: \${next.title} at \${clock(next.start)}\` : 'Nothing more today'}</p>
                    </>
                  )}
                </div>
              );
            })}
          </div>

          <div className="ev-board-wrap" role="region" aria-label={\`Full agenda for \${dayLabel(day).label}\`} tabIndex={0}>
            <div
              className="ev-board"
              style={
                {
                  '--of-rows': (BOARD_END - BOARD_START) / STEP,
                  '--of-at': (at - BOARD_START) / STEP,
                } as CSSProperties
              }
            >
              <span className="ev-board__corner" aria-hidden="true" />
              {ROOMS.map((room, i) => (
                <p key={room} className="ev-board__room" style={{ gridColumn: i + 2 }}>
                  {room}
                </p>
              ))}
              {Array.from({ length: (BOARD_END - BOARD_START) / 60 }, (_, i) => BOARD_START + i * 60).map((min) => (
                <span key={min} className="ev-board__hour" style={{ gridRow: row(min) }} aria-hidden="true">
                  {clock(min)}
                </span>
              ))}
              <span className="ev-board__line" aria-hidden="true">
                <b>{clock(at)}</b>
              </span>
              {daySessions.map((s) => {
                const live = s.start <= at && at < s.end;
                const col = s.room === null ? '2 / -1' : String(ROOMS.indexOf(s.room) + 2);
                return (
                  <article
                    key={\`\${s.room}-\${s.start}\`}
                    className="ev-slot"
                    data-kind={s.kind}
                    data-all={s.room === null || undefined}
                    data-live={live || undefined}
                    data-short={s.end - s.start < 40 || undefined}
                    style={{
                      gridColumn: col,
                      gridRow: \`\${row(s.start)} / \${row(s.end)}\`,
                    }}
                  >
                    <p className="ev-slot__time">
                      {clock(s.start)} to {clock(s.end)}
                      <span className="ev-sr">, {s.room ?? 'all rooms'}</span>
                      {s.speakers.length > 0 && (
                        <span className="ev-slot__who"> · {s.speakers.map((id) => speaker(id).name).join(', ')}</span>
                      )}
                    </p>
                    <h3 className="ev-slot__title">{s.title}</h3>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── Tickets ─────────────────────────────────────── */}
        <section id="ev-tickets" className="ev-section" aria-labelledby="ev-tickets-title">
          <div className="ev-head">
            <p className="ev-kicker">Tickets</p>
            <h2 id="ev-tickets-title" tabIndex={-1} data-anchor>
              Early-bird prices, while {SEATS_LEFT} last.
            </h2>
            <p>
              Bring {TEAM_SIZE} or more and the whole order is {TEAM_OFF * 100}% off. Prices include VAT.
            </p>
          </div>
          <div className="ev-tickets">
            <ul className="ev-tiers">
              {TIERS.map((tier) => (
                <li key={tier.id} className="ev-tier" data-picked={qty[tier.id] > 0 || undefined}>
                  <div className="ev-tier__top">
                    <h3>{tier.name}</h3>
                    <p className="ev-tier__price">
                      <strong>{money(tier.price, currency)}</strong>
                      <s>
                        <span className="ev-sr">was </span>
                        {money(tier.was, currency)}
                      </s>
                    </p>
                  </div>
                  <p className="ev-tier__line">{tier.line}</p>
                  <ul className="ev-tier__list">
                    {tier.includes.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <div className="ev-stepper" role="group" aria-label={\`\${tier.name} quantity\`}>
                    <button
                      type="button"
                      aria-label={\`One fewer \${tier.name}\`}
                      aria-disabled={qty[tier.id] === 0 || undefined}
                      onClick={() => change(tier.id, -1)}
                    >
                      <svg viewBox="0 0 20 20" aria-hidden="true">
                        <path d="M5 10h10" />
                      </svg>
                    </button>
                    <output aria-live="polite">
                      {qty[tier.id]}
                      <span className="ev-sr"> {tier.name}</span>
                    </output>
                    <button
                      type="button"
                      aria-label={\`One more \${tier.name}\`}
                      aria-disabled={qty[tier.id] === 20 || undefined}
                      onClick={() => change(tier.id, 1)}
                    >
                      <svg viewBox="0 0 20 20" aria-hidden="true">
                        <path d="M5 10h10M10 5v10" />
                      </svg>
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <div className="ev-receipt" aria-labelledby="ev-receipt-title" role="region">
              <p className="ev-receipt__title" id="ev-receipt-title">
                Your order
              </p>
              {count === 0 ? (
                <p className="ev-receipt__empty">No passes yet. Pick a quantity on the left.</p>
              ) : (
                <dl className="ev-receipt__lines">
                  {TIERS.filter((tier) => qty[tier.id] > 0).map((tier) => (
                    <div key={tier.id}>
                      <dt>
                        {qty[tier.id]} × {tier.name}
                      </dt>
                      <dd>{money(tier.price * qty[tier.id], currency)}</dd>
                    </div>
                  ))}
                  <div data-k="team">
                    <dt>{team > 0 ? \`Team of \${count}, \${TEAM_OFF * 100}% off\` : \`Team discount from \${TEAM_SIZE} passes\`}</dt>
                    <dd>{team > 0 ? \`−\${money(team, currency)}\` : \`\${TEAM_SIZE - count} to go\`}</dd>
                  </div>
                  <div data-k="total">
                    <dt>Total, VAT included</dt>
                    <dd>{money(total, currency)}</dd>
                  </div>
                </dl>
              )}
              <button
                type="button"
                className="ev-button"
                data-wide
                disabled={count === 0}
                onClick={() =>
                  void deliver(
                    'tickets',
                    null,
                    { day: String(qty.day), full: String(qty.full), plus: String(qty.plus), total: money(total, currency) },
                    () => setCheckout(\`\${count} \${count === 1 ? 'pass' : 'passes'} for \${money(total, currency)}.\`),
                  )
                }
              >
                Continue to payment <Arrow />
              </button>
              <p className="ev-receipt__note" aria-live="polite">
                {checkout}
              </p>
              <p className="ev-receipt__fine">Students and people between jobs pay half. Write to {EMAIL}.</p>
            </div>
          </div>
        </section>

        {/* ── Venue plan ──────────────────────────────────── */}
        <section id="ev-venue" className="ev-section" aria-labelledby="ev-venue-title">
          <div className="ev-head">
            <p className="ev-kicker">Venue</p>
            <h2 id="ev-venue-title" tabIndex={-1} data-anchor>
              {VENUE}, an old sugar warehouse by the river.
            </h2>
            <p>
              {STREET}, {CITY}. Every room is on one level and step-free from the street.
            </p>
          </div>
          <div className="ev-venue">
            <figure className="ev-plan">
              <svg viewBox="0 0 200 120" aria-hidden="true">
                <rect className="ev-plan__outline" x="2" y="2" width="196" height="116" />
                {SPACES.map((s) => (
                  <g key={s.id} className="ev-plan__room" data-on={space === s.id || undefined} onClick={() => setSpace(s.id)}>
                    <rect x={s.box[0]} y={s.box[1]} width={s.box[2]} height={s.box[3]} />
                    <text x={s.box[0] + 4} y={s.box[1] + 8}>
                      {s.name}
                    </text>
                  </g>
                ))}
                <path className="ev-plan__door" d="M196 100v10" />
              </svg>
              <figcaption>
                Ground floor plan. The street door is the red mark on the right. Pick a space to see what happens there.
              </figcaption>
            </figure>
            <div className="ev-venue__side">
              <div className="ev-spaces" role="group" aria-label="Spaces in the venue">
                {SPACES.map((s) => (
                  <button key={s.id} type="button" aria-pressed={space === s.id} onClick={() => setSpace(s.id)}>
                    <span>{s.name}</span>
                    <span className="ev-spaces__seats">{s.seats}</span>
                  </button>
                ))}
              </div>
              <div className="ev-space" aria-live="polite">
                <h3>{place.name}</h3>
                <p className="ev-space__level">
                  {place.level} · {place.seats}
                </p>
                <p>{place.use}</p>
                <ul>
                  {place.notes.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ul>
              </div>
              <dl className="ev-route">
                <div>
                  <dt>Metro</dt>
                  <dd>Red line to Chelas, then a 9-minute walk</dd>
                </div>
                <div>
                  <dt>Train</dt>
                  <dd>Braço de Prata station, 6 minutes on foot</dd>
                </div>
                <div>
                  <dt>Airport</dt>
                  <dd>About 18 minutes by taxi</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        {/* ── Sponsors ────────────────────────────────────── */}
        <section id="ev-sponsors" className="ev-section" aria-labelledby="ev-sponsors-title">
          <div className="ev-head">
            <p className="ev-kicker">Sponsors</p>
            <h2 id="ev-sponsors-title" tabIndex={-1} data-anchor>
              The teams that keep tickets fair.
            </h2>
            <p>Sponsors pay for the stipends, the captions and the coffee. They never buy a talk.</p>
          </div>
          <div className="ev-wall">
            {SPONSORS.map((group) => (
              <div key={group.tier} className="ev-wall__tier">
                <p className="ev-label">{group.tier}</p>
                <ul>
                  {group.names.map((n) => (
                    <li key={n.name} data-style={n.style}>
                      {n.name}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="ev-packs">
            {PACKAGES.map((p) => (
              <div key={p.name} className="ev-pack">
                <p className="ev-pack__name">{p.name}</p>
                <p className="ev-pack__price">{money(p.price, currency)}</p>
                <ul>
                  {p.gets.map((g) => (
                    <li key={g}>{g}</li>
                  ))}
                </ul>
              </div>
            ))}
            <a className="ev-pack ev-pack--ask" href={\`mailto:\${SPONSOR_EMAIL}?subject=\${encodeURIComponent(\`\${brand} 2027 sponsorship\`)}\`}>
              <span>Ask for the sponsor pack</span>
              <Arrow />
            </a>
          </div>
        </section>

        {/* ── Questions ───────────────────────────────────── */}
        <section id="ev-questions" className="ev-section" aria-labelledby="ev-questions-title">
          <div className="ev-head">
            <p className="ev-kicker">Questions</p>
            <h2 id="ev-questions-title" tabIndex={-1} data-anchor>
              Before you book.
            </h2>
            <p>
              Anything else, write to <a href={\`mailto:\${EMAIL}\`}>{EMAIL}</a>.
            </p>
          </div>
          <div className="ev-index">
            <div className="ev-index__list" role="tablist" aria-orientation="vertical" aria-label="Questions">
              {QUESTIONS.map((q, i) => (
                <button
                  key={q.id}
                  ref={(el) => {
                    questionTabs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={\`ev-q-\${q.id}\`}
                  aria-selected={question === i}
                  aria-controls="ev-answer"
                  tabIndex={question === i ? 0 : -1}
                  onClick={() => setQuestion(i)}
                  onKeyDown={(e) => onQuestionKey(e, i)}
                >
                  <span className="ev-index__n" aria-hidden="true">
                    Q{i + 1}
                  </span>
                  {q.q}
                </button>
              ))}
            </div>
            <div
              className="ev-index__answer"
              id="ev-answer"
              role="tabpanel"
              aria-labelledby={\`ev-q-\${QUESTIONS[question]!.id}\`}
              tabIndex={0}
            >
              <p className="ev-index__q">{QUESTIONS[question]!.q}</p>
              <p key={question}>{QUESTIONS[question]!.a}</p>
            </div>
          </div>
        </section>
      </main>

      {/* ── Footer: save-the-date stub ────────────────────── */}
      <footer id="ev-date" className="ev-foot" aria-labelledby="ev-date-title">
        <div className="ev-stub">
          <div className="ev-stub__main">
            <p className="ev-kicker">Save the date</p>
            <h2 id="ev-date-title" tabIndex={-1} data-anchor>
              13—14 May 2027
            </h2>
            <p className="ev-stub__where">
              {brand}, {VENUE}, {STREET}, {CITY}
            </p>
            <div className="ev-stub__actions">
              <a className="ev-button" href={cal.file} download={\`\${brand.toLowerCase().replace(/\\W+/g, '-')}-2027.ics\`}>
                Add to calendar
              </a>
              <a className="ev-link" href={cal.google} target="_blank" rel="noreferrer">
                Google Calendar <Arrow />
              </a>
            </div>
          </div>
          <div className="ev-stub__tear" aria-hidden="true" />
          <div className="ev-stub__end">
            <p className="ev-stub__admit">Admit one</p>
            <p className="ev-stub__code">{brand.toUpperCase()}·27·LIS</p>
            <svg
              className="ev-stub__bars"
              viewBox={\`0 0 \${bars.reduce((a, b) => a + b + 1, 0)} 40\`}
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              {
                bars.reduce<{ x: number; els: ReactElement[] }>(
                  (acc, w, i) => {
                    if (i % 2 === 0) acc.els.push(<rect key={i} x={acc.x} y={0} width={w} height={40} />);
                    acc.x += w + 1;
                    return acc;
                  },
                  { x: 0, els: [] },
                ).els
              }
            </svg>
          </div>
        </div>

        <div className="ev-past">
          <p className="ev-label">Past editions</p>
          <ol>
            {EDITIONS.map((e) => (
              <li key={e.year}>
                <b>{e.year}</b>
                <span>{e.city}</span>
                <span>{e.talks} talks</span>
              </li>
            ))}
          </ol>
        </div>

        <p className="ev-legal">
          <span>© 2027 {brand}. A conference by people who make things for screens.</span>
          <a href="#ev-questions" onClick={openConduct}>
            Code of conduct
          </a>
          <a href={\`mailto:\${EMAIL}\`}>{EMAIL}</a>
        </p>
      </footer>
      <div
        role="status"
        style={{ position: 'fixed', insetInline: 16, bottom: 16, zIndex: 90, display: 'flex', justifyContent: 'center', pointerEvents: 'none' }}
      >
        {notice && (
          <p
            style={{ display: 'flex', alignItems: 'center', gap: 12, margin: 0, padding: '10px 10px 10px 16px', borderRadius: 10, background: '#16161a', color: '#fff', font: '500 14px/1.4 system-ui, sans-serif', pointerEvents: 'auto' }}
          >
            {notice}
            <button
              type="button"
              onClick={() => setNotice('')}
              style={{ flex: 'none', minHeight: 32, padding: '0 12px', border: 0, borderRadius: 6, background: '#fff', color: '#16161a', font: 'inherit', cursor: 'pointer' }}
            >
              Close
            </button>
          </p>
        )}
      </div>
    </div>
  );
}
`;export{e as default};