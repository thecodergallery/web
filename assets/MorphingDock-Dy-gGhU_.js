var e=`import { useState, useId, useEffect, useRef, type ReactNode } from 'react';

// Keys, drums, latches and the other moving parts.
const mech = \`/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='morphing-dock'] {
  --m-a: var(--cg-accent, var(--m-accent-prop, #ff5a1f));
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='morphing-dock'][data-theme='light'] {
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
/* Drop: falls onto its stop with a short bounce. */
[data-mech] [data-m~='drop'] {
  animation: m-drop 0.34s var(--m-snap);
}
@keyframes m-drop {
  from {
    translate: 0 -16px;
  }
}
/* Gauge: progress shown as separate ticks. */
[data-mech] [data-m~='gauge'] {
  min-height: 8px;
  border-radius: 2px;
  -webkit-mask: repeating-linear-gradient(90deg, #000 0 5px, transparent 5px 8px);
  mask: repeating-linear-gradient(90deg, #000 0 5px, transparent 5px 8px);
}
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}\`;

export interface DockTool {
  label: string;
  icon: ReactNode;
  panel: ReactNode;
  width?: number;
}
export interface MorphingDockProps {
  items?: DockTool[];
  accent?: string;
  duration?: number;
  closeOutside?: boolean;
  theme?: 'light' | 'dark';
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}
const paths = [
  'M4 6h3m4 0h9M4 12h3m4 0h9M4 18h3m4 0h9',
  'M4 5h16v11l-4 4H4z M8 9h8M8 13h5M16 20v-4h4',
  'M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0',
  'M3 12v1m4-6v10m5-14v18m5-14v10m4-5v1',
  'M5 10a7 7 0 0 1 14 0v4l2 3H3l2-3zM10 20q2 2 4 0',
  'M7 10l5 5 5-5',
];
function glyph(i: number) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[i]} />
    </svg>
  );
}
export default function MorphingDock({
  items = undefined,
  accent = '#FF5A1F',
  duration = 360,
  closeOutside = true,
  theme = 'dark',
  id: anchor,
  className = '',
}: MorphingDockProps) {
  const light = theme === 'light';
  const [index, select] = useState(items ? -1 : 0),
    [note, write] = useState('Try the new color palette.'),
    [done, check] = useState([true, false, false]),
    [tint, paint] = useState('');
  const id = useId(),
    root = useRef<HTMLDivElement>(null),
    content = useRef<HTMLDivElement>(null),
    last = useRef<HTMLButtonElement | null>(null);
  const [height, resize] = useState(0);
  const color = tint || accent;

  const [seconds, tick] = useState(1500),
    [running, run] = useState(false),
    [unread, mark] = useState(true);
  useEffect(() => {
    if (!running || seconds === 0) return;
    const timer = setTimeout(() => tick(seconds - 1), 1000);
    return () => clearTimeout(timer);
  }, [seconds, running]);
  const tools = items ?? [
    {
      label: 'Focus',
      icon: glyph(3),
      width: 370,
      panel: (
        <div
          style={{ position: 'relative', height: 206, display: 'flex', flexDirection: 'column', justifyContent: 'end' }}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 360 270"
            preserveAspectRatio="xMidYMid slice"
            style={{
              position: 'absolute',
              inset: '-80px -20px -22px',
              width: 'calc(100% + 40px)',
              height: 'calc(100% + 102px)',
              zIndex: -1,
              background: '#213749',
            }}
          >
            <path fill="#ab9280" d="M0 0H360L150 172Z" />
            {Array.from({ length: 13 }, (_, i) => (
              <path
                key={i}
                fill={['#132232', '#385972', '#7195ac', '#243f57'][i % 4]}
                d={'M-10 ' + (i * 13 - 112) + ' Q170 ' + (210 + i * 5) + ' 370 ' + (i * 14 - 150) + ' V-140H-10Z'}
                transform={'translate(0 ' + (-i * 22 + 186) + ')'}
              />
            ))}
            {Array.from({ length: 10 }, (_, i) => (
              <path
                key={i}
                fill={['#101923', '#263d52', '#48647b', '#162532'][i % 4]}
                d={'M360 ' + (30 + i * 20) + ' Q' + (160 + i * 22) + ' 160 ' + (90 + i * 19) + ' 280 H360Z'}
              />
            ))}
            <path d="M0 0H360V270H0Z" fill="#030a1455" />
          </svg>
          <strong style={{ fontSize: 32, letterSpacing: '-.04em', fontVariantNumeric: 'tabular-nums' }}>
            {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, '0')}
          </strong>
          <span style={{ fontSize: 13 }}>
            {seconds === 0 ? 'Session complete' : running ? 'In focus' : 'Focus session'}
          </span>
          <progress data-m="gauge"
            aria-label="Time elapsed"
            max={1500}
            value={1500 - seconds}
            style={{ width: '100%', height: 6, accentColor: 'white', margin: '14px 0' }}
          />
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-evenly' }}>
            <button data-m="key"
              type="button"
              className="grid place-items-center bg-transparent hover:bg-white/15 text-inherit cursor-pointer border-0 rounded-full size-[min(46px,15vw)] p-0"
              aria-label="Reset timer"
              onClick={() => {
                run(false);
                tick(1500);
              }}
            >
              ↺
            </button>
            <button data-m="key"
              type="button"
              className="grid place-items-center bg-transparent hover:bg-white/15 text-inherit cursor-pointer border-0 rounded-full size-[min(46px,15vw)] p-0"
              style={{ background: 'white', color: '#111' }}
              aria-label={running && seconds ? 'Pause timer' : 'Start timer'}
              onClick={() => {
                if (!seconds) tick(1500);
                run(!seconds || !running);
              }}
            >
              {running && seconds ? 'Ⅱ' : '▶'}
            </button>
            <button data-m="key"
              type="button"
              className="grid place-items-center bg-transparent hover:bg-white/15 text-inherit cursor-pointer border-0 rounded-full size-[min(46px,15vw)] p-0"
              aria-label="Skip one minute"
              onClick={() => tick(Math.max(0, seconds - 60))}
            >
              −1
            </button>
          </div>
        </div>
      ),
    },

    {
      label: 'Today',
      icon: glyph(0),
      width: 308,
      panel: (
        <div style={{ display: 'grid', gap: 12 }}>
          {['Review sketches', 'Refine typography', 'Share prototype'].map((task, i) => (
            <label
              key={task}
              style={{
                display: 'flex',
                gap: 10,
                alignItems: 'center',
                cursor: 'pointer',
                textDecoration: done[i] ? 'line-through' : 'none',
                opacity: done[i] ? 0.6 : 1,
              }}
            >
              <input
                type="checkbox"
                checked={done[i]}
                style={{ accentColor: color, width: 17, height: 17 }}
                onChange={() => check(done.map((v, j) => (j === i ? !v : v)))}
              />
              {task}
            </label>
          ))}
        </div>
      ),
    },
    {
      label: 'Reminders',
      width: 320,
      icon: glyph(4),
      panel: (
        <div>
          <p>{done.filter((v) => !v).length} tasks remaining today</p>
          <button
            type="button"
            onClick={() => select(1)}
            style={{
              cursor: 'pointer',
              padding: '8px 12px',
              borderRadius: 10,
              border: 0,
              color: 'white',
              background: color,
            }}
          >
            View tasks
          </button>
        </div>
      ),
    },
    {
      label: 'Quick note',
      icon: glyph(1),
      width: 384,
      panel: (
        <textarea
          aria-label="Quick note"
          className="box-border w-full h-[110px] resize-none bg-[#161719] text-white p-3 rounded-[16px] border border-white/10"
          style={light ? { color: '#161719', background: '#fff', borderColor: '#d4d7dc' } : undefined}
          value={note}
          onChange={(e) => write(e.target.value)}
        />
      ),
    },
    {
      label: 'Accent',
      icon: glyph(2),
      width: 274,
      panel: (
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          {[accent, '#ffa678', '#ff98c5', '#b5a2ff', '#77dcff'].map((c, i) => (
            <button
              type="button"
              key={i}
              aria-label={'Use ' + c}
              aria-pressed={color === c}
              onClick={() => paint(i ? c : '')}
              style={{
                width: 32,
                height: 32,
                background: c,
                color: light ? '#222' : 'white',
                borderRadius: '50%',
                cursor: 'pointer',
                border: light ? '2px solid white' : '2px solid #202124',
                boxShadow: color === c ? '0 0 0 2px currentColor' : 'none',
              }}
            />
          ))}
        </div>
      ),
    },
  ];
  const active = tools[index];
  useEffect(() => {
    const el = content.current;
    if (!el || !active) {
      resize(0);
      return;
    }
    const measure = () => resize(el.offsetHeight + 10);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [index, !!active]);
  useEffect(() => {
    if (index < 0) return;
    function outside(e: PointerEvent) {
      if (closeOutside && !root.current?.contains(e.target as Node)) select(-1);
    }
    function key(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        select(-1);
        last.current?.focus();
      }
    }
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', key);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', key);
    };
  }, [index, closeOutside]);
  function close() {
    select(-1);
    last.current?.focus();
  }
  return (
    <div data-m="pane" id={anchor} data-mech="morphing-dock" data-theme={theme}
      ref={root}
      className={
        'box-border max-w-full bg-[color:var(--cg-card,#1d1d1f)] text-[color:var(--cg-card-fg,var(--cg-fg,#fafafa))] [font-family:var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif)] border border-[color:var(--cg-border,rgb(255_255_255_/_0.15))] rounded-[16px] shadow-none text-[15px] leading-normal text-left motion-safe:transition-[width] motion-safe:ease-[cubic-bezier(0.3,1.5,0.5,1)] motion-reduce:!transition-none ' +
        className
      }
      style={{ ['--m-accent-prop' as string]: accent, 
        ...(light
          ? ({ background: 'var(--cg-card, #fff)', color: 'var(--cg-card-fg, var(--cg-fg, #1c2026))', borderColor: 'var(--cg-border, #d9dce1)', colorScheme: 'light' } as const)
          : {}),
        width: active?.width ?? (active ? 320 : tools.length * 56 + 10),
        transitionDuration: duration + 'ms',
      }}
    >
      <div data-m="drop"
        id={id}
        role="region"
        aria-label={active?.label}
        aria-hidden={!active}
        className="overflow-auto max-h-[55vh] motion-safe:transition-[height] motion-safe:ease-[cubic-bezier(0.3,1.5,0.5,1)] motion-reduce:!transition-none"
        style={{ height: active ? height : 0, transitionDuration: duration + 'ms' }}
      >
        {active && (
          <div
            key={index}
            ref={content}
            style={{
              padding: '20px 20px 22px',
              position: 'relative',
              isolation: 'isolate',
              overflow: 'hidden',
              borderRadius: 24,
              margin: 5,
              background: !items && index === 0 ? (light ? '#f4f5f7' : '#111113') : light ? 'var(--cg-bg, #f4f5f7)' : 'var(--cg-bg, #111113)',
              color: !items && index === 0 ? '#fff' : 'inherit',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <strong style={{ fontSize: 18 }}>{active.label}</strong>
              <button data-m="key"
                type="button"
                className="border-0 rounded-full bg-white/10 text-white text-xl cursor-pointer size-[30px] p-0"
                style={{ color: 'inherit', background: light && (items || index !== 0) ? '#e3e6eb' : '#ffffff15' }}
                onClick={close}
                aria-label="Close panel"
              >
                ×
              </button>
            </div>
            {active.panel}
          </div>
        )}
      </div>
      <div
        className="flex flex-wrap gap-[clamp(2px,2vw,10px)] justify-center p-2"
        style={{ paddingTop: active ? 2 : 8 }}
      >
        {tools.map((item, i) => (
          <button data-m="key"
            key={i}
            type="button"
            aria-label={item.label}
            title={item.label}
            aria-controls={id}
            aria-expanded={i === index}
            className="grid place-items-center bg-transparent hover:bg-white/15 text-inherit cursor-pointer border-0 rounded-full size-[min(46px,15vw)] p-0"
            style={{ position: 'relative', background: i === index ? (light ? '#e6eaf0' : '#101011') : undefined }}
            onClick={(e) => {
              if (i === 2) mark(false);
              last.current = e.currentTarget;
              select(index === i ? -1 : i);
              // Opened from the keyboard: go to the panel, which stands before the buttons.
              if (e.detail === 0 && index !== i) requestAnimationFrame(() => content.current?.querySelector<HTMLElement>('textarea, input, a[href], button')?.focus());
            }}
          >
            {i === index ? glyph(5) : item.icon}
            {!items && i === 2 && unread && (
              <span
                style={{
                  position: 'absolute',
                  top: 9,
                  right: 10,
                  width: 8,
                  height: 8,
                  borderRadius: 8,
                  background: color,
                }}
              />
            )}
          </button>
        ))}
      </div>
    <style>{mech}</style></div>
  );
}
`;export{e as default};