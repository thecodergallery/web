var e=`import { useEffect, useMemo, useRef, useState } from 'react';
import './SaasTemplate.css';

/**
 * SaasTemplate — a whole landing page for a software product, with sections
 * made only for it. Editorial serif headlines on a hairline grid:
 * a navbar with a scroll progress line, a hero with a live flow canvas where
 * runs travel between steps and land in a run log, typeset customer marks,
 * a manifesto that lights up word by word as you scroll, a pinned
 * three-step story, a spec-sheet feature grid with small working demos,
 * a live run counter, usage-based pricing with a runs slider, editorial
 * quotes that advance on their own, an FAQ, a call to action with a
 * crosshair cursor readout, and a footer with a giant wordmark.
 * Change the words right here to fit your product. Dark or light theme, one
 * accent colour. Zero dependencies. Loads Instrument Serif, Geist and Geist
 * Mono from Google Fonts unless you pass loadFonts={false}.
 */

/* ------------------------------------------------------------------ words */

const LINKS = [
  { label: 'Product', href: '#how' },
  { label: 'Features', href: '#features' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Customers', href: '#customers' },
];

const HERO_FACTS = [
  { k: 'Average setup', v: '11 min' },
  { k: 'Apps that plug in', v: '200+' },
  { k: 'Security', v: 'SOC 2 Type II' },
];

const MARKS = [
  { name: 'Lumen', style: 'serif' },
  { name: 'PARCEL', style: 'mono' },
  { name: 'quartz', style: 'heavy' },
  { name: 'Ember°', style: 'light' },
  { name: 'Kestrel/', style: 'slash' },
  { name: 'Tandem', style: 'box' },
];

const MANIFESTO =
  'Every team has a list of tasks nobody chose. Copy this, paste that, check the stock, tell the customer, tell the team. {brand} takes the whole list, runs it every single time, and only taps you on the shoulder when something needs a person.';

const STEPS = [
  {
    n: '01',
    title: 'Connect what you use',
    text: 'Sign in to your apps once. Shops, inboxes, chat, sheets and CRMs plug in with two clicks, and stay connected.',
  },
  {
    n: '02',
    title: 'Describe the work',
    text: 'Drag steps into place or write them in plain English. When this happens, check that, then do the rest.',
  },
  {
    n: '03',
    title: 'Watch it pay off',
    text: 'Every run is logged. See the hours each flow gives back, which steps fail, and what to fix first.',
  },
];

const APPS = ['Sh', 'St', 'Gm', 'Sl', 'No', 'Hu', 'Zd', 'Ai', 'Xe', 'Li', 'Gh', 'Fi'];

const AUDIT = [
  ['09:41:07', 'flow.published', 'maya'],
  ['09:41:22', 'run.ok', '#4821'],
  ['09:42:03', 'run.retry', '#4822'],
  ['09:42:11', 'run.ok', '#4822'],
  ['09:44:50', 'key.rotated', 'jonas'],
  ['09:45:02', 'run.ok', '#4823'],
];

const PROMPT = 'When a VIP order ships, text them the tracking link';

const PLANS = [
  {
    name: 'Starter',
    month: 0,
    runs: 1000,
    text: 'For trying it on your own.',
    items: ['5 flows', '1,000 runs a month', 'Community help'],
  },
  {
    name: 'Team',
    month: 39,
    runs: 50000,
    text: 'For teams that run on it daily.',
    items: ['Unlimited flows', '50,000 runs a month', 'Approvals and roles', 'Chat support'],
  },
  {
    name: 'Scale',
    month: 129,
    runs: 1000000,
    text: 'For companies with many teams.',
    items: ['Everything in Team', '1M runs a month', 'Single sign-on', 'A named engineer'],
  },
];

const STOPS = [1000, 10000, 50000, 250000, 1000000];

const QUOTES = [
  {
    text: 'We replaced four tools and two spreadsheets with one flow. Support got a full day back every week.',
    name: 'Priya Nair',
    role: 'Head of Ops',
    org: 'Parcel',
    metric: '1 day a week back',
  },
  {
    text: 'It is the first automation tool the whole team actually likes. Setup took one afternoon, not one quarter.',
    name: 'Jonas Berg',
    role: 'CTO',
    org: 'Kestrel',
    metric: 'Live in 4 hours',
  },
  {
    text: 'The audit log sold our finance team. The hours we save are the bonus nobody expected.',
    name: 'Maya Chen',
    role: 'COO',
    org: 'Quartz',
    metric: '1,900 hours a year',
  },
];

const FAQ = [
  {
    q: 'Is there a free plan?',
    a: 'Yes. Starter is free for good, with five flows and a thousand runs a month. No card needed.',
  },
  {
    q: 'Do I need to know how to code?',
    a: 'No. Flows are built by dragging steps or writing a sentence. Developers can add code steps when they want to.',
  },
  {
    q: 'What counts as a run?',
    a: 'One trip through a flow, start to finish, however many steps it has. Retries are free.',
  },
  {
    q: 'Can I cancel at any time?',
    a: 'Yes. Plans run month to month, and yearly plans are refunded for the months you do not use.',
  },
  { q: 'Where is my data stored?', a: 'You choose the EU or the US when you sign up, and your data stays there.' },
];

const FOOTER = [
  { title: 'Product', links: ['Features', 'Pricing', 'Integrations', 'Changelog'] },
  { title: 'Company', links: ['About', 'Careers', 'Blog', 'Press'] },
  { title: 'Help', links: ['Docs', 'Guides', 'Status', 'Contact'] },
];

/* ---------------------------------------------------------- flow canvas data */

const NODES = [
  { id: 'in', label: 'New order', app: 'Shopify', wide: [110, 220], tall: [200, 60] },
  { id: 'stock', label: 'Check stock', app: 'Inventory', wide: [345, 220], tall: [200, 190] },
  { id: 'ai', label: 'Draft a reply', app: 'AI step', wide: [600, 88], tall: [72, 340] },
  { id: 'mail', label: 'Email customer', app: 'Gmail', wide: [600, 220], tall: [200, 340] },
  { id: 'ops', label: 'Post to #ops', app: 'Slack', wide: [600, 352], tall: [328, 340] },
  { id: 'done', label: 'Logged', app: 'Audit', wide: [850, 220], tall: [200, 490] },
];

const EDGES = [
  ['in', 'stock'],
  ['stock', 'ai'],
  ['stock', 'mail'],
  ['stock', 'ops'],
  ['ai', 'done'],
  ['mail', 'done'],
  ['ops', 'done'],
];

const BRANCHES = [
  { via: 'ai', outcome: 'Reply drafted' },
  { via: 'mail', outcome: 'Customer emailed' },
  { via: 'ops', outcome: 'Ops told' },
];

const VIEW = { wide: [960, 440], tall: [400, 550] };

/* ------------------------------------------------------------------ helpers */

const getTarget = (sc) => sc?.current ?? window;
const viewH = (t) => (!(t instanceof HTMLElement) ? t.innerHeight : t.clientHeight);
const viewTop = (t) => (!(t instanceof HTMLElement) ? 0 : t.getBoundingClientRect().top);
const scrollY = (t) => (!(t instanceof HTMLElement) ? t.scrollY : t.scrollTop);
const scrollMax = (t) =>
  !(t instanceof HTMLElement) ? document.documentElement.scrollHeight - t.innerHeight : t.scrollHeight - t.clientHeight;

function onAccent(hex) {
  const m = /^#?([\\da-f]{3}|[\\da-f]{6})$/i.exec(hex.trim());
  if (!m) return '#0b0b0a';
  const h = m[1].length === 3 ? m[1].replace(/./g, '$&$&') : m[1];
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(h.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.32 ? '#0b0b0a' : '#ffffff';
}

function curve(a, b, tall) {
  if (tall) {
    const my = (a[1] + b[1]) / 2;
    return \`M\${a[0]} \${a[1]} C\${a[0]} \${my} \${b[0]} \${my} \${b[0]} \${b[1]}\`;
  }
  const mx = (a[0] + b[0]) / 2;
  return \`M\${a[0]} \${a[1]} C\${mx} \${a[1]} \${mx} \${b[1]} \${b[0]} \${b[1]}\`;
}

function useReducedMotion() {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const read = () => setReduce(mq.matches);
    read();
    mq.addEventListener('change', read);
    return () => mq.removeEventListener('change', read);
  }, []);
  return reduce;
}

function useInView(ref, threshold = 0.3) {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) {
      const frame = requestAnimationFrame(() => setSeen(true));
      return () => cancelAnimationFrame(frame);
    }
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, threshold]);
  return seen;
}

function useReveal(root) {
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const items = Array.from(el.querySelectorAll('[data-reveal]'));
    if (!('IntersectionObserver' in window)) {
      items.forEach((i) => i.setAttribute('data-shown', ''));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.setAttribute('data-shown', '');
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 },
    );
    items.forEach((i) => io.observe(i));
    return () => io.disconnect();
  }, [root]);
}

function Mark() {
  return (
    <svg className="saas-template__mark" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="5" cy="6" r="3" />
      <rect x="15" y="15" width="6" height="6" rx="1" />
      <path d="M8 6h4a3 3 0 0 1 3 3v6" fill="none" strokeWidth="1.6" />
    </svg>
  );
}

function Arrow() {
  return (
    <svg className="saas-template__arrow-icon" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" fill="none" strokeWidth="1.5" />
    </svg>
  );
}

/* --------------------------------------------------------------- flow canvas */

function FlowCanvas({ brand, reduce }) {
  const wrap = useRef(null);
  const stage = useRef(null);
  const packet = useRef(null);
  const paths = useRef([]);
  const [tall, setTall] = useState(false);
  const [lit, setLit] = useState([]);
  const [route, setRoute] = useState(1);
  const [runs, setRuns] = useState(48210);
  const [log, setLog] = useState(() =>
    [4820, 4819, 4818].map((o, i) => ({
      id: (0x8f2a - i * 37).toString(16),
      order: o,
      outcome: BRANCHES[i].outcome,
      ms: [212, 188, 264][i],
    })),
  );
  const visible = useInView(wrap, 0.2);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    // The wide layout needs about 640px for its four columns of nodes.
    const ro = new ResizeObserver(([e]) => setTall(e.contentRect.width < 640));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const pos = (id) => {
    const n = NODES.find((x) => x.id === id);
    return tall ? n.tall : n.wide;
  };
  const [vw, vh] = tall ? VIEW.tall : VIEW.wide;

  useEffect(() => {
    if (!visible) return;
    let frame = 0;
    let timer = 0;
    let order = 4821;
    let alive = true;
    const runOnce = (branch) => {
      const b = BRANCHES[branch];
      setRoute(branch);
      const hops = [
        ['in', 'stock'],
        ['stock', b.via],
        [b.via, 'done'],
      ];
      const els = hops.map(([a, z]) => paths.current[EDGES.findIndex(([p, q]) => p === a && q === z)]);
      const lens = els.map((p) => (p ? p.getTotalLength() : 0));
      const total = lens.reduce((s, l) => s + l, 0) || 1;
      const dur = reduce ? 0 : 2200;
      setLit(['in']);
      const finish = () => {
        setLit(['in', 'stock', b.via, 'done']);
        const ms = 140 + Math.floor(Math.random() * 240);
        const id = Math.floor(Math.random() * 0xffff)
          .toString(16)
          .padStart(4, '0');
        setLog((l) => [{ id, order, outcome: b.outcome, ms }, ...l].slice(0, 6));
        setRuns((r) => r + 1 + Math.floor(Math.random() * 6));
        order += 1;
        timer = window.setTimeout(
          () => alive && runOnce((branch + 1 + Math.floor(Math.random() * 2)) % 3),
          reduce ? 2600 : 900,
        );
      };
      if (!dur) {
        finish();
        return;
      }
      let start = -1;
      const tick = (t) => {
        if (!alive) return;
        if (start < 0) start = t;
        const p = Math.min(1, (t - start) / dur);
        const eased = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
        let d = eased * total;
        let i = 0;
        while (i < lens.length - 1 && d > lens[i]) {
          d -= lens[i];
          i++;
        }
        const el = els[i];
        if (el && packet.current) {
          const pt = el.getPointAtLength(Math.min(d, lens[i]));
          packet.current.setAttribute('cx', String(pt.x));
          packet.current.setAttribute('cy', String(pt.y));
        }
        const reached = ['in', ...hops.slice(0, i).map((h) => h[1])];
        if (d >= lens[i] - 1) reached.push(hops[i][1]);
        setLit((prev) => (prev.length === reached.length ? prev : reached));
        if (p < 1) frame = requestAnimationFrame(tick);
        else finish();
      };
      frame = requestAnimationFrame(tick);
    };
    timer = window.setTimeout(() => runOnce(1), 400);
    return () => {
      alive = false;
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, [visible, reduce, tall]);

  const via = BRANCHES[route].via;
  const onRoute = (a, z) =>
    (a === 'in' && z === 'stock') || (a === 'stock' && z === via) || (a === via && z === 'done');

  return (
    <div
      ref={wrap}
      className="saas-template__canvas"
      data-tall={tall || undefined}
      role="img"
      aria-label="A live flow: a new order is checked for stock, then a reply is drafted, the customer is emailed or the ops team is told, and every run is logged."
    >
      <span className="saas-template__corner" data-c="tl" aria-hidden="true" />
      <span className="saas-template__corner" data-c="tr" aria-hidden="true" />
      <span className="saas-template__corner" data-c="bl" aria-hidden="true" />
      <span className="saas-template__corner" data-c="br" aria-hidden="true" />
      <div
        style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
        className="saas-template__canvas-bar"
        aria-hidden="true"
      >
        <span className="saas-template__canvas-path">
          {brand.toLowerCase()} / flows / <b>order-follow-up</b>
        </span>
        <span className="saas-template__canvas-tabs">
          <span data-on="">Canvas</span>
          <span>Runs</span>
          <span>Settings</span>
        </span>
        <span className="saas-template__live">
          <span className="saas-template__live-dot" />
          Live · {runs.toLocaleString('en-US')} runs today
        </span>
      </div>
      <div className="saas-template__canvas-body" aria-hidden="true">
        <div ref={stage} className="saas-template__stage" style={{ aspectRatio: \`\${vw} / \${vh}\` }}>
          <svg className="saas-template__wires" viewBox={\`0 0 \${vw} \${vh}\`} preserveAspectRatio="none">
            {EDGES.map(([a, z], i) => (
              <path
                key={\`\${a}-\${z}-\${tall}\`}
                ref={(el) => {
                  paths.current[i] = el;
                }}
                d={curve(pos(a), pos(z), tall)}
                className="saas-template__wire"
                data-on={onRoute(a, z) || undefined}
              />
            ))}
            {!reduce && (
              <circle
                ref={packet}
                className="saas-template__packet"
                r={tall ? 6 : 5}
                cx={pos('in')[0]}
                cy={pos('in')[1]}
              />
            )}
          </svg>
          {NODES.map((n) => {
            const [x, y] = tall ? n.tall : n.wide;
            return (
              <div
                key={n.id}
                className="saas-template__node"
                data-lit={lit.includes(n.id) || undefined}
                data-kind={n.id}
                style={{ left: \`\${(x / vw) * 100}%\`, top: \`\${(y / vh) * 100}%\` }}
              >
                <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__node-app">
                  {n.app}
                </span>
                <span className="saas-template__node-label">{n.label}</span>
              </div>
            );
          })}
        </div>
        <ol style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__log">
          <li className="saas-template__log-head">
            <span>Run</span>
            <span>Result</span>
            <span>Time</span>
          </li>
          {log.map((r) => (
            <li key={r.id + r.order} className="saas-template__log-row">
              <span>#{r.order}</span>
              <span>{r.outcome}</span>
              <span>{r.ms}ms</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/* ----------------------------------------------------------- step visuals */

function StepVisual({ step, brand }) {
  if (step === 0)
    return (
      <div className="saas-template__vis saas-template__vis-apps">
        <span className="saas-template__hub">
          <Mark />
          {brand}
        </span>
        <ul className="saas-template__apps">
          {APPS.map((a, i) => (
            <li
              key={a}
              className="saas-template__app"
              style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--ss-i': i }}
            >
              {a}
            </li>
          ))}
        </ul>
      </div>
    );
  if (step === 1)
    return (
      <div className="saas-template__vis saas-template__vis-build">
        {[
          ['When', 'An order is paid', 'Shopify'],
          ['If', 'Total is over $500', 'Rule'],
          ['Then', 'Ask Maya to approve', 'Approval'],
          ['Then', 'Email the customer', 'Gmail'],
        ].map(([k, t, a], i) => (
          <div key={t} className="saas-template__block" style={{ '--ss-i': i }}>
            <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__block-k">
              {k}
            </span>
            <span className="saas-template__block-t">{t}</span>
            <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__block-a">
              {a}
            </span>
          </div>
        ))}
        <span className="saas-template__cursor" />
      </div>
    );
  return (
    <div className="saas-template__vis saas-template__vis-chart">
      <div className="saas-template__chart-head">
        <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__chart-num">
          1,284
        </span>
        <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__chart-cap">
          hours given back this quarter
        </span>
      </div>
      <svg className="saas-template__chart" viewBox="0 0 300 120" preserveAspectRatio="none">
        <path className="saas-template__chart-grid" d="M0 30H300M0 60H300M0 90H300" />
        <path
          className="saas-template__chart-line"
          pathLength={1}
          d="M0 108 C30 104 46 96 70 92 S112 70 140 72 S186 50 210 40 S262 22 300 10"
        />
      </svg>
      <ul className="saas-template__chart-rows">
        {[
          ['Order follow-up', 62],
          ['Refund approvals', 41],
          ['Lead routing', 28],
        ].map(([n, v], i) => (
          <li key={n} style={{ '--ss-v': \`\${v}%\`, '--ss-i': i }}>
            <span>{n}</span>
            <span className="saas-template__chart-bar" />
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ----------------------------------------------------------- feature demos */

function Typer({ reduce }) {
  const ref = useRef(null);
  const seen = useInView(ref, 0.4);
  const [n, setN] = useState(0);
  useEffect(() => {
    if (reduce) {
      const frame = requestAnimationFrame(() => setN(PROMPT.length));
      return () => cancelAnimationFrame(frame);
    }
    if (!seen) return;
    let i = 0;
    let id = 0;
    const step = () => {
      i = i > PROMPT.length + 40 ? 0 : i + 1;
      setN(Math.min(i, PROMPT.length));
      id = window.setTimeout(step, i <= PROMPT.length ? 42 : 60);
    };
    id = window.setTimeout(step, 300);
    return () => window.clearTimeout(id);
  }, [seen, reduce]);
  const done = n >= PROMPT.length;
  return (
    <div ref={ref} className="saas-template__typer">
      <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__typer-line">
        <span className="saas-template__typer-caret-wrap">
          {PROMPT.slice(0, n)}
          <span className="saas-template__caret" aria-hidden="true" />
        </span>
      </p>
      <ol className="saas-template__chips" data-on={done || undefined}>
        {['Shopify · order shipped', 'If tag is VIP', 'Twilio · send text'].map((c, i) => (
          <li
            key={c}
            className="saas-template__chip"
            style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--ss-i': i }}
          >
            {c}
          </li>
        ))}
      </ol>
    </div>
  );
}

function Approval() {
  const [state, setState] = useState('wait');
  return (
    <div className="saas-template__approval" data-state={state}>
      <div className="saas-template__approval-top">
        <span className="saas-template__approval-title">Refund $640 to order #4790</span>
        <span
          style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
          className="saas-template__approval-state"
          role="status"
        >
          {state === 'wait'
            ? 'Waiting on Maya'
            : state === 'yes'
              ? 'Approved · refund sent'
              : 'Declined · customer told'}
        </span>
      </div>
      {state === 'wait' ? (
        <div className="saas-template__approval-actions">
          <button
            style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
            type="button"
            className="saas-template__mini"
            data-primary=""
            onClick={() => setState('yes')}
          >
            Approve
          </button>
          <button
            style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
            type="button"
            className="saas-template__mini"
            onClick={() => setState('no')}
          >
            Decline
          </button>
        </div>
      ) : (
        <button
          style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
          type="button"
          className="saas-template__mini"
          onClick={() => setState('wait')}
        >
          Reset demo
        </button>
      )}
    </div>
  );
}

function Regions() {
  const [r, setR] = useState('eu');
  const where =
    r === 'eu' ? { city: 'Frankfurt', at: '50.11° N, 8.68° E' } : { city: 'Virginia', at: '38.03° N, 78.48° W' };
  return (
    <div className="saas-template__regions">
      <div
        style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
        className="saas-template__seg"
        role="group"
        aria-label="Data region"
      >
        {['eu', 'us'].map((k) => (
          <button
            style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
            key={k}
            type="button"
            aria-pressed={r === k}
            data-on={r === k || undefined}
            onClick={() => setR(k)}
          >
            {k.toUpperCase()}
          </button>
        ))}
      </div>
      <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__region-read" key={r}>
        <span>{where.city}</span>
        <span>{where.at}</span>
      </p>
    </div>
  );
}

/* ----------------------------------------------------------------- count */

function Ticker({ start }) {
  const [v, setV] = useState(start);
  useEffect(() => {
    const id = window.setInterval(() => setV((x) => x + 3 + Math.floor(Math.random() * 14)), 700);
    return () => window.clearInterval(id);
  }, []);
  return <>{v.toLocaleString('en-US')}</>;
}

/* =================================================================== page */

/** Reads the typed fields of a form: the field name (or its label) and its value. Choices made with buttons are added by the page. */
function readForm(form) {
  const values = {};
  for (const el of Array.from(form?.elements ?? [])) {
    if (!(el instanceof HTMLInputElement || el instanceof HTMLSelectElement || el instanceof HTMLTextAreaElement))
      continue;
    // Sliders and unnamed lists hold the page's own numbers and keys. The page adds the readable value itself.
    if (el.type === 'range' || (el instanceof HTMLSelectElement && !el.name)) continue;
    if (el.type === 'radio' || (el instanceof HTMLInputElement && el.type === 'checkbox' && !el.checked)) continue;
    const key =
      el.name ||
      (el.type === 'email'
        ? 'email'
        : (el.labels?.[0]?.querySelector('span')?.textContent ?? el.labels?.[0]?.textContent ?? el.id).trim());
    if (key) values[key] = el.value;
  }
  return values;
}

/**
 * While the phone menu is open Tab stays in it and on its button, Escape closes it and goes back to the button,
 * and the page behind it does not scroll.
 */
function useMenuTrap(root, open, close) {
  const end = useRef(close);
  useEffect(() => {
    end.current = close;
  });
  useEffect(() => {
    if (!open) return;
    const button = root.current?.querySelector('[data-menu-button]');
    const panel = document.getElementById(button?.getAttribute('aria-controls') ?? '');
    if (!button || !panel || !button.getClientRects().length) return;
    const page = document.documentElement;
    const before = page.style.overflow;
    page.style.overflow = 'hidden';
    const key = (e) => {
      if (e.key === 'Escape') {
        end.current();
        button.focus();
      }
      if (e.key !== 'Tab') return;
      const stops = [button, ...panel.querySelectorAll('a[href], button:not(:disabled), input')].filter(
        (el) => el.getClientRects().length,
      );
      const at = stops.indexOf(document.activeElement);
      e.preventDefault();
      stops[(at + (e.shiftKey ? -1 : 1) + stops.length) % stops.length]?.focus();
    };
    // A link closes the menu, so focus goes on to the section it leads to.
    const follow = (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const target = document.getElementById(link.getAttribute('href').slice(1));
      window.setTimeout(() => {
        const at = document.activeElement;
        if (at && at !== document.body && !panel.contains(at)) return;
        if (target && !target.matches('a, button, input, [tabindex]')) {
          target.tabIndex = -1;
          target.style.outline = 'none';
        }
        (target ?? button).focus({ preventScroll: true });
      }, 80);
    };
    const resize = () => !button.getClientRects().length && end.current();
    window.addEventListener('keydown', key);
    window.addEventListener('resize', resize);
    panel.addEventListener('click', follow);
    return () => {
      page.style.overflow = before;
      window.removeEventListener('keydown', key);
      window.removeEventListener('resize', resize);
      panel.removeEventListener('click', follow);
    };
  }, [open, root]);
}

/** Arrow keys, Home and End move between the tabs of a tab list. */
function tabKeys(e) {
  const tabs = Array.from(e.currentTarget.querySelectorAll('[role="tab"]'));
  const at = tabs.indexOf(document.activeElement);
  const steps = {
    ArrowRight: at + 1,
    ArrowDown: at + 1,
    ArrowLeft: at - 1,
    ArrowUp: at - 1,
    Home: 0,
    End: tabs.length - 1,
  };
  const to = steps[e.key];
  if (at < 0 || to === undefined) return;
  e.preventDefault();
  const next = tabs[(to + tabs.length) % tabs.length];
  next?.focus();
  next?.click();
}

/** Stops and restarts the motion. Hidden when the visitor asks for less motion. */
function PauseButton({ held, onToggle, style = {} }) {
  return (
    <button
      type="button"
      data-cg-pause=""
      aria-label={held ? 'Play animation' : 'Pause animation'}
      style={style}
      onClick={onToggle}
    >
      <svg viewBox="0 0 12 12" aria-hidden="true">
        <path d={held ? 'M3 1l8 5-8 5z' : 'M2 1h3v10H2zM7 1h3v10H7z'} />
      </svg>
    </button>
  );
}

/** @param {Record<string, any>} props */
export default function SaasTemplate({
  brand = 'Northwind',
  theme = 'dark', // 'dark' | 'light'
  decoration = 'default',
  accent = '#C8F25A',
  loadFonts = true,
  scrollContainer,
  onSubmit,
  className = '',
}) {
  const [held, setHeld] = useState(false);
  const root = useRef(null);
  // Forms go to onSubmit. Without it the page says that nothing was sent instead of pretending.
  const [notice, setNotice] = useState('');
  const sending = useRef(false);
  const deliver = async (name, form, chosen, done) => {
    if (sending.current) return;
    const place = form?.parentElement;
    const values = { ...readForm(form), ...chosen };
    setNotice('');
    if (onSubmit) {
      sending.current = true;
      try {
        await onSubmit(name, values);
      } catch {
        setNotice('That did not go through. Please try again.');
        return;
      } finally {
        sending.current = false;
      }
    } else setNotice('Demo form: nothing was sent. Connect it with the onSubmit prop.');
    done();
    // The form is often replaced by its answer. Move focus there, so keyboard users keep their place.
    window.setTimeout(() => {
      const answer = place?.querySelector('[role="status"]');
      if (!answer) return;
      const box = answer.getBoundingClientRect();
      if (box.top < 60 || box.bottom > window.innerHeight)
        answer.scrollIntoView({ block: 'center', behavior: 'instant' });
      if (document.activeElement && document.activeElement !== document.body) return;
      answer.tabIndex = -1;
      answer.style.outline = 'none';
      answer.focus({ preventScroll: true });
    }, 80);
  };

  const progress = useRef(null);
  const manifesto = useRef(null);
  const stepRefs = useRef([]);
  const finale = useRef(null);
  const readout = useRef(null);
  const quotesBox = useRef(null);
  const reduce = useReducedMotion();
  const [ready, setReady] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  useMenuTrap(root, menu, () => setMenu(false));
  const [signed, setSigned] = useState(false);
  const [step, setStep] = useState(0);
  const [yearly, setYearly] = useState(true);
  const [stop, setStop] = useState(2);
  const [quote, setQuote] = useState(0);
  const [paused, setPaused] = useState(false);
  const [open, setOpen] = useState(0);
  useReveal(root);

  const words = useMemo(() => MANIFESTO.replace('{brand}', brand).split(' '), [brand]);

  useEffect(() => {
    if (!loadFonts || document.getElementById('saas-template-fonts')) return;
    const link = document.createElement('link');
    link.id = 'saas-template-fonts';
    link.rel = 'stylesheet';
    link.href =
      'https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500&family=Instrument+Serif:ital@0;1&display=swap';
    document.head.appendChild(link);
  }, [loadFonts]);

  useEffect(() => {
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, []);

  // Navbar state, the progress line and the manifesto, all from one scroll listener.
  useEffect(() => {
    const target = getTarget(scrollContainer);
    let frame = 0;
    const read = () => {
      frame = 0;
      const y = scrollY(target);
      setScrolled(y > 24);
      const max = scrollMax(target);
      if (progress.current) progress.current.style.transform = \`scaleX(\${max > 0 ? Math.min(1, y / max) : 0})\`;
      const m = manifesto.current;
      if (m) {
        const h = viewH(target);
        const r = m.getBoundingClientRect();
        const top = r.top - viewTop(target);
        const p = Math.min(1, Math.max(0, (h * 0.85 - top) / (r.height + h * 0.35)));
        const on = reduce ? words.length : Math.round(p * words.length);
        Array.from(m.children).forEach((w, i) => w.toggleAttribute('data-lit', i < on));
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    read();
    target.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      target.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
    };
  }, [scrollContainer, reduce, words]);

  // Which step of the pinned story is in the middle of the view.
  useEffect(() => {
    const els = stepRefs.current.filter(Boolean);
    if (!els.length || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setStep(Number(e.target.dataset['step']));
        }),
      { root: scrollContainer?.current ?? null, rootMargin: '-45% 0px -45% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [scrollContainer]);

  // Quotes move on by themselves unless you point at them or ask for less motion.
  useEffect(() => {
    if (paused || held || reduce) return;
    const id = window.setTimeout(() => setQuote((q) => (q + 1) % QUOTES.length), 7000);
    return () => window.clearTimeout(id);
  }, [quote, paused, held, reduce]);

  const sign = (e) => {
    e.preventDefault();
    void deliver('signup', e.currentTarget, {}, () => setSigned(true));
  };

  const aim = (e) => {
    const el = finale.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = Math.round(e.clientX - r.left);
    const y = Math.round(e.clientY - r.top);
    el.style.setProperty('--ss-x', \`\${x}px\`);
    el.style.setProperty('--ss-y', \`\${y}px\`);
    if (readout.current)
      readout.current.textContent = \`x \${String(x).padStart(4, '0')}  y \${String(y).padStart(3, '0')}\`;
  };

  const runs = STOPS[stop];
  const fit = runs <= 1000 ? 0 : runs <= 50000 ? 1 : 2;
  const fmt = (n) => (n >= 1000000 ? \`\${n / 1000000}M\` : n >= 1000 ? \`\${n / 1000}k\` : String(n));
  // Starts at the year this was written and updates after mount, so server rendering (Next.js) never reads the clock.
  const [year, setYear] = useState(2026);
  useEffect(() => {
    const frame = requestAnimationFrame(() => setYear(new Date().getFullYear()));
    return () => cancelAnimationFrame(frame);
  }, []);
  const q = QUOTES[quote];
  const go = () => setMenu(false);

  return (
    <div
      ref={root}
      className={\`saas-template \${className}\`}
      data-theme={theme}
      data-ready={ready || undefined}
      data-reduce={reduce || undefined}
      style={{
        fontFamily: 'var(--cg-font-body, revert-layer)',
        '--cg-decoration': decoration === 'none' ? 'none' : undefined,
        '--ss-accent': \`var(--cg-accent, \${accent})\`,
        '--ss-on-accent': \`var(--cg-on-accent, \${onAccent(accent)})\`,
      }}
    >
      {/* ------------------------------------------------------------ navbar */}
      <header
        style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
        className="saas-template__nav"
        data-scrolled={scrolled || undefined}
        data-open={menu || undefined}
      >
        <div className="saas-template__nav-inner">
          <a
            style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
            className="saas-template__brand"
            href="#top"
            onClick={go}
          >
            <Mark />
            {brand}
          </a>
          <nav id="saas-template-menu" className="saas-template__links" aria-label="Main">
            {LINKS.map((l, i) => (
              <a key={l.href} className="saas-template__link" href={l.href} onClick={go} style={{ '--ss-i': i }}>
                <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__link-n">
                  0{i + 1}
                </span>
                {l.label}
              </a>
            ))}
          </nav>
          <a className="saas-template__signin" href="#top">
            Sign in
          </a>
          <a className="saas-template__btn" data-size="sm" href="#pricing" onClick={go}>
            Start free
            <Arrow />
          </a>
          <button
            style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
            className="saas-template__burger"
            type="button"
            data-menu-button=""
            aria-expanded={menu}
            aria-controls="saas-template-menu"
            aria-label={menu ? 'Close menu' : 'Open menu'}
            onClick={() => setMenu((m) => !m)}
          >
            <span />
            <span />
          </button>
        </div>
        <span ref={progress} className="saas-template__progress" aria-hidden="true" />
      </header>

      {/* -------------------------------------------------------------- hero */}
      <section id="top" className="saas-template__hero">
        <div className="saas-template__hero-grid">
          <a className="saas-template__news" href="#features">
            <span className="saas-template__live-dot" aria-hidden="true" />
            <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__news-tag">
              New
            </span>
            Flows 2.0: steps you write in plain English
            <Arrow />
          </a>
          <h1
            style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
            className="saas-template__h1"
          >
            {['The', 'quiet', 'engine'].map((w, i) => (
              <span
                key={w}
                className="saas-template__word"
                style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))', '--ss-i': i }}
              >
                <span>{w}</span>
              </span>
            ))}
            <br />
            {['behind', 'busy', 'teams.'].map((w, i) => (
              <span
                key={w}
                className="saas-template__word"
                style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))', '--ss-i': i + 3 }}
              >
                <span>{w === 'busy' ? <em>{w}</em> : w}</span>
              </span>
            ))}
          </h1>
          <div className="saas-template__hero-side">
            <p
              style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
              className="saas-template__lede"
            >
              {brand} connects the apps you already use and runs the repeat work between them, every order, ticket and
              sign-up, so your people can do the work that needs a person.
            </p>
            {signed ? (
              <p className="saas-template__signed" role="status">
                <span className="saas-template__live-dot" aria-hidden="true" />
                Check your inbox. Your workspace is ready.
              </p>
            ) : (
              <form className="saas-template__signup" onSubmit={sign}>
                <label className="saas-template__sr" htmlFor="saas-template-email">
                  Work email
                </label>
                <input
                  style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                  id="saas-template-email"
                  className="saas-template__input"
                  type="email"
                  required
                  placeholder="you@company.com"
                  autoComplete="email"
                />
                <button
                  style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                  className="saas-template__btn"
                  type="submit"
                >
                  Start free
                  <Arrow />
                </button>
              </form>
            )}
            <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__fine">
              Free for 5 flows · No card · Cancel any time
            </p>
          </div>
          <dl className="saas-template__facts">
            {HERO_FACTS.map((f) => (
              <div
                style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                key={f.k}
                className="saas-template__fact"
              >
                <dt>{f.k}</dt>
                <dd>{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="saas-template__canvas-wrap">
          <FlowCanvas brand={brand} reduce={reduce} />
        </div>
      </section>

      {/* ------------------------------------------------------------- marks */}
      <section className="saas-template__marks" aria-label="Teams using it">
        <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__label">
          Running 12 million flows a day for
        </p>
        <ul className="saas-template__marks-row">
          {MARKS.map((m) => (
            <li
              style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
              key={m.name}
              className="saas-template__brandmark"
              data-style={m.style}
            >
              {m.name}
            </li>
          ))}
        </ul>
      </section>

      {/* --------------------------------------------------------- manifesto */}
      <section className="saas-template__manifesto" aria-label="Why it exists">
        <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__label">
          Why {brand}
        </span>
        <p
          style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
          ref={manifesto}
          className="saas-template__manifesto-text"
        >
          {words.map((w, i) => (
            <span key={i}>{w} </span>
          ))}
        </p>
      </section>

      {/* -------------------------------------------------------- how it works */}
      <section id="how" className="saas-template__how">
        <div className="saas-template__section-head" data-reveal="">
          <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__label">
            How it works
          </span>
          <h2
            style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
            className="saas-template__h2"
          >
            Three steps. <em>Then it runs itself.</em>
          </h2>
        </div>
        <div className="saas-template__how-grid">
          <div className="saas-template__pin" aria-hidden="true">
            <div className="saas-template__pin-frame">
              <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__pin-index">
                {STEPS[step].n} <span>/ 03</span>
              </span>
              {STEPS.map((s, i) => (
                <div key={s.n} className="saas-template__pin-layer" data-on={i === step || undefined}>
                  <StepVisual step={i} brand={brand} />
                </div>
              ))}
            </div>
          </div>
          <ol className="saas-template__steps">
            {STEPS.map((s, i) => (
              <li
                key={s.n}
                ref={(el) => {
                  stepRefs.current[i] = el;
                }}
                data-step={i}
                data-on={i === step || undefined}
                className="saas-template__step"
              >
                <div className="saas-template__step-vis" aria-hidden="true">
                  <StepVisual step={i} brand={brand} />
                </div>
                <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__step-n">
                  {s.n}
                </span>
                <h3
                  style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
                  className="saas-template__h3"
                >
                  {s.title}
                </h3>
                <p className="saas-template__body">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------------------------------------------------------- features */}
      <section id="features" className="saas-template__features">
        <div className="saas-template__section-head" data-reveal="">
          <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__label">
            Features
          </span>
          <h2
            style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
            className="saas-template__h2"
          >
            Built for the <em>boring</em> parts.
          </h2>
          <p className="saas-template__body">
            The things that break at 2 a.m. are the things we spent the most time on.
          </p>
        </div>
        <div className="saas-template__spec">
          <article className="saas-template__cell" data-span="2" data-reveal="">
            <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__cell-n">
              01
            </span>
            <h3
              style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
              className="saas-template__h4"
            >
              Write a step in plain English
            </h3>
            <p className="saas-template__cell-text">
              Type what should happen. {brand} turns it into steps you can check before they run.
            </p>
            <Typer reduce={reduce} />
          </article>
          <article className="saas-template__cell" data-reveal="">
            <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__cell-n">
              02
            </span>
            <h3
              style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
              className="saas-template__h4"
            >
              Retries that explain themselves
            </h3>
            <ol style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__retries">
              <li data-r="fail">
                <span>Try 1</span>
                <span>Stripe timed out</span>
                <span>0.4s</span>
              </li>
              <li data-r="fail">
                <span>Try 2</span>
                <span>Waited, tried again</span>
                <span>2.0s</span>
              </li>
              <li data-r="ok">
                <span>Try 3</span>
                <span>Refund sent</span>
                <span>8.1s</span>
              </li>
            </ol>
          </article>
          <article className="saas-template__cell" data-reveal="">
            <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__cell-n">
              03
            </span>
            <h3
              style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
              className="saas-template__h4"
            >
              Approvals for the big ones
            </h3>
            <Approval />
          </article>
          <article className="saas-template__cell" data-reveal="">
            <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__cell-n">
              04
            </span>
            <h3
              style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
              className="saas-template__h4"
            >
              An audit log kept for a year
            </h3>
            <ol style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__audit">
              {AUDIT.map(([t, e, w]) => (
                <li key={t}>
                  <span>{t}</span>
                  <span>{e}</span>
                  <span>{w}</span>
                </li>
              ))}
            </ol>
          </article>
          <article className="saas-template__cell" data-reveal="">
            <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__cell-n">
              05
            </span>
            <h3
              style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
              className="saas-template__h4"
            >
              Your region, your rules
            </h3>
            <p className="saas-template__cell-text">Pick where your data lives. It never leaves.</p>
            <Regions />
          </article>
        </div>
      </section>

      {/* ------------------------------------------------------------- proof */}
      <section className="saas-template__proof" aria-label="In numbers">
        <div className="saas-template__proof-big" data-reveal="">
          <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__label">
            <span className="saas-template__live-dot" aria-hidden="true" /> Runs today, across every team
          </span>
          <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__counter">
            <Ticker start={12481302} />
          </p>
        </div>
        <dl className="saas-template__proof-row">
          {[
            ['99.99%', 'uptime over the last 12 months'],
            ['4,800', 'teams run their busywork here'],
            ['212ms', 'median time from trigger to done'],
          ].map(([v, k]) => (
            <div
              style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
              key={k}
              className="saas-template__proof-cell"
              data-reveal=""
            >
              <dd>{v}</dd>
              <dt>{k}</dt>
            </div>
          ))}
        </dl>
      </section>

      {/* ----------------------------------------------------------- pricing */}
      <section id="pricing" className="saas-template__pricing">
        <div className="saas-template__section-head" data-reveal="">
          <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__label">
            Pricing
          </span>
          <h2
            style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
            className="saas-template__h2"
          >
            Pay for runs, <em>not seats.</em>
          </h2>
        </div>
        <div
          style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
          className="saas-template__price-controls"
          data-reveal=""
        >
          <div className="saas-template__usage">
            <label
              style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
              className="saas-template__usage-label"
              htmlFor="saas-template-runs"
            >
              Runs a month <output htmlFor="saas-template-runs">{fmt(runs)}</output>
            </label>
            <input
              id="saas-template-runs"
              className="saas-template__range"
              type="range"
              min={0}
              max={STOPS.length - 1}
              step={1}
              value={stop}
              aria-valuetext={\`\${runs.toLocaleString('en-US')} runs a month\`}
              style={{
                fontFamily: 'var(--cg-font-body, revert-layer)',
                '--ss-p': \`\${(stop / (STOPS.length - 1)) * 100}%\`,
              }}
              onChange={(e) => setStop(Number(e.target.value))}
            />
            <span
              style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
              className="saas-template__ticks"
              aria-hidden="true"
            >
              {STOPS.map((s) => (
                <span key={s}>{fmt(s)}</span>
              ))}
            </span>
          </div>
          <div
            style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
            className="saas-template__seg"
            data-wide=""
            role="group"
            aria-label="Billing period"
          >
            <button
              style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
              type="button"
              aria-pressed={!yearly}
              data-on={!yearly || undefined}
              onClick={() => setYearly(false)}
            >
              Monthly
            </button>
            <button
              style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
              type="button"
              aria-pressed={yearly}
              data-on={yearly || undefined}
              onClick={() => setYearly(true)}
            >
              Yearly <span className="saas-template__save">−20%</span>
            </button>
          </div>
        </div>
        <div className="saas-template__plans">
          {PLANS.map((p, i) => {
            const price = yearly ? Math.round(p.month * 0.8) : p.month;
            return (
              <article key={p.name} className="saas-template__plan" data-fit={i === fit || undefined} data-reveal="">
                <div className="saas-template__plan-top">
                  <h3
                    style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
                    className="saas-template__plan-name"
                  >
                    {p.name}
                  </h3>
                  {i === fit && (
                    <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__fit">
                      Fits {fmt(runs)} runs
                    </span>
                  )}
                </div>
                <p className="saas-template__plan-text">{p.text}</p>
                <p
                  style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
                  className="saas-template__price"
                >
                  <span
                    style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
                    className="saas-template__price-clip"
                  >
                    <span
                      style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
                      className="saas-template__price-num"
                      key={\`\${p.name}-\${price}\`}
                    >
                      \${price}
                    </span>
                  </span>
                  <span
                    style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
                    className="saas-template__price-per"
                  >
                    {price === 0 ? 'for good' : yearly ? 'a month, billed yearly' : 'a month'}
                  </span>
                </p>
                <ul className="saas-template__plan-list">
                  {p.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
                <a className="saas-template__btn" data-ghost={i !== fit || undefined} href="#top">
                  {p.month === 0 ? 'Start free' : \`Choose \${p.name}\`}
                  <Arrow />
                </a>
              </article>
            );
          })}
        </div>
      </section>

      {/* ------------------------------------------------------------ quotes */}
      <section id="customers" className="saas-template__quotes">
        <div
          ref={quotesBox}
          className="saas-template__quotes-grid"
          onPointerEnter={() => setPaused(true)}
          onPointerLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={(e) => {
            if (!quotesBox.current?.contains(e.relatedTarget)) setPaused(false);
          }}
        >
          <div className="saas-template__who" role="tablist" aria-label="Customers" onKeyDown={tabKeys}>
            <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__label">
              Customers
            </span>
            {QUOTES.map((x, i) => (
              <button
                style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                key={x.name}
                type="button"
                role="tab"
                id={\`saas-template-tab-\${i}\`}
                aria-selected={i === quote}
                tabIndex={i === quote ? 0 : -1}
                aria-controls="saas-template-quote"
                className="saas-template__who-btn"
                data-on={i === quote || undefined}
                onClick={() => setQuote(i)}
              >
                <span className="saas-template__who-name">{x.name}</span>
                <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__who-role">
                  {x.role}, {x.org}
                </span>
                <span
                  className="saas-template__who-bar"
                  data-run={(i === quote && !paused && !reduce) || undefined}
                  key={\`\${quote}-\${paused}\`}
                />
              </button>
            ))}
            <PauseButton held={held} onToggle={() => setHeld((h) => !h)} style={{ marginTop: 12 }} />
          </div>
          <figure
            className="saas-template__quote"
            id="saas-template-quote"
            role="tabpanel"
            aria-labelledby={\`saas-template-tab-\${quote}\`}
            key={quote}
          >
            <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__quote-metric">
              {q.metric}
            </span>
            <blockquote
              style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
              className="saas-template__quote-text"
            >
              “{q.text}”
            </blockquote>
            <figcaption className="saas-template__quote-by">
              <span
                style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                className="saas-template__avatar"
                aria-hidden="true"
              >
                {q.name
                  .split(' ')
                  .map((w) => w[0])
                  .join('')}
              </span>
              {q.name} · {q.org}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* --------------------------------------------------------------- faq */}
      <section id="faq" className="saas-template__faq">
        <div className="saas-template__faq-head" data-reveal="">
          <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__label">
            FAQ
          </span>
          <h2
            style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
            className="saas-template__h2"
          >
            Questions, <em>answered.</em>
          </h2>
          <a className="saas-template__text-link" href="#top">
            Still curious? Talk to a person <Arrow />
          </a>
        </div>
        <ul className="saas-template__faq-list">
          {FAQ.map((f, i) => (
            <li key={f.q} className="saas-template__faq-item" data-open={open === i || undefined}>
              <h3
                style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
                className="saas-template__faq-h"
              >
                <button
                  style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                  type="button"
                  id={\`saas-template-q-\${i}\`}
                  aria-expanded={open === i}
                  aria-controls={\`saas-template-a-\${i}\`}
                  onClick={() => setOpen(open === i ? -1 : i)}
                >
                  <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__faq-n">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {f.q}
                  <span className="saas-template__plus" aria-hidden="true" />
                </button>
              </h3>
              <div
                className="saas-template__faq-a"
                id={\`saas-template-a-\${i}\`}
                role="region"
                aria-labelledby={\`saas-template-q-\${i}\`}
              >
                <div>
                  <p>{f.a}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* ------------------------------------------------------------ finale */}
      <section className="saas-template__finale-wrap">
        <div ref={finale} className="saas-template__finale" onPointerMove={aim} data-reveal="">
          <span className="saas-template__corner" data-c="tl" aria-hidden="true" />
          <span className="saas-template__corner" data-c="tr" aria-hidden="true" />
          <span className="saas-template__corner" data-c="bl" aria-hidden="true" />
          <span className="saas-template__corner" data-c="br" aria-hidden="true" />
          <span className="saas-template__crosshair" aria-hidden="true" />
          <span
            style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
            ref={readout}
            className="saas-template__readout"
            aria-hidden="true"
          >
            x 0000 y 000
          </span>
          <svg
            className="saas-template__finale-line"
            viewBox="0 0 1000 200"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path pathLength={1} d="M0 160 C180 160 220 60 380 60 S600 150 760 120 S920 40 1000 40" />
          </svg>
          <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__label">
            Ready when you are
          </span>
          <h2
            style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
            className="saas-template__finale-title"
          >
            Hand {brand} <em>the busywork.</em>
          </h2>
          <p className="saas-template__body">
            Your first flow takes about ten minutes. Free for small teams, for good.
          </p>
          <div className="saas-template__finale-actions">
            <a className="saas-template__btn" data-size="lg" href="#top">
              Start free
              <Arrow />
            </a>
            <a className="saas-template__btn" data-ghost="" data-size="lg" href="#faq">
              Talk to sales
            </a>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ footer */}
      <footer className="saas-template__footer">
        <div className="saas-template__footer-grid">
          <div className="saas-template__footer-about">
            <span
              style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
              className="saas-template__brand"
            >
              <Mark />
              {brand}
            </span>
            <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__fine">
              Automation for teams who would rather be doing something else.
            </p>
            <a
              style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
              className="saas-template__status"
              href="#top"
            >
              <span className="saas-template__live-dot" aria-hidden="true" />
              All systems normal
            </a>
          </div>
          {FOOTER.map((c) => (
            <div key={c.title} className="saas-template__footer-col">
              <h3
                style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
                className="saas-template__label"
              >
                {c.title}
              </h3>
              {c.links.map((l) => (
                <a key={l} className="saas-template__footer-link" href="#top">
                  {l}
                </a>
              ))}
            </div>
          ))}
        </div>
        <div style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="saas-template__footer-bottom">
          <span>
            © {year} {brand}, Inc.
          </span>
          <span>Privacy · Terms · Security</span>
          <a className="saas-template__footer-link" href="#top">
            Back to top ↑
          </a>
        </div>
        <p
          style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
          className="saas-template__wordmark"
          aria-hidden="true"
        >
          {brand}
        </p>
      </footer>
      <div
        role="status"
        style={{
          position: 'fixed',
          insetInline: 16,
          bottom: 16,
          zIndex: 90,
          display: 'flex',
          justifyContent: 'center',
          pointerEvents: 'none',
        }}
      >
        {notice && (
          <p
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              margin: 0,
              padding: '10px 10px 10px 16px',
              borderRadius: 10,
              background: '#16161a',
              color: '#fff',
              font: '500 14px/1.4 system-ui, sans-serif',
              pointerEvents: 'auto',
            }}
          >
            {notice}
            <button
              type="button"
              onClick={() => setNotice('')}
              style={{
                flex: 'none',
                minHeight: 32,
                padding: '0 12px',
                border: 0,
                borderRadius: 6,
                background: '#fff',
                color: '#16161a',
                font: 'inherit',
                cursor: 'pointer',
              }}
            >
              Close
            </button>
          </p>
        )}
      </div>
    </div>
  );
}
`;export{e as default};