var e=`import { useEffect, useId, useRef, useState, type CSSProperties, type FormEvent, type PointerEvent as ReactPointerEvent } from 'react';

// Keys, drums, latches and the other moving parts.
const mech = \`/* The particles draw the number. A narrow screen has too few of them to read, so there it is printed as well. */
.cg-wl-number {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
@container (max-width: 640px) {
  .cg-wl-number {
    position: static;
    display: block;
    width: auto;
    height: auto;
    margin: 0.2rem 0 0;
    overflow: visible;
    clip-path: none;
    font-size: 2rem;
    line-height: 1.15;
    font-variant-numeric: tabular-nums;
  }
}
/* Pause button for content that moves by itself. */
[data-cg-pause][data-cg-pause] {
  display: inline-grid;
  place-items: center;
  flex: none;
  box-sizing: border-box;
  width: 32px;
  height: 32px;
  margin: 0;
  padding: 0;
  border: 1px solid color-mix(in srgb, currentColor 34%, transparent);
  border-radius: 10px;
  background: transparent;
  color: inherit;
  cursor: pointer;
}
[data-cg-pause] svg {
  width: 12px;
  height: 12px;
  fill: currentColor;
}
[data-cg-pause][data-cg-pause]:focus-visible {
  outline: 2px solid var(--cg-focus, currentColor);
  outline-offset: 2px;
}
@media (prefers-reduced-motion: reduce) {
  [data-cg-pause][data-cg-pause] {
    display: none;
  }
}
/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='waitlist-hero'] {
  --m-a: var(--cg-accent, var(--m-accent-prop, #ff5a1f));
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='waitlist-hero'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
/* Key: raised on a solid edge, goes down when pressed, stays down when selected. */
[data-mech] [data-m~='key'] {
  border: 1px solid var(--m-rim);
  border-radius: 10px;
  background: var(--m-face);
  color: var(--m-ink);
  box-shadow: 0 4px 0 var(--m-edge);
  transition: translate 0.18s var(--m-snap), box-shadow 0.18s var(--m-snap), background-color 0.18s, color 0.18s;
}
@media (hover: hover) {
  [data-mech] [data-m~='key']:hover {
    background: color-mix(in oklab, var(--m-face), var(--m-ink) 9%);
    color: var(--m-ink);
  }
}
[data-mech] [data-m~='key']:active {
  box-shadow: 0 1px 0 var(--m-edge);
  translate: 0 3px;
}
[data-mech] [data-m~='key']:is([aria-pressed="true"], [aria-selected="true"], [aria-checked="true"], [aria-current="true"], [aria-current="page"], [aria-current="step"], [data-on]:not([data-on="false"]), [data-current]:not([data-current="false"]), :has(> input:checked)) {
  border-color: var(--m-a);
  background: var(--m-a);
  color: var(--m-on);
  box-shadow: 0 1px 0 color-mix(in oklab, var(--m-a), #000 48%);
  translate: 0 3px;
}
[data-mech] [data-m~='key']:is([aria-pressed="true"], [aria-selected="true"], [aria-checked="true"], [aria-current="true"], [aria-current="page"], [aria-current="step"], [data-on]:not([data-on="false"]), [data-current]:not([data-current="false"]), :has(> input:checked)) :is(span, small, strong, b, em, time) {
  color: inherit;
}
[data-mech] [data-m~='key']:is(:disabled, [aria-disabled='true']) {
  box-shadow: none;
  translate: 0 3px;
}
/* Well: sunk into the surface. */
[data-mech] [data-m~='well'] {
  background-color: var(--m-well);
  box-shadow: inset 0 2px 5px rgb(0 0 0 / 0.28);
}
/* Flap: turns over into place, one after another. */
[data-mech] [data-m~='flap'] {
  transform-origin: top;
  backface-visibility: hidden;
  animation: m-flap 0.5s var(--m-snap) backwards;
}
[data-mech] [data-m~='flap']:nth-child(2) {
  animation-delay: 0.06s;
}
[data-mech] [data-m~='flap']:nth-child(3) {
  animation-delay: 0.12s;
}
[data-mech] [data-m~='flap']:nth-child(4) {
  animation-delay: 0.18s;
}
[data-mech] [data-m~='flap']:nth-child(5) {
  animation-delay: 0.24s;
}
[data-mech] [data-m~='flap']:nth-child(n + 6) {
  animation-delay: 0.3s;
}
@keyframes m-flap {
  from {
    transform: perspective(800px) rotateX(-90deg);
  }
}
[data-mech='waitlist-hero'] [data-m~='key'][data-main] {
  border-color: transparent;
  background: var(--m-a);
  color: var(--m-on);
  box-shadow: 0 4px 0 color-mix(in oklab, var(--m-a), #000 48%);
}
[data-mech='waitlist-hero'] [data-m~='key'][data-main]:active {
  box-shadow: 0 1px 0 color-mix(in oklab, var(--m-a), #000 48%);
}
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}\`;

export interface WaitlistJoinResult {
  /** The visitor's place in line, from your backend. */
  position: number;
}

export type WaitlistStatus = 'idle' | 'loading' | 'error' | 'success';
export type WaitlistShape = 'nebula' | 'ring' | 'wave' | 'vortex';
export type WaitlistPreset = 'stardust' | 'aurora' | 'signal' | 'ink';

/**
 * WaitlistHero — a full hero filled with a living cloud of GPU particles.
 * The pointer scatters them, a click sends a shockwave through them, and when
 * someone joins they stream into the visitor's place in line. The number
 * always comes from onJoin or the position prop, never from the component.
 */
export interface WaitlistHeroProps {
  /** Shows the pause button. Keep it on, or offer your own: people must be able to stop motion that runs by itself. */
  showPause?: boolean;
  eyebrow?: string;
  title?: string;
  text?: string;
  /** Short promises listed under the form. */
  points?: string[];
  /** Visible label of the email field. */
  label?: string;
  placeholder?: string;
  buttonLabel?: string;
  loadingLabel?: string;
  retryLabel?: string;
  /** Quiet line under the field. */
  note?: string;
  invalidText?: string;
  errorText?: string;
  /** Called with the trimmed email. Resolve with { position } to form that number; throw to show the error state. */
  onJoin?: (email: string) => Promise<WaitlistJoinResult | void> | WaitlistJoinResult | void;
  /** Controlled state. Omit to let the component manage it. */
  status?: WaitlistStatus;
  /** Controlled place in line, formed by the particles. */
  position?: number;
  /** Email shown under the number when status is controlled. */
  email?: string;
  /** Only without onJoin: the sample number the demo forms (labelled as a sample). */
  samplePosition?: number;
  /** Only without onJoin: make the demo join succeed or fail. */
  sampleResult?: 'success' | 'error';
  ticketTitle?: string;
  ticketText?: string;
  /** Text when no position came back (the particles form a tick instead). */
  noNumberText?: string;
  stubLabel?: string;
  /** Locale for the number, e.g. 'de-DE'. Fixed so server and browser agree. */
  locale?: string;
  /** A named look. Any setting you pass yourself wins over the preset. */
  preset?: WaitlistPreset;
  /** How the particles are arranged before anyone joins. */
  shape?: WaitlistShape;
  /** How many particles, 10,000 to 120,000. */
  count?: number;
  /** Particle size, 0.4 to 3. */
  particleSize?: number;
  /** Depth of field: how soft near and far particles go, 0 to 1. */
  depth?: number;
  /** Second particle colour, used for highlights, rim light and fast particles. */
  accent2?: string;
  /** Background colour. Defaults to --cg-bg, then the preset. */
  background?: string;
  /** Overall motion speed, 0 to 3. */
  speed?: number;
  /** How much the particles swirl, 0 to 2. */
  turbulence?: number;
  /** Pointer force: above 0 pushes particles away, below 0 pulls them in. -2 to 2. */
  pointerForce?: number;
  /** Size of the pointer's reach, 0.3 to 3. */
  pointerRadius?: number;
  /** 0 snaps back fast, 1 floats and overshoots. */
  inertia?: number;
  /** How fast the number forms, 0.25 to 3. */
  formSpeed?: number;
  /** Bloom strength, 0 to 2. */
  glow?: number;
  /** Film grain, 0 to 1. */
  grain?: number;
  /** 'auto' lowers resolution on slow devices. */
  quality?: 'auto' | 'low' | 'high';
  /** Freeze all motion. */
  paused?: boolean;
  /** Minimum height of the section, e.g. '100svh'. */
  height?: string;
  theme?: 'dark' | 'light';
  /** Main particle colour, also the button colour. */
  accent?: string;
  /** 'none' turns off bloom, rim light, vignette and grain. */
  decoration?: 'default' | 'none';
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

interface Palette {
  accent: string;
  accent2: string;
  background: string;
}
interface PresetDef {
  shape: WaitlistShape;
  theme: 'dark' | 'light';
  dark: Palette;
  light: Palette;
  count: number;
  particleSize: number;
  depth: number;
  speed: number;
  turbulence: number;
  pointerForce: number;
  pointerRadius: number;
  inertia: number;
  formSpeed: number;
  glow: number;
  grain: number;
}

// Tailwind class map for WaitlistHero (same design as the plain CSS version).
// Colours: your props, then --cg-* theme variables, then the preset.
// Class names are written out in full so Tailwind can find them.
const C = {
  root:
    "group/wl relative isolate overflow-clip @container grid box-border w-full min-h-[clamp(620px,100svh,940px)] bg-[color:var(--wl-bg)] text-[color:var(--wl-fg)] [font-family:var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif)] text-left [touch-action:pan-y] [-webkit-tap-highlight-color:transparent] " +
    "[--wl-c1:var(--wl-c1-prop,var(--cg-accent,var(--wl-c1-preset,#ff5a1f)))] [--wl-c2:var(--wl-c2-prop,var(--wl-c2-preset,#ffc400))] [--wl-bg:var(--wl-bg-prop,var(--cg-bg,var(--wl-bg-preset,#0b0b0c)))] [--wl-on:var(--cg-on-accent,oklch(from_var(--wl-c1)_clamp(0,(0.64_-_l)_*_1000,1)_0_0))] [--wl-focus:var(--cg-focus,var(--wl-c1))] " +
    "data-[theme=dark]:[--wl-fg:var(--cg-fg,#f4f4f5)] data-[theme=dark]:[--wl-muted:var(--cg-muted,#a3a3ab)] data-[theme=dark]:[--wl-line:color-mix(in_oklab,var(--wl-fg)_16%,transparent)] data-[theme=dark]:[--wl-error:#ff8f85] data-[theme=dark]:[--wl-glass:color-mix(in_oklab,var(--wl-bg)_55%,transparent)] data-[theme=dark]:[--wl-shade:0_22px_60px_-26px_rgb(0_0_0/0.85)] " +
    "data-[theme=light]:[--wl-fg:var(--cg-fg,#101011)] data-[theme=light]:[--wl-muted:var(--cg-muted,#57575c)] data-[theme=light]:[--wl-line:color-mix(in_oklab,var(--wl-fg)_18%,transparent)] data-[theme=light]:[--wl-error:#b3261e] data-[theme=light]:[--wl-glass:color-mix(in_oklab,var(--wl-bg)_62%,transparent)] data-[theme=light]:[--wl-shade:0_22px_60px_-30px_rgb(30_30_40/0.35)]",
  stage: 'absolute inset-0 z-0',
  canvas: 'absolute inset-0 block w-full h-full [&[hidden]]:hidden',
  still:
    'absolute inset-0 [background:radial-gradient(ellipse_36%_42%_at_60%_50%,color-mix(in_oklab,var(--wl-c2)_16%,transparent),transparent_70%),radial-gradient(circle,color-mix(in_oklab,var(--wl-c1)_75%,transparent)_0_1px,transparent_1.6px)_0_0/12px_12px] [mask:radial-gradient(ellipse_34%_40%_at_60%_50%,#000_15%,transparent_78%)] ' +
    \`[transition:opacity_.9s_cubic-bezier(0.2,0.8,0.2,1)] group-data-[renderer=webgl]/wl:opacity-0 group-data-[renderer=canvas]/wl:opacity-0 motion-reduce:[transition:none]!\`,
  frame:
    'relative z-[1] grid [grid-area:1/1] grid-rows-[auto_1fr_auto] gap-6 [padding:clamp(28px,5cqi,64px)_clamp(20px,5.5cqi,80px)_clamp(24px,4cqi,52px)] @max-[640px]:gap-4',
  copy:
    "relative self-start max-w-[min(36rem,100%)] before:content-[''] before:absolute before:[inset:-18%_-22%_-22%_-30%] before:-z-[1] before:pointer-events-none before:[background:radial-gradient(closest-side,color-mix(in_srgb,var(--wl-bg)_72%,transparent),transparent)] " +
    'group-data-[theme=dark]/wl:group-data-[decoration=default]/wl:[text-shadow:0_1px_28px_var(--wl-bg),0_0_2px_var(--wl-bg)]',
  eyebrow:
    "inline-flex items-center gap-[0.6em] m-0 text-[color:var(--wl-muted)] text-[0.75rem] font-medium before:content-[''] before:w-1.5 before:h-1.5 before:rounded-full before:bg-[color:var(--wl-c2)] before:[box-shadow:none]",
  title:
    'mt-[0.45em] mx-0 mb-0 max-w-[12ch] [font-family:var(--cg-font-display,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif)] text-[length:clamp(2.05rem,1.1rem+4.3cqi,4.75rem)] font-semibold leading-[0.98] tracking-[-0.042em] [text-wrap:balance] [overflow-wrap:normal] break-normal [hyphens:manual] ' +
    \`[transition:opacity_.7s_cubic-bezier(0.2,0.8,0.2,1),transform_.9s_cubic-bezier(0.3,1.5,0.5,1)] group-data-[state=success]/wl:opacity-[.38] @max-[640px]:max-w-[14ch] motion-reduce:[transition:none]!\`,
  text:
    'mt-[1.1em] mx-0 mb-0 max-w-[34ch] text-[color:var(--wl-muted)] text-[length:clamp(0.95rem,0.88rem+0.3cqi,1.08rem)] leading-[1.55] [text-wrap:pretty] ' +
    \`[transition:opacity_.7s_cubic-bezier(0.2,0.8,0.2,1),transform_.9s_cubic-bezier(0.3,1.5,0.5,1)] group-data-[state=success]/wl:opacity-0 group-data-[state=success]/wl:[transform:translateY(-8px)] @max-[640px]:text-[0.95rem] motion-reduce:[transition:none]!\`,
  dock:
    "relative self-end justify-self-center w-[min(100%,31rem)] text-center before:content-[''] before:absolute before:[inset:-34%_-14%_-26%] before:-z-[1] before:pointer-events-none before:[background:radial-gradient(closest-side,color-mix(in_srgb,var(--wl-bg)_86%,transparent)_55%,transparent)]",
  faces: 'grid',
  faceForm:
    \`[grid-area:1/1] min-w-0 [transition:opacity_.55s_cubic-bezier(0.2,0.8,0.2,1),transform_.8s_cubic-bezier(0.3,1.5,0.5,1),filter_.55s_cubic-bezier(0.2,0.8,0.2,1),visibility_0s_linear_0s] \` +
    'group-data-[state=success]/wl:opacity-0 group-data-[state=success]/wl:invisible group-data-[state=success]/wl:[transform:translateY(-10px)_scale(.96)] group-data-[state=success]/wl:blur-[8px] group-data-[state=success]/wl:[transition-delay:0s,0s,0s,.55s] ' +
    'motion-reduce:[transition:none]!',
  faceDone:
    \`[grid-area:1/1] min-w-0 self-end opacity-0 invisible [transform:translateY(16px)_scale(.98)] blur-[6px] [transition:opacity_.55s_cubic-bezier(0.2,0.8,0.2,1),transform_.8s_cubic-bezier(0.3,1.5,0.5,1),filter_.55s_cubic-bezier(0.2,0.8,0.2,1),visibility_0s_linear_0s] \` +
    'group-data-[state=success]/wl:opacity-100 group-data-[state=success]/wl:visible group-data-[state=success]/wl:[transform:none] group-data-[state=success]/wl:[filter:none] group-data-[state=success]/wl:[transition-delay:.9s,.9s,.9s,0s] ' +
    'motion-reduce:[transition:none]!',
  label:
    'block mt-0 mr-0 mb-[0.55rem] ml-5 text-[color:var(--wl-muted)] text-[0.72rem] font-medium text-left @max-[400px]:ml-0 @max-[400px]:text-center',
  pill:
    'flex items-center gap-1.5 p-1.5 border border-solid border-[color:var(--wl-line)] rounded-[10px] bg-[color:var(--wl-glass)] backdrop-blur-[18px] backdrop-saturate-150 [box-shadow:inset_0_1px_0_color-mix(in_oklab,var(--wl-fg)_9%,transparent),var(--wl-shade)] ' +
    \`[transition:border-color_.3s_cubic-bezier(0.2,0.8,0.2,1),box-shadow_.3s_cubic-bezier(0.2,0.8,0.2,1)] focus-within:border-[color:color-mix(in_oklab,var(--wl-focus)_70%,transparent)] focus-within:[box-shadow:0_0_0_4px_color-mix(in_oklab,var(--wl-focus)_22%,transparent),var(--wl-shade)] data-[problem]:border-[color:var(--wl-error)] \` +
    '@max-[400px]:flex-col @max-[400px]:items-stretch @max-[400px]:rounded-[16px] motion-reduce:[transition:none]! forced-colors:border-[CanvasText]',
  input:
    'flex-[1_1_auto] min-w-0 py-[0.78rem] pr-[0.4rem] pl-[1.15rem] border-0 bg-transparent text-[color:var(--wl-fg)] [font:inherit] text-base outline-none placeholder:text-[color:color-mix(in_oklab,var(--wl-muted)_85%,transparent)] @max-[400px]:py-3 @max-[400px]:px-[0.9rem] @max-[400px]:text-center',
  button:
    'group/b relative inline-flex flex-none items-center justify-center gap-[0.5em] py-[0.82rem] px-[1.3rem] border-0 rounded-[10px] bg-[color:var(--wl-c1)] text-[color:var(--wl-on)] [font:inherit] text-[0.95rem] font-semibold whitespace-nowrap cursor-pointer ' +
    \`[box-shadow:0_6px_0_rgb(0_0_0_/_0.32)] [transition:transform_.5s_cubic-bezier(0.3,1.5,0.5,1),box-shadow_.4s_cubic-bezier(0.2,0.8,0.2,1)] hover:[transform:translateY(-1px)] hover:[box-shadow:0_6px_0_rgb(0_0_0_/_0.32)] active:[transform:scale(.97)] active:[transition-duration:.12s] \` +
    'focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[color:var(--wl-focus)] data-[busy]:cursor-progress @max-[400px]:rounded-[16px] motion-reduce:[transition:none]! forced-colors:border forced-colors:border-solid forced-colors:border-[CanvasText]',
  spin: 'hidden size-3.5 border-2 border-solid border-current border-r-transparent rounded-full animate-spin [animation-duration:.8s] group-data-[busy]/b:block motion-reduce:animate-none motion-reduce:border-dotted motion-reduce:border-r-current',
  msg: 'flex justify-center items-center gap-[0.45em] min-h-[1.4em] mt-3 mx-0 mb-0 text-[color:var(--wl-muted)] text-[0.84rem] leading-[1.4] data-[problem]:text-[color:var(--wl-error)]',
  bang: 'inline-grid flex-none place-items-center w-[1.15em] h-[1.15em] border-[1.5px] border-solid border-current rounded-full text-[0.8em] font-bold',
  points:
    "flex flex-wrap justify-center gap-x-5 gap-y-[0.35rem] mt-[1.1rem] mx-0 mb-0 p-0 list-none text-[color:var(--wl-muted)] text-[0.78rem] [&>li]:inline-flex [&>li]:items-center [&>li]:gap-[0.5em] [&>li]:before:content-[''] [&>li]:before:w-1 [&>li]:before:h-1 [&>li]:before:rounded-full [&>li]:before:bg-[color:var(--wl-c2)]",
  kicker: 'm-0 text-[color:var(--wl-c2)] text-[0.72rem] font-semibold ',
  doneTitle:
    'mt-[0.45rem] mx-0 mb-0 [font-family:var(--cg-font-display,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif)] text-[1.3rem] font-semibold tracking-[-0.02em] outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-[3px] focus-visible:outline-[color:var(--wl-focus)]',
  sr: 'sr-only',
  for: 'mt-[0.4rem] mx-0 mb-0 text-[color:var(--wl-muted)] text-[0.9rem] [overflow-wrap:anywhere] [&_strong]:text-[color:var(--wl-fg)] [&_strong]:font-medium',
  ticketText: 'max-w-[36ch] mt-[0.35rem] mx-auto mb-0 text-[color:var(--wl-muted)] text-[0.88rem] leading-[1.5]',
  after: 'flex flex-wrap justify-center items-center gap-x-4 gap-y-[0.6rem] mt-4',
  sample: 'py-[0.3em] px-[0.75em] border border-solid border-[color:var(--wl-line)] rounded-[10px] text-[color:var(--wl-muted)] text-[0.7rem] ',
  again:
    'inline-flex items-center min-h-11 py-0 px-[0.2em] border-0 bg-transparent text-[color:var(--wl-fg)] [font:inherit] text-[0.88rem] underline [text-decoration-color:color-mix(in_oklab,var(--wl-fg)_40%,transparent)] underline-offset-[0.25em] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[color:var(--wl-focus)]',
};

export const WAITLIST_PRESETS: Record<WaitlistPreset, PresetDef> = {
  stardust: {
    shape: 'nebula',
    theme: 'dark',
    dark: { accent: '#FF5A1F', accent2: '#FFC400', background: '#0B0B0C' },
    light: { accent: '#FF5A1F', accent2: '#B3360B', background: '#F0F0EF' },
    count: 60000, particleSize: 1, depth: 0.6, speed: 1, turbulence: 0.6, pointerForce: 1, pointerRadius: 1, inertia: 0.5, formSpeed: 1, glow: 1, grain: 0.35,
  },
  aurora: {
    shape: 'wave',
    theme: 'dark',
    dark: { accent: '#3FF0C6', accent2: '#9C7CFF', background: '#03080A' },
    light: { accent: '#0A6B57', accent2: '#5A3ED4', background: '#ECF3F0' },
    count: 72000, particleSize: 0.9, depth: 0.45, speed: 0.8, turbulence: 0.35, pointerForce: 1.3, pointerRadius: 1.2, inertia: 0.65, formSpeed: 0.9, glow: 1.25, grain: 0.3,
  },
  signal: {
    shape: 'ring',
    theme: 'dark',
    dark: { accent: '#EAF6FF', accent2: '#2EC4FF', background: '#02040A' },
    light: { accent: '#0B1A2A', accent2: '#0A7CFF', background: '#F0F3F7' },
    count: 50000, particleSize: 1.1, depth: 0.7, speed: 1.2, turbulence: 0.25, pointerForce: -0.9, pointerRadius: 0.9, inertia: 0.35, formSpeed: 1.3, glow: 1.5, grain: 0.25,
  },
  ink: {
    shape: 'vortex',
    theme: 'light',
    dark: { accent: '#EEE8DE', accent2: '#FF6A3D', background: '#0E0D0C' },
    light: { accent: '#17140F', accent2: '#DD4A1C', background: '#F2EEE6' },
    count: 45000, particleSize: 1.25, depth: 0.5, speed: 0.9, turbulence: 0.7, pointerForce: 1.1, pointerRadius: 1, inertia: 0.55, formSpeed: 1, glow: 0.6, grain: 0.5,
  },
};

const SHAPES: WaitlistShape[] = ['nebula', 'ring', 'wave', 'vortex'];
const EMAIL = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const num = (v: unknown, fallback: number, lo: number, hi: number) => (typeof v === 'number' && Number.isFinite(v) ? clamp(v, lo, hi) : fallback);

/* ------------------------------------------------------------------ */
/* Shaders                                                              */
/* ------------------------------------------------------------------ */

const FULL_VS = \`#version 300 es
out vec2 vUv;
void main(){
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  vUv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}\`;

// Particle physics: each texel is one particle. Springs pull it home (a shape, or a
// point of the number), a divergence-free flow swirls it, the pointer and shockwaves push it.
const SIM_FS = \`#version 300 es
precision highp float;
precision highp sampler2D;
uniform sampler2D uPos, uVel, uSeed, uTarget;
uniform float uTime, uDt, uMode, uTurb, uK, uC, uForm, uScroll, uShockAmp, uPRad, uPForce;
uniform vec3 uRayO, uRayD, uPVel;
uniform vec4 uShock;
uniform vec2 uGrid;
layout(location = 0) out vec4 oPos;
layout(location = 1) out vec4 oVel;
#define TAU 6.2831853
vec3 rotX(vec3 p, float a){ float c = cos(a), s = sin(a); return vec3(p.x, c*p.y - s*p.z, s*p.y + c*p.z); }
vec3 rotZ(vec3 p, float a){ float c = cos(a), s = sin(a); return vec3(c*p.x - s*p.y, s*p.x + c*p.y, p.z); }
vec4 home(vec4 s, vec2 uv, float t){
  int m = int(uMode + 0.5);
  if (m == 0) {
    // Three slow spiral arms with a loose halo: structure you can read, not a fuzzy ball.
    float r = pow(s.x, 0.45) * 1.55;
    float arm = floor(s.w * 3.0) / 3.0 * TAU;
    float halo = step(0.72, fract(s.w * 3.0));
    float th = mix(arm + r * 2.3 + (s.y - 0.5) * (0.55 + r * 0.35), s.y * TAU, halo) + t * (0.16 / (0.35 + r));
    float ph = acos(clamp(2.0 * s.z - 1.0, -1.0, 1.0));
    float thick = mix(0.18 + 0.2 * (1.0 - r / 1.55), 0.62, halo);
    vec3 p = r * vec3(cos(th) * mix(1.0, sin(ph), halo), cos(ph) * thick, sin(th) * mix(1.0, sin(ph), halo));
    vec3 w = vec3(sin(p.y * 2.4 + t * 0.31 + 1.3), sin(p.z * 2.2 - t * 0.27), sin(p.x * 2.6 + t * 0.23 + 2.1));
    p += w * 0.26 * r;
    p *= 1.0 + 0.045 * sin(t * 0.7 - r * 2.4);
    return vec4(rotZ(p, 0.35), 1.0);
  }
  if (m == 1) {
    float g = s.x + s.z - 1.0;
    float halo = step(0.86, s.w);
    float R = mix(1.38 + g * 0.22, 1.95 + g * 0.07, halo);
    float a = s.y * TAU + t * 0.34 / (R * R * 0.6);
    float h = (fract(s.w * 7.31) - 0.5) * mix(0.08, 0.02, halo) + sin(a * 3.0 + t) * 0.02;
    vec3 p = vec3(cos(a) * R, h, sin(a) * R);
    if (s.w < 0.06) { p *= 0.2 + s.x * 0.45; p.y += (s.z - 0.5) * 0.35; }
    p = rotX(p, 1.12);
    return vec4(rotZ(p, -0.32), 1.0);
  }
  if (m == 2) {
    float x = (uv.x - 0.5) * 7.4, z = (uv.y - 0.5) * 4.8;
    float y = 0.22 * sin(x * 1.1 + t * 0.8) + 0.16 * sin(z * 1.9 - t * 0.6 + x * 0.5) + 0.07 * sin((x - z) * 3.1 + t * 1.4);
    vec3 p = rotX(vec3(x, y, z), 0.42);
    p.y -= 0.1;
    float vis = smoothstep(0.0, 0.1, uv.x) * smoothstep(1.0, 0.9, uv.x) * smoothstep(0.0, 0.12, uv.y) * smoothstep(1.0, 0.88, uv.y);
    return vec4(p, vis);
  }
  float hh = fract(s.x + t * 0.045);
  float rad = (0.16 + hh * hh * 1.4) * (0.84 + s.z * 0.32);
  float a = s.y * TAU - t * (0.9 / (rad + 0.25)) + hh * 7.0;
  vec3 p = rotX(vec3(cos(a) * rad, (hh - 0.55) * 3.0, sin(a) * rad), 0.24);
  return vec4(p, smoothstep(0.0, 0.12, hh) * smoothstep(1.0, 0.8, hh));
}
void main(){
  ivec2 ij = ivec2(gl_FragCoord.xy);
  vec4 P = texelFetch(uPos, ij, 0), V = texelFetch(uVel, ij, 0), S = texelFetch(uSeed, ij, 0), T = texelFetch(uTarget, ij, 0);
  vec4 H = home(S, (vec2(ij) + 0.5) / uGrid, uTime);
  float f = clamp(uForm * 1.6 - S.w * 0.6, 0.0, 1.0);
  f = f * f * (3.0 - 2.0 * f);
  vec3 aside = H.xyz * 1.7 + normalize(H.xyz + 1e-4) * 0.4 + vec3(0.0, 0.0, -1.4);
  vec3 h = mix(H.xyz, mix(aside, T.xyz, T.w), f);
  float vis = mix(H.w, mix(0.4, 1.0, T.w), f);
  float k = uK * (1.0 + f * T.w * 1.4);
  vec3 acc = (h - P.xyz) * k - V.xyz * uC;
  vec3 q = P.xyz * 1.3;
  float tt = uTime * 0.6;
  vec3 fl = vec3(sin(q.y * 1.7 + tt) + sin(q.z * 2.3 - tt * 0.7), sin(q.z * 1.9 + tt * 0.8) + sin(q.x * 2.1 + tt * 0.5), sin(q.x * 1.6 - tt * 0.75) + sin(q.y * 2.6 + tt * 0.6));
  acc += fl * uTurb * (0.35 + abs(uScroll) * 1.2) * (1.0 - f * T.w * 0.85);
  vec3 w = P.xyz - uRayO;
  vec3 dv = w - uRayD * dot(w, uRayD);
  float d = length(dv);
  float fall = exp(-d * d / (uPRad * uPRad));
  acc += dv / (d + 1e-3) * fall * uPForce * 7.0 + uPVel * fall * 2.6;
  if (uShockAmp > 0.0) {
    vec3 so = P.xyz - uShock.xyz;
    float sd = length(so);
    float sh = (sd - uShock.w * 3.4) / 0.34;
    acc += so / (sd + 1e-3) * exp(-sh * sh) * uShockAmp * 24.0;
  }
  acc.y += uScroll * (0.4 + S.z) * 1.5;
  vec3 v = V.xyz + acc * uDt;
  oPos = vec4(P.xyz + v * uDt, 1.0);
  oVel = vec4(v, vis);
}\`;

// Each particle is a point sprite shaded as a tiny lit sphere, softened by depth of field.
const DRAW_VS = \`#version 300 es
precision highp float;
precision highp sampler2D;
uniform sampler2D uPos, uVel, uSeed;
uniform int uSide;
uniform mat4 uPV, uView;
uniform float uShift, uSize, uDof, uFocus, uScale;
uniform vec3 uC1, uC2;
out vec3 vCol;
out float vA, vBlur, vPx;
void main(){
  ivec2 ij = ivec2(gl_VertexID % uSide, gl_VertexID / uSide);
  vec4 P = texelFetch(uPos, ij, 0), V = texelFetch(uVel, ij, 0), S = texelFetch(uSeed, ij, 0);
  vec4 vp = uView * vec4(P.xyz, 1.0);
  float z = max(-vp.z, 0.2);
  vec4 cp = uPV * vec4(P.xyz, 1.0);
  cp.x += uShift * cp.w;
  gl_Position = cp;
  float base = uSize * (0.55 + S.z * S.z * 1.7) * uScale / z;
  float coc = uDof * abs(z - uFocus) * uScale * 0.011;
  float px = clamp(sqrt(base * base + coc * coc), 1.25, 56.0);
  gl_PointSize = px;
  vPx = px;
  vBlur = clamp(coc / px, 0.0, 1.0);
  float heat = smoothstep(0.5, 3.2, length(V.xyz));
  float hl = step(fract(S.y * 13.7), 0.11);
  vCol = mix(uC1, uC2, clamp(hl * 0.9 + heat, 0.0, 1.0));
  float energy = clamp(base * base / (px * px), 0.03, 1.0);
  vA = V.w * energy * smoothstep(uFocus * 2.8, uFocus * 0.65, z) * (0.55 + 0.45 * S.x);
}\`;

const DRAW_FS = \`#version 300 es
precision highp float;
in vec3 vCol;
in float vA, vBlur, vPx;
uniform vec3 uC2;
uniform float uGain, uLight, uRim;
out vec4 o;
void main(){
  vec2 q = gl_PointCoord * 2.0 - 1.0;
  float r2 = dot(q, q);
  if (r2 > 1.0) discard;
  float r = sqrt(r2);
  vec3 n = vec3(q.x, -q.y, sqrt(1.0 - r2));
  vec3 L = normalize(vec3(-0.45, 0.65, 0.62));
  float dif = max(dot(n, L), 0.0);
  float spec = pow(max(dot(reflect(-L, n), vec3(0.0, 0.0, 1.0)), 0.0), 28.0);
  float rim = pow(1.0 - n.z, 2.2) * uRim;
  vec3 lit = uLight > 0.5
    ? vCol * (0.6 + 0.5 * dif) + vec3(spec) * 0.45 + uC2 * rim * 0.6
    : vCol * (0.28 + 0.85 * dif) + vec3(spec) * 0.8 + uC2 * rim * 0.9;
  float aa = 2.2 / max(vPx, 1.0);
  float disc = 1.0 - smoothstep(1.0 - aa, 1.0, r);
  float soft = exp(-r2 * 3.2) * (1.0 - smoothstep(0.8, 1.0, r));
  float a = mix(disc, soft, vBlur) * vA * uGain;
  o = vec4(mix(lit, vCol, vBlur) * a, a);
}\`;

const PRE_FS = \`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform vec2 uTexel;
uniform float uLight;
out vec4 o;
void main(){
  vec4 s = (texture(uTex, vUv + uTexel * vec2(-0.5, -0.5)) + texture(uTex, vUv + uTexel * vec2(0.5, -0.5)) + texture(uTex, vUv + uTexel * vec2(-0.5, 0.5)) + texture(uTex, vUv + uTexel * vec2(0.5, 0.5))) * 0.25;
  if (uLight > 0.5) { o = s; return; }
  float l = max(s.r, max(s.g, s.b));
  o = vec4(s.rgb * (max(l - 0.18, 0.0) / max(l, 1e-4)), 0.0);
}\`;

const BLUR_FS = \`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform vec2 uDir;
out vec4 o;
void main(){
  vec4 c = texture(uTex, vUv) * 0.2270270;
  c += (texture(uTex, vUv + uDir * 1.3846154) + texture(uTex, vUv - uDir * 1.3846154)) * 0.3162162;
  c += (texture(uTex, vUv + uDir * 3.2307692) + texture(uTex, vUv - uDir * 3.2307692)) * 0.0702703;
  o = c;
}\`;

// Bloom, tone mapping, a faint atmosphere behind the cloud, vignette, film grain and dither.
const COMP_FS = \`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uScene, uB1, uB2;
uniform vec3 uBg, uC2;
uniform vec2 uRes;
uniform float uLight, uGlow, uGrain, uTime, uDeco, uShift;
out vec4 o;
float hash(vec2 p){ p = fract(p * vec2(443.897, 441.423)); p += dot(p, p.yx + 19.19); return fract((p.x + p.y) * p.x); }
void main(){
  vec4 s = texture(uScene, vUv);
  vec4 b = texture(uB1, vUv) * 0.6 + texture(uB2, vUv) * 0.8;
  vec2 asp = vec2(uRes.x / uRes.y, 1.0);
  vec2 d = (vUv - vec2(0.5 + uShift * 0.5, 0.5)) * asp;
  float vig = smoothstep(0.35, 1.3, length((vUv - 0.5) * asp)) * uDeco;
  vec3 c;
  if (uLight < 0.5) {
    vec3 e = s.rgb + b.rgb * uGlow * 1.7;
    e = 1.0 - exp(-e * 1.15);
    vec3 bg = uBg + uC2 * 0.05 * uDeco * exp(-dot(d, d) * 2.4);
    c = bg + e * (1.0 - bg * 0.6);
    c *= 1.0 - vig * 0.3;
  } else {
    float cov = 1.0 - exp(-s.a * 1.5);
    vec3 pc = s.rgb / max(s.a, 1e-4);
    float bc = 1.0 - exp(-b.a * 0.8);
    vec3 bcol = b.rgb / max(b.a, 1e-4);
    c = mix(uBg, bcol, bc * 0.2 * uGlow);
    c = mix(c, pc, cov);
    c *= 1.0 - vig * 0.08;
  }
  c += (hash(gl_FragCoord.xy + fract(uTime * 7.31) * vec2(97.0, 57.0)) - 0.5) * uGrain * 0.075;
  c += (hash(gl_FragCoord.yx * 1.37 + 3.1) - 0.5) / 255.0;
  o = vec4(clamp(c, 0.0, 1.0), 1.0);
}\`;

/* ------------------------------------------------------------------ */
/* Small maths                                                          */
/* ------------------------------------------------------------------ */

type Vec3 = [number, number, number];
const cross = (a: Vec3, b: Vec3): Vec3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = (a: Vec3): Vec3 => {
  const l = Math.hypot(a[0], a[1], a[2]) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};
const dot = (a: Vec3, b: Vec3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

function lookAt(eye: Vec3, up: Vec3) {
  const z = norm(eye);
  const x = norm(cross(up, z));
  const y = cross(z, x);
  return new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, eye), -dot(y, eye), -dot(z, eye), 1]);
}
function perspective(fov: number, aspect: number, near: number, far: number) {
  const f = 1 / Math.tan(fov / 2);
  const nf = 1 / (near - far);
  return new Float32Array([f / aspect, 0, 0, 0, 0, f, 0, 0, 0, 0, (far + near) * nf, -1, 0, 0, 2 * far * near * nf, 0]);
}
function mul(a: Float32Array, b: Float32Array) {
  const o = new Float32Array(16);
  for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o[c * 4 + r] = a[r]! * b[c * 4]! + a[4 + r]! * b[c * 4 + 1]! + a[8 + r]! * b[c * 4 + 2]! + a[12 + r]! * b[c * 4 + 3]!;
  return o;
}

let colorCtx: CanvasRenderingContext2D | null = null;
/** Any CSS colour to 0..1 RGB. */
function rgb(css: string, fallback: Vec3): Vec3 {
  if (!css || !css.trim()) return fallback;
  colorCtx = colorCtx || document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  if (!colorCtx) return fallback;
  colorCtx.clearRect(0, 0, 1, 1);
  colorCtx.fillStyle = '#000';
  colorCtx.fillStyle = css.trim();
  colorCtx.fillRect(0, 0, 1, 1);
  const d = colorCtx.getImageData(0, 0, 1, 1).data;
  return [d[0]! / 255, d[1]! / 255, d[2]! / 255];
}
const luma = (c: Vec3) => 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];

/* ------------------------------------------------------------------ */
/* Target: the number, as points                                        */
/* ------------------------------------------------------------------ */

/** Points inside the glyphs, scaled so the longer side is 1 and centred, plus width / height. */
function glyphPoints(text: string, font: string): { pts: Float32Array; edges: Float32Array; aspect: number } | null {
  const c = document.createElement('canvas');
  const H = 280;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  if (!ctx) return null;
  const f = \`700 \${Math.round(H * 0.8)}px \${font}\`;
  const tick = text === '✓';
  ctx.font = f;
  const w = tick ? H : Math.ceil(ctx.measureText(text).width) + 24;
  c.width = Math.min(4096, Math.max(40, w));
  c.height = H;
  ctx.fillStyle = '#fff';
  ctx.strokeStyle = '#fff';
  if (tick) {
    ctx.lineWidth = H * 0.13;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(c.width * 0.16, H * 0.52);
    ctx.lineTo(c.width * 0.4, H * 0.76);
    ctx.lineTo(c.width * 0.86, H * 0.24);
    ctx.stroke();
  } else {
    ctx.font = f;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, c.width / 2, H * 0.53);
  }
  const data = ctx.getImageData(0, 0, c.width, H).data;
  let minX = c.width, maxX = 0, minY = H, maxY = 0;
  const xs: number[] = [];
  const es: number[] = [];
  const at = (x: number, y: number) => x >= 0 && y >= 0 && x < c.width && y < H && data[(y * c.width + x) * 4 + 3]! > 140;
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < c.width; x++) {
      if (data[(y * c.width + x) * 4 + 3]! > 140) {
        xs.push(x, y);
        if (!at(x - 2, y) || !at(x + 2, y) || !at(x, y - 2) || !at(x, y + 2)) es.push(x, y);
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  if (!xs.length) return null;
  const bw = Math.max(1, maxX - minX), bh = Math.max(1, maxY - minY);
  const s = Math.max(bw, bh);
  const map = (src: number[]) => {
    const out = new Float32Array(src.length);
    for (let i = 0; i < src.length; i += 2) {
      out[i] = (src[i]! - (minX + bw / 2)) / s;
      out[i + 1] = -(src[i + 1]! - (minY + bh / 2)) / s;
    }
    return out;
  };
  return { pts: map(xs), edges: map(es), aspect: bw / bh };
}

/* ------------------------------------------------------------------ */
/* Engine                                                               */
/* ------------------------------------------------------------------ */

interface EngineParams {
  mode: number;
  count: number;
  size: number;
  depth: number;
  c1: Vec3;
  c2: Vec3;
  bg: Vec3;
  speed: number;
  turb: number;
  pForce: number;
  pRad: number;
  inertia: number;
  formSpeed: number;
  glow: number;
  grain: number;
  quality: 'auto' | 'low' | 'high';
  paused: boolean;
  deco: boolean;
  reduced: boolean;
}

interface Engine {
  set(p: EngineParams): void;
  setTarget(text: string | null, font: string): void;
  pointer(x: number, y: number, active: boolean): void;
  shock(x: number, y: number): void;
  scroll(dy: number): void;
  visible(v: boolean): void;
  resize(): void;
  destroy(): void;
}

type GL = WebGL2RenderingContext;

function compile(gl: GL, vs: string, fs: string) {
  const p = gl.createProgram();
  if (!p) return null;
  for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]] as const) {
    const s = gl.createShader(type);
    if (!s) return null;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      console.warn('WaitlistHero shader:', gl.getShaderInfoLog(s));
      return null;
    }
    gl.attachShader(p, s);
    gl.deleteShader(s);
  }
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
    console.warn('WaitlistHero link:', gl.getProgramInfoLog(p));
    return null;
  }
  const loc = new Map<string, WebGLUniformLocation | null>();
  return {
    p,
    u: (name: string) => {
      if (!loc.has(name)) loc.set(name, gl.getUniformLocation(p, name));
      return loc.get(name) ?? null;
    },
  };
}
type Prog = NonNullable<ReturnType<typeof compile>>;

/** True when this browser can run the particle renderer (WebGL2 with float render targets). */
function webglReady() {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return false;
    const ok = !!(gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float'));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return ok;
  } catch {
    return false;
  }
}

function createEngine(canvas: HTMLCanvasElement): Engine | null {
  const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, depth: false, stencil: false, premultipliedAlpha: false, powerPreference: 'high-performance' });
  if (!gl) return null;
  const full = gl.getExtension('EXT_color_buffer_float');
  const half = full ? null : gl.getExtension('EXT_color_buffer_half_float');
  if (!full && !half) return null;
  const SIM_FMT = full ? gl.RGBA32F : gl.RGBA16F;

  const sim0 = compile(gl, FULL_VS, SIM_FS);
  const draw0 = compile(gl, DRAW_VS, DRAW_FS);
  const pre0 = compile(gl, FULL_VS, PRE_FS);
  const blur0 = compile(gl, FULL_VS, BLUR_FS);
  const comp0 = compile(gl, FULL_VS, COMP_FS);
  if (!sim0 || !draw0 || !pre0 || !blur0 || !comp0) return null;
  const P = { sim: sim0, draw: draw0, pre: pre0, blur: blur0, comp: comp0 };
  const vao = gl.createVertexArray();

  const textures = new Set<WebGLTexture>();
  const fbos = new Set<WebGLFramebuffer>();
  const tex = (w: number, h: number, ifmt: number, data: Float32Array | null, linear = false) => {
    const t = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, t ?? null);
    gl.texImage2D(gl.TEXTURE_2D, 0, ifmt, w, h, 0, gl.RGBA, gl.FLOAT, data);
    const f = linear ? gl.LINEAR : gl.NEAREST;
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, f);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, f);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    textures.add(t);
    return t;
  };
  const fbo = (...ts: WebGLTexture[]) => {
    const f = gl.createFramebuffer()!;
    gl.bindFramebuffer(gl.FRAMEBUFFER, f);
    ts.forEach((t, i) => gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0 + i, gl.TEXTURE_2D, t, 0));
    gl.drawBuffers(ts.map((_, i) => gl.COLOR_ATTACHMENT0 + i));
    fbos.add(f);
    return f;
  };
  const drop = (ts: WebGLTexture[], fs: WebGLFramebuffer[]) => {
    ts.forEach((t) => {
      gl.deleteTexture(t);
      textures.delete(t);
    });
    fs.forEach((f) => {
      gl.deleteFramebuffer(f);
      fbos.delete(f);
    });
  };

  // ---- state -------------------------------------------------------------
  let params: EngineParams | null = null;
  let key = '';
  let side = 0;
  let total = 0;
  let ping = 0;
  let sim: { pos: WebGLTexture[]; vel: WebGLTexture[]; fb: WebGLFramebuffer[]; seed: WebGLTexture; target: WebGLTexture } | null = null;
  let W = 0, H = 0;
  let rt: { scene: WebGLTexture; sceneFb: WebGLFramebuffer; t: WebGLTexture[]; f: WebGLFramebuffer[]; sizes: [number, number][] } | null = null;
  let targetPts: { pts: Float32Array; edges: Float32Array; aspect: number } | null = null;
  let targetOn = false;
  let form = 0;
  let simTime = 7;
  let last = 0;
  let raf = 0;
  let onScreen = true;
  let renderScale = 1;
  let countScale = 1;
  let drawCount = 0;
  let frameAvg = 1 / 60;
  let frames = 0;
  const ptr = { x: 0, y: 0, tx: 0, ty: 0, active: 0, target: 0, world: [0, 0, 0] as Vec3, wvel: [0, 0, 0] as Vec3 };
  const cam = { yaw: 0, pitch: 0, shift: 0, dist: 5.4, fov: 0.66, aspect: 1, view: new Float32Array(16), pv: new Float32Array(16), eye: [0, 0, 5] as Vec3, hh: 1 };
  let shock = { o: [0, 0, 0] as Vec3, age: 99, amp: 0 };
  let scrollV = 0;
  let scrollTarget = 0;

  const uploadTarget = () => {
    if (!sim) return;
    const data = new Float32Array(total * 4);
    if (targetPts && targetOn) {
      const n = targetPts.pts.length / 2;
      // Fit the number in the middle of the frame: wide on desktop, narrower on phones.
      const hw = cam.hh * cam.aspect;
      const a = targetPts.aspect;
      const fill = cam.aspect < 0.8 ? 0.86 : 0.64;
      const S = a >= 1 ? Math.min(hw * 2 * fill, cam.hh * 0.56 * a) : cam.hh * 0.56;
      const edges = targetPts.edges;
      const ne = edges.length / 2;
      for (let i = 0; i < total; i++) {
        if (Math.random() > 0.62) continue;
        // A third of the points trace the outline, so the digits stay crisp.
        const fromEdge = ne > 0 && Math.random() < 0.34;
        const src = fromEdge ? edges : targetPts.pts;
        const j = Math.floor(Math.random() * (fromEdge ? ne : n)) * 2;
        data[i * 4] = (src[j]! + (Math.random() - 0.5) * 0.004) * S;
        data[i * 4 + 1] = (src[j + 1]! + (Math.random() - 0.5) * 0.004) * S - cam.hh * 0.04;
        data[i * 4 + 2] = (Math.random() - 0.5) * 0.14;
        data[i * 4 + 3] = 1;
      }
    }
    gl.bindTexture(gl.TEXTURE_2D, sim.target);
    gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, side, side, gl.RGBA, gl.FLOAT, data);
  };

  const alloc = (count: number) => {
    if (sim) drop([...sim.pos, ...sim.vel, sim.seed, sim.target], sim.fb);
    side = Math.ceil(Math.sqrt(count));
    total = side * side;
    const seeds = new Float32Array(total * 4);
    const pos = new Float32Array(total * 4);
    for (let i = 0; i < total; i++) {
      for (let k = 0; k < 4; k++) seeds[i * 4 + k] = Math.random();
      // Start on a wide shell so the cloud gathers itself on load.
      const u = Math.random() * 2 - 1, a = Math.random() * Math.PI * 2, r = 3.2 + Math.random() * 3.5;
      const q = Math.sqrt(1 - u * u);
      pos[i * 4] = Math.cos(a) * q * r;
      pos[i * 4 + 1] = u * r;
      pos[i * 4 + 2] = Math.sin(a) * q * r - 1.5;
      pos[i * 4 + 3] = 1;
    }
    const zero = new Float32Array(total * 4);
    const p0 = tex(side, side, SIM_FMT, pos), p1 = tex(side, side, SIM_FMT, pos);
    const v0 = tex(side, side, SIM_FMT, zero), v1 = tex(side, side, SIM_FMT, zero);
    sim = { pos: [p0, p1], vel: [v0, v1], fb: [fbo(p0, v0), fbo(p1, v1)], seed: tex(side, side, gl.RGBA32F, seeds), target: tex(side, side, gl.RGBA32F, zero) };
    ping = 0;
    uploadTarget();
  };

  const allocRt = () => {
    if (rt) drop([rt.scene, ...rt.t], [rt.sceneFb, ...rt.f]);
    const scene = tex(W, H, gl.RGBA16F, null, true);
    const q = (s: number): [number, number] => [Math.max(1, W >> s), Math.max(1, H >> s)];
    const sizes = [q(1), q(2), q(2), q(3), q(3)];
    const t = sizes.map(([w, h]) => tex(w, h, gl.RGBA16F, null, true));
    rt = { scene, sceneFb: fbo(scene), t, f: t.map((x) => fbo(x)), sizes };
  };

  const updateCamera = (t: number) => {
    const aspect = W / Math.max(1, H);
    cam.aspect = aspect;
    cam.dist = 5.4 * Math.pow(Math.max(1, 1.3 / aspect), 0.85);
    cam.hh = Math.tan(cam.fov / 2) * cam.dist;
    const drift = params && !params.reduced ? Math.sin(t * 0.07) * 0.12 : 0;
    const yaw = cam.yaw + drift;
    const pitch = cam.pitch + 0.06;
    const eye: Vec3 = [Math.sin(yaw) * Math.cos(pitch) * cam.dist, Math.sin(pitch) * cam.dist, Math.cos(yaw) * Math.cos(pitch) * cam.dist];
    cam.eye = eye;
    cam.view = lookAt(eye, [0, 1, 0]);
    cam.pv = mul(perspective(cam.fov, aspect, 0.1, 60), cam.view);
    cam.shift = (aspect > 1.25 ? 0.16 : 0) * (1 - form);
  };

  /** Ray from the camera through a point in normalised device space. */
  const ray = (nx: number, ny: number): [Vec3, Vec3] => {
    const v = cam.view;
    const th = Math.tan(cam.fov / 2);
    const x = (nx - cam.shift) * th * cam.aspect, y = ny * th;
    const d = norm([v[0]! * x + v[1]! * y - v[2]!, v[4]! * x + v[5]! * y - v[6]!, v[8]! * x + v[9]! * y - v[10]!]);
    return [cam.eye, d];
  };
  const onPlane = (nx: number, ny: number): Vec3 => {
    const [o, d] = ray(nx, ny);
    const n = norm(cam.eye);
    const t = -dot(o, n) / (dot(d, n) || -1);
    return [o[0] + d[0] * t, o[1] + d[1] * t, o[2] + d[2] * t];
  };

  const fullDraw = () => gl.drawArrays(gl.TRIANGLES, 0, 3);

  const step = (dt: number) => {
    if (!sim || !params) return;
    const p = params;
    const read = ping, write = 1 - ping;
    gl.bindFramebuffer(gl.FRAMEBUFFER, sim.fb[write]!);
    gl.viewport(0, 0, side, side);
    gl.disable(gl.BLEND);
    gl.useProgram(P.sim.p);
    const u = P.sim.u;
    [sim.pos[read], sim.vel[read], sim.seed, sim.target].forEach((t, i) => {
      gl.activeTexture(gl.TEXTURE0 + i);
      gl.bindTexture(gl.TEXTURE_2D, t ?? null);
    });
    gl.uniform1i(u('uPos'), 0);
    gl.uniform1i(u('uVel'), 1);
    gl.uniform1i(u('uSeed'), 2);
    gl.uniform1i(u('uTarget'), 3);
    gl.uniform2f(u('uGrid'), side, side);
    gl.uniform1f(u('uTime'), simTime);
    gl.uniform1f(u('uDt'), dt);
    gl.uniform1f(u('uMode'), p.mode);
    gl.uniform1f(u('uTurb'), p.turb);
    gl.uniform1f(u('uK'), 30 + (6 - 30) * p.inertia);
    gl.uniform1f(u('uC'), 8.5 + (2.3 - 8.5) * p.inertia);
    gl.uniform1f(u('uForm'), form);
    gl.uniform1f(u('uScroll'), scrollV);
    const [o, d] = ray(ptr.x, ptr.y);
    gl.uniform3f(u('uRayO'), o[0], o[1], o[2]);
    gl.uniform3f(u('uRayD'), d[0], d[1], d[2]);
    gl.uniform1f(u('uPRad'), 0.12 + p.pRad * 0.42);
    gl.uniform1f(u('uPForce'), p.pForce * ptr.active);
    gl.uniform3f(u('uPVel'), ptr.wvel[0] * ptr.active, ptr.wvel[1] * ptr.active, ptr.wvel[2] * ptr.active);
    gl.uniform4f(u('uShock'), shock.o[0], shock.o[1], shock.o[2], shock.age);
    gl.uniform1f(u('uShockAmp'), shock.age < 2.4 ? shock.amp * (1 - shock.age / 2.4) : 0);
    gl.bindVertexArray(vao);
    fullDraw();
    ping = write;
  };

  const render = () => {
    if (!sim || !rt || !params) return;
    const p = params;
    const light = luma(p.bg) > 0.5;
    // 1. particles into the HDR scene buffer (additive: colour in rgb, coverage in alpha)
    gl.bindFramebuffer(gl.FRAMEBUFFER, rt.sceneFb);
    gl.viewport(0, 0, W, H);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE);
    gl.useProgram(P.draw.p);
    let u = P.draw.u;
    [sim.pos[ping], sim.vel[ping], sim.seed].forEach((t, i) => {
      gl.activeTexture(gl.TEXTURE0 + i);
      gl.bindTexture(gl.TEXTURE_2D, t ?? null);
    });
    gl.uniform1i(u('uPos'), 0);
    gl.uniform1i(u('uVel'), 1);
    gl.uniform1i(u('uSeed'), 2);
    gl.uniform1i(u('uSide'), side);
    gl.uniformMatrix4fv(u('uPV'), false, cam.pv);
    gl.uniformMatrix4fv(u('uView'), false, cam.view);
    gl.uniform1f(u('uShift'), cam.shift);
    gl.uniform1f(u('uScale'), H / (2 * Math.tan(cam.fov / 2)));
    gl.uniform1f(u('uSize'), 0.0105 * p.size * Math.sqrt(cam.dist / 5.4));
    gl.uniform1f(u('uDof'), p.depth * (1 - form * 0.55));
    gl.uniform1f(u('uFocus'), cam.dist);
    gl.uniform3f(u('uC1'), p.c1[0], p.c1[1], p.c1[2]);
    gl.uniform3f(u('uC2'), p.c2[0], p.c2[1], p.c2[2]);
    // Keep brightness steady whatever the count and screen size.
    const density = (drawCount * 0.00001) / Math.max(0.3, (W * H) / 1.4e6);
    gl.uniform1f(u('uGain'), (light ? 0.7 : 0.4) / Math.max(0.6, Math.sqrt(density)));
    gl.uniform1f(u('uLight'), light ? 1 : 0);
    gl.uniform1f(u('uRim'), p.deco ? 1 : 0);
    gl.bindVertexArray(vao);
    gl.drawArrays(gl.POINTS, 0, drawCount);
    gl.disable(gl.BLEND);

    // 2. bloom: bright pass, then two blurred levels
    const r = rt;
    const pass = (prog: Prog, src: WebGLTexture, dst: number, setup: (u: Prog['u']) => void) => {
      gl.bindFramebuffer(gl.FRAMEBUFFER, r.f[dst]!);
      gl.viewport(0, 0, r.sizes[dst]![0], r.sizes[dst]![1]);
      gl.useProgram(prog.p);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, src);
      gl.uniform1i(prog.u('uTex'), 0);
      setup(prog.u);
      fullDraw();
    };
    const bloom = p.deco && p.glow > 0;
    if (bloom) {
      pass(P.pre, r.scene, 0, (u) => {
        gl.uniform2f(u('uTexel'), 1 / W, 1 / H);
        gl.uniform1f(u('uLight'), light ? 1 : 0);
      });
      const blur = (src: number, dst: number, dx: number, dy: number) => pass(P.blur, r.t[src]!, dst, (u) => gl.uniform2f(u('uDir'), dx / r.sizes[dst]![0], dy / r.sizes[dst]![1]));
      blur(0, 1, 1, 0);
      blur(1, 2, 0, 1);
      blur(2, 3, 1, 0);
      blur(3, 4, 0, 1);
      blur(4, 3, 2, 0);
      blur(3, 4, 0, 2);
    }

    // 3. composite to the screen
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, W, H);
    gl.useProgram(P.comp.p);
    u = P.comp.u;
    [r.scene, r.t[2], r.t[4]].forEach((t, i) => {
      gl.activeTexture(gl.TEXTURE0 + i);
      gl.bindTexture(gl.TEXTURE_2D, t ?? null);
    });
    gl.uniform1i(u('uScene'), 0);
    gl.uniform1i(u('uB1'), 1);
    gl.uniform1i(u('uB2'), 2);
    gl.uniform3f(u('uBg'), p.bg[0], p.bg[1], p.bg[2]);
    gl.uniform3f(u('uC2'), p.c2[0], p.c2[1], p.c2[2]);
    gl.uniform2f(u('uRes'), W, H);
    gl.uniform1f(u('uLight'), light ? 1 : 0);
    gl.uniform1f(u('uGlow'), bloom ? p.glow : 0);
    gl.uniform1f(u('uGrain'), p.deco ? p.grain : 0);
    gl.uniform1f(u('uTime'), p.reduced ? 0 : simTime);
    gl.uniform1f(u('uDeco'), p.deco ? 1 : 0);
    gl.uniform1f(u('uShift'), cam.shift);
    fullDraw();
    frames++;
    canvas.dataset['frames'] = String(frames);
  };

  const follow = (dt: number) => {
    // Pointer, camera and scroll follow on damped springs, so nothing moves linearly.
    const k = 1 - Math.exp(-dt * 9);
    ptr.x += (ptr.tx - ptr.x) * k;
    ptr.y += (ptr.ty - ptr.y) * k;
    ptr.active += (ptr.target - ptr.active) * (1 - Math.exp(-dt * 6));
    const world = onPlane(ptr.x, ptr.y);
    const inv = 1 / Math.max(dt, 1 / 120);
    for (let i = 0; i < 3; i++) {
      const v = clamp((world[i]! - ptr.world[i]!) * inv, -6, 6);
      ptr.wvel[i] = ptr.wvel[i]! + (v - ptr.wvel[i]!) * (1 - Math.exp(-dt * 12));
    }
    ptr.world = world;
    const ck = 1 - Math.exp(-dt * 2.4);
    const reach = ptr.target ? 1 : 0.35;
    cam.yaw += (ptr.x * 0.2 * reach - cam.yaw) * ck;
    cam.pitch += (-ptr.y * 0.1 * reach - cam.pitch) * ck;
    scrollV += (scrollTarget - scrollV) * (1 - Math.exp(-dt * 5));
    scrollTarget *= Math.exp(-dt * 3);
    shock.age += dt;
  };

  const adapt = (dt: number) => {
    if (!params || params.quality !== 'auto') return;
    frameAvg = frameAvg * 0.95 + dt * 0.05;
    if (frames > 120 && frames % 90 === 0 && frameAvg > 1 / 40 && renderScale > 0.55) {
      renderScale *= 0.85;
      countScale = Math.max(0.35, countScale * 0.85);
      drawCount = Math.min(total, Math.floor(params.count * countScale));
      resize();
    }
  };

  const tick = (now: number) => {
    raf = 0;
    if (!params) return;
    const dt = Math.min(1 / 30, last ? (now - last) / 1000 : 1 / 60);
    last = now;
    const rate = 0.55 * params.formSpeed;
    form = targetOn ? Math.min(1, form + dt * rate) : Math.max(0, form - dt * rate * 1.6);
    simTime += dt * params.speed;
    follow(dt);
    updateCamera(simTime);
    step(dt);
    render();
    adapt(dt);
    loop();
  };

  const loop = () => {
    if (raf || !params || params.paused || params.reduced || !onScreen || document.hidden) return;
    raf = requestAnimationFrame(tick);
  };

  /** Run the simulation without drawing in between, for still frames. */
  const settle = (steps: number) => {
    if (!params) return;
    form = targetOn ? 1 : 0;
    updateCamera(simTime);
    for (let i = 0; i < steps; i++) step(1 / 30);
    render();
  };

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    const q = params?.quality ?? 'auto';
    const cap = q === 'high' ? 2 : q === 'low' ? 1 : 1.5;
    const dpr = Math.min(window.devicePixelRatio || 1, cap) * (q === 'auto' ? renderScale : 1);
    const w = Math.max(1, Math.round(rect.width * dpr)), h = Math.max(1, Math.round(rect.height * dpr));
    if (w === W && h === H && rt) return false;
    W = w;
    H = h;
    canvas.width = W;
    canvas.height = H;
    allocRt();
    updateCamera(simTime);
    if (targetOn) uploadTarget();
    return true;
  };

  return {
    set(p) {
      const next = JSON.stringify(p);
      if (next === key) return;
      key = next;
      const prev = params;
      params = p;
      const fresh = !prev || prev.count !== p.count;
      if (fresh) alloc(p.count);
      if (!prev || prev.quality !== p.quality) {
        renderScale = 1;
        countScale = 1;
        W = 0;
      }
      drawCount = Math.min(total, Math.floor(p.count * (p.quality === 'low' ? 0.5 : 1) * countScale));
      resize();
      // A still frame must stay still: drop any frame already queued.
      if ((p.reduced || p.paused) && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
      if (p.reduced) settle(fresh ? 260 : 40);
      else if (p.paused) {
        if (fresh) settle(200);
        else {
          updateCamera(simTime);
          render();
        }
      } else if (prev && (prev.paused || prev.reduced)) last = 0;
      loop();
    },
    setTarget(text, font) {
      targetOn = !!text;
      if (text) targetPts = glyphPoints(text, font);
      uploadTarget();
      if (!params) return;
      if (params.reduced || params.paused) settle(180);
      else if (text) shock = { o: [0, -cam.hh * 0.04, 0], age: 0, amp: 0.5 };
      loop();
    },
    pointer(x, y, active) {
      ptr.tx = x;
      ptr.ty = y;
      ptr.target = active ? 1 : 0;
    },
    shock(x, y) {
      if (!params || params.reduced || params.paused) return;
      shock = { o: onPlane(x, y), age: 0, amp: 1 };
    },
    scroll(dy) {
      scrollTarget = clamp(scrollTarget + dy * 0.004, -1.5, 1.5);
    },
    visible(v) {
      onScreen = v;
      if (v) {
        last = 0;
        loop();
      }
    },
    resize() {
      if (!resize() || !params) return;
      if (params.paused || params.reduced) {
        updateCamera(simTime);
        render();
      } else loop();
    },
    destroy() {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      textures.forEach((t) => gl.deleteTexture(t));
      fbos.forEach((f) => gl.deleteFramebuffer(f));
      Object.values(P).forEach((p) => gl.deleteProgram(p.p));
      gl.deleteVertexArray(vao);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      params = null;
      sim = null;
      rt = null;
    },
  };
}

/* ------------------------------------------------------------------ */
/* Fallback: a still cloud drawn with the 2D canvas                     */
/* ------------------------------------------------------------------ */

function drawFallback(canvas: HTMLCanvasElement, p: EngineParams, text: string | null, font: string) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.max(1, Math.round(rect.width * dpr));
  canvas.height = Math.max(1, Math.round(rect.height * dpr));
  const W = canvas.width, H = canvas.height;
  const css = (c: Vec3, a = 1) => \`rgba(\${Math.round(c[0] * 255)},\${Math.round(c[1] * 255)},\${Math.round(c[2] * 255)},\${a})\`;
  ctx.fillStyle = css(p.bg);
  ctx.fillRect(0, 0, W, H);
  const light = luma(p.bg) > 0.5;
  const cx = W * (W / H > 1.25 && !text ? 0.58 : 0.5), cy = H * 0.5;
  const R = Math.min(W * 0.42, H * 0.42);
  const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 1.4);
  g.addColorStop(0, css(p.c2, light ? 0.06 : 0.12));
  g.addColorStop(1, css(p.c2, 0));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.globalCompositeOperation = light ? 'source-over' : 'lighter';
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  for (let i = 0; i < 5000; i++) {
    const r = Math.pow(rnd(), 0.55), a = rnd() * Math.PI * 2 + r * 1.8, u = rnd() * 2 - 1;
    const q = Math.sqrt(1 - u * u);
    const x = Math.cos(a) * q * r, y = u * r * 0.58, z = Math.sin(a) * q * r;
    const s = 1 / (1.8 - z * 0.6);
    ctx.fillStyle = css(rnd() < 0.1 ? p.c2 : p.c1, (text ? 0.25 : 0.75) * s);
    ctx.beginPath();
    ctx.arc(cx + x * R * s, cy + y * R * s, Math.max(0.6, 1.5 * s * dpr * p.size), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalCompositeOperation = 'source-over';
  if (text) {
    const size = Math.min((W * 0.8) / Math.max(2, text.length * 0.6), H * 0.3);
    ctx.font = \`700 \${size}px \${font}\`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = css(p.c2, 0.6);
    ctx.shadowBlur = size * 0.25;
    ctx.fillStyle = css(p.c1);
    ctx.fillText(text, W / 2, H * 0.47);
    ctx.shadowBlur = 0;
  }
}

/* ------------------------------------------------------------------ */
/* Component                                                            */
/* ------------------------------------------------------------------ */

/** Stops and restarts the motion. Hidden when the visitor asks for less motion. */
function PauseButton({ held, onToggle, style = {} }: { held: boolean; onToggle: () => void; style?: CSSProperties }) {
  return (
    <button type="button" data-cg-pause="" aria-label={held ? 'Play animation' : 'Pause animation'} style={style} onClick={onToggle}>
      <svg viewBox="0 0 12 12" aria-hidden="true">
        <path d={held ? 'M3 1l8 5-8 5z' : 'M2 1h3v10H2zM7 1h3v10H7z'} />
      </svg>
    </button>
  );
}

export default function WaitlistHero({
  eyebrow = 'Sample waitlist',
  title = 'Get in before the doors open.',
  text = 'Leave your email and we will hold your place in line. One message when it is your turn.',
  points = ['One email when your turn comes', 'No card needed', 'Leave with one click'],
  label = 'Email address',
  placeholder = 'you@example.com',
  buttonLabel = 'Join the waitlist',
  loadingLabel = 'Saving your place…',
  retryLabel = 'Try again',
  note = 'We only use it to tell you when you are in.',
  invalidText = 'Enter an email address like name@example.com.',
  errorText = 'We could not save your place. Check your connection and try again.',
  onJoin,
  status,
  position,
  email,
  samplePosition = 1284,
  sampleResult = 'success',
  ticketTitle = 'Early access',
  ticketText = 'Keep this number. We will email you when it comes up.',
  noNumberText = 'Your number will arrive by email.',
  stubLabel = 'Admit one',
  locale = 'en-US',
  preset = 'stardust',
  shape,
  count,
  particleSize,
  depth,
  accent2,
  background,
  speed,
  turbulence,
  pointerForce,
  pointerRadius,
  inertia,
  formSpeed,
  glow,
  grain,
  quality = 'auto',
  paused = false,
  height,
  theme,
  accent,
  decoration = 'none',
  id,
  className = '',
  showPause = true,
}: WaitlistHeroProps) {
  const uid = useId();
  const titleId = uid + '-title';
  const fieldId = uid + '-email';
  const msgId = uid + '-msg';
  const [value, setValue] = useState('');
  const [local, setLocal] = useState<WaitlistStatus>('idle');
  const [localPos, setLocalPos] = useState<number | undefined>(undefined);
  const [joined, setJoined] = useState('');
  const [sample, setSample] = useState(false);
  const [invalid, setInvalid] = useState(false);
  const [announce, setAnnounce] = useState('');
  const [renderer, setRenderer] = useState<'none' | 'webgl' | 'canvas'>('none');
  const busy = useRef(false);
  const mounted = useRef(false);
  const timer = useRef(0);
  const focusAfter = useRef<'ticket' | 'field' | null>(null);
  const fieldRef = useRef<HTMLInputElement>(null);
  const [held, setHeld] = useState(false);
  const ticketHeadRef = useRef<HTMLHeadingElement>(null);
  const rootRef = useRef<HTMLElement>(null);
  const glRef = useRef<HTMLCanvasElement>(null);
  const flatRef = useRef<HTMLCanvasElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const engine = useRef<Engine | null>(null);
  const paramsRef = useRef<EngineParams | null>(null);
  const targetRef = useRef<string | null>(null);

  const state: WaitlistStatus = status ?? local;
  const controlled = status !== undefined;
  const rawPos = position ?? localPos;
  const shownPos = rawPos !== undefined && Number.isFinite(rawPos) ? Math.max(0, Math.round(rawPos)) : undefined;
  const isSample = sample && position === undefined;
  const shownEmail = email ?? joined;
  const done = state === 'success';
  const loading = state === 'loading';

  // Resolve the look: your props first, then the preset.
  const pre = WAITLIST_PRESETS[preset] ?? WAITLIST_PRESETS.stardust;
  const mode = theme === 'light' || theme === 'dark' ? theme : pre.theme;
  const pal = pre[mode];
  const look = {
    shape: SHAPES.includes(shape as WaitlistShape) ? (shape as WaitlistShape) : pre.shape,
    count: Math.round(num(count, pre.count, 10000, 120000)),
    size: num(particleSize, pre.particleSize, 0.4, 3),
    depth: num(depth, pre.depth, 0, 1),
    speed: num(speed, pre.speed, 0, 3),
    turb: num(turbulence, pre.turbulence, 0, 2),
    pForce: num(pointerForce, pre.pointerForce, -2, 2),
    pRad: num(pointerRadius, pre.pointerRadius, 0.3, 3),
    inertia: num(inertia, pre.inertia, 0, 1),
    formSpeed: num(formSpeed, pre.formSpeed, 0.25, 3),
    glow: num(glow, pre.glow, 0, 2),
    grain: num(grain, pre.grain, 0, 1),
  };

  const format = (n: number) => new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(n);
  const targetText = done ? (shownPos !== undefined ? '#' + format(shownPos) : '✓') : null;
  const fontOf = () => (titleRef.current ? getComputedStyle(titleRef.current).fontFamily : 'system-ui, sans-serif');

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      window.clearTimeout(timer.current);
    };
  }, []);

  // Move focus to what replaced the control the visitor used, so it is never lost.
  useEffect(() => {
    if (focusAfter.current === 'ticket' && done) ticketHeadRef.current?.focus();
    if (focusAfter.current === 'field' && !done) fieldRef.current?.focus();
    focusAfter.current = null;
  });

  // Read the live colours (your props, the --cg-* theme, then the preset) and hand everything to the renderer.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const cs = getComputedStyle(root);
    const p: EngineParams = {
      mode: SHAPES.indexOf(look.shape),
      count: look.count,
      size: look.size,
      depth: look.depth,
      c1: rgb(cs.getPropertyValue('--wl-c1'), [0.85, 0.88, 0.92]),
      c2: rgb(cs.getPropertyValue('--wl-c2'), [0.3, 0.8, 1]),
      bg: rgb(cs.getPropertyValue('--wl-bg'), [0.02, 0.02, 0.04]),
      speed: look.speed,
      turb: look.turb,
      pForce: look.pForce,
      pRad: look.pRad,
      inertia: look.inertia,
      formSpeed: look.formSpeed,
      glow: look.glow,
      grain: look.grain,
      quality: quality === 'low' || quality === 'high' ? quality : 'auto',
      paused: !!paused || held,
      deco: decoration !== 'none',
      reduced: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    };
    paramsRef.current = p;
    if (engine.current) engine.current.set(p);
    else if (renderer === 'canvas' && flatRef.current) drawFallback(flatRef.current, p, targetRef.current, fontOf());
  });

  // Start the renderer once, and give the GPU memory back on unmount.
  useEffect(() => {
    const canvas = glRef.current;
    const root = rootRef.current;
    if (!canvas || !root) return;
    let eng: Engine | null = null;
    if (webglReady()) {
      try {
        eng = createEngine(canvas);
      } catch {
        eng = null;
      }
    }
    engine.current = eng;
    setRenderer(eng ? 'webgl' : 'canvas');
    if (eng && paramsRef.current) eng.set(paramsRef.current);
    const lost = (e: Event) => {
      e.preventDefault();
      engine.current?.destroy();
      engine.current = null;
      setRenderer('canvas');
    };
    canvas.addEventListener('webglcontextlost', lost);
    const ro = new ResizeObserver(() => {
      if (engine.current) engine.current.resize();
      else if (flatRef.current && paramsRef.current) drawFallback(flatRef.current, paramsRef.current, targetRef.current, fontOf());
    });
    ro.observe(root);
    const io = new IntersectionObserver(([e]) => engine.current?.visible(!!e?.isIntersecting), { rootMargin: '80px' });
    io.observe(root);
    const vis = () => engine.current?.visible(!document.hidden);
    document.addEventListener('visibilitychange', vis);
    let lastY = window.scrollY;
    const onScroll = () => {
      engine.current?.scroll(window.scrollY - lastY);
      lastY = window.scrollY;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMq = () => {
      const p = paramsRef.current;
      if (p && engine.current) engine.current.set({ ...p, reduced: mq.matches });
    };
    mq.addEventListener('change', onMq);
    return () => {
      canvas.removeEventListener('webglcontextlost', lost);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', vis);
      window.removeEventListener('scroll', onScroll);
      mq.removeEventListener('change', onMq);
      engine.current?.destroy();
      engine.current = null;
    };
  }, []);

  // Form the number (or a tick) when the join succeeds; let it go again on reset.
  useEffect(() => {
    targetRef.current = targetText;
    let off = false;
    const apply = () => {
      if (off) return;
      if (engine.current) engine.current.setTarget(targetText, fontOf());
      else if (renderer === 'canvas' && flatRef.current && paramsRef.current) drawFallback(flatRef.current, paramsRef.current, targetText, fontOf());
    };
    if (targetText && document.fonts?.ready) document.fonts.ready.then(apply, apply);
    else apply();
    return () => {
      off = true;
    };
  }, [targetText, renderer]);

  const ndc = (e: ReactPointerEvent<HTMLElement>): [number, number] => {
    const r = e.currentTarget.getBoundingClientRect();
    return [((e.clientX - r.left) / r.width) * 2 - 1, -(((e.clientY - r.top) / r.height) * 2 - 1)];
  };
  const onMove = (e: ReactPointerEvent<HTMLElement>) => {
    const [x, y] = ndc(e);
    engine.current?.pointer(x, y, true);
  };
  const onLeave = (e: ReactPointerEvent<HTMLElement>) => {
    const [x, y] = ndc(e);
    engine.current?.pointer(x, y, false);
  };
  const onDown = (e: ReactPointerEvent<HTMLElement>) => {
    if ((e.target as Element).closest('input, button, a, label, form, [tabindex]')) return;
    const [x, y] = ndc(e);
    engine.current?.pointer(x, y, true);
    engine.current?.shock(x, y);
  };

  const say = (msg: string) => setAnnounce((prev) => (prev === msg ? msg + ' ' : msg));

  const sampleJoin = () =>
    new Promise<WaitlistJoinResult>((resolve, reject) => {
      timer.current = window.setTimeout(() => {
        if (sampleResult === 'error') reject(new Error('Sample error'));
        else resolve({ position: samplePosition });
      }, 1100);
    });

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (busy.current || loading || done) return;
    const addr = value.trim();
    if (!EMAIL.test(addr)) {
      setInvalid(true);
      fieldRef.current?.focus();
      say(invalidText);
      return;
    }
    setInvalid(false);
    busy.current = true;
    setLocal('loading');
    say(loadingLabel);
    try {
      const res = onJoin ? await onJoin(addr) : await sampleJoin();
      if (!mounted.current) return;
      const n = res && typeof res.position === 'number' && Number.isFinite(res.position) ? res.position : undefined;
      setLocalPos(n);
      setSample(!onJoin);
      setJoined(addr);
      setLocal('success');
      focusAfter.current = 'ticket';
      say(n !== undefined ? 'You are on the list. Your number is ' + format(Math.max(0, Math.round(n))) + '.' : 'You are on the list. ' + noNumberText);
    } catch {
      if (!mounted.current) return;
      setLocal('error');
      say(errorText);
    } finally {
      busy.current = false;
    }
  };

  const reset = () => {
    setLocal('idle');
    setLocalPos(undefined);
    setSample(false);
    setValue('');
    focusAfter.current = 'field';
    say('Ready for another email.');
  };

  const message = invalid ? invalidText : state === 'error' ? errorText : note;
  const problem = invalid || state === 'error';
  const vars = {
    '--wl-c1-prop': accent,
    '--wl-c1-preset': pal.accent,
    '--wl-c2-prop': accent2,
    '--wl-c2-preset': pal.accent2,
    '--wl-bg-preset': pal.background,
    '--wl-bg-prop': background,
    minHeight: height,
  } as CSSProperties;

  return (
    <section id={id} data-mech="waitlist-hero"
      ref={rootRef}
      className={C.root + ' ' + className}
      data-theme={mode}
      data-decoration={decoration}
      data-state={state}
      data-shape={look.shape}
      data-renderer={renderer}
      style={vars}
      aria-labelledby={titleId}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      onPointerDown={onDown}
    >
      <div className={C.stage} aria-hidden="true">
        <div className={C.still} />
        <canvas ref={glRef} className={C.canvas} hidden={renderer === 'canvas'} />
        {renderer === 'canvas' && <canvas ref={flatRef} className={C.canvas} />}
      </div>
      <div className={C.frame}>
        <div className={C.copy}>
          {eyebrow && <p className={C.eyebrow}>{eyebrow}</p>}
          <h1 ref={titleRef} id={titleId} className={C.title}>
            {title}
          </h1>
          {text && <p className={C.text}>{text}</p>}
        </div>

        <div className={C.dock}>
          <div className={C.faces}>
            <form className={C.faceForm} onSubmit={submit} noValidate aria-busy={loading} inert={done}>
              <label htmlFor={fieldId} className={C.label}>
                {label}
              </label>
              <div data-m="well" className={C.pill} data-problem={problem || undefined}>
                <input
                  ref={fieldRef}
                  id={fieldId}
                  name="email"
                  type="email"
                  className={C.input}
                  autoComplete="email"
                  inputMode="email"
                  spellCheck={false}
                  placeholder={placeholder}
                  value={value}
                  readOnly={loading}
                  aria-invalid={invalid || undefined}
                  aria-describedby={msgId}
                  onChange={(e) => {
                    setValue(e.target.value);
                    if (invalid) setInvalid(false);
                    if (local === 'error') setLocal('idle');
                  }}
                />
                <button data-m="key" data-main="" type="submit" className={C.button} aria-disabled={loading || undefined} data-busy={loading || undefined}>
                  <span className={C.spin} aria-hidden="true" />
                  <span>{loading ? loadingLabel : state === 'error' ? retryLabel : buttonLabel}</span>
                </button>
              </div>
              <p id={msgId} className={C.msg} data-problem={problem || undefined}>
                {problem && (
                  <span className={C.bang} aria-hidden="true">
                    !
                  </span>
                )}
                <span>{message}</span>
              </p>
              {points.length > 0 && (
                <ul className={C.points}>
                  {points.map((p, i) => (
                    <li key={i}>{p}</li>
                  ))}
                </ul>
              )}
            </form>

            <div data-m="flap" className={C.faceDone} inert={!done}>
              <p className={C.kicker}>{stubLabel + ' · ' + ticketTitle}</p>
              <h2 ref={ticketHeadRef} tabIndex={-1} className={C.doneTitle}>
                {shownPos !== undefined ? 'Your place in line' : 'You are on the list'}
                {shownPos !== undefined && <span className="cg-wl-number">{' No. ' + format(shownPos)}</span>}
              </h2>
              {shownEmail && (
                <p className={C.for}>
                  Reserved for <strong>{shownEmail}</strong>
                </p>
              )}
              <p className={C.ticketText}>{shownPos !== undefined ? ticketText : noNumberText}</p>
              {(isSample || !controlled) && (
                <div className={C.after}>
                  {isSample && <span className={C.sample}>Sample number</span>}
                  {!controlled && (
                    <button data-m="key" type="button" className={C.again} onClick={reset}>
                      Use a different email
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <p className={C.sr} role="status" aria-live="polite">
        {announce}
      </p>
      {showPause && !paused && <PauseButton held={held} onToggle={() => setHeld((h) => !h)} style={{ position: 'absolute', right: 20, bottom: 16, zIndex: 2 }} />}
    <style>{mech}</style></section>
  );
}
`;export{e as default};