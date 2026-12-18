var e=`import { Fragment, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties, type KeyboardEvent } from 'react';\r
\r
/** Colour role of a piece of code. */\r
export type CodeTokenKind = 'plain' | 'keyword' | 'string' | 'comment' | 'number' | 'punct' | 'fn' | 'type' | 'prop';\r
\r
/** One coloured piece of a line. */\r
export interface CodeToken {\r
  text: string;\r
  kind?: CodeTokenKind;\r
}\r
\r
export interface CodeTab {\r
  /** Text on the tab, e.g. 'npm' or 'Button.tsx'. */\r
  label: string;\r
  /** The code. Copied exactly as written. */\r
  code?: string;\r
  /** js, jsx, ts, tsx, css, json, sh, bash, shell or text. Picks the colouring and the label. */\r
  language?: string;\r
  /** Shown above the code, e.g. 'src/Button.tsx'. */\r
  filename?: string;\r
  /** Line numbers (from 1) to highlight. */\r
  highlight?: number[];\r
  /** Overrides the lineNumbers prop for this tab. */\r
  lineNumbers?: boolean;\r
  /** Your own colouring: one array of tokens per line. Used instead of the built-in tokenizer. */\r
  tokens?: CodeToken[][];\r
}\r
\r
/**\r
 * CodeTabs — a tabbed code block for files or package managers. A built-in\r
 * tokenizer colours JS, TS, CSS, JSON and shell, a teal indicator slides to the\r
 * active tab, lines can be numbered and highlighted, and the copy button falls\r
 * back to selecting the code when the clipboard is not available.\r
 */\r
export interface CodeTabsProps {\r
  /** The tabs. Defaults to a sample set of files. */\r
  tabs?: CodeTab[];\r
  /** Tab shown first. */\r
  defaultIndex?: number;\r
  /** Called when another tab is chosen. */\r
  onTabChange?: (index: number) => void;\r
  /** Number the lines. */\r
  lineNumbers?: boolean;\r
  /** Limit the height (px); longer code scrolls. */\r
  maxHeight?: number;\r
  /** Accessible name of the tab list. */\r
  label?: string;\r
  theme?: 'dark' | 'light';\r
  accent?: string;\r
  decoration?: 'default' | 'none';\r
  className?: string;\r
}\r
\r
/** Every class is written out in full so Tailwind finds it. */\r
const C = {\r
  root: "group/ct relative box-border block w-full max-w-full min-w-0 overflow-hidden isolate border border-[color:var(--ctabs-border)] rounded-[18px] bg-[color:var(--ctabs-bg)] text-[color:var(--ctabs-fg)] [box-shadow:var(--ctabs-shadow)] [font-family:var(--cg-font-body,ui-sans-serif,system-ui,sans-serif)] text-left [--ctabs-accent:var(--cg-accent,var(--ctabs-accent-prop,#2ee6c5))] [--ctabs-focus:var(--cg-focus,var(--ctabs-accent))] [--ctabs-mono:var(--cg-font-mono,ui-monospace,SFMono-Regular,Menlo,Consolas,monospace)] data-[theme=dark]:[--ctabs-bg:var(--cg-card,#0e1719)] data-[theme=dark]:[--ctabs-fg:var(--cg-card-fg,var(--cg-fg,#e9f1f2))] data-[theme=dark]:[--ctabs-muted:var(--cg-muted,#93a4a8)] data-[theme=dark]:[--ctabs-border:var(--cg-border,#1f2c2f)] data-[theme=dark]:[--ctabs-code:color-mix(in_oklab,var(--ctabs-bg)_82%,#000)] data-[theme=dark]:[--ctabs-strong:color-mix(in_oklab,var(--ctabs-accent)_75%,#fff)] data-[theme=dark]:[--ctabs-danger:#ff9e8f] data-[theme=dark]:[--ctabs-shadow:0_30px_70px_-40px_rgb(0_0_0/0.8)] data-[theme=dark]:[--ctabs-t-keyword:#8fd3ff] data-[theme=dark]:[--ctabs-t-string:#a6e9b9] data-[theme=dark]:[--ctabs-t-comment:#7f9599] data-[theme=dark]:[--ctabs-t-number:#f3c58f] data-[theme=dark]:[--ctabs-t-fn:#5ee8d3] data-[theme=dark]:[--ctabs-t-type:#c9b2ff] data-[theme=dark]:[--ctabs-t-prop:#a9c4ff] data-[theme=dark]:[--ctabs-t-punct:#9aabb0] data-[theme=dark]:[--ctabs-t-plain:#dfe9eb] data-[theme=light]:[--ctabs-bg:var(--cg-card,#ffffff)] data-[theme=light]:[--ctabs-fg:var(--cg-card-fg,var(--cg-fg,#121b1d))] data-[theme=light]:[--ctabs-muted:var(--cg-muted,#566569)] data-[theme=light]:[--ctabs-border:var(--cg-border,#dfe5e5)] data-[theme=light]:[--ctabs-code:color-mix(in_oklab,var(--ctabs-bg)_96%,#0f3a36)] data-[theme=light]:[--ctabs-strong:color-mix(in_oklab,var(--ctabs-accent)_60%,#000)] data-[theme=light]:[--ctabs-danger:#b42318] data-[theme=light]:[--ctabs-shadow:0_30px_70px_-44px_rgb(16_50_46/0.35)] data-[theme=light]:[--ctabs-t-keyword:#0a5c9e] data-[theme=light]:[--ctabs-t-string:#17703f] data-[theme=light]:[--ctabs-t-comment:#53636a] data-[theme=light]:[--ctabs-t-number:#984a00] data-[theme=light]:[--ctabs-t-fn:#00706a] data-[theme=light]:[--ctabs-t-type:#6538c9] data-[theme=light]:[--ctabs-t-prop:#2d55a0] data-[theme=light]:[--ctabs-t-punct:#4f5f63] data-[theme=light]:[--ctabs-t-plain:#182326] before:content-[''] before:absolute before:inset-0 before:-z-10 before:rounded-[inherit] before:pointer-events-none before:[background:radial-gradient(70%_120px_at_100%_0%,color-mix(in_oklab,var(--ctabs-accent)_16%,transparent),transparent_75%),linear-gradient(90deg,transparent_10%,color-mix(in_oklab,var(--ctabs-accent)_55%,transparent)_50%,transparent_90%)_top/100%_1px_no-repeat] data-[decoration=none]:before:hidden forced-colors:before:hidden",\r
  bar: "flex items-end gap-2 pt-1.5 px-2 pb-0 border-b border-[color:var(--ctabs-border)]",\r
  tabs: "[contain:inline-size] relative flex flex-[1_1_auto] min-w-0 overflow-x-auto overflow-y-hidden [scrollbar-width:thin] [overscroll-behavior-x:contain]",\r
  tab: "flex-none min-h-11 max-w-[260px] px-3.5 py-0 border-0 rounded-t-[10px] bg-transparent text-[color:var(--ctabs-muted)] [font:500_13px/1.2_var(--ctabs-mono)] whitespace-nowrap overflow-hidden text-ellipsis cursor-pointer [transition:color_.2s_ease,background-color_.2s_ease] motion-reduce:[transition:none] hover:text-[color:var(--ctabs-fg)] aria-selected:text-[color:var(--ctabs-fg)] aria-selected:bg-[color-mix(in_oklab,var(--ctabs-accent)_9%,transparent)] focus-visible:outline-2 focus-visible:-outline-offset-3 focus-visible:outline-[color:var(--ctabs-focus)] forced-colors:aria-selected:text-[Highlight]",\r
  marker: "absolute left-0 bottom-0 w-[100px] h-0.5 rounded-[2px] bg-[color:var(--ctabs-accent)] [box-shadow:0_0_12px_color-mix(in_oklab,var(--ctabs-accent)_70%,transparent)] group-data-[decoration=none]/ct:[box-shadow:none] opacity-0 origin-left pointer-events-none [transition:transform_.42s_cubic-bezier(.22,1,.36,1)] motion-reduce:[transition:none] forced-colors:bg-[Highlight] forced-colors:[box-shadow:none]",\r
  copy: "flex-none inline-flex items-center gap-1.5 min-w-11 min-h-11 mb-1 px-3 py-0 border border-[color:var(--ctabs-border)] rounded-[11px] bg-transparent text-[color:var(--ctabs-muted)] [font:500_13px/1_var(--cg-font-body,ui-sans-serif,system-ui,sans-serif)] cursor-pointer [transition:color_.2s_ease,border-color_.2s_ease] motion-reduce:[transition:none] hover:text-[color:var(--ctabs-fg)] hover:border-[color:color-mix(in_oklab,var(--ctabs-accent)_60%,var(--ctabs-border))] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[color:var(--ctabs-focus)] data-[state=copied]:text-[color:var(--ctabs-strong)] data-[state=copied]:border-[color:var(--ctabs-strong)] data-[state=failed]:text-[color:var(--ctabs-danger)] data-[state=failed]:border-[color:var(--ctabs-danger)]",\r
  copyText: "",\r
  fail: "m-0 py-2.5 px-4 border-b border-[color:var(--ctabs-border)] bg-[color-mix(in_oklab,var(--ctabs-danger)_12%,var(--ctabs-bg))] text-[color:var(--ctabs-fg)] text-[13px] leading-normal [overflow-wrap:anywhere]",\r
  kbd: "inline-block py-px px-1.5 border border-b-2 border-[color:var(--ctabs-border)] rounded-md bg-[color:var(--ctabs-bg)] [font:500_12px/1.4_var(--ctabs-mono)]",\r
  empty: "m-0 py-10 px-4 text-[color:var(--ctabs-muted)] text-[14px] text-center",\r
  panel: "",\r
  meta: "flex items-center gap-3 min-h-[38px] px-4 py-0 bg-[color:var(--ctabs-code)] border-b border-dashed border-[color:var(--ctabs-border)]",\r
  file: "flex-1 min-w-0 text-[color:var(--ctabs-muted)] [font:12.5px/1.4_var(--ctabs-mono)] [overflow-wrap:anywhere]",\r
  lang: "flex-none py-[3px] px-2 border border-[color:var(--ctabs-border)] rounded-full text-[color:var(--ctabs-muted)] [font:600_10.5px/1.2_var(--ctabs-mono)] tracking-[0.12em] uppercase",\r
  scroller: "[contain:inline-size] overflow-auto [overscroll-behavior-x:contain] bg-[color:var(--ctabs-code)] [font:13.5px/1.7_var(--ctabs-mono)] [scrollbar-width:thin] rounded-b-[17px] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[color:var(--ctabs-focus)]",\r
  grid: "relative grid grid-cols-[minmax(0,1fr)] min-w-max py-3.5 px-0 data-[numbered]:grid-cols-[auto_minmax(0,1fr)]",\r
  marks: "absolute top-3.5 left-0 right-0 pointer-events-none",\r
  mark: "absolute left-0 right-0 top-[calc(var(--line)*1lh)] h-[1lh] bg-[color-mix(in_oklab,var(--ctabs-accent)_14%,var(--ctabs-code))] [box-shadow:inset_3px_0_0_var(--ctabs-accent)] forced-colors:[forced-color-adjust:none] forced-colors:bg-transparent forced-colors:border-y forced-colors:border-[Highlight] forced-colors:[box-shadow:inset_3px_0_0_Highlight]",\r
  gutter: "sticky left-0 z-[2] flex flex-col bg-[color:var(--ctabs-code)] text-[color:var(--ctabs-muted)] text-right select-none",\r
  num: "block pr-3.5 pl-[18px] py-0 tabular-nums data-[hl]:bg-[color-mix(in_oklab,var(--ctabs-accent)_14%,var(--ctabs-code))] data-[hl]:[box-shadow:inset_3px_0_0_var(--ctabs-accent)] data-[hl]:text-[color:var(--ctabs-fg)] forced-colors:data-[hl]:[forced-color-adjust:none] forced-colors:data-[hl]:bg-[Highlight] forced-colors:data-[hl]:text-[HighlightText] forced-colors:data-[hl]:[box-shadow:none]",\r
  pre: "relative z-[1] m-0 pr-6 pl-[18px] py-0 [font:inherit] whitespace-pre [tab-size:2]",\r
  code: "[font:inherit] text-[color:var(--ctabs-t-plain)] selection:bg-[color-mix(in_oklab,var(--ctabs-accent)_38%,transparent)]",\r
  tok: "data-[k=keyword]:text-[color:var(--ctabs-t-keyword)] data-[k=string]:text-[color:var(--ctabs-t-string)] data-[k=comment]:text-[color:var(--ctabs-t-comment)] data-[k=comment]:italic data-[k=number]:text-[color:var(--ctabs-t-number)] data-[k=fn]:text-[color:var(--ctabs-t-fn)] data-[k=type]:text-[color:var(--ctabs-t-type)] data-[k=prop]:text-[color:var(--ctabs-t-prop)] data-[k=punct]:text-[color:var(--ctabs-t-punct)]",\r
  sr: "sr-only",\r
};\r
\r
/** Sample code: replace it with your own. */\r
const SAMPLE_TABS: CodeTab[] = [\r
  {\r
    label: 'Counter.tsx',\r
    filename: 'src/Counter.tsx',\r
    language: 'tsx',\r
    highlight: [5, 6],\r
    code: \`import { useState } from 'react';\r
\r
export function Counter({ start = 0 }: { start?: number }) {\r
  // Sample code: a tiny counter\r
  const [count, setCount] = useState(start);\r
  const label = \\\`Clicked \\\${count} times\\\`;\r
  return (\r
    <button type="button" className="counter" onClick={() => setCount((c) => c + 1)}>\r
      {label}\r
    </button>\r
  );\r
}\`,\r
  },\r
  {\r
    label: 'counter.css',\r
    filename: 'src/counter.css',\r
    language: 'css',\r
    highlight: [3],\r
    code: \`/* Sample styles */\r
.counter {\r
  min-height: 44px;\r
  padding: 0 18px;\r
  border-radius: 12px;\r
  background: #0f766e;\r
  color: #ffffff;\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .counter { transition: none; }\r
}\`,\r
  },\r
  {\r
    label: 'package.json',\r
    filename: 'package.json',\r
    language: 'json',\r
    code: \`{\r
  "name": "sample-counter",\r
  "private": true,\r
  "scripts": { "dev": "vite", "build": "vite build" },\r
  "dependencies": { "react": "^19.0.0" }\r
}\`,\r
  },\r
  {\r
    label: 'Terminal',\r
    language: 'sh',\r
    lineNumbers: false,\r
    code: \`# Sample commands\r
npm install react react-dom\r
npm run dev -- --port 5173\`,\r
  },\r
];\r
\r
const JS_WORDS = new Set(\r
  'import export from default function return const let var if else for while do switch case break continue new class extends super this typeof instanceof in of as async await yield try catch finally throw interface type enum implements null undefined true false void delete static readonly public private protected keyof satisfies'.split(' '),\r
);\r
\r
const RX = {\r
  ws: /\\s+/y,\r
  slash: /\\/\\/[^\\n]*/y,\r
  block: /\\/\\*[\\s\\S]*?(?:\\*\\/|$)/y,\r
  hash: /#[^\\n]*/y,\r
  str: /'(?:\\\\.|[^'\\\\\\n])*'?|"(?:\\\\.|[^"\\\\\\n])*"?/y,\r
  tpl: /\`(?:\\\\[\\s\\S]|[^\`\\\\])*\`?/y,\r
  num: /(?:0[xX][\\da-fA-F_]+|\\d[\\d_]*(?:\\.\\d+)?(?:[eE][+-]?\\d+)?n?)(?![\\w$])/y,\r
  ident: /[A-Za-z_$][\\w$]*/y,\r
  cssNum: /-?(?:\\d+\\.?\\d*|\\.\\d+)(?:%|[a-zA-Z]+)?/y,\r
  hex: /#[\\da-fA-F]{3,8}(?![\\w-])/y,\r
  at: /@[\\w-]+/y,\r
  cssWord: /-{0,2}[A-Za-z_][\\w-]*/y,\r
  shVar: /\\$\\{?\\w+\\}?/y,\r
  flag: /--?[\\w-]+/y,\r
  shWord: /[^\\s'"#$|&;<>()]+/y,\r
  jsonNum: /-?\\d+(?:\\.\\d+)?(?:[eE][+-]?\\d+)?/y,\r
};\r
\r
const take = (re: RegExp, s: string, i: number) => {\r
  re.lastIndex = i;\r
  const m = re.exec(s);\r
  return m ? m[0] : '';\r
};\r
const nextChar = (s: string, i: number) => {\r
  while (s[i] === ' ' || s[i] === '\\t') i++;\r
  return s[i] ?? '';\r
};\r
\r
type Family = 'js' | 'css' | 'sh' | 'json' | 'text';\r
const familyOf = (lang = ''): Family => {\r
  const l = lang.toLowerCase();\r
  if (/^(js|jsx|ts|tsx|mjs|cjs|javascript|typescript)$/.test(l)) return 'js';\r
  if (/^(css|scss|less)$/.test(l)) return 'css';\r
  if (/^(sh|bash|zsh|shell|console|terminal)$/.test(l)) return 'sh';\r
  if (/^(json|json5|jsonc)$/.test(l)) return 'json';\r
  return 'text';\r
};\r
\r
/** A small, dependency-free tokenizer for common JS/TS/CSS/JSON/shell tokens. */\r
function tokenize(code: string, lang?: string): CodeToken[][] {\r
  const fam = familyOf(lang);\r
  const out: CodeToken[] = [];\r
  const push = (text: string, kind: CodeTokenKind) => {\r
    const last = out[out.length - 1];\r
    if (last && last.kind === kind) last.text += text;\r
    else out.push({ text, kind });\r
  };\r
  let i = 0;\r
  let depth = 0;\r
  let parens = 0;\r
  let lineStart = true;\r
  while (fam !== 'text' && i < code.length) {\r
    const ch = code[i] ?? '';\r
    let m = take(RX.ws, code, i);\r
    if (m) {\r
      push(m, 'plain');\r
      if (m.includes('\\n')) lineStart = true;\r
      i += m.length;\r
      continue;\r
    }\r
    const wasStart = lineStart;\r
    lineStart = false;\r
    if (fam === 'js') {\r
      if ((m = take(RX.slash, code, i) || take(RX.block, code, i))) push(m, 'comment');\r
      else if ((m = take(RX.str, code, i) || take(RX.tpl, code, i))) push(m, 'string');\r
      else if ((m = take(RX.ident, code, i))) {\r
        const before = code[i - 1] === '<' || (code[i - 1] === '/' && code[i - 2] === '<');\r
        const end = i + m.length;\r
        const attr = code[end] === '=' && code[end + 1] !== '=' && code[end + 1] !== '>' && /\\s/.test(code[i - 1] ?? '');\r
        push(m, attr ? 'prop' : JS_WORDS.has(m) ? 'keyword' : nextChar(code, end) === '(' ? 'fn' : before || /^[A-Z]/.test(m) ? 'type' : 'plain');\r
      } else if ((m = take(RX.num, code, i))) push(m, 'number');\r
      else push((m = ch), 'punct');\r
    } else if (fam === 'css') {\r
      if ((m = take(RX.block, code, i))) push(m, 'comment');\r
      else if ((m = take(RX.str, code, i))) push(m, 'string');\r
      else if ((m = take(RX.at, code, i))) push(m, 'keyword');\r
      else if (depth > 0 && (m = take(RX.hex, code, i))) push(m, 'number');\r
      else if ((m = take(RX.cssNum, code, i))) push(m, 'number');\r
      else if ((m = take(RX.cssWord, code, i))) {\r
        const next = nextChar(code, i + m.length);\r
        const rest = code.slice(i + m.length);\r
        const stop = rest[rest.search(/[{;}]/)];\r
        push(m, next === '(' ? 'fn' : parens > 0 ? (next === ':' ? 'prop' : 'plain') : stop === '{' ? 'type' : next === ':' ? 'prop' : 'plain');\r
      } else {\r
        m = ch;\r
        if (ch === '{') depth++;\r
        else if (ch === '}') depth = Math.max(0, depth - 1);\r
        else if (ch === '(') parens++;\r
        else if (ch === ')') parens = Math.max(0, parens - 1);\r
        push(m, 'punct');\r
      }\r
    } else if (fam === 'sh') {\r
      const afterSpace = i === 0 || /\\s/.test(code[i - 1] ?? '');\r
      if (afterSpace && (m = take(RX.hash, code, i))) push(m, 'comment');\r
      else if ((m = take(RX.str, code, i))) push(m, 'string');\r
      else if ((m = take(RX.shVar, code, i))) push(m, 'number');\r
      else if (afterSpace && (m = take(RX.flag, code, i))) push(m, 'prop');\r
      else if ((m = take(RX.shWord, code, i))) push(m, wasStart ? 'fn' : 'plain');\r
      else {\r
        push((m = ch), 'punct');\r
        if (ch === '|' || ch === ';' || ch === '&') lineStart = true;\r
      }\r
    } else {\r
      if ((m = take(RX.str, code, i))) push(m, nextChar(code, i + m.length) === ':' ? 'prop' : 'string');\r
      else if ((m = take(RX.jsonNum, code, i))) push(m, 'number');\r
      else if ((m = take(RX.ident, code, i))) push(m, /^(true|false|null)$/.test(m) ? 'keyword' : 'plain');\r
      else push((m = ch), 'punct');\r
    }\r
    i += m.length;\r
  }\r
  if (fam === 'text') out.push({ text: code, kind: 'plain' });\r
  // Split tokens that span lines (block comments, template strings).\r
  const lines: CodeToken[][] = [[]];\r
  for (const t of out) {\r
    t.text.split('\\n').forEach((part, n) => {\r
      if (n > 0) lines.push([]);\r
      if (part) lines[lines.length - 1]?.push({ text: part, kind: t.kind ?? 'plain' });\r
    });\r
  }\r
  return lines;\r
}\r
\r
const LANG_NAMES: Record<Family, string> = { js: 'JavaScript', css: 'CSS', sh: 'Shell', json: 'JSON', text: 'Text' };\r
const langLabel = (lang?: string) => {\r
  const l = (lang ?? '').toLowerCase();\r
  if (l === 'ts' || l === 'typescript') return 'TypeScript';\r
  if (l === 'tsx') return 'TSX';\r
  if (l === 'jsx') return 'JSX';\r
  return lang ? LANG_NAMES[familyOf(lang)] : '';\r
};\r
\r
const noop = () => () => {};\r
const isMac = () => /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);\r
\r
const svg = (d: string) => (\r
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">\r
    <path d={d} />\r
  </svg>\r
);\r
const ICON_COPY = 'M9 9h10v11H9zM5 15V4h10';\r
const ICON_DONE = 'm5 12.5 4.5 4.5L19 7.5';\r
const ICON_FAIL = 'M12 8v5m0 3.5v.01M10.3 3.9 2.6 17.5A2 2 0 0 0 4.3 20.5h15.4a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z';\r
\r
type CopyState = 'idle' | 'copied' | 'failed';\r
\r
export default function CodeTabs({\r
  tabs = SAMPLE_TABS,\r
  defaultIndex = 0,\r
  onTabChange,\r
  lineNumbers = true,\r
  maxHeight,\r
  label = 'Code examples',\r
  theme = 'dark',\r
  accent = '#2EE6C5',\r
  decoration = 'default',\r
  className = '',\r
}: CodeTabsProps) {\r
  const uid = useId();\r
  const [picked, setPicked] = useState(defaultIndex);\r
  const [copy, setCopy] = useState<CopyState>('idle');\r
  const [message, setMessage] = useState('');\r
  const mac = useSyncExternalStore(noop, isMac, () => false);\r
  const listRef = useRef<HTMLDivElement>(null);\r
  const markerRef = useRef<HTMLSpanElement>(null);\r
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);\r
  const codeRefs = useRef<(HTMLElement | null)[]>([]);\r
  const timer = useRef(0);\r
  const alive = useRef(false);\r
  const count = tabs.length;\r
  const index = count ? Math.min(Math.max(picked, 0), count - 1) : -1;\r
  const parsed = useMemo(() => tabs.map((tab) => tab.tokens ?? tokenize((tab.code ?? '').replace(/\\r\\n?/g, '\\n').replace(/\\n$/, ''), tab.language)), [tabs]);\r
\r
  useEffect(() => {\r
    alive.current = true;\r
    return () => {\r
      alive.current = false;\r
      window.clearTimeout(timer.current);\r
    };\r
  }, []);\r
\r
  // Slide the indicator under the active tab (transform only) and keep that tab in view.\r
  useLayoutEffect(() => {\r
    const list = listRef.current;\r
    const marker = markerRef.current;\r
    if (!list || !marker) return;\r
    const place = () => {\r
      const tab = tabRefs.current[index];\r
      if (!tab) {\r
        marker.style.opacity = '0';\r
        return;\r
      }\r
      const jump = marker.style.opacity !== '1';\r
      if (jump) marker.style.transition = 'none';\r
      marker.style.transform = 'translateX(' + tab.offsetLeft + 'px) scaleX(' + tab.offsetWidth / 100 + ')';\r
      marker.style.opacity = '1';\r
      if (jump) {\r
        void marker.offsetWidth;\r
        marker.style.transition = '';\r
      }\r
    };\r
    place();\r
    const ro = new ResizeObserver(place);\r
    ro.observe(list);\r
    const tab = tabRefs.current[index];\r
    if (tab) ro.observe(tab);\r
    return () => ro.disconnect();\r
  }, [index, tabs]);\r
\r
  const reveal = (i: number) => {\r
    const list = listRef.current;\r
    const tab = tabRefs.current[i];\r
    if (!list || !tab) return;\r
    if (tab.offsetLeft < list.scrollLeft) list.scrollLeft = tab.offsetLeft - 8;\r
    else if (tab.offsetLeft + tab.offsetWidth > list.scrollLeft + list.clientWidth) list.scrollLeft = tab.offsetLeft + tab.offsetWidth - list.clientWidth + 8;\r
  };\r
\r
  const select = (i: number, focus = false) => {\r
    if (i !== index) {\r
      setPicked(i);\r
      setCopy('idle');\r
      setMessage('');\r
      window.clearTimeout(timer.current);\r
      onTabChange?.(i);\r
    }\r
    reveal(i);\r
    if (focus) tabRefs.current[i]?.focus();\r
  };\r
\r
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {\r
    let next = -1;\r
    if (e.key === 'ArrowRight') next = (index + 1) % count;\r
    else if (e.key === 'ArrowLeft') next = (index - 1 + count) % count;\r
    else if (e.key === 'Home') next = 0;\r
    else if (e.key === 'End') next = count - 1;\r
    if (next < 0 || !count) return;\r
    e.preventDefault();\r
    select(next, true);\r
  };\r
\r
  const settle = (state: CopyState, text: string, ms: number) => {\r
    if (!alive.current) return;\r
    setCopy(state);\r
    setMessage(text);\r
    window.clearTimeout(timer.current);\r
    timer.current = window.setTimeout(() => {\r
      setCopy('idle');\r
      setMessage('');\r
    }, ms);\r
  };\r
\r
  const onCopy = async () => {\r
    const tab = tabs[index];\r
    if (!tab) return;\r
    const text = tab.code ?? (tab.tokens ?? []).map((l) => l.map((t) => t.text).join('')).join('\\n');\r
    try {\r
      if (!window.isSecureContext || !navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');\r
      await navigator.clipboard.writeText(text);\r
      settle('copied', 'Copied to clipboard', 2000);\r
    } catch {\r
      // Select the code so it can be copied by hand.\r
      const code = codeRefs.current[index];\r
      const sel = window.getSelection();\r
      if (code && sel) {\r
        const range = document.createRange();\r
        range.selectNodeContents(code);\r
        sel.removeAllRanges();\r
        sel.addRange(range);\r
      }\r
      settle('failed', 'Copy failed. The code is selected: press ' + (isMac() ? 'Command' : 'Control') + ' C to copy it.', 8000);\r
    }\r
  };\r
\r
  const vars = { '--ctabs-accent-prop': accent } as CSSProperties;\r
  const keys = mac ? '⌘C' : 'Ctrl+C';\r
\r
  return (\r
    <div className={C.root + ' ' + className} data-theme={theme} data-decoration={decoration} style={vars}>\r
      <div className={C.bar}>\r
        <div ref={listRef} className={C.tabs} role="tablist" aria-label={label} onKeyDown={onKeyDown}>\r
          {tabs.map((tab, i) => (\r
            <button\r
              key={i}\r
              ref={(el) => {\r
                tabRefs.current[i] = el;\r
              }}\r
              id={uid + '-tab' + i}\r
              type="button"\r
              role="tab"\r
              className={C.tab}\r
              aria-selected={i === index}\r
              aria-controls={uid + '-panel' + i}\r
              tabIndex={i === index ? 0 : -1}\r
              onClick={() => select(i)}\r
            >\r
              {tab.label}\r
            </button>\r
          ))}\r
          <span ref={markerRef} className={C.marker} aria-hidden="true" />\r
        </div>\r
        {count > 0 && (\r
          <button type="button" className={C.copy} data-state={copy} onClick={onCopy} aria-label={copy === 'idle' ? 'Copy code' : undefined}>\r
            {svg(copy === 'copied' ? ICON_DONE : copy === 'failed' ? ICON_FAIL : ICON_COPY)}\r
            <span className={C.copyText}>{copy === 'copied' ? 'Copied' : copy === 'failed' ? 'Copy failed' : 'Copy'}</span>\r
          </button>\r
        )}\r
      </div>\r
      {copy === 'failed' && (\r
        <p className={C.fail}>\r
          Copy failed — the code is selected. Press <kbd className={C.kbd}>{keys}</kbd> to copy it.\r
        </p>\r
      )}\r
      {count === 0 && <p className={C.empty}>No code to show.</p>}\r
      {tabs.map((tab, i) => {\r
        const lines = parsed[i] ?? [];\r
        const marks = new Set(tab.highlight ?? []);\r
        const numbered = tab.lineNumbers ?? lineNumbers;\r
        const lang = langLabel(tab.language);\r
        const name = tab.filename ?? tab.label;\r
        return (\r
          <div key={i} id={uid + '-panel' + i} role="tabpanel" aria-labelledby={uid + '-tab' + i} className={C.panel} hidden={i !== index}>\r
            {(tab.filename || lang) && (\r
              <div className={C.meta}>\r
                <span className={C.file}>{tab.filename}</span>\r
                {lang && <span className={C.lang}>{lang}</span>}\r
              </div>\r
            )}\r
            <div className={C.scroller} tabIndex={0} role="region" aria-label={name + ' code'} style={maxHeight ? { maxHeight } : undefined}>\r
              <div className={C.grid} data-numbered={numbered || undefined}>\r
                {marks.size > 0 && (\r
                  <span className={C.marks} aria-hidden="true">\r
                    {[...marks].map((n) => (\r
                      <span key={n} className={C.mark} style={{ '--line': n - 1 } as CSSProperties} />\r
                    ))}\r
                  </span>\r
                )}\r
                {numbered && (\r
                  <span className={C.gutter} aria-hidden="true">\r
                    {lines.map((_, n) => (\r
                      <span key={n} className={C.num} data-hl={marks.has(n + 1) || undefined}>\r
                        {n + 1}\r
                      </span>\r
                    ))}\r
                  </span>\r
                )}\r
                <pre className={C.pre}>\r
                  <code\r
                    ref={(el) => {\r
                      codeRefs.current[i] = el;\r
                    }}\r
                    className={C.code}\r
                  >\r
                    {lines.map((line, n) => (\r
                      <Fragment key={n}>\r
                        {line.map((t, k) => (t.kind && t.kind !== 'plain' ? <span key={k} className={C.tok} data-k={t.kind}>{t.text}</span> : t.text))}\r
                        {n < lines.length - 1 ? '\\n' : ''}\r
                      </Fragment>\r
                    ))}\r
                  </code>\r
                </pre>\r
              </div>\r
            </div>\r
            {marks.size > 0 && <p className={C.sr}>{'Highlighted lines: ' + [...marks].join(', ')}</p>}\r
          </div>\r
        );\r
      })}\r
      <span className={C.sr} role="status" aria-live="polite">\r
        {message}\r
      </span>\r
    </div>\r
  );\r
}\r
`;export{e as default};