var e=`import { useState, useId, useEffect, useRef, type ReactNode } from 'react';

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
  accent = '#3478f6',
  duration = 360,
  closeOutside = true,
  theme = 'dark',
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
          <progress
            aria-label="Time elapsed"
            max={1500}
            value={1500 - seconds}
            style={{ width: '100%', height: 6, accentColor: 'white', margin: '14px 0' }}
          />
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-evenly' }}>
            <button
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
            <button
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
            <button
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
          className="box-border w-full h-[110px] resize-none bg-[#161719] text-white p-3 rounded-[14px] border border-white/10"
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
    <div
      ref={root}
      className={
        'box-border max-w-full bg-[#1d1d1f] text-[#fafafa] border border-white/15 rounded-[28px] shadow-none text-[15px] leading-normal text-left motion-safe:transition-[width] motion-safe:ease-[cubic-bezier(.2,.95,.32,1.1)] motion-reduce:!transition-none ' +
        className
      }
      style={{
        ...(light
          ? ({ background: '#fff', color: '#1c2026', borderColor: '#d9dce1', colorScheme: 'light' } as const)
          : {}),
        width: active?.width ?? (active ? 320 : tools.length * 56 + 10),
        transitionDuration: duration + 'ms',
      }}
    >
      <div
        id={id}
        role="region"
        aria-label={active?.label}
        aria-hidden={!active}
        className="overflow-auto max-h-[55vh] motion-safe:transition-[height] motion-safe:ease-[cubic-bezier(.2,.95,.32,1.1)] motion-reduce:!transition-none"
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
              background: light ? '#f4f5f7' : '#111113',
              color: !items && index === 0 ? '#fff' : 'inherit',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <strong style={{ fontSize: 18 }}>{active.label}</strong>
              <button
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
          <button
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
    </div>
  );
}
`;export{e as default};