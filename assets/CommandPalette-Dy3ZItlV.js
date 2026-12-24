var e=`import {
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
} from "react";

// Keys, drums, latches and the other moving parts.
const mech = \`/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='command-palette'] {
  --m-a: var(--cmdk-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='command-palette'][data-theme='light'] {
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
/* Wheel: rows turn away at the top and bottom, like a drum. */
@supports (animation-timeline: view()) {
  [data-mech] [data-m~='wheel'] {
    animation: m-wheel linear both;
    animation-timeline: view();
  }
}
@keyframes m-wheel {
  from {
    transform: perspective(700px) rotateX(-58deg);
    transform-origin: top;
  }
  16%,
  84% {
    transform: none;
  }
  to {
    transform: perspective(700px) rotateX(58deg);
    transform-origin: bottom;
  }
}
/* Cap: a small printed keycap. */
[data-mech] [data-m~='cap'] {
  border: 1px solid var(--m-rim);
  border-radius: 6px;
  background: var(--m-face);
  color: var(--m-ink);
  box-shadow: 0 2px 0 var(--m-edge);
}
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}\`;

export interface CommandItem {
  /** Unique within its list. */
  id: string;
  label: string;
  /** Items with the same group are listed together under that heading. */
  group?: string;
  /** Quiet second line. */
  hint?: string;
  /** Extra words to match, e.g. ['dark', 'appearance']. */
  keywords?: string[];
  /** Keys shown on the right, e.g. ['G', 'H']. Display only. */
  shortcut?: string[];
  icon?: ReactNode;
  /** Followed when nothing else handles the item. */
  href?: string;
  disabled?: boolean;
  /** Turns the item into a page: choosing it shows these items, Backspace goes back. */
  items?: CommandItem[];
  onSelect?: () => void;
}

/**
 * CommandPalette — Ctrl/Cmd + K search for commands and pages, grouped, with
 * fuzzy matching. A vermilion marker glides to the active row, matched letters
 * are underlined, and items can open their own page of choices. Native dialog
 * (or inline), combobox pattern, zero dependencies besides React.
 */
export interface CommandPaletteProps {
  /** The commands. Defaults to a sample set. */
  items?: CommandItem[];
  /** Called with the chosen item (not for items that open a page). */
  onSelect?: (item: CommandItem) => void;
  /** Controlled open state. Omit to let the palette manage it. */
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Render the panel in the page instead of a dialog. */
  inline?: boolean;
  /** Listen for Ctrl/Cmd + hotkey. */
  shortcut?: boolean;
  hotkey?: string;
  /** Button that opens the palette. null hides it. */
  trigger?: ReactNode;
  placeholder?: string;
  /** Accessible name of the palette. */
  label?: string;
  emptyText?: string;
  closeOnSelect?: boolean;
  theme?: "dark" | "light";
  accent?: string;
  decoration?: "default" | "none";
  className?: string;
}

/** Every class is written out in full so Tailwind finds it. */
const C = {
  root: "[--cmdk-accent:var(--cg-accent,var(--cmdk-accent-prop,#ff5a1f))] [--cmdk-focus:var(--cg-focus,var(--cmdk-fg))] [--cmdk-ink:var(--cg-on-accent,oklch(from_var(--cmdk-accent)_clamp(0,(0.64_-_l)_*_1000,1)_0_0))] [font-family:var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif)] data-[theme=dark]:[--cmdk-bg:var(--cg-card,#232328)] data-[theme=dark]:[--cmdk-fg:var(--cg-card-fg,var(--cg-fg,#f4f4f5))] data-[theme=dark]:[--cmdk-muted:var(--cg-muted,#a3a3ab)] data-[theme=dark]:[--cmdk-border:var(--cg-border,#2f2f35)] data-[theme=dark]:[--cmdk-soft:color-mix(in_oklab,var(--cmdk-fg)_7%,var(--cmdk-bg))] data-[theme=dark]:[--cmdk-shadow:0_6px_0_rgb(0_0_0_/_0.32)] data-[theme=light]:[--cmdk-bg:var(--cg-card,#ffffff)] data-[theme=light]:[--cmdk-fg:var(--cg-card-fg,var(--cg-fg,#101011))] data-[theme=light]:[--cmdk-muted:var(--cg-muted,#57575c)] data-[theme=light]:[--cmdk-border:var(--cg-border,#d2d2d1)] data-[theme=light]:[--cmdk-soft:color-mix(in_oklab,var(--cmdk-fg)_5%,var(--cmdk-bg))] data-[theme=light]:[--cmdk-shadow:0_6px_0_rgb(0_0_0_/_0.32)]",
  trigger:
    "inline-flex items-center gap-2.5 min-h-11 max-w-full py-0 pr-2 pl-3.5 border border-[color:var(--cmdk-border)] rounded-[10px] bg-[color:var(--cmdk-bg)] text-[color:var(--cmdk-muted)] [font-family:inherit] text-[15px] cursor-pointer [transition:border-color_.2s_ease] hover:border-[color:color-mix(in_oklab,var(--cmdk-accent)_55%,var(--cmdk-border))] motion-reduce:[transition:none] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--cmdk-focus)]",
  triggerLabel: "min-w-0 overflow-hidden text-ellipsis whitespace-nowrap mr-3",
  kbd: "inline-grid place-items-center box-border h-[22px] px-1.5 border border-b-2 border-[color:var(--cmdk-border)] rounded-[6px] bg-[color:var(--cmdk-bg)] text-[color:var(--cmdk-muted)] [font:500_13px/1_var(--cg-font-mono,Geist_Mono_Variable,Geist_Mono,ui-monospace,SFMono-Regular,Menlo,monospace)] forced-colors:group-aria-selected:text-[HighlightText] forced-colors:group-aria-selected:bg-[Highlight] forced-colors:group-aria-selected:border-[HighlightText]",
  kbdMin: "min-w-[22px]",
  triggerKeys: "min-w-[4.6em] ml-auto text-center",
  dialog:
    "box-border w-full max-w-none h-full max-h-none m-0 pt-[min(12vh,120px)] px-4 pb-4 border-0 bg-transparent text-[color:var(--cmdk-fg)] overflow-auto overscroll-contain backdrop:bg-[rgb(8_8_10/0.55)] backdrop:[backdrop-filter:blur(3px)]",
  inline: "w-[min(640px,100%)]",
  panel:
    "relative box-border flex flex-col w-[min(640px,100%)] max-h-[min(560px,76vh)] @container overflow-hidden border border-[color:var(--cmdk-border)] rounded-[16px] bg-[color:var(--cmdk-bg)] text-[color:var(--cmdk-fg)] [box-shadow:var(--cmdk-shadow)] text-left data-[inline]:[box-shadow:none] data-[inline]:max-h-[520px] before:content-[''] before:absolute before:-top-px before:-left-px before:-right-px before:h-[120px] before:rounded-[inherit] before:bg-[radial-gradient(60%_100%_at_18%_0%,color-mix(in_oklab,var(--cmdk-accent)_22%,transparent),transparent_70%)] before:pointer-events-none data-[decoration=none]:before:hidden forced-colors:before:hidden",
  panelDialog:
    "mx-auto [transition:opacity_.22s_ease,transform_.32s_cubic-bezier(0.2,0.8,0.2,1)] starting:opacity-0 starting:[transform:translateY(-10px)_scale(.985)] motion-reduce:[transition:none]",
  head: "relative flex items-center gap-2.5 min-h-16 pr-3 pl-[18px] border-b border-[color:var(--cmdk-border)] after:content-[''] after:absolute after:left-0 after:right-0 after:-bottom-px after:h-0.5 after:bg-[color:var(--cmdk-accent)] after:[transform:scaleX(0)] after:origin-left after:[transition:transform_.45s_cubic-bezier(0.2,0.8,0.2,1)] focus-within:after:[transform:scaleX(1)] motion-reduce:after:[transition:none] forced-colors:after:bg-[Highlight] @max-[440px]:pl-3.5",
  search: "grid flex-none text-[color:var(--cmdk-muted)]",
  crumbs: "flex-none flex items-center gap-1 max-w-[46%] min-w-0",
  crumbRoot:
    "flex-none inline-grid place-items-center size-7 rounded-full bg-transparent text-[color:var(--cmdk-muted)] cursor-pointer [transition:color_.2s_ease,background-color_.2s_ease] hover:text-[color:var(--cmdk-fg)] hover:bg-[color:var(--cmdk-soft)] motion-reduce:[transition:none] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--cmdk-focus)]",
  crumb:
    "flex-none inline-flex items-center min-h-11 min-w-0 p-0 border-0 rounded-[10px] bg-transparent [font-family:inherit] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--cmdk-focus)]",
  chip: "block py-[7px] px-2.5 rounded-[10px] bg-[color:var(--cmdk-accent)] text-[color:var(--cg-on-accent,oklch(from_var(--cmdk-accent)_clamp(0,(0.64_-_l)_*_1000,1)_0_0))] text-[13px] font-semibold leading-[1.2] whitespace-nowrap overflow-hidden text-ellipsis forced-colors:border forced-colors:border-[ButtonText]",
  input:
    "flex-1 min-w-0 min-h-11 p-0 border-0 outline-none bg-transparent text-[color:var(--cmdk-fg)] [font-family:var(--cg-font-display,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif)] text-[19px] tracking-[-0.01em] placeholder:text-[color:var(--cmdk-muted)] placeholder:opacity-100",
  esc: "flex-none min-w-11 min-h-11 px-1.5 border-0 bg-transparent text-[color:var(--cmdk-muted)] [font:500_13px/1_var(--cg-font-mono,Geist_Mono_Variable,Geist_Mono,ui-monospace,SFMono-Regular,Menlo,monospace)] cursor-pointer rounded-[10px] hover:text-[color:var(--cmdk-fg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--cmdk-focus)]",
  scroller:
    "relative flex-[1_1_auto] min-h-0 overflow-y-auto overscroll-contain p-2 [scrollbar-width:thin]",
  marker:
    "absolute top-0 left-2 right-2 h-0 opacity-0 rounded-[10px] bg-[color-mix(in_oklab,var(--cmdk-accent)_15%,var(--cmdk-bg))] pointer-events-none [transition:transform_.26s_cubic-bezier(0.2,0.8,0.2,1),height_.26s_cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:[transition:none] forced-colors:hidden before:content-[''] before:absolute before:left-0 before:top-3 before:bottom-3 before:w-[3px] before:rounded-[3px] before:bg-[color:var(--cmdk-accent)]",
  page: "[transition:opacity_.2s_ease,transform_.2s_cubic-bezier(0.2,0.8,0.2,1)] starting:opacity-0 data-[dir=fwd]:starting:[transform:translateX(14px)] data-[dir=back]:starting:[transform:translateX(-14px)] motion-reduce:[transition:none] motion-reduce:starting:[transform:none]",
  list: "relative",
  group: "[&+&]:mt-1.5",
  heading:
    "pt-2.5 px-3.5 pb-1.5 text-[color:var(--cmdk-muted)] [font:600_13px/1.2_var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif)] ",
  option:
    "group flex items-center gap-3 min-h-12 py-2 pr-3 pl-4 rounded-[10px] cursor-pointer select-none [-webkit-tap-highlight-color:transparent] aria-disabled:cursor-not-allowed forced-colors:aria-selected:[forced-color-adjust:none] forced-colors:aria-selected:bg-[Highlight] forced-colors:aria-selected:text-[HighlightText] forced-colors:aria-disabled:text-[GrayText]",
  icon: "grid place-items-center flex-none size-8 rounded-[10px] bg-[color:var(--cmdk-soft)] text-[color:var(--cmdk-muted)] [transition:color_.2s_ease] motion-reduce:[transition:none] group-aria-selected:text-[color:var(--cmdk-fg)] group-aria-disabled:line-through group-aria-disabled:decoration-1 group-aria-disabled:text-[color:var(--cmdk-muted)] forced-colors:group-aria-selected:bg-[Highlight] forced-colors:group-aria-selected:text-[HighlightText]",
  text: "flex flex-col gap-0.5 flex-1 min-w-0",
  label:
    "text-[15px] leading-[1.35] [overflow-wrap:anywhere] group-aria-disabled:line-through group-aria-disabled:decoration-1 group-aria-disabled:text-[color:var(--cmdk-muted)]",
  hint: "text-[color:var(--cmdk-muted)] text-[13px] leading-[1.35] [overflow-wrap:anywhere] forced-colors:group-aria-selected:text-[HighlightText]",
  match:
    "font-[650] underline decoration-[color:var(--cmdk-accent)] decoration-2 underline-offset-[3px]",
  keys: "inline-flex flex-none gap-1 @max-[440px]:hidden",
  more: "flex-none text-[color:var(--cmdk-muted)] text-[20px] leading-none forced-colors:group-aria-selected:text-[HighlightText]",
  empty:
    "grid gap-1 justify-items-center pt-10 px-4 pb-11 text-[color:var(--cmdk-muted)] text-[14px] text-center [overflow-wrap:anywhere]",
  emptyTitle: "text-[color:var(--cmdk-fg)] text-[16px] font-semibold",
  foot: "flex flex-wrap items-center gap-x-[18px] gap-y-2 py-2.5 px-4 border-t border-[color:var(--cmdk-border)] text-[color:var(--cmdk-muted)] text-[13px]",
  footItem: "inline-flex items-center gap-1 @max-[440px]:hidden",
  count: "inline-flex items-center gap-1 ml-auto tabular-nums",
  sr: "sr-only",
};

interface Match {
  item: CommandItem;
  score: number;
  marks: number[];
}

const icon = (d: string) => (
  <svg
    viewBox="0 0 24 24"
    width="18"
    height="18"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d={d} />
  </svg>
);

/** Sample commands: replace them with your own. */
const SAMPLE_COMMANDS: CommandItem[] = [
  {
    id: "home",
    label: "Home",
    group: "Go to",
    hint: "Back to the start page",
    shortcut: ["G", "H"],
    icon: icon("M4 11 12 4l8 7M6 10v10h12V10"),
  },
  {
    id: "components",
    label: "Components",
    group: "Go to",
    keywords: ["library", "browse"],
    shortcut: ["G", "C"],
    icon: icon("M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"),
  },
  {
    id: "templates",
    label: "Templates",
    group: "Go to",
    hint: "Whole pages built from sections",
    icon: icon("M4 4h16v6H4zM4 14h7v6H4zM15 14h5v6h-5z"),
  },
  {
    id: "changelog",
    label: "Changelog",
    group: "Go to",
    keywords: ["releases", "news"],
    icon: icon("M6 4h12v16H6zM9 8h6M9 12h6M9 16h3"),
  },
  {
    id: "theme",
    label: "Change theme",
    group: "Actions",
    hint: "Dark, light or system",
    keywords: ["appearance", "mode"],
    icon: icon("M12 3a9 9 0 1 0 9 9 7 7 0 0 1-9-9Z"),
    items: [
      { id: "dark", label: "Dark", group: "Theme" },
      { id: "light", label: "Light", group: "Theme" },
      {
        id: "system",
        label: "Match my system",
        group: "Theme",
        keywords: ["auto", "os"],
      },
    ],
  },
  {
    id: "copy",
    label: "Copy install command",
    group: "Actions",
    keywords: ["shadcn", "npx"],
    shortcut: ["⇧", "C"],
    icon: icon("M9 9h11v11H9zM5 15V4h11"),
  },
  {
    id: "invite",
    label: "Invite a teammate",
    group: "Actions",
    hint: "Sends an email invite",
    icon: icon(
      "M15 19a6 6 0 0 0-12 0M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM19 8v6M16 11h6",
    ),
  },
  {
    id: "export",
    label: "Export as ZIP",
    group: "Actions",
    disabled: true,
    hint: "Available on the Team plan",
    icon: icon("M12 3v12m0 0 4-4m-4 4-4-4M4 19h16"),
  },
  {
    id: "shortcuts",
    label: "Keyboard shortcuts",
    group: "Help",
    keywords: ["keys", "hotkeys"],
    shortcut: ["?"],
    icon: icon("M3 7h18v10H3zM7 11h.01M11 11h.01M15 11h.01M8 14h8"),
  },
  {
    id: "support",
    label: "Contact support",
    group: "Help",
    hint: "We reply within a day",
    icon: icon("M4 5h16v11H8l-4 4z"),
  },
];

/** Subsequence match: consecutive letters and word starts score higher. */
function fuzzy(
  query: string,
  text: string,
): { score: number; marks: number[] } | null {
  const q = query.toLowerCase();
  const t = text.toLowerCase();
  const marks: number[] = [];
  let score = 0;
  let from = 0;
  for (const ch of q) {
    if (ch === " ") continue;
    const at = t.indexOf(ch, from);
    if (at < 0) return null;
    const start = at === 0 || /[\\s\\-_/.]/.test(t[at - 1] ?? "");
    score +=
      1 +
      (marks.length && marks[marks.length - 1] === at - 1 ? 4 : 0) +
      (start ? 3 : 0) -
      Math.min(at - from, 6) * 0.15;
    marks.push(at);
    from = at + 1;
  }
  return { score: score - t.length * 0.01, marks };
}

function search(list: CommandItem[], query: string): Match[] {
  const q = query.trim();
  if (!q) return list.map((item) => ({ item, score: 0, marks: [] }));
  const found: Match[] = [];
  for (const item of list) {
    const own = fuzzy(q, item.label);
    if (own) {
      found.push({ item, score: own.score + 10, marks: own.marks });
      continue;
    }
    const extra = [item.hint ?? "", ...(item.keywords ?? [])]
      .map((w) => fuzzy(q, w))
      .filter((m) => m !== null);
    if (extra.length)
      found.push({
        item,
        score: Math.max(...extra.map((m) => m.score)),
        marks: [],
      });
  }
  return found.sort((a, b) => b.score - a.score);
}

const noop = () => () => {};
const isMac = () =>
  /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

function Highlight({ text, marks }: { text: string; marks: number[] }) {
  if (!marks.length) return <>{text}</>;
  const set = new Set(marks);
  const parts: ReactNode[] = [];
  let run = "";
  let on = false;
  const flush = (key: number) => {
    if (run)
      parts.push(
        on ? (
          <span key={key} className={C.match}>
            {run}
          </span>
        ) : (
          run
        ),
      );
    run = "";
  };
  for (let i = 0; i < text.length; i++) {
    if (set.has(i) !== on) {
      flush(i);
      on = set.has(i);
    }
    run += text[i];
  }
  flush(text.length);
  return <>{parts}</>;
}

export default function CommandPalette({
  items = SAMPLE_COMMANDS,
  onSelect,
  open,
  defaultOpen = false,
  onOpenChange,
  inline = false,
  shortcut = true,
  hotkey = "k",
  trigger = "Search",
  placeholder = "Type a command or search…",
  label = "Command palette",
  emptyText = "No results",
  closeOnSelect = true,
  theme = "dark",
  accent = '#FF5A1F',
  decoration = "none",
  className = "",
}: CommandPaletteProps) {
  const uid = useId();
  const [local, setLocal] = useState(defaultOpen);
  const visible = inline || (open ?? local);
  const [query, setQuery] = useState("");
  const [stack, setStack] = useState<CommandItem[]>([]);
  const [active, setActive] = useState(0);
  // Which way the page transition slides: forward into a page, back out of one.
  const [dir, setDir] = useState<"fwd" | "back">("fwd");
  // Mac shows ⌘, everything else Ctrl. The server and the first client render say Ctrl, so hydration matches.
  const mac = useSyncExternalStore(noop, isMac, () => false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const markerRef = useRef<HTMLDivElement>(null);
  const visibleRef = useRef(visible);

  const page = useMemo(
    () => (stack.length ? (stack[stack.length - 1]!.items ?? []) : items),
    [stack, items],
  );
  const groups = useMemo(() => {
    const out: { name: string; matches: Match[] }[] = [];
    for (const m of search(page, query)) {
      const name = m.item.group ?? "";
      let g = out.find((x) => x.name === name);
      if (!g) out.push((g = { name, matches: [] }));
      g.matches.push(m);
    }
    return out;
  }, [page, query]);
  const flat = useMemo(() => groups.flatMap((g) => g.matches), [groups]);
  const enabled = (i: number) => !!flat[i] && !flat[i]!.item.disabled;
  const firstEnabled = flat.findIndex((m) => !m.item.disabled);
  const current = enabled(active) ? active : firstEnabled;
  const optionId = (i: number) => uid + "-o" + i;
  const listId = uid + "-list";

  const change = (next: boolean) => {
    if (!next) {
      setQuery("");
      setStack([]);
    }
    if (open === undefined) setLocal(next);
    onOpenChange?.(next);
  };

  const changeRef = useRef(change);
  // Keep the latest values for the window listener without re-subscribing.
  useLayoutEffect(() => {
    changeRef.current = change;
    visibleRef.current = visible;
  });

  // Dialog: open as a modal, focus the field, give focus back on close.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (inline || !visible || !dialog) return;
    const previous = document.activeElement;
    if (!dialog.open) dialog.showModal();
    inputRef.current?.focus();
    return () => {
      if (dialog.open) dialog.close();
      if (previous instanceof HTMLElement && previous.isConnected)
        previous.focus();
    };
  }, [visible, inline]);

  // Ctrl/Cmd + K. The first palette on the page takes it; others see defaultPrevented.
  useEffect(() => {
    if (!shortcut) return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (
        e.defaultPrevented ||
        e.isComposing ||
        !(e.metaKey || e.ctrlKey) ||
        e.altKey ||
        e.shiftKey
      )
        return;
      if (e.key.toLowerCase() !== hotkey.toLowerCase()) return;
      e.preventDefault();
      if (inline) inputRef.current?.focus();
      else changeRef.current(!visibleRef.current);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [shortcut, hotkey, inline]);
  // Glide the marker to the active row. Runs when the row changes, never per frame.
  useLayoutEffect(() => {
    const scroller = scrollerRef.current;
    const marker = markerRef.current;
    if (!scroller || !marker) return;
    const place = () => {
      const row =
        current >= 0
          ? scroller.querySelector<HTMLElement>(
              '[data-index="' + current + '"]',
            )
          : null;
      if (!row) {
        marker.style.opacity = "0";
        return;
      }
      const top =
        row.getBoundingClientRect().top -
        scroller.getBoundingClientRect().top +
        scroller.scrollTop;
      const jump = marker.style.opacity !== "1";
      if (jump) marker.style.transition = "none";
      marker.style.transform = "translateY(" + top + "px)";
      marker.style.height = row.offsetHeight + "px";
      marker.style.opacity = "1";
      if (jump) {
        void marker.offsetHeight;
        marker.style.transition = "";
      }
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(scroller);
    return () => ro.disconnect();
  }, [current, groups, visible]);

  const reveal = (i: number) => {
    const scroller = scrollerRef.current;
    const row = scroller?.querySelector<HTMLElement>(
      '[data-index="' + i + '"]',
    );
    if (!scroller || !row) return;
    const top =
      row.getBoundingClientRect().top -
      scroller.getBoundingClientRect().top +
      scroller.scrollTop;
    if (top < scroller.scrollTop) scroller.scrollTop = top - 8;
    else if (
      top + row.offsetHeight >
      scroller.scrollTop + scroller.clientHeight
    )
      scroller.scrollTop = top + row.offsetHeight - scroller.clientHeight + 8;
  };

  const move = (step: number) => {
    if (firstEnabled < 0) return;
    let i = current;
    for (let n = 0; n < flat.length; n++) {
      i = (i + step + flat.length) % flat.length;
      if (enabled(i)) break;
    }
    setActive(i);
    reveal(i);
  };

  const choose = (item: CommandItem) => {
    if (item.disabled) return;
    if (item.items) {
      setDir("fwd");
      setStack((s) => [...s, item]);
      setQuery("");
      setActive(0);
      inputRef.current?.focus();
      return;
    }
    item.onSelect?.();
    onSelect?.(item);
    if (closeOnSelect && !inline) change(false);
    else {
      setQuery("");
      setStack([]);
    }
    if (item.href && !item.onSelect && !onSelect)
      window.location.assign(item.href);
  };

  const goToDepth = (depth: number) => {
    setDir("back");
    setStack((s) => s.slice(0, depth));
    setQuery("");
    setActive(0);
    inputRef.current?.focus();
  };
  const back = () => goToDepth(stack.length - 1);

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.nativeEvent.isComposing) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      move(e.key === "ArrowDown" ? 1 : -1);
    } else if (e.key === "Enter") {
      const m = flat[current];
      if (m) {
        e.preventDefault();
        choose(m.item);
      }
    } else if (e.key === "Backspace" && !query && stack.length) {
      e.preventDefault();
      back();
    } else if (e.key === "Escape" && (query || stack.length)) {
      // Clear, then go back a page; with nothing left, Escape closes the dialog natively.
      e.preventDefault();
      if (query) setQuery("");
      else back();
    }
  };

  const count = flat.length;
  const keys = (mac ? "⌘" : "Ctrl") + " " + hotkey.toUpperCase();
  const vars = { "--cmdk-accent-prop": accent } as CSSProperties;
  const parent = stack[stack.length - 1];

  const panel = (
    <div data-m="pane"
      className={C.panel + " " + (inline ? className : C.panelDialog)}
      data-decoration={decoration}
      data-inline={inline || undefined}
    >
      <div className={C.head}>
        <span className={C.search} aria-hidden="true">
          {icon("M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm5-2 4 4")}
        </span>
        {parent && (
          <div className={C.crumbs}>
            {stack.length > 1 && (
              <button data-m="key"
                type="button"
                className={C.crumbRoot}
                onClick={() => goToDepth(0)}
                aria-label="Back to start"
              >
                <span aria-hidden="true">…</span>
              </button>
            )}
            <button
              type="button"
              className={C.crumb}
              onClick={back}
              aria-label={"Back from " + parent.label}
            >
              <span className={C.chip}>
                <span aria-hidden="true">‹ </span>
                {parent.label}
              </span>
            </button>
          </div>
        )}
        <input
          ref={inputRef}
          className={C.input}
          type="text"
          role="combobox"
          aria-label={parent ? label + ": " + parent.label : label}
          aria-expanded={count > 0}
          aria-controls={count > 0 ? listId : undefined}
          aria-autocomplete="list"
          aria-activedescendant={current >= 0 ? optionId(current) : undefined}
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          placeholder={
            parent ? "Search " + parent.label.toLowerCase() + "…" : placeholder
          }
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
            if (scrollerRef.current) scrollerRef.current.scrollTop = 0;
          }}
          onKeyDown={onKeyDown}
        />
        {!inline && (
          <button data-m="key"
            type="button"
            className={C.esc}
            onClick={() => change(false)}
            aria-label="Close"
          >
            Esc
          </button>
        )}
      </div>
      <div ref={scrollerRef} className={C.scroller}>
        <div data-m="glide" ref={markerRef} className={C.marker} aria-hidden="true" />
        <div
          key={stack.map((s) => s.id).join("/")}
          data-dir={dir}
          className={C.page}
        >
          {count > 0 ? (
            <div
              id={listId}
              role="listbox"
              aria-label={parent ? parent.label : label}
              className={C.list}
            >
              {groups.map((g, gi) => {
                const head = uid + "-g" + gi;
                return (
                  <div
                    key={g.name || gi}
                    role="group"
                    aria-labelledby={g.name ? head : undefined}
                    aria-label={g.name ? undefined : "Results"}
                    className={C.group}
                  >
                    {g.name && (
                      <div id={head} className={C.heading} aria-hidden="true">
                        {g.name}
                      </div>
                    )}
                    {g.matches.map((m) => {
                      const i = flat.indexOf(m);
                      return (
                        <div data-m="wheel"
                          key={m.item.id}
                          id={optionId(i)}
                          role="option"
                          aria-selected={i === current}
                          aria-disabled={m.item.disabled || undefined}
                          data-index={i}
                          className={C.option}
                          onPointerMove={() =>
                            i !== current && enabled(i) && setActive(i)
                          }
                          onMouseDown={(e) => e.preventDefault()}
                          onClick={() => choose(m.item)}
                        >
                          {m.item.icon != null && (
                            <span className={C.icon} aria-hidden="true">
                              {m.item.icon}
                            </span>
                          )}
                          <span className={C.text}>
                            <span className={C.label}>
                              <Highlight text={m.item.label} marks={m.marks} />
                            </span>
                            {m.item.hint && (
                              <span className={C.hint}>{m.item.hint}</span>
                            )}
                          </span>
                          {m.item.shortcut && (
                            <span className={C.keys}>
                              <span className={C.sr}>
                                {", shortcut " + m.item.shortcut.join(" ")}
                              </span>
                              {m.item.shortcut.map((k, ki) => (
                                <kbd data-m="cap"
                                  key={ki}
                                  className={C.kbd + " " + C.kbdMin}
                                  aria-hidden="true"
                                >
                                  {k}
                                </kbd>
                              ))}
                            </span>
                          )}
                          {m.item.items && (
                            <span className={C.more}>
                              <span className={C.sr}>, opens more choices</span>
                              <span aria-hidden="true">›</span>
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className={C.empty}>
              <strong className={C.emptyTitle}>{emptyText}</strong>
              {query && <span>for “{query}”</span>}
            </div>
          )}
        </div>
      </div>
      <div className={C.foot} aria-hidden="true">
        <span className={C.footItem}>
          <kbd data-m="cap" className={C.kbd + " " + C.kbdMin}>↑</kbd>
          <kbd data-m="cap" className={C.kbd + " " + C.kbdMin}>↓</kbd> move
        </span>
        <span className={C.footItem}>
          <kbd data-m="cap" className={C.kbd + " " + C.kbdMin}>↵</kbd> open
        </span>
        <span className={C.footItem}>
          <kbd data-m="cap" className={C.kbd + " " + C.kbdMin}>Esc</kbd>{" "}
          {query || inline ? "clear" : stack.length ? "back" : "close"}
        </span>
        <span className={C.count}>
          {count + (count === 1 ? " result" : " results")}
        </span>
      </div>
      <div className={C.sr} role="status" aria-live="polite">
        {query
          ? count
            ? count + (count === 1 ? " result" : " results")
            : emptyText
          : ""}
      </div>
    </div>
  );

  if (inline) {
    return (
      <div data-mech="command-palette" className={C.root + " " + C.inline} data-theme={theme} style={vars}>
        {panel}
      <style>{mech}</style></div>
    );
  }

  return (
    <>
      {trigger != null && (
        <button data-m="key" data-mech="command-palette"
          type="button"
          className={C.root + " " + C.trigger + " " + className}
          data-theme={theme}
          style={vars}
          aria-haspopup="dialog"
          aria-keyshortcuts={
            shortcut
              ? (mac ? "Meta+" : "Control+") + hotkey.toUpperCase()
              : undefined
          }
          onClick={() => change(true)}
        >
          <span aria-hidden="true">
            {icon("M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm5-2 4 4")}
          </span>
          <span className={C.triggerLabel}>{trigger}</span>
          {shortcut && (
            <kbd data-m="cap" className={C.kbd + " " + C.triggerKeys} aria-hidden="true">
              {keys}
            </kbd>
          )}
        <style>{mech}</style></button>
      )}
      <dialog data-mech="command-palette"
        ref={dialogRef}
        className={C.root + " " + C.dialog}
        data-theme={theme}
        style={vars}
        aria-label={label}
        onClose={() => {
          if (visibleRef.current) change(false);
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) change(false);
        }}
        onKeyDown={(e) => {
          if (e.key !== "Tab") return;
          const nodes = Array.from(
            e.currentTarget.querySelectorAll<HTMLElement>("button,input"),
          ).filter(
            (el) => !el.matches(":disabled") && el.getClientRects().length,
          );
          const first = nodes[0];
          const last = nodes[nodes.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last?.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first?.focus();
          }
        }}
      >
        {visible && panel}
      <style>{mech}</style></dialog>
    </>
  );
}
`;export{e as default};