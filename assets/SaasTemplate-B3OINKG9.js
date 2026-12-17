var e=`import { useEffect, useMemo, useRef, useState, type CSSProperties, type FormEvent, type PointerEvent, type RefObject } from 'react';\r
import './SaasTemplate.css';\r
\r
/**\r
 * SaasTemplate — a whole landing page for a software product, with sections\r
 * made only for it. Editorial serif headlines on a hairline grid:\r
 * a navbar with a scroll progress line, a hero with a live flow canvas where\r
 * runs travel between steps and land in a run log, typeset customer marks,\r
 * a manifesto that lights up word by word as you scroll, a pinned\r
 * three-step story, a spec-sheet feature grid with small working demos,\r
 * a live run counter, usage-based pricing with a runs slider, editorial\r
 * quotes that advance on their own, an FAQ, a call to action with a\r
 * crosshair cursor readout, and a footer with a giant wordmark.\r
 * Change the words right here to fit your product. Dark or light theme, one\r
 * accent colour. Zero dependencies. Loads Instrument Serif, Geist and Geist\r
 * Mono from Google Fonts unless you pass loadFonts={false}.\r
 */\r
export interface SaasTemplateProps {\r
  /** Product name, used in the navbar, the canvas and the footer wordmark. */\r
  brand?: string;\r
  /** Colour theme for the whole page. */\r
  theme?: 'dark' | 'light';\r
  /** One accent colour for buttons, live runs and highlights. */\r
  decoration?: 'default' | 'none';\r
  accent?: string;\r
  /** Add the Google Fonts link for Instrument Serif, Geist and Geist Mono. */\r
  loadFonts?: boolean;\r
  /** Optional scrolling element. Defaults to the window. */\r
  scrollContainer?: RefObject<HTMLElement | null>;\r
  className?: string;\r
}\r
\r
/* ------------------------------------------------------------------ words */\r
\r
const LINKS = [\r
  { label: 'Product', href: '#how' },\r
  { label: 'Features', href: '#features' },\r
  { label: 'Pricing', href: '#pricing' },\r
  { label: 'Customers', href: '#customers' },\r
];\r
\r
const HERO_FACTS = [\r
  { k: 'Average setup', v: '11 min' },\r
  { k: 'Apps that plug in', v: '200+' },\r
  { k: 'Security', v: 'SOC 2 Type II' },\r
];\r
\r
const MARKS = [\r
  { name: 'Lumen', style: 'serif' },\r
  { name: 'PARCEL', style: 'mono' },\r
  { name: 'quartz', style: 'heavy' },\r
  { name: 'Ember°', style: 'light' },\r
  { name: 'Kestrel/', style: 'slash' },\r
  { name: 'Tandem', style: 'box' },\r
];\r
\r
const MANIFESTO =\r
  'Every team has a list of tasks nobody chose. Copy this, paste that, check the stock, tell the customer, tell the team. {brand} takes the whole list, runs it every single time, and only taps you on the shoulder when something needs a person.';\r
\r
const STEPS = [\r
  { n: '01', title: 'Connect what you use', text: 'Sign in to your apps once. Shops, inboxes, chat, sheets and CRMs plug in with two clicks, and stay connected.' },\r
  { n: '02', title: 'Describe the work', text: 'Drag steps into place or write them in plain English. When this happens, check that, then do the rest.' },\r
  { n: '03', title: 'Watch it pay off', text: 'Every run is logged. See the hours each flow gives back, which steps fail, and what to fix first.' },\r
];\r
\r
const APPS = ['Sh', 'St', 'Gm', 'Sl', 'No', 'Hu', 'Zd', 'Ai', 'Xe', 'Li', 'Gh', 'Fi'];\r
\r
const AUDIT = [\r
  ['09:41:07', 'flow.published', 'maya'],\r
  ['09:41:22', 'run.ok', '#4821'],\r
  ['09:42:03', 'run.retry', '#4822'],\r
  ['09:42:11', 'run.ok', '#4822'],\r
  ['09:44:50', 'key.rotated', 'jonas'],\r
  ['09:45:02', 'run.ok', '#4823'],\r
];\r
\r
const PROMPT = 'When a VIP order ships, text them the tracking link';\r
\r
const PLANS = [\r
  { name: 'Starter', month: 0, runs: 1000, text: 'For trying it on your own.', items: ['5 flows', '1,000 runs a month', 'Community help'] },\r
  { name: 'Team', month: 39, runs: 50000, text: 'For teams that run on it daily.', items: ['Unlimited flows', '50,000 runs a month', 'Approvals and roles', 'Chat support'] },\r
  { name: 'Scale', month: 129, runs: 1000000, text: 'For companies with many teams.', items: ['Everything in Team', '1M runs a month', 'Single sign-on', 'A named engineer'] },\r
];\r
\r
const STOPS = [1000, 10000, 50000, 250000, 1000000];\r
\r
const QUOTES = [\r
  { text: 'We replaced four tools and two spreadsheets with one flow. Support got a full day back every week.', name: 'Priya Nair', role: 'Head of Ops', org: 'Parcel', metric: '1 day a week back' },\r
  { text: 'It is the first automation tool the whole team actually likes. Setup took one afternoon, not one quarter.', name: 'Jonas Berg', role: 'CTO', org: 'Kestrel', metric: 'Live in 4 hours' },\r
  { text: 'The audit log sold our finance team. The hours we save are the bonus nobody expected.', name: 'Maya Chen', role: 'COO', org: 'Quartz', metric: '1,900 hours a year' },\r
];\r
\r
const FAQ = [\r
  { q: 'Is there a free plan?', a: 'Yes. Starter is free for good, with five flows and a thousand runs a month. No card needed.' },\r
  { q: 'Do I need to know how to code?', a: 'No. Flows are built by dragging steps or writing a sentence. Developers can add code steps when they want to.' },\r
  { q: 'What counts as a run?', a: 'One trip through a flow, start to finish, however many steps it has. Retries are free.' },\r
  { q: 'Can I cancel at any time?', a: 'Yes. Plans run month to month, and yearly plans are refunded for the months you do not use.' },\r
  { q: 'Where is my data stored?', a: 'You choose the EU or the US when you sign up, and your data stays there.' },\r
];\r
\r
const FOOTER = [\r
  { title: 'Product', links: ['Features', 'Pricing', 'Integrations', 'Changelog'] },\r
  { title: 'Company', links: ['About', 'Careers', 'Blog', 'Press'] },\r
  { title: 'Help', links: ['Docs', 'Guides', 'Status', 'Contact'] },\r
];\r
\r
/* ---------------------------------------------------------- flow canvas data */\r
\r
type Pt = [number, number];\r
interface FlowNode {\r
  id: string;\r
  label: string;\r
  app: string;\r
  wide: Pt;\r
  tall: Pt;\r
}\r
\r
const NODES: FlowNode[] = [\r
  { id: 'in', label: 'New order', app: 'Shopify', wide: [110, 220], tall: [200, 60] },\r
  { id: 'stock', label: 'Check stock', app: 'Inventory', wide: [345, 220], tall: [200, 190] },\r
  { id: 'ai', label: 'Draft a reply', app: 'AI step', wide: [600, 88], tall: [72, 340] },\r
  { id: 'mail', label: 'Email customer', app: 'Gmail', wide: [600, 220], tall: [200, 340] },\r
  { id: 'ops', label: 'Post to #ops', app: 'Slack', wide: [600, 352], tall: [328, 340] },\r
  { id: 'done', label: 'Logged', app: 'Audit', wide: [850, 220], tall: [200, 490] },\r
];\r
\r
const EDGES: [string, string][] = [\r
  ['in', 'stock'],\r
  ['stock', 'ai'],\r
  ['stock', 'mail'],\r
  ['stock', 'ops'],\r
  ['ai', 'done'],\r
  ['mail', 'done'],\r
  ['ops', 'done'],\r
];\r
\r
const BRANCHES = [\r
  { via: 'ai', outcome: 'Reply drafted' },\r
  { via: 'mail', outcome: 'Customer emailed' },\r
  { via: 'ops', outcome: 'Ops told' },\r
];\r
\r
const VIEW = { wide: [960, 440] as Pt, tall: [400, 550] as Pt };\r
\r
/* ------------------------------------------------------------------ helpers */\r
\r
type Target = HTMLElement | Window;\r
const getTarget = (sc?: RefObject<HTMLElement | null>): Target => sc?.current ?? window;\r
const viewH = (t: Target) => (!(t instanceof HTMLElement) ? t.innerHeight : t.clientHeight);\r
const viewTop = (t: Target) => (!(t instanceof HTMLElement) ? 0 : t.getBoundingClientRect().top);\r
const scrollY = (t: Target) => (!(t instanceof HTMLElement) ? t.scrollY : t.scrollTop);\r
const scrollMax = (t: Target) =>\r
  !(t instanceof HTMLElement) ? document.documentElement.scrollHeight - t.innerHeight : t.scrollHeight - t.clientHeight;\r
\r
function onAccent(hex: string) {\r
  const m = /^#?([\\da-f]{3}|[\\da-f]{6})$/i.exec(hex.trim());\r
  if (!m) return '#0b0b0a';\r
  const h = m[1]!.length === 3 ? m[1]!.replace(/./g, '$&$&') : m[1];\r
  const [r, g, b] = [0, 2, 4].map((i) => {\r
    const c = parseInt(h!.slice(i, i + 2), 16) / 255;\r
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);\r
  });\r
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b! > 0.32 ? '#0b0b0a' : '#ffffff';\r
}\r
\r
function curve(a: Pt, b: Pt, tall: boolean) {\r
  if (tall) {\r
    const my = (a[1] + b[1]) / 2;\r
    return \`M\${a[0]} \${a[1]} C\${a[0]} \${my} \${b[0]} \${my} \${b[0]} \${b[1]}\`;\r
  }\r
  const mx = (a[0] + b[0]) / 2;\r
  return \`M\${a[0]} \${a[1]} C\${mx} \${a[1]} \${mx} \${b[1]} \${b[0]} \${b[1]}\`;\r
}\r
\r
function useReducedMotion() {\r
  const [reduce, setReduce] = useState(false);\r
  useEffect(() => {\r
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');\r
    const read = () => setReduce(mq.matches);\r
    read();\r
    mq.addEventListener('change', read);\r
    return () => mq.removeEventListener('change', read);\r
  }, []);\r
  return reduce;\r
}\r
\r
function useInView<T extends Element>(ref: RefObject<T | null>, threshold = 0.3) {\r
  const [seen, setSeen] = useState(false);\r
  useEffect(() => {\r
    const el = ref.current;\r
    if (!el) return;\r
    if (!('IntersectionObserver' in window)) {\r
      const frame = requestAnimationFrame(() => setSeen(true));\r
      return () => cancelAnimationFrame(frame);\r
    }\r
    const io = new IntersectionObserver(([e]) => setSeen(e!.isIntersecting), { threshold });\r
    io.observe(el);\r
    return () => io.disconnect();\r
  }, [ref, threshold]);\r
  return seen;\r
}\r
\r
function useReveal(root: RefObject<HTMLElement | null>) {\r
  useEffect(() => {\r
    const el = root.current;\r
    if (!el) return;\r
    const items = Array.from(el.querySelectorAll<HTMLElement>('[data-reveal]'));\r
    if (!('IntersectionObserver' in window)) {\r
      items.forEach((i) => i.setAttribute('data-shown', ''));\r
      return;\r
    }\r
    const io = new IntersectionObserver(\r
      (entries) =>\r
        entries.forEach((e) => {\r
          if (e.isIntersecting) {\r
            e.target.setAttribute('data-shown', '');\r
            io.unobserve(e.target);\r
          }\r
        }),\r
      { threshold: 0.12 },\r
    );\r
    items.forEach((i) => io.observe(i));\r
    return () => io.disconnect();\r
  }, [root]);\r
}\r
\r
function Mark() {\r
  return (\r
    <svg className="saas-template__mark" viewBox="0 0 24 24" aria-hidden="true">\r
      <circle cx="5" cy="6" r="3" />\r
      <rect x="15" y="15" width="6" height="6" rx="1" />\r
      <path d="M8 6h4a3 3 0 0 1 3 3v6" fill="none" strokeWidth="1.6" />\r
    </svg>\r
  );\r
}\r
\r
function Arrow() {\r
  return (\r
    <svg className="saas-template__arrow-icon" viewBox="0 0 16 16" aria-hidden="true">\r
      <path d="M3 8h10M9 4l4 4-4 4" fill="none" strokeWidth="1.5" />\r
    </svg>\r
  );\r
}\r
\r
/* --------------------------------------------------------------- flow canvas */\r
\r
interface LogRow {\r
  id: string;\r
  order: number;\r
  outcome: string;\r
  ms: number;\r
}\r
\r
function FlowCanvas({ brand, reduce }: { brand: string; reduce: boolean }) {\r
  const wrap = useRef<HTMLDivElement>(null);\r
  const stage = useRef<HTMLDivElement>(null);\r
  const packet = useRef<SVGCircleElement>(null);\r
  const paths = useRef<(SVGPathElement | null)[]>([]);\r
  const [tall, setTall] = useState(false);\r
  const [lit, setLit] = useState<string[]>([]);\r
  const [route, setRoute] = useState(1);\r
  const [runs, setRuns] = useState(48210);\r
  const [log, setLog] = useState<LogRow[]>(() =>\r
    [4820, 4819, 4818].map((o, i) => ({ id: (0x8f2a - i * 37).toString(16), order: o, outcome: BRANCHES[i]!.outcome, ms: [212, 188, 264][i]! })),\r
  );\r
  const visible = useInView(wrap, 0.2);\r
\r
  useEffect(() => {\r
    const el = stage.current;\r
    if (!el) return;\r
    // The wide layout needs about 640px for its four columns of nodes.\r
    const ro = new ResizeObserver(([e]) => setTall(e!.contentRect.width < 640));\r
    ro.observe(el);\r
    return () => ro.disconnect();\r
  }, []);\r
\r
  const pos = (id: string) => {\r
    const n = NODES.find((x) => x.id === id) as FlowNode;\r
    return tall ? n.tall : n.wide;\r
  };\r
  const [vw, vh] = tall ? VIEW.tall : VIEW.wide;\r
\r
  useEffect(() => {\r
    if (!visible) return;\r
    let frame = 0;\r
    let timer = 0;\r
    let order = 4821;\r
    let alive = true;\r
    const runOnce = (branch: number) => {\r
      const b = BRANCHES[branch]!;\r
      setRoute(branch);\r
      const hops: [string, string][] = [\r
        ['in', 'stock'],\r
        ['stock', b.via],\r
        [b.via, 'done'],\r
      ];\r
      const els = hops.map(([a, z]) => paths.current[EDGES.findIndex(([p, q]) => p === a && q === z)]);\r
      const lens = els.map((p) => (p ? p.getTotalLength() : 0));\r
      const total = lens.reduce((s, l) => s + l, 0) || 1;\r
      const dur = reduce ? 0 : 2200;\r
      setLit(['in']);\r
      const finish = () => {\r
        setLit(['in', 'stock', b.via, 'done']);\r
        const ms = 140 + Math.floor(Math.random() * 240);\r
        const id = Math.floor(Math.random() * 0xffff).toString(16).padStart(4, '0');\r
        setLog((l) => [{ id, order, outcome: b.outcome, ms }, ...l].slice(0, 6));\r
        setRuns((r) => r + 1 + Math.floor(Math.random() * 6));\r
        order += 1;\r
        timer = window.setTimeout(() => alive && runOnce((branch + 1 + Math.floor(Math.random() * 2)) % 3), reduce ? 2600 : 900);\r
      };\r
      if (!dur) {\r
        finish();\r
        return;\r
      }\r
      let start = -1;\r
      const tick = (t: number) => {\r
        if (!alive) return;\r
        if (start < 0) start = t;\r
        const p = Math.min(1, (t - start) / dur);\r
        const eased = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;\r
        let d = eased * total;\r
        let i = 0;\r
        while (i < lens.length - 1 && d > lens[i]!) {\r
          d -= lens[i]!;\r
          i++;\r
        }\r
        const el = els[i];\r
        if (el && packet.current) {\r
          const pt = el.getPointAtLength(Math.min(d, lens[i]!));\r
          packet.current.setAttribute('cx', String(pt.x));\r
          packet.current.setAttribute('cy', String(pt.y));\r
        }\r
        const reached = ['in', ...hops.slice(0, i).map((h) => h[1])];\r
        if (d >= lens[i]! - 1) reached.push(hops[i]![1]);\r
        setLit((prev) => (prev.length === reached.length ? prev : reached));\r
        if (p < 1) frame = requestAnimationFrame(tick);\r
        else finish();\r
      };\r
      frame = requestAnimationFrame(tick);\r
    };\r
    timer = window.setTimeout(() => runOnce(1), 400);\r
    return () => {\r
      alive = false;\r
      cancelAnimationFrame(frame);\r
      window.clearTimeout(timer);\r
    };\r
  }, [visible, reduce, tall]);\r
\r
  const via = BRANCHES[route]!.via;\r
  const onRoute = (a: string, z: string) => (a === 'in' && z === 'stock') || (a === 'stock' && z === via) || (a === via && z === 'done');\r
\r
  return (\r
    <div\r
      ref={wrap}\r
      className="saas-template__canvas"\r
      data-tall={tall || undefined}\r
      role="img"\r
      aria-label="A live flow: a new order is checked for stock, then a reply is drafted, the customer is emailed or the ops team is told, and every run is logged."\r
    >\r
      <span className="saas-template__corner" data-c="tl" aria-hidden="true" />\r
      <span className="saas-template__corner" data-c="tr" aria-hidden="true" />\r
      <span className="saas-template__corner" data-c="bl" aria-hidden="true" />\r
      <span className="saas-template__corner" data-c="br" aria-hidden="true" />\r
      <div style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__canvas-bar" aria-hidden="true">\r
        <span className="saas-template__canvas-path">\r
          {brand.toLowerCase()} / flows / <b>order-follow-up</b>\r
        </span>\r
        <span className="saas-template__canvas-tabs">\r
          <span data-on="">Canvas</span>\r
          <span>Runs</span>\r
          <span>Settings</span>\r
        </span>\r
        <span className="saas-template__live">\r
          <span className="saas-template__live-dot" />\r
          Live · {runs.toLocaleString('en-US')} runs today\r
        </span>\r
      </div>\r
      <div className="saas-template__canvas-body" aria-hidden="true">\r
        <div ref={stage} className="saas-template__stage" style={{ aspectRatio: \`\${vw} / \${vh}\` }}>\r
          <svg className="saas-template__wires" viewBox={\`0 0 \${vw} \${vh}\`} preserveAspectRatio="none">\r
            {EDGES.map(([a, z], i) => (\r
              <path\r
                key={\`\${a}-\${z}-\${tall}\`}\r
                ref={(el) => {\r
                  paths.current[i] = el;\r
                }}\r
                d={curve(pos(a), pos(z), tall)}\r
                className="saas-template__wire"\r
                data-on={onRoute(a, z) || undefined}\r
              />\r
            ))}\r
            {!reduce && <circle ref={packet} className="saas-template__packet" r={tall ? 6 : 5} cx={pos('in')[0]} cy={pos('in')[1]} />}\r
          </svg>\r
          {NODES.map((n) => {\r
            const [x, y] = tall ? n.tall : n.wide;\r
            return (\r
              <div\r
                key={n.id}\r
                className="saas-template__node"\r
                data-lit={lit.includes(n.id) || undefined}\r
                data-kind={n.id}\r
                style={{ left: \`\${(x / vw) * 100}%\`, top: \`\${(y / vh) * 100}%\` }}\r
              >\r
                <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__node-app">{n.app}</span>\r
                <span className="saas-template__node-label">{n.label}</span>\r
              </div>\r
            );\r
          })}\r
        </div>\r
        <ol style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__log">\r
          <li className="saas-template__log-head">\r
            <span>Run</span>\r
            <span>Result</span>\r
            <span>Time</span>\r
          </li>\r
          {log.map((r) => (\r
            <li key={r.id + r.order} className="saas-template__log-row">\r
              <span>#{r.order}</span>\r
              <span>{r.outcome}</span>\r
              <span>{r.ms}ms</span>\r
            </li>\r
          ))}\r
        </ol>\r
      </div>\r
    </div>\r
  );\r
}\r
\r
/* ----------------------------------------------------------- step visuals */\r
\r
function StepVisual({ step, brand }: { step: number; brand: string }) {\r
  if (step === 0)\r
    return (\r
      <div className="saas-template__vis saas-template__vis-apps">\r
        <span className="saas-template__hub">\r
          <Mark />\r
          {brand}\r
        </span>\r
        <ul className="saas-template__apps">\r
          {APPS.map((a, i) => (\r
            <li key={a} className="saas-template__app" style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--ss-i': i } as CSSProperties}>\r
              {a}\r
            </li>\r
          ))}\r
        </ul>\r
      </div>\r
    );\r
  if (step === 1)\r
    return (\r
      <div className="saas-template__vis saas-template__vis-build">\r
        {[\r
          ['When', 'An order is paid', 'Shopify'],\r
          ['If', 'Total is over $500', 'Rule'],\r
          ['Then', 'Ask Maya to approve', 'Approval'],\r
          ['Then', 'Email the customer', 'Gmail'],\r
        ].map(([k, t, a], i) => (\r
          <div key={t} className="saas-template__block" style={{ '--ss-i': i } as CSSProperties}>\r
            <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__block-k">{k}</span>\r
            <span className="saas-template__block-t">{t}</span>\r
            <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__block-a">{a}</span>\r
          </div>\r
        ))}\r
        <span className="saas-template__cursor" />\r
      </div>\r
    );\r
  return (\r
    <div className="saas-template__vis saas-template__vis-chart">\r
      <div className="saas-template__chart-head">\r
        <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__chart-num">1,284</span>\r
        <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__chart-cap">hours given back this quarter</span>\r
      </div>\r
      <svg className="saas-template__chart" viewBox="0 0 300 120" preserveAspectRatio="none">\r
        <path className="saas-template__chart-grid" d="M0 30H300M0 60H300M0 90H300" />\r
        <path className="saas-template__chart-line" pathLength={1} d="M0 108 C30 104 46 96 70 92 S112 70 140 72 S186 50 210 40 S262 22 300 10" />\r
      </svg>\r
      <ul className="saas-template__chart-rows">\r
        {[\r
          ['Order follow-up', 62],\r
          ['Refund approvals', 41],\r
          ['Lead routing', 28],\r
        ].map(([n, v], i) => (\r
          <li key={n} style={{ '--ss-v': \`\${v}%\`, '--ss-i': i } as CSSProperties}>\r
            <span>{n}</span>\r
            <span className="saas-template__chart-bar" />\r
          </li>\r
        ))}\r
      </ul>\r
    </div>\r
  );\r
}\r
\r
/* ----------------------------------------------------------- feature demos */\r
\r
function Typer({ reduce }: { reduce: boolean }) {\r
  const ref = useRef<HTMLDivElement>(null);\r
  const seen = useInView(ref, 0.4);\r
  const [n, setN] = useState(0);\r
  useEffect(() => {\r
    if (reduce) {\r
      const frame = requestAnimationFrame(() => setN(PROMPT.length));\r
      return () => cancelAnimationFrame(frame);\r
    }\r
    if (!seen) return;\r
    let i = 0;\r
    let id = 0;\r
    const step = () => {\r
      i = i > PROMPT.length + 40 ? 0 : i + 1;\r
      setN(Math.min(i, PROMPT.length));\r
      id = window.setTimeout(step, i <= PROMPT.length ? 42 : 60);\r
    };\r
    id = window.setTimeout(step, 300);\r
    return () => window.clearTimeout(id);\r
  }, [seen, reduce]);\r
  const done = n >= PROMPT.length;\r
  return (\r
    <div ref={ref} className="saas-template__typer">\r
      <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__typer-line">\r
        <span className="saas-template__typer-caret-wrap">\r
          {PROMPT.slice(0, n)}\r
          <span className="saas-template__caret" aria-hidden="true" />\r
        </span>\r
      </p>\r
      <ol className="saas-template__chips" data-on={done || undefined}>\r
        {['Shopify · order shipped', 'If tag is VIP', 'Twilio · send text'].map((c, i) => (\r
          <li key={c} className="saas-template__chip" style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--ss-i': i } as CSSProperties}>\r
            {c}\r
          </li>\r
        ))}\r
      </ol>\r
    </div>\r
  );\r
}\r
\r
function Approval() {\r
  const [state, setState] = useState<'wait' | 'yes' | 'no'>('wait');\r
  return (\r
    <div className="saas-template__approval" data-state={state}>\r
      <div className="saas-template__approval-top">\r
        <span className="saas-template__approval-title">Refund $640 to order #4790</span>\r
        <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__approval-state" role="status">\r
          {state === 'wait' ? 'Waiting on Maya' : state === 'yes' ? 'Approved · refund sent' : 'Declined · customer told'}\r
        </span>\r
      </div>\r
      {state === 'wait' ? (\r
        <div className="saas-template__approval-actions">\r
          <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} type="button" className="saas-template__mini" data-primary="" onClick={() => setState('yes')}>\r
            Approve\r
          </button>\r
          <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} type="button" className="saas-template__mini" onClick={() => setState('no')}>\r
            Decline\r
          </button>\r
        </div>\r
      ) : (\r
        <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} type="button" className="saas-template__mini" onClick={() => setState('wait')}>\r
          Reset demo\r
        </button>\r
      )}\r
    </div>\r
  );\r
}\r
\r
function Regions() {\r
  const [r, setR] = useState<'eu' | 'us'>('eu');\r
  const where = r === 'eu' ? { city: 'Frankfurt', at: '50.11° N, 8.68° E' } : { city: 'Virginia', at: '38.03° N, 78.48° W' };\r
  return (\r
    <div className="saas-template__regions">\r
      <div style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__seg" role="group" aria-label="Data region">\r
        {(['eu', 'us'] as const).map((k) => (\r
          <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} key={k} type="button" aria-pressed={r === k} data-on={r === k || undefined} onClick={() => setR(k)}>\r
            {k.toUpperCase()}\r
          </button>\r
        ))}\r
      </div>\r
      <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__region-read" key={r}>\r
        <span>{where.city}</span>\r
        <span>{where.at}</span>\r
      </p>\r
    </div>\r
  );\r
}\r
\r
/* ----------------------------------------------------------------- count */\r
\r
function Ticker({ start }: { start: number }) {\r
  const [v, setV] = useState(start);\r
  useEffect(() => {\r
    const id = window.setInterval(() => setV((x) => x + 3 + Math.floor(Math.random() * 14)), 700);\r
    return () => window.clearInterval(id);\r
  }, []);\r
  return <>{v.toLocaleString('en-US')}</>;\r
}\r
\r
/* =================================================================== page */\r
\r
export default function SaasTemplate({\r
  brand = 'Northwind',\r
  theme = 'dark', // 'dark' | 'light'\r
  decoration = 'default',\r
  accent = '#C8F25A',\r
  loadFonts = true,\r
  scrollContainer,\r
  className = '',\r
}: SaasTemplateProps) {\r
  const root = useRef<HTMLDivElement>(null);\r
  const progress = useRef<HTMLSpanElement>(null);\r
  const manifesto = useRef<HTMLParagraphElement>(null);\r
  const stepRefs = useRef<(HTMLLIElement | null)[]>([]);\r
  const finale = useRef<HTMLDivElement>(null);\r
  const readout = useRef<HTMLSpanElement>(null);\r
  const quotesBox = useRef<HTMLDivElement>(null);\r
  const reduce = useReducedMotion();\r
  const [ready, setReady] = useState(false);\r
  const [scrolled, setScrolled] = useState(false);\r
  const [menu, setMenu] = useState(false);\r
  const [signed, setSigned] = useState(false);\r
  const [step, setStep] = useState(0);\r
  const [yearly, setYearly] = useState(true);\r
  const [stop, setStop] = useState(2);\r
  const [quote, setQuote] = useState(0);\r
  const [paused, setPaused] = useState(false);\r
  const [open, setOpen] = useState(0);\r
  useReveal(root);\r
\r
  const words = useMemo(() => MANIFESTO.replace('{brand}', brand).split(' '), [brand]);\r
\r
  useEffect(() => {\r
    if (!loadFonts || document.getElementById('saas-template-fonts')) return;\r
    const link = document.createElement('link');\r
    link.id = 'saas-template-fonts';\r
    link.rel = 'stylesheet';\r
    link.href = 'https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500&family=Instrument+Serif:ital@0;1&display=swap';\r
    document.head.appendChild(link);\r
  }, [loadFonts]);\r
\r
  useEffect(() => {\r
    const id = requestAnimationFrame(() => setReady(true));\r
    return () => cancelAnimationFrame(id);\r
  }, []);\r
\r
  // Navbar state, the progress line and the manifesto, all from one scroll listener.\r
  useEffect(() => {\r
    const target = getTarget(scrollContainer);\r
    let frame = 0;\r
    const read = () => {\r
      frame = 0;\r
      const y = scrollY(target);\r
      setScrolled(y > 24);\r
      const max = scrollMax(target);\r
      if (progress.current) progress.current.style.transform = \`scaleX(\${max > 0 ? Math.min(1, y / max) : 0})\`;\r
      const m = manifesto.current;\r
      if (m) {\r
        const h = viewH(target);\r
        const r = m.getBoundingClientRect();\r
        const top = r.top - viewTop(target);\r
        const p = Math.min(1, Math.max(0, (h * 0.85 - top) / (r.height + h * 0.35)));\r
        const on = reduce ? words.length : Math.round(p * words.length);\r
        Array.from(m.children).forEach((w, i) => w.toggleAttribute('data-lit', i < on));\r
      }\r
    };\r
    const onScroll = () => {\r
      if (!frame) frame = requestAnimationFrame(read);\r
    };\r
    read();\r
    target.addEventListener('scroll', onScroll, { passive: true });\r
    window.addEventListener('resize', onScroll);\r
    return () => {\r
      target.removeEventListener('scroll', onScroll);\r
      window.removeEventListener('resize', onScroll);\r
      cancelAnimationFrame(frame);\r
    };\r
  }, [scrollContainer, reduce, words]);\r
\r
  // Which step of the pinned story is in the middle of the view.\r
  useEffect(() => {\r
    const els = stepRefs.current.filter(Boolean) as HTMLLIElement[];\r
    if (!els.length || !('IntersectionObserver' in window)) return;\r
    const io = new IntersectionObserver(\r
      (entries) =>\r
        entries.forEach((e) => {\r
          if (e.isIntersecting) setStep(Number((e.target as HTMLElement).dataset['step']));\r
        }),\r
      { root: scrollContainer?.current ?? null, rootMargin: '-45% 0px -45% 0px' },\r
    );\r
    els.forEach((el) => io.observe(el));\r
    return () => io.disconnect();\r
  }, [scrollContainer]);\r
\r
  // Quotes move on by themselves unless you point at them or ask for less motion.\r
  useEffect(() => {\r
    if (paused || reduce) return;\r
    const id = window.setTimeout(() => setQuote((q) => (q + 1) % QUOTES.length), 7000);\r
    return () => window.clearTimeout(id);\r
  }, [quote, paused, reduce]);\r
\r
  const sign = (e: FormEvent) => {\r
    e.preventDefault();\r
    setSigned(true);\r
  };\r
\r
  const aim = (e: PointerEvent<HTMLDivElement>) => {\r
    const el = finale.current;\r
    if (!el) return;\r
    const r = el.getBoundingClientRect();\r
    const x = Math.round(e.clientX - r.left);\r
    const y = Math.round(e.clientY - r.top);\r
    el.style.setProperty('--ss-x', \`\${x}px\`);\r
    el.style.setProperty('--ss-y', \`\${y}px\`);\r
    if (readout.current) readout.current.textContent = \`x \${String(x).padStart(4, '0')}  y \${String(y).padStart(3, '0')}\`;\r
  };\r
\r
  const runs = STOPS[stop]!;\r
  const fit = runs <= 1000 ? 0 : runs <= 50000 ? 1 : 2;\r
  const fmt = (n: number) => (n >= 1000000 ? \`\${n / 1000000}M\` : n >= 1000 ? \`\${n / 1000}k\` : String(n));\r
  // Starts at the year this was written and updates after mount, so server rendering (Next.js) never reads the clock.\r
  const [year, setYear] = useState(2026);\r
  useEffect(() => {\r
    const frame = requestAnimationFrame(() => setYear(new Date().getFullYear()));\r
    return () => cancelAnimationFrame(frame);\r
  }, []);\r
  const q = QUOTES[quote]!;\r
  const go = () => setMenu(false);\r
\r
  return (\r
    <div\r
      ref={root}\r
      className={\`saas-template \${className}\`}\r
      data-theme={theme}\r
      data-ready={ready || undefined}\r
      data-reduce={reduce || undefined}\r
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--cg-decoration': decoration === 'none' ? 'none' : undefined, '--ss-accent': \`var(--cg-accent, \${accent})\`, '--ss-on-accent': onAccent(accent) } as CSSProperties}\r
    >\r
      {/* ------------------------------------------------------------ navbar */}\r
      <header style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__nav" data-scrolled={scrolled || undefined} data-open={menu || undefined}>\r
        <div className="saas-template__nav-inner">\r
          <a style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="saas-template__brand" href="#top" onClick={go}>\r
            <Mark />\r
            {brand}\r
          </a>\r
          <nav className="saas-template__links" aria-label="Main">\r
            {LINKS.map((l, i) => (\r
              <a key={l.href} className="saas-template__link" href={l.href} onClick={go} style={{ '--ss-i': i } as CSSProperties}>\r
                <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__link-n">0{i + 1}</span>\r
                {l.label}\r
              </a>\r
            ))}\r
          </nav>\r
          <a className="saas-template__signin" href="#top">\r
            Sign in\r
          </a>\r
          <a className="saas-template__btn" data-size="sm" href="#pricing" onClick={go}>\r
            Start free\r
            <Arrow />\r
          </a>\r
          <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__burger" type="button" aria-expanded={menu} aria-label={menu ? 'Close menu' : 'Open menu'} onClick={() => setMenu((m) => !m)}>\r
            <span />\r
            <span />\r
          </button>\r
        </div>\r
        <span ref={progress} className="saas-template__progress" aria-hidden="true" />\r
      </header>\r
\r
      {/* -------------------------------------------------------------- hero */}\r
      <section id="top" className="saas-template__hero">\r
        <div className="saas-template__hero-grid">\r
          <a className="saas-template__news" href="#features">\r
            <span className="saas-template__live-dot" aria-hidden="true" />\r
            <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__news-tag">New</span>\r
            Flows 2.0: steps you write in plain English\r
            <Arrow />\r
          </a>\r
          <h1 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="saas-template__h1">\r
            {['The', 'quiet', 'engine'].map((w, i) => (\r
              <span key={w} className="saas-template__word" style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))', '--ss-i': i } as CSSProperties}>\r
                <span>{w}</span>\r
              </span>\r
            ))}\r
            <br />\r
            {['behind', 'busy', 'teams.'].map((w, i) => (\r
              <span key={w} className="saas-template__word" style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))', '--ss-i': i + 3 } as CSSProperties}>\r
                <span>{w === 'busy' ? <em>{w}</em> : w}</span>\r
              </span>\r
            ))}\r
          </h1>\r
          <div className="saas-template__hero-side">\r
            <p style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="saas-template__lede">\r
              {brand} connects the apps you already use and runs the repeat work between them, every order, ticket and sign-up, so your people can do the work that needs a person.\r
            </p>\r
            {signed ? (\r
              <p className="saas-template__signed" role="status">\r
                <span className="saas-template__live-dot" aria-hidden="true" />\r
                Check your inbox. Your workspace is ready.\r
              </p>\r
            ) : (\r
              <form className="saas-template__signup" onSubmit={sign}>\r
                <label className="saas-template__sr" htmlFor="saas-template-email">\r
                  Work email\r
                </label>\r
                <input style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} id="saas-template-email" className="saas-template__input" type="email" required placeholder="you@company.com" autoComplete="email" />\r
                <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__btn" type="submit">\r
                  Start free\r
                  <Arrow />\r
                </button>\r
              </form>\r
            )}\r
            <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__fine">Free for 5 flows · No card · Cancel any time</p>\r
          </div>\r
          <dl className="saas-template__facts">\r
            {HERO_FACTS.map((f) => (\r
              <div style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} key={f.k} className="saas-template__fact">\r
                <dt>{f.k}</dt>\r
                <dd>{f.v}</dd>\r
              </div>\r
            ))}\r
          </dl>\r
        </div>\r
        <div className="saas-template__canvas-wrap">\r
          <FlowCanvas brand={brand} reduce={reduce} />\r
        </div>\r
      </section>\r
\r
      {/* ------------------------------------------------------------- marks */}\r
      <section className="saas-template__marks" aria-label="Teams using it">\r
        <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__label">Running 12 million flows a day for</p>\r
        <ul className="saas-template__marks-row">\r
          {MARKS.map((m) => (\r
            <li style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} key={m.name} className="saas-template__brandmark" data-style={m.style}>\r
              {m.name}\r
            </li>\r
          ))}\r
        </ul>\r
      </section>\r
\r
      {/* --------------------------------------------------------- manifesto */}\r
      <section className="saas-template__manifesto" aria-label="Why it exists">\r
        <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__label">Why {brand}</span>\r
        <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} ref={manifesto} className="saas-template__manifesto-text">\r
          {words.map((w, i) => (\r
            <span key={i}>{w} </span>\r
          ))}\r
        </p>\r
      </section>\r
\r
      {/* -------------------------------------------------------- how it works */}\r
      <section id="how" className="saas-template__how">\r
        <div className="saas-template__section-head" data-reveal="">\r
          <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__label">How it works</span>\r
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="saas-template__h2">\r
            Three steps. <em>Then it runs itself.</em>\r
          </h2>\r
        </div>\r
        <div className="saas-template__how-grid">\r
          <div className="saas-template__pin" aria-hidden="true">\r
            <div className="saas-template__pin-frame">\r
              <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__pin-index">\r
                {STEPS[step]!.n} <span>/ 03</span>\r
              </span>\r
              {STEPS.map((s, i) => (\r
                <div key={s.n} className="saas-template__pin-layer" data-on={i === step || undefined}>\r
                  <StepVisual step={i} brand={brand} />\r
                </div>\r
              ))}\r
            </div>\r
          </div>\r
          <ol className="saas-template__steps">\r
            {STEPS.map((s, i) => (\r
              <li\r
                key={s.n}\r
                ref={(el) => {\r
                  stepRefs.current[i] = el;\r
                }}\r
                data-step={i}\r
                data-on={i === step || undefined}\r
                className="saas-template__step"\r
              >\r
                <div className="saas-template__step-vis" aria-hidden="true">\r
                  <StepVisual step={i} brand={brand} />\r
                </div>\r
                <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__step-n">{s.n}</span>\r
                <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="saas-template__h3">{s.title}</h3>\r
                <p className="saas-template__body">{s.text}</p>\r
              </li>\r
            ))}\r
          </ol>\r
        </div>\r
      </section>\r
\r
      {/* ---------------------------------------------------------- features */}\r
      <section id="features" className="saas-template__features">\r
        <div className="saas-template__section-head" data-reveal="">\r
          <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__label">Features</span>\r
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="saas-template__h2">\r
            Built for the <em>boring</em> parts.\r
          </h2>\r
          <p className="saas-template__body">The things that break at 2 a.m. are the things we spent the most time on.</p>\r
        </div>\r
        <div className="saas-template__spec">\r
          <article className="saas-template__cell" data-span="2" data-reveal="">\r
            <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__cell-n">01</span>\r
            <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="saas-template__h4">Write a step in plain English</h3>\r
            <p className="saas-template__cell-text">Type what should happen. {brand} turns it into steps you can check before they run.</p>\r
            <Typer reduce={reduce} />\r
          </article>\r
          <article className="saas-template__cell" data-reveal="">\r
            <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__cell-n">02</span>\r
            <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="saas-template__h4">Retries that explain themselves</h3>\r
            <ol style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__retries">\r
              <li data-r="fail">\r
                <span>Try 1</span>\r
                <span>Stripe timed out</span>\r
                <span>0.4s</span>\r
              </li>\r
              <li data-r="fail">\r
                <span>Try 2</span>\r
                <span>Waited, tried again</span>\r
                <span>2.0s</span>\r
              </li>\r
              <li data-r="ok">\r
                <span>Try 3</span>\r
                <span>Refund sent</span>\r
                <span>8.1s</span>\r
              </li>\r
            </ol>\r
          </article>\r
          <article className="saas-template__cell" data-reveal="">\r
            <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__cell-n">03</span>\r
            <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="saas-template__h4">Approvals for the big ones</h3>\r
            <Approval />\r
          </article>\r
          <article className="saas-template__cell" data-reveal="">\r
            <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__cell-n">04</span>\r
            <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="saas-template__h4">An audit log kept for a year</h3>\r
            <ol style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__audit">\r
              {AUDIT.map(([t, e, w]) => (\r
                <li key={t}>\r
                  <span>{t}</span>\r
                  <span>{e}</span>\r
                  <span>{w}</span>\r
                </li>\r
              ))}\r
            </ol>\r
          </article>\r
          <article className="saas-template__cell" data-reveal="">\r
            <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__cell-n">05</span>\r
            <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="saas-template__h4">Your region, your rules</h3>\r
            <p className="saas-template__cell-text">Pick where your data lives. It never leaves.</p>\r
            <Regions />\r
          </article>\r
        </div>\r
      </section>\r
\r
      {/* ------------------------------------------------------------- proof */}\r
      <section className="saas-template__proof" aria-label="In numbers">\r
        <div className="saas-template__proof-big" data-reveal="">\r
          <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__label">\r
            <span className="saas-template__live-dot" aria-hidden="true" /> Runs today, across every team\r
          </span>\r
          <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__counter">\r
            <Ticker start={12481302} />\r
          </p>\r
        </div>\r
        <dl className="saas-template__proof-row">\r
          {[\r
            ['99.99%', 'uptime over the last 12 months'],\r
            ['4,800', 'teams run their busywork here'],\r
            ['212ms', 'median time from trigger to done'],\r
          ].map(([v, k]) => (\r
            <div style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} key={k} className="saas-template__proof-cell" data-reveal="">\r
              <dd>{v}</dd>\r
              <dt>{k}</dt>\r
            </div>\r
          ))}\r
        </dl>\r
      </section>\r
\r
      {/* ----------------------------------------------------------- pricing */}\r
      <section id="pricing" className="saas-template__pricing">\r
        <div className="saas-template__section-head" data-reveal="">\r
          <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__label">Pricing</span>\r
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="saas-template__h2">\r
            Pay for runs, <em>not seats.</em>\r
          </h2>\r
        </div>\r
        <div style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="saas-template__price-controls" data-reveal="">\r
          <div className="saas-template__usage">\r
            <label style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__usage-label" htmlFor="saas-template-runs">\r
              Runs a month <output htmlFor="saas-template-runs">{fmt(runs)}</output>\r
            </label>\r
            <input\r
              id="saas-template-runs"\r
              className="saas-template__range"\r
              type="range"\r
              min={0}\r
              max={STOPS.length - 1}\r
              step={1}\r
              value={stop}\r
              aria-valuetext={\`\${runs.toLocaleString('en-US')} runs a month\`}\r
              style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--ss-p': \`\${(stop / (STOPS.length - 1)) * 100}%\` } as CSSProperties}\r
              onChange={(e) => setStop(Number(e.target.value))}\r
            />\r
            <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__ticks" aria-hidden="true">\r
              {STOPS.map((s) => (\r
                <span key={s}>{fmt(s)}</span>\r
              ))}\r
            </span>\r
          </div>\r
          <div style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__seg" data-wide="" role="group" aria-label="Billing period">\r
            <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} type="button" aria-pressed={!yearly} data-on={!yearly || undefined} onClick={() => setYearly(false)}>\r
              Monthly\r
            </button>\r
            <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} type="button" aria-pressed={yearly} data-on={yearly || undefined} onClick={() => setYearly(true)}>\r
              Yearly <span className="saas-template__save">−20%</span>\r
            </button>\r
          </div>\r
        </div>\r
        <div className="saas-template__plans">\r
          {PLANS.map((p, i) => {\r
            const price = yearly ? Math.round(p.month * 0.8) : p.month;\r
            return (\r
              <article key={p.name} className="saas-template__plan" data-fit={i === fit || undefined} data-reveal="">\r
                <div className="saas-template__plan-top">\r
                  <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="saas-template__plan-name">{p.name}</h3>\r
                  {i === fit && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__fit">Fits {fmt(runs)} runs</span>}\r
                </div>\r
                <p className="saas-template__plan-text">{p.text}</p>\r
                <p style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="saas-template__price">\r
                  <span style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="saas-template__price-clip">\r
                    <span style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="saas-template__price-num" key={\`\${p.name}-\${price}\`}>\r
                      \${price}\r
                    </span>\r
                  </span>\r
                  <span style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="saas-template__price-per">{price === 0 ? 'for good' : yearly ? 'a month, billed yearly' : 'a month'}</span>\r
                </p>\r
                <ul className="saas-template__plan-list">\r
                  {p.items.map((it) => (\r
                    <li key={it}>{it}</li>\r
                  ))}\r
                </ul>\r
                <a className="saas-template__btn" data-ghost={i !== fit || undefined} href="#top">\r
                  {p.month === 0 ? 'Start free' : \`Choose \${p.name}\`}\r
                  <Arrow />\r
                </a>\r
              </article>\r
            );\r
          })}\r
        </div>\r
      </section>\r
\r
      {/* ------------------------------------------------------------ quotes */}\r
      <section id="customers" className="saas-template__quotes">\r
        <div\r
          ref={quotesBox}\r
          className="saas-template__quotes-grid"\r
          onPointerEnter={() => setPaused(true)}\r
          onPointerLeave={() => setPaused(false)}\r
          onFocus={() => setPaused(true)}\r
          onBlur={(e) => {\r
            if (!quotesBox.current?.contains(e.relatedTarget as Node)) setPaused(false);\r
          }}\r
        >\r
          <div className="saas-template__who" role="tablist" aria-label="Customers">\r
            <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__label">Customers</span>\r
            {QUOTES.map((x, i) => (\r
              <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                key={x.name}\r
                type="button"\r
                role="tab"\r
                id={\`saas-template-tab-\${i}\`}\r
                aria-selected={i === quote}\r
                aria-controls="saas-template-quote"\r
                className="saas-template__who-btn"\r
                data-on={i === quote || undefined}\r
                onClick={() => setQuote(i)}\r
              >\r
                <span className="saas-template__who-name">{x.name}</span>\r
                <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__who-role">\r
                  {x.role}, {x.org}\r
                </span>\r
                <span className="saas-template__who-bar" data-run={(i === quote && !paused && !reduce) || undefined} key={\`\${quote}-\${paused}\`} />\r
              </button>\r
            ))}\r
          </div>\r
          <figure className="saas-template__quote" id="saas-template-quote" role="tabpanel" aria-labelledby={\`saas-template-tab-\${quote}\`} key={quote}>\r
            <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__quote-metric">{q.metric}</span>\r
            <blockquote style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__quote-text">“{q.text}”</blockquote>\r
            <figcaption className="saas-template__quote-by">\r
              <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__avatar" aria-hidden="true">\r
                {q.name\r
                  .split(' ')\r
                  .map((w) => w[0])\r
                  .join('')}\r
              </span>\r
              {q.name} · {q.org}\r
            </figcaption>\r
          </figure>\r
        </div>\r
      </section>\r
\r
      {/* --------------------------------------------------------------- faq */}\r
      <section id="faq" className="saas-template__faq">\r
        <div className="saas-template__faq-head" data-reveal="">\r
          <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__label">FAQ</span>\r
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="saas-template__h2">\r
            Questions, <em>answered.</em>\r
          </h2>\r
          <a className="saas-template__text-link" href="#top">\r
            Still curious? Talk to a person <Arrow />\r
          </a>\r
        </div>\r
        <ul className="saas-template__faq-list">\r
          {FAQ.map((f, i) => (\r
            <li key={f.q} className="saas-template__faq-item" data-open={open === i || undefined}>\r
              <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="saas-template__faq-h">\r
                <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} type="button" id={\`saas-template-q-\${i}\`} aria-expanded={open === i} aria-controls={\`saas-template-a-\${i}\`} onClick={() => setOpen(open === i ? -1 : i)}>\r
                  <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__faq-n">{String(i + 1).padStart(2, '0')}</span>\r
                  {f.q}\r
                  <span className="saas-template__plus" aria-hidden="true" />\r
                </button>\r
              </h3>\r
              <div className="saas-template__faq-a" id={\`saas-template-a-\${i}\`} role="region" aria-labelledby={\`saas-template-q-\${i}\`}>\r
                <div>\r
                  <p>{f.a}</p>\r
                </div>\r
              </div>\r
            </li>\r
          ))}\r
        </ul>\r
      </section>\r
\r
      {/* ------------------------------------------------------------ finale */}\r
      <section className="saas-template__finale-wrap">\r
        <div ref={finale} className="saas-template__finale" onPointerMove={aim} data-reveal="">\r
          <span className="saas-template__corner" data-c="tl" aria-hidden="true" />\r
          <span className="saas-template__corner" data-c="tr" aria-hidden="true" />\r
          <span className="saas-template__corner" data-c="bl" aria-hidden="true" />\r
          <span className="saas-template__corner" data-c="br" aria-hidden="true" />\r
          <span className="saas-template__crosshair" aria-hidden="true" />\r
          <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} ref={readout} className="saas-template__readout" aria-hidden="true">\r
            x 0000 y 000\r
          </span>\r
          <svg className="saas-template__finale-line" viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true">\r
            <path pathLength={1} d="M0 160 C180 160 220 60 380 60 S600 150 760 120 S920 40 1000 40" />\r
          </svg>\r
          <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__label">Ready when you are</span>\r
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="saas-template__finale-title">\r
            Hand {brand} <em>the busywork.</em>\r
          </h2>\r
          <p className="saas-template__body">Your first flow takes about ten minutes. Free for small teams, for good.</p>\r
          <div className="saas-template__finale-actions">\r
            <a className="saas-template__btn" data-size="lg" href="#top">\r
              Start free\r
              <Arrow />\r
            </a>\r
            <a className="saas-template__btn" data-ghost="" data-size="lg" href="#faq">\r
              Talk to sales\r
            </a>\r
          </div>\r
        </div>\r
      </section>\r
\r
      {/* ------------------------------------------------------------ footer */}\r
      <footer className="saas-template__footer">\r
        <div className="saas-template__footer-grid">\r
          <div className="saas-template__footer-about">\r
            <span style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="saas-template__brand">\r
              <Mark />\r
              {brand}\r
            </span>\r
            <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__fine">Automation for teams who would rather be doing something else.</p>\r
            <a style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__status" href="#top">\r
              <span className="saas-template__live-dot" aria-hidden="true" />\r
              All systems normal\r
            </a>\r
          </div>\r
          {FOOTER.map((c) => (\r
            <div key={c.title} className="saas-template__footer-col">\r
              <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="saas-template__label">{c.title}</h3>\r
              {c.links.map((l) => (\r
                <a key={l} className="saas-template__footer-link" href="#top">\r
                  {l}\r
                </a>\r
              ))}\r
            </div>\r
          ))}\r
        </div>\r
        <div style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__footer-bottom">\r
          <span>\r
            © {year} {brand}, Inc.\r
          </span>\r
          <span>Privacy · Terms · Security</span>\r
          <a className="saas-template__footer-link" href="#top">\r
            Back to top ↑\r
          </a>\r
        </div>\r
        <p style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="saas-template__wordmark" aria-hidden="true">\r
          {brand}\r
        </p>\r
      </footer>\r
    </div>\r
  );\r
}\r
`;export{e as default};