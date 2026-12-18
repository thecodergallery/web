var e=`import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties, type KeyboardEvent, type ReactNode } from 'react';\r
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
/** Every class is written out in full so Tailwind finds it. */\r
const C = {\r
  root: "[--cmdk-accent:var(--cg-accent,var(--cmdk-accent-prop,#e8552f))] [--cmdk-focus:var(--cg-focus,var(--cmdk-accent))] [--cmdk-ink:var(--cg-ink,#131316)] [font-family:var(--cg-font-body,ui-sans-serif,system-ui,sans-serif)] data-[theme=dark]:[--cmdk-bg:var(--cg-card,#131316)] data-[theme=dark]:[--cmdk-fg:var(--cg-card-fg,var(--cg-fg,#f3f1ec))] data-[theme=dark]:[--cmdk-muted:var(--cg-muted,#9a978f)] data-[theme=dark]:[--cmdk-border:var(--cg-border,#2a2a2f)] data-[theme=dark]:[--cmdk-soft:color-mix(in_oklab,var(--cmdk-fg)_7%,var(--cmdk-bg))] data-[theme=dark]:[--cmdk-shadow:0_40px_90px_-30px_rgb(0_0_0/0.75)] data-[theme=light]:[--cmdk-bg:var(--cg-card,#ffffff)] data-[theme=light]:[--cmdk-fg:var(--cg-card-fg,var(--cg-fg,#17171a))] data-[theme=light]:[--cmdk-muted:var(--cg-muted,#5f5c55)] data-[theme=light]:[--cmdk-border:var(--cg-border,#e3e0d8)] data-[theme=light]:[--cmdk-soft:color-mix(in_oklab,var(--cmdk-fg)_5%,var(--cmdk-bg))] data-[theme=light]:[--cmdk-shadow:0_40px_90px_-34px_rgb(40_30_20/0.4)]",\r
  trigger: "inline-flex items-center gap-2.5 min-h-11 max-w-full py-0 pr-2 pl-3.5 border border-[color:var(--cmdk-border)] rounded-xl bg-[color:var(--cmdk-bg)] text-[color:var(--cmdk-muted)] [font-family:inherit] text-[15px] cursor-pointer [transition:border-color_.2s_ease] hover:border-[color:color-mix(in_oklab,var(--cmdk-accent)_55%,var(--cmdk-border))] motion-reduce:[transition:none] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--cmdk-focus)]",\r
  triggerLabel: "min-w-0 overflow-hidden text-ellipsis whitespace-nowrap mr-3",\r
  kbd: "inline-grid place-items-center box-border h-[22px] px-1.5 border border-b-2 border-[color:var(--cmdk-border)] rounded-md bg-[color:var(--cmdk-bg)] text-[color:var(--cmdk-muted)] [font:500_11px/1_var(--cg-font-mono,ui-monospace,SFMono-Regular,Menlo,monospace)] forced-colors:group-aria-selected:text-[HighlightText] forced-colors:group-aria-selected:bg-[Highlight] forced-colors:group-aria-selected:border-[HighlightText]",\r
  kbdMin: "min-w-[22px]",\r
  triggerKeys: "min-w-[4.6em] ml-auto text-center",\r
  dialog: "box-border w-full max-w-none h-full max-h-none m-0 pt-[min(12vh,120px)] px-4 pb-4 border-0 bg-transparent text-[color:var(--cmdk-fg)] overflow-auto overscroll-contain backdrop:bg-[rgb(8_8_10/0.55)] backdrop:[backdrop-filter:blur(3px)]",\r
  inline: "w-[min(640px,100%)]",\r
  panel: "relative box-border flex flex-col w-[min(640px,100%)] max-h-[min(560px,76vh)] @container overflow-hidden border border-[color:var(--cmdk-border)] rounded-[18px] bg-[color:var(--cmdk-bg)] text-[color:var(--cmdk-fg)] [box-shadow:var(--cmdk-shadow)] text-left data-[inline]:[box-shadow:none] data-[inline]:max-h-[520px] before:content-[''] before:absolute before:-top-px before:-left-px before:-right-px before:h-[120px] before:rounded-[inherit] before:bg-[radial-gradient(60%_100%_at_18%_0%,color-mix(in_oklab,var(--cmdk-accent)_22%,transparent),transparent_70%)] before:pointer-events-none data-[decoration=none]:before:hidden forced-colors:before:hidden",\r
  panelDialog: "mx-auto [transition:opacity_.22s_ease,transform_.32s_cubic-bezier(.2,.9,.2,1)] starting:opacity-0 starting:[transform:translateY(-10px)_scale(.985)] motion-reduce:[transition:none]",\r
  head: "relative flex items-center gap-2.5 min-h-16 pr-3 pl-[18px] border-b border-[color:var(--cmdk-border)] after:content-[''] after:absolute after:left-0 after:right-0 after:-bottom-px after:h-0.5 after:bg-[color:var(--cmdk-accent)] after:[transform:scaleX(0)] after:origin-left after:[transition:transform_.45s_cubic-bezier(.2,.9,.2,1)] focus-within:after:[transform:scaleX(1)] motion-reduce:after:[transition:none] forced-colors:after:bg-[Highlight] @max-[440px]:pl-3.5",\r
  search: "grid flex-none text-[color:var(--cmdk-muted)]",\r
  crumb: "flex-none inline-flex items-center min-h-11 max-w-[40%] p-0 border-0 rounded-[10px] bg-transparent [font-family:inherit] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--cmdk-focus)]",\r
  chip: "block py-[7px] px-2.5 rounded-lg bg-[color:var(--cmdk-accent)] text-[color:var(--cmdk-ink)] text-[13px] font-semibold leading-[1.2] whitespace-nowrap overflow-hidden text-ellipsis forced-colors:border forced-colors:border-[ButtonText]",\r
  input: "flex-1 min-w-0 min-h-11 p-0 border-0 outline-none bg-transparent text-[color:var(--cmdk-fg)] [font-family:var(--cg-font-display,inherit)] text-[19px] tracking-[-0.01em] placeholder:text-[color:var(--cmdk-muted)] placeholder:opacity-100",\r
  esc: "flex-none min-w-11 min-h-11 px-1.5 border-0 bg-transparent text-[color:var(--cmdk-muted)] [font:500_12px/1_var(--cg-font-mono,ui-monospace,SFMono-Regular,Menlo,monospace)] cursor-pointer rounded-[10px] hover:text-[color:var(--cmdk-fg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--cmdk-focus)]",\r
  scroller: "relative flex-[1_1_auto] min-h-0 overflow-y-auto overscroll-contain p-2 [scrollbar-width:thin]",\r
  marker: "absolute top-0 left-2 right-2 h-0 opacity-0 rounded-xl bg-[color-mix(in_oklab,var(--cmdk-accent)_15%,var(--cmdk-bg))] pointer-events-none [transition:transform_.26s_cubic-bezier(.2,.9,.2,1),height_.26s_cubic-bezier(.2,.9,.2,1)] motion-reduce:[transition:none] forced-colors:hidden before:content-[''] before:absolute before:left-0 before:top-3 before:bottom-3 before:w-[3px] before:rounded-[3px] before:bg-[color:var(--cmdk-accent)]",\r
  list: "relative",\r
  group: "[&+&]:mt-1.5",\r
  heading: "pt-2.5 px-3.5 pb-1.5 text-[color:var(--cmdk-muted)] [font:600_11px/1.2_var(--cg-font-mono,ui-monospace,SFMono-Regular,Menlo,monospace)] tracking-[0.14em] uppercase",\r
  option: "group flex items-center gap-3 min-h-12 py-2 pr-3 pl-4 rounded-xl cursor-pointer select-none [-webkit-tap-highlight-color:transparent] aria-disabled:cursor-not-allowed forced-colors:aria-selected:[forced-color-adjust:none] forced-colors:aria-selected:bg-[Highlight] forced-colors:aria-selected:text-[HighlightText] forced-colors:aria-disabled:text-[GrayText]",\r
  icon: "grid place-items-center flex-none size-8 rounded-[9px] bg-[color:var(--cmdk-soft)] text-[color:var(--cmdk-muted)] [transition:color_.2s_ease] motion-reduce:[transition:none] group-aria-selected:text-[color:var(--cmdk-fg)] group-aria-disabled:line-through group-aria-disabled:decoration-1 group-aria-disabled:text-[color:var(--cmdk-muted)] forced-colors:group-aria-selected:bg-[Highlight] forced-colors:group-aria-selected:text-[HighlightText]",\r
  text: "flex flex-col gap-0.5 flex-1 min-w-0",\r
  label: "text-[15px] leading-[1.35] [overflow-wrap:anywhere] group-aria-disabled:line-through group-aria-disabled:decoration-1 group-aria-disabled:text-[color:var(--cmdk-muted)]",\r
  hint: "text-[color:var(--cmdk-muted)] text-[13px] leading-[1.35] [overflow-wrap:anywhere] forced-colors:group-aria-selected:text-[HighlightText]",\r
  match: "font-[650] underline decoration-[color:var(--cmdk-accent)] decoration-2 underline-offset-[3px]",\r
  keys: "inline-flex flex-none gap-1 @max-[440px]:hidden",\r
  more: "flex-none text-[color:var(--cmdk-muted)] text-[20px] leading-none forced-colors:group-aria-selected:text-[HighlightText]",\r
  empty: "grid gap-1 justify-items-center pt-10 px-4 pb-11 text-[color:var(--cmdk-muted)] text-[14px] text-center [overflow-wrap:anywhere]",\r
  emptyTitle: "text-[color:var(--cmdk-fg)] text-[16px] font-semibold",\r
  foot: "flex flex-wrap items-center gap-x-[18px] gap-y-2 py-2.5 px-4 border-t border-[color:var(--cmdk-border)] text-[color:var(--cmdk-muted)] text-[12px]",\r
  footItem: "inline-flex items-center gap-1 @max-[440px]:hidden",\r
  count: "inline-flex items-center gap-1 ml-auto tabular-nums",\r
  sr: "sr-only",\r
};\r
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
    if (run) parts.push(on ? <span key={key} className={C.match}>{run}</span> : run);\r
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
    <div className={C.panel + ' ' + (inline ? className : C.panelDialog)} data-decoration={decoration} data-inline={inline || undefined}>\r
      <div className={C.head}>\r
        <span className={C.search} aria-hidden="true">\r
          {icon('M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm5-2 4 4')}\r
        </span>\r
        {parent && (\r
          <button type="button" className={C.crumb} onClick={back} aria-label={'Back from ' + parent.label}>\r
            <span className={C.chip}>\r
              <span aria-hidden="true">‹ </span>\r
              {parent.label}\r
            </span>\r
          </button>\r
        )}\r
        <input\r
          ref={inputRef}\r
          className={C.input}\r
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
          <button type="button" className={C.esc} onClick={() => change(false)} aria-label="Close">\r
            Esc\r
          </button>\r
        )}\r
      </div>\r
      <div ref={scrollerRef} className={C.scroller}>\r
        <div ref={markerRef} className={C.marker} aria-hidden="true" />\r
        {count > 0 ? (\r
          <div id={listId} role="listbox" aria-label={parent ? parent.label : label} className={C.list}>\r
            {groups.map((g, gi) => {\r
              const head = uid + '-g' + gi;\r
              return (\r
                <div key={g.name || gi} role="group" aria-labelledby={g.name ? head : undefined} aria-label={g.name ? undefined : 'Results'} className={C.group}>\r
                  {g.name && (\r
                    <div id={head} className={C.heading} aria-hidden="true">\r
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
                        className={C.option}\r
                        onPointerMove={() => i !== current && enabled(i) && setActive(i)}\r
                        onMouseDown={(e) => e.preventDefault()}\r
                        onClick={() => choose(m.item)}\r
                      >\r
                        {m.item.icon != null && (\r
                          <span className={C.icon} aria-hidden="true">\r
                            {m.item.icon}\r
                          </span>\r
                        )}\r
                        <span className={C.text}>\r
                          <span className={C.label}>\r
                            <Highlight text={m.item.label} marks={m.marks} />\r
                          </span>\r
                          {m.item.hint && <span className={C.hint}>{m.item.hint}</span>}\r
                        </span>\r
                        {m.item.shortcut && (\r
                          <span className={C.keys}>\r
                            <span className={C.sr}>{', shortcut ' + m.item.shortcut.join(' ')}</span>\r
                            {m.item.shortcut.map((k, ki) => (\r
                              <kbd key={ki} className={C.kbd + ' ' + C.kbdMin} aria-hidden="true">\r
                                {k}\r
                              </kbd>\r
                            ))}\r
                          </span>\r
                        )}\r
                        {m.item.items && (\r
                          <span className={C.more}>\r
                            <span className={C.sr}>, opens more choices</span>\r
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
          <div className={C.empty}>\r
            <strong className={C.emptyTitle}>{emptyText}</strong>\r
            {query && <span>for “{query}”</span>}\r
          </div>\r
        )}\r
      </div>\r
      <div className={C.foot} aria-hidden="true">\r
        <span className={C.footItem}>\r
          <kbd className={C.kbd + ' ' + C.kbdMin}>↑</kbd>\r
          <kbd className={C.kbd + ' ' + C.kbdMin}>↓</kbd> move\r
        </span>\r
        <span className={C.footItem}>\r
          <kbd className={C.kbd + ' ' + C.kbdMin}>↵</kbd> open\r
        </span>\r
        <span className={C.footItem}>\r
          <kbd className={C.kbd + ' ' + C.kbdMin}>Esc</kbd> {query || inline ? 'clear' : stack.length ? 'back' : 'close'}\r
        </span>\r
        <span className={C.count}>{count + (count === 1 ? ' result' : ' results')}</span>\r
      </div>\r
      <div className={C.sr} role="status" aria-live="polite">\r
        {query ? (count ? count + (count === 1 ? ' result' : ' results') : emptyText) : ''}\r
      </div>\r
    </div>\r
  );\r
\r
  if (inline) {\r
    return (\r
      <div className={C.root + ' ' + C.inline} data-theme={theme} style={vars}>\r
        {panel}\r
      </div>\r
    );\r
  }\r
\r
  return (\r
    <>\r
      {trigger != null && (\r
        <button type="button" className={C.root + ' ' + C.trigger + ' ' + className} data-theme={theme} style={vars} aria-haspopup="dialog" aria-keyshortcuts={shortcut ? (mac ? 'Meta+' : 'Control+') + hotkey.toUpperCase() : undefined} onClick={() => change(true)}>\r
          <span aria-hidden="true">{icon('M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm5-2 4 4')}</span>\r
          <span className={C.triggerLabel}>{trigger}</span>\r
          {shortcut && (\r
            <kbd className={C.kbd + ' ' + C.triggerKeys} aria-hidden="true">\r
              {keys}\r
            </kbd>\r
          )}\r
        </button>\r
      )}\r
      <dialog\r
        ref={dialogRef}\r
        className={C.root + ' ' + C.dialog}\r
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