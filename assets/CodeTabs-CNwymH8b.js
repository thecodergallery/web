var e=`import { Fragment, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties, type KeyboardEvent } from 'react';

// Keys, drums, latches and the other moving parts.
const mech = \`/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='code-tabs'] {
  --m-a: var(--ctabs-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='code-tabs'][data-theme='light'] {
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
[data-mech] [data-m~='gone'] {
  display: none;
}
/* Hatch: swings down on a hinge along its top edge. */
[data-mech] [data-m~='hatch'] {
  transform-origin: top;
  animation: m-hatch 0.46s var(--m-snap);
}
@keyframes m-hatch {
  from {
    transform: perspective(900px) rotateX(-72deg);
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

/** Colour role of a piece of code. */
export type CodeTokenKind = 'plain' | 'keyword' | 'string' | 'comment' | 'number' | 'punct' | 'fn' | 'type' | 'prop';

/** One coloured piece of a line. */
export interface CodeToken {
  text: string;
  kind?: CodeTokenKind;
}

export interface CodeTab {
  /** Text on the tab, e.g. 'npm' or 'Button.tsx'. */
  label: string;
  /** The code. Copied exactly as written. */
  code?: string;
  /** js, jsx, ts, tsx, python, css, json, sh, bash, shell or text. Picks the colouring and the label. */
  language?: string;
  /** Shown above the code, e.g. 'src/Button.tsx'. */
  filename?: string;
  /** Line numbers (from 1) to highlight. */
  highlight?: number[];
  /** Overrides the lineNumbers prop for this tab. */
  lineNumbers?: boolean;
  /** Your own colouring: one array of tokens per line. Used instead of the built-in tokenizer. */
  tokens?: CodeToken[][];
}

/**
 * CodeTabs — a tabbed code block for files or package managers. A built-in
 * tokenizer colours JS, TS, CSS, JSON and shell, a teal indicator slides to the
 * active tab, lines can be numbered and highlighted, and the copy button falls
 * back to selecting the code when the clipboard is not available.
 */
export interface CodeTabsProps {
  /** The tabs. Defaults to a sample set of files. */
  tabs?: CodeTab[];
  /** Tab shown first. */
  defaultIndex?: number;
  /** Called when another tab is chosen. */
  onTabChange?: (index: number) => void;
  /** Number the lines. */
  lineNumbers?: boolean;
  /** Limit the height (px); longer code scrolls. */
  maxHeight?: number;
  /** Heading above the tabs. Empty hides it. */
  title?: string;
  /** Line under the heading. */
  text?: string;
  /** Accessible name of the tab list. */
  label?: string;
  theme?: 'dark' | 'light';
  accent?: string;
  decoration?: 'default' | 'none';
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

/** Every class is written out in full so Tailwind finds it. */
const C = {
  root: "group/ct relative box-border block w-full max-w-full min-w-0 overflow-hidden isolate border border-[color:var(--ctabs-border)] rounded-[16px] bg-[color:var(--ctabs-bg)] text-[color:var(--ctabs-fg)] [box-shadow:var(--ctabs-shadow)] [font-family:var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif)] text-left [--ctabs-accent:var(--cg-accent,var(--ctabs-accent-prop,#ff5a1f))] [--ctabs-focus:var(--cg-focus,var(--ctabs-fg))] [--ctabs-mono:var(--cg-font-mono,Geist_Mono_Variable,Geist_Mono,ui-monospace,SFMono-Regular,Menlo,monospace)] data-[theme=dark]:[--ctabs-bg:var(--cg-card,#232328)] data-[theme=dark]:[--ctabs-fg:var(--cg-card-fg,var(--cg-fg,#f4f4f5))] data-[theme=dark]:[--ctabs-muted:var(--cg-muted,#a3a3ab)] data-[theme=dark]:[--ctabs-border:var(--cg-border,#2f2f35)] data-[theme=dark]:[--ctabs-code:color-mix(in_oklab,var(--ctabs-bg)_82%,#000)] data-[theme=dark]:[--ctabs-strong:color-mix(in_oklab,var(--ctabs-accent)_75%,#fff)] data-[theme=dark]:[--ctabs-danger:#ff9e8f] data-[theme=dark]:[--ctabs-shadow:0_6px_0_rgb(0_0_0_/_0.32)] data-[theme=dark]:[--ctabs-t-keyword:#8fd3ff] data-[theme=dark]:[--ctabs-t-string:#a6e9b9] data-[theme=dark]:[--ctabs-t-comment:#7f9599] data-[theme=dark]:[--ctabs-t-number:#f3c58f] data-[theme=dark]:[--ctabs-t-fn:#5ee8d3] data-[theme=dark]:[--ctabs-t-type:#c9b2ff] data-[theme=dark]:[--ctabs-t-prop:#a9c4ff] data-[theme=dark]:[--ctabs-t-punct:#9aabb0] data-[theme=dark]:[--ctabs-t-plain:#dfe9eb] data-[theme=light]:[--ctabs-bg:var(--cg-card,#ffffff)] data-[theme=light]:[--ctabs-fg:var(--cg-card-fg,var(--cg-fg,#101011))] data-[theme=light]:[--ctabs-muted:var(--cg-muted,#57575c)] data-[theme=light]:[--ctabs-border:var(--cg-border,#d2d2d1)] data-[theme=light]:[--ctabs-code:color-mix(in_oklab,var(--ctabs-bg)_96%,#0f3a36)] data-[theme=light]:[--ctabs-strong:color-mix(in_oklab,var(--ctabs-accent)_60%,#000)] data-[theme=light]:[--ctabs-danger:#b42318] data-[theme=light]:[--ctabs-shadow:0_6px_0_rgb(0_0_0_/_0.32)] data-[theme=light]:[--ctabs-t-keyword:#0a5c9e] data-[theme=light]:[--ctabs-t-string:#17703f] data-[theme=light]:[--ctabs-t-comment:#53636a] data-[theme=light]:[--ctabs-t-number:#984a00] data-[theme=light]:[--ctabs-t-fn:#00706a] data-[theme=light]:[--ctabs-t-type:#6538c9] data-[theme=light]:[--ctabs-t-prop:#2d55a0] data-[theme=light]:[--ctabs-t-punct:#4f5f63] data-[theme=light]:[--ctabs-t-plain:#182326] before:content-[''] before:absolute before:inset-0 before:-z-10 before:rounded-[inherit] before:pointer-events-none before:[background:radial-gradient(70%_120px_at_100%_0%,color-mix(in_oklab,var(--ctabs-accent)_16%,transparent),transparent_75%),linear-gradient(90deg,transparent_10%,color-mix(in_oklab,var(--ctabs-accent)_55%,transparent)_50%,transparent_90%)_top/100%_1px_no-repeat] data-[decoration=none]:before:hidden forced-colors:before:hidden",
  head: "px-5 pt-5 pb-3",
  title: "m-0 text-[clamp(1.25rem,3.4vw,1.625rem)] font-semibold leading-[1.15] tracking-[-0.025em] [text-wrap:balance] [font-family:var(--cg-font-display,var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif))]",
  text: "m-0 mt-1 text-[15px] leading-normal text-[color:var(--ctabs-muted)]",
  bar: "flex items-end gap-2 pt-1.5 px-2 pb-0 border-b border-[color:var(--ctabs-border)]",
  tabs: "[contain:inline-size] relative flex flex-[1_1_auto] min-w-0 overflow-x-auto overflow-y-hidden [scrollbar-width:thin] [overscroll-behavior-x:contain]",
  tab: "flex-none min-h-11 max-w-[260px] px-3.5 py-0 border-0 rounded-t-[10px] bg-transparent text-[color:var(--ctabs-muted)] [font:500_13px/1.2_var(--ctabs-mono)] whitespace-nowrap overflow-hidden text-ellipsis cursor-pointer [transition:color_.2s_ease,background-color_.2s_ease] motion-reduce:[transition:none] hover:text-[color:var(--ctabs-fg)] aria-selected:text-[color:var(--ctabs-fg)] aria-selected:bg-[color-mix(in_oklab,var(--ctabs-accent)_9%,transparent)] focus-visible:outline-2 focus-visible:-outline-offset-3 focus-visible:outline-[color:var(--ctabs-focus)] forced-colors:aria-selected:text-[Highlight]",
  marker: "absolute left-0 bottom-0 w-[100px] h-0.5 rounded-[2px] bg-[color:var(--ctabs-accent)] [box-shadow:none] group-data-[decoration=none]/ct:[box-shadow:none] opacity-0 origin-left pointer-events-none [transition:transform_.42s_cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:[transition:none] forced-colors:bg-[Highlight] forced-colors:[box-shadow:none]",
  copy: "flex-none inline-flex items-center gap-1.5 min-w-11 min-h-11 mb-1 px-3 py-0 border border-[color:var(--ctabs-border)] rounded-[10px] bg-transparent text-[color:var(--ctabs-muted)] [font:500_13px/1_var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif)] cursor-pointer [transition:color_.2s_ease,border-color_.2s_ease] motion-reduce:[transition:none] hover:text-[color:var(--ctabs-fg)] hover:border-[color:color-mix(in_oklab,var(--ctabs-accent)_60%,var(--ctabs-border))] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[color:var(--ctabs-focus)] data-[state=copied]:text-[color:var(--ctabs-strong)] data-[state=copied]:border-[color:var(--ctabs-strong)] data-[state=failed]:text-[color:var(--ctabs-danger)] data-[state=failed]:border-[color:var(--ctabs-danger)]",
  copyText: "",
  fail: "m-0 py-2.5 px-4 border-b border-[color:var(--ctabs-border)] bg-[color-mix(in_oklab,var(--ctabs-danger)_12%,var(--ctabs-bg))] text-[color:var(--ctabs-fg)] text-[13px] leading-normal [overflow-wrap:anywhere]",
  kbd: "inline-block py-px px-1.5 border border-b-2 border-[color:var(--ctabs-border)] rounded-[6px] bg-[color:var(--ctabs-bg)] [font:500_13px/1.4_var(--ctabs-mono)]",
  empty: "m-0 py-10 px-4 text-[color:var(--ctabs-muted)] text-[14px] text-center",
  panel: "",
  meta: "flex items-center gap-3 min-h-[38px] px-4 py-0 bg-[color:var(--ctabs-code)] border-b border-dashed border-[color:var(--ctabs-border)]",
  file: "flex-1 min-w-0 text-[color:var(--ctabs-muted)] [font:13px/1.4_var(--ctabs-mono)] [overflow-wrap:anywhere]",
  lang: "flex-none py-[3px] px-2 border border-[color:var(--ctabs-border)] rounded-[10px] text-[color:var(--ctabs-muted)] [font:600_10.5px/1.2_var(--ctabs-mono)] ",
  scroller: "[contain:inline-size] overflow-auto [overscroll-behavior-x:contain] bg-[color:var(--ctabs-code)] [font:13.5px/1.7_var(--ctabs-mono)] [scrollbar-width:thin] rounded-b-[16px] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[color:var(--ctabs-focus)]",
  grid: "relative grid grid-cols-[minmax(0,1fr)] min-w-max py-3.5 px-0 data-[numbered]:grid-cols-[auto_minmax(0,1fr)]",
  marks: "absolute top-3.5 left-0 right-0 pointer-events-none",
  mark: "absolute left-0 right-0 top-[calc(var(--line)*1lh)] h-[1lh] bg-[color-mix(in_oklab,var(--ctabs-accent)_14%,var(--ctabs-code))] [box-shadow:inset_3px_0_0_var(--ctabs-accent)] forced-colors:[forced-color-adjust:none] forced-colors:bg-transparent forced-colors:border-y forced-colors:border-[Highlight] forced-colors:[box-shadow:inset_3px_0_0_Highlight]",
  gutter: "sticky left-0 z-[2] flex flex-col bg-[color:var(--ctabs-code)] text-[color:var(--ctabs-muted)] text-right select-none",
  num: "block pr-3.5 pl-[18px] py-0 tabular-nums data-[hl]:bg-[color-mix(in_oklab,var(--ctabs-accent)_14%,var(--ctabs-code))] data-[hl]:[box-shadow:inset_3px_0_0_var(--ctabs-accent)] data-[hl]:text-[color:var(--ctabs-fg)] forced-colors:data-[hl]:[forced-color-adjust:none] forced-colors:data-[hl]:bg-[Highlight] forced-colors:data-[hl]:text-[HighlightText] forced-colors:data-[hl]:[box-shadow:none]",
  pre: "relative z-[1] m-0 pr-6 pl-[18px] py-0 [font:inherit] whitespace-pre [tab-size:2]",
  code: "[font:inherit] text-[color:var(--ctabs-t-plain)] selection:bg-[color-mix(in_oklab,var(--ctabs-accent)_38%,transparent)]",
  tok: "data-[k=keyword]:text-[color:var(--ctabs-t-keyword)] data-[k=string]:text-[color:var(--ctabs-t-string)] data-[k=comment]:text-[color:var(--ctabs-t-comment)] data-[k=comment]:italic data-[k=number]:text-[color:var(--ctabs-t-number)] data-[k=fn]:text-[color:var(--ctabs-t-fn)] data-[k=type]:text-[color:var(--ctabs-t-type)] data-[k=prop]:text-[color:var(--ctabs-t-prop)] data-[k=punct]:text-[color:var(--ctabs-t-punct)]",
  sr: "sr-only",
};

/** Sample code: replace it with your own. */
const SAMPLE_TABS: CodeTab[] = [
  {
    label: 'Counter.tsx',
    filename: 'src/Counter.tsx',
    language: 'tsx',
    highlight: [5, 6],
    code: \`import { useState } from 'react';

export function Counter({ start = 0 }: { start?: number }) {
  // Sample code: a tiny counter
  const [count, setCount] = useState(start);
  const label = \\\`Clicked \\\${count} times\\\`;
  return (
    <button type="button" className="counter" onClick={() => setCount((c) => c + 1)}>
      {label}
    </button>
  );
}\`,
  },
  {
    label: 'counter.css',
    filename: 'src/counter.css',
    language: 'css',
    highlight: [3],
    code: \`/* Sample styles */
.counter {
  min-height: 44px;
  padding: 0 18px;
  border-radius: 10px;
  background: #0f766e;
  color: #ffffff;
}

@media (prefers-reduced-motion: reduce) {
  .counter { transition: none; }
}\`,
  },
  {
    label: 'package.json',
    filename: 'package.json',
    language: 'json',
    code: \`{
  "name": "sample-counter",
  "private": true,
  "scripts": { "dev": "vite", "build": "vite build" },
  "dependencies": { "react": "^19.0.0" }
}\`,
  },
  {
    label: 'Terminal',
    language: 'sh',
    lineNumbers: false,
    code: \`# Sample commands
npm install react react-dom
npm run dev -- --port 5173\`,
  },
];

const JS_WORDS = new Set(
  'import export from default function return const let var if else for while do switch case break continue new class extends super this typeof instanceof in of as async await yield try catch finally throw interface type enum implements null undefined true false void delete static readonly public private protected keyof satisfies'.split(' '),
);

const PY_WORDS = new Set(
  'False None True and as assert async await break case class continue def del elif else except finally for from global if import in is lambda match nonlocal not or pass raise return self try while with yield'.split(' '),
);

const RX = {
  ws: /\\s+/y,
  slash: /\\/\\/[^\\n]*/y,
  block: /\\/\\*[\\s\\S]*?(?:\\*\\/|$)/y,
  hash: /#[^\\n]*/y,
  str: /'(?:\\\\.|[^'\\\\\\n])*'?|"(?:\\\\.|[^"\\\\\\n])*"?/y,
  tpl: /\`(?:\\\\[\\s\\S]|[^\`\\\\])*\`?/y,
  num: /(?:0[xX][\\da-fA-F_]+|\\d[\\d_]*(?:\\.\\d+)?(?:[eE][+-]?\\d+)?n?)(?![\\w$])/y,
  ident: /[A-Za-z_$][\\w$]*/y,
  cssNum: /-?(?:\\d+\\.?\\d*|\\.\\d+)(?:%|[a-zA-Z]+)?/y,
  hex: /#[\\da-fA-F]{3,8}(?![\\w-])/y,
  at: /@[\\w-]+/y,
  cssWord: /-{0,2}[A-Za-z_][\\w-]*/y,
  shVar: /\\$\\{?\\w+\\}?/y,
  flag: /--?[\\w-]+/y,
  shWord: /[^\\s'"#$|&;<>()]+/y,
  pyStr: /[rRbBfFuU]{0,2}(?:"""[\\s\\S]*?(?:"""|$)|'''[\\s\\S]*?(?:'''|$)|'(?:\\\\.|[^'\\\\\\n])*'?|"(?:\\\\.|[^"\\\\\\n])*"?)/y,
  pyAt: /@[\\w.]+/y,
  jsonNum: /-?\\d+(?:\\.\\d+)?(?:[eE][+-]?\\d+)?/y,
};

const take = (re: RegExp, s: string, i: number) => {
  re.lastIndex = i;
  const m = re.exec(s);
  return m ? m[0] : '';
};
const nextChar = (s: string, i: number) => {
  while (s[i] === ' ' || s[i] === '\\t') i++;
  return s[i] ?? '';
};

type Family = 'js' | 'py' | 'css' | 'sh' | 'json' | 'text';
const familyOf = (lang = ''): Family => {
  const l = lang.toLowerCase();
  if (/^(js|jsx|ts|tsx|mjs|cjs|javascript|typescript)$/.test(l)) return 'js';
  if (/^(py|python|python3)$/.test(l)) return 'py';
  if (/^(css|scss|less)$/.test(l)) return 'css';
  if (/^(sh|bash|zsh|shell|console|terminal)$/.test(l)) return 'sh';
  if (/^(json|json5|jsonc)$/.test(l)) return 'json';
  return 'text';
};

/** A small, dependency-free tokenizer for common JS/TS/CSS/JSON/shell tokens. */
function tokenize(code: string, lang?: string): CodeToken[][] {
  const fam = familyOf(lang);
  const out: CodeToken[] = [];
  const push = (text: string, kind: CodeTokenKind) => {
    const last = out[out.length - 1];
    if (last && last.kind === kind) last.text += text;
    else out.push({ text, kind });
  };
  let i = 0;
  let depth = 0;
  let parens = 0;
  let lineStart = true;
  while (fam !== 'text' && i < code.length) {
    const ch = code[i] ?? '';
    let m = take(RX.ws, code, i);
    if (m) {
      push(m, 'plain');
      if (m.includes('\\n')) lineStart = true;
      i += m.length;
      continue;
    }
    const wasStart = lineStart;
    lineStart = false;
    if (fam === 'js') {
      if ((m = take(RX.slash, code, i) || take(RX.block, code, i))) push(m, 'comment');
      else if ((m = take(RX.str, code, i) || take(RX.tpl, code, i))) push(m, 'string');
      else if ((m = take(RX.ident, code, i))) {
        const before = code[i - 1] === '<' || (code[i - 1] === '/' && code[i - 2] === '<');
        const end = i + m.length;
        const attr = code[end] === '=' && code[end + 1] !== '=' && code[end + 1] !== '>' && /\\s/.test(code[i - 1] ?? '');
        push(m, attr ? 'prop' : JS_WORDS.has(m) ? 'keyword' : nextChar(code, end) === '(' ? 'fn' : before || /^[A-Z]/.test(m) ? 'type' : 'plain');
      } else if ((m = take(RX.num, code, i))) push(m, 'number');
      else push((m = ch), 'punct');
    } else if (fam === 'py') {
      if ((m = take(RX.hash, code, i))) push(m, 'comment');
      else if ((m = take(RX.pyStr, code, i))) push(m, 'string');
      else if (wasStart && (m = take(RX.pyAt, code, i))) push(m, 'fn');
      else if ((m = take(RX.ident, code, i))) {
        const end = i + m.length;
        const named = parens > 0 && /^\\s*=(?!=)/.test(code.slice(end));
        push(m, PY_WORDS.has(m) ? 'keyword' : named ? 'prop' : nextChar(code, end) === '(' ? 'fn' : /^[A-Z]/.test(m) ? 'type' : 'plain');
      } else if ((m = take(RX.num, code, i))) push(m, 'number');
      else {
        m = ch;
        if (ch === '(') parens++;
        else if (ch === ')') parens = Math.max(0, parens - 1);
        push(m, 'punct');
      }
    } else if (fam === 'css') {
      if ((m = take(RX.block, code, i))) push(m, 'comment');
      else if ((m = take(RX.str, code, i))) push(m, 'string');
      else if ((m = take(RX.at, code, i))) push(m, 'keyword');
      else if (depth > 0 && (m = take(RX.hex, code, i))) push(m, 'number');
      else if ((m = take(RX.cssNum, code, i))) push(m, 'number');
      else if ((m = take(RX.cssWord, code, i))) {
        const next = nextChar(code, i + m.length);
        const rest = code.slice(i + m.length);
        const stop = rest[rest.search(/[{;}]/)];
        push(m, next === '(' ? 'fn' : parens > 0 ? (next === ':' ? 'prop' : 'plain') : stop === '{' ? 'type' : next === ':' ? 'prop' : 'plain');
      } else {
        m = ch;
        if (ch === '{') depth++;
        else if (ch === '}') depth = Math.max(0, depth - 1);
        else if (ch === '(') parens++;
        else if (ch === ')') parens = Math.max(0, parens - 1);
        push(m, 'punct');
      }
    } else if (fam === 'sh') {
      const afterSpace = i === 0 || /\\s/.test(code[i - 1] ?? '');
      if (afterSpace && (m = take(RX.hash, code, i))) push(m, 'comment');
      else if ((m = take(RX.str, code, i))) push(m, 'string');
      else if ((m = take(RX.shVar, code, i))) push(m, 'number');
      else if (afterSpace && (m = take(RX.flag, code, i))) push(m, 'prop');
      else if ((m = take(RX.shWord, code, i))) push(m, wasStart ? 'fn' : 'plain');
      else {
        push((m = ch), 'punct');
        if (ch === '|' || ch === ';' || ch === '&') lineStart = true;
      }
    } else {
      if ((m = take(RX.str, code, i))) push(m, nextChar(code, i + m.length) === ':' ? 'prop' : 'string');
      else if ((m = take(RX.jsonNum, code, i))) push(m, 'number');
      else if ((m = take(RX.ident, code, i))) push(m, /^(true|false|null)$/.test(m) ? 'keyword' : 'plain');
      else push((m = ch), 'punct');
    }
    i += m.length;
  }
  if (fam === 'text') out.push({ text: code, kind: 'plain' });
  // Split tokens that span lines (block comments, template strings).
  const lines: CodeToken[][] = [[]];
  for (const t of out) {
    t.text.split('\\n').forEach((part, n) => {
      if (n > 0) lines.push([]);
      if (part) lines[lines.length - 1]?.push({ text: part, kind: t.kind ?? 'plain' });
    });
  }
  return lines;
}

const LANG_NAMES: Record<Family, string> = { js: 'JavaScript', py: 'Python', css: 'CSS', sh: 'Shell', json: 'JSON', text: 'Text' };
const langLabel = (lang?: string) => {
  const l = (lang ?? '').toLowerCase();
  if (l === 'ts' || l === 'typescript') return 'TypeScript';
  if (l === 'tsx') return 'TSX';
  if (l === 'jsx') return 'JSX';
  if (!lang) return '';
  const fam = familyOf(l);
  // A language without colouring still gets its own name on the badge.
  return fam === 'text' && !/^(text|txt|plain|plaintext)$/.test(l) ? lang.charAt(0).toUpperCase() + lang.slice(1) : LANG_NAMES[fam];
};

const noop = () => () => {};
const isMac = () => /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

const svg = (d: string) => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);
const ICON_COPY = 'M9 9h10v11H9zM5 15V4h10';
const ICON_DONE = 'm5 12.5 4.5 4.5L19 7.5';
const ICON_FAIL = 'M12 8v5m0 3.5v.01M10.3 3.9 2.6 17.5A2 2 0 0 0 4.3 20.5h15.4a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z';

type CopyState = 'idle' | 'copied' | 'failed';

export default function CodeTabs({
  tabs = SAMPLE_TABS,
  defaultIndex = 0,
  onTabChange,
  lineNumbers = true,
  maxHeight,
  title = '',
  text = '',
  label = 'Code examples',
  theme = 'dark',
  accent = '#FF5A1F',
  decoration = 'none',
  id,
  className = '',
}: CodeTabsProps) {
  const uid = useId();
  const [picked, setPicked] = useState(defaultIndex);
  const [copy, setCopy] = useState<CopyState>('idle');
  const [message, setMessage] = useState('');
  const mac = useSyncExternalStore(noop, isMac, () => false);
  const listRef = useRef<HTMLDivElement>(null);
  const markerRef = useRef<HTMLSpanElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const codeRefs = useRef<(HTMLElement | null)[]>([]);
  const timer = useRef(0);
  const alive = useRef(false);
  const count = tabs.length;
  const index = count ? Math.min(Math.max(picked, 0), count - 1) : -1;
  const parsed = useMemo(() => tabs.map((tab) => tab.tokens ?? tokenize((tab.code ?? '').replace(/\\r\\n?/g, '\\n').replace(/\\n$/, ''), tab.language)), [tabs]);

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
      window.clearTimeout(timer.current);
    };
  }, []);

  // Slide the indicator under the active tab (transform only) and keep that tab in view.
  useLayoutEffect(() => {
    const list = listRef.current;
    const marker = markerRef.current;
    if (!list || !marker) return;
    const place = () => {
      const tab = tabRefs.current[index];
      if (!tab) {
        marker.style.opacity = '0';
        return;
      }
      const jump = marker.style.opacity !== '1';
      if (jump) marker.style.transition = 'none';
      marker.style.transform = 'translateX(' + tab.offsetLeft + 'px) scaleX(' + tab.offsetWidth / 100 + ')';
      marker.style.opacity = '1';
      if (jump) {
        void marker.offsetWidth;
        marker.style.transition = '';
      }
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(list);
    const tab = tabRefs.current[index];
    if (tab) ro.observe(tab);
    return () => ro.disconnect();
  }, [index, tabs]);

  const reveal = (i: number) => {
    const list = listRef.current;
    const tab = tabRefs.current[i];
    if (!list || !tab) return;
    if (tab.offsetLeft < list.scrollLeft) list.scrollLeft = tab.offsetLeft - 8;
    else if (tab.offsetLeft + tab.offsetWidth > list.scrollLeft + list.clientWidth) list.scrollLeft = tab.offsetLeft + tab.offsetWidth - list.clientWidth + 8;
  };

  const select = (i: number, focus = false) => {
    if (i !== index) {
      setPicked(i);
      setCopy('idle');
      setMessage('');
      window.clearTimeout(timer.current);
      onTabChange?.(i);
    }
    reveal(i);
    if (focus) tabRefs.current[i]?.focus();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    let next = -1;
    if (e.key === 'ArrowRight') next = (index + 1) % count;
    else if (e.key === 'ArrowLeft') next = (index - 1 + count) % count;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = count - 1;
    if (next < 0 || !count) return;
    e.preventDefault();
    select(next, true);
  };

  const settle = (state: CopyState, text: string, ms: number) => {
    if (!alive.current) return;
    setCopy(state);
    setMessage(text);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      setCopy('idle');
      setMessage('');
    }, ms);
  };

  const onCopy = async () => {
    const tab = tabs[index];
    if (!tab) return;
    const text = tab.code ?? (tab.tokens ?? []).map((l) => l.map((t) => t.text).join('')).join('\\n');
    try {
      if (!window.isSecureContext || !navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(text);
      settle('copied', 'Copied to clipboard', 2000);
    } catch {
      // Select the code so it can be copied by hand.
      const code = codeRefs.current[index];
      const sel = window.getSelection();
      if (code && sel) {
        const range = document.createRange();
        range.selectNodeContents(code);
        sel.removeAllRanges();
        sel.addRange(range);
      }
      settle('failed', 'Copy failed. The code is selected: press ' + (isMac() ? 'Command' : 'Control') + ' C to copy it.', 8000);
    }
  };

  const vars = { '--ctabs-accent-prop': accent } as CSSProperties;
  const keys = mac ? '⌘C' : 'Ctrl+C';

  return (
    <div data-m="pane" id={id} data-mech="code-tabs" className={C.root + ' ' + className} data-theme={theme} data-decoration={decoration} style={vars}>
      {(title || text) && (
        <div className={C.head}>
          {title && <h2 className={C.title}>{title}</h2>}
          {text && <p className={C.text}>{text}</p>}
        </div>
      )}
      <div className={C.bar}>
        <div ref={listRef} className={C.tabs} role="tablist" aria-label={label} onKeyDown={onKeyDown}>
          {tabs.map((tab, i) => (
            <button data-m="key"
              key={i}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              id={uid + '-tab' + i}
              type="button"
              role="tab"
              className={C.tab}
              aria-selected={i === index}
              aria-controls={uid + '-panel' + i}
              tabIndex={i === index ? 0 : -1}
              onClick={() => select(i)}
            >
              {tab.label}
            </button>
          ))}
          <span data-m="gone" ref={markerRef} className={C.marker} aria-hidden="true" />
        </div>
        {count > 0 && (
          <button data-m="key" type="button" className={C.copy} data-state={copy} onClick={onCopy} aria-label={copy === 'idle' ? 'Copy code' : undefined}>
            {svg(copy === 'copied' ? ICON_DONE : copy === 'failed' ? ICON_FAIL : ICON_COPY)}
            <span className={C.copyText}>{copy === 'copied' ? 'Copied' : copy === 'failed' ? 'Copy failed' : 'Copy'}</span>
          </button>
        )}
      </div>
      {copy === 'failed' && (
        <p className={C.fail}>
          Copy failed — the code is selected. Press <kbd data-m="cap" className={C.kbd}>{keys}</kbd> to copy it.
        </p>
      )}
      {count === 0 && <p className={C.empty}>No code to show.</p>}
      {tabs.map((tab, i) => {
        const lines = parsed[i] ?? [];
        const marks = new Set(tab.highlight ?? []);
        const numbered = tab.lineNumbers ?? lineNumbers;
        const lang = langLabel(tab.language);
        const name = tab.filename ?? tab.label;
        return (
          <div data-m="hatch" key={i} id={uid + '-panel' + i} role="tabpanel" aria-labelledby={uid + '-tab' + i} className={C.panel} hidden={i !== index}>
            {(tab.filename || lang) && (
              <div className={C.meta}>
                <span className={C.file}>{tab.filename}</span>
                {lang && <span className={C.lang}>{lang}</span>}
              </div>
            )}
            <div className={C.scroller} tabIndex={0} role="region" aria-label={name + ' code'} style={maxHeight ? { maxHeight } : undefined}>
              <div className={C.grid} data-numbered={numbered || undefined}>
                {marks.size > 0 && (
                  <span className={C.marks} aria-hidden="true">
                    {[...marks].map((n) => (
                      <span key={n} className={C.mark} style={{ '--line': n - 1 } as CSSProperties} />
                    ))}
                  </span>
                )}
                {numbered && (
                  <span className={C.gutter} aria-hidden="true">
                    {lines.map((_, n) => (
                      <span key={n} className={C.num} data-hl={marks.has(n + 1) || undefined}>
                        {n + 1}
                      </span>
                    ))}
                  </span>
                )}
                <pre className={C.pre}>
                  <code
                    ref={(el) => {
                      codeRefs.current[i] = el;
                    }}
                    className={C.code}
                  >
                    {lines.map((line, n) => (
                      <Fragment key={n}>
                        {line.map((t, k) => (t.kind && t.kind !== 'plain' ? <span key={k} className={C.tok} data-k={t.kind}>{t.text}</span> : t.text))}
                        {n < lines.length - 1 ? '\\n' : ''}
                      </Fragment>
                    ))}
                  </code>
                </pre>
              </div>
            </div>
            {marks.size > 0 && <p className={C.sr}>{'Highlighted lines: ' + [...marks].join(', ')}</p>}
          </div>
        );
      })}
      <span className={C.sr} role="status" aria-live="polite">
        {message}
      </span>
    <style>{mech}</style></div>
  );
}
`;export{e as default};