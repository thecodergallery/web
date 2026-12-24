var e=`import { Fragment, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties, type KeyboardEvent } from 'react';
import './CodeTabs.css';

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
    <div data-m="pane" id={id} data-mech="code-tabs" className={'cg-ctabs ' + className} data-theme={theme} data-decoration={decoration} style={vars}>
      {(title || text) && (
        <div className="cg-ctabs__head">
          {title && <h2 className="cg-ctabs__title">{title}</h2>}
          {text && <p className="cg-ctabs__text">{text}</p>}
        </div>
      )}
      <div className="cg-ctabs__bar">
        <div ref={listRef} className="cg-ctabs__tabs" role="tablist" aria-label={label} onKeyDown={onKeyDown}>
          {tabs.map((tab, i) => (
            <button data-m="key"
              key={i}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              id={uid + '-tab' + i}
              type="button"
              role="tab"
              className="cg-ctabs__tab"
              aria-selected={i === index}
              aria-controls={uid + '-panel' + i}
              tabIndex={i === index ? 0 : -1}
              onClick={() => select(i)}
            >
              {tab.label}
            </button>
          ))}
          <span data-m="gone" ref={markerRef} className="cg-ctabs__marker" aria-hidden="true" />
        </div>
        {count > 0 && (
          <button data-m="key" type="button" className="cg-ctabs__copy" data-state={copy} onClick={onCopy} aria-label={copy === 'idle' ? 'Copy code' : undefined}>
            {svg(copy === 'copied' ? ICON_DONE : copy === 'failed' ? ICON_FAIL : ICON_COPY)}
            <span className="cg-ctabs__copy-text">{copy === 'copied' ? 'Copied' : copy === 'failed' ? 'Copy failed' : 'Copy'}</span>
          </button>
        )}
      </div>
      {copy === 'failed' && (
        <p className="cg-ctabs__fail">
          Copy failed — the code is selected. Press <kbd data-m="cap" className="cg-ctabs__kbd">{keys}</kbd> to copy it.
        </p>
      )}
      {count === 0 && <p className="cg-ctabs__empty">No code to show.</p>}
      {tabs.map((tab, i) => {
        const lines = parsed[i] ?? [];
        const marks = new Set(tab.highlight ?? []);
        const numbered = tab.lineNumbers ?? lineNumbers;
        const lang = langLabel(tab.language);
        const name = tab.filename ?? tab.label;
        return (
          <div data-m="hatch" key={i} id={uid + '-panel' + i} role="tabpanel" aria-labelledby={uid + '-tab' + i} className="cg-ctabs__panel" hidden={i !== index}>
            {(tab.filename || lang) && (
              <div className="cg-ctabs__meta">
                <span className="cg-ctabs__file">{tab.filename}</span>
                {lang && <span className="cg-ctabs__lang">{lang}</span>}
              </div>
            )}
            <div className="cg-ctabs__scroller" tabIndex={0} role="region" aria-label={name + ' code'} style={maxHeight ? { maxHeight } : undefined}>
              <div className="cg-ctabs__grid" data-numbered={numbered || undefined}>
                {marks.size > 0 && (
                  <span className="cg-ctabs__marks" aria-hidden="true">
                    {[...marks].map((n) => (
                      <span key={n} className="cg-ctabs__mark" style={{ '--line': n - 1 } as CSSProperties} />
                    ))}
                  </span>
                )}
                {numbered && (
                  <span className="cg-ctabs__gutter" aria-hidden="true">
                    {lines.map((_, n) => (
                      <span key={n} className="cg-ctabs__num" data-hl={marks.has(n + 1) || undefined}>
                        {n + 1}
                      </span>
                    ))}
                  </span>
                )}
                <pre className="cg-ctabs__pre">
                  <code
                    ref={(el) => {
                      codeRefs.current[i] = el;
                    }}
                    className="cg-ctabs__code"
                  >
                    {lines.map((line, n) => (
                      <Fragment key={n}>
                        {line.map((t, k) => (t.kind && t.kind !== 'plain' ? <span key={k} className="cg-ctabs__tok" data-k={t.kind}>{t.text}</span> : t.text))}
                        {n < lines.length - 1 ? '\\n' : ''}
                      </Fragment>
                    ))}
                  </code>
                </pre>
              </div>
            </div>
            {marks.size > 0 && <p className="cg-ctabs__sr">{'Highlighted lines: ' + [...marks].join(', ')}</p>}
          </div>
        );
      })}
      <span className="cg-ctabs__sr" role="status" aria-live="polite">
        {message}
      </span>
    </div>
  );
}
`;export{e as default};