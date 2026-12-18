var e=`import { Fragment, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';\r
import './CodeTabs.css';\r
\r
/**\r
 * CodeTabs — a tabbed code block for files or package managers. A built-in\r
 * tokenizer colours JS, TS, CSS, JSON and shell, a teal indicator slides to the\r
 * active tab, lines can be numbered and highlighted, and the copy button falls\r
 * back to selecting the code when the clipboard is not available.\r
 */\r
\r
/** Sample code: replace it with your own. */\r
const SAMPLE_TABS = [\r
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
  'import export from default function return const let var if else for while do switch case break continue new class extends super this typeof instanceof in of as async await yield try catch finally throw interface type enum implements null undefined true false void delete static readonly public private protected keyof satisfies'.split(\r
    ' ',\r
  ),\r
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
const take = (re, s, i) => {\r
  re.lastIndex = i;\r
  const m = re.exec(s);\r
  return m ? m[0] : '';\r
};\r
const nextChar = (s, i) => {\r
  while (s[i] === ' ' || s[i] === '\\t') i++;\r
  return s[i] ?? '';\r
};\r
\r
const familyOf = (lang = '') => {\r
  const l = lang.toLowerCase();\r
  if (/^(js|jsx|ts|tsx|mjs|cjs|javascript|typescript)$/.test(l)) return 'js';\r
  if (/^(css|scss|less)$/.test(l)) return 'css';\r
  if (/^(sh|bash|zsh|shell|console|terminal)$/.test(l)) return 'sh';\r
  if (/^(json|json5|jsonc)$/.test(l)) return 'json';\r
  return 'text';\r
};\r
\r
/** A small, dependency-free tokenizer for common JS/TS/CSS/JSON/shell tokens. */\r
function tokenize(code, lang) {\r
  const fam = familyOf(lang);\r
  const out = [];\r
  const push = (text, kind) => {\r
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
        const attr =\r
          code[end] === '=' && code[end + 1] !== '=' && code[end + 1] !== '>' && /\\s/.test(code[i - 1] ?? '');\r
        push(\r
          m,\r
          attr\r
            ? 'prop'\r
            : JS_WORDS.has(m)\r
              ? 'keyword'\r
              : nextChar(code, end) === '('\r
                ? 'fn'\r
                : before || /^[A-Z]/.test(m)\r
                  ? 'type'\r
                  : 'plain',\r
        );\r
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
        push(\r
          m,\r
          next === '('\r
            ? 'fn'\r
            : parens > 0\r
              ? next === ':'\r
                ? 'prop'\r
                : 'plain'\r
              : stop === '{'\r
                ? 'type'\r
                : next === ':'\r
                  ? 'prop'\r
                  : 'plain',\r
        );\r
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
  const lines = [[]];\r
  for (const t of out) {\r
    t.text.split('\\n').forEach((part, n) => {\r
      if (n > 0) lines.push([]);\r
      if (part) lines[lines.length - 1]?.push({ text: part, kind: t.kind ?? 'plain' });\r
    });\r
  }\r
  return lines;\r
}\r
\r
const LANG_NAMES = { js: 'JavaScript', css: 'CSS', sh: 'Shell', json: 'JSON', text: 'Text' };\r
const langLabel = (lang) => {\r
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
const svg = (d) => (\r
  <svg\r
    viewBox="0 0 24 24"\r
    width="16"\r
    height="16"\r
    fill="none"\r
    stroke="currentColor"\r
    strokeWidth="1.8"\r
    strokeLinecap="round"\r
    strokeLinejoin="round"\r
    aria-hidden="true"\r
  >\r
    <path d={d} />\r
  </svg>\r
);\r
const ICON_COPY = 'M9 9h10v11H9zM5 15V4h10';\r
const ICON_DONE = 'm5 12.5 4.5 4.5L19 7.5';\r
const ICON_FAIL =\r
  'M12 8v5m0 3.5v.01M10.3 3.9 2.6 17.5A2 2 0 0 0 4.3 20.5h15.4a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z';\r
\r
/** @param {Record<string, any>} props */\r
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
}) {\r
  const uid = useId();\r
  const [picked, setPicked] = useState(defaultIndex);\r
  const [copy, setCopy] = useState('idle');\r
  const [message, setMessage] = useState('');\r
  const mac = useSyncExternalStore(noop, isMac, () => false);\r
  const listRef = useRef(null);\r
  const markerRef = useRef(null);\r
  const tabRefs = useRef([]);\r
  const codeRefs = useRef([]);\r
  const timer = useRef(0);\r
  const alive = useRef(false);\r
  const count = tabs.length;\r
  const index = count ? Math.min(Math.max(picked, 0), count - 1) : -1;\r
  const parsed = useMemo(\r
    () =>\r
      tabs.map(\r
        (tab) => tab.tokens ?? tokenize((tab.code ?? '').replace(/\\r\\n?/g, '\\n').replace(/\\n$/, ''), tab.language),\r
      ),\r
    [tabs],\r
  );\r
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
  const reveal = (i) => {\r
    const list = listRef.current;\r
    const tab = tabRefs.current[i];\r
    if (!list || !tab) return;\r
    if (tab.offsetLeft < list.scrollLeft) list.scrollLeft = tab.offsetLeft - 8;\r
    else if (tab.offsetLeft + tab.offsetWidth > list.scrollLeft + list.clientWidth)\r
      list.scrollLeft = tab.offsetLeft + tab.offsetWidth - list.clientWidth + 8;\r
  };\r
\r
  const select = (i, focus = false) => {\r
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
  const onKeyDown = (e) => {\r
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
  const settle = (state, text, ms) => {\r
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
      settle(\r
        'failed',\r
        'Copy failed. The code is selected: press ' + (isMac() ? 'Command' : 'Control') + ' C to copy it.',\r
        8000,\r
      );\r
    }\r
  };\r
\r
  const vars = { '--ctabs-accent-prop': accent };\r
  const keys = mac ? '⌘C' : 'Ctrl+C';\r
\r
  return (\r
    <div className={'cg-ctabs ' + className} data-theme={theme} data-decoration={decoration} style={vars}>\r
      <div className="cg-ctabs__bar">\r
        <div ref={listRef} className="cg-ctabs__tabs" role="tablist" aria-label={label} onKeyDown={onKeyDown}>\r
          {tabs.map((tab, i) => (\r
            <button\r
              key={i}\r
              ref={(el) => {\r
                tabRefs.current[i] = el;\r
              }}\r
              id={uid + '-tab' + i}\r
              type="button"\r
              role="tab"\r
              className="cg-ctabs__tab"\r
              aria-selected={i === index}\r
              aria-controls={uid + '-panel' + i}\r
              tabIndex={i === index ? 0 : -1}\r
              onClick={() => select(i)}\r
            >\r
              {tab.label}\r
            </button>\r
          ))}\r
          <span ref={markerRef} className="cg-ctabs__marker" aria-hidden="true" />\r
        </div>\r
        {count > 0 && (\r
          <button\r
            type="button"\r
            className="cg-ctabs__copy"\r
            data-state={copy}\r
            onClick={onCopy}\r
            aria-label={copy === 'idle' ? 'Copy code' : undefined}\r
          >\r
            {svg(copy === 'copied' ? ICON_DONE : copy === 'failed' ? ICON_FAIL : ICON_COPY)}\r
            <span className="cg-ctabs__copy-text">\r
              {copy === 'copied' ? 'Copied' : copy === 'failed' ? 'Copy failed' : 'Copy'}\r
            </span>\r
          </button>\r
        )}\r
      </div>\r
      {copy === 'failed' && (\r
        <p className="cg-ctabs__fail">\r
          Copy failed — the code is selected. Press <kbd className="cg-ctabs__kbd">{keys}</kbd> to copy it.\r
        </p>\r
      )}\r
      {count === 0 && <p className="cg-ctabs__empty">No code to show.</p>}\r
      {tabs.map((tab, i) => {\r
        const lines = parsed[i] ?? [];\r
        const marks = new Set(tab.highlight ?? []);\r
        const numbered = tab.lineNumbers ?? lineNumbers;\r
        const lang = langLabel(tab.language);\r
        const name = tab.filename ?? tab.label;\r
        return (\r
          <div\r
            key={i}\r
            id={uid + '-panel' + i}\r
            role="tabpanel"\r
            aria-labelledby={uid + '-tab' + i}\r
            className="cg-ctabs__panel"\r
            hidden={i !== index}\r
          >\r
            {(tab.filename || lang) && (\r
              <div className="cg-ctabs__meta">\r
                <span className="cg-ctabs__file">{tab.filename}</span>\r
                {lang && <span className="cg-ctabs__lang">{lang}</span>}\r
              </div>\r
            )}\r
            <div\r
              className="cg-ctabs__scroller"\r
              tabIndex={0}\r
              role="region"\r
              aria-label={name + ' code'}\r
              style={maxHeight ? { maxHeight } : undefined}\r
            >\r
              <div className="cg-ctabs__grid" data-numbered={numbered || undefined}>\r
                {marks.size > 0 && (\r
                  <span className="cg-ctabs__marks" aria-hidden="true">\r
                    {[...marks].map((n) => (\r
                      <span key={n} className="cg-ctabs__mark" style={{ '--line': n - 1 }} />\r
                    ))}\r
                  </span>\r
                )}\r
                {numbered && (\r
                  <span className="cg-ctabs__gutter" aria-hidden="true">\r
                    {lines.map((_, n) => (\r
                      <span key={n} className="cg-ctabs__num" data-hl={marks.has(n + 1) || undefined}>\r
                        {n + 1}\r
                      </span>\r
                    ))}\r
                  </span>\r
                )}\r
                <pre className="cg-ctabs__pre">\r
                  <code\r
                    ref={(el) => {\r
                      codeRefs.current[i] = el;\r
                    }}\r
                    className="cg-ctabs__code"\r
                  >\r
                    {lines.map((line, n) => (\r
                      <Fragment key={n}>\r
                        {line.map((t, k) =>\r
                          t.kind && t.kind !== 'plain' ? (\r
                            <span key={k} className="cg-ctabs__tok" data-k={t.kind}>\r
                              {t.text}\r
                            </span>\r
                          ) : (\r
                            t.text\r
                          ),\r
                        )}\r
                        {n < lines.length - 1 ? '\\n' : ''}\r
                      </Fragment>\r
                    ))}\r
                  </code>\r
                </pre>\r
              </div>\r
            </div>\r
            {marks.size > 0 && <p className="cg-ctabs__sr">{'Highlighted lines: ' + [...marks].join(', ')}</p>}\r
          </div>\r
        );\r
      })}\r
      <span className="cg-ctabs__sr" role="status" aria-live="polite">\r
        {message}\r
      </span>\r
    </div>\r
  );\r
}\r
`;export{e as default};