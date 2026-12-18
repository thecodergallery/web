var e=`import { useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type DragEvent } from 'react';\r
\r
export type UploadStatus = 'queued' | 'uploading' | 'done' | 'error' | 'canceled' | 'invalid';\r
\r
/** What onUpload gets besides the file. */\r
export interface UploadContext {\r
  /** Report progress from 0 to 100. */\r
  onProgress: (percent: number) => void;\r
  /** Aborted when the person cancels or removes the file, or the component unmounts. */\r
  signal: AbortSignal;\r
}\r
\r
/** One row in the file list. */\r
export interface UploadItem {\r
  id: string;\r
  file: File;\r
  status: UploadStatus;\r
  /** 0 to 100. */\r
  progress: number;\r
  /** Readable reason for invalid and error rows. */\r
  error?: string;\r
  /** Object URL of the image preview, revoked when the row goes. */\r
  preview?: string;\r
}\r
\r
/**\r
 * UploadDropzone — a mint-green drop area with a file list. Drop files or\r
 * press it to browse; each file gets a thumbnail (images), its size, a\r
 * progress bar and cancel, retry and remove buttons. Checks accept, size and\r
 * count with readable errors, and announces every change politely. Without\r
 * onUpload it runs a sample upload that never leaves the browser.\r
 */\r
export interface UploadDropzoneProps {\r
  /** Same syntax as the input's accept attribute, e.g. 'image/*,.pdf'. Empty accepts anything. */\r
  accept?: string;\r
  /** Largest file in bytes. 0 means no limit. */\r
  maxSize?: number;\r
  /** Most files kept at once (rejected rows do not count). */\r
  maxFiles?: number;\r
  multiple?: boolean;\r
  /** Uploads one file. Resolve when done, reject (throw an Error) to show its message. Without it a sample upload runs. */\r
  onUpload?: (file: File, context: UploadContext) => Promise<unknown>;\r
  /** Called with every accepted file whenever the list changes. */\r
  onFilesChange?: (files: File[]) => void;\r
  /** Big line inside the drop area. */\r
  title?: string;\r
  /** Line under it. Defaults to the rules (types, size, count). */\r
  hint?: string;\r
  /** Accessible name of the file list. */\r
  listLabel?: string;\r
  disabled?: boolean;\r
  theme?: 'dark' | 'light';\r
  accent?: string;\r
  decoration?: 'default' | 'none';\r
  className?: string;\r
}\r
\r
/** Every class is written out in full so Tailwind finds it. */\r
const C = {\r
  root: "group/root relative box-border grid gap-3 w-full max-w-[640px] @container text-[color:var(--drop-fg)] text-left [font-family:var(--cg-font-body,ui-sans-serif,system-ui,sans-serif)] [--drop-accent:var(--cg-accent,var(--drop-accent-prop,#3ee0a1))] [--drop-focus:var(--cg-focus,var(--drop-strong))] [--drop-ink:var(--cg-ink,#062218)] data-[theme=dark]:[--drop-bg:var(--cg-card,#0e1613)] data-[theme=dark]:[--drop-fg:var(--cg-card-fg,var(--cg-fg,#eaf6f0))] data-[theme=dark]:[--drop-muted:var(--cg-muted,#93a89f)] data-[theme=dark]:[--drop-border:var(--cg-border,#24352f)] data-[theme=dark]:[--drop-strong:var(--drop-accent)] data-[theme=dark]:[--drop-danger:#ff8f8f] data-[theme=dark]:[--drop-track:color-mix(in_oklab,var(--drop-fg)_12%,var(--drop-bg))] data-[theme=light]:[--drop-bg:var(--cg-card,#ffffff)] data-[theme=light]:[--drop-fg:var(--cg-card-fg,var(--cg-fg,#10201a))] data-[theme=light]:[--drop-muted:var(--cg-muted,#55675f)] data-[theme=light]:[--drop-border:var(--cg-border,#d5e2dc)] data-[theme=light]:[--drop-strong:color-mix(in_oklab,var(--drop-accent)_66%,#000)] data-[theme=light]:[--drop-danger:#c42b2b] data-[theme=light]:[--drop-track:color-mix(in_oklab,var(--drop-fg)_10%,var(--drop-bg))]",\r
  zone: "group/zone relative rounded-[20px] before:content-[''] before:absolute before:inset-0 before:rounded-[inherit] before:bg-[radial-gradient(70%_90%_at_50%_0%,color-mix(in_oklab,var(--drop-accent)_24%,transparent),transparent_70%)] before:opacity-50 before:pointer-events-none before:[transition:opacity_.3s_ease] data-[dragging]:before:opacity-100 group-data-[decoration=none]/root:before:hidden motion-reduce:before:[transition:none] forced-colors:before:hidden",\r
  input: "absolute w-px h-px -m-px p-0 overflow-hidden [clip-path:inset(50%)] whitespace-nowrap border-0 opacity-0",\r
  button: "group/button relative box-border flex flex-col items-center justify-center gap-2 w-full min-h-[200px] py-7 px-5 border-[1.5px] border-dashed border-[color:color-mix(in_oklab,var(--drop-strong)_55%,var(--drop-border))] rounded-[20px] bg-[color:color-mix(in_oklab,var(--drop-bg)_92%,transparent)] text-[color:var(--drop-fg)] [font:inherit] text-center cursor-pointer [transition:border-color_.2s_ease,background-color_.2s_ease] hover:border-[color:var(--drop-strong)] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[color:var(--drop-focus)] disabled:cursor-not-allowed disabled:border-solid disabled:border-[color:var(--drop-border)] disabled:text-[color:var(--drop-muted)] group-data-[dragging]/zone:border-solid group-data-[dragging]/zone:border-[color:var(--drop-strong)] group-data-[dragging]/zone:bg-[color:color-mix(in_oklab,var(--drop-accent)_10%,var(--drop-bg))] motion-reduce:[transition:none] @max-[380px]:min-h-[170px] @max-[380px]:py-[22px] @max-[380px]:px-3.5 forced-colors:border-[CanvasText] forced-colors:group-data-[dragging]/zone:border-[Highlight] forced-colors:group-data-[dragging]/zone:border-[3px]",\r
  badge: "grid place-items-center w-[52px] h-[52px] mb-1 rounded-2xl bg-[color:var(--drop-accent)] text-[color:var(--drop-ink)] [box-shadow:0_10px_30px_-12px_color-mix(in_oklab,var(--drop-accent)_80%,transparent)] [transition:transform_.35s_cubic-bezier(.2,.9,.2,1)] group-data-[decoration=none]/root:[box-shadow:none] group-disabled/button:bg-[color:var(--drop-track)] group-disabled/button:text-[color:var(--drop-muted)] group-data-[dragging]/zone:[transform:translateY(-6px)_scale(1.06)] motion-reduce:[transition:none] motion-reduce:group-data-[dragging]/zone:[transform:none] forced-colors:[forced-color-adjust:none] forced-colors:bg-[Highlight] forced-colors:text-[HighlightText]",\r
  title: "[font-family:var(--cg-font-display,inherit)] text-[18px] font-semibold tracking-[-0.01em] leading-[1.3] [overflow-wrap:anywhere]",\r
  hint: "max-w-[44ch] text-[color:var(--drop-muted)] text-[14px] leading-[1.45] [overflow-wrap:anywhere]",\r
  demo: "flex items-center gap-2 m-0 text-[color:var(--drop-muted)] text-[13px] leading-[1.4]",\r
  dot: "flex-none w-2 h-2 rounded-full bg-[color:var(--drop-strong)] forced-colors:[forced-color-adjust:none] forced-colors:bg-[Highlight]",\r
  list: "grid gap-2 m-0 p-0 list-none",\r
  row: "group/row flex items-center gap-3 min-h-[72px] box-border py-2.5 pr-2 pl-2.5 border border-[color:var(--drop-border)] rounded-2xl bg-[color:var(--drop-bg)] data-[status=invalid]:border-[color:color-mix(in_oklab,var(--drop-danger)_55%,var(--drop-border))] data-[status=error]:border-[color:color-mix(in_oklab,var(--drop-danger)_55%,var(--drop-border))] @max-[380px]:gap-2.5 forced-colors:border-[CanvasText]",\r
  thumb: "relative flex-none grid place-items-center w-12 h-12 rounded-xl bg-[color:var(--drop-track)] overflow-hidden @max-[380px]:w-10 @max-[380px]:h-10",\r
  img: "w-full h-full object-cover",\r
  ext: "text-[color:var(--drop-muted)] [font:600_11px/1_var(--cg-font-mono,ui-monospace,SFMono-Regular,Menlo,monospace)] tracking-[0.04em]",\r
  check: "absolute right-[3px] bottom-[3px] grid place-items-center w-[18px] h-[18px] rounded-full bg-[color:var(--drop-accent)] text-[color:var(--drop-ink)] forced-colors:[forced-color-adjust:none] forced-colors:bg-[Highlight] forced-colors:text-[HighlightText]",\r
  info: "flex flex-col gap-1 flex-1 min-w-0",\r
  name: "[display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:2] overflow-hidden text-[15px] font-[550] leading-[1.35] [overflow-wrap:anywhere]",\r
  meta: "flex flex-wrap gap-x-2.5 gap-y-0.5 text-[color:var(--drop-muted)] text-[13px] leading-[1.4]",\r
  size: "tabular-nums",\r
  status: "min-w-0 [overflow-wrap:anywhere] tabular-nums group-data-[status=done]/row:text-[color:var(--drop-strong)] group-data-[status=done]/row:font-semibold group-data-[status=invalid]/row:text-[color:var(--drop-danger)] group-data-[status=error]/row:text-[color:var(--drop-danger)]",\r
  bar: "relative block h-1.5 mt-0.5 rounded-md bg-[color:var(--drop-track)] overflow-hidden forced-colors:border forced-colors:border-[CanvasText]",\r
  fill: "absolute inset-0 rounded-[inherit] bg-[color:var(--drop-strong)] [transform:scaleX(calc(var(--drop-p,0)/100))] origin-left [transition:transform_.3s_ease] group-data-[status=error]/row:bg-[color:var(--drop-danger)] group-data-[status=canceled]/row:bg-[color:var(--drop-muted)] motion-reduce:[transition:none] forced-colors:[forced-color-adjust:none] forced-colors:bg-[Highlight]",\r
  actions: "flex flex-none gap-0.5",\r
  act: "grid place-items-center w-11 h-11 p-0 border-0 rounded-xl bg-transparent text-[color:var(--drop-muted)] cursor-pointer [transition:color_.2s_ease,background-color_.2s_ease] hover:text-[color:var(--drop-fg)] hover:bg-[color:var(--drop-track)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[color:var(--drop-focus)] motion-reduce:[transition:none] forced-colors:border forced-colors:border-[ButtonText]",\r
  sr: "sr-only",\r
};\r
\r
const svg = (d: string, size = 18) => (\r
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">\r
    <path d={d} />\r
  </svg>\r
);\r
const ICON_UP = 'M12 16V5m0 0-4.5 4.5M12 5l4.5 4.5M5 15v2.5A1.5 1.5 0 0 0 6.5 19h11a1.5 1.5 0 0 0 1.5-1.5V15';\r
const ICON_X = 'M6 6l12 12M18 6 6 18';\r
const ICON_STOP = 'M8 8h8v8H8z';\r
const ICON_RETRY = 'M4 12a8 8 0 0 1 14-5.3L20 9M20 4v5h-5M20 12a8 8 0 0 1-14 5.3L4 15M4 20v-5h5';\r
const ICON_OK = 'M5 12.5 10 17l9-10';\r
\r
function formatBytes(n: number): string {\r
  if (n < 1024) return n + ' B';\r
  if (n < 1024 * 1024) return (n / 1024).toFixed(n < 10 * 1024 ? 1 : 0) + ' KB';\r
  if (n < 1024 * 1024 * 1024) return (n / (1024 * 1024)).toFixed(1).replace(/\\.0$/, '') + ' MB';\r
  return (n / (1024 * 1024 * 1024)).toFixed(1).replace(/\\.0$/, '') + ' GB';\r
}\r
\r
function accepts(file: File, accept: string): boolean {\r
  const rules = accept.split(',').map((r) => r.trim().toLowerCase()).filter(Boolean);\r
  if (!rules.length) return true;\r
  const name = file.name.toLowerCase();\r
  const type = (file.type || '').toLowerCase();\r
  return rules.some((r) => (r.startsWith('.') ? name.endsWith(r) : r.endsWith('/*') ? type.startsWith(r.slice(0, -1)) : type === r));\r
}\r
\r
/** Plain words for the accept rules, e.g. 'images, PDF'. */\r
function describeAccept(accept: string): string {\r
  return accept\r
    .split(',')\r
    .map((r) => r.trim())\r
    .filter(Boolean)\r
    .map((r) => (r.endsWith('/*') ? r.slice(0, -2) + ' files' : r.startsWith('.') ? r.slice(1).toUpperCase() : (r.split('/')[1] ?? r).toUpperCase()))\r
    .join(', ');\r
}\r
\r
const extOf = (name: string) => {\r
  const dot = name.lastIndexOf('.');\r
  return dot > 0 && dot > name.length - 7 ? name.slice(dot + 1).toUpperCase() : 'FILE';\r
};\r
const plural = (n: number, word: string) => n + ' ' + word + (n === 1 ? '' : 's');\r
\r
/** Sample upload: fakes progress with timers, nothing leaves the browser. Files named with "fail" fail. */\r
function sampleUpload(file: File, { onProgress, signal }: UploadContext): Promise<void> {\r
  return new Promise((resolve, reject) => {\r
    let pct = 0;\r
    let timer = 0;\r
    const fail = /fail/i.test(file.name);\r
    const stop = () => {\r
      window.clearTimeout(timer);\r
      signal.removeEventListener('abort', onAbort);\r
    };\r
    const onAbort = () => {\r
      stop();\r
      reject(new DOMException('Upload canceled', 'AbortError'));\r
    };\r
    const tick = () => {\r
      pct = Math.min(100, pct + 7 + Math.random() * 16);\r
      onProgress(pct);\r
      if (fail && pct > 50) {\r
        stop();\r
        reject(new Error('The sample server turned this file down'));\r
      } else if (pct >= 100) {\r
        stop();\r
        resolve();\r
      } else timer = window.setTimeout(tick, 140 + Math.random() * 180);\r
    };\r
    if (signal.aborted) return onAbort();\r
    signal.addEventListener('abort', onAbort);\r
    timer = window.setTimeout(tick, 180);\r
  });\r
}\r
\r
export default function UploadDropzone({\r
  accept = 'image/*,.pdf',\r
  maxSize = 5 * 1024 * 1024,\r
  maxFiles = 6,\r
  multiple = true,\r
  onUpload,\r
  onFilesChange,\r
  title = 'Drop files here or browse',\r
  hint,\r
  listLabel = 'Files',\r
  disabled = false,\r
  theme = 'dark',\r
  accent = '#3EE0A1',\r
  decoration = 'default',\r
  className = '',\r
}: UploadDropzoneProps) {\r
  const uid = useId();\r
  const [items, setItems] = useState<UploadItem[]>([]);\r
  const [dragging, setDragging] = useState(false);\r
  const [message, setMessage] = useState('');\r
  const inputRef = useRef<HTMLInputElement>(null);\r
  const zoneButtonRef = useRef<HTMLButtonElement>(null);\r
  const urls = useRef(new Map<string, string>());\r
  /** Previews of removed rows, freed after the row's image has left the page. */\r
  const stale = useRef<string[]>([]);\r
  const controllers = useRef(new Map<string, AbortController>());\r
  const lastPct = useRef(new Map<string, number>());\r
  const rowButtons = useRef(new Map<string, HTMLButtonElement>());\r
  const depth = useRef(0);\r
  const seq = useRef(0);\r
  const focusAfter = useRef<string | null>(null);\r
  const itemsRef = useRef(items);\r
  const upload = useRef(onUpload);\r
  const filesChange = useRef(onFilesChange);\r
  useLayoutEffect(() => {\r
    upload.current = onUpload;\r
    filesChange.current = onFilesChange;\r
    itemsRef.current = items;\r
  });\r
\r
  // Unmount: stop every upload (sample timers stop with them) and free every preview.\r
  useEffect(() => {\r
    const u = urls.current;\r
    const c = controllers.current;\r
    return () => {\r
      c.forEach((ctrl) => ctrl.abort());\r
      c.clear();\r
      u.forEach((url) => URL.revokeObjectURL(url));\r
      u.clear();\r
      stale.current.forEach((url) => URL.revokeObjectURL(url));\r
      stale.current = [];\r
    };\r
  }, []);\r
\r
  // Free removed previews once the render without their image is on the page.\r
  useEffect(() => {\r
    if (stale.current.length === 0) return;\r
    stale.current.forEach((url) => URL.revokeObjectURL(url));\r
    stale.current = [];\r
  });\r
\r
  // Tell the parent about accepted files, only when the set of files changes.\r
  const keptKey = items.filter((i) => i.status !== 'invalid').map((i) => i.id).join(',');\r
  const reported = useRef('');\r
  useEffect(() => {\r
    if (reported.current === keptKey) return;\r
    reported.current = keptKey;\r
    filesChange.current?.(itemsRef.current.filter((i) => i.status !== 'invalid').map((i) => i.file));\r
  }, [keptKey]);\r
\r
  // After a row is removed, put focus on a neighbour (or the drop area).\r
  useEffect(() => {\r
    const target = focusAfter.current;\r
    if (target === null) return;\r
    focusAfter.current = null;\r
    (rowButtons.current.get(target) ?? zoneButtonRef.current)?.focus();\r
  }, [items]);\r
\r
  const say = (text: string) => setMessage((m) => (m === text ? text + '\xA0' : text));\r
  const patch = (id: string, next: Partial<UploadItem>) => setItems((list) => list.map((it) => (it.id === id ? { ...it, ...next } : it)));\r
\r
  const start = (id: string, file: File) => {\r
    controllers.current.get(id)?.abort();\r
    const ctrl = new AbortController();\r
    controllers.current.set(id, ctrl);\r
    lastPct.current.set(id, 0);\r
    patch(id, { status: 'uploading', progress: 0, error: undefined });\r
    const onProgress = (value: number) => {\r
      if (ctrl.signal.aborted) return;\r
      const p = Math.max(0, Math.min(100, Math.round(Number.isFinite(value) ? value : 0)));\r
      if (lastPct.current.get(id) === p) return;\r
      lastPct.current.set(id, p);\r
      patch(id, { progress: p });\r
    };\r
    const run = upload.current ?? sampleUpload;\r
    Promise.resolve()\r
      .then(() => run(file, { onProgress, signal: ctrl.signal }))\r
      .then(\r
        () => {\r
          if (ctrl.signal.aborted) return;\r
          controllers.current.delete(id);\r
          patch(id, { status: 'done', progress: 100 });\r
          say(file.name + ' uploaded.');\r
        },\r
        (err: unknown) => {\r
          if (ctrl.signal.aborted) return;\r
          controllers.current.delete(id);\r
          const reason = err instanceof Error && err.message ? err.message : 'Upload failed';\r
          patch(id, { status: 'error', error: reason });\r
          say(file.name + ' failed: ' + reason + '.');\r
        },\r
      );\r
  };\r
\r
  const addFiles = (incoming: File[]) => {\r
    if (disabled || !incoming.length) return;\r
    const list = multiple ? incoming : incoming.slice(0, 1);\r
    let kept = multiple ? itemsRef.current.filter((i) => i.status !== 'invalid').length : 0;\r
    const added: UploadItem[] = [];\r
    const rejected: string[] = [];\r
    for (const file of list) {\r
      const id = uid + '-f' + seq.current++;\r
      let error: string | undefined;\r
      if (!accepts(file, accept)) error = 'This file type is not accepted. Use ' + describeAccept(accept) + '.';\r
      else if (maxSize > 0 && file.size > maxSize) error = 'Too large: ' + formatBytes(file.size) + '. The limit is ' + formatBytes(maxSize) + '.';\r
      else if (maxFiles > 0 && kept >= maxFiles) error = 'Not added: the limit is ' + plural(maxFiles, 'file') + '.';\r
      if (error) {\r
        added.push({ id, file, status: 'invalid', progress: 0, error });\r
        rejected.push(file.name);\r
        continue;\r
      }\r
      kept++;\r
      let preview: string | undefined;\r
      if (file.type.startsWith('image/')) {\r
        preview = URL.createObjectURL(file);\r
        urls.current.set(id, preview);\r
      }\r
      added.push({ id, file, status: 'queued', progress: 0, preview });\r
    }\r
    if (!multiple) {\r
      // A single-file dropzone replaces what it had.\r
      for (const old of itemsRef.current) drop(old.id);\r
      setItems(added);\r
    } else setItems((prev) => [...prev, ...added]);\r
    for (const it of added) if (it.status === 'queued') start(it.id, it.file);\r
    const ok = added.length - rejected.length;\r
    say(\r
      (ok ? plural(ok, 'file') + ' added. ' : '') +\r
        (rejected.length ? plural(rejected.length, 'file') + ' not added: ' + rejected.join(', ') + '. See the list for why.' : ''),\r
    );\r
  };\r
\r
  /** Stops the upload and frees the preview of one row. */\r
  const drop = (id: string) => {\r
    controllers.current.get(id)?.abort();\r
    controllers.current.delete(id);\r
    lastPct.current.delete(id);\r
    const url = urls.current.get(id);\r
    if (url) {\r
      stale.current.push(url);\r
      urls.current.delete(id);\r
    }\r
  };\r
\r
  const remove = (it: UploadItem) => {\r
    const list = itemsRef.current;\r
    const at = list.findIndex((x) => x.id === it.id);\r
    const next = list[at + 1] ?? list[at - 1];\r
    focusAfter.current = next ? next.id : '';\r
    drop(it.id);\r
    setItems((prev) => prev.filter((x) => x.id !== it.id));\r
    say(it.file.name + ' removed.');\r
  };\r
\r
  const cancel = (it: UploadItem) => {\r
    // Stop the upload but keep the preview: the row stays on screen.\r
    controllers.current.get(it.id)?.abort();\r
    controllers.current.delete(it.id);\r
    lastPct.current.delete(it.id);\r
    patch(it.id, { status: 'canceled' });\r
    say('Upload of ' + it.file.name + ' canceled.');\r
  };\r
\r
  const onDrag = (e: DragEvent<HTMLDivElement>) => {\r
    if (disabled || !Array.from(e.dataTransfer.types).includes('Files')) return;\r
    e.preventDefault();\r
    if (e.type === 'dragenter') depth.current++;\r
    if (e.type === 'dragleave') depth.current = Math.max(0, depth.current - 1);\r
    if (e.type === 'dragover') {\r
      e.dataTransfer.dropEffect = 'copy';\r
      if (!depth.current) depth.current = 1;\r
    }\r
    setDragging(depth.current > 0);\r
  };\r
  const onDrop = (e: DragEvent<HTMLDivElement>) => {\r
    e.preventDefault();\r
    depth.current = 0;\r
    setDragging(false);\r
    if (disabled) return;\r
    addFiles(Array.from(e.dataTransfer.files));\r
  };\r
\r
  const rules = hint ?? [accept ? describeAccept(accept) : 'Any file', maxSize > 0 ? 'up to ' + formatBytes(maxSize) + ' each' : '', multiple && maxFiles > 0 ? 'max ' + plural(maxFiles, 'file') : ''].filter(Boolean).join(' · ');\r
  const hintId = uid + '-hint';\r
  const demo = !onUpload;\r
  const vars = { '--drop-accent-prop': accent } as CSSProperties;\r
\r
  const statusText = (it: UploadItem) =>\r
    it.status === 'uploading' ? it.progress + '%' : it.status === 'queued' ? 'Waiting' : it.status === 'done' ? 'Uploaded' : it.status === 'canceled' ? 'Canceled' : (it.error ?? 'Failed');\r
\r
  return (\r
    <div className={C.root + ' ' + className} data-theme={theme} data-decoration={decoration} style={vars}>\r
      <div className={C.zone} data-dragging={dragging || undefined} data-disabled={disabled || undefined} onDragEnter={onDrag} onDragOver={onDrag} onDragLeave={onDrag} onDrop={onDrop}>\r
        <input\r
          ref={inputRef}\r
          className={C.input}\r
          type="file"\r
          accept={accept || undefined}\r
          multiple={multiple}\r
          disabled={disabled}\r
          tabIndex={-1}\r
          aria-hidden="true"\r
          onChange={(e) => {\r
            addFiles(Array.from(e.target.files ?? []));\r
            e.target.value = '';\r
          }}\r
        />\r
        <button ref={zoneButtonRef} type="button" className={C.button} disabled={disabled} aria-describedby={hintId} onClick={() => inputRef.current?.click()}>\r
          <span className={C.badge} aria-hidden="true">\r
            {svg(ICON_UP, 24)}\r
          </span>\r
          <span className={C.title}>{dragging ? 'Release to add' : title}</span>\r
          <span id={hintId} className={C.hint}>\r
            {rules}\r
          </span>\r
        </button>\r
      </div>\r
      {demo && (\r
        <p className={C.demo}>\r
          <span className={C.dot} aria-hidden="true" />\r
          Demo upload: progress is simulated and files stay in your browser.\r
        </p>\r
      )}\r
      {items.length > 0 && (\r
        <ul className={C.list} aria-label={listLabel}>\r
          {items.map((it) => {\r
            const statusId = it.id + '-status';\r
            const busy = it.status === 'uploading' || it.status === 'queued';\r
            const style = { '--drop-p': it.progress } as CSSProperties;\r
            return (\r
              <li key={it.id} className={C.row} data-status={it.status}>\r
                <span className={C.thumb} aria-hidden="true">\r
                  {it.preview ? <img src={it.preview} alt="" decoding="async" className={C.img} /> : <span className={C.ext}>{extOf(it.file.name)}</span>}\r
                  {it.status === 'done' && <span className={C.check}>{svg(ICON_OK, 14)}</span>}\r
                </span>\r
                <span className={C.info}>\r
                  <span className={C.name} title={it.file.name}>\r
                    {it.file.name}\r
                  </span>\r
                  <span className={C.meta}>\r
                    <span className={C.size}>{formatBytes(it.file.size)}</span>\r
                    <span id={statusId} className={C.status}>\r
                      {statusText(it)}\r
                    </span>\r
                  </span>\r
                  {it.status !== 'invalid' && (\r
                    <span\r
                      className={C.bar}\r
                      style={style}\r
                      role="progressbar"\r
                      aria-label={'Upload of ' + it.file.name}\r
                      aria-valuemin={0}\r
                      aria-valuemax={100}\r
                      aria-valuenow={it.progress}\r
                      aria-valuetext={statusText(it)}\r
                    >\r
                      <span className={C.fill} />\r
                    </span>\r
                  )}\r
                </span>\r
                <span className={C.actions}>\r
                  {(it.status === 'error' || it.status === 'canceled') && (\r
                    <button type="button" className={C.act} aria-label={'Retry ' + it.file.name} onClick={() => start(it.id, it.file)}>\r
                      {svg(ICON_RETRY)}\r
                    </button>\r
                  )}\r
                  {busy ? (\r
                    <button\r
                      type="button"\r
                      className={C.act}\r
                      aria-label={'Cancel upload of ' + it.file.name}\r
                      aria-describedby={statusId}\r
                      ref={(el) => {\r
                        if (el) rowButtons.current.set(it.id, el);\r
                        else rowButtons.current.delete(it.id);\r
                      }}\r
                      onClick={() => cancel(it)}\r
                    >\r
                      {svg(ICON_STOP)}\r
                    </button>\r
                  ) : (\r
                    <button\r
                      type="button"\r
                      className={C.act}\r
                      aria-label={'Remove ' + it.file.name}\r
                      aria-describedby={statusId}\r
                      ref={(el) => {\r
                        if (el) rowButtons.current.set(it.id, el);\r
                        else rowButtons.current.delete(it.id);\r
                      }}\r
                      onClick={() => remove(it)}\r
                    >\r
                      {svg(ICON_X)}\r
                    </button>\r
                  )}\r
                </span>\r
              </li>\r
            );\r
          })}\r
        </ul>\r
      )}\r
      <div className={C.sr} role="status" aria-live="polite">\r
        {message}\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};