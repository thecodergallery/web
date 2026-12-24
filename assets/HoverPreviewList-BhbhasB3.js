var e=`import { useEffect, useRef, useState, type CSSProperties, type FocusEvent, type KeyboardEvent, type PointerEvent } from 'react';

// Keys, drums, latches and the other moving parts.
const mech = \`/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='hover-preview-list'] {
  --m-a: var(--hpl-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='hover-preview-list'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
/* Cap: a small printed keycap. */
[data-mech] [data-m~='cap'] {
  border: 1px solid var(--m-rim);
  border-radius: 6px;
  background: var(--m-face);
  color: var(--m-ink);
  box-shadow: 0 2px 0 var(--m-edge);
}
/* Drop: falls onto its stop with a short bounce. */
[data-mech] [data-m~='drop'] {
  animation: m-drop 0.34s var(--m-snap);
}
@keyframes m-drop {
  from {
    translate: 0 -16px;
  }
}
[data-mech='hover-preview-list'] [data-m~='row']:is(:hover, :focus-visible) [data-m~='cap'] {
  border-color: var(--m-a);
  background: var(--m-a);
  color: var(--m-on);
  box-shadow: none;
  translate: 0 2px;
}
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}\`;

export interface HoverPreviewItem {
  /** Big row text. Long titles wrap. */
  title: string;
  /** Link target. Without it the row is a button (use onSelect). */
  href?: string;
  /** Small text at the end of the row, e.g. 'Branding · 2026'. */
  meta?: string;
  /** Preview image URL. Shown floating on hover or focus, inline on touch screens. */
  image?: string;
}

/**
 * HoverPreviewList — a big typographic list of projects or articles. Pointing
 * at a row floats its preview image beside the cursor, following with a soft
 * lag and a little tilt; keyboard focus shows it beside the focused row. The
 * preview always stays inside the viewport and flips side near the edges. On
 * touch screens the images sit inline in each row instead.
 */
export interface HoverPreviewListProps {
  /** The rows. Defaults to sample projects with drawn sample artwork. */
  items?: HoverPreviewItem[];
  /** Small line above the heading. Empty hides it. */
  eyebrow?: string;
  /** Heading above the list. Empty hides it. */
  heading?: string;
  /** Width of the floating preview in px (4:3). Never more than 62% of the screen. */
  previewWidth?: number;
  /** How far the preview trails the cursor, 0 (none) to 1 (heavy). */
  lag?: number;
  /** Shown when items is empty. */
  emptyText?: string;
  /** Called when a row is chosen (links still navigate). */
  onSelect?: (item: HoverPreviewItem, index: number) => void;
  theme?: 'dark' | 'light';
  accent?: string;
  decoration?: 'default' | 'none';
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

/* ---- Sample artwork: abstract posters drawn here as SVG. ---- */
const poster = (kind: number, bg: string, a: string, b: string) => {
  let art = '';
  if (kind === 0) for (let i = 6; i > 0; i--) art += \`<circle cx="300" cy="250" r="\${i * 34}" fill="\${i % 2 ? a : b}"/>\`;
  if (kind === 1) for (let i = -6; i < 12; i++) art += \`<path d="M\${i * 60} 450 L\${i * 60 + 300} 0 L\${i * 60 + 330} 0 L\${i * 60 + 30} 450Z" fill="\${i % 3 ? a : b}"/>\`;
  if (kind === 2)
    for (let i = 0; i < 7; i++) art += \`<path d="M-20 \${90 + i * 48} C 120 \${40 + i * 48}, 220 \${150 + i * 48}, 330 \${90 + i * 48} S 520 \${40 + i * 48}, 640 \${100 + i * 48}" stroke="\${i % 2 ? a : b}" stroke-width="16" fill="none" stroke-linecap="round"/>\`;
  if (kind === 3)
    for (let y = 0; y < 6; y++) for (let x = 0; x < 9; x++) art += \`<circle cx="\${50 + x * 63}" cy="\${50 + y * 70}" r="\${6 + ((x + y * 2) % 5) * 5}" fill="\${(x + y) % 4 ? a : b}"/>\`;
  if (kind === 4) for (let i = 0; i < 4; i++) art += \`<path d="M\${40 + i * 135} 450 V\${250 - (i % 2) * 70} a60 60 0 0 1 120 0 V450Z" fill="\${i % 2 ? a : b}"/>\`;
  if (kind === 5) art = \`<circle cx="210" cy="260" r="170" fill="\${a}"/><rect x="330" y="80" width="200" height="200" fill="\${b}"/><circle cx="430" cy="360" r="40" fill="\${bg}" stroke="\${a}" stroke-width="12"/>\`;
  return 'data:image/svg+xml,' + encodeURIComponent(\`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 450"><rect width="600" height="450" fill="\${bg}"/>\${art}</svg>\`);
};
/** Sample data: replace with your own work. */
const SAMPLE_ITEMS: HoverPreviewItem[] = [
  { title: 'Harbour lights after dark', meta: 'Photography · 2026', href: '#sample-project-1', image: poster(0, '#1d2416', '#cdf24b', '#f4f1e4') },
  { title: 'A calmer way to check out', meta: 'Product design · 2025', href: '#sample-project-2', image: poster(1, '#f4f1e4', '#2d3a1c', '#e86a4f') },
  { title: 'Field notes on colour', meta: 'Editorial · 2025', href: '#sample-project-3', image: poster(2, '#16233a', '#7fd1c7', '#f2c14e') },
  { title: 'Type that moves with you', meta: 'Motion · 2024', href: '#sample-project-4', image: poster(3, '#ece6da', '#1b1b1b', '#e2483d') },
  { title: 'Small rooms, a lot of light', meta: 'Interiors · 2024', href: '#sample-project-5', image: poster(4, '#2a1f3d', '#f0c6a8', '#9f8cff') },
  { title: 'The long way round', meta: 'Short film · 2023', href: '#sample-project-6', image: poster(5, '#0f2b26', '#ffb74a', '#e9efe0') },
];

const MOTION = '(prefers-reduced-motion: reduce)';
const TOUCH = '(hover: none), (pointer: coarse)';
const GAP = 22;
const EDGE = 8;
const clamp = (v: number, lo: number, hi: number) => Math.min(Math.max(lo, hi), Math.max(lo, v));
const pad = (n: number, total: number) => String(n).padStart(String(total).length < 2 ? 2 : String(total).length, '0');

interface Control {
  pointer: (type: string, x: number, y: number, target: EventTarget) => void;
  leave: () => void;
  focus: (target: EventTarget) => void;
  hide: () => boolean;
}

const C = {
  root: "relative box-border w-full max-w-full min-w-0 py-[var(--cg-section-y,clamp(20px,4vw,48px))] px-[var(--cg-section-x,max(clamp(20px,5vw,56px),calc((100%-1128px)/2)))] rounded-[16px] data-[previewing]:z-10 bg-[color:var(--hpl-bg)] text-[color:var(--hpl-fg)] [font-family:var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif)] isolate [--hpl-accent:var(--cg-accent,var(--hpl-accent-prop,#ff5a1f))] [--hpl-ink:var(--cg-on-accent,oklch(from_var(--hpl-accent)_clamp(0,(0.64_-_l)_*_1000,1)_0_0))] [--hpl-focus:var(--cg-focus,var(--hpl-ui))] [--hpl-nudge:14px] motion-reduce:[--hpl-nudge:0px] [--hpl-glow:0_0_60px_-8px_color-mix(in_oklab,var(--hpl-accent)_45%,transparent)] data-[decoration=none]:[--hpl-glow:0_0_#0000] data-[theme=dark]:[--hpl-bg:var(--cg-bg,#0b0b0c)] data-[theme=dark]:[--hpl-fg:var(--cg-fg,#f4f4f5)] data-[theme=dark]:[--hpl-muted:var(--cg-muted,#a3a3ab)] data-[theme=dark]:[--hpl-line:var(--cg-border,#2f2f35)] data-[theme=dark]:[--hpl-ui:var(--hpl-accent)] data-[theme=dark]:[--hpl-drop:0_30px_60px_-20px_rgba(0,0,0,0.55)] data-[theme=dark]:[--hpl-edge:rgba(255,255,255,0.1)] data-[theme=light]:[--hpl-bg:var(--cg-bg,#f0f0ef)] data-[theme=light]:[--hpl-fg:var(--cg-fg,#101011)] data-[theme=light]:[--hpl-muted:var(--cg-muted,#57575c)] data-[theme=light]:[--hpl-line:var(--cg-border,#d2d2d1)] data-[theme=light]:[--hpl-ui:color-mix(in_oklab,var(--hpl-accent)_30%,#1a2200)] data-[theme=light]:[--hpl-drop:0_30px_60px_-22px_rgba(30,36,10,0.4)] data-[theme=light]:[--hpl-edge:rgba(21,26,11,0.12)] before:content-[''] before:absolute before:inset-0 before:z-[-1] before:rounded-[inherit] before:pointer-events-none before:[background:radial-gradient(70%_55%_at_100%_0%,color-mix(in_oklab,var(--hpl-accent)_11%,transparent),transparent_70%)] data-[decoration=none]:before:hidden forced-colors:before:hidden",
  head: "grid gap-2.5 mb-[clamp(20px,3vw,36px)]",
  eyebrow: "flex items-center gap-2.5 m-0 text-[color:var(--hpl-muted)] font-medium text-[13px] leading-[1.3] [font-family:var(--cg-font-mono,Geist_Mono_Variable,Geist_Mono,ui-monospace,SFMono-Regular,Menlo,monospace)] before:content-[''] before:flex-none before:w-2 before:h-2 before:rounded-full before:bg-[color:var(--hpl-ui)] forced-colors:before:hidden",
  heading: "m-0 [font-family:var(--cg-font-display,var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif))] text-[length:clamp(1.25rem,2.4vw,1.6rem)] font-semibold leading-[1.2] tracking-[-0.01em]",
  list: "@container m-0 p-0 list-none border-t border-solid border-[color:var(--hpl-line)]",
  item: "m-0 border-b border-solid border-[color:var(--hpl-line)]",
  row: "group/row relative isolate box-border grid grid-cols-[auto_minmax(0,1fr)_auto_auto] [grid-template-areas:'num_title_meta_end'] items-center gap-y-1.5 gap-x-[clamp(12px,2.4cqi,28px)] w-full min-h-11 m-0 py-[clamp(14px,2.4cqi,26px)] px-[clamp(8px,1.6cqi,18px)] overflow-hidden border-0 rounded-none [background:none] text-[color:var(--hpl-fg)] [font:inherit] text-left no-underline cursor-pointer [transition:color_.3s_ease] hover:text-[color:var(--hpl-ink)] hover:[--hpl-shift:var(--hpl-nudge)] focus-visible:text-[color:var(--hpl-ink)] focus-visible:[--hpl-shift:var(--hpl-nudge)] focus-visible:outline-3 focus-visible:outline-solid focus-visible:outline-offset-3 focus-visible:outline-[color:var(--hpl-focus)] forced-colors:focus-visible:outline-[color:Highlight] motion-reduce:[transition:none] @max-[560px]:grid-cols-[auto_minmax(0,1fr)_auto] @max-[560px]:[grid-template-areas:'num_title_end'_'num_meta_end'] before:content-[''] before:absolute before:inset-0 before:z-[-1] before:bg-[color:var(--hpl-accent)] before:[transform:scaleY(0)] before:origin-bottom before:[transition:transform_.42s_cubic-bezier(0.7,0,0.2,1)] hover:before:[transform:scaleY(1)] focus-visible:before:[transform:scaleY(1)] motion-reduce:before:[transition:none] forced-colors:before:hidden",
  num: "[grid-area:num] self-start pt-[0.6em] text-[color:var(--hpl-muted)] font-medium text-[13px] leading-none [font-family:var(--cg-font-mono,Geist_Mono_Variable,Geist_Mono,ui-monospace,SFMono-Regular,Menlo,monospace)] tabular-nums [transition:color_.3s_ease] group-hover/row:text-[color:var(--hpl-ink)] group-focus-visible/row:text-[color:var(--hpl-ink)] motion-reduce:[transition:none]",
  title: "[grid-area:title] justify-self-start min-w-0 [font-family:var(--cg-font-display,var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif))] text-[length:clamp(1.6rem,6.6cqi,4.5rem)] font-semibold leading-none tracking-[-0.035em] [overflow-wrap:anywhere] [transform:translateX(var(--hpl-shift,0px))] [transition:transform_.45s_cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:[transition:none] forced-colors:group-hover/row:underline forced-colors:group-focus-visible/row:underline",
  meta: "[grid-area:meta] min-w-0 max-w-[22ch] text-[color:var(--hpl-muted)] font-medium text-[13px] leading-[1.4] [font-family:var(--cg-font-mono,Geist_Mono_Variable,Geist_Mono,ui-monospace,SFMono-Regular,Menlo,monospace)] text-right [overflow-wrap:anywhere] [transition:color_.3s_ease] group-hover/row:text-[color:var(--hpl-ink)] group-focus-visible/row:text-[color:var(--hpl-ink)] motion-reduce:[transition:none] @max-[560px]:max-w-none @max-[560px]:text-left",
  thumb: "[grid-area:end] hidden w-[84px] aspect-[4/3] overflow-hidden rounded-[10px] bg-[color:color-mix(in_oklab,var(--hpl-accent)_22%,var(--hpl-bg))] pointer-coarse:block [@media(hover:none)]:block",
  thumbimg: "block w-full h-full object-cover",
  mono: "grid place-items-center w-full h-full text-[color:var(--hpl-fg)] [font-family:var(--cg-font-display,var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif))] text-[1.6rem] font-bold ",
  arrow: "[grid-area:end] w-[26px] h-[26px] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round] [transform:rotate(-45deg)] [transition:transform_.4s_cubic-bezier(0.2,0.8,0.2,1)] group-hover/row:[transform:rotate(0deg)] group-focus-visible/row:[transform:rotate(0deg)] motion-reduce:[transition:none] pointer-coarse:hidden [@media(hover:none)]:hidden",
  empty: "m-0 py-7 px-1 border-y border-solid border-[color:var(--hpl-line)] text-[color:var(--hpl-muted)]",
  preview: "group/preview absolute top-0 left-0 z-30 w-[min(var(--hpl-w,300px),62vw)] aspect-[4/3] pointer-events-none opacity-0 invisible [transform:translate3d(var(--hpl-x,0px),var(--hpl-y,0px),0)_rotate(var(--hpl-tilt,0deg))] [transition:opacity_.2s_ease,visibility_0s_linear_.2s] data-[show]:opacity-100 data-[show]:visible data-[show]:[transition:opacity_.2s_ease] pointer-coarse:hidden [@media(hover:none)]:hidden",
  card: "relative w-full h-full overflow-hidden rounded-[16px] bg-[color:color-mix(in_oklab,var(--hpl-accent)_24%,var(--hpl-bg))] [box-shadow:var(--hpl-drop),0_0_0_1px_var(--hpl-edge),var(--hpl-glow)] [transform:scale(.92)] [transition:transform_.35s_cubic-bezier(0.2,0.8,0.2,1)] group-data-[show]/preview:[transform:none] motion-reduce:[transform:none] motion-reduce:[transition:none] forced-colors:border-2 forced-colors:border-solid forced-colors:border-[color:CanvasText]",
  pimg: "block w-full h-full object-cover [transition:opacity_.25s_ease] starting:opacity-0 motion-reduce:[transition:none]",
  pmono: "grid place-items-center w-full h-full text-[color:var(--hpl-fg)] [font-family:var(--cg-font-display,var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif))] text-[5rem] font-bold [transition:opacity_.25s_ease] starting:opacity-0 motion-reduce:[transition:none]",
  chip: "absolute left-2.5 bottom-2.5 max-w-[calc(100%-20px)] py-[5px] px-[9px] rounded-[10px] overflow-hidden bg-[color:var(--hpl-accent)] text-[color:var(--cg-on-accent,oklch(from_var(--hpl-accent)_clamp(0,(0.64_-_l)_*_1000,1)_0_0))] font-semibold text-[13px] leading-[1.2] [font-family:var(--cg-font-mono,Geist_Mono_Variable,Geist_Mono,ui-monospace,SFMono-Regular,Menlo,monospace)] text-ellipsis whitespace-nowrap",
};

export default function HoverPreviewList({
  items = SAMPLE_ITEMS,
  eyebrow = 'Selected work · sample data',
  heading = 'Recent projects',
  previewWidth = 300,
  lag = 0.5,
  emptyText = 'No projects to show yet.',
  onSelect,
  theme = 'dark',
  accent = '#FF5A1F',
  decoration = 'none',
  id,
  className = '',
}: HoverPreviewListProps) {
  const [active, setActive] = useState(-1);
  const rootRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const ctl = useRef<Control | null>(null);
  const follow = lag <= 0 ? 1 : 0.4 - 0.32 * clamp(lag, 0, 1);
  const followRef = useRef(follow);

  useEffect(() => {
    followRef.current = follow;
  }, [follow]);

  useEffect(() => {
    const root = rootRef.current;
    const preview = previewRef.current;
    if (!root || !preview) return undefined;
    const motion = window.matchMedia(MOTION);
    const touch = window.matchMedia(TOUCH);
    // Preview state in viewport px: target (t) and drawn (c).
    const s = { show: false, focusMode: false, row: null as HTMLElement | null, mx: 0, my: 0, tx: 0, ty: 0, cx: 0, cy: 0, tilt: 0 };
    let raf = 0;

    const rowOf = (target: EventTarget | null) => {
      const el = target instanceof Element ? target.closest<HTMLElement>('[data-i]') : null;
      return el && listRef.current?.contains(el) ? el : null;
    };
    const place = () => {
      const w = preview.offsetWidth;
      const h = preview.offsetHeight;
      const vw = document.documentElement.clientWidth;
      const vh = document.documentElement.clientHeight;
      let x: number;
      let y: number;
      if (s.focusMode && s.row) {
        // Beside the end of the focused title; under (or over) the row when there is no room.
        const r = s.row.getBoundingClientRect();
        const t = s.row.querySelector('[data-title]')?.getBoundingClientRect() ?? r;
        x = t.right + GAP;
        y = r.top + r.height / 2 - h / 2;
        if (x + w > vw - EDGE) {
          x = r.right - w;
          y = r.bottom + GAP / 2;
          if (y + h > vh - EDGE) y = r.top - h - GAP / 2;
        }
      } else {
        // Below right of the cursor; flips left or up near the right or bottom edge.
        x = s.mx + GAP;
        y = s.my + GAP;
        if (x + w > vw - EDGE) x = s.mx - GAP - w;
        if (y + h > vh - EDGE) y = s.my - GAP - h;
      }
      s.tx = clamp(x, EDGE, vw - w - EDGE);
      s.ty = clamp(y, EDGE, vh - h - EDGE);
    };
    const write = () => {
      const r = root.getBoundingClientRect();
      preview.style.setProperty('--hpl-x', (s.cx - r.left - root.clientLeft).toFixed(1) + 'px');
      preview.style.setProperty('--hpl-y', (s.cy - r.top - root.clientTop).toFixed(1) + 'px');
      preview.style.setProperty('--hpl-tilt', s.tilt.toFixed(2) + 'deg');
    };
    const tick = () => {
      raf = 0;
      if (!s.show) return;
      const still = motion.matches;
      const k = still ? 1 : followRef.current;
      const dx = s.tx - s.cx;
      s.cx += dx * k;
      s.cy += (s.ty - s.cy) * k;
      const lean = still ? 0 : clamp(dx * 0.05, -7, 7);
      s.tilt += (lean - s.tilt) * 0.25;
      const done = Math.abs(s.tx - s.cx) < 0.3 && Math.abs(s.ty - s.cy) < 0.3 && Math.abs(s.tilt) < 0.05;
      if (done) {
        s.cx = s.tx;
        s.cy = s.ty;
        s.tilt = 0;
      }
      write();
      if (!done) raf = requestAnimationFrame(tick);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const show = (i: number) => {
      setActive(i);
      place();
      if (!s.show) {
        // Appear in place: never fly in from an old position.
        s.cx = s.tx;
        s.cy = s.ty;
        s.tilt = 0;
        s.show = true;
        write();
        preview.dataset['show'] = '';
        root.dataset['previewing'] = '';
      } else kick();
    };
    const hide = () => {
      const was = s.show;
      s.show = false;
      s.row = null;
      cancelAnimationFrame(raf);
      raf = 0;
      delete preview.dataset['show'];
      delete root.dataset['previewing'];
      return was;
    };

    ctl.current = {
      pointer(type, x, y, target) {
        if (type === 'touch' || touch.matches) return;
        const row = rowOf(target);
        if (!row) return;
        s.focusMode = false;
        s.row = row;
        s.mx = x;
        s.my = y;
        show(Number(row.dataset['i']));
      },
      leave() {
        if (!s.focusMode) hide();
      },
      focus(target) {
        const row = rowOf(target);
        if (!row || touch.matches || !row.matches(':focus-visible')) return;
        s.focusMode = true;
        s.row = row;
        show(Number(row.dataset['i']));
      },
      hide,
    };

    const onScroll = () => {
      if (!s.show) return;
      if (!s.focusMode) {
        // The list moved under a still cursor: preview whichever row is there now.
        const row = rowOf(document.elementFromPoint(s.mx, s.my));
        if (!row) {
          hide();
          return;
        }
        s.row = row;
        setActive(Number(row.dataset['i']));
      }
      place();
      s.cx = s.tx;
      s.cy = s.ty;
      write();
    };
    const onResize = () => {
      if (s.show) onScroll();
      else for (const v of ['--hpl-x', '--hpl-y', '--hpl-tilt']) preview.style.removeProperty(v);
    };
    const onTouchMode = () => {
      if (touch.matches) hide();
    };
    window.addEventListener('scroll', onScroll, { passive: true, capture: true });
    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('blur', hide);
    touch.addEventListener('change', onTouchMode);

    return () => {
      hide();
      ctl.current = null;
      window.removeEventListener('scroll', onScroll, { capture: true });
      window.removeEventListener('resize', onResize);
      window.removeEventListener('blur', hide);
      touch.removeEventListener('change', onTouchMode);
      for (const v of ['--hpl-x', '--hpl-y', '--hpl-tilt']) preview.style.removeProperty(v);
    };
  }, []);

  const onMove = (e: PointerEvent<HTMLUListElement>) => ctl.current?.pointer(e.pointerType, e.clientX, e.clientY, e.target);
  const onLeave = (e: PointerEvent<HTMLUListElement>) => {
    if (e.pointerType !== 'touch') ctl.current?.leave();
  };
  const onFocus = (e: FocusEvent<HTMLUListElement>) => ctl.current?.focus(e.target);
  const onBlur = (e: FocusEvent<HTMLUListElement>) => {
    if (!(e.relatedTarget instanceof Node && e.currentTarget.contains(e.relatedTarget))) ctl.current?.hide();
  };
  const onKey = (e: KeyboardEvent<HTMLUListElement>) => {
    // Escape dismisses the preview (it comes back on the next move or focus).
    if (e.key === 'Escape' && ctl.current?.hide()) e.stopPropagation();
  };

  const current = active >= 0 ? items[active] : undefined;
  const total = items.length;

  return (
    <section id={id} data-mech="hover-preview-list"
      ref={rootRef}
      className={C.root + ' ' + className}
      data-theme={theme}
      data-decoration={decoration}
      style={{ '--hpl-accent-prop': accent, '--hpl-w': \`\${Math.max(120, previewWidth)}px\` } as CSSProperties}
    >
      {(eyebrow || heading) && (
        <header className={C.head}>
          {eyebrow && <p className={C.eyebrow}>{eyebrow}</p>}
          {heading && <h2 className={C.heading}>{heading}</h2>}
        </header>
      )}
      {total > 0 ? (
        <ul data-m="pane" ref={listRef} className={C.list} onPointerMove={onMove} onPointerLeave={onLeave} onFocus={onFocus} onBlur={onBlur} onKeyDown={onKey}>
          {items.map((item, i) => {
            const inner = (
              <>
                <span data-m="cap" className={C.num} aria-hidden="true">
                  {pad(i + 1, total)}
                </span>
                <span className={C.title} data-title="">
                  {item.title}
                </span>
                {item.meta && <span className={C.meta}>{item.meta}</span>}
                <span className={C.thumb} aria-hidden="true">
                  {item.image ? <img className={C.thumbimg} src={item.image} alt="" loading="lazy" decoding="async" /> : <span className={C.mono}>{item.title.trim().charAt(0)}</span>}
                </span>
                <svg className={C.arrow} viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 12h13M13 6l6 6-6 6" />
                </svg>
              </>
            );
            return (
              <li key={i} className={C.item}>
                {item.href ? (
                  <a data-m="row" className={C.row} href={item.href} data-i={i} onClick={() => onSelect?.(item, i)}>
                    {inner}
                  </a>
                ) : (
                  <button data-m="row" type="button" className={C.row} data-i={i} onClick={() => onSelect?.(item, i)}>
                    {inner}
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      ) : (
        <p className={C.empty}>{emptyText}</p>
      )}
      <div ref={previewRef} className={C.preview} aria-hidden="true">
        <div data-m="drop" className={C.card}>
          {current &&
            (current.image ? (
              <img key={active} className={C.pimg} src={current.image} alt="" decoding="async" />
            ) : (
              <span key={active} className={C.pmono}>
                {current.title.trim().charAt(0)}
              </span>
            ))}
          {current && (
            <span className={C.chip}>
              {pad(active + 1, total)}
              {current.meta ? ' · ' + current.meta : ''}
            </span>
          )}
        </div>
      </div>
    <style>{mech}</style></section>
  );
}
`;export{e as default};