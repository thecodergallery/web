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
  className?: string;
}
const paths = [
  'M4 6h3m4 0h9M4 12h3m4 0h9M4 18h3m4 0h9',
  'M4 5h16v11l-4 4H4z M8 9h8M8 13h5M16 20v-4h4',
  'M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0',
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
  accent = '#caf679',
  duration = 360,
  closeOutside = true,
  className = '',
}: MorphingDockProps) {
  const [index, select] = useState(-1),
    [note, write] = useState('Try the new color palette.'),
    [done, check] = useState([true, false, false]),
    [tint, paint] = useState('');
  const id = useId(),
    root = useRef<HTMLDivElement>(null),
    content = useRef<HTMLDivElement>(null),
    last = useRef<HTMLButtonElement | null>(null);
  const [height, resize] = useState(0);
  const color = tint || accent;
  const tools = items ?? [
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
      label: 'Quick note',
      icon: glyph(1),
      width: 384,
      panel: (
        <textarea
          aria-label="Quick note"
          className="box-border w-full h-[110px] resize-none bg-[#161719] text-white p-3 rounded-[14px] border border-white/10"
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
                borderRadius: '50%',
                cursor: 'pointer',
                border: '2px solid #202124',
                boxShadow: color === c ? '0 0 0 2px white' : 'none',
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
    const measure = () => resize(el.offsetHeight);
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
        'box-border max-w-full bg-[#202124] text-[#fafafa] border border-white/15 rounded-[28px] shadow-2xl text-[15px] leading-normal text-left motion-safe:transition-[width] motion-safe:ease-[cubic-bezier(.2,.95,.32,1.1)] motion-reduce:!transition-none ' +
        className
      }
      style={{ width: active?.width ?? (active ? 320 : tools.length * 52 + 18), transitionDuration: duration + 'ms' }}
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
          <div key={index} ref={content} style={{ padding: '20px 20px 22px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <strong style={{ fontSize: 18 }}>{active.label}</strong>
              <button
                type="button"
                className="border-0 rounded-full bg-white/10 text-white text-xl cursor-pointer size-[30px] p-0"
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
        className="flex flex-wrap gap-1.5 justify-center p-2"
        style={{ borderTop: active ? '1px solid #ffffff18' : 'none' }}
      >
        {tools.map((item, i) => (
          <button
            key={i}
            type="button"
            aria-label={item.label}
            title={item.label}
            aria-controls={id}
            aria-expanded={i === index}
            className="grid place-items-center bg-white/5 hover:bg-white/15 text-inherit cursor-pointer border-0 rounded-full size-[46px] p-0"
            style={i === index ? { background: color, color: '#131416' } : {}}
            onClick={(e) => {
              last.current = e.currentTarget;
              select(index === i ? -1 : i);
            }}
          >
            {item.icon}
          </button>
        ))}
      </div>
    </div>
  );
}
`;export{e as default};