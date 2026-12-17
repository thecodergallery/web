var e=`import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties, type KeyboardEvent, type ReactNode } from 'react';\r
import './CommandPalette.css';\r
\r
export interface CommandItem {\r
  /** Unique within its list. */\r
  id: string;\r
  label: string;\r
  /** Items with the same group are listed together under that heading. */\r
  group?: string;\r
  /** Quiet second line. */\r
  hint?: string;\r
  /** Extra words to match, e.g. ['dark', 'appearance']. */\r
  keywords?: string[];\r
  /** Keys shown on the right, e.g. ['G', 'H']. Display only. */\r
  shortcut?: string[];\r
  icon?: ReactNode;\r
  /** Followed when nothing else handles the item. */\r
  href?: string;\r
  disabled?: boolean;\r
  /** Turns the item into a page: choosing it shows these items, Backspace goes back. */\r
  items?: CommandItem[];\r
  onSelect?: () => void;\r
}\r
\r
/**\r
 * CommandPalette — Ctrl/Cmd + K search for commands and pages, grouped, with\r
 * fuzzy matching. A vermilion marker glides to the active row, matched letters\r
 * are underlined, and items can open their own page of choices. Native dialog\r
 * (or inline), combobox pattern, zero dependencies besides React.\r
 */\r
export interface CommandPaletteProps {\r
  /** The commands. Defaults to a sample set. */\r
  items?: CommandItem[];\r
  /** Called with the chosen item (not for items that open a page). */\r
  onSelect?: (item: CommandItem) => void;\r
  /** Controlled open state. Omit to let the palette manage it. */\r
  open?: boolean;\r
  defaultOpen?: boolean;\r
  onOpenChange?: (open: boolean) => void;\r
  /** Render the panel in the page instead of a dialog. */\r
  inline?: boolean;\r
  /** Listen for Ctrl/Cmd + hotkey. */\r
  shortcut?: boolean;\r
  hotkey?: string;\r
  /** Button that opens the palette. null hides it. */\r
  trigger?: ReactNode;\r
  placeholder?: string;\r
  /** Accessible name of the palette. */\r
  label?: string;\r
  emptyText?: string;\r
  closeOnSelect?: boolean;\r
  theme?: 'dark' | 'light';\r
  accent?: string;\r
  decoration?: 'default' | 'none';\r
  className?: string;\r
}\r
\r
interface Match {\r
  item: CommandItem;\r
  score: number;\r
  marks: number[];\r
}\r
\r
const icon = (d: string) => (\r
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">\r
    <path d={d} />\r
  </svg>\r
);\r
\r
/** Sample commands: replace them with your own. */\r
const SAMPLE_COMMANDS: CommandItem[] = [\r
  { id: 'home', label: 'Home', group: 'Go to', hint: 'Back to the start page', shortcut: ['G', 'H'], icon: icon('M4 11 12 4l8 7M6 10v10h12V10') },\r
  { id: 'components', label: 'Components', group: 'Go to', keywords: ['library', 'browse'], shortcut: ['G', 'C'], icon: icon('M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z') },\r
  { id: 'templates', label: 'Templates', group: 'Go to', hint: 'Whole pages built from sections', icon: icon('M4 4h16v6H4zM4 14h7v6H4zM15 14h5v6h-5z') },\r
  { id: 'changelog', label: 'Changelog', group: 'Go to', keywords: ['releases', 'news'], icon: icon('M6 4h12v16H6zM9 8h6M9 12h6M9 16h3') },\r
  {\r
    id: 'theme', label: 'Change theme', group: 'Actions', hint: 'Dark, light or system', keywords: ['appearance', 'mode'], icon: icon('M12 3a9 9 0 1 0 9 9 7 7 0 0 1-9-9Z'),\r
    items: [\r
      { id: 'dark', label: 'Dark', group: 'Theme' },\r
      { id: 'light', label: 'Light', group: 'Theme' },\r
      { id: 'system', label: 'Match my system', group: 'Theme', keywords: ['auto', 'os'] },\r
    ],\r
  },\r
  { id: 'copy', label: 'Copy install command', group: 'Actions', keywords: ['shadcn', 'npx'], shortcut: ['⇧', 'C'], icon: icon('M9 9h11v11H9zM5 15V4h11') },\r
  { id: 'invite', label: 'Invite a teammate', group: 'Actions', hint: 'Sends an email invite', icon: icon('M15 19a6 6 0 0 0-12 0M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM19 8v6M16 11h6') },\r
  { id: 'export', label: 'Export as ZIP', group: 'Actions', disabled: true, hint: 'Available on the Team plan', icon: icon('M12 3v12m0 0 4-4m-4 4-4-4M4 19h16') },\r
  { id: 'shortcuts', label: 'Keyboard shortcuts', group: 'Help', keywords: ['keys', 'hotkeys'], shortcut: ['?'], icon: icon('M3 7h18v10H3zM7 11h.01M11 11h.01M15 11h.01M8 14h8') },\r
  { id: 'support', label: 'Contact support', group: 'Help', hint: 'We reply within a day', icon: icon('M4 5h16v11H8l-4 4z') },\r
];\r
\r
/** Subsequence match: consecutive letters and word starts score higher. */\r
function fuzzy(query: string, text: string): { score: number; marks: number[] } | null {\r
  const q = query.toLowerCase();\r
  const t = text.toLowerCase();\r
  const marks: number[] = [];\r
  let score = 0;\r
  let from = 0;\r
  for (const ch of q) {\r
    if (ch === ' ') continue;\r
    const at = t.indexOf(ch, from);\r
    if (at < 0) return null;\r
    const start = at === 0 || /[\\s\\-_/.]/.test(t[at - 1] ?? '');\r
    score += 1 + (marks.length && marks[marks.length - 1] === at - 1 ? 4 : 0) + (start ? 3 : 0) - Math.min(at - from, 6) * 0.15;\r
    marks.push(at);\r
    from = at + 1;\r
  }\r
  return { score: score - t.length * 0.01, marks };\r
}\r
\r
function search(list: CommandItem[], query: string): Match[] {\r
  const q = query.trim();\r
  if (!q) return list.map((item) => ({ item, score: 0, marks: [] }));\r
  const found: Match[] = [];\r
  for (const item of list) {\r
    const own = fuzzy(q, item.label);\r
    if (own) {\r
      found.push({ item, score: own.score + 10, marks: own.marks });\r
      continue;\r
    }\r
    const extra = [item.hint ?? '', ...(item.keywords ?? [])].map((w) => fuzzy(q, w)).filter((m) => m !== null);\r
    if (extra.length) found.push({ item, score: Math.max(...extra.map((m) => m.score)), marks: [] });\r
  }\r
  return found.sort((a, b) => b.score - a.score);\r
}\r
\r
const noop = () => () => {};\r
const isMac = () => /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);\r
\r
function Highlight({ text, marks }: { text: string; marks: number[] }) {\r
  if (!marks.length) return <>{text}</>;\r
  const set = new Set(marks);\r
  const parts: ReactNode[] = [];\r
  let run = '';\r
  let on = false;\r
  const flush = (key: number) => {\r
    if (run) parts.push(on ? <span key={key} className="cg-cmdk__match">{run}</span> : run);\r
    run = '';\r
  };\r
  for (let i = 0; i < text.length; i++) {\r
    if (set.has(i) !== on) {\r
      flush(i);\r
      on = set.has(i);\r
    }\r
    run += text[i];\r
  }\r
  flush(text.length);\r
  return <>{parts}</>;\r
}\r
\r
export default function CommandPalette({\r
  items = SAMPLE_COMMANDS,\r
  onSelect,\r
  open,\r
  defaultOpen = false,\r
  onOpenChange,\r
  inline = false,\r
  shortcut = true,\r
  hotkey = 'k',\r
  trigger = 'Search',\r
  placeholder = 'Type a command or search…',\r
  label = 'Command palette',\r
  emptyText = 'No results',\r
  closeOnSelect = true,\r
  theme = 'dark',\r
  accent = '#E8552F',\r
  decoration = 'default',\r
  className = '',\r
}: CommandPaletteProps) {\r
  const uid = useId();\r
  const [local, setLocal] = useState(defaultOpen);\r
  const visible = inline || (open ?? local);\r
  const [query, setQuery] = useState('');\r
  const [stack, setStack] = useState<CommandItem[]>([]);\r
  const [active, setActive] = useState(0);\r
  // Mac shows ⌘, everything else Ctrl. The server and the first client render say Ctrl, so hydration matches.\r
  const mac = useSyncExternalStore(noop, isMac, () => false);\r
  const dialogRef = useRef<HTMLDialogElement>(null);\r
  const inputRef = useRef<HTMLInputElement>(null);\r
  const scrollerRef = useRef<HTMLDivElement>(null);\r
  const markerRef = useRef<HTMLDivElement>(null);\r
  const visibleRef = useRef(visible);\r
\r
  const page = useMemo(() => (stack.length ? stack[stack.length - 1]!.items ?? [] : items), [stack, items]);\r
  const groups = useMemo(() => {\r
    const out: { name: string; matches: Match[] }[] = [];\r
    for (const m of search(page, query)) {\r
      const name = m.item.group ?? '';\r
      let g = out.find((x) => x.name === name);\r
      if (!g) out.push((g = { name, matches: [] }));\r
      g.matches.push(m);\r
    }\r
    return out;\r
  }, [page, query]);\r
  const flat = useMemo(() => groups.flatMap((g) => g.matches), [groups]);\r
  const enabled = (i: number) => !!flat[i] && !flat[i]!.item.disabled;\r
  const firstEnabled = flat.findIndex((m) => !m.item.disabled);\r
  const current = enabled(active) ? active : firstEnabled;\r
  const optionId = (i: number) => uid + '-o' + i;\r
  const listId = uid + '-list';\r
\r
  const change = (next: boolean) => {\r
    if (!next) {\r
      setQuery('');\r
      setStack([]);\r
    }\r
    if (open === undefined) setLocal(next);\r
    onOpenChange?.(next);\r
  };\r
\r
  const changeRef = useRef(change);\r
  // Keep the latest values for the window listener without re-subscribing.\r
  useLayoutEffect(() => {\r
    changeRef.current = change;\r
    visibleRef.current = visible;\r
  });\r
\r
  // Dialog: open as a modal, focus the field, give focus back on close.\r
  useEffect(() => {\r
    const dialog = dialogRef.current;\r
    if (inline || !visible || !dialog) return;\r
    const previous = document.activeElement;\r
    if (!dialog.open) dialog.showModal();\r
    inputRef.current?.focus();\r
    return () => {\r
      if (dialog.open) dialog.close();\r
      if (previous instanceof HTMLElement && previous.isConnected) previous.focus();\r
    };\r
  }, [visible, inline]);\r
\r
  // Ctrl/Cmd + K. The first palette on the page takes it; others see defaultPrevented.\r
  useEffect(() => {\r
    if (!shortcut) return;\r
    const onKey = (e: globalThis.KeyboardEvent) => {\r
      if (e.defaultPrevented || e.isComposing || !(e.metaKey || e.ctrlKey) || e.altKey || e.shiftKey) return;\r
      if (e.key.toLowerCase() !== hotkey.toLowerCase()) return;\r
      e.preventDefault();\r
      if (inline) inputRef.current?.focus();\r
      else changeRef.current(!visibleRef.current);\r
    };\r
    window.addEventListener('keydown', onKey);\r
    return () => window.removeEventListener('keydown', onKey);\r
  }, [shortcut, hotkey, inline]);\r
  // Glide the marker to the active row. Runs when the row changes, never per frame.\r
  useLayoutEffect(() => {\r
    const scroller = scrollerRef.current;\r
    const marker = markerRef.current;\r
    if (!scroller || !marker) return;\r
    const place = () => {\r
      const row = current >= 0 ? scroller.querySelector<HTMLElement>('[data-index="' + current + '"]') : null;\r
      if (!row) {\r
        marker.style.opacity = '0';\r
        return;\r
      }\r
      const top = row.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop;\r
      const jump = marker.style.opacity !== '1';\r
      if (jump) marker.style.transition = 'none';\r
      marker.style.transform = 'translateY(' + top + 'px)';\r
      marker.style.height = row.offsetHeight + 'px';\r
      marker.style.opacity = '1';\r
      if (jump) {\r
        void marker.offsetHeight;\r
        marker.style.transition = '';\r
      }\r
    };\r
    place();\r
    const ro = new ResizeObserver(place);\r
    ro.observe(scroller);\r
    return () => ro.disconnect();\r
  }, [current, groups, visible]);\r
\r
  const reveal = (i: number) => {\r
    const scroller = scrollerRef.current;\r
    const row = scroller?.querySelector<HTMLElement>('[data-index="' + i + '"]');\r
    if (!scroller || !row) return;\r
    const top = row.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop;\r
    if (top < scroller.scrollTop) scroller.scrollTop = top - 8;\r
    else if (top + row.offsetHeight > scroller.scrollTop + scroller.clientHeight) scroller.scrollTop = top + row.offsetHeight - scroller.clientHeight + 8;\r
  };\r
\r
  const move = (step: number) => {\r
    if (firstEnabled < 0) return;\r
    let i = current;\r
    for (let n = 0; n < flat.length; n++) {\r
      i = (i + step + flat.length) % flat.length;\r
      if (enabled(i)) break;\r
    }\r
    setActive(i);\r
    reveal(i);\r
  };\r
\r
  const choose = (item: CommandItem) => {\r
    if (item.disabled) return;\r
    if (item.items) {\r
      setStack((s) => [...s, item]);\r
      setQuery('');\r
      setActive(0);\r
      inputRef.current?.focus();\r
      return;\r
    }\r
    item.onSelect?.();\r
    onSelect?.(item);\r
    if (closeOnSelect && !inline) change(false);\r
    else {\r
      setQuery('');\r
      setStack([]);\r
    }\r
    if (item.href && !item.onSelect && !onSelect) window.location.assign(item.href);\r
  };\r
\r
  const back = () => {\r
    setStack((s) => s.slice(0, -1));\r
    setQuery('');\r
    setActive(0);\r
    inputRef.current?.focus();\r
  };\r
\r
  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {\r
    if (e.nativeEvent.isComposing) return;\r
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {\r
      e.preventDefault();\r
      move(e.key === 'ArrowDown' ? 1 : -1);\r
    } else if (e.key === 'Enter') {\r
      const m = flat[current];\r
      if (m) {\r
        e.preventDefault();\r
        choose(m.item);\r
      }\r
    } else if (e.key === 'Backspace' && !query && stack.length) {\r
      e.preventDefault();\r
      back();\r
    } else if (e.key === 'Escape' && (query || stack.length)) {\r
      // Clear, then go back a page; with nothing left, Escape closes the dialog natively.\r
      e.preventDefault();\r
      if (query) setQuery('');\r
      else back();\r
    }\r
  };\r
\r
  const count = flat.length;\r
  const keys = (mac ? '⌘' : 'Ctrl') + ' ' + hotkey.toUpperCase();\r
  const vars = { '--cmdk-accent-prop': accent } as CSSProperties;\r
  const parent = stack[stack.length - 1];\r
\r
  const panel = (\r
    <div className={'cg-cmdk__panel' + (inline ? ' ' + className : '')} data-decoration={decoration} data-inline={inline || undefined}>\r
      <div className="cg-cmdk__head">\r
        <span className="cg-cmdk__search" aria-hidden="true">\r
          {icon('M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm5-2 4 4')}\r
        </span>\r
        {parent && (\r
          <button type="button" className="cg-cmdk__crumb" onClick={back} aria-label={'Back from ' + parent.label}>\r
            <span className="cg-cmdk__chip">\r
              <span aria-hidden="true">‹ </span>\r
              {parent.label}\r
            </span>\r
          </button>\r
        )}\r
        <input\r
          ref={inputRef}\r
          className="cg-cmdk__input"\r
          type="text"\r
          role="combobox"\r
          aria-label={parent ? label + ': ' + parent.label : label}\r
          aria-expanded={count > 0}\r
          aria-controls={count > 0 ? listId : undefined}\r
          aria-autocomplete="list"\r
          aria-activedescendant={current >= 0 ? optionId(current) : undefined}\r
          autoComplete="off"\r
          autoCorrect="off"\r
          spellCheck={false}\r
          placeholder={parent ? 'Search ' + parent.label.toLowerCase() + '…' : placeholder}\r
          value={query}\r
          onChange={(e) => {\r
            setQuery(e.target.value);\r
            setActive(0);\r
            if (scrollerRef.current) scrollerRef.current.scrollTop = 0;\r
          }}\r
          onKeyDown={onKeyDown}\r
        />\r
        {!inline && (\r
          <button type="button" className="cg-cmdk__esc" onClick={() => change(false)} aria-label="Close">\r
            Esc\r
          </button>\r
        )}\r
      </div>\r
      <div ref={scrollerRef} className="cg-cmdk__scroller">\r
        <div ref={markerRef} className="cg-cmdk__marker" aria-hidden="true" />\r
        {count > 0 ? (\r
          <div id={listId} role="listbox" aria-label={parent ? parent.label : label} className="cg-cmdk__list">\r
            {groups.map((g, gi) => {\r
              const head = uid + '-g' + gi;\r
              return (\r
                <div key={g.name || gi} role="group" aria-labelledby={g.name ? head : undefined} aria-label={g.name ? undefined : 'Results'} className="cg-cmdk__group">\r
                  {g.name && (\r
                    <div id={head} className="cg-cmdk__heading" aria-hidden="true">\r
                      {g.name}\r
                    </div>\r
                  )}\r
                  {g.matches.map((m) => {\r
                    const i = flat.indexOf(m);\r
                    return (\r
                      <div\r
                        key={m.item.id}\r
                        id={optionId(i)}\r
                        role="option"\r
                        aria-selected={i === current}\r
                        aria-disabled={m.item.disabled || undefined}\r
                        data-index={i}\r
                        className="cg-cmdk__option"\r
                        onPointerMove={() => i !== current && enabled(i) && setActive(i)}\r
                        onMouseDown={(e) => e.preventDefault()}\r
                        onClick={() => choose(m.item)}\r
                      >\r
                        {m.item.icon != null && (\r
                          <span className="cg-cmdk__icon" aria-hidden="true">\r
                            {m.item.icon}\r
                          </span>\r
                        )}\r
                        <span className="cg-cmdk__text">\r
                          <span className="cg-cmdk__label">\r
                            <Highlight text={m.item.label} marks={m.marks} />\r
                          </span>\r
                          {m.item.hint && <span className="cg-cmdk__hint">{m.item.hint}</span>}\r
                        </span>\r
                        {m.item.shortcut && (\r
                          <span className="cg-cmdk__keys">\r
                            <span className="cg-cmdk__sr">{', shortcut ' + m.item.shortcut.join(' ')}</span>\r
                            {m.item.shortcut.map((k, ki) => (\r
                              <kbd key={ki} className="cg-cmdk__kbd" aria-hidden="true">\r
                                {k}\r
                              </kbd>\r
                            ))}\r
                          </span>\r
                        )}\r
                        {m.item.items && (\r
                          <span className="cg-cmdk__more">\r
                            <span className="cg-cmdk__sr">, opens more choices</span>\r
                            <span aria-hidden="true">›</span>\r
                          </span>\r
                        )}\r
                      </div>\r
                    );\r
                  })}\r
                </div>\r
              );\r
            })}\r
          </div>\r
        ) : (\r
          <div className="cg-cmdk__empty">\r
            <strong>{emptyText}</strong>\r
            {query && <span>for “{query}”</span>}\r
          </div>\r
        )}\r
      </div>\r
      <div className="cg-cmdk__foot" aria-hidden="true">\r
        <span>\r
          <kbd className="cg-cmdk__kbd">↑</kbd>\r
          <kbd className="cg-cmdk__kbd">↓</kbd> move\r
        </span>\r
        <span>\r
          <kbd className="cg-cmdk__kbd">↵</kbd> open\r
        </span>\r
        <span>\r
          <kbd className="cg-cmdk__kbd">Esc</kbd> {query || inline ? 'clear' : stack.length ? 'back' : 'close'}\r
        </span>\r
        <span className="cg-cmdk__count">{count + (count === 1 ? ' result' : ' results')}</span>\r
      </div>\r
      <div className="cg-cmdk__sr" role="status" aria-live="polite">\r
        {query ? (count ? count + (count === 1 ? ' result' : ' results') : emptyText) : ''}\r
      </div>\r
    </div>\r
  );\r
\r
  if (inline) {\r
    return (\r
      <div className="cg-cmdk cg-cmdk--inline" data-theme={theme} style={vars}>\r
        {panel}\r
      </div>\r
    );\r
  }\r
\r
  return (\r
    <>\r
      {trigger != null && (\r
        <button type="button" className={'cg-cmdk cg-cmdk__trigger ' + className} data-theme={theme} style={vars} aria-haspopup="dialog" aria-keyshortcuts={shortcut ? (mac ? 'Meta+' : 'Control+') + hotkey.toUpperCase() : undefined} onClick={() => change(true)}>\r
          <span aria-hidden="true">{icon('M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm5-2 4 4')}</span>\r
          <span className="cg-cmdk__trigger-label">{trigger}</span>\r
          {shortcut && (\r
            <kbd className="cg-cmdk__kbd cg-cmdk__trigger-keys" aria-hidden="true">\r
              {keys}\r
            </kbd>\r
          )}\r
        </button>\r
      )}\r
      <dialog\r
        ref={dialogRef}\r
        className="cg-cmdk cg-cmdk__dialog"\r
        data-theme={theme}\r
        style={vars}\r
        aria-label={label}\r
        onClose={() => {\r
          if (visibleRef.current) change(false);\r
        }}\r
        onClick={(e) => {\r
          if (e.target === e.currentTarget) change(false);\r
        }}\r
        onKeyDown={(e) => {\r
          if (e.key !== 'Tab') return;\r
          const nodes = Array.from(e.currentTarget.querySelectorAll<HTMLElement>('button,input')).filter((el) => !el.matches(':disabled') && el.getClientRects().length);\r
          const first = nodes[0];\r
          const last = nodes[nodes.length - 1];\r
          if (e.shiftKey && document.activeElement === first) {\r
            e.preventDefault();\r
            last?.focus();\r
          } else if (!e.shiftKey && document.activeElement === last) {\r
            e.preventDefault();\r
            first?.focus();\r
          }\r
        }}\r
      >\r
        {visible && panel}\r
      </dialog>\r
    </>\r
  );\r
}\r
`;export{e as default};