var e=`import { useEffect, useId, useRef, useState, type CSSProperties, type RefObject } from 'react';
import './TypingDeck.css';

const LAYOUTS = {
  qwerty: ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'],
  qwertz: ['QWERTZUIOP', 'ASDFGHJKL', 'YXCVBNM'],
  azerty: ['AZERTYUIOP', 'QSDFGHJKLM', 'WXCVBN'],
};

const WHEEL = [9, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0];

// Digits roll in their own windows. Screen readers get the plain text.
function MechDrum({ text }: { text: string }) {
  return (
    <span data-drum="">
      <span data-sr="">{text}</span>
      {Array.from(text).map((c, i) =>
        c >= '0' && c <= '9' ? (
          <span key={i - text.length} data-drum-col="" aria-hidden="true">
            <span data-drum-wheel="" style={{ '--d': Number(c), '--i': i } as CSSProperties}>
              {WHEEL.map((d, k) => (
                <span key={k}>{d}</span>
              ))}
            </span>
          </span>
        ) : (
          <span key={i - text.length} aria-hidden="true">
            {c}
          </span>
        ),
      )}
    </span>
  );
}

// True while the component is on screen, in a visible tab, and motion is welcome.
function useRunning(ref: RefObject<HTMLElement | null>, paused: boolean) {
  const [live, setLive] = useState(false);
  useEffect(() => {
    if (paused || !ref.current || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let seen = false;
    const update = () => setLive(seen && !document.hidden);
    const io = new IntersectionObserver(([entry]) => {
      seen = !!entry?.isIntersecting;
      update();
    });
    io.observe(ref.current);
    document.addEventListener('visibilitychange', update);
    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange', update);
      setLive(false);
    };
  }, [ref, paused]);
  return live;
}

export interface TypingDeckProps {
  /** Shows the pause button. Keep it on, or offer your own: people must be able to stop motion that runs by itself. */
  showPause?: boolean;
  /** Label of the text field. */
  label?: string;
  /** Lines the deck types by itself, one after another. */
  lines?: string[];
  layout?: 'qwerty' | 'qwertz' | 'azerty';
  /** 1 is about 10 characters a second. */
  speed?: number;
  paused?: boolean;
  /** Shows the key counter. */
  showCount?: boolean;
  sendLabel?: string;
  placeholder?: string;
  /** Called on every key, from the demo or from a visitor. */
  onKey?: (key: string) => void;
  /** Called when a visitor sends their line. */
  onSend?: (text: string) => void;
  /** Colour theme. */
  theme?: 'dark' | 'light';
  /** Accent for what is on or selected. Text on it turns black or white by itself. */
  accent?: string;
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

// A message field with a keyboard that types by itself. Click the field and it follows your own typing instead.
/** Stops and restarts the motion. Hidden when the visitor asks for less motion. */
function PauseButton({ held, onToggle, style = {} }: { held: boolean; onToggle: () => void; style?: CSSProperties }) {
  return (
    <button type="button" data-cg-pause="" aria-label={held ? 'Play animation' : 'Pause animation'} style={style} onClick={onToggle}>
      <svg viewBox="0 0 12 12" aria-hidden="true">
        <path d={held ? 'M3 1l8 5-8 5z' : 'M2 1h3v10H2zM7 1h3v10H7z'} />
      </svg>
    </button>
  );
}

export default function TypingDeck({
  label = 'Message',
  lines = ['Plan a launch for Thursday', 'Turn these notes into slides', 'Find the bug and fix it'],
  layout = 'qwerty',
  speed = 1,
  paused = false,
  showCount = true,
  sendLabel = 'Send',
  placeholder = 'Your turn. Type something.',
  onKey,
  onSend,
  theme = 'dark',
  accent = '#FF5A1F',
  id: anchor,
  className = '',
  showPause = true,
}: TypingDeckProps) {
  const root = useRef<HTMLElement>(null);
  const field = useRef<HTMLTextAreaElement>(null);
  const id = useId();
  const [demo, setDemo] = useState({ line: 0, at: (lines[0] ?? '').length, fresh: true });
  // null while the demo types.
  const [own, setOwn] = useState<string | null>(null);
  const [down, setDown] = useState<string[]>([]);
  // The key the demo holds down. Kept apart, so it can never stay lit once the visitor takes over.
  const [ghost, setGhost] = useState('');
  const [count, setCount] = useState(0);
  const [sent, setSent] = useState('');
  const [held, setHeld] = useState(false);
  const running = useRunning(root, paused || held || own !== null);
  const text = lines[demo.line % Math.max(1, lines.length)] ?? '';
  const told = useRef(onKey);
  useEffect(() => {
    told.current = onKey;
  });

  const tap = (key: string) => {
    setDown((d) => (d.includes(key) ? d : [...d, key]));
    setCount((c) => c + 1);
    told.current?.(key);
  };
  const demoTap = (key: string) => {
    setGhost(key);
    setCount((c) => c + 1);
    told.current?.(key);
  };
  const lift = (key: string) => setDown((d) => d.filter((k) => k !== key));

  useEffect(() => {
    if (!running || !text) return;
    const pace = 1 / Math.max(0.1, speed);
    let up: ReturnType<typeof setTimeout> | undefined;
    let wait = (70 + ((demo.at * 37) % 60)) * pace;
    let next = () => {
      const key = (text[demo.at] ?? '').toUpperCase();
      demoTap(key);
      up = undefined;
      setDemo({ ...demo, at: demo.at + 1 });
    };
    if (demo.fresh) {
      wait = 900;
      next = () => setDemo({ line: 0, at: 0, fresh: false });
    } else if (demo.at === text.length) {
      wait = 650 * pace;
      next = () => {
        demoTap('Enter');
        setSent(text);
        setDemo({ ...demo, at: demo.at + 1 });
      };
    } else if (demo.at > text.length) {
      wait = 900 * pace;
      next = () => setDemo({ line: (demo.line + 1) % lines.length, at: 0, fresh: false });
    }
    // Lift the last key a moment before the next one goes down.
    up = setTimeout(() => setGhost(''), wait * 0.62);
    const step = setTimeout(next, wait);
    return () => {
      clearTimeout(step);
      if (up) clearTimeout(up);
    };
  }, [running, demo, text, speed, lines.length]);

  const value = own ?? (demo.at > text.length ? '' : text.slice(0, demo.at));
  const takeOver = () => {
    if (own !== null) return;
    // The pause button goes away now. If the keyboard was on it, carry on in the field.
    if (document.activeElement?.matches('[data-cg-pause]:focus-visible') && root.current?.contains(document.activeElement)) field.current?.focus({ preventScroll: true });
    setOwn('');
    setDown([]);
  };
  const send = () => {
    if (!own?.trim()) return;
    setSent(own.trim());
    onSend?.(own.trim());
    setOwn('');
  };
  const press = (key: string) => {
    tap(key);
    setOwn((v) => (key === 'Backspace' ? (v ?? '').slice(0, -1) : (v ?? '') + key.toLowerCase()));
  };
  const cap = (key: string, name = key, size = '') => (
    <button
      key={key}
      type="button"
      tabIndex={-1}
      className={\`td-key \${size}\`}
      data-m="key"
      data-on={down.includes(key) || (own === null && ghost === key) || undefined}
      onPointerDown={(e) => {
        e.preventDefault();
        takeOver();
        if (key === 'Enter') {
          tap(key);
          send();
        } else press(key);
      }}
      onPointerUp={() => lift(key)}
      onPointerLeave={() => lift(key)}
    >
      {name}
    </button>
  );
  return (
    <section data-mech="typing-deck" id={anchor}
      ref={root}
      className={\`typing-deck \${className}\`}
      data-theme={theme}
      aria-label={label}
      style={{ '--m-accent-prop': accent } as CSSProperties}
    >
      <div data-panel="" data-m="pane">
        <form
          className="td-screen"
          data-m="well"
          onSubmit={(e) => {
            e.preventDefault();
            send();
          }}
        >
          <label htmlFor={id}>{label}</label>
          <textarea
            ref={field}
            id={id}
            rows={2}
            value={value}
            placeholder={own === null ? '' : placeholder}
            spellCheck={false}
            onFocus={takeOver}
            onChange={(e) => setOwn(e.target.value)}
            onKeyDown={(e) => {
              if (e.nativeEvent.isComposing) return;
              const key = e.key.length === 1 ? e.key.toUpperCase() : e.key;
              if (!e.repeat && (key.length === 1 || key === 'Enter' || key === 'Backspace')) tap(key);
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                send();
              }
            }}
            onKeyUp={(e) => lift(e.key.length === 1 ? e.key.toUpperCase() : e.key)}
            onBlur={() => setDown([])}
          />
          <div className="td-foot">
            <p role={own === null ? undefined : 'status'}>{sent && <span key={sent}>Sent: {sent}</span>}</p>
            {showPause && !paused && <PauseButton held={held} onToggle={() => setHeld((h) => !h)} style={{ order: 1, color: 'var(--m-fg)', visibility: own === null ? undefined : 'hidden' }} />}
            {showCount && (
              <span className="td-count">
                Keys <MechDrum text={String(count).padStart(4, '0')} />
              </span>
            )}
          </div>
        </form>
        <div className="td-deck" aria-hidden="true">
          {LAYOUTS[layout].map((row, i) => (
            <div key={row} className="td-row">
              {i === 2 && <span className="td-gap" />}
              {Array.from(row).map((key) => cap(key))}
              {i === 2 && cap('Backspace', 'Del', 'td-wide')}
            </div>
          ))}
          <div className="td-row">
            {cap(',')}
            {cap(' ', '', 'td-space')}
            {cap('.')}
            {cap('Enter', sendLabel, 'td-send')}
          </div>
        </div>
      </div>
    </section>
  );
}
`;export{e as default};